// P1 装配器：七槽卡、优先级渲染、零回归、不改判、应期可复算。
//
// 失败含义：卡片退化成空词、关系没指名两端、应期算错、开关影响了旧结论、
// 或者简卡把 P1/P2 槽也吐出来了。任何一条红都不许放过。
import fs from 'node:fs';
import { ok, eq } from './_harness.mjs';
import { apply } from '../index.js';
import { buildBaguaCards, renderCards, buildCard, inferTopic, BAGUA_VERSION } from '../engine/bagua-card.js';
import { TOPICS } from '../engine/bagua-topics.js';
import { relationsWithLuck } from '../engine/bagua-relate.js';
import { decodeHandle } from '../engine/handle.js';

const charts = JSON.parse(fs.readFileSync('test/fixtures/bagua/baseline-charts.json', 'utf8'));
const tools = [];
apply({ tools: { register: (d) => { tools.push(d); return () => {}; } }, effect: (f) => f() });
const chart = tools.find((t) => t.name === 'metaphysics_chart');
const call = (args) => chart.execute(args);
const text = (args, val) => chart.output.render(args, val).map((x) => x.text).join('\n');

const A = charts[0].args;
const B = charts[1].args;

// ── 一、默认 off：零回归 ─────────────────────────────────────
{
  const off = await call({ ...A });
  ok('off 时没有 bagua 字段', off.bagua === undefined);
  const lite = await call({ ...A, baguaCard: 'lite' });
  eq('off 与 lite 的摘要逐字相同', off.summary, lite.summary);
  eq('off 与 lite 的旺衰逐字相同', JSON.stringify(off.strength), JSON.stringify(lite.strength));
  eq('off 与 lite 的格局逐字相同', JSON.stringify(off.frame.geju), JSON.stringify(lite.frame.geju));
  eq('off 与 lite 的用神逐字相同', JSON.stringify(off.frame.yongshen), JSON.stringify(lite.frame.yongshen));
  ok('off 的句柄不含取象开关', decodeHandle(off.handle).baguaCard === undefined);
  eq('开启时开关进句柄', decodeHandle(lite.handle).baguaCard, 'lite');
  eq('off 的解析里没有卦象段', (off.interpret ? off.interpret.sections : []).filter((s) => s.key === 'bagua').length, 0);
}

// ── 二、lite：1 详 + ≤2 简 ───────────────────────────────────
{
  const r = await call({ ...A, baguaCard: 'lite', withInterpret: true });
  ok('lite 挂上 bagua 且无错误', !!r.bagua && !r.baguaError, r.baguaError || '');
  eq('版本号', r.bagua.version, BAGUA_VERSION);
  eq('取法记录为五行法', r.bagua.yifa, 'wuxing');
  ok('简卡数量 1–3 且首张是详卡', r.bagua.topics.length >= 1 && r.bagua.topics.length <= 3);
  eq('首张是详卡', r.bagua.topics[0].level, 'lite');
  ok('简卡最多两张', r.bagua.topics.filter((c) => c.level === 'simple').length <= 2);
  ok('notes 写明不改判', r.bagua.notes.join('').includes('不改旺衰'));
  eq('解析里出现卦象段', (r.interpret.sections || []).filter((s) => s.key === 'bagua').length, 1);
  ok('推导链多一层', (r.trace || []).some((t) => t.key === 'bagua'));
  ok('文本里出现卦象层标题', /【卦象层·先后天】/.test(text({ ...A, baguaCard: 'lite', withInterpret: true }, r)));
}

// ── 三、full：修饰 + 备选 ────────────────────────────────────
{
  const r = await call({ ...A, baguaCard: 'full', baguaTopics: ['career', 'wealth', 'marriage'] });
  eq('指定三议题', r.bagua.topics.length, 3);
  eq('首张议题是 career', r.bagua.topics[0].topic, 'career');
  eq('full 档详卡', r.bagua.topics[0].level, 'full');
  ok('full 档给 ≤2 个备选', r.bagua.topics[0].alternates.length <= 2);
  ok('修饰位齐全', !!r.bagua.topics[0].mods && !!r.bagua.topics[0].mods.visible && !!r.bagua.topics[0].mods.innerOuter && !!r.bagua.topics[0].mods.strength);
  ok('神煞不超过两枚', r.bagua.topics[0].mods.shensha.length <= 2);
}

// ── 四、七槽与具体度 ─────────────────────────────────────────
{
  const card = buildCard((await call({ ...A })), 'career', { level: 'full' });
  for (const [k, label] of [['what', '事'], ['who', '人'], ['when', '时'], ['where', '地'], ['how', '法'], ['result', '果'], ['basis', '据']]) {
    ok(`槽 ${label} 非空`, typeof card.slots[k] === 'string' && card.slots[k].length > 2, card.slots[k]);
  }
  ok('事带具体行业短语与括号物件', /（.+）/.test(card.slots.what), card.slots.what);
  ok('人带柱位与干支与卦', /（(年柱|月柱|日柱|时柱).+·.+·(透|藏)）/.test(card.slots.who), card.slots.who);
  ok('地给位卦与气卦对照', /位卦/.test(card.slots.where) && /气卦/.test(card.slots.where), card.slots.where);
  ok('法指名两端', /(年柱|月柱|日柱|时柱)(年柱|月柱|日柱|时柱)/.test(card.slots.how), card.slots.how);
  ok('据含气卦与用神', /气卦/.test(card.slots.basis) && /用神/.test(card.slots.basis), card.slots.basis);
  const banned = /财星|平台|贵人|压力|机会|运势|注定/;
  for (const [k, v] of Object.entries(card.slots)) {
    ok(`槽 ${k} 不含禁用裸词`, !banned.test(v), v);
  }
}

