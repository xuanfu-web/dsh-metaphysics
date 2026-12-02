// D11 · 年末结论的「落点 / 不在」＋ D12（P2 只计数不展开）
// 判据（QC 复核后修订，比初版更严）：
//   落点＝**主关系（p0[0]）的果**，且必须走五档措辞（同一条关系的 RELATION_MEANING.result 是双极的，
//        大忌年直抄会写出「冲开则能突破」）；议题命中序只留档，**不得**把议题名当落点
//        （初版「命中最多的议题」实测退化为「出身背景/家庭状况」两值：每条关系都沾年月日时柱，
//         主柱表越宽的议题必然赢，30 年只有两个值＝死数据）
//   不在＝零命中的议题按**问项序**（ASK_ORDER：财→婚→健康→迁移→诉讼→事业→出身→家庭→六亲）取前 2，
//        不足不凑；表序会让「不在」恒为婚、健康
//   另有：评级原样；尾注在末尾；不得出现「｜」（总览行与 P0 块都用它切列）；落点跨年不得恒定。
import fs from 'node:fs';
import { ok, eq } from './_harness.mjs';
import { apply } from '../index.js';
import { compute } from '../engine/index.js';
import {
  yearContext, buildYearCard, conclusionTopics, topicHits, ASK_ORDER,
} from '../engine/bagua-year.js';
import { TOPICS, TOPIC_KEYS } from '../engine/bagua-topics.js';

const target = JSON.parse(fs.readFileSync('test/fixtures/bagua/target-chart.json', 'utf8')).args;
const fixture = JSON.parse(fs.readFileSync('test/fixtures/bagua/baseline-charts.json', 'utf8'))[0].args;
const charts = [
  { name: '夹具盘(1990)', args: fixture, natal: compute(fixture) },
  { name: '目标盘(1997)', args: target, natal: compute(target) },
];
const FORBID = {
  大吉: /受阻|冲散则另起|磨过头|难脱身|宜止损/,
  吉: /受阻|冲散则另起|磨过头|难脱身/,
  平: /能突破|可大成|冲散则另起|受阻/,
  忌: /能突破|可大成|磨到位则通|合住则成/,
  大忌: /能突破|可大成|磨到位则通|合住则成/,
};
const TITLES = new Set(TOPIC_KEYS.map((k) => TOPICS[k].title));

// ── 一、落点／不在：逐项复算（含反向校验） ──────────────────────────
for (const { name, args, natal } of charts) {
  let withP0 = 0;
  let landingOk = 0;
  const landings = new Set();
  for (let y = 2001; y <= 2026; y += 1) {
    const c = yearContext(natal, y, args);
    if (!c.p0.length) {
      eq(`${name} ${y} 无 P0 时不给落点`, c.conclusionLanding, '');
      continue;
    }
    withP0 += 1;
    // ① 落点＝主关系的果，且与新加的元字段同源
    ok(`${name} ${y} 落点来自主关系（类型一致）`, c.conclusionLandingType === c.p0[0].type,
      `${c.conclusionLandingType} vs ${c.p0[0].type}`);
    eq(`${name} ${y} 落点文本对应主关系`, c.conclusionLandingText, c.p0[0].text);
    ok(`${name} ${y} 落点非空`, !!c.conclusionLanding, String(c.conclusionLanding));
    ok(`${name} ${y} 落点写进了结论`, c.conclusion.includes(`落点：${c.conclusionLanding}`), c.conclusion);
    // ② 落点不得退化成议题名（初版就是这样变成两值恒真的）
    ok(`${name} ${y} 落点不是议题名`, !TITLES.has(c.conclusionLanding), c.conclusionLanding);
    landings.add(c.conclusionLanding);
    landingOk += 1;
    // ③ 议题命中序仍可复算（留档用）
    const recount = conclusionTopics(c.p0);
    eq(`${name} ${y} 议题命中序可复算`, JSON.stringify(c.conclusionFocusKeys), JSON.stringify(recount.hitKeys));
    eq(`${name} ${y} 落点议题留档＝命中最多者`, c.conclusionFocus, TOPICS[recount.hitKeys[0]].title);
    // ④ 排除：按问项序复算 + 反向校验（列出的必须真未被 P0 命中）
    ok(`${name} ${y} 不在的议题确实未被 P0 命中`, c.conclusionExcludeKeys
      .every((k) => c.p0.every((r) => !topicHits(r, TOPICS[k]))), c.conclusionExclude.join('、'));
    ok(`${name} ${y} 不在 ≤2`, c.conclusionExcludeKeys.length <= 2, String(c.conclusionExcludeKeys.length));
    const zero = ASK_ORDER.filter((k) => c.p0.every((r) => !topicHits(r, TOPICS[k])));
    eq(`${name} ${y} 不在＝问项序前 2 个未命中议题`, JSON.stringify(c.conclusionExcludeKeys), JSON.stringify(zero.slice(0, 2)));
    ok(`${name} ${y} 不在不足 2 个就不凑`, zero.length >= 2 || c.conclusionExcludeKeys.length === zero.length,
      `${c.conclusionExcludeKeys.length}/${zero.length}`);
    // ⑤ 评级原样 + 五档措辞 + 尾注在末尾 + 不得出现「｜」
    ok(`${name} ${y} 结论含评级原样`, c.conclusion.includes(c.rating), c.conclusion);
    ok(`${name} ${y} 结论不得含全角竖线`, !c.conclusion.includes('｜'), c.conclusion);
    ok(`${name} ${y} 尾注仍在末尾`, c.p1.length === 0 || /（另有 \d+ 条未展开）$/.test(c.conclusion), c.conclusion);
    ok(`${name} ${y} 五档措辞不矛盾`, !FORBID[c.rating] || !FORBID[c.rating].test(c.conclusion), `${c.rating}｜${c.conclusion}`);
    ok(`${name} ${y} 结论 ≤80 字`, c.conclusion.length <= 80, `${c.conclusion.length}`);
  }
  ok(`${name} 有 P0 的年份样本充足`, withP0 >= 10, String(withP0));
  eq(`${name} 每个有 P0 的年份都有落点`, landingOk, withP0);
  // ⑥ 反恒真：落点跨年必须真的会变（初版只有 2 个值，这里要求 ≥8 种）
  ok(`${name} 落点跨年不恒定（≥8 种）`, landings.size >= 8, `${landings.size} 种：${[...landings].slice(0, 6).join('/')}`);
}

