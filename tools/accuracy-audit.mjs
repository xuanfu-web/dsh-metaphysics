// M0 误差台账：全样本口径审计（样本数以 fixture 为准）。
//
// 只量、不改输出。分两层：
//   层 A（全量可自动）：同一件事在四处各算一遍，把差多少记下来 —— 大运起点、年龄口径、
//                       婚姻窗口、学历基准。这一层的分母＝全部样本盘，不依赖任何外部事实。
//   层 B（外部事实）：要看命中率，需要真实经历。本仓库的 fixtures 里 facts 全空，
//                       所以这里如实报分母 0，不拿预测当事实对拍。
//
// 用法：
//   node tools/accuracy-audit.mjs            # 控制台摘要 + 写 docs/accuracy-audit-0.90.md
//   node tools/accuracy-audit.mjs --json     # 只打 JSON
// 本模块同时导出 auditCase / runAudit，供 test/accuracy.test.mjs 断言，避免测试依赖生成物。

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as Engine from '../engine/index.js';
import { driftReport, ageAtDate, ageAtYear, dayunListOf, solarAgeSpan } from '../engine/timing.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const FIXTURE = path.join(ROOT, 'test', 'fixtures', 'accuracy-cases.json');
const NOW_YEAR = 2026;

const num = (x) => {
  const n = Number(x);
  return Number.isFinite(n) ? n : null;
};

function plateOf(plates, id) {
  return (plates || []).find((p) => p && p.id === id) || null;
}

/** 紫微全解的 plate 没有 id，只有 no 与标题；按标题语义找关系那一版。 */
function plateByTitle(plates, re) {
  return (plates || []).find((p) => p && p.id === 'marriage')
    || (plates || []).find((p) => p && re.test(String(p.title || '') + String(p.kicker || '')))
    || null;
}

/** 年龄三口径在某一年上的读数。 */
function ageAxes(year, birth) {
  const by = num(birth && birth.year);
  if (by === null) return null;
  const naive = year - by;
  const solar = ageAtDate({ year, month: 1, day: 1 }, birth);
  const zhxu = ageAtYear(year, birth, 'zhxu');
  const solarBirthday = ageAtDate({ year, month: num(birth.month) || 1, day: num(birth.day) || 1 }, birth);
  return {
    year,
    naive,
    solarJan1: solar,
    solarOnBirthday: solarBirthday,
    zhxu,
    naiveMinusSolar: solar === null ? null : naive - solar,
    zhxuMinusNaive: zhxu === null ? null : zhxu - naive,
  };
}

