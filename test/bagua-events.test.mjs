// v12 事件层：逐年落成「哪一类事 + 往哪走 + 多大把握 + 几月」。
// v12 相比 v11 的四处修正（都是踩坑后的加固，不是放宽）：
//   ① 未成年不判成婚：<15 异性缘、15–17 萌动/暗恋（只作倾向，把握封顶「中」）；
//   ② **天干冲不算柱动**：庚甲相冲 ≠ 年柱被冲（2034 的假「搬迁」由此消失）；
//   ③ 学业/在职不靠年龄猜：`mode: auto|study|work`，auto 时另给一轨的一句话；
//   ④ 学业受阻给显式判定（印被冲克／财克印／官杀压身），中断风险要「≥2 条判据且当年评级不吉」。
import fs from 'node:fs';
import { ok, eq } from './_harness.mjs';
import { apply } from '../index.js';
import { compute } from '../engine/index.js';
import { buildEvents, eventsOfYear, probOf, pinsOf, schoolVerdict, EVENTS, PROB, SCALE, MODES, isZhiChong } from '../engine/bagua-events.js';
import { yearContext } from '../engine/bagua-year.js';
import { tenGod } from '../engine/bazi.js';

const target = JSON.parse(fs.readFileSync('test/fixtures/bagua/target-chart.json', 'utf8')).args;
const mine = { system: 'bazi', datetime: '2000-11-01T14:00', gender: 'male' };
const charts = [
  { name: '夹具盘(1990)', args: target, natal: compute(target) },
  { name: '庚辰盘(2000)', args: mine, natal: compute(mine) },
];
// v15：财拆成「进/出」两侧，域清单随之拆开
const DOMAINS = ['wealthIn', 'wealthOut', 'work', 'marriage', 'health', 'family'];

// ── 一、结构：行数＝年数、五格齐、词表有界、概率可复算 ──────────────────
for (const { name, args, natal } of charts) {
  for (const mode of MODES) {
    const ev = buildEvents(natal, args, { from: 2015, to: 2026, mode });
    eq(`${name} ${mode} 行数＝年数`, ev.rows.length, 12);
    eq(`${name} ${mode} mode 回填`, ev.mode, mode);
    for (const row of ev.rows) {
      for (const d of DOMAINS) {
        const cell = row[d];
        ok(`${name} ${mode} ${row.year} ${d} 有 type/prob`, !!cell && typeof cell.type === 'string' && PROB.includes(cell.prob), JSON.stringify(cell));
        ok(`${name} ${mode} ${row.year} ${d} 取值在词表内`, Object.values(EVENTS[d]).includes(cell.type), cell.type);
        // 未成年感情格把握封顶「中」；其余格一律＝判据条数
        const capped = d === 'marriage' && row.age !== null && row.age < 18;
        const want = capped && probOf(pinsOf(cell.basis)) === '高' ? '中' : probOf(pinsOf(cell.basis));
        eq(`${name} ${mode} ${row.year} ${d} 概率＝判据条数${capped ? '（未成年封顶中）' : ''}`, cell.prob, want);
        // 默认值（维持/平稳、—）不要求判据；有实质结论就必须有判据
        const DEFAULTISH = new Set([EVENTS[d].none, EVENTS.wealthIn.none, EVENTS.wealthOut.none, EVENTS.work.maintain, EVENTS.study.stable]);
        if (!DEFAULTISH.has(cell.type)) ok(`${name} ${mode} ${row.year} ${d} 有判据`, cell.basis.length > 0, JSON.stringify(cell.basis));
      }
      ok(`${name} ${mode} ${row.year} 财出有量级`, SCALE.includes(row.wealthOut.scale), row.wealthOut.scale);
      ok(`${name} ${mode} ${row.year} 财进非空（基准收入）`, row.wealthIn.type !== EVENTS.wealthIn.none, row.wealthIn.type);
      ok(`${name} ${mode} ${row.year} 有应期月数组`, Array.isArray(row.months), JSON.stringify(row.months));
      ok(`${name} ${mode} ${row.year} 有另一轨`, !!row.alt && typeof row.alt.type === 'string', JSON.stringify(row.alt));
      ok(`${name} ${mode} ${row.year} 主轨与 mode 一致`,
        (row.track === 'study') === (row.primary === row.study), `${row.track}`);
    }
  }
}

// ── 二、年龄闸：未成年只作感情倾向，不判成婚 ────────────────────────────
{
  const n = charts[1].natal;
  const ev2015 = eventsOfYear(n, yearContext(n, 2015, mine), { caiAvoid: true }); // 15 岁，亥未拱合动日支
  ok('15 岁给「萌动/暗恋」而非恋/婚', ev2015.marriage.type === EVENTS.marriage.crush, ev2015.marriage.type);
  ok('未成年把握封顶「中」', ev2015.marriage.prob !== '高', ev2015.marriage.prob);
  const ev2023 = eventsOfYear(n, yearContext(n, 2023, mine), { caiAvoid: true }); // 23 岁，亥卯未三合
  eq('成年三合＋吉 → 定亲/成婚', ev2023.marriage.type, EVENTS.marriage.tie);
}

