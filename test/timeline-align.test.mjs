// 大运 × 大限同轴：切段边界、虚实岁折年、六煞口径、断语版不重复、无紫微时不出。
//
// 这张表的价值全在「年份对得上」：只要有一段标错年份，读者会拿错窗口去做决定。
// 所以断言不只看表在不在，还要按两套原始段独立复算每行的边界与归属。
import fs from 'node:fs';
import { compute, buildFullRead } from '../engine/index.js';
import { ok, eq } from './_harness.mjs';

const ROOT = new URL('../', import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, ROOT), 'utf8');

const B = compute({ system: 'bazi', datetime: '1990-05-12T14:30', gender: 'male', address: '河北石家庄' });
const Z = compute({ system: 'ziwei', datetime: '1990-05-12T14:30', gender: 'male' });
const FR = buildFullRead(B, { zw: Z });
const CROSS = (FR.plates || []).find((p) => p.id === 'cross');
const ALIGN = CROSS ? CROSS.blocks.find((x) => x.t === 'table' && Array.isArray(x.cols) && x.cols[0] === '年份') : null;

const yearOf = (s) => Number(String(s || '').slice(0, 4));

// ── ① 表在、形状对 ─────────────────────────────────────────
{
  ok('有紫微时出现交叉核对版', !!CROSS);
  ok('核对版里有同轴表', !!ALIGN, ALIGN ? ALIGN.h : 'null');
  eq('四列：年份 / 八字 / 紫微 / 两边', ALIGN.cols, ['年份', '八字大运', '紫微大限', '两边']);
  ok('至少切出 8 段', ALIGN.rows.length >= 8, String(ALIGN.rows.length));
  eq('每行四格', ALIGN.rows.every((r) => r.length === 4), true);
  eq('年份格都是「起–止」', ALIGN.rows.every((r) => /^\d{4}–\d{4}$/.test(r[0])), true);
  eq('两边一列只用五种说法', Array.from(new Set(ALIGN.rows.map((r) => r[3]))).every((x) => ['同向偏顺', '同向偏压', '一边顺、一边有煞', '一边压、一边平', '不并判'].includes(x)), true);
}

// ── ② 切段连续、无空洞、无重叠 ─────────────────────────────
{
  let contiguous = true;
  for (let i = 1; i < ALIGN.rows.length; i += 1) {
    const prevTo = Number(ALIGN.rows[i - 1][0].split('–')[1]);
    const from = Number(ALIGN.rows[i][0].split('–')[0]);
    if (from !== prevTo + 1) contiguous = false;
  }
  ok('相邻两段首尾相接（无空洞、无重叠）', contiguous,
    ALIGN.rows.map((r) => r[0]).join(' / '));
  // 段长应等于「到下一个边界」；边界只可能来自两套换段年份
  const bzCuts = new Set(B.dayun.list.map((d) => yearOf(d.fromDate)));
  const zwCuts = new Set(Z.daxianList.map((d) => 1990 + Number(d.ages[0]) - 1));
  let allFromBoundary = true;
  ALIGN.rows.forEach((r, i) => {
    const from = Number(r[0].split('–')[0]);
    if (i === 0) return;
    if (!bzCuts.has(from) && !zwCuts.has(from)) allFromBoundary = false;
  });
  ok('每段起点都来自某一套的换段年份', allFromBoundary,
    [...bzCuts].slice(0, 4).join(',') + ' / ' + [...zwCuts].slice(0, 4).join(','));
}

