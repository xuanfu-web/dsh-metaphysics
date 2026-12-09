// B1 · 关系两端取象（第三轮复核版）：判据可分辨、受方正确、尾注不截、五档措辞、p0 一致。
import fs from 'node:fs';
import { ok, eq } from './_harness.mjs';
import { compute } from '../engine/index.js';
import {
  yearContext, buildYearCard, buildDayunSections, yingqiMonths, endOf,
  examBlock, P0_CAP, P0_TYPES, P0_SHARE, WHY_ENUM, TONE, TONE_KEYS,
} from '../engine/bagua-year.js';
import { RELATION_MEANING } from '../engine/bagua-relate.js';
import { ziweiIndexOf, ziweiScoreOfRelation } from '../engine/bagua-ziwei.js';
import { BAGUA_CORE } from '../engine/bagua-core.js';

const target = JSON.parse(fs.readFileSync('test/fixtures/bagua/target-chart.json', 'utf8')).args;
const fixture = JSON.parse(fs.readFileSync('test/fixtures/bagua/baseline-charts.json', 'utf8'))[0].args;
const charts = [
  { name: '夹具盘(1990)', args: fixture, natal: compute(fixture) },
  { name: '目标盘(1997)', args: target, natal: compute(target) },
];

// ── 一、端 ───────────────────────────────────────────────────
{
  const n = charts[1].natal;
  const e = endOf(n, 'year', n.pillars.year.stem, n.pillars.year.branch, { favorTG: new Set(['正财']) });
  ok('端：干支两位', e.gz === `${e.stem}${e.branch}`);
  ok('端：藏干标「藏」且 why 单值枚举', e.hidden.every((h) => h.label === '藏' && WHY_ENUM.includes(h.why)));
  ok('端：干/支气卦与位卦三全', !!(BAGUA_CORE[e.guaQi] && BAGUA_CORE[e.guaBranchQi] && BAGUA_CORE[e.guaWei]));
  eq('端：气位分按支气卦复算', e.qiWeiFen, e.guaBranchQi !== e.guaWei);
}

// ── 二、应期与考运 ──────────────────────────────────────────
eq('应期 window=1', yingqiMonths('丑', 1).length, 1);
ok('应期含刑（子刑卯）', yingqiMonths('子', 3).some((x) => x.why === '刑' && x.branch === '卯'));
eq('夹具盘中考 2005', examBlock(charts[0].natal, 2005).stage, 'middle');
// 目标盘 1997-09-19：生日在 8/31 之后，标准学制晚一年入学，高考 2016（旧的「出生年+18」给 2015）
eq('目标盘高考 2016', examBlock(charts[1].natal, 2016).stage, 'high');
eq('目标盘 2015 不再算高考年', examBlock(charts[1].natal, 2015), null);

