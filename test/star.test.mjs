// 0.90.6：星座从「固定日期区间表」改成按真实太阳视黄经取宫。
//
// 这份测试盯四件事：
// ① 换宫时刻必须与十二中气同刻（星座边界＝黄经每 30°，与节气共用同一套算法）；
// ② 与外部公布的二分二至时刻对拍（维基/NASA APOD 的 UTC 时刻，允许 2 分钟）；
// ③ 每个边界的「前一分钟 / 后一分钟」各判一次，落错一边就是整类用户被判错星座；
// ④ 没给出生时刻时不许硬给确定答案——跨宫那天要如实标两种可能。
// 另外守住旧病不复发：源码里不许再出现固定日期区间表（range: [m1, d1, m2, d2]）。
import fs from 'node:fs';
import path from 'node:path';
import { compute } from '../engine/index.js';
import { ok, eq } from './_harness.mjs';
import { SIGNS, buildStar, sunLongitudeAt, signIndexOf } from '../engine/star.js';
import { termInstantJd, jdToParts } from '../engine/calendar.js';

// 星座下标 i 的换宫点对应哪个节气（0 = 小寒 285°，中气在奇数位）
// λ = 0 春分 → 5、30 谷雨 → 7 …… 300 大寒 → 1、330 雨水 → 3
const TERM_OF_SIGN = [5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 1, 3];

// ── 一、表结构 ────────────────────────────────────────────────
{
  eq('12 星座', SIGNS.length, 12);
  eq('顺序即黄经顺序（白羊起）', SIGNS.map((s) => s.name).join(''), '白羊座金牛座双子座巨蟹座狮子座处女座天秤座天蝎座射手座摩羯座水瓶座双鱼座');
  // 每条都得有四要素，否则卡面会印出「undefined」
  const missing = SIGNS.filter((s) => !s.name || !s.element || !s.planet || !s.keywords || !s.compatible || !s.text);
  eq('每条星座都有名称/元素/守护星/关键词/契合/基调', missing.map((s) => s.name).join(','), '');
  ok('基调各不相同（12 条不重复）', new Set(SIGNS.map((s) => s.text)).size === 12);
  // 星级序列必须是 12 个不同名字，否则「合得来」会指向自己
  eq('星座名唯一', new Set(SIGNS.map((s) => s.name)).size, 12);
}

// ── 二、源码守卫：不许把日期区间表写回来 ──────────────────────
{
  const src = fs.readFileSync(path.join(process.cwd(), 'engine/star.js'), 'utf8');
  ok('源码里没有固定日期区间表（range: [月, 日, 月, 日]）', !/range:\s*\[\s*\d+\s*,\s*\d+\s*,\s*\d+\s*,\s*\d+\s*\]/.test(src));
  ok('源码里没有 signOfDate 那种按日期查表的出口', !/signOfDate/.test(src));
  ok('源码里没有裸的 +15 / +16 天数偏移', !/birth\s*\+\s*1[56]/.test(src));
}

// ── 三、换宫时刻＝十二中气时刻 ────────────────────────────────
{
  let worstMin = 0;
  let worstAt = '';
  for (let s = 0; s < 12; s++) {
    const term = termInstantJd(2026, TERM_OF_SIGN[s]);
    const lon = sunLongitudeAt(term);
    // 中气那一刻的太阳黄经必须正好落在宫界（s*30）上，差值折成时间才是「同刻」
    const off = ((lon - s * 30) % 360 + 540) % 360 - 180;
    const minutes = (Math.abs(off) / 0.98564736) * 1440;
    if (minutes > worstMin) { worstMin = minutes; worstAt = SIGNS[s].name; }
  }
  ok(`12 个换宫点都落在中气时刻上（最大偏差 ${worstMin.toFixed(3)} 分钟）`, worstMin < 1, worstAt);
}

