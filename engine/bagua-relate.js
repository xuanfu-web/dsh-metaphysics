// 关系与神煞（Host-only）：把既有判定「加柱位」，不做第二份判定。
//
// 依据（v5 方案 ADR-04）：
//   关系一律走 bazi.buildRelations(..., { withPairs: true })；
//   神煞一律走 shensha.computeBaziShensha()，只在这里做四枚白名单过滤。
// 这一层只做「搬运与归一」，任何生克刑冲的判定都不重写。

import { buildRelations } from './bazi.js';
import { computeBaziShensha } from './shensha.js';

/** 四枚入卡神煞（与 bagua-topics.SHENSHA_ALLOWED 同源，测试断言两处相等） */
export const SHENSHA_ALLOWED = ['桃花', '羊刃', '驿马', '华盖'];

/** 关系类型全集（与 buildRelations 的 type 对齐；未知类型在归一化时原样保留并标 unknown） */
export const RELATION_TYPES = [
  '五合', '六合', '三合', '半合', '拱合', '三会', '半会', '拱会',
  '冲', '刑', '自刑', '害', '破', '克', '暗合', '伏吟', '反吟', '岁运并临',
];

const PILLAR_LABEL = { year: '年柱', month: '月柱', day: '日柱', hour: '时柱', dayun: '大运', liunian: '流年' };

/** 柱位 → 中文标签（未知原样返回） */
export function pillarLabel(key) {
  return PILLAR_LABEL[key] || String(key);
}

/** 关系的白话过程义 / 结果义（v4 §4 表；只描述方向，不判吉凶） */
export const RELATION_MEANING = {
  五合: { process: '谈拢、被绑定', result: '合住则成、合去力被牵走' },
  六合: { process: '结盟、拖延、被关系绑住', result: '合住事成但难脱身' },
  三合: { process: '多方并力，成势', result: '成局可大成；忌神成局则压力大' },
  半合: { process: '有默契尚未结盟', result: '可借势，不宜当定局' },
  拱合: { process: '隔位相拱，暗中相应', result: '有暗助，需时机凑齐' },
  三会: { process: '同类汇聚，气旺', result: '气成方局，可成大事' },
  半会: { process: '两支有会意', result: '可借势，未成定局' },
  拱会: { process: '隔位拱会', result: '暗中有应，未成局' },
  冲: { process: '动、迁、破、争', result: '冲开则能突破；冲散则另起' },
  刑: { process: '磨、内耗、官非、旧伤', result: '磨到位则通；磨过头则伤' },
  自刑: { process: '自我消耗、反复', result: '内耗为主，宜止损' },
  害: { process: '暗损、小人、误会', result: '明面不显，事后有耗' },
  破: { process: '中断、返工', result: '半途散，收尾要补' },
  克: { process: '制、压、费劲', result: '克得动则成，克不动则受阻' },
  暗合: { process: '私下牵连', result: '不公开的关系在起作用' },
  伏吟: { process: '原地打转、旧事重来', result: '重复旧局，难有新增' },
  反吟: { process: '来回拉扯、反复', result: '反复之后才定，或两难并存' },
  岁运并临: { process: '叠加、临界', result: '强度加倍，吉凶随用神' },
};

const normType = (type) => (RELATION_TYPES.includes(type) ? type : 'unknown');

const normalizePair = (p) => ({
  aKey: p.aKey,
  bKey: p.bKey,
  type: normType(p.type),
  text: p.text,
  rank: typeof p.rank === 'number' ? p.rank : 9,
  ...(Array.isArray(p.members) ? { members: p.members.slice() } : {}),
  ...(RELATION_MEANING[p.type] ? { meaning: RELATION_MEANING[p.type] } : {}),
});

/**
 * 四柱（或指定柱）的内部关系，带柱位。
 * @param {object} pillars 与 bazi 同形的 pillars
 * @param {string[]} keys 参与的柱（默认四柱）
 */
