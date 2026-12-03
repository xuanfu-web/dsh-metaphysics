// 误差台账：M0 的产物本身也要有防回归。
// 分两段检查——fixtures 的 schema 不许腐坏，台账跑得出来且形状稳定。
// 不钉具体年份：engine 一改结论就会动，钉死等于天天改测试。钉的是「口径」。
import fs from 'node:fs';
import path from 'node:path';
import { ok, eq } from './_harness.mjs';
import { auditCase, runAudit, buildMarkdown } from '../tools/accuracy-audit.mjs';

const root = path.resolve(import.meta.dirname, '..');
const FIXTURE = path.join(root, 'test', 'fixtures', 'accuracy-cases.json');
const cases = JSON.parse(fs.readFileSync(FIXTURE, 'utf8'));

// —— fixtures schema（附录 C）——
ok('样本是数组', Array.isArray(cases));
ok('样本数 ≥ 12', cases.length >= 12, String(cases.length));
ok('id 唯一', new Set(cases.map((c) => c.id)).size === cases.length);
ok('每盘都有 id / birth / facts', cases.every((c) => c.id && c.birth && Array.isArray(c.facts)));
ok('birth 必填项齐全', cases.every((c) => c.birth.datetime && c.birth.gender && c.birth.place));
ok('datetime 是 ISO 形状', cases.every((c) => /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(c.birth.datetime)),
  cases.find((c) => !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(c.birth.datetime))?.birth.datetime);
ok('gender 只有 male / female', cases.every((c) => ['male', 'female'].includes(c.birth.gender)));
ok('男女都覆盖到', cases.some((c) => c.birth.gender === 'male') && cases.some((c) => c.birth.gender === 'female'));
ok('都有 notes 说明选题理由', cases.every((c) => typeof c.notes === 'string' && c.notes.length > 4));

// 覆盖声明：闰日 / 晚子 / 立春 / 时差，缺一类就等于没测到
const allText = cases.map((c) => `${c.id}${c.birth.datetime}${c.notes}`).join(' ');
ok('覆盖闰日', /02-29/.test(allText));
ok('覆盖早子 / 晚子', /23:[0-5]\d|00:[0-3]\d/.test(allText));
ok('覆盖出生年段（1960–2010）', new Set(cases.map((c) => c.birth.datetime.slice(0, 4))).size >= 10);

// 事实条数：现在是 0，且**不许悄悄变成非 0**——
// 一旦有人往里填经历，必须同时标 certainty，否则层 B 的分母就不可信。
const facts = cases.flatMap((c) => c.facts);
eq('层 B 分母目前为 0', facts.length, 0);
ok('如填事实，certainty 必须合法', facts.every((f) => ['confirmed', 'approx', 'unverified'].includes(f.certainty)),
  JSON.stringify(facts.filter((f) => !['confirmed', 'approx', 'unverified'].includes(f.certainty))));
ok('如填事实，必须有 type 与 year', facts.every((f) => f.type && f.year));

// —— 单盘采集 ——
const one = auditCase(cases[0], { nowYear: 2026 });
ok('单盘跑通', !one.error, one.error);
eq('单盘带 id', one.id, cases[0].id);
ok('单盘有大运偏差明细', Array.isArray(one.dayunRows) && one.dayunRows.length > 0);
ok('单盘有年龄三口径', Array.isArray(one.ages) && one.ages.length >= 1);
ok('年龄行四套数都在', one.ages.every((a) => ['naive', 'solarJan1', 'solarOnBirthday', 'zhxu'].every((k) => typeof a[k] === 'number')));
ok('婚姻三处都在', ['engine', 'bazi', 'ziwei'].every((k) => one.marriage[k] && typeof one.marriage[k] === 'object'));
ok('婚姻三口径都在', ['signal', 'bind', 'break'].every((k) => k in one.marriage.bazi));
ok('学历锚点带周岁区间（年度锚天生跨两档）', Array.isArray(one.education.middleAges) && one.education.middleAges.length === 2,
  JSON.stringify(one.education));
ok('消融三档都在', Array.isArray(one.ablation) && one.ablation.length === 3);

// —— 整批台账 ——
const rep = runAudit(cases.slice(0, 4), { nowYear: 2026 });
eq('整批 okCount', rep.okCount, 4);
eq('整批无错误', rep.errors.length, 0);
eq('婚姻分歧表覆盖每一盘', rep.marriagePara.length, 4);
ok('每一盘都有 signal 与 bind 两组', rep.marriagePara.every((m) => m.signal && m.bind && m.break));
ok('漂移汇总 total 与逐盘相加一致',
  rep.drift.totalSteps === rep.rows.reduce((a, x) => a + (x.dayunRows ? x.dayunRows.length : 0), 0),
  `${rep.drift.totalSteps} vs ${rep.rows.reduce((a, x) => a + (x.dayunRows ? x.dayunRows.length : 0), 0)}`);
ok('shifted 不超过 total', rep.drift.shiftedSteps <= rep.drift.totalSteps);
ok('maxAbs 落在 0–1 年（三处差值不该超过一步）', rep.drift.maxAbs <= 1, String(rep.drift.maxAbs));
eq('层 B 事实数仍为 0', rep.factsTotal, 0);
const md = buildMarkdown(rep, cases.slice(0, 4));
ok('报告能生成', typeof md === 'string' && md.includes('误差台账'), typeof md);

// 报告里不许出现「命中率」的假数：分母为 0 时给的是说明，不是 0%
ok('分母为 0 时不出命中率', !/hit@1\s*[:：]\s*\d/.test(md || ''));
