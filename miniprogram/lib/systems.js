// 小程序端 23 个体系与 4 个分组的元数据（分组口径与网页版 src/groups.mjs 一致）。
// chunk 字段由构建脚本写入 lib/chunks.js（与 tools/build-client.mjs 的分块表同源）。
const CHUNKS = require('./chunks.js');

const SYSTEMS = [
  { k: 'ziwei', label: '紫微', tip: '分宫细看哪方面顺哪方面堵', hint: '紫微斗数需要出生日期、时刻与性别；出生地只影响真太阳时修正。', timeLabel: '出生时刻', time: 'birth', birth: true, cross: true },
  { k: 'bazi', label: '八字', tip: '看这人一辈子的大盘', hint: '四柱八字按节气与真太阳时定时柱，出生地越准，时柱越稳。', timeLabel: '出生时刻', time: 'birth', birth: true, latezi: true, hourUnknown: true, cross: true },
  { k: 'liuyao', label: '六爻', tip: '问一件具体事，最接地气', hint: '六爻不需要出生时间：只用起卦当下的日辰定六神、月建定旺衰，卦由摇出。', timeLabel: '起卦时刻', time: 'cast', lines: true, question: 'required', direction: true },
  { k: 'meihua', label: '梅花', tip: '见闻起卦', hint: '梅花用起卦时刻的年月日时数成卦，也可直接给两个数字起卦；与出生时间无关。', timeLabel: '起卦时刻', time: 'cast', meihua: true, question: 'required', direction: true },
  { k: 'daliuren', label: '六壬', tip: '占事断来意', hint: '大六壬用起卦时刻的日干支、时支与月将起天地盘；同样与出生时间无关。', timeLabel: '起卦时刻', time: 'cast', question: 'required', direction: true },
  { k: 'qimen', label: '奇门', tip: '看方位时机', hint: '奇门时家转盘：用起局时刻定节气、三元与局数；换局规则决定符头与节气如何对齐。', timeLabel: '起局时刻', time: 'cast', qimen: true, question: 'optional', direction: true },
  { k: 'hepan', label: '合盘', tip: '两人合不合', hint: '合盘按「日主 + 夫妻宫 + 五行互补」看两个人的相处与互补，需要双方出生信息。', timeLabel: '你的出生时刻', time: 'birth', birth: true, partner: true },
  { k: 'tarot', label: '塔罗', tip: '抽牌看选择', hint: '塔罗不看时间，只记录抽牌时刻与你的提问。', timeLabel: '', time: 'none', tarot: true, question: 'required', direction: true },
  { k: 'qian', label: '福签', tip: '今天抽一支', hint: '每日福签按公历日期抽一支，同一天结果一致、不设重摇；签文为插件原创。', timeLabel: '', time: 'date' },
  { k: 'guanyin', label: '灵签', tip: '一事一签，可重摇', hint: '观音灵签一百支，一事一签、可重摇；签诗按民间通行本录入，白话签意与建议为插件自撰。', timeLabel: '', time: 'none', question: 'optional' },
  { k: 'almanac', label: '黄历', tip: '今日宜忌', hint: '黄历按公历日期查农历、干支、宜忌、时辰吉凶、二十八宿与吉神方位；只做本地计算。', timeLabel: '', time: 'date' },
  { k: 'convert', label: '农历', tip: '公历农历', hint: '公农历互转：公历生日可反查农历；只知道农历生日时，可转成公历再排盘。', timeLabel: '', time: 'date', convert: true },
  { k: 'zeri', label: '择日', tip: '挑好日子', hint: '择日把区间内每天的建除宜忌与事项适配打分排序，并按属相排除冲煞日。', timeLabel: '', time: 'date', zeri: true },
  { k: 'xiaoliuren', label: '小六壬', tip: '掐指一算', hint: '小六壬用农历月/日/时掐指，也可用三个随机数起课。', timeLabel: '起课时刻', time: 'cast', xiaoliuren: true },
  { k: 'star', label: '星座', tip: '太阳月亮上升', hint: '星座按真实太阳黄经取宫（与二十四节气同一套算法）；填了出生时刻才出月亮星座与月相。', timeLabel: '出生时刻（可选）', time: 'birthOptional' },
  { k: 'mbti', label: '人格', tip: '16 型问卷', hint: '十六型人格是 24 道自我报告题的 MBTI 风格测算：按 1–5 打分，答完即可看结果；只作自我参照，不是官方量表。', timeLabel: '', time: 'none', quiz: true },
  { k: 'constitution', label: '体质', tip: '九种体质', hint: '中医体质是九种体质各 5 题的自评问卷（共 45 题，1 没有 / 5 总是），按转化分判主次体质并给调养方向；不是医学诊断。', timeLabel: '', time: 'none', quiz: true },
  { k: 'wuyunliuqi', label: '运气', tip: '一年大势', hint: '五运六气按大寒分年：中运、司天在泉、六步。', timeLabel: '', time: 'date' },
  { k: 'taiyi', label: '太乙', tip: '积年推局', hint: '太乙神数按积年推局：太乙落宫、八门、文昌、计神、始击、主客算与四将。', timeLabel: '', time: 'date' },
  { k: 'trend', label: '人生K', tip: '一生走势', hint: '人生 K 线按大运与流年十神给逐年运势分，画成走势图。', timeLabel: '出生时刻', time: 'birth', birth: true, hourUnknown: true, toAge: true },
  { k: 'fengshui', label: '风水', tip: '房屋朝向', hint: '风水看八宅命卦、大游年四吉四凶与流年九宫飞星；也可按坐向看门主灶倾向，或按运与坐向排玄空下卦盘。', timeLabel: '', time: 'fengshui', fengshui: true },
  { k: 'name', label: '起名', tip: '八字选字', hint: '起名按八字喜用匹配字库五行，可评估现有名字或生成候选名。', timeLabel: '', time: 'name', name: true },
  { k: 'chenggu', label: '称骨', tip: '骨重称命', hint: '称骨按农历生辰年月日时折算骨重，查称骨歌批语；时辰不可代填。', timeLabel: '出生时刻', time: 'birth', chenggu: true },
];

