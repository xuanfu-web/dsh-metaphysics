// 八卦字典（精简层）：8 卦 × 12 个必备字段。
//
// 这一层只放「起卦与取象都要用、且不涉及争议」的字段：数、位、五行、家人、卦德、对待。
// 详尽的万物类象（人物、身体、动物、场所、事类…）在 Host-only 的 bagua-full.js 里，
// 目的是不让浏览器分块背这份数据（chart 块只剩 3.5KB 余量）。
//
// 来源分级：classic＝《说卦传》原文可直引；tradition＝后世图学/通行配属；plugin＝本插件自撰。
// 先天数（乾1兑2离3震4巽5坎6艮7坤8）出自邵雍所传，不在《说卦》经文；先天方位出自宋儒图学。
// 这两项一律标 tradition，注释里写清楚，不当经文用。

export const GUA_ORDER = ['qian', 'dui', 'li', 'zhen', 'xun', 'kan', 'gen', 'kun'];

export const BAGUA_CORE = {
  qian: {
    key: 'qian', name: '乾', symbol: '☰', bits: [1, 1, 1],
    preNumber: 1, postNumber: 6,
    preDirection: '正南', postDirection: '西北',
    wuxing: '金', yinyang: '阳', family: '父',
    virtue: { t: '健', src: 'classic', ref: '说卦·七' },
    opposite: 'kun',
  },
  dui: {
    key: 'dui', name: '兑', symbol: '☱', bits: [1, 1, 0],
    preNumber: 2, postNumber: 7,
    preDirection: '东南', postDirection: '正西',
    wuxing: '金', yinyang: '阴', family: '少女',
    virtue: { t: '说（悦）', src: 'classic', ref: '说卦·七' },
    opposite: 'gen',
  },
  li: {
    key: 'li', name: '离', symbol: '☲', bits: [1, 0, 1],
    preNumber: 3, postNumber: 9,
    preDirection: '正东', postDirection: '正南',
    wuxing: '火', yinyang: '阴', family: '中女',
    virtue: { t: '丽', src: 'classic', ref: '说卦·七' },
    opposite: 'kan',
  },
  zhen: {
    key: 'zhen', name: '震', symbol: '☳', bits: [1, 0, 0],
    preNumber: 4, postNumber: 3,
    preDirection: '东北', postDirection: '正东',
    wuxing: '木', yinyang: '阳', family: '长男',
    virtue: { t: '动', src: 'classic', ref: '说卦·七' },
    opposite: 'xun',
  },
  xun: {
    key: 'xun', name: '巽', symbol: '☴', bits: [0, 1, 1],
    preNumber: 5, postNumber: 4,
    preDirection: '西南', postDirection: '东南',
    wuxing: '木', yinyang: '阴', family: '长女',
    virtue: { t: '入', src: 'classic', ref: '说卦·七' },
    opposite: 'zhen',
  },
  kan: {
    key: 'kan', name: '坎', symbol: '☵', bits: [0, 1, 0],
    preNumber: 6, postNumber: 1,
    preDirection: '正西', postDirection: '正北',
    wuxing: '水', yinyang: '阳', family: '中男',
    virtue: { t: '陷', src: 'classic', ref: '说卦·七' },
    opposite: 'li',
  },
  gen: {
    key: 'gen', name: '艮', symbol: '☶', bits: [0, 0, 1],
    preNumber: 7, postNumber: 8,
    preDirection: '西北', postDirection: '东北',
    wuxing: '土', yinyang: '阳', family: '少男',
    virtue: { t: '止', src: 'classic', ref: '说卦·七' },
    opposite: 'dui',
  },
  kun: {
    key: 'kun', name: '坤', symbol: '☷', bits: [0, 0, 0],
    preNumber: 8, postNumber: 2,
    preDirection: '正北', postDirection: '西南',
    wuxing: '土', yinyang: '阴', family: '母',
    virtue: { t: '顺', src: 'classic', ref: '说卦·七' },
    opposite: 'qian',
  },
};

/** 12 个必备字段：任何一卦缺一项都视为数据不完整（测试会逐项断言） */
export const CORE_FIELDS = [
  'name', 'symbol', 'bits', 'preNumber', 'postNumber', 'preDirection',
  'postDirection', 'wuxing', 'yinyang', 'family', 'virtue', 'opposite',
];

/** 卦名（中文）→ key */
export const GUA_KEY_OF_NAME = Object.fromEntries(GUA_ORDER.map((k) => [BAGUA_CORE[k].name, k]));

/** 先天数 → key；先天数 1..8 与 GUA_ORDER 顺序一致（乾1兑2离3震4巽5坎6艮7坤8） */
export const GUA_BY_PRE_NUMBER = Object.fromEntries(GUA_ORDER.map((k) => [BAGUA_CORE[k].preNumber, k]));

/** 接受 key 或中文名，统一成 key；未知返回 null（调用方据此判缺失，不猜） */
export function guaKey(x) {
  if (!x) return null;
  if (BAGUA_CORE[x]) return x;
  return GUA_KEY_OF_NAME[x] || null;
}
