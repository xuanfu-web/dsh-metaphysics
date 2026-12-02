// 取象装配器（Host-only）：把四柱、十神、干支、卦、关系装配成七槽事件卡。
//
// 设计（v4 §5 七步管线）：议题定位 → 选柱 → 取象 → 关系运算 → 应期 → 结果 → 校验。
// 三条硬约束：
//   1) 纯函数：不读时钟、不取随机、不碰 IO（可对拍、可复现）；
//   2) 只取象、不改判：旺衰/格局/用神一律只读，不参与结论；
//   3) 每槽可追溯「柱 + 干支 + 卦」，追不到的名词不输出（列进 unresolved）。
//
// 取象口径（避免「火＋湿土」这种不自洽拼法）：
//   事 = 干（气：十神 + 干五行 + 干卦 + 干物件）
//   地 = 支（位：位卦场景 + 位卦方位，并列出气卦方位作对照）
//   人 = 十神 + 所在柱 + 该柱干卦

import { BAGUA_CORE } from './bagua-core.js';
import {
  GAN_GUA, ZHI_GUA, ZHI_WEI, GAN_ELEMENT, PERSON_OF, SHISHEN_ROLE,
  SCENE_OF_GUA, GANZHI_OBJECT, industryOf, COPY,
  WUXING_ZANGFU, WUXING_SHENG, WUXING_KE,
} from './bagua-lexicon.js';
import { TOPICS, KIN_STAR } from './bagua-topics.js';
import { relationsWithPillars, relationsWithLuck, shenshaOf, pillarLabel } from './bagua-relate.js';
import { BAGUA_VERSION } from './bagua-version.js';

export { BAGUA_VERSION };

const PILLARS = ['year', 'month', 'day', 'hour'];
const LABEL = { year: '年柱', month: '月柱', day: '日柱', hour: '时柱' };

/** 支 → 农历月（应期用） */
const ZHI_MONTH = { 寅: 1, 卯: 2, 辰: 3, 巳: 4, 午: 5, 未: 6, 申: 7, 酉: 8, 戌: 9, 亥: 10, 子: 11, 丑: 12 };

/** 十神 → 是否可作「主星」（五行偏枯这类伪星不能直接成人名） */
const REAL_STARS = new Set(Object.keys(SHISHEN_ROLE));

/** 结果槽的关系优先级：动/破类先于成/合类（过程末态看「什么在动」） */
const RESULT_PRIORITY = ['冲', '刑', '自刑', '害', '破', '三合', '三会', '半合', '半会', '拱合', '拱会', '六合', '五合', '克'];

const presentPillars = (result) => PILLARS.filter((k) => result.pillars && result.pillars[k] && result.pillars[k].stem);

/** 某柱上出现的十神：透干在前、藏干在后；日柱跳过日干本身（那是「我」） */
function starsOfPillar(pillar, key) {
  const out = [];
  if (!pillar) return out;
  if (pillar.stemTenGod && key !== 'day') out.push({ star: pillar.stemTenGod, via: '透' });
  for (const h of pillar.hidden || []) {
    if (h && h.tenGod) out.push({ star: h.tenGod, via: '藏' });
  }
  return out;
}

/**
 * 找议题主星：先看主柱（透→藏），再按议题星序扫全盘（透→藏）。
 * 返回 { star, via, pillar }；找不到返回 null（不猜）。
 */
function findStar(topic, result, mainKey) {
  let stars = (topic.stars || []).filter((s) => REAL_STARS.has(s));
  if (topic.key === 'marriage') {
    const gender = (result.input && result.input.gender) || result.gender || 'male';
    stars = gender === 'female' ? ['正官', '七杀'] : ['正财', '偏财'];
  }
  const wanted = stars;
  const scan = (key, star) => starsOfPillar(result.pillars[key], key).find((c) => c.star === star);
  for (const star of wanted) {
    const hit = scan(mainKey, star);
    if (hit) return { star: hit.star, via: hit.via, pillar: mainKey };
  }
  for (const star of wanted) {
    for (const key of presentPillars(result)) {
      if (key === mainKey) continue;
      const hit = scan(key, star);
      if (hit) return { star: hit.star, via: hit.via, pillar: key };
    }
  }
  return null;
}

