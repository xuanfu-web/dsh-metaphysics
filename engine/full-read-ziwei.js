// 紫微全解：把一张紫微盘按「命身骨架 → 七件事 → 走过的路 → 来处 → 事业 → 关系 →
// 身体 → 行运 → 对策 → 口径」十个版次重讲一遍。
//
// 与八字全解同一套原则：
//   1. 只使用 ziwei 引擎已经算出的宫位、星曜、四化、大限、流年，不另起一套推算；
//   2. 每条判断带依据与置信度；置信度是结构确定度，不是事件概率；
//   3. 不写「必定」「一定会」；命理给结构与时间窗，选择权仍在人；
//   4. 紫微与八字是两套语言：这里不套八字十神，也不把紫微星曜硬译成五行旺衰。

import { applyEdition } from './claims-plain.js';
import { withPlateCites } from './citations.js';
import { verdictOfKind } from './marriage-verdict.js';

const STEMS = '甲乙丙丁戊己庚辛壬癸';
const BRANCHES = '子丑寅卯辰巳午未申酉戌亥';
// 现金垫月数：与 full-read.js 的 CASH_MONTHS 同口径（P9）。原来这里写 6 个月，
// 八字那边写 12 个月，同一份报告两页给出两个数，读者只会信小的那个。
const CASH_MONTHS = 12;

const STAR_TRAIT = {
  紫微: '有主见，要体面，习惯在局面里做决定',
  天机: '反应快，想得多，主意会变，适合做需要临场判断的事',
  太阳: '给得直接，爱面子，愿意先照亮别人',
  武曲: '务实，认结果，不太说软话',
  天同: '温和，有点孩子气，需要被照顾也需要被哄',
  廉贞: '有魅力，边界感强，对「值不值得」很敏感',
  天府: '稳重，重生活品质，习惯把资源收拢',
  太阴: '细腻，重感受，情绪有潮汐，适合在幕后把事做细',
  贪狼: '多才多艺，社交面宽，欲望与好奇心都强',
  巨门: '口才好，心思细，也容易多疑',
  天相: '体面，讲规矩，重分寸，适合做协调与把关',
  天梁: '比你稳，爱讲道理，像长辈',
  七杀: '独立，强势，有自己的主张，不喜欢被慢慢磨',
  破军: '有个性，变动大，不按常理出牌',
};

// 星曜的「落点」：只用来把职业、身体、六亲讲具体，不代替宫位判断。
const STAR_DOMAIN = {
  紫微: '统筹、拍板、对外的体面', 天机: '策划、研究、临场判断', 太阳: '曝光、公关、带团队',
  武曲: '财务、执行、硬指标', 天同: '服务、内容、让人舒服', 廉贞: '规则、审美、边界谈判',
  天府: '资源、运营、后勤底盘', 太阴: '细节、财务、幕后交付', 贪狼: '市场、社交、多线经营',
  巨门: '口才、咨询、争议处理', 天相: '协调、把关、流程', 天梁: '监督、专业、带人',
  七杀: '开疆、攻坚、独立负责', 破军: '重组、改造、从零起盘',
};

const STAR_ORGAN = {
  紫微: '脾胃、头面、代谢', 天机: '肝胆、神经、睡眠', 太阳: '心、眼、血压',
  武曲: '肺、牙、呼吸道', 天同: '脾胃、情绪、水肿', 廉贞: '血、心血管、皮肤',
  天府: '脾胃、代谢、体重', 太阴: '肾、内分泌、泌尿', 贪狼: '肝胆、生殖、免疫',
  巨门: '脾胃、口腔、咽喉', 天相: '皮肤、泌尿、淋巴', 天梁: '脾胃、乳腺、慢性病',
  七杀: '肺、外伤、手术', 破军: '肾、生殖、外伤',
};

const OPPOSITE = { 子: '午', 丑: '未', 寅: '申', 卯: '酉', 辰: '戌', 巳: '亥', 午: '子', 未: '丑', 申: '寅', 酉: '卯', 戌: '辰', 亥: '巳' };
const PALACE_ORDER = ['命宫', '兄弟', '夫妻', '子女', '财帛', '疾厄', '迁移', '交友', '官禄', '田宅', '福德', '父母'];

const ELEMENT_ORGAN = {
  木: '肝胆、筋、神经，情绪郁结时最先紧',
  火: '心、小肠、血脉、眼，睡不好时最明显',
  土: '脾胃、消化、皮肤，饮食不规律时最容易反应',
  金: '肺、呼吸、牙齿，换季时更敏感',
  水: '肾、膀胱、泌尿、腰，饮水少或熬夜时更明显',
};

const PALACE_MEANING = {
  命宫: '自我、气质与做决定的底色',
  兄弟: '同辈、合作与平辈资源',
  夫妻: '亲密关系、契约与长期搭档',
  子女: '子女、作品、项目与带团队',
  财帛: '现金流、定价与资源调度',
  疾厄: '身体、压力与恢复方式',
  迁移: '外部环境、出行与离开熟悉地方后的表现',
  交友: '朋友、下属、客户与协作网络',
  官禄: '职业角色、组织位置与长期作品',
  田宅: '住处、家庭资产与生活底盘',
  福德: '精神享受、兴趣与内在余量',
  父母: '长辈、上级、制度与早期支持',
};

const nz = (v) => (v == null || v === '' ? '—' : String(v));
const list = (a) => (a || []).filter(Boolean).join('、');
const mainStars = (p) => ((p && p.stars) || []).filter((s) => s.type === '主星');
const shaStars = (p) => ((p && p.stars) || []).filter((s) => s.type === '煞星');
const auxStars = (p) => ((p && p.stars) || []).filter((s) => s.type === '辅星');
const starText = (p) => {
  const ms = mainStars(p);
  if (!ms.length) return '空宫';
  return ms.map((s) => `${s.name}${s.brightness ? `（${s.brightness}）` : ''}${s.mutagen ? `化${s.mutagen}` : ''}`).join('、');
};
const starNames = (p) => mainStars(p).map((s) => s.name);
const shaText = (p) => list(shaStars(p).map((s) => s.name)) || '无明显煞星';
const auxText = (p) => list(auxStars(p).map((s) => s.name)) || '不多';
const palace = (r, name) => (r.palaces || []).find((p) => p.palace === name) || null;
const byBranch = (r, b) => (r.palaces || []).find((p) => p.branch === b) || null;
const mutagenText = (p) => {
  const m = ((p && p.stars) || []).filter((s) => s.mutagen).map((s) => `${s.name}化${s.mutagen}`);
  return list(m) || '无生年四化';
};
const ageOf = (r) => {
  const ln = r.liunian && r.liunian[0];
  return ln && Number.isFinite(Number(ln.age)) ? Number(ln.age) : 0;
};
const yearOf = (r) => {
  const ln = r.liunian && r.liunian[0];
  return ln && ln.year ? Number(ln.year) : null;
};
const currentDaxian = (r) => {
  const age = ageOf(r);
  return (r.daxianList || []).find((d) => age >= d.ages[0] && age <= d.ages[1]) || null;
};
const isHit = (ln, name) => !!(
  (ln && ln.lifePalace && ln.lifePalace.palace === name)
  || (ln && (ln.mutagenHits || []).some((h) => h.palace === name))
);
const hitText = (ln, name) => {
  const out = [];
  if (ln && ln.lifePalace && ln.lifePalace.palace === name) out.push(`流年命宫落${name}`);
  for (const h of (ln && ln.mutagenHits) || []) if (h.palace === name) out.push(`${h.star}化${h.type}入${name}`);
  return list(out) || '未见直接引动';
};
const palaceStars = (p) => ((p && p.stars) || []).filter((s) => s.type !== '杂曜');
const starTextOf = (names) => list(Array.from(new Set(names || [])));
const domainsOf = (p) => mainStars(p).map((s) => STAR_DOMAIN[s.name]).filter(Boolean);
const organsOf = (p) => mainStars(p).map((s) => STAR_ORGAN[s.name]).filter(Boolean);
const confOf = (p, base = 64) => confidence(p, base);
const evidence = (items, h = '本页依据') => ({ t: 'evidence', h, items: (items || []).filter(Boolean) });
const palaceRows = (r, names) => (names || []).map((name) => {
  const p = palace(r, name);
  return p ? [name, starText(p), shaText(p), PALACE_MEANING[name] || name] : null;
}).filter(Boolean);
const flowYear = (r, y) => (r.liunian || []).find((x) => Number(x.year) === Number(y)) || null;
const shaRank = (p) => (p ? shaStars(p).length : 0);
const strongestPalaces = (r, names) => (names || [])
  .map((name) => ({ name, p: palace(r, name) }))
  .filter((x) => x.p && mainStars(x.p).length)
  .sort((a, b) => shaRank(a.p) - shaRank(b.p));