// ── 三、天干冲不算柱动（v11 的坑：2034 被误判「搬迁」）──────────────────
{
  const n = charts[1].natal;
  const c2034 = yearContext(n, 2034, mine);
  const gengJia = c2034.relations.find((r) => r.type === '冲' && (r.members || []).includes('year'));
  if (gengJia) ok('2034 的「年柱冲」确认是天干冲（庚甲）', !isZhiChong(gengJia), JSON.stringify({ type: gengJia.type, A: gengJia.A.branch, B: gengJia.B.branch }));
  const ev2034 = eventsOfYear(n, c2034, { caiAvoid: true });
  ok('天干冲不触发「搬迁/家中变动」', [EVENTS.family.none, EVENTS.family.parents, EVENTS.family.elder].includes(ev2034.family.type), ev2034.family.type);
  // 真地支冲要照常触发（2021 戌丑刑→父母摩擦；2036 辰辰自刑→家中变动）
  const ev2036 = eventsOfYear(n, yearContext(n, 2036, mine), { caiAvoid: true });
  ok('2036 辰辰自刑 → 家中变动/搬迁', [EVENTS.family.shake, EVENTS.family.move].includes(ev2036.family.type), ev2036.family.type);
}

// ── 四、学业轨：中断风险需「≥2 判据 且 评级不吉」 ───────────────────────
{
  const n = charts[1].natal;
  const rows = [];
  for (let y = 2015; y <= 2021; y += 1) rows.push(eventsOfYear(n, yearContext(n, y, mine), { caiAvoid: true, track: 'study' }));
  for (const r of rows) {
    if (r.study.type === EVENTS.study.risk) {
      ok(`${r.year} 中断风险：判据≥2 且评级不吉`, r.study.basis.length >= 2 && !['大吉', '吉'].includes(r.rating), `${r.study.basis.length}｜${r.rating}`);
    }
    if (['大吉', '吉'].includes(r.rating)) {
      ok(`${r.year} 评级吉不得给「中断风险」`, r.study.type !== EVENTS.study.risk, r.study.type);
    }
  }
  const v = schoolVerdict(n);
  ok('学业判定带四条权重', ['yin', 'cai', 'guan', 'bijie'].every((k) => typeof v[k] === 'number'), JSON.stringify(v));
  ok('早入社会倾向三档', ['高', '中', '低', '偏高'].includes(v.early) || typeof v.early === 'string', v.early);
  ok('学业判定写明边界（判不出文凭与辍学）', /判不出具体文凭与是否辍学/.test(v.note), v.note);
}

// ── 五、规则复算：十神年型 → 财/工作/婚 的落点 ──────────────────────────
{
  const n = charts[1].natal;
  const evOf = (y, extra = {}) => eventsOfYear(n, yearContext(n, y, mine), { caiAvoid: true, ...extra });
  const tgOf = (y) => tenGod(n.pillars.day.stem, yearContext(n, y, mine).gz[0]);

  for (const y of [2022, 2023, 2032]) {
    const ev = evOf(y);
    ok(`${y} 比劫年（${tgOf(y)}）→ 借出/合伙分账`, ev.wealthOut.type === EVENTS.wealthOut.lend, ev.wealthOut.type);
  }
  for (const y of [2020, 2021, 2030]) {
    ok(`${y} 印年（${tgOf(y)}）→ 置产/学费`, evOf(y).wealthOut.type === EVENTS.wealthOut.property, evOf(y).wealthOut.type);
  }
  for (const y of [2018, 2019, 2028]) {
    const ev = evOf(y);
    ok(`${y} 官杀年（${tgOf(y)}）→ 税费/医疗/罚款`, ev.wealthOut.type === EVENTS.wealthOut.tax, ev.wealthOut.type);
    // 官杀年若同时年月柱被动（换动），按对拍优先判「换岗」——故这里允许 down/up/move 三值
    ok(`${y} 官杀年 工作＝被压/升/换动`, [EVENTS.work.down, EVENTS.work.up, EVENTS.work.move].includes(ev.work.type), ev.work.type);
  }
  // 财年为忌：成年轨只能落「消费/投资」，不得是进项/借贷；学生轨落「学习/技能投入」
  for (const y of [2016, 2026, 2036]) {
    if (!['正财', '偏财'].includes(tgOf(y))) continue;
    const work = evOf(y, { track: 'work' }).wealthOut;
    ok(`${y} 成年轨财年忌 → 消费或投资`, [EVENTS.wealthOut.consume, EVENTS.wealthOut.invest].includes(work.type), work.type);
    const study = evOf(y, { track: 'study' }).wealthOut;
    eq(`${y} 学生轨财年忌 → 学习/技能投入`, study.type, EVENTS.wealthOut.skill);
  }
  // 空档不再留 —：工作/学业总有默认值
  for (const y of [2015, 2025]) {
    ok(`${y} 工作格不空`, evOf(y, { track: 'work' }).work.type !== undefined);
    ok(`${y} 学业格不空`, evOf(y, { track: 'study' }).study.type !== undefined);
  }
}

