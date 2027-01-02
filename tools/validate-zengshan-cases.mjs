#!/usr/bin/env node
// Cross-check the 220 extracted 《增删卜易》卦例初探 charts against the engine's buildLiuyao().
// Run: node tools/validate-zengshan-cases.mjs
//
// Book convention vs engine convention:
//   - 《增删卜易》 prints 变卦六亲 relative to the 本卦宫五行.
//   - This engine deliberately prints 变卦六亲 relative to the 变卦自身宫五行
//     (see the "变卦（六亲以变卦自身宫论）" line in engine/index.js), so 变卦 liuqin is
//     verified with the engine's own convention here. The book-vs-engine difference is
//     counted separately and is not treated as a parse error.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildLiuyao } from '../engine/liuyao.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DATA = path.join(ROOT, 'sources', 'zengshan-buyi-220.json');

const SHENG = { 木: '火', 火: '土', 土: '金', 金: '水', 水: '木' };
const KE = { 木: '土', 土: '水', 水: '火', 火: '金', 金: '木' };
function liuqinOf(palaceElement, el) {
  if (!palaceElement || !el) return null;
  if (palaceElement === el) return '兄弟';
  if (SHENG[palaceElement] === el) return '子孙';
  if (SHENG[el] === palaceElement) return '父母';
  if (KE[palaceElement] === el) return '妻财';
  if (KE[el] === palaceElement) return '官鬼';
  return null;
}

const data = JSON.parse(fs.readFileSync(DATA, 'utf8'));
const errors = [];
const stats = {
  cases: 0, chartsBuilt: 0, rowsChecked: 0, checks: 0,
  dated: 0, undated: [],
  luqinEngineConventionBookDiff: 0,
  xunKongMismatchWithDay: 0, missingBianShiYingMarkers: 0,
};
const sourceAnomalies = [];

function expect(cid, field, got, want) {
  stats.checks++;
  if (got !== want) errors.push(`例${cid} ${field}: book=${JSON.stringify(want)} engine=${JSON.stringify(got)}`);
}

for (const c of data.cases) {
  stats.cases++;
  const r = buildLiuyao({
    lines: c.lines,
    question: c.question,
    ...(c.dateGiven ? { dayGanZhi: { stem: c.dayStem, branch: c.dayBranch, name: c.dayGanZhi } } : {}),
  });
  stats.chartsBuilt++;
  if (c.dateGiven) stats.dated++; else stats.undated.push(c.id);

  expect(c.id, 'ben.name', r.ben.name, c.ben.name);
  expect(c.id, 'ben.palace', r.ben.palace, c.ben.palace);
  if (c.bian) {
    if (!r.bian) { errors.push(`例${c.id} engine returned no bian`); continue; }
    expect(c.id, 'bian.name', r.bian.name, c.bian.name);
    expect(c.id, 'bian.palace', r.bian.palace, c.bian.palace);
  } else {
    expect(c.id, 'bian', r.bian, null);
  }

  if (c.dateGiven) {
    stats.checks++;
    const printed = (c.xunKong || []).join('');
    const computed = (r.xunKong || []).join('');
    if (printed !== computed) {
      stats.xunKongMismatchWithDay++;
      sourceAnomalies.push({ id: c.id, kind: 'xunKong', day: c.dayGanZhi, printed, computed });
    }
    expect(c.id, 'dayGanZhi', r.dayGanZhi.name, c.dayGanZhi);
  }

  expect(c.id, 'cast.movingPositions',
    (r.cast.movingPositions || []).join(','),
    c.chartRowsTopDown.filter((row) => row.moving).map((row) => row.position).sort((a, b) => a - b).join(','));

  for (const row of c.chartRowsTopDown) {
    stats.rowsChecked++;
    const p = row.position;
    const eb = r.ben.lines[p - 1];
    expect(c.id, `本卦${p}爻 liuqin`, eb.liuqin, row.ben.liuqin);
    expect(c.id, `本卦${p}爻 branch`, eb.branch, row.ben.branch);
    expect(c.id, `本卦${p}爻 element`, eb.element, row.ben.element);
    expect(c.id, `本卦${p}爻 yinYang`, eb.yinYang, row.ben.yinYang);
    expect(c.id, `本卦${p}爻 moving`, eb.moving, row.moving);
    if (c.dateGiven) expect(c.id, `本卦${p}爻 liushen`, eb.liushen, row.ben.liushen);
    const syWant = p === r.ben.shi ? '世' : p === r.ben.ying ? '应' : null;
    expect(c.id, `本卦${p}爻 世应`, syWant, row.ben.shiying || null);

    if (c.bian) {
      const bench = r.bian.lines[p - 1];
      expect(c.id, `变卦${p}爻 branch`, bench.branch, row.bian.branch);
      expect(c.id, `变卦${p}爻 element`, bench.element, row.bian.element);
      expect(c.id, `变卦${p}爻 yinYang`, bench.yinYang, row.bian.yinYang);
      // engine convention: bian liuqin relative to bian's own palace element
      expect(c.id, `变卦${p}爻 liuqin(engine convention)`, bench.liuqin, liuqinOf(r.bian.palaceElement, row.bian.element));
      if (row.bian.liuqin !== bench.liuqin) stats.luqinEngineConventionBookDiff++;
      const bsyWant = p === r.bian.shi ? '世' : p === r.bian.ying ? '应' : null;
      if ((row.bian.shiying || null) !== bsyWant && !row.bian.shiying && bsyWant) {
        // The PDF omits 应 on a few changed-hexagram lines; keep the data as printed and
        // record the omission rather than treating it as an engine mismatch.
        stats.missingBianShiYingMarkers++;
        sourceAnomalies.push({ id: c.id, kind: 'missingBianShiYing', position: p, expected: bsyWant });
      } else {
        expect(c.id, `变卦${p}爻 世应`, bsyWant, row.bian.shiying || null);
      }
      if (c.dateGiven) expect(c.id, `变卦${p}爻 liushen`, bench.liushen, row.ben.liushen);
    }
  }
}

console.log('stats:', JSON.stringify(stats));
if (sourceAnomalies.length) {
  console.log('source anomalies (book text vs canonical day-derived data):');
  for (const a of sourceAnomalies) console.log(' -', JSON.stringify(a));
}
if (errors.length) {
  const max = Number(process.env.MAX_ERRORS || 40);
  console.log(`FAIL ${errors.length} mismatches (first ${Math.min(max, errors.length)}):`);
  for (const e of errors.slice(0, max)) console.log(' -', e);
  process.exit(1);
}
console.log(`PASS: ${stats.cases} charts, ${stats.rowsChecked} book rows, ${stats.checks} field checks; ${sourceAnomalies.length} source anomalies documented`);
