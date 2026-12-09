// 关系两端取象（Host-only）· B1 修订 3（判据去恒真 + 受方修正 + 五档措辞 + 尾注不截）
//
// 本轮修正（对应 work-buddy 第三轮实测）：
//   ① 判据不再依赖「端十神 ∈ favor∪avoid」（该并集恒为全集）：
//      伤用＝破坏类且受方为本命透干星、其十神 ∈ favor，且（本命端 或 日/月柱）
//      去忌＝破坏类且受方 ∈ avoid，且攻击方为流年/大运
//   ② 透干＝两端都在四柱（本命天干互作），不再「涉及本命端即真」
//   ③ 克 的受方＝文本 X克Y 的 Y 端（原正则 /\w克/ 不匹配汉字）
//   ④ ziweiScore 固定 0 + ziweiPending:true（决策 13 留到 B2-3，禁「0–2」恒真断言）
//   ⑤ hidden 的「参与关系／成局」补齐（关系建好后回填）
//   ⑥ 结论：尾注预留位置，绝不截断；措辞按五档（大吉/吉/平/忌/大忌）
//   ⑦ p0 标记与 p0[] 严格一致；fallback 只进 full
//   ⑧ 成局只认三合/三会（v7 §3.6），化神五行 ∈ 用/忌

import { BAGUA_CORE } from './bagua-core.js';
import {
  GAN_GUA, ZHI_GUA, ZHI_WEI, GAN_ELEMENT, PERSON_OF, SCENE_OF_GUA, industryOf,
} from './bagua-lexicon.js';
import { compute } from './index.js';
import { buildRelations, tenGod, HIDDEN_STEMS, STEM_ELEMENT, BRANCH_ELEMENT } from './bazi.js';
import { relationsWithLuck, RELATION_MEANING } from './bagua-relate.js';
import { ziweiIndexOf, ziweiScoreOfRelation, toneOfPalace } from './bagua-ziwei.js';
import { TOPICS, TOPIC_KEYS } from './bagua-topics.js';
import { buildOrganRows } from './bagua-card.js';
import { COPY } from './bagua-lexicon.js';
import { stageOfExamYear, examYearOf } from './school-year.js';

const PILLARS = ['year', 'month', 'day', 'hour'];
const LABEL = { year: '年柱', month: '月柱', day: '日柱', hour: '时柱', dayun: '大运', liunian: '流年' };
const ZHI_MONTH = { 寅: 1, 卯: 2, 辰: 3, 巳: 4, 午: 5, 未: 6, 申: 7, 酉: 8, 戌: 9, 亥: 10, 子: 11, 丑: 12 };
const CHONG = { 子: '午', 午: '子', 丑: '未', 未: '丑', 寅: '申', 申: '寅', 卯: '酉', 酉: '卯', 辰: '戌', 戌: '辰', 巳: '亥', 亥: '巳' };
const HE = { 子: '丑', 丑: '子', 寅: '亥', 亥: '寅', 卯: '戌', 戌: '卯', 辰: '酉', 酉: '辰', 巳: '申', 申: '巳', 午: '未', 未: '午' };
const XING_SELF = ['辰', '午', '酉', '亥'];
const XING = { 子: '卯', 卯: '子', 寅: '巳', 巳: '申', 申: '寅', 丑: '戌', 戌: '未', 未: '丑' };
const P0_CAP = 5;
/** 单次最多排多少个流年。full 档一年近两千字，出生早的人 past 能排到今年、几十万字，会撑爆模型上下文；
 *  auto / past 超出时只留最近的这些年并写进 clipped，显式 YYYY-YYYY 超出由工具面报 E_INPUT。 */
export const BAGUA_YEARS_MAX = 40;
const P0_SHARE = 0.35;
const P0_TYPES = ['冲', '刑', '自刑', '害', '破', '三合', '三会', '半合', '半会', '拱合', '拱会', '六合', '五合', '克'];
const WHY_ENUM = ['本气', '透干', '用神', '忌神', '成局', '参与关系'];
const SHENSHA_OK = ['桃花', '羊刃', '驿马', '华盖'];
const DESTRUCTIVE = new Set(['冲', '刑', '自刑', '害', '破', '克']);
const JIE = new Set(['三合', '三会']);
const TYPE_W = { 冲: 3, 刑: 2, 自刑: 2, 害: 1, 破: 1, 三合: 2, 三会: 2, 半合: 1, 半会: 1, 拱合: 1, 拱会: 1, 六合: 1, 五合: 1, 克: 0 };

/** 五档措辞：同一关系在不同评级下不许出现「忌配可大成」这类矛盾 */
const TONE = {
  大吉: {
    冲: ['动中见机', '冲开则能突破'], 刑: ['磨而可过', '磨到位则通'], 自刑: ['先乱后定', '收住内耗即可'],
    害: ['小牵绊', '补一句就够'], 破: ['先破后立', '补上收尾就能成'], 三合: ['成局', '成局可大成'],
    三会: ['成势', '成势可成'], 半合: ['有默契', '可借势'], 半会: ['可借势', '可借势'],
    六合: ['谈得拢', '合住则成'], 五合: ['谈得拢', '合住则成'], 克: ['以强制弱', '克得动则成'],
  },
  吉: {
    冲: ['动中可得', '动而能得'], 刑: ['磨而可过', '磨后能通'], 自刑: ['先乱后定', '收住即可'],
    害: ['小牵绊', '补一句就够'], 破: ['先破后立', '补上收尾可成'], 三合: ['成局', '可成'],
    三会: ['成势', '可成'], 半合: ['有默契', '可借势'], 半会: ['可借势', '可借势'],
    六合: ['谈得拢', '可谈成'], 五合: ['谈得拢', '可谈成'], 克: ['能压住', '克得动可成'],
  },
  平: {
    冲: ['动而不定', '动静相参，宜观其后'], 刑: ['磨而未定', '磨而未必伤'], 自刑: ['内耗', '宜早收'],
    害: ['小牵绊', '不显于面'], 破: ['略有返工', '补一遍即可'], 三合: ['成局未定', '可借势'],
    三会: ['成势未定', '可借势'], 半合: ['有默契', '未成定局'], 半会: ['有会意', '未成定局'],
    六合: ['谈得拢但难定', '合而未定'], 五合: ['谈得拢但难定', '合而未定'], 克: ['互有制衡', '看谁先松'],
  },
  忌: {
    冲: ['动而多阻', '冲而难成'], 刑: ['磨而耗', '磨而多耗'], 自刑: ['内耗', '宜止损'],
    害: ['暗损', '事后有耗'], 破: ['易返工', '收尾要补'], 三合: ['成局受制', '成局难用'],
    三会: ['成势受压', '成势难用'], 半合: ['牵而未定', '不宜当定局'], 半会: ['牵而未定', '不宜当定局'],
    六合: ['合而受牵', '难脱身'], 五合: ['合而受牵', '难脱身'], 克: ['受压', '克不动则受阻'],
  },
  大忌: {
    冲: ['动而受制', '冲散则另起'], 刑: ['磨而难解', '磨过头则伤'], 自刑: ['自我消耗', '内耗为主，宜止损'],
    害: ['暗损被牵', '明面不显，事后有耗'], 破: ['中途生变', '半途散，收尾要补'], 三合: ['成局帮倒忙', '忌神成局则压力成势'],
    三会: ['成势压身', '忌神成势则受压'], 半合: ['牵着难动', '合而不成'], 半会: ['牵着难动', '合而不成'],
    六合: ['被绑住', '合住难脱身'], 五合: ['被绑住', '合去力被牵走'], 克: ['受压', '克不动则受阻'],
  },
};
const TONE_KEYS = ['大吉', '吉', '平', '忌', '大忌'];
const toneOf = (rating) => (TONE[rating] ? rating : '平');