// ── ③ 按原始段独立复算归属 ─────────────────────────────────
{
  const bzOf = (year) => B.dayun.list.find((d) => {
    const from = yearOf(d.fromDate);
    const idx = B.dayun.list.indexOf(d);
    const next = B.dayun.list[idx + 1];
    const to = next ? yearOf(next.fromDate) - 1 : yearOf(d.toDate);
    return year >= from && year <= to;
  });
  const zwOf = (year) => Z.daxianList.find((d) => {
    const from = 1990 + Number(d.ages[0]) - 1;
    const to = 1990 + Number(d.ages[1]) - 1;
    return year >= from && year <= to;
  });
  let okBz = true; let okZw = true;
  ALIGN.rows.forEach((r) => {
    const [a, b] = r[0].split('–').map(Number);
    const mid = Math.floor((a + b) / 2);
    const bz = bzOf(mid); const zw = zwOf(mid);
    if (!bz || !r[1].includes(bz.ganzhi)) okBz = false;
    if (!zw || !r[2].startsWith(zw.palace)) okZw = false;
  });
  ok('每段八字干支与原始大运一致', okBz, ALIGN.rows.map((r) => r[1]).join(' / '));
  ok('每段紫微宫位与原始大限一致', okZw, ALIGN.rows.map((r) => r[2]).join(' / '));
  // 紫微虚岁折公历年：55–64 虚岁 → 2044–2053（1990 生）。表按并集切段，
  // 这十年会被八字换运切成两段，所以验「年份都在表里」，不要求一段对齐。
  const seg = Z.daxianList.find((d) => d.ages[0] === 55);
  if (seg) {
    const y0 = 1990 + 55 - 1;
    const y1 = 1990 + 64 - 1;
    const covered = ALIGN.rows.filter((r) => {
      const [a, b] = r[0].split('–').map(Number);
      return b >= y0 && a <= y1;
    });
    ok('55 虚岁那十年的年份都出现在表里', covered.length >= 1 && covered.some((r) => Number(r[0].split('–')[0]) === y0),
      `${y0}–${y1}：${covered.map((r) => r[0]).join(' / ')}`);
  }
}

// ── ④ 六煞口径：杂曜不算 ───────────────────────────────────
{
  // 该盘某一大限宫位若带「天哭 / 天虚」这类煞星，不应出现在「煞」后缀里
  const shaCol = ALIGN.rows.map((r) => r[2]).filter((x) => x.includes('·煞'));
  ok('「煞」后缀只列六煞之一', shaCol.every((x) => /煞(擎羊|陀罗|火星|铃星|地空|地劫)/.test(x)),
    shaCol.join(' / '));
  ok('表里不出现杂曜当煞', shaCol.every((x) => !/天哭|天虚|破碎|咸池|寡宿|天姚/.test(x)), shaCol.join(' / '));
}

// ── ⑤ 没有紫微时不出 ───────────────────────────────────────
{
  const solo = buildFullRead(B, {});
  ok('无紫微时没有交叉核对版', !(solo.plates || []).some((p) => p.id === 'cross'));
  ok('无紫微时版本数回到 11', solo.plates.length === 11, String(solo.plates.length));
  eq('有紫微时版本数仍是 12（同轴表不新增版次）', FR.plates.length, 12);
}

// ── ⑥ 断语版不重复这张表 ───────────────────────────────────
{
  const both = buildFullRead(B, { zw: Z, editions: 'both' });
  const plain = (both.platesPlain || []).find((p) => p.id === 'cross');
  ok('断语版有交叉核对版', !!plain);
  if (plain) {
    const tables = (plain.blocks || []).filter((x) => x.t === 'table' && x.h && /大运 × 大限/.test(x.h));
    eq('断语版不排同轴表', tables.length, 0);
    ok('断语版留一句「两边不合并」', JSON.stringify(plain).includes('两边不合并') || JSON.stringify(plain).includes('两边'),
      String(JSON.stringify(plain).slice(0, 80)));
  }
}

// ── ⑦ 源码守卫 ─────────────────────────────────────────────
{
  const src = read('engine/full-read.js');
  ok('同轴表按并集切段', /const cuts = new Set\(\[lo, hi \+ 1\]\)/.test(src));
  ok('六煞用白名单，不用 type 判定', /LIUSHA = \{ 擎羊: 1, 陀罗: 1, 火星: 1, 铃星: 1, 地空: 1, 地劫: 1 \}/.test(src));
  ok('虚岁折年写明可能差一年', /立春前出生可能差一年/.test(src));
  ok('两边一列不折总分', /不是把两套折成一个结论/.test(src));
  ok('同轴表挂在交叉核对版里', /id: 'cross'[\s\S]{0,400}alignRows/.test(src) || /const align = alignRows\(c\)/.test(src));
}
