// 总览（M1）：形状、阈值、口径、措辞四件事各有断言。
// 不钉具体分数：盘一变分数就动。钉的是「不许出现的东西」和「必须有结构」。
import fs from 'node:fs';
import path from 'node:path';
import { ok, eq } from './_harness.mjs';
import * as Engine from '../engine/index.js';
import { buildOverview, STAGES, DOMAINS, THRESHOLDS, WEIGHTS } from '../engine/overview.js';
import { predictViolations } from '../engine/claims.js';
import { buildTimeline } from '../engine/timing.js';

const root = path.resolve(import.meta.dirname, '..');
const cases = JSON.parse(fs.readFileSync(path.join(root, 'test', 'fixtures', 'accuracy-cases.json'), 'utf8'));
const NOW = 2026;

function cast(c, withZw) {
  const base = { datetime: c.birth.datetime, gender: c.birth.gender, place: c.birth.place || '北京', trueSolar: true, lateZi: !!c.birth.lateZi };
  const bazi = Engine.compute({ system: 'bazi', ...base });
  const ziwei = withZw ? Engine.compute({ system: 'ziwei', ...base }) : null;
  return { bazi, ziwei, ov: buildOverview({ bazi, ziwei, nowYear: NOW }) };
}

const LEVELS = new Set(['顺', '平', '紧', '弱']);
const CONCL = new Set(['一致', '同向', '有张力', '待核']);

// —— 结构 ——
const { bazi, ziwei, ov } = cast(cases[0], true);
ok('总览出得来', !!ov);
eq('五阶段', ov.stages.length, 5);
eq('六维度', ov.rows.length, 6);
ok('维度顺序固定', ov.rows.map((r) => r.domain).join(',') === DOMAINS.map((d) => d.id).join(','));
ok('每维五格', ov.rows.every((r) => r.cells.length === 5));
ok('五格都不空', ov.rows.every((r) => r.cells.every((c) => typeof c.score === 'number' && Number.isFinite(c.score) && c.level && c.levelLabel && c.note)));
ok('阶段 id 对齐', ov.rows.every((r) => r.cells.every((c, i) => c.stage === STAGES[i].id)));

// —— 阈值 ——
function levelOf(s) {
  if (s >= THRESHOLDS.shun) return 'shun';
  if (s >= THRESHOLDS.ping) return 'ping';
  if (s >= THRESHOLDS.jin) return 'jin';
  return 'ruo';
}
ok('每格等级与阈值一致', ov.rows.every((r) => r.cells.every((c) => c.level === levelOf(c.score))));
ok('每格分数在 5–98', ov.rows.every((r) => r.cells.every((c) => c.score >= 5 && c.score <= 98)));
ok('等级词合法', ov.rows.every((r) => r.cells.every((c) => LEVELS.has(c.levelLabel))));

// —— 评分卡 ——
eq('四张评分卡', Object.keys(ov.scores).length, 4);
ok('评分卡都有 0–100 分', Object.values(ov.scores).every((s) => s.score >= 0 && s.score <= 100));
ok('评分卡都带等级', Object.values(ov.scores).every((s) => s.level && LEVELS.has(s.level.label)));
ok('权重合计为 1', Math.abs(Object.values(WEIGHTS).reduce((a, b) => a + b, 0) - 1) < 1e-9);
ok('每维都留了 inputs', ov.rows.every((r) => r.inputs && ['structure', 'placement', 'support', 'activation', 'agreement'].every((k) => typeof r.inputs[k] === 'number')));

// —— 双系统核对 ——
eq('核对表五行', ov.cross.length, 5);
ok('结论只用四个词', ov.cross.every((c) => CONCL.has(c.conclusion)), ov.cross.map((c) => c.conclusion).join(','));
ok('每行都写了八字与紫微两侧', ov.cross.every((c) => c.topic && c.bazi && c.ziwei));

