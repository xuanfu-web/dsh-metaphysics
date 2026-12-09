// 月球位置与月相：纯本地确定性计算。
//
// 月球黄经取 Meeus《Astronomical Algorithms》第 47 章的周期项表（表 47.A 的前 60 项）。
// 这套级数在 20 世纪与 21 世纪初的精度约 10″（0.003°），比「月亮每天走 13°」这类
// 平均速度近似准三个数量级——月亮 2 小时走 1°，凡是按日期查表算月亮星座的做法，
// 在同一天内就会差出整座。
//
// 为什么不直接用太阳那套 VSOP87B：那是地球的日心黄经，月球是地球的卫星，
// 不在地心 VSOP 级数里。月球有自己的 ELP2000 级数，Meeus 47 是它的实用截断。
//
// 章动未加：主项约 ±17″（0.005°），对「月亮在哪个星座」（30° 一宫）无影响，
// 对月相时刻的影响约 1 分钟（日月黄经差里章动同号相减，本就会互相抵消）。
// 这一点写在 sources 里，不当成没说。
import { sunLongitude, deltaTSeconds, localOffsetFor, jdToParts } from './calendar.js';

const R = Math.PI / 180;

/**
 * 表 47.A 的 Σl 项：[D, M, M', F, 系数]。
 * 系数单位是 1e-6 度；D/M/M'/F 是月亮平距角、太阳平近点角、月亮平近点角、月亮升交点平角距。
 * 前 60 项已覆盖 Σl 的绝大部分（Meeus 给到 60 项即约 10″）。
 */
const LR = [
  [0, 0, 1, 0, 6288774], [2, 0, -1, 0, 1274027], [2, 0, 0, 0, 658314],
  [0, 0, 2, 0, 213618], [0, 1, 0, 0, -185116], [0, 0, 0, 2, -114332],
  [2, 0, -2, 0, 58793], [2, -1, -1, 0, 57066], [2, 0, 1, 0, 53322],
  [2, -1, 0, 0, 45758], [0, 1, -1, 0, -40923], [1, 0, 0, 0, -34720],
  [0, 1, 1, 0, -30383], [2, 0, 0, -2, 15327], [0, 0, 1, 2, -12528],
  [0, 0, 1, -2, 10980], [4, 0, -1, 0, 10675], [0, 0, 3, 0, 10034],
  [4, 0, -2, 0, 8548], [2, 1, -1, 0, -7888], [2, 1, 0, 0, -6766],
  [1, 0, -1, 0, -5163], [1, 1, 0, 0, 4987], [2, -1, 1, 0, 4036],
  [2, 0, 2, 0, 3994], [4, 0, 0, 0, 3861], [2, 0, -3, 0, 3665],
  [0, 1, -2, 0, -2689], [2, 0, -1, 2, -2602], [2, -1, -2, 0, 2390],
  [1, 0, 1, 0, -2348], [2, -2, 0, 0, 2236], [0, 1, 2, 0, -2120],
  [0, 2, 0, 0, -2069], [2, -2, -1, 0, 2048], [2, 0, 1, -2, -1773],
  [2, 0, 0, 2, -1595], [4, -1, -1, 0, 1215], [0, 0, 2, 2, -1110],
  [3, 0, -1, 0, -892], [2, 1, 1, 0, -810], [4, -1, -2, 0, 759],
  [0, 2, -1, 0, -713], [2, 2, -1, 0, -700], [2, 1, -2, 0, 691],
  [2, -1, 0, -2, 596], [4, 0, 1, 0, 549], [0, 0, 4, 0, 537],
  [4, -1, 0, 0, 520], [1, 0, -2, 0, -487], [2, 1, 0, -2, -399],
  [0, 0, 2, -2, -381], [1, 1, 1, 0, 351], [3, 0, -2, 0, -340],
  [4, 0, -3, 0, 330], [2, -1, 2, 0, 327], [0, 2, 1, 0, -323],
  [1, 1, -1, 0, 299], [2, 0, 3, 0, 294],
];

/** 本地时间轴儒略日 → 力学时（TT）儒略日。与节气、星座边界同一套 ΔT 口径。 */
export function ttFromLocalJd(jdLocal) {
  const year = jdToParts(jdLocal).year;
  const jdUt = jdLocal - localOffsetFor(jdLocal);
  return jdUt + deltaTSeconds(year) / 86400;
}

/**
 * 月球视黄经（度，0–360）。
 * @param {number} jdLocal 本地时间轴儒略日（与 calendar.partsToJd 同一口径）
 */
export function moonLongitudeAt(jdLocal) {
  return moonLongitudeTt(ttFromLocalJd(jdLocal));
}

