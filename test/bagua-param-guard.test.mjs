// 卦象层参数严格校验 + 流年跨度上限 + brief 档裁剪 + 灵签 except 校验。
// 起因：0.87.4 复查发现 baguaCard/baguaWindow/baguaYears 非法值静默降级（'FULL' 按 lite、
// '0000-9999' 让整层消失），且 full 档对出生早的人默认就能返回几十万字。
import { ok, eq } from './_harness.mjs';
import { apply } from '../index.js';
import { compute } from '../engine/index.js';
import { baguaSections } from '../engine/interpret.js';
import { buildYears } from '../engine/bagua-year.js';
import { BAGUA_YEARS_MAX } from '../engine/bagua-year.js';
import { buildGuanyin } from '../engine/guanyin.js';

const tools = [];
apply({ tools: { register: (d) => { tools.push(d); return () => {}; } }, effect: (f) => f() });
const chart = tools.find((t) => t.name === 'metaphysics_chart');
const call = (a) => chart.execute(a);
const text = (a, v) => chart.output.render(a, v).map((x) => x.text).join('\n');

const NEW = { system: 'bazi', datetime: '1990-05-12T14:30', gender: 'male' };
const OLD = { system: 'bazi', datetime: '1930-05-12T14:30', gender: 'male' };

const reject = async (label, args, word) => {
  let err = null;
  try { await call(args); } catch (e) { err = e; }
  const msg = String((err && err.message) || err || '');
  ok(`${label}：被拒`, !!err && /E_INPUT/.test(msg), msg.slice(0, 80));
  ok(`${label}：文案点明是哪个参数`, !err || msg.includes(word), msg.slice(0, 80));
};

// ── baguaCard：只认 off / lite / full ─────────────────────────────
// 带空格的 'lite ' 与 ' 2000-2020 ' 在更早一步就被 trim 归一，属正常归一化，不在拒绝之列
for (const v of [true, 1, 'FULL', 'hole']) {
  await reject(`baguaCard=${JSON.stringify(v)}`, { ...NEW, baguaCard: v }, 'baguaCard');
}
const lite = await call({ ...NEW, baguaCard: 'lite' });
ok('baguaCard=lite 仍正常出层', !!lite.bagua && Array.isArray(lite.bagua.topics) && lite.bagua.topics.length > 0);
const off = await call({ ...NEW, baguaCard: 'off' });
ok('baguaCard=off 不出层', !off.bagua && !off.baguaError);
const offEmpty = await call({ ...NEW, baguaCard: '' });
ok('baguaCard 空串按没给处理（= off）', !offEmpty.bagua && !offEmpty.baguaError);

// ── baguaWindow：只认 1–3 的整数 ─────────────────────────────────
for (const v of [-1, 0, 4, 99, 1.5, 'two']) {
  await reject(`baguaWindow=${JSON.stringify(v)}`, { ...NEW, baguaCard: 'lite', baguaWindow: v }, 'baguaWindow');
}
const w2 = await call({ ...NEW, baguaCard: 'lite', baguaWindow: '3' });
ok('baguaWindow 数字串 "3" 归一成 3', w2.bagua.years.window === 3);

// ── baguaYears：只认 auto / past / YYYY-YYYY，且不倒置、不越界、不超长 ──
for (const v of ['garbage', '1990-13', 12345, '2020', '2020-2030-2040']) {
  await reject(`baguaYears=${JSON.stringify(v)}`, { ...NEW, baguaCard: 'lite', baguaYears: v }, 'baguaYears');
}
await reject('baguaYears 起止倒置', { ...NEW, baguaCard: 'lite', baguaYears: '2050-2000' }, '倒置');
await reject('baguaYears 越过下界', { ...NEW, baguaCard: 'lite', baguaYears: '0000-0039' }, '可计算范围');
await reject('baguaYears 越过上界', { ...NEW, baguaCard: 'lite', baguaYears: `2400-${2400 + BAGUA_YEARS_MAX}` }, '可计算范围');
await reject(`baguaYears 超过 ${BAGUA_YEARS_MAX} 年`, { ...NEW, baguaCard: 'lite', baguaYears: '1900-2100' }, `最多 ${BAGUA_YEARS_MAX} 年`);
await reject(`baguaYears 恰好 ${BAGUA_YEARS_MAX + 1} 年也拒`, { ...NEW, baguaCard: 'lite', baguaYears: `2000-${2000 + BAGUA_YEARS_MAX}` }, 'baguaYears');
const spanOk = await call({ ...NEW, baguaCard: 'lite', baguaYears: `2000-${2000 + BAGUA_YEARS_MAX - 1}` });
ok(`baguaYears 恰好 ${BAGUA_YEARS_MAX} 年可用`, spanOk.bagua.years.items.length === BAGUA_YEARS_MAX && !spanOk.baguaError);
const oneYear = await call({ ...NEW, baguaCard: 'lite', baguaYears: '2015-2015' });
ok('单年区间仍可用', oneYear.bagua.years.items.length === 1);

