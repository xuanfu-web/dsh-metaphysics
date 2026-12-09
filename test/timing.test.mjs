// 年龄轴与应期：三套口径混用是全项目最大的口径债，这里把每一处都钉住。
// 钉的是「换算规则」，不是某个盘的结论——所以用例全部用手算能验的整数。
import { ok, eq } from './_harness.mjs';
import fs from 'node:fs';
import path from 'node:path';
import * as Engine from '../engine/index.js';
import {
  AGE_CONVENTIONS, ageAtDate, ageAtYear, ageAxis, solarAgeSpan, dayunListOf,
  dayunStartYear, driftOf, driftReport, windowOf, mergeNearby, buildTimeline,
} from '../engine/timing.js';

const root = path.resolve(import.meta.dirname, '..');

const birth = { year: 1990, month: 5, day: 12 };

// —— 年龄两口径 ——
eq('口径只有 zhxu / solar 两种', AGE_CONVENTIONS.join(','), 'zhxu,solar');
eq('虚岁 = 年份 − 出生年 + 1', ageAtYear(2026, birth), 37);
eq('周岁 = 年份 − 出生年', ageAtYear(2026, birth, 'solar'), 36);
eq('出生当年虚岁 1', ageAtYear(1990, birth), 1);
eq('出生当年周岁 0', ageAtYear(1990, birth, 'solar'), 0);

// —— 具体日期上的周岁（这条正是 full-read 的 ageAt 写错的地方）——
eq('生日前一天还没满岁', ageAtDate({ year: 2026, month: 5, day: 11 }, birth), 35);
eq('生日当天算满岁', ageAtDate({ year: 2026, month: 5, day: 12 }, birth), 36);
eq('闰日生 2/28 仍是前一岁', ageAtDate({ year: 2026, month: 2, day: 28 }, { year: 2000, month: 2, day: 29 }), 25);
eq('闰日生 3/1 满岁', ageAtDate({ year: 2026, month: 3, day: 1 }, { year: 2000, month: 2, day: 29 }), 26);
eq('一年里周岁走过两档', solarAgeSpan(2026, birth), [35, 36]);

// —— 大运起点 ——
const fromDate = dayunStartYear({ fromDate: '1998-08-08 02:50', startAge: 9 }, birth);
eq('有 fromDate 就只用 fromDate', [fromDate.year, fromDate.from, fromDate.approximated], [1998, 'fromDate', false]);
const fallback = dayunStartYear({ startAge: 9 }, birth);
eq('没有 fromDate 才回退 birth+startAge，并标近似', [fallback.year, fallback.from, fallback.approximated], [1999, 'startAge', true]);
eq('两样都没有就 null，不瞎猜', dayunStartYear({}, birth).year, null);

eq('delta = 旧写法 − fromDate', driftOf({ fromDate: '1998-08-08', startAge: 9 }, birth).delta, 1);
eq('对齐时 delta 为 0', driftOf({ fromDate: '1999-08-08', startAge: 9 }, birth).delta, 0);
const rep = driftReport([{ fromDate: '1998-08-08', startAge: 9 }, { fromDate: '2008-08-08', startAge: 18 }], birth);
eq('汇总 total', rep.total, 2);
ok('零偏差的步不算 shifted', rep.shifted === 1, `shifted=${rep.shifted}`);
eq('汇总 maxAbs', rep.maxAbs, 1);

// —— 大运列表的三种形态（r.dayun 是对象，不是数组，这里最容易踩空）——
eq('认数组', dayunListOf([{ a: 1 }]).length, 1);
eq('认 {list}', dayunListOf({ list: [{ a: 1 }, { a: 2 }] }).length, 2);
eq('认 {steps}', dayunListOf({ steps: [{ a: 1 }] }).length, 1);
eq('只有 startAge 的对象给空列表，不抛错', dayunListOf({ startAge: 8 }).length, 0);
eq('null 给空列表', dayunListOf(null).length, 0);

// —— 应期窗口 ——
eq('高置信只放前后一年', windowOf(2030, 75).range, [2029, 2031]);
eq('低置信放到前后两年', windowOf(2030, 62).range, [2028, 2032]);
eq('没有置信度按低置信处理', windowOf(2030, null).label, '前后两年');
eq('年份非法返回 null', windowOf('x', 70), null);

// —— 相邻窗口合并 ——
eq('两年内并成一段', mergeNearby([2026, 2027, 2031]).length, 2);
eq('段标签写成区间', mergeNearby([2026, 2027]).map((s) => s.label), ['2026–2027']);
eq('单年段标签就是那一年', mergeNearby([2030])[0].label, '2030');
eq('重复年份先去重', mergeNearby([2030, 2030, 2031])[0].members.length, 2);