/** 应期：流年里「值 / 冲 / 合 / 刑」到主柱支的年份，最多取 2 个 */
function yingqiOf(result, branch, limit = 2) {
  const out = [];
  const liunian = Array.isArray(result.liunian) ? result.liunian : [];
  const keys = presentPillars(result);
  for (const l of liunian) {
    const b = l && typeof l.ganzhi === 'string' ? l.ganzhi[1] : null;
    if (!b) continue;
    let kind = null;
    if (b === branch) kind = '值';
    else {
      const hit = relationsWithLuck(result.pillars, { key: 'liunian', stem: l.ganzhi[0], branch: b })
        .find((p) => {
          if (!['冲', '六合', '刑', '害'].includes(p.type)) return false;
          const other = p.aKey === 'liunian' ? p.bKey : p.aKey;
          return other !== 'liunian' && keys.includes(other) && result.pillars[other].branch === branch;
        });
      if (hit) kind = hit.type;
    }
    if (kind) out.push({ year: Number(l.year), kind, month: ZHI_MONTH[b] || null });
    if (out.length >= limit) break;
  }
  return out;
}

const up = (s) => (s === '弱' ? '中' : '强');
const down = (s) => (s === '强' ? '中' : '弱');

/**
 * 组一张卡。
 * @param {object} result 八字结果（只读）
 * @param {string} topicKey 议题 key
 * @param {{level?:'lite'|'full'}} opts
 */