const roleScores = (r) => {
  const pools = ['命宫', '官禄', '财帛', '迁移'].map((n) => palace(r, n)).filter(Boolean);
  const names = pools.flatMap((p) => mainStars(p).map((s) => s.name));
  const has = (arr) => arr.reduce((n, x) => n + (names.filter((v) => v === x).length), 0);
  const rows = [
    ['专业交付型', ['天机', '太阴', '天相', '天梁', '文昌'], '靠一门手艺、研究或把关吃饭，越做越值钱'],
    ['组织管理型', ['紫微', '天府', '太阳', '天梁'], '在体系里拿资源、带人、对结果负责'],
    ['市场开拓型', ['贪狼', '七杀', '破军', '武曲'], '靠谈判、开拓、重组成交，收入波动也更大'],
    ['服务协调型', ['天同', '天相', '太阴', '巨门'], '靠沟通、服务、内容与关系把事推进'],
  ];
  return rows.map(([role, keys, note]) => {
    const hit = has(keys);
    return { role, score: Math.max(48, Math.min(84, 56 + hit * 9)), note, keys: keys.filter((k) => names.includes(k)) };
  }).sort((a, b) => b.score - a.score);
};

function traitOf(p) {
  const ms = starNames(p);
  const t = ms.map((n) => STAR_TRAIT[n]).filter(Boolean);
  if (!t.length) return '空宫借对宫，性格不先贴标签，先看后天走到哪一步';
  return t.slice(0, 2).join('；');
}

function confidence(p, base = 68) {
  const n = mainStars(p).length;
  let v = base + (n >= 2 ? 8 : n === 1 ? 2 : -10);
  if (shaStars(p).length) v -= 4;
  if (((p && p.stars) || []).some((s) => s.mutagen === '禄' || s.mutagen === '权')) v += 3;
  return Math.max(45, Math.min(88, v));
}

function plate(no, kicker, title, lead, blocks, right = '') {
  return { no, kicker, title, lead, blocks, right };
}

function skeleton(r) {
  const soul = palace(r, '命宫');
  const body = (r.palaces || []).find((p) => p.isBody) || null;
  const lai = r.laiyin || null;
  const cur = currentDaxian(r);
  const sanfang = (soul && soul.sanfang) || [];
  const sanNames = sanfang.map((name) => {
    const p = palace(r, name);
    return p && mainStars(p).length ? `${name}（${starNames(p).join('、')}）` : name;
  });
  const rows = palaceRows(r, sanfang.length ? sanfang : ['命宫', '官禄', '财帛', '迁移']);
  const shaTotal = (r.palaces || []).reduce((n, p) => n + shaStars(p).length, 0);
  const jiCount = (r.palaces || []).reduce((n, p) => n + ((p.stars || []).filter((s) => s.mutagen === '忌').length), 0);
  const lian = sanfang.filter((name) => {
    const p = palace(r, name);
    return p && shaStars(p).length;
  });
  return plate('一', 'THE STRUCTURE', '这张盘的骨架，一句话',
    `命宫在${nz(soul && soul.branch)}（${nz(soul && soul.ganzhi)}），${soul ? starText(soul) : '—'}；身宫落${nz(body && body.palace)}（${nz(body && body.branch)}），五行局${nz(r.bureau && r.bureau.name)}。先看命身是否同宫、三方四正会到什么，再谈具体的事。`,
    [
      {
        t: 'stats',
        items: [
          { k: '命宫', v: `${nz(soul && soul.branch)}宫`, s: nz(soul && soul.ganzhi), n: `主星：${soul ? starText(soul) : '—'}` },
          { k: '身宫', v: nz(body && body.palace), s: `${nz(body && body.branch)}宫`, n: '身宫是后天用力处，不等同命宫' },
          { k: '五行局', v: nz(r.bureau && r.bureau.name), s: `命主 ${nz(r.lifeMaster)}`, n: `身主 ${nz(r.bodyMaster)}` },
          { k: '来因宫', v: nz(lai && lai.palace), s: nz(lai && lai.ganzhi), n: '生年天干与宫干相同，主题会反复出现' },
          { k: '当前大限', v: cur ? `${cur.ages[0]}–${cur.ages[1]}` : '—', s: cur ? `${cur.palace} · ${cur.ganzhi}` : '', n: cur ? `主星 ${list(cur.mainStars) || '—'}` : '大限资料不足' },
          { k: '结构重量', v: `${shaTotal} 煞`, s: `${jiCount} 忌`, n: `命宫三方${lian.length ? `见煞：${list(lian)}` : '未见煞星'}` },
        ],
      },
      {
        t: 'table',
        h: '命宫三方四正会照',
        cols: ['宫位', '主星', '煞星', '对命宫的意义'],
        rows,
        note: sanfang.length === 4
          ? '三方四正只说明「哪些力量会一起到场」；吉凶要等大限流年引动，不在这里下结论。'
          : '盘面没有给出完整三方；缺的宫位按空宫读，不硬补。',
      },
      {
        t: 'cols',
        items: [
          { k: '命宫', v: soul ? starText(soul) : '—', text: `${traitOf(soul)}。同宫煞星：${shaText(soul)}；辅星${auxText(soul)}。` },
          { k: '身宫', v: body ? `${body.palace} · ${starText(body)}` : '—', text: body ? `后天真正花力气的地方在${body.palace}。这一宫的事，越到中年越像「非做不可」。` : '身宫资料不足。' },
          { k: '来因宫', v: lai ? `${lai.palace} · ${lai.ganzhi}` : '—', text: lai ? `生年天干与${lai.palace}宫干相同，传统看作「因何而来」的起点：这一宫的主题会反复出现。` : '这一盘没有取到来因宫。' },
        ],
      },
      {
        t: 'prose', h: '结构怎么读',
        text: `先看命宫是不是空宫。${soul && !mainStars(soul).length ? '这一盘命宫无正曜，自我形象不先贴标签，要借对宫与三方看；越到中年，身宫与三方的作用越明显。' : `命宫有${starText(soul)}，底色清楚；但真正决定落点的是身宫与三方，不要把一颗星当成整个人。`} 命身${body && body.palace === '命宫' ? '同宫，先天与后天用同一套力气，优点是专一，风险是转不过弯。' : '不同宫，先天管底色、后天管落地，越往后越要按身宫的方式用力。'}`,
      },
      {
        t: 'list',
        h: '先记三句',
        items: [
          { p: '一', title: '性格底色不是标签，是用力方式', sub: '命宫', text: `${traitOf(soul)}。真正要看的不是「像不像」，而是遇到压力时会不会只剩这一种反应。`, ev: [`命宫：${soul ? starText(soul) : '—'}`, `三方四正：${list(sanNames)}`], conf: confidence(soul) },
          { p: '二', title: '命身不同宫，后天会换一种用力', sub: '身宫', text: body ? `命宫管底色，身宫管落地。身宫在${body.palace}，说明越往后越要把${PALACE_MEANING[body.palace] || body.palace}这件事做实。` : '身宫资料不足，这一句先略过。', ev: [`身宫：${body ? body.palace : '—'}`, `命宫：${nz(soul && soul.branch)}`], conf: body ? 70 : 50 },
          { p: '三', title: '先看结构，不先问吉凶', sub: '三方四正', text: `命宫三方四正会到${list(sanNames) || '—'}。结构先决定「哪类事容易找上门」，吉凶要等大限流年引动再谈。`, ev: [`命宫三方：${list(sanfang)}`], conf: 66 },
        ],
      },
      evidence([
        `命宫：${nz(soul && soul.branch)} ${soul ? starText(soul) : '—'}`,
        `身宫：${nz(body && body.palace)} ${nz(body && body.branch)}`,
        `三方四正：${list(sanfang) || '—'}`,
        `命主 ${nz(r.lifeMaster)} / 身主 ${nz(r.bodyMaster)}`,
        `煞星合计 ${shaTotal}，生年化忌 ${jiCount}`,
      ]),
      { t: 'note', text: '紫微看的是宫位与星曜的组合，不是单颗星的吉凶。同一颗星落在不同宫、不同亮度，意思会变；本册只讲这张盘的结构。' },
    ]);
}

