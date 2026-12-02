// B3 · 收口 QC 闸（只加不删）——由测试质控按《执行流程开发计划》§7 逐条落地
//
// 本文件是「dsh 每交付一步、QC 立即固化」的闸门集合。已固化的段落：
//   §一 G1 指纹不变量（B3-G1）
//   §四 G2 四柱四卦、§五 G3b 因行、§六 G4 六亲
// 后续段落随交付追加：B3-7 紫微白名单、B3-8 同源、B3-11 开启不改判。
//
// 断言口径一律取「可观察输出」，不绑实现内部函数名，避免重构造成假红。
import fs from 'node:fs';
import { ok, eq } from './_harness.mjs';
import { compute, chartFingerprint } from '../engine/index.js';
import { GAN_GUA, ZHI_GUA, ZHI_WEI } from '../engine/bagua-lexicon.js';
import { causeOf } from '../engine/bagua-card.js';
import { apply } from '../index.js';

const target = JSON.parse(fs.readFileSync('test/fixtures/bagua/target-chart.json', 'utf8')).args;
const baseCharts = JSON.parse(fs.readFileSync('test/fixtures/bagua/baseline-charts.json', 'utf8'));
const CASES = [['target', target], ...baseCharts.map((c) => [c.id, c.args])];

const fp = (args, extra = {}) => {
  const a = { ...args, shadow: true, ...extra };
  const r = compute(a);
  return chartFingerprint(a, { result: r });
};

// ── 黄金值：B0 冻结基线树（无 bagua 指纹逻辑）实测所得 ──────────────
// 这是「off 与旧版 baseId 相同」的唯一硬证据：基线树在同参数下的 baseId。
const GOLDEN_BASEID = {
  target: 'LY-M9CHGZZ',
  A: 'LY-J87SKDN',
  B: 'LY-MVMQK7P',
  C: 'LY-GBXGA6P',
};
const GOLDEN_PAYLOAD = {
  target: '{"asOf":null,"params":{"civil":{"day":19,"hour":8,"minute":0,"month":9,"year":1997},"dst":false,"gender":"male","lateZi":true,"longitude":116.41,"trueSolar":true},"seed":null,"system":"bazi"}',
  A: '{"asOf":null,"params":{"civil":{"day":12,"hour":13,"minute":30,"month":5,"year":1990},"dst":true,"gender":"male","lateZi":true,"longitude":114.51,"trueSolar":true},"seed":null,"system":"bazi"}',
  B: '{"asOf":null,"params":{"civil":{"day":9,"hour":7,"minute":0,"month":9,"year":1988},"dst":true,"gender":"female","lateZi":true,"longitude":104.07,"trueSolar":true},"seed":null,"system":"bazi"}',
  C: '{"asOf":null,"params":{"civil":{"day":17,"hour":null,"minute":null,"month":2,"year":1993},"dst":false,"gender":"male","lateZi":true,"longitude":113.26,"trueSolar":true},"seed":null,"system":"bazi"}',
};

// ── 一、G1：off 与「不传参数」逐字节相同，且与旧版基线的 baseId/payload 一致 ──
for (const [id, args] of CASES) {
  const off = fp(args);            // 不传 baguaCard
  const offExp = fp(args, { baguaCard: 'off' });
  eq(`G1[${id}] off 与未传 baseId 相同`, offExp.baseId, off.baseId);
  eq(`G1[${id}] off 与未传 id 相同`, offExp.id, off.id);
  eq(`G1[${id}] off 与未传 payload 逐字节相同`, offExp.payload, off.payload);
  eq(`G1[${id}] off baseId 与旧版基线相同`, offExp.baseId, GOLDEN_BASEID[id]);
  eq(`G1[${id}] off payload 与旧版基线逐字节相同`, offExp.payload, GOLDEN_PAYLOAD[id]);
  ok(`G1[${id}] payload 不含 bagua`, !/bagua/.test(offExp.payload), offExp.payload);
}

