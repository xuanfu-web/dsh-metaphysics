#!/usr/bin/env node
/**
 * 断语版文风扫描（渲染口径，不是按源码行猜）。
 *
 * 用法：node tools/scan-plain.mjs [--plate=断语版] [--json]
 * 早先按源码行猜层的写法会把依据版 text 与 plain 混在一行里，所以改成渲染后再量；
 * 这个直接跑 12 盘，只量断语版真正渲染出来的字，所以每版的数字可信。
 *
 * 目标（M2 文风闸）：破折号 ≤2 / 版，不是X是Y ≤1 / 版，多半 ≤2 / 版，术语 0。
 */
import fs from 'node:fs';
import path from 'node:path';
import * as Engine from '../engine/index.js';
import { buildFullRead } from '../engine/full-read.js';
import { PLAIN_BLACKLIST } from '../engine/claims.js';

const root = path.resolve(import.meta.dirname, '..');
const CASES = JSON.parse(fs.readFileSync(path.join(root, 'test', 'fixtures', 'accuracy-cases.json'), 'utf8'));
const NOW_YEAR = 2026;
const JSON_OUT = process.argv.includes('--json');

// 只数断语版渲染出来的叙事：复用 editions.test 的口径
const plainKeys = new Set(['ev', 'conf', 'confShown', 'plainTitle', 'plainText', 'plainNote', 'plainLead',
  'plainSub', 'plainRight', 'plain', 'plainK', 'plainN', 'plainH', 'plainV', 'plainSteps', 'plainAvoid', 'plainWatch']);
const narration = (plate) => {
  const out = [];
  const walk = (v) => {
    if (typeof v === 'string') { out.push(v); return; }
    if (Array.isArray(v)) { v.forEach(walk); return; }
    if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => { if (!plainKeys.has(k)) walk(x); });
  };
  ['title', 'lead', 'right'].forEach((k) => { if (plate[k]) out.push(plate[k]); });
  (plate.blocks || []).forEach((b) => {
    if (b.t === 'evidence') return;
    if (b.h) out.push(b.h);
    ['text', 'note', 'avoid', 'watch'].forEach((k) => { if (b[k]) out.push(b[k]); });
    (b.steps || []).forEach(out.push.bind(out));
    (b.rows || []).forEach((row) => row.forEach((c) => { if (c != null) out.push(String(c)); }));
    walk(b.items);
  });
  return out.join('　');
};

const termWords = [...PLAIN_BLACKLIST, '窄门', '判词', '判刑', '复利'];
const metrics = (t) => ({
  dash: (t.match(/——/g) || []).length,
  // 「是不是」是疑问句，不是「不是X，是Y」那套对仗句式，先剔掉再数，否则每盘都会假报一条
  notX: (t.replace(/是不是/g, '　').match(/不是[^。；，]{1,20}[，]?是/g) || []).length,
  duo: (t.match(/多半/g) || []).length,
  terms: termWords.filter((w) => t.includes(w)),
});

const rows = [];
const details = [];
for (const cs of CASES) {
  const b = cs.birth || {};
  const args = { datetime: b.datetime, gender: b.gender, place: b.place, trueSolar: b.trueSolar, lateZi: b.lateZi };
  const r = Engine.compute({ system: 'bazi', ...args, nowYear: NOW_YEAR });
  let zw = null;
  try { zw = Engine.compute({ system: 'ziwei', ...args }); } catch { zw = null; }
  const fr = buildFullRead(r, { zw, editions: 'both' });
  for (const p of fr.platesPlain || []) {
    const text = narration(p);
    const m = metrics(text);
    rows.push({ id: cs.id, no: p.no, title: p.title, ...m });
    if (m.notX) {
      const re = new RegExp('不是[^。；，]{1,20}[，]?是', 'g');
      [...text.matchAll(re)].forEach((mm) => {
        const s = mm.index - 18;
        details.push(`${cs.id} ${p.no}：…${text.slice(Math.max(0, s), mm.index + mm[0].length + 18)}…`);
      });
    }
  }
}

const LIMIT = { dash: 2, notX: 1, duo: 2 };
const fails = rows.filter((x) => x.dash > LIMIT.dash || x.notX > LIMIT.notX || x.duo > LIMIT.duo || x.terms.length);

if (JSON_OUT) {
  console.log(JSON.stringify({ limit: LIMIT, fails, rows }, null, 2));
} else {
  console.log('盘   版   破折号  不是X是Y  多半  术语');
  for (const x of rows) {
    const bad = x.dash > LIMIT.dash || x.notX > LIMIT.notX || x.duo > LIMIT.duo || x.terms.length;
    console.log(`${x.id}  ${String(x.no).padEnd(3)} ${String(x.dash).padStart(6)} ${String(x.notX).padStart(9)} ${String(x.duo).padStart(5)}  ${x.terms.join('/')}${bad ? '  ← 超' : ''}`);
  }
  const sum = rows.reduce((a, x) => ({ dash: a.dash + x.dash, notX: a.notX + x.notX, duo: a.duo + x.duo }), { dash: 0, notX: 0, duo: 0 });
  console.log(`\n合计：破折号 ${sum.dash}、不是X是Y ${sum.notX}、多半 ${sum.duo}；超线 ${fails.length} 版`);
  if (fails.length) {
    console.log('\n超线明细：');
    for (const x of fails) console.log(`  ${x.id} 版 ${x.no}：破折号 ${x.dash} / 不是X是Y ${x.notX} / 多半 ${x.duo} / 术语 ${x.terms.join('/') || '—'}`);
  }
  if (process.argv.includes('--detail') && details.length) {
    console.log('\n不是X是Y 原文：');
    [...new Set(details)].slice(0, 40).forEach((d) => console.log('  ' + d));
  }
}
process.exit(fails.length ? 1 : 0);
