// 统一时间轴（0.90 M0）。
//
// 以前三处各算各的：
//   · engine/full-read.js 用 `y - birthY` 当年龄、用 `birthY + startAge` 当年份；
//   · engine/trend.js 已经踩过坑，改用 `fromDate` 的年份、年龄走虚岁；
//   · engine/marriage.js 又是 `birthYear + age`。
// 结果同一张盘在复盘、婚姻、健康里能差一年。这里把这三种口径收成一处，
// 只做「算」，不改任何现有输出——谁切换过来由后续里程碑决定，台账先量差多少。
//
// 约定：本模块不读挂钟，nowYear 一律由调用方传入。

export const AGE_CONVENTIONS = Object.freeze(['zhxu', 'solar']);

const num = (x) => {
  const n = Number(x);
  return Number.isFinite(n) ? n : null;
};

const pick = (birth, key) => {
  const n = num(birth && birth[key]);
  return n === null ? null : n;
};

/**
 * 从结果对象里抠出大运数组。
 * 实测 `r.dayun` 是对象：`{ direction, rule, startAge, startAgeExact, toNextJieDays, jiao, list }`，
 * 全部大运在 `list` 里；早期调用方也可能直接传数组，两种都认。
 */
export function dayunListOf(r) {
  const d = (r && r.dayun) || r || {};
  if (Array.isArray(d)) return d;
  if (Array.isArray(d.list)) return d.list;
  if (Array.isArray(d.steps)) return d.steps;
  return [];
}

/**
 * 精确周岁：到某个具体日期为止过了几个生日。
 * birth 只需要 year/month/day；date 的月日缺省按年内第一天算。
 */
export function ageAtDate(date, birth) {
  const by = pick(birth, 'year');
  if (by === null) return null;
  const y = num(date && date.year);
  if (y === null) return null;
  const bm = pick(birth, 'month') || 1;
  const bd = pick(birth, 'day') || 1;
  const m = num(date && date.month) || 1;
  const d = num(date && date.day) || 1;
  let age = y - by;
  if (m < bm || (m === bm && d < bd)) age -= 1;
  return age;
}

/**
 * 某一年的年龄。两种口径都给，别混用：
 *   zhxu  虚岁，= 年份 − 出生年 + 1（与流年表、K 线同一根轴）
 *   solar 周岁，取「这一年生日当天」的值，= 年份 − 出生年
 * 年内实际周岁会在这两个值之间跨一格，要看区间用 solarAgeSpan。
 */
export function ageAtYear(year, birth, convention = 'zhxu') {
  const by = pick(birth, 'year');
  const y = num(year);
  if (by === null || y === null) return null;
  if (convention === 'solar') return y - by;
  return y - by + 1;
}

/**
 * 展示用的一次性读数：某一年这人的三种年龄同时给出，避免各处各取一个。
 *
 *   zhxu  虚岁 —— 紫微大限区间、民间说法，= 年份 − 出生年 + 1
 *   solar 周岁（按生日当天） —— 八字「N 岁起运」、报告封面
 *   jan1  年初周岁 —— 这一年里最小的周岁，判断「还没过生日」用
 *
 * 恒定关系：zhxu = solar + 1；jan1 ∈ {solar − 1, solar}。
 * 两个体系的口径不同是流派差异，不是错——但**同一个体系内部只能有一种**，
 * 所以紫微大限一律认 zhxu、八字大运一律认精确交运日（见 solar 注释）。
 */
export function ageAxis(year, birth) {
  const y = num(year);
  const by = pick(birth, 'year');
  if (y === null || by === null) return { zhxu: null, solar: null, jan1: null };
  return {
    zhxu: y - by + 1,
    solar: y - by,
    jan1: ageAtDate({ year: y, month: 1, day: 1 }, birth),
  };
}

/** 这一年里周岁会经过的区间（1 月 1 日 → 12 月 31 日）。 */
export function solarAgeSpan(year, birth) {
  const y = num(year);
  const by = pick(birth, 'year');
  if (y === null || by === null) return null;
  return [y - by - 1, y - by];
}

/**
 * 大运从哪一年开始：优先 fromDate（交运日期的精确表达），回退才用 birth + startAge。
 * 回退时 approximated=true，台账会把它单列出来。
 */
