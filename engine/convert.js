// 公农历互转（本地确定性，不依赖外部历法库）
//
// 两种方向：
//   · 公历 → 农历：直接查本地定朔历（engine/lunar.js），给出农历年月日、闰月标记、干支、生肖。
//   · 农历 → 公历：按目标农历年的「月首」序列反查（每月 29/30 天，闰月单独一轮），
//     逐月定位后再加日偏移；不做「节气月」换算，农历就是朔望月口径。
//
// 诚实边界：只处理 1600–2400 的本地历法覆盖范围（与 lunar.js、assertCivil 一致）；闰月必须显式给出，
// 不猜「第一个同名月」；农历日期越界（如小月三十）如实报错，不静默回退。
import { solarToLunar } from './lunar.js';
import { fromJDN, toJDN } from './calendar.js';
import { buildAlmanac } from './almanac.js';
import { bool } from './bool.js';
import { assertCivil, assertObject, daysInMonth } from './validate.js';
import { fail } from './fail.js';

const WEEK = ['日', '一', '二', '三', '四', '五', '六'];
const MONTH_TEXT = ['正', '二', '三', '四', '五', '六', '七', '八', '九', '十', '冬', '腊'];
const DAY_TENS = ['初', '十', '廿'];
const DAY_UNITS = ['十', '一', '二', '三', '四', '五', '六', '七', '八', '九'];

/**
 * 节假日补注（民俗提示，非官方放假日历）：
 * 按农历日期识别传统节日（春节、元宵、端午、中秋、重阳、腊八、小年、除夕等），
 * 按公历日期识别现代公历节（元旦、劳动节、国庆节等），
 * 按节气交节当日识别二十四节气。
 * 返回 [{name, kind, note?}]；kind ∈ 'lunar' | 'solar' | 'jieqi'；非节日返回 []。
 */
const LUNAR_FESTIVAL = [
  { m: 1, d: 1, name: '春节' }, { m: 1, d: 15, name: '元宵节' },
  { m: 2, d: 2, name: '龙抬头' },
  { m: 3, d: 3, name: '上巳节' },
  { m: 5, d: 5, name: '端午节' },
  { m: 7, d: 7, name: '七夕' }, { m: 7, d: 15, name: '中元节' },
  { m: 8, d: 15, name: '中秋节' },
  { m: 9, d: 9, name: '重阳节' },
  { m: 12, d: 8, name: '腊八节' }, { m: 12, d: 23, name: '小年' },
];
const SOLAR_FESTIVAL = [
  { m: 1, d: 1, name: '元旦' }, { m: 5, d: 1, name: '劳动节' },
  { m: 10, d: 1, name: '国庆节' },
];

function festivalAnnotations(lunar, solar, jieQi, laYueLength) {
  const out = [];
  const hit = LUNAR_FESTIVAL.find((f) => !lunar.isLeap && f.m === lunar.month && f.d === lunar.day);
  if (hit) out.push({ name: hit.name, kind: 'lunar' });
  // 除夕：腊月（非闰）最后一天
  if (!lunar.isLeap && lunar.month === 12 && laYueLength > 0 && lunar.day === laYueLength) {
    out.push({ name: '除夕', kind: 'lunar' });
  }
  const sHit = SOLAR_FESTIVAL.find((f) => f.m === solar.month && f.d === solar.day);
  if (sHit) out.push({ name: sHit.name, kind: 'solar' });
  // 二十四节气：交节当日
  const jq = jieQi && jieQi.prev;
  if (jq && jq.name && jq.date === solarText(solar)) {
    out.push({ name: jq.name, kind: 'jieqi', note: '交节当日' });
  }
  return out;
}

function solarText(solar) {
  return `${solar.year}-${String(solar.month).padStart(2, '0')}-${String(solar.day).padStart(2, '0')}`;
}

function dayText(day) {
  if (day === 10) return '初十';
  if (day === 20) return '二十';
  if (day === 30) return '三十';
  return `${DAY_TENS[Math.floor(day / 10)]}${DAY_UNITS[day % 10]}`;
}

function lunarText(year, month, day, isLeap) {
  return `农历${year}年${isLeap ? '闰' : ''}${MONTH_TEXT[month - 1] || month}月${dayText(day)}`;
}

/** 找某个农历年的正月初一（公历 1/20–2/25 之间）。 */
function lunarNewYearJdn(lunarYear) {
  const from = toJDN(lunarYear, 1, 20);
  const to = toJDN(lunarYear, 2, 25);
  for (let jdn = from; jdn <= to; jdn++) {
    const p = fromJDN(jdn);
    const l = solarToLunar(p.year, p.month, p.day);
    if (l.lunarYear === lunarYear && l.month === 1 && l.day === 1) return jdn;
  }
  return null;
}

/** 某农历年的月首序列（含闰月）。 */
function lunarMonths(lunarYear) {
  const first = lunarNewYearJdn(lunarYear);
  if (first == null) return [];
  const out = [];
  let cur = first;
  for (let i = 0; i < 14; i++) {
    const p = fromJDN(cur);
    const l = solarToLunar(p.year, p.month, p.day);
    if (i > 0 && l.month === 1 && !l.isLeap) break;
    let next = null;
    for (let k = 29; k <= 31; k++) {
      const d = fromJDN(cur + k);
      const l2 = solarToLunar(d.year, d.month, d.day);
      if (l2.day === 1) { next = cur + k; break; }
    }
    if (next == null) break;
    out.push({ month: l.month, isLeap: l.isLeap, startJdn: cur, length: next - cur });
    cur = next;
  }
  return out;
}

