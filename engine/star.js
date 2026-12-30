// 星座档案 + 当日娱乐向星级：纯本地确定性（同一天同一星座结果永远一致）。
//
// 0.90.6：太阳星座改为按真实视黄经判，不再用固定日期区间表。
// 旧表把 12 个边界写成常数日期（3/21、4/20……10/24、11/23），但太阳过宫的时刻每年都在漂：
// 2026 年按真实视黄经，12 条边界没有一条落在旧表上，误差窗口从 12 分钟（双鱼）
// 到 10.4 小时（处女），合计约 78 小时/年——落在窗口里的生日会被判成相邻的星座。
// 边界是「黄经每 30° 换宫」，与二十四节气的中气同刻，所以这里直接用 calendar.js
// 那套已与 NAOJ 历要项对拍过的 sunLongitude / ΔT，不另写星历。
import { MAX_YEAR, MIN_YEAR, daysInMonth } from './validate.js';
import { fail } from './fail.js';
import { sunLongitude, deltaTSeconds, localOffsetFor, partsToJd, jdToParts } from './calendar.js';

/**
 * 12 星座。数组顺序即黄经顺序：下标 i 对应黄经 [i*30, i*30+30)，白羊起于春分 0°。
 * 这里**不存日期区间**——区间由真实过宫时刻算出（见 buildStar 的 sign.range）。
 */
export const SIGNS = [
  { name: '白羊座', element: '火象', planet: '火星', keywords: '热血、开拓、直来直往', compatible: '狮子、射手、天秤', text: '做事靠一股冲劲起头，先动起来再想退路；被抢了先机会急，但过去就过去了。' },
  { name: '金牛座', element: '土象', planet: '金星', keywords: '沉稳、务实、惜物恋旧', compatible: '处女、摩羯、巨蟹', text: '认准了就慢慢积累，讨厌被催；看重手上有把握的东西，变动来得太快会本能地往外推。' },
  { name: '双子座', element: '风象', planet: '水星', keywords: '灵动、好奇、能言善变', compatible: '天秤、水瓶、白羊', text: '靠好奇和新鲜信息喂着自己，一件事能同时开好几个头；闷在一个题目太久会失血。' },
  { name: '巨蟹座', element: '水象', planet: '月亮', keywords: '顾家、念旧、外柔内韧', compatible: '天蝎、双鱼、金牛', text: '把关系和安全感放在前面，记得住细节；对外柔软，护起自己人来寸步不让。' },
  { name: '狮子座', element: '火象', planet: '太阳', keywords: '大方、自信、天生舞台感', compatible: '白羊、射手、天秤', text: '做事大方又带点表演感，站在台中央才顺手；肯认人也肯让利，最见不得自己被晾在一边。' },
  { name: '处女座', element: '土象', planet: '水星', keywords: '细致、挑剔、完美主义', compatible: '金牛、摩羯、巨蟹', text: '做事先挑刺再动手，标准定得高；别人眼里的挑剔，其实是把「做对」看得比「做完」重。' },
  { name: '天秤座', element: '风象', planet: '金星', keywords: '优雅、权衡、社交高手', compatible: '双子、水瓶、狮子', text: '靠权衡和体面立身，怕把关系搞僵；决定难下是因为每一面都看得见，不是没主见。' },
  { name: '天蝎座', element: '水象', planet: '冥王星', keywords: '深挚、洞察、爱憎分明', compatible: '巨蟹、双鱼、处女', text: '看人看事往深里钻，不轻易表态；认准了就全力投入，翻脸也是真的，半吊子关系最受不了。' },
  { name: '射手座', element: '火象', planet: '木星', keywords: '乐观、自由、远方体质', compatible: '白羊、狮子、水瓶', text: '靠「还有更大的世界」给自己打气，闲不住；被框住就烦，难受时最想买张票走人。' },
  { name: '摩羯座', element: '土象', planet: '土星', keywords: '自律、坚忍、大器晚成', compatible: '金牛、处女、天蝎', text: '习惯把长远目标拆成一步步去走，能扛事；别人看到的是稳和克制，成效多半来得比旁人晚。' },
  { name: '水瓶座', element: '风象', planet: '天王星', keywords: '独立、前卫、脑洞担当', compatible: '双子、天秤、射手', text: '靠独立和「跟别人不一样」来确认自己；讨厌被套进常规，再亲近也得留一块自己的地。' },
  { name: '双鱼座', element: '水象', planet: '海王星', keywords: '温柔、共情、浪漫滤镜', compatible: '巨蟹、天蝎、金牛', text: '做事凭感觉多过凭计划，容易把事往好处想；待人柔软、留余地，代价是该说硬话时常常没说出口。' },
];

