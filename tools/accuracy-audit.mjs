// M0 误差台账：全样本口径审计（样本数以 fixture 为准）。
//
// 只量、不改输出。分两层：
//   层 A（全量可自动）：同一件事在四处各算一遍，把差多少记下来 —— 大运起点、年龄口径、
//                       婚姻窗口、学历基准。这一层的分母＝全部样本盘，不依赖任何外部事实。
//   层 B（外部事实）：要看命中率，需要真实经历。算法在 accuracy-layerb.mjs，
//                       分母为 0 时如实报「还没数据」，不拿预测当事实对拍。
//
// 用法：
//   node tools/accuracy-audit.mjs            # 控制台摘要 + 写 docs/accuracy-audit-0.90.md
//   node tools/accuracy-audit.mjs --json     # 只打 JSON
// 本模块同时导出 auditCase / runAudit，供 test/accuracy.test.mjs 断言，避免测试依赖生成物。

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as Engine from '../engine/index.js';
import { driftReport, ageAtDate, ageAtYear, dayunListOf } from '../engine/timing.js';
import { aggregate as aggregateFacts, scoreCase, normalizeFact } from './accuracy-layerb.mjs';
import { examYearOf, enrollYearOf } from '../engine/bagua-profile.js';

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

/** 层 B 用的窗口年数：与验前事默认窗口一致，太短排名没意义，太长记不清。 */
const LAYERB_PAST_YEARS = 10;

/** 把基准年钉成公开入参 asOf：否则引擎按本机当年排盘，审计日期一跨年就会跟 nowYear 对不上。 */
function asOfOf(nowYear) {
  return `${nowYear}-06-01T12:00`;
}

