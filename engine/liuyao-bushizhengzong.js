// 六爻《卜筮正宗》规矩层：只把能与卦面逐项核对的几条摆出来。
//
// 取自两处：
//   1. 《十八问答附占验》第二问：爻动化回头生 / 回头克，原神用神遇之则凶，
//      忌神仇神遇之反吉（回头生按同一生克关系反看）。
//   2. 《黄金策总断千金赋直解》（《卜筮正宗》所载）：世应俱空、动值合而绊住、
//      入墓难克。卦之回头克同出《十八问答》第二问。
//
// 这一层不改旺衰、不折分数、不换算日期；只报「哪一爻、什么关系、对用神是哪一边」。
import { BUSHI_ZHENGZONG_COPY } from './interpret-knowledge.js';
const C = BUSHI_ZHENGZONG_COPY;

// 这一层放在共享解释块里（不拉入整个六爻排盘引擎），所需的几个小查表就地带着。
const HE = { 子: '丑', 丑: '子', 寅: '亥', 亥: '寅', 卯: '戌', 戌: '卯', 辰: '酉', 酉: '辰', 巳: '申', 申: '巳', 午: '未', 未: '午' };
const ZHI_EL = { 子: '水', 亥: '水', 寅: '木', 卯: '木', 巳: '火', 午: '火', 申: '金', 酉: '金', 辰: '土', 戌: '土', 丑: '土', 未: '土' };
const SHENG = { 木: '火', 火: '土', 土: '金', 金: '水', 水: '木' };
const KE = { 木: '土', 土: '水', 水: '火', 火: '金', 金: '木' };
const TOMB = { 木: '未', 火: '戌', 土: '辰', 金: '丑', 水: '辰' };
const heOf = (z) => HE[z] || null;
const zhiElementOf = (z) => ZHI_EL[z] || null;

// 站在用神五行看另一行：同我、生我、克我、我克、我生。
function roleOf(element, yongElement) {
  if (!element || !yongElement) return null;
  if (element === yongElement) return '用神';
  if (SHENG[element] === yongElement) return '原神';
  if (KE[element] === yongElement) return '忌神';
  if (KE[yongElement] === element) return '仇神';
  return '泄神';
}

function huiTouOf(benElement, bianElement) {
  if (!benElement || !bianElement) return null;
  if (SHENG[bianElement] === benElement) return '回头生';
  if (KE[bianElement] === benElement) return '回头克';
  return null;
}

// 回头克：原、用遇之为凶，忌、仇遇之反吉；回头生反过来看。
function huiTouTone(type, role) {
  if (!role || role === '泄神') return 'info';
  const goodForAsk = role === '用神' || role === '原神';
  if (type === '回头克') return goodForAsk ? 'caution' : 'support';
  return goodForAsk ? 'support' : 'caution';
}

/**
 * 把《卜筮正宗》可核对的几条规矩落到一张六爻卦上。
 * @param {object} result buildLiuyao 的完整结果（含 ben / bian / xunKong / dayGanZhi）
 * @param {object} useGod yongshenOf 的结果；可缺省，缺省时只出与用神无关的几条
 * @param {object} [opts] { monthBranch?, dayBranch? }
 */