// ── 四、与外部公布的二分二至时刻对拍 ──────────────────────────
// 来源：2026 年二分二至 UTC 时刻（维基 March/September equinox 年表；NASA APOD 2026-03-20 同值）
// 2026-03-20 14:46 / 2026-06-21 08:25 / 2026-09-23 00:06 / 2026-12-21 20:50
// 取换宫日 +3 天中午的盘读 ingress.start，避开「当天还没换」的歧义。
{
  const FIX = [
    ['白羊座', 2026, 3, 25, 3, 20, 22, 46],
    ['巨蟹座', 2026, 6, 25, 6, 21, 16, 25],
    ['天秤座', 2026, 9, 28, 9, 23, 8, 6],
    ['摩羯座', 2026, 12, 28, 12, 22, 4, 50],
  ];
  for (const [name, y, m, d, bm, bd, bh, bmin] of FIX) {
    const r = buildStar({ year: y, month: m, day: d, hour: 12, minute: 0 });
    eq(`${name} 在换宫后第三天判为本座`, r.sign.name, name);
    const [sd, st] = r.sign.ingress.start.split(' ');
    const [sy, sm, sday] = sd.split('-').map(Number);
    const [sh, smin] = st.split(':').map(Number);
    // 引擎报的是北京时：换回 UTC 分钟再与公布值比
    const got = Date.UTC(sy, sm - 1, sday, sh - 8, smin) / 60000;
    const want = Date.UTC(y, bm - 1, bd, bh - 8, bmin) / 60000;
    const diff = Math.abs(got - want);
    ok(`${name}换宫与公布值差 ${diff} 分钟（公布 ${bm}/${bd} ${bh}:${String(bmin).padStart(2, '0')} 北京时，引擎 ${r.sign.ingress.start}）`, diff <= 2, r.sign.ingress.start);
  }
}

// ── 五、边界前后各判一次：12 个边界、24 个样本 ────────────────
{
  const bad = [];
  for (let s = 0; s < 12; s++) {
    const term = termInstantJd(2026, TERM_OF_SIGN[s]);
    const p = jdToParts(term);
    // 换宫前一分钟 → 前一座；后一分钟 → 本座
    const before = buildStar({ year: p.year, month: p.month, day: p.day, hour: p.hour, minute: p.minute === 0 ? 0 : p.minute - 1 });
    const after = buildStar({ year: p.year, month: p.month, day: p.day, hour: p.hour, minute: p.minute + 1 > 59 ? 59 : p.minute + 1 });
    // 边界落在整分上时「前一分钟」要退到上一分钟的判定，用黄经直接核更稳
    const lonBefore = sunLongitudeAt(term - 1 / 1440);
    const lonAfter = sunLongitudeAt(term + 1 / 1440);
    if (signIndexOf(lonBefore) !== (s + 11) % 12) bad.push(`${SIGNS[s].name} 前一分钟黄经判错`);
    if (signIndexOf(lonAfter) !== s) bad.push(`${SIGNS[s].name} 后一分钟黄经判错`);
    // 落盘到分钟的判定：分不为 0 时，前一分钟必须是前一座
    if (p.minute > 0 && before.sign.name !== SIGNS[(s + 11) % 12].name) bad.push(`${SIGNS[s].name} 前一分钟整点判定错（得 ${before.sign.name}）`);
    if (after.sign.name !== SIGNS[s].name) bad.push(`${SIGNS[s].name} 后一分钟整点判定错（得 ${after.sign.name}）`);
  }
  eq('12 个边界前后各判一次，全部落在正确一侧', bad.join('；'), '');
}

