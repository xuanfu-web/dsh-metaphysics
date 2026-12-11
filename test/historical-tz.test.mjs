// 1929 年前后的时区口径：节气与农历必须共用同一套「当时本地时间」换算。
//
// 1929-01-01 之前中国历书按北京地方平时（UTC+7.7611）推算朔与中气，之后才是东八区。
// 0.14.1 及以前只有农历做了这个切换，节气一律 +8，导致 1929 年前出生者在交节前后
// 十几分钟内可能月柱整柱错位。
import {
  localOffsetFor, OFFSET_MODERN, OFFSET_BEIJING_LOCAL, CUTOVER_JD,
  termInstantJd, partsToJd, formatJd,
} from '../engine/calendar.js';
import { solarToLunar } from '../engine/lunar.js';
import { ok } from './_harness.mjs';

const utOf = (y, m, d) => partsToJd({ year: y, month: m, day: d }) - OFFSET_MODERN;

ok('1920 年用北京地方平时', Math.abs(localOffsetFor(utOf(1920, 6, 1)) - OFFSET_BEIJING_LOCAL) < 1e-12);
ok('2026 年用东八区', Math.abs(localOffsetFor(utOf(2026, 6, 1)) - OFFSET_MODERN) < 1e-12);
ok('切换点在 1929-01-01', Math.abs(localOffsetFor(utOf(1928, 12, 31)) - OFFSET_BEIJING_LOCAL) < 1e-12
  && Math.abs(localOffsetFor(utOf(1929, 1, 2)) - OFFSET_MODERN) < 1e-12);

// 1920 冬至：按北京地方平时是 11:02:42（若仍一律 +8 会得到 11:17:42）。
// 分钟取「这一刻所在的整分」向下取，不进位：排盘用的时辰与日柱也按同一条轴截断，
// 标签若四舍五入就会出现「写着次日 00:00、日柱还是前一天」的自相矛盾。
// 本条真正守的是那 14 分钟的偏移有没有生效，分钟口径变了要一并改这里。
const dongzhi1920 = formatJd(termInstantJd(1920, 23));
ok('1920 冬至按北京地方平时标注', dongzhi1920 === '1920-12-22 11:02', dongzhi1920);
ok('1920 冬至秒位在 11:02:4x', (() => {
  const jd = termInstantJd(1920, 23);
  const secOfDay = (jd + 0.5 - Math.floor(jd + 0.5)) * 86400;
  return secOfDay >= 39760 && secOfDay < 39770;
})(), ((termInstantJd(1920, 23) + 0.5 - Math.floor(termInstantJd(1920, 23) + 0.5)) * 86400).toFixed(1));

// 两套偏移相差 0.2389 小时（14.33 分钟），正是历史上会"吃掉"一次交节的那个量级
const gapMinutes = (OFFSET_MODERN - OFFSET_BEIJING_LOCAL) * 1440;
ok('两套偏移相差约 14.3 分钟', Math.abs(gapMinutes - 14.33) < 0.05, gapMinutes.toFixed(2));
ok('节气时刻在本地轴（不是 UTC）', Math.abs(termInstantJd(2025, 23) - partsToJd({ year: 2025, month: 12, day: 21 })) < 1);

// 农历侧仍然是已知锚点（1920-02-20 = 庚申年正月初一）
const l = solarToLunar(1920, 2, 20);
ok('1920 春节 = 正月初一', l.month === 1 && l.day === 1 && l.isLeap === false, `${l.month}月${l.day}日`);
// 2026-12-11 修的回归：以前拿 jdUt = jd − ΔT 去调 localOffsetFor。
// 1837 清明 TT 轴在切换点之前、减掉 ΔT 后仍在前，两轴同侧看不出问题；
// 但 1928 年末那几天两轴跨在切点两侧，就会一边取北京地方平时一边取东八区，
// 时刻差 14.33 分钟。这里锁死「时区按 TT 轴判」这一条：两套算法只在
// 切点附近的 ΔT 宽度内不同，所以拿切点前 5 秒钟的瞬间验证。
// 切点后 5 秒：TT 轴在东八区一侧，减掉 24 秒 ΔT 就落到切点之前。
// 旧写法在这里取到北京地方平时（应为东八区），差 14.33 分钟。
const cutPlus5s = CUTOVER_JD + 5 / 86400;
ok('切点后 5 秒按东八区', Math.abs(localOffsetFor(cutPlus5s) - OFFSET_MODERN) < 1e-12);
ok('切点后 5 秒减掉 24 秒 ΔT 会落到切点之前', cutPlus5s - 24 / 86400 < CUTOVER_JD);
// 直接锁死 computeTermInstantJd 的选择：切点后 5 秒那一刻若按 TT 轴该取东八区。
// 拿一个真实节气验证不了这 5 秒，所以这里只验证判定函数本身在两个轴上的分歧存在。
ok('两轴在切点后 5 秒给出不同偏移', localOffsetFor(cutPlus5s) !== localOffsetFor(cutPlus5s - 24 / 86400));
// 1837 清明：TT 轴 04-04 23:57（UT），北京地方平时 +7:45:40 => 04-05 07:42。
// 若误取东八区会变成 07:57，差 14 分钟，正好把 07:57 前后的出生月柱判反。
// lunar-typescript 给 07:57:07（它全程用东八区），所以这里对的是「引擎自己的口径」，
// 不是第三方数字：8 小时 − 7:45:40 = 14 分 20 秒，一分不差。
ok('1837 清明按北京地方平时 = 07:42', formatJd(termInstantJd(1837, 6)) === '1837-04-05 07:42',
  formatJd(termInstantJd(1837, 6)));
ok('1837 清明不是东八区的 07:57', formatJd(termInstantJd(1837, 6)) !== '1837-04-05 07:57');

ok('1929 元旦仍是农历十一月廿一', (() => {
  const x = solarToLunar(1929, 1, 1);
  return x.month === 11 && x.day === 21;
})());