export function buildCard(result, topicKey, opts = {}) {
  const topic = typeof topicKey === 'string' ? TOPICS[topicKey] : topicKey;
  if (!topic) return null;
  const keys = presentPillars(result);
  const mainKey = (topic.pillars || []).find((k) => keys.includes(k)) || keys[0];
  if (!mainKey) return null;
  const pillar = result.pillars[mainKey];
  const star = findStar(topic, result, mainKey);
  // 事与人取「星所在柱」的气（谁/哪一行），地与关系/应期取「主柱」（哪一宫）
  const starKey = star ? star.pillar : mainKey;
  const starPillar = result.pillars[starKey];
  const stemGua = GAN_GUA[starPillar.stem] || null;
  const branchGua = ZHI_GUA[starPillar.branch] || null;
  const mainBranchGua = ZHI_GUA[pillar.branch] || null;
  const weiGua = ZHI_WEI[pillar.branch] || null;
  const wuxing = GAN_ELEMENT[starPillar.stem] || null;

  // 事＝气：十神 + 干五行 + 干卦 + 干物件
  const industry = industryOf({ tenGod: star ? star.star : null, wuxing, ganzhi: starPillar.stem, gua: stemGua });

  // 关系：只取涉及主柱的，按 rank → 原文排序；法按文本去重
  // 健康议题只看「动/破」类（冲刑害破），合会不入过程（合住不是病灶）
  const allRels = relationsWithPillars(result.pillars, keys)
    .filter((p) => (p.aKey === mainKey || p.bKey === mainKey))
    .filter((p) => (topic.key === 'health' ? ['冲', '刑', '自刑', '害', '破'].includes(p.type) : true));
  const rels = allRels
    .filter((p) => p.aKey === mainKey || p.bKey === mainKey)
    .sort((a, b) => a.rank - b.rank || a.text.localeCompare(b.text, 'zh-Hans-CN'));
  const relSeen = new Set();
  const relUnique = rels.filter((p) => (relSeen.has(p.text) ? false : (relSeen.add(p.text), true)));

  // 强度：取象档 + 成局/破局 + 透干
  let strength = industry.strength;
  if (rels.some((p) => ['三合', '三会', '半合', '半会'].includes(p.type))) strength = up(strength);
  if (rels.some((p) => ['冲', '刑', '自刑', '害', '破'].includes(p.type))) strength = down(strength);
  if (star && star.via === '透') strength = up(strength);

  const yq = yingqiOf(result, pillar.branch);
  const yongshen = (result.frame && result.frame.yongshen) || null;
  const yongText = yongshen && Array.isArray(yongshen.favor) && yongshen.favor.length ? yongshen.favor.join('/') : '未取';

  const order = Array.isArray(topic.resultOrder) && topic.resultOrder.length ? topic.resultOrder : RESULT_PRIORITY;
  const resultRel = order.map((t) => relUnique.find((p) => p.type === t)).find(Boolean) || null;

  // 迁移议题没有十神可用时，以驿马作「人/动」的锚点（神煞只作修饰，这里只取位置）
  const maPicked = (() => {
    if (topic.key !== 'move') return null;
    const det = {};
    for (const k of keys) det[k] = (result.pillars[k] && result.pillars[k].shenshaDetail) || [];
    return shenshaOf({ detail: det }).picked.find((x) => x.name === '驿马') || null;
  })();

  const healthRows = topic.key === 'health' ? buildOrganRows(result).rows : null;
  const weak = healthRows ? healthRows.find((r) => r.tone.includes('受制')) : null;
  const strong = healthRows ? healthRows.find((r) => r.state === '旺') : null;
  const slots = {
    what: topic.key === 'health'
      ? `${strong ? strong.element + '旺' : '五行偏枯'}／${weak ? weak.element + '受制' : '未见受制'} 的脏腑类象（详见脏腑段）`
      : industry.phrase,
    who: topic.key === 'health'
      ? `自身（${LABEL[mainKey]}${pillar.stem}${pillar.branch}·${BAGUA_CORE[mainBranchGua].name}）与脏腑系统（详见脏腑段）`
      : star
      ? `${PERSON_OF[star.star] || '未定位角色'}（${LABEL[starKey] || starKey}${starPillar.stem}${starPillar.branch}·${BAGUA_CORE[stemGua].name}·${star.star}·${star.via}）`
      : (maPicked
        ? `驿马（${LABEL[maPicked.pillar]}·${result.pillars[maPicked.pillar].branch}支·${BAGUA_CORE[ZHI_WEI[result.pillars[maPicked.pillar].branch]].postDirection}）`
        : `未能定位（${LABEL[mainKey]}${pillar.stem}${pillar.branch} 无可用十神）`),
    when: yq.length
      ? yq.map((x) => `${x.year} 年（${x.kind}${x.month ? `·农历${x.month}月` : ''}）`).join('／')
      : '未能定位（流年内未见值冲合刑）',
    where: weiGua
      ? `${SCENE_OF_GUA[weiGua]}·${BAGUA_CORE[weiGua].postDirection}（位卦）｜气卦 ${BAGUA_CORE[mainBranchGua].postDirection}${mainBranchGua === weiGua ? '（气位同）' : '（气位分）'}`
      : `${SCENE_OF_GUA[stemGua]}·${BAGUA_CORE[stemGua].postDirection}`,
    how: relUnique.length
      ? relUnique.slice(0, 3).map((p) => `${LABEL[p.aKey]}${LABEL[p.bKey]} ${p.text}——${p.meaning ? p.meaning.process : ''}`).join('；')
      : '未成关系（原局无刑冲合害及主柱）',
    result: topic.key === 'health' && healthRows
      ? `${weak ? `${weak.element}（${weak.zang}）类象偏弱` : '五行未见受制'}${resultRel ? `；${resultRel.text} 之年易见旧伤/急症类象` : ''}（${COPY.noDiagnosis}）`
      : (resultRel
        ? `${resultRel.meaning ? resultRel.meaning.result : '关系未定'}${strength === '弱' ? '；条件不足则延后' : ''}`
        : '关系未成，事无由起，宜另择时'),
    basis: [
      `A1 气卦 ${starPillar.stem}→${BAGUA_CORE[stemGua].name}`,
      mainBranchGua ? `宫位支卦 ${pillar.branch}→${BAGUA_CORE[mainBranchGua].name}` : null,
      relUnique.length ? `关系 ${relUnique.map((p) => p.text).join('、')}` : '关系 无',
      `用神 ${yongText}`,
    ].filter(Boolean).join('·'),
  };

  const shenshaDetail = {};
  for (const k of keys) shenshaDetail[k] = (result.pillars[k] && result.pillars[k].shenshaDetail) || [];
  const shensha = shenshaOf({ detail: shenshaDetail }).picked
    .filter((s) => (topic.shensha || []).includes(s.name))
    .slice(0, 2);

  const alternates = [];
  if (opts.level === 'full') {
    for (const s of (topic.stars || []).filter((x) => REAL_STARS.has(x) && (!star || x !== star.star)).slice(0, 2)) {
      alternates.push(industryOf({ tenGod: s, wuxing, ganzhi: starPillar.stem, gua: stemGua }).phrase);
    }
  }

  const unresolved = [];
  const DIM = { role: '十神职能', material: '五行材质', scene: '卦之场景', thing: '干支物件' };
  if (topic.key !== 'health') for (const m of industry.missing) unresolved.push(`缺${DIM[m] || m}`);
  if (!star) unresolved.push('主星未能定位');
  if (!yq.length) unresolved.push('应期未能定位');

  const conflict = (industry.strength === '弱' && rels.some((p) => ['三合', '三会'].includes(p.type)))
    ? '材质相克却逢成局：两说并存'
    : null;

  return {
    topic: topic.key,
    title: topic.title,
    level: opts.level === 'full' ? 'full' : 'lite',
    mainPillar: mainKey,
    starPillar: star ? star.pillar : null,
    slots,
    mods: {
      visible: star ? (star.via === '透' ? '显（透干）' : '隐（藏支）') : '未定',
      innerOuter: mainKey === 'day' || mainKey === 'hour' ? '内（自身/结果）' : '外（环境/表现）',
      strength,
      shensha: shensha.map((s) => `${s.name}（${LABEL[s.pillar]}）`),
    },
    alternates,
    unresolved: unresolved.slice(0, 2),
    conflict,
    notes: industry.notes,
  };
}