export function dayunStartYear(d, birth) {
  const raw = d && d.fromDate != null ? String(d.fromDate) : '';
  const y = num(raw.slice(0, 4));
  if (y !== null && y > 1000) return { year: y, from: 'fromDate', approximated: false };
  const by = pick(birth, 'year');
  const sa = num(d && d.startAge);
  if (by === null || sa === null) return { year: null, from: 'none', approximated: true };
  return { year: by + sa, from: 'startAge', approximated: true };
}

/**
 * 两种算法的差：旧写法 birth + startAge 减掉 fromDate 年份。
 * delta > 0 表示旧写法把大运往后推了一年（复盘/婚姻/健康整体提前）。
 */
export function driftOf(d, birth) {
  const by = pick(birth, 'year');
  const sa = num(d && d.startAge);
  const exact = dayunStartYear(d, birth);
  if (by === null || sa === null || exact.year === null) {
    return { ganZhi: (d && d.ganzhi) || '', fromDateYear: exact.year, startAgeYear: null, delta: null };
  }
  return {
    ganZhi: (d && d.ganzhi) || '',
    fromDateYear: exact.year,
    startAgeYear: by + sa,
    delta: by + sa - exact.year,
  };
}

/**
 * 两种写法差几天：把「出生 + 起运年月」算成一个日期，与 `fromDate` 比。
 *
 * 为什么要按天量，而不是按年：`startAge` 是整月的四舍五入表达，`fromDate` 是交运那一刻。
 * 只要起运月份跨过生日，「出生年 + 整年数」就会落到前一年，按年比就恒差 1——那是
 * 月份余数的必然结果，不是算错。按天比才看得出两者是否同源：
 *   fromStartAge  ≤ 15 天（整月表达的四舍五入上限）
 *   fromExact    0 天（截断到日时的表达，应与交运日重合）
 */
export function driftDaysOf(d, birth, base) {
  const raw = d && d.fromDate != null ? String(d.fromDate) : '';
  const fy = num(raw.slice(0, 4));
  const fm = num(raw.slice(5, 7));
  const fd = num(raw.slice(8, 10));
  const by = pick(birth, 'year');
  const bm = pick(birth, 'month') || 1;
  const bd = pick(birth, 'day') || 1;
  if (fy === null || fm === null || fd === null || by === null) {
    return { fromStartAge: null, fromExact: null };
  }
  // 每一档大运的 step 差 10 年；起运年月挂在 dayun 根上（列表里那个 startAge 是整数年）
  const shift = ((Number(d && d.step) || 1) - 1) * 10;
  const target = Date.UTC(fy, fm - 1, fd);
  const at = (years, months, days) => Date.UTC(by + years, bm - 1 + months, bd + days);
  const DAY = 86400000;
  const sa = base && base.startAge && typeof base.startAge === 'object' ? base.startAge : null;
  const ex = base && base.startAgeExact && typeof base.startAgeExact === 'object' ? base.startAgeExact : null;
  const diff = (p) => (p
    ? Math.round((target - at((Number(p.years) || 0) + shift, Number(p.months) || 0, Number(p.days) || 0)) / DAY)
    : null);
  return { fromStartAge: diff(sa), fromExact: diff(ex) };
}

/** 整条大运的漂移汇总，给台账用。 */
export function driftReport(dayun, birth) {
  // 传根对象才能拿到 startAge（整月）与 startAgeExact（截断到日时）；传裸数组只有年份可比
  const root = (!Array.isArray(dayun) && dayun && typeof dayun === 'object') ? dayun : null;
  const base = root ? { startAge: root.startAge, startAgeExact: root.startAgeExact } : null;
  const list = dayunListOf(dayun);
  const rows = list.map((d) => ({ ...driftOf(d, birth), ...driftDaysOf(d, birth, base) }));
  const shifted = rows.filter((r) => r.delta);
  const abs = (key) => rows.reduce((m, r) => Math.max(m, Math.abs(r[key] || 0)), 0);
  return {
    total: rows.length,
    shifted: shifted.length,
    maxAbs: rows.reduce((m, r) => Math.max(m, Math.abs(r.delta || 0)), 0),
    // 天级：整月表达的理论上限是半个月，截断表达应当为 0
    maxDaysFromStartAge: abs('fromStartAge'),
    maxDaysFromExact: abs('fromExact'),
    rows,
  };
}

