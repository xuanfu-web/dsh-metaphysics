/**
 * 总览：一页静态结构盘。
 *
 * 三条纪律（0.90 方案 M1）：
 *   1. 应期只走 timing 的 buildTimeline —— 大运起点用 fromDate 年，不用 birthY + startAge。
 *      M0 已量出 96 步里 40 步差 1 年，这里不把那个偏差带进来。
 *   2. 措辞只走 claims 的 normalizeClaim / predictViolations —— 结构版拦预测化措辞，术语属于依据口径。
 *   3. 没有外部事实样本时不出命中率，写明「仅作结构总览」（factsTotal = 0）。
 *
 * 分数是「结构清晰度」，不是概率。每个分都带 inputs，能追到盘面的哪一条。
 */

import { buildTimeline, dayunListOf, ageAtDate, ageAtYear } from './timing.js';
import { tenGodWeights } from './geju.js';
import { normalizeClaim, predictViolations, godPlain, levelPlain, patternPlain, shareWord } from './claims.js';

export const STAGES = [
  { id: 'teen', label: '0–15', from: 0, to: 15 },
  { id: 'youth', label: '16–30', from: 16, to: 30 },
  { id: 'prime', label: '31–45', from: 31, to: 45 },
  { id: 'middle', label: '46–60', from: 46, to: 60 },
  { id: 'late', label: '61–80', from: 61, to: 80 },
];

export const DOMAINS = [
  { id: 'career', label: '事业' },
  { id: 'wealth', label: '财运' },
  { id: 'love', label: '关系' },
  { id: 'health', label: '健康' },
  { id: 'family', label: '家庭' },
  { id: 'study', label: '学业' },
];

/** 等级线：>=75 顺 / 60–74 平 / 40–59 紧 / <40 弱 */
export const THRESHOLDS = { shun: 75, ping: 60, jin: 40 };

export const WEIGHTS = { structure: 0.30, placement: 0.20, support: 0.20, activation: 0.15, agreement: 0.15 };

const GOD_CLASS = {
  正财: 'wealth', 偏财: 'wealth',
  正官: 'power', 七杀: 'power',
  正印: 'seal', 偏印: 'seal',
  食神: 'output', 伤官: 'output',
  比肩: 'peer', 劫财: 'peer',
};

/** 评分用的英文类名 → godStats.groups 的中文键（展示一律走这一份） */
const GS_KEY = { wealth: '财', power: '官杀', seal: '印', output: '食伤', peer: '比劫' };

/** 每维靠哪几种十神说话 */
const NEEDS = {
  career: ['power', 'output'],
  wealth: ['wealth', 'output'],
  love: null,            // 男看财、女看官，build 时定
  health: null,          // 看五行失衡与调候，不走十神
  family: ['seal', 'peer'],
  study: ['seal', 'power'],
};

const ZW_PALACE = {
  career: '官禄', wealth: '财帛', love: '夫妻', health: '疾厄',
  family: '田宅', study: '命宫',
};

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const r1 = (v) => Math.round(v * 10) / 10;
const r0 = (v) => Math.round(v);

function levelOf(score) {
  if (score >= THRESHOLDS.shun) return { id: 'shun', label: '顺' };
  if (score >= THRESHOLDS.ping) return { id: 'ping', label: '平' };
  if (score >= THRESHOLDS.jin) return { id: 'jin', label: '紧' };
  return { id: 'ruo', label: '弱' };
}

/**
 * 十神折算成五类份额（0–1）。
 *
 * 与纸上百分比同源：直接取 tenGodWeights 的原始权重再归一，不再自己定一套。
 * 原来是「天干 1、只数藏干本气 0.6」——中气余气全丢，官杀/财/印 系统性偏低，
 * 六维评分跟着偏；两套口径还不一样，同一张盘纸上和评分对不上。
 */
export function godCensus(bazi) {
  const pillars = (bazi && bazi.pillars) || {};
  const dayStem = (pillars.day && pillars.day.stem) || null;
  const { groups } = tenGodWeights(pillars, dayStem);
  const w = {
    wealth: groups['财'] || 0,
    power: groups['官杀'] || 0,
    seal: groups['印'] || 0,
    output: groups['食伤'] || 0,
    peer: groups['比劫'] || 0,
  };
  const total = Object.values(w).reduce((a, b) => a + b, 0) || 1;
  for (const k of Object.keys(w)) w[k] = w[k] / total;
  return w;
}

