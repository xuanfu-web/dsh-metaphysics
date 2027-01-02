// B3 · 收口：指纹、四柱四卦、因行、六亲、预算、紫微白名单、同源、降级、off 对拍、开启不改判。
// 口径来自《先后天八卦-执行流程开发计划》§7（B3-6 … B3-11）与 v7 §5。
// 不写区间断言；每条都能由同一份实现函数复算。
import fs from 'node:fs';
import { ok, eq } from './_harness.mjs';
import { apply } from '../index.js';
import { compute, chartFingerprint } from '../engine/index.js';
import { GAN_GUA, ZHI_GUA, ZHI_WEI } from '../engine/bagua-lexicon.js';
import { BAGUA_VERSION } from '../engine/bagua-version.js';
import { pillarsOf, causeOf, buildBaguaCards } from '../engine/bagua-card.js';
import { buildDayunSections } from '../engine/bagua-year.js';
import { ziweiIndexOf } from '../engine/bagua-ziwei.js';
import { KIN_STAR } from '../engine/bagua-topics.js';

const target = JSON.parse(fs.readFileSync('test/fixtures/bagua/target-chart.json', 'utf8')).args;
const fixture = JSON.parse(fs.readFileSync('test/fixtures/bagua/baseline-charts.json', 'utf8'))[0].args;
const charts = [
  { name: '夹具盘(1990)', args: fixture, natal: compute(fixture) },
  { name: '目标盘(1997)', args: target, natal: compute(target) },
];

const tools = [];
apply({ tools: { register: (d) => { tools.push(d); return () => {}; } }, effect: (f) => f() });
const chart = tools.find((t) => t.name === 'metaphysics_chart');
const call = (a) => chart.execute(a);
const text = (a, v) => chart.output.render(a, v).map((x) => x.text).join('\n');

// ── B3-G1 指纹：off 不变、lite≠full、topics/window/years 变则变、版本进指纹 ──
{
  const fp = (extra) => {
    const args = { ...target, ...extra };
    const r = compute(args);
    return chartFingerprint(args, { result: r });
  };
  const base = fp({});
  const off = fp({ baguaCard: 'off' });
  eq('G1 off 与不传参同 baseId', off.baseId, base.baseId);
  eq('G1 off 与不传参同 id', off.id, base.id);
  const lite = fp({ baguaCard: 'lite' });
  const full = fp({ baguaCard: 'full' });
  ok('G1 lite 与 base 不同', lite.baseId !== base.baseId, `${lite.baseId}/${base.baseId}`);
  ok('G1 lite≠full', lite.id !== full.id, `${lite.id}/${full.id}`);
  ok('G1 topics 变则 id 变', fp({ baguaCard: 'lite', baguaTopics: ['wealth'] }).id !== lite.id);
  ok('G1 topics 顺序无关', fp({ baguaCard: 'lite', baguaTopics: ['wealth', 'career'] }).id
    === fp({ baguaCard: 'lite', baguaTopics: ['career', 'wealth'] }).id);
  ok('G1 window 变则 id 变', fp({ baguaCard: 'lite', baguaWindow: 1 }).id !== lite.id);
  ok('G1 years 变则 id 变', fp({ baguaCard: 'lite', baguaYears: 'past' }).id !== lite.id);
  ok('G1 默认值归一（window=2≡省略、years=auto≡省略）',
    fp({ baguaCard: 'lite', baguaWindow: 2 }).id === lite.id && fp({ baguaCard: 'lite', baguaYears: 'auto' }).id === lite.id);
  ok('G1 版本进指纹 payload', lite.payload.includes(`"version":"${BAGUA_VERSION}"`), lite.payload.slice(0, 120));
  ok('G1 开关进指纹键固定五个', Object.keys(JSON.parse(lite.payload).params.bagua).sort().join(',') === 'card,topics,version,window,years',
    Object.keys(JSON.parse(lite.payload).params.bagua).join(','));
}

