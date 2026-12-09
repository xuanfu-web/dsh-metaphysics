// 画像与筛查（Host-only）· B2-1 出身/学历 ＋ B2-2 童年筛查
//
// 三条硬约束（与 bagua-* 其余模块一致）：
//   1) 纯函数：不读时钟、不取随机、不碰 IO；
//   2) 只取象、不改判：旺衰/格局/用神/评级一律只读，判据只用来「选层级与置信度」；
//   3) 判据写死且可复算：每条结论都能由 facts 重算（测试按同一函数复算，不许区间断言）。
//
// 紫微出现位置（验收 25 追认）：只出现在 origin.ziweiTone / education.ziweiTone 两处，
// 不写宫位表、星曜表、五行、强弱、评级；不加权、不参与排序。

import { relationsWithPillars } from './bagua-relate.js';
import { ziweiIndexOf, toneOfPalace } from './bagua-ziwei.js';
import { yearContext, PILLARS, shangYinOf } from './bagua-year.js';
import { enrollYearOf, examYearOf } from './school-year.js';

const DESTRUCTIVE = new Set(['冲', '刑', '自刑', '害', '破', '克']);
const YIN = new Set(['正印', '偏印']);
const WENCHANG = '文昌贵人';
const RATING_BAD = new Set(['忌', '大忌']);

const presentPillars = (natal) => PILLARS.filter((k) => natal.pillars && natal.pillars[k] && natal.pillars[k].stem);
const godScore = (natal, name) => {
  const by = (natal.frame && natal.frame.godStats && natal.frame.godStats.byGod) || {};
  return Number(by[name] || 0);
};
const yongshenOf = (natal) => (natal.frame && natal.frame.yongshen) || {};
const birthYearOf = (natal) => (natal.input && natal.input.civil ? natal.input.civil.year : null);

/** 藏干里有没有印（只查给定柱） */
const hasHiddenYin = (natal, key) => ((natal.pillars[key] && natal.pillars[key].hidden) || [])
  .some((h) => h && YIN.has(h.tenGod));

// ─────────────────────────── B2-1 出身 ───────────────────────────

/**
 * 出身判据（写死，测试逐项复算）：
 *   印透（年/月天干）＋2；印藏（年/月支藏干）＋1；财有根（财 ≥1.5）＋1；官有根（官杀 ≥1.0）＋1；
 *   财重身弱（财 > 帮扶 且 日主弱）−2；年柱被冲克（冲/刑/克 涉年柱）−2；年干为忌 −1。
 * 层级阶梯：≥4 中上—偏上｜3 普通—中上｜2 普通｜1 普通偏下—普通｜≤0 偏下—普通偏下。
 * 置信度：强＝印透且（财根或官根）且年柱未被冲克；弱＝无印且（年柱被冲克或印全无）；其余中。
 */
export function originFacts(natal) {
  const ys = yongshenOf(natal);
  const avoid = new Set(ys.avoidTenGods || []);
  const keys = presentPillars(natal);
  const rels = relationsWithPillars(natal.pillars, keys);
  const yearRels = rels.filter((p) => (p.aKey === 'year' || p.bKey === 'year')
    && ['冲', '刑', '自刑', '克'].includes(p.type));
  const yinTou = ['year', 'month'].some((k) => natal.pillars[k] && YIN.has(natal.pillars[k].stemTenGod));
  const yinYear = hasHiddenYin(natal, 'year');
  const yinMonth = hasHiddenYin(natal, 'month');
  const yinHidden = yinYear || yinMonth;
  const cai = godScore(natal, '正财') + godScore(natal, '偏财');
  const guan = godScore(natal, '正官') + godScore(natal, '七杀');
  const help = godScore(natal, '比肩') + godScore(natal, '劫财') + godScore(natal, '正印') + godScore(natal, '偏印');
  const weakSelf = /弱/.test(String((natal.strength && natal.strength.level) || ''));
  const yearTG = natal.pillars.year ? natal.pillars.year.stemTenGod : null;
  const yearStemIsAvoid = !!yearTG && avoid.has(yearTG);
  const facts = {
    yinTou, yinYear, yinMonth, yinHidden,
    caiGen: cai >= 1.5, guanGen: guan >= 1.0,
    caiHeavy: cai > help, weakSelf,
    yearChong: yearRels.length > 0,
    yearStemIsAvoid, cai, guan, help,
    yearPillar: natal.pillars.year ? natal.pillars.year.ganzhi : null,
    monthPillar: natal.pillars.month ? natal.pillars.month.ganzhi : null,
    yearTG, monthTG: natal.pillars.month ? natal.pillars.month.stemTenGod : null,
  };
  facts.score = scoreOfOrigin(facts);
  return facts;
}

