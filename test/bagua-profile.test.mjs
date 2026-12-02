// B2 · 画像与筛查：出身／学历（判据逐项复算）、童年三条规则、紫微计分与降级。
// 断言口径：v7 §3.4/§3.5、执行计划 §6（B2-1/B2-2/B2-3）。禁用区间断言（0–2 这类恒真写法）。
import fs from 'node:fs';
import { ok, eq } from './_harness.mjs';
import { apply } from '../index.js';
import { compute } from '../engine/index.js';
import {
  buildOrigin, buildEducation, screenChildhood, originFacts, scoreOfOrigin, levelOfOrigin,
  confidenceOfOrigin, educationFacts, rangeOfEducation, confidenceOfEducation,
  examNodeYear, hasWenShu, ORIGIN_LEVELS,
} from '../engine/bagua-profile.js';
import { yearContext, buildDayunSections } from '../engine/bagua-year.js';
import {
  ziweiIndexOf, ziweiScoreOfRelation, ziweiScoreOfEnd, ZIWEI_PALACE_OF_TEN_GOD, SANHE_GROUP,
} from '../engine/bagua-ziwei.js';

const target = JSON.parse(fs.readFileSync('test/fixtures/bagua/target-chart.json', 'utf8')).args;
const fixture = JSON.parse(fs.readFileSync('test/fixtures/bagua/baseline-charts.json', 'utf8'))[0].args;
const charts = [
  { name: '夹具盘(1990)', args: fixture, natal: compute(fixture) },
  { name: '目标盘(1997)', args: target, natal: compute(target) },
];
const CONF = ['强', '中', '弱'];

// ── 一、出身：层级可复算、依据 ≥2、宫位非空、置信度三档 ──────────
for (const { name, natal } of charts) {
  const o = buildOrigin(natal);
  ok(`${name} 出身有 level/range`, !!o.level && !!o.range, JSON.stringify(o.level));
  eq(`${name} 出身 level 与 range 同档`, o.level, o.range);
  ok(`${name} 出身层级可复算`, o.level === levelOfOrigin(scoreOfOrigin(originFacts(natal))), `${o.score}`);
  ok(`${name} 出身依据 ≥2 条`, o.basis.length >= 2, String(o.basis.length));
  ok(`${name} 关键宫位非空（祖上宫/父母宫）`, Array.isArray(o.palaces) && o.palaces.length === 2
    && o.palaces[0].palace === '祖上宫' && o.palaces[1].palace === '父母宫', JSON.stringify(o.palaces.map((p) => p.palace)));
  ok(`${name} 出身置信度 ∈ 强/中/弱`, CONF.includes(o.confidence), o.confidence);
  ok(`${name} 出身置信度可复算`, o.confidence === confidenceOfOrigin(originFacts(natal)), o.confidence);
  ok(`${name} 层级阶梯写死`, ORIGIN_LEVELS.every((x) => typeof x.level === 'string' && Number.isFinite(x.min)));
  // 紫微只出现在 ziweiTone 一处，且不加权（无 score/权值字段）
  ok(`${name} 出身紫微只在 ziweiTone`, /^紫微(同向|不同向|未取|未开)/.test(o.ziweiTone), o.ziweiTone);
  ok(`${name} 出身无紫微权重字段`, !('ziweiScore' in o) && !('ziweiWeight' in o));
}

// 目标盘与 v7 §3.5 示例对拍（写死，不留区间）
{
  const o = buildOrigin(charts[1].natal);
  eq('目标盘出身层级＝普通偏下—普通之间', o.level, '普通偏下—普通之间');
  eq('目标盘出身置信度＝中', o.confidence, '中');
  ok('目标盘依据含父母宫无印护持', o.basis.some((b) => /父母宫（月）无印护持/.test(b)), o.basis.join('｜'));
}

