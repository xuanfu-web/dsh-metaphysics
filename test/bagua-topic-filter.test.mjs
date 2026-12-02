// B1-2 补齐 · 议题归属与「高/中/低」分档（v9 口径：**不筛除，只分档**）
//
// 用户 2026-11-27 二次裁定：不要因为问了某个议题就把关系删掉；全部保留，然后按「这条关系有多重、
// 更偏哪个方面」排成 高/中/低，让重点浮上来。
// 判据（写死、可复算）：
//   归属：柱 ∩ 十神（十神取任一端、限真十神）；relationFocus 单独成立；stars 无真十神时豁免为只看柱。
//   档位：高＝命中引擎判据（P0）；中＝有分量的关系（冲刑害破合会）或命中本次问到的议题；低＝其余。
//   侧重：只统计本次问到的议题，按高/中档命中数排，最多 2 个。
import fs from 'node:fs';
import { ok, eq } from './_harness.mjs';
import { apply } from '../index.js';
import { compute } from '../engine/index.js';
import {
  buildYears, buildYearCard, yearContext, topicHits, topicsOfRelation, tierOf, organRowsOf,
} from '../engine/bagua-year.js';
import { TOPICS, TOPIC_KEYS } from '../engine/bagua-topics.js';

const target = JSON.parse(fs.readFileSync('test/fixtures/bagua/target-chart.json', 'utf8')).args;
const fixture = JSON.parse(fs.readFileSync('test/fixtures/bagua/baseline-charts.json', 'utf8'))[0].args;
const charts = [
  { name: '夹具盘(1990)', args: fixture, natal: compute(fixture) },
  { name: '目标盘(1997)', args: target, natal: compute(target) },
];
const NOTE = '（传统类象，非医学诊断）';
const STRONG = new Set(['冲', '刑', '自刑', '害', '破', '三合', '三会', '半合', '半会', '拱合', '拱会', '六合', '五合']);

// ── 一、归属判据（柱 ∩ 十神；旁路；豁免）──────────────────────────
{
  const endOfKey = (key, tg) => ({ key, label: key, gz: '甲子', stem: '甲', branch: '子', tg, hidden: [], wuxing: '木' });
  const rel = (aTg, bTg, aKey = 'year', bKey = 'liunian') => ({
    type: '冲', text: '甲庚相冲', A: endOfKey(aKey, aTg), B: endOfKey(bKey, bTg), members: [aKey, bKey], reasons: [], p0: false,
  });
  const origin = TOPICS.origin; // pillars:['year'] stars:偏财/正印/正官
  ok('归属：柱与十神都中才算命中', topicHits(rel('偏财', '七杀', 'year', 'liunian'), origin) === true);
  ok('归属：只有柱中、十神不中 → 不算', topicHits(rel('伤官', '劫财', 'year', 'liunian'), origin) === false);
  ok('归属：只有十神中、柱不中 → 不算', topicHits(rel('偏财', '偏财', 'hour', 'liunian'), origin) === false);
  ok('豁免：健康议题无真十神，柱命中即算', topicHits(rel('伤官', '劫财', 'day', 'liunian'), TOPICS.health) === true);
  ok('豁免：迁移议题驿马不是十神，按柱判', topicHits(rel('伤官', '劫财', 'hour', 'liunian'), TOPICS.move) === true);
  ok('归属集合可复算（topicsOfRelation 与逐议题 topicHits 一致）', (() => {
    const r = rel('偏财', '七杀', 'year', 'liunian');
    const a = topicsOfRelation(r);
    const b = TOPIC_KEYS.filter((k) => topicHits(r, TOPICS[k]));
    return JSON.stringify(a) === JSON.stringify(b) && a.length > 0;
  })());
}

