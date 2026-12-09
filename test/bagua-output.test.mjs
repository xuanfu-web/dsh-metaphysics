// B1-2 · 流年接线与渲染：参数、区间、三段时间、lite/full 差异、预算。
import fs from 'node:fs';
import { ok, eq } from './_harness.mjs';
import { apply } from '../index.js';
import { compute } from '../engine/index.js';
import { examYearOf } from '../engine/school-year.js';

const target = JSON.parse(fs.readFileSync('test/fixtures/bagua/target-chart.json', 'utf8')).args;
const tools = [];
apply({ tools: { register: (d) => { tools.push(d); return () => {}; } }, effect: (f) => f() });
const chart = tools.find((t) => t.name === 'metaphysics_chart');
const help = tools.find((t) => t.name === 'metaphysics_help');
const call = (a) => chart.execute(a);
const text = (a, v) => chart.output.render(a, v).map((x) => x.text).join('\n');

// ── 一、参数存在且被 help 收录 ─────────────────────────────
{
  const h = await help.execute({ key: 'baguaYears' });
  ok('help 收录 baguaYears', /auto/.test(String(h.text)) && /YYYY-YYYY/.test(String(h.text)));
  const h2 = await help.execute({ key: 'baguaWindow' });
  ok('help 收录 baguaWindow', /1–3|1-3/.test(String(h2.text)));
}

// ── 二、auto：中考年起；长度可复算 ──────────────────────────
{
  const args = { ...target, baguaCard: 'full', baguaYears: 'auto' };
  const r = await call(args);
  ok('auto 挂上 years', !!r.bagua && !!r.bagua.years && !r.baguaError, r.baguaError || '');
  const y = r.bagua.years;
  const birth = compute(target).input.civil.year;
  // 起点＝中考年（按入学截止日推，生日在 8/31 后会晚一年），不再写死出生年 + 15
  eq('auto 起点＝中考年', y.from, examYearOf(compute(target), 'middle') ?? birth + 15);
  eq('auto 区间长度可复算', y.items.length, y.to - y.from + 1);
  eq('逐年卡与区间对齐', y.items[0].year, y.from);
  eq('末年为今年', y.items[y.items.length - 1].year, y.to);
  const t = text(args, r);
  ok('文本含【大运】段', /【大运】/.test(t));
  ok('文本含【逐年总览】', /【逐年总览】/.test(t));
  // 总览行：年｜干支｜评级｜一句话结论｜关键关系 —— 恰 5 格（v7 §3.3 ②）
  const rows = (t.match(/^[\s\u3000]*\d{4}｜[^\n]*$/gm) || []);
  eq('总览行数与年数一致', rows.length, y.items.length);
  ok('总览表恰 5 列', rows.every((row) => row.trim().split('｜').length === 5),
    JSON.stringify(rows.find((row) => row.trim().split('｜').length !== 5) || ''));
  // P0 细节块：四栏齐（人/事/时/地），且每格非空（v7 §3.3 ③）
  const details = (t.match(/^[\s\u3000]*· \d{4}｜[^\n]*$/gm) || []);
  ok('P0 细节块四栏齐', details.length > 0 && details.every((d) => ['人｜', '事｜', '果｜', '时｜', '地｜'].every((k) => d.includes(k)) && !/人｜｜|事｜｜|时｜｜|地｜｜/.test(d)),
    JSON.stringify(details[0] || ''));
}

// ── 三、显式区间与 past ────────────────────────────────────
{
  const r = await call({ ...target, baguaCard: 'lite', baguaYears: '2018-2020' });
  eq('显式区间长度', r.bagua.years.items.length, 3);
  eq('显式区间起点', r.bagua.years.from, 2018);
  const p = await call({ ...target, baguaCard: 'lite', baguaYears: 'past' });
  eq('past 起点＝出生年', p.bagua.years.from, 1997);
}

// ── 四、window 生效 ────────────────────────────────────────
{
  const r = await call({ ...target, baguaCard: 'full', baguaYears: '2021-2021', baguaWindow: 1 });
  const first = r.bagua.years.items[0];
  const anyBlock = first.blocks[0];
  ok('window=1 时应期月 ≤1', !anyBlock || (anyBlock.yingqi || []).length <= 1, JSON.stringify(anyBlock && anyBlock.yingqi));
  const r3 = await call({ ...target, baguaCard: 'full', baguaYears: '2021-2021', baguaWindow: 3 });
  const b3 = r3.bagua.years.items[0].blocks[0];
  ok('window=3 时应期月 ≤3', !b3 || (b3.yingqi || []).length <= 3);
}

// ── 五、off 无年份、无文本 ─────────────────────────────────
{
  const r = await call({ ...target });
  ok('off 无 years', r.bagua === undefined);
  ok('off 文本无逐年总览', !/【逐年总览】/.test(text({ ...target }, r)));
}

// ── 六、lite 与 full 的块数差异（fallback 只进 full）───────
{
  const lite = await call({ ...target, baguaCard: 'lite', baguaYears: '2018-2026' });
  const full = await call({ ...target, baguaCard: 'full', baguaYears: '2018-2026' });
  const liteBlocks = lite.bagua.years.items.reduce((n, y) => n + y.blocks.length, 0);
  const fullBlocks = full.bagua.years.items.reduce((n, y) => n + y.blocks.length, 0);
  ok('full 块数 ≥ lite', fullBlocks >= liteBlocks, `${fullBlocks}/${liteBlocks}`);
  ok('lite 跳过 fallback 年', lite.bagua.years.items.every((y) => y.fallback || y.blocks.length >= 1));
}

// ── 七、工具定义预算 ───────────────────────────────────────
{
  const def = tools.find((t) => t.name === 'metaphysics_chart');
  const len = JSON.stringify({ name: def.name, description: def.description, parameters: def.parameters }).length;
  ok('工具定义 ≤14500', len <= 14500, `${len}`);
  ok('余量 ≥50', 14500 - len >= 50, `${14500 - len}`);
}