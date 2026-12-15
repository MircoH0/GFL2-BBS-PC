#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const acorn = require('acorn');
const { minify } = require('terser');
const CleanCSS = require('clean-css');

// keepSpecialComments: 0 确保连 /*! ... */ 重要注释也一起清掉
const cleanCSS = new CleanCSS({
  level: 2,
  keepSpecialComments: 0,
  format: {
    breaks: false,
    indentBy: 0,
    indentWith: 'none',
    semicolonAfterLastProperty: false,
  },
});

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function escapeForTemplateLiteral(str) {
  // 放回 JS 模板字符串内部时必须转义 \、`、${
  return str
    .replace(/\\/g, '\\\\')
    .replace(/`/g, '\\`')
    .replace(/\$\{/g, '\\${');
}

function looksLikeCSS(str) {
  const trimmed = str.trim();
  if (!trimmed || trimmed.length < 10) return false;
  // 排除 JSON / JS 对象 / 数组
  if (trimmed.startsWith('{') || trimmed.startsWith('[')) return false;
  // 排除 HTML 模板
  if (/<\/?[a-zA-Z][^>]*>/.test(trimmed)) return false;

  const hasRuleBlock = /[^{}]+\{[^{}]*:[^{}]*\}/.test(trimmed);
  const hasAtRule = /@(media|keyframes|supports|import|charset|font-face|layer|container|page)\b/.test(trimmed);
  return hasRuleBlock || hasAtRule;
}

/**
 * 针对含 ${...} 插值的 CSS 模板静态片段：
 * 安全移除 /* ... *\/ 注释并合并换行，不删除 calc() 运算所需空格。
 */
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

  // 换行及缩进压成单个空格，保留 token 间空格
  out = out.replace(/[ \t]*\r?\n[ \t]*/g, ' ');
  return out;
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
      // 纯静态模板字符串：clean-css 全面压缩 + 清空所有注释
      const quasi = node.quasis[0];
      if (!quasi) return;
      const raw = body.slice(quasi.start, quasi.end);
      const cooked = quasi.value && typeof quasi.value.cooked === 'string'
        ? quasi.value.cooked
        : raw;

      if (!looksLikeCSS(cooked)) return;

      const result = cleanCSS.minify(cooked);
      if (result.errors && result.errors.length > 0) return;
      if (cooked.trim().length > 0 && (!result.styles || result.styles.trim().length === 0)) return;

      const minified = (result.styles || '').replace(/\/\*[\s\S]*?\*\//g, '').trim();
      const escaped = escapeForTemplateLiteral(minified);
      if (escaped !== raw) {
        replacements.push({ start: quasi.start, end: quasi.end, text: escaped });
        cssCount++;
      }
    } else {
      // 含 ${...} 插值的模板：逐个静态 quasi 清理注释与换行
      for (const quasi of node.quasis) {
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

  // 从后往前替换，避免偏移错位
  replacements.sort((a, b) => b.start - a.start);
  let out = body;
  for (const r of replacements) {
    out = out.slice(0, r.start) + r.text + out.slice(r.end);
  }
  return { code: out, cssCount };
}

async function processFile(srcPath, dstPath) {
  const code = fs.readFileSync(srcPath, 'utf8');

  // 1) 分离 UserScript metadata（保留头部注释）
  const metaRe = /^(\/\/ ==UserScript==[\s\S]*?\/\/ ==\/UserScript==\s*)/;
  const match = code.match(metaRe);
  let meta = match ? match[1] : '';
  const body = match ? code.slice(meta.length) : code;

  // 2) metadata 中 URL 指向 *.min.user.js
  const srcName = path.basename(srcPath);
  const dstName = path.basename(dstPath);
  meta = meta.replace(
    new RegExp(`/dist/${escapeRegExp(srcName)}`, 'g'),
    `/dist/${dstName}`
  );

  // 3) 压缩模板字符串中的 CSS 并清掉 CSS 注释
  const { code: cssCleanedBody, cssCount } = compressTemplatesInCode(body);

  // 4) Terser 压缩 JS + 清掉所有 JS 注释（comments: false）
  const result = await minify(cssCleanedBody, {
    compress: true,
    mangle: true,
    format: {
      comments: false,
    },
  });

  if (!result.code) {
    throw new Error(`Minify returned empty code for ${srcPath}`);
  }

  fs.writeFileSync(dstPath, meta + result.code, 'utf8');
  console.log(`✓ ${srcPath} -> ${dstPath}: CSS templates minified=${cssCount}, JS comments stripped`);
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