const shortRole = (tg) => String(PERSON_OF[tg] || tg).replace(/（[^）]*）/g, '');
const sideOf = (e) => (e.key === 'liunian' || e.key === 'dayun' ? '动态' : '本命');
const juElementOf = (text) => {
  const m = /([木火土金水])$/.exec(text || '');
  return m ? m[1] : null;
};

/** 六十甲子序（决策 13「同分按干支序」的第三排序键） */
const GAN_ORDER = '甲乙丙丁戊己庚辛壬癸';
const ZHI_ORDER = '子丑寅卯辰巳午未申酉戌亥';
export function ganzhiOrder(gz) {
  const g = GAN_ORDER.indexOf(String(gz || '')[0]);
  const z = ZHI_ORDER.indexOf(String(gz || '')[1]);
  if (g < 0 || z < 0) return 60;
  for (let n = 0; n < 60; n += 1) if (n % 10 === g && n % 12 === z) return n;
  return 60;
}

/** 柱位 → 单字简称（议题表 relationFocus 用「年-月」这种写法） */
const SHORT_OF = { year: '年', month: '月', day: '日', hour: '时' };
const REL_CHARS = ['冲', '刑', '害', '破', '合', '克', '会'];
/** 真正可判的十神（议题表里的「五行偏枯」「桃花」这类占位词不算，不能拿来做与条件） */
const REAL_TEN_GODS = new Set(['比肩', '劫财', '食神', '伤官', '偏财', '正财', '七杀', '正官', '偏印', '正印']);

/**
 * 议题过滤的命中判据（B1-2 §386，v8 收紧版，逐条可复算）：
 *   ① **柱∩十神**（与）：某一端同时满足「柱 ∈ topic.pillars」且「十神 ∈ topic.stars」；
 *   ② **柱对/关系描述 ∈ relationFocus**（旁路，或）：「年-月」柱对、纯关系字、「日支…」、「大运…」。
 *   ③ **豁免**：议题的 stars 里没有任何真十神（健康＝五行偏枯、迁移＝驿马）→ 不看十神，退化为「柱命中」。
 *
 * 为什么要与：三判据早先取「或」时，宽柱议题（origin 1 柱、family 3 柱、kin 4 柱、wealth 2 柱）
 * 几乎命中全部关系（实测 family/wealth/kin 100%、origin 68%），`baguaTopics` 对它们等于不过滤——
 * 过滤形同虚设，注记还写着「已按议题过滤」，比不过滤更误导。收紧后只有「柱对且十神对」的关系才算命中。
 * 空议题表 → 全量（不过滤）。
 */
export function topicHits(rel, topic) {
  if (!rel || !topic) return false;
  const ends = [rel.A, rel.B].filter(Boolean);
  // ② 柱对/关系描述（旁路，取或）
  for (const focus of topic.relationFocus || []) {
    if (REL_CHARS.includes(String(focus)) && String(rel.type).includes(focus)) return true;
    if (String(focus).startsWith('大运') && ends.some((e) => e.key === 'dayun')) return true;
    if (String(focus).includes('日支') && ends.some((e) => e.key === 'day')) return true;
    const pair = /^([年月日时])[-－]([年月日时])$/.exec(String(focus));
    if (pair) {
      const got = ends.map((e) => SHORT_OF[e.key] || '').sort().join('-');
      const want = [pair[1], pair[2]].sort().join('-');
      if (got === want) return true;
    }
  }
  // ③ 豁免：没有真十神可判 → 只认柱命中
  const stars = (topic.stars || []).filter((tg) => REAL_TEN_GODS.has(tg));
  const pillarHit = (topic.pillars || []).some((k) => ends.some((e) => e.key === k));
  if (!stars.length) return pillarHit;
  // ① 与：**柱命中**（本体挂在这个议题的宫位上）且**十神命中**（任一端落在议题星列里）。
  //    十神不限同一端——窄柱议题（出身只看年柱）若要求「年柱那一端的十神也在星列里」，
  //    本盘年柱坐伤官、星列是财/印/官，会直接筛成 0 条（实测过），比不过滤更糟。
  return pillarHit && ends.some((e) => stars.includes(e.tg));
}

/** 议题归属：这条关系「算哪些议题的事」（只做归属标注，不再据此删除关系）
 *  判据与 topicHits 同源（柱 ∩ 十神 / relationFocus 旁路 / 无真十神时豁免为柱）。 */
export function topicsOfRelation(rel) {
  return TOPIC_KEYS.filter((k) => topicHits(rel, TOPICS[k]));
}

/** 关系强度分档用的类型集：除了「克/暗合/伏吟/反吟/岁运并临」这类弱关系，都算有分量的关系 */
const STRONG_TYPES = new Set(['冲', '刑', '自刑', '害', '破', '三合', '三会', '半合', '半会', '拱合', '拱会', '六合', '五合']);

/**
 * 三档轻重（v9 口径：**不筛除，只分档**）：
 *   高＝命中引擎判据（P0：用神忌神／成局／冲日支月令／透干）；
 *   中＝没动判据，但是「有分量的关系」（冲刑害破合会）或 命中本次问的议题；
 *   低＝弱关系（单纯生克、暗合、伏吟反吟、岁运并临）且与本议题无关。
 * 要点：**高永远是 P0**——换议题不会把重点关系降级；换议题只会把「有分量但没动判据」的项在中/低之间挪。
 */
