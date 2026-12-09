// 紫微四化：十干表逐干对照通行表，落宫与自化机械复算。
//
// 四化是紫微里唯一「纯查表」的一层，也最容易被抄错一格：错一颗星，整盘断语
// （禄随忌走、自化泄气、飞星串连）全偏，而且盘面上看着完全正常。
// 这里做三件事：
//   ① 十干四化与中州派通行表逐干逐星对齐（硬编码期望，不从实现里取）；
//   ② 每干必须恰好四化、禄权科忌各一，且四颗星互不相同；
//   ③ 排十盘（十干各一）复算：带 mutagen 的星恰好是这四颗，宫干自化必须能按
//      「宫干四化 ∩ 本宫星」机械重算出来，顺序按禄权科忌。
import { compute } from '../engine/index.js';
import { MUTAGEN, SIHUA_VARIANTS, sihuaTableOf } from '../engine/ziwei.js';
import { ok, eq } from './_harness.mjs';

const HUA = ['禄', '权', '科', '忌'];
const HUA_ORDER = { 禄: 0, 权: 1, 科: 2, 忌: 3 };

// 通行表（中州派常用）：甲廉破武阳 · 乙机梁紫阴 · 丙同机昌廉 · 丁阴同机巨
// 戊贪阴弼机 · 己武贪梁曲 · 庚阳武阴同 · 辛巨阳曲昌 · 壬梁紫辅武 · 癸破巨阴贪
const STD = {
  甲: { 廉贞: '禄', 破军: '权', 武曲: '科', 太阳: '忌' },
  乙: { 天机: '禄', 天梁: '权', 紫微: '科', 太阴: '忌' },
  丙: { 天同: '禄', 天机: '权', 文昌: '科', 廉贞: '忌' },
  丁: { 太阴: '禄', 天同: '权', 天机: '科', 巨门: '忌' },
  戊: { 贪狼: '禄', 太阴: '权', 右弼: '科', 天机: '忌' },
  己: { 武曲: '禄', 贪狼: '权', 天梁: '科', 文曲: '忌' },
  庚: { 太阳: '禄', 武曲: '权', 太阴: '科', 天同: '忌' },
  辛: { 巨门: '禄', 太阳: '权', 文曲: '科', 文昌: '忌' },
  壬: { 天梁: '禄', 紫微: '权', 左辅: '科', 武曲: '忌' },
  癸: { 破军: '禄', 巨门: '权', 太阴: '科', 贪狼: '忌' },
};

// ── ① 十干表逐干对齐 ──────────────────────────────────────────
for (const [stem, want] of Object.entries(STD)) {
  const got = MUTAGEN[stem] || {};
  const keys = Object.keys(want).sort();
  const bad = keys.filter((k) => got[k] !== want[k]);
  ok(`${stem}干四化与通行表一致`, bad.length === 0,
    bad.map((k) => `${k} 应为${want[k]}、实为${got[k] || '—'}`).join('；') || JSON.stringify(got));
  ok(`${stem}干恰好四化、禄权科忌各一`,
    Object.keys(got).length === 4 && HUA.every((h) => Object.values(got).includes(h)), JSON.stringify(got));
}

// ── ② 生年四化落宫 ────────────────────────────────────────────
// 十干各排一盘：带 mutagen 的星必须恰好是四颗、且与年干表完全对应
const CASES = [
  ['1984-06-15T10:00', '甲'], ['1985-06-15T10:00', '乙'], ['1986-06-15T10:00', '丙'],
  ['1987-06-15T10:00', '丁'], ['1988-06-15T10:00', '戊'], ['1989-06-15T10:00', '己'],
  ['1990-06-15T10:00', '庚'], ['1991-06-15T10:00', '辛'], ['1992-06-15T10:00', '壬'],
  ['1993-06-15T10:00', '癸'],
];
for (const [datetime, stem] of CASES) {
  const r = compute({ system: 'ziwei', datetime, gender: 'male' });
  eq(`${datetime} 年干为${stem}`, r.yearGanzhi[0], stem);
  const hits = [];
  for (const p of r.palaces) for (const s of p.stars) if (s.mutagen) hits.push({ star: s.name, type: s.mutagen, palace: p.palace });
  ok(`${stem}年盘上恰好四颗带四化`, hits.length === 4, hits.map((h) => `${h.star}化${h.type}`).join('、'));
  const want = STD[stem];
  const wrong = hits.filter((h) => want[h.star] !== h.type);
  ok(`${stem}年四化星与类型一致`, wrong.length === 0, wrong.map((h) => `${h.star}化${h.type}`).join('、'));
  ok(`${stem}年四化覆盖表内四星`, Object.keys(want).every((k) => hits.some((h) => h.star === k)),
    hits.map((h) => h.star).join('、'));
  // 四化落宫：星在哪一宫，四化就在哪一宫（不能按命宫或固定宫位另算一遍）
  const palaceOf = new Map();
  for (const p of r.palaces) for (const s of p.stars) palaceOf.set(s.name, p.palace);
  ok(`${stem}年四化落宫与星位同源`, hits.every((h) => palaceOf.get(h.star) === h.palace), 'ok');
}