// ── 六、旧表错在哪：这几个日子旧口径会判成相邻星座 ────────────
{
  // 2026 年真值（北京时）：天蝎 10/23 17:37、射手 11/22 15:23、巨蟹 6/21 16:24
  const cases = [
    [10, 23, 18, '天蝎座'], // 旧表 10/24 起 → 会判成天秤
    [11, 22, 16, '射手座'], // 旧表 11/23 起 → 会判成天蝎
    [6, 21, 18, '巨蟹座'],  // 旧表 6/22 起 → 会判成双子
    [8, 23, 12, '处女座'],  // 旧表 8/23 起，但真值 10:18 才换 → 中午已是处女
    [3, 20, 23, '白羊座'],  // 旧表 3/21 起 → 会判成双鱼
  ];
  const wrong = cases.filter(([m, d, h, want]) => buildStar({ year: 2026, month: m, day: d, hour: h, minute: 0 }).sign.name !== want);
  eq('旧日期表会判错的 5 个日子，现在都判对', wrong.map((x) => `${x[0]}/${x[1]} ${x[2]}时`).join(','), '');
  // 反向：紧贴边界之前必须还是前一座，不能「整天都算新座」
  eq('10/23 17:00 仍是天秤', buildStar({ year: 2026, month: 10, day: 23, hour: 17, minute: 0 }).sign.name, '天秤座');
  eq('11/22 15:00 仍是天蝎', buildStar({ year: 2026, month: 11, day: 22, hour: 15, minute: 0 }).sign.name, '天蝎座');
}

// ── 七、未给时刻：跨宫日标两种可能，非跨宫日不许标 ────────────
{
  const cross = buildStar({ year: 2026, month: 10, day: 23 });
  eq('10/23 未给时刻 → provisional', cross.sign.provisional, true);
  eq('两种可能各是前后一座', cross.sign.alternatives.map((a) => a.name).join('/'), '天秤座/天蝎座');
  eq('两侧时刻一致', new Set(cross.sign.alternatives.map((a) => a.at)).size, 1);
  ok('换宫时刻落在这一天内', String(cross.sign.crossAt).startsWith('2026-10-23'), cross.sign.crossAt);
  eq('未给时刻时 meta.timeKnown=false 且 time 为空', `${cross.meta.timeKnown}/${cross.meta.time}`, 'false/null');

  const plain = buildStar({ year: 2026, month: 10, day: 22 });
  eq('10/22 未给时刻 → 不标 provisional', plain.sign.provisional, false);
  eq('不标时 alternatives 为空', plain.sign.alternatives, null);

  // 双鱼→白羊跨 360° 的那一天：换宫点必须落在当天，不能退回两个月前
  const wrap = buildStar({ year: 2026, month: 3, day: 20 });
  eq('3/20 跨宫两种可能是双鱼/白羊', wrap.sign.alternatives.map((a) => a.name).join('/'), '双鱼座/白羊座');
  ok('跨 360° 时换宫点仍落在当天（不是 2 月）', String(wrap.sign.crossAt).startsWith('2026-03-20'), wrap.sign.crossAt);

  // 只给小时、不给分钟：不能静默代入 :00。10/23 17:37 换宫，所以「17 点」这一小时跨宫
  const hourOnly = buildStar({ year: 2026, month: 10, day: 23, hour: 17 });
  eq('只给「17 点」→ 该小时跨宫，标两种可能', hourOnly.sign.provisional, true);
  eq('只给小时时精度标 hour', hourOnly.meta.precision, 'hour');
  eq('只给小时不算「时刻已知到分钟」', hourOnly.meta.timeKnown, false);
  eq('只给小时时 meta.time 仍写整点', hourOnly.meta.time, '17:00');
  eq('上午 10 点没跨宫 → 不标', buildStar({ year: 2026, month: 10, day: 23, hour: 10 }).sign.provisional, false);
  eq('给到分钟 → 精度 minute', buildStar({ year: 2026, month: 10, day: 23, hour: 17, minute: 40 }).meta.precision, 'minute');
  eq('给到分钟 17:40 → 天蝎', buildStar({ year: 2026, month: 10, day: 23, hour: 17, minute: 40 }).sign.name, '天蝎座');
}