// ── 二、学历：区间可复算、考运三 stage、置信度三档 ──────────────
for (const { name, natal } of charts) {
  const e = buildEducation(natal);
  ok(`${name} 学历有区间`, !!e.range, e.range);
  ok(`${name} 学历区间可复算`, e.range === rangeOfEducation(educationFacts(natal)), e.range);
  ok(`${name} 学历依据 ≥2 条`, e.basis.length >= 2, String(e.basis.length));
  ok(`${name} 学历置信度 ∈ 强/中/弱`, CONF.includes(e.confidence), e.confidence);
  ok(`${name} 学历置信度可复算`, e.confidence === confidenceOfEducation(educationFacts(natal)), e.confidence);
  const stages = e.examYears.map((x) => x.stage);
  ok(`${name} 考运三 stage 齐`, ['middle', 'high', 'postgrad'].every((s) => stages.includes(s)), stages.join(','));
  const mid = e.examYears.find((x) => x.stage === 'middle');
  const high = e.examYears.find((x) => x.stage === 'high');
  const birth = natal.input.civil.year;
  ok(`${name} 中考落点＝出生年+15（或顺延一年）`, [birth + 15, birth + 16].includes(mid.year), `${mid.year}`);
  ok(`${name} 高考落点＝出生年+18（或顺延一年）`, [birth + 18, birth + 19].includes(high.year), `${high.year}`);
  ok(`${name} 顺延标记与落点一致`, mid.shifted === (mid.year !== birth + 15) && high.shifted === (high.year !== birth + 18), JSON.stringify([mid.shifted, high.shifted]));
  ok(`${name} 考运 evidence 每 stage ≥3 条`, e.examYears.every((x) => Array.isArray(x.evidence) && x.evidence.length >= 3));
  const pg = e.examYears.find((x) => x.stage === 'postgrad');
  eq(`${name} postgrad 起点＝出生年+22`, pg.from, birth + 22);
  eq(`${name} postgrad 终点＝出生年+25`, pg.to, birth + 25);
  ok(`${name} 学历紫微只在 ziweiTone`, /^紫微(同向|不同向|未取|未开)/.test(e.ziweiTone), e.ziweiTone);
}

// 目标盘与 v7 §3.5 示例对拍
{
  const e = buildEducation(charts[1].natal);
  eq('目标盘学历区间＝本科—硕士之间', e.range, '本科—硕士之间');
  eq('目标盘学历置信度＝中', e.confidence, '中');
  const mid = e.examYears.find((x) => x.stage === 'middle');
  const high = e.examYears.find((x) => x.stage === 'high');
  eq('目标盘中考查运 2012', mid.year, 2012);
  eq('目标盘高考 2015', high.year, 2015);
}

// ── 三、童年：命中集合可复算、未命中不进 years、background 三项带依据 ──
for (const { name, natal } of charts) {
  const c = screenChildhood(natal);
  const birth = natal.input.civil.year;
  eq(`${name} 童年扫描起点＝出生年`, c.range.from, birth);
  ok(`${name} 童年扫描终点＝中考年（含）`, c.range.to >= birth + 15 && c.range.to <= birth + 16, `${c.range.to}`);
  // rows 本身就是「按区间逐年重算」的结果：命中集合直接从 rows 复算，再与 expanded 对拍
  ok(`${name} 童年 rows 覆盖整个区间`, c.rows.length === c.range.to - c.range.from + 1, `${c.rows.length}`);
  const hitYears = c.rows.filter((r) => r.why.length).map((r) => r.year);
  eq(`${name} 命中集合＝rows 里 why 非空的年`, JSON.stringify(hitYears), JSON.stringify(c.expanded.map((x) => x.year)));
  ok(`${name} 未命中年份不出现（expanded 全在区间内且 why 非空）`,
    c.expanded.every((x) => x.year >= c.range.from && x.year <= c.range.to && x.why.length > 0));
  ok(`${name} 命中条数不为零（否则规则成死判据）`, c.expanded.length > 0, String(c.expanded.length));
  ok(`${name} 命中条数不铺满区间（否则规则恒真）`, c.expanded.length < c.rows.length, `${c.expanded.length}/${c.rows.length}`);
  eq(`${name} hit 与 expanded 一致`, c.hit, c.expanded.length > 0);
  eq(`${name} startYear＝首个命中年（未命中则中考年）`, c.startYear, c.expanded.length ? c.expanded[0].year : c.range.to);
  ok(`${name} background 三项齐`, c.background.length === 3 && ['home', 'parents', 'body'].every((k) => c.background.some((b) => b.key === k)));
  ok(`${name} background 每项带依据`, c.background.every((b) => typeof b.basis === 'string' && b.basis.length > 0), JSON.stringify(c.background.map((b) => b.basis)));
  ok(`${name} 体质项带非诊断标注`, /传统类象，非医学诊断/.test(c.background.find((b) => b.key === 'body').text));
}