export function tierOf(rel, topicKeys) {
  if (rel.p0) return '高';
  const asked = topicKeys || [];
  // 只有「本次问到的议题」被命中才算相关；否则 kin/family 这种宽议题永远命中，会把低档吃空
  const hitAsked = asked.length > 0 && (rel.topics || []).some((k) => asked.includes(k));
  const strong = STRONG_TYPES.has(String(rel.type));
  return (strong || hitAsked) ? '中' : '低';
}

/** 议题过滤（旧口径，保留给历史调用）：现在不再删除任何关系，等价于恒等映射 */
export function filterByTopics(relations, keys) {
  const topics = (keys || []).map((k) => TOPICS[k]).filter(Boolean);
  if (!topics.length) return { visible: relations, applied: false, keys: [] };
  return { visible: relations, applied: true, keys: topics.map((t) => t.key) };
}

/**
 * 议题注记（**唯一实现**，对话层与报告层都只印这一份，杜绝两处措辞走散）。
 * v9 口径变了：**不再筛除任何关系**，议题只用来分档与标「侧重」。所以文案从
 * 「保留 x/y 条（含无筛除）」改成「不筛除，按高/中/低排列，本年侧重 X」——
 * 继续写「保留 x/y」会让读者以为被删过。
 */
export function topicFilterNote(tf) {
  const keys = (tf && tf.keys) || [];
  if (!tf || !tf.applied || !keys.length) return '';
  const tiers = tf.tiers ? `高${tf.tiers.高}/中${tf.tiers.中}/低${tf.tiers.低}` : '';
  const focus = Array.isArray(tf.focusTitles) && tf.focusTitles.length ? `｜本年侧重：${tf.focusTitles.join('、')}` : '';
  return `｜已按议题排序：${keys.join('/')}（不筛除，${tf.total} 条全留${tiers ? `；${tiers}` : ''}${focus}）`;
}

/** 健康议题：5 行脏腑类象，**每行**都带非诊断标注（决策 3「逐行」） */
export function organRowsOf(natal) {
  const built = buildOrganRows(natal);
  return {
    rows: built.rows.map((row) => ({ ...row, line: `${row.element}｜${row.gua}｜${row.state}｜${row.text}｜${row.tone}（${COPY.noDiagnosis}）` })),
    note: COPY.noDiagnosis,
  };
}

/** 议题命中统计（D11 修订：QC 复核发现「落点＝命中最多议题」退化成两值恒真）
 *
 *  实测（两盘 × 30 年）：落点只出现过「出身背景 18/19」「家庭状况 12/11」两种——
 *  因为每条关系都涉及年／月／日／时柱，主柱表越宽的议题（出身 1 柱、家庭 3 柱、六亲 4 柱）
 *  必然命中，窄柱议题（婚 1 柱日、工作 1 柱月）永远赢不了。故：
 *
 *  · 落点 → 改由**主关系（p0[0]）的果**给出（v7 §3.3「落点在项目返工与旧账重提」本就是具体事，
 *    不是议题名）；议题命中序只作留档（hitKeys），不再驱动文本。
 *  · 不在 → 按**问项序**取零命中议题前 2 个（v7 示例「不在财、不在婚」即此序）；
 *    表序（origin 起）会让「不在」恒为婚、健康，同样是死数据。
 *  两处都保持可复算：给 p0[] 与 TOPICS 即可重算，无隐藏状态。 */
export const ASK_ORDER = ['wealth', 'marriage', 'health', 'move', 'lawsuit', 'career', 'origin', 'family', 'kin'];

export function conclusionTopics(p0) {
  const counts = new Map();
  const hitKeys = [];
  for (const key of TOPIC_KEYS) {
    const n = (p0 || []).filter((r) => topicHits(r, TOPICS[key])).length;
    counts.set(key, n);
    if (n > 0) hitKeys.push(key);
  }
  hitKeys.sort((a, b) => counts.get(b) - counts.get(a) || TOPIC_KEYS.indexOf(a) - TOPIC_KEYS.indexOf(b));
  const excludeKeys = ASK_ORDER.filter((k) => counts.get(k) === 0).slice(0, 2);
  return { counts, hitKeys, excludeKeys };
}

/** 落点取词（D18 · 唯一实现，测试与报告都调这里，谁也别再自己切串）
 *
 *  规则：过程串按「、，,；;」切段，取**末段**（v7 §3.3：未戌相破「中断、返工」→「返工」；
 *  丑戌相刑「旧事重提」→「旧事重提」）；但末段若只是**气场状态**而非「事」，退一段再取。
 *
 *  起因（QC 实测 2 盘 × 30 年）：三合的过程是「多方并力，成势」、三会是「同类汇聚，气旺」，
 *  末段直接当落点会写出「落点：气旺」——30 年里 10 年出现状态词，其中「气旺」还分别落在
 *  大吉年与忌年，读者拿不到任何「事」。状态词只有这三个（气旺／成势／气成），词表里也只出现在
 *  合会三型的尾巴上，故只对这三种生效；「费劲」「内耗」等虽也偏状态，但退段后只剩单字
 *  （「压」「磨」），反而更不像话，故保留。 */
export const LANDING_STATE_WORDS = new Set(['气旺', '成势', '气成']);

export function landingTokenOf(process) {
  const segs = String(process || '').split(/[、，,；;]/).map((x) => x.trim()).filter(Boolean);
  while (segs.length > 1 && LANDING_STATE_WORDS.has(segs[segs.length - 1])) segs.pop();
  return segs.pop() || '';
}

/** 事类短名：产业短语太长，结论里只取前两个「/」段（「文书/电子/传媒…」→「文书/电子」） */
const shortWhat = (s) => {
  const head = String(s || '').split('（')[0].split('·')[0].split('的')[0];
  return head.split('/').filter(Boolean).slice(0, 2).join('/');
};