const DEFAULT_SIMPLE = ['wealth', 'marriage'];

const WUXING_GUA = { 木: '震/巽', 火: '离', 土: '艮/坤', 金: '乾/兑', 水: '坎' };

/** 四柱四卦（B3-G2）：干卦（气）／支气卦／位卦／十神，逐柱给出；缺柱不补、不猜 */
export function pillarsOf(result) {
  const out = {};
  for (const k of PILLARS) {
    const p = result.pillars && result.pillars[k];
    if (!p || !p.stem || !p.branch) continue;
    const gan = GAN_GUA[p.stem] || null;
    const zhi = ZHI_GUA[p.branch] || null;
    const wei = ZHI_WEI[p.branch] || null;
    out[k] = {
      pillar: k, label: LABEL[k], ganzhi: p.ganzhi, stem: p.stem, branch: p.branch,
      tenGod: p.stemTenGod || null,
      ganGua: gan, zhiGua: zhi, weiGua: wei,
      ganGuaName: gan ? BAGUA_CORE[gan].name : null,
      zhiGuaName: zhi ? BAGUA_CORE[zhi].name : null,
      weiGuaName: wei ? BAGUA_CORE[wei].name : null,
      ganDe: gan ? BAGUA_CORE[gan].virtue.t : null,
      zhiDe: zhi ? BAGUA_CORE[zhi].virtue.t : null,
      qiWeiFen: !!(zhi && wei && zhi !== wei),
    };
  }
  return out;
}