/** 太阳每天平均走 0.9856°：牛顿迭代的步长用它，与节气求解同一套迭代。 */
const SUN_RATE = 0.98564736;
const DEG_TOL = 1e-5; // 1e-5° ≈ 0.02 秒

/**
 * 本地时间轴儒略日 → 太阳视黄经（度）。
 * 换算链与 calendar.js 的节气求解保持一致：本地 → UT → TT → 视黄经。
 * 少这一步（直接拿本地轴当 TT）在 2026 年会差 8 小时，边界日整段判错。
 */
export function sunLongitudeAt(jdLocal) {
  const year = jdToParts(jdLocal).year;
  const jdUt = jdLocal - localOffsetFor(jdLocal);
  return sunLongitude(jdUt + deltaTSeconds(year) / 86400);
}

/** 视黄经 → 星座下标（白羊 0 … 双鱼 11）。 */
export function signIndexOf(lon) {
  const v = ((lon % 360) + 360) % 360;
  return Math.min(SIGNS.length - 1, Math.floor(v / 30));
}

/**
 * 求太阳视黄经恰好等于 targetLon 的时刻（本地时间轴儒略日）。
 * 在本地轴上迭代、每步都做一次完整换算，避免「先在 TT 轴解、再换成 UT」
 * 那样两处口径各写一遍——节气那边就是这么解中气的，两者同刻可互相对拍。
 */
function crossingJd(targetLon, guessLocalJd) {
  let jd = guessLocalJd;
  for (let i = 0; i < 20; i++) {
    let diff = targetLon - sunLongitudeAt(jd);
    // 归一到 (-180, 180]：跨 360° 时不归一，牛顿会往错误的方向跑一整年
    diff = ((((diff + 180) % 360) + 360) % 360) - 180;
    jd += diff / SUN_RATE;
    if (Math.abs(diff) < DEG_TOL) break;
  }
  return jd;
}

/** 该星座这一次的起始时刻（本地轴）：从出生时刻往前 15 天起步，收回最近的换宫点。 */
function signStartJd(signIndex, jdLocal) {
  return crossingJd(signIndex * 30, jdLocal - 15);
}

/** 该星座这一次的结束时刻（本地轴）：即下一宫起点，往后 15 天起步。 */
function signEndJd(signIndex, jdLocal) {
  return crossingJd(((signIndex + 1) * 30) % 360, jdLocal + 15);
}

const pad2 = (n) => String(n).padStart(2, '0');

/** 本地轴儒略日 → 「10月23日 17:41」+ ISO 两形。 */
function fmtInstant(jdLocal) {
  const p = jdToParts(jdLocal);
  return {
    text: `${p.month}月${p.day}日 ${pad2(p.hour)}:${pad2(p.minute)}`,
    iso: `${p.year}-${pad2(p.month)}-${pad2(p.day)} ${pad2(p.hour)}:${pad2(p.minute)}`,
  };
}

/** 日期哈希（同日同结果；Math.imul 保证 32 位乘法不丢精度）。 */
function daySeed(y, m, d, salt) {
  let x = ((y * 73856093) ^ (m * 19349663) ^ (d * 83492791) ^ Math.imul(salt, 2654435761)) >>> 0;
  x = Math.imul(x ^ (x >>> 13), 0x5bd1e995);
  return (x ^ (x >>> 15)) >>> 0;
}

const COLORS = ['晨雾白', '海盐蓝', '苔原绿', '落日橘', '琥珀黄', '黛蓝', '藕荷粉', '石墨灰', '橄榄绿', '雾紫'];

