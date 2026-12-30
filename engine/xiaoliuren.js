// 小六壬（诸葛马前课）：月/日/时（或报三个数）掐指落宫，六宫循环。
// 口径：通行掌诀；断语为白话提炼（非原文照录）。轻量快占，属民俗参考。
import { solarToLunar } from './lunar.js';
import { bool } from './bool.js';
import { hourToBranch } from './almanac.js';
import { BRANCHES, fromJDN, toJDN } from './calendar.js';
import { parseYmd } from './datetime.js';
import { assertShifted } from './validate.js';
import { fail } from './fail.js';

/** 六宫：吉凶 + 白话断语。 */
export const PALACES = {
  大安: { luck: '吉', text: '事事昌顺，宜静守不宜妄动；所问之事根基稳，缓一缓更妥。' },
  留连: { luck: '凶', text: '事多牵扯反复，暗中有耗；宜守不宜进，防拖延与口舌。' },
  速喜: { luck: '吉', text: '喜事将至，行动宜快；所问之事三日内外见分晓。' },
  赤口: { luck: '凶', text: '口舌是非、官讼之象；宜谨言慎行，凡事留凭证。' },
  小吉: { luck: '吉', text: '小有助力，慢慢来能成；合作与人际有贵人。' },
  空亡: { luck: '凶', text: '落空之象，谋事多不成；宜停一停，改期再议。' },
};

/** 六宫按常见所问之事的场景速断（白话；属民俗参考，非定论）。 */
export const SCENE_ADVICE = {
  大安: {
    感情: '关系稳中有进，不宜操之过急；慢热一点反而更牢。',
    事业: '眼下宜守成、把手上的事做扎实，新机会再等等。',
    出行: '出行平安，但旅途未必有惊喜；顺其自然。',
    失物: '东西还在原位附近，多回原地找找，多半能寻回。',
    求职: '机会会来但偏慢，先把手头流程走完，别急着换。',
    健康: '无大碍，作息规律即可；别让小事积成心病。',
  },
  留连: {
    感情: '有反复与纠结，先冷一冷、把话说明白再定。',
    事业: '进展慢、暗耗多，宜稳不宜冲；防小人拖后腿。',
    出行: '易有延误或临时变故，出行前多留余量。',
    失物: '被耽搁或挪动了地方，多问身边人，别轻易放弃。',
    求职: '时机未到，对方答复会拖；边等边多备一条路。',
    健康: '小病易反复，注意休息与情绪；别硬扛。',
  },
  速喜: {
    感情: '好事将近，主动一步、见好就收；三天内多有回应。',
    事业: '行动越快越有利，抓住眼前的机会别犹豫。',
    出行: '出行顺遂，途中可能遇贵人；宜早不宜迟。',
    失物: '能快找回来，多往最近去过、刚放过的地方寻。',
    求职: '有好消息的苗头，抓紧投递与面谈，别拖。',
    健康: '恢复得快，小病即愈；心情好身体跟着好。',
  },
  赤口: {
    感情: '易有口角或误会，话到嘴边留三分；别翻旧账。',
    事业: '是非官讼之象，凡事留凭证、签好字，少争执。',
    出行: '路途易生是非，注意交通安全与口舌。',
    失物: '被拿走或转手了，寻回难；多从线索处打听。',
    求职: '竞争者多、变数大，谨防口头承诺不兑现。',
    健康: '注意炎症、上火与情绪急躁；忌熬夜。',
  },
  小吉: {
    感情: '有助力与贵人，慢慢来能成；合作关系更顺。',
    事业: '小有所成，靠协作与借力推进；别单打独斗。',
    出行: '出行顺利，遇贵人相助；适合走动。',
    失物: '能寻回，多半在熟人处或离原地不远。',
    求职: '有人引荐或内推的机会，多走动关系。',
    健康: '无大碍，气血渐旺；适当进补调养。',
  },
  空亡: {
    感情: '落空之象，强求无益；先放一放再谈。',
    事业: '谋事多不成，宜停一停、改期再议，别硬顶。',
    出行: '计划易落空或有阻，改期或换路线更稳。',
    失物: '难以寻回，多半已遗失；别投入过多精力。',
    求职: '机会不稳、答复多悬；及时调整方向。',
    健康: '注意气虚乏力，状态低落时别硬撑。',
  },
};