function sevenThings(r) {
  const soul = palace(r, '命宫');
  const career = palace(r, '官禄');
  const wealth = palace(r, '财帛');
  const spouse = palace(r, '夫妻');
  const family = palace(r, '田宅');
  const health = palace(r, '疾厄');
  const cur = currentDaxian(r);
  const items = [
    {
      p: '一', title: '先把性格的「默认反应」认下来', sub: '命宫',
      text: `${traitOf(soul)}。命宫${starText(soul)}，同宫${shaText(soul)}；这不是好坏，是你在没余力时最容易回到的那套动作。`,
      ev: [`命宫：${nz(soul && soul.branch)}`, `主星：${soul ? starText(soul) : '—'}`, `煞星：${shaText(soul)}`],
      conf: confidence(soul, 70),
      action: '遇到重要决定，先停一天，把「默认反应」写下来，再看有没有第二种做法。',
      steps: ['写下最近三次「没想清楚就答应」的场景', '每次只改一个动作：先问一句「最晚什么时候要答复」', '把答复时间固定到第二天同一时段'],
      avoid: '不要在情绪最高的 24 小时里做不可逆决定。',
      watch: '四周后回看：答应后后悔的次数有没有下降。',
    },
    {
      p: '二', title: `职业角色：${career ? starText(career) : '官禄空宫'}`, sub: '官禄宫',
      text: career ? `官禄宫在${career.branch}，${starText(career)}；同宫${shaText(career)}，辅星${auxText(career)}。适合的角色不是「职位高低」，而是这组星能不能让你长期交付。` : '官禄宫没有主星，职业方向不先定死；看对宫与三方会到什么，再选能长期做的角色。',
      ev: [`官禄宫：${nz(career && career.branch)}`, `主星：${career ? starText(career) : '—'}`, `四化：${career ? mutagenText(career) : '—'}`],
      conf: confidence(career, 66),
      action: '把现在的工作拆成「必须做、可交付、可积累」三列；三个月后回看哪一列在长。',
      steps: [`先写下官禄宫这组星对应的功能：${domainsOf(career).slice(0, 2).join('、') || '把事交付出去'}`, '每周留一段只做「可积累」的事，不接临时插单', '三个月后用量化结果（作品数、复用次数）复盘'],
      avoid: '不要为了头衔去做一个完全用不到这组星的位置。',
      watch: '看三个月后「可积累」那一列有没有变厚；没有，就换角色而不是换行业。',
    },
    {
      p: '三', title: `钱：${wealth ? starText(wealth) : '财帛空宫'}`, sub: '财帛宫',
      text: wealth ? `财帛宫${starText(wealth)}，同宫${shaText(wealth)}。这组结构更像「靠什么方式把钱留住」，不是「能赚多少」的承诺。` : '财帛宫没有主星，现金流先看对宫与三方；不要用单宫断贫富。',
      ev: [`财帛宫：${nz(wealth && wealth.branch)}`, `主星：${wealth ? starText(wealth) : '—'}`, `煞星：${shaText(wealth)}`],
      conf: confidence(wealth, 64),
      action: '先留一笔不动用的现金，再谈投资；这张盘不适合用杠杆证明自己。',
      steps: [`先算清固定支出，留出 ${CASH_MONTHS} 个月现金垫`, '把收入按「生活 / 积累 / 试错」三账户分开', '试错账户亏完就停，不补仓'],
      avoid: '不要用借来的钱去证明自己看得准。',
      watch: '每季度看一次：现金垫有没有被日常支出悄悄吃掉。',
    },
    {
      p: '四', title: `关系：${spouse ? starText(spouse) : '夫妻空宫'}`, sub: '夫妻宫',
      text: spouse ? `夫妻宫${starText(spouse)}，同宫${shaText(spouse)}。关系里最容易卡住的不是「有没有人」，而是这组星要求的节奏与边界。` : '夫妻宫没有主星，关系模式不先贴标签；看三方四正与大限引动。',
      ev: [`夫妻宫：${nz(spouse && spouse.branch)}`, `主星：${spouse ? starText(spouse) : '—'}`, `四化：${spouse ? mutagenText(spouse) : '—'}`],
      conf: confidence(spouse, 62),
      action: '把「不能让步的」与「可以谈的」各写三条，下一次争执只谈后者。',
      steps: ['写下三条不能让的底线', '再写三条其实可以谈的条件', '下一次争执前先看一眼，只谈「可以谈」的'],
      avoid: '不要在关系里用沉默代替边界。',
      watch: '一个月后回看：争执有没有从「翻旧账」变成「谈具体安排」。',
    },
    {
      p: '五', title: `家庭底盘：${family ? starText(family) : '田宅空宫'}`, sub: '田宅宫',
      text: family ? `田宅宫${starText(family)}，同宫${shaText(family)}。住处、家人与资产是同一组结构：越早把边界谈清楚，后面越省力。` : '田宅宫没有主星，家庭与资产议题看对宫与三方。',
      ev: [`田宅宫：${nz(family && family.branch)}`, `主星：${family ? starText(family) : '—'}`],
      conf: confidence(family, 60),
      action: '把家庭里长期由你承担的那件事列出来，明确一次「谁负责、做到什么程度」。',
      steps: ['列出家里长期由你兜底的三件事', '每件写清负责人、频率、完成标准', '开一次 20 分钟的家庭会，只确认这三件'],
      avoid: '不要用「我来吧」换一时的清静。',
      watch: '两个月后看：同一件事有没有第二次落到你头上。',
    },
    {
      p: '六', title: `身体：${health ? starText(health) : '疾厄空宫'}`, sub: '疾厄宫',
      text: health ? `疾厄宫${starText(health)}，同宫${shaText(health)}。这组结构更像压力落在哪、恢复靠什么，不是疾病诊断。` : '疾厄宫没有主星，身体议题不先断；以体检与医生为准。',
      ev: [`疾厄宫：${nz(health && health.branch)}`, `主星：${health ? starText(health) : '—'}`, `五行局：${nz(r.bureau && r.bureau.name)}`],
      conf: confidence(health, 58),
      action: '先把睡眠、饮食、运动三项里最差的一项固定下来，连续做四周，再看身体反馈。',
      steps: [`先选一项：${organsOf(health)[0] || '睡眠与恢复'}`, '给它一个最小动作（固定入睡点 / 每天一餐规律 / 每周三次快走）', '连续四周记录，不同时改三项'],
      avoid: '不要用「忙完这阵再说」把检查一拖再拖。',
      watch: '四周后看：最先改善的是精神、胃口还是睡眠；没有改善就去做体检。',
    },
    {
      p: '七', title: cur ? `当前大限：${cur.palace} · ${cur.ganzhi}` : '时间窗：先看大限', sub: '大限',
      text: cur ? `${cur.ages[0]}–${cur.ages[1]} 岁走${cur.palace}（${cur.ganzhi}），大限主星${list(cur.mainStars)}，四化${list(cur.mutagen)}。这十年的主题不是「好不好」，是「哪类事会被反复推到面前」。` : '大限资料不足，时间窗先略过。',
      ev: cur ? [`大限：${cur.palace} ${cur.ganzhi}`, `主星：${list(cur.mainStars)}`, `四化：${list(cur.mutagen)}`] : ['大限：—'],
      conf: cur ? 70 : 50,
      action: '把这十年想完成的一件事写成一句可验收的话，再倒推今年该做什么。',
      steps: [`写下这十年只做一件的事：${PALACE_MEANING[cur && cur.palace] || '把一件事做实'}`, '把它拆成今年能验收的一个结果', '每季度只看这个结果，不被临时目标带走'],
      avoid: '不要在同一时间开三条主线；这张盘顾不过来。',
      watch: '每季度问一次：今年这句话有没有更具体，而不是更宏大。',
    },
  ];
  return plate('二', 'PRIORITY INDEX', '七件事，固定次序讲',
    '紫微的七件事不是七个问题，而是七条会互相牵动的线：性格决定默认反应，官禄与财帛决定资源，夫妻与田宅决定边界，疾厄决定余量，大限决定时间窗。',
    [
      { t: 'list', h: '先做这七件', items },
      evidence([
        `命宫：${soul ? starText(soul) : '—'}`,
        `官禄：${career ? starText(career) : '空宫'} / 财帛：${wealth ? starText(wealth) : '空宫'}`,
        `夫妻：${spouse ? starText(spouse) : '空宫'} / 田宅：${family ? starText(family) : '空宫'}`,
        `疾厄：${health ? starText(health) : '空宫'}`,
        cur ? `大限：${cur.palace} ${cur.ganzhi}` : '大限：—',
      ]),
      // 原来写「顺序按结构权重 + 是否被当前大限引动排，换一张盘顺序会换」，但七件事
      // 是 :250 起的字面量数组，12 盘顺序逐字相同。改成实话：固定次序，别按顺序读要紧程度。
      { t: 'note', text: '七件事按固定次序讲，命宫永远是第一件；要紧程度看各版的置信度，不按这个顺序读。' },
    ]);
}