/** 单端 */
export function endOf(natal, key, stem, branch, opts = {}) {  const dayStem = natal.pillars.day.stem;
  const favorTG = opts.favorTG || new Set();
  const avoidTG = opts.avoidTG || new Set();
  const chengjuEls = opts.chengjuEls || [];
  const tg = tenGod(dayStem, stem);
  const hidden = (HIDDEN_STEMS[branch] || []).map((s, i) => {
    const hTg = tenGod(dayStem, s);
    let why = null;
    if (i === 0) why = '本气';
    else if (s === stem) why = '透干';
    else if (favorTG.has(hTg)) why = '用神';
    else if (avoidTG.has(hTg)) why = '忌神';
    else if (chengjuEls.includes(STEM_ELEMENT[s])) why = '成局';
    else if (opts.otherTenGod && hTg === opts.otherTenGod) why = '参与关系';
    return { stem: s, tenGod: hTg, element: STEM_ELEMENT[s], why, label: '藏' };
  }).filter((h) => h.why).slice(0, 3);

  return {
    key, label: LABEL[key] || key, gz: `${stem}${branch}`, stem, branch, tg, hidden,
    wuxing: GAN_ELEMENT[stem] || null, branchWuxing: BRANCH_ELEMENT[branch] || null,
    guaQi: GAN_GUA[stem] || null, guaBranchQi: ZHI_GUA[branch] || null, guaWei: ZHI_WEI[branch] || null,
    dirQi: BAGUA_CORE[GAN_GUA[stem]] ? BAGUA_CORE[GAN_GUA[stem]].postDirection : null,
    dirBranchQi: BAGUA_CORE[ZHI_GUA[branch]] ? BAGUA_CORE[ZHI_GUA[branch]].postDirection : null,
    dirWei: BAGUA_CORE[ZHI_WEI[branch]] ? BAGUA_CORE[ZHI_WEI[branch]].postDirection : null,
    qiWeiFen: !!(ZHI_GUA[branch] && ZHI_WEI[branch] && ZHI_GUA[branch] !== ZHI_WEI[branch]),
    shensha: ((natal.pillars[key] && natal.pillars[key].shenshaDetail) || []).map((s) => s.name).filter((n) => SHENSHA_OK.includes(n)),
  };
}

/** 应期月：值 → 冲 → 刑 → 合 */
export function yingqiMonths(branch, width = 2) {
  const out = [];
  const push = (b, why) => {
    const m = ZHI_MONTH[b];
    if (m && !out.some((x) => x.month === m)) out.push({ month: m, why, branch: b });
  };
  push(branch, '值');
  if (CHONG[branch]) push(CHONG[branch], '冲');
  if (XING[branch]) push(XING[branch], '刑');
  else if (XING_SELF.includes(branch)) push(branch, '刑');
  if (HE[branch]) push(HE[branch], '合');
  return out.slice(0, Math.max(1, Math.min(3, width)));
}

