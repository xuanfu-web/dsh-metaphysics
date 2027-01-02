// 《增删卜易》卦例初探（220 例）语料回归
//
// 语料来自用户提供的 PDF，经 tools/extract-zengshan-cases.py 整理为 JSON。
// 这里不把书评当规则真值，只检查两件确定的事：
//   1. 220 例、1320 行卦盘字段完整，例题编号连续；
//   2. 每一行卦盘都能被 buildLiuyao() 复现（含变卦阴阳、世应、六神）。
// 历史上引擎曾用本卦阴阳渲染变卦，造成 282 行不符，这个测试把它钉住。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildLiuyao } from '../engine/liuyao.js';
import { ok, eq } from './_harness.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'sources', 'zengshan-buyi-220.json'), 'utf8'));
const SHENG = { 木: '火', 火: '土', 土: '金', 金: '水', 水: '木' };
const KE = { 木: '土', 土: '水', 水: '火', 火: '金', 金: '木' };
const PALACE_EL = { 乾: '金', 兑: '金', 离: '火', 震: '木', 巽: '木', 坎: '水', 艮: '土', 坤: '土' };
function liuqinOf(palaceElement, el) {
  if (palaceElement === el) return '兄弟';
  if (SHENG[palaceElement] === el) return '子孙';
  if (SHENG[el] === palaceElement) return '父母';
  if (KE[palaceElement] === el) return '妻财';
  if (KE[el] === palaceElement) return '官鬼';
  return null;
}

eq('220 例', data.cases.length, 220);
eq('例题编号 1..220 连续', data.cases.map((c) => c.id).join(','), Array.from({ length: 220 }, (_, i) => i + 1).join(','));
eq('每例都有问句', data.cases.every((c) => c.question && c.question.trim().length > 0), true);
eq('每例都有六行卦盘', data.cases.every((c) => c.chartRowsTopDown.length === 6), true);
eq('总卦盘行数 1320', data.cases.reduce((n, c) => n + c.chartRowsTopDown.length, 0), 1320);
eq('无日期的只有例49', data.cases.filter((c) => !c.dateGiven).map((c) => c.id).join(','), '49');
eq('缺旬空的只有例49', data.cases.filter((c) => !c.xunKong).map((c) => c.id).join(','), '49');
eq('引言两条', data.preambles.length, 2);

const diffs = [];
let rowsChecked = 0;
let changedCharts = 0;
for (const c of data.cases) {
  const r = buildLiuyao({
    lines: c.lines,
    question: c.question,
    ...(c.dateGiven ? { dayGanZhi: { stem: c.dayStem, branch: c.dayBranch, name: c.dayGanZhi } } : {}),
  });
  const bad = (field, got, want) => diffs.push(`例${c.id} ${field}: book=${JSON.stringify(want)} engine=${JSON.stringify(got)}`);
  if (r.ben.name !== c.ben.name) bad('ben.name', r.ben.name, c.ben.name);
  if (r.ben.palace !== c.ben.palace) bad('ben.palace', r.ben.palace, c.ben.palace);
  if (c.bian) {
    if (!r.bian) { bad('bian', null, c.bian.name); continue; }
    if (r.bian.name !== c.bian.name) bad('bian.name', r.bian.name, c.bian.name);
    if (r.bian.palace !== c.bian.palace) bad('bian.palace', r.bian.palace, c.bian.palace);
    changedCharts++;
  }
  for (const row of c.chartRowsTopDown) {
    rowsChecked++;
    const p = row.position;
    const eb = r.ben.lines[p - 1];
    for (const [field, got, want] of [
      ['liuqin', eb.liuqin, row.ben.liuqin],
      ['branch', eb.branch, row.ben.branch],
      ['element', eb.element, row.ben.element],
      ['yinYang', eb.yinYang, row.ben.yinYang],
      // 书上的卦画用“▅”，引擎用“━”，只核口径一致的阴阳编码。
      ['symbol', eb.symbol, eb.yinYang === '阳' ? '━━━━━' : '━━ ━━'],
      // 六神随日干起，例49原书未给日期，跳过这项。
      ...(c.dateGiven ? [['liushen', eb.liushen, row.ben.liushen]] : []),
      ['shi', eb.shi, row.shi],
      ['ying', eb.ying, row.ying],
    ]) if (got !== want) bad(`本卦${p}爻 ${field}`, got, want);

    if (r.bian) {
      const xb = r.bian.lines[p - 1];
      for (const [field, got, want] of [
        // 变卦六亲按引擎自身宫五行核；书上按本卦宫，两者按构造不同。
        ['liuqin', xb.liuqin, liuqinOf(PALACE_EL[r.bian.palace[0]], row.bian.element)],
        ['branch', xb.branch, row.bian.branch],
        ['element', xb.element, row.bian.element],
        ['yinYang', xb.yinYang, row.bian.yinYang],
        ['symbol', xb.symbol, xb.yinYang === '阳' ? '━━━━━' : '━━ ━━'],
      ]) if (got !== want) bad(`变卦${p}爻 ${field}`, got, want);
    }
  }
}

eq('220 张卦盘逐行对拍零差异', diffs.slice(0, 5).join(' | '), '');
eq('检查到 1320 行', rowsChecked, 1320);
eq('变卦 175 例', changedCharts, 175);

// 钉住这次修掉的 bug：例1 乾为天四爻老阳变阴，变卦风天小畜四爻须为阴。
{
  const r = buildLiuyao({ lines: [7, 7, 7, 9, 7, 7], question: '乾为天四爻动' });
  eq('例1变卦四爻为阴', r.bian.lines[3].yinYang, '阴');
  eq('例1变卦四爻符号', r.bian.lines[3].symbol, '━━ ━━');
  eq('例1本卦四爻仍为阳', r.ben.lines[3].yinYang, '阳');
}
// 例206 离为火初爻老阳变阴、五爻老阴变阳，变卦火山旅。
{
  const r = buildLiuyao({ lines: [9, 8, 7, 7, 8, 7], question: '离为火初五爻动' });
  eq('例206变卦初爻为阴', r.bian.lines[0].yinYang, '阴');
  eq('例206变卦五爻仍为阴', r.bian.lines[4].yinYang, '阴');
  eq('例206变卦为火山旅', r.bian.name, '火山旅');
}
