/**
 * 17 盘的「判断」回归锚。
 *
 * 为什么需要它：改一句文案不该红，改一个判断必须红。现有测试量的是「术语清没清」「表还在不在」
 * 「压缩率」，改了 `topGod` 的取法、改了当前大运的判据、改了配偶星的阈值——它们全绿。
 *
 * 分两层：
 *   判断层（topGod / topPct / level / strongest / weakest / spouseGod / spouseW / curAge / curPast）
 *     —— 严格相等。变了就是判断变了，必须有人看过再更新。
 *   量化层（plates / tables / chars）
 *     —— 容 ±3%，只防「整块消失」这类塌方。
 *
 * 更新方式：`UPDATE_EXPECT=1 node --test test/editions-snapshot.test.mjs`
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as E from '../engine/index.js';

const FIX = new URL('./fixtures/expect-plates.json', import.meta.url);
const expect = JSON.parse(fs.readFileSync(FIX, 'utf8'));
const cases = JSON.parse(fs.readFileSync(new URL('./fixtures/accuracy-cases.json', import.meta.url), 'utf8'));

const JUDGE = ['topGod', 'topPct', 'level', 'strongest', 'weakest', 'spouseGod', 'spouseW', 'curAge', 'curPast', 'dayunN'];
const QUANT = ['plates', 'platesPlain', 'tablesEv', 'tablesPlain', 'charsEv', 'charsPlain'];

const r1 = (n) => Math.round(n * 10) / 10;

const snap = (cs) => {
  const b = cs.birth;
  const r = E.compute({ system: 'bazi', datetime: b.datetime, gender: b.gender, place: b.place, trueSolar: b.trueSolar, lateZi: b.lateZi });
  let zw = null;
  try { zw = E.compute({ system: 'ziwei', datetime: b.datetime, gender: b.gender, place: b.place, trueSolar: b.trueSolar }); } catch { zw = null; }
  const fr = E.buildFullRead(r, { zw, editions: 'both' });
  const c = fr.ctxBrief || {};
  const g = c.g || {};
  const keys = Object.keys(g);
  const top = keys.length ? keys.sort((a, x) => (g[x] || 0) - (g[a] || 0))[0] : null;
  const dy = c.dayun || [];
  // 直接读产品算好的那一段，不自己按 from/to 推——自己推的话，产品那边判错了这里也看不出来。
  const curAge = c.cur ? Number(c.cur.from) : null;
  const curPast = c.curPast === undefined ? null : c.curPast;
  return {
    plates: (fr.plates || []).length,
    platesPlain: (fr.platesPlain || []).length,
    topGod: top,
    topPct: top ? r1((g[top] || 0) * 10) : null,
    level: c.level ?? null,
    strongest: c.strongest ?? null,
    weakest: c.weakest ?? null,
    spouseGod: c.spouseGod ?? null,
    spouseW: c.spouseW ?? null,
    curAge,
    curPast,
    dayunN: dy.length,
    liunianN: (c.liunian || []).length,
    tablesEv: (fr.plates || []).flatMap((p) => p.blocks || []).filter((x) => x.t === 'table').length,
    tablesPlain: (fr.platesPlain || []).flatMap((p) => p.blocks || []).filter((x) => x.t === 'table').length,
    charsEv: (fr.plates || []).flatMap((p) => p.blocks || []).reduce((n, x) => n + (typeof x.text === 'string' ? x.text.length : 0) + (typeof x.lead === 'string' ? x.lead.length : 0), 0),
    charsPlain: (fr.platesPlain || []).flatMap((p) => p.blocks || []).reduce((n, x) => n + (typeof x.plain === 'string' ? x.plain.length : 0) + (typeof x.plainLead === 'string' ? x.plainLead.length : 0), 0),
  };
};

test('判断层：17 盘的结论必须与快照完全一致', () => {
  const bad = [];
  const fresh = {};
  for (const cs of cases) {
    const now = snap(cs);
    fresh[cs.id] = now;
    const was = expect[cs.id];
    if (!was) { bad.push(`${cs.id}: 快照里没有这一盘`); continue; }
    for (const k of JUDGE) {
      if (JSON.stringify(now[k]) !== JSON.stringify(was[k])) {
        bad.push(`${cs.id}.${k}: ${JSON.stringify(was[k])} → ${JSON.stringify(now[k])}`);
      }
    }
  }
  if (process.env.UPDATE_EXPECT) {
    fs.writeFileSync(FIX, JSON.stringify(fresh, null, 1) + '\n');
    console.log('已按当前产物重写快照，请确认每一处差异都是想要的');
    return;
  }
  assert.deepEqual(bad, [], '判断变了（确认是想要的改动后，用 UPDATE_EXPECT=1 重写快照）：\n' + bad.join('\n'));
});

test('量化层：页、表、字数不许塌方（容 ±3%）', () => {
  const bad = [];
  for (const cs of cases) {
    const now = snap(cs);
    const was = expect[cs.id];
    if (!was) continue;
    for (const k of QUANT) {
      const a = was[k];
      const b = now[k];
      if (typeof a !== 'number' || typeof b !== 'number') continue;
      if (a === 0) { if (b !== 0) bad.push(`${cs.id}.${k}: 0 → ${b}`); continue; }
      const d = Math.abs(b - a) / a;
      if (d > 0.03) bad.push(`${cs.id}.${k}: ${a} → ${b}（${(d * 100).toFixed(1)}%）`);
    }
  }
  assert.deepEqual(bad, [], '量化指标漂了 >3%：\n' + bad.join('\n'));
});