/** 层级分（纯函数：给定 facts 就能复算，测试直接调它） */
export function scoreOfOrigin(f) {
  let s = 0;
  if (f.yinTou) s += 2;
  if (f.yinHidden) s += 1;
  if (f.caiGen) s += 1;
  if (f.guanGen) s += 1;
  if (f.caiHeavy && f.weakSelf) s -= 2;
  if (f.yearChong) s -= 2;
  if (f.yearStemIsAvoid) s -= 1;
  return s;
}

/** 层级阶梯（写死，不写区间断言） */
export const ORIGIN_LEVELS = [
  { min: 4, level: '中上—偏上之间' },
  { min: 3, level: '普通—中上之间' },
  { min: 2, level: '普通' },
  { min: 1, level: '普通偏下—普通之间' },
  { min: -99, level: '偏下—普通偏下之间' },
];

export function levelOfOrigin(score) {
  return (ORIGIN_LEVELS.find((x) => score >= x.min) || ORIGIN_LEVELS[ORIGIN_LEVELS.length - 1]).level;
}

export function confidenceOfOrigin(f) {
  if (f.yinTou && (f.caiGen || f.guanGen) && !f.yearChong) return '强';
  if (!f.yinTou && !f.yinHidden && (f.yearChong || f.cai === 0)) return '弱';
  return '中';
}

/** 关键宫位：祖上宫（年柱）＋父母宫（月柱），每宫带十神/藏干/神煞 */
export function palacesOfOrigin(natal) {
  const out = [];
  const defs = [['year', '祖上宫'], ['month', '父母宫']];
  for (const [key, name] of defs) {
    const p = natal.pillars[key];
    if (!p) continue;
    out.push({
      pillar: key, palace: name, ganzhi: p.ganzhi, tenGod: p.stemTenGod,
      hidden: (p.hidden || []).map((h) => ({ stem: h.stem, tenGod: h.tenGod, role: h.role })),
      shensha: (p.shenshaDetail || []).map((s) => s.name).filter((n) => ['华盖', '桃花', '驿马', '羊刃'].includes(n)),
      yin: hasHiddenYin(natal, key) || (YIN.has(p.stemTenGod) ? true : false),
    });
  }
  return out;
}

/**
 * 出身：层级＋依据（≥2 条）＋关键宫位＋置信度＋紫微同向。
 * @param {object} natal bazi 结果
 * @param {{ziwei?:boolean, ziweiIndex?:object}} opts
 */
export function buildOrigin(natal, opts = {}) {
  if (!natal || natal.system !== 'bazi') return null;
  const f = originFacts(natal);
  const score = f.score;
  const level = levelOfOrigin(score);
  const palaces = palacesOfOrigin(natal);
  const idx = opts.ziweiIndex || ziweiIndexOf(natal, { ziwei: opts.ziwei });

  const basis = [];
  basis.push(`年柱${f.yearPillar}（${f.yearTG}${f.yearTG && /伤官|食神/.test(f.yearTG) ? '：祖上清名多于实产' : ''}）${f.yearChong ? '：被冲克，根基不稳' : ''}`);
  basis.push(`月柱${f.monthPillar}（${f.monthTG}透${f.weakSelf && f.caiHeavy ? '而身弱难担' : ''}）`);
  basis.push(`父母宫（月）${f.yinMonth ? '有印护持' : '无印护持'}；祖上宫（年）${f.yinYear ? '有印可依' : '无印可依'}`);
  if (f.caiGen) basis.push(`财有根（${f.cai.toFixed(1)} 分）`);
  if (f.guanGen) basis.push(`官杀有根（${f.guan.toFixed(1)} 分）`);
  if (f.caiHeavy && f.weakSelf) basis.push(`财 ${f.cai.toFixed(1)} 分高于帮扶 ${f.help.toFixed(1)} 分而日主${natal.strength.level}`);

  return {
    level, range: level, score,
    facts: {
      yinTou: f.yinTou, yinYear: f.yinYear, yinMonth: f.yinMonth, caiGen: f.caiGen,
      guanGen: f.guanGen, caiHeavy: f.caiHeavy, weakSelf: f.weakSelf,
      yearChong: f.yearChong, yearStemIsAvoid: f.yearStemIsAvoid,
    },
    basis: basis.slice(0, 5),
    palaces,
    confidence: confidenceOfOrigin(f),
    ziweiTone: toneOfPalace(idx, '父母宫', natal.pillars.month ? natal.pillars.month.branch : null, '父母宫'),
  };
}