/** 四维星级（1–5 星）的白话分层：每一档一句话（属娱乐向提示，非现实预测）。 */
const DIM_TEXT = {
  事业: {
    1: '节奏偏慢，别硬抢进度；把手头的磨扎实，机会在后面。',
    2: '起色不明显，宜守成、练内功；等一个明确信号再动。',
    3: '不温不火，按部就班走即可；有进展但别指望一步到位。',
    4: '有推进的窗口，抓住一两个关键节点，主动一点。',
    5: '势头顺，敢接敢冲；但别贪多，稳住已经到手的。',
  },
  感情: {
    1: '关系偏淡或易有误会，先别急着下结论，多点耐心。',
    2: '升温慢，适合细水长流地经营，别患得患失。',
    3: '平稳，单身的有机缘要主动，有伴的多说心里话。',
    4: '有暖意，主动一步关系更近；小心话赶话伤到人。',
    5: '状态好，感情运旺；把握当下，别被小事扫了兴。',
  },
  财运: {
    1: '守住钱包，别做冲动消费或高风险投入；量入为出。',
    2: '偏紧，计划着花；大额决策缓一缓，别在情绪里下单。',
    3: '平平，正常收支；想进账要靠踏实，不靠投机。',
    4: '有进项机会，偏财要谨慎，正财稳稳接住。',
    5: '财运顺，有入账窗口；但见好就收，别加杠杆。',
  },
  健康: {
    1: '容易疲惫，注意休息与情绪；小毛病变大前先调理。',
    2: '状态一般，规律作息、少熬夜；别硬撑。',
    3: '平稳，日常注意饮食运动即可；无大碍。',
    4: '精力不错，适合开始一个锻炼习惯；别过度透支。',
    5: '状态佳，活力足；趁势养好身体，保持节奏。',
  },
};

/** 周运分层：同一周内同星座结果一致（用周种子按星座与周数派生）。 */
const WEEK_LEVELS = [
  { level: '平稳', text: '整体不惊不险，按部就班推进，别追求一步到位。' },
  { level: '上升', text: '有向上的苗头，抓一两个关键节点主动一步。' },
  { level: '顺遂', text: '顺风多，想做的事容易落地；但别得意忘形。' },
  { level: '起伏', text: '波折与机会并存，大事慢一拍，小事别上头。' },
  { level: '蓄力', text: '适合沉淀与准备，表面平淡，内里在攒劲。' },
];

/** 吉时窗口：给当日两个「相对顺」的时段（按小时，属娱乐向）。 */
const GOOD_HOURS = ['晨 7–9', '巳 9–11', '午 11–13', '申 15–17', '酉 17–19', '戌 19–21'];

/**
 * 星座 + 四维星级。
 * @param {{year:number, month:number, day:number, hour?:number|null, minute?:number}} input 公历日期（可带时刻）
 *   小时缺省（null）表示「不知道出生时刻」：按当日 12:00 取星座，若这一天正好跨宫，
 *   则标 provisional 并把前后两座都写出来——不给时刻就绝不硬给一个确定答案。
 */
