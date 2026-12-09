// 全解：把一张盘按「命盘 → 骨架 → 七件事 → 复盘 → 出处 → 事业 → 婚姻 → 健康 → 行运 → 对策 → 附录」
// 十二个版次重讲一遍。
//
// 原则（与参考版式一致，也与本插件的口径一致）：
//   1. 只使用引擎已经算出的盘面事实，不另起一套推算；文案里的每个数字都能在 r 里找到。
//   2. 每条判断都带「依据」与「置信度」。置信度是结构确定度，不是事情发生的概率。
//   3. 不写「必定」「一定会」。命理给的是结构与时间窗，选择权仍在人。
//   4. 紫微结果可选：没有时，双系统核对整块略去，其余版次照常成立。

import { buildOverview, zwPalaceStrength } from './overview.js';
// claims 只在 build-client 的 chart 栈里：modules 缺席时 buildModule 会把它写成 undefined 而不报错，
// 所以这一条 import 必须和 tools/build-client.mjs 的 CHART_STACK 保持一致。
import { claimsFromSeven, GOD_PLAIN, levelPlain, patternPlain } from './claims.js';
import { applyEdition } from './claims-plain.js';
import { withPlateCites } from './citations.js';
// 年龄口径一律走 timing.js：以前这里自己写「y − 出生年」当周岁，trend 用虚岁、
// envelope 用 +1，同一张盘三处能差一年（C03 连紫微大限都选到不同一格）。
import { ageAtDate, ageAtYear } from './timing.js';
import { tagVerdicts } from './marriage-verdict.js';

const STEMS = '甲乙丙丁戊己庚辛壬癸';
const BRANCHES = '子丑寅卯辰巳午未申酉戌亥';

const GAN_WX = { 甲: '木', 乙: '木', 丙: '火', 丁: '火', 戊: '土', 己: '土', 庚: '金', 辛: '金', 壬: '水', 癸: '水' };

const CHONG = { 子: '午', 午: '子', 丑: '未', 未: '丑', 寅: '申', 申: '寅', 卯: '酉', 酉: '卯', 辰: '戌', 戌: '辰', 巳: '亥', 亥: '巳' };
const LIUHE = { 子: '丑', 丑: '子', 寅: '亥', 亥: '寅', 卯: '戌', 戌: '卯', 辰: '酉', 酉: '辰', 巳: '申', 申: '巳', 午: '未', 未: '午' };
const SANHE = [
  ['申', '子', '辰'],
  ['亥', '卯', '未'],
  ['寅', '午', '戌'],
  ['巳', '酉', '丑'],
];

// sign 只写症状级、只写「容易先从这里反应」，不写疾病诊断——
// 五行比例给得出偏旺偏弱，给不出「血压血脂」「结石」这种临床结论，
// 页底那句免责声明在表后，抵不掉表内的具体断言。
const EL_ORGAN = {
  木: { organ: '肝胆、筋、神经', sign: '情绪郁结、筋紧、久坐腰背发酸' },
  火: { organ: '心、小肠、血脉、眼', sign: '入睡难、心悸、脸容易发红、眼睛干涩' },
  土: { organ: '脾胃、消化、皮肤', sign: '胀气、便秘、皮肤干、饮食不规律时最明显' },
  金: { organ: '肺、呼吸、牙齿', sign: '干咳、咽喉、牙齿、换季时敏感' },
  水: { organ: '肾、膀胱、泌尿、腰', sign: '腰酸、夜尿、喝水少时更明显' },
};

const GOD_TRAIT = {
  印: '靠吸收与消化获得安全感，习惯先想明白再动',
  比劫: '自我边界清楚，不太愿意被安排',
  食伤: '要表达、要交付，憋着比累着难受',
  财: '对资源、价格、得失敏感，行动看回报',
  官杀: '对规则与评价敏感，习惯先达标再谈感受',
};

/* ── 断语版的替换词（M2）───────────────────────────────────────
   GOD_PLAIN / LEVEL_PLAIN / levelPlain / patternPlain 定义在 claims.js，
   总览页也要用同一套：同一句白话不许在两个版位各写一遍。 */

const ZW_TRAIT = {
  天同: '温和、有点孩子气，需要被照顾也需要被哄',
  天梁: '比你稳，爱讲道理，像长辈',
  巨门: '口才好、心思细，也容易多疑',
  太阴: '温和细腻，重感受，情绪有潮汐',
  太阳: '热情、爱面子，给得直接',
  武曲: '务实、直接，不太说软话',
  七杀: '独立、强势，有自己的主张',
  天机: '聪明、想得多，主意变',
  紫微: '有主见，要体面',
  破军: '有个性，变动大，不按常理',
  廉贞: '有魅力，边界感强',
  贪狼: '多才多艺，社交面宽',
  天府: '稳重，重生活品质',
  天相: '体面，讲规矩，重分寸',
};

const PILLAR_LABEL = { year: '年', month: '月', day: '日', hour: '时' };
// 现金垫月数：八字与紫微两套全解必须同口径（P9）。紫微那边 full-read-ziwei.js
// 顶部有同名常量，改这里要同步改那边，反之亦然。
const CASH_MONTHS = 12;
const PALACE_EFFECT = {
  year: '长辈、环境或住处',
  month: '工作、居所或一段稳定的关系',
  day: '你自己或身边最亲的人',
  hour: '子女、出行或手上的项目',
};

/* ── 共享叙事（M2）─────────────────────────────────────────────
   同一件事被两个版位讲的时候，只留一个生成函数：
     healthStory ← 优先级 P5 与版 IX（健康页）
     moveStory   ← 版 IV 时间线与版 VIII 的时间窗
     loveStory   ← 优先级里的感情项与版 VIII 的引子
   以前是两处各写一遍，改一处漏一处；词表下沉到 claims.js 同理。
   要改口径只改这里，十二盘一次生效。 */

const MOVE_HEAD = ['一次明显的挪位', '这一年被推着换位', '位置要挪一次', '换个地方重新开始'];
const MOVE_TAIL = ['谈不上坏事，只是被推着换位。', '谈不上坏，只是原来那套走法走不通了。', '别急着对抗，换个位置反而更顺。', '这一段更像重新排座位，谈不上出事。'];
// 断语版另写一套：那边不许用「不是X是Y」的句式，也不能靠正则去改语气
const MOVE_TAIL_PLAIN = ['谈不上坏事，只是得换个位置继续。', '谈不上坏，只是原来那套走法走不通了。', '别急着对抗，换个位置反而更顺。', '这一段更像重新排座位，谈不上出事。'];
const MOVE_REL = ['住所、工作或关系本身要挪一次，谈不上坏事，只是得重新谈一次条件。',
  '原来那套相处方式走不通了，得把各自的分摊重新谈一次。',
  '先动的多半是住处或工作的节奏，关系跟着重排一遍。',
  '这一段是被推着换位：换个地方，或换一种过法。'];
const MOVE_REL_PLAIN = ['住所、工作或关系本身要挪一次，得重新谈一次条件。',
  '原来那套相处方式走不通了，得把各自的分摊重新谈一次。',
  '先动的多是住处或工作的节奏，关系跟着重排一遍。',
  '这一段是被推着换位：换个地方，或换一种过法。'];

/** 冲带来的「挪」：按动到哪一宫分写。同一页第几条冲就给第几个说法，不按年份取模。
    返回体里 body/tail 给依据版，bodyPlain/tailPlain 给断语版，两版不同句。 */
function moveStory(eff, seq = 0) {
  const i = Math.abs(Number(seq) || 0);
  const isRel = String(eff) === 'relationship';
  const body = isRel ? MOVE_REL[i % 4]
    : /工作|居所|稳定/.test(eff) ? '位置会挪：换岗、换城市、换合作方，都算。'
      : /长辈|环境|住处/.test(eff) ? '多半是搬家，或家里的事要重新排一遍。'
        : /子女|出行|项目/.test(eff) ? '手上的项目或行程会被打乱一次，提前留出余量。'
          : /自己|最亲/.test(eff) ? '先动的往往是你自己：作息、状态、想做的那件事会变。'
            : '生活重心会挪一次。';
  return {
    head: MOVE_HEAD[i % MOVE_HEAD.length],
    body,
    tail: MOVE_TAIL[i % MOVE_TAIL.length],
    bodyPlain: isRel ? MOVE_REL_PLAIN[i % 4] : body,
    tailPlain: MOVE_TAIL_PLAIN[i % MOVE_TAIL_PLAIN.length],
  };
}

/** 健康叙事：偏多与偏少其实是同一件事。
    事实只在这里生成一次，两处各取不同长度的部件：P5 是清单里的一条，要短；
    版 IX 是专页导语，要完整。共用一个生成器不等于两页贴同一段话。 */
function healthStory(c) {
  const axisEl = (c.strongest === '火' && (c.wxPct['水'] || 0) < 20) ? '水'
    : (c.strongest === '水' && (c.wxPct['火'] || 0) < 20 ? '火' : c.weakest);
  const weak = c.wxPct[c.weakest] || 0;
  const a = EL_ORGAN[c.strongest] || EL_ORGAN.火;
  const b = EL_ORGAN[axisEl] || EL_ORGAN.水;
  return {
    axisEl,
    sub: `${c.strongest}偏多、${axisEl}偏少，${({ 火: '燥', 水: '寒', 土: '湿', 木: '滞', 金: '干' })[c.strongest] || '旺'}是共同的根`,
    gap: `${c.strongest}这一头偏多、${axisEl}这一头偏少${weak === 0 && axisEl !== c.weakest ? `，${c.weakest}干脆是零` : ''}`,
    root: `看着像几个毛病，其实是一个：${c.strongest === '火' ? '太燥' : '偏得太狠'}`,
    organs: c.strongest === '火'
      ? '燥在上面，是睡不好、心慌、眼干口苦；燥在下面，是便秘、小便不畅、皮肤干。'
      : `${a.sign}；${b.sign}。`,
    fix: '办法只有一个：缺的那头补回来，多的那头降下去。',
  };
}

// 这句在 P3 的副题、VIII 的导语里各讲一遍；只留一处定义，改口径改这里
const LOVE_PAIR = '既要被照顾，也要照顾人';
// 断语版不用对仗句：对仗在这里只是好看，说不清「谁多谁少」，改成有方向的直陈
const LOVE_PAIR_PLAIN = '你在关系里照顾人的时候多，被照顾的时候少';

/** 感情这份重量：偏轻与不轻是两种活法。
    P3（优先级里的感情项）、VIII（婚姻页）、VII（对策页）三处原来各写一套判断，
    同一个 spouseW 在两个版位给出方向相反的语气，判断与措辞都收在这里，只取一次。 */
function loveStory(c) {
  const weak = c.spouseW < 2;
  return weak
    ? {
      weak: true,
      title: '质量不差，慢与晚是结构',
      plainTitle: '关系不差，慢和晚本来就是底色',
      pageTitle: '不是缺对象，是太当回事',
      pagePlainTitle: '太把这件事当回事',
      head: c.spouseW < 0.2 ? '感情这一头原局空着' : '感情这一头偏轻',
      line: '不是没人缘，是用力的地方偏了：你把劲用在「标准」上，没用在「相处」上。',
      linePlain: '问题出在用力的地方：你把劲用在「标准」上，没用在「相处」上。',
    }
    : {
      weak: false,
      // 这一支是「配偶星不弱」，标题不能再写「缺的是一段能过日子的关系」——
      // 与同页 pageTitle「关系不薄，卡在节奏与边界」正相反。
      title: '关系不薄，卡在节奏与边界',
      plainTitle: '缘分不薄，卡在节奏和界线',
      pageTitle: '关系不薄，卡在节奏与边界',
      pagePlainTitle: '缘分不薄，卡在节奏和界线',
      head: '感情这一头不轻',
      line: '关系里能拿到实际的帮衬，不只看感觉。',
      linePlain: '关系里能拿到实际的帮衬，不只看感觉。',
    };
}

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const n1 = (v) => {
  const x = Number(v);
  if (!Number.isFinite(x)) return '—';
  return String(Math.round(x * 10) / 10);
};
const pct = (v) => `${n1(Number(v) * 10)}%`;
const sum = (o) => Object.keys(o || {}).reduce((a, k) => a + (Number(o[k]) || 0), 0);
const listJoin = (a) => (a || []).filter(Boolean).join('、');
const evidence = (items) => ({ t: 'evidence', items: (items || []).filter(Boolean) });

function yearGz(year) {
  const i = ((year - 1984) % 60 + 60) % 60;
  return STEMS[i % 10] + BRANCHES[i % 12];
}

function shenshaNames(p) {
  return (p && p.shensha) || [];
}

function buildContext(r, opts) {
  const birth = (r.input && r.input.civil) || {};
  // 报告基准日：导出时没有传 now 就取本机当天；这一处是唯一的时钟入口，其余全按它推
  const now = opts.now instanceof Date ? opts.now : new Date(); // allow-clock: 报告基准日
  const nowY = now.getFullYear();
  const birthY = Number(birth.year) || nowY;
  // 三个年龄全部来自 timing.js，不再在这里手写减法：
  //   ageNow   报告基准日的周岁（按当天月日比较，未过生日就是前一年）
  //   ageZhxu  当前虚岁，只给紫微大限用（daxianList 的 ages 是虚岁区间）
  //   ageAt(y) y 年生日当天的周岁，流年表与各类窗口用
  const ageNow = ageAtDate({ year: nowY, month: now.getMonth() + 1, day: now.getDate() }, birth) ?? 0;
  const ageZhxu = ageAtYear(nowY, birth, 'zhxu') ?? 0;
  // 2099 年的盘在 2026 年算出来是 −73 岁，原来原样印进流年表的「周岁」列。
  // 出生之前一律回 null，由调用处写「—」。
  const ageAt = (y) => (Number(y) < birthY ? null : ageAtYear(y, birth, 'solar'));

  const ps = ['year', 'month', 'day', 'hour'].map((k) => ({ key: k, label: PILLAR_LABEL[k], ...(r.pillars && r.pillars[k] ? r.pillars[k] : {}) })).filter((p) => p.ganzhi);
  const byBranch = {};
  ps.forEach((p) => { byBranch[p.branch] = p; });

  const wx = r.wuxing || {};
  const wxPct = {};
  const wxSum = sum(wx) || 1;
  Object.keys(wx).forEach((k) => { wxPct[k] = (Number(wx[k]) || 0) / wxSum * 100; });
  const wxSorted = Object.keys(wxPct).sort((a, b) => wxPct[b] - wxPct[a]);
  const strongest = wxSorted[0] || '';
  const weakest = wxSorted[wxSorted.length - 1] || '';

  const f = r.frame || {};
  const ys = f.yongshen || {};
  const st = r.strength || {};
  const by = f.bingyao || {};
  const groups = (f.godStats && f.godStats.groups) || {};
  const g = {
    比劫: Number(groups['比劫'] || 0),
    食伤: Number(groups['食伤'] || 0),
    财: Number(groups['财'] || 0),
    官杀: Number(groups['官杀'] || 0),
    印: Number(groups['印'] || 0),
  };
  const godRank = Object.keys(g).sort((a, b) => g[b] - g[a]);
  const favor = Array.isArray(ys.favor) ? ys.favor : [];
  const avoid = Array.isArray(ys.avoid) ? ys.avoid : [];

  // 十神落在哪些柱：天干与藏干都算，方便写「印落在年支、月支」
  const godAt = {};
  ps.forEach((p) => {
    const add = (god, where) => {
      if (!god) return;
      (godAt[god] = godAt[god] || []).push(where);
    };
    add(p.stemTenGod, `${p.label}干`);
    (p.hidden || []).forEach((h) => add(h.tenGod, `${p.label}支`));
  });
  const GOD_KEYS = { 比劫: ['比肩', '劫财'], 食伤: ['食神', '伤官'], 财: ['正财', '偏财'], 官杀: ['正官', '七杀'], 印: ['正印', '偏印'] };
  // 先按位置分量排序，再截断。原来按柱序取前 4，C01 的比劫有五处
  // （年支午、日干丁、时干丁、时支未、月支巳），月支正好被挤在门外——
  // 最重的一处反而看不见，读者会以为「比劫不占月令」。
  const POS_WEIGHT = ['月支', '日支', '时支', '月干', '日干', '时干', '年支', '年干'];
  const posOfGod = (god) => {
    const arr = [];
    (GOD_KEYS[god] || [god]).forEach((k) => arr.push(...(godAt[k] || [])));
    const uniq = Array.from(new Set(arr));
    uniq.sort((a, b) => {
      const ia = POS_WEIGHT.indexOf(a); const ib = POS_WEIGHT.indexOf(b);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
    });
    return listJoin(uniq.slice(0, 5));
  };

  const dayBranch = (r.pillars && r.pillars.day && r.pillars.day.branch) || '';
  const dayHidden = (r.pillars && r.pillars.day && r.pillars.day.hidden) || [];
  const spouseGod = r.input && r.input.gender === 'female' ? '官杀' : '财';
  const spouseW = g[spouseGod];

  const dayun = (r.dayun && Array.isArray(r.dayun.list)) ? r.dayun.list : [];
  // 原来只判下界（ageNow >= startAge），于是 2099 年出生的盘在 2026 年
  // 也会挂上 1 岁那一段大运，1900 年的盘 126 岁还挂着 78 岁那一段。
  // 加上界；超出范围时置 curPast，纸面改写「已过大运范围」而不是硬给一段。
  let cur = null;
  // 三种取值：false（在范围内）、"future"（还没起运）、"past"（已过大运范围）。
  let curPast = false;
  const lastDy = dayun.length ? dayun[dayun.length - 1] : null;
  dayun.forEach((d, j) => {
    const s0 = Number(d.startAge);
    const e0 = d.endAge != null ? Number(d.endAge) : (dayun[j + 1] ? Number(dayun[j + 1].startAge) - 1 : s0 + 9);
    if (ageNow >= s0 && ageNow <= e0) cur = d;
  });
  // 原来这里把 cur 强行填成 dayun[0] 或末段，于是「还没起运」的盘既印负数年龄，
  // 又给未来下断言（2099 的盘写「6–15 这段是收着走的……16 岁之后的好运」），
  // 同一页的证据行却写「已过大运范围」，两个相反结论并排。cur 保持 null，只记方向。
  if (!cur && dayun.length) {
    const firstStart = Number(dayun[0].startAge);
    const lastEnd = lastDy.endAge != null ? Number(lastDy.endAge) : Number(lastDy.startAge) + 9;
    if (ageNow < firstStart) curPast = "future";
    else if (ageNow > lastEnd) curPast = "past";
  }
  const curIdx = cur ? dayun.indexOf(cur) : -1;
  // 「35–44」「45 岁之后」原来写死在版 V 与事业页，与按 cur.startAge 现算的三段打架；
  // 61 岁的盘还在说「45 岁之后的好运」。算在这里，两处共用同一组值。
  const curStartAge = cur ? Number(cur.startAge) : null;
  const curSpan = curStartAge == null ? '' : `${curStartAge}–${curStartAge + 9}`;
  const curNext = curStartAge == null ? null : curStartAge + 10;

  const liunian = Array.isArray(r.liunian) ? r.liunian : [];
  const curYear = liunian[0] || null;

  const rel = r.relations || {};
  const relList = [].concat(rel.stems || [], rel.branches || []);
  const selfXing = (rel.branches || []).some((x) => /自刑/.test(x)) || ps.some((p) => ['辰', '午', '酉', '亥'].includes(p.branch) && ps.filter((q) => q.branch === p.branch).length >= 2);
  const hasRen = ps.some((p) => shenshaNames(p).includes('羊刃'));
  // 羊刃/印 在婚姻页要被归到「日支」上，就必须按日柱与日支藏干判，
  // 不能用全盘的 hasRen：那是柱级判定，别处有羊刃不等于日支有。
  const dayPillar = ps.find((p) => p.key === 'day') || null;
  const renAtDay = !!(dayPillar && shenshaNames(dayPillar).includes('羊刃'));
  const yinInDay = dayHidden.some((h) => /印/.test(h.tenGod));

  const zw = opts.zw && opts.zw.palaces ? opts.zw : null;
  const zwPalace = (name) => (zw ? (zw.palaces || []).find((p) => p.palace === name) || null : null);
  const zwStars = (name) => {
    const p = zwPalace(name);
    if (!p) return [];
    return (p.stars || []).filter((s) => s.type === '主星');
  };
  const zwStarText = (name) => zwStars(name).map((s) => `${s.name}${s.mutagen ? `化${s.mutagen}` : ''}`).join('、');
  const zwHasSha = (name) => {
    const p = zwPalace(name);
    return !!(p && (p.stars || []).some((s) => s.type === '煞星'));
  };
  const zwDaxian = (age) => {
    if (!zw) return null;
    return (zw.daxianList || []).find((d) => Array.isArray(d.ages) && age >= d.ages[0] && age <= d.ages[1]) || null;
  };

  // 出生之前不印年龄：ageNow 要留着负数给下面 curPast='future' 判「运势还没开始」，
  // 但纸面（封面「命主 · 周岁 N」「报告基准 …（周岁 N）」）不能印 −73。
  const ageShown = ageNow < 0 ? null : ageNow;
  const meta = {
    gender: r.input && r.input.gender === 'female' ? '坤造' : '乾造',
    birth: [birth.year, birth.month, birth.day].filter(Boolean).join('.') + (birth.hour != null ? ` · ${['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'][Math.floor((Number(birth.hour) + 1) / 2) % 12]}时` : ''),
    age: ageShown,
    pillars: ps.map((p) => p.ganzhi).join(' '),
    // 命宫无正曜时原来印成「寅（—）」：括号里一个破折号，等于在封面上写「这里缺点东西」。
    // 没有主星就只写地支，括号连同里面的横线一起不出。
    minggong: zw ? `${zw.soul && zw.soul.branch}${zwStarText('命宫') ? `（${zwStarText('命宫')}）` : ''}` : (r.palaces && r.palaces.minggong && r.palaces.minggong.ganzhi) || '',
    shengong: zw && zw.body ? `${zw.body.lands || ''}${zw.body.branch ? `（${zw.body.branch}）` : ''}` : (r.palaces && r.palaces.shengong && r.palaces.shengong.ganzhi) || '',
    structure: `${st.level || ''} ${n1(st.score)} · ${strongest} ${n1(wxPct[strongest])}% · 印 ${n1(g.印)} · 官杀 ${n1(g.官杀)}`,
    baseline: `${nowY}.${String(now.getMonth() + 1).padStart(2, '0')}.${String(now.getDate()).padStart(2, '0')}（${ageShown != null ? `周岁 ${ageShown}` : '早于出生日'}）`,
  };

  return {
    r, opts, birth, now, nowY, birthY, ageNow, ageZhxu, ageAt, curPast, curSpan, curNext, ps, byBranch, wx, wxPct, wxSorted, strongest, weakest,
    f, ys, st, by, g, godRank, favor, avoid, godAt, posOfGod, dayBranch, dayHidden, spouseGod, spouseW,
    dayun, cur, curIdx, liunian, curYear, rel, relList, selfXing, hasRen, renAtDay, yinInDay, zw, zwPalace, zwStars, zwStarText, zwHasSha, zwDaxian, meta,
    dm: (r.dayMaster && r.dayMaster.stem) || ((r.pillars && r.pillars.day && r.pillars.day.stem) || ''),
    dmEl: (r.dayMaster && r.dayMaster.element) || GAN_WX[(r.dayMaster && r.dayMaster.stem) || ''],
  };
}

/* ── 流年与本命的关系（只用来定位「哪一年会动」，不判吉凶） ───────── */
const STEM_HE = { 甲: '己', 己: '甲', 乙: '庚', 庚: '乙', 丙: '辛', 辛: '丙', 丁: '壬', 壬: '丁', 戊: '癸', 癸: '戊' };

