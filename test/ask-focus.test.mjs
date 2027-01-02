// 问题聚焦：从一句话里认出方向与问法，只出相关维度，是非题先给倾向。
// 这是用户实测暴露的洞：问「这次面试能不能过」时，五个维度照排，问题只在抬头复读。
import { ok } from './_harness.mjs';
import { inferDirection, questionType, effectiveDirection } from '../engine/ask-focus.js';
import { compute } from '../engine/index.js';
import { buildAnswer } from '../engine/interpret-plain.js';

// ── 方向识别 ──────────────────────────────────────────
const DIR_CASES = [
  ['这次面试能不能过？', 'career'],
  ['我和前任还能复合吗？', 'love'],
  ['今年财运怎么样？', 'wealth'],
  ['体检报告有没有问题？', 'health'],
  ['考研能不能上岸？', 'study'],
  ['下周出差顺利吗？', 'travel'],
  ['升职加薪有希望吗？', 'career'],
];
for (const [q, want] of DIR_CASES) {
  ok(`方向：${q} → ${want}`, inferDirection(q) === want, String(inferDirection(q)));
}
ok('方向：两向打平不硬猜', inferDirection('工作和感情怎么选') === null, String(inferDirection('工作和感情怎么选')));
ok('方向：无关问题不命中', inferDirection('今天天气怎么样') === null, String(inferDirection('今天天气怎么样')));

// ── 问句类型 ──────────────────────────────────────────
ok('问法：是非题', questionType('这次面试能不能过？') === 'yesno', questionType('这次面试能不能过？'));
ok('问法：二选一', questionType('去北京还是去上海？') === 'choice', questionType('去北京还是去上海？'));
ok('问法：问时间', questionType('什么时候能拿到通知？') === 'timing', questionType('什么时候能拿到通知？'));
ok('问法：句末「吗」也是是非题', questionType('他会喜欢我吗') === 'yesno', questionType('他会喜欢我吗'));
ok('问法：开放题', questionType('今年事业怎么样？') === 'open', questionType('今年事业怎么样？'));

// ── 显式方向优先，留空才自动 ───────────────────────────
ok('显式 direction 覆盖自动判断', effectiveDirection('love', '这次面试能不能过？') === 'love', effectiveDirection('love', '这次面试能不能过？'));
ok('留空按问题自动判断', effectiveDirection('', '这次面试能不能过？') === 'career', effectiveDirection('', '这次面试能不能过？'));
ok('显式 general 保留为综合', effectiveDirection('general', '这次面试能不能过？') === 'general', effectiveDirection('general', '这次面试能不能过？'));

// ── 引擎集成 ──────────────────────────────────────────
const dt = '2027-01-01T13:06';
const ly = compute({ system: 'liuyao', datetime: dt, question: '这次面试能不能过？', withInterpret: true, detail: 'brief' });
ok('六爻：不传方向时自动认出事业', ly.interpret.ask.direction === 'career', ly.interpret.ask.direction);
ok('六爻：询问方向标了「按问题判断」', ly.interpret.ask.directionAuto === true, String(ly.interpret.ask.directionAuto));
ok('六爻：只出相关的一个维度', ly.interpret.dimensions.length === 1 && ly.interpret.dimensions[0].key === 'career', ly.interpret.dimensions.map((d) => d.key).join(','));
ok('六爻：用神按自动方向取到官鬼', !!ly.useGod && ly.useGod.liuqin === '官鬼', ly.useGod && ly.useGod.liuqin);
ok('六爻：先答所问给倾向而不是念卦辞', /先给倾向：/.test(ly.interpret.answer), ly.interpret.answer.slice(0, 80));
ok('六爻：答里带盘面名', /本卦是/.test(ly.interpret.answer), ly.interpret.answer.slice(0, 120));
ok('六爻：lead 不再说「分五个维度」', !/分五个维度|分与问题相关的维度/.test(ly.interpret.lead) || /已收起/.test(ly.interpret.lead), ly.interpret.lead);
ok('六爻：lead 提了其余维度已收起', /其余维度与这次的问题无关，已收起/.test(ly.interpret.lead), ly.interpret.lead);

const lyGeneral = compute({ system: 'liuyao', datetime: dt, question: '今年整体怎么样？', direction: 'general', withInterpret: true, detail: 'brief' });
ok('六爻：显式综合仍出五个维度', lyGeneral.interpret.dimensions.length === 5, String(lyGeneral.interpret.dimensions.length));
ok('六爻：综合不标自动', lyGeneral.interpret.ask.directionAuto === false, String(lyGeneral.interpret.ask.directionAuto));

const lyLove = compute({ system: 'liuyao', datetime: dt, question: '我和前任还能复合吗？', withInterpret: true, detail: 'brief' });
ok('六爻：感情题自动归感情且只出感情维度', lyLove.interpret.ask.direction === 'love' && lyLove.interpret.dimensions.every((d) => d.key === 'love'), lyLove.interpret.dimensions.map((d) => d.key).join(','));
ok('六爻：感情题里妻财不说成「钱」', /伴侣、感情对象/.test(lyLove.interpret.answer) && !/说的是钱、资源/.test(lyLove.interpret.answer), lyLove.interpret.answer.slice(0, 160));

