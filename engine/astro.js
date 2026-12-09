// 星盘（占星）：太阳星座之外再加月亮星座、上升点与十二宫、月相。
//
// 分工：
//   star.js       —— 太阳视黄经 → 太阳星座（只要日期就成立，一直在跑）
//   moon.js       —— 月球视黄经（Meeus 47 的 60 项）与月相（日月黄经差）
//   ascendant.js  —— 恒星时 → 上升点 / 天顶 / 十二宫（要时刻 + 经纬度）
//   本模块        —— 把三者与输入精度串起来，缺什么就明说缺什么
//
// 设计原则：**能不能出、出到什么程度，由输入精度决定，不由默认值决定**。
// 月亮一天走 13°，只给日期时它几乎必然跨宫——那就给两种可能并写出换宫时刻；
// 上升点要精确到分钟才有意义（一小时能走三四十度），只知小时就不给。
// 这些缺项写进 missing，让界面能说清「为什么这里没有」。
import { SIGNS, signIndexOf, sunLongitudeAt, buildStar } from './star.js';
import { moonLongitudeAt, phaseAt, phaseCycle, fmtJd } from './moon.js';
import { birthAngles, houseOf, altAz } from './ascendant.js';
import { MOON_TEXT, HOUSE_TEXT } from './astro-text.js';
import { partsToJd, jdToParts } from './calendar.js';
import { fail } from './fail.js';

const DEG_TOL = 1e-5;
/** 月亮平均每天走 13.176°：解「月亮恰好到某黄经」的牛顿步长。 */
const MOON_RATE = 13.176358;

/** 月亮视黄经恰好等于 targetLon 的时刻（本地时间轴），从 guess 起收敛。 */
function moonCrossing(targetLon, guessLocalJd) {
  let jd = guessLocalJd;
  for (let i = 0; i < 20; i++) {
    let diff = targetLon - moonLongitudeAt(jd);
    diff = ((((diff + 180) % 360) + 360) % 360) - 180;
    jd += diff / MOON_RATE;
    if (Math.abs(diff) < DEG_TOL) break;
  }
  return jd;
}

const pad2 = (n) => String(n).padStart(2, '0');
const round2 = (n) => Math.round(n * 100) / 100;

/** 同一体系里「这一刻可能落在哪两座」的夹逼窗口，与 star.js 的三档精度完全一致。 */
function windowOf(precision, hour, minute) {
  if (precision === 'minute') return [{ hour, minute }, { hour, minute }];
  if (precision === 'hour') return [{ hour, minute: 0 }, { hour, minute: 59 }];
  return [{ hour: 0, minute: 0 }, { hour: 23, minute: 59 }];
}

/**
 * 某个黄经在给定精度下是否唯一落在同一宫。
 * 返回 { index, provisional, alternatives, crossAt }。
 */
function resolveSign(lonAt, day, precision, hour, minute) {
  const w = windowOf(precision, hour, minute);
  const at = (h, mi) => lonAt(partsToJd({ year: day.year, month: day.month, day: day.day, hour: h, minute: mi }));
  const idxA = signIndexOf(at(w[0].hour, w[0].minute));
  const idxB = signIndexOf(at(w[1].hour, w[1].minute));
  // 中间时刻的那次判定就是「更可能属于哪一座」：窗口两端一致时它就是答案，
  // 不一致时它是倾向值（并且必须带 provisional，不许当成定论）
  const idxMid = signIndexOf(at(hour, minute));
  if (idxA === idxB) return { index: idxMid, provisional: false, alternatives: null, crossAt: null };
  // 跨宫：换宫点 = 前一座的结束。跨 360° 时（双鱼→白羊）必须按 (idxA+1)*30 取模，
  // 直接取 max 会拿到两个月前的那个换宫点。
  const cutJd = moonCrossing(((idxA + 1) * 30) % 360, partsToJd({ year: day.year, month: day.month, day: day.day, hour, minute }));
  return {
    index: idxMid,
    provisional: true,
    crossAt: fmtJd(cutJd),
    alternatives: [SIGNS[idxA].name, SIGNS[idxB].name],
  };
}

/**
 * 星盘。
 * @param {{year:number,month:number,day:number,hour?:number|null,minute?:number,geo?:{lon:number,lat:number}|null}} input
 */