/** 一年上下文 */
export function yearContext(natal, year, natalArgs, opts = {}) {
  const width = opts.window === undefined ? 2 : Number(opts.window) || 2;
  // 紫微同向（B2-3）：一张盘只排一次（索引按 natal 缓存），逐年复用；算不出来即 0 分，不阻断取象
  const zwIdx = opts.ziweiIndex || ziweiIndexOf(natal, { ziwei: opts.ziwei });
  const rep = compute({ ...natalArgs, asOf: `${year}-06-01T12:00` });
  const ln = rep.liunian[0];
  if (!ln) return null;
  const [stem, branch] = [ln.ganzhi[0], ln.ganzhi[1]];
  const ys = (rep.frame && rep.frame.yongshen) || {};
  const favorTG = new Set(ys.favorTenGods || []);
  const avoidTG = new Set(ys.avoidTenGods || []);
  const favorEl = new Set(ys.favor || []);
  const avoidEl = new Set(ys.avoid || []);

  const dy = (natal.dayun.list || []).find((s) => `${year}-12-31` >= s.fromDate.slice(0, 10) && `${year}-01-01` < s.toDate.slice(0, 10))
    || (natal.dayun.list || [])[0];

  const ends = {
    dayun: endOf(natal, 'dayun', dy.ganzhi[0], dy.ganzhi[1], { favorTG, avoidTG }),
    liunian: endOf(natal, 'liunian', stem, branch, { favorTG, avoidTG }),
    ...Object.fromEntries(PILLARS.filter((k) => natal.pillars[k] && natal.pillars[k].stem)
      .map((k) => [k, endOf(natal, k, natal.pillars[k].stem, natal.pillars[k].branch, { favorTG, avoidTG })])),
  };

  const raw = [];
  for (const p of buildRelations({ dayun: { stem: dy.ganzhi[0], branch: dy.ganzhi[1] }, liunian: { stem, branch } }, ['dayun', 'liunian'], { withPairs: true }).pairs || []) {
    raw.push({ ...p, A: p.aKey === 'dayun' ? ends.dayun : ends.liunian, B: p.aKey === 'dayun' ? ends.liunian : ends.dayun });
  }
  for (const p of relationsWithLuck(natal.pillars, { key: 'liunian', stem, branch })) {
    const other = p.aKey === 'liunian' ? p.bKey : p.aKey;
    raw.push({ ...p, A: p.aKey === 'liunian' ? ends.liunian : ends[other], B: p.aKey === 'liunian' ? ends[other] : ends.liunian });
  }

  const seen = new Set();
  const relations = raw.filter((p) => p.A && p.B).filter((p) => {
    const k = `${p.type}|${p.A.key}|${p.B.key}|${p.text}`;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  }).map((p) => {
    const m = RELATION_MEANING[p.type] || { process: p.type, result: p.type };
    const members = p.members || [p.aKey, p.bKey];
    const isJu = JIE.has(p.type);
    const chengju = { is: isJu, kind: isJu ? [p.type] : [], members: isJu ? members : [] };
    const stemRelation = [p.A.stem, p.B.stem].every((s) => p.text.includes(s));
    const bothNatal = PILLARS.includes(p.A.key) && PILLARS.includes(p.B.key);
    const hitsPillar = p.type === '冲' && ['day', 'month'].some((k) => members.includes(k));

    // 受方：克 取文本 X克Y 的 Y 端；其余破坏类两端
    const victims = (p.type === '克' ? [p.B] : [p.A, p.B]).filter((e) => PILLARS.includes(e.key));
    const dynamicAttack = ['dayun', 'liunian'].includes(p.A.key) || ['dayun', 'liunian'].includes(p.B.key);
    const hurtFavor = DESTRUCTIVE.has(p.type) && victims.some((e) => favorTG.has(e.tg)
      && (['day', 'month'].includes(e.key) || ['冲', '刑', '自刑', '害', '破'].includes(p.type)));
    const quJi = DESTRUCTIVE.has(p.type) && dynamicAttack && victims.some((e) => avoidTG.has(e.tg));
    const juEl = isJu ? juElementOf(p.text) : null;
    const juYong = isJu && !!juEl && favorEl.has(juEl);
    const juJi = isJu && !!juEl && avoidEl.has(juEl) && ['day', 'month'].some((k) => members.includes(k));
    // 透干：岁运之干通根于「对方」地支之藏干（干透支藏，关系级属性）。
    // 三种废定义实测：bothNatal 恒 false(0)；干∈本命藏干 0.70(近恒真)；干∈本命天干按年恒同(0.52)。
    const dynEnd = ['dayun', 'liunian'].includes(p.A.key) ? p.A : (['dayun', 'liunian'].includes(p.B.key) ? p.B : null);
    const otherEnd = dynEnd === p.A ? p.B : p.A;
    const tou = !!dynEnd && !!otherEnd && (HIDDEN_STEMS[otherEnd.branch] || []).includes(dynEnd.stem);

    const reasons = [];
    if (hurtFavor || juYong || juJi) reasons.push('用神忌神');
    if (juYong || juJi) reasons.push('成局');
    if (hitsPillar) reasons.push('冲日支月令');
    if (tou) reasons.push('透干');

    const scoreParts = {
      yong: hurtFavor || quJi ? 2 : 0,
      chengju: juYong || juJi ? 2 : 0,
      hit: hitsPillar ? 3 : 0,
      tou: tou ? 2 : 0,
      type: TYPE_W[p.type] || 0,
      pos: ['year', 'hour'].some((k) => members.includes(k)) ? 1 : 0,
      ziwei: 0,
    };
    const score = Object.values(scoreParts).reduce((a, b) => a + b, 0);

    const same = p.A.tg === p.B.tg;
    const whoOf = (e) => `${shortRole(e.tg)}（${same ? sideOf(e) : ''}${e.label}${e.gz}·${BAGUA_CORE[e.guaQi] ? BAGUA_CORE[e.guaQi].name : ''}）`;

    const rel = {
      type: p.type, text: p.text,
      A: pickEnd(p.A), B: pickEnd(p.B), members, chengju,
      reasons, scoreParts, score, ziweiScore: 0, ziweiPending: false,
      // 判据留档（B2-2 童年筛查按这两项复算，不另写一份判定）
      hurtFavor, quJi,
      p0: reasons.length > 0,
      process: m.process, result: m.result,
      whatA: industryOf({ tenGod: p.A.tg, wuxing: p.A.wuxing, ganzhi: p.A.stem, gua: p.A.guaQi }).phrase,
      whatB: industryOf({ tenGod: p.B.tg, wuxing: p.B.wuxing, ganzhi: p.B.stem, gua: p.B.guaQi }).phrase,
      whoA: whoOf(p.A), whoB: whoOf(p.B),
      yingqi: yingqiMonths(p.B.branch || p.A.branch, width),
      shensha: [...new Set([...(p.A.shensha || []), ...(p.B.shensha || [])])].slice(0, 2),
      basis: ['R1', 'R2', 'R3'],
    };
    // 紫微只作排序第二键：不并入 score（规则分），也不进 reasons / 结论
    rel.ziweiScore = ziweiScoreOfRelation(rel, zwIdx);
    return rel;
  }).sort((a, b) => b.score - a.score || b.ziweiScore - a.ziweiScore
    || ganzhiOrder(a.B.gz) - ganzhiOrder(b.B.gz)
    || P0_TYPES.indexOf(a.type) - P0_TYPES.indexOf(b.type) || a.text.localeCompare(b.text, 'zh-Hans-CN'));

  // 回填藏干理由：参与关系／成局（关系建好之后才知道另一端与化神）
  for (const r of relations) {
    for (const [self, other] of [[r.A, r.B], [r.B, r.A]]) {
      for (const h of self.hidden) {
        if (h.why === '参与关系' || h.why === '成局') continue;
        if (h.tenGod === other.tg) h.why = '参与关系';
        else if (r.chengju.is && h.element === juElementOf(r.text)) h.why = '成局';
      }
    }
  }

  const cap = Math.min(P0_CAP, Math.max(1, Math.ceil(relations.length * P0_SHARE)));
  const candidates = relations.filter((r) => r.reasons.length > 0);
  const p0 = candidates.slice(0, cap);
  let fallback = false;
  if (!p0.length && relations.length) {
    p0.push(relations[0]);
    fallback = true;
  }
  for (const r of relations) r.p0 = p0.includes(r);
  if (fallback) relations[0].fallback = true;
  // v9 口径：**不筛除**，全部关系保留；只按「引擎判据 × 议题归属」分 高/中/低 三档并排序
  for (const r of relations) {
    if (!r.topics) r.topics = topicsOfRelation(r);
    r.tier = tierOf(r, opts.topics);
  }
  const visible = relations;
  const p1 = visible.filter((r) => !p0.includes(r));
  // D12：P2＝单纯生克（克但无任何判据）→ 只计数；命中的克属 P1/P0，照常展开
  const p2Count = p1.filter((r) => r.type === '克' && (!r.reasons || r.reasons.length === 0)).length;
  const main = p0[0] || visible[0] || null;
  const ratingNow = (ln.luck && ln.luck.tier) || '—';

  const when = main ? {
    dayunGz: dy.ganzhi, dayunAges: [dy.startAge, dy.startAge + 10], liunianGz: ln.ganzhi,
    yingqiMonths: main.yingqi,
    text: `${dy.ganzhi}运（${dy.startAge}–${dy.startAge + 10} 岁）· ${ln.ganzhi} 年 · 应期月：${main.yingqi.map((x) => `农历${x.month}月(${x.why})`).join('、') || '未取'}`,
  } : { dayunGz: dy.ganzhi, dayunAges: [dy.startAge, dy.startAge + 10], liunianGz: ln.ganzhi, yingqiMonths: [], text: `${dy.ganzhi}运 · ${ln.ganzhi} 年` };

  const where = main ? {
    weiGua: main.B.guaWei, weiDir: main.B.guaWei ? BAGUA_CORE[main.B.guaWei].postDirection : null,
    qiGua: main.B.guaQi, qiDir: main.B.guaQi ? BAGUA_CORE[main.B.guaQi].postDirection : null,
    qiWeiFen: !!(main.B.guaWei && main.B.guaQi && main.B.guaWei !== main.B.guaQi),
    scene: SCENE_OF_GUA[main.B.guaWei] || null,
    composite: { pillar: main.B.label, tenGod: main.B.tg, ganzhi: main.B.gz, wuxing: main.B.wuxing, gua: main.B.guaQi ? BAGUA_CORE[main.B.guaQi].name : null },
    text: `${SCENE_OF_GUA[main.B.guaWei] || ''}｜位卦 ${main.B.guaWei ? BAGUA_CORE[main.B.guaWei].postDirection : ''}｜气卦 ${main.B.guaQi ? BAGUA_CORE[main.B.guaQi].postDirection : ''}${main.B.guaWei !== main.B.guaQi ? '（气位分）' : ''}${compositeText({ pillar: main.B.label, tenGod: main.B.tg, ganzhi: main.B.gz, wuxing: main.B.wuxing, gua: main.B.guaQi ? BAGUA_CORE[main.B.guaQi].name : null })}`,
  } : { weiGua: null, weiDir: null, qiGua: null, qiDir: null, qiWeiFen: false, scene: null, composite: null, text: '未能定位' };

  // 结论（D16）：评级原样 + 象（P0 两端事类）+ 落点（前两条 P0 关系的**具体过程**）+ 不在，尾注永远在末尾。
  // 为什么不再印「法」：v7 §3.3 示例的结论是「评级大忌；象为…相破相刑，落点在**项目返工与旧账重提**，不在财、不在婚」
  // ——「返工」「旧账重提」都是关系块里的**过程**（未戌相破→中断、返工；丑戌相刑→旧事重提），
  // 没有「法」这一段。早前把落点写成五档的「果」（补一遍即可）读起来是建议、不是落点，
  // 且与「法」同源同档造成重复；此处按示例对齐：落点取过程末段，法不再进结论（关系块里逐条已有过程/果）。
  const focus = conclusionTopics(p0);
  const wa = main ? shortWhat(main.whatA) : '';
  const wb = main ? shortWhat(main.whatB) : '';
  const xiang = wa && wb ? (wa === wb ? wa : `${wa} ↔ ${wb}`) : (wa || wb);
  const parts = [`评级 ${ratingNow}`];
  if (xiang) parts.push(`象：${xiang}`);
  // 落点＝前两条 P0 关系「过程」的末段（「中断、返工」→「返工」；「磨、内耗、官非」→「官非」），
  // 去重后最多两段；状态词退段（见 landingTokenOf，避免写出「落点：气旺」）。词表内取值，不现编。
  const landingTokens = [];
  for (const rel of p0.slice(0, 2)) {
    const seg = landingTokenOf(rel.process);
    if (seg && !landingTokens.includes(seg)) landingTokens.push(seg);
  }
  const landing = landingTokens.join('、') || (main ? String(main.process || main.result || '') : '');
  if (landing) parts.push(`落点：${landing}`);
  if (focus.excludeKeys.length) parts.push(`不在：${focus.excludeKeys.map((k) => TOPICS[k].title).join('、')}`);
  // 分隔用「；」不用「｜」：总览行与 P0 块都以「｜」切列，结论里再出现会破坏列数
  const overflowNote = p1.length ? `（另有 ${p1.length} 条未展开）` : '';
  const budget = 80 - overflowNote.length;
  // 截断优先级：先缩「象」，最后才切整行——落点／不在／尾注永不牺牲
  const joinParts = (arr) => (main ? `${arr.join('；')}。` : `本年未见刑冲合害；评级 ${ratingNow}。`);
  let kept = parts.slice();
  let base = joinParts(kept);
  if (base.length > budget) {
    kept = kept.map((s) => (s.startsWith('象：') ? `象：${xiang.slice(0, 8)}` : s));
    base = joinParts(kept);
  }
  if (base.length > budget) {
    kept = kept.map((s) => (s.startsWith('象：') ? `象：${xiang.slice(0, 4)}` : s));
    base = joinParts(kept);
  }
  // 尾注必须留在末尾且不被截断：仍超额时才按预算截主体，再追加尾注
  const head = base.length > budget ? `${base.slice(0, Math.max(20, budget - 1))}…` : base;
  const conclusion = head + overflowNote;

  // 岁运并临／伏吟／反吟：原样取自引擎（童年筛查第②条要用，不重算）
  const signals = ((ln.suiyun && ln.suiyun.signals) || [])
    .map((s) => ({ type: s.type, text: s.detail || s.type, target: s.target || '' }));

  return {
    year, gz: ln.ganzhi, rating: ratingNow,
    dayun: { step: dy.step, gz: dy.ganzhi, ages: [dy.startAge, dy.startAge + 10], rating: (dy.luck && dy.luck.tier) || null },
    ends, relations, visible, p0, p1, p2Count, fallback,
    candidateCount: candidates.length,
    // D11：结论里的落点／排除单列，便于断言与报告复用（不让测试去切字符串）
    // 落点＝主关系（p0[0]）的果；议题命中序仅留档，不驱动文本（见 conclusionTopics 注释）
    conclusionLanding: landing,
    conclusionLandingType: main ? main.type : null,
    conclusionLandingText: main ? main.text : null,
    conclusionFocus: focus.hitKeys.length ? TOPICS[focus.hitKeys[0]].title : null,
    conclusionFocusKeys: focus.hitKeys,
    conclusionExclude: focus.excludeKeys.map((k) => TOPICS[k].title),
    conclusionExcludeKeys: focus.excludeKeys,
    topicFilter: {
      applied: (opts.topics || []).length > 0,
      keys: (opts.topics || []).slice(),
      total: relations.length,
      // v9：不筛除 → kept 恒等于 total；保留字段只为兼容旧断言与报告措辞
      kept: relations.length,
      keptP0: p0.length,
      noop: false,
    },
    // v9 分档：全部关系按 高/中/低 排列前的原始归属，供渲染与断言直接读
    tiers: {
      高: relations.filter((r) => r.tier === '高').length,
      中: relations.filter((r) => r.tier === '中').length,
      低: relations.filter((r) => r.tier === '低').length,
    },
    // 本年「侧重哪些方面」：**只统计本次问到的议题**（没问就不推断，免得自己加戏），按高/中档命中数排，最多 2 个
    focusTopics: (() => {
      const asked = opts.topics || [];
      if (!asked.length) return [];
      const cnt = new Map();
      for (const r of relations) {
        if (r.tier === '低') continue;
        for (const k of r.topics || []) if (asked.includes(k)) cnt.set(k, (cnt.get(k) || 0) + 1);
      }
      return [...cnt.entries()]
        .sort((a, b) => b[1] - a[1] || TOPIC_KEYS.indexOf(a[0]) - TOPIC_KEYS.indexOf(b[0]))
        .slice(0, 2)
        .map(([k, n]) => ({ key: k, title: TOPICS[k].title, count: n }));
    })(),
    organs: (opts.topics || []).includes('health') ? organRowsOf(natal) : null,
    signals,
    columns: main ? { who: `${main.whoA} ↔ ${main.whoB}`, what: `${main.whatA} ↔ ${main.whatB}`, when, where }
      : { who: '未能定位', what: '未能定位', when, where },
    conclusion, basis: ['R1 气卦', 'R2 位卦', 'R3 关系'],
  };
}

