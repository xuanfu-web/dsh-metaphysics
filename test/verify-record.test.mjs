// 验前事沉淀：记录的规范化、主题归类、摘要、可复用判定、两链持久化守卫。
//
// 这一层只回答一件事：用户上次勾的「准 / 不准」能不能在下次打开同一张盘时还在，
// 并且不会因为换了出生时间被搬到另一张盘上。
import fs from 'node:fs';
import {
  buildRecord, normalizeMarks, recordSummary, reusable, marksFrom, mergeMarks,
  themeGroupOf, digestsOf, RECORD_VERSION, MARK_TEXT,
  recordFacts, toFactCase, exportCases,
} from '../engine/verify-record.js';
import { verifyFit } from '../engine/verify.js';
import { compute } from '../engine/index.js';
import { ok, eq } from './_harness.mjs';

const ROOT = new URL('../', import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, ROOT), 'utf8');

const ROWS = [
  { year: 2021, ganzhi: '辛丑', theme: '有冲：变动 / 摩擦', tier: '忌' },
  { year: 2022, ganzhi: '壬寅', theme: '流年偏顺', tier: '吉' },
  { year: 2023, ganzhi: '癸卯', theme: '有合：合作 / 牵引', tier: '平' },
  { year: 2024, ganzhi: '甲辰', theme: '流年偏压', tier: '忌' },
];

// ── ① 勾选规范化 ───────────────────────────────────────────
{
  const n = normalizeMarks(ROWS, { 2021: 'yes', 2022: 'no', 2023: 'unsure', 2024: 'maybe', 1999: 'yes', x: 'yes' });
  eq('只留这一盘问过的年份', Object.keys(n).sort(), ['2021', '2022', '2023']);
  eq('未知标记丢掉', n[2024], undefined);
  eq('年份表外的年份丢掉', n[1999], undefined);
  eq('三项合法勾选原样保留', [n[2021], n[2022], n[2023]], ['yes', 'no', 'unsure']);
  eq('空输入不炸', normalizeMarks(null, null), {});
  const numKey = normalizeMarks(ROWS, { '2022': 'yes' });
  eq('数字串年份也能对上', numKey[2022], 'yes');
}

// ── ② 主题归类 ─────────────────────────────────────────────
{
  eq('有冲归变动', themeGroupOf('有冲：变动 / 摩擦'), '变动');
  eq('流年偏顺归其他（没有主题词）', themeGroupOf('流年偏顺'), '其他');
  eq('事业类归事业', themeGroupOf('事业变动'), '事业');
  eq('财运类归财运', themeGroupOf('财运起伏'), '财运');
  eq('感情类归感情', themeGroupOf('感情变化'), '感情');
  eq('健康类归健康', themeGroupOf('健康问题'), '健康');
  eq('空主题归其他', themeGroupOf(''), '其他');
}

// ── ③ 记录形状 ─────────────────────────────────────────────
{
  const rec = buildRecord({
    shortId: 'BZ-TEST01', input: { datetime: '1990-05-12T14:30', gender: 'male', address: '河北石家庄' },
    rows: ROWS, marks: { 2021: 'yes', 2022: 'no' }, at: '2026-12-09',
  });
  eq('记录带 schema 版本', rec.v, RECORD_VERSION);
  eq('记录带盘指纹', rec.shortId, 'BZ-TEST01');
  eq('只存出生三项，不存整盘', Object.keys(rec.birth).sort(), ['address', 'datetime', 'gender']);
  eq('行数照原样', rec.rows.length, 4);
  eq('行上有主题分组', rec.rows[0].group, '变动');
  eq('没勾的行 mark 为空串', rec.rows[2].mark, '');
  ok('摘要按主题分组', rec.digest.length >= 2, String(rec.digest.length));
  ok('digest 每组带 rate 字段', rec.digest.every((d) => 'rate' in d));
  eq('非对象输入不炸', buildRecord(null).rows.length, 0);
  // 行里夹着非法年份时跳过，而不是造一条 year:null
  const dirty = buildRecord({ rows: [{ year: 'x', ganzhi: '甲' }, { year: 2001, ganzhi: '乙' }], marks: {} });
  eq('非法年份行被跳过', dirty.rows.map((r) => r.year), [2001]);
}

// ── ④ 摘要 ─────────────────────────────────────────────────
{
  const rec = buildRecord({ shortId: 'A', rows: ROWS, marks: { 2021: 'yes', 2022: 'yes', 2023: 'no', 2024: 'unsure' } });
  const s = recordSummary(rec);
  eq('摘要只数实质勾选（不含不确定）', s.answered, 3);
  eq('摘要算准的条数', s.yes, 2);
  eq('摘要算不准的条数', s.no, 1);
  eq('摘要单列不确定', s.unsure, 1);
  ok('摘要给最弱主题', !!s.weakGroup, s.weakGroup);
  const empty = recordSummary(buildRecord({ rows: ROWS, marks: {} }));
  eq('没勾时 answered 为 0', empty.answered, 0);
  eq('没勾时 rate 为 null', empty.rate, null);
  // digestsOf 直接吃行数组：不依赖 buildRecord 的 digest 字段是否被外部改过
  const d = digestsOf(rec.rows);
  eq('digestsOf 与记录里的 digest 同源', d.length, rec.digest.length);
}