/**
 * 因行（B3-G3b，full 档）：病药／忌神＋卦德。只读 frame.bingyao 与 yongshen，不重算。
 * 有 bingyao 必出；无则写「未取病药」（v7 §3.x 因行口径）。
 */
export function causeOf(result) {
  const by = result.frame && result.frame.bingyao ? result.frame.bingyao : null;
  const ys = (result.frame && result.frame.yongshen) || {};
  const guaOf = (el) => String(WUXING_GUA[el] || '').split('/').filter(Boolean);
  const virtueOf = (guaKeyStr) => {
    const key = { 乾: 'qian', 兑: 'dui', 离: 'li', 震: 'zhen', 巽: 'xun', 坎: 'kan', 艮: 'gen', 坤: 'kun' }[guaKeyStr];
    return key ? BAGUA_CORE[key].virtue.t : null;
  };
  const side = (x) => (x ? { element: x.element, role: x.role, pct: x.pct, gua: guaOf(x.element), virtue: guaOf(x.element).map(virtueOf).filter(Boolean) } : null);
  const sick = by ? side(by.sick) : null;
  const remedy = by ? side(by.remedy) : null;
  if (!by) {
    return { level: '未取病药', sick: null, remedy: null, avoid: ys.avoid || [], text: '因｜未取病药（本盘无病药标注）' };
  }
  const sq = sick ? `${sick.element}（${sick.role}·${sick.pct}%，${sick.gua.join('/')}·${sick.virtue.join('/')}）` : '未取';
  const rq = remedy ? `${remedy.element}（${remedy.role}·${remedy.pct}%，${remedy.gua.join('/')}·${remedy.virtue.join('/')}）` : '未取';
  return {
    level: by.level, method: by.method, mode: by.mode || null, detail: by.detail || '',
    sick, remedy, avoid: ys.avoid || [],
    text: `因｜${by.level}：病${sq}｜药${rq}`,
  };
}

const KIN_LABEL = { father: '父亲', mother: '母亲', sibling: '兄弟', spouse: '配偶', child: '子女' };

/** 五行在月令的旺相休囚死（以当令者为主语：令旺、令生者相、生令者休、克令者囚、令克者死） */
function monthStateOf(el, season) {
  if (!season) return null;
  if (el === season) return '旺';
  if (WUXING_SHENG[season] === el) return '相';
  if (WUXING_SHENG[el] === season) return '休';
  if (WUXING_KE[season] === el) return '囚';
  if (WUXING_KE[el] === season) return '死';
  return null;
}

/**
 * 脏腑卦象（独立一段）：五行 → 卦 → 月令五态 → 脏腑 → 官窍 → 情志 → 一句类象。
 * 只描述「传统类象」，不是医学诊断；旺衰只取八字既有结论，不重算。
 */
export function buildOrganRows(result) {
  const season = (result.strength && result.strength.parts && result.strength.parts.season)
    ? result.strength.parts.season.element : null;
  const cell = (result.frame && result.frame.yongshen) || null;
  const favor = (cell && Array.isArray(cell.favor)) ? cell.favor : [];
  const avoid = (cell && Array.isArray(cell.avoid)) ? cell.avoid : [];
  const rows = Object.keys(WUXING_ZANGFU).map((el) => {
    const z = WUXING_ZANGFU[el];
    const state = monthStateOf(el, season) || '未定';
    const tone = favor.includes(el) ? '用神喜之（得助）' : avoid.includes(el) ? '用神忌之（受制）' : '平';
    return {
      element: el, gua: WUXING_GUA[el], state,
      zang: z.zang, fu: z.fu, qiao: z.qiao, zhi: z.zhi,
      tone,
      text: `${z.zang}/${z.fu}｜${z.qiao}｜${z.zhi}`,
    };
  });
  return { rows, season, note: COPY.noDiagnosis };
}