// ── 八、时刻与跨年 ────────────────────────────────────────────
{
  const mo = buildStar({ year: 2026, month: 1, day: 5, hour: 12, minute: 0 });
  eq('1/5 → 摩羯座', mo.sign.name, '摩羯座');
  ok('1 月生的摩羯，区间起点在上一年的 12 月', mo.sign.range.startsWith('12月'), mo.sign.range);
  eq('摩羯的下一宫是水瓶', mo.sign.ingress.to, '水瓶座');
  eq('摩羯的上一宫是射手', mo.sign.ingress.from, '射手座');

  const leap = buildStar({ year: 2024, month: 2, day: 29, hour: 12, minute: 0 });
  eq('闰日 2/29 合法且为双鱼', leap.sign.name, '双鱼座');
  ok('座内度数在 0–30 之间', leap.sign.degree >= 0 && leap.sign.degree < 30, String(leap.sign.degree));
  ok('黄经在 0–360 之间', leap.sign.longitude >= 0 && leap.sign.longitude < 360, String(leap.sign.longitude));
}

// ── 九、一年 365 天：12 座都出现、相邻两天最多跨一宫（不跳宫） ─
{
  const seen = new Set();
  const seq = [];
  const start = Date.UTC(2026, 0, 1);
  for (let i = 0; i < 365; i++) {
    const d = new Date(start + i * 86400000);
    const r = buildStar({ year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate() });
    seen.add(r.sign.name);
    seq.push(SIGNS.indexOf(SIGNS.find((s) => s.name === r.sign.name)));
  }
  eq('一年里 12 个星座都出现', seen.size, 12);
  const jumps = [];
  for (let i = 1; i < seq.length; i++) {
    const step = ((seq[i] - seq[i - 1]) + 12) % 12;
    if (step !== 0 && step !== 1) jumps.push(`${i}:${seq[i - 1]}→${seq[i]}`);
  }
  eq('逐日推进时不会跳过中间的星座', jumps.join(','), '');
  // 每个星座在一年里至少待 29 天（太阳走完一宫约 30 天）
  const cnt = {};
  for (const i of seq) cnt[i] = (cnt[i] || 0) + 1;
  ok('每个星座在一年里都待满 29 天以上', Object.values(cnt).every((n) => n >= 29), JSON.stringify(cnt));
}

// ── 十、星级：同日同结果，且只看日期不看时刻 ──────────────────
{
  const a = buildStar({ year: 2026, month: 7, day: 1, hour: 3, minute: 17 });
  const b = buildStar({ year: 2026, month: 7, day: 1, hour: 21, minute: 42 });
  eq('同一天不同时刻，四维星级完全相同', JSON.stringify(a.daily), JSON.stringify(b.daily));
  eq('星级四维齐全', a.daily.dims.map((d) => d.name).join(','), '事业,感情,财运,健康');
  eq('星级都在 1–5', a.daily.dims.every((d) => d.stars >= 1 && d.stars <= 5), true);
  ok('幸运数字在 1–9', a.daily.luckyNumber >= 1 && a.daily.luckyNumber <= 9, String(a.daily.luckyNumber));
  ok('幸运色非空', !!a.daily.luckyColor, a.daily.luckyColor);
  const other = buildStar({ year: 2026, month: 7, day: 2, hour: 3, minute: 17 });
  ok('换一天星级会变（不是常数）', JSON.stringify(a.daily.dims) !== JSON.stringify(other.daily.dims), '');
}

// ── 十一、参数校验 ────────────────────────────────────────────
{
  const codeOf = (fn) => { try { fn(); return 'no-throw'; } catch (e) { return e.code || 'unknown'; } };
  eq('缺参数报 E_INPUT', codeOf(() => buildStar(null)), 'E_INPUT');
  eq('2/30 报 E_INPUT', codeOf(() => buildStar({ year: 2026, month: 2, day: 30 })), 'E_INPUT');
  eq('13 月报 E_INPUT', codeOf(() => buildStar({ year: 2026, month: 13, day: 1 })), 'E_INPUT');
  eq('hour 25 报 E_INPUT', codeOf(() => buildStar({ year: 2026, month: 5, day: 1, hour: 25 })), 'E_INPUT');
  eq('minute 61 报 E_INPUT', codeOf(() => buildStar({ year: 2026, month: 5, day: 1, hour: 10, minute: 61 })), 'E_INPUT');
  eq('year 越界报 E_INPUT', codeOf(() => buildStar({ year: 1200, month: 5, day: 1 })), 'E_INPUT');
  eq('hour 为 null 是合法的「不知道时刻」', codeOf(() => buildStar({ year: 2026, month: 5, day: 1, hour: null })), 'no-throw');
}

