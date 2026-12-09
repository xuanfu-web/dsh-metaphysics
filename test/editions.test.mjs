// 双版本（依据版 / 断语版）：投影是否忠实、断语是否真的说人话、覆盖是否齐。
// 这里钉五类义务：
//   ① 断语版是投影不是重算——分数、窗口、排序一格不动，原版一格不动；
//   ② 断语版不许出现术语，且必须比依据版短至少 15%；
//   ③ 每个该改写的字段都改写了，不靠「看起来没问题」；
//   ④ 整块豁免（plainDrop）有上限，白名单不能吃掉覆盖率；
//   ⑤ e2e 抽样必须覆盖全部旺衰分支，且抽样清单从 e2e 脚本里读，不在这里写死。
import { readFileSync } from 'node:fs';
import { ok, eq } from './_harness.mjs';
import * as Engine from '../engine/index.js';
import { PLAIN_BLACKLIST } from '../engine/claims.js';
import { PLAIN_KEEP, plainGaps, applyEdition } from '../engine/claims-plain.js';

const CASES = JSON.parse(readFileSync('test/fixtures/accuracy-cases.json', 'utf8'));
const NOW_YEAR = 2026;

const build = (cs, editions) => {
  const b = cs.birth || {};
  const args = { datetime: b.datetime, gender: b.gender, place: b.place, trueSolar: b.trueSolar, lateZi: b.lateZi };
  const r = Engine.compute({ system: 'bazi', ...args, nowYear: NOW_YEAR });
  let zw = null;
  try { zw = Engine.compute({ system: 'ziwei', ...args }); } catch { zw = null; }
  return { r, fr: Engine.buildFullRead(r, { zw, editions }) };
};

// 只数「叙事文字」：不数依据条目（ev）、置信度、以及断语版专用字段。
const narration = (plate) => {
  const out = [];
  const plainKeys = new Set(['ev', 'conf', 'confShown', 'plainTitle', 'plainText', 'plainNote', 'plainLead',
    'plainSub', 'plainRight', 'plain', 'plainK', 'plainN', 'plainH', 'plainV', 'plainSteps', 'plainAvoid', 'plainWatch']);
  const walk = (v) => {
    if (typeof v === 'string') { out.push(v); return; }
    if (Array.isArray(v)) { v.forEach(walk); return; }
    if (v && typeof v === 'object') {
      Object.entries(v).forEach(([k, x]) => { if (!plainKeys.has(k)) walk(x); });
    }
  };
  ['title', 'lead', 'right'].forEach((k) => { if (plate[k]) out.push(plate[k]); });
  (plate.blocks || []).forEach((b) => {
    if (b.t === 'evidence') return;
    if (b.h) out.push(b.h);
    ['text', 'note', 'avoid', 'watch'].forEach((k) => { if (b[k]) out.push(b[k]); });
    (b.steps || []).forEach(out.push.bind(out));
    // 表体是形式层，不是散文：六亲表的「星」列（偏财/正印/比劫）、大运表的十神列，
    // 本来就是让人拿去对号的速查值。声明 plainKeepTerm 的表只数标题与说明，
    // 表体交给下一条断言（表格里的术语有白名单，且不许超过块数 30%）。
    if (!b.plainKeepTerm) {
      (b.rows || []).forEach((row) => row.forEach((c) => { if (c != null) out.push(String(c)); }));
    }
    walk(b.items);
  });
  return out.join('');
};

const chars = (plates) => plates.reduce((a, p) => a + narration(p).length, 0);
const hits = (s) => [...new Set(PLAIN_BLACKLIST.filter((w) => s.includes(w)))];

// ① 词表本身：不许被清空，也不许漏掉用户点名的那些
ok('黑名单不是摆设：词条数 > 20', PLAIN_BLACKLIST.length > 20, `实际 ${PLAIN_BLACKLIST.length}`);
const MUST = ['用神', '忌神', '日主', '格局', '财星', '官星', '印星', '食伤', '比劫', '藏干', '透干',
  '得令', '失令', '通根', '长生', '墓库', '空亡', '伏神', '世应', '纳甲', '文昌', '天乙'];
eq('点名的术语一个不少', PLAIN_BLACKLIST.filter((w) => MUST.includes(w)).length, MUST.length);