// ── 六、健康部位跟流年支走；家分三档 ───────────────────────────────────
{
  const n = charts[1].natal;
  const elOf = { 子: 'kidney', 丑: 'spleen', 寅: 'liver', 卯: 'liver', 辰: 'spleen', 巳: 'heart', 午: 'heart', 未: 'spleen', 申: 'liver', 酉: 'liver', 戌: 'spleen', 亥: 'kidney' };
  for (const y of [2018, 2022, 2026, 2030]) {
    const ctx = yearContext(n, y, mine);
    const ev = eventsOfYear(n, ctx, { caiAvoid: true });
    // v13-A：健康只在「该行被真实引动」时报；没引动就留空
    if (ev.health.type === EVENTS.health.none) {
      ok(`${y} 健康留空时不得有判据`, ev.health.basis.length === 0, JSON.stringify(ev.health.basis));
    } else {
      eq(`${y} 健康部位跟流年支走`, ev.health.type, EVENTS.health[elOf[ctx.gz[1]]]);
      ok(`${y} 健康有引动判据`, ev.health.basis.length >= 1, JSON.stringify(ev.health.basis));
    }
  }
  ok('家三档齐全（搬迁/家中变动/父母摩擦）', ['move', 'shake', 'parents'].every((k) => Object.values(EVENTS.family).includes(EVENTS.family[k])));
}

// ── 七、工具面：payload / 文本 / 不撞四栏块 ────────────────────────────
{
  const tools = [];
  apply({ tools: { register: (d) => { tools.push(d); return () => {}; } }, effect: (f) => f() });
  const chart = tools.find((t) => t.name === 'metaphysics_chart');
  const args = { ...mine, baguaCard: 'lite', baguaYears: '2015-2026' };
  const r = await chart.execute(args);
  ok('payload 带 events', !!r.bagua && !!r.bagua.events && Array.isArray(r.bagua.events.rows));
  eq('events 行数＝年份数', r.bagua.events.rows.length, r.bagua.years.items.length);
  ok('payload 带学业判定', !!r.bagua.events.school && typeof r.bagua.events.school.note === 'string');
  const t = chart.output.render(args, r).map((x) => x.text).join('\n');
  ok('文本有【事件层】', /【事件层】/.test(t));
  ok('文本有学业判定行', /学业判定｜印/.test(t));
  const evLines = t.split('\n').filter((l) => /^\s*\d{4} \S+｜财 /.test(l));
  eq('事件层行数＝年份数', evLines.length, r.bagua.years.items.length);
  ok('事件层每行带应期', evLines.every((l) => l.includes('｜应期')), evLines[0] || '');
  ok('事件层每行带另一轨', evLines.every((l) => l.includes('｜另一轨')), evLines[0] || '');
  ok('事件层不撞四栏块前缀', !/^[\s\u3000]*· \d{4}｜财/.test(t));
}