function review(r) {
  const dax = r.daxianList || [];
  const age = ageOf(r);
  const past = dax.filter((d) => d.ages[1] < age).slice(-3);
  const cur = currentDaxian(r);
  const phases = (past.length ? past : dax.slice(0, 3));
  const rows = phases.map((d, i) => [
    `第 ${i + 1} 段 · ${d.ages[0]}–${d.ages[1]} 岁`,
    `${d.palace} · ${d.ganzhi}`,
    `主星${list(d.mainStars) || '—'}；四化${list(d.mutagen) || '—'}`,
    `练「${PALACE_MEANING[d.palace] || d.palace}」这门课`,
  ]);
  return plate('三', 'RETROSPECT', '已经走过的路',
    '大限不是「十年运势」，是十年一换的主题。回头看，不是为了解释过去，而是看自己是不是总在同一类事上用力。',
    [
      {
        t: 'cols',
        items: (past.length ? past : dax.slice(0, 3)).map((d) => ({
          k: `${d.ages[0]}–${d.ages[1]} 岁`,
          v: `${d.palace} · ${d.ganzhi}`,
          text: `主星${list(d.mainStars) || '—'}；大限四化${list(d.mutagen) || '—'}。这一段更像在练「${PALACE_MEANING[d.palace] || d.palace}」这门课。`,
        })),
      },
      rows.length ? {
        t: 'table',
        h: '三段人生：每一段留下了什么',
        cols: ['阶段', '大限', '主星 / 四化', '这一段的主课'],
        rows,
        note: '年龄按虚岁、大限按当前流派回显；只列已经走过的段，未走完的当前段放在下一块。',
      } : null,
      cur ? {
        t: 'prose', h: '现在这一步',
        text: `${cur.ages[0]}–${cur.ages[1]} 岁走${cur.palace}（${cur.ganzhi}）。主星${list(cur.mainStars) || '—'}，四化${list(cur.mutagen) || '—'}。如果前面几步一直在处理同一类事，这一步会把它推到台面上，要求你给一个更明确的答案。`,
      } : null,
      {
        t: 'prose', h: '怎么用它校准',
        text: '挑一段已经走完的大限，对照三件事：那十年最费力的主题、最反复出现的人、最明显的一次转向。三件里有两件对得上，这张盘的时间轴就可以继续信；对不上，就把那一段判为「环境变量更大」，后面的判断降一档看。',
      },
      evidence([
        past.length ? `已走过：${past.map((d) => `${d.ages[0]}–${d.ages[1]} ${d.palace}`).join('；')}` : '已走过：资料不足',
        cur ? `当前：${cur.palace} ${cur.ganzhi}` : '当前：—',
        `当前年龄：${age || '—'}`,
      ]),
      { t: 'note', text: '大限只说明「这十年练什么」，不说明具体事件。具体年份要看流年引动，且同一大限里每一年轻重不同。' },
    ].filter(Boolean));
}

function origin(r) {
  const soul = palace(r, '命宫');
  const body = (r.palaces || []).find((p) => p.isBody) || null;
  const lai = r.laiyin;
  const soulSihua = mutagenText(soul);
  const sixNames = ['父母', '兄弟', '夫妻', '子女', '田宅', '福德'];
  const sixRows = palaceRows(r, sixNames);
  const parents = palace(r, '父母');
  const home = palace(r, '田宅');
  const detail = [
    {
      p: '一', title: `早期支持：${parents ? starText(parents) : '父母宫空宫'}`, sub: '父母宫',
      text: parents
        ? `${traitOf(parents)}。同宫${shaText(parents)}。这更像「家里给支持的方式」，不是「父母好不好」：${shaStars(parents).length ? '支持里带着条件或波动，越早把期待说清楚越省力。' : '支持相对稳定，但表达方式未必直接。'}`
        : '父母宫没有主星，早期支持看对宫与三方，不先下结论。',
      ev: [`父母宫：${nz(parents && parents.branch)}`, `主星：${parents ? starText(parents) : '—'}`, `煞星：${shaText(parents)}`],
      conf: confidence(parents, 58),
    },
    {
      p: '二', title: `家底与住处：${home ? starText(home) : '田宅空宫'}`, sub: '田宅宫',
      text: home
        ? `田宅宫${starText(home)}，同宫${shaText(home)}。住处、家人与资产是同一组结构：${shaStars(home).length ? '越早把「谁住、谁出、谁决定」讲清楚，后面越少拉扯。' : '底盘相对稳，适合把家当成长期项目来经营。'}`
        : '田宅宫无主星，家庭资产议题看对宫与三方。',
      ev: [`田宅宫：${nz(home && home.branch)}`, `主星：${home ? starText(home) : '—'}`, `煞星：${shaText(home)}`],
      conf: confidence(home, 56),
    },
    {
      p: '三', title: `被期待的角色：${soul ? starText(soul) : '命宫空宫'}`, sub: '命宫 / 身宫',
      text: `命宫${soul ? starText(soul) : '—'}、身宫${body ? `${body.palace}·${starText(body)}` : '—'}。你被期待的样子，和你真正用力地方，未必是同一个：${body ? `前者是${traitOf(soul)}，后者落在${PALACE_MEANING[body.palace] || body.palace}。` : '身宫资料不足，先按命宫读。'}`,
      ev: [`命宫：${soul ? starText(soul) : '—'}`, `身宫：${body ? body.palace : '—'}`, `来因：${lai ? lai.palace : '—'}`],
      conf: 62,
    },
  ];
  return plate('四', 'ORIGIN', '你从哪里来',
    '紫微讲「来因」：生年天干与某一宫宫干相同，这一宫就是今生命局的起点。它不是宿命，是一个会反复回来的主题。',
    [
      {
        t: 'cols',
        items: [
          { k: '命宫', v: `${nz(soul && soul.branch)}宫 · ${nz(soul && soul.ganzhi)}`, text: `${soul ? starText(soul) : '—'}。${traitOf(soul)}。` },
          { k: '身宫', v: body ? `${body.palace} · ${body.branch}` : '—', text: body ? `后天用力处。身宫落${body.palace}，越往后越要把${PALACE_MEANING[body.palace] || body.palace}做实。` : '—' },
          { k: '来因宫', v: lai ? `${lai.palace} · ${lai.ganzhi}` : '—', text: lai ? `生年天干与${lai.palace}宫干同为${lai.ganzhi[0]}，主题落在${PALACE_MEANING[lai.palace] || lai.palace}。` : '这一盘未取到来因宫。' },
        ],
      },
      {
        t: 'kv',
        items: [
          ['命主', `${nz(r.lifeMaster)}${r.lifeMasterNote ? `（${r.lifeMasterNote}）` : ''}`],
          ['身主', nz(r.bodyMaster)],
          ['五行局', `${nz(r.bureau && r.bureau.name)} · ${nz(r.bureau && r.bureau.element)}`],
          ['生年四化', soulSihua],
          ['来因', lai ? `${lai.palace} · ${lai.ganzhi}` : '—'],
          ['命身关系', body && body.palace === '命宫' ? '同宫' : '不同宫'],
        ],
      },
      sixRows.length ? {
        t: 'table',
        h: '六亲位速查',
        cols: ['宫位', '主星', '煞星', '这组关系的主语'],
        rows: sixRows,
        note: '六亲宫看的是「关系的默认模式」，不是某个人的好坏；同一宫位在具体年份被引动，事情才会浮上来。',
      } : null,
      { t: 'list', h: '三条可核对的细节', items: detail },
      { t: 'prose', h: '这句话怎么用', text: `来因宫不是「你一定会怎样」，而是「你会一再回到哪类问题」。${lai ? `这一盘落在${lai.palace}，${PALACE_MEANING[lai.palace] || lai.palace}就是那条反复出现的线。` : '这一盘没有取到来因宫，先从命宫与身宫看。'} 看见它，才有机会不再用同一种方式回应。` },
      evidence([
        `来因：${lai ? `${lai.palace} ${lai.ganzhi}` : '—'}`,
        `命宫：${soul ? starText(soul) : '—'} / 身宫：${body ? body.palace : '—'}`,
        `父母：${parents ? starText(parents) : '空宫'} / 田宅：${home ? starText(home) : '空宫'}`,
        `命主 ${nz(r.lifeMaster)} / 身主 ${nz(r.bodyMaster)}`,
      ]),
      { t: 'note', text: '命主、身主、来因宫都是结构入口，不是吉凶结论；不同流派取法可能不同，本盘按当前流派开关回显。' },
    ].filter(Boolean));
}