// ② 全集口径 A：12 盘 × 2 版，逐盘都跑
const built = CASES.map((cs) => ({ id: cs.id, extreme: !!cs.extreme, ...build(cs, 'both') }));
ok('12 盘都生成了断语版', built.every((x) => Array.isArray(x.fr.platesPlain) && x.fr.platesPlain.length === x.fr.plates.length),
  built.filter((x) => !x.fr.platesPlain).map((x) => x.id).join(' '));

// ②b 版号必须连续。plateCross 在没有紫微盘时返回 null 被 filter 掉，各条 plate 上硬编码的 no
// 就会留下「II → IV」的空号，纸面上看起来像缺了一页。有紫微、无紫微两条路都测。
// 版号是中文数字、从「一」起：盘面页是前置页，不占长文的号
const CN_NO = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二', '十三', '十四', '十五'];
const nos = (fr) => (fr.plates || []).map((p) => p.no);
const contiguous = (arr) => arr.every((n, i) => n === CN_NO[i]);
const badSeq = (list) => list.filter((x) => !contiguous(nos(x.fr))).map((x) => `${x.id}: ${nos(x.fr).join(' ')}`).join(' | ');
ok('版号连续，从「一」起', built.every((x) => contiguous(nos(x.fr))), badSeq(built));
ok('版号不重复', built.every((x) => new Set(nos(x.fr)).size === nos(x.fr).length), '');

const noZw = CASES.map((cs) => {
  const b = cs.birth || {};
  const r = Engine.compute({ system: 'bazi', datetime: b.datetime, gender: b.gender, place: b.place, trueSolar: b.trueSolar, lateZi: b.lateZi, nowYear: NOW_YEAR });
  return { id: cs.id, fr: Engine.buildFullRead(r, { editions: 'both' }) };
});
ok('没有紫微盘时版号照样连续', noZw.every((x) => contiguous(nos(x.fr))), badSeq(noZw));
ok('没有紫微盘时 cross 整版不生成', noZw.every((x) => !x.fr.plates.some((p) => p.id === 'cross')), '');
ok('断语版每条的版号与依据版一致', built.every((x) => x.fr.platesPlain.every((p, i) => p.no === x.fr.plates[i].no)), '');

const ratios = built.map((x) => chars(x.fr.platesPlain) / Math.max(1, chars(x.fr.plates)));
// 原先这条要求 ≤ 0.85（至少压掉 15%）。那是「断语版靠删表变短」时期定的标准：
// 十张表里有九张静默消失，字数自然掉三成，可代价是六亲星位、大运、四宫那些信息整片不见。
// 现在改成「表要么留着、要么换成一句说明」——删掉的信息一条都不许凭空消失，
// 断语版的产出从「删内容」变成「换说法」，对策块那种本来就必须保留的建议也不再压。
// 于是 0.85 这条线不再描述设计意图，改成「必须比依据版短」（≤0.92），
// 真正管住「不许偷删」的是下面两条：豁免占比 ≤30%、断语版表数不能掉过低。
ok('逐盘压缩率 ≤ 0.92（断语版必须比依据版短）', ratios.every((v) => v <= 0.92), `最大 ${Math.max(...ratios).toFixed(3)}`);
ok('压缩没有过头到失真（≥ 0.40）', ratios.every((v) => v >= 0.4), `最小 ${Math.min(...ratios).toFixed(3)}`);

// 表的下限：依据版 11 张，断语版留 5 张（六亲 / 职业 / 五行 / 流年 / 应期），
// 另外 6 张（两套核对、三条证据、大运、十神权重、四宫）改成一段话。
// 若哪天有人图省事把表整片 drop 掉又不配 plainProse，这条会先叫。
const tableCount = (plates) => plates.reduce((a, p) => a + (p.blocks || []).filter((b) => b.t === 'table').length, 0);
const tableKeep = built.map((x) => tableCount(x.fr.platesPlain) / Math.max(1, tableCount(x.fr.plates)));
// 2026-12 更新（P2）：极端盘（extreme: true）的流年表 / 应期表本来就没有可排的年份，
// 依据版这两页已经是 note 而不是表，分母从 11 掉到 9；固定「改写 6 张表」的预算没变，
// 比例却从 0.45 掉到 0.33——这是公式的分母效应，不是多删了表。
// 所以 40% 那条仍钉原来 12 盘（口径一格没放宽），极端盘改用下面「最多改 6 张」的绝对值来守。
ok('断语版保留至少 40% 的表（不许整片删表）', built.filter((x) => !x.extreme).every((x) => tableKeep[built.indexOf(x)] >= 0.4),
  `最小 ${Math.min(...built.filter((x) => !x.extreme).map((x) => tableKeep[built.indexOf(x)])).toFixed(2)}`);