// ── 三、全量：结构、判据可分辨、p0 一致、尾注、五档 ─────────
const whySeen = new Set();
let touHits = 0;
let relTotal = 0;
let candTotal = 0;
const FORBID = {
  大吉: /受阻|冲散则另起|磨过头|难脱身|宜止损/,
  吉: /受阻|冲散则另起|磨过头|难脱身/,
  平: /能突破|可大成|冲散则另起|受阻/,
  忌: /能突破|可大成|磨到位则通|合住则成/,
  大忌: /能突破|可大成|磨到位则通|合住则成/,
};
for (const { name, args, natal } of charts) {
  let sumP0 = 0; let sumRel = 0;
  for (let y = 2001; y <= 2026; y += 1) {
    const c = yearContext(natal, y, args);
    const rep = compute({ ...args, asOf: `${y}-06-01T12:00` });
    sumP0 += c.p0.length; sumRel += c.relations.length;
    candTotal += c.candidateCount; relTotal += c.relations.length;

    eq(`${name} ${y} 评级原样`, c.rating, rep.liunian[0].luck.tier);
    eq(`${name} ${y} 不丢关系`, c.p0.length + c.p1.length, c.relations.length);
    ok(`${name} ${y} 分数逐项复算`, c.relations.every((r) => Object.values(r.scoreParts).reduce((a, b) => a + b, 0) === r.score));
    ok(`${name} ${y} 理由四条枚举`, c.relations.every((r) => r.reasons.every((x) => ['用神忌神', '成局', '冲日支月令', '透干'].includes(x))));
    ok(`${name} ${y} chengju.kind 实际种类`, c.relations.every((r) => (r.chengju.is ? r.chengju.kind.length === 1 && r.chengju.kind[0] === r.type : r.chengju.kind.length === 0)));
    // B1 期口径（计划 B1-1 修订 #4）：ziweiScore 固定 0 + ziweiPending:true，B2-3 才接真值。
    // 若已接真值，则必须可复算——两种形态都禁「恒 0 且无 pending」的死字段。
    ok(`${name} ${y} ziwei 要么 pending 恒0、要么可复算`, c.relations.every((r) => (r.ziweiPending === true
      ? r.ziweiScore === 0
      : r.ziweiScore === ziweiScoreOfRelation(r, ziweiIndexOf(natal)) && Number.isInteger(r.ziweiScore) && r.ziweiScore >= 0 && r.ziweiScore <= 2)));
    ok(`${name} ${y} p0 标记与数组一致`, JSON.stringify(c.relations.filter((r) => r.p0)) === JSON.stringify(c.p0));
    ok(`${name} ${y} 排序按分数降序`, c.relations.every((r, i) => i === 0 || c.relations[i - 1].score >= r.score));
    ok(`${name} ${y} 结论 ≤80 字`, c.conclusion.length <= 80, `${c.conclusion.length}`);
    ok(`${name} ${y} 结论含评级`, c.conclusion.includes(c.rating));
    ok(`${name} ${y} 尾注不被截断`, c.p1.length === 0 ? true : /（另有 \d+ 条未展开）$/.test(c.conclusion), c.conclusion);
    ok(`${name} ${y} 五档措辞不矛盾`, !FORBID[c.rating] || !FORBID[c.rating].test(c.conclusion), `${c.rating}｜${c.conclusion}`);
    ok(`${name} ${y} 无紫微/体用`, !/紫微|体用/.test(JSON.stringify(c)));
    if (c.relations.length > P0_CAP) ok(`${name} ${y} 有上限时留 P1`, c.p0.length < c.relations.length);

    for (const r of c.relations) {
      if (r.type === '克') ok(`${name} ${y} 克受方取 Y 端`, r.text.endsWith(r.B.stem), `${r.text} vs ${r.B.stem}`);
      if (r.reasons.includes('透干')) touHits += 1;
      for (const h of r.A.hidden) whySeen.add(h.why);
      for (const h of r.B.hidden) whySeen.add(h.why);
    }
  }
  ok(`${name} Σp0/Σrel ≤ 0.45`, sumP0 / sumRel <= 0.45, `${sumP0}/${sumRel}=${(sumP0 / sumRel).toFixed(3)}`);
  // 指标口径修正（质控 2026-11-24）：原先对「判据命中率」也卡 0.45，等于把「判据选择性」与
  // 「P0 输出篇幅」混为一个指标——候选 0.45 与 cap 0.35 本就不是同一件事。改为：
  // ① 单项判据不得恒定（0 会变成死判据，100% 会变成恒真判据）；② 篇幅由上面的 Σp0/Σrel 管。
  {
    let cand = 0; let rel = 0;
    const per = { 用神忌神: 0, 成局: 0, 冲日支月令: 0, 透干: 0 };
    for (let y = 2001; y <= 2026; y += 1) {
      const c = yearContext(natal, y, args);
      cand += c.candidateCount; rel += c.relations.length;
      for (const r of c.relations) for (const k of Object.keys(per)) if (r.reasons.includes(k)) per[k] += 1;
    }
    ok(`${name} 候选率单报（不得恒真）`, cand / rel < 0.95, `${cand}/${rel}=${(cand / rel).toFixed(3)}`);
    for (const [k, v] of Object.entries(per)) {
      ok(`${name} 判据「${k}」非恒定`, v > 0 && v < rel, `${v}/${rel}`);
    }
  }
}