/**
 * 公农历互转。
 * @param {{mode?:'solar2lunar'|'lunar2solar', year?:number, month?:number, day?:number,
 *   lunarYear?:number, lunarMonth?:number, lunarDay?:number, isLeapMonth?:boolean}} input
 */
export function buildConvert(input) {
  assertObject(input, '公农历互转的参数', '{ mode?, year, month, day } 或 { mode: "lunar2solar", lunarYear, lunarMonth, lunarDay }');
  const mode = input.mode === 'lunar2solar' ? 'lunar2solar' : 'solar2lunar';
  let solar;
  let lunar;
  let note = null;
  if (mode === 'solar2lunar') {
    solar = { year: input.year, month: input.month, day: input.day };
    assertCivil(solar, '公农历转换');
    if (solar.day > daysInMonth(solar.year, solar.month)) {
      throw fail('E_INPUT', `非法日期：${solar.year} 年 ${solar.month} 月没有 ${solar.day} 日`);
    }
    lunar = solarToLunar(solar.year, solar.month, solar.day);
  } else {
    const y = Number(input.lunarYear);
    const m = Number(input.lunarMonth);
    const d = Number(input.lunarDay);
    if (![y, m, d].every(Number.isInteger)) throw fail('E_INPUT', '农历转换需要 lunarYear / lunarMonth / lunarDay（整数）');
    if (y < 1600 || y > 2400) throw fail('E_INPUT', `农历年份 ${y} 超出可计算范围（1600–2400）`);
    if (m < 1 || m > 12) throw fail('E_INPUT', '农历月份须在 1–12');
    const months = lunarMonths(y);
    if (!months.length) throw fail('E_INPUT', `农历 ${y} 年无法定位正月，请核对年份（1600–2400）`);
    const isLeap = bool(input.isLeapMonth);
    const hit = months.find((x) => x.month === m && x.isLeap === isLeap);
    if (!hit) {
      const leapMonths = months.filter((x) => x.isLeap).map((x) => `闰${MONTH_TEXT[x.month - 1]}月`);
      throw fail('E_INPUT', `农历 ${y} 年没有${leapMonths.length ? `该月（该年闰月为 ${leapMonths.join('、')}）` : '闰月'}：${isLeap ? '请确认闰月标记' : '请确认月份'}`);
    }
    if (d < 1 || d > hit.length) throw fail('E_INPUT', `农历 ${y} 年${isLeap ? '闰' : ''}${MONTH_TEXT[m - 1]}月只有 ${hit.length} 天，没有 ${d} 日`);
    const p = fromJDN(hit.startJdn + d - 1);
    solar = { year: p.year, month: p.month, day: p.day };
    // 农历 2400 年末几天会换到公历 2401：这属于「目标日期越界」，不是黄历的错；
    // 以前一路走到 buildAlmanac 才抛「黄历的 year 超出支持范围」，代码还是 E_INPUT，用户看不懂。
    if (solar.year < 1600 || solar.year > 2400) {
      const solarText = `${solar.year}-${String(solar.month).padStart(2, '0')}-${String(solar.day).padStart(2, '0')}`;
      throw fail('E_RANGE', `农历 ${y} 年${isLeap ? '闰' : ''}${MONTH_TEXT[m - 1]}月${d}日换算得到的公历日期 ${solarText} 超出可计算范围（1600–2400）`);
    }
    const check = solarToLunar(p.year, p.month, p.day);
    if (check.month !== m || check.day !== d || check.isLeap !== isLeap) {
      note = '反查结果与目标农历日不完全一致，已按本地历法实际月首回推';
    }
    lunar = check;
  }

  const a = buildAlmanac(solar);
  const jdn = toJDN(solar.year, solar.month, solar.day);
  const solarText2 = solarText(solar);
  // 腊月（非闰）长度：用于判断「除夕」。solar2lunar 与 lunar2solar 都能拿到农历年。
  const months12 = lunarMonths(lunar.lunarYear);
  const laYue = months12.find((x) => x.month === 12 && !x.isLeap);
  const laYueLength = laYue ? laYue.length : 0;
  const holidays = festivalAnnotations(lunar, solar, a.jieQi, laYueLength);
  const lunarTextStr = lunarText(lunar.lunarYear, lunar.month, lunar.day, lunar.isLeap);
  return {
    system: 'convert',
    meta: {
      mode,
      solarDate: solarText2,
      weekday: `星期${WEEK[(jdn + 1) % 7]}`,
      ...(note ? { note } : {}),
      ...(holidays.length ? { festival: holidays.map((h) => h.name).join('、') } : {}),
      scope: '公农历互转按本地定朔历（1600–2400）；农历闰月须显式指定，不自动猜同名月',
    },
    solar: { year: solar.year, month: solar.month, day: solar.day, text: solarText2 },
    lunar: {
      year: lunar.lunarYear,
      month: lunar.month,
      day: lunar.day,
      isLeap: lunar.isLeap,
      text: lunarTextStr,
    },
    ...(holidays.length ? { holidays } : {}),
    summary: `${solarText2}（星期${WEEK[(jdn + 1) % 7]}）对应${lunarTextStr}${holidays.length ? `；今日为：${holidays.map((h) => h.name).join('、')}` : ''}。`,
    ganzhi: {
      year: a.ganzhi.year,
      month: a.ganzhi.month,
      day: a.ganzhi.day,
      shengXiao: a.ganzhi.shengXiao,
      springYear: a.ganzhi.springYear,
    },
    sources: ['农历：本地定朔 + 节气黄经历法（engine/lunar.js）', '干支与生肖：与黄历同口径（年按立春界，另列春节界）'],
    disclaimer: '历法换算为确定性计算；民俗历法各版本在极少数日期（交节当日、闰月边界）存在日界差异，已注明口径。',
  };
}
