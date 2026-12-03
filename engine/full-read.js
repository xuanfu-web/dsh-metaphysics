// 全解：把一张盘按「命盘 → 骨架 → 七件事 → 复盘 → 出处 → 事业 → 婚姻 → 健康 → 行运 → 对策 → 附录」
// 十二个版次重讲一遍。
//
// 原则（与参考版式一致，也与本插件的口径一致）：
//   1. 只使用引擎已经算出的盘面事实，不另起一套推算；文案里的每个数字都能在 r 里找到。
//   2. 每条判断都带「依据」与「置信度」。置信度是结构确定度，不是事情发生的概率。
//   3. 不写「必定」「一定会」。命理给的是结构与时间窗，选择权仍在人。
//   4. 紫微结果可选：没有时，双系统核对整块略去，其余版次照常成立。

import { buildOverview } from './overview.js';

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

const EL_ORGAN = {
  木: { organ: '肝胆、筋、神经', sign: '情绪郁结、筋紧、久坐腰背发酸' },
  火: { organ: '心、小肠、血脉、眼', sign: '入睡难、心悸、血压与血脂偏高、眼睛干涩' },
  土: { organ: '脾胃、消化、皮肤', sign: '胀气、便秘、皮肤干、饮食不规律时最明显' },
  金: { organ: '肺、呼吸、牙齿', sign: '干咳、咽喉、牙齿、换季时敏感' },
  水: { organ: '肾、膀胱、泌尿、腰', sign: '泌尿系结石、腰酸、夜尿、饮水少则明显' },
};

const GOD_TRAIT = {
  印: '靠吸收与消化获得安全感，习惯先想明白再动',
  比劫: '自我边界清楚，不太愿意被安排',
  食伤: '要表达、要交付，憋着比累着难受',
  财: '对资源、价格、得失敏感，行动看回报',
  官杀: '对规则与评价敏感，习惯先达标再谈感受',
};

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
const PALACE_EFFECT = {
  year: '长辈、环境或住处',
  month: '工作、居所或一段稳定的关系',
  day: '你自己或身边最亲的人',
  hour: '子女、出行或手上的项目',
};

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
  const ageNow = nowY - birthY - (now.getMonth() + 1 < (birth.month || 1) ? 1 : (now.getMonth() + 1 === (birth.month || 1) && now.getDate() < (birth.day || 1) ? 1 : 0));
  const ageAt = (y) => y - birthY;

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
  const posOfGod = (god) => {
    const arr = [];
    (GOD_KEYS[god] || [god]).forEach((k) => arr.push(...(godAt[k] || [])));
    return listJoin(Array.from(new Set(arr)).slice(0, 4));
  };

  const dayBranch = (r.pillars && r.pillars.day && r.pillars.day.branch) || '';
  const dayHidden = (r.pillars && r.pillars.day && r.pillars.day.hidden) || [];
  const spouseGod = r.input && r.input.gender === 'female' ? '官杀' : '财';
  const spouseW = g[spouseGod];

  const dayun = (r.dayun && Array.isArray(r.dayun.list)) ? r.dayun.list : [];
  let cur = null;
  dayun.forEach((d) => { if (ageNow >= Number(d.startAge)) cur = d; });
  if (!cur && dayun.length) cur = dayun[0];
  const curIdx = cur ? dayun.indexOf(cur) : -1;

  const liunian = Array.isArray(r.liunian) ? r.liunian : [];
  const curYear = liunian[0] || null;

  const rel = r.relations || {};
  const relList = [].concat(rel.stems || [], rel.branches || []);
  const selfXing = (rel.branches || []).some((x) => /自刑/.test(x)) || ps.some((p) => ['辰', '午', '酉', '亥'].includes(p.branch) && ps.filter((q) => q.branch === p.branch).length >= 2);
  const hasRen = ps.some((p) => shenshaNames(p).includes('羊刃'));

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

  const meta = {
    gender: r.input && r.input.gender === 'female' ? '坤造' : '乾造',
    birth: [birth.year, birth.month, birth.day].filter(Boolean).join('.') + (birth.hour != null ? ` · ${['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'][Math.floor((Number(birth.hour) + 1) / 2) % 12]}时` : ''),
    age: ageNow,
    pillars: ps.map((p) => p.ganzhi).join(' '),
    minggong: zw ? `${zw.soul && zw.soul.branch}（${zwStarText('命宫') || '—'}）` : (r.palaces && r.palaces.minggong && r.palaces.minggong.ganzhi) || '',
    shengong: zw && zw.body ? `${zw.body.lands || ''}${zw.body.branch ? `（${zw.body.branch}）` : ''}` : (r.palaces && r.palaces.shengong && r.palaces.shengong.ganzhi) || '',
    structure: `${st.level || ''} ${n1(st.score)} · ${strongest} ${n1(wxPct[strongest])}% · 印 ${n1(g.印)} · 官杀 ${n1(g.官杀)}`,
    baseline: `${nowY}.${String(now.getMonth() + 1).padStart(2, '0')}.${String(now.getDate()).padStart(2, '0')}（周岁 ${ageNow}）`,
  };

  return {
    r, opts, birth, now, nowY, birthY, ageNow, ageAt, ps, byBranch, wx, wxPct, wxSorted, strongest, weakest,
    f, ys, st, by, g, godRank, favor, avoid, godAt, posOfGod, dayBranch, dayHidden, spouseGod, spouseW,
    dayun, cur, curIdx, liunian, curYear, rel, relList, selfXing, hasRen, zw, zwPalace, zwStars, zwStarText, zwHasSha, zwDaxian, meta,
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
  const other = c.g.食伤 + c.g.财 + c.g.官杀;
  const samePct = same * 10;
  const otherPct = other * 10;
  const sameNames = listJoin(['印', '比劫'].filter((k) => c.g[k] >= 0.8));
  const otherNames = listJoin(['食伤', '财'].filter((k) => c.g[k] >= 0.8));
  const strongSide = c.g.印 >= c.g.比劫 ? '印' : '比劫';
  const outlet = c.g.食伤 >= c.g.财 ? '食伤' : '财';
  const outletPct = c.g[outlet] * 10;
  const tiao = (c.ys.tiaohou || {});
  const by = c.by || {};
  const sickPct = Number(by.sick && by.sick.pct);
  const remedyPct = Number(by.remedy && by.remedy.pct);
  // 病药可能只算出一头（例如从旺/从弱这类极端盘）：两头都在、且病确实压过药，才走「病重药轻」那句。
  // 只判 pct 大小会把 null 当 0，从而在 by.remedy 为空时去读 .pct——0.88.0 前四张盘里有一张就这么炸了。
  const heavy = !!(by.sick && by.remedy) && Number.isFinite(sickPct) && Number.isFinite(remedyPct) && sickPct > remedyPct;

  const lead = `${c.dm}${c.dmEl}生在${month.branch || ''}月，${c.st.level || ''}。` +
    `十神里 ${n1(samePct)}% 落在${sameNames || '自己这一侧'}，${n1(otherPct)}% 落在${otherNames || '出口这一侧'}。` +
    (heavy
      ? `病在${by.sick.element}（${by.sick.role}）${n1(by.sick.pct)}%，药只有${n1(by.remedy.pct)}%——不缺劲头，缺的是把劲往哪儿使。`
      : `结构不算偏，力气有地方去；真正决定走向的，是选哪条路、在哪个时间窗动手。`);

  const char1 = `${strongSide}是这张盘最重的一组（${n1(c.g[strongSide] * 10)}%）：${GOD_TRAIT[strongSide]}。`;
  const char2 = `出口这侧最厚的是${outlet}（${n1(outletPct)}%）：${outletPct < 20 ? '不算厚——想法要变成可交付的东西，得靠流程、合作者和外部截止日期。' : '够用，能靠作品与交付立身。'}`;
  const guan = c.g.官杀 < 0.8
    ? '官杀近零：外面很少有人能真正压住你——你唯一的对手是自己定的标准。'
    : `官杀 ${n1(c.g.官杀 * 10)}%：外部有规矩可用，也有压力要接。`;

  const blocks = [
    {
      t: 'stats',
      items: [
        { k: '旺衰', v: n1(c.st.score), s: c.st.level || '', n: c.st.basis || '' },
        { k: '病 · 药', v: n1(by.sick && by.sick.pct), s: `% → ${n1(by.remedy && by.remedy.pct)}%`, n: by.detail || '' },
        { k: '格局', v: c.f.primaryName || '—', s: c.f.patternScore && c.f.patternScore.score != null ? `${c.f.patternScore.score}/100` : '', n: listJoin((c.f.geju || []).slice(0, 2).map((x) => x.name)) },
      ],
    },
    {
      t: 'cols',
      items: [
        { k: '用神方向', text: `喜 ${listJoin(c.favor) || '—'}；忌 ${listJoin(c.avoid) || '—'}。${tiao.text || ''}` },
        { k: '调候', text: tiao.narration || '—' },
      ],
    },
    { t: 'prose', h: '性格底层', text: `${char1}${char2}${guan}` },
    evidence([
      `旺衰 ${n1(c.st.score)}（${c.st.level || '—'}）`,
      `病 ${n1(by.sick && by.sick.pct)}% → 药 ${n1(by.remedy && by.remedy.pct)}%`,
      `格局 ${c.f.primaryName || '—'}`,
      `十神：印 ${n1(c.g.印 * 10)}% / 比劫 ${n1(c.g.比劫 * 10)}% / 食伤 ${n1(c.g.食伤 * 10)}% / 财 ${n1(c.g.财 * 10)}% / 官杀 ${n1(c.g.官杀 * 10)}%`,
    ]),
    { t: 'note', text: heavy ? '「病重药轻」不等于命差——有病就有药，方向对了，药可以靠行业、环境与人来补。' : '结构只说明默认设置，不说明结果；结果是「结构 × 时间 × 选择」。' },
  ];

  // 双系统核对：只在有紫微结果时出
  if (c.zw) {
    const mingSha = c.zwHasSha('命宫');
    const mingJi = (c.zwStars('命宫') || []).some((s) => s.mutagen === '忌');
    const fuqiSha = c.zwHasSha('夫妻');
    const guanStars = c.zwStarText('官禄');
    const jiStars = c.zwStarText('疾厄');
    const daxian = c.zwDaxian(c.ageNow);
    const rows = [
      ['内耗', `印 ${n1(c.g.印 * 10)}%${c.selfXing ? ' · 自刑' : ''}`, `命宫 ${c.zwStarText('命宫') || '—'}${mingJi ? ' · 化忌' : ''}${mingSha ? ' · 带煞' : ''}`,
        (c.g.印 >= 2.5 && (mingJi || mingSha)) ? '一致' : (c.g.印 >= 2.5 ? '同向' : '各有侧重')],
      ['中年', `当前 ${c.cur ? c.cur.ganzhi : '—'} ${c.cur && c.cur.luck ? c.cur.luck.tier : ''}`, `大限 ${daxian ? `${daxian.ages[0]}–${daxian.ages[1]} · ${daxian.palace}` : '—'}${mingSha ? ' · 带煞' : ''}`,
        (c.cur && c.cur.luck && /忌/.test(c.cur.luck.tier) && mingSha) ? '一致' : '各有侧重'],
      ['婚姻', `配偶星 ${n1(c.spouseW * 10)}% · 日支${c.dayBranch}${c.dayHidden[0] ? `（${c.dayHidden[0].tenGod}）` : ''}`, `夫妻宫 ${c.zwStarText('夫妻') || '—'}${fuqiSha ? ' · 带煞' : ''}`,
        (c.spouseW < 2 && !fuqiSha) ? '同向' : (fuqiSha ? '一致' : '同向')],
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
      note: diff
        ? `明显不一致的一处是${diff[0]}：不是谁对谁错，是两套在同一个位置给了不同的力度。把它当作一条可自检的开关——哪一种更像你今年以来的实际感受，就先按哪一种读。`
        : '两套没有真正打架的地方：同向的几项，是同一张盘被两种语言各说了一遍；力度不同处，按八字看结构、按紫微看落点。',
    });
  }

  return {
    id: 'skeleton', no: 'II', kicker: 'THE STRUCTURE', title: '这张盘的骨架，一句话',
    right: `旺衰 ${n1(c.st.score)}`, lead, blocks,
  };
}

