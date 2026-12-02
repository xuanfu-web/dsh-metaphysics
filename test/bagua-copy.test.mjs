// P3 优先级与文案：行数上限、截断顺序、禁用裸词、非确定性断言、术语一致。
//
// 失败含义：卡片越写越长、把「据」截掉、出现「财星/平台/贵人」这类空词、
// 或出现「一定/必然」这类确定性断言。任何一条红都不许放过。
import fs from 'node:fs';
import { ok, eq } from './_harness.mjs';
import { apply } from '../index.js';
import { TOPICS } from '../engine/bagua-topics.js';
import { renderCards } from '../engine/bagua-card.js';

const charts = JSON.parse(fs.readFileSync('test/fixtures/bagua/baseline-charts.json', 'utf8'));
const tools = [];
apply({ tools: { register: (d) => { tools.push(d); return () => {}; } }, effect: (f) => f() });
const chart = tools.find((t) => t.name === 'metaphysics_chart');
const call = (args) => chart.execute(args);
const render = (args, val) => chart.output.render(args, val).map((x) => x.text).join('\n');
/** 只取「卦象层」这一段（带前导全角空格，先剥掉），避免把既有神煞块算进来 */
// 卦象层内部本来就有小标题（【大运】【逐年总览】【出身】【学历】【童年】），
// B3 又加了【四柱四卦】【因】。它们属于本段，不能当作「段落到此结束」。
const NESTED_HEADS = ['【四柱四卦】', '【因】', '【大运】', '【逐年总览】', '【出身】', '【学历】', '【童年】'];
const layerOf = (text) => {
  const lines = text.split('\n');
  const start = lines.findIndex((l) => l.includes('【卦象层·先后天】'));
  if (start < 0) return [];
  const out = [];
  for (let i = start + 1; i < lines.length; i += 1) {
    const bare = lines[i].replace(/^\s+/, '');
    if (/^【/.test(bare) && !NESTED_HEADS.some((h) => bare.startsWith(h))) break;
    out.push(bare);
  }
  return out;
};

const BARE = /财星|平台|贵人|机会|运势|注定/;
const CERTAIN = /一定|必然|百分百|包准|绝不|保准|必应|必患/;
const PRESSURE_OK = /压力型|压力大/;

// ── 一、行数上限与截断顺序 ───────────────────────────────────
{
  const r = await call({ ...charts[0].args, baguaCard: 'lite', baguaTopics: ['career', 'wealth'] });
  const body = layerOf(render({ ...charts[0].args, baguaCard: 'lite', baguaTopics: ['career', 'wealth'] }, r))
    .filter((l) => /^(事|人|时|果|法|地|据)｜/.test(l));
  ok('lite 详卡 ≤10 行', body.length <= 10, String(body.length));
  ok('lite 详卡含「据」', body.some((l) => l.startsWith('据｜')));
  ok('lite 简易卡只出四槽', layerOf(render({ ...charts[0].args, baguaCard: 'lite', baguaTopics: ['career', 'wealth'] }, r)).filter((l) => l.startsWith('财：')).every((l) => /^财：(事|人|时|果)｜/.test(l)));
}
{
  const r = await call({ ...charts[0].args, baguaCard: 'full', baguaTopics: ['career'] });
  const lines = layerOf(render({ ...charts[0].args, baguaCard: 'full', baguaTopics: ['career'] }, r))
    .filter((l) => /^(事|人|时|果|法|地|据|修饰|备选|并存|未定)｜/.test(l));
  ok('full 详卡 ≤24 行', lines.length <= 24, String(lines.length));
  ok('full 排在「据」之后的是修饰/备选/未定',
    lines.findIndex((l) => l.startsWith('据｜')) < lines.findIndex((l) => /^(修饰|备选|未定)｜/.test(l)),
    lines.map((l) => l.slice(0, 2)).join(','));
}

// ── 二、禁用裸词与确定性断言（九议题 × 两档 × 三盘）───────────
let scanned = 0;
for (const args0 of charts.map((c) => c.args)) {
  for (const key of Object.keys(TOPICS)) {
    for (const level of ['lite', 'full']) {
      const args = { ...args0, baguaCard: level, baguaTopics: [key] };
      const r = await call(args);
      const text = layerOf(render(args, r)).join('\n');
      scanned += 1;
      const lines = text.split('\n').filter((l) => /｜/.test(l));
      const bareHit = lines.filter((l) => BARE.test(l));
      const certainHit = lines.filter((l) => CERTAIN.test(l));
      ok(`[${args0.datetime}·${key}·${level}] 无禁用裸词`, bareHit.length === 0, bareHit.join(' | '));
      ok(`[${args0.datetime}·${key}·${level}] 无确定性断言`, certainHit.length === 0, certainHit.join(' | '));
      ok(`[${args0.datetime}·${key}·${level}] 「压力」只以限定形式出现`,
        lines.every((l) => !/压力/.test(l) || PRESSURE_OK.test(l)), lines.filter((l) => /压力/.test(l)).join(' | '));
      ok(`[${args0.datetime}·${key}·${level}] 不用「体用」冒充`, !/体用/.test(text));
    }
  }
}
ok('扫描覆盖面足够', scanned === 3 * 9 * 2, String(scanned));

// ── 三、空槽不得静默为空 ─────────────────────────────────────
{
  const r = await call({ ...charts[0].args, baguaCard: 'full', baguaTopics: ['health'] });
  const card = r.bagua.topics[0];
  ok('人槽不空（健康议题以自身+脏腑作答）', typeof card.slots.who === 'string' && card.slots.who.length > 2, card.slots.who);
  ok('显隐未定时必须有未定条目解释', card.mods.visible !== '未定' || card.unresolved.some((u) => /主星/.test(u)), `${card.mods.visible} / ${card.unresolved.join('、')}`);
  ok('unresolved 最多两条', card.unresolved.length <= 2, card.unresolved.join('、'));
  ok('unresolved 用中文维度名', card.unresolved.every((u) => !/[a-z]{3,}/.test(u)), card.unresolved.join('、'));
}

// ── 四、渲染器自身的截断不吞「据」────────────────────────────
{
  const payload = {
    version: 'b1', yifa: 'wuxing', detail: 'career',
    topics: [{
      topic: 'career', title: '工作事业', level: 'lite',
      slots: {
        what: 'a', who: 'b', when: 'c', result: 'd', how: 'e', where: 'f', basis: 'G-MUST-KEEP',
      },
      mods: { visible: '显', innerOuter: '外', strength: '中', shensha: [] },
      alternates: [], unresolved: [], conflict: null, notes: [],
    }],
    notes: ['不改判'],
  };
  const out = renderCards(payload);
  ok('据 始终保留', out.includes('G-MUST-KEEP'), out);
  ok('提示行在末尾', out.split('\n').slice(-1)[0] === '不改判');
}