function pickEnd(e) {
  return {
    key: e.key, label: e.label, gz: e.gz, stem: e.stem, branch: e.branch, tg: e.tg,
    hidden: e.hidden, wuxing: e.wuxing, branchWuxing: e.branchWuxing,
    guaQi: e.guaQi, guaBranchQi: e.guaBranchQi, guaWei: e.guaWei,
    dirQi: e.dirQi, dirBranchQi: e.dirBranchQi, dirWei: e.dirWei,
    qiWeiFen: e.qiWeiFen, shensha: e.shensha,
  };
}

/** 大运总述 */
export function buildDayunSections(natal, opts = {}) {
  const ys = (natal.frame && natal.frame.yongshen) || {};
  const tiaohou = ys.tiaohou && ys.tiaohou.label ? ys.tiaohou.label : '';
  // 非关系项：紫微只注「同向」，不改 theme / rating / keyRelations，也不参与排序（B2-3 决策 13）
  const zwIdx = opts.ziweiIndex || ziweiIndexOf(natal, { ziwei: opts.ziwei });
  return (natal.dayun.list || []).map((s) => {
    const tg = tenGod(natal.pillars.day.stem, s.ganzhi[0]);
    const guaQi = GAN_GUA[s.ganzhi[0]];
    const guaBranchQi = ZHI_GUA[s.ganzhi[1]];
    const guaWei = ZHI_WEI[s.ganzhi[1]];
    const keys = [...PILLARS.filter((k) => natal.pillars[k] && natal.pillars[k].stem), 'dayun'];
    const raw = (buildRelations({ ...natal.pillars, dayun: { stem: s.ganzhi[0], branch: s.ganzhi[1] } }, keys, { withPairs: true }).pairs || [])
      .filter((p) => p.aKey === 'dayun' || p.bKey === 'dayun' || (p.members || []).includes('dayun'));
    const seen = new Set();
    const keyRelations = raw.filter((p) => JIE.has(p.type)
      || (p.type === '冲' && (p.members || []).some((k) => k === 'day' || k === 'month')))
      .map((p) => p.text).filter((t) => (seen.has(t) ? false : (seen.add(t), true))).slice(0, 3);
    return {
      step: s.step, gz: s.ganzhi, ages: [s.startAge, s.startAge + 10], rating: (s.luck && s.luck.tier) || null,
      tg, guaQi, guaBranchQi, guaWei,
      stemGua: guaQi, branchGua: guaBranchQi,   // 计划结构名（v7 §3.3「卦：戊艮/申乾」= 干卦/支气卦）
      theme: `${tg}运｜${BAGUA_CORE[guaQi] ? BAGUA_CORE[guaQi].name : ''}/${BAGUA_CORE[guaBranchQi] ? BAGUA_CORE[guaBranchQi].name : ''}｜位${BAGUA_CORE[guaWei] ? BAGUA_CORE[guaWei].name : ''}${tiaohou ? `｜调候${tiaohou}` : ''}`,
      hint: (ys.favor || []).length ? `喜${(ys.favor || []).join('/')}，忌${(ys.avoid || []).join('/')}` : '',
      keyRelations, basis: ['R1', 'R2', 'R3'],
      ziweiTone: toneOfPalace(zwIdx, '命宫', s.ganzhi[1], '大运命宫'),
    };
  });
}