/** 月球视黄经，入参是力学时儒略日（单独导出，便于与外部星历按 TT 对拍） */
export function moonLongitudeTt(jde) {
  const T = (jde - 2451545.0) / 36525;
  const T2 = T * T, T3 = T2 * T, T4 = T3 * T;
  const Lp = 218.3164477 + 481267.88123421 * T - 0.0015786 * T2 + T3 / 538841 - T4 / 65194000;
  const D = 297.8501921 + 445267.1114034 * T - 0.0018819 * T2 + T3 / 545868 - T4 / 113065000;
  const M = 357.5291092 + 35999.0502909 * T - 0.0001536 * T2 + T3 / 24490000;
  const Mp = 134.9633964 + 477198.8675055 * T + 0.0087414 * T2 + T3 / 69699 - T4 / 14712000;
  const F = 93.2720950 + 483202.0175233 * T - 0.0036539 * T2 - T3 / 3526000 + T4 / 863310000;
  const A1 = (119.75 + 131.849 * T) * R;
  const A2 = (53.09 + 479264.290 * T) * R;
  // 地球轨道偏心率随时间的衰减：M 的系数绝对值为 1 时乘 E，为 2 时乘 E²
  const E = 1 - 0.002516 * T - 0.0000074 * T2;
  let sum = 0;
  for (let i = 0; i < LR.length; i++) {
    const t = LR[i];
    const arg = (t[0] * D + t[1] * M + t[2] * Mp + t[3] * F) * R;
    const m = t[1] < 0 ? -t[1] : t[1];
    const ec = m === 1 ? E : m === 2 ? E * E : 1;
    sum += t[4] * ec * Math.sin(arg);
  }
  // 金星与木星对月球黄经的摄动（Meeus 的三个附加项）
  sum += 3958 * Math.sin(A1) + 1962 * Math.sin((Lp - F) * R) + 318 * Math.sin(A2);
  return (((Lp + sum / 1e6) % 360) + 360) % 360;
}

/** 太阳视黄经（本地时间轴）。与 star.js 的 sunLongitudeAt 同口径，这里自带一份免得跨模块耦合。 */
export function sunLongitudeLocal(jdLocal) {
  const jdUt = jdLocal - localOffsetFor(jdLocal);
  return sunLongitude(jdUt + deltaTSeconds(jdToParts(jdLocal).year) / 86400);
}

/** 八相：按日月黄经差每 45° 一档。名字用通行译名。 */
export const PHASE_NAMES = ['新月', '蛾眉月', '上弦月', '盈凸月', '满月', '亏凸月', '下弦月', '残月'];

/**
 * 月相：日月黄经差、照亮比例、八相名、月龄。
 * 照亮比例 k = (1 − cos 黄经差) / 2 —— 这是几何定义，不是查表近似。
 */
export function phaseAt(jdLocal) {
  const moon = moonLongitudeAt(jdLocal);
  const sun = sunLongitudeLocal(jdLocal);
  const elongation = (((moon - sun) % 360) + 360) % 360;
  const index = Math.min(7, Math.floor(elongation / 45));
  const illumination = (1 - Math.cos(elongation * R)) / 2;
  return {
    moonLongitude: moon,
    sunLongitude: sun,
    elongation,
    index,
    name: PHASE_NAMES[index],
    illumination,
    // 上半月（黄经差 0–180）为盈，下半月为亏
    waxing: elongation < 180,
    age: elongation / 360 * 29.530588853,
  };
}

/**
 * 求「日月黄经差 = target」的时刻（本地轴儒略日），从 fromJd 起向最近的一次收敛。
 * 黄经差每天走 12.19°（360 / 29.53），牛顿步长用它；归一化到 (−180, 180] 保证不会
 * 一下跳到半个月之外——不归一的话跨 360° 会朝反方向跑一整圈。
 */
export function phaseInstant(target, fromJd) {
  const RATE = 360 / 29.530588853;
  let jd = fromJd;
  for (let i = 0; i < 24; i++) {
    let diff = (((moonLongitudeAt(jd) - sunLongitudeLocal(jd) - target) % 360) + 360) % 360;
    if (diff > 180) diff -= 360;
    jd -= diff / RATE;
    if (Math.abs(diff) < 1e-6) break;
  }
  return jd;
}

const pad2 = (n) => String(n).padStart(2, '0');

/** 本地轴儒略日 → 「2026-12-09 04:52」 */
export function fmtJd(jd) {
  const p = jdToParts(jd);
  return `${p.year}-${pad2(p.month)}-${pad2(p.day)} ${pad2(p.hour)}:${pad2(p.minute)}`;
}

/**
 * 月相周期：上一个/下一个新月与满月，以及月龄。
 * 全部由 phaseInstant 解出来，不是「查农历初一十五」——农历的朔望是定朔，
 * 与天文朔望可能差一天，这里给的是天文值。
 */
export function phaseCycle(jdLocal) {
  // 「上一次」必须真的在当前时刻之前：phaseInstant 收敛到**最近**的一次朔望，
  // 刚过朔时它会落在过去、临近朔时又会落在几小时后。所以解完要按方向校正一次，
  // 校正的步长用一个朔望月（29.53 天），不要用「往前 15 天」——那是半个周期，
  // 半步长会让它落到再上一次或下一次上（曾因此把月龄算成 30 天、周期算成 59.6 天）。
  const SYNODIC = 29.530588853;
  const backFrom = (target, startJd) => {
    let jd = phaseInstant(target, startJd);
    if (jd > jdLocal) jd = phaseInstant(target, jd - SYNODIC * 1.02);
    return jd;
  };
  const forwardFrom = (target, startJd) => {
    let jd = phaseInstant(target, startJd);
    if (jd <= jdLocal) jd = phaseInstant(target, jd + SYNODIC * 1.02);
    return jd;
  };
  const prevNew = backFrom(0, jdLocal);
  const prevFull = backFrom(180, jdLocal);
  const nextNew = forwardFrom(0, prevNew + SYNODIC);
  const nextFull = forwardFrom(180, prevFull + SYNODIC);
  return {
    prevNew: fmtJd(prevNew),
    nextNew: fmtJd(nextNew),
    prevFull: fmtJd(prevFull),
    nextFull: fmtJd(nextFull),
    ageDays: Math.round((jdLocal - prevNew) * 10) / 10,
    cycleDays: Math.round((nextNew - prevNew) * 100) / 100,
  };
}