for (const s of SYSTEMS) s.chunk = CHUNKS.chunkOfTab[s.k] || 'chart';

const GROUPS = [
  {
    title: '问一件事', hint: '心里有一件具体的事，起一卦再决定', icon: '问', color: '#a72c23',
    items: [
      { k: 'liuyao', label: '六爻', tip: '问一件具体事，最接地气' },
      { k: 'tarot', label: '塔罗', tip: '抽牌看选择' },
      { k: 'meihua', label: '梅花', tip: '见闻起卦' },
      { k: 'xiaoliuren', label: '小六壬', tip: '掐指一算' },
      { k: 'qian', label: '福签', tip: '今天抽一支' },
      { k: 'guanyin', label: '灵签', tip: '一事一签，可重摇' },
    ],
  },
  {
    title: '看一个人', hint: '看自己或身边人的性情与格局', icon: '人', color: '#3f5c8a',
    items: [
      { k: 'bazi', label: '八字', tip: '看这人一辈子的大盘' },
      { k: 'ziwei', label: '紫微', tip: '分宫细看哪方面顺哪方面堵' },
      { k: 'hepan', label: '合盘', tip: '两人合不合' },
      { k: 'mbti', label: '人格', tip: '16 型问卷' },
      { k: 'constitution', label: '体质', tip: '九种体质' },
      { k: 'trend', label: '人生K', tip: '一生走势' },
    ],
  },
  {
    title: '查日子', hint: '挑时间、换农历，看一年的气与方位', icon: '日', color: '#8a5a00',
    items: [
      { k: 'almanac', label: '黄历', tip: '今日宜忌' },
      { k: 'zeri', label: '择日', tip: '挑好日子' },
      { k: 'convert', label: '农历', tip: '公历农历' },
      { k: 'wuyunliuqi', label: '运气', tip: '一年大势' },
      { k: 'fengshui', label: '风水', tip: '房屋朝向' },
      { k: 'name', label: '起名', tip: '八字选字' },
    ],
  },
  {
    title: '古籍考据', hint: '古法三式与整年气运：偏研究向，日常咨询少用', icon: '典', color: '#2f6b4f',
    items: [
      { k: 'qimen', label: '奇门', tip: '看方位时机' },
      { k: 'daliuren', label: '六壬', tip: '占事断来意' },
      { k: 'taiyi', label: '太乙', tip: '积年推局' },
    ],
  },
];

const BY_KEY = {};
for (const s of SYSTEMS) BY_KEY[s.k] = s;

module.exports = { SYSTEMS, GROUPS, BY_KEY, CHUNK_OF_TAB: CHUNKS.chunkOfTab };