// ── 二、分档：高＝P0、中＝有分量或命中问项、低＝其余；三档相加＝全部关系 ──
for (const { name, args, natal } of charts) {
  for (const topics of [[], ['wealth'], ['health'], ['career', 'marriage']]) {
    const label = topics.length ? topics.join('/') : '不问议题';
    let sum = { 高: 0, 中: 0, 低: 0 };
    let p0Total = 0;
    for (let y = 2001; y <= 2026; y += 1) {
      const c = yearContext(natal, y, args, { topics });
      p0Total += c.p0.length;
      sum.高 += c.tiers.高; sum.中 += c.tiers.中; sum.低 += c.tiers.低;
      eq(`${name} ${label} ${y} 三档相加＝全部关系`, c.tiers.高 + c.tiers.中 + c.tiers.低, c.relations.length);
      ok(`${name} ${label} ${y} 高档＝P0 条数（换议题不降级）`, c.tiers.高 === c.p0.length, `${c.tiers.高}/${c.p0.length}`);
      ok(`${name} ${label} ${y} 每条关系都有档位`, c.relations.every((r) => ['高', '中', '低'].includes(r.tier)));
      ok(`${name} ${label} ${y} 档位可复算`, c.relations.every((r) => r.tier === tierOf(r, topics)));
      // 中档定义：强关系 或 命中本次问项
      ok(`${name} ${label} ${y} 中档判据成立`, c.relations.filter((r) => r.tier === '中')
        .every((r) => STRONG.has(r.type) || (topics.length && (r.topics || []).some((k) => topics.includes(k)))));
      // 低档：既不是 P0，也不是强关系，也没命中问项
      ok(`${name} ${label} ${y} 低档判据成立`, c.relations.filter((r) => r.tier === '低')
        .every((r) => !r.p0 && !STRONG.has(r.type) && !(topics.length && (r.topics || []).some((k) => topics.includes(k)))));
      // 侧重只来自本次问的议题
      ok(`${name} ${label} ${y} 侧重只取问到的议题`, (c.focusTopics || []).every((f) => topics.includes(f.key)), JSON.stringify(c.focusTopics));
      ok(`${name} ${label} ${y} 侧重最多 2 个`, (c.focusTopics || []).length <= 2);
    }
    ok(`${name} ${label} 高档总量＝P0 总量`, sum.高, String(p0Total));
    ok(`${name} ${label} 三档都非空（不退化）`, sum.高 > 0 && sum.中 > 0 && sum.低 > 0, JSON.stringify(sum));
  }
  // 不筛除：带了议题也不能少任何一条
  const raw = buildYears(natal, args, { years: 'past', level: 'full', window: 2 });
  const withTopic = buildYears(natal, args, { years: 'past', level: 'full', window: 2, topics: ['wealth'] });
  eq(`${name} 不筛除：kept＝total`, withTopic.topicFilter.kept, withTopic.topicFilter.total);
  eq(`${name} 不筛除：带议题的关系总数与不带相同`, withTopic.topicFilter.total, raw.topicFilter.total);
  ok(`${name} 不筛除：逐年关系数也不变`, raw.items.every((y, i) => y.tiers.高 + y.tiers.中 + y.tiers.低
    === withTopic.items[i].tiers.高 + withTopic.items[i].tiers.中 + withTopic.items[i].tiers.低));
}

// ── 三、健康议题：每年 5 行脏腑，逐行带非医学诊断标注 ────────────────
{
  const natal = charts[1].natal;
  const r = buildYears(natal, target, { years: '2012-2014', level: 'full', window: 2, topics: ['health'] });
  ok('健康议题每年出 organs', r.items.every((y) => !!y.organs && Array.isArray(y.organs.rows)));
  ok('健康议题每年 5 行', r.items.every((y) => y.organs.rows.length === 5), JSON.stringify(r.items.map((y) => y.organs.rows.length)));
  ok('五行齐木火土金水', r.items[0].organs.rows.map((x) => x.element).join('') === '木火土金水');
  ok('每行都带非诊断标注', r.items.every((y) => y.organs.rows.every((x) => String(x.line).endsWith(NOTE))));
  const direct = organRowsOf(natal);
  eq('organRowsOf 与年卡 organs 同源', JSON.stringify(direct.rows.map((x) => x.line)), JSON.stringify(r.items[0].organs.rows.map((x) => x.line)));
  const noHealth = buildYears(natal, target, { years: '2012-2014', level: 'full', window: 2 });
  ok('非健康议题不出 organs', noHealth.items.every((y) => y.organs === null));
}