/** 考运块 */
/** 该年关系是否「伤印」：印星被冲/刑/克/害/破（考运三问第③条的唯一实现）
 *  B2-1 学历与年度 examBlock 必须同源，禁止两处各判一次 */
export function shangYinOf(relations) {
  const yinTg = new Set(['正印', '偏印']);
  return ((relations || [])).some((r) => ['冲', '刑', '克', '害', '破'].includes(r.type) && (yinTg.has(r.A.tg) || yinTg.has(r.B.tg)));
}

export function examBlock(natal, year) {
  // 哪一年是中考/高考只在 school-year.js 判一次——以前这里和 bagua-profile 各写一份
  // 「出生年 +15/+18」，改一处不改另一处就会出现「学历段说有、考运块找不到」。
  const stage = stageOfExamYear(natal, year);
  if (!stage) return null;
  const has = (tg) => PILLARS.filter((k) => natal.pillars[k]).some((k) => natal.pillars[k].stemTenGod === tg);
  const yinTou = has('正印') || has('偏印');
  const wenchang = ((natal.pillars.month && natal.pillars.month.shenshaDetail) || []).some((s) => s.name === '文昌贵人');
  const c = yearContext(natal, year, natalInputArgs(natal));
  const shangYin = shangYinOf(c && c.relations);
  return {
    stage, year,
    questions: { yinTou, wenchang, shangYin },
    evidence: [yinTou ? '印星透干' : '印星不透', wenchang ? '文昌在月' : '文昌不在月', shangYin ? '印被冲克（伤印）' : '印未受伤'],
  };
}

