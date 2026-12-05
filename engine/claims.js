// 统一 claim 源（0.90 M0）。
//
// 依据版和断语版以后读同一组 claim，只换表达，不重新推理。M0 只做三件事：
// 定义 schema、把现有七件事编译成 claim、把「断语里混了术语」这件事数出来当基线。
// 渲染层一行不动，谁接进来由 M2 决定。

export const SYSTEMS = Object.freeze(['bazi', 'ziwei', 'cross']);
export const DOMAINS = Object.freeze(['career', 'wealth', 'love', 'health', 'family', 'study', 'children', 'luck', 'other']);
export const LEVELS = Object.freeze(['structure', 'image', 'event']);
export const EDITIONS = Object.freeze(['evidence', 'plain']);

// 附录 B + M2 扩充：断语版正文禁用的术语。
// 前半是依据语的连词与紫微术语，后半是八字术语（M2 决策 3 要求显式列全）。
// 断语版是给不读命理书的人看的：一张嘴里同时出现「用神」「藏干」「伏吟」，
// 就等于把依据版换了个字体，没有真正改说人话。
export const PLAIN_BLACKLIST = Object.freeze([
  // 依据语
  '依据', '因为', '由于',
  // 紫微
  '四化', '三方四正', '十神', '星曜', '宫干', '自化', '飞星',
  '命宫', '身宫', '大限', '流年', '煞星', '庙旺', '落陷', '生年四化', '自化忌', '化科', '化权', '化禄',
  // 八字（M2 新增，决策 3 的点名清单）
  '用神', '忌神', '喜神', '日主', '格局', '财星', '官星', '印星', '食伤', '比劫',
  '藏干', '透干', '得令', '失令', '通根', '长生', '墓库', '刑冲合害', '空亡', '伏神',
  '世应', '纳甲', '文昌', '天乙', '大运', '正官', '七杀', '偏财', '正印', '比肩', '劫财',
]);

// 允许出现在断语版标题里的词，检查时先摘掉，避免「十年」「事业」被误伤
const ALLOWED_LABELS = ['命盘', '十年', '阶段', '关系', '事业', '财运', '健康', '家庭', '子女', '结构', '性格', '节奏'];

/* ── 白话词表（M2 共用）───────────────────────────────────────
   断语版要把「比劫 41%」说成「自我与同辈这一路」。这张表只在这里定义一次：
   full-read.js（十一版正文）与 overview.js（总览页）都从这里取。
   以前同一句白话在两个版位各写一遍，改一处漏一处——词表下沉就是为断这条路。 */
export const GOD_PLAIN = {
  印: '吸收与安全感',
  比劫: '自我与同辈',
  食伤: '表达与手艺',
  财: '资源与回报',
  官杀: '规则与压力',
};
export const LEVEL_PLAIN = {
  身强: '偏厚', 偏强: '略厚', 中和: '不偏不倚', 偏弱: '略薄', 身弱: '偏薄',
  从强: '极厚', 从弱: '极薄', 从格: '极偏',
};
export const godPlain = (k) => GOD_PLAIN[k] || '这一路';
export const levelPlain = (lv) => LEVEL_PLAIN[lv] || '不偏不倚';
// 格局名（「比肩格」「正官格」）在断语版不能出现，只留它指向的那一路
export const patternPlain = (name) => {
  const s = String(name || '');
  if (!s || s === '—') return '不偏不倚';
  if (/比肩|比劫|劫/.test(s)) return '自立型';
  if (/印/.test(s)) return '吸收型';
  if (/食神|伤官|食伤/.test(s)) return '表达型';
  if (/财/.test(s)) return '资源型';
  if (/正官|七杀|官杀|杀/.test(s)) return '规矩型';
  return '不偏不倚';
};
/** 五行占比 → 人话档位。断语版不给百分比：给了就会被当成概率。 */
export const shareWord = (pct) => {
  const p = num(pct);
  if (p == null) return '说不准';
  if (p <= 0.5) return '几乎没有';
  if (p < 15) return '偏少';
  if (p < 30) return '有一些';
  if (p < 45) return '偏多';
  return '很旺';
};

// 整块豁免的名单与上限在 claims-plain.js（PLAIN_KEEP）：豁免只服务断语版覆盖率，核心层用不到。

const num = (x) => {
  const n = Number(x);
  return Number.isFinite(n) ? n : null;
};

