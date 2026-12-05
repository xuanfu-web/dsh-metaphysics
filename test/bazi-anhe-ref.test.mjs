// 暗合：把四张表钉死，并钉住「口径」本身
//
// 依据（炳祥中级第 15 课口径，与通行说法一致）：
//   藏干双合（通合）：亥午（丁壬、甲己）、寅丑（甲己、丙辛）
//   禄位相合（禄合）：卯申（乙庚）、巳子（戊癸）、午亥（丁壬）
//   干支暗合六组：甲午、丁亥、戊子、辛巳、壬午、癸巳
//   自合：辰（戊癸，藏干本气与中气自合）
//
// 两处必须说清楚的：
//   1. 午亥同时是通合（甲己）也是禄合（丁壬），代码固定报通合，于是 ANHE_LU 里那条
//      ['午','亥'] 永远走不到。这是有意的（注释在 engine/bazi.js:156），不是漏。
//   2. 六组里 癸巳 靠的是巳的中气戊（癸戊合），而同样靠中气的乙巳、丙戌、己亥
//      传统表却不列。表本身不齐，本引擎照抄传统六组，不自行补齐——所以下面专门
//      断言这三组「不报」，防止有人按藏干全枚举把它们加进去而没改文档。
import { buildRelations } from '../engine/bazi.js';
import { ok, eq } from './_harness.mjs';

const P = (gz) => ({ stem: gz[0], branch: gz[1], ganzhi: gz });
const mk = (y, m, d, h) => ({ year: P(y), month: P(m), day: P(d), hour: P(h) });
const anhe = (pillars) => buildRelations(pillars).anhe;

const BR = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
const fx = (n) => ((n % 12) + 12) % 12;

// ── 一、十二支两两全扫：出现的暗合必须正好是那四对 ──────────────
// 填充柱用「未、酉」两个不参与任何暗合的支，天干用庚（庚配十二支都不在六组里），
// 保证被测的那一对是盘上唯一的暗合来源。
const EXPECT = {
  '亥午': '亥午通合（藏干双合）',
  '寅丑': '寅丑通合（藏干双合）',
  '卯申': '卯申禄合',
  '巳子': '巳子禄合',
};
const key = (a, b) => (EXPECT[`${a}${b}`] ? `${a}${b}` : (EXPECT[`${b}${a}`] ? `${b}${a}` : null));

let falsePos = [];
let missed = [];
for (let i = 0; i < 12; i++) {
  for (let j = i + 1; j < 12; j++) {
    const a = BR[i];
    const b = BR[j];
    const got = anhe(mk(`庚${a}`, '乙未', `庚${b}`, '丁酉'));
    const want = key(a, b);
    const hits = got.filter((x) => x.endsWith('通合（藏干双合）') || x.endsWith('禄合'));
    if (want && (hits.length !== 1 || hits[0] !== EXPECT[want])) missed.push(`${a}${b} 期望 ${EXPECT[want]} 实得 ${hits.join('/') || '无'}`);
    if (!want && hits.length) falsePos.push(`${a}${b} 多出 ${hits.join('/')}`);
  }
}
eq('66 个支对里，该报的暗合一个不少', missed.length, 0);
eq('不该报的暗合一个不多', falsePos.length, 0);
ok('四对恰好覆盖：亥午/寅丑/卯申/巳子', Object.keys(EXPECT).length === 4);

// 午亥这一对，只能出现通合这一种说法。
{
  const got = anhe(mk('庚午', '丁亥', '乙未', '丁酉'));
  ok('午亥同时是通合与禄合时只报通合', got.includes('亥午通合（藏干双合）') && !got.some((x) => x.includes('午亥禄合')), got.join(' '));
}

// ── 二、六十甲子全扫：干支暗合必须正好六组 ───────────────────
const GANZHI = ['甲午', '丁亥', '戊子', '辛巳', '壬午', '癸巳'];
const STEMS = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
let gzBad = [];
let gzHit = [];
for (let i = 0; i < 60; i++) {
  const gz = STEMS[i % 10] + BR[i % 12];
  const got = anhe(mk(gz, '乙未', '丁酉', '丙寅')).filter((x) => x.endsWith('干支暗合'));
  const want = GANZHI.includes(gz);
  if (want !== (got.length === 1)) gzBad.push(`${gz} 期望 ${want ? '报' : '不报'} 实得 ${got.join('/') || '无'}`);
  if (want) gzHit.push(gz);
}
eq('六十甲子的干支暗合判定全对', gzBad.length, 0);
eq('命中的正好是那六组', gzHit.sort().join(','), GANZHI.slice().sort().join(','));

// 表本身不齐的边界：同样靠藏干中气成合，传统六组不收这三组。
for (const gz of ['乙巳', '丙戌', '己亥']) {
  const got = anhe(mk(gz, '乙未', '丁酉', '丙寅')).filter((x) => x.endsWith('干支暗合'));
  ok(`${gz} 按传统六组不报（口径已定，不自行补齐）`, got.length === 0, got.join('/'));
}

// ── 三、自合只在辰 ──────────────────────────────────────────
{
  let zihe = [];
  for (const b of BR) {
    const got = anhe(mk(`庚${b}`, '乙未', '丁酉', '丙寅')).filter((x) => x.endsWith('自合'));
    if (got.length) zihe.push(b);
  }
  eq('十二支里只有辰成自合', zihe.join(','), '辰');
}

// ── 四、暗合不进旺衰，也不混进普通关系 ──────────────────────
{
  const r = buildRelations(mk('甲午', '丁亥', '戊子', '辛巳'));
  ok('暗合不混进 stems', !r.stems.some((x) => x.includes('暗合')), r.stems.join(' '));
  ok('暗合不混进 branches', !r.branches.some((x) => x.includes('暗合')), r.branches.join(' '));
  ok('anheNote 声明不参与旺衰', /不参与旺衰/.test(r.anheNote || ''), r.anheNote);
}

// ── 五、输入顺序不影响结论 ──────────────────────────────────
// 同一组支换个柱位，报出来的文字必须是同一串（去重后也不该多一条）。
{
  const a = anhe(mk('庚午', '丁亥', '乙未', '丁酉'));
  const b = anhe(mk('丁亥', '乙未', '丁酉', '庚午'));
  eq('同一对支换柱位，结论仍是那一条', a.join('|'), b.join('|'));
}
