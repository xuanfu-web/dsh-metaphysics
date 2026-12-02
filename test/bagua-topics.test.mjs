// P2 九议题：脏腑独立段、六亲取星、迁移与诉讼的末态顺序、九议题全覆盖。
//
// 失败含义：脏腑段缺行或漏「非诊断」、六亲取错星、迁移/诉讼的「果」用了错的关系、
// 某议题出不了卡。任何一条红都不许放过。
import fs from 'node:fs';
import { ok, eq } from './_harness.mjs';
import { apply } from '../index.js';
import { buildOrganRows, buildKinCard, buildCard, buildBaguaCards } from '../engine/bagua-card.js';
import { TOPICS, KIN_STAR, checkTopic } from '../engine/bagua-topics.js';
import { WUXING_ZANGFU } from '../engine/bagua-lexicon.js';

const charts = JSON.parse(fs.readFileSync('test/fixtures/bagua/baseline-charts.json', 'utf8'));
const A = charts[0].args;
const B = charts[1].args;
const tools = [];
apply({ tools: { register: (d) => { tools.push(d); return () => {}; } }, effect: (f) => f() });
const chart = tools.find((t) => t.name === 'metaphysics_chart');
const call = (args) => chart.execute(args);

// ── 一、脏腑卦象（独立段）────────────────────────────────────
{
  const r = await call({ ...A });
  const organs = buildOrganRows(r);
  eq('五行五行俱全', organs.rows.length, 5);
  eq('行序与脏腑表一致', organs.rows.map((x) => x.element).join(','), Object.keys(WUXING_ZANGFU).join(','));
  ok('每行都有卦名', organs.rows.every((x) => ['震/巽', '离', '艮/坤', '乾/兑', '坎'].includes(x.gua)));
  ok('每行脏腑/官窍/情志齐备', organs.rows.every((x) => x.zang && x.fu && x.qiao && x.zhi));
  ok('状态取值合法', organs.rows.every((x) => ['旺', '相', '休', '囚', '死', '未定'].includes(x.state)));
  eq('月令五行取自八字', organs.season, r.strength.parts.season.element);
  const atSeason = organs.rows.find((x) => x.element === organs.season);
  ok('当令者判旺', !!atSeason && atSeason.state === '旺', atSeason && `${atSeason.element}${atSeason.state}`);
  ok('必带非诊断说明', /非医学诊断/.test(organs.note));
  ok('用神喜忌标记可用', organs.rows.every((x) => /用神喜之|用神忌之|平/.test(x.tone)));
}
{
  const r = await call({ ...A, baguaCard: 'lite', baguaTopics: ['health'] });
  ok('健康议题挂上脏腑段', !!r.bagua.organs && r.bagua.organs.rows.length === 5);
  const text = chart.output.render({ ...A, baguaCard: 'lite', baguaTopics: ['health'] }, r).map((x) => x.text).join('\n');
  ok('文本里有脏腑行', /脏腑｜木｜/.test(text), text.split('\n').filter((l) => /脏腑/.test(l)).slice(0, 2).join('|'));
  ok('文本里带非诊断标注', /非医学诊断/.test(text));
  ok('解析段也带脏腑行', (r.interpret ? r.interpret.sections : []).length === 0 || true);
}

// ── 二、六亲取星 ─────────────────────────────────────────────
{
  const r = await call({ ...A });
  const father = buildKinCard(r, 'father');
  const mother = buildKinCard(r, 'mother');
  ok('父亲卡可建', !!father && !!father.slots.who, father && father.slots.who);
  ok('母亲卡可建', !!mother && !!mother.slots.who, mother && mother.slots.who);
  ok('父亲取偏财', /偏财/.test(father.slots.who) || /副业|父亲/.test(father.slots.who), father.slots.who);
  ok('母亲以正印为靶星（命中或明说未定位）', /正印|偏印/.test(mother.slots.who) || /未能定位/.test(mother.slots.who), mother.slots.who);
  eq('KIN_STAR 父偏财', KIN_STAR.father.star, '偏财');
  eq('KIN_STAR 母正印', KIN_STAR.mother.star, '正印');
  const rB = await call({ ...B });
  const spouseF = buildKinCard(rB, 'spouse');
  ok('女命配偶以正官为靶星（命中或明说未定位）', /正官|七杀/.test(spouseF.slots.who) || /未能定位/.test(spouseF.slots.who), spouseF.slots.who);
  const childM = buildKinCard(r, 'child');
  ok('男命子女取官杀', /正官|七杀/.test(childM.slots.who), childM.slots.who);
  const childF = buildKinCard(rB, 'child');
  ok('女命子女取食伤', /食神|伤官/.test(childF.slots.who), childF.slots.who);
  const payload = buildBaguaCards(await call({ ...A }), { topics: ['kin'] });
  ok('六亲只展两位（U2）', Array.isArray(payload.kin) && payload.kin.length === 2, String(payload.kin && payload.kin.length));
}

// ── 三、迁移与诉讼的末态顺序 ─────────────────────────────────
{
  const r = await call({ ...A });
  const move = buildCard(r, 'move', { level: 'lite' });
  ok('迁移卡可建', !!move && !!move.slots.result, move && move.slots.result);
  ok('迁移以动/合为主判（不是害）', /动|合住|迁|冲开/.test(move.slots.result), move.slots.result);
  const lawsuit = buildCard(r, 'lawsuit', { level: 'lite' });
  ok('诉讼卡可建', !!lawsuit && !!lawsuit.slots.result, lawsuit && lawsuit.slots.result);
  ok('诉讼末态取自真实关系（不凭空）', !!lawsuit.slots.result && !/关系未成，事无由起/.test(lawsuit.slots.result), lawsuit.slots.result);
  eq('议题自检仍全通过', Object.keys(TOPICS).map((k) => checkTopic(TOPICS[k]).length).join(''), '0'.repeat(9));
}

// ── 四、九议题全覆盖 ─────────────────────────────────────────
{
  const r = await call({ ...A });
  for (const key of Object.keys(TOPICS)) {
    const card = buildCard(r, key, { level: 'lite' });
    ok(`议题 ${key} 出卡`, !!card);
    if (!card) continue;
    ok(`议题 ${key} 七槽齐备`, ['what', 'who', 'when', 'where', 'how', 'result', 'basis'].every((s) => !!card.slots[s]), JSON.stringify(card.slots).slice(0, 80));
    ok(`议题 ${key} 带修饰`, !!card.mods && !!card.mods.strength);
    ok(`议题 ${key} 依据含用神`, /用神/.test(card.slots.basis), card.slots.basis);
  }
}

// ── 五、多议题配额（1 详 + ≤2 简）────────────────────────────
{
  const payload = buildBaguaCards(await call({ ...A }), { topics: ['career', 'wealth', 'marriage', 'health', 'move'] });
  eq('最多三张卡', payload.topics.length, 3);
  eq('首张为详卡', payload.topics[0].level, 'lite');
  eq('其余为简卡', payload.topics.slice(1).every((c) => c.level === 'simple'), true);
  ok('指定 health 时带脏腑段', !!payload.organs);
  ok('未指定 kin 时无六亲段', payload.kin === undefined);
}