/** 十二时辰对本宫吉凶的权重修正（子=1 … 亥=12）。 */
const HOUR_WEIGHT = {
  1: { branch: '子', lean: '深夜，思绪重，宜静不宜急' },
  2: { branch: '丑', lean: '后半夜，事多未明，宜缓' },
  3: { branch: '寅', lean: '黎明，初生之势，宜守' },
  4: { branch: '卯', lean: '晨间，百事待起，宜动手' },
  5: { branch: '辰', lean: '上午，事渐明朗，宜推进' },
  6: { branch: '巳', lean: '近午，阳气正盛，宜果断' },
  7: { branch: '午', lean: '正午，事最显，宜快断' },
  8: { branch: '未', lean: '午后，事多收尾，宜稳' },
  9: { branch: '申', lean: '傍晚，事有转机，宜顺势' },
  10: { branch: '酉', lean: '入夜，事多就绪，宜核对' },
  11: { branch: '戌', lean: '晚暮，事易生变，宜留余地' },
  12: { branch: '亥', lean: '夜沉，谋事多迟，宜休整' },
};

/** 何时起课更稳：时辰 + 一句话（属民俗提示）。 */
const TIMING_HINTS = {
  大安: '平稳之事求稳妥时问最宜；心绪浮躁或赶时间时别起课。',
  留连: '事情纠结反复时问最切；正在气头上、急着要答案时别起。',
  速喜: '有动向、要下决定时问最宜；犹豫不决时起课反而添乱。',
  赤口: '涉及是非、要留凭证的事问最切；口角正热时起课易带火气。',
  小吉: '合作、走动、找人之时问最宜；心平气和时结果更清。',
  空亡: '停一停、重新打算时问最宜；明知不可为而硬问时无意。',
};

export const PALACE_ORDER = ['大安', '留连', '速喜', '赤口', '小吉', '空亡'];

const pick = (n) => PALACE_ORDER[(((n - 1) % 6) + 6) % 6];

/**
 * 小六壬主函数。
 * @param {{mode:'time'|'number', date?:string, hour?:number, num1?:number, num2?:number, num3?:number, question?:string}} input
 *   time 模式下 date 与 hour 必须成对（缺时辰则同一天任何时刻同宫，等于静默代填）。
 */