// ── ⑤ 可复用判定 ───────────────────────────────────────────
{
  const rec = buildRecord({ shortId: 'S1', rows: ROWS, marks: { 2021: 'yes' } });
  ok('同一张盘、年份重合可复用', reusable(rec, ROWS, 'S1').ok);
  eq('可复用时报重合年份数', reusable(rec, ROWS, 'S1').shared, 4);
  ok('换盘不复用', !reusable(rec, ROWS, 'S2').ok);
  eq('换盘的理由写清楚', reusable(rec, ROWS, 'S2').reason, '换了盘');
  const narrow = ROWS.slice(3);
  ok('年份大半不重合不复用', !reusable(rec, narrow, 'S1').ok);
  ok('重合一半仍可复用（边界）', reusable(rec, ROWS.slice(2), 'S1').ok);
  eq('年份不重合的理由', reusable(rec, [{ year: 2011 }], 'S1').reason, '年份不重合');
  ok('空记录不复用', !reusable(null, ROWS, 'S1').ok);
  ok('shortId 缺失时按年份判断', reusable(rec, ROWS, '').ok);
}

// ── ⑥ 取回与合并 ───────────────────────────────────────────
{
  const rec = buildRecord({ shortId: 'S1', rows: ROWS, marks: { 2021: 'yes', 2022: 'no' } });
  const back = marksFrom(rec, ROWS);
  eq('取回两项', Object.keys(back).sort(), ['2021', '2022']);
  eq('取回的值不变', [back[2021], back[2022]], ['yes', 'no']);
  // 取回时要按当前年份表过滤：换了 verifyPast 窗口，旧年份不能复活
  const narrowed = marksFrom(rec, ROWS.slice(2));
  eq('窗口外的旧勾选不复活', Object.keys(narrowed), []);
  const merged = mergeMarks({ 2021: 'yes' }, { 2022: 'no', 2023: 'unsure' });
  eq('合并保留旧年份', merged[2021], 'yes');
  eq('合并写入新勾选', merged[2022], 'no');
  const overwritten = mergeMarks({ 2021: 'yes' }, { 2021: 'no' });
  eq('同一年的新值覆盖旧值', overwritten[2021], 'no');
  const ignored = mergeMarks({ 2021: 'yes' }, { 2021: 'bogus' });
  eq('非法新值不覆盖', ignored[2021], 'yes');
}

// ── ⑦ 贴合度按主题分开看 ───────────────────────────────────
{
  const rows = [
    { year: 2021, theme: '事业变动' },
    { year: 2022, theme: '事业变动' },
    { year: 2023, theme: '感情变化' },
    { year: 2024, theme: '感情变化' },
  ];
  const fit = verifyFit(rows, { 2021: 'yes', 2022: 'yes', 2023: 'no', 2024: 'no' });
  eq('总分仍按全部勾选算', [fit.answered, fit.yes, fit.rate], [4, 2, 0.5]);
  ok('按主题给出两组', fit.byGroup.length === 2, String(fit.byGroup.length));
  eq('事业组命中 2/2', [fit.byGroup.find((g) => g.group === '事业').yes, fit.byGroup.find((g) => g.group === '事业').answered], [2, 2]);
  eq('感情组命中 0/2', [fit.byGroup.find((g) => g.group === '感情').yes, fit.byGroup.find((g) => g.group === '感情').answered], [0, 2]);
  eq('最弱主题是感情', fit.weakGroup, '感情');
  eq('对不上的年份逐条列出', fit.misses, [2023, 2024]);
  ok('建议里点出全不对的那一类', /感情/.test(fit.advice) && /全没对上/.test(fit.advice), fit.advice);
  ok('建议里列出对不上的年份', /2023/.test(fit.advice), fit.advice);
  // 总分低时不再追加「某一类全不对」：低分本身已经说了
  const low = verifyFit(rows, { 2021: 'no', 2022: 'no', 2023: 'no', 2024: 'yes' });
  eq('低分档位', low.level, '低');
  ok('低分时建议回到输入核对', /出生时间/.test(low.advice), low.advice);
  eq('未勾选时没有分组', verifyFit(rows, {}).byGroup.length, 0);
}

