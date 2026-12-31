// 把 mp/ 源目录构建成可直接用微信开发者工具导入的 miniprogram/ 项目。
// 引擎按网页版同一套分块表（tools/build-client.mjs 的 CHUNKS）打成 20 个分包，
// 每个分包自带一份自包含的 engine.js（esbuild → CJS，未列入该块的模块用空导出占位），
// 表单页 / 结果页复制进各分包，避免依赖「分包异步化」。
import fs from 'node:fs';
import path from 'node:path';
import * as esbuild from 'esbuild';
import { CHUNKS, CHUNK_OF_TAB } from './build-client.mjs';

const root = path.resolve(import.meta.dirname, '..');
const srcDir = path.join(root, 'mp');
const outDir = path.join(root, 'miniprogram');
const engDir = path.join(root, 'engine');

const CHUNKS_TO_BUILD = Object.keys(CHUNKS).filter((k) => !CHUNKS[k].uiOnly);
// 八字结果里直接嵌称骨卡，所以 chart 块额外带 almanac + chenggu
const EXTRA_MODULES = { chart: ['almanac', 'chenggu'] };

function rmrf(dir) {
  if (!fs.existsSync(dir)) return;
  fs.rmSync(dir, { recursive: true, force: true });
}

function copyFile(src, dst) {
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(src, dst);
}

function copyDir(src, dst) {
  for (const ent of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, ent.name);
    const d = path.join(dst, ent.name);
    if (ent.isDirectory()) copyDir(s, d);
    else copyFile(s, d);
  }
}

function parseImports(src) {
  // 返回 [{ target, names:[...] }]
  const out = [];
  for (const m of src.matchAll(/\b(?:import|export)\s*(?:type\s*)?\{([^}]*)\}\s*from\s*['"]\.\/([^'"]+)\.js['"]/g)) {
    const names = [];
    for (const part of m[1].split(',')) {
      const t = part.trim().replace(/^type\s+/, '');
      if (t) names.push(t.split(/\s+as\s+/)[0].trim());
    }
    out.push({ target: m[2], names });
  }
  for (const m of src.matchAll(/\bimport\s+([A-Za-z_$][\w$]*)\s+from\s*['"]\.\/([^'"]+)\.js['"]/g)) {
    out.push({ target: m[2], names: ['default'] });
  }
  for (const m of src.matchAll(/\bimport\s*['"]\.\/([^'"]+)\.js['"]/g)) {
    out.push({ target: m[1], names: [] });
  }
  return out;
}

async function buildEngineChunk(name) {
  const def = CHUNKS[name];
  const allowed = new Set([...def.modules, ...(EXTRA_MODULES[name] || []), 'revise', 'handle', 'index']);

  // 真实打包闭包：从 allowed（除 index）出发追相对依赖；index 的 import 只在 allowed/real 内解析，其余占位
  const real = new Set([...allowed].filter((m) => m !== 'index'));
  const queue = [...real];
  while (queue.length) {
    const mod = queue.shift();
    const file = path.join(engDir, mod + '.js');
    if (!fs.existsSync(file)) continue;
    const src = fs.readFileSync(file, 'utf8');
    for (const imp of parseImports(src)) {
      if (imp.target === 'index') continue;
      if (!real.has(imp.target) && fs.existsSync(path.join(engDir, imp.target + '.js'))) {
        real.add(imp.target);
        queue.push(imp.target);
      }
    }
  }

  // 占位模块需要导出的名字：扫描 real + index 里指向「非 real」模块的导入
  const stubNames = new Map();
  for (const mod of [...real, 'index']) {
    const file = path.join(engDir, mod + '.js');
    if (!fs.existsSync(file)) continue;
    const src = fs.readFileSync(file, 'utf8');
    for (const imp of parseImports(src)) {
      if (imp.target === 'index' || real.has(imp.target)) continue;
      if (!stubNames.has(imp.target)) stubNames.set(imp.target, new Set());
      const set = stubNames.get(imp.target);
      for (const n of imp.names) set.add(n);
      set.add('default');
    }
  }

  const stubPlugin = {
    name: 'mp-engine-stub',
    setup(b) {
      b.onResolve({ filter: /^\.\/.*\.js$/ }, (args) => {
        if (args.importer && args.importer.startsWith(engDir + path.sep)) {
          const abs = path.resolve(path.dirname(args.importer), args.path);
          const modName = path.basename(abs, '.js');
          if (path.dirname(abs) === engDir && !real.has(modName) && modName !== 'index') {
            return { path: 'mpstub:' + modName, namespace: 'mpstub' };
          }
        }
        return null;
      });
      b.onLoad({ filter: /.*/, namespace: 'mpstub' }, (args) => {
        const modName = args.path.slice('mpstub:'.length);
        const names = stubNames.get(modName) || new Set();
        const lines = [];
        for (const n of names) {
          if (n === 'default') continue;
          if (/^[A-Za-z_$][\w$]*$/.test(n)) lines.push(`export var ${n} = undefined;`);
        }
        lines.push('export default undefined;');
        return { contents: lines.join('\n'), loader: 'js' };
      });
    },
  };

  const res = await esbuild.build({
    entryPoints: [path.join(engDir, 'index.js')],
    bundle: true,
    format: 'cjs',
    platform: 'neutral',
    target: ['es2018'],
    minify: true,
    write: false,
    legalComments: 'none',
    logLevel: 'silent',
    plugins: [stubPlugin],
  });
  return res.outputFiles[0].contents;
}