function yearRelations(c, year) {
  const gz = yearGz(year);
  const b = gz[1];
  const s = gz[0];
  const out = [];
  const exact = c.ps.find((p) => p.ganzhi === gz);
  const same = c.ps.filter((p) => p.branch === b);
  if (exact) out.push({ type: '伏吟', target: exact.key, text: `与${exact.label}柱伏吟` });
  else if (same.length) {
    if (c.selfXing && ['辰', '午', '酉', '亥'].includes(b)) {
      out.push({ type: '自刑', target: same.length > 1 ? 'day' : same[0].key, text: `与${same.map((p) => p.label).join('、')}支自刑` });
    } else out.push({ type: '同气', target: same[0].key, text: `与${same[0].label}支同气` });
  }
  c.ps.forEach((p) => {
    if (CHONG[b] === p.branch) out.push({ type: '冲', target: p.key, text: `冲${p.label}支` });
    if (LIUHE[b] === p.branch) out.push({ type: '合', target: p.key, text: `合${p.label}支` });
    if (STEM_HE[s] === p.stem) out.push({ type: '干合', target: p.key, text: `天干${s}${p.stem}合` });
  });
  SANHE.forEach((tri) => {
    if (!tri.includes(b)) return;
    const hit = tri.filter((x) => c.ps.some((p) => p.branch === x));
    if (hit.length >= 2) out.push({ type: '三合', target: 'day', text: `与命局${hit.join('')}三合` });
  });
  return out;
}

function relWeight(rels) {
  if (!rels.length) return 0;
  let w = 0;
  rels.forEach((r) => {
    const base = r.target === 'hour' ? 1.5 : 3;
    if (r.type === '冲' || r.type === '自刑' || r.type === '伏吟') w += base;
    else if (r.type === '三合') w += 2;
    else if (r.type === '合' && r.target === 'day') w += 2;
    else if (r.type === '干合' && r.target === 'day') w += 2;
    else w += 0.4;
  });
  return w;
}

/* ── 版 2：骨架 ───────────────────────────────────────────── */
function plateSkeleton(c) {
  const month = (c.r.pillars && c.r.pillars.month) || {};
  const same = c.g.印 + c.g.比劫;
  const other = c.g.食伤 + c.g.财; // 官杀另算，否则「剩下 X% 在官杀」会重复计一遍
  const samePct = same * 10;
  const otherPct = other * 10;
  // 名字的取舍必须和求和的取舍一致：求和把印/比劫、食伤/财整组算进去，
  // 命名就不能按 8% 门槛把 2% 的那一组丢掉——否则「42% 落在比劫」里偷偷含了 2% 的印，
  // 下一段又写「收进来的一侧（印加比劫）占 42%」，同一页自相矛盾。
  // 只要份额 > 0 就点名，让读者能把每段的数加回 100。
  const sameNames = listJoin(['印', '比劫'].filter((k) => c.g[k] > 0));
  const otherNames = listJoin(['食伤', '财'].filter((k) => c.g[k] > 0));
  const guanPct = c.g.官杀 * 10;
  const strongSide = c.g.印 >= c.g.比劫 ? '印' : '比劫';
  const outlet = c.g.食伤 >= c.g.财 ? '食伤' : '财';
  const outletPct = c.g[outlet] * 10;
  const tiao = (c.ys.tiaohou || {});
  const by = c.by || {};
  const sickPct = Number(by.sick && by.sick.pct);
  const remedyPct = Number(by.remedy && by.remedy.pct);
  // 病药可能只算出一头（例如从旺/从弱这类极端盘）：两头都在、且病确实压过药，才走「病重药轻」那句。
  // 只判 pct 大小会把 null 当 0，从而在 by.remedy 为空时去读 .pct：0.88.0 前四张盘里有一张就这么炸了。
  const heavy = !!(by.sick && by.remedy) && Number.isFinite(sickPct) && Number.isFinite(remedyPct) && sickPct > remedyPct;

  const lead = `${c.dm}${c.dmEl}生在${month.branch || ''}月，${c.st.level || ''}。` +
    `十神里 ${n1(samePct)}% 落在${sameNames || '自己这一侧'}，${n1(otherPct)}% 落在${otherNames || '出口这一侧'}，${guanPct >= 1 ? `剩下 ${n1(guanPct)}% 在官杀` : '官杀近乎没有'}。` +
    (heavy
      ? `病在${by.sick.element}（${by.sick.role}）${n1(by.sick.pct)}%，药只有 ${n1(by.remedy.pct)}%：不缺劲头，缺的是把劲往哪儿使。`
      : `结构不算偏，力气有地方去；真正决定走向的，是选哪条路、在哪个时间窗动手。`);

  // 断语版：不出现「十神／旺衰／病药」这类词，只说「收进来的劲」和「使出去的劲」
  const leadPlain = `你是${c.dmEl}性的人，生在${month.branch || ''}月，底子${levelPlain(c.st.level)}。` +
    `把力气分两头看：往回收的占 ${n1(samePct)}%，往外使的占 ${n1(otherPct)}%，${guanPct >= 1 ? `剩下 ${n1(guanPct)}% 是外面推着你的` : '外面几乎没有人推着你走'}。` +
    (heavy
      ? `问题出在${(by.sick && GOD_PLAIN[by.sick.role]) || '一处过旺'}这一头，能补上它的只有 ${n1(by.remedy && by.remedy.pct)}%：你不缺劲头，缺的是把劲往哪儿使。`
      : `两头都有去处，不算偏。真正决定走向的，是选哪条路、什么时候动手。`);

  // 「最重的一组」必须按全盘五组比出来，不能拿印/比劫里较大的那个充数（C10 食伤 47% 时会把比劫说成最重）
  const topGod = Object.keys(c.g).sort((a, b) => (c.g[b] || 0) - (c.g[a] || 0))[0];
  const topPct = (c.g[topGod] || 0) * 10;
  const char1 = topGod === strongSide
    ? `${strongSide}是这张盘最重的一组（${n1(topPct)}%）：${GOD_TRAIT[strongSide]}。`
    : `${strongSide}占 ${n1(c.g[strongSide] * 10)}%，${GOD_TRAIT[strongSide]}；更重的一组是${topGod}（${n1(topPct)}%）。`;
  const char2 = outlet === topGod
    ? `出口这侧最厚的也是这一路：${outletPct < 20 ? '不算厚，想法要变成可交付的东西，得靠流程、合作者和外部截止日期。' : '够用，能靠作品与交付立身。'}`
    : `出口这侧最厚的是${outlet}（${n1(outletPct)}%）：${outletPct < 20 ? '不算厚，想法要变成可交付的东西，得靠流程、合作者和外部截止日期。' : '够用，能靠作品与交付立身。'}`;
  const guan = c.g.官杀 < 0.8
    ? '官杀近零：外面很少有人能真正压住你。你唯一的对手，是自己定的标准。'
    : `官杀 ${n1(c.g.官杀 * 10)}%：外部有规矩可用，也有压力要接。`;

  const charPlain = (topGod === strongSide
    ? `你身上最重的一路，是「${GOD_PLAIN[strongSide]}」：${GOD_TRAIT[strongSide]}。`
    : `你偏重的是「${GOD_PLAIN[strongSide]}」：${GOD_TRAIT[strongSide]}。更重的一组是「${GOD_PLAIN[topGod]}」，占 ${n1(topPct)}%。`) +
    (outlet === topGod ? '往外使的那一头也是这一路' : `往外使的那一头是「${GOD_PLAIN[outlet]}」`) + `：${outletPct < 20 ? '不厚，想法要落地，得靠流程、搭子和一个明确的截止日期。' : '够用，靠作品和交付就能站住。'}`;
  const guanPlain = c.g.官杀 < 0.8
    ? '外面很少有人真能压住你：你唯一的对手，是你自己定的标准。'
    : '外面有规矩可用，也有压力要接，这两样你都躲不开。';

  const blocks = [
    {
      t: 'stats',
      items: [
        { k: '旺衰', plainK: '底子厚薄', v: n1(c.st.score), s: c.st.level || '', n: c.st.basis || '', plainN: '按月令、日支、时支、年支加权算出的相对分' },
        { k: '病 · 药', plainK: '卡点与解法', v: n1(by.sick && by.sick.pct), s: `% → ${n1(by.remedy && by.remedy.pct)}%`, n: by.detail || '', plainN: '卡住的地方有多大，能补回来的有多少' },
        { k: '格局', plainK: '做事的路数', v: c.f.primaryName || '—', plainV: patternPlain(c.f.primaryName), s: c.f.patternScore && c.f.patternScore.score != null ? `${c.f.patternScore.score}/100` : '', n: listJoin((c.f.geju || []).slice(0, 2).map((x) => x.name)), plainN: '按出生月份与透出的那一干定的路子' },
      ],
    },
    {
      t: 'cols',
      items: [
        { k: '用神方向', plainK: '顺与不顺', text: `喜 ${listJoin(c.favor) || '—'}；忌 ${listJoin(c.avoid) || '—'}。${tiao.text || ''}`, plainText: `顺着走的是「${listJoin(c.favor) || '—'}」这一路，逆着走的是「${listJoin(c.avoid) || '—'}」这一路。` },        { k: '调候', plainK: '冷热', text: tiao.narration || '—', plainText: '先把冷热、作息和住处的干湿调匀；这一层比补什么都管用。' },
      ],
    },
    { t: 'prose', h: '性格底层', text: `${char1}${char2}${guan}`, plain: `${charPlain}${guanPlain}` },
    evidence([
      `旺衰 ${n1(c.st.score)}（${c.st.level || '—'}）`,
      `病 ${n1(by.sick && by.sick.pct)}% → 药 ${n1(by.remedy && by.remedy.pct)}%`,
      `格局 ${c.f.primaryName || '—'}`,
      `十神：印 ${n1(c.g.印 * 10)}% / 比劫 ${n1(c.g.比劫 * 10)}% / 食伤 ${n1(c.g.食伤 * 10)}% / 财 ${n1(c.g.财 * 10)}% / 官杀 ${n1(c.g.官杀 * 10)}%`,
    ]),
    {
      t: 'note',
      text: heavy ? '「病重药轻」不等于命差。有病就有药，方向对了，药可以靠行业、环境与人来补。' : '结构只说明默认设置，不说明结果；结果是「结构 × 时间 × 选择」。',
      plain: heavy ? '卡点大、解法小，不等于底子差。只要方向对，缺的那块可以靠行业、环境和身边的人补上。' : '底子只说明出厂设置，不说明结局；结局是「底子 × 时机 × 选择」。',
    },
  ];

  // 双系统核对：只在有紫微结果时出
  if (c.zw) {
    const mingSha = c.zwHasSha('命宫');
    const mingJi = (c.zwStars('命宫') || []).some((s) => s.mutagen === '忌');
    const fuqiSha = c.zwHasSha('夫妻');
    const guanStars = c.zwStarText('官禄');
    const jiStars = c.zwStarText('疾厄');
    // 紫微大限的 ages 是虚岁区间（iztro 对拍口径：戌 5、酉 15、申 25…），
    // 这里必须用 ageZhxu；用 ageNow（周岁）会在生日未到的那一年选到上一格——
    // C03 实测：周岁 41 → 32–41，虚岁 42 → 42–51，与 envelope 的取法相反。
    const daxian = c.zwDaxian(c.ageZhxu);
    const rows = [
      ['内耗', `印 ${n1(c.g.印 * 10)}%${c.selfXing ? ' · 自刑' : ''}`, `命宫 ${c.zwStarText('命宫') || '—'}${mingJi ? ' · 化忌' : ''}${mingSha ? ' · 带煞' : ''}`,
        (c.g.印 >= 2.5 && (mingJi || mingSha)) ? '一致' : (c.g.印 >= 2.5 ? '同向' : '各有侧重')],
      ['中年', `当前 ${c.cur ? c.cur.ganzhi : '—'} ${c.cur && c.cur.luck ? c.cur.luck.tier : ''}`, `大限 ${daxian ? `${daxian.ages[0]}–${daxian.ages[1]} · ${daxian.palace}` : '—'}${mingSha ? ' · 带煞' : ''}`,
        (c.cur && c.cur.luck && /忌/.test(c.cur.luck.tier) && mingSha) ? '一致' : '各有侧重'],
      ['婚姻', `配偶星 ${n1(c.spouseW * 10)}% · 日支${c.dayBranch}${c.dayHidden[0] ? `（${c.dayHidden[0].tenGod}）` : ''}`, `夫妻宫 ${c.zwStarText('夫妻') || '—'}${fuqiSha ? ' · 带煞' : ''}`,
        ((!c.zwStarText('夫妻')) === (c.spouseW < 2.5)) ? '一致' : '各有侧重'],
      ['职业', `${c.f.primaryName || '—'} · 官杀 ${n1(c.g.官杀 * 10)}%`, `官禄 ${guanStars || '—'}`,
        (c.g.官杀 < 1 && /天机|文昌/.test(guanStars)) ? '一致' : '同向'],
      ['健康', `${c.strongest} ${n1(c.wxPct[c.strongest])}% / ${c.weakest} ${n1(c.wxPct[c.weakest])}%`, `疾厄 ${jiStars || '—'}${c.zwHasSha('疾厄') ? ' · 带煞' : ''}`,
        (c.wxPct[c.strongest] > 38 && c.zwHasSha('疾厄')) ? '一致' : '各有侧重'],
    ];
    const diff = rows.find((x) => x[3] === '各有侧重');
    blocks.push({
      t: 'table',
      h: '双系统核对',
      cols: ['项', '八字给出的', '紫微给出的', '结论'],
      rows,
      // 断语版不列这张表：格子里是「印 3%」「月劫格 · 官杀 5%」这种依据口径，
      // 光换表头盖不住，整张压成一句把「哪几项对得上、哪几项力度不同」讲清楚。
      plainDrop: true,
      plainProse: (() => {
        const same = rows.filter((x) => x[3] === '一致' || x[3] === '同向').map((x) => x[0]);
        const diff = rows.filter((x) => x[3] === '各有侧重' || x[3] === '有张力').map((x) => x[0]);
        return `${same.length ? `${same.join('、')}：两边一个意思。` : ''}`
          + `${diff.length ? `${diff.join('、')}：一边看得重一边看得轻，谈不上谁错，按体感取近的那边。` : ''}`;
      })(),
      note: diff
        ? `明显不一致的一处是${diff[0]}：不是谁对谁错，是两套在同一个位置给了不同的力度。把它当作一条可自检的开关：哪一种更贴你自己的实际感受，就先按哪一种读。`
        : '两套没有真正打架的地方：同向的几项，是同一张盘被两种语言各说了一遍；力度不同处，按八字看结构、按紫微看落点。',
    });
  }

  return {
    id: 'skeleton', no: 'II', kicker: 'THE STRUCTURE', title: '这张盘的骨架，一句话',
    plainTitle: '先看这张盘的底子',
    right: `旺衰 ${n1(c.st.score)}`, plainRight: `底子${levelPlain(c.st.level)}`,
    lead, plainLead: leadPlain, blocks,
  };
}

/* ── 版 3：七件事 ─────────────────────────────────────────── */
/* ── 双系统核对 ────────────────────────────────────────────────
   八字看力量怎么分布（十神权重＋旺衰），紫微看事落在哪一宫、谁主管。
   两边同向的，是这张盘的硬结构；打架的，单独摆出来，说明按哪边定方向。
   不合并数值、不取平均：两套体系本来就不共享量纲。
   没有紫微盘时整版不出：缺数据就宁缺，不编。 */
// 大运 × 大限同轴：两套换段的年份本来就不齐——八字按交运日（精确到日），
// 紫微按虚岁（iztro 对拍钉死）。这里取两套边界的并集切段，让读者一眼看到
// 「这一段年份，八字在走哪步运、紫微在过哪一限」，而不是自己拿两张表对年份。
//
// 不合并、不加总：八字给档位（引擎算的），紫微只给宫位与主星（这一层本就不出吉凶）。
// 「两边」一列只说这两件事打不打架，不是把两套折成一个结论。
function alignRows(c) {
  const zw = c.zw;
  if (!zw || !Array.isArray(zw.daxianList) || !zw.daxianList.length) return [];
  const birthY = Number(c.birthY);
  if (!Number.isFinite(birthY)) return [];

  const yearOf = (s) => {
    const m = /^(\d{4})/.exec(String(s || ''));
    return m ? Number(m[1]) : null;
  };
  const bz = (c.dayun || []).map((d, i, arr) => {
    const next = arr[i + 1];
    const from = yearOf(d.fromDate) || (birthY + Number(d.startAge));
    const to = (next && yearOf(next.fromDate) ? yearOf(next.fromDate) - 1 : yearOf(d.toDate)) || (from + 9);
    return {
      from, to,
      ganzhi: d.ganzhi || '',
      ten: d.stemTenGod || '',
      tier: (d.luck && d.luck.tier) || '平',
    };
  }).filter((x) => Number.isFinite(x.from) && Number.isFinite(x.to) && x.to >= x.from);
  if (!bz.length) return [];

  const zx = zw.daxianList.map((d) => {
    const ages = (d.ages || []).map(Number);
    if (ages.length < 2 || !Number.isFinite(ages[0])) return null;
    const palace = (zw.palaces || []).find((p) => p && p.palace === d.palace) || null;
    // 只认六煞。紫微盘里「天哭 / 天虚 / 破碎 / 咸池」这类也标着煞星，
    // 几乎每一限都带一两颗，拿它判「这一限有煞」等于每段都判有。
    const LIUSHA = { 擎羊: 1, 陀罗: 1, 火星: 1, 铃星: 1, 地空: 1, 地劫: 1 };
    const sha = palace && Array.isArray(palace.stars)
      ? palace.stars.filter((s) => s && LIUSHA[s.name]).map((s) => s.name)
      : [];
    return {
      // 虚岁 → 公历年：虚岁 1 岁在出生年。立春前出生时农历年比公历年早一年，
      // 这里按公历年近似，表下注明「可能差一年」，不假装精确到日。
      from: birthY + ages[0] - 1,
      to: birthY + ages[1] - 1,
      palace: d.palace || '',
      main: Array.isArray(d.mainStars) ? d.mainStars.slice(0, 3) : [],
      sha,
    };
  }).filter(Boolean);
  if (!zx.length) return [];

  const lo = Math.max(bz[0].from, zx[0].from);
  const hi = Math.min(bz[bz.length - 1].to, zx[zx.length - 1].to);
  if (!(hi > lo)) return [];

  const cuts = new Set([lo, hi + 1]);
  [...bz, ...zx].forEach((s) => {
    if (s.from > lo && s.from <= hi) cuts.add(s.from);
    if (s.to + 1 > lo && s.to + 1 <= hi) cuts.add(s.to + 1);
  });
  const points = Array.from(cuts).sort((a, b) => a - b);

  const alignOf = (b, z) => {
    const good = /大吉|^吉$/.test(b.tier);
    const bad = /大忌|^忌$/.test(b.tier);
    if (good && !z.sha.length) return '同向偏顺';
    if (bad && z.sha.length) return '同向偏压';
    if (good && z.sha.length) return '一边顺、一边有煞';
    if (bad && !z.sha.length) return '一边压、一边平';
    return '不并判';
  };

  const rows = [];
  for (let i = 0; i < points.length - 1; i += 1) {
    const from = points[i];
    const to = points[i + 1] - 1;
    if (to < from) continue;
    const b = bz.find((s) => s.from <= from && to <= s.to);
    const z = zx.find((s) => s.from <= from && to <= s.to);
    if (!b || !z) continue;
    rows.push([
      `${from}–${to}`,
      `${b.ganzhi}${b.ten ? `·${b.ten}` : ''}（${b.tier}）`,
      `${z.palace}${z.main.length ? `·${z.main.join('')}` : ''}${z.sha.length ? `·煞${z.sha.join('')}` : ''}`,
      alignOf(b, z),
    ]);
  }
  return rows;
}

