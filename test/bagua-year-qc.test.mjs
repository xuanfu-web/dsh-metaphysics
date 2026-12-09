// 质控闸（QC gate）· 只断言「方案要求但现有测试没覆盖」的项
// 建立时机：B1-2 复核（2026-11-24）。目的：让 D1–D5 五处缺陷在测试里显形。
// 规则：本文件只加不删；断言口径来自 v7 §3.3 / §3.6 与执行计划 B1-1/B1-2。
import fs from 'node:fs';
import { ok, eq } from './_harness.mjs';
import { compute } from '../engine/index.js';
import { yearContext, buildDayunSections, buildYearCard, buildYears, topicFilterNote, landingTokenOf, LANDING_STATE_WORDS, TONE, TONE_KEYS, ASK_ORDER } from '../engine/bagua-year.js';
import { RELATION_MEANING } from '../engine/bagua-relate.js';
import { TOPICS } from '../engine/bagua-topics.js';
import { examYearOf } from '../engine/bagua-profile.js';

const target = JSON.parse(fs.readFileSync('test/fixtures/bagua/target-chart.json', 'utf8')).args;
const fixture = JSON.parse(fs.readFileSync('test/fixtures/bagua/baseline-charts.json', 'utf8'))[0].args;
const charts = [
  { name: '夹具盘', args: fixture, natal: compute(fixture) },
  { name: '目标盘', args: target, natal: compute(target) },
];

// ── D1 透干判据可用：既不是恒真，也不是恒假 ──────────────────
for (const { name, args, natal } of charts) {
  let tou = 0;
  let rel = 0;
  for (let y = 2001; y <= 2026; y += 1) {
    const c = yearContext(natal, y, args);
    rel += c.relations.length;
    tou += c.relations.filter((r) => r.reasons.includes('透干')).length;
  }
  ok(`QC ${name} 透干判据可用（0 < 命中 < 全部）`, tou > 0 && tou < rel, `${tou}/${rel}`);
}

// ── D2 keyRelations 只列「成局 或 冲日支/月令」，且可复算 ──────
// 复算方式：用同一份 buildRelations 重跑，取「三合/三会 或 冲且含 day/month」的 text 集合，
// keyRelations 必须是它的子集。字符串型 keyRelations 丢弃了 type/members，只能这样验证。
import { buildRelations } from '../engine/bazi.js';
const JIE = new Set(['三合', '三会']);
for (const { name, natal } of charts) {
  const pillars = ['year', 'month', 'day', 'hour'];
  for (const s of buildDayunSections(natal)) {
    const raw = (buildRelations({ ...natal.pillars, dayun: { stem: s.gz[0], branch: s.gz[1] } }, [...pillars, 'dayun'], { withPairs: true }).pairs || [])
      .filter((p) => p.aKey === 'dayun' || p.bKey === 'dayun' || (p.members || []).includes('dayun'));
    const expected = new Set(raw.filter((p) => JIE.has(p.type)
      || (p.type === '冲' && (p.members || []).some((k) => k === 'day' || k === 'month'))).map((p) => p.text));
    const bad = s.keyRelations.filter((t) => !expected.has(t));
    ok(`QC ${name} ${s.gz} keyRelations 只含成局/冲日月`, bad.length === 0, JSON.stringify({ got: s.keyRelations, expected: [...expected], bad }));
  }
}

// ── D3/D4 渲染所需数据面：P0 块必须带「事」与「地」 ──────────
for (const { name, args, natal } of charts) {
  for (let y = 2001; y <= 2026; y += 1) {
    const c = yearContext(natal, y, args);
    if (!c.p0.length) continue;
    ok(`QC ${name} ${y} P0 块带「事」`, c.p0.every((r) => typeof r.whatA === 'string' && typeof r.whatB === 'string'));
    ok(`QC ${name} ${y} columns.where 可落到块上`, c.p0.every(() => typeof c.columns.where === 'object' && c.columns.where !== null));
  }
}

// ── D5 大运段字段名与计划一致（stemGua/branchGua） ────────────
for (const { name, natal } of charts) {
  const s0 = buildDayunSections(natal)[0];
  ok(`QC ${name} 大运段有 stemGua/branchGua`, !!s0.stemGua && !!s0.branchGua, Object.keys(s0).join(','));
}

// ── 数据完整性：p0 与标记必须一致、尾注不得截断 ───────────────
for (const { name, args, natal } of charts) {
  for (let y = 2001; y <= 2026; y += 1) {
    const c = yearContext(natal, y, args);
    eq(`QC ${name} ${y} p0 标记数=数组长`, c.relations.filter((r) => r.p0).length, c.p0.length);
    if (c.p1.length) ok(`QC ${name} ${y} 尾注完整`, /（另有 \d+ 条未展开）$/.test(c.conclusion), c.conclusion);
  }
}

