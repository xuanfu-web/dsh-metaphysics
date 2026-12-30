// 结构守卫：引擎不许进首屏，入口只拼白名单里的界面文件。
//
// 背景：入口体积上限在 2026-12-29 放宽（139 → 180KB，见 tools/entry-budget.mjs）。
// 放宽前这条「引擎不进首屏、全走分块」只写在 check-bundle.mjs 的注释里，并声称
// 「由 client-bundle.test.mjs 守着」——但那个文件只有一条体积断言，没有白名单。
// 体积是间接信号（多塞 20KB 才报），结构是直接信号（多拼一个模块就报），所以补这条。
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { assembleEntry, MODULE_ORDER } from '../tools/build-client.mjs';
import { ENTRY_GZIP_CAP, ENTRY_SOURCES } from '../tools/entry-budget.mjs';
import { ok } from './_harness.mjs';

const root = path.resolve(import.meta.dirname, '..');

// ── ① 白名单本身：增删要让测试跟着红 ──
ok('入口白名单就是五个界面文件',
  ENTRY_SOURCES.join(',') === 'app.js,core.js,panel-kit.js,compose.js,engine-lazy.js',
  ENTRY_SOURCES.join(','));
ok('白名单里没有路径分隔符（只能是 src/ 下的平铺文件）',
  ENTRY_SOURCES.every((n) => !n.includes('/') && !n.includes('\\')),
  ENTRY_SOURCES.join(','));

// ── ② 产物里不出现引擎路径 ──
// 看发出去的 client.js（已压、注释已剥），不看 assembleEntry() 的未压原文：
// 界面源码注释里写「见 engine/bazi.js」这种指路是正常的，不该判红。
const entry = await assembleEntry();
const raw = fs.readFileSync(path.join(root, 'client.js'), 'utf8');
ok('入口产物不含 ./engine/ 引用', !raw.includes('./engine/'));
ok('入口产物不含 engine/<name>.js 形式', !/engine\/[a-z0-9-]+\.js/.test(raw));

// ── ③ 逐模块抽查：每个引擎模块取一处函数签名，都不许出现在入口里 ──
// 取长名函数（≥12 字符）是为了避开 normalize / clamp 这类到处都有的短名
const signatures = [];
for (const name of MODULE_ORDER) {
  const src = fs.readFileSync(path.join(root, 'engine', `${name}.js`), 'utf8');
  const m = /function\s+[A-Za-z_$][\w$]{11,}\s*\(/.exec(src);
  if (m) signatures.push({ name, frag: m[0] });
}
ok('抽查样本足够（过半引擎模块有长名函数即可）',
  signatures.length >= Math.ceil(MODULE_ORDER.length * 0.6), `${signatures.length}/${MODULE_ORDER.length}`);

const scan = (text) => signatures.filter((s) => text.includes(s.frag));
const hits = scan(entry);
ok('入口里找不到任何引擎模块的函数签名', hits.length === 0,
  hits.slice(0, 4).map((h) => `${h.name}:${h.frag}`).join(' | '));

// 这条抽查本身要能失败：把一处签名拼进去必须被抓到（防止正则写坏了永远绿）
const probe = signatures[0];
ok('抽查逻辑能抓到被拼进来的引擎片段', scan(`${entry}\n${probe.frag}`).length === 1, probe.frag);

// ── ④ 体积：只守绝对上限（松档），余量只打印，不判红 ──
const gz = zlib.gzipSync(Buffer.from(raw, 'utf8')).length;
ok(`client.js gzip ${Math.round(gz / 1024)}KB < 入口上限 ${Math.round(ENTRY_GZIP_CAP / 1024)}KB`,
  gz < ENTRY_GZIP_CAP, `${gz}B`);
console.log(`  · 入口距上限 ${Math.round((ENTRY_GZIP_CAP - gz) / 1024)}KB（仅提示，不判红）`);