function career(r) {
  const career = palace(r, '官禄');
  const wealth = palace(r, '财帛');
  const travel = palace(r, '迁移');
  const friends = palace(r, '交友');
  const patterns = (r.patterns || []).slice(0, 3);
  const patText = patterns.length
    ? patterns.map((p) => `${p.name}${p.status === 'formed' ? '（成格）' : p.status === 'broken' ? '（有破）' : ''}`).join('、')
    : '未见明显格局';
  const roles = roleScores(r);
  const topRole = roles[0] || { role: '专业交付型', score: 60, note: '靠一门手艺吃饭', keys: [] };
  const avoidRows = [];
  if (shaStars(career).length) avoidRows.push(['高冲突、强考核的岗位', `官禄见${shaText(career)}：不是扛不住，是长期消耗大`, '先看有没有调岗与缓冲，再谈跳槽']);
  if (!wealth || !mainStars(wealth).length || shaStars(wealth).length) avoidRows.push(['收入完全靠时间换', `财帛${wealth ? starText(wealth) : '空宫'}${wealth ? `，${shaText(wealth)}` : ''}：没有可复用资产，停手就停收`, '先把作品、方法或客户关系留一层']);
  if (shaStars(travel).length) avoidRows.push(['没有退路的异地扩张', `迁移见${shaText(travel)}：换环境会放大波动`, '先去短期试住/试岗，再决定搬不搬']);
  if (friends && (shaStars(friends).length || mutagenText(friends).includes('忌'))) avoidRows.push(['朋友合伙但不写退出条款', `交友宫${starText(friends)}${mutagenText(friends) !== '无生年四化' ? `，${mutagenText(friends)}` : ''}`, '先把分利、退出、决策权写成纸面']);
  const avoid = avoidRows.slice(0, 3);
  return plate('五', 'CALLING', '做你强的，不做你喜欢的',
    `官禄看角色，财帛看资源，迁移看离开熟悉环境后的表现。三宫合起来，才是「靠什么吃饭」。`,
    [
      {
        t: 'cols',
        items: [
          { k: '官禄宫', v: career ? `${career.branch} · ${starText(career)}` : '—', text: career ? `同宫${shaText(career)}；辅星${auxText(career)}。适合把「${starNames(career).join('、') || '空宫'}」的特质变成可交付的流程。` : '官禄空宫，职业角色先借对宫与三方看。' },
          { k: '财帛宫', v: wealth ? `${wealth.branch} · ${starText(wealth)}` : '—', text: wealth ? `同宫${shaText(wealth)}。钱更像「${starNames(wealth).join('、') || '现金流'}」这条线，不是单看数字。` : '财帛空宫，先看现金流与定价方式。' },
          { k: '迁移宫', v: travel ? `${travel.branch} · ${starText(travel)}` : '—', text: travel ? `离开熟悉环境后，${starNames(travel).join('、') || '外部环境'}会被放大；换城市、换圈子会改变表现。` : '迁移空宫，外部环境的影响不先放大。' },
        ],
      },
      {
        t: 'table',
        h: '结构匹配度：你先像哪一种',
        cols: ['角色', '匹配度', '依据'],
        rows: roles.map((x) => [x.role, `${x.score}%`, `${x.note}${x.keys.length ? `；命中 ${x.keys.join('、')}` : '；未见直接命中，按宫位结构排'}`]),
        note: '这是「结构匹配度」，不是「成功概率」。同一角色做到什么层级，仍看行业、组织与时间窗。',
      },
      {
        t: 'list',
        h: '三条可直接用的判断',
        items: [
          { p: '一', title: `先选「${topRole.role}」这一侧`, sub: '官禄 / 命宫', text: `${topRole.note}。你的官禄不是职位，是你在组织里长期扮演的功能；功能越清楚，越不容易被临时任务拖着走。`, ev: [`官禄：${career ? starText(career) : '—'}`, `匹配度：${topRole.score}%`, `格局：${patText}`], conf: confidence(career, 66) },
          { p: '二', title: '钱要留在能定价的一侧', sub: '财帛', text: '如果收入主要靠时间换，先把可复用的部分（作品、方法、客户关系）留下来；否则每换一次环境都要重新证明自己。', ev: [`财帛：${wealth ? starText(wealth) : '—'}`, `煞星：${shaText(wealth)}`], conf: confidence(wealth, 62) },
          { p: '三', title: '换环境可以，但要带着底盘换', sub: '迁移', text: '迁移宫被引动时，换城市、换圈子会带来新机会；但没有官禄与财帛的底盘，换环境只是重新开始。', ev: [`迁移：${travel ? starText(travel) : '—'}`], conf: confidence(travel, 58) },
        ],
      },
      avoid.length ? {
        t: 'table',
        h: '不要碰的三种',
        cols: ['少做', '为什么', '替代做法'],
        rows: avoid,
        note: '「少做」不是绝对不能做，而是不要把它当成唯一的路；要做，也先留退路。',
      } : null,
      {
        t: 'prose', h: '一个明确判断',
        text: `这张盘最稳的走法，是先落在「${topRole.role}」，把${domainsOf(career).slice(0, 2).join('、') || '可交付的能力'}做成别人绕不开的一环；${avoid.length ? `同时避开「${avoid[0][0]}」这种把全部筹码压上去的做法。` : '同时保留一条可退的路。'} 真正的换轨窗口，等大限走到官禄或迁移被引动的那几年，再动。`,
      },
      evidence([
        `官禄：${career ? starText(career) : '空宫'}，${career ? shaText(career) : '—'}`,
        `财帛：${wealth ? starText(wealth) : '空宫'}，${wealth ? shaText(wealth) : '—'}`,
        `迁移：${travel ? starText(travel) : '空宫'}`,
        `格局：${patText}`,
        `匹配最高：${topRole.role} ${topRole.score}%`,
      ]),
      { t: 'note', text: '格局只描述结构，不作吉凶断语。成格不等于成功，有破也不等于失败；具体要落到行业、岗位与时间窗。' },
    ].filter(Boolean));
}