export function buildAstro(input) {
  // 越界不等于「没给」：hour: 25 以前会和「未给时刻」走同一条路，悄悄按当日 12:00
  // 取宫，用户拿到的是一张看着正常、其实不知道生在哪一刻的盘。非整点/越界当场报错。
  if (input.hour !== undefined && input.hour !== null
    && !(Number.isInteger(input.hour) && input.hour >= 0 && input.hour <= 23)) {
    throw fail('E_INPUT', `hour 要是 0–23 的整数：收到「${input.hour}」`);
  }
  if (input.minute !== undefined && input.minute !== null
    && !(Number.isInteger(input.minute) && input.minute >= 0 && input.minute <= 59)) {
    throw fail('E_INPUT', `minute 要是 0–59 的整数：收到「${input.minute}」`);
  }
  const base = buildStar(input);
  const { year, month, day } = input;
  const hourIn = input.hour;
  const minuteIn = input.minute;
  const hourKnown = Number.isInteger(hourIn) && hourIn >= 0 && hourIn <= 23;
  const minuteKnown = hourKnown && Number.isInteger(minuteIn) && minuteIn >= 0 && minuteIn <= 59;
  const precision = base.meta.precision;
  const hour = minuteKnown ? hourIn : hourKnown ? hourIn : 12;
  const minute = minuteKnown ? minuteIn : hourKnown ? 30 : 0;
  const dayParts = { year, month, day };

  const missing = [];

  // ── 月亮星座 ──────────────────────────────────────────────
  const moonR = resolveSign(moonLongitudeAt, dayParts, precision, hour, minute);
  const moonLon = moonLongitudeAt(partsToJd({ ...dayParts, hour, minute }));
  const moonSign = SIGNS[moonR.index];
  const moonText = MOON_TEXT[moonR.index];
  const moon = {
    name: moonSign.name,
    element: moonSign.element,
    longitude: round2(moonLon),
    degree: round2(moonLon - moonR.index * 30),
    house: null,
    text: moonText.moon,
    provisional: moonR.provisional,
    crossAt: moonR.crossAt,
    alternatives: moonR.alternatives,
  };

  // ── 月相 ──────────────────────────────────────────────────
  const jd = partsToJd({ ...dayParts, hour, minute });
  const ph = phaseAt(jd);
  const cycle = phaseCycle(jd);
  const phase = {
    name: ph.name,
    index: ph.index,
    elongation: round2(ph.elongation),
    // 照亮比例保留到千分位：新月前后它确实是 0.0x%，写成 0% 会掩盖「已经过了朔」
    illumination: Math.round(ph.illumination * 1000) / 10,
    waxing: ph.waxing,
    ageDays: cycle.ageDays,
    cycleDays: cycle.cycleDays,
    prevNew: cycle.prevNew,
    nextNew: cycle.nextNew,
    prevFull: cycle.prevFull,
    nextFull: cycle.nextFull,
  };

  // ── 上升点与十二宫 ─────────────────────────────────────────
  let angles = null;
  const geo = input.geo || null;
  const hasGeo = !!(geo && Number.isFinite(geo.lon) && Number.isFinite(geo.lat));
  if (precision !== 'minute') {
    missing.push({ what: '上升星座与十二宫', why: '要准确的出生时刻（到分钟）——上升点每小时走 15–40°，只知到小时定不下来' });
  } else if (!hasGeo) {
    // 填了地址但没查到时，geoHint 会带上解析器自己的话（「没查到「火星基地」…」）——
    // 只写「要出生地」会让人以为没填，其实填了、是没认出来。
    missing.push({
      what: '上升星座与十二宫',
      why: `要出生地（经纬度）——同一时刻不同地点，上升点可以差一整宫${input.geoHint ? `。${input.geoHint}` : ''}`,
    });
  } else {
    const ba = birthAngles(partsToJd({ ...dayParts, hour, minute }), geo);
    if (ba && ba.unsupported) {
      missing.push({ what: '上升星座与十二宫', why: ba.note });
    } else if (ba) {
      const ascSign = SIGNS[ba.ascSignIndex];
      const mcSign = SIGNS[ba.mcSignIndex];
      angles = {
        ascendant: {
          name: ascSign.name,
          element: ascSign.element,
          longitude: ba.asc,
          degree: round2(ba.asc - ba.ascSignIndex * 30),
          text: MOON_TEXT[ba.ascSignIndex].asc,
        },
        mc: { name: mcSign.name, longitude: ba.mc, degree: round2(ba.mc - ba.mcSignIndex * 30) },
        lst: ba.lst,
        obliquity: ba.obliquity,
        system: ba.system,
        houses: ba.houses.map((h) => ({
          house: h.house,
          cusp: h.cusp,
          sign: SIGNS[h.signIndex].name,
          // 宫头落在某座的第几度：0 度附近的宫头常被误读成「上一座」
          degree: round2(h.cusp - h.signIndex * 30),
          means: HOUSE_TEXT[h.house - 1],
        })),
        note: '十二宫用等宫制：第一宫起于上升点，每 30° 一宫（不是 Placidus）',
      };
      moon.house = houseOf(moonLon, ba.asc);
    }
  }

  // 太阳落宫：太阳黄经与上升点之差＝「日出后多久」，也是它落第几宫
  const sunLon = sunLongitudeAt(partsToJd({ ...dayParts, hour, minute }));
  const sun = {
    name: base.sign.name,
    longitude: round2(sunLon),
    degree: round2(sunLon - signIndexOf(sunLon) * 30),
    house: angles ? houseOf(sunLon, angles.ascendant.longitude) : null,
  };

  // 有经纬度时顺带给出「当下哪座正在升起」的校验值：与上升点同宫的天体此刻在地平线上方
  if (angles && hasGeo) {
    angles.ascendantAltitude = Math.round(altAz(angles.ascendant.longitude, angles.lst, geo.lat, angles.obliquity).alt * 1000) / 1000;
  }

  // 只在真的跨宫时才报缺：窗口两端同宫就说明这个精度足以定下来，
  // 把它也写成「缺项」会让人以为月亮星座没算出来（其实算出来了，且唯一）。
  if (moon.provisional) {
    missing.push({
      what: '唯一的月亮星座',
      why: `这段时刻里月亮正好换宫：${moon.alternatives[0]} 与 ${moon.alternatives[1]} 之间，`
        + `换宫点在 ${moon.crossAt}，需要更准确的出生时刻才能定`,
    });
  }

  return {
    ...base,
    astro: {
      precision,
      sun,
      moon,
      phase,
      angles,
      missing,
      caliber: '太阳与月亮按视黄经取宫；月亮用 Meeus 第 47 章主周期项（60 项）；'
        + '上升点与十二宫由本地恒星时 + 经纬度解出，十二宫为等宫制；月相按日月黄经差计算',
      disclaimer: '月亮星座与上升星座是占星体系的位置标记，不是可验证的预测；'
        + '可核对的部分是黄经、宫头与月相时刻——这些随时能用一份星历复核。',
    },
  };
}