// ── 四、紫微计分：公式可复算、0/1/2 三档均出现、开关置 0 ──────────
for (const { name, natal } of charts) {
  const idx = ziweiIndexOf(natal);
  ok(`${name} 紫微索引可用`, idx.ok === true, idx.tone);
  const dist = { 0: 0, 1: 0, 2: 0 };
  let bad = 0;
  for (let y = 2001; y <= 2026; y += 1) {
    const c = yearContext(natal, y, charts.find((x) => x.natal === natal).args);
    for (const r of c.relations) {
      const expect = ziweiScoreOfRelation(r, idx);
      if (r.ziweiScore !== expect) bad += 1;
      // 公式复算：宫位命中（同支）1 + 方位命中（同三合局）1
      const ends = [r.A, r.B];
      let palace = 0; let dir = 0;
      for (const end of ends) {
        const brs = (ZIWEI_PALACE_OF_TEN_GOD[end.tg] || []).map((p) => idx.palaceBranch[p]).filter(Boolean);
        if (brs.includes(end.branch)) palace = 1;
        if (brs.some((b) => SANHE_GROUP[b] === SANHE_GROUP[end.branch])) dir = 1;
      }
      if (expect !== palace + dir) bad += 1;
      if (expect > 2 || expect < 0) bad += 1;
      dist[r.ziweiScore] += 1;
    }
  }
  eq(`${name} 紫微分全部可复算`, bad, 0);
  ok(`${name} 紫微分 0/1/2 均出现`, dist[0] > 0 && dist[1] > 0 && dist[2] > 0, JSON.stringify(dist));
  ok(`${name} 十神映射覆盖全部十神`, Object.keys(ZIWEI_PALACE_OF_TEN_GOD).length === 10
    && Object.values(ZIWEI_PALACE_OF_TEN_GOD).every((v) => Array.isArray(v) && v.length >= 2));
}

// ── 五、紫微关闭/注入失败：置 0、不阻断取象、非关系项只多一个 tone ──
for (const { name, args, natal } of charts) {
  const off = ziweiIndexOf(natal, { ziwei: false });
  ok(`${name} 关紫微→索引 not ok 且 tone=未开`, off.ok === false && off.tone === '紫微未开', off.tone);
  const c = yearContext(natal, 2018, args, { ziwei: false });
  ok(`${name} 关紫微→关系项紫微分全 0`, c.relations.every((r) => r.ziweiScore === 0));
  const oOn = buildOrigin(natal, { ziweiIndex: ziweiIndexOf(natal) });
  const oOff = buildOrigin(natal, { ziweiIndex: off });
  eq(`${name} 非关系项：开关前后层级不变`, oOn.level, oOff.level);
  eq(`${name} 非关系项：开关前后置信度不变`, oOn.confidence, oOff.confidence);
  ok(`${name} 非关系项：开关只多出 tone 的差异`, oOn.ziweiTone !== oOff.ziweiTone && oOff.ziweiTone === '紫微未开', `${oOn.ziweiTone} / ${oOff.ziweiTone}`);
  // 注入失败：紫微算不出来也不能阻断取象
  const failed = ziweiIndexOf(natal, { provider: () => { throw new Error('ziwei down'); } });
  ok(`${name} 注入失败→降级为未取`, failed.ok === false && failed.tone === '紫微未取', failed.tone);
  const card = buildOrigin(natal, { ziweiIndex: failed });
  ok(`${name} 注入失败→画像仍出结果`, !!card.level && card.basis.length >= 2 && card.ziweiTone === '紫微未取');
  const yearsOff = ziweiIndexOf(natal, { ziwei: false });
  ok(`${name} 关紫微→逐年仍出卡`, yearContext(natal, 2018, args, { ziweiIndex: yearsOff }).relations.length > 0);
  // 非关系项（大运主题）：开关前后 theme/rating/keyRelations 不变，只多一个 ziweiTone
  const dOn = buildDayunSections(natal);
  const dOff = (() => {
    const idx = ziweiIndexOf(natal, { ziwei: false });
    return buildDayunSections(natal, { ziweiIndex: idx });
  })();
  ok(`${name} 大运段带 ziweiTone`, dOn.every((s) => typeof s.ziweiTone === 'string' && s.ziweiTone.length > 0), dOn[0].ziweiTone);
  eq(`${name} 大运主题不受紫微影响`, dOn.map((s) => `${s.gz}|${s.theme}|${s.rating}`).join(';'), dOff.map((s) => `${s.gz}|${s.theme}|${s.rating}`).join(';'));
  eq(`${name} 大运关键关系不受紫微影响`, JSON.stringify(dOn.map((s) => s.keyRelations)), JSON.stringify(dOff.map((s) => s.keyRelations)));
}

