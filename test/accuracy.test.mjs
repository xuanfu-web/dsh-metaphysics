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
// 0.90.5：学历不再用「出生年 + 15/+18」的年份锚，改按入学截止日（8/31）推考试年。
// 断言形状跟着换：不再看「该年跨几档周岁」，看「中考/高考年距出生年几年」。
ok('学历按入学截止日推（带入学年/中考/高考）',
  typeof one.education.enrollYear === 'number' && !!one.education.middle && !!one.education.high,
  JSON.stringify(one.education));
ok('中考在出生年 + 15 或 +16', [15, 16].includes(one.education.middle.delta), String(one.education.middle.delta));
ok('高考比中考晚 3 年', one.education.high.year - one.education.middle.year === 3,
  `${one.education.middle.year} → ${one.education.high.year}`);
ok('消融三档都在', Array.isArray(one.ablation) && one.ablation.length === 3);

// 层 B：没有事实时一个字都不出，且排名池是「过去十年」不是未来十年
ok('层 B 无事实时不出命中率', one.layerB.hit1 === null && one.layerB.mrr === null, JSON.stringify(one.layerB.hit1));
ok('层 B 无事实时分母为 0', one.layerB.ranked === 0, String(one.layerB.ranked));

// 临界：贴线进窗口的年份要标出来，否则等于把不确定性藏回年份里
ok('首个未来窗带 critical 标记', !one.firstFutureWin || typeof one.firstFutureWin.critical === 'boolean',
  JSON.stringify(one.firstFutureWin));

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

// 与消融对拍：凡「换阈值会跳年」的盘，首个未来窗必须被标临界。
// 标不出来就等于又把不确定性藏回了年份里，读者会当成定论。
{
  const jumpy = rep.rows
    .filter((r) => !r.error)
    .map((r) => {
      const f = (r.ablation || []).map((x) => x.firstFuture).filter((x) => x !== null);
      return { id: r.id, years: [...new Set(f)], win: r.firstFutureWin };
    })
    .filter((x) => x.years.length > 1);
  ok('跳年的盘都标了临界', jumpy.length > 0 && jumpy.every((x) => x.win && x.win.critical),
    JSON.stringify(jumpy.map((x) => [x.id, x.years, x.win && x.win.margin])));
}