/** 五行份额，0–1 */
export function elementShare(bazi) {
  const raw = (bazi.wuxing && bazi.wuxing.power) || bazi.wuxing || {};
  const out = {};
  let total = 0;
  for (const k of ['木', '火', '土', '金', '水']) {
    const v = Number(raw[k]) || 0;
    out[k] = v;
    total += v;
  }
  if (total <= 0) return { share: out, total: 0, weakest: null, strongest: null };
  let weakest = null, strongest = null;
  for (const k of Object.keys(out)) {
    out[k] = out[k] / total;
    if (weakest === null || out[k] < out[weakest]) weakest = k;
    if (strongest === null || out[k] > out[strongest]) strongest = k;
  }
  return { share: out, total, weakest, strongest };
}

/** 紫微宫的检索：宫名可能带「宫」也可能不带，两边都剥掉再比 */
export function zwPalaceOf(ziwei, name) {
  const list = (ziwei && (ziwei.palaces || ziwei.palace)) || [];
  if (!Array.isArray(list) || !list.length) return null;
  const want = String(name).replace(/宫$/, '');
  return list.find((p) => String(p.palace || p.name || '').replace(/宫$/, '') === want) || null;
}

/** 一宫的主星强度：庙旺 +1、平 0、陷 −1；煞星每颗 −0.8；生年四化 +0.6 */
export function zwPalaceStrength(ziwei, name) {
  const p = zwPalaceOf(ziwei, name);
  if (!p) return null;
  const stars = Array.isArray(p.stars) ? p.stars : [];
  const main = stars.filter((s) => s.type === '主星');
  const sha = stars.filter((s) => s.type === '煞星');
  const hua = stars.filter((s) => s.mutagen);
  let v = 0;
  for (const s of main) {
    const b = String(s.brightness || '');
    v += /庙|旺/.test(b) ? 1 : /陷/.test(b) ? -1 : 0;
  }
  v -= sha.length * 0.8;
  v += hua.length * 0.6;
  return {
    palace: name,
    stars: main.map((s) => s.name + (s.brightness ? `(${s.brightness})` : '')),
    sha: sha.map((s) => s.name),
    hua: hua.map((s) => `${s.name}化${s.mutagen}`),
    strength: v,
    text: [main.length ? main.map((s) => s.name + (s.brightness ? `(${s.brightness})` : '')).join('、') : '无主星',
      sha.length ? `见${sha.map((s) => s.name).join('、')}` : '不见煞'].join('，'),
  };
}

/** 大运落到哪个阶段（按 fromDate 年份折算周岁，再归段） */
function dayunByStage(bazi) {
  const list = dayunListOf(bazi);
  const birth = (bazi.input && bazi.input.civil) || {};
  const birthY = Number(birth.year) || null;
  const map = Object.create(null);
  for (const s of STAGES) map[s.id] = [];
  for (const d of list) {
    const y = Number(String(d.fromDate || '').slice(0, 4));
    if (!y || !birthY) continue;
    // 归段用交运日算周岁，不拿年月日硬比字符串
    const md = String(d.fromDate || '');
    const age = ageAtDate({ year: y, month: Number(md.slice(5, 7)) || 1, day: Number(md.slice(8, 10)) || 1 }, birth);
    const a = age == null ? ageAtYear(y, birth, 'solar') : Math.floor(age);
    const stage = STAGES.find((s) => a >= s.from && a <= s.to);
    if (stage) map[stage.id].push({ ...d, startYear: y, startAge: a });
  }
  return map;
}

/** 该阶段大运的平均吉凶分（luck.score，负数为忌） */
function stageLuck(rows) {
  const vals = rows.map((d) => Number(d.luck && d.luck.score)).filter((v) => Number.isFinite(v));
  if (!vals.length) return 0;
  return vals.reduce((a, b) => a + b, 0) / vals.length;
}