// ── 二、G1：lite ≠ full；topics/window/years 变则 ID 变 ─────────────
{
  const lite = fp(target, { baguaCard: 'lite' });
  const full = fp(target, { baguaCard: 'full' });
  ok('G1 lite baseId ≠ full baseId', lite.baseId !== full.baseId, `${lite.baseId} / ${full.baseId}`);
  ok('G1 lite payload 含 bagua.card=lite', /"card":"lite"/.test(lite.payload), lite.payload);
  ok('G1 full payload 含 bagua.card=full', /"card":"full"/.test(full.payload), full.payload);
  ok('G1 开启后 payload 出现 bagua 五键', /"bagua":\{.*"card".*"topics".*"window"/.test(full.payload), full.payload);

  const liteAgain = fp(target, { baguaCard: 'lite' });
  eq('G1 同参重算 baseId 稳定', liteAgain.baseId, lite.baseId);

  const t1 = fp(target, { baguaCard: 'full', baguaTopics: ['career'] });
  const t2 = fp(target, { baguaCard: 'full', baguaTopics: ['career', 'wealth'] });
  ok('G1 topics 变则 ID 变', full.baseId !== t1.baseId && t1.baseId !== t2.baseId,
    `${full.baseId} / ${t1.baseId} / ${t2.baseId}`);

  // topics 顺序不应改变 ID（baguaPrintOf 内排序）：同一组话题换了顺序还是同一张盘
  const t2rev = fp(target, { baguaCard: 'full', baguaTopics: ['wealth', 'career'] });
  eq('G1 topics 顺序无关', t2rev.baseId, t2.baseId);

  const w1 = fp(target, { baguaCard: 'full', baguaWindow: 1 });
  const w3 = fp(target, { baguaCard: 'full', baguaWindow: 3 });
  ok('G1 window 变则 ID 变', full.baseId !== w1.baseId && w1.baseId !== w3.baseId,
    `${full.baseId} / ${w1.baseId} / ${w3.baseId}`);
  // 默认值等价：不传 window 与传 2 必须是同一张盘（否则缺省语义漂移）
  const w2 = fp(target, { baguaCard: 'full', baguaWindow: 2 });
  eq('G1 window 缺省等价于 2', w2.baseId, full.baseId);

  const y1 = fp(target, { baguaCard: 'full', baguaYears: '2018-2020' });
  const y2 = fp(target, { baguaCard: 'full', baguaYears: 'past' });
  ok('G1 years 变则 ID 变', full.baseId !== y1.baseId && y1.baseId !== y2.baseId,
    `${full.baseId} / ${y1.baseId} / ${y2.baseId}`);
  const yDef = fp(target, { baguaCard: 'full', baguaYears: 'auto' });
  eq('G1 years 缺省等价于 auto', yDef.baseId, full.baseId);

  // version 参与指纹：同一张盘换卦象层版本必须换 ID（跨版本可追）
  ok('G1 version 进 payload 且非空', /"version":"[^"]+"/.test(full.payload), full.payload);
}

// ── 三、G1：卦象层只服务 bazi，紫微盘不受影响 ──────────────────────
{
  const zw = { system: 'ziwei', datetime: '1997-09-19T08:00', gender: 'male', address: '北京' };
  const a = fp(zw);
  const b = fp(zw, { baguaCard: 'full' });
  eq('G1 紫微：传 baguaCard 不改 baseId', b.baseId, a.baseId);
  ok('G1 紫微：payload 不含 bagua', !/bagua/.test(b.payload), b.payload);
  ok('G1 紫微：payload system 仍为 ziwei', /"system":"ziwei"/.test(b.payload), b.payload);
}

// ── 工具面接线（G2/G3b/G4 需要走真实工具入口）──────────────────────
const tools = [];
apply({ tools: { register: (d) => { tools.push(d); return () => {}; } }, effect: (f) => f() });
const chart = tools.find((t) => t.name === 'metaphysics_chart');
const call = (a) => chart.execute(a);
const text = (a, v) => chart.output.render(a, v).map((x) => x.text).join('\n');
// 卦象层文本行带全角缩进（"　【四柱四卦】"），匹配时必须容忍
const linesOf = (t, head) => (t.match(new RegExp(`^[\\s\\u3000]*${head}[^\\n]*$`, 'gm')) || []);

// ── 四、G2 四柱四卦：与 GAN_GUA/ZHI_GUA/ZHI_WEI 逐柱一致 ──────────
{
  const natal = compute(target).pillars;
  for (const level of ['lite', 'full']) {
    const a = { ...target, baguaCard: level };
    const r = await call(a);
    const p = (r.bagua && r.bagua.pillars) || null;
    ok(`G2[${level}] 有 payload.pillars`, !!p);
    if (!p) continue;
    eq(`G2[${level}] 四柱齐全`, Object.keys(p).sort().join(','), ['day', 'hour', 'month', 'year'].join(','));
    for (const k of ['year', 'month', 'day', 'hour']) {
      const x = p[k] || {};
      eq(`G2[${level}] ${k} 干支与本命一致`, x.ganzhi, natal[k] && natal[k].ganzhi);
      eq(`G2[${level}] ${k} 干卦=GAN_GUA[干]`, x.ganGua, GAN_GUA[x.stem]);
      eq(`G2[${level}] ${k} 支卦=ZHI_GUA[支]`, x.zhiGua, ZHI_GUA[x.branch]);
      eq(`G2[${level}] ${k} 位卦=ZHI_WEI[支]`, x.weiGua, ZHI_WEI[x.branch]);
      ok(`G2[${level}] ${k} 十神非空`, typeof x.tenGod === 'string' && x.tenGod.length >= 2, String(x.tenGod));
    }
    const four = linesOf(text(a, r), '【四柱四卦】');
    eq(`G2[${level}] 文本【四柱四卦】恰一行`, four.length, 1);
    ok(`G2[${level}] 该行含四柱`, ['年', '月', '日', '时'].every((c) => (four[0] || '').includes(`${c}${p[`${{ 年: 'year', 月: 'month', 日: 'day', 时: 'hour' }[c]}`].ganzhi}`)),
      four[0] || '');
  }
  // 时辰未知的盘不得凭空补时柱
  const c = CASES.find(([id]) => id === 'C')[1];
  const rc = await call({ ...c, baguaCard: 'lite' });
  const natalC = compute(c).pillars;
  ok('G2 时辰未知：pillars 不给伪造时柱', !natalC.hour
    && !(rc.bagua.pillars && rc.bagua.pillars.hour), JSON.stringify(Object.keys((rc.bagua && rc.bagua.pillars) || {})));
}

// ── 五、G3b 因行：full 出「因｜病药/忌神＋卦德」，无病药写「未取病药」 ──
{
  const aFull = { ...target, baguaCard: 'full' };
  const full = await call(aFull);
  const causeLines = linesOf(text(aFull, full), '【因】');
  eq('G3b full 恰一条因行', causeLines.length, 1);
  const line = causeLines[0] || '';
  const by = full.frame && full.frame.bingyao;
  ok('G3b 因行含病药等级', !!by && line.includes(by.level), `${by && by.level} / ${line}`);
  ok('G3b 因行含病之五行与卦德', !!by && line.includes(by.sick.element) && line.includes('·'), line);
  ok('G3b 因行含药之五行', !!by && line.includes(by.remedy.element), line);
  eq('G3b payload.cause.level 与 frame 同源', full.bagua.cause && full.bagua.cause.level, by && by.level);
  eq('G3b payload.cause.text 以「因｜」起', String(full.bagua.cause && full.bagua.cause.text).slice(0, 2), '因｜');

  const aLite = { ...target, baguaCard: 'lite' };
  const lite = await call(aLite);
  eq('G3b lite 不出因行（避免变长）', linesOf(text(aLite, lite), '【因】').length, 0);
  ok('G3b lite 无 payload.cause', lite.bagua.cause === undefined);

  // 无病药路径：直接喂空 frame，必须写「未取病药」而不是空串/报错
  const empty = causeOf({ frame: { yongshen: { avoid: ['火'] } } });
  eq('G3b 无病药 → level 未取病药', empty.level, '未取病药');
  ok('G3b 无病药 → 文本含「未取病药」', String(empty.text).includes('未取病药'), String(empty.text));
  ok('G3b 无病药 → 仍带忌神', Array.isArray(empty.avoid) && empty.avoid.includes('火'), JSON.stringify(empty.avoid));
}

// ── 六、G4 六亲：只出指定的 1–2 位；越界/非法报 E_INPUT ────────────
{
  const kinOf = (r) => ((r.bagua && r.bagua.kin) || []).map((c) => c.title);
  const one = await call({ ...target, baguaCard: 'full', baguaKin: ['father'] });
  eq('G4 指定 1 位只出 1 位', kinOf(one).join(','), '父亲');
  const two = await call({ ...target, baguaCard: 'full', baguaKin: ['child', 'spouse'] });
  eq('G4 指定 2 位按序出', kinOf(two).join(','), '子女,配偶');
  const none = await call({ ...target, baguaCard: 'full' });
  eq('G4 未指定则不出六亲', kinOf(none).length, 0);

  // 文本：每张六亲卡恰好一行
  const t2 = text({ ...target, baguaCard: 'full', baguaKin: ['child', 'spouse'] }, two);
  const kinLines = (t2.match(/^[\s\u3000]*(父亲|母亲|兄弟|配偶|子女)｜[^\n]*$/gm) || []);
  eq('G4 文本六亲行数＝卡数', kinLines.length, kinOf(two).length);
  ok('G4 六亲行三格齐（事/人/果）', kinLines.every((l) => l.trim().split('｜').length === 4),
    JSON.stringify(kinLines[0] || ''));

  const rejects = [
    [[], '0 位'],
    [['father', 'mother', 'child'], '3 位'],
    [['bogus'], 'bogus'],
    [['father', 'bogus'], 'bogus'],
  ];
  for (const [kin, tag] of rejects) {
    const msg = await call({ ...target, baguaCard: 'full', baguaKin: kin })
      .then(() => 'ACCEPTED').catch((e) => `${e.code || ''} ${e.message || e}`);
    ok(`G4 拒收 ${tag}`, /E_INPUT/.test(msg), msg);
  }
  const notArray = await call({ ...target, baguaCard: 'full', baguaKin: 'father' })
    .then(() => 'ACCEPTED').catch((e) => `${e.code || ''} ${e.message || e}`);
  ok('G4 拒收非数组', /E_INPUT/.test(notArray), notArray);
}

// ── 七、B3-7 紫微白名单：bagua 内只允许 ziweiTone／ziweiScore ────────
{
  const a = { ...target, baguaCard: 'full' };
  const r = await call(a);
  const hits = new Set();
  const walk = (v, path) => {
    if (v === null || typeof v !== 'object') return;
    if (Array.isArray(v)) { v.forEach((x, i) => walk(x, `${path}[${i}]`)); return; }
    for (const [k, val] of Object.entries(v)) {
      if (/ziwei/i.test(k)) hits.add(k);
      walk(val, `${path}.${k}`);
    }
  };
  walk(r.bagua, 'bagua');
  // scoreParts.ziwei 是「紫微分」的落点（B1 起就有），与 ziweiScore 同义；
  // 它作为白名单例外记在附录，断言仍禁止任何宫位表/星曜表键。
  const ALLOW = new Set(['ziweiTone', 'ziweiScore', 'ziweiPending', 'ziwei']);
  const illegal = [...hits].filter((k) => !ALLOW.has(k));
  eq('B3-7 bagua 内紫微键仅白名单', illegal.join(','), '');
  ok('B3-7 紫微键确有取值（非空壳）', hits.has('ziweiTone'), [...hits].join(','));

  // 不得出现宫位表／星曜表：这类结构一定是「数组 + 12 元素」或含宫名/星名的键
  const badKeys = [];
  const walkKey = (v, path) => {
    if (v === null || typeof v !== 'object') return;
    if (Array.isArray(v)) { v.forEach((x, i) => walkKey(x, `${path}[${i}]`)); return; }
    for (const [k, val] of Object.entries(v)) {
      // 只禁紫微专有的宫位表/星曜表；origin.palaces 是八字宫位（B2-1 明令要有 2 个）
      if (/^(stars|palaceTable|starTable|sihua|brightness)$/i.test(k)) badKeys.push(`${path}.${k}`);
      walkKey(val, `${path}.${k}`);
    }
  };
  walkKey(r.bagua, 'bagua');
  eq('B3-7 无宫位表/星曜表', badKeys.join(','), '');

  // 正文：剥掉 ziweiTone 原文后，不得残留紫微专有星名（文昌/文曲在八字里是神煞，不计）
  const t = text(a, r);
  const seg = t.slice(t.indexOf('【卦象层'));
  const tones = [];
  const collect = (ref) => {
    for (const v of Object.values(ref || {})) {
      if (typeof v === 'string' && v.startsWith('紫微')) tones.push(v);
      else if (v && typeof v === 'object') collect(v);
    }
  };
  collect(r.bagua);
  let stripped = seg;
  for (const tone of tones) stripped = stripped.split(tone).join('');
  // 「七杀」在紫微里是星名，在八字里是十神（甲日见庚）。地栏合成会写成「…·七杀·金·乾」，
  // 那是十神槽位、不是紫微泄漏，故先按「·七杀·」这一精确形态剥掉；其余星名一律照禁。
  stripped = stripped.split('·七杀·').join('·□·');
  const ZIWEI_ONLY = ['紫微', '破军', '天机', '太阳', '太阴', '武曲', '天同', '廉贞', '贪狼', '巨门', '天相', '天梁', '七杀', '天府', '左辅', '右弼', '禄存', '天魁', '天钺'];
  const leaked = ZIWEI_ONLY.filter((n) => stripped.includes(n));
  eq('B3-7 正文除 ziweiTone 外无紫微名', leaked.join(','), '');
  // 反向兜底：剥掉的只能是十神槽位，若全文「七杀」出现次数 ≠ 十神槽位次数，说明有第二种语境，必须人工看
  const allQi = (seg.match(/七杀/g) || []).length;
  const slotQi = (seg.match(/·七杀·/g) || []).length;
  eq('B3-7 七杀只以十神槽位出现（无第二种语境）', allQi, slotQi, `全文 ${allQi} / 槽位 ${slotQi}`);
  ok('B3-7 ziweiTone 在 payload 非空', tones.length > 0 && tones.every((x) => x.length > 4), `${tones.length} 条`);
}

// ── 八、B3-8 同源：逐年 dayun 的 4 个共有字段与总述值相等 ────────────
{
  const r = await call({ ...target, baguaCard: 'full' });
  const ds = r.bagua.dayunSections || [];
  const items = (r.bagua.years && r.bagua.years.items) || [];
  ok('B3-8 有大运总述与逐年', ds.length > 0 && items.length > 0, `${ds.length}/${items.length}`);
  const byStep = new Map(ds.map((s) => [s.step, s]));
  eq('B3-8 总述 step 唯一', byStep.size, ds.length);
  let bad = '';
  for (const it of items) {
    const d = it.dayun || {};
    const sec = byStep.get(d.step);
    if (!sec) { bad = `step ${d.step} 无对应总述`; break; }
    for (const k of ['step', 'gz', 'ages', 'rating']) {
      if (JSON.stringify(d[k]) !== JSON.stringify(sec[k])) { bad = `step ${d.step}.${k}: 逐年 ${JSON.stringify(d[k])} ≠ 总述 ${JSON.stringify(sec[k])}`; break; }
    }
    if (bad) break;
  }
  eq('B3-8 逐年 dayun 四字段与总述逐值相等', bad, '');
}

// ── 九、B3-11 开启卦象层不改判 ────────────────────────────────────
{
  const off = await call({ ...target });
  const on = await call({ ...target, baguaCard: 'full' });
  eq('B3-11 strength 不变', JSON.stringify(on.strength), JSON.stringify(off.strength));
  eq('B3-11 frame.geju 不变', JSON.stringify(on.frame.geju), JSON.stringify(off.frame.geju));
  eq('B3-11 frame.yongshen 不变', JSON.stringify(on.frame.yongshen), JSON.stringify(off.frame.yongshen));
  eq('B3-11 summary 不变', JSON.stringify(on.summary), JSON.stringify(off.summary));
  // 评级基线不能取 off 结果（off 根本没有 bagua 段），要取引擎本命大运：同一步必须同评级
  const natalDayun = compute(target).dayun.list;
  const onRated = (on.bagua.dayunSections || []).map((s) => ({ step: s.step, rating: s.rating }));
  const byStepNatal = new Map(natalDayun.map((d) => [d.step, d.luck && d.luck.tier]));
  const ratingDrift = onRated.filter((s) => s.rating !== byStepNatal.get(s.step));
  eq('B3-11 评级（大运）与本命大运一致', JSON.stringify(ratingDrift), '[]');
  ok('B3-11 off 无 bagua', off.bagua === undefined);
}

// ── 十、B3-9 紫微不可用：主流程仍出卡 ─────────────────────────────
{
  // 引擎层：ziwei:false（未开/取不到）时不得抛，全部按 0 分走
  const natal = compute(target);
  const { buildYearCard } = await import('../engine/bagua-year.js');
  const card = buildYearCard(natal, 2018, target, { ziwei: false, window: 2, level: 'lite' });
  ok('B3-9 未开紫微仍出年卡', !!card && Array.isArray(card.blocks) && card.blocks.length > 0,
    JSON.stringify(Object.keys(card || {})));
  const rels = (card.blocks || []).map((b) => b.relation);
  ok('B3-9 未开紫微：紫微分全 0', rels.every((x) => !x.ziweiScore), JSON.stringify(rels.map((x) => x.ziweiScore)));
  // 工具面：off/on 两条路径都不因紫微缺失而报错
  const r = await call({ ...target, baguaCard: 'lite' });
  ok('B3-9 工具面出卡且无 baguaError', !!r.bagua && !r.baguaError, String(r.baguaError || ''));
}
