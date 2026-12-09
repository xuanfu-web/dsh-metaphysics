// 事件层（v12）：把「五行·干支·十神·刑冲破害·旺衰」翻成**具体事件类别**，逐年落格。
//
// 与取象层的分工：取象层给「象（行业族）、过程/果、分档」；事件层给「哪一类事、往哪个方向、多大把握、几月」。
//
// 五条硬约束（都是踩过坑之后加的）：
//   1) 判据写死：每格由「流年十神 × 地支刑冲破害 × 用忌」推出，可复算；
//   2) 词表有界：只能取 EVENTS 里登记的类别；
//   3) 概率三档：高/中/低，按命中判据条数算（≥2 高、1 中、0 低）；
//   4) **天干不算柱动**：庚甲相冲是干冲，不是「年柱被冲」；配偶宫同理（癸丁相冲不是配偶宫动）；
//   5) **身份不猜**：学业/在职按 `mode` 定，`auto` 时同时给另一轨的一句话（同盘不同命）。

import { yearContext } from './bagua-year.js';
import { tenGod } from './bazi.js';
import { SCENE_OF_GUA } from './bagua-lexicon.js';
// 年龄分档（未成年 / 学生 / 成人）只要年份差，走统一口径的 solar，不手写减法。
import { ageAtYear } from './timing.js';

export const PROB = ['高', '中', '低'];
export const SCALE = ['大', '中', '小'];
export const MODES = ['auto', 'study', 'work'];

/** 词表（有界；新增类别必须同时补测试） */
export const EVENTS = {
  // 财拆收支两侧：只写“支出”是错的——财为忌说的是“漏得快”，不是“没有进项”
  wealthIn: {
    allowance: '零用/家里给',
    salary: '工资/主业进项',
    side: '副业/外快',
    bonus: '奖金/报销/补助',
    claim: '理赔/赠予',
    asset: '资产变现（卖旧/回款）',
    none: '—',
  },
  wealthOut: {
    lend: '借出/合伙分账',
    property: '置产/学费',
    invest: '投资/项目',
    consume: '消费/装修/电子',
    tax: '税费/医疗/罚款',
    skill: '学习/器材',
    none: '—',
  },
  work: {
    up: '升职/上位',
    down: '被压/考核收紧',
    jump: '离职/换工作',
    move: '换岗/换地点/换行业',
    study: '考证/进修',
    conflict: '与上级/规则冲突',
    side: '兼职/加活',
    maintain: '维持/平稳',
  },
  study: {
    exam: '考试/升学',
    tutor: '补课/学业压力',
    repeat: '复读/转学',
    risk: '学业中断风险',
    stable: '学业平稳',
  },
  marriage: {
    spark: '异性缘/同学亲近',
    crush: '萌动/暗恋（早恋倾向）',
    love: '恋爱/接触',
    tie: '定亲/同居/成婚',
    break: '分手/异地/搬出',
    strain: '因钱或家里意见僵住',
    none: '—',
  },
  health: {
    spleen: '脾胃/消化',
    liver: '肝胆/筋/眼',
    heart: '心火/睡眠/血压',
    kidney: '肾/泌尿/水湿',
    lung: '肺/皮肤/呼吸',
    none: '—',
  },
  family: {
    move: '搬迁',
    shake: '家中变动',
    parents: '父母摩擦',
    elder: '长辈事耗神',
    none: '—',
  },
};

/** 默认值（=「这一年这一格没大事」）：渲染与报告统一显示为「—」 */
export const EVENT_DEFAULTS = new Set(['维持/平稳', '学业平稳', '—']);

const BIJIE = new Set(['比肩', '劫财']);
const YIN = new Set(['正印', '偏印']);
const CAI = new Set(['正财', '偏财']);
const GUANSHA = new Set(['正官', '七杀']);
const SHISHANG = new Set(['食神', '伤官']);

const TYPES_HE_DAY = new Set(['六合', '三合', '半合', '拱合']); // 只认地支合
const TYPES_YM = new Set(['冲', '刑', '自刑', '害', '破']);
const ZHI_CHONG = { 子: '午', 午: '子', 丑: '未', 未: '丑', 寅: '申', 申: '寅', 卯: '酉', 酉: '卯', 辰: '戌', 戌: '辰', 巳: '亥', 亥: '巳' };
const isZhiChong = (r) => r.type === '冲' && r.A && r.B && r.A.branch && r.B.branch && ZHI_CHONG[r.A.branch] === r.B.branch;
/** 地支类关系：冲必须落在六冲表上；其余的刑/自刑/害/破本身就是地支关系 */
const isZhiHit = (r) => (r.type === '冲' ? isZhiChong(r) : TYPES_YM.has(r.type));

