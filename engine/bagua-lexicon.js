// 取象词表（Host-only）：四维行业、人物、场景、物件、脏腑。
//
// 设计原则（见 v5 方案 §4）：
//   十神＝职能，五行＝材质，干支＝具体物件，八卦＝场所场景；
//   四维合成一句行业短语，缺维必须写明「以 X 代 Y」，相克必须降档。
// 这里只放「有界、可审查」的词表；白话解释与提示语集中在 COPY，便于统一润色。
// 本文件不被任何 client 分块引用，只由根 index.js（Host 侧）import。

import { BAGUA_CORE, GUA_ORDER, guaKey } from './bagua-core.js';
import { MOUNTAINS_24 } from './fengshui.js';

/** 十干 → 气卦（五行法）：同五行两卦按阴阳取；火、水各只一卦 */
export const GAN_GUA = {
  甲: 'zhen', 乙: 'xun',
  丙: 'li', 丁: 'li',
  戊: 'gen', 己: 'kun',
  庚: 'qian', 辛: 'dui',
  壬: 'kan', 癸: 'kan',
};

/** 十二支 → 气卦（五行法）：金木土按阴阳分两卦，火水单卦 */
export const ZHI_GUA = {
  子: 'kan', 丑: 'kun', 寅: 'zhen', 卯: 'xun',
  辰: 'gen', 巳: 'li', 午: 'li', 未: 'kun',
  申: 'qian', 酉: 'dui', 戌: 'gen', 亥: 'kan',
};

/**
 * 十二支 → 位卦（24 山法）：直接由 fengshui.MOUNTAINS_24 派生，保证只有一份方位表。
 * 与气卦有 6 处不一致（寅辰巳申戌亥）——那是「气位分」，输出里并列，不合并。
 */
export const ZHI_WEI = (() => {
  const out = {};
  for (const row of MOUNTAINS_24) {
    if (Object.prototype.hasOwnProperty.call(ZHI_GUA, row.m)) {
      const key = guaKey(row.gua);
      if (key) out[row.m] = key;
    }
  }
  return out;
})();

/** 五行 → 脏腑/官窍/情志（《素问·阴阳应象大论》一线；只作传统类象，非诊断） */
export const WUXING_ZANGFU = {
  木: { zang: '肝', fu: '胆', qiao: '目/筋/爪', zhi: '怒' },
  火: { zang: '心', fu: '小肠', qiao: '舌/脉/面', zhi: '喜' },
  土: { zang: '脾', fu: '胃', qiao: '口/肉/唇', zhi: '思' },
  金: { zang: '肺', fu: '大肠', qiao: '鼻/皮毛', zhi: '悲' },
  水: { zang: '肾', fu: '膀胱', qiao: '耳/骨/发', zhi: '恐' },
};

/** 五行 → 材质/行业能量 */
export const WUXING_MATERIAL = {
  金: '金属/机械/金融',
  木: '木竹/教育/医药',
  水: '液体/流动/贸易',
  火: '能源/电子/光热',
  土: '土地/建筑/仓储',
};

/** 十神 → 职能（行业短语里的「做什么」） */
export const SHISHEN_ROLE = {
  正官: '管理/合规',
  七杀: '执行/对抗/高压',
  正财: '经营/稳定交易',
  偏财: '经营/投机',
  正印: '文书/资质/教育',
  偏印: '研究/冷门技艺',
  食神: '作品/服务',
  伤官: '技艺/表达',
  比肩: '协作/同辈竞争',
  劫财: '竞争/拆解',
};

/** 十神 → 人物称谓（具体到关系，不写「贵人」这类空词） */
export const PERSON_OF = {
  正官: '直接上级/规则制定方（女命另作夫星）',
  七杀: '压力型上司/竞争者/执法方',
  正财: '固定收入来源/固定客户（男命另作妻星）',
  偏财: '副业客户/临时合作方/父亲',
  正印: '长辈/资质授予方/庇护者',
  偏印: '冷门师傅/研究员',
  食神: '作品/下属/口福来源（女命另作子女星）',
  伤官: '技艺一方/挑战权威的晚辈（女命另作子女星）',
  比肩: '同辈/同事/合伙人',
  劫财: '竞争者/拆伙方',
};

/** 八卦 → 场所与场景（行业短语里的「在哪、什么形态」） */
export const SCENE_OF_GUA = {
  qian: '总部/大机构/银行/高处',
  dui: '门店/餐饮/谈判/美发美容/电销',
  li: '文书/电子/传媒/明亮处',
  zhen: '交通/开工/运动场/搭建施工',
  xun: '渠道/纺织/通信',
  kan: '水务/夜场/贸易',
  gen: '地产/仓储/停业/门阙',
  kun: '农业/零售/后勤',
};