// ── 六、工具面接线：payload 带 origin/education/childhood；off 零回归 ──
{
  const tools = [];
  apply({ tools: { register: (d) => { tools.push(d); return () => {}; } }, effect: (f) => f() });
  const chart = tools.find((t) => t.name === 'metaphysics_chart');
  const off = await chart.execute({ ...target });
  ok('off 无 bagua', off.bagua === undefined);
  ok('off 无 baguaError', off.baguaError === undefined, String(off.baguaError || ''));
  const full = await chart.execute({ ...target, baguaCard: 'full', baguaYears: '2018-2020' });
  ok('full 无 baguaError', full.baguaError === undefined, String(full.baguaError || ''));
  ok('payload 带 origin', !!full.bagua.origin && !!full.bagua.origin.level);
  ok('payload 带 education', !!full.bagua.education && Array.isArray(full.bagua.education.examYears));
  ok('payload 带 childhood', !!full.bagua.childhood && Array.isArray(full.bagua.childhood.background));
  ok('payload 逐年卡带紫微分', full.bagua.years.items.every((y) => y.blocks.every((b) => Number.isInteger(b.score))));
  // 验收 25 追认：bagua 内紫微只允许 ziweiScore / ziweiTone 两种形态
  const raw = JSON.stringify(full.bagua);
  const ziweiHits = (raw.match(/紫微/g) || []).length;
  const toneCount = (raw.match(/紫微(同向|不同向|未取|未开)/g) || []).length;
  eq('bagua 内紫微字样只来自 ziweiTone', ziweiHits, toneCount);
  ok('bagua 内无宫位表/星曜表', !/"palaceBranch"|"branchPalace"|"palaceStars"/.test(raw));
}

// ── 七、不改判：画像层不触碰旺衰/格局/用神/评级 ───────────────────
for (const { name, args } of charts) {
  const before = compute({ ...args });
  const withBagua = compute({ ...args });
  const o = buildOrigin(withBagua);
  const e = buildEducation(withBagua);
  const c = screenChildhood(withBagua);
  ok(`${name} 画像不改旺衰`, withBagua.strength.level === before.strength.level && withBagua.strength.score === before.strength.score);
  ok(`${name} 画像不改格局`, JSON.stringify(withBagua.frame.geju) === JSON.stringify(before.frame.geju));
  ok(`${name} 画像不改用神`, JSON.stringify(withBagua.frame.yongshen.favor) === JSON.stringify(before.frame.yongshen.favor)
    && JSON.stringify(withBagua.frame.yongshen.avoid) === JSON.stringify(before.frame.yongshen.avoid));
  ok(`${name} 画像产出不改变评级`, o && e && c && yearContext(withBagua, 2018, args).rating === yearContext(before, 2018, args).rating);
}

// ── 八、时辰未知：三柱仍可画像（不因缺时柱崩） ────────────────────
{
  const args = { ...target, datetime: '1997-09-19T12:00', hourUnknown: true };
  const n = compute(args);
  const o = buildOrigin(n);
  const e = buildEducation(n);
  ok('时辰未知→出身仍出层级', !!o.level && o.basis.length >= 2);
  ok('时辰未知→学历仍出区间', !!e.range && e.examYears.length >= 2);
  ok('时辰未知→紫微降级为未取', e.ziweiTone === '紫微未取' && o.ziweiTone === '紫微未取', `${o.ziweiTone}/${e.ziweiTone}`);
  eq('时辰未知→紫微分全 0', yearContext(n, 2018, args).relations.every((r) => r.ziweiScore === 0), true);
  ok('时辰未知→画像不崩（童年照出）', screenChildhood(n).background.length === 3);
}