// ── ⑧ 真实盘：勾选 → 记录 → 取回，一年都不少 ───────────────
{
  const r = compute({ system: 'bazi', datetime: '1990-05-12T14:30', gender: 'male', address: '河北石家庄', verifyPast: 6 });
  const marks = {};
  r.past.rows.forEach((row, i) => { marks[row.year] = i % 2 ? 'no' : 'yes'; });
  const rec = buildRecord({ shortId: r.shortId, input: r.input, rows: r.past.rows, marks, at: '2026-12-09' });
  eq('真实盘记录行数与验前事一致', rec.rows.length, r.past.rows.length);
  const back = marksFrom(rec, r.past.rows);
  eq('取回的年份与勾选一致', Object.keys(back).length, Object.keys(marks).length);
  ok('记录能被判定为同一张盘', reusable(rec, r.past.rows, r.shortId).ok);
  const fit = verifyFit(r.past.rows, back);
  eq('取回后能直接算贴合度', fit.answered, Object.keys(marks).length);
  // 换出生时间 → shortId 变 → 旧记录不能复用
  const other = compute({ system: 'bazi', datetime: '1990-05-12T15:30', gender: 'male', address: '河北石家庄', verifyPast: 6 });
  ok('换时辰后 shortId 不同', other.shortId !== r.shortId, `${r.shortId} / ${other.shortId}`);
  ok('换时辰后旧记录不复用', !reusable(rec, other.past.rows, other.shortId).ok);
}

// ── ⑨ 两链持久化守卫（源码级）──────────────────────────────
{
  const app = read('src/app.js');
  const web = read('src/web-ui.js');
  ok('面板链写死存储键', app.includes("const VERIFY_KEY = 'mp.verify.v1'"));
  ok('独立页链写死存储键', web.includes("const VERIFY_KEY = 'mp.verify.v1'"));
  ok('面板链勾选即存', /setPastMarks\(next\); savePast\(next\)/.test(app));
  ok('独立页勾选即存', /pastMarks\[pm\.dataset\.pmark\] = pm\.dataset\.mark; savePast\(\)/.test(web));
  ok('面板链出盘后恢复旧勾选', /Engine\.reusable\(rec, r\.past\.rows, r\.shortId\)/.test(app));
  ok('独立页出盘后恢复旧勾选', /window\.Engine\.reusable\(rec, r\.past\.rows, r\.shortId\)/.test(web));
  ok('面板链有清空入口', /clearPast/.test(app) && /清空已存/.test(app));
  ok('独立页有清空入口', /data-clrpast/.test(web) && /清空已存/.test(web));
  eq('标记文案只有三档', Object.keys(MARK_TEXT).sort(), ['no', 'unsure', 'yes']);
}

// ── 导出给准确度台账（层 B）──────────────────────────────────
// 勾选留在浏览器里、台账在仓库里，两边不通就等于白核对。这一组只验「搬得干净」：
// 准→confirmed、不确定→unverified、不准→denied，且不夹带整张盘的任何字段。
{
  const rec = buildRecord({
    shortId: 'abc123', input: { datetime: '1990-05-12T14:30', gender: 'male', address: '上海' },
    rows: ROWS, marks: { 2021: 'yes', 2022: 'no', 2023: 'unsure' }, at: '2026-12-09',
  });
  const { facts, denied } = recordFacts(rec);
  eq('准 → confirmed', facts.filter((f) => f.certainty === 'confirmed').map((f) => f.year), [2021]);
  eq('不确定 → unverified', facts.filter((f) => f.certainty === 'unverified').map((f) => f.year), [2023]);
  eq('不准 → denied，不混进事实', denied.map((d) => d.year), [2022]);
  eq('没勾的年份不出现', facts.length + denied.length, 3);
  ok('导出只带已知 kind', facts.concat(denied).every((f) => ['career', 'wealth', 'love', 'move', 'health', 'other'].includes(f.kind)),
    JSON.stringify(facts.concat(denied).map((f) => f.kind)));
  ok('事实不带整行', facts.every((f) => !('ganzhi' in f) && !('tier' in f) && !('mark' in f)));

  const one = toFactCase(rec);
  eq('case id 用盘指纹', one.id, 'abc123');
  eq('地址字段对齐台账的 place', one.birth.place, '上海');
  ok('case 不带 rows（不搬整张盘）', !('rows' in one), Object.keys(one).join(','));
  eq('certainty 只三档', [...new Set(facts.concat(denied).map((f) => f.certainty || 'denied'))].sort().join(','), 'confirmed,denied,unverified');

  // 空记录（一条没勾）不进导出，免得台账里多出一堆空盘
  const empty = buildRecord({ shortId: 'zzz', input: {}, rows: ROWS, marks: {} });
  const dump = exportCases({ abc123: rec, zzz: empty }, { at: '2026-12-09' });
  eq('只导出有事实的盘', dump.cases.map((c) => c.id), ['abc123']);
  eq('摘要数确认事实', dump.summary.confirmed, 1);
  eq('摘要数不确定', dump.summary.unverified, 1);
  eq('摘要数否认', dump.summary.denied, 1);
  eq('导出版本号跟记录一致', dump.v, RECORD_VERSION);
  eq('空 map 导出空数组', exportCases({}).cases.length, 0);
  eq('非对象入参不炸', exportCases(null).cases.length, 0);
}

// 两链都要有导出入口，否则只有一边能用
{
  const app = read('src/app.js');
  const web = read('src/web-ui.js');
  ok('面板链有导出入口', /exportVerify/.test(app) && /导出核对记录/.test(app));
  ok('独立页有导出入口', /exportVerify/.test(web) && /data-exportpast/.test(web));
  ok('两链都走同一个导函数', /Engine\.exportCases/.test(app) && /window\.Engine\.exportCases/.test(web));
}