// ── ③ 宫干自化：按表机械复算（含顺序） ─────────────────────────
{
  let checked = 0;
  const bad = [];
  for (const [datetime] of CASES) {
    const r = compute({ system: 'ziwei', datetime, gender: 'male' });
    for (const p of r.palaces) {
      const table = MUTAGEN[p.stem] || {};
      const want = p.stars
        .filter((s) => table[s.name])
        .map((s) => ({ star: s.name, type: table[s.name] }))
        .sort((a, b) => HUA_ORDER[a.type] - HUA_ORDER[b.type]);
      const got = p.selfHua || [];
      checked += 1;
      if (JSON.stringify(want) !== JSON.stringify(got)) {
        bad.push(`${p.palace}（${p.ganzhi}）应为 ${want.map((x) => x.star + x.type).join('/') || '空'}，实为 ${got.map((x) => x.star + x.type).join('/') || '空'}`);
      }
    }
  }
  eq('宫干自化复算覆盖 120 宫', checked, 120);
  ok('十二宫自化与「宫干四化 ∩ 本宫星」一致', bad.length === 0, bad.slice(0, 3).join('；'));
  ok('自化顺序按禄权科忌', (() => {
    const r = compute({ system: 'ziwei', datetime: '1996-01-19T07:31', gender: 'male' });
    return r.palaces.every((p) => {
      const seq = (p.selfHua || []).map((x) => HUA_ORDER[x.type]);
      return seq.every((v, i) => i === 0 || seq[i - 1] <= v);
    });
  })());
}

// ── ④ 庚干变体与整表变体 ──────────────────────────────────────
{
  const base = compute({ system: 'ziwei', datetime: '1990-06-15T10:00', gender: 'male' });
  const alt = compute({ system: 'ziwei', datetime: '1990-06-15T10:00', gender: 'male', gengYearSihua: 'GYWTY' });
  const four = (r) => r.palaces.flatMap((p) => p.stars.filter((s) => s.mutagen).map((s) => `${s.name}${s.mutagen}`)).sort().join(',');
  eq('默认庚干为「阳武阴同」', four(base), '天同忌,太阳禄,太阴科,武曲权');
  eq('切到 GYWTY 后为「阳武同阴」', four(alt), '天同科,太阳禄,太阴忌,武曲权');
  // gengYearSihua 只管生年，不许顺手改宫干自化（那是另一套断法）
  ok('庚干变体不改宫干自化',
    JSON.stringify(base.palaces.map((p) => p.selfHua)) === JSON.stringify(alt.palaces.map((p) => p.selfHua)),
    '宫干自化应不变');

  // sihuaVariant 换整张表：庚年盘切「阳武府同」，生年与自化一起走
  const varTab = compute({ system: 'ziwei', datetime: '1990-06-15T10:00', gender: 'male', sihuaVariant: '阳武府同' });
  eq('整表变体也落到生年四化', four(varTab), '天同忌,天府科,太阳禄,武曲权');
  ok('整表变体覆盖宫干自化（庚辰、庚午等宫按新表）',
    varTab.palaces.filter((p) => p.stem === '庚').every((p) => {
      const want = SIHUA_VARIANTS['阳武府同'].table;
      const exp = p.stars.filter((s) => want[s.name]).map((s) => s.name + want[s.name]).sort().join(',');
      const got = (p.selfHua || []).map((x) => x.star + x.type).sort().join(',');
      return exp === got;
    }), '庚宫自化');

  // 变体只对同干生效：甲干的表不能套到乙干上
  eq('甲干变体不串到乙干', sihuaTableOf('乙', { sihuaVariant: '廉破曲阳' }).天机, '禄');
  eq('庚干变体不串到甲干', sihuaTableOf('甲', { sihuaVariant: '阳武府同' }).廉贞, '禄');
}