const GOOD_RATING = new Set(['大吉', '吉']);
const ADULT = 18;
const STUDENT_MAX = 22;

const probOf = (basis) => (basis.length >= 2 ? '高' : basis.length === 1 ? '中' : '低');
/** 判据里有些只是「说明」（基准收入、当年不见食伤这类），不计入把握：算把握时先剔掉 */
const NOTE_ONLY = [/^当年不见食伤/, /^当年见食伤/, /^财年.*学业期/, /^财星.*走强/];
export const pinsOf = (basis) => (basis || []).filter((b) => !NOTE_ONLY.some((re) => re.test(b)));
const capProb = (p, max) => (['高', '中', '低'].indexOf(p) < ['高', '中', '低'].indexOf(max) ? max : p);
const dayHit = (rel, types) => rel.filter((r) => (types.has(r.type) || (r.type === '冲' && isZhiChong(r)))
  && (r.members || []).includes('day'));
const hitKeys = (rel, key) => rel.filter((r) => isZhiHit(r) && (r.members || []).includes(key));

/**
 * 单年事件。
 * @param {object} natal bazi 结果
 * @param {object} ctx yearContext 结果
 * @param {{caiAvoid:boolean, mode?:string, track?:string}} facts
 */
export function eventsOfYear(natal, ctx, facts = {}) {
  const rel = ctx.relations || [];
  const ys = (natal.frame && natal.frame.yongshen) || {};
  const avoidEl = new Set(ys.avoid || []);
  const gz = ctx.gz;
  const stem = gz[0];
  const branch = gz[1];
  const tg = tenGod(natal.pillars.day.stem, stem);
  const caiYong = !facts.caiAvoid;
  const birthYear = natal.input && natal.input.civil ? natal.input.civil.year : null;
  const age = birthYear ? ageAtYear(ctx.year, { year: birthYear }, 'solar') : null;
  const unknownAge = age === null;
  const minor = unknownAge ? false : age < ADULT;
  const student = unknownAge ? true : age < STUDENT_MAX;
  const track = facts.track || (student ? 'study' : 'work');
  const months = (ctx.columns && ctx.columns.when && ctx.columns.when.yingqiMonths) || [];

  // ── 财：收支两侧分开（只写「支出」是错的：财为忌说的是漏得快，不是没有进项）──
  const wealthIn = { type: EVENTS.wealthIn.none, prob: '低', basis: [] };
  const wealthOut = { type: EVENTS.wealthOut.none, prob: '低', basis: [], scale: '小' };
  const hasYinInChart = !!(natal.frame && natal.frame.godStats
    && ((natal.frame.godStats.byGod.正印 || 0) + (natal.frame.godStats.byGod.偏印 || 0)) > 0);
  const caiInPlay = rel.some((r) => CAI.has(r.A.tg) || CAI.has(r.B.tg));
  const caiChongHe = rel.some((r) => ['冲', '六合', '五合', '三合', '半合', '拱合'].includes(r.type)
    && (CAI.has(r.A.tg) || CAI.has(r.B.tg)));

  // 进项：先给「基准收入」（在职＝工资、在学＝零用），再看流年加项——
  // 常态收入不随流年变；流年只决定「加项在哪」（副业/奖金/分成）。
  if (track === 'study') {
    wealthIn.type = EVENTS.wealthIn.allowance;
    wealthIn.basis.push('学业期基准：零用/家里给');
  } else {
    wealthIn.type = EVENTS.wealthIn.salary;
    wealthIn.basis.push('在职基准：工资/主业进项');
  }
  if (CAI.has(tg)) {
    if (track === 'study') {
      // 学业期没有「工资/副业」这回事：财年只影响花销，不动进项
      wealthIn.basis.push(`财年${stem}（学业期：进项仍按零用走）`);
    } else if (caiChongHe) {
      wealthIn.type = EVENTS.wealthIn.side;
      wealthIn.basis.push(`财星${tg}透而逢冲合（主业受牵，副业/外快更活）`);
    } else {
      wealthIn.basis.push(`流年干${stem}为${tg}（财星透干，主业进项走强）`);
    }
  } else if (YIN.has(tg)) {
    wealthIn.type = EVENTS.wealthIn.bonus;
    wealthIn.basis.push(`印年${stem}（奖金/报销/补助类入账）`);
  } else if (BIJIE.has(tg)) {
    wealthIn.type = EVENTS.wealthIn.side;
    wealthIn.basis.push(`比劫年${stem}（与人合作分成/接活）`);
  } else if (GUANSHA.has(tg) && hasYinInChart) {
    wealthIn.type = EVENTS.wealthIn.salary;
    wealthIn.basis.push(`官杀年${stem}＋本盘有印（稳定收入随岗位走）`);
  }
  wealthIn.prob = probOf(pinsOf(wealthIn.basis));

  // 支出：比劫→借出/分账；印→置产/学费；财年→投资或消费；官杀→税费医疗；食伤→项目投入
  if (BIJIE.has(tg)) {
    wealthOut.type = EVENTS.wealthOut.lend;
    wealthOut.basis.push(`流年干${stem}为${tg}（比劫夺财：借出/被分账）`);
    if (caiInPlay) wealthOut.basis.push('当年关系动到财星');
  } else if (YIN.has(tg)) {
    wealthOut.type = EVENTS.wealthOut.property;
    wealthOut.basis.push(`流年干${stem}为${tg}（印＝文书/不动产/学费）`);
  } else if (CAI.has(tg)) {
    if (track === 'study') {
      wealthOut.type = EVENTS.wealthOut.skill;
      wealthOut.basis.push(`财年${stem}在学业期（零用/数码/社交支出）`);
    } else {
      const hasShi = rel.some((r) => SHISHANG.has(r.A.tg) || SHISHANG.has(r.B.tg));
      wealthOut.type = hasShi ? EVENTS.wealthOut.invest : EVENTS.wealthOut.consume;
      wealthOut.basis.push(`流年干${stem}为${tg}${caiYong ? '' : '，而财在本盘为忌'}`);
      wealthOut.basis.push(hasShi ? '当年见食伤（投项目/买设备，不只是消费）' : '当年不见食伤（消费/装修/电子，不是投资）');
      if (caiChongHe) wealthOut.basis.push('财星被冲/合（易被套或绑定）');
    }
  } else if (GUANSHA.has(tg)) {
    wealthOut.type = EVENTS.wealthOut.tax;
    wealthOut.basis.push(`流年干${stem}为${tg}（官杀＝税费/医疗/罚款）`);
  } else if (SHISHANG.has(tg)) {
    wealthOut.type = track === 'study' ? EVENTS.wealthOut.skill : EVENTS.wealthOut.invest;
    wealthOut.basis.push(`流年干${stem}为${tg}（食伤＝技能/项目投入）`);
  }
  const EL_OF = { 子: '水', 丑: '土', 寅: '木', 卯: '木', 辰: '土', 巳: '火', 午: '火', 未: '土', 申: '金', 酉: '金', 戌: '土', 亥: '水' };
  const el = EL_OF[branch];
  if (['巳', '午'].includes(branch) && avoidEl.has('火') && wealthOut.type !== EVENTS.wealthOut.none) {
    wealthOut.basis.push(`流年支${branch}属火且火为忌（该笔偏消费/装修/电子）`);
    if (wealthOut.type === EVENTS.wealthOut.invest) wealthOut.type = EVENTS.wealthOut.consume;
  }
  // 量级：财透且逢冲合＝大；仅涉财＝中；不涉财＝小
  wealthOut.scale = CAI.has(tg) && caiInPlay ? '大' : (CAI.has(tg) || caiInPlay ? '中' : '小');
  wealthOut.prob = probOf(pinsOf(wealthOut.basis));
  // ── 具体到事：物件 / 对象 / 后果（v16）────────────────────────
  // 物件由流年支五行走；借出对象由「比劫在哪一柱」定；后果由「有没有制」定。
  const OBJ = {
    consume: { 火: '数码/家电/装修', 土: '家具/装修材料', 金: '车/五金/手机', 水: '出行/旅游', 木: '书课/绿植' },
    property: { 火: '家电/装修', 土: '房/地', 金: '车/设备', 水: '牌照/押金', 木: '课程/书籍' },
    invest: { 火: '项目/设备', 土: '房产/囤货', 金: '金融/机械', 水: '贸易/物流', 木: '内容/教育' },
    skill: { 火: '数码/课程', 土: '教材/器材', 金: '乐器/工具', 水: '网课/软件', 木: '书籍/文具' },
  };
  const KIND_OF_TYPE = new Map([
    [EVENTS.wealthOut.consume, 'consume'], [EVENTS.wealthOut.property, 'property'],
    [EVENTS.wealthOut.invest, 'invest'], [EVENTS.wealthOut.skill, 'skill'],
  ]);
  const kind = KIND_OF_TYPE.get(wealthOut.type);
  if (kind) wealthOut.detail = OBJ[kind][el] || '';
  // 借出对象：看比劫在哪个柱（年/月＝亲戚同事，日＝朋友兄弟，时＝晚辈/客户）
  if (wealthOut.type === EVENTS.wealthOut.lend) {
    const bijieEnd = rel.map((r) => [r.A, r.B]).flat()
      .find((e) => e && BIJIE.has(e.tg) && ['year', 'month', 'day', 'hour'].includes(e.key));
    const who = bijieEnd
      ? ({ year: '亲戚/长辈', month: '同事/同辈', day: '朋友/兄弟', hour: '晚辈/客户' }[bijieEnd.key] || '熟人')
      : '熟人';
    wealthOut.detail = `借给${who}`;
  }
  // 进项的对象/来源：加薪、年终、接活、回款
  if (wealthIn.type === EVENTS.wealthIn.salary) {
    const up = GUANSHA.has(tg) && hasYinInChart && GOOD_RATING.has(ctx.rating);
    wealthIn.detail = up ? '含加薪/升档' : '按月发';
  } else if (wealthIn.type === EVENTS.wealthIn.bonus) {
    wealthIn.detail = '年终/报销/补助';
  } else if (wealthIn.type === EVENTS.wealthIn.side) {
    wealthIn.detail = BIJIE.has(tg) ? '与人分成' : '接活/外单';
  } else if (wealthIn.type === EVENTS.wealthIn.allowance) {
    wealthIn.detail = '按月给';
  } else if (wealthIn.type === EVENTS.wealthIn.claim) {
    wealthIn.detail = '理赔/受赠';
  }
  // ── 工作 / 学业（按轨切换）─────────────────────────────
  const work = { type: EVENTS.work.maintain, prob: '低', basis: [] };
  const studyRow = { type: EVENTS.study.stable, prob: '低', basis: [] };
  // 学业受阻：印被冲克 / 财克印 / 官杀压身
  const yinHit = rel.filter((r) => (YIN.has(r.A.tg) || YIN.has(r.B.tg)) && ['冲', '克'].includes(r.type));
  const caiKeYin = rel.some((r) => CAI.has(r.A.tg) && YIN.has(r.B.tg));
  const guanHeavy = (natal.frame && natal.frame.godStats && (natal.frame.godStats.byGod.正官 || 0) + (natal.frame.godStats.byGod.七杀 || 0)) > 3;
  if (yinHit.length) studyRow.basis.push('印星被冲/克（学业线受扰）');
  if (caiKeYin) studyRow.basis.push('财克印（现实条件挤占学业）');
  if (guanHeavy && studyRow.basis.length) studyRow.basis.push('官杀偏重（压力压过学业）');
  // 中断风险要「判据 ≥2 且当年评级不吉」才给；评级吉而印星受扰，只算“补课/学业压力”
  if (studyRow.basis.length >= 2 && !GOOD_RATING.has(ctx.rating)) studyRow.type = EVENTS.study.risk;
  else if (studyRow.basis.length) studyRow.type = EVENTS.study.tutor;
  if (minor && studyRow.type === EVENTS.study.stable && GOOD_RATING.has(ctx.rating)) studyRow.basis.push('未成年段评级吉（学业顺）');
  studyRow.prob = probOf(studyRow.basis);

  const ymHit = hitKeys(rel, 'year').concat(hitKeys(rel, 'month'));
  // 环境动（换工作/换地点）：强＝年或月被冲/自刑/刑；弱＝月被害/破；另加「月干被冲」
  const envStrong = ymHit.filter((r) => ['冲', '自刑', '刑'].includes(r.type));
  const envWeak = hitKeys(rel, 'month').filter((r) => ['害', '破'].includes(r.type));
  const monthStemChong = rel.filter((r) => r.type === '冲' && !isZhiChong(r) && (r.members || []).includes('month'));
  // 日支自刑＝自身不安/居所与岗位跟着挪（对拍锚点：2019 亥亥自刑在日支，实际换了工作地点）
  const daySelf = hitKeys(rel, 'day').filter((r) => r.type === '自刑');
  // 时柱被动＝居所/工作地跟着挪（对拍锚点：2020 未子相害在时柱，实际换了地方）
  const hourHit = hitKeys(rel, 'hour');
  // 日支被破/害＝自身与居所那头在动（配合月干冲＝一年两次；锚点：2022 年中一次、年底一次）
  const dayBreak = hitKeys(rel, 'day').filter((r) => ['破', '害'].includes(r.type));
  const envSignals = [envStrong.length, monthStemChong.length, envWeak.length, daySelf.length, hourHit.length].filter((n) => n > 0);
  const envMove = envSignals.length > 0;
  if (GUANSHA.has(tg) && hasYinInChart && GOOD_RATING.has(ctx.rating)) {
    work.type = EVENTS.work.up; work.basis.push(`官杀年${stem}＋本盘有印且当年评级吉（官印相生＝升职/上位）`);
  } else if (GUANSHA.has(tg)) {
    work.type = EVENTS.work.down; work.basis.push(`官杀年${stem}且当年评级不吉（压力/考核收紧）`);
  }
  // 伤官见官 ≠ 一定冲突：对拍锚点 2024（甲辰·评级吉）实际没跟上级顶过。
  // 收紧为「当年评级不吉」或「关系里真的出现伤官克官」才判冲突。
  const shiKeGuan = rel.some((r) => r.type === '克'
    && ((SHISHANG.has(r.A && r.A.tg) && GUANSHA.has(r.B && r.B.tg))
      || (SHISHANG.has(r.B && r.B.tg) && GUANSHA.has(r.A && r.A.tg))));
  if (tg === '伤官' && rel.some((r) => GUANSHA.has(r.A.tg) || GUANSHA.has(r.B.tg))
    && (!GOOD_RATING.has(ctx.rating) || shiKeGuan)) {
    work.type = EVENTS.work.conflict;
    work.basis.push(shiKeGuan ? '伤官克官（关系层直接冲撞，与上级/规则正面冲突）' : '伤官见官且当年评级不吉（易与上级顶撞）');
  }
  if (YIN.has(tg) && work.basis.length === 0) {
    work.type = EVENTS.work.study; work.basis.push(`印年${stem}（考证/进修/换稳平台）`);
  }
  if (CAI.has(tg) && !caiYong && work.basis.length === 0) {
    work.type = EVENTS.work.side; work.basis.push('财年为忌（兼职/加活，越忙越耗）');
  }
  // 环境动（换工作/换地点/换行业）：强＝年或月被冲/自刑/刑；弱＝月被害/破；另加「月干被冲」。
  // 依据用户 2026-11-30 的对拍：2017/2019/2022 三次换动，分别是「酉戌害在月」「亥亥自刑在年」「丙壬冲月干」。
  if (envMove) {
    if ([EVENTS.work.maintain, EVENTS.work.side, EVENTS.work.down, EVENTS.work.study].includes(work.type)) {
      work.type = EVENTS.work.move;
    }
    if (!work.basis.length) work.basis.push('年/月柱被动（环境要动）');
    // 两个以上独立引动（如 2022 丙壬冲月干 + 寅亥破日支）→ 年内两次换动
    // 只有「月干被冲 + 日支被破/害」这一种组合判年内两次（锚点：2022 年中一次、年底一次）；
    // 其他多信号年份不判两次，避免把 2024（月冲+年自刑）也写成两动。
    if (monthStemChong.length > 0 && dayBreak.length > 0) {
      work.multi = true;
      work.basis.push('两处独立引动（年内不止一次换动）');
    }
  }
  if (ymHit.length) work.basis.push(`年/月柱被${[...new Set(ymHit.map((r) => r.type))].join('/')}（环境要动）`);
  work.prob = probOf(work.basis);

  // ── 婚 / 感情（按年龄换词表，未成年只作倾向）──────────
  const marriage = { type: EVENTS.marriage.none, prob: '低', basis: [] };
  const heDay = dayHit(rel, TYPES_HE_DAY);
  const chongDay = dayHit(rel, new Set(['冲']));
  if (heDay.length) {
    const isTriple = heDay.some((r) => r.type === '三合');
    marriage.basis.push(`配偶宫（日支）被${heDay.map((r) => r.type).join('/')}合动`);
    if (CAI.has(tg)) marriage.basis.push('流年干为财星（妻星同动）');
    if (minor) {
      marriage.type = (age !== null && age < 15) ? EVENTS.marriage.spark : EVENTS.marriage.crush;
      marriage.basis.push(`未成年（${age} 岁）：只作倾向，不判成婚`);
    } else if (isTriple && GOOD_RATING.has(ctx.rating) && !student) {
      marriage.type = EVENTS.marriage.tie;
    } else {
      marriage.type = EVENTS.marriage.love;
    }
  }
  if (chongDay.length) {
    if (minor) {
      marriage.type = EVENTS.marriage.crush;
      marriage.basis = [`配偶宫被冲（${age} 岁，未成年只作波动倾向）`];
    } else {
      marriage.type = EVENTS.marriage.break;
      marriage.basis = ['配偶宫被地支冲（分手/异地/搬出）'];
    }
  }
  if (!minor && CAI.has(tg) && !caiYong && [EVENTS.marriage.love, EVENTS.marriage.tie].includes(marriage.type)) {
    marriage.type = EVENTS.marriage.strain;
    marriage.basis.push('财为忌而婚象起（因钱或家里意见卡住）');
  }
  marriage.prob = probOf(marriage.basis);
  if (minor) marriage.prob = capProb(marriage.prob, '中');

  // ── 健康（v13-A：**必须有真实引动才报**；流年支五行只作定位，不再当判据）──
  const health = { type: EVENTS.health.none, prob: '低', basis: [], pins: [] };
  const TYPE_OF_EL = { 土: EVENTS.health.spleen, 金: EVENTS.health.liver, 火: EVENTS.health.heart, 水: EVENTS.health.kidney, 木: EVENTS.health.liver };
  // 引动＝该行在当年的关系里被冲/克/刑/害/破
  const elHits = rel.filter((r) => ['冲', '克', '刑', '害', '破', '自刑'].includes(r.type)
    && ((r.A && r.A.wuxing === el) || (r.B && r.B.wuxing === el)));
  if (elHits.length) {
    health.type = TYPE_OF_EL[el];
    health.pins.push(`流年${branch}（${el}）被${[...new Set(elHits.map((r) => r.type))].join('/')}`);
    if (avoidEl.has(el)) health.pins.push(`该行在本盘为忌（${el}）`);
    health.basis = [...health.pins];
    health.note = `部位由流年支${branch}（${el}）定位`;
  }
  health.prob = health.pins.length ? probOf(health.pins) : '低';

  // ── 家（v13-A：年柱=长辈/根基，月柱=父母；只有「冲」且年月同动才算搬迁）──
  const family = { type: EVENTS.family.none, prob: '低', basis: [], pins: [] };
  const yHit = hitKeys(rel, 'year');
  const mHit = hitKeys(rel, 'month');
  const yChong = yHit.some((r) => r.type === '冲');
  const mChong = mHit.some((r) => r.type === '冲');
  if (yChong && mChong) {
    family.type = EVENTS.family.move;
    family.pins.push('年柱与月柱同时被冲（家宅动）');
  } else if (yHit.length) {
    family.type = EVENTS.family.shake;
    family.pins.push(`年柱被${[...new Set(yHit.map((r) => r.type))].join('/')}（长辈/根基这条线）`);
  } else if (mHit.length) {
    family.type = EVENTS.family.parents;
    family.pins.push(`月柱被${[...new Set(mHit.map((r) => r.type))].join('/')}（父母/工作环境）`);
  }
  // 亲人这条线：印＝庇护/长辈，印被冲克 → 长辈事（对拍锚点：2016 丙克庚，实际家里出了大事）
  const yinHurt = rel.filter((r) => (YIN.has(r.A && r.A.tg) || YIN.has(r.B && r.B.tg))
    && ['冲', '克'].includes(r.type)
    && [r.A, r.B].some((e) => e && ['year', 'month'].includes(e.key)));
  if (yinHurt.length && family.type === EVENTS.family.none) {
    family.type = EVENTS.family.elder;
    family.pins.push('印星（庇护/长辈）被冲克，且落在年/月长辈宫');
  }

  family.basis = [...family.pins];
  family.prob = family.pins.length ? probOf(family.pins) : '低';

  // ── v13-A 闸门：**没有真实引动就不报**（留空比编一条更有用）──
  // 财：星动（十神属财/比劫/印/官杀/食伤）或 财星被冲合 或 火忌触发；三者皆无 → 维持
  const wealthActive = CAI.has(tg) || BIJIE.has(tg) || YIN.has(tg) || GUANSHA.has(tg) || SHISHANG.has(tg)
    || caiInPlay || (['巳', '午'].includes(branch) && avoidEl.has('火'));
  if (!wealthActive) {
    wealthIn.type = EVENTS.wealthIn.none; wealthIn.basis = []; wealthIn.prob = '低';
    wealthOut.type = EVENTS.wealthOut.none; wealthOut.basis = []; wealthOut.prob = '低'; wealthOut.scale = '小';
  }
  // 工作：官杀/印/财忌/伤官见官/年月柱地支动；皆无 → 维持
  const workActive = GUANSHA.has(tg) || YIN.has(tg) || (CAI.has(tg) && !caiYong) || ymHit.length > 0 || envMove
    || (tg === '伤官' && rel.some((r) => GUANSHA.has(r.A.tg) || GUANSHA.has(r.B.tg)));
  if (!workActive) { work.type = EVENTS.work.maintain; work.basis = []; work.prob = '低'; }
  // 学业：只有"印被冲克/财克印"才报；没有受扰 → 留空（不再年年写"学业平稳"）
  const studyActive = yinHit.length > 0 || caiKeYin;
  if (!studyActive) { studyRow.type = EVENTS.study.stable; studyRow.basis = []; studyRow.prob = '低'; }

  // ── v17：后果一律引取象层的「果」（逐字），并给每格挂一条可追溯的关系 ──
  // 规则：每格要么挂上「当年某条关系」（含柱位/卦/过程/果/分/档），要么写「无明确取象」；
  //       后果直接取那条关系的 `result` 末段，不再由本文件自造词（测试会卡：自造即红）。
  const tierRank = (r) => (r.p0 ? 0 : 1);
  const bestRel = (pred) => {
    const pool = rel.filter(pred);
    if (!pool.length) return null;
    return pool.slice().sort((a, b) => tierRank(a) - tierRank(b) || (b.score || 0) - (a.score || 0))[0];
  };
  const GUA_CN = { qian: '乾', kun: '坤', zhen: '震', xun: '巽', kan: '坎', li: '离', gen: '艮', dui: '兑' };
  const cn = (g) => (g ? (GUA_CN[g] || g) : null);
  const guaOf = (r) => (r && r.B ? { wei: cn(r.B.guaWei), qi: cn(r.B.guaQi) } : null);
  const srcOf = (r, role) => (r ? {
    role,
    relation: r.text,
    type: r.type,
    members: r.members || [],
    gua: guaOf(r),
    process: r.process || null,
    result: r.result || null,
    score: r.score,
    tier: r.tier || null,
  } : null);
  const lastClause = (s) => (s ? String(s).split('；').filter(Boolean).pop() : null);
  const attach = (cell, r, role) => {
    cell.source = srcOf(r, role);
    cell.effect = r && r.result ? lastClause(r.result) : '无明确取象';
    return cell;
  };
  const hasEnd = (r, set) => !!r && (set.has(r.A && r.A.tg) || set.has(r.B && r.B.tg));

  // 财出：按支出类型挑对应关系（借出看比劫、置产看印、税费看官杀、投资/消费看财，兜底取 P0 首条）
  const outRel = (() => {
    if (wealthOut.type === EVENTS.wealthOut.lend) return bestRel((r) => hasEnd(r, BIJIE)) || bestRel((r) => r.p0);
    if (wealthOut.type === EVENTS.wealthOut.property) return bestRel((r) => hasEnd(r, YIN)) || bestRel((r) => r.p0);
    if (wealthOut.type === EVENTS.wealthOut.tax) return bestRel((r) => hasEnd(r, GUANSHA)) || bestRel((r) => r.p0);
    if (wealthOut.type === EVENTS.wealthOut.invest || wealthOut.type === EVENTS.wealthOut.consume) {
      return bestRel((r) => hasEnd(r, CAI)) || bestRel((r) => r.p0);
    }
    return bestRel((r) => r.p0);
  })();
  if (wealthOut.type !== EVENTS.wealthOut.none) attach(wealthOut, outRel, 'wealthOut');
  const inRel = bestRel((r) => hasEnd(r, CAI)) || bestRel((r) => r.p0);
  if (wealthIn.type !== EVENTS.wealthIn.none) attach(wealthIn, inRel, 'wealthIn');
  attach(work, bestRel((r) => r.p0), 'work');
  // 换动年给「可能的行业场景」：取当年高分关系 B 端的卦场景，最多 3 个（2022 实际是 美发→电销→搭建，
  // 对应 兑（门店/电销）与 震（搭建施工）——只作候选线索，不当断言）
  if (work.type === EVENTS.work.move) {
    const scenes = [...new Set((rel || []).slice()
      .sort((a, b) => (b.score || 0) - (a.score || 0))
      .flatMap((r) => [r.A && r.A.guaWei, r.B && r.B.guaWei])
      .filter(Boolean)
      .map((g) => SCENE_OF_GUA[g])
      .filter(Boolean))].slice(0, 3);
    if (scenes.length) work.scenes = scenes;
  }
  // 打工/技艺这条线的落点（对拍锚点：2016 辍学后学美发）
  if (work.type === EVENTS.work.side || work.type === EVENTS.work.move) {
    work.detail = work.type === EVENTS.work.side ? '门店·技艺类（美发/厨艺/维修）' : '换单位/换地点';
  }
  attach(studyRow, bestRel((r) => hasEnd(r, YIN)) || bestRel((r) => r.p0), 'study');
  attach(marriage, (chongDay[0] || heDay[0] || null), 'marriage');
  attach(health, elHits[0] || null, 'health');
  attach(family, (yHit[0] || mHit[0] || yinHurt[0] || null), 'family');

  const primary = track === 'study' ? studyRow : work;
  const alt = track === 'study'
    ? { track: 'work', label: '若无在学（已工作）', type: work.type, prob: work.prob }
    : { track: 'study', label: '若仍在学', type: studyRow.type, prob: studyRow.prob };

  return {
    year: ctx.year, gz, rating: ctx.rating, dayun: ctx.dayun.gz, tg, age, track,
    wealthIn, wealthOut, work, study: studyRow, primary,
    marriage, health, family,
    months: months.map((x) => `农历${x.month}月(${x.why})`),
    alt,
  };
}

