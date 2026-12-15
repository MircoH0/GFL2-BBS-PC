#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const {
  parse, compress, mangle, OutputStream,
  AST_TemplateString, AST_TemplateSegment, TreeWalker
} = require('terser');
const CleanCSS = require('clean-css');

// level: 2 较激进（合并规则、重组选择器）；如需更保守可改 level: 1
const cleanCSS = new CleanCSS({ level: 2 });

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * 判断一段模板字符串内容是否像 CSS。
 * 要求包含 CSS 规则块（selector { prop: value }）或 @ 规则，
 * 避免误伤 JSON、普通文本等。
 */
function looksLikeCSS(str) {
  if (!str || str.length < 20) return false;
  if (str.includes('${')) return false; // 含插值痕迹，跳过
  const hasRuleBlock = /[^{}]+\{[^{}]*:[^{}]*\}/.test(str);
  const hasAtRule = /@(media|keyframes|supports|import|charset|font-face|layer|container|page)\b/.test(str);
  return hasRuleBlock || hasAtRule;
}

async function processFile(srcPath, dstPath) {
  const code = fs.readFileSync(srcPath, 'utf8');

  // 1) 分离 UserScript metadata 块，避免 terser 删注释时丢失
  const metaRe = /^(\/\/ ==UserScript==[\s\S]*?\/\/ ==\/UserScript==\s*)/;
  const match = code.match(metaRe);
  let meta = match ? match[1] : '';
  const body = match ? code.slice(meta.length) : code;

  // 2) 把 metadata 里的 @downloadURL/@updateURL 从 dist/foo.user.js 改为 dist/foo.min.user.js
  const srcName = path.basename(srcPath); // foo.user.js
  const dstName = path.basename(dstPath); // foo.min.user.js
  meta = meta.replace(
    new RegExp(`/dist/${escapeRegExp(srcName)}`, 'g'),
    `/dist/${dstName}`
  );

  // 3) 解析 JS 主体为 AST
  let ast;
  try {
    ast = await parse(body);
  } catch (e) {
    throw new Error(`Parse failed for ${srcPath}: ${e.message}`);
  }

  // 4) 遍历 AST，压缩模板字符串里的 CSS
  let cssCount = 0;
  const walker = new TreeWalker((node) => {
    if (node instanceof AST_TemplateString) {
      for (const seg of node.segments) {
        if (seg instanceof AST_TemplateSegment && typeof seg.raw === 'string') {
          if (looksLikeCSS(seg.raw)) {
            const result = cleanCSS.minify(seg.raw);
            if (result.errors.length === 0 && result.styles && result.styles !== seg.raw) {
              // raw 用于代码生成，value 用于 compress 阶段的语义分析，两者同步更新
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

  // 5) JS 压缩 + 混淆（不会改动模板字符串内容）
  ast = compress(ast, {});
  ast = mangle(ast, {});

  // 6) 输出 min 版，写回 metadata
  const stream = OutputStream({ comments: false });
  ast.print(stream);
  const minifiedBody = stream.get();

  fs.writeFileSync(dstPath, meta + minifiedBody, 'utf8');
  console.log(`✓ ${srcPath} -> ${dstPath}: compressed ${cssCount} CSS template(s)`);
}

(async () => {
  const distDir = 'dist';
  if (!fs.existsSync(distDir)) {
    console.error('dist directory not found');
    process.exit(1);
  }
  // 只处理未 min 的源文件，避免把 *.min.user.js 当成输入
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
