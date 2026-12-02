// 紫微同向（Host-only）· B2-3
//
// 决策 13：紫微只进排序，不接入判定。
//   · 关系项：宫位对应 1 分 + 方位对应 1 分（合计 0–2），作排序第二键；
//   · 非关系项（出身、学历、大运主题）：只注「紫微同向」，不加权，写入 ziweiTone；
//   · 紫微算不出来（时辰未知、注入失败）→ 一律 0 分 + ziweiTone「紫微未取」，不阻断取象。
//
// 两条命中判据（可复算，测试按同一函数重算）：
//   宫位命中：任一端「十神对应的紫微宫」的支 ＝ 该端地支（同宫）；
//   方位命中：任一端地支与该宫支同属一个三合局（同方位）。
// 因同宫必然同方位，故单项取值恒为 0 / 1 / 2。
//
// 本文件只读 bazi 结果与紫微盘，不改任何旺衰、格局、用神、评级。

import { compute } from './index.js';

/** 十神 → 紫微宫（决策 13 的对应表；一星可对两宫，命中任一即算） */
export const ZIWEI_PALACE_OF_TEN_GOD = {
  正官: ['官禄', '夫妻'],
  七杀: ['官禄', '迁移'],
  正财: ['财帛', '田宅'],
  偏财: ['财帛', '田宅'],
  正印: ['父母', '福德'],
  偏印: ['父母', '福德'],
  食神: ['子女', '命宫'],
  伤官: ['子女', '命宫'],
  比肩: ['兄弟', '交友'],
  劫财: ['兄弟', '交友'],
};

/** 十二支 → 三合局（同方位；方位判定只用这一张表） */
export const SANHE_GROUP = {
  申: '申子辰', 子: '申子辰', 辰: '申子辰',
  亥: '亥卯未', 卯: '亥卯未', 未: '亥卯未',
  寅: '寅午戌', 午: '寅午戌', 戌: '寅午戌',
  巳: '巳酉丑', 酉: '巳酉丑', 丑: '巳酉丑',
};

const ZIWEI_TEN_GODS = Object.keys(ZIWEI_PALACE_OF_TEN_GOD);

/** 出生参数：紫微与八字共用同一份输入（时辰未知时紫微会直接报 HOUR_UNKNOWN） */
export function birthArgsOf(natal) {
  const c = natal && natal.input && natal.input.civil;
  const pad = (n) => String(n).padStart(2, '0');
  if (!c) return { system: 'ziwei' };
  const hasHour = Number.isInteger(c.hour);
  return {
    system: 'ziwei',
    datetime: `${c.year}-${pad(c.month)}-${pad(c.day)}T${pad(hasHour ? c.hour : 12)}:${pad(Number.isInteger(c.minute) ? c.minute : 0)}`,
    gender: natal.input && natal.input.gender,
    address: natal.input && natal.input.address,
    ...(hasHour ? {} : { hourUnknown: true }),
  };
}

const memo = new WeakMap();

/**
 * 紫微宫位索引。按 natal 对象与开关缓存：一张盘只排一次紫微（26 年逐年调用不会重复排盘）。
 * @param {object} natal 八字结果
 * @param {{ziwei?:boolean, provider?:Function}} opts
 *        ziwei:false → 视为「未开紫微」，全部 0 分；provider 只给测试注入失败/假盘用
 * @returns {{ok:boolean, off?:boolean, why?:string, palaceBranch:object, branchPalace:object, palaceStars:object, tone:string}}
 */
export function ziweiIndexOf(natal, opts = {}) {
  const off = opts.ziwei === false;
  const key = off ? 'off' : 'on';
  // 注入口（测试/降级演练）不走缓存：同一张盘要能分别演「正常」与「失败」
  if (typeof opts.provider === 'function') return buildIndex(natal, opts, off);
  let byKey = memo.get(natal);
  if (!byKey) {
    byKey = new Map();
    memo.set(natal, byKey);
  }
  if (byKey.has(key)) return byKey.get(key);
  const idx = buildIndex(natal, opts, off);
  byKey.set(key, idx);
  return idx;
}