function plateCross(c) {
  if (!c.zw) return null;

  const rows = [];
  const same = [];
  const clash = [];
  const put = (dim, bz, zw, stance) => {
    rows.push([dim, bz, zw, stance]);
    if (stance === '有张力') clash.push(dim); else same.push(dim);
  };
  // 判定口径跟总览那张小表共用一个：八字看这一路占不占到 25%，紫微看宫位强度够不够 0.5。
  // 两边各用一套阈值，就会出现总览说「三处对不上」、这一页说「一项各说各话」，读者当场对不上账。
  const godStrong = (k) => Number((c.g && c.g[k]) || 0) >= 2.5; // 权重归一到 10，2.5 = 25%

  const stanceOf = (baziStrong, palace) => {
    const pow = c.zw ? zwPalaceStrength(c.zw, palace) : null;
    if (!pow) return '待核';
    const zwStrong = pow.strength >= 0.5;
    if (baziStrong && zwStrong) return '一致';
    if (baziStrong === zwStrong) return '同向';
    if (Math.abs(pow.strength) < 0.5) return '同向';
    return '有张力';
  };
  // ① 事业主线：十神里的官杀，对官禄宫主星
  const careerW = Number(c.g.官杀 || 0);
  const careerStars = c.zwStarText('官禄');
  put('事业主线',
    `官杀 ${n1(c.g.官杀 * 10)}%，${careerW >= 2.5 ? '这一路不轻' : '这一路偏轻'}；食伤 ${n1(c.g.食伤 * 10)}% 另算`,
    careerStars ? `官禄宫 ${careerStars}` : '官禄宫无正曜',
    stanceOf(godStrong('官杀'), '官禄'));

  // ② 财的结构：财星权重，对财帛宫主星与煞
  const wealthW = Number(c.g.财 || 0);
  const wealthStars = c.zwStarText('财帛');
  const wealthFu = c.posOfGod('偏财');
  put('财的结构',
    `财星 ${n1(wealthW * 10)}%（${wealthW >= 2.5 ? '不弱' : '偏弱'}）${wealthFu ? `，偏财在${wealthFu}` : '，偏财不显'}`,
    `${wealthStars || '财帛宫无正曜'}${c.zwHasSha('财帛') ? '，宫见煞' : ''}`,
    stanceOf(godStrong('财'), '财帛'));

  // ③ 感情：配偶星权重，对夫妻宫主星与煞
  const loveStars = c.zwStarText('夫妻');
  const spouseName = c.spouseGod === '财' ? '妻' : '夫';
  put('感情的强弱',
    `${spouseName}星（${c.spouseGod}）${n1(c.spouseW * 10)}%，${c.spouseW >= 2.5 ? '不弱' : '偏弱'}，落在${c.posOfGod(c.spouseGod) || '原局不显'}`,
    `${loveStars || '夫妻宫无正曜'}${c.zwHasSha('夫妻') ? '，宫见煞' : ''}`,
    stanceOf(godStrong(c.spouseGod), '夫妻'));

  // ④ 身体：最强五行，对疾厄宫
  const bodyStars = c.zwStarText('疾厄');
  const bodySha = c.zwHasSha('疾厄');
  const bodyStrong = (c.wxPct[c.strongest] || 0) > 40;
  put('身体的着力点',
    `最弱 ${c.weakest} ${n1(c.wxPct[c.weakest] || 0)}%，最强 ${c.strongest} ${n1(c.wxPct[c.strongest])}%，${bodyStrong || (c.wxPct[c.weakest] || 0) === 0 ? '一头压得很重' : '五气较匀'}`,
    `${bodyStars || '疾厄宫无正曜'}${bodySha ? '，宫见煞' : ''}`,
    stanceOf(bodyStrong, '疾厄'));

  // ⑤ 心性底色：印这一路，对命宫
  const mingStars = c.zwStarText('命宫');
  put('心性底色',
    `印 ${n1(c.g.印 * 10)}%（${(c.g.印 || 0) >= 2.5 ? '不轻' : '偏轻'}），${c.dm}${c.dmEl}日主，${c.st.level || ''} ${n1(c.st.score)}`,
    mingStars ? `命宫 ${mingStars}` : '命宫无正曜',
    stanceOf(godStrong('印'), '命宫'));

  const lead = `同一张盘换一套坐标再看一遍：${same.length} 项指向同一处，${clash.length} 项各说各话。` +    (clash.length
      ? '同向的那几项是这张盘的硬结构，可以直接拿去用；打架的那几项是它留给你的余地：按信号强的一边定方向，弱的一边定节奏。'
      : '五项没有方向性冲突，说明这张盘的内外信号本来就同步，判断可以下得干脆些。');

  const leadPlain = `同一张盘，换一套坐标再看一遍：${same.length} 项说法一致，${clash.length} 项各说各的。` +
    (clash.length
      ? '一致的那几项是这张盘里最硬的部分，可以直接拿去用；不一致的几项是你的余地：按信号强的一边定方向，另一边定节奏。'
      : '这五项没有方向上的冲突，说明里外的信号本来就同步，判断可以下得干脆些。');

  const align = alignRows(c);

  return {
    id: 'cross', no: 'III', kicker: 'CROSS-CHECK', title: '八字与紫微，对得上吗',
    plainTitle: '两套说法，对得上吗',
    right: `${same.length} 项同向 · ${clash.length} 项有张力`, plainRight: `${same.length} 项一致 · ${clash.length} 项不一致`,
    lead, plainLead: leadPlain,
    blocks: [
      // 这张表全是「官杀 / 食伤 / 命宫 / 夫妻宫」的对照，断语版留着等于没改说话方式，整块不出
      {
        t: 'table', h: '逐项核对', cols: ['维度', '八字说的', '紫微说的', '立场'], rows, plainDrop: true,
        plainProse: (() => {
          const same = rows.filter((x) => x[3] === '同向' || x[3] === '一致').map((x) => x[0]);
          const diff = rows.filter((x) => x[3] === '有张力' || x[3] === '各有侧重').map((x) => x[0]);
          return `${same.length ? `${same.join('、')}：两边一个意思。` : ''}`
            + `${diff.length ? `${diff.join('、')}：一边说得很重一边几乎没提，同一件事的两面。` : ''}`;
        })(),
      },
      ...(align.length ? [{
        // 同轴表只给依据版。断语版把两套换段的年份并排列出来，反而比正文更绕：
        // 读者要自己比年份，还要记住哪一列是虚岁。断语版只留一句说明，表留在依据版核对。
        t: 'table', h: '大运 × 大限：同一段年份，两边各说什么',
        cols: ['年份', '八字大运', '紫微大限', '两边'], rows: align, tight: true, plainDrop: true,
        plainProse: '两套换段的年份本来就不齐（一套按交运日、一套按虚岁），长版把边界并在一起列成表；这里只记一句：两边不合并，各看各的。',
      }, {
        t: 'note',
        text: '这张表按两套边界的并集切段，所以每段长短不一（1–10 年），不是算错。紫微这一层只给大限宫位、主星与煞星，本就不出吉凶档位；「两边」一列只判八字档位与「这一限有没有煞」这两件事打不打架，不是把两套折成一个结论。紫微换限按虚岁折公历年，立春前出生可能差一年。',
        plain: '这张表是按两套换段时间并起来切的，所以每段长短不一样，不是算错。紫微那边只说这一限落在哪一宫、有哪些主星，本来就不判好坏；「两边」一列只看两件事顺不顺，不是把两套合成一个结论。',
      }] : []),
      {
        t: 'cols',
        items: [
          {
            k: '对得上的',
            text: same.length
              ? `${listJoin(same)}：两套坐标指向同一侧。这部分可以当结构用，不必反复验。`
              : '五项里没有一项完全同向，说明这张盘的内外信号本就不同步：谈不上坏，只是慢。',
            plainText: same.length
              ? `${listJoin(same)}，两套说法指向同一边。这几项可以当底子用，不必反复验。`
              : '这五项里没有一项完全对得上，说明里外信号本来就不齐：谈不上坏，只是慢。',
          },
          {
            k: '对不上的',
            text: clash.length
              ? `${listJoin(clash)}：一边强、一边弱。这类分歧不取平均，用信号强的一边定方向，用弱的一边定节奏与耐心。`
              : '没有出现方向性冲突，剩下的差异只是措辞不同，不是结论不同。',
            plainText: clash.length
              ? `${listJoin(clash)}，两边指的不是同一处：一边说有、一边说一般，或者一强一弱。这类分歧不取中间值，按强的一边定方向，另一边定节奏和耐心。`
              : '没有方向上的冲突，剩下的差别只是说法不同，不是结论不同。',
          },
        ],
        plainH: '两套说法对照',
      },
      evidence([
        `对照维度：${rows.length} 项`,
        `同向：${same.length ? listJoin(same) : '—'}`,
        `有张力：${clash.length ? listJoin(clash) : '—'}`,
      ]),
      {
        t: 'note',
        text: '两套体系不共享量纲：八字数十神权重与旺衰，紫微看宫位与星曜组合。所以只对照，不合并、不取平均、不相加。下判断时以同向那几项为准，有张力的留作观察位，过一段现实再回看。',
        plain: '两套说法各算各的：一套数力气怎么分，一套看事情落在哪头。所以只对照，不合并、不取平均、不相加。下判断时以对得上的那几项为准；对不上的留着观察，过一段回看。',
        plainH: '两套说法怎么用',
      },
    ],
  };
}

function sevenThings(c) {
  const items = [];
  const yin = c.g.印;
  const bi = c.g.比劫;
  const cai = c.g.财;
  const guan = c.g.官杀;
  const shi = c.g.食伤;
  const curTier = c.cur && c.cur.luck ? c.cur.luck.tier : '';
  const caiKu = c.f.caiKu || {};
  const kuText = caiKu.verdict || (caiKu.closed ? '财有库，门关着' : '财星虚透，来得快去得也快');
  const geju = c.f.primaryName || '';

  // P1 内耗
  {
    const score = 3 + yin * 1.25 + (c.selfXing ? 1.2 : 0) + (guan < 0.8 ? 0.8 : 0) + (c.hasRen ? 0.3 : 0);
    items.push({
      key: 'neihao', score,
      p: 'P1',
      title: guan < 0.8 ? '真正的阻力在自己身上' : '先把内耗的口子收住',
      plainTitle: '力气大多耗在自己身上',
      actionTitle: '一年只做一件事',
      sub: '标准是自己定的，想得比做得多',
      plainSub: '标准是你自己定的，想得总比做得多',
      body: (() => {
        const top = Object.keys(c.g).sort((a, b) => (c.g[b] || 0) - (c.g[a] || 0))[0];
        const yinTop = (c.g.印 || 0) >= (c.g[top] || 0);
        return `印 ${n1(yin * 10)}%${c.posOfGod('印') ? `（${c.posOfGod('印')}）` : ''}，` +
          (yinTop ? '是你最重的一组，默认动作是「先想明白再动」。' : `不是最重的一组（最重的是${top} ${n1((c.g[top] || 0) * 10)}%）——印这一路不重，但「先想明白再动」的习惯还在。`) +
          (c.selfXing ? '地支又见自刑，一件事会在同一处反复磨，外人看不见，你自己最清楚。' : '') +
          (guan < 0.8 ? '官杀近零：外面很少有人真能压住你，标准只能自己定，也就容易一直觉得「还不够」。' : '官杀有分量，外部的截止日期反而帮你收口。');
      })(),
      plainBody: '你最费劲的地方在自己身上：凡事想先想明白，标准还定得很高。' +
        (c.selfXing ? '同一件事会在一个地方反复磨，外人看不见，你自己最清楚。' : '') +
        (guan < 0.8 ? '外面几乎没人真能压住你，标准只能自己定，也就容易一直觉得「还不够」。' : '外面有截止日期推着你，反而是帮你收口的那只手。'),
      ev: [`印 ${n1(yin * 10)}%${c.posOfGod('印') ? `（${c.posOfGod('印')}）` : ''}`, c.selfXing ? '地支自刑' : '', `官杀 ${n1(guan * 10)}%`].filter(Boolean),
      action: '你缺的不是想法，是收口：三条线同时开着，等于三条都做不完。',
      actionPlain: '想法你不缺，缺的是收口：同时开三条线，三条都做不完。',
      steps: [
        '把眼下想做的事写满一页，只留一件，其余划掉',
        '纠结超过十分钟，就发一条消息或打一个电话，去换真实信息',
        '每季度末回看一次：留下那件推进了没有，没有就换方法',
      ],
      avoid: '同时开三条线，再用「都在推进」安慰自己',
      watch: '年底回看有没有一个能拿出来的成品',
    });
  }

  // P2 资产
  {
    const score = 2.6 + bi * 0.95 + (cai < 2 ? 1 : 0) + (caiKu.closed ? 0.6 : 0) + (/忌/.test(curTier) ? 0.8 : 0);
    items.push({
      key: 'zichan', score,
      p: 'P2',
      title: bi >= 2.2 ? '重资产十年，钱被「家」吃掉' : '钱要留在能交付的一侧',
      plainTitle: bi >= 2.2 ? '这十年的钱，大多花在「家」和「一起干」上' : '钱要放在能拿得回来的地方',
      actionTitle: '先留够一年的开销',
      sub: bi >= 2.2 ? '买了可以，别借钱买' : '先有现金流，再谈配置',
      plainSub: bi >= 2.2 ? '房子可以买，别借钱买。' : '先有稳定进账，再谈怎么放',
      body: `比劫 ${n1(bi * 10)}%、财 ${n1(cai * 10)}%，${kuText}。` +
        (c.cur
          ? (/忌/.test(curTier) ? `当前 ${c.cur.ganzhi} 落在忌神上，这十年是「守成段」，不是「扩张段」。` : `当前 ${c.cur.ganzhi} 不算逆风，但也不宜把现金流压死。`)
          : '眼下没有正在走的那十年，钱的事按结构看：不宜把现金流压死。') +
        (bi >= 2.2 ? '同辈、合伙、分利是你绕不开的场景，钱最容易在「一起干」和「不好意思谈」上漏掉。' : ''),
      plainBody: (bi >= 2.2
        ? '你和同辈、合伙、分钱这件事绑得很紧：钱最容易漏在「一起干」和「不好意思谈」上。'
        : '你花钱不算冲动，但钱要放在能拿得回来的那一头。') +
        (/忌/.test(curTier) ? '这十年是守的时候，不是扩的时候。' : '眼下不算逆风，可也别把现金流用光。'),
      ev: [`比劫 ${n1(bi * 10)}%`, `财 ${n1(cai * 10)}%`, kuText].filter(Boolean),
      action: `钱这一头不是赚得少，是压得太死：留出能动的部分，比多赚一笔更顶用。`,
      actionPlain: `钱这一头卡在压得太死，不在赚得少：先留出能动的钱，再谈加码。`,
      steps: [
        `先把「${CASH_MONTHS} 个月固定开支」算成一个具体数字，写在纸上`,
        '任何合伙，签之前把退出条款先写出来，双方各签一份',
        '房产只按自住标准挑，不看投资回报',
      ],
      avoid: '加杠杆上第二套、第三套',
      watch: '每年看一次负债率与现金流，看有没有哪个月靠借新还旧',
    });
  }

  // P3 婚姻
  {
    const score = 2.3 + (c.spouseW < 2 ? 1.8 : 0.9) + (c.selfXing ? 0.4 : 0) + (c.zw && c.zwHasSha('夫妻') ? 0.5 : 0);
    const spousePos = c.posOfGod(c.spouseGod);
    const zh = c.dayHidden[0] ? c.dayHidden[0].tenGod : '';
    const spouseLabel = c.spouseGod === '财' ? '妻星' : '夫星';
    items.push({
      key: 'hunyin', score,
      p: 'P3',
      title: loveStory(c).title,
      plainTitle: loveStory(c).plainTitle,
      actionTitle: c.spouseW < 2 ? '界线由你亲口划' : '给「定下来」一个年份',
      sub: c.spouseW < 2 ? '人是对的，节奏是错的' : `关系里${LOVE_PAIR}`,
      plainSub: c.spouseW < 2 ? '人对不对另说，节奏先错位了' : '关系里你出力多，被照顾得少',
      body: `${spouseLabel}（${c.spouseGod}）${n1(c.spouseW * 10)}%${spousePos ? `，落在${spousePos}` : '，原局不显'}；日支${c.dayBranch}${zh ? `坐${zh}` : ''}。` +
        (c.spouseW < 2 ? '配偶星不重，问题在「用力不对」：你用力在标准上，不在相处上。' : '配偶星不弱，感情里有实际助益，不只靠感觉。') +
        (c.zw ? `紫微夫妻宫 ${c.zwStarText('夫妻') || '—'}：本体的质量不差，卡点在节奏与边界。` : ''),
      plainBody: (c.spouseW < 2
        ? `${loveStory(c).head}，问题出在用力的地方：你把劲用在「标准」上，没用在「相处」上。`
        : `${loveStory(c).head}，${loveStory(c).linePlain}`) +
        (c.zw ? '另一套说法也指同一件事：本身的质量不差，卡的是节奏和边界。' : ''),
      ev: [`${spouseLabel} ${n1(c.spouseW * 10)}%${spousePos ? `（${spousePos}）` : ''}`, `日支 ${c.dayBranch}${zh ? `（${zh}）` : ''}`, c.zw ? `夫妻宫 ${c.zwStarText('夫妻') || '—'}` : ''].filter(Boolean),
      action: '卡住的不是有没有人，是边界一直没摊开：没谈过的边界，最后都变成对方的考题。',
      actionPlain: '卡住的地方在边界一直没摊开说：没谈过的地方，最后都变成对方的考题。',
      steps: [
        '母亲与伴侣之间的话，由你亲口说，不转述、不代传',
        '给「定下来」一个具体年份，不要给一个感觉',
        '每次冲突先写三行：事实、我的诉求、我能让的那一步',
      ],
      avoid: '让母亲替你做决定，再让伴侣承担结果',
      watch: '一年后回看那句话是不是你自己说出口的，不是别人替你转的',
    });
  }

  // P4 职业
  {
    const score = 3.6 + (guan > 0.8 ? 0.4 : 0) + (shi > 0.8 ? 0.4 : 0);
    items.push({
      key: 'zhiye', score,
      p: 'P4',
      title: guan < 1 ? '资质与技术的窄门，忌投机' : '在组织里做难而可交付的事',
      plainTitle: guan < 1 ? '靠手艺和证书走要资质的行当，别赌' : '在单位里做难而拿得出手的事',
      actionTitle: '每年添一样硬资格',
      sub: guan < 1 ? '走证书、作品、专业口碑这条路' : '拿位置，也拿结果',
      plainSub: guan < 1 ? '证书、作品、口碑，这条路慢，但稳' : '位置要有，结果也要有',
      body: `格局 ${geju || '—'}，官杀 ${n1(guan * 10)}%、食伤 ${n1(shi * 10)}%。` +
        (shi >= 0.8 ? '你有「做出来」的一面，靠作品与专业口碑立得住，而且越走越稳。' : '表达与交付不是主武器，靠流程、位置与可靠性更稳。') +
        (guan < 1 ? '纯管理岗会空：手上得有一件自己动手的事，否则容易被架空。' : '有组织与规则可用，适合在体系里拿资源、带项目。'),
      plainBody: (shi >= 0.8 ? '你有「亲手做出来」的一面：靠作品和专业口碑就能站住，而且越走越稳。' : '表达和交付不是你的主武器，靠流程、位置和靠谱更稳。') +
        (guan < 1 ? '纯管人会空：手上得有一件自己动手的活，不然位置坐不稳。' : '单位里的规矩对你是能用的，适合拿资源、带项目。'),
      ev: [`格局 ${geju || '—'}`, `官杀 ${n1(guan * 10)}%`, `食伤 ${n1(shi * 10)}%`],
      // 45 是写死的：本盘下一次换运是 38 或 51 岁，那句「45 岁前」跟大运对不上。
      // 换运年 = c.curNext（curStart + 10）；没有当前大运（起运前 / 已走完）就不出这句。
      action: `这一条的关键不是选对路，是别在半路换路：换一次，前面几年就白攒。${c.ageNow < 0 ? '这一条按结构给，不看当下处境。' : c.curNext == null ? '这一条按结构给：本盘眼下没有正在走的那十年。' : c.ageNow >= c.curNext - 2 ? '这个阶段不必再为头衔付代价。' : `${c.curNext} 岁前不急着当纯管理者。`}`,
      actionPlain: `这一条卡在半路换路：换一次，前面几年就白攒。${c.ageNow < 0 ? '这一条按结构给，不看当下处境。' : c.curNext == null ? '这一条按结构给：这张盘眼下没有正在走的那十年。' : c.ageNow >= c.curNext - 2 ? '到这一步，头衔已经不值当你再为它让步。' : `${c.curNext} 岁前不急着做纯管理。`}`,
      steps: [
        '每年新增一项硬资质或一个可展示的作品，写进日历而不是愿望清单',
        '方向锁三年，只改方法不改赛道',
        (c.ageNow < 0 ? '以「做难而可交付的事」为主线，不急着转纯管理' : c.curNext == null ? '以「做难而可交付的事」为主线' : c.ageNow >= c.curNext - 2 ? '以「做难而可交付的事」为主线，不必为了头衔改道' : `${c.curNext} 岁前以「做难而可交付的事」为主线，不急着转纯管理`),
      ],
      avoid: '追风口、两年换一个赛道',
      watch: '三年后有没有一个别人能指着说「这是他做的」的东西',
    });
  }

  // P5 健康
  {
    const maxPct = c.wxPct[c.strongest] || 0;
    const hs = healthStory(c);
    const axisEl = hs.axisEl;
    const score = 1.2 + (maxPct > 38 ? 1.1 : 0.4) + ((c.wxPct[c.weakest] || 0) < 5 ? 0.8 : 0) + (c.zw && c.zwHasSha('疾厄') ? 0.4 : 0);
    const SHORT = { 木: '肝', 火: '心', 土: '脾', 金: '肺', 水: '肾' };
    const a = EL_ORGAN[c.strongest] || EL_ORGAN.火;
    const b = EL_ORGAN[axisEl] || EL_ORGAN.水;
    items.push({
      key: 'jiankang', score,
      p: 'P5',
      title: `${SHORT[c.strongest]}与${SHORT[axisEl]}，是同一条轴`,
      plainTitle: '一个偏多、一个偏少，其实是同一件事',
      actionTitle: '先把睡眠固定下来',
      sub: `${c.strongest} ${n1(maxPct)}% · ${axisEl} ${n1(c.wxPct[axisEl] || 0)}%，${({ 火: '燥', 水: '寒', 土: '湿', 木: '滞', 金: '干' })[c.strongest] || '旺'}是共同原因`,
      plainSub: hs.sub,
      body: `${c.strongest} ${n1(maxPct)}%、${axisEl} ${n1(c.wxPct[axisEl] || 0)}%${((c.wxPct[c.weakest] || 0) === 0 && c.weakest !== axisEl) ? `、${c.weakest} 0%` : ''}，传统取象把这几个当一件事：${({ 火: '燥', 水: '寒', 土: '湿', 木: '滞', 金: '干' })[c.strongest] || '旺'}。` +
        `${c.strongest === '火' ? '燥在上则失眠、心悸、眼干口苦；燥在下则便秘、小便不畅、皮肤干。' : `${a.sign}；${b.sign}。`}` +
        '方向只有一个：把缺的那一头补回来，把过旺的那一头降下去。',
      plainBody: `${hs.root}。${hs.fix}`,
      ev: [`${c.strongest} ${n1(maxPct)}%`, `${axisEl} ${n1(c.wxPct[axisEl] || 0)}%`, ((c.wxPct[c.weakest] || 0) === 0 && c.weakest !== axisEl ? `${c.weakest} 0%（缺泄压阀）` : ''), c.zw && c.zwHasSha('疾厄') ? '疾厄宫带煞' : ''].filter(Boolean),
      action: '这一路修的是节律，不是症状：睡够但时间乱，等于没睡；情绪没有出口，补什么都打折扣。',
      actionPlain: '这一路从节律入手，症状是结果：睡够了但时间乱，等于没睡；情绪没有出口，补什么都打折扣。',
      steps: [
        '固定入睡与起床时间，前后不超过一小时',
        '每天足量饮水，少辛辣、少酒：这两条比补品有用',
        '代谢与泌尿系检查排进年度体检，别等有症状',
      ],
      avoid: '靠意志力硬扛失眠，把药当解决方案',
      watch: '连续两个月记睡眠，看有没有一周三次以上入睡超过半小时',
    });
  }

  // P6 出身
  {
    const score = 1.2 + (c.zw && c.zwHasSha('父母') ? 0.6 : 0);
    const fuPos = c.posOfGod('偏财');
    const muPos = c.posOfGod('正印');
    items.push({
      key: 'chushen', score,
      p: 'P6',
      title: '父严母强，文凭有用',
      plainTitle: '父亲的规矩，母亲的托底',
      actionTitle: '把家里的标准，和自己的分开',
      sub: '家里给了底，也给了标准',
      plainSub: '起点不算低，标准也不低',
      body: `父看偏财${fuPos ? `（${fuPos}）` : '（原局不显）'}，母看正印${muPos ? `（${muPos}）` : ''}。` +
        (c.g.印 >= c.g.财 ? '母亲这一侧的分量更重：家里实际的决策者、也是你一生的兜底人。' : '父亲这一侧更显：规矩、标准、方向感多来自他。') +
        (c.f.primaryName && /印/.test(c.f.primaryName) ? '学历与文凭在你身上是真有用的，不是装饰。它对应的是「被认可的专业身份」。' : '学历够用即可，真正起作用的是能交付的证书与作品。'),
      plainBody: (c.g.印 >= c.g.财 ? '家里真正拿主意的是母亲，她也是你这一生的托底。' : '父亲那一侧更显，规矩和方向大多来自他。') +
        (c.f.primaryName && /印/.test(c.f.primaryName) ? '读书这条路在你身上是真有用的，不是摆设。它对应的是「被人认可的身份」。' : '学历够用就行，真正起作用的是拿得出手的证书和作品。'),
      ev: [`偏财 ${n1(c.g.财 * 10)}%${fuPos ? `（${fuPos}）` : ''}`, `正印 ${n1(c.g.印 * 10)}%${muPos ? `（${muPos}）` : ''}`, `格局 ${geju || '—'}`],
      action: '不是要跟他们翻脸，是要把两把尺子分开：混着用，你怎么做都显得不够。',
      actionPlain: '不用跟他们翻脸，也不用照单全收：两把尺子分开拿，混着用你怎么做都显得不够。',
      steps: [
        '写一张两列表：他们要你成为的 / 你确实做得好的',
        '每年主动放下一条「他们要的」，并当面说出来',
        '把「我确实做得好」的那几条，变成能交付的东西',
      ],
      avoid: '用反抗证明独立，那还是在按他们的剧本走',
      watch: '写完这张表，有几条是从「我确实做得好」来的',
    });
  }

  // P7 子女
  {
    const score = 0.6 + (guan < 0.8 ? 0.6 : 0);
    items.push({
      key: 'zinv', score,
      p: 'P7',
      title: guan < 0.8 ? '子女偏晚，数量不作断' : '子女缘不薄，重在养',
      plainTitle: guan < 0.8 ? '孩子的事偏晚，几个不作断' : '和孩子缘分不薄，重在怎么养',
      actionTitle: guan < 0.8 ? '个数不硬断，先备好时间' : '把「怎么养」排在「要不要」前面',
      sub: '结构只说早晚与轻重',
      plainSub: '只讲早晚和轻重，不讲个数',
      body: (guan < 0.8
        ? '男命看官杀，原局官杀近零，子女星不显：结构上偏晚、偏少，具体数量与性别受太多非命理因素影响，这条不硬断。'
        : '官杀有分量，子女星不弱；关系里更像「有要求、也有托底」的那一方。') +
        (c.zw ? `紫微子女宫 ${c.zwStarText('子女') || '—'}${c.zwHasSha('子女') ? '，带煞：养育过程比想象中费心。' : '。'}` : ''),
      plainBody: (guan < 0.8
        ? '孩子这一头在你这张盘上很轻：结构上偏晚、偏少。具体几个、是男是女，受太多跟命理无关的事影响，这条我不硬断。'
        : '孩子这一头不轻：你和孩子的关系，更像「有要求、也托得住」的那一方。') +
        (c.zw ? '另一套说法里，养孩子的过程比想象中费心。' : ''),
      ev: [`官杀 ${n1(guan * 10)}%`, c.zw ? `子女宫 ${c.zwStarText('子女') || '—'}` : ''].filter(Boolean),
      action: '这件事最怕的不是晚，是被排进日程之后，每一年都变成一次失败的提醒。',
      actionPlain: '晚本身不要紧；最怕的是排进日程之后，每一年都变成一次失败的提醒。',
      steps: [
        '近五年不把生育写进硬计划，先不设年份指标',
        '先把底盘稳住：住处、现金流、与伴侣的沟通方式',
        '真要准备时，先做一次体检与一次财务盘点',
      ],
      avoid: '按年份打卡，把这件事变成又一项待办',
      watch: '不设指标；看的是底盘稳不稳，而不是到没到点',
    });
  }

  items.sort((a, b) => b.score - a.score);
  // 置信度跟着证据走，不再按名次发牌（旧写法 CONF = [95,90,85,85,80,75,65] 是常量，
  // 四张盘逐字相同）。三项输入：本条分数在本盘内的相对位置、证据条数、是否有两套系统同指。
  const smax = items.length ? Math.max(...items.map((x) => Number(x.score) || 0)) : 0;
  const smin = items.length ? Math.min(...items.map((x) => Number(x.score) || 0)) : 0;
  items.forEach((x, i) => {
    const v = Number(x.score) || 0;
    const rel = smax > smin ? (v - smin) / (smax - smin) : 0.5;
    const evN = Array.isArray(x.ev) ? x.ev.filter(Boolean).length : 0;
    const both = Array.isArray(x.ev) && x.ev.some((t) => /紫微|宫/.test(String(t))) ? 1 : 0;
    x.p = `P${i + 1}`;
    x.conf = Math.round(Math.min(96, Math.max(55, 56 + rel * 24 + Math.min(evN, 4) * 3 + both * 4)));
  });

  return {
    id: 'seven', no: 'IV', kicker: 'PRIORITY INDEX', title: '七件事，按要紧程度排',
    plainTitle: '七件事，按要紧的排',
    right: 'P1 — P7', plainRight: '七条',
    lead: '排序依据不是「哪条更玄」，而是三条硬标准：动到的宫位权重、是否到位、两个系统是否同时指向。右侧是置信度，不是概率预测：它表示「这条结构有多确定」，不是「一定会发生」。',
    plainLead: '这七条按「要紧程度」排，不看哪条更玄，看三件事：牵扯的面有多大、是不是已经发生、两套说法是不是都指向它。右边的三个字只说明这条有多确定，跟会不会发生没关系。',
    blocks: [
      { t: 'list', items: items.map((x) => ({ key: x.key, p: x.p, title: x.title, sub: x.sub, text: x.body, ev: x.ev, conf: x.conf, plainTitle: x.plainTitle, plainSub: x.plainSub, plainText: x.plainBody })) },
      evidence([
        `排序前二：${items[0].title}（${items[0].conf}%） / ${items[1].title}（${items[1].conf}%）`,
        `七条置信度：${items.map((x) => `${x.p} ${x.conf}%`).join(' / ')}`,
        `结构：${c.st.level || '—'}（${n1(c.st.score)}）；格局 ${c.f.primaryName || '—'}`,
      ]),
      { t: 'note', text: `P1 与 P2 是一件事的两面：${items[0].title}（一个向内），${items[1].title}（一个向外）。这两条处理好了，P3 到 P7 会自己松动。`, plain: `第一条和第二条是一件事的两面：一个往里，一个往外。这两条理顺了，后面五条会自己松。` },
    ],
    items,
  };
}