/** 单盘审计。返回结构化数据，报告与测试共用。 */
export function auditCase(c, opts = {}) {
  const nowYear = num(opts.nowYear) || NOW_YEAR;
  const b = c.birth || {};
  const r = Engine.compute({
    system: 'bazi',
    datetime: b.datetime,
    gender: b.gender,
    place: b.place,
    trueSolar: b.trueSolar !== false,
    lateZi: !!b.lateZi,
  });
  const birth = (r.input && r.input.civil) || {};
  const dayun = dayunListOf(r);
  // 传 r.dayun（根对象）而不是裸列表：整月/截断两种起运表达都挂在根上
  const drift = driftReport(r.dayun || dayun, birth);

  // 紫微（可选，失败不影响八字部分）
  let zw = null;
  try {
    zw = Engine.compute({
      system: 'ziwei',
      datetime: b.datetime,
      gender: b.gender,
      place: b.place,
      trueSolar: b.trueSolar !== false,
      lateZi: !!b.lateZi,
    });
  } catch (e) { zw = null; }

  // ① 大运口径
  const dayunRows = drift.rows.map((row, i) => ({
    step: i + 1,
    ganzhi: (dayun[i] && dayun[i].ganzhi) || '',
    fromDateYear: row.fromDateYear,
    startAgeYear: row.startAgeYear,
    delta: row.delta,
    // 天级：整月表达（界面印的「X 岁 Y 个月」）与截断表达（到日）各自差几天
    fromStartAge: row.fromStartAge,
    fromExact: row.fromExact,
    approximated: !!row.approximated,
  }));

  // ② 年龄口径：基准年 + 首步大运年
  const firstStartYear = dayunRows.length ? (dayunRows[0].fromDateYear || dayunRows[0].startAgeYear) : null;
  const ages = [ageAxes(nowYear, birth), firstStartYear ? ageAxes(firstStartYear, birth) : null].filter(Boolean);

  // ③ 婚姻窗口：三处各算两个口径。
  //   signal = 只要触及夫妻宫/配偶星就算（宽）——三处都有，可以直接比
  //   bind   = 明确「落定 / 见家长 / 摆到台面」才算（紧）——只有强信号进
  // 只比 signal 会把「任何合冲」和「真正成事」混在一起，只比 bind 又会因为紫微
  // 逐年铺陈而全空，所以两个口径都出。
  const BIND_RE = /定|见家长|落定|成婚|领证|摆到台面|结婚|明确窗口|被定下来/;
  const BREAK_RE = /断裂|异地|分开|离散|走散/;
  const timelineItems = (plate) => {
    const blocks = (plate && plate.blocks) || [];
    const tl = blocks.find((b) => b && b.t === 'timeline');
    return (tl && tl.items) || [];
  };
  const norm = (items) => (items || []).map((it) => ({
    year: num(it && it.year),
    title: String((it && (it.title || it.text || it.kind)) || ''),
    conf: num(it && it.conf),
    verdict: it && it.verdict ? String(it.verdict) : null,
  })).filter((x) => x.year);
  // 0.90.5 起三处都从 engine/marriage-verdict.js 取同一套词，优先读 verdict；
  // 标题正则只作兜底——以前全靠正则，改一句文案整张表就会漂。
  const verdictOf = (x) => {
    if (x.verdict) return x.verdict;
    if (BREAK_RE.test(x.title)) return 'break';
    if (BIND_RE.test(x.title)) return 'bind';
    return 'signal';
  };
  const firstWhere = (items, pred) => {
    const hit = (items || [])
      .filter((x) => x.year >= nowYear && pred(x))
      .map((x) => x.year)
      .sort((a, b) => a - b);
    return hit.length ? hit[0] : null;
  };

  const marriage = { engine: {}, bazi: {}, ziwei: {} };

  try {
    const m = Engine.buildMarriage(r);
    const wins = (m && m.windows) || [];
    const fut = wins.filter((w) => !w.past && num(w.year))
      .map((w) => ({ year: num(w.year), score: num(w.score), kind: String(w.kind || ''), verdict: w.verdict ? String(w.verdict) : null, conflict: w.conflict ? String(w.conflict) : '' }));
    const firstOf = (arr) => (arr.length ? arr.sort((a, b) => a - b)[0] : null);
    marriage.engine = {
      windows: wins.map((w) => ({ year: num(w.year), score: num(w.score), kind: w.kind, verdict: w.verdict || null, past: !!w.past, conflict: w.conflict || null })),
      signal: firstOf(fut.map((w) => w.year)),
      bind: firstOf(fut.filter((w) => (w.verdict || (w.score !== null && w.score >= 3.5 ? 'bind' : 'signal')) === 'bind').map((w) => w.year)),
      break: firstOf(fut.filter((w) => (w.verdict === 'break') || (!w.verdict && w.conflict)).map((w) => w.year)),
    };
  } catch (e) { marriage.engine.error = String((e && e.message) || e); }

  try {
    const fr = Engine.buildFullRead(r, zw ? { zw } : {});
    const items = norm(timelineItems(plateOf(fr && fr.plates, 'marriage')));
    marriage.bazi = {
      items,
      signal: firstWhere(items, () => true),
      bind: firstWhere(items, (x) => verdictOf(x) === 'bind'),
      break: firstWhere(items, (x) => verdictOf(x) === 'break'),
    };
  } catch (e) { marriage.bazi.error = String((e && e.message) || e); }

  if (zw) {
    try {
      const zfr = Engine.buildZiweiFullRead(zw);
      const plate = plateByTitle(zfr && zfr.plates, /关系|婚姻|伴|UNION|LOVE/i);
      const items = norm(timelineItems(plate));
      marriage.ziwei = {
        items,
        plateTitle: plate ? plate.title : null,
        signal: firstWhere(items, () => true),
        bind: firstWhere(items, (x) => verdictOf(x) === 'bind'),
        break: firstWhere(items, (x) => verdictOf(x) === 'break'),
      };
    } catch (e) { marriage.ziwei.error = String((e && e.message) || e); }
  }

  // ④ 学历基准：bagua-profile 用 birth+15 / birth+18 的**年份**当年龄锚，与生日无关。
  // 年份锚天生带 ±1：同一个「中段」年里，周岁可能是 14 也可能是 15，看生日过没过。
  // 所以这里量的是「该年的周岁跨多宽」，不是「偏了几年」——后者恒为 0，是自我循环的假指标。
  const by = num(birth.year);
  const education = {
    middleBase: by === null ? null : by + 15,
    highBase: by === null ? null : by + 18,
    middleAges: by === null ? null : solarAgeSpan(by + 15, birth),
    highAges: by === null ? null : solarAgeSpan(by + 18, birth),
    birthMonthDay: `${num(birth.month) || '?'}-${num(birth.day) || '?'}`,
  };

  // ⑤ 消融：婚姻阈值 2.0 / 2.5 / 3.0 下的首个未来窗
  const allWins = (marriage && marriage.engine && marriage.engine.windows) || [];
  const ablation = [2.0, 2.5, 3.0].map((thr) => {
    const kept = allWins.filter((w) => !w.past && (w.score === null || w.score >= thr)).map((w) => w.year).sort((a, b) => a - b);
    return { threshold: thr, firstFuture: kept.length ? kept[0] : null, count: kept.length };
  });

  return {
    id: c.id,
    input: { datetime: b.datetime, gender: b.gender, place: b.place, trueSolar: b.trueSolar !== false, lateZi: !!b.lateZi },
    birth,
    pillars: ['year', 'month', 'day', 'hour'].map((k) => (r.pillars && r.pillars[k] ? r.pillars[k].ganzhi : '—')).join(' '),
    dayunMeta: {
      direction: (r.dayun && r.dayun.direction) || '',
      startAge: (r.dayun && r.dayun.startAge) || null,
      jiaoAt: (r.dayun && r.dayun.jiao && r.dayun.jiao.at) || '',
    },
    dayunRows,
    drift: { total: drift.total, shifted: drift.shifted, maxAbs: drift.maxAbs, maxDaysFromStartAge: drift.maxDaysFromStartAge, maxDaysFromExact: drift.maxDaysFromExact },
    ages,
    marriage,
    education,
    ablation,
    factsUsed: Array.isArray(c.facts) ? c.facts.length : 0,
    notes: c.notes || '',
  };
}