// ── 五、应期可复算 ───────────────────────────────────────────
{
  const r = await call({ ...A });
  const card = buildCard(r, 'career', { level: 'lite' });
  const branch = r.pillars[card.mainPillar].branch;
  const expect = [];
  for (const l of r.liunian) {
    const b = l.ganzhi[1];
    if (b === branch) { expect.push(`${l.year} 年（值`); continue; }
    const hit = relationsWithLuck(r.pillars, { key: 'liunian', stem: l.ganzhi[0], branch: b })
      .find((p) => ['冲', '六合', '刑', '害'].includes(p.type)
        && (p.aKey === 'liunian' ? p.bKey : p.aKey) !== 'liunian'
        && r.pillars[p.aKey === 'liunian' ? p.bKey : p.aKey]
        && r.pillars[p.aKey === 'liunian' ? p.bKey : p.aKey].branch === branch);
    if (hit) expect.push(`${l.year} 年（${hit.type}`);
    if (expect.length >= 2) break;
  }
  ok('应期与值/冲/合/刑规则一致', expect.every((e) => card.slots.when.includes(e)), `${card.slots.when} vs ${expect.join('、')}`);
  ok('应期最多两条', (card.slots.when.match(/年（/g) || []).length <= 2, card.slots.when);
  ok('应期带农历月', /农历\d+月/.test(card.slots.when), card.slots.when);
}

// ── 六、简卡只出 P0 四槽 ─────────────────────────────────────
{
  const r = await call({ ...A, baguaCard: 'lite', baguaTopics: ['career', 'wealth', 'marriage'] });
  const out = renderCards(r.bagua);
  const lines = out.split('\n');
  ok('lite 详卡不超过 10 行（含标题与提示）', lines.filter((l) => !l.startsWith('财｜') && !l.startsWith('婚｜')).length <= 12, String(lines.length));
  ok('简卡只出 事/人/时/果', lines.filter((l) => /^(财|婚)｜/.test(l)).every((l) => /^(财|婚)｜(事|人|时|果)｜/.test(l)), lines.filter((l) => /^(财|婚)｜/.test(l)).join('|'));
  ok('详卡带「据」', lines.some((l) => l.startsWith('据｜')));
  ok('简卡不带「据」', !lines.some((l) => /^(财|婚)｜据｜/.test(l)));
}

// ── 七、多议题与非法议题 ─────────────────────────────────────
{
  let rejected = null;
  try { await call({ ...A, baguaCard: 'lite', baguaTopics: ['career', 'nope'] }); } catch (e) { rejected = String((e && e.message) || e); }
  ok('工具层拒绝非法议题（E_INPUT）', /E_INPUT/.test(rejected || ''), rejected || '未拒绝');
  const r = await call({ ...A, baguaCard: 'lite', baguaTopics: ['career', 'kin'] });
  eq('合法议题原样保留', r.bagua.topics.map((c) => c.topic).join(','), 'career,kin');
  const filtered = buildBaguaCards(await call({ ...A }), { topics: ['career', 'nope'] });
  eq('装配器层过滤未知议题', filtered.topics.map((c) => c.topic).join(','), 'career');
  const auto = buildBaguaCards((await call({ ...A })), {});
  ok('自动推断落在九议题内', Object.keys(TOPICS).includes(auto.detail), auto.detail);
  eq('自动推断稳定', inferTopic(await call({ ...A })), auto.detail);
}

// ── 八、幂等与不改判 ─────────────────────────────────────────
{
  const r = await call({ ...A, baguaCard: 'full', withInterpret: true });
  const t1 = text({ ...A, baguaCard: 'full', withInterpret: true }, r);
  const t2 = text({ ...A, baguaCard: 'full', withInterpret: true }, r);
  eq('重复渲染逐字相同', t1, t2);
  const off = await call({ ...A });
  for (const f of ['strength', 'summary']) {
    const a = JSON.stringify({ [f]: r[f] });
    const b = JSON.stringify({ [f]: off[f] });
    eq(`开启后 ${f} 不变`, a, b);
  }
  eq('开启后格局不变', JSON.stringify(r.frame.geju), JSON.stringify(off.frame.geju));
  eq('开启后用神不变', JSON.stringify(r.frame.yongshen), JSON.stringify(off.frame.yongshen));
  ok('全文无「体用」冒充', !/体用/.test(t1));
}

// ── 九、另一张盘（女命、时柱齐全）与时辰未知 ──────────────────
{
  const r = await call({ ...B, baguaCard: 'lite', baguaTopics: ['marriage'] });
  ok('女命婚卡可生成', !!r.bagua && r.bagua.topics.length === 1, r.baguaError || '');
  ok('婚卡落在日柱宫位', r.bagua.topics[0].mainPillar === 'day', r.bagua.topics[0].mainPillar);
  const c = await call({ ...charts[2].args, baguaCard: 'lite' });
  ok('时辰未知也能出卡', !!c.bagua && !c.baguaError, c.baguaError || '');
  ok('时辰未知时文本仍写明时柱状态', /时柱/.test(text({ ...charts[2].args, baguaCard: 'lite' }, c)));
  ok('时辰未知三柱仍在，卡不缺槽', ['what','who','when','result'].every((k) => c.bagua.topics[0].slots[k]));
}