/** 断语里命中了哪些黑名单词（去重、保序）。 */
export function plainViolations(text) {
  if (typeof text !== 'string' || !text) return [];
  let s = text;
  ALLOWED_LABELS.forEach((w) => { s = s.split(w).join('　'); });
  return PLAIN_BLACKLIST.filter((w) => s.includes(w));
}

/**
 * 依据版（总览 / 结构盘）禁的是「把结构说成断言」，不是术语。
 * 总览本来就要写「8 步大运」「比肩格」这类口径词，用断语闸去拦它会一路假红；
 * 断语闸（PLAIN_BLACKLIST）只约束断语版，见 claims-plain.js 的 applyEdition。
 */
const PREDICT_WORDS = Object.freeze([
  '一定', '必然', '必定', '注定', '百分百', '铁定', '绝对', '准会', '肯定会', '保证会', '无疑', // copy-ok: 这一行是禁词表本身（predictViolations 要比对的词），不是要发出去的句子
]);

/** 依据版里命中了哪些预测化措辞（去重、保序）。 */
export function predictViolations(text) {
  if (typeof text !== 'string' || !text) return [];
  return PREDICT_WORDS.filter((w) => text.includes(w));
}

/** 置信度 → 档位词。断语版不给百分比：给了就会被当成「发生概率」。 */
export function confWord(c) {
  const n = Number(c);
  if (!Number.isFinite(n)) return '';
  return n >= 80 ? '较稳' : n >= 65 ? '一般' : '待核';
}

/**
 * claim 校验。默认只验结构义务：
 *   · 必填 id/system/domain/level/title/plain
 *   · level='event' 必须有 window.primary（单年不允许）
 *   · level='event' 且 confidence < 60 → 报错（精度不够就要降级）
 *   · source 为空 → 报错（不编造来源）
 * 黑名单只进 warnings，开关放给调用方（M3 之后再变硬）。
 */
export function validateClaim(c, opts = {}) {
  const errors = [];
  const warnings = [];
  if (!c || typeof c !== 'object') return { ok: false, errors: ['不是对象'], warnings };

  if (!c.id) errors.push('缺 id');
  if (!SYSTEMS.includes(c.system)) errors.push(`system 非法：${c.system}`);
  if (!DOMAINS.includes(c.domain)) errors.push(`domain 非法：${c.domain}`);
  if (!LEVELS.includes(c.level)) errors.push(`level 非法：${c.level}`);
  if (!c.title) errors.push('缺 title');
  if (typeof c.plain !== 'string' || !c.plain.trim()) errors.push('缺 plain');

  if (c.level === 'event') {
    // 注意 `c.window && num(...)` 在 window 缺失时给的是 undefined，不是 null——
    // 早先写成 `p === null` 判断，于是「event 却没有窗口」这一条根本拦不住。
    const p = c.window ? num(c.window.primary) : null;
    if (p === null) errors.push('event 级 claim 必须有应期窗口（window 的 primary）');
    const conf = num(c.confidence);
    if (conf !== null && conf < 60) errors.push(`event 级 claim 置信度过低（${conf} < 60），应降级`);
  }

  if (!Array.isArray(c.source) || c.source.length === 0) errors.push('source 为空：不编造来源');

  const hits = plainViolations(c.plain);
  if (hits.length) {
    const line = `plain 含依据术语：${hits.join('、')}`;
    if (opts.strictPlain) errors.push(line);
    else warnings.push(line);
  }

  return { ok: errors.length === 0, errors, warnings };
}

/** 补齐默认值，不动已有字段。 */
export function normalizeClaim(c) {
  const out = { ...c };
  out.system = SYSTEMS.includes(out.system) ? out.system : 'bazi';
  out.domain = DOMAINS.includes(out.domain) ? out.domain : 'other';
  out.level = LEVELS.includes(out.level) ? out.level : 'structure';
  out.edition = Array.isArray(out.edition) && out.edition.length
    ? out.edition.filter((e) => EDITIONS.includes(e))
    : [...EDITIONS];
  out.evidence = Array.isArray(out.evidence) ? out.evidence.filter(Boolean) : [];
  out.source = Array.isArray(out.source) ? out.source.filter(Boolean) : [];
  out.confidence = num(out.confidence);
  if (out.level === 'event' && out.window) {
    const p = num(out.window.primary);
    if (p !== null) {
      const spread = out.confidence !== null && out.confidence >= 70 ? 1 : 2;
      out.window = {
        primary: p,
        range: Array.isArray(out.window.range) && out.window.range.length === 2
          ? [num(out.window.range[0]), num(out.window.range[1])]
          : [p - spread, p + spread],
        label: out.window.label || (spread === 1 ? '前后一年' : '前后两年'),
      };
    }
  }
  if (!out.falsifier) out.falsifier = '';
  return out;
}

