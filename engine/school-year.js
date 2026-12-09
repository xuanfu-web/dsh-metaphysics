// 学制：入学年与考运年，单一定义。
//
// 以前这条规则有两份：`bagua-profile.js` 的 `examNodeYear` 与 `bagua-year.js` 的
// `examBlock`，都写「出生年 + 15 / + 18」。改了一处不改另一处，就会出现
// 「学历段说高考 2016、考运块却按 2015 找，找不到就整块不渲染」——台账层 A-4 的 ±1 就是这个。
//
// 口径：8 月 31 日（含）前满 6 周岁当年入学，之后顺延一年；小学 6 年 + 初中 3 年 +
// 高中 3 年，所以中考＝入学年 + 9、高考＝入学年 + 12。等价于「生日在 8/31 前 → 出生年 + 15，
// 之后 → 出生年 + 16」。缺月日时退回「出生年 + 6」，不猜月份。

export const ENROLL_CUTOFF = Object.freeze({ month: 8, day: 31 });

const CIVIL_KEYS = ['year', 'month', 'day'];

/** 盘或裸 civil 对象 → {year, month, day}；认不出返回 null */
function civilOf(x) {
  if (!x || typeof x !== 'object') return null;
  if (x.input && x.input.civil) return x.input.civil;
  if (CIVIL_KEYS.some((k) => k in x)) return x;
  return null;
}

/** 小学入学年。缺月日按最早可能（当年入学）算，并在调用方注明「未取到月日」。 */
export function enrollYearOf(x) {
  const c = civilOf(x);
  const y = Number(c && c.year);
  if (!Number.isInteger(y) || y < 1900) return null;
  const m = Number(c.month);
  const d = Number(c.day);
  const late = Number.isFinite(m) && Number.isFinite(d)
    && (m > ENROLL_CUTOFF.month || (m === ENROLL_CUTOFF.month && d > ENROLL_CUTOFF.day));
  return y + (late ? 7 : 6);
}

/** 'middle' → 中考年；'high' → 高考年；其余返回 null。 */
export function examYearOf(x, stage) {
  const enroll = enrollYearOf(x);
  if (enroll === null) return null;
  if (stage === 'middle') return enroll + 9;
  if (stage === 'high') return enroll + 12;
  return null;
}

/** 年份是不是某一场考试的落点（含顺延一年由调用方自己判） */
export function stageOfExamYear(x, year) {
  const y = Number(year);
  if (!Number.isInteger(y)) return null;
  if (examYearOf(x, 'middle') === y) return 'middle';
  if (examYearOf(x, 'high') === y) return 'high';
  return null;
}

export default examYearOf;