// 绝对值口径：依据版有几张表，断语版最多只能把 7 张改写成一段话（六亲核对 / 三条证据 /
// 大运 / 十神权重 / 四宫 / 双盘核对 / 大运×大限同轴）。超过 7 张就是又回到「靠删表变短」。
// 2026-12-09：同轴表加进来后从 6 抬到 7——它是新增的一张表，不是原来哪张被多删了一次；
// 抬的是「可改写张数」的绝对上限，比例那条（≥40%）没动。
const droppedTables = built.map((x) => ({ id: x.id, n: tableCount(x.fr.plates) - tableCount(x.fr.platesPlain) }));
ok('每盘最多 7 张表改写成一段话', droppedTables.every((x) => x.n <= 7),
  droppedTables.filter((x) => x.n > 7).map((x) => `${x.id}:${x.n}`).join(' '));

const gaps = built.flatMap((x) => x.fr.plates.flatMap((p) => plainGaps(p).map((g) => `${x.id}:${p.id}:${g}`)));
eq('该改写的字段全部改写（缺口 0）', gaps.length, 0);

const vocab = built.flatMap((x) => x.fr.platesPlain
  .map((p) => ({ id: `${x.id}:${p.id}`, hit: hits(narration(p)) }))
  .filter((y) => y.hit.length)
  .map((y) => `${y.id}:${y.hit.join('/')}`));
eq('断语版正文不含任何术语', vocab.length, 0);

// ③ 白名单与整块豁免都有上限：豁免吃掉一半，覆盖率断言就成摆设
//    分母是「非证据块」；分子是「整块不出」+「按块类型整类豁免」的块。
const dropStats = built.map((x) => {
  const blocks = x.fr.plates.flatMap((p) => p.blocks.filter((b) => b.t !== 'evidence'));
  const dropped = blocks.filter((b) => b.plainDrop).length;
  const whitelisted = blocks.filter((b) => !b.plainDrop && PLAIN_KEEP.includes(b.t)).length;
  return { total: blocks.length, exempt: dropped + whitelisted, share: (dropped + whitelisted) / Math.max(1, blocks.length) };
});
ok('豁免块 + 白名单块 ≤ 块数的 30%', dropStats.every((s) => s.share <= 0.3),
  `最大 ${Math.max(...dropStats.map((s) => s.share)).toFixed(2)}`);

// ④ 投影是纯函数：原版一格不动（改返回值之后也不能反向污染）
const first = built[0].fr.plates;
const before = JSON.stringify(first);
const projected = first.map((p) => applyEdition(p, 'plain'));
projected[0].title = '——被改写——';
projected[0].blocks[0] = { t: 'note', text: '被替换' };
eq('改写投影的返回值，原 plates 逐字不变', JSON.stringify(first), before);
eq('原版没有被标成断语版', first.some((p) => p.edition === 'plain'), false);
eq('投影出来的才标 plain', projected.every((p) => p.edition === 'plain'), true);

// ⑤ 投影只换表达：推理结果（年份、分数、窗口）必须一致
//    断语版会整块删掉证据与豁免表，所以按「同一类块的数值流」比，不按块的下标比。
const nums = (plates) => plates.flatMap((p) => (p.blocks || []).flatMap((b) => {
  if (b.t === 'timeline') return (b.items || []).map((x) => `T${x.year}|${x.age}|${x.score}`);
  if (b.t === 'bars') return (b.items || []).map((x) => `B${x.label}|${x.v}`);
  if (b.t === 'stats') return (b.items || []).map((x) => `S${x.s}`);
  return [];
}));
eq('断语版与依据版的年份/分数/窗口完全一致', JSON.stringify(nums(built[0].fr.platesPlain)), JSON.stringify(nums(built[0].fr.plates)));