export function buildStar(input) {
  const { year, month, day } = input || {};
  const hourIn = input && input.hour;
  const minuteIn = input && input.minute;
  const hourKnown = Number.isInteger(hourIn) && hourIn >= 0 && hourIn <= 23;
  if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day)
    || year < MIN_YEAR || year > MAX_YEAR || month < 1 || month > 12 || day < 1 || day > daysInMonth(year, month)) {
    throw fail('E_INPUT', `星座需要真实存在的公历日期（year ${MIN_YEAR}–${MAX_YEAR}、month、day）——请向用户询问`);
  }
  if (hourIn !== undefined && hourIn !== null && !hourKnown) throw fail('E_INPUT', `星座的 hour 必须是 0–23 的整数，收到「${hourIn}」`);
  if (minuteIn !== undefined && minuteIn !== null && (!Number.isInteger(minuteIn) || minuteIn < 0 || minuteIn > 59)) {
    throw fail('E_INPUT', `星座的 minute 必须是 0–59 的整数，收到「${minuteIn}」`);
  }
  const minuteKnown = hourKnown && Number.isInteger(minuteIn);

  // 取宫用的时刻：知道分钟用分钟，只知小时用该小时的中点，都不知道用当日 12:00。
  // 三者都要能出结果，但**判定的确定性必须跟着确定性走**（见下面的窗口夹逼）。
  const hour = hourKnown ? hourIn : 12;
  const minute = minuteKnown ? minuteIn : hourKnown ? 30 : 0;
  const precision = minuteKnown ? 'minute' : hourKnown ? 'hour' : 'day';

  const jd = partsToJd({ year, month, day, hour, minute });
  const lon = sunLongitudeAt(jd);
  const idx = signIndexOf(lon);
  const sign = SIGNS[idx];

  // 不确定窗口的两端各判一次：两端不同即说明这种精度下判不了唯一一座。
  // 「离边界 12 小时内就提示」太粗（没跨宫的日子会被无谓标成不确定），
  // 「按 00 分静默代入」又太细（只知小时的人在换宫那一小时里会被给出假确定答案）。
  const WIN = {
    day: [{ hour: 0, minute: 0 }, { hour: 23, minute: 59 }],
    hour: [{ hour, minute: 0 }, { hour, minute: 59 }],
    minute: [{ hour, minute }, { hour, minute }],
  }[precision];
  let provisional = false;
  let alternatives = null;
  let crossAt = null;
  {
    const [a, b] = WIN;
    const idxA = signIndexOf(sunLongitudeAt(partsToJd({ year, month, day, ...a })));
    const idxB = signIndexOf(sunLongitudeAt(partsToJd({ year, month, day, ...b })));
    if (idxA !== idxB) {
      provisional = true;
      // 跨的是「前一座的结束」＝「后一座的起始」：双鱼(11)→白羊(0) 这种跨 360° 的情形，
      // 取 Math.max 会得到 330°（上一个换宫点，两个月前），必须按 (idxA+1)*30 再取模。
      const cut = fmtInstant(crossingJd(((idxA + 1) * 30) % 360, jd));
      crossAt = cut.iso;
      alternatives = [
        { name: SIGNS[idxA].name, side: 'before', at: cut.text },
        { name: SIGNS[idxB].name, side: 'after', at: cut.text },
      ];
    }
  }

  const start = fmtInstant(signStartJd(idx, jd));
  const end = fmtInstant(signEndJd(idx, jd));

  const dims = ['事业', '感情', '财运', '健康'].map((k, i) => {
    const stars = (daySeed(year, month, day, i + 1) % 5) + 1;
    const tbl = DIM_TEXT[k] || {};
    return { name: k, stars, text: tbl[stars] || '' };
  });

  // 周运：按 ISO 周一所在周派生周种子，一周内同一星座结果一致
  const dayJd = partsToJd({ year, month, day, hour: 12, minute: 0 });
  const weekSeed = daySeed(Math.floor(dayJd / 7), Math.floor(dayJd / 13), Math.floor(dayJd / 17), idx + 7);
  const weekTier = WEEK_LEVELS[weekSeed % WEEK_LEVELS.length];
  // 吉时：按日种子从 GOOD_HOURS 里确定性取两个（当日同结果）
  const luckyHours = [
    GOOD_HOURS[daySeed(year, month, day, 20) % GOOD_HOURS.length],
    GOOD_HOURS[daySeed(year, month, day, 21) % GOOD_HOURS.length],
  ];

  return {
    system: 'star',
    meta: {
      date: `${year}-${pad2(month)}-${pad2(day)}`,
      time: precision === 'day' ? null : `${pad2(hour)}:${pad2(minuteKnown ? minute : 0)}`,
      // 精度：minute＝知道到分钟；hour＝只知道几点（取宫用该小时中点，换宫那一小时会标两种可能）；day＝只知道日期
      precision,
      timeKnown: precision === 'minute',
      caliber: '按太阳视黄经取宫（真黄经，非日期查表）；宫界与十二中气同刻',
    },
    sign: {
      name: sign.name,
      element: sign.element,
      planet: sign.planet,
      keywords: sign.keywords,
      compatible: sign.compatible,
      text: sign.text,
      longitude: Math.round(lon * 100) / 100,
      degree: Math.round((lon - idx * 30) * 100) / 100,
      range: `${start.text}–${end.text}`,
      ingress: {
        start: start.iso,
        end: end.iso,
        from: SIGNS[(idx + 11) % 12].name,
        to: SIGNS[(idx + 1) % 12].name,
      },
      provisional,
      alternatives,
      crossAt,
    },
    daily: {
      dims,
      luckyColor: COLORS[daySeed(year, month, day, 10) % COLORS.length],
      luckyNumber: (daySeed(year, month, day, 11) % 9) + 1,
      luckyHours,
      week: weekTier,
    },
    summary: `${sign.name}（${sign.element}·守护星${sign.planet}）今日四维：${dims.map((d) => `${d.name}${d.stars}星`).join('、')}；${dims[0].name}「${dims[0].text}」吉时 ${luckyHours.join('、')}，本周运「${weekTier.level}」${weekTier.text}`,
    sources: [
      '太阳视黄经：VSOP87B 截断级数（105 项）+ 岁差 + 章动主项 + 光行差，与二十四节气同一套算法',
      '宫界：黄经每 30° 换一宫，与十二中气同刻；换宫时刻按当地时区（1929 年前为北京地方平时）折算',
      '四维星级：日期哈希确定性生成（同日同结果）',
    ],
    disclaimer: '星座按真实黄经判宫，不用固定日期表；未给出生时刻时，跨宫那天会如实标出两种可能。'
      + '四维星级由日期哈希生成，纯娱乐向，不构成任何现实预测。',
  };
}
