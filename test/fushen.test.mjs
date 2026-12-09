// 六爻伏神：用神不上卦时，伏神必须「于本宫首卦同位取之」。
//
// 这是六爻里最容易写歪的一条：伏神不是随便找个缺的六亲，而是回本宫首卦（八纯卦）
// 的同位爻去借——纳甲、六亲都随首卦那一爻。写错的话，用神照样「找到」一个，
// 盘面看着完整，断出来的却是另一爻的气。
// 这里不抄实现：把 64 卦全排一遍，用「首卦同位爻」独立复算每一个伏神的三件事——
//   ① 爻位：必须落在首卦中六亲相同的那几爻上；
//   ② 纳甲：伏神干支必须等于首卦同位爻的干支（不是本卦的）；
//   ③ 飞伏：飞神取本卦同位爻，生克方向按五行现推。
import { compute } from '../engine/index.js';
import { ok, eq } from './_harness.mjs';

const GENERATES = { 木: '火', 火: '土', 土: '金', 金: '水', 水: '木' };
const OVERCOMES = { 木: '土', 土: '水', 水: '火', 火: '金', 金: '木' };
/** 独立推飞伏（伏在下、飞在上），与引擎的命名逐字对齐 */
function relOf(fuEl, feiEl) {
  if (GENERATES[feiEl] === fuEl) return '飞生伏';
  if (GENERATES[fuEl] === feiEl) return '伏生飞';
  if (OVERCOMES[feiEl] === fuEl) return '飞克伏';
  if (OVERCOMES[fuEl] === feiEl) return '伏克飞';
  return '比和';
}

// ── 64 卦全表：本卦、宫、世爻（八纯卦世在六爻） ──────────────────
const CHARTS = [];
for (let mask = 0; mask < 64; mask++) {
  const bits = Array.from({ length: 6 }, (_, i) => (((mask >> i) & 1) ? 7 : 8));
  const r = compute({ system: 'liuyao', lines: bits, dayGanZhi: '甲子' });
  CHARTS.push({
    bits, name: r.ben.name, palace: r.ben.palace, shi: r.ben.shi,
    lines: r.ben.lines.map((l) => ({ position: l.position, liuqin: l.liuqin, ganzhi: l.ganzhi, element: l.element })),
  });
}
const pureOf = (palace) => CHARTS.find((c) => c.palace === palace && c.shi === 6) || null;
ok('八宫首卦都能找到（世在六爻）', ['乾', '兑', '离', '震', '巽', '坎', '艮', '坤']
  .every((p) => !!pureOf(`${p}宫`)), '八纯卦');

// ── 逐卦逐用神：用神不上卦时核对伏神 ────────────────────────────
const DIRS = [
  ['wealth', 'male'], ['career', 'male'], ['health', 'female'],
  ['study', 'male'], ['love', 'male'], ['love', 'female'],
];
let cases = 0;
let missingCases = 0;
const bad = [];
for (const c of CHARTS) {
  for (const [direction, gender] of DIRS) {
    const r = compute({ system: 'liuyao', lines: c.bits, dayGanZhi: '甲子', direction, gender });
    const ug = r.useGod;
    cases += 1;
    if (!ug || !ug.missing) {
      // 用神上卦：不许再凭空给伏神
      if (ug && (ug.fushen || []).length) bad.push(`${c.name}·${direction} 用神已上卦却给了伏神`);
      continue;
    }
    missingCases += 1;
    const pure = pureOf(c.palace);
    if (!pure) { bad.push(`${c.name} 找不到首卦`); continue; }
    const wantPos = pure.lines.filter((l) => l.liuqin === ug.liuqin).map((l) => l.position).sort((a, b) => a - b);
    const gotPos = (ug.fushen || []).map((f) => f.position).sort((a, b) => a - b);
    if (JSON.stringify(wantPos) !== JSON.stringify(gotPos)) {
      bad.push(`${c.name}·${direction} 伏神位应为 ${wantPos.join('/') || '无'}，实为 ${gotPos.join('/') || '无'}`);
      continue;
    }
    for (const f of ug.fushen) {
      const pureLine = pure.lines[f.position - 1];
      const selfLine = c.lines[f.position - 1];
      if (f.ganzhi !== pureLine.ganzhi) {
        bad.push(`${c.name}·${direction} 第${f.position}爻伏神 ${f.ganzhi}，首卦同位是 ${pureLine.ganzhi}`);
      }
      if (!f.fei || f.fei.ganzhi !== selfLine.ganzhi) {
        bad.push(`${c.name}·${direction} 第${f.position}爻飞神 ${f.fei && f.fei.ganzhi}，本卦同位是 ${selfLine.ganzhi}`);
      } else if (f.relation !== relOf(f.element, f.fei.element)) {
        bad.push(`${c.name}·${direction} 第${f.position}爻飞伏 ${f.element}/${f.fei.element} 应为 ${relOf(f.element, f.fei.element)}，实为 ${f.relation}`);
      }
      if (f.liuqin !== ug.liuqin) bad.push(`${c.name}·${direction} 伏神六亲 ${f.liuqin} ≠ 用神 ${ug.liuqin}`);
    }
  }
}
eq('覆盖 64 卦 × 6 用神', cases, 384);
ok('其中确有「用神不上卦」的样本（否则这条等于没测）', missingCases >= 50, `缺失 ${missingCases} 例`);
ok('伏神全部取自本宫首卦同位、飞伏生克可复算', bad.length === 0, bad.slice(0, 4).join('；'));

// ── 经典例：天风姤（乾宫）求财 → 妻财伏于二爻甲寅，飞神辛亥水 ──────
{
  const r = compute({ system: 'liuyao', lines: [8, 7, 7, 7, 7, 7], dayGanZhi: '甲子', direction: 'wealth' });
  eq('天风姤属乾宫', r.ben.palace, '乾宫');
  ok('妻财不上卦', r.useGod.missing === true, JSON.stringify(r.useGod.found));
  eq('妻财伏在二爻', (r.useGod.fushen[0] || {}).position, 2);
  eq('伏神纳甲为甲寅（取乾为天二爻）', (r.useGod.fushen[0] || {}).ganzhi, '甲寅');
  eq('飞神为本卦二爻辛亥', (r.useGod.fushen[0] || {}).fei.ganzhi, '辛亥');
  eq('水生木 → 飞生伏', (r.useGod.fushen[0] || {}).relation, '飞生伏');
  ok('标签写明「用神不上卦·伏于 2爻」',
    (r.useGod.labels || []).some((x) => /伏于 2爻/.test(x)), (r.useGod.labels || []).join('｜'));
}