/** 全样本汇总。 */
export function runAudit(cases, opts = {}) {
  const nowYear = num(opts.nowYear) || NOW_YEAR;
  const rows = (cases || []).map((c) => {
    try {
      return auditCase(c, { nowYear });
    } catch (e) {
      return { id: c.id, error: String((e && e.message) || e), input: c.birth, factsUsed: 0 };
    }
  });
  const ok = rows.filter((r) => !r.error);

  // 大运偏差分布
  const allDeltas = ok.flatMap((r) => r.dayunRows.map((d) => d.delta || 0));
  const driftHist = {};
  allDeltas.forEach((d) => { driftHist[d] = (driftHist[d] || 0) + 1; });
  const dayDeltas = ok.flatMap((r) => r.dayunRows.map((d) => d.fromStartAge).filter((v) => v !== null));
  const dayHist = {};
  dayDeltas.forEach((d) => { dayHist[d] = (dayHist[d] || 0) + 1; });

  // 婚姻窗口分歧：三处 × 两个口径
  const marriageGap = (a, b) => (a !== null && b !== null ? Math.abs(a - b) : null);
  const marriagePara = ok.map((r) => {
    const m = r.marriage || {};
    const pick = (key, kind) => {
      const side = m[key] || {};
      return side[kind] !== undefined && side[kind] !== null ? side[kind] : null;
    };
    const line = (kind) => {
      const eng = pick('engine', kind);
      const bz = pick('bazi', kind);
      const zw = pick('ziwei', kind);
      const gaps = [marriageGap(eng, bz), marriageGap(eng, zw), marriageGap(bz, zw)].filter((x) => x !== null);
      return {
        engine: eng,
        bazi: bz,
        ziwei: zw,
        maxGap: gaps.length ? Math.max(...gaps) : null,
        agree: gaps.length ? gaps.every((x) => x <= 2) : null,
      };
    };
    return {
      id: r.id,
      signal: line('signal'),
      bind: line('bind'),
      break: { engine: pick('engine', 'break'), bazi: pick('bazi', 'break'), ziwei: pick('ziwei', 'break') },
    };
  });

  const factsTotal = rows.reduce((a, r) => a + (r.factsUsed || 0), 0);

  return {
    generatedFor: nowYear,
    caseCount: rows.length,
    okCount: ok.length,
    errors: rows.filter((r) => r.error).map((r) => `${r.id}: ${r.error}`),
    drift: {
      casesWithShift: ok.filter((r) => r.drift.shifted > 0).length,
      totalSteps: allDeltas.length,
      shiftedSteps: allDeltas.filter((d) => d !== 0).length,
      maxAbs: allDeltas.length ? Math.max(...allDeltas.map(Math.abs)) : 0,
      histogram: driftHist,
      // 天级：整月表达 ≤ 半个月属正常（四舍五入），截断表达 ≤ 数天属正常（1 月按 30 日拆）
      maxDaysFromStartAge: dayDeltas.length ? Math.max(...dayDeltas.map(Math.abs)) : 0,
      maxDaysFromExact: ok.reduce((m, r) => Math.max(m, r.dayunRows.reduce((mm, d) => (d.fromExact === null ? mm : Math.max(mm, Math.abs(d.fromExact))), 0)), 0),
      dayHistogram: dayHist,
    },
    ageAxes: ok.map((r) => ({ id: r.id, ages: r.ages })),
    marriagePara,
    education: ok.map((r) => ({ id: r.id, birth: r.birth, ...r.education })),
    ablation: ok.map((r) => ({ id: r.id, rows: r.ablation })),
    factsTotal,
    rows,
  };
}

