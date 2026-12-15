#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const acorn = require('acorn');
const { minify } = require('terser');
const CleanCSS = require('clean-css');

// level: 1 安全优化（去注释、压空白、简写颜色/单位等）
// 不用 level: 2，避免合并/重组选择器时产生 undefined 残留
const cleanCSS = new CleanCSS({
  level: 1,
  rebase: false,
  keepSpecialComments: 0,
});

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function escapeForTemplateLiteral(str) {
  return str
    .replace(/\\/g, '\\\\')
    .replace(/`/g, '\\`')
    .replace(/\$\{/g, '\\${');
}

function looksLikeCSS(str) {
  const trimmed = str.trim();
  if (!trimmed || trimmed.length < 10) return false;
  if (trimmed.startsWith('{') || trimmed.startsWith('[')) return false;
  if (/<\/?[a-zA-Z][^>]*>/.test(trimmed)) return false;
  if (trimmed.includes('${')) return false; // 含插值的走保守分支

  const hasRuleBlock = /[^{}]+\{[^{}]*:[^{}]*\}/.test(trimmed);
  const hasAtRule = /@(media|keyframes|supports|import|charset|font-face|layer|container|page)\b/.test(trimmed);
  return hasRuleBlock || hasAtRule;
}

// 保守剥离 CSS 注释与换行，保留 calc() 等 token 间空格
function stripCSSCommentsConservative(str) {
  let out = '';
  let i = 0;
  let quote = null;
  const len = str.length;

  while (i < len) {
    const ch = str[i];
    if (quote) {
      out += ch;
      if (ch === '\\' && i + 1 < len) {
        out += str[i + 1];
        i += 2;
        continue;
      }
      if (ch === quote) quote = null;
      i++;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      out += ch;
      i++;
      continue;
    }
    if (ch === '/' && str[i + 1] === '*') {
      const end = str.indexOf('*/', i + 2);
      if (end === -1) break;
      i = end + 2;
      continue;
    }
    out += ch;
    i++;
  }

  return out.replace(/[ \t]*\r?\n[ \t]*/g, ' ');
}

function walkAST(node, cb) {
  if (!node || typeof node !== 'object') return;
  cb(node);
  for (const key of Object.keys(node)) {
    const val = node[key];
    if (Array.isArray(val)) {
      for (const item of val) {
        if (item && typeof item.type === 'string') walkAST(item, cb);
      }
    } else if (val && typeof val.type === 'string') {
      walkAST(val, cb);
    }
  }
}

function parseJS(code) {
  const baseOpts = {
    ecmaVersion: 'latest',
    allowReturnOutsideFunction: true,
    allowAwaitOutsideFunction: true,
    allowHashBang: true,
  };
  try {
    return acorn.parse(code, { ...baseOpts, sourceType: 'script' });
  } catch (e1) {
    return acorn.parse(code, { ...baseOpts, sourceType: 'module' });
  }
}

function compressTemplatesInCode(body) {
  let ast;
  try {
    ast = parseJS(body);
  } catch (e) {
    console.warn(`⚠️ Parse JS failed, skip CSS step: ${e.message}`);
    return { code: body, cssCount: 0 };
  }

  const replacements = [];
  let cssCount = 0;

  walkAST(ast, (node) => {
    if (node.type !== 'TemplateLiteral') return;

    if (node.expressions.length === 0) {
      const quasi = node.quasis[0];
      if (!quasi || typeof quasi.start !== 'number' || typeof quasi.end !== 'number') return;
      const raw = body.slice(quasi.start, quasi.end);
      const cooked = quasi.value && typeof quasi.value.cooked === 'string'
        ? quasi.value.cooked
        : raw;

      if (!looksLikeCSS(cooked)) return;

      const result = cleanCSS.minify(cooked);
      let minified = '';

      if (result && result.errors && result.errors.length > 0) {
        // clean-css 报错时回退到保守清理
        minified = stripCSSCommentsConservative(cooked);
      } else if (result && typeof result.styles === 'string') {
        minified = result.styles.replace(/\/\*[\s\S]*?\*\//g, '').trim();
        // 关键校验：clean-css 输出出现 undefined 时回退，避免污染 CSS
        if (minified.includes('undefined')) {
          console.warn(`⚠️ clean-css produced "undefined" in ${srcLabel}; fallback to conservative strip`);
          minified = stripCSSCommentsConservative(cooked);
        }
      } else {
        minified = stripCSSCommentsConservative(cooked);
      }

      // 空 CSS 直接保留空
      if (cooked.trim().length > 0 && minified.trim().length === 0) {
        minified = stripCSSCommentsConservative(cooked);
      }

      const escaped = escapeForTemplateLiteral(minified);
      if (escaped !== raw) {
        replacements.push({ start: quasi.start, end: quasi.end, text: escaped });
        cssCount++;
      }
    } else {
      // 含 ${...} 插值：只做保守注释剥离，不交给 clean-css
      for (const quasi of node.quasis) {
        if (!quasi || typeof quasi.start !== 'number' || typeof quasi.end !== 'number') continue;
        const raw = body.slice(quasi.start, quasi.end);
        if (!raw.includes('/*') && !raw.includes('\n')) continue;

        const cooked = quasi.value && typeof quasi.value.cooked === 'string'
          ? quasi.value.cooked
          : raw;
        const cleaned = stripCSSCommentsConservative(cooked);
        const escaped = escapeForTemplateLiteral(cleaned);
        if (escaped !== raw) {
          replacements.push({ start: quasi.start, end: quasi.end, text: escaped });
        }
      }
    }
  });

  if (replacements.length === 0) {
    return { code: body, cssCount };
  }

  replacements.sort((a, b) => b.start - a.start);
  let out = body;
  for (const r of replacements) {
    out = out.slice(0, r.start) + r.text + out.slice(r.end);
  }
  return { code: out, cssCount };
}

// 用于日志里的文件标识
let srcLabel = '';

async function processFile(srcPath, dstPath) {
  srcLabel = srcPath;
  const code = fs.readFileSync(srcPath, 'utf8');

  const metaRe = /^(\/\/ ==UserScript==[\s\S]*?\/\/ ==\/UserScript==\s*)/;
  const match = code.match(metaRe);
  let meta = match ? match[1] : '';
  const body = match ? code.slice(meta.length) : code;

  const srcName = path.basename(srcPath);
  const dstName = path.basename(dstPath);
  meta = meta.replace(
    new RegExp(`/dist/${escapeRegExp(srcName)}`, 'g'),
    `/dist/${dstName}`
  );

  const { code: cssCleanedBody, cssCount } = compressTemplatesInCode(body);

  const result = await minify(cssCleanedBody, {
    compress: true,
    mangle: true,
    format: { comments: false },
  });

  if (!result.code) {
    throw new Error(`Minify returned empty code for ${srcPath}`);
  }

  fs.writeFileSync(dstPath, meta + result.code, 'utf8');
  console.log(`✓ ${srcPath} -> ${dstPath}: CSS templates processed=${cssCount}, JS comments stripped`);
}

(async () => {
  const distDir = 'dist';
  if (!fs.existsSync(distDir)) {
    console.error('dist directory not found');
    process.exit(1);
  }

  const files = fs
    .readdirSync(distDir)
    .filter(f => f.endsWith('.user.js') && !f.endsWith('.min.user.js'));

  if (files.length === 0) {
    console.warn('No source .user.js files found in dist/');
    return;
  }

  for (const f of files) {
    const src = path.join(distDir, f);
    const dst = path.join(distDir, f.replace(/\.user\.js$/, '.min.user.js'));
    await processFile(src, dst);
  }

  console.log(`Done. Processed ${files.length} file(s).`);
})().catch(e => {
  console.error(e);
  process.exit(1);
});