// ── 二、D12：P2＝单纯生克只计数，不进关系块 ─────────────────────────
for (const { name, args, natal } of charts) {
  let p2Years = 0;
  for (let y = 2001; y <= 2026; y += 1) {
    const card = buildYearCard(natal, y, args, { level: 'full' });
    if (!card) continue;
    const ctx = yearContext(natal, y, args);
    const plainKe = ctx.p1.filter((r) => r.type === '克' && (!r.reasons || r.reasons.length === 0));
    eq(`${name} ${y} p2Count＝单纯生克条数`, card.p2Count, plainKe.length);
    // 单纯生克不得出现在 blocks 里（同一文本可能另有「命中判据的同名关系」被展开，按条数比）
    const texts = new Set(card.blocks.map((b) => b.relation));
    const p2Only = plainKe;
    const shown = ctx.p0.concat(ctx.p1.filter((r) => !(r.type === '克' && (!r.reasons || r.reasons.length === 0))));
    ok(`${name} ${y} 单纯生克不进关系块`, p2Only.every((r) => {
      const inBlocks = card.blocks.filter((b) => b.relation === r.text).length;
      const shouldShow = shown.filter((x) => x.text === r.text).length;
      return inBlocks === shouldShow;
    }), p2Only.map((r) => r.text).join('、'));
    // 块数＝P0 ＋ 非 P2 的 P1
    eq(`${name} ${y} 块数＝P0＋非P2的P1`, card.blocks.length, ctx.p0.length + ctx.p1.filter((r) => !(r.type === '克' && (!r.reasons || r.reasons.length === 0))).length);
    // 命中判据的克（属于 P0）仍要展开
    ok(`${name} ${y} 命中的克仍在块里`, ctx.p0.filter((r) => r.type === '克').every((r) => texts.has(r.text)));
    if (card.p2Count > 0) p2Years += 1;
  }
  ok(`${name} 存在 P2 年份（否则这条断言空转）`, p2Years > 0, String(p2Years));
}

// ── 三、文本层：P2 计数行可见；总览仍 5 列；块仍四栏 ─────────────────
{
  const tools = [];
  apply({ tools: { register: (d) => { tools.push(d); return () => {}; } }, effect: (f) => f() });
  const chart = tools.find((t) => t.name === 'metaphysics_chart');
  const renderText = (a, v) => chart.output.render(a, v).map((x) => x.text).join('\n');
  for (const { name, args } of charts) {
    const a = { ...args, baguaCard: 'full', baguaYears: '2018-2026' };
    const r = await chart.execute(a);
    const t = renderText(a, r);
    const p2Lines = t.match(/^\s*\d{4} 另有单纯生克 \d+ 条（只计数，不展开）$/gm) || [];
    ok(`${name} P2 计数行可见`, p2Lines.length > 0, String(p2Lines.length));
    const rows = t.match(/^[\s\u3000]*\d{4}｜[^\n]*$/gm) || [];
    eq(`${name} 总览行数＝年数`, rows.length, r.bagua.years.items.length);
    ok(`${name} 总览仍恰 5 列`, rows.every((x) => x.trim().split('｜').length === 5), rows[0] || '');
    const details = t.match(/^[\s\u3000]*· \d{4}｜[^\n]*$/gm) || [];
    ok(`${name} P0 块仍可解析`, details.length > 0, String(details.length));
    ok(`${name} P0 块四栏齐`, details.every((d) => {
      const seg = d.split('｜');
      const val = (L) => { const i = seg.indexOf(L); return i >= 0 ? (seg[i + 1] || '') : ''; };
      return ['人', '事', '果', '时', '地'].every((L) => val(L).trim().length > 0);
    }), details[0] || '');
  }
}

// ── 四、不改判：加不加议题、开不开取象层，评级不变 ──────────────────
for (const { name, args } of charts) {
  const a = compute({ ...args });
  const b = compute({ ...args, baguaTopics: ['career'] });
  eq(`${name} 议题不改流年评级`, JSON.stringify(a.liunian.map((x) => x.luck && x.luck.tier)),
    JSON.stringify(b.liunian.map((x) => x.luck && x.luck.tier)));
  eq(`${name} 议题不改旺衰`, JSON.stringify(a.strength), JSON.stringify(b.strength));
}
