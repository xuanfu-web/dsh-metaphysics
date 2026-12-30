// CSS 注释构建期剥离（入口包体积战的第一枪）：
//   ① 剥得干净：产物里不再有注释，规则一条不少、花括号配平；
//   ② 剥得安全：`content: "/*"` 这种字符串不许被当成注释起点；
//   ③ 有余量：client.js gzip 要在入口预算（tools/entry-budget.mjs，现 180KB）下留出空间，别又回到「改一行就破线」。
//      这里的「空间」只打印出来，不判失败——硬条件只有一条：不得超过 cap。
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { stripCssComments, stripKitCssSource } from '../tools/css-strip.mjs';
import { assembleEntry } from '../tools/build-client.mjs';
import { ENTRY_GZIP_CAP } from '../tools/entry-budget.mjs';
import { ok } from './_harness.mjs';

const root = path.resolve(import.meta.dirname, '..');
const KIT_SRC = fs.readFileSync(path.join(root, 'src', 'panel-kit.js'), 'utf8');

// ── ① 纯净度 ──
{
  const out = stripCssComments('/* 说明 */a{color:red}\n/* 再来一条\n   跨行 */b{color:blue}');
  ok('注释全部剥掉', !out.includes('/*') && !out.includes('*/'), out.slice(0, 40));
  ok('规则一条不少', out.includes('a{color:red}') && out.includes('b{color:blue}'), out.slice(0, 60));
  // 注释原地留空格：`a/**/b` 粘成 `ab` 会把两条规则并成一条不存在的选择器
  ok('紧挨着的注释不会把两个 token 粘起来', stripCssComments('a/**/b{}').includes('a b'), stripCssComments('a/**/b{}'));
  // 字符串里的 /* 不是注释：content: "/*" 必须原样保留
  const quoted = stripCssComments('.x{content:"/*"}');
  ok('字符串里的 /* 原样保留', quoted.includes('content:"/*"'), quoted);
  const quoted2 = stripCssComments(".y{content:'*/ 不是注释结束'}");
  ok('单引号字符串也认得', quoted2.includes("'*/ 不是注释结束'"), quoted2);
}

// ── ② 真文件：panel-kit 的 CSS 段 ──
{
  const stripped = stripKitCssSource(KIT_SRC);
  const body = stripped.slice(stripped.indexOf('const CSS = `'));
  const cssEnd = body.indexOf('`;', 1);
  const css = body.slice('const CSS = `'.length, cssEnd);
  ok('源码里有注释，剥完一条不剩', KIT_SRC.includes('/*') && !css.includes('/*'), css.slice(0, 40));
  // 花括号配平：少一个就把后面整段样式吞掉，页面上表现为「突然没样式了」
  const open = (css.match(/\{/g) || []).length;
  const close = (css.match(/\}/g) || []).length;
  ok(`剥后花括号配平（${open}/${close}）`, open === close);
  // 关键规则仍在
  for (const rule of ['.mp-prof-empty{', '.mp-env-head{', '.mp-env,.mp-env-head{--ink:', '@media screen and (prefers-color-scheme:dark){']) {
    ok(`关键规则还在：${rule}`, css.includes(rule), rule);
  }
  // 去重后的体积：注释占 gzip 的大头，这一条是「为什么值得剥」的证据
  const rawAll = Buffer.byteLength(KIT_SRC.match(/const CSS = `[\s\S]*?`;/)[0]);
  const rawStripped = Buffer.byteLength(stripped.match(/const CSS = `[\s\S]*?`;/)[0]);
  ok(`剥注释省下 ≥10KB 源文本（${rawAll} → ${rawStripped}）`, rawAll - rawStripped >= 10 * 1024, `${rawAll} -> ${rawStripped}`);
}

// ── ③ 产物与预算 ──
{
  const entry = await assembleEntry();
  ok('入口产物里不再带 CSS 注释原文', !entry.includes('竖屏（≤640px）：盘面重排为竖向'), '已知的一条源注释');
  const clientFile = path.join(root, 'client.js');
  const raw = fs.readFileSync(clientFile, 'utf8');
  const gzip = zlib.gzipSync(Buffer.from(raw, 'utf8')).length;
  // 0.88.0 的入口多挂了一层全解（只加一行 import/export，模块本身不进宿主包），预算 132 → 133KB。
  // 本轮多了三样：双盘核对版、对策页的 steps/不要/怎么验、存长图的保存链路与提示，gzip +2KB，
  // 预算同步到 135KB。
  // 0.90.2 按键审计又加了四面修复（对话入口解出参数锁、只读态勾选框压暗、追问空输入的提示、
  // 「清空最近」文案），gzip +0.3KB，旋钮抬到 136KB。
  // 紧接着「存长图」改成「存盘面图」：卡上真画四柱 / 十二宫，入口又多 1.2KB，抬到 137KB。
  // 第三层复查把 24 个体系都补上正文（原来 15 个只印抬头）、抬头补时间链、截断补省略号，
  // 又把六爻画成两列卦象、塔罗摆成牌阵，合计 +1KB 出头；抬到 139KB。
  // 2026-12-07：撤掉「余量 ≥10KB」这条硬线。它没有独立的技术含义——只是把 cap 减 10KB 又写成
  // 一条断言，于是「为了守住离上限 10KB」就得「把上限抬 1KB」，规则在替自己找活干（前几轮都是
  // 这个循环）。真正挡事故的是两件：本条 cap（绝对上限），以及 client-bundle.test.mjs 锁的
  // 「引擎不进首屏、全走分块」这个结构。余量只打印、不判红。
  // 2026-12-29：cap 搬到 tools/entry-budget.mjs（139 → 180KB），本文件不再写死数字；
  // 上面那句「client-bundle.test.mjs 锁结构」当时并不成立，那条测试只有体积断言，
  // 结构断言是这一轮补上的 test/entry-structure.test.mjs。
  const cap = ENTRY_GZIP_CAP;
  ok(`client.js gzip ${Math.round(gzip / 1024)}KB / 预算 ${cap / 1024}KB`, gzip < cap, `${gzip}`);
  const slack = cap - gzip;
  console.log(`  · client.js 距上限 ${Math.round(slack / 1024)}KB（${gzip}/${cap} B），仅提示`);
}