export function relationsWithPillars(pillars, keys = ['year', 'month', 'day', 'hour']) {
  const r = buildRelations(pillars, keys, { withPairs: true });
  return (r.pairs || []).map(normalizePair);
}

/**
 * 大运 / 流年与原局的关系：把外来的干支临时并进 pillars，再只取涉及它的关系。
 * @param {object} pillars 原局 pillars
 * @param {{key?:string, stem:string, branch:string}} extra 例：{ key:'liunian', stem:'丙', branch:'午' }
 */
export function relationsWithLuck(pillars, extra) {
  if (!extra || !extra.stem || !extra.branch) return [];
  const key = extra.key === 'dayun' ? 'dayun' : 'liunian';
  const merged = { ...pillars, [key]: { stem: extra.stem, branch: extra.branch, ganzhi: `${extra.stem}${extra.branch}` } };
  const keys = ['year', 'month', 'day', 'hour'].filter((k) => merged[k]);
  keys.push(key);
  const r = buildRelations(merged, keys, { withPairs: true });
  return (r.pairs || [])
    .filter((p) => p.aKey === key || p.bKey === key || (Array.isArray(p.members) && p.members.includes(key)))
    .map(normalizePair);
}

const SIGNAL_TYPE = {
  岁运并临: '岁运并临',
  运年反吟: '反吟',
  大运伏吟: '伏吟',
  大运反吟: '反吟',
  流年伏吟: '伏吟',
  流年反吟: '反吟',
};

/**
 * 岁运并临 / 伏吟 / 反吟：读 bazi 已算好的 signals，不重算。
 * @param {object} result bazi 结果（含 liunian[].suiyun.signals）
 * @param {{year?:number}} opts 只要某一流年时给 year
 */
export function signalsOf(result, opts = {}) {
  const out = [];
  const list = Array.isArray(result && result.liunian) ? result.liunian : [];
  for (const l of list) {
    if (opts.year !== undefined && Number(l.year) !== Number(opts.year)) continue;
    const sigs = (l.suiyun && l.suiyun.signals) || [];
    for (const s of sigs) {
      const type = normType(SIGNAL_TYPE[s.type] || s.type);
      const isDayun = /大运/.test(s.type) || s.type === '岁运并临' || s.type === '运年反吟';
      const isLiunian = /流年/.test(s.type) || s.type === '岁运并临' || s.type === '运年反吟';
      out.push({
        year: Number(l.year),
        type,
        rawType: s.type,
        text: s.detail || s.type,
        target: s.target || '',
        aKey: isDayun ? 'dayun' : null,
        bKey: isLiunian ? 'liunian' : null,
        meaning: RELATION_MEANING[type] || null,
      });
    }
  }
  return out;
}

/**
 * 四枚神煞（桃花/羊刃/驿马/华盖）：按柱归集，其余一概丢弃。
 * @param {object} shenshaResult computeBaziShensha 的返回
 */
export function shenshaOf(shenshaResult) {
  const byPillar = { year: [], month: [], day: [], hour: [] };
  const detail = (shenshaResult && shenshaResult.detail) || {};
  const picked = [];
  for (const key of Object.keys(byPillar)) {
    const list = Array.isArray(detail[key]) ? detail[key] : [];
    for (const item of list) {
      if (!SHENSHA_ALLOWED.includes(item.name)) continue;
      const row = { name: item.name, cat: item.cat, luck: item.luck, via: item.via, target: item.target, rule: item.rule, pillar: key };
      byPillar[key].push(row);
      picked.push(row);
    }
  }
  return { byPillar, picked, allowed: SHENSHA_ALLOWED.slice() };
}

/** 给一张卡取神煞：每议题最多 2 枚，按议题白名单过滤；返回 {name, pillar, ...} */
export function pickShensha(shenshaResult, allowed = SHENSHA_ALLOWED, limit = 2) {
  const { picked } = shenshaOf(shenshaResult);
  return picked.filter((s) => allowed.includes(s.name)).slice(0, limit);
}