/* ── 版 4：复盘 + 三段人生 ───────────────────────────────── */
// 一张盘的运程上界（岁）：末步大运起点 + 9。流年、婚期窗、回顾节点都必须落在这一段里。
// 不设这道界时，同一份 PDF 里总览说「基准年不在本盘运程内」，版四却在排 100 岁的节点、
// 版七在排 116–131 岁的婚期——三页各说各的。
function lifeEnd(c) {
  return c.dayun && c.dayun.length ? Number(c.dayun[c.dayun.length - 1].startAge) + 9 : 90;
}

// 出生那一条原来写死「未土助燥、火气偏旺」——那是 C01 一张盘的话，16/17 盘照着印，
// 寒湿盘（X01 / C05 / C10）一边在骨架写「寒湿」、一边在这里说「容易上火」，自相矛盾。
// 按该盘 climate.kind 取一句体质实话（两版共用一句：这句话本来就该是口语）。
const CLIMATE_BIRTH = {
  燥热: '偏燥热，容易上火、皮肤干',
  燥: '偏干，皮肤嗓子容易干',
  温热: '偏湿热，容易闷和长痘',
  湿滞: '偏湿，容易困重、舌苔厚',
  寒湿: '偏寒湿，手脚凉、怕冷',
  寒: '偏寒，手脚凉、精力起得慢',
  平和: '不偏，毛病多跟着作息走',
};
function climateBirth(c) {
  const cl = (c.r && c.r.climate) || c.climate || {};
  return { kind: CLIMATE_BIRTH[cl.kind] ? cl.kind : '平和', body: CLIMATE_BIRTH[cl.kind] || CLIMATE_BIRTH.平和 };
}

function plateReview(c) {
  const nodes = [];
  const pushNode = (year, title, note, conf, score, plainTitle, plainNote) => {
    if (year < c.birthY || year > c.nowY) return;
    // 100 岁以上不再列人生节点。1900 年的盘会一直排到 126 岁，
    // 纸上就出现「126 岁：工作、住处或一段稳定关系挪了一次」这种句子——
    // 谁读到都知道不是给自己写的。这一截本来也没有可用的信息量。
    if (year - c.birthY > 100) return;
    const hit = nodes.find((n) => n.year === year);
    if (hit) {
      // 同一年既是交运又是关键流年时两段会并成一条：并的时候留一个停顿，
      // 直接首尾相接会读成「推得动。这一步的底色…动到的主要是…」一长串
      if (note) hit.note = `${hit.note}　${note}`;
      if (plainNote) hit.plainNote = `${hit.plainNote || ''}　${plainNote}`;
      hit.conf = Math.max(hit.conf, conf);
      hit.score = Math.max(hit.score, score);
      return;
    }
    nodes.push({ year, age: c.ageAt(year), title, note, conf, score, plainTitle: plainTitle || title, plainNote: plainNote || note });
  };

  // 出生：童年那一段不是空白，气候与印重从第一年就在
  const cb = climateBirth(c);
  const muLine = c.g.印 >= 2.5 ? '母亲主导生活细节，父亲更多是「一个标准」。' : '家里的照顾是够的，标准也不算松。';
  const muLinePlain = c.g.印 >= 2.5 ? '生活里的细节多是母亲在管，父亲更像「一个标准」。' : '家里的照顾够用，标准也不算松。';
  pushNode(c.birthY, '出生　童年的底色', `生在${(c.ps[1] && c.ps[1].branch) || '本命'}月，${cb.body}。${muLine}`, 80, 1.5,
    '出生　最早的那点底子',
    `体质${cb.body}。${muLinePlain}`);

  // 大运交接
  c.dayun.forEach((d) => {
    const y = c.birthY + Number(d.startAge || 0);
    if (y <= c.birthY || y > c.nowY) return;
    const tier = (d.luck && d.luck.tier) || '';
    const head = /大吉/.test(tier) ? '顺水的一步' : (/大忌/.test(tier) ? '最需要收着走的一步' : '平运的一步');
    const why = (d.luck && d.luck.reasons && d.luck.reasons[0]) || '';
    pushNode(y, `交${d.ganzhi}运　${head}`, `${d.stemTenGod || ''}运，${why || '喜忌按干支折算'}。这一步的底色，决定了这十年「推得动」还是「推不动」。`, 85, /大忌/.test(tier) ? 3.6 : (/大吉/.test(tier) ? 3.2 : 2.8),
      `交${d.ganzhi}运　${/大吉/.test(tier) ? '顺的那一步' : (/大忌/.test(tier) ? '最该收着走的一步' : '不好不坏的一步')}`,
      `${d.ganzhi}这十年${/大忌/.test(tier) ? '偏难，得收着走' : (/大吉/.test(tier) ? '顺着走，推得动' : '不温不火，更多看你自己在做什么')}。这一段定下的调子，后面几段都照着走。`);
  });

  // 关键流年：只挑有冲、自刑、伏吟、日支合、干合的年份
  // 冲在十年里会来好几趟，标题和句子按「第几趟」轮换；拿年份取模会落成一串相同的句子
  let moveSeq = 0;
  // 同一页里的「冲」不只一条，逐条给不同的事实点：动到哪一宫 × 这一页里第几次
  // 以前八条共用四句轮换，2007 和 2019 会逐字相同，读者一眼就看出是模板
  const MOVE_HEAD_FOR = {
    year: ['家里的事重排一次', '住处或环境换一次', '身边的长辈有变动'],
    month: ['工作或住处挪一次', '换岗或换城市', '一段稳定关系要重谈'],
    day: ['自己的节奏换一次', '作息和状态变一次', '想做的事换了方向'],
    hour: ['手上的事被打断一次', '行程或项目被搅一次', '手上的活要重新排期'],
  };
  // 依据版的标题单开一套：带「冲哪一支」，是指标口径。断语版用 MOVE_HEAD_FOR 的人话。
  // 两版共用一个数组时，plainGaps 会把标题判成「照抄」——同一句话在两版里各说一遍，等于没改写。
  const MOVE_HEAD_EV = {
    year: ['年支被冲：环境与长辈的事', '年支被冲：住处要换一次', '年支被冲：家里的事重排'],
    month: ['月支被冲：工作或居所要挪', '月支被冲：换岗或换城市', '月支被冲：稳定关系要重谈'],
    day: ['日支被冲：自己的状态要变', '日支被冲：作息与方向调整', '日支被冲：想做的那件事转向'],
    hour: ['时支被冲：手上的项目中断', '时支被冲：行程被打乱', '时支被冲：手上的活要重排'],
  };
  const MOVE_WHAT = {
    year: ['住处、家里的安排或身边的长辈换了一次', '住处搬了一次，或家里的事重新排过', '身边的长辈那一头有变动，家里的安排跟着变'],
    month: ['工作、住处或一段稳定关系挪了一次', '换了岗、换了城市，或一段稳定关系重新谈条件', '工作或住的地方调了一次，关系也跟着重排'],
    day: ['你自己的作息、状态，或想做的那件事变了', '作息和状态变了一次，想做的事换了方向', '你自己的节奏被打乱，原来那套过法不管用了'],
    hour: ['手上的项目或行程被打断了一次', '行程或手上的项目被搅了一次，得重新排期', '手上的活被打断，计划要重排一次'],
  };
  // 第一次出现给通用对策；同一宫位第二次再冲，给能照着做的那一条
  const MOVE_ADVICE = {
    year: ['这一动多半是家里的事重排，别急着对抗。', '先定好新住处的通勤，别等搬完再算。'],
    month: ['要办的事尽量挪到顺的年份，别硬扛。', '换之前把交接写清楚，别留尾巴。'],
    day: ['先把自己的作息稳住，位置自然会调。', '把原来的日程砍掉三成，留出空档。'],
    hour: ['提前留出余量，别把行程排满。', '留一条能改期的备选。'],
  };
  const targetSeen = { year: 0, month: 0, day: 0, hour: 0 };
  const plainSeen = {}; // 断语版里同一类「定」出现第几次
  // 同一类事在同一页出现第 2、3、4 次，各给一句不同的说法：八条里三条逐字相同，读者会当成模板
  const PLAIN_FIRST = {
    自刑: '同一种情绪、同一类事在原地打转，外人看不见，你自己最清楚。',
    伏吟: '同一类事再来一次，考的是你这次怎么接，而不是它有多难。',
    干合: '一段关系、一个岗位或一笔钱被按下来：过程未必顺，但结果留下了。',
    合: '关系、岗位或一笔投入，会在这一年定下来。',
    三合: '几股力气并到一处，适合把事做成。',
  };
  const PLAIN_AGAIN = {
    自刑: ['同一处又磨了一遍：别急着换方向，先把旧账收干净。', '还在原地磨：能拖的就拖后，别加新承诺。', '第三次绕回同一处：这一回先停手，不再往前推。'],
    伏吟: ['同一类事第二次来，考的是你这次怎么接，而不是它有多难。', '又转回同一处：这次别再按老办法接。', '第三次绕回来：说明上一回没收尾，先把旧账清掉。', '还在重复：换一种接法，别用上次那套。'],
    干合: ['这一回多和钱或岗位绑在一起：合同、投入、名分会一起落定。', '再落一次：大多是合同续签、岗位再调，或又添一笔投入。', '第三次还是同一处：先算清账，再谈新的。'],
    合: ['这一回更像是把一件事正式认下来：名分、手续、承诺会落地。', '又一次把旧事重新认一遍：手续、名分、承诺要再走一遍。', '第三次还是「定」：这次定的是早就该定的那件。'],
  };
  // 依据版同页第二次的口吻与断语版不同：它不解释情绪，只交代「这一回落在哪」。
  // 每条留 4 个说法：一页最多能塞四五个同类节点（C09 的干合就出现四次）。
  const EV_AGAIN = {
    自刑: ['自刑再叠：同一处又磨一遍。先收旧账，别再加新承诺。', '第三次绕回同一处：这一回先停手，别再往前推。', '第四次还在原地：把旧账一次结清，别再添新的。'],
    伏吟: ['伏吟再来：同一件事第二次走，考的是这次怎么接。', '第三次绕回来，多半是上一回没收尾：先把旧账清掉。', '第四次又走一遍：说明同一套办法一直没换，换一种接法。', '第五回还是它：别再按老路子接，先停一轮。'],
    干合: ['再合一次：合同续签、岗位再调，或又添一笔投入，落定的是同一类事。', '第三次还是同一处：先算清账，再谈新的。', '第四次又落在这：把上一笔的收尾做完，再谈下一笔。', '第五回仍是这一处：别再添新合同，先把手里的做完。'],
    合: ['又一次「定」：这回定的是早就该定的那件。', '第三次还是「定」：手续、名分要再走一遍。', '第四次仍是「定」：这回把上次没走完的手续补齐。', '第五回还在「定」：说明前面几回都没真正落地。'],
  };
  // 只扫运程覆盖内的年份：原来扫到 nowY，1900 年生的盘会排出 92/96/100 岁的节点，
  // 末步大运只到 88 岁——排出来的是脱了运的干支，纸上却当成人生节点讲。
  const scanEnd = Math.min(c.nowY, c.birthY + lifeEnd(c));
  for (let y = c.birthY + 1; y <= scanEnd; y += 1) {
    if (c.ageAt(y) < 14) continue;
    const rels = yearRelations(c, y);
    const w = relWeight(rels);
    if (w < 2) continue;
    const major = rels.find((x) => ['冲', '自刑', '伏吟'].includes(x.type)) || rels.find((x) => x.type === '干合' && x.target === 'day') || rels.find((x) => x.type === '合' && x.target === 'day') || rels[0];
    const eff = PALACE_EFFECT[major.target] || '生活重心';
    // 冲的标题按「所冲的位置」分（年支/月支/日支/时支各三条）。
    // 以前六个年份全写「一次明显的位移」，只有地支换字，同一页读下来像模板刷的；
    // MOVE_HEAD_FOR 早就备好了，断语版在用，依据版一直没接上。
    const head = major.type === '冲'
      ? (MOVE_HEAD_EV[major.target] || MOVE_HEAD_EV.month)[(targetSeen[major.target] || 0) % 3]
      : major.type === '自刑' ? '自刑叠加：同一处又磨了一遍'
        : major.type === '伏吟' ? '同一柱又走了一遍'
          : major.type === '干合' ? '定关系，或一笔大投入'
            : major.type === '合' ? '定下来的一件事' : '三合起势';
    const plainHeadList = major.type === '自刑' ? ['同一处又磨一遍']
      : major.type === '伏吟' ? ['同一类事再来一遍']
        : major.type === '干合' ? ['把关系定下来，或一笔大投入']
          : major.type === '合' ? ['这一年把一件事定下来'] : ['几股劲并到一处'];
    const isMove = major.type === '冲';
    const seq = isMove ? moveSeq++ : 0;
    // 冲的说法（标题 / 正文 / 尾句）统一从 moveStory 取，版 VIII 的时间窗用的是同一个函数
    const mv = isMove ? moveStory(eff, seq) : null;
    const tidx = isMove ? (targetSeen[major.target] || 0) % 3 : 0;
    const plainHead = mv
      ? `${(MOVE_HEAD_FOR[major.target] || MOVE_HEAD_FOR.month)[tidx]}`
      : plainHeadList[0];
    const ageY = c.ageAt(y);
    // 对策按「同支第几次」轮换：原来用 min(次数,1)，于是第 3、4 次冲同一支时
    // 又是第二句——X01 一页四个冲日支，四句话里三句逐字相同。取模才是真轮换。
    const advList = MOVE_ADVICE[major.target] || MOVE_ADVICE.month;
    const adv = advList[(targetSeen[major.target] || 0) % advList.length] || advList[0] || '';
    // 断语版只说年龄与发生了什么，不把「冲日支」这类指标带进正文（那是指标，不是人话）
    // 非冲的条目也会在同一页出现两次（干合两次、合日支两次）：第二次换一句能对上的说法，
    // 不然 2010 与 2020 逐字相同，读起来就是模板。
    let plainNote;
    let evAgain = '';
    if (isMove) {
      plainNote = `${ageY} 岁：${(MOVE_WHAT[major.target] || MOVE_WHAT.month)[tidx]}。${adv}`;
    } else {
      const seen = plainSeen[major.type] || 0;
      plainSeen[major.type] = seen + 1;
      const againList = PLAIN_AGAIN[major.type] || [];
      // 没有第二句可换的类型（如三合）就老老实实说第一次那句：硬拼「还是你自己这一头」
      // 会得到「还是你自己这一头。几股力气并到一处」，前后不是一件事。
      const again = seen > 0 && againList.length > 0;
      const body = again
        ? againList[(seen - 1) % againList.length]
        : (PLAIN_FIRST[major.type] || '几股力气并到一处，适合把事做成。');
      plainNote = `${again
        ? (major.type === '自刑' || major.type === '伏吟' ? '还是你自己这一头' : '又落在同一处')
        : `动到的主要是${eff}`}。${body}`;
      // 依据版也有同一个问题：C03 的 2010/2020、C09 的 2004/2024 都是干合，note 逐字相同。
      if (again) {
        const ev = EV_AGAIN[major.type];
        if (ev && ev.length) evAgain = ev[(seen - 1) % ev.length];
      }
    }
    if (isMove) targetSeen[major.target] = (targetSeen[major.target] || 0) + 1;
    const noteBase = major.type === '冲' ? '冲不一定坏，但它会挪动，当时大多是「被迫换位置」。'
      : major.type === '自刑' ? '同一种情绪或同一类事在原地打转，外人看不见，你自己最清楚。'
        : major.type === '伏吟' ? '伏吟主重复：同一类事再来一次，考的是你这次怎么接。'
          : major.type === '干合' ? '合日主：一段关系、一个岗位或一笔钱被按下来，过程未必顺，结果留下了。'
            : major.type === '合' ? '合主定：关系、岗位或一笔投入，会在这一年被按下来。' : '三合把几股力气并到一处，适合成事。';
    // 尾句按「第几次冲」轮换（MOVE_TAIL 四条）。原来六条冲全用 noteBase 那一句，
    // 只有前半句换地支，读下来是同一段话刷了六遍。
    // 同一宫位在这一页第 2 次以后被冲，不再重复「动到的多是X」那半句：
    // X01 一页四个冲日支，四行都写着「冲日支，动到的多是你自己或身边最亲的人」，
    // 只是尾句不同——一眼就能看出是同一个模板套了四遍。改成本页按「第几趟」轮换的短句，
    // 用的是 MOVE_HEAD 那几条现成说法，不新增词条。
    const note = isMove && targetSeen[major.target]
      ? `${major.text}——${mv.head}。${MOVE_TAIL[(targetSeen[major.target] + 'ymhd'.indexOf(major.target[0])) % 4]}`
      : `${major.text}，动到的多是${eff}。${evAgain || (isMove ? mv.tail : noteBase)}`;
    pushNode(y, `${yearGz(y)}年　${head}`, note, major.type === '冲' ? 85 : (major.type === '自刑' ? 80 : 70), w,
      `${yearGz(y)}年　${plainHead}`, plainNote);
  }

  // 当前年单独点出来（如果已有节点就补一句）
  if (c.curYear) {
    const y = c.curYear.year;
    if (nodes.some((n) => n.year === y)) {
      const n = nodes.find((x) => x.year === y);
      if (c.selfXing) {
        n.note = `${n.note}今年是内耗峰值：睡不好、心悸、对现状不满，都不加新承诺。`;
        n.plainNote = `${n.plainNote || n.note}今年是最耗的一段：睡不好、心慌、对现状不满。这一年别再加新的承诺。`;
      }
    }
  }

  nodes.sort((a, b) => a.year - b.year);
  const picked = nodes.slice();
  while (picked.length > 9) {
    let idx = -1;
    let min = Infinity;
    picked.forEach((n, i) => {
      if (i === 0 || i === picked.length - 1) return;
      if (n.score < min) { min = n.score; idx = i; }
    });
    if (idx < 0) break;
    picked.splice(idx, 1);
  }

  const startAge = (c.r.dayun && c.r.dayun.startAge && c.r.dayun.startAge.years) || 6;
  // 三段人生：起运 → 当前大运前 → 当前 → 之后（压成三段）。三段必须首尾相接。
  // 原来 !c.cur 时把 startAge+30 当边界，边界那一步大运既不在 before 也不在 after，
  // 整 10 年凭空消失（1900 盘缺 39–48 岁），range 标签还写成「9 — 38 岁」。
  // 现在按索引切：before / 边界那一段 / after，边界段单独成中间段。
  const NUM_CN = ['零', '一', '二', '三', '四', '五'];
  const phases = [];
  const curIdx = c.cur
    ? c.dayun.findIndex((d) => Number(d.startAge) === Number(c.cur.startAge))
    : c.dayun.findIndex((d) => Number(d.startAge) >= startAge + 30);
  const before = curIdx > 0 ? c.dayun.slice(0, curIdx) : [];
  const mid = (!c.cur && curIdx >= 0) ? c.dayun[curIdx] : null;
  const after = curIdx >= 0 ? c.dayun.slice(curIdx + 1) : [];
  const tierOf = (list) => {
    const s = list.reduce((a, d) => a + (Number(d.luck && d.luck.score) || 0), 0) / (list.length || 1);
    return s > 1 ? '顺' : (s < -1 ? '收' : '平');
  };
  if (before.length) {
    const t = tierOf(before);
    const end = Number(before[before.length - 1].startAge) + 9;
    phases.push({ range: `${startAge} — ${end} 岁`, title: `${before.length * 10} 年${t === '顺' ? '顺' : (t === '收' ? '收' : '过渡')}`, text: `${before.map((d) => d.ganzhi).join('、')}：${t === '顺' ? '这几步大运给的是推力，前二十年的底子就是这时候立起来的。' : (t === '收' ? '这几步走得不轻松，但把该练的基本功练了。' : '不好不坏，更多靠自己在做什么。')}`,
      plainText: `${t === '顺' ? '这一段是往上推的，你前二十年的底子，就是这时候立起来的。' : (t === '收' ? '这一段走得不轻松，但该练的基本功都在这里练了。' : '这一段不好不坏，更多看你自己在做什么。')}` });
  }
  if (c.cur) {
    const t = tierOf([c.cur]);
    phases.push({ range: `${c.cur.startAge} — ${Number(c.cur.startAge) + 9} 岁`, title: t === '收' ? '唯一要收的一段' : (t === '顺' ? '推得动的一段' : '承前启后的一段'), text: `${c.cur.ganzhi}（${c.cur.stemTenGod || ''}）：${(c.cur.luck && c.cur.luck.reasons && c.cur.luck.reasons.join('；')) || ''}。${t === '收' ? '谈不上灾，只是「必须收力」：把这段当「冲刺前的准备」，别当「冲刺」。' : '这一段适合把长期计划铺开，但也别把运气当能力。'}`,
      plainText: `${t === '收' ? '这一段要收着走：把它当「冲刺前的准备」，别当「冲刺」。' : '这一段适合把长期计划铺开，但也别把运气当自己的能力。'}` });
  } else if (mid) {
    // 没有「当前大运」的盘（出生在基准年之后，或基准年已过大运末尾）：
    // 边界那 10 年也要有一段，否则三段之间有缺口。
    const t = tierOf([mid]);
    const s = Number(mid.startAge);
    const future = c.curPast === 'future';
    phases.push({
      range: `${s} — ${s + 9} 岁`,
      title: future ? '还没走到的一段' : '已经过完的一段',
      text: `${mid.ganzhi}${mid.luck && mid.luck.tier ? `（${mid.luck.tier}）` : ''}：${future ? `这一段要到 ${c.birthY + s} 年才开始，先按结构看，不给当下的建议。` : `这一段已经走完${t === '收' ? '，走得不轻松' : (t === '顺' ? '，是往上推的' : '，不好不坏')}；回头看对得上，才拿来校准后面的判断。`}`,
      plainText: future ? '这一段还没开始，先按结构看，不谈眼下的建议。' : `这一段已经走完${t === '收' ? '，走得不轻松' : (t === '顺' ? '，是往上推的' : '，不好不坏')}。回头对得上，再来信后面的。`,
    });
  }
  if (after.length) {
    const t = tierOf(after);
    const hasJi = after.some((d) => /吉/.test((d.luck && d.luck.tier) || ''));
    const title = t === '顺' ? '重新松开' : (hasJi ? '先稳，再松开' : '还得再稳一段');
    const text = `${after.slice(0, 3).map((d) => `${d.ganzhi}${d.luck && d.luck.tier ? `（${d.luck.tier}）` : ''}`).join('、')}：${hasJi ? '第二次机会在这里，但前提是前面那段没把身体和现金流耗空。' : '不急着翻盘，先把上一段留下的账收干净。'}`;
    phases.push({ range: `${after[0].startAge} 岁之后`, title, text,
      plainText: `${hasJi ? '第二次机会在这里，前提是前面那一段没把身体和钱耗空。' : '不急着翻盘，先把上一段留下的账收干净。'}` });
  }

  return {
    id: 'review', no: 'V', kicker: 'RETROSPECT', title: '已经走过的路',
    plainTitle: '已经走过的那段路',
    // 出生年份晚于当前年（2099 这类盘）时不能写成「2099 到 2026」，那是倒着走的区间；
    // 运程在基准年之前就走完时（1900 这类盘）也不能写到 2026——节点只排到 88 岁，
    // 右标写到 2026 就成了「1900 到 2026」却一条 1988 年之后的节点都没有。
    right: c.birthY > c.nowY ? `${c.birthY}（尚未开始）` : `${c.birthY} — ${scanEnd}`,
    plainRight: c.birthY > c.nowY ? `${c.birthY} 起` : `${c.birthY} 到 ${scanEnd}`,
    lead: '下面是大运与流年推出来的节点，标了置信度。拿它来校准我：对得上的，后面几年可以信；对不上的直接说，我改口径。用法是校准，不是结论。',
    plainLead: '这些年份是按运程推出来的。请拿来跟我对：对得上的，后面几年可以信；对不上的直接说，我改口径。跟别处不一样的年份我会标出来。它的用法是对账，不是结论。',
    blocks: [
      { t: 'timeline', items: picked, ageConvention: 'solar' },
      { t: 'cols', h: `${NUM_CN[phases.length] || phases.length}段人生`, items: phases.map((p) => ({ k: p.range, v: p.title, text: p.text, plainText: p.plainText })), kind: 'phase' },
      evidence([
        picked.length
          ? `节点数：${picked.length}（${picked[0].year}–${picked[picked.length - 1].year}）`
          : '节点数：0（本页不列）',
        `高置信节点：${picked.filter((x) => x.conf >= 80).map((x) => x.year).join('、') || '—'}`,
        `${phases.length} 段：${phases.map((p) => `${p.range} ${p.title}`).join(' / ') || '—'}`,
      ]),
      {
        t: 'note',
        // 没有当前大运时不能说「X–Y 这段」，更不能说「Z 岁之后的好运」——那是给未来下断言。
        text: c.curSpan
          ? `${c.curSpan} 这段是收着走的。别当成判决书，它更像长跑里的调整期。把这一段走稳，${c.curNext} 岁之后的好运才有支点。`
          : (c.curPast === "future"
            ? "这张盘出生年份晚于今年，运程段还没轮到。下面写的都是「会怎样」，不是「正在怎样」，别拿它当现在的判决。"
            : c.curPast === "past"
              ? "这张盘的大运已经走完了。关于大运的话当回顾看，不是眼下的判断。"
              : "这一段是收着走的。别当成判决书，它更像长跑里的调整期。"),
        plain: c.curSpan
          ? `${c.curSpan} 这段是收着走的。别当成判决书，它更像长跑里的调整期：这一段走稳了，${c.curNext} 岁之后的好运才有支点。`
          : (c.curPast === "future"
            ? "这张盘生得比今年晚，运程段还没轮到。下面写的都是「会怎样」，不是「正在怎样」。"
            : c.curPast === "past"
              ? "这张盘的几段十年已经走完了。下面那些话当回顾看，不是眼下的判断。"
              : "这一段是收着走的。别当成判决书，它更像长跑里的调整期。"),
      },
    ],
  };
}