/**
 * 把全解「七件事」的一条编译成 claim。
 * 七件事是结构级判断，没有单年应期，所以 level 固定 structure；
 * 它自带 ev（依据）与 conf，正好对上 claim 的 evidence / confidence。
 *
 * id 必须是确定的：`${plateId}.judge.${n}`。禁 Date.now / 随机串 / 数组下标——
 * 两版生成顺序一变 id 就漂，测试 1（两版 claimId 相等）会随机红。
 */
export function claimFromJudge(item, meta = {}) {
  if (!item || !item.title) return null;
  const p = String(item.p || '').toUpperCase();
  const domainMap = {
    P1: 'other', P2: 'wealth', P3: 'love', P4: 'career', P5: 'health', P6: 'family', P7: 'children',
  };
  const n = Number(meta.n) || Number(p.replace(/[^0-9]/g, '')) || 1;
  const plateId = meta.plateId || 'bazi';
  const c = normalizeClaim({
    id: `${plateId}.judge.${n}`,
    system: meta.system || 'bazi',
    domain: domainMap[p] || 'other',
    level: 'structure',
    title: String(item.title || ''),
    plain: String(item.body || item.sub || item.title || ''),
    evidence: [item.sub, item.ev].filter(Boolean).map(String),
    source: [{ type: 'judge', ref: p || 'judge' }],
    confidence: num(item.conf),
    school: 'default',
  });
  return c;
}

/** 七件事整版编译。 */
export function claimsFromSeven(plate, meta = {}) {
  if (!plate || !Array.isArray(plate.blocks)) return [];
  const list = plate.blocks.find((b) => b && b.t === 'list' && Array.isArray(b.items));
  if (!list) return [];
  // n 用条目的 P 编号（P1→1），没有 P 编号的版（事业/婚姻的「一、二、三」）退回位次：
  // 只用数组下标会让三条都变成 judge.1，mergeClaims 会把它们并成一条。
  return list.items.map((it, i) => claimFromJudge(it, { ...meta, plateId: plate.id, n: meta.n || i + 1 })).filter(Boolean);
}

/**
 * 合并同一 domain + level 的 claim：保留全部 evidence 与 source，置信度取高者。
 * 只合并「同一条判断的多种说法」，不跨 domain 硬凑。
 */
export function mergeClaims(list) {
  const groups = new Map();
  (list || []).forEach((raw) => {
    if (!raw) return;
    const c = normalizeClaim(raw);
    const key = `${c.system}|${c.domain}|${c.level}|${c.title}`;
    const hit = groups.get(key);
    if (!hit) { groups.set(key, c); return; }
    hit.evidence = [...new Set([...hit.evidence, ...c.evidence])];
    hit.source = [...new Set([...hit.source, ...c.source].map((s) => JSON.stringify(s)))].map((s) => JSON.parse(s));
    hit.confidence = Math.max(hit.confidence || 0, c.confidence || 0) || null;
    hit.plain = hit.plain.length >= c.plain.length ? hit.plain : c.plain;
    hit.edition = [...new Set([...hit.edition, ...c.edition])];
  });
  return [...groups.values()];
}

/**
 * 一批 claim 的体检：多少条过、多少条有错、断语里术语命中多少。
 * 台账与 M2/M3 都用这一份，别各写一套统计。
 */
export function auditClaims(list, opts = {}) {
  const rows = (list || []).map((c) => {
    const v = validateClaim(c, opts);
    return { id: c && c.id, ok: v.ok, errors: v.errors, warnings: v.warnings, plainHits: plainViolations(c && c.plain) };
  });
  return {
    total: rows.length,
    passed: rows.filter((r) => r.ok).length,
    failed: rows.filter((r) => !r.ok).length,
    withPlainHits: rows.filter((r) => r.plainHits.length).length,
    rows,
  };
}

// 断语版的「投影」与「缺口」在 engine/claims-plain.js：
// 总览（client.overview.js）只用核心校验，不该为只服务导出 PDF 的投影逻辑付体积。