/** 六亲卡：星取自 KIN_STAR，宫位优先；子女按男女取官杀/食伤 */
export function buildKinCard(result, relative) {
  const k = KIN_STAR[relative];
  if (!k) return null;
  let starName = k.star;
  const gender = (result.input && result.input.gender) || result.gender || 'male';
  if (relative === 'spouse') starName = (gender === 'female' ? k.female : k.male);
  if (relative === 'child') starName = (gender === 'female' ? '食神/伤官' : '正官/七杀');
  const stars = String(starName).split('/');
  const topic = {
    key: `kin-${relative}`, title: KIN_LABEL[relative], pillars: [k.palace],
    stars, shensha: [], focus: KIN_LABEL[relative],
  };
  return buildCard(result, topic, { level: 'lite' });
}

/** 主议题推断：日支被冲合且有财官 → 婚；官杀印 ≥ 财 → 事业；有财 → 财；兜底事业 */
export function inferTopic(result) {
  const keys = presentPillars(result);
  const count = (re) => keys.reduce((n, k) => n + starsOfPillar(result.pillars[k], k).filter((s) => re.test(s.star)).length, 0);
  const dayRel = relationsWithPillars(result.pillars, keys)
    .filter((p) => (p.aKey === 'day' || p.bKey === 'day') && p.type !== '克');
  if (dayRel.length && count(/正财|正官/) > 0) return 'marriage';
  if (count(/正官|七杀|正印/) >= count(/正财|偏财/)) return 'career';
  if (count(/正财|偏财/) > 0) return 'wealth';
  return 'career';
}

/**
 * 装配整份负载：1 张详卡 + ≤2 张简卡（U1）。
 * @param {object} result 八字结果
 * @param {{level?:'lite'|'full', topics?:string[], kin?:string[]}} opts
 */
export function buildBaguaCards(result, opts = {}) {
  if (!result || result.system !== 'bazi') return null;
  const level = opts.level === 'full' ? 'full' : 'lite';
  const inferred = inferTopic(result);
  const wanted = Array.isArray(opts.topics) && opts.topics.length
    ? opts.topics.filter((k) => TOPICS[k])
    : [inferred, ...DEFAULT_SIMPLE.filter((k) => k !== inferred)];
  const detailKey = wanted[0];
  const cards = [];
  const detail = buildCard(result, detailKey, { level });
  if (detail) cards.push(detail);
  for (const k of wanted.slice(1, 3)) {
    const simple = buildCard(result, k, { level: 'lite' });
    if (simple) {
      simple.level = 'simple';
      cards.push(simple);
    }
  }
  const payload = {
    version: BAGUA_VERSION,
    yifa: 'wuxing',
    detail: detailKey,
    topics: cards,
    // 四柱四卦（B3-G2）：lite 也出，一行；数据来自 GAN_GUA/ZHI_GUA/ZHI_WEI 同一份表
    pillars: pillarsOf(result),
    notes: [COPY.notJudgement],
  };
  if (wanted.includes('health')) payload.organs = buildOrganRows(result);
  // 六亲（B3-G4）：显式给了 baguaKin 就只出这 1–2 位；没给而议题含 kin 时出父母两位
  const kinWanted = Array.isArray(opts.kin) && opts.kin.length
    ? opts.kin.filter((r) => KIN_LABEL[r]).slice(0, 2)
    : (wanted.includes('kin') ? ['father', 'mother'] : []);
  if (kinWanted.length) payload.kin = kinWanted.map((r) => buildKinCard(result, r)).filter(Boolean);
  // 因行（B3-G3b）：只在 full 档出，避免 lite 变长
  if (level === 'full') payload.cause = causeOf(result);
  return payload;
}

const SLOT_ORDER = [
  ['what', '事'], ['who', '人'], ['when', '时'], ['result', '果'],
  ['how', '法'], ['where', '地'], ['basis', '据'],
];

