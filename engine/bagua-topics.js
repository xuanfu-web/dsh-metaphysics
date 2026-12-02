// 议题表（Host-only）：九类内置议题 + 五步扩展法。
//
// 议题不是分类标签，而是「选哪根柱、看哪个十神、哪些关系算数、可用哪枚神煞」的一组参数。
// 同一个「冲」在事业是调岗、在婚是聚散、在迁移是动身、在诉讼是对抗——解释权归议题。
//
// 神煞白名单只有四枚：桃花 / 羊刃 / 驿马 / 华盖（诉讼不取，四枚里没有官非类）。
// 新增议题按五步法填表即可：找宫位 → 找十神 → 找卦 → 找关系 → 找神煞。

export const TOPIC_KEYS = ['origin', 'family', 'career', 'wealth', 'marriage', 'health', 'move', 'lawsuit', 'kin'];

export const TOPICS = {
  origin: {
    key: 'origin', title: '出身背景',
    pillars: ['year'], support: ['month'],
    stars: ['偏财', '正印', '正官'],
    relationFocus: ['年-月'],
    shensha: ['华盖'],
    focus: '家境层次、祖上方位、家族行业',
  },
  family: {
    key: 'family', title: '家庭状况',
    pillars: ['month', 'day', 'hour'], support: ['year'],
    stars: ['偏财', '正印', '正财', '正官', '比肩', '劫财', '食神', '伤官'],
    relationFocus: ['月-日', '日-时'],
    shensha: ['桃花', '羊刃'],
    focus: '各宫人物与卦象角色',
  },
  career: {
    key: 'career', title: '工作事业',
    pillars: ['month'], support: ['year', 'day', 'hour'],
    stars: ['正官', '七杀', '正印', '食神', '伤官'],
    relationFocus: ['月-年', '月-日', '大运官杀'],
    shensha: ['驿马', '华盖'],
    focus: '行业、岗位性质、场所',
  },
  wealth: {
    key: 'wealth',
    resultOrder: ['冲', '六合', '三合', '半合', '三会', '半会', '刑', '害', '破', '克'], title: '财',
    pillars: ['month', 'day'], support: ['year', 'hour'],
    stars: ['正财', '偏财', '食神', '伤官', '比肩', '劫财'],
    relationFocus: ['财被冲合', '比劫夺财', '财入库'],
    shensha: ['羊刃'],
    focus: '收入结构、财源行业、库',
  },
  marriage: {
    key: 'marriage',
    resultOrder: ['六合', '五合', '冲', '刑', '三合', '半合', '克'], title: '婚',
    pillars: ['day'], support: ['month', 'hour'],
    stars: ['正财', '正官', '桃花'],
    relationFocus: ['日支合冲刑害', '配偶星被合'],
    shensha: ['桃花', '羊刃'],
    focus: '对象取象（人/行业/方位）',
  },
  health: {
    key: 'health', title: '健康',
    pillars: ['day'], support: ['year', 'month', 'hour'],
    stars: ['五行偏枯'],
    relationFocus: ['冲刑', '羊刃'],
    shensha: ['羊刃'],
    focus: '五行—脏腑—官窍（非诊断）',
  },
  move: {
    key: 'move',
    resultOrder: ['冲', '六合', '三合', '半合', '刑', '害', '破', '克'], title: '迁移',
    pillars: ['year', 'hour'], support: ['month', 'day'],
    stars: ['驿马'],
    relationFocus: ['驿马被冲', '驿马被合'],
    shensha: ['驿马'],
    focus: '方位（24 山）、迁往何处',
  },
  lawsuit: {
    key: 'lawsuit',
    resultOrder: ['刑', '自刑', '害', '破', '冲', '克', '六合'], title: '诉讼',
    pillars: ['month', 'day'], support: ['year', 'hour'],
    stars: ['正官', '七杀', '偏印'],
    relationFocus: ['刑', '害', '破', '冲', '官杀得地'],
    shensha: [],
    focus: '争端性质、对方角色',
  },
  kin: {
    key: 'kin', title: '六亲',
    pillars: ['year', 'month', 'day', 'hour'], support: [],
    stars: ['偏财', '正印', '比肩', '劫财', '正财', '正官', '食神', '伤官', '七杀'],
    relationFocus: ['该宫与日柱'],
    shensha: ['桃花', '华盖'],
    focus: '每位亲属的角色、行业、方位',
  },
};

/** 六亲 → 十神（男女子女不同；宫位优先于星） */
export const KIN_STAR = {
  father: { star: '偏财', palace: 'month' },
  mother: { star: '正印', palace: 'month' },
  sibling: { star: '比肩/劫财', palace: 'month' },
  spouse: { male: '正财', female: '正官', palace: 'day' },
  child: { male: '官杀', female: '食伤', palace: 'hour' },
};

/** 神煞白名单：只这四枚入卡，其余一概不取 */
export const SHENSHA_ALLOWED = ['桃花', '羊刃', '驿马', '华盖'];

/** 按 key 取议题；未知返回 null（调用方据 null 判「未支持」，不猜） */
export function topicOf(key) {
  return TOPICS[key] || null;
}

/**
 * 议题表自检：字段完整、神煞在白名单内、主柱非空。
 * 返回问题清单（空数组＝通过）；供测试与五步扩展法的新议题接入使用。
 */
export function checkTopic(t) {
  const problems = [];
  if (!t || typeof t !== 'object') return ['议题不是对象'];
  for (const f of ['key', 'title', 'focus']) {
    if (!t[f]) problems.push(`${t.key || '?'} 缺 ${f}`);
  }
  if (!Array.isArray(t.pillars) || !t.pillars.length) problems.push(`${t.key} 主柱为空`);
  if (!Array.isArray(t.stars) || !t.stars.length) problems.push(`${t.key} 主星为空`);
  if (Array.isArray(t.shensha)) {
    for (const s of t.shensha) {
      if (!SHENSHA_ALLOWED.includes(s)) problems.push(`${t.key} 神煞越界：${s}`);
    }
    if (t.shensha.length > 2) problems.push(`${t.key} 神煞超过 2 枚`);
  } else {
    problems.push(`${t.key} 缺 shensha 数组`);
  }
  return problems;
}