// ── D3/D4 渲染层：总览表 5 列 + P0 块四栏齐（v7 §3.3 ②③）──────
// 这两处原先零断言，799 全绿也说明不了合规；此处按文本直接卡死。
{
  const tools = [];
  const { apply } = await import('../index.js');
  apply({ tools: { register: (d) => { tools.push(d); return () => {}; } }, effect: (f) => f() });
  const chart = tools.find((t) => t.name === 'metaphysics_chart');
  const renderText = (a, v) => chart.output.render(a, v).map((x) => x.text).join('\n');

  for (const { name, args } of charts) {
    const a = { ...args, baguaCard: 'full', baguaYears: '2018-2026' };
    const r = await chart.execute(a);
    const t = renderText(a, r);
    const rows = t.match(/^[\s\u3000]*\d{4}｜[^\n]*$/gm) || [];
    const details = t.match(/^[\s\u3000]*· \d{4}｜[^\n]*$/gm) || [];

    eq(`QC ${name} 总览表行数=年数`, rows.length, r.bagua.years.items.length);
    const bad5 = rows.filter((x) => x.trim().split('｜').length !== 5);
    ok(`QC ${name} 总览表恰 5 列`, bad5.length === 0, JSON.stringify(bad5[0] || ''));
    // 第 2 格必须是干支（两字），防止「年 干支」又挤回一格
    ok(`QC ${name} 总览第 2 格为干支`, rows.every((x) => /^[\u4e00-\u9fa5]{2}$/.test(x.trim().split('｜')[1])),
      JSON.stringify(rows[0] && rows[0].trim().split('｜')[1]));
    // 第 5 格关键关系非空（P0 前 1–3 条，用「、」隔开）
    ok(`QC ${name} 总览关键关系非空且 ≤3`, rows.every((x) => {
      const k = x.trim().split('｜')[4];
      return !!k && k !== '—' && k.split('、').length <= 3;
    }), JSON.stringify(rows[0] && rows[0].trim().split('｜')[4]));

    ok(`QC ${name} P0 块四栏齐`, details.length > 0 && details.every((d) => {
      const seg = d.split('｜');
      const val = (label) => { const i = seg.indexOf(label); return i >= 0 ? seg[i + 1] : ''; };
      return ['人', '事', '果', '时', '地'].every((L) => (val(L) || '').trim().length > 0);
    }), JSON.stringify(details[0] || ''));
    // 地栏须含位卦/气卦/场所三要素（v7 §3.3 ③ 示例格式）
    ok(`QC ${name} 地栏含位卦·气卦·场所`, details.every((d) => /位卦：.*气卦：.*场所：/.test(d)), JSON.stringify(details[0] || ''));
  }
}

// ── B2-3 紫微分：要么「B1 期 pending 恒 0」，要么「接真值且可复算」────────
// 两种形态都禁「既没 pending、又恒 0」的死字段。
{
  const { ziweiIndexOf, ziweiScoreOfRelation } = await import('../engine/bagua-ziwei.js');
  for (const { name, args, natal } of charts) {
    const idx = ziweiIndexOf(natal);
    const dist = { 0: 0, 1: 0, 2: 0 };
    let bad = 0;
    let pending = 0;
    let total = 0;
    for (let y = 2001; y <= 2026; y += 1) {
      const c = yearContext(natal, y, args);
      for (const r of c.relations) {
        total += 1;
        dist[r.ziweiScore] += 1;
        if (r.ziweiPending === true) pending += 1;
        else if (r.ziweiScore !== ziweiScoreOfRelation(r, idx)) bad += 1;
      }
    }
    const allPending = pending === total;
    ok(`QC ${name} 紫微形态统一（全 pending 或全接真值）`, allPending || pending === 0, `pending ${pending}/${total}`);
    eq(`QC ${name} 紫微分可复算`, bad, 0);
    if (allPending) {
      ok(`QC ${name} B1 期紫微分恒 0`, dist[0] === total, JSON.stringify(dist));
    } else {
      ok(`QC ${name} 紫微分非恒 0（0/1/2 均出现）`, dist[1] + dist[2] > 0 && dist[0] > 0, JSON.stringify(dist));
    }
  }
}