// ⑥ claim 落盘：每盘 13 条（七件事 7 + 事业 3 + 婚姻 3），id 确定性，且全部过结构校验
const claimCounts = built.map((x) => x.fr.plates.reduce((a, p) => a + (p.claims || []).length, 0));
ok('每盘 13 条 claim', claimCounts.every((n) => n === 13), claimCounts.join(' '));
const again = build(CASES[0], 'evidence').fr;
eq('同一盘两次编译，claimId 逐个相同',
  JSON.stringify(built[0].fr.plates.map((p) => (p.claims || []).map((c) => c.id))),
  JSON.stringify(again.plates.map((p) => (p.claims || []).map((c) => c.id))));
const bad = built.flatMap((x) => x.fr.plates.flatMap((p) => (p.claims || []).filter((c) => !c.id || !c.level || !c.plain))).length;
eq('claim 全部带 id/level/plain', bad, 0);

// ⑦ 分支覆盖：抽样清单从 e2e 脚本里读，不在这里写死
//    以后引擎多出第 5 种旺衰分支而 e2e 没补盘，这条要红。
const e2e = readFileSync('tools/e2e-panel.mjs', 'utf8');
const m = e2e.match(/const PLAIN_SAMPLE = (\[[^\]]*\]);/);
ok('e2e 里能找到断语版抽样清单 PLAIN_SAMPLE', !!m);
const sample = m ? JSON.parse(m[1].replace(/'/g, '"')) : [];
const levelOf = (id) => {
  const cs = CASES.find((x) => x.id === id);
  if (!cs) return `缺盘:${id}`;
  const fr = build(cs, 'evidence').fr;
  const stats = fr.plates[0].blocks.find((b) => b.t === 'stats');
  return (stats && stats.items[0] && stats.items[0].s) || '—';
};
const allLevels = [...new Set(CASES.map((cs) => levelOf(cs.id)))].sort();
const sampled = [...new Set(sample.map(levelOf))].sort();
eq('e2e 抽样覆盖全部旺衰分支', sampled.join(','), allLevels.join(','));
eq('e2e 抽样盘数与分支数一致（一个分支至少一盘）', sample.length, allLevels.length);

// ⑨ 总览是 front matter，两版都出：断语版必须带 plain 字段，且整段不出现术语
//    以前只切了十二版，总览在断语版里仍写「身强 · 月劫格」，e2e 只扫带 .fr-title 的版页也绕开了它。
const ovs = built.map((x) => ({ id: x.id, ov: x.fr.overview }));
ok('12 盘都生成了总览', ovs.every((x) => x.ov && Array.isArray(x.ov.rows)));
const ovPlainText = (ov) => [
  (ov.meta && ov.meta.plainStructureText) || '',
  ...Object.values(ov.scores || {}).map((s) => (s.plainLabel || '') + (s.plainNote || '')),
  ...(ov.cross || []).flatMap((c) => [c.plainBazi || '', c.plainZiwei || '']),
  ...(ov.plainConclusion || []),
  ...(ov.keyYears || []).map((k) => k.plainTitle || ''),
].join('　');
ok('总览的断语版字段齐全（结构行 / 四卡 / 五处对照 / 三句总断 / 关键年）',
  ovs.every((x) => x.ov.meta.plainStructureText
    && (x.ov.plainConclusion || []).length
    && (x.ov.cross || []).every((c) => c.plainBazi && c.plainZiwei)
    && Object.values(x.ov.scores || {}).every((s) => s.plainLabel && s.plainNote)
    && (x.ov.keyYears || []).every((k) => k.plainTitle)),
  ovs.filter((x) => !(x.ov.meta.plainStructureText && (x.ov.plainConclusion || []).length)).map((x) => x.id).join(' '));
const ovHits = ovs.map((x) => ({ id: x.id, hit: hits(ovPlainText(x.ov)) })).filter((x) => x.hit.length);
eq('总览的断语版正文不含术语', ovHits.length, 0, ovHits.map((x) => `${x.id}:${x.hit.join('/')}`).join(' '));
ok('总览的断语版真的换了词（结构行与依据行不同）',
  ovs.every((x) => x.ov.meta.plainStructureText !== x.ov.meta.structureText));

// ⑩ 同一件事只许有一个生成器，但两个版位不能贴同一段话
//    P5（七件事里的健康项）与 IX（健康页）共用 healthStory，取的长度必须不同；
//    对策页的标题换成「动作」，不能复述七件事的判断标题。
const c0 = built[0].fr.platesPlain;
const plateOf = (id) => c0.find((p) => p.id === id) || {};
const sevenList = (plateOf('seven').blocks || []).find((b) => b.t === 'list');
const p5 = ((sevenList && sevenList.items) || []).find((x) => /缺的那头补回来/.test(x.text || '')) || {};
const healthPage = plateOf('health');
ok('P5 与 IX 不是同一段话（同源不等于同文）',
  !!p5.text && !!healthPage.lead && p5.text !== healthPage.lead,
  `P5 ${(p5.text || '').length} 字 / IX ${(healthPage.lead || '').length} 字`);
const actBlocks = (plateOf('actions').blocks || []).filter((b) => b.t === 'action');
const sevenTitles = ((sevenList && sevenList.items) || []).reduce((a, x) => { if (x.p) a[x.p] = x.title; return a; }, {});
const actDup = actBlocks.filter((b) => sevenTitles[b.p] && sevenTitles[b.p] === b.title);
eq('对策页标题不复述七件事的判断标题', actDup.length, 0, actDup.map((b) => b.p).join(' '));

// ⑪ 文风闸（M2）：断语版是给人读的口语，四条硬线不靠人眼抽查。
//    破折号 ≤2 / 版、不是X是Y ≤1 / 版、多半 ≤2 / 版、术语 0。
//    「是不是」是疑问句不是对仗句，先剔掉；「多半」的替换在投影层做（见 claims-plain.js）。
const PLAIN_EXTRA_TERMS = ['窄门', '判词', '判刑', '复利'];
const styleOf = (plate) => {
  const t = narration(plate);
  const t2 = t.replace(/是不是/g, '　');
  return {
    dash: (t.match(/——/g) || []).length,
    notX: (t2.match(/不是[^。；，]{1,20}[，]?是/g) || []).length,
    duo: (t.match(/多半/g) || []).length,
    terms: [...hits(t), ...PLAIN_EXTRA_TERMS.filter((w) => t.includes(w))],
  };
};
const overStyle = [];
for (const x of built) {
  for (const p of x.fr.platesPlain || []) {
    const s = styleOf(p);
    if (s.dash > 2 || s.notX > 1 || s.duo > 2 || s.terms.length) {
      overStyle.push(`${x.id}/${p.no} 破折号${s.dash} 不是X是Y${s.notX} 多半${s.duo} 术语${s.terms.join('/')}`);
    }
  }
}
eq('断语版文风四条线全部达标', overStyle.length, 0, overStyle.slice(0, 6).join('；'));

// ⑧ 不传 editions 时不生成断语版：面板没要，就别多背一份 HTML
const lean = build(CASES[0], undefined).fr;
eq('未要求时 platesPlain 为 null', lean.platesPlain, null);
eq('未要求时 editions 只有依据版', lean.editions.join(','), 'evidence');

// ⑨ 紫微：面板只排依据版（app.js / web-ui.js 都不传 editions），所以面板上不该出现版别两档。
//    「传 both 能生成」这条只是能力探针——紫微的词表还没接，将来真接上时，这里会先提醒改面板。
//    面板路径（不传 editions）必须拿不到 platesPlain，否则 report.js 会渲染一组点了没反应的按钮。
const zargs = { ...(CASES[0].birth || {}) };
let zfr = null;
try {
  const zr = Engine.compute({ system: 'ziwei', datetime: zargs.datetime, gender: zargs.gender, place: zargs.place });
  zfr = Engine.buildZiweiFullRead(zr, { editions: 'both' });
} catch (e) { zfr = null; }
eq('紫微断语版能力仍在（传 both 才有，面板不传）', zfr ? (Array.isArray(zfr.platesPlain) && zfr.platesPlain.length === zfr.plates.length) : false, true);
let zfr2 = null;
try {
  const zr2 = Engine.compute({ system: 'ziwei', datetime: zargs.datetime, gender: zargs.gender, place: zargs.place });
  zfr2 = Engine.buildZiweiFullRead(zr2);
} catch (e) { zfr2 = null; }
eq('紫微全解不生成 platesPlain（面板不显示版别按钮）', zfr2 ? (zfr2.platesPlain === undefined) : true, true);