async function main() {
  rmrf(outDir);
  fs.mkdirSync(outDir, { recursive: true });

  // 1) 主包静态文件
  // 仓库根是 type:module；小程序里全是 CommonJS，放一个空 package.json 声明，Node 冒烟测试才 require 得动
  fs.writeFileSync(path.join(outDir, 'package.json'), JSON.stringify({ name: 'zhuhui-metaphysics-mp', private: true, type: 'commonjs' }, null, 2) + '\n');
  copyFile(path.join(srcDir, 'app.js'), path.join(outDir, 'app.js'));
  if (fs.existsSync(path.join(srcDir, 'README.md'))) copyFile(path.join(srcDir, 'README.md'), path.join(outDir, 'README.md'));
  copyFile(path.join(srcDir, 'app.wxss'), path.join(outDir, 'app.wxss'));
  copyFile(path.join(srcDir, 'sitemap.json'), path.join(outDir, 'sitemap.json'));
  copyFile(path.join(srcDir, 'project.config.json'), path.join(outDir, 'project.config.json'));
  copyDir(path.join(srcDir, 'lib'), path.join(outDir, 'lib'));
  copyDir(path.join(srcDir, 'pages'), path.join(outDir, 'pages'));

  // 2) app.json：主包页面 + 各引擎分包
  const appJson = JSON.parse(fs.readFileSync(path.join(srcDir, 'app.json'), 'utf8'));
  appJson.subpackages = CHUNKS_TO_BUILD.map((name) => ({
    root: `sub/${name}`,
    pages: name === 'chart'
      ? ['pages/form/form', 'pages/result/result', 'pages/fullread/fullread', 'pages/poster/poster']
      : ['pages/form/form', 'pages/result/result', 'pages/poster/poster'],
  }));
  fs.writeFileSync(path.join(outDir, 'app.json'), JSON.stringify(appJson, null, 2) + '\n');

  // 3) lib/chunks.js（tab → chunk 文件）
  const chunkTab = {};
  for (const [tab, file] of Object.entries(CHUNK_OF_TAB)) chunkTab[tab] = file.replace(/^client\./, '').replace(/\.js$/, '');
  for (const name of CHUNKS_TO_BUILD) {
    if (name === 'chart') {
      for (const t of ['bazi', 'ziwei', 'hepan', 'trend']) chunkTab[t] = 'chart';
    }
  }
  fs.writeFileSync(path.join(outDir, 'lib', 'chunks.js'),
    '// 由 tools/build-miniprogram.mjs 生成，与网页版分块表同源\nmodule.exports = ' + JSON.stringify({ chunkOfTab: chunkTab }, null, 2) + ';\n');

  // 4) 各分包 engine.js + 表单/结果页
  let totalEngine = 0;
  const sizes = [];
  for (const name of CHUNKS_TO_BUILD) {
    const subRoot = path.join(outDir, 'sub', name);
    fs.mkdirSync(subRoot, { recursive: true });
    const code = await buildEngineChunk(name);
    fs.writeFileSync(path.join(subRoot, 'engine.js'), code);
    const size = fs.statSync(path.join(subRoot, 'engine.js')).size;
    totalEngine += size;
    sizes.push([name, size]);
    // 共享页面复制进分包
    for (const page of ['form', 'result', 'poster']) {
      const dst = path.join(subRoot, 'pages', page);
      fs.mkdirSync(dst, { recursive: true });
      for (const ext of page === 'poster' ? ['.js', '.wxml', '.json', '.wxss'] : ['.js', '.wxml', '.json']) {
        copyFile(path.join(srcDir, 'shared', page, page + ext), path.join(dst, page + ext));
      }
    }
    // 图文全解页只进 chart 分包（八字 12 版 / 紫微 10 版）
    if (name === 'chart') {
      const dst = path.join(subRoot, 'pages', 'fullread');
      fs.mkdirSync(dst, { recursive: true });
      for (const ext of ['.js', '.wxml', '.wxss', '.json']) {
        copyFile(path.join(srcDir, 'shared', 'fullread', 'fullread' + ext), path.join(dst, 'fullread' + ext));
      }
    }
  }

  console.log('miniprogram/ 构建完成：');
  for (const [name, size] of sizes.sort((a, b) => b[1] - a[1])) {
    console.log(`  sub/${name.padEnd(13)} engine.js ${(size / 1024).toFixed(0).padStart(5)} KB`);
  }
  console.log(`  分包引擎合计 ${(totalEngine / 1024).toFixed(0)} KB，共 ${sizes.length} 个分包`);
}

main().catch((e) => { console.error(e); process.exit(1); });