// ─────────────────────────── B2-1 学历 ───────────────────────────

/**
 * 学历判据（写死）：
 *   印有根＝印透或印 ≥1.0；文昌在月；官印相生＝官杀 ≥1.0 且 印 ≥1.0；伤印＝印端被冲/刑/克。
 * 区间：三项全中→本科—硕士之间；印有根且（文昌或官印）→大专—本科之间；
 *       仅印有根→大专—本科之间；仅文昌或官印→高中—大专之间；其余→高中及以下。
 * 置信度：强＝印透＋文昌在月＋官印相生；中＝（印透或印根）且（文昌或官印）；其余弱。
 */
export function educationFacts(natal) {
  const ys = yongshenOf(natal);
  const keys = presentPillars(natal);
  const rels = relationsWithPillars(natal.pillars, keys);
  const yinTou = keys.some((k) => YIN.has(natal.pillars[k].stemTenGod));
  const yin = godScore(natal, '正印') + godScore(natal, '偏印');
  const guan = godScore(natal, '正官') + godScore(natal, '七杀');
  const yinGen = yin >= 1.0;
  const wenchangMonth = ((natal.pillars.month && natal.pillars.month.shenshaDetail) || []).some((s) => s.name === WENCHANG);
  const guanYinSheng = guan >= 1.0 && yin >= 1.0;
  const shangYin = rels.some((p) => DESTRUCTIVE.has(p.type)
    && ((natal.pillars[p.aKey] && YIN.has(natal.pillars[p.aKey].stemTenGod))
      || (natal.pillars[p.bKey] && YIN.has(natal.pillars[p.bKey].stemTenGod))));
  const facts = {
    yinTou, yinGen, wenchangMonth, guanYinSheng, shangYin,
    yin, guan, favor: (ys.favor || []).join('/'), avoid: (ys.avoid || []).join('/'),
  };
  facts.range = rangeOfEducation(facts);
  return facts;
}

export function rangeOfEducation(f) {
  const yinRoot = f.yinTou || f.yinGen;
  if (yinRoot && f.wenchangMonth && f.guanYinSheng) return '本科—硕士之间';
  if (yinRoot) return '大专—本科之间';
  if (f.wenchangMonth || f.guanYinSheng) return '高中—大专之间';
  return '高中及以下';
}

export function confidenceOfEducation(f) {
  if (f.yinTou && f.wenchangMonth && f.guanYinSheng) return '强';
  if ((f.yinTou || f.yinGen) && (f.wenchangMonth || f.guanYinSheng)) return '中';
  return '弱';
}

/**
 * 文书象：本命有印（透干或支中有根）／文昌在月／官印相生，或该年关系里见印星。
 * 方案 v7 §2（第 43、125 行）写的是「用印星/文昌/官印象校验，无象顺延一年」——
 * 判据是**象**，不是评级：评级只说明该年整体吉凶，与「有没有文书之象」是两件事。
 */
export function hasWenShu(facts, ctx) {
  const natalSign = !!(facts && (facts.yinTou || facts.yinGen || facts.wenchangMonth || facts.guanYinSheng));
  const yearSign = !!ctx && (ctx.relations || []).some((x) => YIN.has(x.A.tg) || YIN.has(x.B.tg));
  return natalSign || yearSign;
}

// 入学截止日与考运年只在 engine/school-year.js 定义一次（bagua-year 的 examBlock 也从那里取）。
export { enrollYearOf, examYearOf };

/**
 * 考运节点年 + 顺延判据（写死，按 v7 原意）：**无文书象则顺延一年**；记 shifted/originalYear。
 * 本命与流年任一处有象即不延——否则 1997 盘高考（2015 流年无印但本命文昌在月、官印相生）
 * 会被误延到 2016，与 v7 示例「1997 生→高考 2015」直接冲突。
 */