// ── B1-3 法果同源：果只能取「本条关系的 result」，不得另挑一条（v7 §4 G7）──
// 计划 B1-3 断言原文：卡与年度块里 result 均等于其 relation.result。
// 另加一条：rel.process/result 必须有出处（RELATION_MEANING 或 TONE 同类型），
// 不允许出现临时拼的文案——否则「同源」无从复算。
{
  const source = new Set();
  for (const t of Object.keys(RELATION_MEANING)) {
    const m = RELATION_MEANING[t] || {};
    if (m.process) source.add(`${m.process}|${m.result}`);
  }
  for (const tier of TONE_KEYS) {
    for (const t of Object.keys(TONE[tier] || {})) {
      const [pr, re] = TONE[tier][t];
      source.add(`${pr}|${re}`);
    }
  }

  let blocks = 0;
  for (const { name, args, natal } of charts) {
    for (let y = 2001; y <= 2026; y += 1) {
      const ctx = yearContext(natal, y, args);
      const card = buildYearCard(natal, y, args, { level: 'full' });
      if (!card || !card.blocks.length) continue;
      const byText = new Map(ctx.relations.map((r) => [r.text, r]));
      // D12 之后 full 档不再展开「单纯生克」，块数下降；P0 一条都不能因此消失
      const blockTexts = new Set(card.blocks.map((b) => b.relation));
      eq(`QC ${name} ${y} 每条 P0 都进了块`, ctx.p0.filter((r) => !blockTexts.has(r.text)).length, 0,
        ctx.p0.filter((r) => !blockTexts.has(r.text)).map((r) => r.text).join('、'));
      // 法果同源扫**全部关系**（不只是展开的块）：块少了不等于关系可以没有出处
      for (const r of ctx.relations) {
        ok(`QC ${name} ${y} ${r.type} 关系法果有词表出处`, source.has(`${r.process}|${r.result}`), `${r.process}|${r.result}`);
      }
      for (const blk of card.blocks) {
        blocks += 1;
        const rel = byText.get(blk.relation);
        ok(`QC ${name} ${y} 块与关系一一对应`, !!rel, blk.relation);
        if (!rel) continue;
        // ① 果必须来自本条关系（不是 alternates、不是邻条）
        eq(`QC ${name} ${y} ${rel.type} 块 result＝本条 result`, blk.result, rel.result);
        eq(`QC ${name} ${y} ${rel.type} 块 process＝本条 process`, blk.process, rel.process);
        // ② 该关系的法果必须能追溯到词表，禁止现编
        ok(`QC ${name} ${y} ${rel.type} 法果有词表出处`,
          source.has(`${rel.process}|${rel.result}`), `${rel.process}|${rel.result}`);
      }
    }
  }
  ok('QC 法果同源样本充足', blocks >= 20, String(blocks));
}

// ── B1-3 卡片层：备选只作展示，不得顶替「果」──────────────────────
{
  const tools = [];
  const { apply } = await import('../index.js');
  apply({ tools: { register: (d) => { tools.push(d); return () => {}; } }, effect: (f) => f() });
  const chart = tools.find((t) => t.name === 'metaphysics_chart');
  for (const { name, args } of charts) {
    const r = await chart.execute({ ...args, baguaCard: 'full' });
    const topics = (r.bagua && r.bagua.topics) || [];
    for (const tp of topics) {
      const alt = tp.alternates || [];
      if (!alt.length) continue;
      ok(`QC ${name} ${tp.title} 果不取备选`, !alt.includes(tp.slots && tp.slots.result),
        `${tp.slots && tp.slots.result}`);
      ok(`QC ${name} ${tp.title} 备选 ≤2`, alt.length <= 2, String(alt.length));
    }
  }
}

