// 上升点、天顶与十二宫：纯球面三角，无查表。
//
// 上升点是「黄道与东方地平线的交点」，天顶是「子午线与黄道的交点」。
// 两者都只由本地恒星时、地理纬度、黄赤交角决定——给不出出生时刻与地点就没有上升点，
// 这不是精度问题，是定义问题（同一时刻不同地点，上升点可以差一整宫）。
// 所以本模块的所有出口都要求时刻 + 经纬度，缺一个就返回 null，绝不拿默认值顶替。
//
// 宫位用**等宫制**（Equal House）：以上升点为第一宫宫头，每 30° 一宫。
// 选它而不选 Placidus 的理由：Placidus 要解迭代且各派口径有分歧，等宫制定义明确、
// 可当场验算（第 n 宫宫头 = 上升点 + 30(n−1)），与本项目「每一步都能核对」的取向一致。
// 口径写在结果里，不假装是 Placidus。
import { deltaTSeconds, localOffsetFor, jdToParts } from './calendar.js';

const R = Math.PI / 180;
const D = 180 / Math.PI;
const norm = (x) => ((x % 360) + 360) % 360;

/**
 * 格林尼治平恒星时（度）。Meeus 12.4 式。
 * 只用到 UT1（这里以 UT 代替，差值 < 0.9s，恒星时上是 0.004° 量级，不影响宫头到度）。
 */
export function gmst(jdUt) {
  const T = (jdUt - 2451545.0) / 36525;
  return norm(280.46061837 + 360.98564736629 * (jdUt - 2451545.0)
    + 0.000387933 * T * T - T * T * T / 38710000);
}

/** 黄赤交角（度），Meeus 22.2 的平交角（不含章动，差 9″）。 */
export function obliquity(jdUt) {
  return 23.4392911 - 0.0130042 * ((jdUt - 2451545.0) / 36525);
}

/** 本地恒星时（度）：格林尼治恒星时 + 东经。 */
export function localSiderealTime(jdUt, longitude) {
  return norm(gmst(jdUt) + longitude);
}

/**
 * 由恒星时与纬度求上升点、天顶的黄经。
 * MC = atan2(sin θ, cos θ cos ε) —— 子午线与黄道的交点；
 * Asc = atan2(cos θ, −(sin θ cos ε + tan φ sin ε)) —— 东方地平线与黄道的交点。
 * 两个式子都是标准解，本模块的测试用「上升点高度角必须为 0 且在东方」独立验算，
 * 不靠第二个公式互证（那样同一个符号错误会被两边一起复制）。
 */
export function ascMc(lst, latitude, eps) {
  const e = eps * R, th = lst * R, ph = latitude * R;
  return {
    mc: norm(Math.atan2(Math.sin(th), Math.cos(th) * Math.cos(e)) * D),
    asc: norm(Math.atan2(Math.cos(th), -(Math.sin(th) * Math.cos(e) + Math.tan(ph) * Math.sin(e))) * D),
  };
}

/** 黄道黄经 → 赤经/赤纬（度）。 */
export function eclToEquatorial(lonEcl, eps) {
  const l = lonEcl * R, e = eps * R;
  return {
    ra: norm(Math.atan2(Math.sin(l) * Math.cos(e), Math.cos(l)) * D),
    dec: Math.asin(Math.sin(l) * Math.sin(e)) * D,
  };
}

/**
 * 黄道点在地平坐标下的高度角与方位角（度）。方位角自正北起顺时针。
 * 只用于验算与「这个星座现在升起了吗」这类判断，不参与取宫。
 */
export function altAz(lonEcl, lst, latitude, eps) {
  const { ra, dec } = eclToEquatorial(lonEcl, eps);
  const H = (lst - ra) * R, ph = latitude * R, dd = dec * R;
  return {
    alt: Math.asin(Math.sin(ph) * Math.sin(dd) + Math.cos(ph) * Math.cos(dd) * Math.cos(H)) * D,
    az: norm(Math.atan2(-Math.cos(dd) * Math.sin(H),
      Math.sin(dd) * Math.cos(ph) - Math.cos(dd) * Math.sin(ph) * Math.cos(H)) * D),
  };
}

/** 十二宫宫头（等宫制）：第 i 宫（0 起）= 上升点 + 30i。 */
export function equalHouses(asc) {
  const out = [];
  for (let i = 0; i < 12; i++) {
    const cusp = norm(asc + i * 30);
    out.push({ house: i + 1, cusp: Math.round(cusp * 100) / 100, signIndex: Math.min(11, Math.floor(cusp / 30)) });
  }
  return out;
}

/** 某黄经落在第几宫（等宫制，1–12）。 */
export function houseOf(lon, asc) {
  return Math.floor(norm(lon - asc) / 30) + 1;
}

/**
 * 出生时刻 + 经纬度 → 恒星时、上升点、天顶、十二宫。
 * @param {number} jdLocal 本地时间轴儒略日（必须真的给到时刻）
 * @param {{lon:number, lat:number}} geo 东经为正、北纬为正
 */
export function birthAngles(jdLocal, geo) {
  const lon = geo && Number.isFinite(geo.lon) ? geo.lon : null;
  const lat = geo && Number.isFinite(geo.lat) ? geo.lat : null;
  // 纬度未知就没有上升点：纬度的作用不是「修正几度」，它决定哪一段黄道会升起
  if (lon === null || lat === null) return null;
  if (Math.abs(lat) > 66.5) {
    // 极圈内会出现「整圈黄道都在地平线上或下」的时段，上升点不连续，
    // 给一个数只会误导。如实说明不适用。
    return { unsupported: 'polar', note: '纬度 ±66.5° 以上，黄道与地平线的交点在某些时段不存在，上升点不适用' };
  }
  const year = jdToParts(jdLocal).year;
  const jdUt = jdLocal - localOffsetFor(jdLocal);
  // 恒星时用 UT；黄赤交角放在 TT 轴上算（差 0.0001°）
  const lst = localSiderealTime(jdUt, lon);
  const eps = obliquity(jdUt + deltaTSeconds(year) / 86400);
  const { asc, mc } = ascMc(lst, lat, eps);
  return {
    lst: Math.round(lst * 10000) / 10000,
    obliquity: Math.round(eps * 10000) / 10000,
    asc: Math.round(asc * 100) / 100,
    mc: Math.round(mc * 100) / 100,
    ascSignIndex: Math.min(11, Math.floor(asc / 30)),
    mcSignIndex: Math.min(11, Math.floor(mc / 30)),
    houses: equalHouses(asc),
    system: 'equal',
  };
}
