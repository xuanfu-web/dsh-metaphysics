// 层 B：外部事实命中率。
//
// 层 A 量的是「同一件事在几处各算一遍差多少」——它只能证明口径统一，证明不了算得准。
// 要证明准，得有一批「某年确实发生过某事」的外部事实，再看盘有没有把那年排在前面。
//
// 三条硬规矩：
//   ① 事实只认用户勾过「准」的年份（certainty=confirmed）；「不确定」记 unverified，
//      进记录但不进分母——把「记不清」算成命中会虚高，算成未命中会虚低。
//   ② 排名只按「动象强度」，不看吉凶。事实说的是「这年有事」，不是「这年很好」；
//      拿吉凶排名，等于用「顺不顺」假装「动不动」。
//   ③ 分母为 0 就一个字都不出。宁可报告写「还没数据」，也不拿预测跟自己比。
//
// 排名口径与验前事同一份信号行（engine/verify.js 的 pastSignals），不另起一套。

export const FACT_KINDS = ['career', 'wealth', 'love', 'move', 'health', 'other'];
export const CERTAINTIES = ['confirmed', 'approx', 'unverified'];

const KIND_TEXT = {
  career: '事业变动', wealth: '财运起伏', love: '感情变化',
  move: '搬迁 / 出行', health: '健康问题', other: '其他大事',
};

// 档位只取「偏离平常」的绝对值：大吉与大忌都是动，方向留给吉凶判断，不参与排名。
const TIER_WEIGHT = { 大吉: 2, 吉: 1, 平: 0, 忌: 1, 大忌: 2 };

const yearOf = (v) => {
  const n = Number(v);
  return Number.isInteger(n) && n >= 1900 && n <= 2100 ? n : null;
};

/** 一条事实规范化；年份不合法、类别不认识的一律丢掉，不猜。 */
export function normalizeFact(f) {
  const src = f && typeof f === 'object' ? f : {};
  const year = yearOf(src.year);
  if (!year) return null;
  const kind = FACT_KINDS.includes(src.kind) ? src.kind : 'other';
  const certainty = CERTAINTIES.includes(src.certainty) ? src.certainty : 'unverified';
  return { year, kind, certainty, note: String(src.note || '') };
}

/**
 * 动象强度：冲 > 刑/害/破 > 合，吉凶取绝对值。
 * relations 是 pastSignals 给的字符串数组（如「合巳」「破巳」「刑巳」），
 * 按字计数——一年里同时刑破合一齐来，就是这年事多。
 */
export function motionOf(row) {
  const rel = Array.isArray(row && row.relations) ? row.relations.join('') : '';
  const count = (re) => (rel.match(re) || []).length;
  const chong = count(/冲/g);
  const xing = count(/刑/g);
  const hai = count(/害|破/g);
  const he = count(/合/g);
  const tier = TIER_WEIGHT[String((row && row.tier) || '平')];
  const raw = chong * 3 + (xing + hai) * 2 + he * 1.5 + (Number.isFinite(tier) ? tier : 0);
  return Math.round(raw * 100) / 100;
}

/** 按动象强度排名（同分看年份早晚，保证跨机可复现） */
export function rankRows(rows) {
  const list = (Array.isArray(rows) ? rows : [])
    .map((r) => ({ year: yearOf(r && r.year), motion: motionOf(r) }))
    .filter((r) => r.year);
  list.sort((a, b) => (b.motion - a.motion) || (a.year - b.year));
  return list.map((r, i) => ({ ...r, rank: i + 1 }));
}

/**
 * 单盘命中率。
 * hit@1 = 事实年正是动象排第一那年的比例；hit@3 = 排进前三；mrr = 平均 1/rank。
 * baseline = 1/年份数，随机乱猜的期望——不报这个数，「hit@1 有 20%」看不出好坏。
 */
export function scoreCase(rows, facts) {
  const ranked = rankRows(rows);
  const pos = new Map(ranked.map((r) => [r.year, r]));
  const list = (Array.isArray(facts) ? facts : []).map(normalizeFact).filter(Boolean);
  const counted = list.filter((f) => f.certainty !== 'unverified');
  const detail = counted.map((f) => {
    const hit = pos.get(f.year) || null;
    return {
      ...f,
      kindText: KIND_TEXT[f.kind] || KIND_TEXT.other,
      rank: hit ? hit.rank : null,
      motion: hit ? hit.motion : null,
      // 正数＝事实比预测晚了几年；只有两边都落到榜上才有意义
      signedError: hit && ranked.length ? f.year - ranked[0].year : null,
    };
  });
  const rankedFacts = detail.filter((d) => d.rank !== null);
  const hits1 = rankedFacts.filter((d) => d.rank === 1).length;
  const hits3 = rankedFacts.filter((d) => d.rank <= 3).length;
  const mrr = rankedFacts.length
    ? rankedFacts.reduce((a, d) => a + 1 / d.rank, 0) / rankedFacts.length
    : null;
  return {
    years: ranked.length,
    // facts 记「贴进来几条」，ranked 记「真进分母几条」——两者差多少，
    // 读者一眼能看出有多少条是「记不清」或「年份不在这十年里」。
    facts: list.length,
    ranked: rankedFacts.length,
    unranked: detail.filter((d) => d.rank === null).map((d) => d.year),
    hits1,
    hits3,
    hit1: rankedFacts.length ? hits1 / rankedFacts.length : null,
    hit3: rankedFacts.length ? hits3 / rankedFacts.length : null,
    mrr,
    baseline: ranked.length ? 1 / ranked.length : null,
    top: ranked.length ? ranked[0] : null,
    detail,
  };
}

/** 把已评分的盘（scoreCase 的返回值）汇总。confirmed 与 approx 分开算，不混成一个「命中率」。 */
export function aggregate(scored) {
  const rows = (Array.isArray(scored) ? scored : []).map((c) => ({
    id: String((c && c.id) || ''),
    ...(c && typeof c === 'object' ? c : {}),
  }));
  const pick = (certainty) => {
    const all = rows.flatMap((r) => r.detail.filter((d) => d.certainty === certainty && d.rank !== null));
    const n = all.length;
    const hit1 = all.filter((d) => d.rank === 1).length;
    const hit3 = all.filter((d) => d.rank <= 3).length;
    return {
      n,
      hit1: n ? hit1 / n : null,
      hit3: n ? hit3 / n : null,
      mrr: n ? all.reduce((a, d) => a + 1 / d.rank, 0) / n : null,
      signedErrors: all.map((d) => d.signedError),
    };
  };
  const confirmed = pick('confirmed');
  const approx = pick('approx');
  return {
    cases: rows,
    casesWithFacts: rows.filter((r) => r.facts > 0).length,
    confirmed,
    approx,
    // 分母：只数「有排名」的事实，不数 fixture 里躺着的条数
    denominator: confirmed.n,
    baseline: rows.filter((r) => r.years).reduce((a, r) => a + 1 / r.years, 0) / (rows.filter((r) => r.years).length || 1),
  };
}