function quantify(parts) {
  const keys = ['structure', 'placement', 'support', 'activation', 'agreement'];
  let s = 0;
  for (const k of keys) s += clamp(Number(parts[k]) || 0, 0, 100) * WEIGHTS[k];
  return r0(clamp(s, 0, 100));
}

/** 各维看哪两柱：事业看月与时（出口）、财运看月与日、关系与健康看日支、家庭看年与月（原生）、学业看月与年（学堂） */
const POS = {
  career: ['month', 'hour'], wealth: ['month', 'day'], love: ['day'],
  health: ['day'], family: ['year', 'month'], study: ['month', 'year'],
};

/**
 * 单一维度的静态结构分（不含阶段）。每项 inputs 都在 0–100。
 */
function domainScore(bazi, zw, god, el, domain, meta, godPctOf) {
  const need = domain === 'love' ? (meta.gender === 'female' ? ['power'] : ['wealth']) : NEEDS[domain];
  const pow = zwPalaceStrength(zw, ZW_PALACE[domain]);

  // structure：该维涉及的十神份额是否成规模（0.5 的份额算满分，超过就平）
  let structure;
  if (domain === 'health') {
    // 健康看的是「有没有短板」：最弱五行越弱，结构越紧
    structure = clamp(100 - (0.12 - (el.share[el.weakest] || 0)) * 500, 20, 95);
  } else {
    const share = (need || []).reduce((a, k) => a + (god[k] || 0), 0);
    structure = clamp(share * 160, 25, 95);
  }

  // placement：相关星是否落在该维对应的两柱上
  let placement = 50;
  {
    let hits = 0;
    for (const key of POS[domain] || ['month']) {
      const p = bazi.pillars && bazi.pillars[key];
      if (!p) continue;
      if (domain === 'health') {
        // 健康看日支有没有根、有没有被冲
        if (key === 'day') hits += 1;
        continue;
      }
      const gods = [p.sz || p.stemTenGod].concat((p.hidden || []).map((h) => h.god || h.tenGod || h.sz));
      if (gods.some((g) => GOD_CLASS[g] && (need || []).includes(GOD_CLASS[g]))) hits += 1;
    }
    placement = clamp(35 + hits * 22, 25, 92);
  }

  // support：调候用神与旺衰方向是否帮这一维
  let support = 55;
  {
    const needEl = bazi.climate && bazi.climate.need && bazi.climate.need.element;
    const strong = /强|旺/.test(String((bazi.strength && bazi.strength.level) || ''));
    const elShare = needEl ? (el.share[needEl] || 0) : 0;
    // 用神在盘里有根 → 加；身强 → 喜克泄，事业财运受益，健康与家庭略损
    support = clamp(45 + elShare * 200 + (strong ? (domain === 'career' || domain === 'wealth' ? 12 : -8) : 6), 25, 92);
  }

  // activation：timeline 里该维被引动的年数（0 就低，多就高）
  const acts = (meta.actCount && meta.actCount[domain]) || 0;
  const activation = clamp(30 + acts * 7, 25, 92);

  // agreement：八字与紫微是否同向；无紫微一律 50 并标待核
  let agreement = 50;
  let agreeLabel = '待核';
  if (pow) {
    const baziStrong = structure >= 55;
    const zwStrong = pow.strength >= 0.5;
    if (baziStrong && zwStrong) { agreement = 82; agreeLabel = '一致'; }
    else if (!baziStrong && !zwStrong) { agreement = 74; agreeLabel = '同向'; }
    else if (Math.abs(pow.strength) < 0.5) { agreement = 58; agreeLabel = '同向'; }
    else { agreement = 40; agreeLabel = '有张力'; }
  }

  const score = quantify({ structure, placement, support, activation, agreement });
  return {
    score,
    level: levelOf(score),
    inputs: { structure: r0(structure), placement: r0(placement), support: r0(support), activation: r0(activation), agreement: r0(agreement) },
    agree: agreeLabel,
    evidence: {
      needGods: need || ['balance'],
      godShare: (need || []).map((k) => `${k} ${godPctOf(k)}%`).join(' · ') || `最弱 ${el.weakest}`,
      palace: pow ? `${ZW_PALACE[domain]}宫 ${pow.text}` : '未排紫微',
      activations: acts,
    },
  };
}