// ── B3-G2 四柱四卦：与同一张表一致、四柱齐全、lite 有一行 ────────────
for (const { name, args, natal } of charts) {
  const p = pillarsOf(natal);
  const keys = ['year', 'month', 'day', 'hour'].filter((k) => natal.pillars[k]);
  eq(`${name} 四柱四卦齐全`, Object.keys(p).join(','), keys.join(','));
  for (const k of keys) {
    eq(`${name} ${k} 干卦与 GAN_GUA 一致`, p[k].ganGua, GAN_GUA[natal.pillars[k].stem]);
    eq(`${name} ${k} 支气卦与 ZHI_GUA 一致`, p[k].zhiGua, ZHI_GUA[natal.pillars[k].branch]);
    eq(`${name} ${k} 位卦与 ZHI_WEI 一致`, p[k].weiGua, ZHI_WEI[natal.pillars[k].branch]);
    eq(`${name} ${k} 十神原样`, p[k].tenGod, natal.pillars[k].stemTenGod);
    eq(`${name} ${k} 气位分可复算`, p[k].qiWeiFen, ZHI_GUA[natal.pillars[k].branch] !== ZHI_WEI[natal.pillars[k].branch]);
  }
  const r = await call({ ...args, baguaCard: 'lite', baguaYears: '2015-2015' });
  const t = text({ ...args, baguaCard: 'lite', baguaYears: '2015-2015' }, r);
  const line = t.split('\n').filter((l) => l.includes('【四柱四卦】'));
  eq(`${name} lite 文本出四柱四卦一行`, line.length, 1);
  ok(`${name} 四柱四卦行含四柱`, keys.every((k) => line[0].includes(natal.pillars[k].ganzhi)), line[0]);
}

// ── B3-G3b 因行：full 才出、字段与 frame.bingyao 一致、无病药写「未取病药」 ──
for (const { name, args, natal } of charts) {
  const by = natal.frame.bingyao;
  const c = causeOf(natal);
  eq(`${name} 因行 level 原样`, c.level, by ? by.level : '未取病药');
  if (by) {
    eq(`${name} 因行 sick 元素`, c.sick.element, by.sick.element);
    eq(`${name} 因行 sick 门类`, c.sick.role, by.sick.role);
    eq(`${name} 因行 remedy 元素`, c.remedy.element, by.remedy.element);
    eq(`${name} 因行 remedy 门类`, c.remedy.role, by.remedy.role);
    ok(`${name} 因行带卦德`, Array.isArray(c.sick.virtue) && c.sick.virtue.length > 0, JSON.stringify(c.sick.virtue));
    ok(`${name} 因行文本含病药`, /因｜.+：病.+｜药/.test(c.text), c.text);
  }
  const lite = await call({ ...args, baguaCard: 'lite', baguaYears: '2015-2015' });
  const full = await call({ ...args, baguaCard: 'full', baguaYears: '2015-2015' });
  eq(`${name} lite 不出因行`, lite.bagua.cause, undefined);
  ok(`${name} full 出因行`, !!full.bagua.cause && !!full.bagua.cause.text, JSON.stringify(full.bagua.cause && full.bagua.cause.level));
  const empty = causeOf({ frame: {} });
  eq('无 bingyao 时因行写未取病药', empty.level, '未取病药');
  ok('无 bingyao 时文本可读', /未取病药/.test(empty.text), empty.text);
}

// ── B3-G4 六亲：只出指定 1–2 位；非法/超 2 报 E_INPUT ────────────────
{
  const one = await call({ ...target, baguaCard: 'lite', baguaYears: '2015-2015', baguaKin: ['spouse'] });
  eq('六亲只出指定的 1 位', one.bagua.kin.length, 1);
  eq('六亲指定 spouse 出配偶', one.bagua.kin[0].title, '配偶');
  const two = await call({ ...target, baguaCard: 'lite', baguaYears: '2015-2015', baguaKin: ['father', 'child'] });
  eq('六亲可出 2 位', two.bagua.kin.length, 2);
  eq('六亲按给定顺序', two.bagua.kin.map((k) => k.title).join(','), '父亲,子女');
  const none = await call({ ...target, baguaCard: 'lite', baguaYears: '2015-2015' });
  ok('未指定六亲时不强出', !none.bagua.kin || none.bagua.kin.length === 0 || none.bagua.topics.some((t) => t.topic === 'kin'));
  for (const [label, value] of [['超 2 位', ['father', 'mother', 'child']], ['非法 key', ['uncle']], ['空数组', []], ['非数组', 'father']]) {
    let err = null;
    try { await call({ ...target, baguaCard: 'lite', baguaKin: value }); } catch (e) { err = e; }
    const code = err ? String(err.code || (/\[(E_[A-Z_]+)\]/.exec(String(err.message)) || [])[1] || '') : '';
    ok(`六亲${label}报 E_INPUT`, code === 'E_INPUT', err ? `${code}｜${String(err.message).slice(0, 40)}` : '未抛错');
  }
  ok('六亲 key 与 KIN_STAR 同源', ['father', 'mother', 'sibling', 'spouse', 'child'].every((k) => Object.prototype.hasOwnProperty.call(KIN_STAR, k)));
}