// ── 四、判据不恒真：单项判据不得恒定，且透干不是 100% ────────
ok('候选率单报（不得恒真）', candTotal / relTotal < 0.95, `${candTotal}/${relTotal}=${(candTotal / relTotal).toFixed(3)}`);
ok('透干理由命中率 <100%', touHits < relTotal, `${touHits}/${relTotal}`);
ok('why 五值齐全（含参与关系/成局）', ['本气', '透干', '用神', '忌神', '成局', '参与关系'].every((w) => whySeen.has(w)), [...whySeen].join(','));

// ── 五、双盘 2018：评级与措辞一致 ───────────────────────────
{
  const a = yearContext(charts[0].natal, 2018, fixture);
  const b = yearContext(charts[1].natal, 2018, target);
  eq('夹具 2018 = 大吉', a.rating, '大吉');
  eq('目标 2018 = 大忌', b.rating, '大忌');
  ok('大吉年无负向句', !/受阻|冲散则另起|磨过头|难脱身/.test(a.conclusion), a.conclusion);
  ok('大忌年无乐观句', !/能突破|可大成/.test(b.conclusion), b.conclusion);
}

// ── 六、lite 只展开判据命中的 P0；fallback 只进 full ────────
{
  let checked = 0;
  for (const { natal, args } of charts) {
    for (let y = 2001; y <= 2026; y += 1) {
      const c = yearContext(natal, y, args);
      if (!c.fallback) continue;
      checked += 1;
      const lite = buildYearCard(natal, y, args, { level: 'lite' });
      const full = buildYearCard(natal, y, args, { level: 'full' });
      eq(`fallback 年 ${y} lite 不出块`, lite.blocks.length, 0);
      ok(`fallback 年 ${y} full 出块`, full.blocks.length >= 1);
    }
  }
  ok('fallback 样本存在（否则断言无意义）', checked > 0, String(checked));
}