export function examNodeYear(natal, stage, natalArgs, facts) {
  const base = examYearOf(natal, stage);
  if (!base) return null;
  const args = natalArgs || natalInputArgs(natal);
  const f = facts || educationFacts(natal);
  const here = yearContext(natal, base, args);
  if (here && hasWenShu(f, here)) return { year: base, shifted: false, originalYear: base };
  const next = yearContext(natal, base + 1, args);
  if (next && hasWenShu(f, next)) return { year: base + 1, shifted: true, originalYear: base };
  return { year: base, shifted: false, originalYear: base };
}

/** 22–25 岁的升学分岔：走运是否逢印 */
export function postgradWindow(natal, stage, natalArgs) {
  const birth = birthYearOf(natal);
  if (!birth) return null;
  const args = natalArgs || natalInputArgs(natal);
  const from = birth + 22;
  const to = birth + 25;
  const rows = [];
  for (let y = from; y <= to; y += 1) {
    const c = yearContext(natal, y, args);
    if (c) rows.push({ year: y, gz: c.gz, rating: c.rating, dayun: c.dayun.gz });
  }
  const yinRun = rows.some((r) => {
    const c = yearContext(natal, r.year, args);
    return c && c.relations.some((x) => YIN.has(x.A.tg) || YIN.has(x.B.tg));
  });
  return {
    stage, from, to, ages: [from - birth, to - birth], years: rows, yinRun,
    evidence: [
      // 这里原来把年份当岁印（「2012–2015 岁（2012–2015 年）」），
      // interpret.js 另写了一遍格式化才没露出来——两处各写一遍的两个数，坏了一个也看不见。
      `${from - birth}–${to - birth} 岁（${from}–${to} 年）`,
      rows.length ? `区间大运：${[...new Set(rows.map((r) => r.dayun))].join('/')}` : '区间大运未取',
      yinRun ? '关系里可见印星，可续读' : '未见印星互动，续读多靠自己调剂',
    ],
    note: `${from}–${to} 岁${yinRun ? '关系里可见印星，可续读' : '未见印星互动，续读多靠自己调剂'}`,
  };
}

/**
 * 学历：区间＋依据（≥2 条）＋考运三 stage＋置信度＋紫微同向。
 */
export function buildEducation(natal, opts = {}) {
  if (!natal || natal.system !== 'bazi') return null;
  const f = educationFacts(natal);
  const args = natalInputArgs(natal);
  const idx = opts.ziweiIndex || ziweiIndexOf(natal, { ziwei: opts.ziwei });

  const basis = [];
  basis.push(`正印${f.yinTou ? '透干' : '不透'}${f.yinGen ? `、在支有根（${f.yin.toFixed(1)} 分）` : '、支中无根'}`);
  basis.push(`文昌${f.wenchangMonth ? '在月' : '不在月'}`);
  basis.push(`官印${f.guanYinSheng ? '相生' : '未成（官杀或印不足）'}`);
  if (f.shangYin) basis.push('印星被冲克（伤印），考运降一档');

  const examYears = [];
  for (const stage of ['middle', 'high']) {
    const node = examNodeYear(natal, stage, args, f);
    if (!node) continue;
    const c = yearContext(natal, node.year, args);
    const yinInYear = !!c && c.relations.some((x) => YIN.has(x.A.tg) || YIN.has(x.B.tg));
    // ③ 该年关系是否伤印：与年度 examBlock 同一实现（shangYinOf），不另判一次
    const shangYinYear = shangYinOf(c && c.relations);
    examYears.push({
      stage, year: node.year, originalYear: node.originalYear, shifted: node.shifted,
      gz: c ? c.gz : null,
      rating: c ? c.rating : null,
      // 考运降一档：只看**该年**是否伤印（本命伤印已在 basis 里陈述，不替代年度判定）
      tier: shangYinYear ? '降一档' : '原样',
      evidence: [
        `印星${f.yinTou ? '透干' : '不透'}`,
        f.wenchangMonth ? '文昌在月' : '文昌不在月',
        f.guanYinSheng ? '官印相生' : '官印未生',
        yinInYear ? '该年关系可见印星' : '该年关系不见印星',
        shangYinYear ? '该年印被冲克（伤印），考运降一档' : '该年印未受伤',
        node.shifted ? `原落点 ${node.originalYear} 无文书象，顺延一年` : `按学年制落点 ${node.year}`,
      ],
    });
  }
  const pg = postgradWindow(natal, 'postgrad', args);
  if (pg) examYears.push(pg);

  return {
    range: f.range, confidence: confidenceOfEducation(f),
    facts: {
      yinTou: f.yinTou, yinGen: f.yinGen, wenchangMonth: f.wenchangMonth,
      guanYinSheng: f.guanYinSheng, shangYin: f.shangYin,
    },
    basis: basis.slice(0, 4),
    examYears,
    ziweiTone: toneOfPalace(idx, '官禄宫', natal.pillars.month ? natal.pillars.month.branch : null, '官禄宫'),
  };
}