// ── 四、渲染：注记写「不筛除 + 分档 + 侧重」，块带 [高]/[中]/[低]，lite 只出高 ──
{
  const tools = [];
  apply({ tools: { register: (d) => { tools.push(d); return () => {}; } }, effect: (f) => f() });
  const chart = tools.find((t) => t.name === 'metaphysics_chart');
  const text = (a, v) => chart.output.render(a, v).map((x) => x.text).join('\n');

  const args = { ...target, baguaCard: 'full', baguaYears: '2012-2014', baguaTopics: ['career'] };
  const r = await chart.execute(args);
  ok('带议题无 baguaError', r.baguaError === undefined, String(r.baguaError || ''));
  const t = text(args, r);
  const head = t.split('\n').find((l) => l.includes('【逐年总览】')) || '';
  ok('总览注明按议题排序', /已按议题排序：career/.test(head), head);
  ok('总览写明不筛除', /不筛除/.test(head), head);
  ok('总览写明分档', /高\d+\/中\d+\/低\d+/.test(head), head);
  ok('总览写明本年侧重', /本年侧重：/.test(head), head);
  ok('详情块带档位标记', /[　\s]*· \d{4}｜\[高\]/.test(t), '');
  const tierLines = t.split('\n').filter((l) => /^[　\s]*· \d{4}｜\[[高中低]\]/.test(l));
  ok('每条详情行都有档位', tierLines.length > 0 && tierLines.every((l) => /｜\[[高中低]\]/.test(l)), String(tierLines.length));
  // 档位顺序：同一年内 高 在前
  const perYear = new Map();
  for (const l of tierLines) {
    const y = l.match(/·\s*(\d{4})/)[1];
    const tier = l.match(/｜\[([高中低])\]/)[1];
    if (!perYear.has(y)) perYear.set(y, []);
    perYear.get(y).push(tier);
  }
  ok('同年按 高→中→低 排列', [...perYear.values()].every((arr) => arr.join('') === arr.slice().sort((a, b) => '高中低'.indexOf(a) - '高中低'.indexOf(b)).join('')), JSON.stringify([...perYear.entries()].slice(0, 2)));

  const plain = { ...target, baguaCard: 'full', baguaYears: '2012-2014' };
  const tp = text(plain, await chart.execute(plain));
  ok('未指定议题时不出排序注记', !/已按议题排序/.test(tp));
  ok('未指定议题时仍分档', /[　\s]*· \d{4} 分档｜高\d+\/中\d+\/低\d+/.test(tp));

  const liteArgs = { ...target, baguaCard: 'lite', baguaYears: '2012-2014' };
  const tl = text(liteArgs, await chart.execute(liteArgs));
  const liteBlocks = tl.split('\n').filter((l) => /^[　\s]*· \d{4}｜\[[高中低]\]/.test(l));
  ok('lite 只出高档', liteBlocks.length > 0 && liteBlocks.every((l) => /｜\[高\]/.test(l)), JSON.stringify(liteBlocks.slice(0, 2)));
}

// ── 五、不改判：加不加议题，旺衰/格局/用神/评级逐字段相同 ─────────────
for (const { name, args } of charts) {
  const a = compute({ ...args });
  const b = compute({ ...args, baguaTopics: ['health'] });
  eq(`${name} 旺衰不变`, JSON.stringify(a.strength), JSON.stringify(b.strength));
  eq(`${name} 格局不变`, JSON.stringify(a.frame.geju), JSON.stringify(b.frame.geju));
  eq(`${name} 用神不变`, JSON.stringify(a.frame.yongshen), JSON.stringify(b.frame.yongshen));
  eq(`${name} 流年不变`, JSON.stringify(a.liunian), JSON.stringify(b.liunian));
  eq(`${name} 议题不改流年评级`, JSON.stringify(a.liunian.map((x) => x.luck && x.luck.tier)),
    JSON.stringify(b.liunian.map((x) => x.luck && x.luck.tier)));
}
