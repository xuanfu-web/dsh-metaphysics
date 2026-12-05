// 斗君：把口诀钉死在测试里
//
// 出处：《新鋟希夷陳先生紫微斗數全書》卷三「安斗君訣」——
//   「年太歲宫起，正月，逆至本生月，又從本生月起子，順數至本生時安斗君。
//     太歲宫中便起正，逆尋生月即留停。又從生月宫輪子，順到生時鎮斗星。」
//
// 也就是说：流年支宫作正月，**逆**数到本生月；再从那一宫起子时，**顺**数到本生时。
// 注意月和时的方向是反的（逆月顺时），这是最容易抄错的一处：
// 顺手写成「顺月逆时」也能排出一张看着像样的盘，但每年斗君全部错位。
//
// 本文件不复用引擎里的常量与函数，全部按原文重新转写一遍，两边独立。
import { compute } from '../engine/index.js';
import { ok, eq } from './_harness.mjs';

const BR = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
const fx = (n) => ((n % 12) + 12) % 12;

// 口诀转写：太岁宫起正月逆寻生月，生月宫起子时顺到生时。
const doujunOf = (yearBranchIdx, natalMonth, natalHourIdx) => BR[fx(yearBranchIdx - (natalMonth - 1) + natalHourIdx)];

// ── 一、四个手推锚点（不经过 formula 的直觉核对）────────────────
// 子年：太岁在子，子宫就是正月。
ok('子年正月初一子时，斗君在子', doujunOf(0, 1, 0) === '子');
ok('子年正月午时，斗君在午（生月不动，顺数六个时辰）', doujunOf(0, 1, 6) === '午');
// 三月：子起正月，逆一宫到亥是二月，再逆一宫到戌是三月。
ok('子年三月子时，斗君在戌（逆两位到生月）', doujunOf(0, 3, 0) === '戌');
// 十二月：从子逆十一位回到子（正子、二亥、三戌、四酉、五申、六未、七午、八巳、九辰、十卯、十一寅、十二丑）。
ok('子年十二月子时，斗君在丑（逆十一位）', doujunOf(0, 12, 0) === '丑');
ok('子年十二月亥时，斗君在子（丑再顺十一位）', doujunOf(0, 12, 11) === '子');
// 换个流年支：寅年（太岁在寅）正月初一子时，斗君就在寅。
ok('寅年正月子时，斗君在寅', doujunOf(2, 1, 0) === '寅');
// 寅年六月：寅起正月逆五位到酉（正寅、二丑、三子、四亥、五戌、六酉），酉起子顺三位到子。
ok('寅年六月卯时，斗君在子', doujunOf(2, 6, 3) === '子', doujunOf(2, 6, 3));

// ── 二、四张真盘：本命斗君与流年斗君都对口诀 ─────────────────
const CHARTS = [
  { system: 'ziwei', datetime: '1996-01-19T07:31', gender: 'male', address: '安徽池州' },
  { system: 'ziwei', datetime: '1990-05-12T14:30', gender: 'male', address: '上海' },
  { system: 'ziwei', datetime: '2000-02-29T15:00', gender: 'female', address: '拉萨' },
  { system: 'ziwei', datetime: '1978-03-08T05:45', gender: 'male', address: '成都' },
];

for (const c of CHARTS) {
  const r = compute(c);
  const natalMonth = r.lunar.month;
  const natalHB = BR.indexOf(r.hourBranch);
  const tag = c.datetime.slice(0, 10);

  // 子年斗君：流年支取子（索引 0）。
  eq(`${tag} 本命（子年）斗君`, r.doujun.zinian, doujunOf(0, natalMonth, natalHB));
  ok(`${tag} 本命斗君口径写明逆月顺时`, /逆数至生月/.test(r.doujun.rule) && /顺数至生时/.test(r.doujun.rule), r.doujun.rule);

  // 流年斗君：逐年在 liunian 里核对，流年支由该年干支取。
  let bad = 0;
  for (const ln of r.liunian || []) {
    const yB = BR.indexOf(String(ln.ganzhi).slice(1, 2));
    if (doujunOf(yB, natalMonth, natalHB) !== ln.doujun) bad += 1;
  }
  eq(`${tag} 逐年斗君全部合口诀`, bad, 0);
}

// ── 三、顺推一年一宫 ────────────────────────────────────────
// 「生年斗君定出后，以后逐年斗君都可以顺盘而推，一年一宫」——所以连排十二年，
// 十二个宫必须各出现一次，且相邻两年恰好差一位。
{
  const c = CHARTS[0];
  const r = compute(c);
  const seq = (r.liunian || []).slice(0, 12).map((ln) => BR.indexOf(ln.doujun));
  ok('十二年斗君落在十二个不同宫', new Set(seq).size === 12, seq.join(','));
  let stepBad = 0;
  for (let i = 1; i < seq.length; i++) if (fx(seq[i - 1] + 1) !== seq[i]) stepBad += 1;
  eq('相邻两年斗君顺行一位', stepBad, 0);
}

// ── 四、本命斗君与子年斗君同源 ──────────────────────────────
// 生年不是子年时，两个值不同；但它们必须来自同一条口诀（流年支换成子年）。
{
  const c = CHARTS[1];
  const r = compute(c);
  const sub = (r.liunian || []).find((ln) => String(ln.ganzhi).slice(1, 2) === '子');
  if (sub) eq('子年那一年的流年斗君 = 本命斗君', sub.doujun, r.doujun.zinian);
  else ok('样本里没有子年（跳过）', true);
}

// ── 五、斗君是流月的起点 ────────────────────────────────────
// 流月命宫 = 斗君宫起正月顺行至该农历月。这一条 flow.test.mjs 也验，这里从
// 「斗君 → 流月」这个方向再钉一次，防止有人把斗君与流月起点各改一套。
{
  const c = { ...CHARTS[0], asOf: '2026-10-22T16:15' };
  const r = compute(c);
  const f = r.flow;
  const dj = BR.indexOf(f.year.doujun);
  eq('流月命宫自斗君起正月顺行', f.month.branch, BR[fx(dj + (f.month.index - 1))]);
  eq('流年斗君与 liunian 同年一致', f.year.doujun, (r.liunian || []).find((ln) => ln.year === 2026).doujun);
}
