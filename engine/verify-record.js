// 验前事的「沉淀」：把用户对往年信号的勾选存成一条可跨会话复用的记录。
//
// 三条纪律：
//   1. 只存「用户说过什么」，不改盘、不重排、不自动调整结论。
//   2. 记录带盘指纹（shortId）。换了出生时间或时辰，旧记录不算这一张盘的，
//      宁可重新问一次，也不把上一张盘的「准」搬过来当证据。
//   3. 存储由调用方负责（面板 / 独立页各用 localStorage）。这里只有纯函数，
//      不碰 window，测试可以逐条喂。
//
// 「准」是用户对自己经历的主观确认，不是事实核验；贴合度低时先怀疑输入。

export const RECORD_VERSION = 1;

export const MARK_TEXT = { yes: '准', no: '不准', unsure: '不确定' };

// 主题归类：验前事只给一句「有冲：变动 / 摩擦」，归成大类才能看出
// 「事业对得上、感情全不对」这种分主题的分歧——总分 50% 说明不了这一点。
const THEME_RULES = [
  [/事业|工作|官|职|升/, '事业'],
  [/财|钱|收入|投资/, '财运'],
  [/感情|婚|恋|配偶|桃花/, '感情'],
  [/搬迁|出行|迁移|变动|动/, '变动'],
  [/健康|病|伤|疾/, '健康'],
];

export function themeGroupOf(theme) {
  const s = String(theme || '');
  for (const [re, group] of THEME_RULES) if (re.test(s)) return group;
  return '其他';
}

const yearOf = (v) => {
  const n = Number(v);
  return Number.isInteger(n) && n >= 1900 && n <= 2100 ? n : null;
};

const markOf = (v) => (v === 'yes' || v === 'no' || v === 'unsure' ? v : null);

/**
 * 只保留「这一盘问过的年份」上的合法勾选。
 * 换了一张盘、年份表变了，旧年份的勾选不会被当成新盘的记录。
 */
export function normalizeMarks(rows, raw) {
  const years = new Set((Array.isArray(rows) ? rows : []).map((r) => yearOf(r && r.year)).filter(Boolean));
  const out = {};
  const src = raw && typeof raw === 'object' ? raw : {};
  Object.keys(src).forEach((k) => {
    const y = yearOf(k);
    const m = markOf(src[k]);
    if (y && m && years.has(y)) out[y] = m;
  });
  return out;
}

/**
 * 一条可存储的记录。rows 只留年份/干支/主题/档位与勾选，不存整张盘的任何内容。
 * @param {{shortId?:string, input?:object, rows?:Array, marks?:object, at?:string}} p
 */
export function buildRecord(p = {}) {
  const src = p && typeof p === 'object' ? p : {};
  const rows = (Array.isArray(src.rows) ? src.rows : []).map((r) => {
    const year = yearOf(r && r.year);
    if (!year) return null;
    return {
      year,
      ganzhi: String((r && r.ganzhi) || ''),
      theme: String((r && r.theme) || ''),
      group: themeGroupOf(r && r.theme),
      tier: String((r && r.tier) || ''),
      mark: markOf(src.marks && src.marks[year]) || '',
    };
  }).filter(Boolean);
  const inp = src.input && typeof src.input === 'object' ? src.input : {};
  return {
    v: RECORD_VERSION,
    shortId: String(src.shortId || ''),
    at: String(src.at || ''),
    birth: {
      datetime: String(inp.datetime || ''),
      gender: String(inp.gender || ''),
      address: String(inp.address || ''),
    },
    rows,
    digest: digestsOf(rows),
  };
}

/** 按主题汇总：每个主题问了几项、几项准 */
export function digestsOf(rows) {
  const map = new Map();
  (Array.isArray(rows) ? rows : []).forEach((r) => {
    const g = r && r.group ? String(r.group) : themeGroupOf(r && r.theme);
    if (!map.has(g)) map.set(g, { group: g, answered: 0, yes: 0, no: 0, unsure: 0, years: [] });
    const it = map.get(g);
    it.years.push(Number(r.year));
    if (r.mark === 'yes') { it.answered += 1; it.yes += 1; }
    else if (r.mark === 'no') { it.answered += 1; it.no += 1; }
    else if (r.mark === 'unsure') { it.unsure += 1; }
  });
  return Array.from(map.values())
    .map((x) => ({ ...x, rate: x.answered ? x.yes / x.answered : null }))
    .sort((a, b) => b.answered - a.answered || a.group.localeCompare(b.group));
}

/** 记录摘要：给界面一行字用，不参与判断 */
export function recordSummary(record) {
  const rows = record && Array.isArray(record.rows) ? record.rows : [];
  const marked = rows.filter((r) => r.mark === 'yes' || r.mark === 'no');
  const yes = marked.filter((r) => r.mark === 'yes').length;
  const digest = Array.isArray(record && record.digest) ? record.digest : digestsOf(rows);
  const weak = digest.filter((d) => d.answered > 0 && d.rate != null).sort((a, b) => a.rate - b.rate || b.answered - a.answered)[0] || null;
  return {
    at: String((record && record.at) || ''),
    answered: marked.length,
    yes,
    no: marked.length - yes,
    unsure: rows.filter((r) => r.mark === 'unsure').length,
    rate: marked.length ? yes / marked.length : null,
    weakGroup: weak ? weak.group : '',
    weakRate: weak ? weak.rate : null,
    byGroup: digest,
  };
}