function marriage(r) {
  const spouse = palace(r, '夫妻');
  const children = palace(r, '子女');
  const fu = palace(r, '福德');
  const ln = (r.liunian || []);
  const hits = ln.filter((x) => isHit(x, '夫妻') || isHit(x, '命宫')).slice(0, 5);
  const windows = (hits.length ? hits : ln.slice(0, 5)).map((x) => ({
    year: x.year,
    age: x.age,
    // 流年命宫压到夫妻宫＝这件事被摆到台面（成）；只踩三方或命宫＝动，方向未定。
    // 紫微这一版不判「散」，所以负向窗恒空——这是判据缺的，不是盘里没有。
    verdict: verdictOfKind(x.lifePalace && x.lifePalace.palace === '夫妻' ? 'spouse' : 'touch'),
    title: x.lifePalace && x.lifePalace.palace === '夫妻' ? '关系被摆到台面' : '关系议题被引动',
    note: `流年命宫${x.lifePalace ? x.lifePalace.palace : '—'}；${hitText(x, '夫妻')}；${hitText(x, '命宫')}。${x.sanfangMainStars && x.sanfangMainStars.length ? `三方会${x.sanfangMainStars.join('、')}。` : ''}`,
    conf: 62,
  }));
  const knots = [
    ['节奏', `夫妻 · ${spouse ? starText(spouse) : '空宫'}`, spouse ? `${traitOf(spouse)}。${shaStars(spouse).length ? `同宫${shaText(spouse)}，冲突时容易把「事」升级成「态度」。` : '不是大问题，但需要把边界说在前面。'}` : '先看对宫与三方。'],
    ['共同作品', `子女 · ${children ? starText(children) : '空宫'}`, children ? `两个人一起做出来的东西，比「谈感受」更能稳住关系；${shaStars(children).length ? '但别把项目当成第三个伴侣。' : '适合一起做一件长期的小项目。'}` : '先把共同项目具体化。'],
    ['内在余量', `福德 · ${fu ? starText(fu) : '空宫'}`, fu ? `关系里能不能放松，先看这一宫。${shaStars(fu).length ? `福德见${shaText(fu)}：累的时候容易把「需要休息」说成「你不在乎我」。` : '内在余量够，冲突后恢复得较快。'}` : '先补睡眠与兴趣。'],
  ];
  return plate('六', 'UNION', '关系不薄，卡在节奏与边界',
    `夫妻宫看亲密关系的默认模式，子女宫看共同作品与带团队，福德宫看你能不能在一段关系里放松。三宫一起看，才知道「卡」在哪。`,
    [
      {
        t: 'cols',
        items: [
          { k: '夫妻宫', v: spouse ? `${spouse.branch} · ${starText(spouse)}` : '—', text: spouse ? `${traitOf(spouse)}。同宫${shaText(spouse)}；四化${mutagenText(spouse)}。` : '夫妻空宫，关系模式先借对宫看。' },
          { k: '子女宫', v: children ? `${children.branch} · ${starText(children)}` : '—', text: children ? `共同作品、子女或带团队的方式：${starNames(children).join('、') || '空宫'}。` : '子女空宫，这一块不先定。' },
          { k: '福德宫', v: fu ? `${fu.branch} · ${starText(fu)}` : '—', text: fu ? `内在余量：${starNames(fu).join('、') || '空宫'}。关系里能不能放松，先看这一宫。` : '福德空宫，先看睡眠与兴趣。' },
        ],
      },
      spouse ? {
        t: 'prose', h: '伴侣像：会被什么人吸引',
        text: `${traitOf(spouse)}。你容易被「${domainsOf(spouse).slice(0, 2).join('、') || '能和你一起把事做实'}」的人吸引，而不是最会表达的人。${mutagenText(spouse) !== '无生年四化' ? `夫妻宫带${mutagenText(spouse)}：这段关系里，「谁更被需要」会成为反复出现的题。` : '夫妻宫无生年四化：关系的主题更靠后天大限流年引动。'} 但「吸引」不等于「适合」——真正要核对的是：对方能不能接受你的节奏。`,
      } : null,
      windows.length ? { t: 'timeline', h: '最近几个会被引动的年份', items: windows, ageConvention: 'zhxu' } : null,
      {
        t: 'table',
        h: '关系里的三个卡点',
        cols: ['卡点', '宫位 / 星曜', '具体表现'],
        rows: knots,
        note: '卡点不是「一定会吵」，而是压力大时最容易从这里开始；提前说清，比事后解释省力。',
      },
      {
        t: 'list',
        h: '三条可直接用的判断',
        items: [
          { p: '一', title: '不是缺对象，是节奏要对上', sub: '夫妻', text: `夫妻宫${spouse ? starText(spouse) : '空宫'}，要求一种相处节奏；节奏不对时，条件再好也会累。先看自己能不能在关系里保持余量，而不是先看对方条件。`, ev: [`夫妻：${spouse ? starText(spouse) : '—'}`, `煞星：${shaText(spouse)}`, `四化：${mutagenText(spouse)}`], conf: confidence(spouse, 62) },
          { p: '二', title: '把「共同作品」放进关系', sub: '子女', text: '子女宫不只管孩子，也管两个人一起做出来的东西。共同项目越具体，关系越不容易只剩情绪。', ev: [`子女：${children ? starText(children) : '—'}`], conf: confidence(children, 56) },
          { p: '三', title: '先补福德，再谈承诺', sub: '福德', text: '福德宫空或煞重时，人容易在关系里过度索取「安心」。先把自己的休息与兴趣补回来，承诺才不会变成负担。', ev: [`福德：${fu ? starText(fu) : '—'}`, `煞星：${shaText(fu)}`], conf: confidence(fu, 56) },
        ],
      },
      {
        t: 'prose', h: '一个明确判断',
        text: `这段关系真正的题，不是「有没有人」，是「你能不能在不丢掉自己的前提下，和另一个人长期共事」。${spouse ? `夫妻宫${starText(spouse)}，${shaStars(spouse).length ? '冲突点集中在边界与节奏，不在感情浓度；' : '底色不差，难点在把话说开；'}` : ''}先把三条不能让的底线写下来，再谈承诺。`,
      },
      evidence([
        `夫妻：${spouse ? starText(spouse) : '空宫'}，${spouse ? shaText(spouse) : '—'}`,
        `子女：${children ? starText(children) : '空宫'} / 福德：${fu ? starText(fu) : '空宫'}`,
        `夫妻四化：${spouse ? mutagenText(spouse) : '—'}`,
        windows.length ? `最近窗口：${windows.map((x) => x.year).join('、')}` : '窗口：—',
      ]),
      { t: 'note', text: '流年引动只说明「议题被推到台面」，不说明一定结婚、分手或遇见谁。具体选择仍看两个人怎么谈。' },
    ].filter(Boolean));
}

function health(r) {
  const ill = palace(r, '疾厄');
  const fu = palace(r, '福德');
  const soul = palace(r, '命宫');
  const element = (r.bureau && r.bureau.element) || '';
  const ln = (r.liunian || []);
  const hits = ln.filter((x) => isHit(x, '疾厄')).slice(0, 4);
  const years = (hits.length ? hits : ln.slice(0, 3)).map((x) => ({
    year: x.year,
    age: x.age,
    title: hitText(x, '疾厄'),
    note: `流年命宫${x.lifePalace ? x.lifePalace.palace : '—'}；${x.sanfangMainStars && x.sanfangMainStars.length ? `三方会${x.sanfangMainStars.join('、')}。` : ''}这一年更适合把体检、睡眠与恢复排在前面。`,
    conf: 55,
  }));
  const pressures = [
    ['疾厄宫', ill ? starText(ill) : '空宫', ill ? `${organsOf(ill).join('、') || '按五行局与对宫看'}；${shaStars(ill).length ? `见${shaText(ill)}，压力大时容易先从这里冒出来。` : '未见煞星，更多是生活方式问题。'}` : '疾厄空宫，不先断部位。', shaStars(ill).length ? '高' : '中'],
    ['福德宫', fu ? starText(fu) : '空宫', fu ? `${organsOf(fu).join('、') || '睡眠、情绪与恢复'}；${shaStars(fu).length ? '累的时候先耗在情绪与睡眠上。' : '恢复力尚可，但别长期透支。'}` : '福德空宫，先看睡眠。', shaStars(fu).length ? '高' : '中'],
    ['命宫', soul ? starText(soul) : '空宫', soul ? `${organsOf(soul).join('、') || '整体体力与恢复节奏'}；${shaStars(soul).length ? '压力会直接落到体力与状态。' : '体力是底盘，不是无限的。'}` : '命宫空宫，按身宫看。', shaStars(soul).length ? '中高' : '中'],
  ];
  return plate('七', 'THE BODY', '身体是余量，不是另一张命盘',
    `疾厄宫看压力落在哪，福德宫看恢复方式，五行局给一个体质底色。这里只讲结构，不做疾病诊断。`,
    [
      {
        t: 'cols',
        items: [
          { k: '疾厄宫', v: ill ? `${ill.branch} · ${starText(ill)}` : '—', text: ill ? `同宫${shaText(ill)}。压力大时，先留意「${organsOf(ill).join('、') || starNames(ill).join('、') || '作息'}」这条线。` : '疾厄空宫，身体议题不先断。' },
          { k: '福德宫', v: fu ? `${fu.branch} · ${starText(fu)}` : '—', text: fu ? `恢复靠${starNames(fu).join('、') || '休息'}；福德空或煞重时，休息质量比时长更重要。` : '福德空宫，先看睡眠。' },
          { k: '五行局', v: nz(r.bureau && r.bureau.name), text: element ? `${ELEMENT_ORGAN[element] || element}。这是体质底色，不是诊断。` : '五行局资料不足。' },
        ],
      },
      {
        t: 'table',
        h: '三条压力线',
        cols: ['入口', '宫位 / 星曜', '传统取象', '优先级'],
        rows: pressures,
        note: '「传统取象」只用于生活提醒，不是诊断。优先级高＝更值得先做检查与作息调整，不等于已经生病。',
      },
      years.length ? { t: 'timeline', h: '这几年先把恢复排前面', items: years, ageConvention: 'zhxu' } : null,
      {
        t: 'list',
        h: '检查清单：先做这四件',
        items: [
          { p: '一', title: '把睡眠固定下来', sub: '福德', text: '固定入睡点比睡够八小时更重要。连续四周，先看白天精神与情绪波动。', ev: [`福德：${fu ? starText(fu) : '—'}`, `疾厄：${ill ? starText(ill) : '—'}`], conf: 60 },
          { p: '二', title: '给疾厄宫一个具体的检查', sub: '疾厄', text: `把「${organsOf(ill).slice(0, 2).join('、') || '常规体检'}」写进年度体检；有持续症状就就医，不用命理替代化验单。`, ev: [`疾厄：${ill ? starText(ill) : '—'}`, `煞星：${shaText(ill)}`], conf: 58 },
          { p: '三', title: '别在压力最大的年份加杠杆', sub: '流年', text: '身体与事业的压力常常同年来。高风险年份不叠加熬夜、换城市、重资产三件事。', ev: years.length ? [`重点年份：${years.map((x) => x.year).join('、')}`] : ['流年：—'], conf: 55 },
          { p: '四', title: '留一个恢复动作', sub: '命宫', text: '选一个你真能坚持的恢复动作：快走、拉伸、早睡或规律吃饭。不要同时改五项。', ev: [`命宫：${soul ? starText(soul) : '—'}`], conf: 58 },
        ],
      },
      evidence([
        `疾厄：${ill ? starText(ill) : '空宫'}，${ill ? shaText(ill) : '—'}`,
        `福德：${fu ? starText(fu) : '空宫'}，${fu ? shaText(fu) : '—'}`,
        `五行局：${nz(r.bureau && r.bureau.name)}`,
        years.length ? `重点年份：${years.map((x) => x.year).join('、')}` : '重点年份：—',
      ]),
      { t: 'note', text: '本册不提供医疗建议。凡涉及身体，请以体检、医生与正规治疗为准。' },
    ].filter(Boolean));
}