// ── 九、考运顺延判据＝文书象（v7 第 43/125 行原意，D10 收口）──────────
// 原文「用印星/文昌/官印象校验，无象顺延一年」：判据是**象**，不是该年评级。
// 旧实现按「评级 ∈ 忌/大忌」顺延，属自行发挥；此段把它钉死。
{
  // ① hasWenShu：本命象 / 流年象 / 两者皆无
  const noFacts = { yinTou: false, yinGen: false, wenchangMonth: false, guanYinSheng: false };
  const yinCtx = { relations: [{ A: { tg: '偏印' }, B: { tg: '食神' } }] };
  const plainCtx = { relations: [{ A: { tg: '比肩' }, B: { tg: '正财' } }] };
  ok('文书象：本命有文昌即算有象', hasWenShu({ ...noFacts, wenchangMonth: true }, plainCtx));
  ok('文书象：本命印根即算有象', hasWenShu({ ...noFacts, yinGen: true }, plainCtx));
  ok('文书象：流年见印即算有象', hasWenShu(noFacts, yinCtx));
  ok('文书象：本命与流年皆无则无象', !hasWenShu(noFacts, plainCtx));

  // ② 目标盘：2015 流年不见印，但本命文昌在月＋官印相生 → 不得顺延
  //    （否则与 v7 示例「1997 生→高考 2015」直接冲突）
  const tf = educationFacts(charts[1].natal);
  const t2015 = yearContext(charts[1].natal, 2015, target);
  ok('目标盘 2015 流年确实无印（对照组）',
    !(t2015.relations || []).some((x) => x.A.tg === '正印' || x.A.tg === '偏印' || x.B.tg === '正印' || x.B.tg === '偏印'));
  ok('目标盘本命有文书象，故 2015 不延', hasWenShu(tf, t2015));
  eq('目标盘高考仍落 2015', buildEducation(charts[1].natal).examYears.find((x) => x.stage === 'high').year, 2015);

  // ③ 判据分岔的实锤盘：1992-03-15 中考原落点 2007 **评级大吉**但无文书象，2008 见印
  //    旧判据（评级）给 2007，方案（象）给 2008 —— 这条断言专防「退回按评级判」
  const a92 = { system: 'bazi', datetime: '1992-03-15T10:00', gender: 'male', address: '北京' };
  const n92 = compute(a92);
  const f92 = educationFacts(n92);
  const c07 = yearContext(n92, 2007, a92);
  const c08 = yearContext(n92, 2008, a92);
  ok('分岔盘 2007 评级不属忌（旧判据不会延）', !['忌', '大忌'].includes(c07.rating), c07.rating);
  ok('分岔盘 2007 无文书象', !hasWenShu(f92, c07));
  ok('分岔盘 2008 有文书象', hasWenShu(f92, c08));
  const e92 = buildEducation(n92).examYears.find((x) => x.stage === 'middle');
  eq('分岔盘中考按象顺延到 2008', e92.year, 2008);
  eq('分岔盘记录原落点 2007', e92.originalYear, 2007);
  ok('分岔盘记 shifted', e92.shifted === true);
  ok('顺延文案写「无文书象」', e92.evidence.some((s) => s.includes('无文书象')), JSON.stringify(e92.evidence));

  // ④ 只顺延一年，不顺延到底：两年皆无象时保持原落点
  const e90 = buildEducation(charts[0].natal).examYears.find((x) => x.stage === 'high');
  eq('两年皆无象 → 保持原落点 2008', e90.year, 2008);
  eq('两年皆无象 → shifted 为 false', e90.shifted, false);
}

// ── 九、v10 事业线：逐年 进/守/退＋关键关系（边界写死） ──────────────
{
  const tools = [];
  apply({ tools: { register: (d) => { tools.push(d); return () => {}; } }, effect: (f) => f() });
  const chart = tools.find((t) => t.name === 'metaphysics_chart');
  const args = { ...target, baguaCard: 'lite', baguaYears: 'past' };
  const r = await chart.execute(args);
  const cl = r.bagua && r.bagua.careerLine;
  ok('事业线存在', !!cl && Array.isArray(cl.rows), String(!!cl));
  eq('事业线行数＝年数', cl.rows.length, r.bagua.years.items.length);
  ok('进/守/退 只有三值', cl.rows.every((x) => ['进', '守', '退'].includes(x.motion)), JSON.stringify([...new Set(cl.rows.map((x) => x.motion))]));
  // 口径可复算：大吉/吉＝进，平＝守，忌/大忌＝退
  ok('进/守/退 与评级同源', cl.rows.every((x) => x.motion === (['大吉', '吉'].includes(x.rating) ? '进' : (['忌', '大忌'].includes(x.rating) ? '退' : '守'))));
  // 关键关系必须来自当年 P0（不许现编）
  for (const row of cl.rows) {
    const year = r.bagua.years.items.find((y) => y.year === row.year);
    const p0Texts = new Set((year.p0Relations || []));
    ok(`事业线 ${row.year} 关键关系取自 P0`, row.keyRelations.every((t) => p0Texts.has(t)), JSON.stringify(row.keyRelations));
    ok(`事业线 ${row.year} 关键关系 ≤2`, row.keyRelations.length <= 2);
  }
  ok('事业线写明边界（不报公司/职位）', /不报公司、职位与雇主/.test(cl.note), cl.note);
  ok('当前年有值', !!cl.current && typeof cl.current.year === 'number', JSON.stringify(cl.current));
  // 文本层可见，且带边界句
  const t = chart.output.render(args, r).map((x) => x.text).join('\n');
  const line = t.split('\n').find((l) => l.includes('【事业线】')) || '';
  ok('文本出【事业线】', !!line, '');
  ok('文本带 进/守/退 与边界', /进|退|守/.test(line) && /不报公司、职位与雇主/.test(line), line.slice(0, 80));
}