/**
 * 旧记录能不能拿来用：必须同一张盘（shortId 相同），且年份至少重合一半。
 * shortId 已经包含出生参数；这里再按年份挡一次，是因为 verifyPast 的窗口可以改，
 * 3 年窗口与 10 年窗口不是同一批问题，不能假装是「上次答过」。
 */
export function reusable(record, rows, shortId) {
  const rec = record && typeof record === 'object' ? record : null;
  if (!rec || !Array.isArray(rec.rows) || !rec.rows.length) return { ok: false, shared: 0, reason: '没有旧记录' };
  if (shortId && rec.shortId && rec.shortId !== String(shortId)) return { ok: false, shared: 0, reason: '换了盘' };
  const now = new Set((Array.isArray(rows) ? rows : []).map((r) => yearOf(r && r.year)).filter(Boolean));
  const old = rec.rows.map((r) => yearOf(r && r.year)).filter(Boolean);
  const shared = old.filter((y) => now.has(y)).length;
  if (!shared) return { ok: false, shared: 0, reason: '年份不重合' };
  if (old.length && shared / old.length < 0.5) return { ok: false, shared, reason: '年份大半对不上' };
  return { ok: true, shared, reason: '同一张盘' };
}

/** 把旧记录的勾选取回来（只取这一盘问过的年份） */
export function marksFrom(record, rows) {
  const raw = {};
  ((record && record.rows) || []).forEach((r) => {
    if (r && r.mark) raw[r.year] = r.mark;
  });
  return normalizeMarks(rows, raw);
}

/** 合并两轮勾选：新一轮覆盖同一年的旧值，旧年份保留 */
export function mergeMarks(prev, next) {
  const out = { ...(prev && typeof prev === 'object' ? prev : {}) };
  Object.keys(next && typeof next === 'object' ? next : {}).forEach((k) => {
    const m = markOf(next[k]);
    if (m) out[k] = m;
  });
  return out;
}

// ── 导出给准确度台账（层 B）────────────────────────────────────
//
// 勾选只在浏览器里，台账在仓库里，两边不通就等于白核对。这里把记录转成
// `test/fixtures/accuracy-cases.json` 认得的 facts：
//   准 → confirmed（进分母）  不确定 → unverified（留档，不进分母）
//   不准 → denied（这年盘说有、实际没有，单独记，不混进命中率）
// 只搬「用户说过的话」，不补任何推断——日期、地点、事件全不带。

export const KIND_OF_GROUP = {
  事业: 'career', 财运: 'wealth', 感情: 'love', 变动: 'move', 健康: 'health', 其他: 'other',
};

/** 一条记录 → 事实 / 否认两组；没勾过的年份不出现 */
export function recordFacts(record) {
  const rows = record && Array.isArray(record.rows) ? record.rows : [];
  const facts = [];
  const denied = [];
  rows.forEach((r) => {
    const year = yearOf(r && r.year);
    if (!year) return;
    const kind = KIND_OF_GROUP[r.group || themeGroupOf(r.theme)] || 'other';
    const note = String((r && r.theme) || '');
    if (r.mark === 'yes') facts.push({ year, kind, certainty: 'confirmed', note });
    else if (r.mark === 'unsure') facts.push({ year, kind, certainty: 'unverified', note });
    else if (r.mark === 'no') denied.push({ year, kind, note });
  });
  return { facts, denied };
}

/** 一条记录 → 台账里的一盘（字段名对齐 accuracy-cases：address 记作 place） */
export function toFactCase(record) {
  const rec = record && typeof record === 'object' ? record : {};
  const { facts, denied } = recordFacts(rec);
  const birth = rec.birth && typeof rec.birth === 'object' ? rec.birth : {};
  return {
    id: String(rec.shortId || ''),
    birth: {
      datetime: String(birth.datetime || ''),
      gender: String(birth.gender || ''),
      place: String(birth.address || ''),
    },
    facts,
    denied,
    at: String(rec.at || ''),
  };
}

/** 整个存储 → 一份可回填的导出；只保留真有事实的盘，空记录不占位 */
export function exportCases(map, opts = {}) {
  const src = map && typeof map === 'object' ? map : {};
  const cases = Object.keys(src)
    .map((k) => toFactCase(src[k]))
    .filter((c) => c.facts.length > 0)
    .sort((a, b) => String(b.at).localeCompare(String(a.at)));
  const confirmed = cases.reduce((a, c) => a + c.facts.filter((f) => f.certainty === 'confirmed').length, 0);
  const unverified = cases.reduce((a, c) => a + c.facts.filter((f) => f.certainty === 'unverified').length, 0);
  const denied = cases.reduce((a, c) => a + c.denied.length, 0);
  return {
    v: RECORD_VERSION,
    source: 'mp.verify.v1',
    generatedAt: String((opts && opts.at) || ''),
    summary: { cases: cases.length, confirmed, unverified, denied },
    cases,
  };
}

export default buildRecord;