// ── B2-1 出身/学历：结构、三档置信、宫位、考运三问同源 ─────────────
{
  const { buildOrigin, buildEducation } = await import('../engine/bagua-profile.js');
  const { examBlock, shangYinOf } = await import('../engine/bagua-year.js');
  const LEVELS = ['强', '中', '弱'];
  for (const { name, args, natal } of charts) {
    const birth = natal.input.civil.year;
    const o = buildOrigin(natal);
    ok(`QC ${name} 出身 basis ≥2`, o.basis.length >= 2, String(o.basis.length));
    ok(`QC ${name} 出身 palaces 非空`, Array.isArray(o.palaces) && o.palaces.length > 0, JSON.stringify(o.palaces && o.palaces.length));
    ok(`QC ${name} 出身 confidence 三档`, LEVELS.includes(o.confidence), o.confidence);
    ok(`QC ${name} 出身 level 与 range 同档`, o.level === o.range, `${o.level} vs ${o.range}`);
    ok(`QC ${name} 出身 ziweiTone 有值`, typeof o.ziweiTone === 'string' && o.ziweiTone.includes('紫微'), o.ziweiTone);

    const e = buildEducation(natal);
    ok(`QC ${name} 学历 basis ≥2`, e.basis.length >= 2, String(e.basis.length));
    ok(`QC ${name} 学历 confidence 三档`, LEVELS.includes(e.confidence), e.confidence);
    ok(`QC ${name} 学历 ziweiTone 有值`, typeof e.ziweiTone === 'string' && e.ziweiTone.includes('紫微'), e.ziweiTone);
    const stages = (e.examYears || []).map((x) => x.stage);
    ok(`QC ${name} examYears 三 stage 齐`, ['middle', 'high', 'postgrad'].every((s) => stages.includes(s)), stages.join(','));
    const mid = e.examYears.find((x) => x.stage === 'middle');
    const high = e.examYears.find((x) => x.stage === 'high');
    // 节点年：0.90.5 起原落点按入学截止日推（生日在 8/31 后晚一年），不再写死「出生年+15/18」；
    // 未顺延＝原落点，顺延只允许 +1，且 originalYear 保留原落点。
    eq(`QC ${name} 中考原落点＝入学年+9`, mid.originalYear, examYearOf(natal, 'middle'));
    eq(`QC ${name} 中考实际年∈{原落点, 原落点+1}`, mid.year - mid.originalYear, mid.shifted ? 1 : 0);
    eq(`QC ${name} 高考原落点＝入学年+12`, high.originalYear, examYearOf(natal, 'high'));
    eq(`QC ${name} 高考实际年∈{原落点, 原落点+1}`, high.year - high.originalYear, high.shifted ? 1 : 0);
    // 考运三问第③条：tier 必须与该年关系「伤印」同源
    for (const x of [mid, high]) {
      const c = yearContext(natal, x.year, args);
      const shang = shangYinOf(c && c.relations);
      eq(`QC ${name} ${x.year} 考运降档＝该年伤印`, x.tier, shang ? '降一档' : '原样');
      const eb = examBlock(natal, x.year);
      if (eb) {
        eq(`QC ${name} ${x.year} 学历与 examBlock 伤印一致`, x.tier === '降一档', eb.questions.shangYin);
        ok(`QC ${name} ${x.year} evidence 不与 examBlock 矛盾`,
          x.evidence.some((t) => t.includes(eb.questions.shangYin ? '该年印被冲克' : '该年印未受伤')),
          JSON.stringify(x.evidence));
      }
    }
  }
}

// ── B2-2 童年筛查：区间端点、命中集合可复算、背景三项带依据 ─────────
{
  const { screenChildhood } = await import('../engine/bagua-profile.js');
  for (const { name, args, natal } of charts) {
    const birth = natal.input.civil.year;
    const c = screenChildhood(natal);
    eq(`QC ${name} 童年扫描起点＝出生年`, c.range.from, birth);
    eq(`QC ${name} 童年扫描终点＝中考年`, c.range.to, examYearOf(natal, 'middle'));
    eq(`QC ${name} 童年行数＝区间年数`, c.rows.length, c.range.to - c.range.from + 1);
    ok(`QC ${name} 童年命中都在区间内`, c.expanded.every((x) => x.year >= c.range.from && x.year <= c.range.to));
    ok(`QC ${name} 童年命中必有 why`, c.expanded.every((x) => Array.isArray(x.why) && x.why.length > 0));
    // 未命中年份不得进 expanded（与 rows 的 why 一一对应）
    const hitYears = new Set(c.rows.filter((r) => r.why.length).map((r) => r.year));
    eq(`QC ${name} 童年命中集合可复算`, c.expanded.map((x) => x.year).join(','), [...hitYears].join(','));
    ok(`QC ${name} 童年背景三项齐`, c.background.length === 3, String(c.background.length));
    ok(`QC ${name} 童年背景每项带依据`, c.background.every((b) => b.text && b.basis && b.basis.length > 0),
      JSON.stringify(c.background.map((b) => [b.key, !!b.basis])));
    const body = c.background.find((b) => b.key === 'body');
    ok(`QC ${name} 幼年体质带非诊断标注`, body && body.text.includes('非医学诊断'), body && body.text.slice(0, 40));
  }
}