export function buildXiaoliuren(input) {
  if (!input || typeof input !== 'object') {
    throw fail('E_INPUT', '小六壬起课参数不能为空：时间起课要 date / hour，数字起课要 num1 / num2 / num3');
  }
  // 模式推断：mode 没给时按入参自己认。以前默认 'time'，于是「只给了三个数」会被当成
  // 「没给时间」——工具层还会顺手补上此刻的钟点，用户明明报数起课，拿回的却是一张
  // 按当下时间掐的盘，而且不报错。数字给了就是数字起课，时间给了才是时间起课。
  const numsGiven = [input.num1, input.num2, input.num3]
    .filter((v) => v !== undefined && v !== null && v !== '').length;
  const timeGiven = (typeof input.hour === 'number' && Number.isInteger(input.hour))
    || (typeof input.date === 'string' && input.date.trim() !== '')
    || (typeof input.datetime === 'string' && input.datetime.trim() !== '');
  let mode;
  if (input.mode === 'number' || input.mode === 'time') {
    mode = input.mode;
  } else if (numsGiven && timeGiven) {
    // 两组都给了却不指明用哪组：谁被丢掉都是静默错盘，宁可要一句能照做的报错
    throw fail('E_INPUT', '时间与报数同时给了：请用 mode 指明 time（按日期时辰掐指）还是 number（报数起课），两组不能同时生效');
  } else if (numsGiven) {
    mode = 'number';
  } else {
    mode = 'time';
  }
  let m;
  let d;
  let h;
  let originText;
  let lateZiUsed = false;
  if (mode === 'time') {
    if (typeof input.hour !== 'number' || !Number.isInteger(input.hour) || input.hour < 0 || input.hour > 23) {
      throw fail('E_INPUT', '时间起课必须同时给 date 与 hour（0–23）：掐指按时辰推进，缺时辰不可代填');
    }
    const mt = parseYmd(input.date, 'date');
    if (!mt) {
      throw fail('E_INPUT', input.date
        ? `date 不是真实存在的公历日期：「${input.date}」，请用 2026-12-01 这种格式`
        : '时间起课需要 date（公历 YYYY-MM-DD）——请向用户询问日期');
    }
    // 晚子时换日与八字/六壬/奇门同口径：23:00–23:59 归次日，否则同一子时前后会落到两个日子
    let y = mt.year;
    let mo = mt.month;
    let dy = mt.day;
    const lateZi = bool(input.lateZi, true);
    if (lateZi && input.hour >= 23) {
      const next = assertShifted(fromJDN(toJDN(y, mo, dy) + 1), '小六壬时间起课');
      y = next.year;
      mo = next.month;
      dy = next.day;
      lateZiUsed = true;
    }
    const lunar = solarToLunar(y, mo, dy);
    const branch = hourToBranch(input.hour);
    m = lunar.month;
    d = lunar.day;
    h = BRANCHES.indexOf(branch) + 1;
    originText = `农历${lunar.month}月${lunar.day}日 ${branch}时：月${m} → 日${d} → 时${h} 掐指落宫${lateZi && input.hour >= 23 ? '（晚子时按次日）' : ''}`;
  } else {
    const nums = [input.num1, input.num2, input.num3].map(Number);
    if (nums.some((x) => !Number.isInteger(x) || x < 1 || x > 99)) {
      throw fail('E_INPUT', '报数起课需要三个 1–99 的正整数（随口报即可）——缺数请向用户索要，不要代填');
    }
    [m, d, h] = nums;
    originText = `报数 ${m}、${d}、${h}：依次按月/日/时位掐指落宫`;
  }
  const p1 = pick(m);
  const p2 = pick(PALACE_ORDER.indexOf(p1) + 1 + d - 1);
  const p3 = pick(PALACE_ORDER.indexOf(p2) + 1 + h - 1);
  const info = PALACES[p3];
  const scene = SCENE_ADVICE[p3];
  // 时辰权重：只在时间起课时才有真实时辰；报数起课的数不映射到地支时辰
  const hourWeight = mode === 'time' ? (HOUR_WEIGHT[h] || null) : null;
  const question = typeof input.question === 'string' && input.question.trim() ? input.question.trim() : null;
  // 场景速断：带 question 时优先照所问之事给；没带就把六个场景全摊开（民俗参考）。
  const scenes = question && scene
    ? [{ name: question, text: scene[question] || scene['事业'] }]
    : Object.keys(scene).map((k) => ({ name: k, text: scene[k] }));
  const hourText = hourWeight ? `${hourWeight.branch}时·${hourWeight.lean}` : '报数起课，时辰不参与';
  const summary = `小六壬得「${p3}」（${info.luck}）：${info.text}`
    + (question && scene ? `\n你所问「${question}」：${scene[question] || scene['事业']}` : '')
    + `\n时辰：${hourText}`;
  return {
    system: 'xiaoliuren',
    // question 放在顶层，不放进 meta：句柄按设计不收 question（它不影响盘面），
    // 放进 meta 会让「句柄回放」与「原始调用」的 meta 不一致（回放后变 null），
    // 看起来像盘变了。其余体系也都是把 question 挂顶层。
    meta: {
      mode: mode === 'time' ? '时间起课' : '报数起课',
      originText,
      // 新增：起课时刻信息与口径说明（旧字段保持不变，新字段附加）
      date: mode === 'time' ? input.date : null,
      hour: mode === 'time' ? input.hour : null,
      lateZi: lateZiUsed,
      caliber: '通行掌诀，六宫循环；断语为白话提炼，非原文照录',
    },
    question,
    steps: [p1, p2, p3],
    result: {
      palace: p3,
      luck: info.luck,
      text: info.text,
      scenes,
      timingHint: TIMING_HINTS[p3],
      hourWeight,
    },
    summary,
    sources: ['掌诀口径：通行马前口诀（白话提炼，非原文照录）'],
    disclaimer: '小六壬为轻量快占，属民俗娱乐参考；重要事项请综合现实信息判断。',
  };
}