/** 渲染成文本：详卡 lite ≤10 行、full ≤24 行；截断从 P3 起，「据」永不删 */
export function renderCards(payload) {
  if (!payload || !Array.isArray(payload.topics) || !payload.topics.length) return '';
  const lines = ['【卦象层·先后天】'];
  for (const card of payload.topics) {
    const budgetTotal = card.level === 'full' ? 24 : 10;
    let budget = budgetTotal;
    const head = card.level === 'simple' ? `${card.title}｜` : '';
    const order = card.level === 'simple' ? SLOT_ORDER.filter(([k]) => ['what', 'who', 'when', 'result'].includes(k)) : SLOT_ORDER;
    for (const [key, label] of order) {
      const v = card.slots[key];
      if (!v) continue;
      if (budget <= 0) break;
      lines.push(`${head}${label}｜${v}`);
      budget -= 1;
    }
    if (card.level === 'full' && budget > 0) {
      const mods = [`显隐 ${card.mods.visible}`, `内外 ${card.mods.innerOuter}`, `强度 ${card.mods.strength}`];
      if (card.mods.shensha.length) mods.push(`神煞 ${card.mods.shensha.join('、')}`);
      lines.push(`${head}修饰｜${mods.join('｜')}`);
      budget -= 1;
      if (budget > 0 && card.alternates.length) {
        lines.push(`${head}备选｜${card.alternates.join('；')}`);
        budget -= 1;
      }
      if (budget > 0 && card.conflict) lines.push(`${head}并存｜${card.conflict}`);
      if (budget > 0 && Array.isArray(card.unresolved) && card.unresolved.length) {
        lines.push(`${head}未定｜${card.unresolved.join('、')}`);
      }
    }
  }
  // 脏腑卦象（独立段）：五行 → 卦 → 月令五态 → 脏腑/官窍/情志
  if (payload.organs && Array.isArray(payload.organs.rows)) {
    for (const row of payload.organs.rows) {
      lines.push(`脏腑｜${row.element}｜${row.gua}｜${row.state}｜${row.text}｜${row.tone}`);
    }
    lines.push(`脏腑注｜${payload.organs.note}`);
  }
  // 六亲（U2：只展被问的 1–2 位）
  if (Array.isArray(payload.kin)) {
    for (const card of payload.kin) {
      lines.push(`${card.title}｜${card.slots.what}｜${card.slots.who}｜${card.slots.result}`);
    }
  }
  // 「据」永不删：只对详卡（P1 起）补回；简卡只出 P0 四槽，不补
  for (const card of payload.topics) {
    if (card.level === 'simple') continue;
    const head = '';
    if (!lines.some((l) => l.startsWith(`${head}据｜`)) && card.slots.basis) {
      lines.push(`${head}据｜${card.slots.basis}`);
    }
  }
  lines.push(payload.notes[0]);
  return lines.join('\n');
}

/** 推导链一层：只读负载，不重算 */
export function baguaTraceLayer(payload) {
  if (!payload || !Array.isArray(payload.topics) || !payload.topics.length) return null;
  const card = payload.topics[0];
  return {
    key: 'bagua',
    field: '卦象层（先后天）',
    rule: 'A1 气卦（五行法）· 关系算子（bazi.buildRelations withPairs）· 四枚神煞白名单 · 七槽装配',
    inputs: [
      { label: '主柱', value: LABEL[card.mainPillar] || card.mainPillar },
      { label: '主星柱', value: LABEL[card.starPillar] || '未定' },
      { label: '取法', value: payload.yifa },
      { label: '版本', value: payload.version },
    ],
    result: `${card.title}：${card.slots.what}`,
    source: '取象增益层，不改旺衰/格局/用神',
  };
}

export { LABEL as PILLAR_LABEL, ZHI_MONTH, starsOfPillar, yingqiOf, pillarLabel };