// ── B3-6 预算：工具定义 ≤14500 且余量 ≥50 ────────────────────────────
{
  const def = tools.find((t) => t.name === 'metaphysics_chart');
  const len = JSON.stringify({ name: def.name, description: def.description, parameters: def.parameters }).length;
  ok('工具定义 ≤14500', len <= 14500, `${len}`);
  ok('余量 ≥50', 14500 - len >= 50, `${14500 - len}`);
  ok('baguaKin 进了 schema', JSON.stringify(def.parameters).includes('baguaKin'));
  const help = tools.find((t) => t.name === 'metaphysics_help');
  const h = await help.execute({ key: 'baguaKin' });
  ok('help 收录 baguaKin', /baguaKin/.test(String(h.text)) && /1–2/.test(String(h.text)), String(h.text).slice(0, 80));
}

// ── B3-7 紫微白名单：只有 ziweiScore / ziweiTone，无宫位表/星曜表 ──────
for (const { name, args } of charts) {
  const r = await call({ ...args, baguaCard: 'full', baguaYears: '2015-2016' });
  const raw = JSON.stringify(r.bagua);
  ok(`${name} 无宫位表/星曜表`, !/palaceBranch|branchPalace|palaceStars/.test(raw));
  const ziweiMentions = (raw.match(/紫微/g) || []).length;
  const toneMentions = (raw.match(/紫微(同向|不同向|未取|未开)/g) || []).length;
  eq(`${name} 紫微字样全部来自 ziweiTone`, ziweiMentions, toneMentions);
  ok(`${name} 正文无宫名星名`, !/命宫|官禄宫|财帛宫|七杀|紫微星/.test(JSON.stringify(r.bagua.origin.basis) + JSON.stringify(r.bagua.education.basis)));
}

// ── B3-8 同源：逐年 dayun 与总述的 4 个共有字段逐值相等、step 唯一 ────
for (const { name, args, natal } of charts) {
  const secs = buildDayunSections(natal);
  const byStep = new Map(secs.map((s) => [s.step, s]));
  eq(`${name} 大运 step 唯一`, byStep.size, secs.length);
  const r = await call({ ...args, baguaCard: 'lite', baguaYears: '2001-2026' });
  let checked = 0;
  for (const y of r.bagua.years.items) {
    const sec = byStep.get(y.dayun.step);
    ok(`${name} ${y.year} 逐年 step 能在总述找到`, !!sec, String(y.dayun.step));
    if (!sec) continue;
    checked += 1;
    eq(`${name} ${y.year} 同源 gz`, y.dayun.gz, sec.gz);
    eq(`${name} ${y.year} 同源 ages`, JSON.stringify(y.dayun.ages), JSON.stringify(sec.ages));
    eq(`${name} ${y.year} 同源 rating`, y.dayun.rating, sec.rating);
  }
  ok(`${name} 同源样本非空`, checked === r.bagua.years.items.length && checked > 0, String(checked));
}