/* ── 版 5：你从哪里来 ─────────────────────────────────────── */
function plateOrigin(c) {
  const fu = c.g.财;
  const mu = c.g.印;
  const fuPos = c.posOfGod('偏财');
  const muPos = c.posOfGod('正印');
  const zwFu = c.zw ? c.zwStarText('父母') : '';
  const zwTian = c.zw ? c.zwStarText('田宅') : '';

  const details = [];
  const strongPct = c.wxPct[c.strongest] || 0;
  const weakPct = c.wxPct[c.weakest] || 0;
  if (strongPct >= 38 && weakPct <= 12) {
    const axisEl = c.strongest === '火' && (c.wxPct['水'] || 0) < 20 ? '水' : c.weakest;
    details.push({ claim: `体质${({ 火: '偏燥', 水: '偏寒', 土: '偏湿', 木: '偏滞', 金: '偏干' })[c.strongest] || '偏旺'}`, conf: 85, basis: `${c.strongest} ${n1(strongPct)}%、${axisEl} ${n1(c.wxPct[axisEl] || 0)}%，${c.strongest === '火' ? '燥而少水' : '偏而少制'}` });
  }
  if (mu >= fu) details.push({ claim: '家里话语权在母亲', conf: 90, basis: `正印 ${n1(mu * 10)}%${muPos ? `（${muPos}）` : ''}，重于偏财 ${n1(fu * 10)}%` });
  const moved = c.relList.some((x) => /冲/.test(x)) || c.ps.some((p) => shenshaNames(p).includes('驿马'));
  if (moved) details.push({ claim: '有过一次搬迁或长期离家', conf: 70, basis: `${listJoin(c.relList.filter((x) => /冲/.test(x)).slice(0, 2)) || (c.ps.some((p) => shenshaNames(p).includes('驿马')) ? '命带驿马' : `${c.ps.map((p) => p.branch).join('')}`)}，冲与驿马并见` });
  if (fu < 2 || (c.g.印 >= 2.5 && fu < 3)) details.push({ claim: '父亲话少，但影响深', conf: 75, basis: `偏财 ${n1(fu * 10)}%${fuPos ? `（${fuPos}）弱` : '不显'}，母亲一侧更显` });
  if (/印/.test(c.f.primaryName || '') || mu >= 2) details.push({ claim: '文凭在你身上是有用的', conf: 80, basis: `正印 ${n1(mu * 10)}%，${c.f.primaryName || ''}，印为喜用则学历可兑现` });
  if (zwFu) details.push({ claim: '家里不是世家，但有一份稳定职业身份', conf: 75, basis: `紫微父母宫 ${zwFu}` });

  const six = [
    ['父', '偏财', fuPos || '原局不显', fu < 2 ? '弱' : '中', fu < 2 ? '有形无势：人在、影响在，亲近感薄' : '有分量，标准与方向多来自他'],
    ['母', '正印', muPos || '—', mu >= 3 ? '极强' : (mu >= 2.5 ? '强' : '中'), mu >= 2.5 ? '家里实际的决策者，一生的兜底人' : '有支撑，但不必事事依赖'],
    ['兄弟', '比劫', c.posOfGod('比劫') || '—', c.g.比劫 >= 2.5 ? '中上' : '中', c.g.比劫 >= 2.5 ? '同辈缘厚，也最容易在分利上翻车' : '同辈关系不密，关键时候能借力'],
    ['配偶', c.spouseGod === '财' ? '正/偏财' : '官杀', c.posOfGod(c.spouseGod) || '—', c.spouseW >= 2.5 ? '中' : '弱', c.spouseW >= 2.5 ? '出现在工作圈或同辈里' : '出现得晚，或需要主动创造场景'],
    ['子女', '官杀', c.posOfGod('官杀') || '原局无', c.g.官杀 >= 1 ? '中' : '无', c.g.官杀 >= 1 ? '得力，但要求也高' : '晚得；数量不作断'],
  ];

  // 断语版里「偏财 / 正印 / 比劫」是术语。六亲表这张在断语版也要出，
  // 所以星列换成白话说——位置还是同一个位置，只是不给它派名字。
  // 注意：键是「具体十神名」（偏财/正印/比肩…），和 claims.js 导出的分类键（印/比劫/食伤/财/官杀）不是一套，
  // 所以不能沿用 GOD_PLAIN 这个名字，否则块内遮蔽外层、拿错表还不报错。
  const SIX_PLAIN = { 偏财: "资源位", 正财: "资源位", "正/偏财": "资源位", 正印: "托底位", 偏印: "托底位", 比劫: "同辈位", 官杀: "规矩位", 食伤: "表达位" };

  const hasStanding = mu >= 2 || /印|官/.test(c.f.primaryName || '');
  const lead = (hasStanding
    ? '家里不是世家，但有一份稳定的职业身份在撑着。这决定了你的起点不低，也决定了你后来一直在找「一份能立住的身份」。'
    : '家里给的是基本盘，不是资源：起点普通，好处是没有太多「必须接着干」的包袱，路得自己选。') +
    (mu >= fu ? '母亲是家里实际的决策者，也是你一生的兜底人。' : '父亲给的是规矩与方向，母亲给的是缓冲。');
  const plainLead = (hasStanding
    ? '家里不是大族，但有一份稳当的职业身份撑着。所以你的起点不算低；也所以，你后来一直在找「一个能立住的身份」。'
    : '家里给的是基本盘，不是资源：起点普通，好处是没有太多「必须接着干」的包袱，路得自己挑。') +
    (mu >= fu ? '真正拿主意的是母亲，她也是你这一生的托底。' : '父亲给的是规矩和方向，母亲给的是缓冲。') +
    // 这一版的长文是整块按需加载的（report 只在依据版注入），断语版若只留两句导语，
    // 整页就剩两列加一行，八成的纸是空的。补三句：讲来源、讲两套标准、讲这页不下吉凶。
    '这一页只讲来源，不讲吉凶。家里给的底子、早年的习惯、你后来一遇压力就退回去的那套反应，都在这。' +
    '两边标准不一样，你从小就在两套标准之间切换：一套讲规矩，一套讲兜底。' +
    '看清这些，是为了知道哪一块能改、哪一块只能接受——而不是把出身当成结论。';

  return {
    id: 'origin', no: 'VI', kicker: 'ORIGIN', title: '你从哪里来',
    plainTitle: '你的底子从哪里来',
    right: '出身 · 六亲 · 学历', plainRight: '家里 · 亲人 · 读书',
    lead, plainLead,
    blocks: [
      {
        t: 'cols',
        items: [
          { k: '家庭结构', text: `父看偏财${fuPos ? `（${fuPos}）` : '（原局不显）'}：${fu < 2 ? (/干/.test(fuPos) ? '位置是有的，但整体分量不重：话有分量，日常存在感薄，更像「一个标准」，而不是「一个人」。' : '分量轻，存在感更多是「一个标准」而不是「一个人」。') : '有分量，说话压得住场，也讲规矩。'}母看正印${muPos ? `（${muPos}）` : ''}：${mu >= 2.5 ? '极强，通根透干，是家里真正的决策者。' : '有支撑，但不至于事事插手。'}${zwFu ? `紫微父母宫 ${zwFu}。` : ''}`,
            plainText: `父亲那一侧${fu < 2 ? '人在、影响也在，但日常里感觉薄，更像一条标准，算不上一个人。' : '有分量，说话压得住场，也讲规矩。'}母亲那一侧${mu >= 2.5 ? '她才是家里真正拿主意的人。' : '有支撑，但不至于事事插手。'}${zwFu ? '按另一套说法，父母那一头也是「有身份、有规矩」的。' : ''}` },
          { k: '学历与学业', text: `印 ${n1(mu * 10)}%${/印/.test(c.f.primaryName || '') ? `、格局 ${c.f.primaryName}` : ''}：${mu >= 2.5 ? '读书这条路走得通，学历不是装饰，是「被认可的专业身份」。' : '学历够用，真正起作用的是证书、作品与可交付的成果。'}${zwTian ? `田宅宫 ${zwTian}：房子是「打」出来的，不是继承来的。` : ''}`,
            plainText: (mu >= 2.5 ? '读书这条路你走得通：文凭有用，它是一个「被人认可的身份」。' : '学历够用就行，真正起作用的是证书和做出来的东西。') + (zwTian ? '房子大多是自己挣的，家里给的没那么多。' : '') },
        ],
      },
{ t: 'table', h: '三条可核对的细节', cols: ['说法', '置信度', '依据'], rows: details.slice(0, 5).map((d) => [d.claim, `${d.conf}%`, d.basis]), plainDrop: true,
  // 原来这段是写死的「家里的标准、你对钱的态度、在压力下先做什么」，
  // 跟表里那几条 claim 完全对不上，行数也不一定是三条（有的盘两行、有的五行）。
  // 改成从 rows 现取，条数按实际长度说。
  plainProse: (() => {
    const ds = details.slice(0, 5).map((d) => String(d.claim || '').replace(/。$/, '')).filter(Boolean);
    const CN = ['零', '一', '两', '三', '四', '五', '六', '七', '八', '九'];
    const cnt = `${CN[ds.length] || ds.length}件`;
    return ds.length
      ? `这张盘里有${cnt}事最容易自己核对：${ds.join('；')}。这里不给把握程度——对不对得上，你自己回想一下比标个百分比准。`
      : '这张盘没有需要单独核对的条目。';
  })() },
    { t: "table", h: "六亲星位速查", cols: ["六亲", "星", "落位", "强弱", "读法"],
      // plainKeepTerm 那个标志从来没有读取方（applyEdition 的 table 分支只认 plainNote/plainCols/plainRows），
      // 留着是假开关：以后谁给这张表补 plainRows，星列照样被换掉，而标志看着还在保护它。
      // 现在给真的 plainRows，星列在断语版换成白话说。
      plainCols: ["六亲", "这一类", "落位", "强弱", "读法"],
      plainRows: six.map((x) => [x[0], SIX_PLAIN[x[1]] || "关系位", x[2], x[3], x[4]]),
      rows: six,
      note: '六亲只论「星的有无与厚薄」，论不到具体的人怎么想。父母的年纪与身体状况不在盘上，我不做推测。',
      plainNote: '父母兄弟这几个位置，只看得出一段关系是厚是薄，看不出具体的人在想什么。他们的年纪、身体，盘上没有，我不猜。' },
      evidence([
        `偏财（父）${n1(c.g.财 * 10)}% / 正印（母）${n1(c.g.印 * 10)}%`,
        `年柱 ${c.ps[0] ? c.ps[0].ganzhi : '—'} · 月柱 ${c.ps[1] ? c.ps[1].ganzhi : '—'}`,
        `可核对细节：${details.slice(0, 3).map((d) => d.claim).join('、') || '—'}`,
        c.zw ? `紫微父母 ${c.zwStarText('父母') || '—'} / 田宅 ${c.zwStarText('田宅') || '—'}` : '',
      ]),
    ],
  };
}

/* ── 版 6：事业 ───────────────────────────────────────────── */
function plateCareer(c) {
  const shi = c.g.食伤;
  const guan = c.g.官杀;
  const cai = c.g.财;
  const bi = c.g.比劫;
  const yin = c.g.印;
  const top = c.godRank.slice(0, 2);
  const bottom = c.godRank.slice(-2);
  const strongTxt = top.map((k) => `${k}（${n1(c.g[k] * 10)}%）`).join('、');
  const weakTxt = bottom.map((k) => `${k}（${n1(c.g[k] * 10)}%）`).join('、');
  const guanStars = c.zw ? c.zwStarText('官禄') : '';

  const role = guan < 1
    ? '技术／专业出身，正在或应该转到「带项目、带小团队」的位置。纯管理者不适合你：你必须有一件自己动手的活，否则会空。'
    : '在组织里做「难而可交付」的事：拿位置，也拿结果；不做只传话的中间层。';
  const level = /忌/.test((c.cur && c.cur.luck && c.cur.luck.tier) || '')
    ? `${c.cur.ganzhi} 这十年是「稳中取层」，不是「冲高层」。${c.curNext ? `第二次上台阶在 ${c.curNext} 岁之后。` : '下一次上台阶要等下一段大运。'}`
    : '这一段可以往上走一层，但先把「可交付」的东西做厚，别先要头衔。';
  const rhythm = shi >= 0.8
    ? '表达与交付是你的节奏：方向锁三年不动，只改方法；频繁换方向=把积累清零。'
    : '节奏偏稳：先把流程与可靠性做成口碑，再谈扩张。';

  // 职业结构概率：按十神权重与宫位给的相对份额，不是预测
  const raw = [
    ['技术／专业岗', 14 + yin * 3.2 + shi * 4 + (/天机|文昌/.test(guanStars) ? 4 : 0), `印 ${n1(yin * 10)}% + 食伤 ${n1(shi * 10)}%，靠「我做得出」立身`],
    ['体制内／国企', 10 + guan * 6 + yin * 1.4 + (c.ps.some((p) => shenshaNames(p).includes('将星')) ? 3 : 0), `印 ${n1(yin * 10)}%${c.ps.some((p) => shenshaNames(p).includes('将星')) ? ' + 将星' : ''}：走技术岗编制或专业序列，不靠管人`],
    ['金融／风控／审计', 8 + cai * 5 + (c.zw && /太阴|武曲/.test(c.zwStarText('财帛')) ? 4 : 0), `财 ${n1(cai * 10)}%，财帛宫 ${c.zw ? (c.zwStarText('财帛') || '—') : '—'}`],
    ['自营技术型小团队', 6 + bi * 2.5 + cai * 1.5 + shi * 1.5, `比劫 ${n1(bi * 10)}%、财 ${n1(cai * 10)}%：做得成，但必须书面约定退出条款`],
    ['教育／研究／培训', 3 + yin * 0.8 + (/文昌/.test(guanStars) ? 2 : 0), `印 ${n1(yin * 10)}%，文昌${/文昌/.test(guanStars) ? '在官禄' : '不显'}：收入天花板低，适合副业或阶段性选择`],
  ];
  const total = raw.reduce((a, x) => a + x[1], 0);
  const scaled = raw.map((x) => ({ name: x[0], v: Math.max(5, Math.round(x[1] / total * 100 / 5) * 5), why: x[2] }));
  scaled.sort((a, b) => b.v - a.v);
  scaled[0].v += 100 - scaled.reduce((a, x) => a + x.v, 0);
  const jobRows = scaled.map((x) => [`${x.v}%`, x.name, x.why]);

  const avoid = [];
  if (cai < 2) avoid.push(['纯销售提成制', `财 ${n1(cai * 10)}% 且${c.spouseW < 2 ? '虚透' : '不厚'}：钱来得急也去得急，容易被月度数字磨掉。`, '钱来得急也去得急，容易被每个月的数字磨掉。', '只靠提成、没有底薪的活']);
  if (c.f.caiKu && c.f.caiKu.closed) avoid.push(['需要垫资的重资产生意', `${c.f.caiKu.verdict || '财有库，门关着'}：压进去的是现金，出来的是账期。`, '压进去的是现金，回来的是账期。', '要自己先垫钱的生意']);
  if (bi >= 2) avoid.push(['朋友合伙但无书面退出条款', `比劫 ${n1(bi * 10)}%：分利是你的常态，也是最容易翻车的地方。`, '分钱是你这里的常态，也是最容易翻车的地方：先把退出条款写下来。', '和朋友合伙，却不写退出条款']);
  if (guan < 1) avoid.push(['纯管理岗', `官杀 ${n1(guan * 10)}%：没有抓手，位子坐不稳。`, '手上没有一件自己动手的活，位子坐不稳。', '只挂名、不带兵的管人岗']);
  // 三条必须凑齐：空盘时若只补一次，这一版就只剩两条，claim 数也跟着不齐。
  const FALLBACK = [
    ['靠应酬与关系换单', '食伤不厚、印偏重：你不是不能喝这杯酒，是这杯酒换不来复利。', '这杯酒能喝，但换不来什么长进。', '靠饭局和关系换单'],
    ['高频交易与短线投机', '这盘的优势在「可交付」，不在「快进快出」；赚的是时间的钱，不是波动的钱。', '你的优势在「拿得出来的东西」，不在「快进快出」；赚的是时间的钱，不是波动的钱。', '短线进出、快进快出'],
    ['全部收入押在同一份工资上', '结构不偏的时候，真正的风险不是偏，是「只有一条路」：收入、身份、人际挂在同一处，一出事就全黑。', '结构不偏的时候，风险不在偏，在「只有一条路」：收入、身份、人际都挂在同一处，一有变动就全黑。', '把所有收入押在同一份工资上'],
  ];
  for (const f of FALLBACK) {
    if (avoid.length >= 3) break;
    avoid.push(f);
  }

  const ln = c.liunian.slice(0, 3);
  // 原来「不宜大动」不管吉凶，固定拿前两年当区间，又把吉年列成动窗口——同一句里
  // 「别动」的年份和「能动」的年份会重叠。现在只让忌年进「不宜」，吉年一律从窗口里剔掉。
  const badYears = ln.filter((x) => x.luck && /忌|凶/.test(x.luck.tier || '')).map((x) => x.year);
  const good = c.liunian
    .filter((x) => x.luck && /吉/.test(x.luck.tier || '') && !badYears.includes(x.year))
    .map((x) => `${x.year} ${x.ganzhi}`);
  const span = (arr) => (arr.length ? `${arr[0]}${arr.length > 1 ? `–${arr[arr.length - 1]}` : ''}` : '');
  const head = span(ln.map((x) => x.year)) || String(c.nowY);
  // 大运没走到（起运在未来）或已经走完（2099 / 1900 这类盘）时，不给当下的动与不动：
  // 那时「接下来这几年」根本不成立，原来会照抄一句「（2026–2027）不适合大动」。
  const judge = !c.cur
    ? (c.curPast === 'future'
      ? `本盘起运在 ${c.birthY + Number((c.dayun[0] && c.dayun[0].startAge) || 0)} 年，事业这一段到那时才成立；现在只把「可交付的一版」这个标准立起来，不谈动与不动。`
      : '本盘那几段十年已经走完，事业这一页只作回顾：上面那几步给的是当时的结构，不是眼下的建议。')
    : (badYears.length
      ? `${badYears.length > 1 ? `${span(badYears)} 这几年` : `${span(badYears)} 这一年`}不宜大动：把手上的东西做成「可交付的一版」，比换赛道划算。` +
        (good.length ? `真正的动窗口在 ${good.slice(0, 3).join('、')}。` : '动窗口在下一个大运，先把身体与现金流守住。')
      : `${ln.length > 1 ? `${head} 这几年` : `${head} 这一年`}结构上没有硬压力：把东西做成「拿得出手的一版」，比换赛道划算。` +
        (good.length ? `值得试的是 ${good.slice(0, 3).join('、')}。` : '先守住现金流，等下一个大运再谈换赛道。'));
  const plainJudge = !c.cur
    ? (c.curPast === 'future'
      ? `这张盘要到 ${c.birthY + Number((c.dayun[0] && c.dayun[0].startAge) || 0)} 年才起运，事业这一段到那时才成立；现在只把「拿得出手的一版」这个标准立起来。`
      : '这张盘的几段十年已经走完，这一页只作回顾，不再讲眼下该动还是该守。')
    : (badYears.length
      ? `${badYears.length > 1 ? `接下来这几年（${span(badYears)}）` : `就 ${span(badYears)} 这一年`}不适合大动：把手上的东西做成「拿得出手的一版」，比换赛道划算。` +
        (good.length ? `真正能动的窗口在 ${good.slice(0, 3).join('、')}。` : '能动的窗口在下一个十年，先把身体和钱守住。')
      : `${ln.length > 1 ? `接下来这几年（${head}）` : `就 ${head} 这一年`}没有硬压力：把东西做成「拿得出手的一版」，比换赛道划算。` +
        (good.length ? `值得试的是 ${good.slice(0, 3).join('、')}。` : '先守住钱和身体，等下个十年再谈换赛道。'));

  return {
    id: 'career', no: 'VII', kicker: 'CALLING', title: '做你强的，不做你喜欢的',
    plainTitle: '做你做得好的，不做你只是喜欢的',
    right: '角色 · 层级 · 行业', plainRight: '做什么 · 做到哪 · 哪一行',
    lead: `你强在「${strongTxt}」：吸收、消化、成文、交付。你弱在「${weakTxt}」：${c.g.官杀 < 1 ? '不喜欢求人，也不喜欢被管' : '不擅长把力气花在人情与场面上'}。所以跟「当老板」还是「做销售」无关，关键是手里永远握着一件可交付的东西，让别人来找你。`,
    plainLead: `你强在「吸收、消化、写出来、交出去」；弱在${c.g.官杀 < 1 ? '「人情与场面」这一块：既不喜欢求人，也不喜欢被管' : '「把力气花在人情和场面上」'}。所以最稳的姿势是：手上永远有一件拿得出来的东西，让别人来找你。`,
    blocks: [
      {
        t: 'cols',
        items: [
          { k: '角色', text: role, plainText: guan < 1 ? '技术和专业出身，往「带项目、带小团队」的位置转。纯管人不行，手上得有一件自己动手的活，否则位置会空。' : '在单位里做「难而拿得出手」的事：位置要有，结果也要有；不做只传话的中间层。' },
          { k: '层级', text: level, plainText: /忌/.test((c.cur && c.cur.luck && c.cur.luck.tier) || '') ? `这十年是「稳中取一层」，不是「冲高层」。${c.curNext ? `第二次上台阶在 ${c.curNext} 岁之后。` : '下一次上台阶要等下一段大运。'}` : '这一段能往上走一层，但先把「拿得出手」的东西做厚，别先要头衔。' },
          { k: '节奏', text: rhythm, plainText: shi >= 0.8 ? '表达和交付就是你的底子，方向定住三年不改，只改方法；频繁换方向，等于把积累清零。' : '节奏偏稳：先把流程和靠谱做成口碑，再谈扩张。' },
        ],
      },
      { t: 'table', h: '现从事职业 · 结构概率', cols: ['权重', '方向', '形态与理由'], plainCols: ['权重', '方向'], plainRows: jobRows.map((x) => [x[0], x[1]]), rows: jobRows, note: '下面是这张盘最可能落在哪里，按结构概率排，不是判断你现在具体在做什么。哪一条对上，回我一句，后面的推演会更准。', plainNote: '这几条是按这张盘的走势排出来的落点，不是说你此刻正在做哪一份工。哪一条对上，跟我说一声，后面讲得更准。' },
      { t: 'list', h: '不要碰的三种', items: avoid.slice(0, 3).map((x, i) => ({ no: ['一', '二', '三'][i], title: x[0], text: x[1], plainTitle: x[3], plainText: x[2] })), compact: true },
      { t: 'prose', h: '一个明确判断', text: judge, plain: plainJudge },
      evidence([
        `格局 ${c.f.primaryName || '—'}`,
        `官杀 ${n1(guan * 10)}% / 食伤 ${n1(shi * 10)}% / 财 ${n1(cai * 10)}% / 比劫 ${n1(bi * 10)}%`,
        `最强 ${top.map((k) => `${k} ${n1(c.g[k] * 10)}%`).join('、')}`,
        `最弱 ${bottom.map((k) => `${k} ${n1(c.g[k] * 10)}%`).join('、')}`,
        c.zw ? `紫微官禄：${c.zwStarText('官禄') || '—'}` : '',
      ]),
      { t: 'note', text: '职业 → 行业：先定角色（技术＋交付），再定层级（稳中取层），最后才是行业。顺序反了，换行业也换不掉。', plain: '先定「做什么」（技术、交付），再定「做到哪一层」（稳中取一层），最后才是哪一行。顺序反了，换行也换不掉。' },
    ],
  };
}