const mh = compute({ system: 'meihua', datetime: dt, question: '这次面试能不能过？', withInterpret: true, detail: 'brief' });
ok('梅花：自动方向 + 单维度', mh.interpret.ask.direction === 'career' && mh.interpret.dimensions.length === 1, mh.interpret.dimensions.map((d) => d.key).join(','));
ok('梅花：是非题先给倾向', /先给倾向：/.test(mh.interpret.answer), mh.interpret.answer.slice(0, 80));

const tt = compute({ system: 'tarot', question: '这次面试能不能过？', seed: 1, withInterpret: true, detail: 'brief' });
ok('塔罗：自动方向 + 单维度', tt.interpret.ask.direction === 'career' && tt.interpret.dimensions.length === 1, tt.interpret.dimensions.map((d) => d.key).join(','));
ok('塔罗：是非题按正逆分布给倾向', /塔罗不给你一句是\/否/.test(tt.interpret.answer) && /正位 \d+ 张、逆位 \d+ 张/.test(tt.interpret.answer), tt.interpret.answer.slice(0, 120));

const dl = compute({ system: 'daliuren', datetime: dt, question: '这次面试能不能过？', withInterpret: true, detail: 'brief' });
ok('大六壬：自动方向 + 单维度', dl.interpret.ask.direction === 'career' && dl.interpret.dimensions.length === 1, dl.interpret.dimensions.map((d) => d.key).join(','));
ok('大六壬：是非题给倾向（类神不现则说信号弱）', /先给倾向：/.test(dl.interpret.answer) && /本课为/.test(dl.interpret.answer), dl.interpret.answer.slice(0, 160));

const dlLove = compute({ system: 'daliuren', datetime: dt, question: '我和前任还能复合吗？', withInterpret: true, detail: 'brief' });
ok('大六壬：感情题妻财/官鬼都算类神', dlLove.interpret.ask.direction === 'love' && /三传里代表这件事的/.test(dlLove.interpret.answer), dlLove.interpret.answer.slice(0, 160));
ok('大六壬：倾向里写明课体与依据', /先给倾向：/.test(dlLove.interpret.answer) && /本课为返吟/.test(dlLove.interpret.answer), dlLove.interpret.answer.slice(0, 200));

// ── 大六壬经占：三言比/时用俱克日与下贼上/上克下真的改分档 ──────────
{
  const q = '工作能成吗？';
  const r = compute({ system: 'daliuren', datetime: '2026-01-04T09:30', question: q, withInterpret: true, detail: 'brief' });
  ok('大六壬经占：三言比与下贼上写进倾向',
    /先给倾向：两边力量差不多/.test(r.interpret.answer) && /三言比/.test(r.interpret.answer) && /下贼上/.test(r.interpret.answer),
    r.interpret.answer.slice(0, 180));
  const ask = { question: q, direction: 'career', qtype: 'yesno', focusSystem: 'daliuren' };
  const bare = { ...r, classics: { ...r.classics, signals: [], relation: null } };
  ok('大六壬经占：去掉经占后同一课回到成的机会偏大',
    /先给倾向：成的机会偏大/.test(buildAnswer(bare, ask, {})),
    buildAnswer(bare, ask, {}).slice(0, 120));
  const onlyXia = compute({ system: 'daliuren', datetime: '2026-01-01T21:30', question: q });
  ok('大六壬经占：只有下贼上也降档',
    /先给倾向：阻力偏大/.test(buildAnswer(onlyXia, ask, {})) && /下贼上/.test(buildAnswer(onlyXia, ask, {})),
    buildAnswer(onlyXia, ask, {}).slice(0, 120));
}

// ── 日常问法：换工作、挑方向、看人合不合适 ──────────────
const COMMON = [
  ['能不能换工作', 'career', 'yesno'],
  ['换工作去哪个方向', 'career', 'choice'],
  ['这个人合适不合适', 'love', 'yesno'],
  ['这个人合适吗', 'love', 'yesno'],
  ['他适合我吗', 'love', 'yesno'],
  ['这个人靠不靠谱', 'love', 'yesno'],
  ['这份工作合适我吗', 'career', 'yesno'],
];
for (const [q, dir, type] of COMMON) {
  ok(`日常问法：${q} → ${dir}/${type}`, inferDirection(q) === dir && questionType(q) === type, `${inferDirection(q)}/${questionType(q)}`);
}

const lyCommon = compute({ system: 'liuyao', datetime: dt, question: '这个人合适不合适', withInterpret: true, detail: 'brief' });
ok('日常问法：合适不合适会走感情维度并给倾向',
  lyCommon.interpret.ask.direction === 'love' && lyCommon.interpret.dimensions.length === 1 && /先给倾向：/.test(lyCommon.interpret.answer),
  `${lyCommon.interpret.ask.direction}/${lyCommon.interpret.dimensions.map((d) => d.key).join(',')}`);

const lyDir = compute({ system: 'liuyao', datetime: dt, question: '换工作去哪个方向', withInterpret: true, detail: 'brief' });
ok('日常问法：挑方向按选择题回，不替人指定',
  lyDir.interpret.ask.direction === 'career' && lyDir.interpret.ask.qtype === 'choice' && /要挑一个方向时，卦象不替你指定/.test(lyDir.interpret.answer),
  lyDir.interpret.answer.slice(0, 120));