/** 干与支 → 具体物件（行业短语里的「碰什么」） */
export const GANZHI_OBJECT = {
  甲: '木材/新创', 乙: '苗木/织物',
  丙: '电/光/热', 丁: '灯火/精细电子',
  戊: '土建/山场', 己: '湿土/仓储/旧物',
  庚: '机械/车辆/刀具', 辛: '五金/珠宝/精密',
  壬: '水/物流/夜', 癸: '雨/液体/冷',
  子: '水/夜/流通', 丑: '湿土/冻库/旧物',
  寅: '木材/道路/新创', 卯: '苗木/织物/门市',
  辰: '水库/仓储/湿地', 巳: '火/电子/热加工',
  午: '光/电/传媒', 未: '燥土/田园/仓库',
  申: '金属/车辆/机械', 酉: '五金/珠宝/精密',
  戌: '燥土/窑炉/旧物', 亥: '水/远行/液体',
};

/** 五行生克（取象层自用；与 meihua 的同一套关系，测试里以行为对齐，不另立判定） */
export const WUXING_SHENG = { 木: '火', 火: '土', 土: '金', 金: '水', 水: '木' };
export const WUXING_KE = { 木: '土', 土: '水', 水: '火', 火: '金', 金: '木' };

/** 文案（plugin 级，集中一处便于润色与 lint） */
export const COPY = {
  noDiagnosis: '传统类象，非医学诊断',
  notJudgement: '本层为取象增益，不改旺衰、格局、用神与吉凶判定',
  missingDim: (dim, alt) => `缺${dim}，以${alt}代之`,
  clashScene: '场景与材质相克，取象偏弱',
  sameScene: '场景与材质同源，取象偏强',
};

const DIM_LABEL = { role: '十神职能', material: '五行材质', scene: '卦之场景', thing: '干支物件' };

/**
 * 四维合成行业短语。
 * @param {{tenGod?:string, wuxing?:string, ganzhi?:string, gua?:string}} input
 * @returns {{phrase:string, parts:object, missing:string[], strength:'强'|'中'|'弱', notes:string[]}}
 */
export function industryOf(input = {}) {
  const tenGod = input.tenGod || null;
  const ganZhi = input.ganzhi || null;
  const gua = guaKey(input.gua) || null;
  // 五行缺省时由干支本气推（干优先），仍缺则记为缺维，不猜
  let wuxing = input.wuxing || null;
  if (!wuxing && ganZhi && ganZhi.length >= 1) {
    wuxing = GAN_ELEMENT[ganZhi[0]] || null;
  }

  const parts = {
    role: tenGod ? (SHISHEN_ROLE[tenGod] || null) : null,
    material: wuxing ? (WUXING_MATERIAL[wuxing] || null) : null,
    scene: gua ? (SCENE_OF_GUA[gua] || null) : null,
    thing: ganZhi ? (GANZHI_OBJECT[ganZhi] || GANZHI_OBJECT[ganZhi[ganZhi.length - 1]] || GANZHI_OBJECT[ganZhi[0]] || null) : null,
  };

  const missing = Object.keys(parts).filter((k) => !parts[k]);

  const notes = [];
  let strength = '中';
  if (gua && wuxing) {
    const guaEl = BAGUA_CORE[gua].wuxing;
    if (guaEl === wuxing) {
      strength = '强';
      notes.push(COPY.sameScene);
    } else if (WUXING_KE[guaEl] === wuxing || WUXING_KE[wuxing] === guaEl) {
      strength = '弱';
      notes.push(COPY.clashScene);
    }
  }
  for (const k of missing) {
    const alt = k === 'role' ? '五行材质' : k === 'material' ? '十神职能' : k === 'scene' ? '五行材质' : '卦之场景';
    notes.push(COPY.missingDim(DIM_LABEL[k], alt));
  }

  const head = [parts.scene, parts.material].filter(Boolean).join('的');
  const tail = parts.role ? `${parts.role}岗` : '';
  const core = [head, tail].filter(Boolean).join('·');
  const phrase = parts.thing ? `${core || '未定位'}（${parts.thing}）` : (core || '未定位');

  return { phrase, parts, missing, strength, notes };
}

/** 由十神与干支取五行（干优先；支按本气），供 industryOf 的外部调用省一次推导 */
export const ZHI_ELEMENT = { 子: '水', 丑: '土', 寅: '木', 卯: '木', 辰: '土', 巳: '火', 午: '火', 未: '土', 申: '金', 酉: '金', 戌: '土', 亥: '水' };
export const GAN_ELEMENT = { 甲: '木', 乙: '木', 丙: '火', 丁: '火', 戊: '土', 己: '土', 庚: '金', 辛: '金', 壬: '水', 癸: '水' };

export { GUA_ORDER };
