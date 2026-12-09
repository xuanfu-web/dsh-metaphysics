// 星盘：月亮黄经、月相、上升点与十二宫，以及经纬度输入守卫。
//
// 这套东西能「外部对拍」的只有两处，都用 Meeus《Astronomical Algorithms》的算例钉死：
//   ① 例 47.a：JDE 2448724.5 月球视黄经 = 133.162655°；
//   ② 例 12.a：1987-04-10 0h UT 格林尼治平恒星时 = 197.693195°。
// 其余守内部不变量，而不是拿第二条公式互证（同一个符号错误会被两边一起复制）：
//   · 上升点必须落在地平线上——它的高度角得是 0，这是定义，不是近似；
//   · 等宫制的第 n 宫宫头必须等于上升点 + 30(n−1)；
//   · 月相照亮比例必须由日月黄经差算出（(1−cos ε)/2），不能是另一套独立公式。
// 最后守「输入精度决定能出什么」：只给日期/只给小时不出上升点，缺地点也不出，且经纬度越界要报错。
import { buildAstro } from '../engine/astro.js';
import { moonLongitudeTt, phaseAt } from '../engine/moon.js';
import { gmst, birthAngles, altAz } from '../engine/ascendant.js';
import { compute, renderText } from '../engine/index.js';
import { partsToJd } from '../engine/calendar.js';
import { ok, eq } from './_harness.mjs';

const B = (extra) => buildAstro({ year: 1996, month: 1, day: 19, ...extra });
const GEO = { lon: 117.5, lat: 30.6 };
const throwsCode = (label, fn, code) => {
  try { fn(); ok(label, false, '没有抛错'); } catch (e) { ok(label, e.code === code, `${e.code}｜${String(e.message).slice(0, 80)}`); }
};

// ── ① 外部对拍：Meeus 两个算例 ─────────────────────────────────
{
  const lon = moonLongitudeTt(2448724.5);
  ok('月亮黄经对 Meeus 47.a（133.162655°）', Math.abs(lon - 133.162655) < 0.001, lon.toFixed(5));
  const g = gmst(2446895.5);
  ok('平恒星时对 Meeus 12.a（197.693195°）', Math.abs(g - 197.693195) < 1e-5, g.toFixed(6));
}

// ── ② 上升点几何：必须在地平线上，且在东方 ──────────────────────
{
  const jd = partsToJd({ year: 1996, month: 1, day: 19, hour: 7, minute: 31 });
  const ba = birthAngles(jd, GEO);
  ok('出生角有结果（非极圈、经纬度齐）', !!ba && !ba.unsupported, JSON.stringify(ba && ba.system));
  const az = altAz(ba.asc, ba.lst, GEO.lat, ba.obliquity);
  ok('上升点高度角为 0（定义如此，不是近似值）', Math.abs(az.alt) < 0.01, az.alt.toFixed(4));
  ok('上升点方位在东方（0–180°）', az.az > 0 && az.az < 180, az.az.toFixed(2));
  ok('天顶不与上升点同宫（相差约 90°）', Math.abs(((ba.mc - ba.asc + 540) % 360) - 180) > 45, `asc ${ba.asc} / mc ${ba.mc}`);
}

// ── ③ 等宫制：十二宫、每宫 30°、宫头从上升点起 ──────────────────
{
  const r = B({ hour: 7, minute: 31, geo: GEO });
  const g = r.astro.angles;
  eq('十二宫齐备', g.houses.length, 12);
  const bad = g.houses.filter((h, i) => Math.abs(((h.cusp - g.ascendant.longitude - i * 30 + 720) % 360)) > 0.02);
  ok('第 n 宫宫头 = 上升点 + 30(n−1)', bad.length === 0, bad.slice(0, 2).map((h) => `${h.house}:${h.cusp}`).join(' '));
  eq('月亮落宫与宫头算法一致', r.astro.moon.house, Math.floor(((r.astro.moon.longitude - g.ascendant.longitude + 360) % 360) / 30) + 1);
}

// ── ④ 极圈：如实说明不适用，不给一个数 ──────────────────────────
{
  const r = B({ hour: 7, minute: 31, geo: { lon: 20, lat: 70 } });
  ok('极圈内不出上升点', r.astro.angles === null);
  ok('极圈给的是「不适用」而不是「缺参数」',
    r.astro.missing.some((m) => /极圈|不适用/.test(m.why)), JSON.stringify(r.astro.missing));
}

// ── ⑤ 精度门槛：缺什么就明说缺什么 ──────────────────────────────
{
  const dayOnly = B({});
  ok('只给日期：不出上升点', dayOnly.astro.angles === null);
  ok('只给日期：缺项写「要准确的出生时刻」',
    dayOnly.astro.missing.some((m) => m.what.includes('上升') && m.why.includes('时刻')), JSON.stringify(dayOnly.astro.missing));

  const hourOnly = B({ hour: 7, geo: GEO });
  ok('只给到小时：仍不出上升点（一小时能走几十度）', hourOnly.astro.angles === null);

  const noGeo = B({ hour: 7, minute: 31 });
  ok('给了分钟没给地点：缺项写「要出生地」',
    noGeo.astro.missing.some((m) => m.what.includes('上升') && m.why.includes('出生地')), JSON.stringify(noGeo.astro.missing));
  // 月亮一天走 13°、一座 30°，约四成的日子会跨宫：跨的那天必须标两种可能，
  // 不跨的那天则确实唯一（不能为了保险把「算得出来」的事也说成不确定）。
  const crossDay = B({ year: 2026, month: 1, day: 2 });
  ok('月亮跨宫那天只给日期 → 标两种可能', crossDay.astro.moon.provisional === true,
    JSON.stringify(crossDay.astro.moon.alternatives));
  ok('月亮不跨宫的那天 → 给唯一座，不挂 provisional', dayOnly.astro.moon.provisional === false,
    String(dayOnly.astro.moon.name));
}