function natalInputArgs(natal) {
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

/** 决策 21：地栏「方位之外还要输出十神/干支/四柱/五行/八卦合成结果」。
 *  取关系另一端（流年／大运）的 composite，形如「流年戊戌·偏财·土·艮」。
 *  此前只有 payload.where.composite 有数据、text 里没有，等于用户看不到——故在文本层补齐。 */
function compositeText(c) {
  if (!c) return '';
  const pillarGz = c.pillar && c.ganzhi ? `${c.pillar}${c.ganzhi}` : (c.ganzhi || c.pillar || '');
  const parts = [pillarGz, c.tenGod, c.wuxing, c.gua].filter(Boolean);
  return parts.length ? `｜合成：${parts.join('·')}` : '';
}

/** 单条关系的「地」：两端位卦＋气卦＋场所＋五维合成（v7 §3.3 ③ 地栏，示例为「东北（艮）＋西北（乾）」两端并列）
 *  自包含实现：不依赖 yearContext 内联的 columns.where，也不依赖任何外部 helper */
function whereOfRelation(r) {
  const guaName = (g) => (g && BAGUA_CORE[g] ? (BAGUA_CORE[g].name || g) : '');
  const side = (e) => {
    const weiGua = e.guaWei || null;
    const qiGua = e.guaQi || null;
    return {
      weiGua, weiDir: weiGua ? BAGUA_CORE[weiGua].postDirection : null,
      qiGua, qiDir: qiGua ? BAGUA_CORE[qiGua].postDirection : null,
      qiWeiFen: !!(weiGua && qiGua && weiGua !== qiGua),
      scene: SCENE_OF_GUA[weiGua] || null,
      composite: { pillar: e.label, tenGod: e.tg, ganzhi: e.gz, wuxing: e.wuxing, gua: guaName(qiGua) || null },
    };
  };
  const a = side(r.A); const b = side(r.B);
  const qiShow = b.qiGua ? b : a;
  return {
    weiGua: b.weiGua || a.weiGua, weiDir: b.weiDir || a.weiDir,
    qiGua: qiShow.qiGua, qiDir: qiShow.qiDir,
    weiGuaA: a.weiGua, weiGuaB: b.weiGua,
    qiWeiFen: !!(a.qiWeiFen || b.qiWeiFen),
    scene: b.scene || a.scene || null,
    composite: b.composite,
    text: `位卦：${a.weiDir || '—'}（${guaName(a.weiGua) || '—'}）＋${b.weiDir || '—'}（${guaName(b.weiGua) || '—'}）｜气卦：${qiShow.qiDir || '—'}（${guaName(qiShow.qiGua) || '—'}）｜场所：${b.scene || a.scene || '—'}${compositeText(b.composite)}`,
  };
}

/** 单年卡：lite 只出「高」档（P0）；full 出全部三档（高→中→低），单纯生克仍只计数 */
export function buildYearCard(natal, year, natalArgs, opts = {}) {
  const ctx = yearContext(natal, year, natalArgs, opts);
  if (!ctx) return null;
  const level = opts.level === 'full' ? 'full' : 'lite';
  const p2Only = (r) => r.type === '克' && (!r.reasons || r.reasons.length === 0);
  const TIER_ORDER = { 高: 0, 中: 1, 低: 2 };
  // 不删任何关系：三档全留，只按「高→中→低」排；档内沿用引擎排序（分→紫微→干支序→类型）
  const all = [...ctx.p0, ...ctx.p1]
    .filter((r) => (level === 'full' ? !p2Only(r) : r.tier === '高' && !r.fallback))
    .sort((a, b) => (TIER_ORDER[a.tier] - TIER_ORDER[b.tier]) || (b.score - a.score));
  const blocks = all.map((r) => ({
    relation: r.text, who: `${r.whoA} ↔ ${r.whoB}`, what: `${r.whatA} ↔ ${r.whatB}`,
    process: r.process, result: r.result, yingqi: r.yingqi, shensha: r.shensha,
    where: whereOfRelation(r),
    score: r.score, scoreParts: r.scoreParts, reasons: r.reasons, basis: r.basis,
    tier: r.tier, topics: (r.topics || []).map((k) => TOPICS[k].title),
  }));
  return {
    year: ctx.year, gz: ctx.gz, rating: ctx.rating, level, dayun: ctx.dayun,
    columns: ctx.columns, blocks, conclusion: ctx.conclusion, basis: ctx.basis,
    // D11 单列字段透传到卡片：报告/断言直接读，不去切字符串（交办卡 §二 第 7 条）
    conclusionLanding: ctx.conclusionLanding,
    conclusionLandingType: ctx.conclusionLandingType,
    conclusionLandingText: ctx.conclusionLandingText,
    conclusionFocus: ctx.conclusionFocus,
    conclusionFocusKeys: ctx.conclusionFocusKeys,
    conclusionExclude: ctx.conclusionExclude,
    conclusionExcludeKeys: ctx.conclusionExcludeKeys,
    p0Relations: ctx.p0.map((r) => r.text).slice(0, 3),
    p0Count: ctx.p0.length, p1Count: ctx.p1.length, p2Count: ctx.p2Count,
    candidateCount: ctx.candidateCount, fallback: ctx.fallback,
    topicFilter: ctx.topicFilter,
    tiers: ctx.tiers,
    focusTopics: ctx.focusTopics,
    organs: ctx.organs,
    examBlock: examBlock(natal, year),
  };
}

/** 年度序列：auto（中考年起）/ past（出生年起）/ YYYY-YYYY */
export function buildYears(natal, natalArgs, opts = {}) {
  const level = opts.level === 'full' ? 'full' : 'lite';
  const window = opts.window === undefined ? 2 : Number(opts.window) || 2;
  const topics = Array.isArray(opts.topics) ? opts.topics : [];
  const mode = opts.years === undefined ? 'auto' : opts.years;
  const birth = natal.input && natal.input.civil ? natal.input.civil.year : null;
  const now = Number(opts.nowYear) || (birth ? birth + 40 : 2026);
  let from; let to = now;
  if (typeof mode === 'string' && /^\d{4}-\d{4}$/.test(mode)) {
    const [a, b] = mode.split('-').map(Number);
    from = a; to = b;
  } else if (mode === 'past') {
    from = birth;
  } else {
    // 默认从「中考年」开始列往年——与学历段同一个函数，不另写「出生年 + 15」
    from = birth ? (examYearOf(natal, 'middle') || now - 10) : now - 10;
  }
  if (!from || from > to) from = to;
  // 跨度上限：只留最近的 BAGUA_YEARS_MAX 年，起点记进 clipped（渲染层据此写明「早于哪年未列」），不悄悄截断
  const clippedFrom = to - from + 1 > BAGUA_YEARS_MAX ? from : null;
  if (clippedFrom !== null) from = to - BAGUA_YEARS_MAX + 1;
  const items = [];
  const tierSum = { 高: 0, 中: 0, 低: 0 };
  let total = 0;
  for (let y = from; y <= to; y += 1) {
    const card = buildYearCard(natal, y, natalArgs, { level, window, topics });
    if (card) {
      items.push(card);
      for (const k of Object.keys(tierSum)) tierSum[k] += (card.tiers && card.tiers[k]) || 0;
      total += card.topicFilter ? card.topicFilter.total : 0;
    }
  }
  // 全区间「侧重」：把各年 focusTopics 累加，取前 2（问什么就看什么，没问就不写）
  const focusSum = new Map();
  for (const it of items) for (const f of it.focusTopics || []) focusSum.set(f.key, (focusSum.get(f.key) || 0) + f.count);
  const focusTitles = [...focusSum.entries()]
    .sort((a, b) => b[1] - a[1] || TOPIC_KEYS.indexOf(a[0]) - TOPIC_KEYS.indexOf(b[0]))
    .slice(0, 2)
    .map(([k]) => TOPICS[k].title);
  const summaryFilter = {
    applied: topics.length > 0, keys: topics, kept: total, total,
    noop: false,
    tiers: tierSum,
    focusTitles,
    note: '',
  };
  summaryFilter.note = topicFilterNote(summaryFilter);
  return {
    mode: String(mode), from, to, window, level, items,
    topics,
    topicFilter: summaryFilter,
    tiers: tierSum,
    focusTopics: focusTitles,
    ...(clippedFrom !== null ? { clipped: { from: clippedFrom, max: BAGUA_YEARS_MAX } } : {}),
  };
}

export { PILLARS, LABEL, ZHI_MONTH, P0_CAP, P0_TYPES, P0_SHARE, WHY_ENUM, TYPE_W, TONE, TONE_KEYS };