function decade(r) {
  const cur = currentDaxian(r);
  const years = (r.liunian || []).slice(0, 10);
  const stats = [
    { k: '当前大限', v: cur ? `${cur.ages[0]}–${cur.ages[1]}` : '—', s: cur ? `${cur.palace} · ${cur.ganzhi}` : '', n: cur ? `主星 ${list(cur.mainStars) || '—'}` : '' },
    // 出生年在基准年之后（X02 这类盘）ageOf 会是负数，印「-72 岁」等于说这盘还没出生
    { k: '当前年份', v: nz(yearOf(r)), s: ageOf(r) >= 0 ? `${nz(ageOf(r))} 岁` : '尚未出生', n: '流年命宫与四化看当年引动' },
    { k: '下一步', v: cur ? `${Math.min(99, cur.ages[1] + 1)} 岁起` : '—', s: '换大限', n: '换限前后一年，主题会换' },
  ];
  return plate('八', 'THE WINDOWS', '接下来的十年，哪几年该动',
    '大限定十年主题，流年定哪一年被引动。不是每年都要动；多数年份只是把大限的主题往前推一格。',
    [
      { t: 'stats', items: stats },
      cur ? { t: 'prose', h: '这十年的主题', text: `${cur.ages[0]}–${cur.ages[1]} 岁走${cur.palace}（${cur.ganzhi}）。主星${list(cur.mainStars) || '—'}，四化${list(cur.mutagen) || '—'}。${PALACE_MEANING[cur.palace] || cur.palace}是这十年反复出现的主语。` } : null,
      years.length ? {
        t: 'table',
        h: '十年流年：哪一年被引动',
        cols: ['年份', '年龄', '流年命宫', '被引动的线', '这一年怎么用'],
        rows: years.map((x) => [
          `${x.year}`,
          `${x.age}`,
          x.lifePalace ? x.lifePalace.palace : '—',
          `${hitText(x, '命宫')}；${hitText(x, '官禄')}；${hitText(x, '财帛')}`,
          isHit(x, '命宫') ? '先接住变化' : isHit(x, '官禄') ? '适合动工作' : isHit(x, '财帛') ? '适合处理钱' : '守成、把事做完',
        ]),
        note: '「被引动」只说明议题浮上来，不标吉凶。空白年份不是没事，是这十年主线没直接压到这三宫。',
      } : null,
      years.length ? {
        t: 'timeline', h: '四个值得记住的窗口', ageConvention: 'zhxu',
        items: years.filter((x) => isHit(x, '命宫') || isHit(x, '官禄') || isHit(x, '财帛')).slice(0, 4).map((x) => ({
          year: x.year,
          age: x.age,
          title: x.lifePalace ? `${x.lifePalace.palace}${x.sanfangMainStars && x.sanfangMainStars.length ? ` · ${x.sanfangMainStars.slice(0, 2).join('、')}` : ''}` : '流年',
          note: `${hitText(x, '命宫')}；${hitText(x, '官禄')}；${hitText(x, '财帛')}。`,
          conf: 58 + (isHit(x, '命宫') ? 6 : 0),
        })),
      } : null,
      {
        t: 'list',
        h: '两句提醒',
        items: [
          { p: '一', title: '大限是底色，流年只是触发器', sub: '权重', text: '大限与流年的权重约 3:2 到 2:1。大限没给的东西，流年很难单独给；流年只是把大限的主题提前或延后。', ev: cur ? [`当前大限：${cur.palace} ${cur.ganzhi}`, `大限主星：${list(cur.mainStars)}`] : ['大限：—'], conf: 76 },
          { p: '二', title: '先动结构，再挑年份', sub: '顺序', text: '同一个动作，在顺的年份做是加速，在逆的年份做是硬扛。先确认这件事值不值得做，再挑窗口；不要为了等一个「好年」把该做的事拖黄。', ev: years.length ? [`近十年：${years[0].year}–${years[years.length - 1].year}`] : ['流年：—'], conf: 70 },
        ],
      },
      evidence([
        cur ? `当前大限：${cur.palace} ${cur.ganzhi}` : '当前大限：—',
        `流年范围：${years.length ? `${years[0].year}–${years[years.length - 1].year}` : '—'}`,
        `命宫引动：${years.filter((x) => isHit(x, '命宫')).map((x) => x.year).join('、') || '—'}`,
        `官禄引动：${years.filter((x) => isHit(x, '官禄')).map((x) => x.year).join('、') || '—'}`,
        `财帛引动：${years.filter((x) => isHit(x, '财帛')).map((x) => x.year).join('、') || '—'}`,
      ]),
      { t: 'note', text: '流年只标「哪条线被引动」，不标吉凶。同一个年份，有人升职、有人换城市，盘面只说明议题，不替人做选择。' },
    ].filter(Boolean));
}

function actions(seven) {
  const top = ((seven.blocks || []).find((b) => b.t === 'list') || {}).items || [];
  return plate('九', 'COUNTERMEASURES', '每条判断，配一个动作',
    '知道结构不等于会做。下面五条，只挑现在能开始的动作；做不到的，先不做。每条都写清三步、一个不要、一个验收。',
    [
      ...top.slice(0, 5).map((x) => ({
        t: 'action', p: x.p, title: x.title, text: x.action || x.text || '',
        steps: x.steps || [], avoid: x.avoid || '', watch: x.watch || '',
      })),
      evidence([
        `对策数：${Math.min(5, top.length)} 条（取自七件事）`,
        `覆盖：${top.slice(0, 5).map((x) => x.title).join('、') || '—'}`,
        '每条结构：三步动作 / 一个不要 / 一个验收',
      ]),
      { t: 'note', text: '五条不必同时做。先挑一条能在一周内开始的，做满四周，再决定要不要加第二条。' },
    ]);
}

function appendix(r) {
  const dax = r.daxianList || [];
  return plate('十', 'APPARATUS', '大限与口径',
    '这一页留给复核：每个大限的宫位、干支、主星与四化都能在盘面里找到；口径按当前流派开关回显。',
    [
      {
        t: 'table',
        h: '十二宫总表',
        cols: ['宫位', '地支', '主星', '煞星', '生年四化'],
        rows: PALACE_ORDER.map((name) => {
          const p = palace(r, name);
          return [name, p ? p.branch : '—', p ? (starNames(p).join('、') || '空宫') : '—', p ? (shaText(p) || '—') : '—', p ? mutagenText(p) : '—'];
        }),
        note: '这一张是全盘的索引：正文任何一条判断，都能在这张表里找到落点。空宫看对宫与三方，不直接断无。',
      },
      dax.length ? {
        t: 'table',
        h: '十二大限',
        cols: ['年龄', '宫位', '干支', '主星', '大限四化'],
        rows: dax.map((d) => [`${d.ages[0]}–${d.ages[1]}`, d.palace, d.ganzhi, list(d.mainStars) || '—', list(d.mutagen) || '—']),
        note: '大限起运与顺逆见盘面；年龄按虚岁口径。',
      } : null,
      {
        t: 'kv',
        items: [
          ['命宫', `${nz(r.soul && r.soul.branch)}宫 · ${nz(r.soul && r.soul.ganzhi)}`],
          ['身宫', r.body ? `${r.body.palace} · ${r.body.branch}` : '—'],
          ['五行局', nz(r.bureau && r.bureau.name)],
          ['命主 / 身主', `${nz(r.lifeMaster)} / ${nz(r.bodyMaster)}`],
          ['来因宫', r.laiyin ? `${r.laiyin.palace} · ${r.laiyin.ganzhi}` : '—'],
          ['流年四化取干', (r.liunian && r.liunian[0] && r.liunian[0].sihuaStemFrom) || '—'],
        ],
      },
      {
        t: 'list',
        h: '三条口径，先讲清楚',
        items: [
          { p: '一', title: '主星看结构，四化看引动', sub: '口径', text: '主星说这一宫「本来怎么运作」，生年四化说「哪股力量长期被放大」，大限流年四化说「哪一年被点着」。三者不能互相替代。', ev: ['口径：主星 / 生年四化 / 限年四化分层'], conf: 82 },
          { p: '二', title: '空宫借对宫，不借整张盘', sub: '空宫', text: '空宫先借对宫的主星与四化，再看三方四正；不要因为一宫空就断「没有」。空宫常常是「不主动」，不是「不存在」。', ev: ['口径：空宫借对宫 + 三方'], conf: 78 },
          { p: '三', title: '置信度是结构确定度', sub: '读法', text: '百分比不是事件发生概率，是「这条判断有多少盘面依据」。依据越直接、越少跳步，数字越高；跨宫推断会主动降权。', ev: ['口径：置信度＝结构确定度'], conf: 88 },
        ],
      },
      evidence([
        `命宫：${nz(r.soul && r.soul.branch)} · ${nz(r.soul && r.soul.ganzhi)}`,
        `五行局：${nz(r.bureau && r.bureau.name)}`,
        `大限数：${dax.length}`,
        `流年数：${(r.liunian || []).length}`,
      ]),
      { t: 'prose', h: '边界（很重要）', text: '这套模型能算准结构与节奏，算不准具体事件。它能说「这个窗口夫妻宫被引动」，不能说「这个月会结婚」；能说「这十年练的是官禄」，不能说「这十年一定升职」。同盘不同命：同一组宫位对应无数人。所有百分比是结构置信度，不是发生概率。不涉及医疗、法律、投资建议；凡涉及身体，请以体检与医生为准。' },
      { t: 'note', text: '有疑处，请以真实经历来校准——这一盘的价值在「校准」，不在「顺」。' },
    ].filter(Boolean));
}