// ── ⑥ 月相：照亮比例必须由黄经差算出 ────────────────────────────
{
  const jd = partsToJd({ year: 1996, month: 1, day: 19, hour: 7, minute: 31 });
  const p = phaseAt(jd);
  const want = (1 - Math.cos((p.elongation * Math.PI) / 180)) / 2 * 100;
  ok('照亮比例 = (1−cos 黄经差)/2', Math.abs(p.illumination * 100 - want) < 0.2,
    `${(p.illumination * 100).toFixed(2)}% vs ${want.toFixed(2)}%`);
  ok('照亮比例在 0–1 之间', p.illumination >= 0 && p.illumination <= 1, String(p.illumination));
  ok('黄经差在 0–360 之间', p.elongation >= 0 && p.elongation < 360, String(p.elongation));
}

// ── ⑦ 月亮换宫：只给小时要说「两种可能」并报换宫点 ──────────────
{
  const amb = B({ year: 2026, month: 1, day: 2, hour: 21 });
  ok('2026-01-02 21 时月亮正在换宫', amb.astro.moon.provisional === true, JSON.stringify(amb.astro.moon.alternatives));
  ok('换宫给两座与换宫时刻',
    Array.isArray(amb.astro.moon.alternatives) && amb.astro.moon.alternatives.length === 2
      && /2026-01-02/.test(String(amb.astro.moon.crossAt)), String(amb.astro.moon.crossAt));
  const fixed = B({ year: 2026, month: 1, day: 2, hour: 22, minute: 30 });
  ok('同一晚给到分钟就不再含糊', fixed.astro.moon.provisional === false);
}

// ── ⑧ 经纬度守卫：越界与错类型要在入口报，不许静默出盘 ──────────
{
  throwsCode('经度 200 报 E_RANGE', () => compute({ system: 'star', datetime: '1996-01-19T07:31', geo: { lon: 200, lat: 30 } }), 'E_RANGE');
  throwsCode('纬度 95 报 E_RANGE', () => compute({ system: 'star', datetime: '1996-01-19T07:31', geo: { lon: 117, lat: 95 } }), 'E_RANGE');
  throwsCode('纬度写「北纬30」报 E_RANGE', () => compute({ system: 'star', datetime: '1996-01-19T07:31', latitude: '北纬30' }), 'E_RANGE');
  throwsCode('geo 传字符串报 E_INPUT', () => compute({ system: 'star', datetime: '1996-01-19T07:31', geo: '117,30' }), 'E_INPUT');
  throwsCode('hour 25 报 E_INPUT（不许当成「没给时刻」）', () => B({ hour: 25 }), 'E_INPUT');
  throwsCode('minute 61 报 E_INPUT', () => B({ hour: 7, minute: 61 }), 'E_INPUT');

  const strGeo = compute({ system: 'star', datetime: '1996-01-19T07:31', geo: { lon: '117.5', lat: '30.6' } });
  ok('geo 里的数字串照收（与 longitude 同一把尺）', !!strGeo.astro.angles, JSON.stringify(strGeo.astro.missing));
  const manual = compute({ system: 'star', datetime: '1996-01-19T07:31', longitude: 117.5, latitude: 30.6 });
  ok('手填 longitude + latitude 不出地址也算上升', !!manual.astro.angles, JSON.stringify(manual.astro.missing));
  const fromAddr = compute({ system: 'star', datetime: '1996-01-19T07:31', address: '安徽池州' });
  ok('地址查表与手填经纬度给同一座上升',
    fromAddr.astro.angles && manual.astro.angles
      && fromAddr.astro.angles.ascendant.name === manual.astro.angles.ascendant.name,
    `${fromAddr.astro.angles && fromAddr.astro.angles.ascendant.name} vs ${manual.astro.angles && manual.astro.angles.ascendant.name}`);
  // 填了地址却查不到：提示要说「没查到这个地名」，而不是笼统的「要出生地」
  // ——面板上明明填了，用户会以为程序没看见。
  const badAddr = compute({ system: 'star', datetime: '1996-01-19T07:31', address: '火星基地' });
  ok('地址查不到时把解析器的话带出来',
    badAddr.astro.missing.some((m) => /没查到「火星基地」/.test(m.why)), JSON.stringify(badAddr.astro.missing));
  ok('地址查不到时补一句「也可手填经纬度」',
    badAddr.astro.missing.some((m) => /longitude \+ latitude/.test(m.why)), JSON.stringify(badAddr.astro.missing));
}

// ── ⑨ 文本：月亮与上升要给出座内度数，并带一句人话 ──────────────
{
  const text = renderText(compute({ system: 'star', datetime: '1996-01-19T07:31', longitude: 117.5, latitude: 30.6 }));
  ok('月亮行带座内度数', /月亮：\S+座 \d+(\.\d+)?°（座内 \d/.test(text), (text.match(/月亮：[^\n]*/) || [''])[0]);
  ok('上升行带座内度数', /上升：\S+座 \d+(\.\d+)?°（座内 \d/.test(text), (text.match(/上升：[^\n]*/) || [''])[0]);
  ok('月亮带一句基调', /　月亮基调：.+/.test(text), (text.match(/月亮基调：[^\n]*/) || [''])[0]);
  ok('上升带一句给人的样子', /　上升印象：.+/.test(text), (text.match(/上升印象：[^\n]*/) || [''])[0]);
  ok('两种路径的星级免责句统一写「四维星级」', !/^星级由日期哈希/m.test(text) && /四维星级由日期哈希/.test(text));
}