// —— 版本口径：总览是 front matter，盘面页是前置页，两个都不算一「版」 ——
// 版数不写死：传进来几版就是几版。单独调不传 plates 时没有长文，版数是 0。
eq('不传 plates 时没有版', ov.meta.plateCount, 0);
eq('传 11 版就是 11', buildOverview({ bazi, ziwei, nowYear: NOW, plates: new Array(11).fill({}) }).meta.plateCount, 11);
ok('frontMatter 只有 overview', JSON.stringify(ov.meta.frontMatter) === JSON.stringify(['overview']));
// versionLabel 本来写死「十二版」，加版时会骗人；现在跟 plateCount 一起现算，三种都钉住
eq('不传 plates 时 versionLabel 只有总览', ov.meta.versionLabel, '总览');
eq('传 12 版时 versionLabel 是十二版', buildOverview({ bazi, ziwei, nowYear: NOW, plates: new Array(12).fill({}) }).meta.versionLabel, '总览 + 十二版');
eq('没有外部事实样本', ov.meta.factsTotal, 0);
ok('写明仅作结构总览', ov.conclusion.some((s) => s.includes('回测样本不足')), ov.conclusion.join(' | '));
ok('写明结构分不是概率', /不是概率/.test(ov.meta.caveat) || /不是概率/.test(ov.conclusion.join(' ')));
eq('总断三句', ov.conclusion.length, 3);

// —— 措辞：结构版拦的是预测化措辞，不是术语 ——
// 0.90 M2 的断语闸（PLAIN_BLACKLIST）只管断语版；结构版正文本来就该写「8 步大运」「比肩格」，
// 拿断语闸来拦它会一路假红，所以这里换成 predictViolations（禁「一定 / 必然 / 注定」这类断言词）。
eq('总览自身不把结构说成断言', ov.meta.warnings.length, 0, JSON.stringify(ov.meta.warnings));
ok('结论句无预测化措辞', ov.conclusion.every((s) => predictViolations(s).length === 0));

// —— 应期只走 timing ——
ok('timeline 口径是周岁', ov.timeline.ageConvention === 'solar' || ov.timeline.ageConvention === 'zhxu');
ok('keyYears 全在未来', ov.keyYears.every((k) => k.year >= NOW));
ok('keyYears 带分数与置信度', ov.keyYears.every((k) => Number.isFinite(k.score) && Number.isFinite(k.confidence)));
ok('drift 与 timing 同步', ov.drift.total === buildTimeline({ r: bazi, birth: bazi.input.civil, nowYear: NOW }).drift.total,
  `${ov.drift.total}`);

// —— 无紫微：全部待核，不假装一致 ——
const solo = buildOverview({ bazi, nowYear: NOW });
ok('无紫微时核对表全待核', solo.cross.every((c) => c.conclusion === '待核'));
eq('无紫微时双盘分是中性 50', solo.scores.agreement.score, 50);
ok('无紫微仍出六维', solo.rows.length === 6);

// —— 确定性：同盘同 nowYear 两次完全一致 ——
const a = JSON.stringify(buildOverview({ bazi, ziwei, nowYear: NOW }));
const b = JSON.stringify(buildOverview({ bazi, ziwei, nowYear: NOW }));
ok('两次结果逐字节一致', a === b);

// —— 12 盘都跑得通 ——
let bad = [];
for (const c of cases) {
  try {
    const r = cast(c, true);
    if (!r.ov || r.ov.rows.length !== 6) bad.push(c.id + ':shape');
    if (r.ov && r.ov.cross.some((x) => !CONCL.has(x.conclusion))) bad.push(c.id + ':concl');
    if (r.ov && r.ov.meta.warnings.length) bad.push(c.id + ':plain');
  } catch (e) {
    bad.push(c.id + ':' + (e && e.message));
  }
}
ok('12 盘全部通过', bad.length === 0, bad.join(' ; '));

// —— 上下界：不许所有盘都一个分 ——
const spreads = cases.map((c) => {
  const o = cast(c, true).ov;
  return o.rows.reduce((s, r) => s + r.score, 0);
});
ok('不同盘的总分不同', new Set(spreads).size > cases.length * 0.7, String(new Set(spreads).size));