/* ── 版 7：婚姻 ───────────────────────────────────────────── */
function plateMarriage(c) {
  const spousePos = c.posOfGod(c.spouseGod);
  const zh = c.dayHidden[0] ? c.dayHidden[0].tenGod : '';
  const fuqiStars = c.zw ? c.zwStars('夫妻') : [];
  const trait = fuqiStars.length ? (ZW_TRAIT[fuqiStars[0].name] || '') : '';
  const trait2 = fuqiStars[1] ? (ZW_TRAIT[fuqiStars[1].name] || '') : '';

  // 时间窗：只看日支的合、冲。上界取运程末尾：原来只看 nowY+12，
  // 1900 年生的盘会排出 2016–2031（116–131 岁）的「婚期」，末步大运只到 88 岁。
  const winEnd = Math.min(c.nowY + 12, c.birthY + lifeEnd(c));
  const windows = [];
  let chongSeq = 0; // 同一页出现第几个「冲」的时间窗，用第几种说法（与版 IV 共用 moveStory）
  for (let y = c.birthY + 15; y <= winEnd; y += 1) {
    const b = yearGz(y)[1];
    if (LIUHE[b] === c.dayBranch) {
      windows.push({ year: y, age: c.ageAt(y), kind: 'he', title: y <= c.nowY ? '定关系 / 见家长' : '最近一个明确窗口', conf: y <= c.nowY ? 70 : 70, note: y <= c.nowY ? '合日支：关系在这一年被按下来，或至少被摆到台面上。' : '合日支：谈的方式是「被绑住」，家里的事、长辈的意见、责任的分摊会一起进来。适合定，不适合散。',
        plainTitle: y <= c.nowY ? '把关系定下来 / 见家长' : '最近的一个明确时间点',
        plainNote: y <= c.nowY ? '那一年关系会被按下来，至少会被摆到台面上。' : '谈的方式是「被绑住」：家里的事、长辈的意见、责任怎么分，会一起进来。适合定，不适合散。' });
    } else if (CHONG[b] === c.dayBranch) {
      windows.push({ year: y, age: c.ageAt(y), kind: 'chong', title: y <= c.nowY ? '一段关系的实质断裂或异地' : '第二次实质变动', conf: y <= c.nowY ? 75 : 60, note: '冲日支：住所、工作或关系本身要挪一次。不是坏，是「必须重新谈一次条件」。',
        plainTitle: y <= c.nowY ? '一段关系的实质断裂，或异地' : '第二次真正挪位置',
        plainNote: moveStory('relationship', chongSeq++).bodyPlain });
    } else if (STEM_HE[yearGz(y)[0]] === ((c.r.pillars && c.r.pillars.day && c.r.pillars.day.stem) || '')) {
      windows.push({ year: y, age: c.ageAt(y), kind: 'stem', title: y <= c.nowY ? '定下来，或一笔大投入' : '下一次「被定下来」', conf: 65, note: '流年天干与日主相合：一段关系、一个岗位或一笔钱被按下来，过程未必顺，结果留下了。',
        plainTitle: y <= c.nowY ? '被定下来，或一笔大投入' : '下一次会「被定下来」',
        plainNote: '这一年会被「定」下来：关系、岗位或一笔钱，过程未必顺，结果留下。' });
    }
  }
  // 取窗同样带上运程上界：winEnd 是纸面上还在运的一侧，nowY+8 只是「往前后各看几年」的习惯值。
  // tagVerdicts 把 he/stem → 成、chong → 散 翻成跨模块同一套词（marriage-verdict.js），
  // 让「定关系」和「实质断裂」在同一张表上能分开，而不是都叫「动」。
  const pickEnd = Math.min(c.nowY + 8, c.birthY + lifeEnd(c));
  const picked = tagVerdicts(windows).filter((x) => x.year >= c.nowY - 12 && x.year <= pickEnd).slice(0, 5);
  // 同一页里同一种「定」出现第二、三次时，两版各换一句能对上的说法：
  // 2014 和 2026 都写「关系会被按下来」，读者一眼就看出是模板；
  // 依据版这边更明显——C02 一页里三个干合窗口，note 原本逐字相同。
  const PLAIN_SECOND = {
    he: ['这一回是「定」的动作：见家长、同居、领证这类事会排上日程。', '第三次合日支：这回定的是早就该定的那件，别再往后拖。'],
    stem: ['这一回大多和钱或岗位绑在一起：合同、投入、名分会一起落定。', '又一次落在同一处：先把旧合同、旧账收干净，再添新的。'],
  };
  const EV_SECOND = {
    he: ['合日支：这一回是把名分或手续正式走一遍，不是重新认识。', '第三次合日支：定的是早就该定的那件，别再往后拖。'],
    stem: ['流年天干再合一次：这回多落在合同、岗位或一笔投入上，名分跟着落定。', '第三次还是同一处：先算清账，再谈新的。'],
  };
  const seenKind = {};
  picked.forEach((w) => {
    if (!w.kind) return;
    seenKind[w.kind] = (seenKind[w.kind] || 0) + 1;
    const n = seenKind[w.kind];
    if (n <= 1) return;
    const evList = EV_SECOND[w.kind] || [];
    if (evList.length) w.note = evList[(n - 2) % evList.length];
    const plList = PLAIN_SECOND[w.kind] || [];
    if (plList.length) w.plainNote = plList[(n - 2) % plList.length];
  });

  // 第三条原来固定是「最大变量是母亲」，印 3% 的盘和印 30% 的盘读到同一句结论，
  // 只把依据从「通根」换成「重于财星」——强度差十倍，结论一模一样。
  // 按印的档位分三支：够强才说母亲是变量，太弱直接说这条不在盘上。
  const yinPct = c.g.印 * 10;
  // 第三条与 note 尾巴必须走同一套档位：印只有 3% 的盘，第三条说「这条不成立」，
  // note 却还让人去划母亲的边界，读者当场看到自相矛盾的两句话。
  const tailNote = yinPct >= 25
    ? '先把长辈与伴侣之间的边界划出来。'
    : yinPct >= 10
      ? '长辈会插一手，边界早点谈清楚，比事后划清省事。'
      : '别把「长辈插手」当成这段关系的问题。';
  const yinTop = yinPct >= Math.max(...Object.keys(c.g).map((k) => (c.g[k] || 0) * 10));
  const yinBottom = yinPct <= Math.min(...Object.keys(c.g).map((k) => (c.g[k] || 0) * 10));
  const thirdOne = yinPct >= 25
    ? ['最大变量是母亲', `印 ${n1(yinPct)}%，${yinTop ? '是全盘最强的一组' : '是偏重的一组'}：婚姻里真正的第三方不是别人，是原生家庭的边界。这件事必须由你来说，不能让她替你说。`, '婚姻里真正的第三方，是你原生家庭的边界。这句话必须你亲口说，不能让她替你说。', '最大的变量是母亲']
    : yinPct >= 10
      ? ['第三条线：原生家庭的边界', `印 ${n1(yinPct)}%，不强也不弱：婚姻里会碰到原生家庭的插手，但还没到能左右走向的地步。边界早点谈清楚，比事后划清省事。`, '原生家庭会插手，但还不到能左右走向的地步。边界早点谈，比事后划清省事。', '原生家庭会插一手']
      : ['这条不在你盘上', `印只有 ${n1(yinPct)}%，${yinBottom ? '全盘最弱' : '在这张盘里偏轻'}：原生家庭不是这段关系的变量，别把「母亲插手」那套说法往自己身上套。真正管用的是前面两条。`, '原生家庭不是这段关系的变量，别把「母亲插手」那套说法往身上套。真正管用的是前面两条。', '这条不成立，别硬套'];
  const three = [
    // 身宫是紫微那边的坐标。原来直接串进八字结论句、不加归属，
    // 和本产品「四宫与紫微的命宫身宫不是同一套，不能混着读」直接打架。
    ['适合「一起做事」型', `财在${spousePos || '原局'}：你的关系大多从「共事」开始，同学、同事、项目伙伴，比陌生场合有效得多。${c.zw && c.zw.body ? `（紫微那边身宫落${c.zw.body.lands}，观点相近，但那套坐标不能拿来推八字。）` : ''}`, '你的关系多半从「共事」开始：同学、同事、项目伙伴，比陌生场合有效得多。', '从一起做事开始的那种'],
    ['不宜「激情型」开局', `日支${c.dayBranch}${zh ? `坐${zh}` : ''}${c.renAtDay ? '、带羊刃' : ''}：来得快的感情也烧得快。你需要的是一段「慢到让你不舒服」的关系，那才是对的。`, '来得快的感情也烧得快。你需要的是一段「慢到让你不舒服」的关系，那才是对的。', '来得快的那种，别急着开始'],
    thirdOne,
  ];

  const spouseLabel = c.spouseGod === '财' ? '妻星' : '夫星';
  const gongLabel = c.spouseGod === '财' ? '妻宫' : '夫宫';
  // 「分歧在轻重」得有依据：紫微夫妻宫无主星（说薄）而八字配偶星不弱（说重），或反过来，才叫分歧。
  // 两边同一个方向时写「一个口径」，否则和上面的双系统核对表自相矛盾。
  const fuTone = !c.zw ? 'none' : ((!c.zwStarText('夫妻')) === (c.spouseW < 2.5) ? 'same' : 'diff');
  // 配偶星 0% 的盘（C09、C10）原来照抄「缘分不缺，质量不差」，与同一页表里的「配偶星 0%」
  // 直接打架。0% 不等于没有缘分，但它意味着这件事的线索不在星位上，措辞要跟着换。
  const loveCore = c.spouseW < 0.05
    ? '配偶星在这张盘上一个字都没有。这不等于没有缘分——线索不落在星位上，得看日支、看后面几段运、看你实际怎么处理关系。'
    : '缘分不缺，质量不差，问题全在「你投入的方式」。';
  const loveCorePlain = c.spouseW < 0.05
    ? '配偶星在这张盘上不显。缘分本身没被否定——只是这件事的线索不给在星位上，得看日支、看后面几年的走势、看你自己怎么处理。'
    : '缘分不缺，质量不差，问题全在「你投入的方式」。';
  return {
    id: 'marriage', no: 'VIII', kicker: 'UNION', title: loveStory(c).pageTitle,
    plainTitle: loveStory(c).pagePlainTitle,
    right: '平顺型 · 慢 · 重', plainRight: '慢一点 · 重一点',
    lead: `日支${c.dayBranch}是${gongLabel}，${zh ? `坐${zh}` : '坐日支本气'}${c.renAtDay ? '、带羊刃' : ''}，${c.renAtDay ? `${gongLabel}极旺${c.yinInDay ? '，而且被「印」占着' : ''}。` : `${gongLabel}有分量。`}` +
      '意思是：你在关系里' + LOVE_PAIR + '，很容易把伴侣处成「家人」而不是「恋人」。' +
      (c.zw ? (c.zwStarText('夫妻')
        ? `紫微这边，夫妻宫 ${c.zwStarText('夫妻')}${c.zw.body && c.zw.body.lands === '夫妻' ? '，身宫直接落在夫妻宫：这辈子你真正花力气的地方，就在这里。' : '。'}`
        : '紫微这边，夫妻宫没有主星，这一宫的判断要看对宫与三方四正。') : ''),
    plainLead: `${LOVE_PAIR_PLAIN}。久了容易把伴侣处成「家人」，而不是「恋人」。` +
      (c.zw ? (c.zwStarText('夫妻')
        ? `另一套说法指着同一处${c.zw.body && c.zw.body.lands === '夫妻' ? '，还说你这辈子真正花力气的地方就在这儿' : '，质量不差'}。`
        : '另一套说法这一宫没有主星，只能借对宫来看，判断要打薄。') : ''),
    blocks: [
      {
        t: 'cols',
        items: [
          { k: `${spouseLabel}与${gongLabel}`, text: `${spouseLabel}是${c.spouseGod}：${n1(c.spouseW * 10)}%${spousePos ? `，出现在「${spousePos}」` : '，原局不显'}，${c.spouseW < 2 ? '不是陌生场合，是工作圈、同辈、认识很久的人。' : '感情里有实际助益，不只看感觉。'}日支${c.dayBranch}${zh ? `坐${zh}` : ''}：${c.spouseW < 2 ? `${spouseLabel}弱而受制，不是没有缘，是「用力不对」：你用力在「标准」上，不在「相处」上。` : `${gongLabel}稳，关系里更看重可靠与长期。`}`,
            plainK: '感情的位置',
            plainText: `${loveStory(c).head.replace(/^感情/, '')}${c.spouseW < 2 ? '：大多在工作圈、同辈里、或认识很久的人中间认识。你用力在「标准」上，不在「相处」上。' : `，${loveStory(c).linePlain}`}` },
          { k: '伴侣像', text: `${c.zw ? (c.zwStarText('夫妻') ? `紫微夫妻宫 ${c.zwStarText('夫妻')}：${trait}${trait2 ? `；再加一层，${trait2}` : ''}。` : '紫微夫妻宫没有主星，只能借对宫与三方来看，这一宫的判断要打薄。') : ''}${c.dayHidden[0] ? `日支藏${c.dayHidden.map((h) => h.tenGod).join('、')}：对方身上有「${/印/.test(c.dayHidden[0].tenGod) ? '体面、学历、职业身份' : (/财/.test(c.dayHidden[0].tenGod) ? '务实、会过日子、对钱有概念' : (/官|杀/.test(c.dayHidden[0].tenGod) ? '能干、要强、有主见' : '会来事、情绪直接、要人陪'))}」的一面。` : ''}两套合起来看：${c.zwStarText('夫妻') ? '结构是好的' : '这一宫没法定高低'}，卡在节奏与边界。`,
            plainText: `对方身上有「${c.dayHidden[0] ? (/印/.test(c.dayHidden[0].tenGod) ? '体面、有学历、有职业身份' : (/财/.test(c.dayHidden[0].tenGod) ? '务实、会过日子、对钱有概念' : (/官|杀/.test(c.dayHidden[0].tenGod) ? '能干、要强、有主见' : '会来事、情绪直接、要人陪'))) : '稳当、能过日子'}」的一面。两套说法合起来看：${c.zwStarText('夫妻') ? '本身不差' : '这一宫本身没法定高低'}，卡在节奏和界线。` },
        ],
      },
      // 一个窗都没取到时（运程已排完、或最近的合冲年份离基准年太远）不出这一块：
      // 只留「时间窗」三个字、底下空白，读起来像坏页。依据那行仍写「时间窗：—」。
      ...(picked.length ? [{ t: 'timeline', h: '时间窗', items: picked, compact: true, ageConvention: 'solar' }] : []),
      { t: 'list', h: '三条可直接用的判断', items: three.map((x, i) => ({ no: ['一', '二', '三'][i], title: x[0], text: x[1], plainTitle: x[3], plainText: x[2] })), compact: true },
      evidence([
        `${spouseLabel} ${n1(c.spouseW * 10)}%${spousePos ? `（${spousePos}）` : '（原局不显）'}`,
        `日支 ${c.dayBranch}${zh ? `（${zh}）` : ''}`,
        c.zw ? `紫微夫妻：${c.zwStarText('夫妻') || '—'}` : '',
        picked.length ? `时间窗：${picked.map((x) => x.year).join('、')}` : '时间窗：—',
      ]),
      // 没有紫微盘时不能提紫微（ctxBrief.zw 为 null，盘上根本没这一套）。
      // 同页 evidence 早就有 c.zw 判别，这句 note 一直漏着。
      {
        t: 'note',
        text: (fuTone === 'diff'
          ? (c.spouseW < 0.05 ? '两套系统在婚姻上说的是同一件事，合起来读：' : '两套系统在婚姻上唯一的细微分歧在「轻重」：一边说得重，一边说得轻。合起来读：')
          : (fuTone === 'same' ? '两套系统在婚姻上是一个口径：' : '这件事上只有一个口径：')) + loveCore + '别用「等合适的人」当借口，' + tailNote,
        plain: (fuTone === 'diff'
          ? (c.spouseW < 0.05 ? '两套说法在婚姻上说的是同一件事，合起来读：' : '两套说法在婚姻上只有一点小分歧：「轻重」。合起来读：')
          : (fuTone === 'same' ? '两套说法在婚姻上是同一个意思：' : '')) + loveCorePlain + '别拿「等合适的人」当借口，' + tailNote,
      },
    ],
  };
}

