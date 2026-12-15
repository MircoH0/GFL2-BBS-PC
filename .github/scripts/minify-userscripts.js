#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const { minify, AST_TemplateString, AST_TemplateSegment, TreeWalker } = require('terser');
const { parse } = require('terser'); // 如果 terser 版本不暴露 parse，改用下面的 acorn 或注释掉
const CleanCSS = require('clean-css');

const cleanCSS = new CleanCSS({ level: 2 });

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function looksLikeCSS(str) {
  if (!str || str.length < 20) return false;
  if (str.includes('${')) return false;
  const hasRuleBlock = /[^{}]+\{[^{}]*:[^{}]*\}/.test(str);
  const hasAtRule = /@(media|keyframes|supports|import|charset|font-face|layer|container|page)\b/.test(str);
  return hasRuleBlock || hasAtRule;
}

async function processFile(srcPath, dstPath) {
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

  // 1) 先用 terser 的 AST 遍历压缩模板字符串里的 CSS
  //    注意：这里需要能解析 AST，terser 的 parse 不一定导出
  //    如果 parse 不存在，直接跳过 CSS 压缩，用 terser.minify 压缩 JS
  let cssCount = 0;
  try {
    const { parse } = require('terser');
    if (typeof parse === 'function') {
      const ast = await parse(body);
      const walker = new TreeWalker((node) => {
        if (node instanceof AST_TemplateString) {
          for (const seg of node.segments) {
            if (seg instanceof AST_TemplateSegment && typeof seg.raw === 'string') {
              if (looksLikeCSS(seg.raw)) {
                const result = cleanCSS.minify(seg.raw);
                if (result.errors.length === 0 && result.styles && result.styles !== seg.raw) {
                  seg.raw = result.styles;
                  seg.value = result.styles;
                  cssCount++;
                }
              }
            }
          }
        }
      });
      walker.walk(ast);
      // 把 AST 转回代码，再交给 minify
      const { OutputStream } = require('terser');
      const stream = OutputStream({ comments: false });
      ast.print(stream);
      const cssMinifiedBody = stream.get();
      // 用 cssMinifiedBody 替换 body 进行下一步 minify
      var finalBody = cssMinifiedBody;
    } else {
      console.warn('terser.parse not available, skip CSS compression');
      var finalBody = body;
    }
  } catch (e) {
    console.warn('AST CSS compression failed:', e.message);
    var finalBody = body;
  }

  // 2) 用 terser.minify 压缩 JS
  const result = await minify(finalBody, {
    compress: {},
    mangle: {},
    format: { comments: false }
  });

  if (!result.code) {
    throw new Error(`Minify returned empty code for ${srcPath}`);
  }

  fs.writeFileSync(dstPath, meta + result.code, 'utf8');
  console.log(`✓ ${srcPath} -> ${dstPath}: compressed ${cssCount} CSS template(s)`);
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