/**
 * 应期窗口：高置信只前后一年，低置信放到两年。
 * 精度不够就放宽，不允许「就是这一年」。
 */
export function windowOf(year, confidence) {
  const y = num(year);
  if (y === null) return null;
  const conf = num(confidence);
  const spread = conf !== null && conf >= 70 ? 1 : 2;
  return {
    primary: y,
    range: [y - spread, y + spread],
    label: spread === 1 ? '前后一年' : '前后两年',
    confidence: conf,
  };
}

/**
 * 相邻窗口合并：差 ≤ gap 的年份并成一段，避免「2026、2027、2028 各说一次」。
 */
export function mergeNearby(years, gap = 2) {
  const list = [...new Set((years || []).map(num).filter((n) => n !== null))].sort((a, b) => a - b);
  if (!list.length) return [];
  const out = [];
  let cur = { from: list[0], to: list[0], members: [list[0]] };
  for (let i = 1; i < list.length; i += 1) {
    const y = list[i];
    if (y - cur.to <= gap) {
      cur.to = y;
      cur.members.push(y);
    } else {
      out.push(cur);
      cur = { from: y, to: y, members: [y] };
    }
  }
  out.push(cur);
  return out.map((s) => ({ ...s, label: s.from === s.to ? `${s.from}` : `${s.from}–${s.to}` }));
}

/**
 * 时间轴：大运节点 + 外部传入的应期（claim 窗口）。
 * 只做归一与合并，不产生新判断。
 */
export function buildTimeline(input = {}) {
  const r = input.r || {};
  const birth = r.birth || input.birth || (r.input && r.input.civil) || {};
  const convention = AGE_CONVENTIONS.includes(input.ageConvention) ? input.ageConvention : 'zhxu';
  const nowYear = num(input.nowYear);
  const dayun = dayunListOf(r);
  const events = [];

  dayun.forEach((d, i) => {
    const start = dayunStartYear(d, birth);
    if (start.year === null) return;
    const end = (() => {
      const next = dayun[i + 1] ? dayunStartYear(dayun[i + 1], birth).year : null;
      return next ? next - 1 : start.year + 9;
    })();
    events.push({
      id: `dayun.${i + 1}`,
      domain: 'luck',
      kind: 'dayun',
      title: `${d.ganzhi || ''} 大运`,
      year: start.year,
      range: [start.year, end],
      confidence: start.approximated ? 70 : 92,
      age: ageAtYear(start.year, birth, convention),
      sourceIds: [start.from],
    });
  });

  const extra = Array.isArray(input.claims) ? input.claims : [];
  extra.forEach((c) => {
    if (!c || !c.window || !Number.isFinite(Number(c.window.primary))) return;
    events.push({
      id: c.id || `claim.${events.length + 1}`,
      domain: c.domain || 'other',
      kind: 'claim',
      title: c.title || '',
      year: Number(c.window.primary),
      range: Array.isArray(c.window.range) ? c.window.range : windowOf(c.window.primary, c.confidence).range,
      confidence: num(c.confidence),
      age: ageAtYear(c.window.primary, birth, convention),
      sourceIds: (c.source || []).map((s) => (s && (s.ref || s.type)) || '').filter(Boolean),
    });
  });

  events.sort((a, b) => (a.year - b.year) || String(a.id).localeCompare(String(b.id)));

  const byYear = {};
  events.forEach((e) => {
    const k = String(e.year);
    (byYear[k] = byYear[k] || []).push(e.id);
  });

  return {
    ageConvention: convention,
    birth: { year: pick(birth, 'year'), month: pick(birth, 'month'), day: pick(birth, 'day') },
    nowYear,
    events,
    byYear,
    drift: driftReport(dayun, birth),
  };
}

export default { AGE_CONVENTIONS, buildTimeline, ageAtDate, ageAtYear, ageAxis, solarAgeSpan, dayunListOf, dayunStartYear, driftOf, driftDaysOf, driftReport, windowOf, mergeNearby };