// ─────────────────────────── B2-2 童年筛查 ───────────────────────────

const CHILD_TYPES = new Set(['冲', '刑', '自刑', '害']);

const hitsYearOrDay = (r) => (r.members || []).some((k) => k === 'year' || k === 'day');

/** 单年三条规则（任一命中即展开；写死，测试按同一函数复算） */
export function childhoodRuleOf(ctx) {
  const why = [];
  const destructive = (ctx.relations || []).filter((r) => CHILD_TYPES.has(r.type));
  // ① 冲／刑／害 落年柱或日支，动用忌（＝伤用，见 bagua-year 的 hurtFavor），且该年为忌/大忌（v7 §3.4「重大象」）
  if (RATING_BAD.has(ctx.rating)
    && destructive.some((r) => hitsYearOrDay(r) && r.hurtFavor)) {
    why.push('R1 冲刑害落年柱或日支且动用忌神（该年为忌/大忌）');
  }
  // ② 岁运并临／反吟／伏吟，且用神受制
  const sui = (ctx.signals || []).filter((s) => /伏吟|反吟/.test(s.type) || s.type === '岁运并临');
  if (sui.length && destructive.some((r) => r.hurtFavor)) {
    why.push(`R2 ${sui.map((s) => s.type).join('/')}且用神受制`);
  }
  return why;
}

/**
 * 童年筛查：出生年 → 中考年，逐年判定；连续两年大忌且涉日支或年柱的第②年补记 R3。
 * background 三项各带依据（v7 §3.4）：家境、父母、幼年体质（带非诊断标注）。
 */
export function screenChildhood(natal, opts = {}) {
  if (!natal || natal.system !== 'bazi') return null;
  const args = opts.natalArgs || natalInputArgs(natal);
  const birth = birthYearOf(natal);
  if (!birth) return null;
  const node = examNodeYear(natal, 'middle', args);
  // 终点就是中考年（顺延则晚一年）；examYearOf 缺月日也有值，不再需要「出生年 + 15」的兜底
  const to = node ? node.year : examYearOf(natal, 'middle');
  const rows = [];
  for (let y = birth; y <= to; y += 1) {
    const c = yearContext(natal, y, args);
    if (!c) continue;
    rows.push({
      year: y, gz: c.gz, rating: c.rating,
      why: childhoodRuleOf(c),
      relations: (c.relations || []).filter((r) => CHILD_TYPES.has(r.type)).map((r) => r.text),
    });
  }
  // ③ 连续 ≥2 年大忌，且其中任一年涉日支或年柱 → 次年（第 2 年起）记为命中
  for (let i = 1; i < rows.length; i += 1) {
    const prev = rows[i - 1];
    const now = rows[i];
    if (prev.rating !== '大忌' || now.rating !== '大忌') continue;
    const touched = [prev, now].some((r) => (r.relations || []).length > 0);
    if (!touched) continue;
    if (!now.why.includes('R3 连续两年大忌且涉日支或年柱')) now.why.push('R3 连续两年大忌且涉日支或年柱');
  }
  const expanded = rows.filter((r) => r.why.length).map((r) => ({ year: r.year, gz: r.gz, rating: r.rating, why: r.why }));

  const f = originFacts(natal);
  const ys = yongshenOf(natal);
  const weakest = Object.entries(natal.wuxing || {}).sort((a, b) => a[1] - b[1])[0];
  const background = [
    {
      key: 'home', label: '家境',
      text: `年柱${f.yearPillar}（${f.yearTG}），${f.caiGen ? '财有根' : '财无根'}、${f.guanGen ? '官有根' : '官无根'}${f.yearChong ? '，且年被冲克' : ''}：${levelOfOrigin(f.score)}`,
      basis: `财 ${f.cai.toFixed(1)}／官 ${f.guan.toFixed(1)}／帮扶 ${f.help.toFixed(1)}`,
    },
    {
      key: 'parents', label: '父母',
      text: `父母宫（月）${f.monthPillar}（${f.monthTG}）${f.yinMonth ? '有印护持' : '无印护持'}`,
      basis: `月柱十神 ${f.monthTG}；印${f.yinMonth ? '藏于月支' : '不在月支'}`,
    },
    {
      key: 'body', label: '幼年体质',
      text: `五行最弱为${weakest ? weakest[0] : '未取'}（${weakest ? weakest[1] : '—'} 分），传统类象上该行对应的脏腑偏虚，属易感而非病（传统类象，非医学诊断）`,
      basis: `五行 ${Object.entries(natal.wuxing || {}).map(([k, v]) => `${k}${v}`).join('/')}；喜${(ys.favor || []).join('/') || '未取'}`,
    },
  ];

  return {
    range: { from: birth, to },
    expanded,
    hit: expanded.length > 0,
    // auto 起点：童年命中 → 命中年起；未命中 → 中考年起（v7 §3.1）
    startYear: expanded.length ? expanded[0].year : to,
    background,
    rows,
  };
}