// ── 七、大运与性能 ──────────────────────────────────────────
{
  const secs = buildDayunSections(charts[1].natal);
  ok('大运 theme 含干/支气卦与调候', /\/.*位.*调候/.test(secs[0].theme), secs[0].theme);
  ok('大运关键关系去重', secs.every((s) => new Set(s.keyRelations).size === s.keyRelations.length));
  ok('大运 hint 喜忌', /^喜/.test(secs[0].hint));
  const t0 = Date.now();
  for (let y = 2001; y <= 2026; y += 1) buildYearCard(charts[1].natal, y, target, { level: 'full' });
  ok('性能 26 年 <300ms', Date.now() - t0 < 300, `${Date.now() - t0}ms`);
}
// ── 十三、B5 报告（计划 §9 四条自动断言 + §5-26 行数=年份数）────────
// 报告是本功能的最终交付物，此前只有人眼核对；此段把它钉成机器可判。
// 断言全程取「报告文本 ↔ 工具负载」互证，不比对文案字面，避免改措辞就假红。
{
  const { spawnSync } = await import('node:child_process');
  const os = await import('node:os');
  const pathMod = await import('node:path');
  const out = pathMod.join(os.tmpdir(), `bagua-report-qc-${process.pid}.md`);
  const run = spawnSync(process.execPath, ['tools/bagua-report.mjs', '--out', out], { encoding: 'utf8' });
  ok('B5 报告脚本退出码 0', run.status === 0, String(run.stderr || '').slice(0, 160));
  ok('B5 报告落盘', fs.existsSync(out), out);
  const md = fs.existsSync(out) ? fs.readFileSync(out, 'utf8') : '';

  // 同参取负载：报告的默认盘与默认参数必须与这里完全一致（--years past / --window 2）
  const { apply } = await import('../index.js');
  const tools = [];
  apply({ tools: { register: (d) => { tools.push(d); return () => {}; } }, effect: (f) => f() });
  const chart = tools.find((t) => t.name === 'metaphysics_chart');
  const payload = await chart.execute({
    system: 'bazi', datetime: '1997-09-19T08:00', gender: 'male', address: '北京',
    baguaCard: 'full', baguaYears: 'past', baguaWindow: 2,
  });
  const b = payload.bagua;
  ok('B5 负载含 years', !!b && !!b.years, JSON.stringify(Object.keys(b || {})));

  // ① 四章标题齐全且顺序固定（v7 §3.7）
  const heads = (md.match(/^## .*$/gm) || []).map((s) => s.trim());
  // 计划 §9 要求附录分 A 依据链 / B 参数与口径，故这里是 4 章 + 2 附录
  const order = ['## 第一章', '## 第二章', '## 第三章', '## 第四章', '## 附录A', '## 附录B'];
  eq('B5 章标题数量＝4 章 + 附录A + 附录B', heads.length, order.length, heads.join(' ‖ '));
  // 标题里带全角空格（"## 附录　依据链"），比对前统一剥掉空白，否则切片位置会差一格
  const norm = (h) => h.replace(/[\s\u3000]/g, '');
  // 只比「## + 第N章 / ## + 附录」这个骨架，章名正文不进比对（改措辞不该红）
  const skeleton = (h) => ((norm(h).match(/^##(?:第[一二三四]章|附录[AB])/) || [''])[0]);
  eq('B5 章标题顺序固定', heads.map(skeleton).join(','), order.map(skeleton).join(','), heads.join(' ‖ '));

  // ② 第四章总览表：数据行数 ＝ years.length，且恰 5 列（v7 §5-26）
  const ch4 = md.slice(md.indexOf('## 第四章'), md.indexOf('## 附录'));
  const rows = ch4.split('\n').filter((l) => /^\|\s*\d{4}\s*\|/.test(l));
  eq('B5 总览表数据行数＝年份数', rows.length, b.years.items.length, `${rows.length} vs ${b.years.items.length}`);
  const header = ch4.split('\n').find((l) => /^\|\s*年\s*\|/.test(l)) || '';
  eq('B5 总览表恰 5 列', (header.match(/\|/g) || []).length - 1, 5, header);

  // ③ 附录依据链关系条数 ＝ 全量 relations 条数（每年每个关系块一行）
  const app = md.slice(md.indexOf('## 附录'));
  const relRows = app.split('\n').filter((l) => /^\|\s*\d{4}\s*\|/.test(l));
  const relTotal = b.years.items.reduce((n, y) => n + (y.blocks || []).length, 0);
  eq('B5 附录关系条数＝全量 relations', relRows.length, relTotal, `${relRows.length} vs ${relTotal}`);

  // ④ 每年都有小节标题（有块的写四栏，无块的写「未见判据命中」），不得静默漏年
  const secs = (ch4.match(/^### \d{4} /gm) || []).length;
  eq('B5 逐年小节数＝年份数', secs, b.years.items.length, `${secs} vs ${b.years.items.length}`);

  // ⑤ 有块之年四栏齐（人/事/时/地），不得缺栏
  const withBlocks = b.years.items.filter((y) => (y.blocks || []).length > 0);
  ok('B5 有判据之年非空（否则四栏无从验）', withBlocks.length > 0, String(withBlocks.length));
  const firstY = withBlocks[0];
  const segStart = md.indexOf(`### ${firstY.year} `);
  const seg = segStart >= 0 ? md.slice(segStart, segStart + 900) : '';
  for (const k of ['人', '事', '时', '地']) {
    ok(`B5 ${firstY.year} 四栏含「${k}」`, new RegExp(`- ${k}｜`).test(seg), seg.slice(0, 120));
  }

  // ⑥ 参数确实进了报告头（换盘不得静默沿用默认盘）
  ok('B5 报告头含取象层版本', /取象层版本：/.test(md), md.slice(0, 200));
  ok('B5 报告头盘与请求一致', md.includes('1997-09-19 08:00') && md.includes('男'), md.slice(0, 160));

  try { fs.unlinkSync(out); } catch (e) { /* 临时文件清理失败不影响验收 */ }
}