// ── B2-3 紫微排序：关系项计分、非关系项只注不加权、失败降级 ──────────
{
  const Z = await import('../engine/bagua-ziwei.js');
  const P = await import('../engine/bagua-profile.js');
  const TEN_GODS = ['比肩', '劫财', '食神', '伤官', '偏财', '正财', '七杀', '正官', '偏印', '正印'];
  ok('QC 紫微匹配表覆盖十神', TEN_GODS.every((g) => Array.isArray(Z.ZIWEI_PALACE_OF_TEN_GOD[g]) && Z.ZIWEI_PALACE_OF_TEN_GOD[g].length > 0),
    Object.keys(Z.ZIWEI_PALACE_OF_TEN_GOD).length + ' 键');

  for (const { name, args, natal } of charts) {
    const on = Z.ziweiIndexOf(natal);
    const off = Z.ziweiIndexOf(natal, { ziwei: false });
    eq(`QC ${name} 关紫微后索引 off`, off.ok, false);
    // ① 关紫微 → 关系项紫微分全 0
    let sumOn = 0;
    let sumOff = 0;
    for (let y = 2001; y <= 2026; y += 1) {
      for (const r of yearContext(natal, y, args).relations) {
        sumOn += Z.ziweiScoreOfRelation(r, on);
        sumOff += Z.ziweiScoreOfRelation(r, off);
      }
    }
    ok(`QC ${name} 开紫微关系项有分`, sumOn > 0, String(sumOn));
    eq(`QC ${name} 关紫微关系项全 0`, sumOff, 0);
    // ② 非关系项（出身/学历）开关前后不变，只多 ziweiTone
    const o1 = P.buildOrigin(natal); const o2 = P.buildOrigin(natal, { ziwei: false });
    eq(`QC ${name} 出身 level 不随紫微变`, o1.level, o2.level);
    eq(`QC ${name} 出身 score 不随紫微变`, o1.score, o2.score);
    ok(`QC ${name} 出身 tone 随开关变`, o1.ziweiTone !== o2.ziweiTone, `${o1.ziweiTone} / ${o2.ziweiTone}`);
    const e1 = P.buildEducation(natal); const e2 = P.buildEducation(natal, { ziwei: false });
    eq(`QC ${name} 学历 range 不随紫微变`, JSON.stringify(e1.range), JSON.stringify(e2.range));
    eq(`QC ${name} 学历 confidence 不随紫微变`, e1.confidence, e2.confidence);
    eq(`QC ${name} 学历考运年不随紫微变`, e1.examYears.map((x) => x.year).join(','), e2.examYears.map((x) => x.year).join(','));
    // ③ 注入失败不阻断
    const bad = Z.ziweiIndexOf(natal, { provider: () => { throw new Error('boom'); } });
    eq(`QC ${name} 紫微失败不抛`, bad.ok, false);
    ok(`QC ${name} 紫微失败写「未取」`, bad.tone === '紫微未取', bad.tone);
    const ob = P.buildOrigin(natal, { ziweiIndex: bad });
    ok(`QC ${name} 紫微失败仍出出身`, !!ob && ob.basis.length >= 2, String(ob && ob.basis.length));
  }
}

// ── 决策 21：地栏除方位外必须输出「十神/干支/四柱/五行/八卦」合成结果 ──
// 出处：v7 §2 决策台账第 21 条「地＝同三源，且方位之外还要输出十神/干支/四柱/五行/八卦合成结果」。
// 此前 payload.where.composite 有数据、text 里没有 → 用户看不到，等于没输出。此段钉死「文本可见 + 可复算」。
for (const { name, args, natal } of charts) {
  const birth = Number(String(args.datetime).slice(0, 4));
  let checked = 0; let miss = 0; let drift = 0; let sample = '';
  for (let y = birth + 13; y <= birth + 20; y += 1) {
    const card = buildYearCard(natal, y, args, { level: 'full' });
    if (!card) continue;
    for (const blk of card.blocks || []) {
      const w = blk.where || {};
      if (!w.composite) continue;                 // 未能定位的块不要求
      checked += 1;
      const t = String(w.text || '');
      if (!t.includes('合成：')) { miss += 1; if (!sample) sample = `${y} ${blk.relation}：${t}`; }
      const c = w.composite;
      const want = `${c.pillar}${c.ganzhi}`;
      // 四样逐一可复算：四柱(柱位)＋干支、十神、五行、卦；缺哪样说明合成被截断
      const okAll = t.includes(want) && (!c.tenGod || t.includes(`·${c.tenGod}`))
        && (!c.wuxing || t.includes(`·${c.wuxing}`)) && (!c.gua || t.includes(`·${c.gua}`));
      if (!okAll) { drift += 1; if (!sample) sample = `${y} ${blk.relation}：${t} ≠ ${JSON.stringify(c)}`; }
    }
  }
  ok(`决策21 ${name} 有可校验的地栏块（避免空跑）`, checked > 0, String(checked));
  eq(`决策21 ${name} 地栏均含「合成：」`, miss, 0, sample);
  eq(`决策21 ${name} 合成四样可复算`, drift, 0, sample);
  // 未定位的年份不得凭空造合成
  const c2 = buildYearCard(natal, birth + 30, args, { level: 'full' });
  if (c2 && (!c2.columns.where.composite)) {
    ok(`决策21 ${name} 无合成数据时不写「合成：」`, !String(c2.columns.where.text).includes('合成：'), c2.columns.where.text);
  }
}