// ── 十二、入口分发：纯日期不当成 00:00，给了时刻才用 ──────────
{
  const noTime = compute({ system: 'star', datetime: '2026-10-23' });
  eq('纯日期入口 → 未知时刻', noTime.meta.timeKnown, false);
  eq('纯日期入口 → 跨宫日标两种可能', noTime.sign.provisional, true);
  ok('摘要里写清「未给时刻」', String(noTime.summary).includes('未给时刻'), String(noTime.summary).slice(0, 60));
  ok('摘要里写出前后两座', String(noTime.summary).includes('此前是天秤座') && String(noTime.summary).includes('此后是天蝎座'));

  const withTime = compute({ system: 'star', datetime: '2026-10-23T18:30' });
  eq('给了时刻 → 精确判为天蝎', withTime.sign.name, '天蝎座');
  eq('给了时刻就不再标两种可能', withTime.sign.provisional, false);
  eq('摘要里带太阳黄经', /太阳黄经 \d+(\.\d+)?°/.test(String(withTime.summary)), true);
  ok('摘要里说明星级是哈希、不是预测', String(withTime.summary).includes('哈希'), '');

  // 同一份输入两次结果必须逐字节一致（分块/缓存/影子盘都靠它）
  eq('两次计算结果一致', JSON.stringify(compute({ system: 'star', datetime: '2026-10-23T18:30' })), JSON.stringify(withTime));
}

// ── 十三、头卡：三行装得下「可核对」的那两项，且不挤掉正文 ────
{
  // facts() 是共享的四体系工具，内部 slice(0,3)——头卡只能有三行。
  // 所以这里既验「太阳/换宫」进得来，也验「契合」没从整个结果里消失（它退到正文）。
  const plain = compute({ system: 'star', datetime: '1990-10-26' });
  const prov = compute({ system: 'star', datetime: '2026-10-23' });
  eq('头卡恰好三行', plain.factHead.facts.length, 3);
  eq('头卡三行的键', plain.factHead.facts.map((f) => f.k).join('/'), '太阳/换宫/今日');
  ok('头卡印出太阳黄经', /黄经 \d+(\.\d+)?°/.test(plain.factHead.facts[0].v), plain.factHead.facts[0].v);
  ok('头卡印出换宫区间', /\d+月\d+日 \d\d:\d\d–\d+月\d+日 \d\d:\d\d/.test(plain.factHead.facts[1].v), plain.factHead.facts[1].v);
  ok('跨宫日三行里头卡写两种可能', plain.factHead.facts.length === 3 && prov.factHead.facts[1].v.includes('此前天秤座、此后天蝎座'), prov.factHead.facts[1].v);
  ok('「契合」没被挤掉，仍在正文里', String(plain.summary).includes('契合：'), '');
  ok('头卡说明里点明星级是哈希', plain.factHead.note.includes('哈希'), plain.factHead.note);
}

// ── 十三、太阳落座基调：12 座各有正文，随盘进摘要 ────────────
{
  const plain = compute({ system: 'star', datetime: '1996-01-19' });
  ok('sign 带 text 基调', typeof plain.sign.text === 'string' && plain.sign.text.length > 10, String(plain.sign.text));
  eq('基调取的是本座那条', plain.sign.text, SIGNS.find((s) => s.name === plain.sign.name).text);
  ok('摘要里印出基调', String(plain.summary).includes(`基调：${SIGNS.find((s) => s.name === plain.sign.name).text}`), String(plain.summary).slice(0, 80));
  // 换一座，基调必须跟着换（不是写死一句）
  const other = compute({ system: 'star', datetime: '2000-07-15' });
  ok('换座基调跟着变', other.sign.text !== plain.sign.text, `${plain.sign.name} / ${other.sign.name}`);
}