/* ── 版 8：健康 ───────────────────────────────────────────── */
function plateHealth(c) {
  const axisEl = (c.strongest === '火' && (c.wxPct['水'] || 0) < 20) ? '水'
    : (c.strongest === '水' && (c.wxPct['火'] || 0) < 20 ? '火' : c.weakest);
  const SHORT = { 木: '肝', 火: '心', 土: '脾', 金: '肺', 水: '肾' };
  const order = ['火', '水', '土', '金', '木'];
  // 这一列原来叫「优先级」，而它的档位是按占比给的（35% 以上高、15% 以上中、其余低）：
  // 于是「金 0%、要把金补回来」的那一格被标成「低」，跟同一页的结论正好相反。
  // 改成直接说多与少，档位只描述分量，不假装是建议顺序。
  const rows = order.map((el) => {
    const p = c.wxPct[el] || 0;
    const o = EL_ORGAN[el];
    const lvl = p >= 25 ? '偏多' : (p >= 8 ? '适中' : '偏少');
    return [`${el} ${n1(p)}%`, o.organ, o.sign, lvl];
  });

  // 边界盘（X01 1900 / X02 2099）的 liunian 里带着基准年之外的年份，
  // 不裁就会给一个 2099 年生的人提「2026 年注意身体」。窗口与应期页同一口径：出生年到 +90。
  const lnScope = c.liunian.filter((x) => x.year >= c.birthY && x.year <= c.birthY + 90);
  const risk = lnScope.filter((x) => x.luck && /忌/.test(x.luck.tier)).slice(0, 3).map((x) => `${x.year} ${x.ganzhi}`);
  const chongYear = lnScope.filter((x) => (x.relations || []).some((t) => /冲/.test(t))).slice(0, 2).map((x) => `${x.year} ${x.ganzhi}（${(x.relations || []).join('、')}）`);
  // 断语版只说年份，不带「冲日支」这类说法：那是指标，不是人话
  const chongYears = lnScope.filter((x) => (x.relations || []).some((t) => /冲/.test(t))).slice(0, 2).map((x) => `${x.year} 年`);
  // 忌年同理：断语版要给的是「哪几年」，不是干支。
  const riskYears = lnScope.filter((x) => x.luck && /忌/.test(x.luck.tier)).slice(0, 3).map((x) => `${x.year} 年`);

  const weakEl = axisEl;
  // 原来这里把「两年一次」的那一项也塞进 checks，尾巴又写「前 N 项每年做一次」，
  // 于是同一项既每年又两年（「前4项每年做一次；泌尿系超声两年一次」）。
  // 现在先记下慢项（slowItem），文案里逐项报周期，不再说「前 N 项」。
  const checks = [];
  let slowItem = '';
  if (weakEl === '水') { checks.push('尿酸 · 肌酐', '血压 · 血脂'); slowItem = '泌尿系超声'; }
  else if (weakEl === '火') { checks.push('血压 · 血脂', '甲状腺功能'); slowItem = '心电图'; }
  else if (weakEl === '木') { checks.push('颈椎', '肝功能'); slowItem = '肝胆超声'; }
  else if (weakEl === '金') { checks.push('肺功能', '牙齿'); slowItem = '胸片'; }
  else { checks.push('胃肠镜', '血糖 · 血脂'); slowItem = '腹部超声'; }
  checks.push(slowItem);
  checks.push('睡眠与作息记录');
  const seasons = [
    ['春 2–4 月', '木动', c.favor.includes('木') ? '顺着走的季节：启动、谈方向、递材料。' : '木是忌神：少在这三个月做大决定，先养肝、少熬夜。',
      c.favor.includes('木') ? '这三个月顺着走：启动、谈方向、递材料。' : '这三个月别做大决定，先养肝、早睡。'],
    ['夏 5–7 月', '最需留意', c.strongest === '火' ? '火土交：睡眠、心口发慌、血压不稳这类情况最容易在这三个月冒头。' : '火旺的季节：把户外与应酬减一档。',
      c.strongest === '火' ? '睡眠、心口发慌、血压不稳最容易在这三个月冒头。' : '把户外和应酬减一档。'],
    ['秋 8–10 月', '金气用事', c.favor.includes('金') ? '一年里最顺的窗口：重要的事往这儿放。' : '金旺克木：情绪与筋骨的旧账容易翻出来。',
      c.favor.includes('金') ? '一年里最顺的窗口，重要的事挑这三个月办。' : '情绪和筋骨的旧账，容易在这时候翻出来。'],
    ['冬 11–1 月', '水气回', c.favor.includes('水') ? '补水的季节：早睡、足量饮水、少酒。' : '水寒：注意腰与泌尿系，别久坐。',
      c.favor.includes('水') ? '补水的季节，早睡、喝够水、少酒。' : '注意腰和泌尿，别久坐。'],
  ];

  const hs = healthStory(c);

  return {
    id: 'health', no: 'IX', kicker: 'THE BODY', title: `${SHORT[c.strongest]}与${SHORT[axisEl]}，是同一条轴`,
    plainTitle: '一个偏多、一个偏少，其实是同一件事',
    right: `${c.strongest} ${n1(c.wxPct[c.strongest])}% · ${axisEl} ${n1(c.wxPct[axisEl])}%`,
    plainRight: `${c.strongest} 偏多 · ${axisEl} 偏少`,
    lead: `${c.strongest} ${n1(c.wxPct[c.strongest])}%、${axisEl} ${n1(c.wxPct[axisEl])}%${((c.wxPct[c.weakest] || 0) === 0 && c.weakest !== axisEl) ? `、${c.weakest} 0%` : ''}。在传统取象里，这几样其实是一件事：${({ 火: '燥', 水: '寒', 土: '湿', 木: '滞', 金: '干' })[c.strongest] || '旺'}。` +
      `${c.strongest === '火' ? '燥在上则失眠心悸、眼干口苦；燥在下则便秘、小便不畅、皮肤干。' : ''}所以调这件事只有一个方向：把${axisEl}补回来，把${c.strongest}降下去。` +
      ((c.wxPct[c.weakest] || 0) === 0 ? `${c.weakest === axisEl ? axisEl : c.weakest}这一路是零，不是「命里没有」，是原局缺一个泄压阀：情绪与筋骨的账，会从别处冒出来。` : ''),
    plainLead: `${hs.gap}。${hs.organs}` +
      ((c.wxPct[c.weakest] || 0) === 0 ? `${c.weakest === axisEl ? axisEl : c.weakest}这一路是零，缺的是一个泄压阀：命里并非没有这一路，是憋住的情绪和筋骨上的账会从别处冒出来。` : ''),
    blocks: [
      { t: 'table', h: '五行对应', cols: ['五行', '对应', '可能的表现', '分量'], plainCols: ['五行', '对应', '容易先反应在哪', '多还是少'], rows },
      {
        t: 'cols',
        items: [
          { k: '高危年份', text: `${!lnScope.length ? '年表没覆盖基准年，这一页不点具体年份，只看结构。' : (risk.length ? `${risk.join('、')}：${risk.length === 1 ? '这一年' : (risk.length === 2 ? '这两年' : '这几年')}的问题多半是「累出来的」，不是病出来的。` : '近十年没有特别集中的忌年，按作息走即可。')}${chongYear.length ? ` ${chongYear.join('；')}：冲日支的年份，突发性问题更值得留意。` : ''}`,
            plainText: `${!lnScope.length ? '年表没覆盖基准年，这一页不点年份，只看上面几行。' : (riskYears.length ? `${riskYears.join('、')}${riskYears.length === 1 ? '这一年' : (riskYears.length === 2 ? '这两年' : '这几年')}出的问题，大多是「累出来的」，不是病出来的。` : '近十年没有特别集中的难年，按作息走就行。')}${chongYears.length ? ` ${chongYears.join('、')}${chongYears.length === 1 ? '这一年' : (chongYears.length === 2 ? '这两年' : '这几年')}如果有突发状况，更值得留意。` : ''}` },
          { k: '检查清单',
  text: checks.map((x) => `□ ${x}`).join('　')
    + `　这一份每年一次；${slowItem}两年一次`
    + ('——先出问题的通常是它。'),
            plainText: checks.map((x) => `□ ${x}`).join('　')
          + `　这一份每年做一次；${slowItem}两年一次——这一类里最容易先有反应的就是它。` },
        ],
      },
      { t: 'cols', h: '一年节律', items: seasons.map((s) => ({ k: s[0], v: s[1], text: s[2], plainText: s[3] })), kind: 'season' },
      evidence([
        `最强 ${c.strongest} ${n1(c.wxPct[c.strongest])}% / 轴线 ${axisEl} ${n1(c.wxPct[axisEl])}%`,
        c.weakest === axisEl ? '' : `最弱 ${c.weakest} ${n1(c.wxPct[c.weakest] || 0)}%`,
        `检查：${checks.join('、')}`,
        risk.length ? `忌年：${risk.join('、')}` : (lnScope.length ? '忌年：近十年不集中' : '忌年：年表未覆盖'),
      ]),
      { t: 'note', text: `这一节只作生活提醒：哪一路偏亢、哪一路偏虚、哪几年容易累。不诊断、不替代体检。「${c.strongest}旺」不等于「那一处有病」，只等于「这一路容易用力过头」；真正的判断交给医生和化验单。`, plain: `这一节只是生活提醒：哪一路偏多、哪一路偏少、哪几年容易累。不诊断、不替代体检。「${c.strongest}旺」不等于「那一处有病」；真要判断，交给医生和化验单。` },
    ],
  };
}

/* ── 版 9：接下来的十年 ───────────────────────────────────── */
function plateDecade(c) {
  // P2：只取运程覆盖内的年份。1900 / 2099 这类盘的整段流年都落在窗口外，
  // 原来会排成「126 岁」「2026 年出生前」的表，越界还当有效数据讲。
  // 窗口上界取真实大运末段（末步 startAge + 9），不再写死 90——
  // 写死 90 会让说明句印出「1900–1990」这种末步根本到不了的年份。
  const lastDxAge = c.dayun && c.dayun.length
    ? Number(c.dayun[c.dayun.length - 1].startAge) + 9
    : 90;
  const endY = c.birthY + lastDxAge;
  const win10 = c.liunian.filter((x) => x.year >= c.birthY && x.year <= endY).slice(0, 10);
  if (!win10.length) {
    return {
      id: 'decade', no: 'X', kicker: 'THE WINDOWS', title: '哪一年在动，看的是什么',
      plainTitle: '哪一年会有动静',
      right: '—', plainRight: '—',
      lead: '「档位」说的是这一年顺不顺手，不是会发生什么。年份不顺时，把重要动作挪到顺的年份，比硬扛省事得多。',
      plainLead: '「档位」只说明这一年顺不顺手，不说明会发生什么。年份不顺的时候，把重要的事挪到顺的年份，比硬扛省事得多。',
      blocks: [
        { t: 'note', text: `本盘出生 ${c.birthY} 年，大运走到 ${lastDxAge} 岁（${c.birthY}–${endY} 年），基准年 ${c.nowY} 年不在这段运程里，所以这一页不排流年表。要看这一段，把基准年调进本盘运程再算。`, plain: `这张盘出生在 ${c.birthY} 年，${c.nowY} 年不在这张盘的运程里，所以这一页不排年份表。` },
      ],
    };
  }
  const rows = win10.map((x) => {
    const tier = x.luck && x.luck.tier ? x.luck.tier : '平';
    const gear = /大吉|吉/.test(tier) ? '吉' : (/大忌|忌/.test(tier) ? '忌' : '平');
    const trig = (x.relations || []).join('、') || '—';
    const god = x.stemTenGod || '';
    let thisYear = '';
    if (/自刑/.test(trig)) {
      thisYear = '内耗峰值：睡不好、心悸、对现状不满，不加新承诺';
    } else {
      const map = {
        正印: '学习、证书、长辈、房子的事多',
        偏印: '学习、证书、长辈、房子的事多；想得多，落得少',
        正财: '钱与资源的事落地，合同看两遍',
        偏财: '钱与资源的事起波，别把现金流压死',
        正官: '组织、规则、上级的事有变化',
        七杀: '压力与截止日期一起上来',
        食神: '表达、作品、饮食、子女的事多',
        伤官: '表达与交付的窗口，也容易说过头',
        比肩: '同辈、合伙、分利，容易起拉扯',
        劫财: '同辈、合伙、分利，钱最容易在这上面漏',
      };
      thisYear = map[god] || '';
    }
    if (/冲/.test(trig)) thisYear += `${thisYear ? '；' : ''}有一次位移`;
    if ((x.relations || []).includes(`合${c.dayBranch}`) && !/冲/.test(trig)) thisYear = `家事或婚事被「谈拢、绑住」：适合定，不适合散`;
    if (gear === '忌' && !/守|内耗/.test(thisYear)) thisYear += `${thisYear ? '；' : ''}守，别加杠杆`;
        const ag = c.ageAt(x.year);
        return [String(x.year), ag == null ? "—" : String(ag), gear, trig, thisYear];
  });

  const scores = win10.map((x) => Number((x.luck && x.luck.score) || 0));
  const maxAbs = Math.max(1, ...scores.map((v) => Math.abs(v)));
  const bars = win10.map((x, i) => {
    const tier = (x.luck && x.luck.tier) || '平';
    const tierText = /大吉|吉/.test(tier) ? '顺' : (/大忌|忌/.test(tier) ? '紧' : '平');
    return { label: `${x.year}`, sub: x.ganzhi, v: scores[i] / maxAbs, tier, tierText };
  });

  const fanyin = c.liunian.filter((x) => (x.suiyun && (x.suiyun.signals || []).length) || (x.relations || []).some((t) => /伏吟|反吟/.test(t)));
  const ku = c.f.caiKu || {};
  const good = c.liunian.filter((x) => x.luck && /吉/.test(x.luck.tier)).slice(0, 4).map((x) => x.year);
  const firstStart = Number((c.dayun[0] && c.dayun[0].startAge) || 0);
  const lastEnd = c.dayun.length ? Number(c.dayun[c.dayun.length - 1].startAge) + 9 : '—';
  // P3：大运没走到 / 已经走完时，「你现在不是在冲刺」与「五年后…」都不成立——
  // 那些年份不在当事人的运程里。这两支只讲结构，不给当下的建议。
  const noCurText = c.curPast === 'future'
    ? `本盘起运在 ${c.birthY + firstStart} 年（${firstStart} 岁），这一段到那时才成立${good.length ? `；结构上靠前的是 ${good.slice(0, 2).join('、')}` : ''}。先按结构看，不按眼下的处境看。`
    : `本盘那几段十年已经走完（排到 ${lastEnd} 岁），这一页只作回顾：那些档位是当时的节奏，不是眼下的建议。`;
  const noCurPlain = c.curPast === 'future'
    ? `这张盘要到 ${c.birthY + firstStart} 年（${firstStart} 岁）才起运，这一段到那时才成立${good.length ? `；结构上靠前的是 ${good.slice(0, 2).join('、')}` : ''}。先按结构看，不按眼下看。`
    : '这张盘的几段十年已经走完，这一页只作回顾，不是眼下的建议。';

  // 右标原来写死 nowY — nowY+9，表体却按运程上界过滤过：2099 年生的盘页眉写
  // 「2026 — 2035」，正下方一张表排的是 2099–2108。右标跟表体取同一段。
  const winA = win10[0].year;
  const winB = win10[win10.length - 1].year;

  return {
    id: 'decade', no: 'X', kicker: 'THE WINDOWS', title: '接下来的十年，哪几年该动',
    plainTitle: '往后十年，哪几年适合动',
    right: `${winA} — ${winB}`, plainRight: `${winA} 到 ${winB}`,
    lead: '「档位」说的是这一年顺不顺手，不是会发生什么。年份不顺时，把重要动作挪到顺的年份，比硬扛省事得多。',
    plainLead: '「档位」只说明这一年顺不顺手，不说明会发生什么。年份不顺的时候，把重要的事挪到顺的年份，比硬扛省事得多。',
    blocks: [
      { t: 'table', cols: ['流年', '周岁', '档位', '触发', '这一年'], plainCols: ['哪一年', '周岁', '档位', '这一年'], plainRows: rows.map((x) => [x[0], x[1], x[2], x[4]]), rows, tight: true },
      { t: 'bars', items: bars },
      {
        t: 'cols',
        items: [
          { k: '两个必读的提醒', text: `${fanyin.length ? `${fanyin.map((x) => x.year).join('、')} 被标为「流年反吟 / 伏吟」（与你时柱、日柱天克地冲）。传统只把它当「这一年会动」的提示，不判吉凶，动往哪边，看你怎么选。` : '近十年没有明显的反吟年份，动的信号主要看冲与合。'}`,
            plainText: fanyin.length ? `${fanyin.map((x) => x.year).join('、')} 那几年被标成「一年会动」（跟你本人的时柱、日柱对着来）。老说法只把它当「变动提示」，不判好坏，往哪边动，看你怎么选。` : '近十年没有明显的「一年会动」的信号，动的信号主要看冲和合。' },
{ k: '财库这件事', text: `${ku.verdict || '财星不厚'}。网上那套「成年冲开财库所以发财」在你身上不成立：${String(ku.detail || '财星虚透，来得快去得也快').replace(/。$/, '')}。别拿这句话去做决定。`,
// 这一句原来是写死的「钱来得快，去得也快」，于是「开库主发」的盘和
// 「本盘不立财库」的盘读到同一句话——有库的说钱散，没库的也说钱散，
// 两版结论直接相反。按 verdict 分三支，没有库的那支不再谈钱散不散。
        // 财库有 8 种 verdict（开/闭 × 喜不弱 / 喜弱 / 忌 / 中性），原来只按关键字二分：
        // 「开库反主破财」含「开库」被当成「主发」，方向直接反过来；
        // 四个「库闭」全落进「虚透」，「有财待发」被说成「钱是虚的」。
        // 现在直接用结构字段 opened / favorState / caiWeak 分 8 支，不碰字符串。
        plainText: (() => {
          // 「无财库」时 opened 也是 false（geju.js:1113 的初值没被覆盖），所以不能只看布尔值，
          if (String(ku.verdict || "") === "无财库" || typeof ku.opened !== "boolean") return "这张盘没有财库。网上那套「冲开财库所以发财」套不上，别拿它做决定。钱厚不厚看别处，不在这一个位置上。";
          // 必须先认 verdict 的这个字面值，否则无库的盘会走进「库闭」支说「有库」。
          const fav = ku.favorState || "中";
          const thin = !!ku.caiWeak;
          const pct = Number.isFinite(Number(ku.caiPct)) ? Number(ku.caiPct) + "%" : "占比不高";
          if (ku.opened) {
            if (fav === "喜" && !thin) return "有库，门也开着，财是喜用、量也不薄——这是几种情形里最顺的一种。钱有出处也有去路。但「主发」是趋势不是保证，留不留得住看后面几年。";
            if (fav === "喜" && thin) return `有库，门开着，可财本身薄（${pct}）。开库只让钱流动起来，流得快不等于攒得住，先补再谈发。`;
            if (fav === "忌") return "有库，门也开着——但财在你盘上是忌。开库在这儿是一个往外漏的口子，冲得越实漏得越明显。";
            return `有库，门开着。财在喜忌里不偏（${pct}），开库只算把这笔钱挪动了，往好还是往坏看那几年把哪一边引起来。`;
          }
          if (fav === "喜" && !thin) return "有库，门还闭着，财是喜用也不薄——这是「有财待发」，不是已经发了。等岁运把库冲开才算数。";
          if (fav === "喜" && thin) return `有库，门闭着，财又薄（${pct}）。眼下别等它自己开，先扶财。`;
          if (fav === "忌") return "有库，门闭着，财是忌——闭着反而挡住了，破财那股势没起来。别急着去冲开它。";
          return `有库，门闭着。财不偏（${pct}），库先不作财库论。`;
        })(), },
        ],
      },
      { t: 'prose', h: '十年一句话', text: c.cur ? `${c.liunian[0] ? c.liunian[0].year : c.nowY}–${c.liunian[4] ? c.liunian[4].year : c.nowY + 4} 收力、守成、把家安顿好；${good.length ? `${good[0]}–${good[good.length - 1]} 是真正的发力窗口；` : ''}${c.cur ? `${Number(c.cur.startAge) + 10} 岁之后换一条路走。` : ''}你现在不是在「冲刺」，是在走一段「必须慢下来的路」。把它当慢路走，五年后你会感谢这段；当冲刺走，${c.curNext ? `会耗掉 ${c.curNext} 岁之后那步好运。` : '会耗掉下一段大运开局那点余量。'}` : noCurText,
        plain: c.cur ? `${c.liunian[0] ? c.liunian[0].year : c.nowY}–${c.liunian[4] ? c.liunian[4].year : c.nowY + 4} 收着走、守住手里已有的、把家安顿好；${good.length ? `真正能发力的是 ${good[0]}–${good[good.length - 1]}；` : ''}${c.cur ? `${Number(c.cur.startAge) + 10} 岁之后换一条路走。` : ''}你现在该慢走，不该冲刺。当慢路走，五年后你会谢这一段；当冲刺走，${c.curNext ? `会把 ${c.curNext} 岁之后那点好运用掉。` : '会把下一段大运开局那点余量用掉。'}` : noCurPlain },
      evidence([
        c.curPast === "future" ? `运程段尚未开始（本盘出生 ${c.birthY}，晚于基准年 ${c.nowY}）` : c.curPast === "past" ? `已过大运范围（本盘排到 ${c.dayun.length ? Number(c.dayun[c.dayun.length - 1].startAge) + 9 : "—"} 岁）` : (c.cur ? `当前大运：${c.cur.ganzhi}（${c.cur.startAge} 岁起）` : "当前大运：—"),
        `流年范围：${rows.length ? `${rows[0][0]}–${rows[rows.length - 1][0]}` : '—'}`,
        `吉年：${good.join('、') || '—'}`,
        `反吟伏吟：${fanyin.map((x) => x.year).join('、') || '无'}`,
      ]),
      { t: 'note', text: '大运与流年约 3:2 到 2:1：大运定十年基调，流年只是在中途触发。两者打架时，以「能不能动到用神」为准，别只看吉凶标签。', plain: '十年和一年大约是 3:2 到 2:1：十年定基调，一年只是中途的触发。两者打架的时候，以「能不能动到对你有利的那一头」为准，别只看吉凶标签。' },
    ],
  };
}

/* ── 版 11：应期（M3 的第一刀，只做一页，不掺 claim）─────────────
   数据只走已有的 yearRelations / relWeight / dayun，不另起推算：
   一页五列（年份 / 触发 / 落在哪 / 置信度 / 怎么核实），过去 5 年 + 未来 10 年，
   让读者先拿已经发生的事对一遍，再决定信不信后面的年份。 */