// ── auto / past 跨度超限：只留最近 N 年，并写明裁掉了哪段 ──────────
const oldPast = await call({ ...OLD, baguaCard: 'lite', baguaYears: 'past' });
const nowYear = new Date().getFullYear();
ok('past 超限时只留最近 N 年', oldPast.bagua.years.items.length === BAGUA_YEARS_MAX, String(oldPast.bagua.years.items.length));
ok('past 超限时 to 仍是今年', oldPast.bagua.years.to === nowYear);
eq('past 超限时 clipped.from 等于出生年', oldPast.bagua.years.clipped && oldPast.bagua.years.clipped.from, 1930);
ok('文本里写明早年未列', /早于 \d{4} 的年份未列（1930–\d{3,4}，单次最多 \d+ 年/.test(text({ ...OLD, baguaCard: 'lite', baguaYears: 'past' }, oldPast)));
const youngPast = await call({ ...NEW, baguaCard: 'lite', baguaYears: 'past' });
ok('past 未超限时不写 clipped', youngPast.bagua.years.items.length <= BAGUA_YEARS_MAX && !youngPast.bagua.years.clipped);
ok('auto 未超限时不写 clipped', !(await call({ ...NEW, baguaCard: 'lite', baguaYears: 'auto' })).bagua.years.clipped);
// 引擎层直接调用也受同一上限保护
const nat = compute(OLD);
const by = buildYears(nat, OLD, { years: 'past', level: 'lite', window: 2, topics: [], nowYear });
eq('引擎 buildYears 直接调用同样封顶', by.items.length, BAGUA_YEARS_MAX);

// ── brief 档：逐年只给总览表 ──────────────────────────────────────
const fullBrief = await call({ ...OLD, baguaCard: 'full', withInterpret: true, detail: 'brief', baguaYears: 'past' });
const briefText = text({ ...OLD, baguaCard: 'full', withInterpret: true, detail: 'brief', baguaYears: 'past' }, fullBrief);
ok('brief 档仍有逐年总览', /【逐年总览】/.test(briefText));
ok('brief 档不再逐年展开分档与取象', !/分档｜/.test(briefText) && !briefText.includes('｜人｜'), String(briefText.length));
ok('brief 档写明怎么看分年取象', /brief 档只列总览/.test(briefText));
const fullLean = await call({ ...OLD, baguaCard: 'full', withInterpret: true, detail: 'lean', baguaYears: 'past' });
ok('lean 档仍逐年展开', /分档｜/.test(text({ ...OLD, baguaCard: 'full', withInterpret: true, detail: 'lean', baguaYears: 'past' }, fullLean)));
const fullNoDetail = await call({ ...OLD, baguaCard: 'full', baguaYears: 'past' });
ok('不带 withInterpret（面板/默认）时卦象层不受 brief 裁剪', /分档｜/.test(text({ ...OLD, baguaCard: 'full', baguaYears: 'past' }, fullNoDetail)));
// 体积上限：40 年 × full 一年近两千字，封顶后不应再出现几十万字
ok('full+brief 封顶后文本 < 6 万字', briefText.length < 60000, String(briefText.length));
ok('full+lean 封顶后文本 < 15 万字', text({ ...OLD, baguaCard: 'full', withInterpret: true, detail: 'lean', baguaYears: 'past' }, fullLean).length < 150000);
// baguaSections 只读 r.interpretTier，不改解析对象
const sec = baguaSections({ ...fullBrief, interpretTier: undefined });
ok('去掉 interpretTier 后同一条结果又展开逐年取象', /分档｜/.test(sec[0].text));

// ── 灵签 except：给了就得是 1–100 ────────────────────────────────
for (const v of [101, 0, -3, 1.5, 'abc']) {
  let err = null;
  try { buildGuanyin({ seed: 7, except: v }); } catch (e) { err = e; }
  ok(`灵签 except=${JSON.stringify(v)} 被拒`, !!err && err.code === 'E_INPUT' && String(err.message).includes('except'));
}
ok('灵签 except 合法值仍可用', Number.isInteger(buildGuanyin({ seed: 7, except: 50 }).meta.no));
ok('灵签 except 留空仍可用', Number.isInteger(buildGuanyin({ seed: 7 }).meta.no));

// ── 工具定义：参数说明里写明上限，模型不用试错 ────────────────────
ok('baguaYears 说明写了年数上限', JSON.stringify(chart.parameters).includes(`YYYY-YYYY（≤${BAGUA_YEARS_MAX} 年）`));
