// 数字同源：同一张盘在总览、骨架、婚姻几处印出来的十神，必须是同一个值。
// 加这一条的原因：0.90 里总览走 godCensus()（藏干只算本气）、骨架走 godStats()（含中余气、
// 归一到 10），两套权重各算一份，17 盘没有一盘对得上（最大 14.6pp）。上一轮修好了，
// 但没有任何断言拦着——下次谁在总览里再算一遍，纸面会重新裂开，而 240 多条测试全绿。
// 这里只断言「印出来的数」，不钉具体分数：盘一变分数就动。
import fs from 'node:fs';
import path from 'node:path';
import { ok, eq } from './_harness.mjs';
import * as Engine from '../engine/index.js';
import { buildOverview } from '../engine/overview.js';

const root = path.resolve(import.meta.dirname, '..');
const cases = JSON.parse(fs.readFileSync(path.join(root, 'test', 'fixtures', 'accuracy-cases.json'), 'utf8'));
const NOW = 2026;
const GROUPS = ['印', '比劫', '食伤', '财', '官杀'];
const pick = (text, name) => {
  const m = String(text).match(new RegExp(`${name}\\s*(\\d+(?:\\.\\d+)?)%`));
  return m ? Number(m[1]) : null;
};
const sum = (a) => a.reduce((x, y) => x + y, 0);

// 骨架页那张「十神：印 2%／比劫 40%／…」的 evidence 行，这才是纸面上的官方一份
function skeletonGodLine(plate) {
  const ev = (plate.blocks || []).find((b) => b.t === 'evidence');
  const item = ((ev && ev.items) || []).find((x) => String(x).startsWith('十神：'));
  return item || '';
}

let ovMismatch = 0;
let sumBad = 0;
let nameBad = 0;
let spouseBad = 0;
let lineMissing = 0;

for (const cs of cases) {
  const base = { calendar: 'solar', datetime: cs.birth.datetime, gender: cs.birth.gender,
    trueSolar: cs.birth.trueSolar, lateZi: cs.birth.lateZi, nowYear: NOW };
  const bazi = Engine.compute({ system: 'bazi', ...base });
  let ziwei = null;
  try { ziwei = Engine.compute({ system: 'ziwei', ...base }); } catch (e) { ziwei = null; }
  const fr = Engine.buildFullRead(bazi, { zw: ziwei, editions: 'both' });
  const ov = buildOverview({ bazi, ziwei, nowYear: NOW });
  const skeleton = fr.plates.find((p) => p.id === 'skeleton');
  const g = bazi.frame.godStats.groups;
  const line = skeletonGodLine(skeleton);

  // ① 骨架那行五个数，加回去必须正好 100（值 0.1 步进，四舍五入后容 0.6）
  const shown = GROUPS.map((k) => pick(line, k));
  if (shown.some((v) => v === null)) lineMissing += 1;
  else if (Math.abs(sum(shown) - 100) > 0.6) sumBad += 1;

  // ② 总览交叉表里印的十神，必须等于骨架那行的同一个数（容差 0.05，只差四舍五入）
  const ovText = (ov.cross || ov.crossList || []).map((r) => `${r.topic} ${r.bazi}`).join(' | ');
  const pairs = GROUPS.map((k) => [k, pick(ovText, k), pick(line, k)])
    .filter(([, a, b]) => a !== null && b !== null);
  if (pairs.length < 2) lineMissing += 1;            // 一个都比不上，说明抓错了地方，别让它假装通过
  else if (pairs.some(([, a, b]) => Math.abs(a - b) > 0.05)) ovMismatch += 1;

  // ③ 骨架 lead 里「N% 落在 A、B」的名单，加起来必须等于 N——
  //    求和把整组算进去、命名却按门槛过滤，是上一轮修掉的同一个病。
  const m = String(skeleton.lead || '').match(/(\d+(?:\.\d+)?)%\s*落在([^，。]+)/);
  if (m) {
    const names = m[2].split('、').filter((k) => GROUPS.includes(k));
    if (names.length && Math.abs(sum(names.map((k) => Number(g[k] || 0))) * 10 - Number(m[1])) > 0.6) nameBad += 1;
  }

  // ④ 配偶星在盘上为 0 时，婚姻页不许再说「缘分不缺，质量不差」
  //    门槛与产品同源：loveCore 的分支是 c.spouseW < 0.05（0.5%，即真的一个字都没有）；
  //    3% 这种「薄但有」不在这一支，仍走「缘分不缺」，别把阈值放宽把好盘一起抓进来。
  const spouseKey = /坤/.test(fr.meta.gender) ? '官杀' : '财';
  const spouseW = Number(g[spouseKey] || 0);
  const mi = fr.plates.findIndex((p) => p.id === 'marriage');
  if (mi >= 0 && spouseW < 0.05) {
    const notes = [fr.plates[mi], fr.platesPlain[mi]]
      .map((p) => ((p.blocks || []).find((b) => b.t === 'note') || {}).text || '')
      .join(' ');
    if (notes.includes('缘分不缺')) spouseBad += 1;
    if (!/一个字都没有|不显/.test(notes)) spouseBad += 1;
  }
}

eq('⓪ 抓到了骨架的十神行（抓空就别算通过）', lineMissing, 0);
eq('① 骨架十神五组合计 = 100（对不上的盘）', sumBad, 0);
eq('② 总览与骨架的十神是同一个数（对不上的盘）', ovMismatch, 0);
eq('③ 骨架「N% 落在…」的名单加得回 N（对不上的盘）', nameBad, 0);
eq('④ 配偶星 0 的盘不再说「缘分不缺」（对不上的盘）', spouseBad, 0);
ok('四条同源判据覆盖了 17 盘', cases.length === 17);