/**
 * 要紧的年份：从 timeline 的流年事件里取，没有就退回 r.liunian 的吉凶极值。
 * 只列未来，取偏离 0 最远的几个 —— 平年不占位置。
 */
/** 年份档位换人话：只换结尾的「大吉 / 大忌 / 平」，干支保留 */
function plainYearTitle(t) {
  const s = String(t || '');
  const m = s.match(/(大吉|大忌|忌|吉|平)$/);
  if (!m) return s;
  const tail = /吉$/.test(m[1]) ? '顺' : (/忌/.test(m[1]) ? '要收着走' : '平稳');
  return s.slice(0, s.length - m[1].length) + tail;
}

// 这张盘的年份边界：下界是出生年，上界是末步大运覆盖到的最后一年（末步 + 9）。
// 没有这道边界时，1900 年生的盘会把 2026 当成「要紧的年份」（127 岁），
// 2099 年生的盘会印出 -72 岁的年份，而应期页写的是「基准年不在这段运程里」——
// 同一份 PDF 第 2 页和第 10 页互相打架。
function lifeSpanOf(timeline, bazi) {
  const birthY = Number(bazi && bazi.input && bazi.input.civil && bazi.input.civil.year) || null;
  const dyYears = ((timeline && timeline.events) || [])
    .filter((e) => e.kind === 'dayun')
    .map((e) => Number(e.year))
    .filter((y) => Number.isFinite(y));
  return {
    lo: birthY || (dyYears.length ? Math.min(...dyYears) : null),
    hi: dyYears.length ? Math.max(...dyYears) + 9 : null,
  };
}

// 关键年的档位必须和流年表同源。同一个 2028，第 2 页印「大吉」、第 6 页印「吉」，
// 读者只会觉得两处都在瞎写——档位不是文风差异，是判定，一份文件里只能有一份。
function liunianTierOf(bazi, year) {
  const row = ((bazi && bazi.liunian) || []).find((x) => Number(x.year) === Number(year));
  const t = row && row.luck && row.luck.tier;
  return t ? String(t) : '';
}

function retierTitle(title, tier) {
  if (!tier) return String(title || '');
  const s = String(title || '');
  const m = s.match(/(大吉|大忌|忌|吉|平)$/);
  return m ? s.slice(0, s.length - m[1].length) + tier : s;
}

function keyYearsOf(timeline, nowYear, bazi, limit = 5) {
  const { lo, hi } = lifeSpanOf(timeline, bazi);
  const inRange = (y) => y >= nowYear
    && (lo == null || y >= lo)
    && (hi == null || y <= hi);
  const ev = ((timeline && timeline.events) || []).filter((e) => e.kind !== 'dayun' && inRange(Number(e.year)));
  let pool;
  if (ev.length) {
    pool = ev.map((e) => ({
      year: e.year, age: e.age, title: retierTitle(e.title || '', liunianTierOf(bazi, e.year)),
      score: Number(e.weight) || 0,
      confidence: e.confidence || 60,
      note: e.note || '',
    }));
  } else {
    pool = ((bazi && bazi.liunian) || [])
      .filter((x) => inRange(Number(x.year)))
      .map((x) => ({
        year: x.year, age: x.age,
        title: `${x.ganzhi} · ${(x.luck && x.luck.tier) || '平'}`,
        score: Number(x.luck && x.luck.score) || 0,
        confidence: 70,
        note: (x.luck && x.luck.note) || '',
      }));
  }
  return pool
    .sort((a, b) => Math.abs(b.score) - Math.abs(a.score) || a.year - b.year)
    .slice(0, limit)
    .sort((a, b) => a.year - b.year)
    .map((x) => ({ ...x, plainTitle: plainYearTitle(x.title) }));
}