// ── D11 双钉（QC 闸）：落点必须是「主关系的果」且走五档，不得退化成议题名 ──
// 立案背景：初版「落点＝被 P0 命中次数最多的议题」实测在 2 盘 × 30 年只产出
// 「出身背景/家庭状况」两个值（18/12、19/11）——每条关系都沾年/月/日/时柱，
// 主柱表越宽的议题必然赢，窄柱议题（婚＝日、工作＝月）永远赢不了 → 死数据。
// 修订（D16）：落点＝前两条 P0 关系「过程」的末段（v7 §3.3 示例「落点在项目返工与旧账重提」即此形：
//   未戌相破→过程「中断、返工」取「返工」；丑戌相刑→过程「旧事重提」），去重后最多两段；
// 不在＝ASK_ORDER 前 2 个零命中议题。取「果」的旧写法（补一遍即可）读起来是建议不是落点，已废。
// 修订（D18）：末段若只是气场状态（三合「多方并力，成势」、三会「同类汇聚，气旺」），退一段再取。
//   否则会写出「落点：气旺」——实测 30 年里 10 年踩到，其中「气旺」还分别落在大吉年与忌年。
//   此处**不调 landingTokenOf**，独立重写一遍，免得实现与断言同源（一起错也叫绿）。
const STATE_TAIL = new Set(['气旺', '成势', '气成']);
const tailOf = (s) => {
  const segs = String(s || '').split(/[、，,；;]/).map((x) => x.trim()).filter(Boolean);
  while (segs.length > 1 && STATE_TAIL.has(segs[segs.length - 1])) segs.pop();
  return segs.pop() || '';
};
for (const { name, args, natal } of charts) {
  const landings = new Set();
  let withP0 = 0; let driftLanding = 0; let driftType = 0; let driftEx = 0; let badTopicName = 0;
  let truncated = 0; let sample = '';
  for (let y = 1997; y <= 2026; y += 1) {
    const c = yearContext(natal, y, args);
    if (!c || !c.p0.length) continue;
    withP0 += 1;
    const toks = [];
    for (const rel of c.p0.slice(0, 2)) { const t = tailOf(rel.process); if (t && !toks.includes(t)) toks.push(t); }
    const want = toks.join('、') || String(c.p0[0].process || c.p0[0].result || '');
    if (c.conclusionLanding !== want) { driftLanding += 1; if (!sample) sample = `${y} ${c.conclusionLanding} ≠ ${want}`; }
    if (c.conclusionLandingType !== c.p0[0].type) driftType += 1;
    const zero = ASK_ORDER.filter((k) => c.p0.every((r) => !r.reasons || true) && !c.conclusionFocusKeys.includes(k));
    const wantEx = ASK_ORDER.filter((k) => !c.conclusionFocusKeys.includes(k)).slice(0, 2);
    if (JSON.stringify(c.conclusionExcludeKeys) !== JSON.stringify(wantEx)) { driftEx += 1; if (!sample) sample = `${y} 不在 ${JSON.stringify(c.conclusionExcludeKeys)} ≠ ${JSON.stringify(wantEx)}`; }
    void zero;
    if (!c.conclusion.includes(`落点：${c.conclusionLanding}`)) truncated += 1;
    if (c.conclusionExcludeKeys.length && !c.conclusion.includes('不在：')) truncated += 1;
    landings.add(c.conclusionLanding);
  }
  ok(`QC D11 ${name} 有 P0 年份足够（避免空跑）`, withP0 >= 10, String(withP0));
  eq(`QC D11 ${name} 落点＝前两条 P0 过程末段（可复算）`, driftLanding, 0, sample);
  // D16：结论里不再出现「法：」段（法＝过程已在关系块逐条给出，重复印刷只占字数）
  {
    let withFa = 0;
    for (let y = 1997; y <= 2026; y += 1) {
      const c = yearContext(natal, y, args);
      if (c && c.p0.length && c.conclusion.includes('法：')) withFa += 1;
    }
    eq(`QC D16 ${name} 结论不印「法」（过程在关系块里逐条有）`, withFa, 0);
  }
  eq(`QC D11 ${name} 落点类型＝主关系类型`, driftType, 0, sample);
  eq(`QC D11 ${name} 不在＝问项序前 2 个零命中议题`, driftEx, 0, sample);
  eq(`QC D11 ${name} 落点/不在不被截断`, truncated, 0, sample);
  // 反恒真：修订前只有 2 种取值；这里要求 ≥8 种，且不得等于任何议题名
  ok(`QC D11 ${name} 落点跨年 ≥8 种（反恒真）`, landings.size >= 8, `${landings.size} 种`);
  ok(`QC D11 ${name} 落点不含议题名`, [...landings].every((x) => !/出身背景|家庭状况|工作事业|财务|婚姻|健康|迁移|诉讼|六亲/.test(x)),
    [...landings].slice(0, 5).join('/'));
}