// —— 真盘：时间轴必须接得上 compute 的输出 ——
const r = Engine.compute({ system: 'bazi', datetime: '1990-05-12T14:30', gender: 'male', trueSolar: true });
eq('真盘认得出 8 步大运', dayunListOf(r).length, 8);
const tl = buildTimeline({ r, nowYear: 2026 });
eq('时间轴的大运节点数与列表一致', tl.events.filter((e) => e.kind === 'dayun').length, 8);
eq('出生信息从 r.input.civil 兜回来', tl.birth.year, 1990);
eq('时间轴自带漂移汇总', tl.drift.total, 8);
ok('节点按年份升序', tl.events.every((e, i, a) => i === 0 || a[i - 1].year <= e.year));
ok('每个节点都有年龄', tl.events.every((e) => typeof e.age === 'number'));
ok('大运节点带来源标记', tl.events.every((e) => Array.isArray(e.sourceIds) && e.sourceIds.length));

// claim 也进时间轴：给一条带窗口的，看它能不能被接住
const withClaim = buildTimeline({ r, nowYear: 2026, claims: [{ id: 'c1', domain: 'love', title: '关系', window: { primary: 2030 }, confidence: 72, source: [{ type: 'judge' }] }] });
eq('claim 接进同一根轴', withClaim.events.filter((e) => e.kind === 'claim').length, 1);
eq('claim 没给 range 时按置信度补', withClaim.events.find((e) => e.kind === 'claim').range, [2029, 2031]);

// —— ageAxis：展示层只从这里取，一次给齐三种年龄 ——
const axis = ageAxis(2026, birth);
eq('ageAxis 虚岁', axis.zhxu, 37);
eq('ageAxis 周岁（生日当天）', axis.solar, 36);
eq('ageAxis 年初周岁', axis.jan1, 35);
ok('虚岁恒等于周岁 + 1', axis.zhxu === axis.solar + 1);
ok('年初周岁只比周岁小 0 或 1', [0, 1].includes(axis.solar - axis.jan1), `差 ${axis.solar - axis.jan1}`);
eq('缺出生年时三个都是 null', ageAxis(2026, {}), { zhxu: null, solar: null, jan1: null });

// —— 紫微大限：两个模块必须选到同一格 ——
// C03（1985-02-04 23:30）是边界盘：2026 年虚岁 42、周岁 41，正好跨在大限接缝上，
// 修复前 full-read 用周岁选到 32–41、envelope 用虚岁选到 42–51，用户两处看到两个「当前大限」。
const c03 = { datetime: '1985-02-04T23:30', gender: 'female', place: '上海', trueSolar: true, lateZi: false };
const z3 = Engine.compute({ system: 'ziwei', ...c03 });
const dxList = z3.daxianList || [];
const pickDx = (age) => dxList.find((d) => Array.isArray(d.ages) && age >= d.ages[0] && age <= d.ages[1]) || null;
const axis3 = ageAxis(2026, { year: 1985, month: 2, day: 4 });
const dxZhxu = pickDx(axis3.zhxu);
const dxSolar = pickDx(axis3.solar);
ok('C03 的虚岁与周岁确实跨大限（否则这条测不到）',
  !!(dxZhxu && dxSolar && dxZhxu.ages[0] !== dxSolar.ages[0]),
  `虚岁 ${axis3.zhxu}→${dxZhxu && dxZhxu.ages} / 周岁 ${axis3.solar}→${dxSolar && dxSolar.ages}`);

const b3 = Engine.compute({ system: 'bazi', ...c03 });
const fr3 = Engine.buildFullRead(b3, { zw: z3, asOf: '2026-12-09' });
const fr3Text = JSON.stringify(fr3);
ok('全解的大限取虚岁那一格',
  fr3Text.includes(`大限 ${dxZhxu.ages[0]}–${dxZhxu.ages[1]}`),
  `期望 大限 ${dxZhxu.ages[0]}–${dxZhxu.ages[1]}`);
ok('全解不再出现周岁那一格',
  !fr3Text.includes(`大限 ${dxSolar.ages[0]}–${dxSolar.ages[1]} ·`),
  `不该出现 大限 ${dxSolar.ages[0]}–${dxSolar.ages[1]}`);

// —— 源码守卫：年龄一律从 timing.js 取，别处不许再手写减法 ——
for (const f of ['full-read.js', 'trend.js', 'envelope.js', 'overview.js', 'bagua-events.js']) {
  const src = fs.readFileSync(path.join(root, 'engine', f), 'utf8');
  ok(`${f} 从 timing.js 取年龄`, /from '\.\/timing\.js'/.test(src));
}