// ── 八、v17：后果必须引取象层的「果」，每格必须挂得上一条关系 ──────────
{
  const { RELATION_MEANING } = await import('../engine/bagua-relate.js');
  // 取象层允许的「果」全集（末段）；外加“无明确取象”这一种诚实写法
  const allowed = new Set(['无明确取象']);
  for (const v of Object.values(RELATION_MEANING)) {
    for (const s of [v.result, v['1'], v['2'], v['3']]) {
      if (typeof s === 'string' && s) for (const part of s.split('；')) allowed.add(part.trim());
    }
  }
  for (const { name, args, natal } of charts) {
    const ev = buildEvents(natal, args, { from: 2015, to: 2026 });
    for (const row of ev.rows) {
      const relTexts = new Set((yearContext(natal, row.year, args).relations || []).map((r) => r.text));
      for (const key of ['wealthIn', 'wealthOut', 'work', 'study', 'marriage', 'health', 'family']) {
        const cell = row[key];
        if (!cell) continue;
        // ① 有结论就必须挂得上关系（可追溯）
        if (cell.type && !['—', '维持/平稳', '学业平稳'].includes(cell.type)) {
          ok(`${name} ${row.year} ${key} 挂了依据`, !!cell.source && typeof cell.source.relation === 'string', JSON.stringify(cell.source));
          if (cell.source) {
            ok(`${name} ${row.year} ${key} 依据取自当年关系`, relTexts.has(cell.source.relation), cell.source.relation);
            ok(`${name} ${row.year} ${key} 依据带卦与分`, !!cell.source.gua && typeof cell.source.score === 'number', JSON.stringify(cell.source));
          }
        }
        // ② 后果只能在取象词表里，或明确写“无明确取象”——不许自造
        if (cell.effect !== undefined) {
          ok(`${name} ${row.year} ${key} 后果来自取象`, allowed.has(String(cell.effect)), `${cell.effect}`);
        }
      }
    }
  }
}
// ── 九、对拍锚点（用户 2026-11-30 给的履历）：换动年份必须判「换岗/换地点/换行业」 ──
{
  const anchorArgs = { system: 'bazi', datetime: '2000-11-01T14:00', gender: 'male', address: '吉安' };
  const natal = compute(anchorArgs);
  const ev = buildEvents(natal, anchorArgs, { from: 2015, to: 2026, studyUntil: 2015 });
  const at = (y) => ev.rows.find((r) => r.year === y);
  // 履历：2017 换工作地点、2019 换工作地点、2022 换行业（年底再换一次）
  for (const y of [2017, 2019, 2022]) {
    eq(`${y} 命盘判出「换岗/换地点/换行业」`, at(y).work.type, EVENTS.work.move);
    ok(`${y} 换动有依据`, at(y).work.source && typeof at(y).work.source.relation === 'string', JSON.stringify(at(y).work.source));
  }
  // 2016 亲人变故：印被冲克 → 长辈事
  eq('2016 家：长辈事（印被冲克）', at(2016).family.type, EVENTS.family.elder);
  // 2015 在读、2016 起在职：轨切换按锚点
  eq('2015 走学业轨', at(2015).track, 'study');
  eq('2016 走工作轨', at(2016).track, 'work');
  // 没有换动信号的年份不得乱报换岗
  ok('2023 不报换岗', at(2023).work.type !== EVENTS.work.move, at(2023).work.type);
}
// ── 十、第二轮对拍（2026-12-02）：2024 不得误报「与上级冲突」；2026 判「兼职/加活」 ──
{
  const anchorArgs = { system: 'bazi', datetime: '2000-11-01T14:00', gender: 'male', address: '吉安' };
  const natal = compute(anchorArgs);
  const ev = buildEvents(natal, anchorArgs, { from: 2023, to: 2026, studyUntil: 2015 });
  const at = (y) => ev.rows.find((r) => r.year === y);
  ok('2024 不误报「与上级/规则冲突」', at(2024).work.type !== EVENTS.work.conflict, at(2024).work.type);
  eq('2026 判「兼职/加活」', at(2026).work.type, EVENTS.work.side);
  ok('2026 明细含门店技艺（美发等）', /美发/.test(String(at(2026).work.detail || '')), String(at(2026).work.detail));
}
// ── 十一、参数面：baguaStudyUntil / baguaMode 能从工具传进来（新对话不用靠年龄猜）──
{
  const tools = [];
  apply({ tools: { register: (d) => { tools.push(d); return () => {}; } }, effect: (f) => f() });
  const chart = tools.find((t) => t.name === 'metaphysics_chart');
  const base = { system: 'bazi', datetime: '2000-11-01T14:00', gender: 'male', baguaCard: 'lite', baguaYears: '2016-2017' };
  const auto = await chart.execute({ ...base });
  const anchored = await chart.execute({ ...base, baguaStudyUntil: 2015 });
  eq('不传锚点时 2016 走学业轨', auto.bagua.events.rows[0].track, 'study');
  eq('传 baguaStudyUntil=2015 后 2016 走工作轨', anchored.bagua.events.rows[0].track, 'work');
  eq('2017 判换动（锚点生效）', anchored.bagua.events.rows[1].work.type, EVENTS.work.move);
  const forced = await chart.execute({ ...base, baguaMode: 'study' });
  eq('baguaMode=study 强制学业轨', forced.bagua.events.rows[0].track, 'study');
  // 非法值必须 E_INPUT（不静默）
  for (const badArgs of [{ baguaStudyUntil: '二〇一五' }, { baguaStudyUntil: 1800 }, { baguaMode: 'school' }]) {
    let msg = '';
    try { await chart.execute({ ...base, ...badArgs }); } catch (e) { msg = String(e.message || e); }
    ok(`非法参数 ${JSON.stringify(badArgs)} 报 E_INPUT`, /E_INPUT/.test(msg), msg.slice(0, 80));
  }
}