/** 与 bagua-year 同源的出生参数（避免两处各写一份） */
/**
 * 事业线（v10 增量）：把「事业」这一个议题单独拉成一条时间线，回答
 * 「这几年事业是在进、在守、还是在退；关键动的是什么」。
 *
 * 边界（必须写清，否则又是"看起来像履历"的误导）：
 *   能给——每一年事业上的**动/守/退**、当年动到的是哪几条关系（关系文本原样）、落在什么行业族与场所；
 *   不能给——具体公司、职位名称、经历过哪些雇主。命盘推不出履历，插件也从不做这类断言。
 */
export function buildCareerLine(natal, opts = {}) {
  if (!natal || natal.system !== 'bazi') return null;
  const args = opts.natalArgs || natalInputArgs(natal);
  const birth = birthYearOf(natal);
  if (!birth) return null;
  const from = Number(opts.from) || birth;
  const to = Number(opts.to) || from + 30;
  const rows = [];
  for (let y = from; y <= to; y += 1) {
    const c = yearContext(natal, y, args, { topics: ['career'] });
    if (!c) continue;
    const p0 = c.p0.map((r) => ({ text: r.text, type: r.type, career: (r.topics || []).includes('career') }));
    const careerP0 = p0.filter((x) => x.career);
    const picked = (careerP0.length ? careerP0 : p0).slice(0, 2);
    // 进/守/退：只看引擎评级（大吉/吉＝进，平＝守，忌/大忌＝退），不改判、不换词
    const motion = ['大吉', '吉'].includes(c.rating) ? '进' : (['忌', '大忌'].includes(c.rating) ? '退' : '守');
    rows.push({
      year: y, gz: c.gz, rating: c.rating, dayun: c.dayun.gz, motion,
      careerFocus: (c.focusTopics || []).some((f) => f.key === 'career'),
      keyRelations: picked.map((x) => x.text),
      tiers: c.tiers,
    });
  }
  // 「当前年」由调用侧传入（宿主知道今年）；没传就退回末行——本模块不读时钟，纯函数
  const now = Number.isInteger(opts.nowYear) ? opts.nowYear : null;
  return {
    from, to, rows,
    now,
    current: (now !== null && rows.find((r) => r.year === now)) || rows[rows.length - 1] || null,
    past: now === null ? rows.slice(0, -1) : rows.filter((r) => r.year < now),
    future: now === null ? [] : rows.filter((r) => r.year > now),
    note: '事业线只报「这一年在进/守/退、动到哪几条关系」，不报公司、职位与雇主；命盘推不出履历。',
  };
}

/** 与 bagua-year 同源的出生参数（避免两处各写一份） */
export function natalInputArgs(natal) {
  const c = natal.input && natal.input.civil;
  const pad = (n) => String(n).padStart(2, '0');
  if (!c) return { system: 'bazi' };
  const hasHour = Number.isInteger(c.hour);
  return {
    system: 'bazi',
    datetime: `${c.year}-${pad(c.month)}-${pad(c.day)}T${pad(hasHour ? c.hour : 12)}:${pad(Number.isInteger(c.minute) ? c.minute : 0)}`,
    gender: natal.input && natal.input.gender,
    address: natal.input && natal.input.address,
    ...(hasHour ? {} : { hourUnknown: true }),
  };
}
