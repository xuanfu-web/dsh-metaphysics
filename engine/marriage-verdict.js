// 婚姻窗口的「成 / 散 / 动」三档口径（0.90.5）。
//
// 起因是台账层 A-3：同一个盘，`engine/marriage.js`、八字全解、紫微全解各给一个年份，
// C11 三处差 9 年、X04 差 9 年。差这么多不是因为谁算错了——三套判据本来就不同：
//   · marriage.js 是加权分数（合日支 2.5、配偶星 2、红鸾 1.5…，≥2 进窗口）
//   · 八字全解是规则制（合日支 / 冲日支 / 流年干合日主，各给一个固定置信度）
//   · 紫微全解是宫位制（流年命宫/三方踩到夫妻宫就算）
// 各体系该各说各的年份，这是流派差异，不该抹平；但**说的必须是同一件事**。
// 以前三个地方一个写「最容易动」、一个写「定关系 / 见家长」、一个写「关系被摆到台面」，
// 读者没法判断哪年是成、哪年是散。这个模块只统一两样东西：词表 + 阈值。
//
// 不做的：不合成分数、不取平均、不挑一个当结论。取中位数会让三个体系都失去意义。

/** 三档，顺序即展示顺序：先说成，再说散，最后说「只是动」。 */
export const MARRIAGE_VERDICTS = Object.freeze(['bind', 'break', 'signal']);

/** 每一档的口径说明，直接印在界面上，避免读者自己猜「动」是什么意思。 */
export const MARRIAGE_VERDICT_TEXT = Object.freeze({
  bind: '明确落定：定关系、见家长、结婚、被摆到台面',
  break: '断裂 / 异地 / 分开（负向）',
  signal: '只触及夫妻宫或配偶星，方向未定',
});

/** 短标签，给胶囊、表格这类窄地方用。 */
export const MARRIAGE_VERDICT_SHORT = Object.freeze({ bind: '成', break: '散', signal: '动' });

/**
 * 分数制的阈值（只有 marriage.js 用分数）。
 * `window` 以下不进窗口；`bind` 起算落定；`strong` 只是措辞升档，不改变档位。
 */
export const MARRIAGE_THRESHOLDS = Object.freeze({
  window: 2,
  bind: 3,
  strong: 4,
  /**
   * 临界带：分数离进窗口线不到这个数，就是「临界」。
   * 台账层 A-5 的消融摆着：C01 阈值 2.0 给 2030、2.5 给 2032，C10 从 2026 跳到 2033。
   * 结论对阈值这么敏感时，硬给一个年份是在装准；标出「临界」，让读者知道换个权重就会变。
   */
  criticalMargin: 0.5,
  /** 两个体系的首年相差不超过这几年，算「同向」。超过就并列摆出来，不做取舍。 */
  agreeYears: 2,
});

/** 离进窗口线还有多少分（负数表示还没进，不会出现在窗口里） */
export function marginOfScore(score) {
  const n = Number(score);
  if (!Number.isFinite(n)) return null;
  return Math.round((n - MARRIAGE_THRESHOLDS.window) * 10) / 10;
}

/** 分数进窗口了，但是贴着线进的：阈值或权重一动，这一年就可能掉出去。 */
export function isCriticalScore(score) {
  const m = marginOfScore(score);
  return m !== null && m >= 0 && m < MARRIAGE_THRESHOLDS.criticalMargin;
}

/**
 * 规则制 / 宫位制的映射表：产者把自己的 kind 翻成统一词。
 * 新增体系时只在这里加一行，别在各自的模块里另写一套。
 */
export const VERDICT_BY_KIND = Object.freeze({
  he: 'bind',      // 八字全解：流年支合日支
  stem: 'bind',    // 八字全解：流年干合日主
  chong: 'break',  // 八字全解：流年支冲日支
  spouse: 'bind',  // 紫微全解：流年命宫落夫妻
  touch: 'signal', // 紫微全解：只踩到三方或命宫
});

/** kind → verdict，认不出的一律按「动」——宁可说轻，不把「动」说成「成」。 */
export function verdictOfKind(kind) {
  return VERDICT_BY_KIND[kind] || 'signal';
}

/**
 * 分数 → 档位。冲日支单独成象时算「散」：合处逢冲那一档由调用方先判 conflict，
 * 传 chongOnly=true 时才落到这里。
 */
export function verdictOfScore(score, opts) {
  const n = Number(score);
  if (opts && opts.chongOnly) return 'break';
  if (!Number.isFinite(n)) return 'signal';
  return n >= MARRIAGE_THRESHOLDS.bind ? 'bind' : 'signal';
}

/** 给一批窗口补上 verdict；已有 verdict 的不覆盖（产者自己判得更细）。 */
export function tagVerdicts(windows, mapper) {
  return (windows || []).map((w) => {
    if (w && w.verdict) return w;
    const v = typeof mapper === 'function' ? mapper(w) : verdictOfKind(w && w.kind);
    return { ...w, verdict: MARRIAGE_VERDICTS.includes(v) ? v : 'signal' };
  });
}

/**
 * 某个口径下最早的一个未来年（含当年）。没有就 null。
 *
 * `signal` 是宽口径：任何一档都算（台账里「只要触及夫妻宫/配偶星就算」），
 * 所以它取的是全部窗口的最早年，而不是只看 verdict === 'signal' 的那几条。
 * bind / break 是紧口径，只认自己这一档。
 */
export function firstYear(windows, verdict, fromYear) {
  const from = Number(fromYear) || 0;
  const years = (windows || [])
    .filter((w) => w && (verdict === 'signal' || w.verdict === verdict)
      && Number.isFinite(Number(w.year)) && Number(w.year) >= from)
    .map((w) => Number(w.year))
    .sort((a, b) => a - b);
  return years.length ? years[0] : null;
}

/**
 * 三体系并列对照：每个口径出一行，列出各体系的首年、最大差、是否同向。
 * 返回的 rows 直接可渲染；`spread > agreeYears` 的年份就是「该并列、不该取舍」的地方。
 *
 * @param {Array<{key:string,name:string,windows:Array}>} sources
 * @param {number} fromYear 只比这一年及以后
 */
export function compareVerdicts(sources, fromYear) {
  const list = (sources || []).filter((s) => s && Array.isArray(s.windows));
  const rows = MARRIAGE_VERDICTS.map((verdict) => {
    const first = {};
    const years = [];
    for (const s of list) {
      const y = firstYear(s.windows, verdict, fromYear);
      first[s.key] = y;
      if (y !== null) years.push(y);
    }
    const spread = years.length > 1 ? Math.max(...years) - Math.min(...years) : 0;
    return {
      verdict,
      text: MARRIAGE_VERDICT_TEXT[verdict],
      first,
      // 只有一家有年份时没有「分歧」可言，标 null 而不是 0
      spread: years.length > 1 ? spread : null,
      agree: years.length > 1 ? spread <= MARRIAGE_THRESHOLDS.agreeYears : null,
    };
  });
  return { verdicts: MARRIAGE_VERDICTS, sources: list.map((s) => ({ key: s.key, name: s.name })), rows };
}

// 单行 default export：分块打包器按行剥 `export default { … };`，跨行会把花括号留下变成语法错。
export default { MARRIAGE_VERDICTS, MARRIAGE_VERDICT_TEXT, MARRIAGE_VERDICT_SHORT, MARRIAGE_THRESHOLDS, VERDICT_BY_KIND, verdictOfKind, verdictOfScore, tagVerdicts, firstYear, compareVerdicts };