/** 双系统核对：结论只允许 一致 / 同向 / 有张力 / 待核 */
function crossRows(bazi, zw, god, el, godPctOf) {
  const rows = [];
  const pairs = [
    ['事业主线', 'power', 'career'],
    ['财的结构', 'wealth', 'wealth'],
    ['感情的强弱', 'love', 'love'],
    ['身体的着力点', 'health', 'health'],
    ['心性的底色', 'seal', 'study'],
  ];
  for (const [topic, godKey, domain] of pairs) {
    const pow = zwPalaceStrength(zw, ZW_PALACE[domain]);
    const pctOf = (k) => godPctOf(k);
    const godName = { power: '官杀', wealth: '财', seal: '印', output: '食伤', peer: '比劫' }[godKey];
    let baziText, plainBazi, conclusion;
    if (godKey === 'health') {
      baziText = `最弱 ${el.weakest}（${r1((el.share[el.weakest] || 0) * 100)}%），最强 ${el.strongest}（${r1((el.share[el.strongest] || 0) * 100)}%）`;
      plainBazi = `最缺的是${el.weakest}，最旺的是${el.strongest}`;
    } else if (godKey === 'love') {
      const k = (bazi.input && bazi.input.gender === 'female') ? 'power' : 'wealth';
      const g = k === 'power' ? '官杀' : '财';
      baziText = `${g} ${pctOf(k)}%`;
      plainBazi = `${godPlain(g)}这一路${shareWord(pctOf(k))}`;
    } else {
      baziText = `${godName} ${pctOf(godKey)}%`;
      plainBazi = `${godPlain(godName)}这一路${shareWord(pctOf(godKey))}`;
    }
    // 紫微那一列只用强弱，不报星名：星名是指标，不是人话
    const plainZiweiOf = (x) => (x ? (x.strength >= 1 ? '紫微这一头偏强' : (x.strength <= -1 ? '紫微这一头偏弱' : '紫微这一头一般')) : '未排紫微');
    if (!pow) {
      conclusion = '待核';
      rows.push({ topic, bazi: baziText, plainBazi, ziwei: '未排紫微', plainZiwei: '未排紫微', conclusion });
      continue;
    }
    const strong = godKey === 'health'
      ? (el.share[el.strongest] || 0) > 0.4
      : pctOf(godKey) >= 25;
    const zwStrong = pow.strength >= 0.5;
    if (strong && zwStrong) conclusion = '一致';
    else if (strong === zwStrong) conclusion = '同向';
    else if (Math.abs(pow.strength) < 0.5) conclusion = '同向';
    else conclusion = '有张力';
    rows.push({ topic, bazi: baziText, plainBazi, ziwei: pow.text, plainZiwei: plainZiweiOf(pow), conclusion });
  }
  return rows;
}

/** 大运吉凶对每维的放大倍数：事业财运最吃运，学业家庭最不吃 */
const SENS = { career: 7, wealth: 7, love: 6, health: 6, family: 5, study: 5 };

/** 阶段形状：同一维在五个阶段本来就该不一样，不然五行都长一个样 */
const BIAS = {
  career: [-10, -2, 6, 4, -4],
  wealth: [-8, 0, 6, 2, -2],
  love: [-6, 8, 4, -2, -4],
  health: [4, 2, -2, -6, -10],
  family: [-4, 6, 4, 0, -2],
  study: [12, 6, -4, -6, -8],
};

/**
 * @param {object} input  { bazi, ziwei, fullRead, timeline, nowYear }
 */