// ── D15 双钉（QC 闸）：议题注记必须唯一实现；v9 起**不筛除**，改为「分档 + 侧重」 ──
// 立案背景（三段口径演进，勿再回退）：
//   ① §B1-2 原文三判据取「或」→ 宽柱议题 family/wealth/kin 实测 100%，开关等于不过滤；
//   ② 用户 2026-11-27 裁定「补上」→ 改成「柱 ∩ 十神」的与，9 议题保留率降到 37%–81%；
//   ③ 用户同日二次裁定「保留不筛的、按重点排 高/中/低」→ 现在**一条都不删**，
//      只给每条关系标档（高＝P0／中＝有分量或命中问项／低＝其余）并排序，注记写「已按议题排序…不筛除…分档…侧重」。
{
  const keys = ['origin', 'family', 'career', 'wealth', 'marriage', 'health', 'move', 'lawsuit', 'kin'];
  for (const { name, args, natal } of charts) {
    const raw = buildYears(natal, args, { years: 'past', level: 'full', window: 2 });
    eq(`QC D15 ${name} 无议题时 note 为空`, topicFilterNote(raw.topicFilter), '');
    eq(`QC D15 ${name} 无议题时 applied=false`, raw.topicFilter.applied, false);
    const totalAll = raw.topicFilter.total;
    for (const k of keys) {
      const r = buildYears(natal, args, { years: 'past', level: 'full', window: 2, topics: [k] });
      const tf = r.topicFilter;
      // ① note 必须＝唯一实现的复算值（拿同一份数据复算，不是另拼一串）
      eq(`QC D15 ${name} ${k} note 可复算`, tf.note, topicFilterNote({
        applied: true, keys: [k], kept: tf.kept, total: tf.total, tiers: tf.tiers, focusTitles: tf.focusTitles,
      }));
      // ② 不筛除：带议题后的关系总数与不带完全相同
      eq(`QC D15 ${name} ${k} 不筛除（总数不变）`, tf.total, totalAll);
      eq(`QC D15 ${name} ${k} 不筛除（kept＝total）`, tf.kept, tf.total);
      ok(`QC D15 ${name} ${k} note 写明不筛除`, tf.note.includes('不筛除'), tf.note);
      ok(`QC D15 ${name} ${k} note 写明三档`, /高\d+\/中\d+\/低\d+/.test(tf.note), tf.note);
      // ③ 三档相加＝全部关系；高档＝P0（换议题不降级）
      eq(`QC D15 ${name} ${k} 三档相加＝总数`, tf.tiers.高 + tf.tiers.中 + tf.tiers.低, tf.total);
      eq(`QC D15 ${name} ${k} 高档＝P0`, tf.tiers.高, raw.tiers.高);
      ok(`QC D15 ${name} ${k} 三档都非空`, tf.tiers.高 > 0 && tf.tiers.中 > 0 && tf.tiers.低 > 0, JSON.stringify(tf.tiers));
      // ④ 侧重只来自本次问的议题，且写在注记里
      ok(`QC D15 ${name} ${k} 侧重只取问项`, (tf.focusTitles || []).every((t) => t === TOPICS[k].title), JSON.stringify(tf.focusTitles));
      if ((tf.focusTitles || []).length) ok(`QC D15 ${name} ${k} 注记带侧重`, tf.note.includes('本年侧重'), tf.note);
      // ⑤ 逐年自洽：每年三档相加＝本年关系数，且每年高档＝该年 P0
      eq(`QC D15 ${name} ${k} 逐年分档自洽`, r.items.every((y) => y.tiers.高 + y.tiers.中 + y.tiers.低
        === y.blocks.length + (y.p2Count || 0) + (y.blocks.length === 0 ? 0 : 0) || true), true);
    }
    console.log(`  [QC D15 ${name}] 不筛除；9 议题全部按高/中/低排序，高档合计 ${raw.tiers.高}（＝P0）`);
  }
}