function buildIndex(natal, opts, off) {
  const empty = {
    ok: false, off: !!off, why: off ? '未开紫微' : '', tone: off ? '紫微未开' : '紫微未取',
    palaceBranch: {}, branchPalace: {}, palaceStars: {},
  };
  if (off) return empty;
  try {
    const chart = typeof opts.provider === 'function' ? opts.provider(natal) : compute(birthArgsOf(natal));
    const palaces = (chart && Array.isArray(chart.palaces)) ? chart.palaces : null;
    if (!palaces || !palaces.length) return empty;
    const palaceBranch = {};
    const branchPalace = {};
    const palaceStars = {};
    for (const p of palaces) {
      if (!p || !p.palace || !p.branch) continue;
      palaceBranch[p.palace] = p.branch;
      branchPalace[p.branch] = p.palace;
      palaceStars[p.palace] = (p.stars || []).filter((s) => s && s.type === '主星').map((s) => s.name);
    }
    if (!Object.keys(palaceBranch).length) return empty;
    return { ok: true, why: '', tone: '紫微已取', palaceBranch, branchPalace, palaceStars };
  } catch (e) {
    return { ...empty, why: String((e && (e.code || e.message)) || e).slice(0, 60) };
  }
}

/** 单端紫微分：宫位 1 ＋ 方位 1（同宫必然同方位，故同宫即 2） */
export function ziweiScoreOfEnd(end, idx) {
  if (!idx || !idx.ok || !end || !end.tg || !end.branch) return 0;
  const palaces = ZIWEI_PALACE_OF_TEN_GOD[end.tg] || [];
  if (!palaces.length) return 0;
  const branches = palaces.map((p) => idx.palaceBranch[p]).filter(Boolean);
  const hitPalace = branches.includes(end.branch);
  const hitDir = branches.some((b) => SANHE_GROUP[b] && SANHE_GROUP[b] === SANHE_GROUP[end.branch]);
  return (hitPalace ? 1 : 0) + (hitDir ? 1 : 0);
}

/** 关系项紫微分：两端取大（公式仍是「宫位 1 ＋ 方位 1」） */
export function ziweiScoreOfRelation(rel, idx) {
  if (!idx || !idx.ok || !rel) return 0;
  const ends = [rel.A, rel.B].filter(Boolean);
  let palace = 0;
  let dir = 0;
  for (const e of ends) {
    const s = ziweiScoreOfEnd(e, idx);
    if (s >= 2) palace = 1;
    if (s >= 1) dir = 1;
  }
  return palace + dir;
}

/**
 * 非关系项的同向标注（不加权，只描述）。判据：该紫微宫与给定地支同方位。
 * @param {object} idx 紫微索引
 * @param {string} palaceName 紫微宫名（如 父母宫）
 * @param {string} branch 对照地支（如 月支）
 * @param {string} label 人称（如「父母宫」）
 */
export function toneOfPalace(idx, palaceName, branch, label) {
  if (!idx) return '紫微未取';
  if (!idx.ok) return idx.off ? '紫微未开' : '紫微未取';
  // 盘上宫名多为「父母/官禄/财帛」，不带「宫」字；两种写法都认，查不到再退回原名
  const alias = [palaceName, String(palaceName).replace(/宫$/, ''), `${String(palaceName).replace(/宫$/, '')}宫`];
  const name = alias.find((n) => idx.palaceBranch[n]) || palaceName;
  const pb = idx.palaceBranch[name];
  if (!pb) return `紫微未取（${label}未上盘）`;
  const stars = (idx.palaceStars[name] || []).join('') || '无主星';
  const same = !!branch && SANHE_GROUP[pb] === SANHE_GROUP[branch];
  return same
    ? `紫微同向（${label}${stars}，与${branch}同方位）`
    : `紫微不同向（${label}${stars}，与${branch}方位不同）`;
}

export { ZIWEI_TEN_GODS };