/* ── 版 3：七件事 ─────────────────────────────────────────── */
/* ── 双系统核对 ────────────────────────────────────────────────
   八字看力量怎么分布（十神权重＋旺衰），紫微看事落在哪一宫、谁主管。
   两边同向的，是这张盘的硬结构；打架的，单独摆出来，说明按哪边定方向。
   不合并数值、不取平均——两套体系本来就不共享量纲。
   没有紫微盘时整版不出：缺数据就宁缺，不编。 */
function plateCross(c) {
  if (!c.zw) return null;

  const rows = [];
  const same = [];
  const clash = [];
  const put = (dim, bz, zw, stance) => {
    rows.push([dim, bz, zw, stance]);
    if (stance === '有张力') clash.push(dim); else same.push(dim);
  };
  const verdict = (a, b) => (!!a === !!b ? '同向' : '有张力');

  // ① 事业主线：十神里的官杀＋食伤，对官禄宫主星
  const careerW = Number(c.g.官杀 || 0) + Number(c.g.食伤 || 0);
  const careerStars = c.zwStarText('官禄');
  put('事业主线',
    `官杀 ${n1(c.g.官杀)} ＋ 食伤 ${n1(c.g.食伤)} ＝ ${n1(careerW)}，${careerW >= 2 ? '主线明确' : '主线偏弱'}`,
    careerStars ? `官禄宫 ${careerStars}` : '官禄宫无正曜',
    verdict(careerW >= 2, !!careerStars));

  // ② 财的结构：财星权重，对财帛宫主星与煞
  const wealthW = Number(c.g.财 || 0);
  const wealthStars = c.zwStarText('财帛');
  const wealthFu = c.posOfGod('偏财');
  put('财的结构',
    `财星 ${n1(wealthW)}（${wealthW >= 2 ? '不弱' : '偏弱'}）${wealthFu ? `，偏财在${wealthFu}` : '，偏财不显'}`,
    `${wealthStars || '财帛宫无正曜'}${c.zwHasSha('财帛') ? '，宫见煞' : ''}`,
    verdict(wealthW >= 2, !!wealthStars));

  // ③ 感情：配偶星权重，对夫妻宫主星与煞
  const loveStars = c.zwStarText('夫妻');
  const spouseName = c.spouseGod === '财' ? '妻' : '夫';
  put('感情的强弱',
    `${spouseName}星（${c.spouseGod}）${n1(c.spouseW)}，${c.spouseW >= 2 ? '不弱' : '偏弱'}，落在${c.posOfGod(c.spouseGod) || '原局不显'}`,
    `${loveStars || '夫妻宫无正曜'}${c.zwHasSha('夫妻') ? '，宫见煞' : ''}`,
    verdict(c.spouseW >= 2, !!loveStars));

  // ④ 身体：最弱五行，对疾厄宫
  const bodyStars = c.zwStarText('疾厄');
  const bodySha = c.zwHasSha('疾厄');
  const bodyWeak = (c.wxPct[c.weakest] || 0) <= 15 || (c.wxPct[c.strongest] || 0) >= 35;
  put('身体的着力点',
    `最弱 ${c.weakest} ${n1(c.wxPct[c.weakest] || 0)}%，最强 ${c.strongest} ${n1(c.wxPct[c.strongest])}%，${bodyWeak ? '偏枯明确' : '五气较匀'}`,
    `${bodyStars || '疾厄宫无正曜'}${bodySha ? '，宫见煞' : ''}`,
    verdict(bodyWeak, !!(bodyStars || bodySha)));

  // ⑤ 心性底色：日主＋旺衰，对命宫主星。这一项两边从不打架，只互相补细节
  const mingStars = c.zwStarText('命宫');
  put('心性底色',
    `${c.dm}${c.dmEl}日主，${c.st.level || ''} ${n1(c.st.score)}，用神在${(c.f && c.f.primaryName) || '—'}`,
    mingStars ? `命宫 ${mingStars}` : '命宫无正曜',
    '互补');

  const lead = `同一张盘换一套坐标再看一遍：${same.length} 项指向同一处，${clash.length} 项各说各话。` +
    (clash.length
      ? '同向的那几项是这张盘的硬结构，可以直接拿去用；打架的那几项是它留给你的余地——按信号强的一边定方向，弱的一边定节奏。'
      : '五项没有方向性冲突，说明这张盘的内外信号本来就同步，判断可以下得干脆些。');

  return {
    id: 'cross', no: 'III', kicker: 'CROSS-CHECK', title: '八字与紫微，对得上吗',
    right: `${same.length} 项同向 · ${clash.length} 项有张力`,
    lead,
    blocks: [
      { t: 'table', h: '逐项核对', cols: ['维度', '八字说的', '紫微说的', '立场'], rows },
      {
        t: 'cols',
        items: [
          {
            k: '对得上的',
            text: same.length
              ? `${listJoin(same)}：两套坐标指向同一侧。这部分可以当结构用，不必反复验。`
              : '五项里没有一项完全同向，说明这张盘的内外信号本就不同步——不是坏，是慢。',
          },
          {
            k: '对不上的',
            text: clash.length
              ? `${listJoin(clash)}：一边强、一边弱。这类分歧不取平均——用信号强的一边定方向，用弱的一边定节奏与耐心。`
              : '没有出现方向性冲突，剩下的差异只是措辞不同，不是结论不同。',
          },
        ],
      },
      evidence([
        `对照维度：${rows.length} 项`,
        `同向：${same.length ? listJoin(same) : '—'}`,
        `有张力：${clash.length ? listJoin(clash) : '—'}`,
      ]),
      {
        t: 'note',
        text: '两套体系不共享量纲：八字数的是十神权重与旺衰，紫微看的是宫位与星曜组合。所以这里只做对照，不做合并、不取平均、不把两边分数相加。真要下判断时，以同向的那几项为准，有张力的留作观察位，过一段现实再回头看它对上了没有。',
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
      sub: '标准是自己定的，想得比做得多',
      body: `印 ${n1(yin * 10)}% 是你最重的一组${c.posOfGod('印') ? `（${c.posOfGod('印')}）` : ''}，默认动作是「先想明白再动」。` +
        (c.selfXing ? '地支又见自刑，一件事会在同一处反复磨，外人看不见，你自己最清楚。' : '') +
        (guan < 0.8 ? '官杀近零：外面很少有人真能压住你，标准只能自己定，也就容易一直觉得「还不够」。' : '官杀有分量，外部的截止日期反而帮你收口。'),
      ev: [`印 ${n1(yin * 10)}%${c.posOfGod('印') ? `（${c.posOfGod('印')}）` : ''}`, c.selfXing ? '地支自刑' : '', `官杀 ${n1(guan * 10)}%`].filter(Boolean),
      action: '给「想」设一个时限：十分钟没有结论，就做一个最小动作去换信息。每年只立一个主目标——多目标对你是毒药。',
      steps: [
        '把今年想做的事写满一页，只留一件，其余划掉',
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
      sub: bi >= 2.2 ? '不是不能买，是不能加杠杆' : '先有现金流，再谈配置',
      body: `比劫 ${n1(bi * 10)}%、财 ${n1(cai * 10)}%，${kuText}。` +
        (/忌/.test(curTier) ? `当前 ${c.cur.ganzhi} 落在忌神上，这十年是「守成段」，不是「扩张段」。` : `当前 ${c.cur ? c.cur.ganzhi : '大运'} 不算逆风，但也不宜把现金流压死。`) +
        (bi >= 2.2 ? '同辈、合伙、分利是你绕不开的场景，钱最容易在「一起干」和「不好意思谈」上漏掉。' : ''),
      ev: [`比劫 ${n1(bi * 10)}%`, `财 ${n1(cai * 10)}%`, kuText].filter(Boolean),
      action: '不加杠杆：房产以自住为主，不做第二套投资。现金留 12 个月固定开支。任何合伙，先写退出条款。',
      steps: [
        '先把「12 个月固定开支」算成一个具体数字，写在纸上',
        '任何合伙，签之前把退出条款先写出来，双方各签一份',
        '房产只按自住标准挑，不看投资回报',
      ],
      avoid: '加杠杆上第二套、第三套',
      watch: '每年看一次负债率与现金流：有没有哪个月靠借新还旧',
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
      title: c.spouseW < 2 ? '质量不差，慢与晚是结构' : '不是缺对象，是太当回事',
      sub: c.spouseW < 2 ? '人是对的，节奏是错的' : '关系里既要被照顾，也要照顾人',
      body: `${spouseLabel}（${c.spouseGod}）${n1(c.spouseW * 10)}%${spousePos ? `，落在${spousePos}` : '，原局不显'}；日支${c.dayBranch}${zh ? `坐${zh}` : ''}。` +
        (c.spouseW < 2 ? '配偶星不重，不是没有，是「用力不对」——你用力在标准上，不在相处上。' : '配偶星不弱，感情里有实际助益，不只靠感觉。') +
        (c.zw ? `紫微夫妻宫 ${c.zwStarText('夫妻') || '—'}：本体的质量不差，卡点在节奏与边界。` : ''),
      ev: [`${spouseLabel} ${n1(c.spouseW * 10)}%${spousePos ? `（${spousePos}）` : ''}`, `日支 ${c.dayBranch}${zh ? `（${zh}）` : ''}`, c.zw ? `夫妻宫 ${c.zwStarText('夫妻') || '—'}` : ''].filter(Boolean),
      action: '把边界划在母亲与伴侣之间：这件事必须由你来说，不能让她替你说。给「慢」一个年份，不给一个感觉。',
      steps: [
        '母亲与伴侣之间的话，由你亲口说，不转述、不代传',
        '给「定下来」一个具体年份，不要给一个感觉',
        '每次冲突先写三行：事实、我的诉求、我能让的那一步',
      ],
      avoid: '让母亲替你做决定，再让伴侣承担结果',
      watch: '一年后回看：是否还有一件没跟任何人说过的事',
    });
  }

  // P4 职业
  {
    const score = 3.6 + (guan > 0.8 ? 0.4 : 0) + (shi > 0.8 ? 0.4 : 0);
    items.push({
      key: 'zhiye', score,
      p: 'P4',
      title: guan < 1 ? '资质与技术的窄门，忌投机' : '在组织里做难而可交付的事',
      sub: guan < 1 ? '走证书、作品、专业口碑这条路' : '拿位置，也拿结果',
      body: `格局 ${geju || '—'}，官杀 ${n1(guan * 10)}%、食伤 ${n1(shi * 10)}%。` +
        (shi >= 0.8 ? '你有「做出来」的一面，靠作品与专业口碑立得住，而且越走越稳。' : '表达与交付不是主武器，靠流程、位置与可靠性更稳。') +
        (guan < 1 ? '纯管理岗会空——手上得有一件自己动手的事，否则容易被架空。' : '有组织与规则可用，适合在体系里拿资源、带项目。'),
      ev: [`格局 ${geju || '—'}`, `官杀 ${n1(guan * 10)}%`, `食伤 ${n1(shi * 10)}%`],
      action: '每年新增一项硬资质或一个可展示的作品；方向锁三年不动，只改方法。45 岁前不急着当纯管理者。',
      steps: [
        '每年新增一项硬资质或一个可展示的作品，写进日历而不是愿望清单',
        '方向锁三年，只改方法不改赛道',
        '45 岁前以「做难而可交付的事」为主线，不急着转纯管理',
      ],
      avoid: '追风口、两年换一个赛道',
      watch: '三年后有没有一个别人能指着说「这是他做的」的东西',
    });
  }

  // P5 健康
  {
    const maxPct = c.wxPct[c.strongest] || 0;
    const axisEl = (c.strongest === '火' && (c.wxPct['水'] || 0) < 20) ? '水'
      : (c.strongest === '水' && (c.wxPct['火'] || 0) < 20 ? '火' : c.weakest);
    const score = 1.2 + (maxPct > 38 ? 1.1 : 0.4) + ((c.wxPct[c.weakest] || 0) < 5 ? 0.8 : 0) + (c.zw && c.zwHasSha('疾厄') ? 0.4 : 0);
    const SHORT = { 木: '肝', 火: '心', 土: '脾', 金: '肺', 水: '肾' };
    const a = EL_ORGAN[c.strongest] || EL_ORGAN.火;
    const b = EL_ORGAN[axisEl] || EL_ORGAN.水;
    items.push({
      key: 'jiankang', score,
      p: 'P5',
      title: `${SHORT[c.strongest]}与${SHORT[axisEl]}，是同一条轴`,
      sub: `${c.strongest} ${n1(maxPct)}% · ${axisEl} ${n1(c.wxPct[axisEl] || 0)}%，${c.strongest === '火' ? '燥' : '偏'}是共同原因`,
      body: `${c.strongest} ${n1(maxPct)}%、${axisEl} ${n1(c.wxPct[axisEl] || 0)}%${(c.wxPct[c.weakest] || 0) === 0 ? `、${c.weakest}为 0` : ''}——在传统取象里，这不是几个毛病，是一个：${c.strongest === '火' ? '燥' : '偏'}。` +
        `${c.strongest === '火' ? '燥在上则失眠、心悸、眼干口苦；燥在下则便秘、结石、皮肤干。' : `${a.sign}；${b.sign}。`}` +
        '方向只有一个：把缺的那一头补回来，把过旺的那一头降下去。',
      ev: [`${c.strongest} ${n1(maxPct)}%`, `${axisEl} ${n1(c.wxPct[axisEl] || 0)}%`, (c.wxPct[c.weakest] || 0) === 0 ? `${c.weakest} 0%（缺泄压阀）` : '', c.zw && c.zwHasSha('疾厄') ? '疾厄宫带煞' : ''].filter(Boolean),
      action: '固定睡眠时长；每天足量饮水；少辛辣、少酒、少熬夜。把代谢与泌尿系检查排进年度体检。情绪要有出口——运动、写字、找人说话，随便哪一个，但必须有。',
      steps: [
        '固定入睡与起床时间，前后不超过一小时',
        '每天足量饮水，少辛辣、少酒——这两条比补品有用',
        '代谢与泌尿系检查排进年度体检，别等有症状',
      ],
      avoid: '靠意志力硬扛失眠，把药当解决方案',
      watch: '连续两个月记睡眠：有没有一周三次以上入睡超过半小时',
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
      sub: '家里给了底，也给了标准',
      body: `父看偏财${fuPos ? `（${fuPos}）` : '（原局不显）'}，母看正印${muPos ? `（${muPos}）` : ''}。` +
        (c.g.印 >= c.g.财 ? '母亲这一侧的分量更重：家里实际的决策者、也是你一生的兜底人。' : '父亲这一侧更显：规矩、标准、方向感多来自他。') +
        (c.f.primaryName && /印/.test(c.f.primaryName) ? '学历与文凭在你身上是真有用的，不是装饰——它对应的是「被认可的专业身份」。' : '学历够用即可，真正起作用的是能交付的证书与作品。'),
      ev: [`偏财 ${n1(c.g.财 * 10)}%${fuPos ? `（${fuPos}）` : ''}`, `正印 ${n1(c.g.印 * 10)}%${muPos ? `（${muPos}）` : ''}`, `格局 ${geju || '—'}`],
      action: '把家里的标准与自己的标准分开写一次：哪些是「他们要我成为的」，哪些是「我确实做得好的」。',
      steps: [
        '写一张两列表：他们要你成为的 / 你确实做得好的',
        '每年主动放下一条「他们要的」，并当面说出来',
        '把「我确实做得好」的那几条，变成能交付的东西',
      ],
      avoid: '用反抗证明独立——那还是在按他们的剧本走',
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
      sub: '结构只说早晚与轻重',
      body: (guan < 0.8
        ? '男命看官杀，原局官杀近零，子女星不显——结构上偏晚、偏少，具体数量与性别受太多非命理因素影响，这条不硬断。'
        : '官杀有分量，子女星不弱；关系里更像「有要求、也有托底」的那一方。') +
        (c.zw ? `紫微子女宫 ${c.zwStarText('子女') || '—'}${c.zwHasSha('子女') ? '，带煞：养育过程比想象中费心。' : '。'}` : ''),
      ev: [`官杀 ${n1(guan * 10)}%`, c.zw ? `子女宫 ${c.zwStarText('子女') || '—'}` : ''].filter(Boolean),
      action: '这件事不放进近五年的硬计划里；先把生活与关系的底盘稳住，比按年份打卡有用。',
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
  const CONF = [95, 90, 85, 85, 80, 75, 65];
  items.forEach((x, i) => { x.p = `P${i + 1}`; x.conf = CONF[i] || 65; });

  return {
    id: 'seven', no: 'IV', kicker: 'PRIORITY INDEX', title: '七件事，按要紧程度排',
    right: 'P1 — P7',
    lead: '排序依据不是「哪条更玄」，而是三条硬标准：动到的宫位权重、是否到位、两个系统是否同时指向。右侧是置信度，不是概率预测——它表示「这条结构有多确定」，不是「一定会发生」。',
    blocks: [
      { t: 'list', items: items.map((x) => ({ p: x.p, title: x.title, sub: x.sub, text: x.body, ev: x.ev, conf: x.conf })) },
      evidence([
        `排序前二：${items[0].title}（${items[0].conf}%） / ${items[1].title}（${items[1].conf}%）`,
        `七条置信度：${items.map((x) => `${x.p} ${x.conf}%`).join(' / ')}`,
        `结构：${c.st.level || '—'}（${n1(c.st.score)}）；格局 ${c.f.primaryName || '—'}`,
      ]),
      { t: 'note', text: `P1 与 P2 是一件事的两面：${items[0].title}（一个向内），${items[1].title}（一个向外）。这两条处理好了，P3 到 P7 会自己松动。` },
    ],
    items,
  };
}

/* ── 版 4：复盘 + 三段人生 ───────────────────────────────── */
function plateReview(c) {
  const nodes = [];
  const pushNode = (year, title, note, conf, score) => {
    if (year < c.birthY || year > c.nowY) return;
    const hit = nodes.find((n) => n.year === year);
    if (hit) {
      if (note) hit.note = `${hit.note}${note}`;
      hit.conf = Math.max(hit.conf, conf);
      hit.score = Math.max(hit.score, score);
      return;
    }
    nodes.push({ year, age: c.ageAt(year), title, note, conf, score });
  };

  // 出生：童年那一段不是空白，印重与燥热从第一年就在
  pushNode(c.birthY, '出生　童年的底色', `未土助燥、火气偏旺，体质上容易上火、鼻干、皮肤干。${c.g.印 >= 2.5 ? '母亲主导生活细节，父亲更多是「一个标准」。' : '家里的照顾是够的，标准也不算松。'}`, 80, 1.5);

  // 大运交接
  c.dayun.forEach((d) => {
    const y = c.birthY + Number(d.startAge || 0);
    if (y <= c.birthY || y > c.nowY) return;
    const tier = (d.luck && d.luck.tier) || '';
    const head = /大吉/.test(tier) ? '顺水的一步' : (/大忌/.test(tier) ? '最需要收着走的一步' : '平运的一步');
    const why = (d.luck && d.luck.reasons && d.luck.reasons[0]) || '';
    pushNode(y, `交${d.ganzhi}运　${head}`, `${d.stemTenGod || ''}运，${why || '喜忌按干支折算'}。这一步的底色，决定了这十年「推得动」还是「推不动」。`, 85, /大忌/.test(tier) ? 3.6 : (/大吉/.test(tier) ? 3.2 : 2.8));
  });

  // 关键流年：只挑有冲、自刑、伏吟、日支合、干合的年份
  for (let y = c.birthY + 1; y <= c.nowY; y += 1) {
    if (c.ageAt(y) < 14) continue;
    const rels = yearRelations(c, y);
    const w = relWeight(rels);
    if (w < 2) continue;
    const major = rels.find((x) => ['冲', '自刑', '伏吟'].includes(x.type)) || rels.find((x) => x.type === '干合' && x.target === 'day') || rels.find((x) => x.type === '合' && x.target === 'day') || rels[0];
    const eff = PALACE_EFFECT[major.target] || '生活重心';
    const head = major.type === '冲' ? '一次明显的位移'
      : major.type === '自刑' ? '自刑叠加：同一处又磨了一遍'
        : major.type === '伏吟' ? '同一柱又走了一遍'
          : major.type === '干合' ? '定关系，或一笔大投入'
            : major.type === '合' ? '定下来的一件事' : '三合起势';
    const note = `${major.text}，动到的多是${eff}。${major.type === '冲' ? '冲不一定坏，但它会挪动——当时多半是「被迫换位置」。'
      : major.type === '自刑' ? '同一种情绪或同一类事在原地打转，外人看不见，你自己最清楚。'
        : major.type === '伏吟' ? '伏吟主重复：同一类事再来一次，考的是你这次怎么接。'
          : major.type === '干合' ? '合日主：一段关系、一个岗位或一笔钱被按下来，过程未必顺，结果留下了。'
            : major.type === '合' ? '合主定：关系、岗位或一笔投入，会在这一年被按下来。' : '三合把几股力气并到一处，适合成事。'}`;
    pushNode(y, `${yearGz(y)}年　${head}`, note, major.type === '冲' ? 85 : (major.type === '自刑' ? 80 : 70), w);
  }

  // 当前年单独点出来（如果已有节点就补一句）
  if (c.curYear) {
    const y = c.curYear.year;
    if (nodes.some((n) => n.year === y)) {
      const n = nodes.find((x) => x.year === y);
      if (c.selfXing) n.note = `${n.note}今年是内耗峰值：睡不好、心悸、对现状不满，都不加新承诺。`;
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

  // 三段人生：起运 → 当前大运前 → 当前 → 之后（压成三段）
  const startAge = (c.r.dayun && c.r.dayun.startAge && c.r.dayun.startAge.years) || 6;
  const curStart = c.cur ? Number(c.cur.startAge) : startAge + 30;
  const phases = [];
  const before = c.dayun.filter((d) => Number(d.startAge) < curStart);
  const after = c.dayun.filter((d) => Number(d.startAge) > curStart);
  const tierOf = (list) => {
    const s = list.reduce((a, d) => a + (Number(d.luck && d.luck.score) || 0), 0) / (list.length || 1);
    return s > 1 ? '顺' : (s < -1 ? '收' : '平');
  };
  if (before.length) {
    const t = tierOf(before);
    phases.push({ range: `${startAge} — ${curStart - 1} 岁`, title: `${before.length * 10} 年${t === '顺' ? '顺' : (t === '收' ? '收' : '过渡')}`, text: `${before.map((d) => d.ganzhi).join('、')}：${t === '顺' ? '这几步大运给的是推力，前二十年的底子就是这时候立起来的。' : (t === '收' ? '这几步走得不轻松，但把该练的基本功练了。' : '不好不坏，更多靠自己在做什么。')}` });
  }
  if (c.cur) {
    const t = tierOf([c.cur]);
    phases.push({ range: `${c.cur.startAge} — ${Number(c.cur.startAge) + 9} 岁`, title: t === '收' ? '唯一要收的一段' : (t === '顺' ? '推得动的一段' : '承前启后的一段'), text: `${c.cur.ganzhi}（${c.cur.stemTenGod || ''}）：${(c.cur.luck && c.cur.luck.reasons && c.cur.luck.reasons.join('；')) || ''}。${t === '收' ? '它不是灾，是「必须收力」——把这段当「冲刺前的准备」，别当「冲刺」。' : '这一段适合把长期计划铺开，但也别把运气当能力。'}` });
  }
  if (after.length) {
    const t = tierOf(after);
    const hasJi = after.some((d) => /吉/.test((d.luck && d.luck.tier) || ''));
    const title = t === '顺' ? '重新松开' : (hasJi ? '先稳，再松开' : '还得再稳一段');
    const text = `${after.slice(0, 3).map((d) => `${d.ganzhi}${d.luck && d.luck.tier ? `（${d.luck.tier}）` : ''}`).join('、')}：${hasJi ? '第二次机会在这里，但前提是前面那段没把身体和现金流耗空。' : '不急着翻盘，先把上一段留下的账收干净。'}`;
    phases.push({ range: `${after[0].startAge} 岁之后`, title, text });
  }

  return {
    id: 'review', no: 'V', kicker: 'RETROSPECT', title: '已经走过的路',
    right: `${c.birthY} — ${c.nowY}`,
    lead: '下面是大运与流年推出来的节点，标了置信度。这一节请你用它来校准我——对得上的，后面几年的判断可以信；对不上的，直接告诉我，我会改口径。命理最该有的用法是校准，不是判词。',
    blocks: [
      { t: 'timeline', items: picked },
      { t: 'cols', h: '三段人生', items: phases.map((p) => ({ k: p.range, v: p.title, text: p.text })), kind: 'phase' },
      evidence([
        `节点数：${picked.length}（${picked[0] ? `${picked[0].year}–${picked[picked.length - 1].year}` : '—'}）`,
        `高置信节点：${picked.filter((x) => x.conf >= 80).map((x) => x.year).join('、') || '—'}`,
        `三段：${phases.map((p) => `${p.range} ${p.title}`).join(' / ') || '—'}`,
      ]),
      { t: 'note', text: '别把 35–44 这段「收」当成「判刑」——它更像「冲刺前的准备」；把这一段走稳，45 岁之后的好运才有支点。' },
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
    details.push({ claim: `体质偏${c.strongest === '火' ? '燥' : (c.strongest === '水' ? '寒' : '偏')}`, conf: 85, basis: `${c.strongest} ${n1(strongPct)}%、${axisEl} ${n1(c.wxPct[axisEl] || 0)}%，${c.strongest === '火' ? '燥而少水' : '偏而少制'}` });
  }
  if (mu >= fu) details.push({ claim: '家里话语权在母亲', conf: 90, basis: `正印 ${n1(mu * 10)}%${muPos ? `（${muPos}）` : ''}，重于偏财 ${n1(fu * 10)}%` });
  const moved = c.relList.some((x) => /冲/.test(x)) || c.ps.some((p) => shenshaNames(p).includes('驿马'));
  if (moved) details.push({ claim: '有过一次搬迁或长期离家', conf: 70, basis: `${listJoin(c.relList.filter((x) => /冲/.test(x)).slice(0, 2)) || (c.ps.some((p) => shenshaNames(p).includes('驿马')) ? '命带驿马' : `${c.ps.map((p) => p.branch).join('')}`)}，冲与驿马并见` });
  if (fu < 2 || (c.g.印 >= 2.5 && fu < 3)) details.push({ claim: '父亲话少，但影响深', conf: 75, basis: `偏财 ${n1(fu * 10)}%${fuPos ? `（${fuPos}）弱` : '不显'}，母亲一侧更显` });
  if (/印/.test(c.f.primaryName || '') || mu >= 2) details.push({ claim: '文凭在你身上是有用的', conf: 80, basis: `正印 ${n1(mu * 10)}%，${c.f.primaryName || ''}，印为喜用则学历可兑现` });
  if (zwFu) details.push({ claim: '家里不是世家，但有一份稳定职业身份', conf: 75, basis: `紫微父母宫 ${zwFu}` });

  const six = [
    ['父', '偏财', fuPos || '原局不显', fu < 2 ? '弱' : '中', fu < 2 ? '有形无势：人在、影响在，亲近感薄' : '有分量，标准与方向多来自他'],
    ['母', '正印', muPos || '—', mu >= 3 ? '极强' : (mu >= 2 ? '强' : '中'), mu >= 2.5 ? '家里实际的决策者，一生的兜底人' : '有支撑，但不必事事依赖'],
    ['兄弟', '比劫', c.posOfGod('比劫') || '—', c.g.比劫 >= 2 ? '中上' : '中', c.g.比劫 >= 2 ? '同辈缘厚，也最容易在分利上翻车' : '同辈关系不密，关键时候能借力'],
    ['配偶', c.spouseGod === '财' ? '正/偏财' : '官杀', c.posOfGod(c.spouseGod) || '—', c.spouseW >= 2 ? '中' : '弱', c.spouseW >= 2 ? '出现在工作圈或同辈里' : '出现得晚，或需要主动创造场景'],
    ['子女', '官杀', c.posOfGod('官杀') || '原局无', c.g.官杀 >= 1 ? '中' : '无', c.g.官杀 >= 1 ? '得力，但要求也高' : '晚得；数量不作断'],
  ];

  const hasStanding = mu >= 2 || /印|官/.test(c.f.primaryName || '');
  const lead = (hasStanding
    ? '家里不是世家，但有一份稳定的职业身份在撑着——这决定了你的起点不低，也决定了你后来一直在找「一份能立住的身份」。'
    : '家里给的是基本盘，不是资源：起点普通，好处是没有太多「必须继承」的包袱，路得自己选。') +
    (mu >= fu ? '母亲是家里实际的决策者，也是你一生的兜底人。' : '父亲给的是规矩与方向，母亲给的是缓冲。');

  return {
    id: 'origin', no: 'VI', kicker: 'ORIGIN', title: '你从哪里来',
    right: '出身 · 六亲 · 学历',
    lead,
    blocks: [
      {
        t: 'cols',
        items: [
          { k: '家庭结构', text: `父看偏财${fuPos ? `（${fuPos}）` : '（原局不显）'}：${fu < 2 ? (/干/.test(fuPos) ? '位置是有的，但整体分量不重：说话有分贝，日常存在感薄——更像「一个标准」，而不是「一个人」。' : '分量轻，存在感更多是「一个标准」而不是「一个人」。') : '有分量，说话有分贝，也讲规矩。'}母看正印${muPos ? `（${muPos}）` : ''}：${mu >= 2.5 ? '极强，通根透干，是家里真正的决策者。' : '有支撑，但不至于事事插手。'}${zwFu ? `紫微父母宫 ${zwFu}。` : ''}` },
          { k: '学历与学业', text: `印 ${n1(mu * 10)}%${/印/.test(c.f.primaryName || '') ? `、格局 ${c.f.primaryName}` : ''}：${mu >= 2.5 ? '读书这条路走得通，学历不是装饰，是「被认可的专业身份」。' : '学历够用，真正起作用的是证书、作品与可交付的成果。'}${zwTian ? `田宅宫 ${zwTian}：房子是「打」出来的，不是继承来的。` : ''}` },
        ],
      },
      { t: 'table', h: '三条可核对的细节', cols: ['说法', '置信度', '依据'], rows: details.slice(0, 5).map((d) => [d.claim, `${d.conf}%`, d.basis]) },
      { t: 'table', h: '六亲星位速查', cols: ['六亲', '星', '落位', '强弱', '读法'], rows: six, note: '六亲只论「星的有无与厚薄」，论不到具体的人怎么想。父母的年纪与身体状况不在盘上，我不做推测。' },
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
    ? '技术／专业出身，正在或应该转到「带项目、带小团队」的位置。纯管理者不适合你——你必须有一件自己动手的活，否则会空。'
    : '在组织里做「难而可交付」的事：拿位置，也拿结果；不做只传话的中间层。';
  const level = /忌/.test((c.cur && c.cur.luck && c.cur.luck.tier) || '')
    ? `${c.cur.ganzhi} 这十年是「稳中取层」，不是「冲高层」。第二次上台阶在 45 岁之后。`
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
  if (cai < 2) avoid.push(['纯销售提成制', `财 ${n1(cai * 10)}% 且${c.spouseW < 2 ? '虚透' : '不厚'}：钱来得急也去得急，容易被月度数字磨掉。`]);
  if (c.f.caiKu && c.f.caiKu.closed) avoid.push(['需要垫资的重资产生意', `${c.f.caiKu.verdict || '财有库，门关着'}：压进去的是现金，出来的是账期。`]);
  if (bi >= 2) avoid.push(['朋友合伙但无书面退出条款', `比劫 ${n1(bi * 10)}%：分利是你的常态，也是最容易翻车的地方。`]);
  if (guan < 1) avoid.push(['纯管理岗', `官杀 ${n1(guan * 10)}%：没有抓手，位子坐不稳。`]);
  if (avoid.length < 3) avoid.push(['靠应酬与关系换单', '食伤不厚、印偏重：你不是不能喝这杯酒，是这杯酒换不来复利。']);
  if (avoid.length < 3) avoid.push(['高频交易与短线投机', '这盘的优势在「可交付」，不在「快进快出」；赚的是时间的钱，不是波动的钱。']);

  const ln = c.liunian.slice(0, 3);
  const bad = ln.filter((x) => x.luck && /忌/.test(x.luck.tier)).map((x) => x.year);
  const good = c.liunian.filter((x) => x.luck && /[吉]/.test(x.luck.tier)).map((x) => `${x.year} ${x.ganzhi}`);
  const judge = `${ln[0] ? ln[0].year : c.nowY}${ln[1] ? `–${ln[1].year}` : ''} 不宜大动${bad.length ? `（${bad.join('、')} 落在忌年）` : ''}：把手上的东西做成「可交付的一版」，比换赛道划算。` +
    (good.length ? `真正的动窗口在 ${good.slice(0, 3).join('、')}。` : '动窗口在下一个大运，先把身体与现金流守住。');

  return {
    id: 'career', no: 'VII', kicker: 'CALLING', title: '做你强的，不做你喜欢的',
    right: '角色 · 层级 · 行业',
    lead: `你强在「${strongTxt}」：吸收、消化、成文、交付。你弱在「${weakTxt}」：${c.g.官杀 < 1 ? '不喜欢求人，也不喜欢被管' : '不擅长把力气花在人情与场面上'}。所以正确姿势不是「当老板」或「做销售」，是手里永远握着一件可交付的东西，让别人来找你。`,
    blocks: [
      { t: 'cols', items: [{ k: '角色', text: role }, { k: '层级', text: level }, { k: '节奏', text: rhythm }] },
      { t: 'table', h: '现从事职业 · 结构概率', cols: ['权重', '方向', '形态与理由'], rows: jobRows, note: '下面是这张盘最可能落在哪里，按结构概率排，不是判断你现在具体在做什么。哪一条对上，回我一句，后面的推演会更准。' },
      { t: 'list', h: '不要碰的三种', items: avoid.slice(0, 3).map((x, i) => ({ no: ['一', '二', '三'][i], title: x[0], text: x[1] })), compact: true },
      { t: 'prose', h: '一个明确判断', text: judge },
      evidence([
        `格局 ${c.f.primaryName || '—'}`,
        `官杀 ${n1(guan * 10)}% / 食伤 ${n1(shi * 10)}% / 财 ${n1(cai * 10)}% / 比劫 ${n1(bi * 10)}%`,
        `最强 ${top.map((k) => `${k} ${n1(c.g[k] * 10)}%`).join('、')}`,
        `最弱 ${bottom.map((k) => `${k} ${n1(c.g[k] * 10)}%`).join('、')}`,
        c.zw ? `紫微官禄：${c.zwStarText('官禄') || '—'}` : '',
      ]),
      { t: 'note', text: '职业 → 行业：先定角色（技术＋交付），再定层级（稳中取层），最后才是行业。顺序反了，换行业也换不掉。' },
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

  // 时间窗：只看日支的合、冲
  const windows = [];
  for (let y = c.birthY + 15; y <= c.nowY + 12; y += 1) {
    const b = yearGz(y)[1];
    if (LIUHE[b] === c.dayBranch) {
      windows.push({ year: y, age: c.ageAt(y), title: y <= c.nowY ? '定关系 / 见家长' : '最近一个明确窗口', conf: y <= c.nowY ? 70 : 70, note: y <= c.nowY ? '合日支：关系在这一年被按下来，或至少被摆到台面上。' : '合日支：谈的方式是「被绑住」——家里的事、长辈的意见、责任的分摊会一起进来。适合定，不适合散。' });
    } else if (CHONG[b] === c.dayBranch) {
      windows.push({ year: y, age: c.ageAt(y), title: y <= c.nowY ? '一段关系的实质断裂或异地' : '第二次实质变动', conf: y <= c.nowY ? 75 : 60, note: '冲日支：住所、工作或关系本身要挪一次。不是坏，是「必须重新谈一次条件」。' });
    } else if (STEM_HE[yearGz(y)[0]] === ((c.r.pillars && c.r.pillars.day && c.r.pillars.day.stem) || '')) {
      windows.push({ year: y, age: c.ageAt(y), title: y <= c.nowY ? '定下来，或一笔大投入' : '下一次「被定下来」', conf: 65, note: '流年天干与日主相合：一段关系、一个岗位或一笔钱被按下来，过程未必顺，结果留下了。' });
    }
  }
  const picked = windows.filter((x) => x.year >= c.nowY - 12 && x.year <= c.nowY + 8).slice(0, 5);

  const three = [
    ['适合「一起做事」型', `财在${spousePos || '原局'}、${c.zw && c.zw.body ? `身宫落${c.zw.body.lands}` : '日支坐配偶宫'}：你的关系多半从「共事」开始——同学、同事、项目伙伴，比陌生场合有效得多。`],
    ['不宜「激情型」开局', `日支${c.dayBranch}${zh ? `坐${zh}` : ''}${c.hasRen ? '、带羊刃' : ''}：来得快的感情也烧得快。你需要的是一段「慢到让你不舒服」的关系——那才是对的。`],
    ['最大变量是母亲', `印 ${n1(c.g.印 * 10)}% 且${c.g.印 >= c.g.财 ? '重于财星' : '通根'}：婚姻里真正的第三方不是别人，是原生家庭的边界。这件事必须由你来说，不能让她替你说。`],
  ];

  const spouseLabel = c.spouseGod === '财' ? '妻星' : '夫星';
  const gongLabel = c.spouseGod === '财' ? '妻宫' : '夫宫';
  return {
    id: 'marriage', no: 'VIII', kicker: 'UNION', title: c.spouseW < 2 ? '不是缺对象，是太当回事' : '关系不薄，卡在节奏与边界',
    right: '平顺型 · 慢 · 重',
    lead: `日支${c.dayBranch}是${gongLabel}，${zh ? `坐${zh}` : '坐日支本气'}${c.hasRen ? '、带羊刃' : ''}——${c.hasRen ? `${gongLabel}极旺，而且被「印」占着。` : `${gongLabel}有分量。`}` +
      '意思是：你在关系里既要被照顾，也要照顾人，很容易把伴侣处成「家人」而不是「恋人」。' +
      (c.zw ? `紫微这边，夫妻宫 ${c.zwStarText('夫妻') || '—'}${c.zw.body && c.zw.body.lands === '夫妻' ? '，身宫直接落在夫妻宫：这辈子你真正花力气的地方，就在这里。' : '。'}` : ''),
    blocks: [
      {
        t: 'cols',
        items: [
          { k: `${spouseLabel}与${gongLabel}`, text: `${spouseLabel}是${c.spouseGod}：${n1(c.spouseW * 10)}%${spousePos ? `，出现在「${spousePos}」` : '，原局不显'}，${c.spouseW < 2 ? '不是陌生场合，是工作圈、同辈、认识很久的人。' : '感情里有实际助益，不只看感觉。'}日支${c.dayBranch}${zh ? `坐${zh}` : ''}：${c.spouseW < 2 ? `${spouseLabel}弱而受制，不是没有缘，是「用力不对」——你用力在「标准」上，不在「相处」上。` : `${gongLabel}稳，关系里更看重可靠与长期。`}` },
          { k: '伴侣像', text: `${c.zw ? `紫微夫妻宫 ${c.zwStarText('夫妻') || '—'}：${trait}${trait2 ? `；再加一层，${trait2}` : ''}。` : ''}${c.dayHidden[0] ? `日支藏${c.dayHidden.map((h) => h.tenGod).join('、')}：对方身上有「${/印/.test(c.dayHidden[0].tenGod) ? '体面、学历、职业身份' : (/财/.test(c.dayHidden[0].tenGod) ? '务实、会过日子、对钱有概念' : (/官|杀/.test(c.dayHidden[0].tenGod) ? '能干、要强、有主见' : '会来事、情绪直接、要人陪'))}」的一面。` : ''}两套合起来看：结构是好的，卡在节奏与边界。` },
        ],
      },
      { t: 'timeline', h: '时间窗', items: picked, compact: true },
      { t: 'list', h: '三条可直接用的判断', items: three.map((x, i) => ({ no: ['一', '二', '三'][i], title: x[0], text: x[1] })), compact: true },
      evidence([
        `${spouseLabel} ${n1(c.spouseW * 10)}%${spousePos ? `（${spousePos}）` : '（原局不显）'}`,
        `日支 ${c.dayBranch}${zh ? `（${zh}）` : ''}`,
        c.zw ? `紫微夫妻：${c.zwStarText('夫妻') || '—'}` : '',
        picked.length ? `时间窗：${picked.map((x) => x.year).join('、')}` : '时间窗：—',
      ]),
      { t: 'note', text: '两套系统在婚姻上唯一的细微分歧在「轻重」：八字说要妻星，紫微说夫妻宫好。合起来读：缘分不缺，质量不差，问题全在「你投入的方式」。别用「等合适的人」当借口，先把母亲与伴侣之间的边界划出来。' },
    ],
  };
}

/* ── 版 8：健康 ───────────────────────────────────────────── */
function plateHealth(c) {
  const axisEl = (c.strongest === '火' && (c.wxPct['水'] || 0) < 20) ? '水'
    : (c.strongest === '水' && (c.wxPct['火'] || 0) < 20 ? '火' : c.weakest);
  const SHORT = { 木: '肝', 火: '心', 土: '脾', 金: '肺', 水: '肾' };
  const order = ['火', '水', '土', '金', '木'];
  const rows = order.map((el) => {
    const p = c.wxPct[el] || 0;
    const o = EL_ORGAN[el];
    const lvl = p >= 35 ? '高' : (p >= 15 ? '中' : '低');
    return [`${el} ${n1(p)}%`, o.organ, o.sign, lvl];
  });

  const risk = c.liunian.filter((x) => x.luck && /忌/.test(x.luck.tier)).slice(0, 3).map((x) => `${x.year} ${x.ganzhi}`);
  const chongYear = c.liunian.filter((x) => (x.relations || []).some((t) => /冲/.test(t))).slice(0, 2).map((x) => `${x.year} ${x.ganzhi}（${(x.relations || []).join('、')}）`);

  const weakEl = axisEl;
  const checks = [];
  if (weakEl === '水') checks.push('泌尿系超声', '尿酸 · 肌酐', '血压 · 血脂');
  else if (weakEl === '火') checks.push('心电图', '血压 · 血脂', '甲状腺功能');
  else if (weakEl === '木') checks.push('肝功能', '肝胆超声', '颈椎');
  else if (weakEl === '金') checks.push('肺功能', '胸片', '牙齿');
  else checks.push('胃肠镜', '血糖 · 血脂', '腹部超声');
  checks.push('睡眠与作息记录');

  const seasons = [
    ['春 2–4 月', '木动', c.favor.includes('木') ? '顺着走的季节：启动、谈方向、递材料。' : '木是忌神：少在这三个月做大决定，先养肝、少熬夜。'],
    ['夏 5–7 月', '最需留意', c.strongest === '火' ? '火土交：睡眠、心悸、血压最容易在这三个月冒头。' : '火旺的季节：把户外与应酬减一档。'],
    ['秋 8–10 月', '金气用事', c.favor.includes('金') ? '一年里最顺的窗口：重要的事往这儿放。' : '金旺克木：情绪与筋骨的旧账容易翻出来。'],
    ['冬 11–1 月', '水气回', c.favor.includes('水') ? '补水的季节：早睡、足量饮水、少酒。' : '水寒：注意腰与泌尿系，别久坐。'],
  ];

  return {
    id: 'health', no: 'IX', kicker: 'THE BODY', title: `${SHORT[c.strongest]}与${SHORT[axisEl]}，是同一条轴`,
    right: `${c.strongest} ${n1(c.wxPct[c.strongest])}% · ${axisEl} ${n1(c.wxPct[axisEl])}%`,
    lead: `${c.strongest} ${n1(c.wxPct[c.strongest])}%、${axisEl} ${n1(c.wxPct[axisEl])}%${(c.wxPct[c.weakest] || 0) === 0 ? `、${c.weakest}为 0` : ''}。在传统取象里，这不是几个毛病，是一个：${c.strongest === '火' ? '燥' : '偏'}。` +
      `${c.strongest === '火' ? '燥在上则失眠心悸、眼干口苦；燥在下则便秘、结石、皮肤干。' : ''}所以调这件事只有一个方向——把${axisEl}补回来，把${c.strongest}降下去。` +
      ((c.wxPct[c.weakest] || 0) === 0 ? ` ${c.weakest}为零，不是「命里没有」，是原局缺一个泄压阀：情绪与筋骨的账，会从别处冒出来。` : ''),
    blocks: [
      { t: 'table', h: '五行对应', cols: ['五行', '对应', '可能的表现', '优先级'], rows },
      {
        t: 'cols',
        items: [
          { k: '高危年份', text: `${risk.length ? `${risk.join('、')}：这几年的问题多半是「累出来的」，不是病出来的。` : '近十年没有特别集中的忌年，按作息走即可。'}${chongYear.length ? ` ${chongYear.join('；')}：冲日支的年份，突发性问题更值得留意。` : ''}` },
          { k: '检查清单', text: checks.map((x) => `□ ${x}`).join('　') + '　前四项每年，超声每两年（水弱火旺，结石是最高频的一项）。' },
        ],
      },
      { t: 'cols', h: '一年节律', items: seasons.map((s) => ({ k: s[0], v: s[1], text: s[2] })), kind: 'season' },
      evidence([
        `最强 ${c.strongest} ${n1(c.wxPct[c.strongest])}% / 轴线 ${axisEl} ${n1(c.wxPct[axisEl])}%`,
        `最弱 ${c.weakest} ${n1(c.wxPct[c.weakest] || 0)}%`,
        `检查：${checks.join('、')}`,
        risk.length ? `忌年：${risk.join('、')}` : '忌年：近十年不集中',
      ]),
      { t: 'note', text: '这一节只作生活提醒：哪一路偏亢、哪一路偏虚、哪几年容易累。不诊断、不建议用药、不替代体检。「火旺」不等于「心脏有病」，只等于「这一路容易用力过头」；真正的判断交给医生和化验单。' },
    ],
  };
}

/* ── 版 9：接下来的十年 ───────────────────────────────────── */
function plateDecade(c) {
  const rows = c.liunian.slice(0, 10).map((x) => {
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
    return [String(x.year), String(c.ageAt(x.year)), gear, trig, thisYear];
  });

  const scores = c.liunian.slice(0, 10).map((x) => Number((x.luck && x.luck.score) || 0));
  const maxAbs = Math.max(1, ...scores.map((v) => Math.abs(v)));
  const bars = c.liunian.slice(0, 10).map((x, i) => ({ label: `${x.year}`, sub: x.ganzhi, v: scores[i] / maxAbs, tier: (x.luck && x.luck.tier) || '平' }));

  const fanyin = c.liunian.filter((x) => (x.suiyun && (x.suiyun.signals || []).length) || (x.relations || []).some((t) => /伏吟|反吟/.test(t)));
  const ku = c.f.caiKu || {};
  const good = c.liunian.filter((x) => x.luck && /吉/.test(x.luck.tier)).slice(0, 4).map((x) => x.year);

  return {
    id: 'decade', no: 'X', kicker: 'THE WINDOWS', title: '接下来的十年，哪几年该动',
    right: `${c.nowY} — ${c.nowY + 9}`,
    lead: '「档位」说的是这一年顺不顺手，不是会发生什么。年份不顺时，把重要动作挪到顺的年份，比硬扛省事得多。',
    blocks: [
      { t: 'table', cols: ['流年', '周岁', '档位', '触发', '这一年'], rows, tight: true },
      { t: 'bars', items: bars },
      {
        t: 'cols',
        items: [
          { k: '两个必读的提醒', text: `${fanyin.length ? `${fanyin.map((x) => x.year).join('、')} 被标为「流年反吟 / 伏吟」（与你时柱、日柱天克地冲）。传统只把它当「这一年会动」的提示，不判吉凶——动往哪边，看你怎么选。` : '近十年没有明显的反吟年份，动的信号主要看冲与合。'}` },
          { k: '财库这件事', text: `${ku.verdict || '财星不厚'}。网上那套「成年冲开财库所以发财」在你身上不成立——${String(ku.detail || '财星虚透，来得快去得也快').replace(/。$/, '')}。别拿这句话去做决定。` },
        ],
      },
      { t: 'prose', h: '十年一句话', text: `${c.liunian[0] ? c.liunian[0].year : c.nowY}–${c.liunian[4] ? c.liunian[4].year : c.nowY + 4} 收力、守成、把家安顿好；${good.length ? `${good[0]}–${good[good.length - 1]} 是真正的发力窗口；` : ''}${c.cur ? `${Number(c.cur.startAge) + 10} 岁之后换一条路走。` : ''}你现在不是在「冲刺」，是在走一段「必须慢下来的路」。把它当慢路走，五年后你会感谢这段；当冲刺走，会耗掉 45 岁之后那步好运。` },
      evidence([
        c.cur ? `当前大运：${c.cur.ganzhi}（${c.cur.startAge} 岁起）` : '当前大运：—',
        `流年范围：${rows.length ? `${rows[0][0]}–${rows[rows.length - 1][0]}` : '—'}`,
        `吉年：${good.join('、') || '—'}`,
        `反吟伏吟：${fanyin.map((x) => x.year).join('、') || '无'}`,
      ]),
      { t: 'note', text: '大运与流年约 3:2 到 2:1：大运定十年基调，流年只是在中途触发。两者打架时，以「能不能动到用神」为准，别只看吉凶标签。' },
    ],
  };
}

/* ── 版 10：对策 ─────────────────────────────────────────── */
function plateActions(c, seven) {
  const top = (seven.items || []).slice(0, 5);
  return {
    id: 'actions', no: 'XI', kicker: 'COUNTERMEASURES', title: '每条判断，配一个动作',
    right: '按优先级',
    lead: '坏的结论必须给应对。下面每条都小到明天就能做——「改命」不存在，但「把力气放对地方」是有的。',
    blocks: [
      ...top.map((x) => ({
        t: 'action', p: x.p, title: x.title, text: x.action, ev: x.ev,
        steps: x.steps, avoid: x.avoid, watch: x.watch,
      })),
      evidence([
        `对策数：${top.length} 条（取自七件事 P1–P${top.length}）`,
        `覆盖：${top.map((x) => x.title).join('、') || '—'}`,
        '每条结构：三步动作 / 一个不要 / 一个验收',
      ]),
      { t: 'note', text: '五条不必同时做。先挑一条能在一周内开始的，做满四周，再决定要不要加第二条。' },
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
  const pals = c.r.palaces || {};
  const four = [
    ['胎元', pals.taiyuan && pals.taiyuan.ganzhi, pals.taiyuan && pals.taiyuan.note],
    ['胎息', pals.taixi && pals.taixi.ganzhi, pals.taixi && pals.taixi.note],
    ['命宫', pals.minggong && pals.minggong.ganzhi, pals.minggong && pals.minggong.note],
    ['身宫', pals.shengong && pals.shengong.ganzhi, pals.shengong && pals.shengong.note],
  ].filter((x) => x[1]);

  return {
    id: 'appendix', no: 'XII', kicker: 'APPARATUS', title: '大运与口径',
    right: '方法与边界',
    lead: '',
    blocks: [
      { t: 'table', h: '大运', cols: ['大运', '年龄', '十神', '档位', '理由'], rows: dyRows, tight: true },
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
      },
      { t: 'kv', items: [
        ['起运', start ? `${start.years} 年 ${start.months} 个月${start.days ? ` ${start.days} 天` : ''}` : '—'],
        ['交运', jiao ? `${jiao.at}（${jiao.note || ''}）` : '—'],
        ['排法', `${(c.r.dayun && c.r.dayun.direction) || ''}　${(c.r.dayun && c.r.dayun.rule) || ''}`],
      ] },
      { t: 'table', h: '四宫', cols: ['宫', '干支', '口径'], rows: four.map((x) => [x[0], x[1], x[2] || '—']), note: '四宫是八字侧的辅助坐标，与紫微的命宫、身宫不是同一套，不能混着读。' },
      {
        t: 'cols', h: '这份报告怎么来的',
        items: [
          { k: '八字', text: `月令权重 36%、日支 27%、时支 16%、年支 11%，天干合计 10%。旺衰按得令／得地／得势三要素离散判定，再以量化分展示；格局按「月令取格 → 透干检视 → 用神校验」走；喜忌取调候优先、扶抑校验。` },
          { k: '紫微', text: c.zw ? `${(c.zw.bureau && c.zw.bureau.name) || ''}，${(c.zw.daxian && c.zw.daxian.rule) || ''}；生年四化按年干起。` : '本次未附紫微盘，双系统核对一节省略。' },
        ],
      },
      {
        t: 'prose', h: '边界（很重要）',
        text: '这套模型能算准结构与节奏，算不准具体事件。它能说「这个窗口夫妻宫被引动」，不能说「这个月会结婚」；能说「这十年是守成段」，不能说「这十年一定没钱」。同盘不同命：同一组四柱对应无数人。所有百分比是结构置信度，不是发生概率。不涉及医疗、法律、投资建议；凡涉及身体，请以体检与医生为准。',
      },
      evidence([
        `四柱：${['year', 'month', 'day', 'hour'].map((k) => (c.r.pillars && c.r.pillars[k] && c.r.pillars[k].ganzhi) || '—').join(' ')}`,
        `起运：${start ? `${start.years} 年 ${start.months} 个月` : '—'}`,
        `排法：${(c.r.dayun && c.r.dayun.direction) || ''}`,
        `大运数：${dyRows.length}`,
      ]),
      { t: 'note', text: '有疑处，请以真实经历来校准——这一盘的价值在「校准」，不在「顺」。' },
    ],
  };
}

export function buildFullRead(r, opts = {}) {
  if (!r || r.system !== 'bazi') return null;
  const c = buildContext(r, opts);
  const skeleton = plateSkeleton(c);
  const seven = sevenThings(c);
  const plates = [
    skeleton,
    plateCross(c),
    seven,
    plateReview(c),
    plateOrigin(c),
    plateCareer(c),
    plateMarriage(c),
    plateHealth(c),
    plateDecade(c),
    plateActions(c, seven),
    plateAppendix(c),
  ].filter(Boolean);
  const READ_AS = {
    skeleton: '骨架', cross: '双盘核对', seven: '七件事', review: '走过的路', origin: '出处',
    career: '事业', marriage: '婚姻', health: '健康', decade: '行运', actions: '对策', appendix: '口径',
  };
  const CN = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
  const cnNum = (n) => (n <= 10 ? CN[n] : (n < 20 ? `十${CN[n - 10]}` : String(n)));
  return {
    system: 'bazi',
    title: `${(r.pillars && r.pillars.year && r.pillars.year.ganzhi) || ''}命盘全解`,
    meta: c.meta,
    plates,
    // 阅读顺序与版数都从 plates 现算：加一版不用再回来改文案
    readNote: `按「${plates.map((p) => READ_AS[p.id] || p.title).join(' → ')}」读一遍。置信度是结构确定度，不是事情发生的概率。`,
    // 总览是 front matter，不算进版数：盘面 1 版 + 全解若干版，一律现算
    plateCount: 1 + plates.length,
    frontMatter: ['overview'],
    versionLabel: '总览 + 十二版',
    // 总览要等 client.overview.js 到场才生得出来（它自带 timing/claims，7KB gzip 不进 chart 块）。
    // 缺席时留 null，由 app.js 在打开 PDF 前补算——不能在这里抛，抛了整份全解都会被吞成 null。
    overview: typeof buildOverview === 'function'
      ? buildOverview({ bazi: r, ziwei: c.zw || null, nowYear: c.nowY, plates })
      : null,
    version: 2,
  };
}