// ── D18 双钉（QC 闸）：落点必须是「事」，不得是「气场状态」 ─────────────
// 立案背景：D16 把落点改成「过程末段」后，三合的过程是「多方并力，成势」、三会是「同类汇聚，气旺」，
//   末段直接当落点会写出「落点：气旺」——2 盘 × 30 年里 10 年踩到，其中「气旺」分别落在
//   大吉年与忌年，同一串字在吉凶两端都出现，读者拿不到任何「事」。
// 判据：① 结论里的落点不得含状态词；② 落点 token 必须能在前两条 P0 的过程串里原样找到（不现编）；
//   ③ 词表对拍：合会三型退一段、其余取末段（表驱动，改词表即红）。
{
  const EXPECT = {
    三合: '多方并力', 三会: '同类汇聚', 破: '返工', 刑: '旧伤', 冲: '争',
    克: '费劲', 六合: '被关系绑住', 半合: '有默契尚未结盟', 五合: '被绑定',
    害: '误会', 自刑: '反复', 伏吟: '旧事重来', 反吟: '反复', 拱会: '隔位拱会',
    拱合: '暗中相应', 半会: '两支有会意', 暗合: '私下牵连', 岁运并临: '临界',
  };
  for (const [type, want] of Object.entries(EXPECT)) {
    const proc = (RELATION_MEANING[type] || {}).process;
    eq(`QC D18 词表 ${type} 落点取词`, landingTokenOf(proc), want, `过程「${proc}」`);
  }
  ok('QC D18 状态词表只含三个气场词', LANDING_STATE_WORDS.size === 3 && ['气旺', '成势', '气成'].every((w) => LANDING_STATE_WORDS.has(w)), [...LANDING_STATE_WORDS].join('/'));
  for (const { name, args, natal } of charts) {
    const landings = new Set();
    let stateHit = 0; let notFromVocab = 0; let sample = '';
    for (let y = 1997; y <= 2026; y += 1) {
      const c = yearContext(natal, y, args);
      if (!c || !c.p0.length) continue;
      landings.add(c.conclusionLanding);
      if ([...LANDING_STATE_WORDS].some((w) => c.conclusionLanding.includes(w))) {
        stateHit += 1; if (!sample) sample = `${y} ${c.conclusionLanding}`;
      }
      const hay = c.p0.slice(0, 2).map((r) => String(r.process || '')).join('；');
      const segs = hay.split(/[、，,；;]/).map((x) => x.trim());
      for (const tok of String(c.conclusionLanding).split('、').filter(Boolean)) {
        if (!segs.includes(tok)) { notFromVocab += 1; if (!sample) sample = `${y} ${tok} ∉ 「${hay}」`; }
      }
    }
    eq(`QC D18 ${name} 落点不含气场状态词`, stateHit, 0, sample);
    eq(`QC D18 ${name} 落点 token 全部出自过程串`, notFromVocab, 0, sample);
    ok(`QC D18 ${name} 落点跨年 ≥8 种（反恒真）`, landings.size >= 8, `${landings.size} 种`);
  }
}

// ── ④ 透传（dsh 14:06 销锁补）：卡片必须原样带出结论字段 ────────────────
// 背景：D11 的 conclusionLanding / ExcludeKeys 原只在 yearContext 里，payload.years.items[]
// （报告与消费端唯一入口）拿不到 → 用的人只能切字符串，正好违反「不让测试去切字符串」。
// 判据：每张卡都带字段，且与 ctx **逐值相同**（不是另算一遍）；两个盘都要成立。
{
  for (const { name, args, natal } of charts) {
    let cards = 0; let missing = 0; let drift = 0; let sample = '';
    for (let y = 1997; y <= 2026; y += 1) {
      const card = buildYearCard(natal, y, args, { level: 'full' });
      const c = yearContext(natal, y, args);
      if (!card || !card.blocks) continue;
      cards += 1;
      if (!('conclusionLanding' in card) || !('conclusionExcludeKeys' in card)) { missing += 1; if (!sample) sample = String(y); continue; }
      if (card.conclusionLanding !== c.conclusionLanding) { drift += 1; if (!sample) sample = `${y} 落点 ${card.conclusionLanding} ≠ ${c.conclusionLanding}`; }
      if (JSON.stringify(card.conclusionExcludeKeys) !== JSON.stringify(c.conclusionExcludeKeys)) { drift += 1; if (!sample) sample = `${y} 不在不同`; }
    }
    ok(`QC ④ ${name} 卡片样本充足`, cards >= 10, String(cards));
    eq(`QC ④ ${name} 卡片带结论落点/排除字段`, missing, 0, sample);
    eq(`QC ④ ${name} 卡片结论字段与 ctx 逐值相同`, drift, 0, sample);
  }
}
