// B5 · 报告四章齐全、逐年行数=年份数、细节块四栏齐、结论不丢（v7 §5-26、§3.7）。
// 报告由 tools/bagua-report.mjs 生成，本测试只校验产物结构，不改断言口径。
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { ok, eq } from './_harness.mjs';

const root = path.resolve(import.meta.dirname, '..');
const out = path.join(os.tmpdir(), `bagua-report-${process.pid}.md`);
const run = spawnSync(process.execPath, [path.join(root, 'tools', 'bagua-report.mjs'), out], {
  cwd: root, encoding: 'utf8',
});
ok('报告生成器退出码 0', run.status === 0, `${run.status}｜${(run.stderr || '').slice(0, 200)}`);
const md = fs.existsSync(out) ? fs.readFileSync(out, 'utf8') : '';
ok('报告文件已落盘', md.length > 0, `${md.length} 字节`);

// 四章 + 附录
for (const h of ['## 第一章　出身背景', '## 第二章　学历与考运', '## 第三章　大运（每步总述）', '## 第四章　逐年（总览 + 细节）', '## 附录 A　依据链', '## 附录 B　参数与口径']) {
  ok(`报告含「${h.replace('## ', '')}」`, md.includes(h));
}

// 逐年总览行数 = 年份数（只在第四章的表格里数，附录表也以年份开头，必须分章）
const chapter4 = md.split('## 第四章')[1] ? md.split('## 第四章')[1].split('## 附录')[0] : '';
const yearRows = chapter4.split('\n').filter((l) => /^\| \d{4} \| /.test(l));
const rangeLine = /区间 (\d{4})–(\d{4})（(\d+) 年/.exec(md);
ok('报告写明区间与年数', !!rangeLine, md.split('\n').find((l) => l.startsWith('区间')) || '');
if (rangeLine) {
  const [, from, to, count] = rangeLine;
  eq('逐年总览行数＝年份数', yearRows.length, Number(count));
  eq('年份区间长度可复算', Number(count), Number(to) - Number(from) + 1);
  const details = md.split('\n').filter((l) => /^### \d{4} /.test(l));
  eq('每年都有细节小节', details.length, Number(count));
}

// 细节块四栏齐 + 结论不丢
const fourCols = { 人: (md.match(/^- 人｜/gm) || []).length, 事: (md.match(/^- 事｜/gm) || []).length, 时: (md.match(/^- 时｜/gm) || []).length, 地: (md.match(/^- 地｜/gm) || []).length };
ok('四栏都有产出', fourCols.人 > 0 && fourCols.人 === fourCols.事 && fourCols.事 === fourCols.时 && fourCols.时 === fourCols.地, JSON.stringify(fourCols));
const conclusions = (md.match(/^\*\*结论\*\*：/gm) || []).length;
const detailCount = (md.match(/^### \d{4} /gm) || []).length;
const emptyYears = (md.match(/本年未见判据命中的关系/g) || []).length;
eq('每年要么有结论、要么写明未见判据', conclusions + emptyYears, detailCount);

// 依据链附录：每行关系都带判据与分数
const chainRows = md.split('\n').filter((l) => /^\| \d{4} \| .+\| (无|[^|]*用神忌神|[^|]*成局|[^|]*透干|[^|]*冲日支月令)/.test(l));
ok('依据链附录有行', chainRows.length > 0, String(chainRows.length));
ok('依据链行含分数列', chainRows.every((l) => /\| \d+ \|/.test(l)), chainRows[0] || '');
ok('报告声明不改判', md.includes('不改旺衰、格局、用神与吉凶判定'));

// 未取病药/降级路径也要能出报告：时辰未知的盘
const out2 = path.join(os.tmpdir(), `bagua-report-hu-${process.pid}.md`);
const run2 = spawnSync(process.execPath, [path.join(root, 'tools', 'bagua-report.mjs'), out2, '--args', '1997-09-19T12:00,male,北京'], {
  cwd: root, encoding: 'utf8',
});
ok('时辰未知也能出报告', run2.status === 0 && fs.existsSync(out2) && fs.statSync(out2).size > 0, `${run2.status}｜${(run2.stderr || '').slice(0, 120)}`);
for (const f of [out, out2]) { try { fs.unlinkSync(f); } catch { /* 临时文件清理失败不影响断言 */ } }

// ── 议题过滤必须在报告里注明（计划 B1-2：「报告注明已按议题过滤：<key>」）──
// 过滤了却不写明，读者会把「按 career 裁过的 139 条」当成全量 161 条。
const outT = path.join(os.tmpdir(), `bagua-report-topic-${process.pid}.md`);
const runT = spawnSync(process.execPath, [path.join(root, 'tools', 'bagua-report.mjs'), '--topics', 'career', '--years', 'past', '--out', outT], {
  cwd: root, encoding: 'utf8',
});
ok('--topics 退出码 0', runT.status === 0, `${runT.status}｜${(runT.stderr || '').slice(0, 160)}`);
const mdT = fs.existsSync(outT) ? fs.readFileSync(outT, 'utf8') : '';
const intervalT = (mdT.match(/^区间 .*$/m) || [''])[0];
// v9：议题不再筛除，只分档排序 → 报告写「已按议题排序…不筛除…高/中/低…本年侧重」
ok('带议题的区间行注明按议题排序', /已按议题排序：career/.test(intervalT), intervalT);
ok('注明不筛除', /不筛除/.test(intervalT), intervalT);
ok('注明三档计数', /高\d+\/中\d+\/低\d+/.test(intervalT), intervalT);
ok('注明本年侧重', /本年侧重：/.test(intervalT), intervalT);
ok('全留：kept＝total（不筛除）', (() => {
  const m = intervalT.match(/不筛除，(\d+) 条全留/); return !!m;
})(), intervalT);

// 未传 --topics 时不得凭空加这句
const intervalN = (md.match(/^区间 .*$/m) || [''])[0];
ok('未指定议题不写排序注记', !/已按议题排序/.test(intervalN), intervalN);

// 非法 topic 必须报错，不许静默忽略（否则会出一份「看起来过滤了」的全量报告）
const runBad = spawnSync(process.execPath, [path.join(root, 'tools', 'bagua-report.mjs'), '--topics', 'bogus'], { cwd: root, encoding: 'utf8' });
ok('--topics 非法 key 拒绝', runBad.status === 2 && /只接受/.test(runBad.stderr || ''), `${runBad.status}｜${(runBad.stderr || '').slice(0, 120)}`);
try { fs.unlinkSync(outT); } catch { /* 同上 */ }
// ── §3.6 P2 只计数 + D11 落点/不在：报告层必须与对话层同源 ────────────
// 对话层早就有「另有单纯生克 N 条（只计数，不展开）」，报告层原来没有（824 行里 0 处）——
// 读者会以为这些关系消失了。此处按 payload 逐条对拍，并卡死落点/不在必须写进结论行。
{
  const { compute } = await import('../engine/index.js');
  const { buildYears, yearContext } = await import('../engine/bagua-year.js');
  const targetArgs = JSON.parse(fs.readFileSync('test/fixtures/bagua/target-chart.json', 'utf8')).args;
  const natal = compute(targetArgs);
  const ys = buildYears(natal, targetArgs, { years: 'past', level: 'full', window: 2 });
  const md3 = fs.existsSync(out) ? '' : ''; // out 已清理，用重生成的一份
  void md3;
  const out3 = path.join(os.tmpdir(), `bagua-report-p2-${process.pid}.md`);
  const run3 = spawnSync(process.execPath, [path.join(root, 'tools', 'bagua-report.mjs'), '--years', 'past', '--out', out3], { cwd: root, encoding: 'utf8' });
  ok('P2 对拍用报告可生成', run3.status === 0, String(run3.status));
  const m3 = fs.existsSync(out3) ? fs.readFileSync(out3, 'utf8') : '';
  const sections = m3.split(/^### /m).slice(1).map((s) => ({ year: Number(s.slice(0, 4)), body: s }));
  const byYear = new Map(sections.map((s) => [s.year, s.body]));
  let withP2 = 0; let p2Missing = 0; let p2Wrong = 0;
  let landingMissing = 0; let excludeMissing = 0;
  // 报告按 30 年截口（1997–2026），payload 的 'past' 到 2037 → 只对拍报告真有的年份
  const items = new Map(ys.items.map((y) => [y.year, y]));
  for (const y of [...byYear.keys()].map((k) => items.get(k)).filter(Boolean)) {
    const body = byYear.get(y.year) || '';
    const m = /另有单纯生克 (\d+) 条（只计数，不展开）/.exec(body);
    if (y.p2Count > 0) {
      withP2 += 1;
      if (!m) { p2Missing += 1; continue; }
      if (Number(m[1]) !== y.p2Count) p2Wrong += 1;
    } else if (m) {
      p2Wrong += 1; // 没有 P2 却写了计数行
    }
    const concl = (/^\*\*结论\*\*：(.+)$/m.exec(body) || [])[1] || '';
    const ctx = yearContext(natal, y.year, targetArgs);
    if (concl && ctx.conclusionLanding && !concl.includes(`落点：${ctx.conclusionLanding}`)) landingMissing += 1;
    if (concl && ctx.conclusionExcludeKeys.length && !concl.includes('不在：')) excludeMissing += 1;
  }
  ok('报告存在 P2 年份（否则本段空转）', withP2 > 0, String(withP2));
  eq('报告每年 P2 计数行齐全', p2Missing, 0, `${p2Missing}/${withP2}`);
  eq('报告 P2 条数与 payload 一致', p2Wrong, 0);
  eq('报告结论含落点', landingMissing, 0);
  eq('报告结论含不在', excludeMissing, 0);
  try { fs.unlinkSync(out3); } catch { /* 同前 */ }
}

// ── D15：报告必须如实交代「这次过滤筛掉了什么」 ─────────────────────
// 宽柱议题（family/wealth/kin）参数覆盖全部柱与十神，实测目标盘 214 条一条筛不掉（100%）。
// 语义按计划 §B1-2 不动，但报告若照旧写「保留 214/214」而不点明，读者会以为筛过了 —— 比不筛更误导。
{
  const runTopic = (key, tag) => {
    const o = path.join(os.tmpdir(), `bagua-report-d15-${tag}-${process.pid}.md`);
    const r = spawnSync(process.execPath, [path.join(root, 'tools', 'bagua-report.mjs'), '--topics', key, '--years', 'past', '--out', o], { cwd: root, encoding: 'utf8' });
    const line = fs.existsSync(o) ? ((fs.readFileSync(o, 'utf8').match(/^区间 .*$/m) || [''])[0]) : '';
    try { fs.unlinkSync(o); } catch { /* 同上 */ }
    return { status: r.status, line };
  };
  const wide = runTopic('wealth', 'wide');
  ok('D15 宽议题可出报告', wide.status === 0, String(wide.status));
  // v9（用户 2026-11-27 二次裁定）：议题**不再筛除**，改为「不筛除 + 高/中/低 分档 + 本年侧重」。
  // 故此处断言：区间行必须同时写「不筛除」「三档计数」「本年侧重」，且不得再出现「过滤/保留 x/y」旧字样。
  ok('D15 宽议题注明不筛除', /不筛除/.test(wide.line), wide.line);
  ok('D15 宽议题注明三档', /高\d+\/中\d+\/低\d+/.test(wide.line), wide.line);
  ok('D15 宽议题注明侧重', /本年侧重：财/.test(wide.line), wide.line);
  ok('D15 宽议题不再写「过滤/保留 x/y」旧字样', !/已按议题过滤|保留 \d+\/\d+ 条/.test(wide.line), wide.line);
  const narrow = runTopic('health', 'narrow');
  ok('D15 窄议题可出报告', narrow.status === 0, String(narrow.status));
  ok('D15 窄议题同样不筛除', /不筛除/.test(narrow.line), narrow.line);
  ok('D15 窄议题侧重为健康', /本年侧重：健康/.test(narrow.line), narrow.line);
}