/** 另算一张「过去十年」的盘，只供层 B 排名；失败就返回空榜，不猜。 */
function layerBOf(c, facts, nowYear) {
  const b = (c && c.birth) || {};
  try {
    const rp = Engine.compute({
      system: 'bazi',
      datetime: b.datetime,
      gender: b.gender,
      place: b.place,
      trueSolar: b.trueSolar !== false,
      lateZi: !!b.lateZi,
      verifyPast: LAYERB_PAST_YEARS,
      asOf: asOfOf(nowYear),
    });
    // 默认盘排的是未来十年，`past.rows` 才是过去十年（verifyPast 那段）。
    return scoreCase((rp.past && rp.past.rows) || [], facts);
  } catch (e) {
    return scoreCase([], []);
  }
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
    asOf: asOfOf(nowYear),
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
      asOf: asOfOf(nowYear),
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
      windows: wins.map((w) => ({ year: num(w.year), score: num(w.score), kind: w.kind, verdict: w.verdict || null, past: !!w.past, conflict: w.conflict || null, critical: !!w.critical, margin: num(w.margin) })),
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

  // ④ 学历基准：0.90.5 起不再用「出生年 +15/+18」的年份锚，改按入学截止日
  //    （8/31 前满 6 周岁）推中考/高考年。要量的因此从「该年跨了几档周岁」
  //    变成「考试那年的 6 月是几周岁」——标准学制下应恒为 15 / 18，不是就该报出来。
  const examOf = (stage) => {
    const y = examYearOf(r, stage);
    if (y === null) return null;
    return { year: y, delta: num(birth.year) === null ? null : y - num(birth.year) };
  };
  const education = {
    enrollYear: enrollYearOf(r),
    middle: examOf('middle'),
    high: examOf('high'),
    birthMonthDay: `${num(birth.month) || '?'}-${num(birth.day) || '?'}`,
  };

  // ⑤ 消融：婚姻阈值 2.0 / 2.5 / 3.0 下的首个未来窗
  const allWins = (marriage && marriage.engine && marriage.engine.windows) || [];
  const ablation = [2.0, 2.5, 3.0].map((thr) => {
    const kept = allWins.filter((w) => !w.past && (w.score === null || w.score >= thr)).map((w) => w.year).sort((a, b) => a - b);
    return { threshold: thr, firstFuture: kept.length ? kept[0] : null, count: kept.length };
  });
  // 首个未来窗是不是「贴线进的」：是就说明那一年换个权重就会跳，别当定论
  const firstFutureWin = (allWins || []).filter((w) => !w.past).sort((a, b) => a.year - b.year)[0] || null;

  // ⑥ 层 B：外部事实（用户在验前事里勾过「准」的年份）
  const facts = (Array.isArray(c.facts) ? c.facts : []).map(normalizeFact).filter(Boolean);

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
    firstFutureWin: firstFutureWin
      ? { year: num(firstFutureWin.year), score: num(firstFutureWin.score), critical: !!firstFutureWin.critical, margin: num(firstFutureWin.margin) }
      : null,
    factsUsed: facts.length,
    // 层 B：拿这张盘**过去十年**的信号排名，对「用户确认发生过的事」。
    // 默认盘只排未来十年（2026 起），所以有事实时才另算一张带 verifyPast 的盘，
    // 不动主链路——婚姻/大运那些口径都建立在默认盘上。
    layerB: facts.length ? layerBOf(c, facts, nowYear) : scoreCase([], []),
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
      return { id: c.id, error: String((e && e.message) || e), input: c.birth, factsUsed: 0, layerB: null };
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
  const layerB = aggregateFacts(ok.map((r) => ({ id: r.id, ...r.layerB })));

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
    layerB,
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
  L.push('### 4. 学历基准：入学截止日推考试年');
  L.push('');
  L.push('0.90.5 起不再用「出生年 + 15 / + 18」的年份锚（与生日无关）。改为按入学截止日推：**8 月 31 日（含）前满 6 周岁**当年入学，之后顺延一年；中考＝入学年 + 9、高考＝入学年 + 12。等价说法：生日在 8/31 前 → 中考在出生年 + 15，之后 → +16；两者高考都比中考晚 3 年。');
  L.push('');
  L.push('（不要把「考试那年的周岁」写成恒 15：中考在 6 月，7–8 月出生的人那天还差一个月，周岁是 14——那是对的，不是算错。）');
  L.push('');
  L.push(mdTable(
    ['盘', '出生月日', '入学年', '中考年', '距出生年', '高考年', '距出生年'],
    rep.education.map((e) => [
      e.id, e.birthMonthDay, e.enrollYear ?? '—',
      e.middle ? e.middle.year : '—', e.middle ? e.middle.delta : '—',
      e.high ? e.high.year : '—', e.high ? e.high.delta : '—',
    ]),
  ));
  L.push('');
  const badExam = rep.education.filter((e) => {
    if (!e.middle || !e.high) return true;
    const okDelta = [15, 16].includes(e.middle.delta) && [18, 19].includes(e.high.delta);
    return !okDelta || e.high.year - e.middle.year !== 3;
  });
  L.push(badExam.length
    ? `**有 ${badExam.length} 盘考试年对不上学制**：${badExam.map((e) => e.id).join('、')}——中考应在出生年 + 15/+16，高考比中考晚 3 年。`
    : `全 ${rep.education.length} 盘都对得上学制：中考在出生年 + 15（8/31 后出生则 +16），高考晚 3 年。旧口径对 9–12 月出生的盘会整整早一年。`);
  L.push('');
  L.push('### 5. 消融：婚姻阈值');
  L.push('');
  L.push('同一批窗口，只改分数门槛，看首个未来窗会不会跳年。跳年说明结论对阈值敏感——这种年份不该当定论给，所以窗口带 `critical`（分数离进窗口线 < 0.5 分），界面标「临界」。');
  L.push('');
  L.push(mdTable(
    ['盘', '阈值 2.0', '阈值 2.5', '阈值 3.0', '跳年', '首个未来窗分数', '临界'],
    rep.ablation.map((a) => {
      const f = a.rows.map((x) => x.firstFuture);
      const uniq = [...new Set(f.filter((x) => x !== null))];
      const w = rep.rows.find((r) => r.id === a.id);
      const ff = (w && w.firstFutureWin) || null;
      return [
        a.id, ...f.map((x) => x ?? '—'), uniq.length > 1 ? `是（${uniq.join(' / ')}）` : '否',
        ff ? ff.score : '—', ff ? (ff.critical ? `是（+${ff.margin}）` : '否') : '—',
      ];
    }),
  ));
  L.push('');
  const critCount = rep.rows.filter((r) => r.firstFutureWin && r.firstFutureWin.critical).length;
  L.push(`首个未来窗标「临界」的盘：**${critCount} / ${rep.rows.filter((r) => r.firstFutureWin).length}**。这些盘的首选年份本来就贴着线，换一套权重就会挪——标出来比装作算准更诚实。`);
  L.push('');
  L.push('## 二、层 B：外部事实命中率');
  L.push('');
  const lb = rep.layerB;
  L.push(`事实条数：**${lb.confirmed.n}**（confirmed，进分母）、${lb.approx.n}（approx，单列）、fixture 里合计 ${rep.factsTotal} 条。`);
  L.push('');
  L.push('口径：把这张盘过去十年的流年按**动象强度**排名（冲 3 / 刑·害·破 2 / 合 1.5 / 吉忌取绝对值），看用户确认发生的那一年排第几。hit@1 = 正好排第一，hit@3 = 进前三，baseline = 1/年数（随机乱猜的期望）。只排「动没动」，不排「好不好」——事实说的是这年有事，不是这年顺。');
  L.push('');
  if (lb.confirmed.n) {
    L.push(mdTable(
      ['盘', '事实', 'hit@1', 'hit@3', '平均排名', '随机基线'],
      lb.cases.filter((c) => c.facts > 0).map((c) => [
        c.id,
        String(c.facts),
        c.hit1 === null ? '—' : `${Math.round(c.hit1 * 100)}%`,
        c.hit3 === null ? '—' : `${Math.round(c.hit3 * 100)}%`,
        c.mrr === null ? '—' : c.mrr.toFixed(2),
        c.baseline === null ? '—' : `${Math.round(c.baseline * 100)}%`,
      ]),
    ));
    L.push('');
    L.push(`合计：hit@1 **${lb.confirmed.hit1 === null ? '—' : `${Math.round(lb.confirmed.hit1 * 100)}%`}**、hit@3 ${lb.confirmed.hit3 === null ? '—' : `${Math.round(lb.confirmed.hit3 * 100)}%`}、MRR ${lb.confirmed.mrr === null ? '—' : lb.confirmed.mrr.toFixed(2)}；随机基线 ${Math.round((lb.baseline || 0) * 100)}%。`);
    L.push('');
    const off = lb.confirmed.signedErrors.filter((x) => x !== null);
    if (off.length) {
      const abs = off.map(Math.abs).sort((a, b) => a - b);
      L.push(`年份偏差（事实年 − 排名第一那年）：中位 ${abs[Math.floor((abs.length - 1) / 2)]} 年，最大 ${abs[abs.length - 1]} 年，共 ${off.length} 条。偏差大不代表盘错，只说明「最动的一年」不一定是「出事的一年」。`);
      L.push('');
    }
  } else {
    L.push('分母为 0：算法已就绪（`tools/accuracy-layerb.mjs`，`test/accuracy-layerb.test.mjs` 用合成盘钉死 hit@1 / hit@3 / MRR 的算法），但 fixtures 里还没有一条真实经历，所以一个命中率都不出——现在出任何数字都是拿预测跟自己比。');
    L.push('');
    L.push('怎么让它出数：在验前事里勾过的年份，用面板或网页版的「导出核对记录」导出 JSON，把每个 case 的 `facts` 贴进 `test/fixtures/accuracy-cases.json` 对应盘；`certainty: confirmed` 才进分母，`approx` 单列，`unverified` 只留档。');
  }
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
  L.push(badExam.length
    ? `3. 学历：${badExam.length} 盘考试年对不上学制（${badExam.map((e) => e.id).join('、')}）。`
    : '3. 学历：按入学截止日（8/31）推考试年后，全部盘的考试年都对得上学制（中考出生年 + 15/+16、高考晚 3 年）——旧口径对 9–12 月出生的盘会早一年，这一版接上了。');
  L.push(lb.confirmed.n
    ? `4. 层 B：${lb.confirmed.n} 条确认事实，hit@1 ${Math.round((lb.confirmed.hit1 || 0) * 100)}%（随机基线 ${Math.round((lb.baseline || 0) * 100)}%）。样本这么少，只能看方向，不能当结论。`
    : '4. 层 B 分母为 0：这一版的台账只能证明「口径统一了」，不能证明「算得准」。命中率算法已就绪，等 `facts` 里出现第一条 confirmed 经历才出数。');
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
    console.log(`层 B：confirmed ${rep.layerB.confirmed.n} 条 / approx ${rep.layerB.approx.n} 条` +
      (rep.layerB.confirmed.n ? `，hit@1 ${Math.round((rep.layerB.confirmed.hit1 || 0) * 100)}%、hit@3 ${Math.round((rep.layerB.confirmed.hit3 || 0) * 100)}%、基线 ${Math.round((rep.layerB.baseline || 0) * 100)}%` : '（分母为 0，不出命中率）'));
    const md = buildMarkdown(rep, cases);
    const out = path.join(ROOT, 'docs', 'accuracy-audit-0.90.md');
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, md, 'utf8');
    console.log('written: ' + out);
  }
}