export function bushiZhengzongRules(result, useGod = null, opts = {}) {
  const r = result && typeof result === 'object' ? result : {};
  const ben = r.ben && typeof r.ben === 'object' ? r.ben : {};
  const bian = r.bian && typeof r.bian === 'object' ? r.bian : null;
  const lines = Array.isArray(ben.lines) ? ben.lines : [];
  if (!lines.length) return { signals: [], note: C.empty };

  const dayBranch = opts.dayBranch || (r.dayGanZhi && r.dayGanZhi.branch) || null;
  const monthBranch = opts.monthBranch || null;
  const kong = Array.isArray(r.xunKong) ? r.xunKong : (typeof r.xunKong === 'string' ? r.xunKong.split('') : []);
  const found = useGod && Array.isArray(useGod.found) ? useGod.found : [];
  const yongLine = found[0] || null;
  const yongElement = yongLine ? (yongLine.element || zhiElementOf(yongLine.branch)) : null;
  const signals = [];

  // ① 动爻回头生 / 回头克（《十八问答》第二问）
  for (const l of lines) {
    if (!l.moving || !bian || !Array.isArray(bian.lines)) continue;
    const b = bian.lines.find((x) => x.position === l.position);
    if (!b) continue;
    const benEl = l.element || zhiElementOf(l.branch);
    const bianEl = b.element || zhiElementOf(b.branch);
    const type = huiTouOf(benEl, bianEl);
    if (!type) continue;
    const role = roleOf(benEl, yongElement);
    const tone = huiTouTone(type, role);
    const roleSay = role === '用神' ? C.role.use
      : (role || (useGod && useGod.liuqin ? C.role.hidden : C.role.none));
    const toneSay = role ? C.tone[tone] : C.tone.info;
    const quoteSay = type === '回头克' ? C.quote.ke : C.quote.sheng;
    signals.push({
      kind: 'yao-huitou',
      tone,
      position: l.position,
      label: C.label.huitou(type, l.position),
      text: C.yao(l.position, l.liuqin || '', l.branch, benEl, b.branch, bianEl, type, quoteSay, roleSay, toneSay),
      quoteId: 'bszz-huitou-ke',
    });
  }

  // ② 卦之回头克：变卦宫克本卦宫（同出《十八问答》第二问）
  const benEl = ben.palaceElement;
  const bianEl = bian && bian.palaceElement;
  if (benEl && bianEl && KE[bianEl] === benEl) {
    signals.push({
      kind: 'gua-huitou',
      tone: 'caution',
      label: C.label.gua,
      text: C.gua(String(ben.palace || '').replace(/宫$/, ''), String(bian.palace || '').replace(/宫$/, ''), benEl, bianEl),
      quoteId: 'bszz-huitou-ke',
    });
  }

  // ③ 世应俱空：黄金策「世应俱空，人无准实」
  const shiLine = lines.find((l) => l.position === ben.shi);
  const yingLine = lines.find((l) => l.position === ben.ying);
  if (shiLine && yingLine && kong.includes(shiLine.branch) && kong.includes(yingLine.branch)) {
    signals.push({
      kind: 'shi-ying-kong',
      tone: 'caution',
      label: C.label.shiYing,
      text: C.shiYing(shiLine.branch, yingLine.branch, kong.join('、')),
      quoteId: 'lj-shikong',
    });
  }

  // ④ 动值合而绊住：动爻与日辰六合
  if (dayBranch) {
    for (const l of lines) {
      if (!l.moving || heOf(l.branch) !== dayBranch) continue;
      const role = roleOf(l.element || zhiElementOf(l.branch), yongElement);
      const tone = role === '用神' || role === '原神' ? 'caution' : (role === '忌神' || role === '仇神' ? 'support' : 'info');
      const roleSay = role && role !== '泄神' ? `这一爻是${role}，${C.tone[tone]}` : C.tone[tone];
      signals.push({
        kind: 'dong-he',
        tone,
        position: l.position,
        label: C.label.dongHe(l.position),
        text: C.dongHe(l.position, l.branch, dayBranch, roleSay),
        quoteId: 'lj-donghe',
      });
    }
  }

  // ⑤ 用神入墓：只标「日墓 / 月墓 / 化墓」，不把入墓直接当凶
  if (yongElement) {
    for (const f of found) {
      const tomb = TOMB[f.element || zhiElementOf(f.branch)];
      if (!tomb) continue;
      const where = [];
      if (monthBranch === tomb) where.push(`月建${monthBranch}`);
      if (dayBranch === tomb) where.push(`日辰${dayBranch}`);
      if (f.moving && bian && Array.isArray(bian.lines)) {
        const b = bian.lines.find((x) => x.position === f.position);
        if (b && b.branch === tomb) where.push(`化出${b.branch}`);
      }
      if (!where.length) continue;
      signals.push({
        kind: 'yong-rumu',
        tone: 'info',
        position: f.position,
        label: C.label.rumu(f.position),
        text: C.rumu(f.position, f.branch, f.element, tomb, where.join('、')),
        quoteId: 'lj-rumu',
      });
    }
  }

  return {
    signals,
    note: C.note,
  };
}