// ── 报告 ─────────────────────────────────────────────
function mdTable(head, rows) {
  const line = (cells) => `| ${cells.join(' | ')} |`;
  return [line(head), line(head.map(() => '---')), ...rows.map(line)].join('\n');
}

export function buildMarkdown(rep, cases) {
  const year = new Date().getFullYear(); // allow-clock: 报告落款
  const L = [];
  L.push('# 误差台账 · 0.90 基线');
  L.push('');
  L.push(`生成：${year}　基准年：${rep.generatedFor}　样本：${rep.caseCount} 盘（成功 ${rep.okCount}）`);
  L.push('');
  L.push('这份台账只做两件事：把同一件事在四处各算一遍的差值摆出来，把「有事实可对拍」和「只有口径」分开数。**没有事实的标 unverified，不计入分母。**');
  L.push('');
  L.push(`## 一、层 A：口径一致性（分母 = ${rep.okCount} 盘）`);
  L.push('');
  L.push('### 1. 大运起点：`fromDate` 与 `birth + startAge` 差几天');
  L.push('');
  L.push('按年比会恒差 1——起运月份一过生日，「出生年 + 整年数」就落到前一年，那是月份余数，不是算错。所以这里按天量。0.90.5 起 `startAge` 由交运时刻反推（单一源头），两种表达的理论上限：整月 ≤ 半个月，截断到日 ≤ 数天。');
  L.push('');
  L.push(`- 按年比有偏差的步：${rep.drift.shiftedSteps} / ${rep.drift.totalSteps}（最大 ${rep.drift.maxAbs} 年，属上面说的月份余数）`);
  L.push(`- 按天比：整月表达最大 ${rep.drift.maxDaysFromStartAge} 天，截断表达最大 ${rep.drift.maxDaysFromExact} 天`);
  L.push('');
  const hist = Object.keys(rep.drift.dayHistogram || {}).sort((a, b) => Number(a) - Number(b));
  L.push(mdTable(['整月表达与交运日的差（天）', '步数'], hist.map((k) => [k, rep.drift.dayHistogram[k]])));
  L.push('');
  L.push('### 2. 年龄三口径');
  L.push('');
  L.push('`naive` 是 0.90.4 及以前 `full-read.js` 用的 `y - birthY`（生日没过会多算一岁，所以它不等于周岁）；0.90.5 起全解改走周岁，这一列留着看历史差。`solar` 是周岁，`zhxu` 是虚岁（`trend.js` 在用）。');
  L.push('');
  L.push(mdTable(
    ['盘', '年份', 'naive', '周岁(1/1)', '周岁(生日当天)', '虚岁', 'naive−周岁', '虚岁−naive'],
    rep.rows.filter((r) => !r.error).flatMap((r) => (r.ages || []).map((a) => [
      r.id, a.year, a.naive, a.solarJan1, a.solarOnBirthday, a.zhxu, a.naiveMinusSolar, a.zhxuMinusNaive,
    ])),
  ));
  L.push('');
  L.push('### 3. 婚姻窗口：三处三口径');
  L.push('');
  L.push('`signal` = 只要触及夫妻宫或配偶星就算（宽口径，三处都有值，可以直接比）。`bind` = 明确「落定 / 见家长 / 摆到台面」才算（紧口径）。`break` = 断裂、异地、分开（负向）。三个口径分开看：只比 signal 会把「任何合冲」和「真正成事」混成一件事，只比 bind 又会因为紫微逐年铺陈而全空，不分正负则会把「散」当成「成」。');
  L.push('');
  L.push('三档的词表与阈值只有一处：`engine/marriage-verdict.js`。marriage.js、八字全解、紫微全解都从那里取，改口径只改一个文件；台账读 `verdict` 字段，标题正则只作兜底。');
  L.push('');
  const mRow = (m, kind) => [
    m.id,
    m[kind].engine ?? '—',
    m[kind].bazi ?? '—',
    m[kind].ziwei ?? '—',
    m[kind].maxGap ?? '—',
    m[kind].agree === null ? '无从比' : (m[kind].agree ? '是' : '否'),
  ];
  const mHead = ['盘', 'marriage.js', '八字全解', '紫微全解', '最大差（年）', '≤2 年内一致'];
  L.push('**宽口径 signal（首个未来年）**');
  L.push('');
  L.push(mdTable(mHead, rep.marriagePara.map((m) => mRow(m, 'signal'))));
  L.push('');
  L.push('**紧口径 bind（首个明确落定年）**');
  L.push('');
  L.push(mdTable(mHead, rep.marriagePara.map((m) => mRow(m, 'bind'))));
  L.push('');
  const brk = rep.marriagePara;
  const cnt = (side) => brk.filter((m) => m.break[side] !== null).length;
  L.push(`**负向窗**（断裂 / 异地 / 分开）：八字全解 ${cnt('bazi')} 盘有未来负向窗，marriage.js ${cnt('engine')} 盘有冲突年，紫微 ${cnt('ziwei')} 盘。0.90.5 起三处输出都带 \`verdict\`（成 / 散 / 动），表里按同一套词分列，不再靠标题措辞去猜；紫微这一版的判据只有「宫位被引动」，不判散，所以它那一列恒空——这是判据缺的，不是盘里没有。`);
  L.push('');
  L.push('### 4. 学历基准：年份锚的宽度');
  L.push('');
  L.push('`bagua-profile.js` 用 `birth + 15` / `birth + 18` 的年份当年龄锚，与生日无关。年份锚天生带 ±1：同一年里周岁可能是 14 也可能是 15，看生日过没过。所以这一栏量的是「该年份跨了几档周岁」，不是「偏了几年」——写成偏差恒等于 0，那是自我循环。');
  L.push('');
  L.push(mdTable(
    ['盘', '出生月日', '中段锚点年', '该年周岁区间', '高中锚点年', '该年周岁区间'],
    rep.education.map((e) => [
      e.id, e.birthMonthDay, e.middleBase,
      e.middleAges ? `${e.middleAges[0]}–${e.middleAges[1]}` : '—',
      e.highBase,
      e.highAges ? `${e.highAges[0]}–${e.highAges[1]}` : '—',
    ]),
  ));
  L.push('');
  L.push('### 5. 消融：婚姻阈值');
  L.push('');
  L.push('同一批窗口，只改分数门槛，看首个未来窗会不会跳年。跳年说明结论对阈值敏感，M5 定权重前必须先压这个。');
  L.push('');
  L.push(mdTable(
    ['盘', '阈值 2.0', '阈值 2.5', '阈值 3.0', '跳年'],
    rep.ablation.map((a) => {
      const f = a.rows.map((x) => x.firstFuture);
      const uniq = [...new Set(f.filter((x) => x !== null))];
      return [a.id, ...f.map((x) => x ?? '—'), uniq.length > 1 ? `是（${uniq.join(' / ')}）` : '否'];
    }),
  ));
  L.push('');
  L.push('## 二、层 B：外部事实对拍');
  L.push('');
  L.push(`fixtures 里已填事实：**${rep.factsTotal} 条**。`);
  L.push('');
  L.push('分母为 0，所以 hit@1 / hit@2 / signedError 一律不出数——现在出任何一个数字都是拿预测跟自己比。要出这一层，得往 `test/fixtures/accuracy-cases.json` 的 `facts` 里填真实经历，`certainty` 标 `confirmed` 才算数，`approx` 单列，`unverified` 不计入分母。');
  L.push('');
  L.push('## 三、逐盘明细');
  L.push('');
  rep.rows.forEach((r) => {
    if (r.error) { L.push(`**${r.id}**　排盘失败：${r.error}`); L.push(''); return; }
    const d = r.drift;
    L.push(`**${r.id}**　${r.pillars}　${r.dayunMeta.direction}　起运 ${r.dayunMeta.startAge ? `${r.dayunMeta.startAge.years} 年 ${r.dayunMeta.startAge.months} 月` : '—'}　交运 ${r.dayunMeta.jiaoAt || '—'}`);
    L.push('');
    L.push(`- 大运偏差：按年 ${d.shifted} / ${d.total} 步（最大 ${d.maxAbs} 年）；按天 整月 ${d.maxDaysFromStartAge} 天、截断 ${d.maxDaysFromExact} 天`);
    L.push(`- 婚姻（宽 signal）：引擎 ${r.marriage.engine.signal ?? '—'}　八字全解 ${r.marriage.bazi.signal ?? '—'}　紫微 ${r.marriage.ziwei.signal ?? '—'}`);
    L.push(`- 婚姻（紧 bind）：引擎 ${r.marriage.engine.bind ?? '—'}　八字全解 ${r.marriage.bazi.bind ?? '—'}　紫微 ${r.marriage.ziwei.bind ?? '—'}`);
    if (r.notes) L.push(`- 选题理由：${r.notes}`);
    L.push('');
  });
  L.push('## 四、结论');
  L.push('');
  const worstOf = (kind) => rep.marriagePara
    .filter((m) => m[kind].maxGap !== null)
    .sort((a, b) => b[kind].maxGap - a[kind].maxGap)[0];
  const worstSignal = worstOf('signal');
  const worstBind = worstOf('bind');
  L.push(`1. 大运起点：${rep.drift.totalSteps} 步里 ${rep.drift.shiftedSteps} 步按年比会差 1 年——那是起运月份跨过生日后的固定结果，不是两套算法。按天比，整月表达最多 ${rep.drift.maxDaysFromStartAge} 天、截断表达最多 ${rep.drift.maxDaysFromExact} 天；0.90.5 起 \`startAge\` 由交运时刻反推，只有一个源头。要精确到日，看 \`fromDate\`。`);
  if (worstSignal) L.push(`2. 婚姻宽口径（signal）最大分歧在 ${worstSignal.id}，差 ${worstSignal.signal.maxGap} 年；紧口径（bind）最大分歧在 ${worstBind ? worstBind.id : '—'}${worstBind ? `，差 ${worstBind.bind.maxGap} 年` : ''}。两个口径的差不一样，说明分歧不只在阈值，而在「什么算动婚」这件事本身没定义清楚。`);
  L.push('3. 学历锚点是年份不是年龄：同一个「中段」年里周岁跨 14–15 两档，所以只能说「哪一年」，不能说「几岁那年」。要精确到岁，得把生日带进公式。');
  L.push('4. 层 B 分母为 0：这一版的台账只能证明「口径没统一」，不能证明「算得准」。');
  L.push('');
  L.push('> 本报告由 `tools/accuracy-audit.mjs` 生成，改了 engine 就重跑，不要把数字手抄进来。');
  return L.join('\n') + '\n';
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isMain) {
  const cases = JSON.parse(fs.readFileSync(FIXTURE, 'utf8'));
  const rep = runAudit(cases);
  if (process.argv.includes('--json')) {
    console.log(JSON.stringify(rep, null, 2));
  } else {
    console.log(`样本 ${rep.caseCount} 盘（成功 ${rep.okCount}）　基准年 ${rep.generatedFor}`);
    if (rep.errors.length) rep.errors.forEach((e) => console.log('  ! ' + e));
    console.log(`大运偏差：${rep.drift.shiftedSteps}/${rep.drift.totalSteps} 步，最大 ${rep.drift.maxAbs} 年，涉及 ${rep.drift.casesWithShift} 盘`);
    console.log('婚姻窗口（signal 宽 / bind 紧）：');
    rep.marriagePara.forEach((m) => {
      const s = m.signal; const b = m.bind;
      console.log(`  ${m.id}  signal: eng=${s.engine ?? '—'} bz=${s.bazi ?? '—'} zw=${s.ziwei ?? '—'} gap=${s.maxGap ?? '—'}` +
        `　bind: eng=${b.engine ?? '—'} bz=${b.bazi ?? '—'} zw=${b.ziwei ?? '—'} gap=${b.maxGap ?? '—'}` +
        `　断: eng=${m.break.engine ?? '—'} bz=${m.break.bazi ?? '—'} zw=${m.break.ziwei ?? '—'}`);
    });
    console.log(`层 B 事实条数：${rep.factsTotal}（分母为 0，不出命中率）`);
    const md = buildMarkdown(rep, cases);
    const out = path.join(ROOT, 'docs', 'accuracy-audit-0.90.md');
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, md, 'utf8');
    console.log('written: ' + out);
  }
}