/**
 * 长文层的输入摘要：只带宫位、星曜、四化、格局与行运的数字与短标签。
 * 与八字那份 ctxBrief 同构：prose 层只读它，不回头读原始 r，
 * 这样长文与结构化版不会各说各话。
 */
export function ziweiCtxBrief(r) {
  if (!r || r.system !== 'ziwei') return null;
  const soul = palace(r, '命宫');
  const bodyP = (r.palaces || []).find((p) => p.isBody) || null;
  const cur = currentDaxian(r);
  const age = ageOf(r);
  const year = yearOf(r);
  const ln = (r.liunian || []).find((y) => y.year === year) || (r.liunian || [])[0] || null;
  const wrap = (s) => (s && s.brightness ? `${s.name}（${s.brightness}）` : (s && s.name) || '');
  const mainOf = (p) => mainStars(p).map(wrap);
  const ps = (r.palaces || []).map((p) => ({
    p: p.palace,
    b: p.branch,
    gz: p.ganzhi,
    main: mainOf(p),
    sha: shaStars(p).map((s) => s.name),
    aux: auxStars(p).map((s) => s.name),
    kong: !mainStars(p).length,
    soul: !!p.isSoul,
    body: !!p.isBody,
    hua: ((p.stars || []).filter((s) => s.mutagen).map((s) => `${s.name}化${s.mutagen}`)),
    dx: p.daxian ? [p.daxian.start, p.daxian.end] : null,
  }));
  const hua = [];
  for (const p of r.palaces || []) {
    for (const s of p.stars || []) {
      if (s.mutagen) hua.push({ star: s.name, t: s.mutagen, p: p.palace, b: p.branch });
    }
  }
  const ge = (r.patterns || []).map((x) => ({
    name: x.name, tone: x.tone, status: x.status,
    breaks: x.breaks || [], evidence: x.evidence || '',
  }));
  const geSum = (r.patternSummary && {
    good: r.patternSummary.good || [], neutral: r.patternSummary.neutral || [],
    broken: r.patternSummary.broken || [], formed: r.patternSummary.formed || [],
  }) || { good: [], neutral: [], broken: [], formed: [] };
  return {
    system: 'ziwei',
    gender: (r.input && r.input.gender) || r.gender || 'male',
    age, year,
    bureau: (r.bureau && r.bureau.name) || '—',
    bureauEl: (r.bureau && r.bureau.element) || '',
    lifeMaster: r.lifeMaster || '—',
    bodyMaster: r.bodyMaster || '—',
    soul: soul && {
      b: soul.branch, gz: soul.ganzhi,
      main: mainOf(soul), sha: shaStars(soul).map((s) => s.name),
      aux: auxStars(soul).map((s) => s.name),
      hua: (soul.stars || []).filter((s) => s.mutagen).map((s) => `${s.name}化${s.mutagen}`),
    },
    body: bodyP && { p: bodyP.palace, b: bodyP.branch, main: mainOf(bodyP) },
    laiyin: r.laiyin && { p: r.laiyin.palace, b: r.laiyin.branch, gz: r.laiyin.ganzhi },
    hua,
    ps,
    daxian: cur && {
      p: cur.palace, b: cur.branch, s: cur.ages && cur.ages[0], e: cur.ages && cur.ages[1],
      main: (cur.mainStars || []).slice(0, 4), mutagen: cur.mutagen || [],
    },
    ln: ln && { y: ln.year, gz: ln.ganzhi, p: ln.lifePalace && ln.lifePalace.palace, mutagen: ln.mutagen || [] },
    ge, geSum,
    // 七件事只带标题、宫位与置信度：长文要按同一份排序讲，不能自己再排一遍
    seven: (() => {
      try {
        const sp = sevenThings(r);
        const li = ((sp && sp.blocks) || []).filter((x) => x.t === 'list')[0];
        return ((li && li.items) || []).map((x) => ({ p: x.p, title: x.title, sub: x.sub, conf: x.conf }));
      } catch (e) { return []; }
    })(),
    shaTotal: ps.reduce((n, p) => n + p.sha.length, 0),
    kongList: ps.filter((p) => p.kong).map((p) => `${p.p}（${p.b}）`),
  };
}

export function buildZiweiFullRead(r, opts = {}) {
  if (!r || r.system !== 'ziwei') return null;
  const soul = palace(r, '命宫');
  const seven = sevenThings(r);
  // 版 id 必须显式补：十个版块函数各自返回对象，原来都没有 id，
  // 结果是预览工具栏拿不到 platesPlain、版别两档整组不渲染，长文也找不到自己的键。
  // 顺序与八字那套一致，两边共用同一个 proseOf(id, brief)。
  const named = [
    ['skeleton', skeleton(r)],
    ['seven', seven],
    ['review', review(r)],
    ['origin', origin(r)],
    ['career', career(r)],
    ['marriage', marriage(r)],
    ['health', health(r)],
    ['decade', decade(r)],
    ['actions', actions(seven)],
    ['appendix', appendix(r)],
  ];
  const plates0 = named.filter(([, x]) => x).map(([id, x]) => Object.assign({}, x, { id }));
  // 版尾出处行，与八字共用同一张表（engine/claim-cites.js）
  const plates = withPlateCites(plates0, 'ziwei');
  // 断语版是投影，不是另算一遍：宫位、星曜、四化、排序一格不动，只换表达。
  // 只有面板明确要 both 才生成，否则面板第二次切版会拿到 undefined。
  const platesPlain = (opts.editions === 'both' || opts.editions === 'plain')
    ? plates.map((p) => applyEdition(p, 'plain'))
    : null;
  return {
    system: 'ziwei',
    title: `${nz(soul && soul.branch)}宫 · ${nz(r.bureau && r.bureau.name)} 紫微全解`,
    meta: {
      structure: `${nz(soul && soul.branch)}宫 · ${nz(r.bureau && r.bureau.name)} · 命主 ${nz(r.lifeMaster)}`,
    },
    // 长文层的输入摘要（长文块 client.prose.js 据此生成十版散文）
    ctxBrief: ziweiCtxBrief(r),
    version: 1,
    versionLabel: '十版',
    readNote: '按「命身骨架 → 七件事 → 走过的路 → 来处 → 事业 → 关系 → 身体 → 行运 → 对策 → 口径」读一遍。置信度是结构确定度，不是事情发生的概率。',
    plates,
    // 不给 null 给 undefined：null 会跟着 JSON 序列化出去，扫盘断言把 null 当异常值；
    // undefined 在 JSON.stringify 里整条消失，界面侧 Array.isArray(undefined) 一样安全。
    platesPlain: platesPlain || undefined,
    editions: platesPlain ? ['evidence', 'plain'] : ['evidence'],
    // 紫微没有 front matter：总览那张表要拿八字盘现算（engine/overview.js 的
    // buildOverview 开头就 if (!bazi) return null），紫微单独排盘时算不出来。
    // 纸上没有总览页，盘面（十二宫）是前置页不算一「版」，所以版号从「一」起、
    // plateCount 就等于版数。以前写 plateCount: 1 + plates.length、frontMatter: ['overview']，
    // 纸上却从 II 开始排，第一版永远是空的 I。
    plateCount: plates.length,
    frontMatter: [],
  };
}