export function buildOverview(input = {}) {
  const bazi = input.bazi || null;
  const ziwei = input.ziwei || null;
  // 基准年正常由 full-read 的 buildContext 传进来（全解与总览共用同一个基准日），
  // 只有单独调 buildOverview 时才回落到本机年份。
  const nowYear = Number(input.nowYear) || new Date().getFullYear(); // allow-clock: 独立调用时的基准年兜底
  if (!bazi) return null;

  const birth = (bazi.input && bazi.input.civil) || {};
  const birthY = Number(birth.year) || null;
  const gender = (bazi.input && bazi.input.gender) || 'male';

  const god = godCensus(bazi);
  const el = elementShare(bazi);
  // 展示口径只有一个：页面上的十神百分比一律取 frame.godStats（归一到 10 的那份，
  // 即全解层骨架页印出来的数）。godCensus 只留给六维评分，它是另一套权重（天干 1、
  // 藏干只算本气 0.6），拿它印百分比会和第 4 页的骨架对不上——C01 曾出现
  // 第 2 页「官杀 0%、财 31.3%」对第 4 页「官杀 4%、财 27%」。
  const gsGroups = (bazi.frame && bazi.frame.godStats && bazi.frame.godStats.groups) || null;
  const godPctOf = gsGroups
    ? (k) => r1((gsGroups[GS_KEY[k]] || 0) * 10)
    : (k) => r1((god[k] || 0) * 100);

  // 应期只认 timing：timeline 可外传，也可现算
  const timeline = input.timeline || buildTimeline({ r: bazi, birth, nowYear, ageConvention: 'solar' });

  // activation 的来源：近十年流年里该维相关十神出现的次数；健康另看冲刑害
  const actCount = Object.create(null);
  for (const d of DOMAINS) actCount[d.id] = 0;
  for (const x of ((bazi.liunian || []).slice(0, 10))) {
    const cls = GOD_CLASS[x.stemTenGod];
    for (const d of DOMAINS) {
      const need = d.id === 'love' ? (gender === 'female' ? ['power'] : ['wealth']) : NEEDS[d.id];
      if (cls && need && need.includes(cls)) actCount[d.id] += 1;
    }
    if ((x.relations || []).some((r) => /冲|刑|害|穿/.test(r))) actCount.health += 1;
  }

  const meta = { gender, birthY, nowYear, actCount };

  // 六维 × 五阶段
  const rows = DOMAINS.map((d) => {
    const base = domainScore(bazi, ziwei, god, el, d.id, meta, godPctOf);
    const byStage = dayunByStage(bazi);
    const cells = STAGES.map((s, si) => {
      const luck = stageLuck(byStage[s.id] || []);
      // 阶段分 = 静态结构分 + 该阶段大运吉凶（按维放大）+ 阶段形状，夹在 5–98
      const score = r0(clamp(base.score + luck * (SENS[d.id] || 6) + ((BIAS[d.id] || [])[si] || 0), 5, 98));
      const lv = levelOf(score);
      return {
        stage: s.id,
        score,
        level: lv.id,
        levelLabel: lv.label,
        note: (byStage[s.id] || []).length
          ? `${(byStage[s.id] || []).map((x) => x.ganzhi).join(' / ')}（${r1(luck)}）`
          : '无大运落段',
        confidence: base.inputs.agreement >= 70 ? 78 : base.inputs.agreement >= 55 ? 65 : 48,
      };
    });
    return {
      domain: d.id,
      label: d.label,
      score: base.score,
      level: base.level,
      inputs: base.inputs,
      agree: base.agree,
      evidence: base.evidence,
      cells,
    };
  });

  // 四张评分卡
  const strengthScore = (() => {
    const st = bazi.strength || {};
    const v = Number(st.score);
    // 旺衰分本来就在 1–9 之间，这里换成 0–100 的「清晰度」：临界值附近最不清晰
    const near = st.boundary && st.boundary.near;
    return near ? 52 : clamp(96 - Math.abs((Number.isFinite(v) ? v : 5) - 5) * 9, 45, 96);
  })();
  const medicineScore = (() => {
    const need = bazi.climate && bazi.climate.need && bazi.climate.need.element;
    const got = need ? (el.share[need] || 0) : 0;
    // 分高＝药足＝顺。旧写法是 100 - got * 260，药越多分越低，
    // 而同一张卡上的口径是「≥75 顺」，方向正好拧着。
    return clamp(18 + got * 260, 18, 92);
  })();
  const patternScore = (() => {
    const geju = (bazi.frame && bazi.frame.geju) || [];
    const primary = (bazi.frame && bazi.frame.primary) || null;
    // 旧写法 55 + 12 + 8 让四张盘都落在 75，等于没算。改成按主格状态与副格数量分档：
    // 成格 22 / 待定 12 / 破格 2，副格每格 4 分（最多三段），每个破格再扣 9。
    let v = 52;
    if (primary) {
      const st = String(primary.status || '');
      v += st.indexOf('破') >= 0 ? 2 : st.indexOf('待定') >= 0 ? 12 : 22;
    }
    const extra = geju.filter((g) => g !== primary);
    v += Math.min(extra.length, 3) * 4;
    v -= geju.filter((g) => String(g.status || '').indexOf('破') >= 0).length * 9;
    return clamp(v, 30, 90);
  })();
  const crossList = crossRows(bazi, ziwei, god, el, godPctOf);
  const keyYearsList = keyYearsOf(timeline, nowYear, bazi);
  const agreementScore = (() => {
    const decided = crossList.filter((c) => c.conclusion !== '待核');
    if (!decided.length) return 50;
    const good = decided.filter((c) => c.conclusion === '一致' || c.conclusion === '同向').length;
    return r0(45 + (good / decided.length) * 45);
  })();

  const scores = {
    strength: { label: '旺衰', score: r0(strengthScore), level: levelOf(strengthScore), note: (bazi.strength && bazi.strength.level) || '' },
    medicine: { label: '病药', score: r0(medicineScore), level: levelOf(medicineScore),
      note: (bazi.climate && bazi.climate.need && bazi.climate.need.why) || '调候失衡不明',
      disease: (bazi.climate && bazi.climate.kind) || '', remedy: (bazi.climate && bazi.climate.need && bazi.climate.need.element) || '' },
    pattern: { label: '格局', score: r0(patternScore), level: levelOf(patternScore),
      note: (bazi.frame && bazi.frame.primary && bazi.frame.primary.name) || '未见成格' },
    agreement: { label: '双盘', score: agreementScore, level: levelOf(agreementScore), pending: !ziwei,
      note: ziwei ? `五处对照，${crossList.filter((c) => c.conclusion === '有张力').length} 处有张力` : '未排紫微，按待核' },
  };

  // 三句话总断
  const top = rows.slice().sort((a, b) => b.score - a.score)[0];
  const low = rows.slice().sort((a, b) => a.score - b.score)[0];
  const drift = timeline && timeline.drift ? timeline.drift : { shifted: 0, total: 0, maxAbs: 0 };
  const conclusion = [
    `${(bazi.strength && bazi.strength.level) || '旺衰未定'}，${(bazi.frame && bazi.frame.primary && bazi.frame.primary.name) || '格局未定'}，调候需要${(bazi.climate && bazi.climate.need && bazi.climate.need.element) || '未明'}。`,
    `把运的部分去掉、只看静态底子：${top ? top.label + '这一路最扎实' : '—'}，${low ? low.label + '这一路最需要主动' : '—'}；这两处不随后面的运走，先说清它们，其余跟着看（上面各段分数含运，会跟着涨落）。`,
    `回测样本不足，当前仅作结构总览；${drift.shifted
      ? `大运起点按交运日算，与「出生年 + 起运虚岁」在 ${drift.total} 步里有 ${drift.shifted} 步差 ${drift.maxAbs} 年，总览一律取交运日。`
      : `本盘 ${drift.total} 步大运，交运日与起运虚岁两种口径一致。`}`,
  ];

  // 措辞自检：结构版拦的是「把结构说成断言」的措辞，不是术语。
  // 断语闸（plainViolations）只管断语版——总览要写「8 步大运」「比肩格」，用它拦会一路假红。
  const warnings = [];
  for (const line of conclusion.concat(crossList.map((c) => `${c.topic}：${c.bazi}`))) {
    const claim = normalizeClaim({ text: line });
    const v = predictViolations(claim.text || line);
    if (v.length) warnings.push({ text: line, hits: v });
  }

  // 断语版的一页：术语换成人话，分数与判断一个字不改。
  // 总览是 front matter，两版都出；以前只切了十二版，总览在断语版里仍写「身强 · 月劫格」，是漏的。
  const lvPlain = levelPlain((bazi.strength && bazi.strength.level) || '');
  const kind = (bazi.climate && bazi.climate.kind) || '';
  const climateWord = /燥/.test(kind) ? '偏燥' : (/寒|湿/.test(kind) ? '偏寒湿' : (kind || '不偏不倚'));
  const needEl = (bazi.climate && bazi.climate.need && bazi.climate.need.element) || '';
  const patPlain = patternPlain((bazi.frame && bazi.frame.primary && bazi.frame.primary.name) || '');
  const tensionCount = crossList.filter((c) => c.conclusion === '有张力').length;
  const plainConclusion = [
    `${lvPlain}，${patPlain}，${needEl ? `${needEl}这一路要补` : '缺哪一路还看不准'}。`,
    `把运的部分去掉、只看静态底子：${top ? `${top.label}这一路最扎实` : '—'}，${low ? `${low.label}这一路最需要主动` : '—'}；这两处不随后面的运走，先说清它们，其余跟着看（上面各段分数含运，会跟着涨落）。`,
    `回测样本不足，这一页只是骨架；${drift.shifted
      ? `每十年一段的起点，两种算法在 ${drift.total} 段里差 ${drift.shifted} 段、最多差 ${drift.maxAbs} 年，这一页按较晚的那个算。`
      : '每十年一段的起点，两种算法对得上。'}`,
  ];

  return {
    system: 'overview',
    title: '总览',
    subtitle: '一页纸读完整张盘',
    meta: {
      // 版数一律现算：就是全解几条。盘面页是前置页、总览是 front matter，都不算一「版」，
      // 所以纸面上的版号从「一」起也对得上。写死 12 会在下次加版时骗人。
      plateCount: Array.isArray(input.plates) ? input.plates.length : 0,
      frontMatter: ['overview'],
      versionLabel: (() => {
        const n = Array.isArray(input.plates) ? input.plates.length : 0;
        if (!n) return '总览';
        const CN = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
        return `总览 + ${n <= 10 ? CN[n] : (n < 20 ? `十${CN[n - 10]}` : String(n))}版`;
      })(),
      factsTotal: 0,
      nowYear,
      gender,
      birth: `${birthY || '—'}-${String(birth.month || 1).padStart(2, '0')}-${String(birth.day || 1).padStart(2, '0')}`,
      pillars: ['year', 'month', 'day', 'hour'].map((k) => (bazi.pillars && bazi.pillars[k] && bazi.pillars[k].ganzhi) || '').filter(Boolean).join(' '),
      structureText: `${(bazi.strength && bazi.strength.level) || ''} · ${kind} · ${(bazi.frame && bazi.frame.primary && bazi.frame.primary.name) || ''}`,
      plainStructureText: [lvPlain, climateWord, patPlain].join(' · '),
      caveat: '结构分是清晰度，不是概率；没有任何外部样本，不出命中率。',
      warnings,
    },
    stages: STAGES.map((s) => ({ ...s })),
    rows,
    scores: {
      ...scores,
      // 卡片的标题也是依据口径（旺衰 / 病药 / 格局 / 双盘），断语版换成四句人话
      strength: { ...scores.strength, plainLabel: '底子', plainNote: `底子${lvPlain}` },
      medicine: { ...scores.medicine, plainLabel: '卡点', plainNote: `${climateWord}${needEl ? `，${needEl}这一路要补` : '，说不准缺哪一路'}` },
      pattern: { ...scores.pattern, plainLabel: '路数', plainNote: patPlain },
      agreement: { ...scores.agreement, plainLabel: '两套说法',
        plainNote: crossList.length && crossList.every((c) => c.conclusion === '待核')
          ? `${crossList.length} 处都待核（没排紫微，不硬对）`
          : `${crossList.length} 处对照，${tensionCount} 处对不上` },
    },
    cross: crossList,
    keyYears: keyYearsList,
    // 排不出关键年时给一句理由，别让纸面只剩一个「—」（读者会以为是排版坏了）
    keyYearsNote: keyYearsList.length ? '' : '基准年不在本盘运程内',
    drift: { total: drift.total || 0, shifted: drift.shifted || 0, maxAbs: drift.maxAbs || 0 },
    conclusion,
    plainConclusion,
    timeline: { ageConvention: timeline.ageConvention, events: (timeline.events || []).length },
  };
}

export default { buildOverview, STAGES, DOMAINS, THRESHOLDS, WEIGHTS, godCensus, elementShare, zwPalaceStrength, zwPalaceOf };