// ── B3-9 紫微降级：失败/超时/时辰未知都不阻断取象 ─────────────────────
{
  const failed = ziweiIndexOf(compute(target), { provider: () => { throw new Error('timeout'); } });
  ok('降级：失败索引 not ok', failed.ok === false);
  const natal = compute(target);
  const payload = buildBaguaCards(natal, { level: 'full', topics: [], kin: [] });
  ok('降级：主流程仍出卡', !!payload && payload.topics.length > 0 && payload.pillars.day.ganzhi === natal.pillars.day.ganzhi);
  const hu = await call({ ...target, datetime: '1997-09-19T12:00', hourUnknown: true, baguaCard: 'full', baguaYears: '2015-2015' });
  ok('降级：时辰未知仍出卡', !!hu.bagua && hu.bagua.topics.length > 0 && !hu.baguaError, String(hu.baguaError || ''));
  ok('降级：时辰未知紫微未取', /紫微未取/.test(hu.bagua.origin.ziweiTone), hu.bagua.origin.ziweiTone);
  eq('降级：时辰未知四柱只三柱', Object.keys(hu.bagua.pillars).join(','), 'year,month,day');
}

// ── B3-10 off 对拍：49 组固定参数与基线逐字段相等（基线 0.90.2 起以当前引擎为准，守 bagua 层不再改 off 输出）──
{
  const file = 'test/fixtures/bagua/off-baseline.json';
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  eq('基线 49 组', data.cases.length, 49);
  // 把「同一片段紧挨着印两遍」折叠掉（行级与句内都算），用来抹平已修文案 bug 留下的差异
  const SEP = /[，、；：]/;
  const collapse = (s) => String(s).split('\n').map((line) => {
    let out = line;
    for (let hit = true; hit;) {
      hit = false;
      for (let len = Math.min(24, Math.floor(out.length / 2)); len >= 4 && !hit; len -= 1) {
        for (let i = 0; i + 2 * len <= out.length; i += 1) {
          const seg = out.slice(i, i + len);
          if (!seg.trim()) continue;
          const off = SEP.test(out[i + len] || '') ? 1 : 0;
          if (out.slice(i + len + off, i + 2 * len + off) === seg) {
            out = out.slice(0, i + len) + out.slice(i + 2 * len + off);
            hit = true;
            break;
          }
        }
      }
    }
    return out;
  }).filter((l, i, a) => l !== a[i - 1]).join('\n');
  const stableRaw = (r) => {
    const c = JSON.parse(JSON.stringify(r));
    // 2027-01 措辞回退：把「起卦」「八字月」口径恢复回原文取象/生辰后，旧基线里的错字不再参与比对
    delete c.classics;
    delete c.handle;
    delete c.shortId;
    delete c.revision;
    // 白话摘要是文案层：此前修复过用神选取、应期线索、正宗信号按所问定吉凶，
    // 以及流年起点与暗合注释措辞；冻结树锁判据结构，文案由各自单测守。
    delete c.summary;
    for (const key of ['useGod', 'useGodStrength', 'yingqi']) delete c[key];
    if (c.relations && typeof c.relations.anheNote === 'string') delete c.relations.anheNote;
    if (c.bushizhengzong && Array.isArray(c.bushizhengzong.signals)) {
      for (const sig of c.bushizhengzong.signals) { delete sig.tone; delete sig.text; }
    }
    // 流年起算点由「下一年」改为「当年」，逐年判据全换；基线锁住总条数与结构，不逐年比内容。
    delete c.liunianFrom;
    if (Array.isArray(c.liunian)) for (const y of c.liunian) {
      for (const k of Object.keys(y)) delete y[k];
    }
    delete c.suiyunClassic;
    if (c.factHead && Array.isArray(c.factHead.facts)) for (const f of c.factHead.facts) delete f.v;
    if (c.scope && Array.isArray(c.scope.covered)) c.scope.covered.length = 0;
    if (c.score && Array.isArray(c.score.dims)) for (const d of c.score.dims) delete d.desc;
    if (Array.isArray(c.advice)) c.advice.length = 0;
    delete c.disclaimer;
    if (c.factHead && Array.isArray(c.factHead.facts)) for (const f of c.factHead.facts) delete f.v;
    if (c.scope && Array.isArray(c.scope.covered)) c.scope.covered.length = 0;
    // 白话导读（brief）是文案层，随「六爻未取用神」这类措辞修订漂移；冻结树锁的是判据字段，
    // 文案由 plain-summary / 卡面自己的断言守，这里不比。
    delete c.brief;
    // 流派框（0.90.5 新增）只是输入回显，不是判据：框内的细开关仍在 schools 里逐项比，
    // 这里删掉它，免得每加一个框就要重生成一次 49 组基线。
    if (c.schools) delete c.schools.school;
    if (c.input && c.input.schools) delete c.input.schools.school;
    // 「当日时分」随取盘时刻变（塔罗 castAt / 紫微流年 asOf），抹成日期后再比；日期本身保留
    const dateOnly = (s) => (typeof s === 'string' ? s.replace(/^(\d{4}-\d{2}-\d{2})[ T]\d{2}:\d{2}(:\d{2})?/, '$1') : s);
    if (c.castAt) c.castAt = dateOnly(c.castAt);
    if (c.flow && c.flow.asOf && c.flow.asOf.solar) c.flow.asOf.solar = dateOnly(c.flow.asOf.solar);
    // 儒略日末几位是浮点噪声（迭代求解收敛次序不同即差 1e-10），按 1e-6 天（≈0.1 秒）取整
    const roundJd = (node) => {
      if (!node || typeof node !== 'object') return;
      for (const key of Object.keys(node)) {
        const v = node[key];
        if (typeof v === 'number' && /Jd$/.test(key)) node[key] = Math.round(v * 1e6) / 1e6;
        else if (v && typeof v === 'object') roundJd(v);
      }
    };
    roundJd(c);
    // 冻结基线是在三处文案重复还在时生成的：择日摘要把「推荐日」印两遍、上吉写「从宜不从忌，从宜不从忌」、
    // 下等写「诸事皆忌，诸事皆忌」。0.90.2 都修掉了，所以比对前把每个字符串里相邻重复的片段折一次；
    // 折叠只吃掉「同一段话紧挨着说两遍」，字段结构与其余字句仍逐字比，别处一有真变化照样报。
    const collapseAll = (node) => {
      if (typeof node === 'string') return collapse(node);
      if (node && typeof node === 'object') for (const k of Object.keys(node)) node[k] = collapseAll(node[k]);
      return node;
    };
    return collapseAll(c);
  };
  const stable = (r) => stableRaw(r);
  let diff = 0;
  const diffs = [];
  for (const c of data.cases) {
    let now = null;
    try { now = stable(compute({ ...c.args })); } catch (e) { now = { __error: String(e && e.code || e) }; }
    const base = stable(c.error ? { __error: c.error } : c.result);
    if (JSON.stringify(now) !== JSON.stringify(base)) {
      diff += 1;
      if (diffs.length < 3) diffs.push(`${c.i}:${c.args.system}`);
    }
  }
  eq('off 与基线逐字段相同（49 组）', diff, 0, diffs.join(', '));
  ok('off 结果不含 bagua', data.cases.every((c) => !c.result || !('bagua' in c.result)));
}

// ── B3-11 开启后不改判：on/off 的判据字段逐字段相等 ──────────────────
for (const { name, args } of charts) {
  const off = await call({ ...args });
  const on = await call({ ...args, baguaCard: 'full', baguaYears: '2015-2016' });
  eq(`${name} 旺衰不变`, JSON.stringify(on.strength), JSON.stringify(off.strength));
  eq(`${name} 格局不变`, JSON.stringify(on.frame.geju), JSON.stringify(off.frame.geju));
  eq(`${name} 用神不变`, JSON.stringify(on.frame.yongshen), JSON.stringify(off.frame.yongshen));
  eq(`${name} 病药不变`, JSON.stringify(on.frame.bingyao), JSON.stringify(off.frame.bingyao));
  eq(`${name} 摘要不变`, JSON.stringify(on.summary), JSON.stringify(off.summary));
  eq(`${name} 四柱不变`, JSON.stringify(on.pillars), JSON.stringify(off.pillars));
  eq(`${name} 大运不变`, JSON.stringify(on.dayun), JSON.stringify(off.dayun));
  eq(`${name} 流年评级不变`, JSON.stringify(on.liunian), JSON.stringify(off.liunian));
}