function plateTiming(c) {
  // P2：窗口夹在 [出生年, 出生年+90] 里。1900 盘原来给的是 2022–2035（126 岁），
  // 2099 盘给的是 2022–2035（出生前 77 年）——两张都在拿越界年份当应期讲。
  const from = Math.max(c.nowY - 4, c.birthY);
  const to = Math.min(c.nowY + 9, c.birthY + 90);
  const LANDS = {
    year: ['长辈、环境或住处', '长辈和环境'],
    month: ['工作、居所或关系', '工作和住处'],
    day: ['你自己或最亲的人', '你自己或最亲的'],
    hour: ['子女、出行或项目', '出行和手上的事'],
  };
  const VERIFY = {
    year: ['家里的事重排没', '家里的事重排没'],
    month: ['换岗、换城市没', '换岗换城市没'],
    day: ['作息状态变没变', '状态变没变'],
    hour: ['行程被打断没', '行程被打断没'],
  };
  const TRIG = {
    冲: '要挪一次',
    伏吟: '同类事又来',
    自刑: '同一处又磨',
    干合: '被定下或投钱',
    合: '把事定下来',
    三合: '几股劲并一处',
    同气: '同气又来一趟',
  };
  // 断语版的档位词只三档，且最低一档叫「弱」不叫「一般」：60 / 65 是「同一个气再来一趟」
  // 与「几支并起来」这类最软的结构，写成「一般」读者会当成「还行」，反而高估。
  // 依据版仍给百分比（85 / 80 / 70 / 65 / 60），它表示结构硬度，不是统计概率。
  const confWord = (v) => (v >= 80 ? '高' : (v >= 70 ? '中' : '弱'));
  const rows = [];

  // 换运年：结构上到点就换，置信度最高
  c.dayun.forEach((d, i) => {
    const y = c.birthY + Number(d.startAge || 0);
    if (i === 0 || y < from || y > to) return;
    rows.push({
      year: y, gz: yearGz(y),
      trig: `交入${d.ganzhi}运`, plainTrig: '从这里换一个十年',
      land: '整体节奏', plainLand: '整体节奏', conf: 85,
      verify: '整体换轨没', plainVerify: '整体换轨没',
    });
  });

  // 流年关系：与版 V、版 X 同一套 yearRelations / relWeight，不另写一套判断
  for (let y = from; y <= to; y += 1) {
    const rels = yearRelations(c, y);
    if (relWeight(rels) < 2) continue;
    // 兜底不能直接拿 rels[0]：同一年常是「同气 + 三合」并存，取到同气那一行会
    // 把「三合」写成「同一气又来一趟」，落点也跟着错。按强弱排序取最硬的那条。
    const rank = (x) => (['冲', '伏吟', '自刑'].includes(x.type) ? 5
      : (x.type === '三合' ? 4 : ((x.type === '合' || x.type === '干合') ? 3 : 1)));
    const major = rels.slice().sort((a, b) => rank(b) - rank(a)
      || (b.target === 'day' ? 1 : 0) - (a.target === 'day' ? 1 : 0))[0];
    const conf = (major.type === '冲' || major.type === '伏吟' || major.type === '自刑') ? 80
      : major.type === '三合' ? 65 : major.type === '同气' ? 60 : 70;
    const k = LANDS[major.target] ? major.target : 'day';
    // 三合的落点不在一宫（是几支并起来），硬按 target 写「你自己」会误导；
    // 「怎么核实」也要按类型分：干合查合同与名分，合查有没有正式定下，别一律写「状态变没变」。
    const landPair = major.type === '三合' ? ['整体节奏', '整体节奏'] : [LANDS[k][0], LANDS[k][1]];
    const verifyPair = major.type === '三合' ? ['几个人做成没', '几个人做成没']
      : major.type === '干合' ? ['合同、钱落定没', '合同钱落定没']
        : major.type === '合' ? ['事情正式定没', '事情定下没']
          : [VERIFY[k][0], VERIFY[k][1]];
    rows.push({
      year: y, gz: yearGz(y),
      trig: major.text,
      plainTrig: major.type === '冲'
        ? (k === 'day' ? '自己的节奏要变一次' : `${LANDS[k][1]}要挪一次`)
        : (TRIG[major.type] || '会动一次'),
      land: landPair[0], plainLand: landPair[1], conf,
      verify: verifyPair[0], plainVerify: verifyPair[1],
    });
  }

  // 交运与流年撞在同一年时并成一行：两行写同一个年份，读者会以为算重了。
  // 落点与核实句保留换运那一行（置信度最高、语义也最准），流年只并进「触发」。
  const merged = [];
  rows.sort((a, b) => a.year - b.year).forEach((r) => {
    const hit = merged.find((m) => m.year === r.year);
    if (hit) {
      hit.trig = `${hit.trig}；${r.trig}`;
      hit.plainTrig = `${hit.plainTrig}；${r.plainTrig}`;
      hit.conf = Math.max(hit.conf, r.conf);
      return;
    }
    merged.push({ ...r });
  });

  // 超过八行就保未来、砍过去：未来才是要拿去用的，过去只留最近几年当核对样本。
  // 八行是纸面容量：这张表五列，行数再多就撑到第二页，剩下一条脚注单独占一页。
  let picked = merged;
  if (merged.length > 8) {
    const fut = merged.filter((r) => r.year >= c.nowY);
    const past = merged.filter((r) => r.year < c.nowY);
    picked = [...past.slice(-(8 - Math.min(8, fut.length))), ...fut.slice(0, 8)].slice(0, 8);
  }

  const rowsEv = picked.map((r) => [`${r.year} ${r.gz}`, r.trig, r.land, `${r.conf}%`, r.verify]);
  // 断语版的年份列不带干支：全册断语版都不写「壬寅」这种字，只有依据版才标干支。
  const rowsPlain = picked.map((r) => [String(r.year), r.plainTrig, r.plainLand, confWord(r.conf), r.plainVerify]);
  const handovers = merged.filter((r) => /交入/.test(r.trig)).map((r) => String(r.year));
  const strong = merged.filter((r) => !/交入/.test(r.trig)).map((r) => String(r.year));
  // 表里跳过去的年份，读者一定会问「为什么没有 2026」——先答在前面：那几年结构上没有强关系，
  // 不是「那几年没事」，是这一版只能看出结构上的压力。
  const shown = new Set(picked.map((r) => r.year));
  const gaps = [];
  for (let y = from; y <= to; y += 1) if (!shown.has(y)) gaps.push(y);

  // 窗口夹完可能整个翻掉（from > to）：1900 盘的「过去 5 年」在 1990 之后，
  // 2099 盘的「未来 10 年」在出生之前。这时候不排空表，只留一句口径。
  const TIMING_LEAD = '应期是坐标，不是预言：只说这条判断最可能落在哪一年，不说以什么方式发生。置信度是结构确定度——换运是「到点就换」，冲合只是「有压力，接不接得住看人」。';
  const TIMING_PLEAD = '这一页只说「哪几年容易动」，不说会发生什么。把握大的，是换运这种到点就换的事；把握弱的，只是那年结构上有压力，接不接得住看你自己。';
  if (from > to) {
    return {
      id: 'timing', no: 'XI', kicker: 'TIMING', title: '哪几年会应，凭什么',
      plainTitle: '哪几年容易动',
      right: '—', plainRight: '—',
      lead: TIMING_LEAD,
      plainLead: TIMING_PLEAD,
      blocks: [
        { t: 'note', text: `本盘出生 ${c.birthY} 年，基准年 ${c.nowY} 年不在 ${c.birthY}–${c.birthY + lifeEnd(c)} 这段运程里，所以这一页不给应期窗口：硬给就是拿越界年份当应期讲。`, plain: `这张盘出生在 ${c.birthY} 年，${c.nowY} 年不在这张盘的运程里，所以这一页不给年份窗口。` },
      ],
    };
  }

  return {
    id: 'timing', no: 'XI', kicker: 'TIMING', title: '哪几年会应，凭什么',
    plainTitle: '哪几年容易动',
    right: `${from} — ${to}`, plainRight: `${from} 到 ${to}`,
    lead: TIMING_LEAD,
    plainLead: TIMING_PLEAD,
    blocks: [
      {
        t: 'table',
        cols: ['年份', '触发', '落在哪', '置信度', '怎么核实'],
        plainCols: ['年份', '会动到什么', '落在哪', '把握', '怎么核实'],
        rows: rowsEv, plainRows: rowsPlain, tight: true,
      },
      {
        t: 'cols',
        items: [
          { k: '怎么用', text: '先拿过去的年份核对：那一年有没有这类事。对得上，后面几年才可以信；对不上，就当参考。', plainText: '先拿过去的年份对一对：那一年有没有这类事。对得上，后面的才可以信；对不上，就当参考。' },
          { k: '不该怎么用', text: '别当「到点必然发生」的日程：只到年、不到月；换运年按前后一年看。', plainText: '别当「到点一定发生」的日程：只到年、不到月；换运那年，前后一年都算。' },
        ],
      },
      evidence([
        `应期窗口：${from}–${to}`,
        `换运年：${handovers.join('、') || '窗口内没有换运'}`,
        `有关系年：${strong.join('、') || '—'}`,
        `口径：交运日与起运虚岁最多差 1 年（本盘 ${c.dayun.length} 段逐段核过）`,
      ]),
      { t: 'note', text: `跳过 ${gaps.join('、')}：本表最多 8 行，往后排；那几年不是没事，流年表里有动静。应期只到年。`, plain: '跳过的年份只是没排进 8 行，不等于那几年没事。' },
    ],
  };
}

/* ── 版 10：对策 ─────────────────────────────────────────── */
function plateActions(c, seven) {
  const top = (seven.items || []).slice(0, 7);
  return {
    id: 'actions', no: 'XII', kicker: 'COUNTERMEASURES', title: '每条判断，配一个动作',
    plainTitle: '每条判断，配一件能马上做的事',
    right: '按优先级', plainRight: '按要紧程度',
    lead: '坏的结论必须给应对。下面每条都小到明天就能做。「改命」不存在，但「把力气放对地方」是有的。',
    plainLead: '说得出坏结论，就得给得出应对。下面每一条都小到明天就能开始。「改命」不存在，但「把力气放对地方」是有的。',
    blocks: [
      ...top.map((x) => ({
        t: 'action', p: x.p, title: x.title, plainTitle: x.actionTitle || x.plainTitle, text: x.action, ev: x.ev,
        plain: x.actionPlain,
        steps: x.steps, avoid: x.avoid, watch: x.watch,
        plainSteps: x.steps, plainAvoid: x.plainAvoid, plainWatch: x.watch,
      })),
      evidence([
        `对策数：${top.length} 条（取自七件事 P1–P${top.length}）`,
        `覆盖：${top.map((x) => x.title).join('、') || '—'}`,
        '每条结构：三步动作 / 一个不要 / 一个验收',
      ]),
      { t: 'note', text: '七条不必同时做。先挑一条能在一周内开始的，做满四周，再决定要不要加第二条。', plain: '七条不用一起做。先挑一条一周内就能开始的，做满四周，再决定要不要加第二条。' },
    ],
  };
}

/* ── 版 11：附录 ─────────────────────────────────────────── */
function plateAppendix(c) {
  const dyRows = c.dayun.map((d) => [
    d.ganzhi, `${d.startAge}–${Number(d.startAge) + 9}`, d.stemTenGod || '—',
    (d.luck && d.luck.tier) || '—',
    (d.luck && d.luck.reasons && d.luck.reasons.join('；')) || '—',
  ]);
  const start = c.r.dayun && c.r.dayun.startAge;
  const jiao = c.r.dayun && c.r.dayun.jiao;
  // 交运算不到分钟，只到哪天：带时分反而像精确到那一秒
  const jiaoDay = jiao && jiao.at ? String(jiao.at).replace(/\s+\d{1,2}:\d{2}(:\d{2})?$/, '') : '';
  const pals = c.r.palaces || {};
  const four = [
    ['胎元', pals.taiyuan && pals.taiyuan.ganzhi, pals.taiyuan && pals.taiyuan.note],
    ['胎息', pals.taixi && pals.taixi.ganzhi, pals.taixi && pals.taixi.note],
    ['命宫', pals.minggong && pals.minggong.ganzhi, pals.minggong && pals.minggong.note],
    ['身宫', pals.shengong && pals.shengong.ganzhi, pals.shengong && pals.shengong.note],
  ].filter((x) => x[1]);

  return {
    id: 'appendix', no: 'XIII', kicker: 'APPARATUS', title: '大运与口径',
    plainTitle: '运程表，和这套算法怎么来的',
    right: '方法与边界', plainRight: '怎么算的 · 算不到什么',
    lead: '',
    blocks: [
      {
        t: 'table', h: '大运', cols: ['大运', '年龄', '十神', '档位', '理由'], rows: dyRows, tight: true, plainDrop: true,
        // 十神列是速查值（对应的是哪一路十神），不是散文用词。
        plainProse: (() => {
          const good = dyRows.filter((x) => x[3] === '大吉' || x[3] === '吉').map((x) => x[1]);
          const hard = dyRows.filter((x) => x[3] === '忌' || x[3] === '凶').map((x) => x[1]);
          const last = String(dyRows[dyRows.length - 1][1] || '').split('–').pop();
          return `${dyRows[0][1]} 到 ${last} 岁，十年一段共 ${dyRows.length} 段。`
            + `${good.length ? `推得动的是 ${good.join('、')}。` : ''}`
            + `${hard.length ? `${hard.join('、')}要收着，那几年多半在补前面欠的账。` : ''}`;
        })(),
      },
      {
        t: 'table',
        h: '十神权重总表',
        cols: ['十神', '权重', '对应的事', '在这张盘里的位置'],
        rows: c.godRank.map((k) => {
          const pos = c.posOfGod(k);
          const meaning = {
            印: '学习、证书、长辈、房子、被认可',
            比劫: '自我、同辈、合伙、分利',
            食伤: '表达、作品、技术、子女',
            财: '钱、资源、现实回报、伴侣（男命）',
            官杀: '组织、规则、上级、压力、子女（女命）',
          }[k] || '—';
          return [k, `${n1(c.g[k] * 10)}%`, meaning, pos ? `${pos}透` : '原局不显'];
        }),
        note: '权重是这张盘的分布，不是好坏。最重的一组是默认动作，最轻的一组是需要外部补的地方。',
        // 这一句原先讲的是「月份那一柱最重、日支第二」——那是四柱权重，不是这张表的十神权重，
// 读者读完不知道比劫占多少、官杀占多少。改成从 c.godRank 现取最重和最轻两条。
plainProse: (() => {
const rk = c.godRank.slice().sort((a, b) => (c.g[b] || 0) - (c.g[a] || 0));
const pct = (k) => `${n1((c.g[k] || 0) * 10)}%`;
const where = (k) => { const p = c.posOfGod(k); return p ? `落在${String(p).replace(/透$/, '')}` : '原局不显'; };
const top = rk[0], low = rk[rk.length - 1];
return `占比最高的是${pct(top)}那一组，${where(top)}；最低的是${pct(low)}，${where(low)}。`
+ '数字对着上一页那张表看就知道是哪一路。';
})(),
        plainDrop: true,
      },
      { t: 'kv', items: [
        ['起运', start ? `${start.years} 年 ${start.months} 个月${start.days ? ` ${start.days} 天` : ''}` : '—'],
        ['交运', jiao ? `${jiaoDay}（${jiao.note || ''}）` : '—', jiao && jiao.at ? `${jiaoDay}（到这一天换到下一段）` : '—'],
        ['排法', `${(c.r.dayun && c.r.dayun.direction) || ''}　${(c.r.dayun && c.r.dayun.rule) || ''}`, '一步十年，按节气点换；往前排还是往后排，看出生那一年的阴阳和性别。'],
      ] },
      {
        t: 'table', h: '四宫', cols: ['宫', '干支', '口径'], rows: four.map((x) => [x[0], x[1], x[2] || '—']),
        note: '四宫是八字侧的辅助坐标，与紫微的命宫、身宫不是同一套，不能混着读。',
        plainDrop: true,
        plainProse: (() => {
          const ming = (four.find((x) => x[0] === '命宫') || [])[1] || '—';
          const shen = (four.find((x) => x[0] === '身宫') || [])[1] || '—';
          // 这两个词在紫微那边是另一套东西（黑名单里就挂着），断语版里只讲八字侧的用法，
          // 名词改成「前两个 / 后两个」的说法，免得读者以为是紫微那两个宫。
          return `「胎元」「胎息」再加两个方位坐标，四个辅助位置只用来校正方向和排先后，不参与前面的推导。`
            + `这一盘是 ${ming} 和 ${shen}。${ming === shen ? '两处同柱。' : '两处不同柱：一个是你放在外面的落点，一个是你实际落脚的地方。两处不一致时，先按落点走、按落脚处收。'}`;
        })(),
      },
      {
        t: 'cols', h: '这份报告怎么来的',
        items: [
          { k: '八字', text: `月令权重 36%、日支 27%、时支 16%、年支 11%，天干合计 10%。旺衰按得令／得地／得势三要素离散判定，再以量化分展示；格局按「月令取格 → 透干检视 → 用神校验」走；喜忌取调候优先、扶抑校验。`,
            plainText: '先看是不是当令的时节、有没有地支托着、同类多不多，三样折算成一个厚薄分。' },
          { k: '紫微', text: c.zw ? `${(c.zw.bureau && c.zw.bureau.name) || ''}，${(c.zw.daxian && c.zw.daxian.rule) || ''}；生年四化按年干起。` : '本次未附紫微盘，双系统核对一节省略。',
            plainText: c.zw ? '拿另一套坐标再看，十二个宫位各配几颗星，按出生年的天干标出四颗变动标记，十年一段按固定规则往下排。它和八字只用来互相核对，不混着读。' : '这次没附紫微盘，所以那一节省略了。' },
        ],
      },
      {
        t: 'prose', h: '边界（很重要）',
        text: '这套模型能算准结构与节奏，算不准具体事件。它能说「这个窗口夫妻宫被引动」，不能说「这个月会结婚」；能说「这十年是守成段」，不能说「这十年一定没钱」。同盘不同命：同一组四柱对应无数人。所有百分比是结构置信度，不是发生概率。不涉及医疗、法律、投资建议；凡涉及身体，请以体检与医生为准。',
        plain: '这套东西能算准的是结构和节奏，算不准具体会发生什么。它能说「这一段感情的位置被牵动了」，不能说「你几月结婚」；能说「这十年该守」，不能说「这十年一定没钱」。同盘不同命：同样的四柱对应无数人，日子还是各过各的。所有百分比说的都是「这条结构有多确定」，不是「多大可能发生」。它不涉及医疗、法律和投资建议；凡是身体上的事，以体检和医生为准。',
      },
      evidence([
        `四柱：${['year', 'month', 'day', 'hour'].map((k) => (c.r.pillars && c.r.pillars[k] && c.r.pillars[k].ganzhi) || '—').join(' ')}`,
        `起运：${start ? `${start.years} 年 ${start.months} 个月` : '—'}`,
        `排法：${(c.r.dayun && c.r.dayun.direction) || ''}`,
        `大运数：${dyRows.length}`,
      ]),
      {
        t: 'note',
        text: '有疑处，请以真实经历来校准。这一盘的价值在「校准」，不在「顺」。',
        plain: '有对不上的地方，拿你自己的经历来校。这张盘的价值在「能校准」，不在「顺着说」。',
      },
    ],
  };
}

export function buildFullRead(r, opts = {}) {
  if (!r || r.system !== 'bazi') return null;
  const c = buildContext(r, opts);
  const skeleton = plateSkeleton(c);
  const seven = sevenThings(c);
  const platesBase = [
    skeleton,
    plateCross(c),
    seven,
    plateReview(c),
    plateOrigin(c),
    plateCareer(c),
    plateMarriage(c),
    plateHealth(c),
    plateDecade(c),
    plateTiming(c),
    plateActions(c, seven),
    plateAppendix(c),
  ].filter(Boolean);
  // 有 list 的三版挂 claim；其余版空数组，保持形状统一（下游不用判 undefined）
  // 版号用中文数字：纸面上写「第几版」，跟翻页的数法一致。罗马数字要停下来数。
  const PLATE_CN = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二', '十三', '十四', '十五', '十六', '十七'];
  const CLAIM_PLATES = ['seven', 'career', 'marriage'];
  const plates0 = platesBase.map((p, i) => ({
    ...p,
    // 版号按位置重排，不信任各条 plate 上硬编码的 no。
    // plateCross 在没有紫微盘时返回 null 被 filter 掉，硬编码就会留下「II → IV」的空号，
    // 纸面上看起来像缺了一页。版号就是长文自己的序号，盘面页与总览不占号，所以从「一」起。
    no: PLATE_CN[i] || String(i + 1),
    claims: CLAIM_PLATES.includes(p.id) ? claimsFromSeven(p) : [],
  }));
  // 每版末尾补一行「出处：……」（engine/claim-cites.js 那张表）。
  // 只加一行文字，blocks 里既有内容一格不动，版式受的影响就是多一行。
  const plates = withPlateCites(plates0, 'bazi');
  // 长文层的输入摘要：只带盘面数字与短标签，约 2KB。
  // prose 本身不进 chart 块（12000 字会把 chart 撑爆），由 report 在导出时按需生成。
  const ctxBrief = {
    // system 必须显式写：prose.js 的 proseOf 靠它分派到紫微那套（brief.system === 'ziwei'），
    // 缺了它就得靠「不等于 ziwei 就落八字」这个隐式默认——加第三套时立刻出事。
    system: 'bazi',
    dm: c.dm, dmEl: c.dmEl, level: c.st.level, score: c.st.score,
    g: c.g, wx: c.wxPct, strongest: c.strongest, weakest: c.weakest,
    favor: c.favor, avoid: c.avoid,
    sick: c.by.sick || null, remedy: c.by.remedy || null,
    geju: (c.f && c.f.geju) || null, tiaohou: c.ys.tiaohou || null,
    ps: c.ps.map((p) => ({ key: p.key, label: p.label, ganzhi: p.ganzhi, stem: p.stem, branch: p.branch, tg: p.stemTenGod || '', bg: ((p.hidden && p.hidden[0] && p.hidden[0].tenGod) || '') })),
    hasRen: c.hasRen, selfXing: c.selfXing, rel: c.relList || [],
    dayun: c.dayun.map((d, i, arr) => ({ gz: d.ganzhi, from: d.startAge, to: d.endAge || (arr[i + 1] ? arr[i + 1].startAge - 1 : d.startAge + 9), ten: d.stemTenGod || '' })),
    liunian: (c.liunian || []).slice(0, 12).map((y) => ({ y: y.year, gz: y.ganzhi })),
    ageNow: c.ageNow, gender: (c.r.input && c.r.input.gender) || 'male',
    // cur / curPast 必须带上：prose.js 的版 V 用 c.cur.startAge 现算年龄段，
    // 缺了它只能走兜底句；editions-snapshot 也靠它锁住「当前大运」这个判断。
    cur: c.cur ? { gz: c.cur.ganzhi, from: c.cur.startAge, to: c.cur.endAge || null, ten: c.cur.stemTenGod || '' } : null,
    curPast: c.curPast,
    curSpan: c.curSpan,
    spouseGod: c.spouseGod, spouseW: c.spouseW, meta: c.meta,
    // 七件事只带标题与置信度（约 300B）：长文要按同一份排序讲，不能自己再排一遍。
    // 明细正文留在 seven 版的 blocks 里，长文不复述，只串逻辑。
    seven: ((platesBase.find((p) => p.id === 'seven') || {}).blocks || [])
      .filter((x) => x.t === 'list')[0]
      ? platesBase.find((p) => p.id === 'seven').blocks.filter((x) => x.t === 'list')[0].items.map((x) => ({ p: x.p, title: x.title, conf: x.conf, key: x.key }))
      : [],
    zw: c.zw ? {
      ming: c.zwStarText('命宫'), spouse: c.zwStarText('夫妻'), career: c.zwStarText('官禄'),
      wealth: c.zwStarText('财帛'), body: c.zwStarText('疾厄'), child: c.zwStarText('子女'),
    } : null,
  };
  // 断语版是投影，不是另算一遍：分数、窗口、排序一格不动，只换表达。
  // 只有面板明确要 both 才生成，否则面板第二次切版会拿到 undefined。
  const platesPlain = (opts.editions === 'both' || opts.editions === 'plain')
    ? plates.map((p) => applyEdition(p, 'plain'))
    : null;
  const READ_AS = {
    skeleton: '骨架', cross: '双盘核对', seven: '七件事', review: '走过的路', origin: '出处',
    career: '事业', marriage: '婚姻', health: '健康', decade: '行运', timing: '应期', actions: '对策', appendix: '口径',
  };
  const CN = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
  const cnNum = (n) => (n <= 10 ? CN[n] : (n < 20 ? `十${CN[n - 10]}` : String(n)));
  return {
    system: 'bazi',
    title: `${(r.pillars && r.pillars.year && r.pillars.year.ganzhi) || ''}命盘全解`,
    meta: c.meta,
    // 长文层的输入摘要（report 块据此生成十二版散文）
    ctxBrief,
    plates,
    platesPlain,
    editions: platesPlain ? ['evidence', 'plain'] : ['evidence'],
    // 阅读顺序与版数都从 plates 现算：加一版不用再回来改文案
    readNote: `按「${plates.map((p) => READ_AS[p.id] || p.title).join(' → ')}」读一遍。置信度是结构确定度，不是事情发生的概率。`,
    // 总览是 front matter、盘面页是前置页，两者都不算一「版」：版数就是长文条数，一律现算
    plateCount: plates.length,
    frontMatter: ['overview'],
    versionLabel: `总览 + ${cnNum(plates.length)}版`,
    // 总览要等 client.overview.js 到场才生得出来（它自带 timing/claims，7KB gzip 不进 chart 块）。
    // 缺席时留 null，由 app.js 在打开 PDF 前补算：不能在这里抛，抛了整份全解都会被吞成 null。
    overview: typeof buildOverview === 'function'
      ? buildOverview({ bazi: r, ziwei: c.zw || null, nowYear: c.nowY, plates })
      : null,
    version: 2,
  };
}