/** 年级判定：学业受阻风险 + 早入社会倾向（盘级，不是事件级） */
export function schoolVerdict(natal) {
  const g = (natal.frame && natal.frame.godStats && natal.frame.godStats.byGod) || {};
  const yin = (g.正印 || 0) + (g.偏印 || 0);
  const cai = (g.正财 || 0) + (g.偏财 || 0);
  const guan = (g.正官 || 0) + (g.七杀 || 0);
  const bijie = (g.比肩 || 0) + (g.劫财 || 0);
  const basis = [];
  if (cai > yin) basis.push(`财(${cai}) 大于 印(${yin})：现实条件挤占学业`);
  if (yin < 2) basis.push(`印偏薄(${yin})：靠资质/文凭的支撑有限`);
  if (guan > 3) basis.push(`官杀偏重(${guan})：压力型环境`);
  if (bijie > 3) basis.push(`比劫偏重(${bijie})：靠自己打拼的倾向`);
  const early = basis.length >= 3 ? '偏高' : basis.length === 2 ? '中' : '低';
  return {
    yin, cai, guan, bijie, early,
    basis,
    note: '学业/学历只能给区间与倾向，判不出具体文凭与是否辍学；要确定须由当事人给事实锚点。',
  };
}

/** 逐年事件序列 */
export function buildEvents(natal, natalArgs, opts = {}) {
  if (!natal || natal.system !== 'bazi') return null;
  const from = Number(opts.from) || (natal.input && natal.input.civil ? natal.input.civil.year : null);
  const to = Number(opts.to) || from + 30;
  if (!from) return null;
  const ys = (natal.frame && natal.frame.yongshen) || {};
  const facts = {
    caiAvoid: (ys.avoid || []).includes('火') || (ys.avoidTenGods || []).some((g) => CAI.has(g)),
    mode: MODES.includes(opts.mode) ? opts.mode : 'auto',
  };
  const rows = [];
  for (let y = from; y <= to; y += 1) {
    const ctx = yearContext(natal, y, natalArgs);
    if (!ctx) continue;
    const birth = natal.input && natal.input.civil ? natal.input.civil.year : null;
    const age = birth ? y - birth : null;
    // 有锚点时按锚点切轨（studyUntil＝最后一年在学），没有就按年龄
    const auto = Number.isInteger(opts.studyUntil)
      ? (y <= opts.studyUntil ? 'study' : 'work')
      : (age !== null && age < STUDENT_MAX ? 'study' : 'work');
    const track = facts.mode === 'auto' ? auto : facts.mode;
    rows.push(eventsOfYear(natal, ctx, { ...facts, track }));
  }
  return {
    from, to, rows, mode: facts.mode,
    domains: ['wealth', 'work', 'marriage', 'health', 'family'],
    school: schoolVerdict(natal),
    note: '事件层：类别由「流年十神 × 地支刑冲破害 × 用忌」推出，概率按判据条数分高/中/低；'
      + '未成年只作感情倾向；学业/在职按 mode 切（auto 会给另一轨一句话）；不报公司、金额、姓名。',
  };
}

export { probOf, isZhiChong, schoolVerdict as schoolOf };
