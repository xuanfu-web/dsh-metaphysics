/**
 * Host 半：把排盘引擎注册成一个模型可调用的工具。
 * 纯计算；唯一的网络行为是按需把地址解析成经度（失败即退回内置坐标表）。
 */
import { compute, renderText, interpret, traceMarkdown, geocodeAddress, caliberCompare, resolveHandle, pruneForeignKeys, ownedKeys, normalizeLongitudes } from './engine/index.js';
import { buildBaguaCards, baguaTraceLayer } from './engine/bagua-card.js';
import { buildYears, buildDayunSections, BAGUA_YEARS_MAX } from './engine/bagua-year.js';
import { buildOrigin, buildEducation, screenChildhood, buildCareerLine } from './engine/bagua-profile.js';
import { buildEvents } from './engine/bagua-events.js';
import { TOPIC_KEYS, KIN_STAR } from './engine/bagua-topics.js';
import { createLru } from './engine/lru.js';
import { MIN_YEAR, MAX_YEAR } from './engine/validate.js';
import { cacheMetrics } from './engine/calendar.js';
import { parseRevision, displayValue } from './engine/revise.js';
import fs from 'node:fs';

/** 版本注入影子盘：工具侧没有 window.__MP_VER，只能从包元数据取 */
const PKG_VERSION = (() => {
  try {
    return JSON.parse(fs.readFileSync(new URL('./package.json', import.meta.url), 'utf8')).version;
  } catch {
    return 'dev';
  }
})();

export const inject = ['tools'];

/** DSH_METRICS=1 时把各缓存命中率打到 stderr（不污染工具返回值） */
function printCacheMetrics() {
  if (!process.env || process.env.DSH_METRICS !== '1') return;
  const rows = cacheMetrics().map((s) => `${s.name}: 命中 ${s.hits}/${s.hits + s.misses}（${(s.hitRate * 100).toFixed(1)}%），缓存 ${s.size}/${s.max}，淘汰 ${s.evictions}`);
  console.error(`[metaphysics] 缓存命中率 ── ${rows.join(' | ')}`);
}

const TOOL_NAME = 'metaphysics_chart';

const DESCRIPTION = [
  '排中国传统命理盘与塔罗：四柱八字、紫微斗数、六爻、梅花、大六壬、奇门遁甲、合盘、塔罗，加黄历、择日、称骨、小六壬、灵签、星座、性格问卷、风水、起名等，共 23 个体系（system 枚举见参数）。',
  '用户问命理、术数、算命、看盘、起卦、择日、抽签、合盘、起名时先调本工具，别凭记忆推算：本工具的口径与通行说法有出入，凭记忆答会和面板对不上。',
  '同一张盘追问传上一步返回的 handle 与增量参数（如 { handle, asOf: 2030 }），不要重排；用户一句话改参（「女命」「换成紫微」「出生在成都」）把原话放进 revise，不要自己拆成猜测的参数。',
  '出生时刻未知传 hourUnknown: true——三柱排盘、时柱暂缺，不要编钟点。要把所问之事带进解读时 withInterpret: true 并带 question。',
  '要解读就把 withInterpret 设为 true 并带 question；detail 三档：brief（缺省，结论 + 说人话 + 一页读懂 + 能力边界与免责）/ lean（加全表行与名词解释）/ full（全论述）。先给 brief 就够，用户追问「为什么/依据」时改回 full。缺省 detail: "brief"。',
  '参数键名、取值、各体系必填项不确定就先调 metaphysics_help，不要猜。结果仅作传统文化与娱乐参考，不作医疗、投资、法律、生死断言。',
].join('');

/** 23 个体系的固定顺序：system 枚举与 help 索引共用 */
const SYSTEM_ENUM = ['bazi', 'ziwei', 'liuyao', 'tarot', 'qian', 'guanyin', 'meihua', 'daliuren', 'hepan', 'qimen', 'almanac', 'zeri', 'chenggu', 'xiaoliuren', 'star', 'mbti', 'constitution', 'wuyunliuqi', 'taiyi', 'trend', 'fengshui', 'name', 'convert'];

/**
 * 顶层只留通用参数：出生信息、解读开关、句柄与多数体系共用的分析项。
 * 体系专属参数收进 options，短说明留在 schema 里负责「知道有这个键」，
 * 全文由 metaphysics_help 按需返回。工具定义每次调用都整份进上下文，
 * 分层省下的是每一次调用的固定开销，不是文档本身。
 */
const CORE_KEYS = [
  'handle', 'revise', 'system', 'datetime', 'date', 'hour', 'minute', 'dst',
  'gender', 'address', 'geocode', 'longitude', 'latitude', 'lateZi', 'trueSolar',
  'question', 'mode', 'direction', 'cross', 'hourUnknown', 'diff', 'shadow',
  'trace', 'verifyPast', 'rectify', 'events', 'ask', 'withInterpret', 'detail',
  'asOf', 'seed', 'partner',
];

const OPTION_KEYS = [
  'lines', 'task', 'startDate', 'days', 'candidates', 'shengXiao',
  'lunarYear', 'lunarMonth', 'lunarDay', 'isLeapMonth', 'num1', 'num2', 'num3',
  'juMethod', 'lateZiHourMode', 'partner2', 'chart', 'rectifyHours',
  'upper', 'lower', 'changing', 'count', 'spread',
  'leapMonth', 'leapAsNext', 'school', 'brightnessSchool', 'gengYearSihua', 'tianmaSchool',
  'tiankongSchool', 'jiekongSchool', 'kuiyueSchool', 'tianshiTianshang',
  'changshengSchool', 'lateZishi', 'shenzhuSchool', 'mingzhuSchool', 'zuoyaoSchool', 'liunianSihua',
  'sihuaVariant', 'jieluSchool', 'suipoSchool',
  'action', 'toAge', 'sitting', 'facing', 'fortuneYear', 'period',
  'sittingOffset', 'sittingDegree', 'facingOffset', 'facingDegree',
  'fortuneDate', 'fortuneTime', 'surname', 'givenName', 'limit', 'style', 'fixed', 'nameLength',
  'charElements', 'strokeOverrides', 'surnameStrokes', 'year', 'month', 'day',
  'answers', 'no', 'except', 'baguaCard', 'baguaTopics', 'baguaYears', 'baguaWindow', 'baguaKin',
  'baguaStudyUntil', 'baguaMode',
  'monthGrid',
];

/** options 每个键的短说明：点名体系 + 取值范围；完整口径（为什么/边界）在 help 里 */
const OPTION_HINTS = {
  lines: '仅 liuyao：自下而上 6 个爻值（6/7/8/9），省略则随机摇卦',
  task: '仅 zeri：要挑的事项（嫁娶/开业/入宅/出行等）',
  startDate: '仅 zeri：起算日 YYYY-MM-DD，省略由宿主补今天',
  days: '仅 zeri：往后考察天数 1–60，默认 30',
  candidates: '仅 zeri：2–12 个候选日并排比较（YYYY-MM-DD 数组）',
  shengXiao: '仅 zeri：当事人属相，用于排除冲煞日',
  lunarYear: '仅 convert 的 lunar2solar：农历年份',
  lunarMonth: '仅 convert 的 lunar2solar：农历月份 1–12',
  lunarDay: '仅 convert 的 lunar2solar：农历日 1–30',
  isLeapMonth: '仅 convert 的 lunar2solar：该农历月是否闰月',
  num1: '仅 xiaoliuren 报数起课：第一个数 1–99',
  num2: '仅 xiaoliuren 报数起课：第二个数 1–99',
  num3: '仅 xiaoliuren 报数起课：第三个数 1–99',
  juMethod: '仅 qimen：取局流派 chaibu / chaoshen / zhirun',
  lateZiHourMode: '仅 qimen：晚子时归 same-day 或 next-day',
  partner2: '仅 hepan：第三方出生信息，给出即多回 triple 三对分数',
  chart: '仅 hepan：底层用 bazi 还是 ziwei 盘，默认 bazi',
  rectifyHours: '仅 bazi rectify：候选时辰列表 0–23，省略用十二时辰',
  upper: '仅 meihua 数字起卦：定上卦的数，与 lower 成对',
  lower: '仅 meihua 数字起卦：定下卦的数',
  changing: '仅 meihua 数字起卦：手动指定动爻 1–6',
  count: '仅 tarot：牌数 1 / 3 / 5，默认 3；给了 spread 时以 spread 为准',
  spread: '仅 tarot：牌阵 one/three/five/celtic(10)/either(5)/relation(7)/timeflow(3)',
  leapMonth: '仅 ziwei：闰月口径 split / next / prev',
  leapAsNext: '仅 ziwei：旧写法，true 等同 leapMonth=next',
  school: '仅 ziwei：流派框 deepseek（默认，全书派亮度）/ tongxing（旧通行表亮度）/ zhongzhou（中州派）。一次设满十六项，细开关可单独覆盖',
  brightnessSchool: '仅 ziwei：十四主星亮度流派 default/QS/XD1/ZZ/XD2',
  gengYearSihua: '仅 ziwei：庚干四化变体，默认 GYWYT',
  tianmaSchool: '仅 ziwei：天马安法 year-branch / month-branch',
  tiankongSchool: '仅 ziwei：天空安法 off / normal / shun-jia-shi',
  jiekongSchool: '仅 ziwei：截空旬空安法 off / double / single / zhanyan',
  kuiyueSchool: '仅 ziwei：天魁天钺安法 qs1 / qs2 / zhong-yiming',
  tianshiTianshang: '仅 ziwei：天伤天使安法 normal / zhongzhou',
  changshengSchool: '仅 ziwei：长生十二神起点流派',
  lateZishi: '仅 ziwei：晚子时口径 current-day / next-day',
  shenzhuSchool: '仅 ziwei：身主安法 common / verse',
  mingzhuSchool: '仅 ziwei：命主取法 soul-branch 按命宫地支（默认）/ year-branch 按生年年支（中州派）',
  zuoyaoSchool: '仅 ziwei：杂曜取盘 minimal / full',
  liunianSihua: '仅 ziwei：流年四化取干 year-stem 按流年天干（默认）/ life-palace-stem 按流年命宫宫干',
  sihuaVariant: '仅 ziwei：十干四化变体 default 或 廉破曲阳/贪阴阳机/阳武同阴…（整表替换）',
  jieluSchool: '仅 ziwei：截路空亡 off 照常排（默认）/ zhongzhou 整组不排（截空、副截、旬空、副旬都不出）',
  suipoSchool: '仅 ziwei：岁前十二神 off 照常（默认）/ zhongzhou 大耗改岁破（宫位不变只换名字）',
  action: 'fengshui：natal（默认）/ advise / xuankong 玄空；name：assess / generate',
  toAge: '仅 trend：算到几岁 10–100，默认 100',
  sitting: '仅 fengshui advise/xuankong 玄空：坐山（24 山之一）',
  facing: '仅 fengshui advise/xuankong 玄空：向山（24 山之一）',
  fortuneYear: '仅 fengshui：natal 定流年飞星年份；xuankong 定三元九运',
  period: '仅 fengshui xuankong：三元九运 1–9，优先于 fortuneYear',
  sittingOffset: '仅 fengshui xuankong：坐山偏离本山中心度数 −7.5–7.5',
  sittingDegree: '仅 fengshui xuankong：坐山罗盘度数 0–360',
  facingOffset: '仅 fengshui xuankong：向山偏离本山中心度数 −7.5–7.5',
  facingDegree: '仅 fengshui xuankong：向山罗盘度数 0–360',
  fortuneDate: '仅 fengshui xuankong：飞星日期 YYYY-MM-DD，才排月日时紫白',
  fortuneTime: '仅 fengshui xuankong：飞星时刻 HH:MM，默认 12:00',
  surname: '仅 name：姓氏，复姓整体写（如 欧阳）',
  givenName: '仅 name assess：名 1–2 个汉字',
  limit: '仅 name generate：候选个数 1–20，默认 10',
  charElements: '仅 name：未收录字的五行，如 {"琰":"火"}',
  strokeOverrides: '仅 name：逐字覆盖康熙笔画，如 {"沐":8}',
  surnameStrokes: '仅 name：按姓氏逐字覆盖康熙笔画',
  year: '仅 name：公历出生年，配合 month/day/hour',
  month: '仅 name：公历出生月 1–12',
  day: '仅 name：公历出生日 1–31',
  answers: '仅 mbti / constitution：按题目顺序的 1–5 分（mbti 24 题、体质 45 题），跳过传 null',
  no: '仅 guanyin：指定签号 1–100；省略则随机摇一签',
  except: '仅 guanyin：上一签的签号，重摇时避开它，免得连着摇回同一支',
  baguaCard: '仅 bazi：off/lite/full，默认 off',
  baguaTopics: '仅 bazi：议题 key',
  baguaYears: `仅 bazi：auto/past/YYYY-YYYY（≤${BAGUA_YEARS_MAX} 年）`,
  baguaWindow: '仅 bazi：应期月窗口 1–3',
  baguaKin: '仅 bazi：六亲 1–2 位',
  baguaStudyUntil: '仅 bazi：最后一年在学（如 2015），按它切学业/在职轨',
  baguaMode: '仅 bazi：auto/study/work，强制轨',
  monthGrid: '仅 almanac：true 时在结果附当月月历概览（monthGrid），供面板月视图；默认不附',
};

const BIRTH_KEYS = ['datetime', 'gender', 'address', 'geocode', 'longitude', 'trueSolar', 'lateZi', 'dst', 'asOf', 'shadow'];
const READ_KEYS = ['withInterpret', 'detail', 'ask', 'question', 'direction', 'shadow', 'asOf'];

/** 每个体系实际会读的参数：help 按这张表展开，避免「有这个键但该体系不看」 */
const SYSTEM_PARAMS = {
  bazi: [...BIRTH_KEYS, 'hourUnknown', 'verifyPast', 'rectify', 'events', 'rectifyHours', 'cross', 'diff', 'trace', 'baguaCard', 'baguaTopics', 'baguaYears', 'baguaWindow', 'baguaKin', 'baguaStudyUntil', 'baguaMode', ...READ_KEYS],
  ziwei: [...BIRTH_KEYS, 'leapMonth', 'leapAsNext', 'school', 'brightnessSchool', 'gengYearSihua', 'tianmaSchool', 'tiankongSchool', 'jiekongSchool', 'kuiyueSchool', 'tianshiTianshang', 'changshengSchool', 'lateZishi', 'shenzhuSchool', 'mingzhuSchool', 'zuoyaoSchool', 'liunianSihua', 'sihuaVariant', 'jieluSchool', 'suipoSchool', 'cross', 'diff', 'trace', ...READ_KEYS],
  liuyao: ['datetime', 'lines', 'seed', 'dst', 'trace', ...READ_KEYS],
  tarot: ['spread', 'count', 'seed', ...READ_KEYS],
  meihua: ['datetime', 'mode', 'upper', 'lower', 'changing', 'dst', ...READ_KEYS],
  daliuren: ['datetime', 'dst', 'trace', ...READ_KEYS],
  hepan: [...BIRTH_KEYS, 'partner', 'partner2', 'chart', 'leapMonth', 'ask'],
  qimen: ['datetime', 'juMethod', 'lateZiHourMode', 'dst', 'trace', ...READ_KEYS],
  almanac: ['datetime', 'shadow', 'monthGrid'],
  zeri: ['task', 'startDate', 'days', 'candidates', 'shengXiao', 'datetime', 'shadow'],
  chenggu: ['datetime', 'hour', 'lateZi', 'dst', 'gender', 'shadow'],
  xiaoliuren: ['datetime', 'date', 'hour', 'mode', 'num1', 'num2', 'num3', 'lateZi', 'dst', 'question', 'shadow'],
  qian: ['datetime', 'shadow'],
  guanyin: ['no', 'seed', 'except', 'question', 'shadow'],
  star: ['datetime', 'address', 'longitude', 'latitude', 'shadow'],
  mbti: ['answers', 'shadow'],
  constitution: ['answers', 'shadow'],
  wuyunliuqi: ['datetime', 'dst', 'shadow'],
  taiyi: ['datetime', 'dst', 'shadow'],
  trend: ['datetime', 'gender', 'address', 'geocode', 'longitude', 'trueSolar', 'lateZi', 'dst', 'hourUnknown', 'toAge', 'asOf', 'shadow', 'ask'],
  fengshui: ['action', 'datetime', 'gender', 'sitting', 'facing', 'fortuneYear', 'period', 'sittingOffset', 'sittingDegree', 'facingOffset', 'facingDegree', 'fortuneDate', 'fortuneTime', 'dst', 'shadow'],
  name: ['action', 'datetime', 'surname', 'givenName', 'limit', 'style', 'fixed', 'nameLength', 'charElements', 'strokeOverrides', 'surnameStrokes', 'year', 'month', 'day', 'hour', 'minute', 'gender', 'address', 'geocode', 'longitude', 'trueSolar', 'dst', 'shadow'],
  convert: ['mode', 'datetime', 'lunarYear', 'lunarMonth', 'lunarDay', 'isLeapMonth', 'shadow'],
};

const SYSTEM_REQUIRED = {
  bazi: 'datetime、gender',
  ziwei: 'datetime、gender',
  liuyao: '无（不传 lines 则随机摇卦）',
  tarot: '无（问题可选）',
  meihua: 'time 模式 datetime；number 模式 upper + lower',
  daliuren: 'datetime',
  hepan: 'datetime、gender，以及 partner{datetime, gender}',
  qimen: 'datetime',
  almanac: 'datetime（省略补今天）',
  zeri: 'task',
  chenggu: 'datetime（可只给日期 + hour）',
  xiaoliuren: 'time 模式 datetime/date+hour；number 模式 num1–num3',
  qian: '无（省略补今天）',
  guanyin: '无（随机摇签；可给 no 1–100 指定签号、seed 复现）',
  star: '无（省略补今天）；要月亮星座带出生时刻，要上升星座再加出生地或 longitude + latitude',
  mbti: '无（先不带 answers 拿题）',
  constitution: '无（先不带 answers 拿 45 道题）',
  wuyunliuqi: '无（省略则用今天；要算别的年份就传那年的日期）',
  taiyi: '无（省略则用今天；年家按积年推局，给哪一年的日期就算哪一年）',
  trend: 'datetime、gender',
  fengshui: 'natal 要 datetime + gender；advise/xuankong 要 sitting 或 facing',
  name: 'assess 要 surname + givenName；generate 要生辰（datetime 或 year/month/day）',
  convert: 'solar2lunar 要 datetime；lunar2solar 要 lunarYear/Month/Day',
};

const PARAM_KEY_SET = new Set([...CORE_KEYS, ...OPTION_KEYS]);

function pickParams(all, keys) {
  const out = {};
  for (const k of keys) if (all[k]) out[k] = all[k];
  return out;
}

function buildProperties(all) {
  const core = pickParams(all, CORE_KEYS);
  const options = {};
  for (const k of OPTION_KEYS) {
    const spec = all[k];
    if (!spec) continue;
    options[k] = { ...spec, description: OPTION_HINTS[k] || spec.description };
  }
  core.options = {
    type: 'object',
    description: '体系专属参数：只放当前 system 用得到的键（如 ziwei 的 brightnessSchool、fengshui 的 sitting、name 的 surname）。键名与取值用 metaphysics_help 查；与顶层同名时以顶层为准。',
    properties: options,
  };
  return core;
}

/** options 摊平到顶层：引擎与句柄只认扁平参数，旧调用（直接平铺）继续有效 */
function flattenOptions(raw, all, bad) {
  const { options, ...rest } = raw;
  // MCP 客户端常把「没有 options」写成 null；null 与 undefined 同义，都是没给。
  if (options === undefined || options === null) return rest;
  if (!options || typeof options !== 'object' || Array.isArray(options)) {
    throw bad('options 必须是对象，例如 options: { brightnessSchool: "QS" }');
  }
  // hasOwn 而不是 in：'constructor' / 'toString' / '__proto__' 都在原型链上，
  // 用 in 判断会让这些键混过「未知参数」检查，静默落进参数里。
  const unknown = Object.keys(options).filter((k) => !hasOwn(all, k));
  if (unknown.length) {
    throw bad(`options 里有未知参数：${unknown.join('、')}；可用键见 metaphysics_help`);
  }
  return { ...options, ...rest };
}

const hasOwn = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);

/**
 * 参数整形：模型常把 true 写成 "true"、把 9 写成 "9"。
 * 按 schema 声明的类型统一归一，非法值当场报 E_INPUT：
 * 以前字符串布尔被 bool() 当 false（以为开了其实没开），字符串数字在引擎里
 * 报「运必须是 1–9 的整数，收到 9」——数字明明合法，错得让人无从下手。
 */
function normalizeArgs(raw, all, bad) {
  const normalize = (spec, value, key) => {
    if (value === undefined || value === null) return value;
    const types = Array.isArray(spec.type) ? spec.type : [spec.type];
    if (types.includes('boolean')) {
      if (typeof value === 'boolean') return value;
      if (value === 1 || value === 0) return value === 1;
      if (typeof value === 'string') {
        const s = value.trim().toLowerCase();
        if (!s) return undefined;
        if (s === 'true' || s === '1') return true;
        if (s === 'false' || s === '0') return false;
      }
      throw bad(`${key} 要是布尔值 true / false，收到「${String(value).slice(0, 24)}」`);
    }
    // schema 里的 enum 以前只写给模型看、不做校验：direction:"love"（少了 s）会被引擎
    // 静默当成 general，gender:"女" 在六爻里静默按 male 出用神。枚举是契约的一部分，
    // 写错就该在入口报出来，而不是换一张「看着正常」的盘。
    if (types.includes('string') && Array.isArray(spec.enum) && typeof value === 'string') {
      const s = value.trim();
      if (!s) return undefined;
      if (!spec.enum.includes(s)) {
        throw bad(`${key} 只能是 ${spec.enum.join(' / ')}，收到「${s.slice(0, 24)}」`);
      }
      return s;
    }
    if (types.includes('integer') || types.includes('number')) {
      const integer = types.includes('integer');
      if (typeof value === 'string') {
        const s = value.trim();
        if (!s) return undefined;
        if (!/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(s)) {
          throw bad(`${key} 要是${integer ? '整数' : '数字'}，收到「${s.slice(0, 24)}」`);
        }
        value = Number(s);
      }
      if (typeof value !== 'number' || !Number.isFinite(value)) {
        throw bad(`${key} 要是${integer ? '整数' : '有限数字'}，收到「${String(value).slice(0, 24)}」`);
      }
      if (integer && !Number.isInteger(value)) throw bad(`${key} 要是整数，收到「${value}」`);
      return value;
    }
    if (types.includes('array') && Array.isArray(value) && spec.items) {
      return value.map((item) => normalize(spec.items, item, `${key}[]`));
    }
    if (types.includes('object') && value && typeof value === 'object' && !Array.isArray(value) && spec.properties) {
      const out = { ...value };
      for (const [k, child] of Object.entries(spec.properties)) {
        if (out[k] !== undefined) out[k] = normalize(child, out[k], `${key}.${k}`);
      }
      return out;
    }
    return value;
  };
  const out = { ...raw };
  for (const [key, spec] of Object.entries(all)) {
    // 经度有专门的尺（normalizeLongitudes）：十进制串它自己会转，非十进制报 E_RANGE。
    // 这里先按「数字」拦下会把那条更准确的报错盖成泛泛的「要是数字」。
    if (key === 'longitude') continue;
    if (out[key] !== undefined) out[key] = normalize(spec, out[key], key);
  }
  return out;
}

function paramDoc(key, spec) {
  const type = Array.isArray(spec.type) ? spec.type.join('|') : spec.type;
  const values = spec.enum ? `，取值 ${spec.enum.join(' / ')}` : '';
  return `- ${key}（${type}${values}）：${spec.description}`;
}

// 描述里放不下的用法要点。工具描述每轮都进上下文，所以只留「什么时候用、别做什么」；
// 这些「怎么填、有哪些档」改成按需查——模型不确定时会调 help，不查也答得下去。
const USAGE_LINES = [
  '## 触发词（用户这么说就是本工具）',
  '- 求签：今日福签 / 抽个签 / 求签；观音灵签 / 观音签',
  '- 运气：五运六气 / 运气盘——五运六气（wuyunliuqi）给一个日期即算中运与司天在泉',
  '- 其余：算命 / 排盘 / 算八字 / 看四柱 / 排紫微盘 / 起卦 / 摇一卦 / 抽塔罗 / 看运势 / 合盘 / 看黄历 / 挑日子 / 称骨 / 小六壬 / 十六型人格 / MBTI / 中医体质 / 太乙 / 风水 / 起名 / 公农历',
  '',
  '## 体系与必填',
  '- bazi / ziwei：公历 datetime + gender（八字带大运交运时刻，精确到日/时辰）。ziwei 另有 brightnessSchool 等口径开关。',
  '- hepan：双方 datetime + gender，第二个放 partner{datetime, gender}；chart 可选 bazi / ziwei。',
  '- liuyao：给 lines（自下而上 6 个 6/7/8/9）或省略随机起卦；给 datetime 就按月建、日辰算用神旺衰。',
  '- meihua：time 模式给 datetime；number 模式给 upper / lower（可加 changing 1–6）。',
  '- tarot：spread（one / three / five / celtic / either / relation / timeflow），count 1/3/5。',
  '- qian = 每日福签（一天一签）；guanyin = 观音灵签（100 支，可 no=1–100 指定、seed 复现、except 避开上一签）。',
  '- star 星座、mbti 十六型人格、constitution 中医体质：mbti / constitution 先不带 answers 调一次拿题（24 题 / 45 题，1–5 分），再把分数按顺序传回。',
  '- wuyunliuqi / taiyi：给一个日期即可（省略用今天）；运气年按大寒分界，年家按积年推局。',
  '- almanac / zeri / chenggu / xiaoliuren / fengshui / name / convert：见 metaphysics_help({ system }) 的键表。',
  '',
  '## 解读与档位',
  '- withInterpret: true 才产出「解析」段（八字 / 紫微 / 六爻 / 梅花 / 大六壬 / 奇门 / 塔罗 七个体系）；detail 三档 brief（默认）/ lean / full；direction 七项 general / wealth / career / love / health / study / travel。',
  '- 追问同一张盘用 handle + ask，或 handle + 新参数（系统会自动差出改了什么）。',
  '',
  '## 复现与对拍',
  '- seed（tarot / liuyao / guanyin）、asOf（紫微 / 八字 / 塔罗）钉住随机与时间口径；shadow: true 返回影子盘 ID 供回放；trace: true 给推导链。',
  '- cross: true 同一生辰再排另一套盘交叉验证；diff: true 换口径排一次只列差异；verifyPast / rectify + events 做生时校正。',
  '- 八字可加卦象取象卡：baguaCard off / lite / full（默认 off，只取象不改判）。',
].join('\n');

function helpText(all, args) {
  const key = typeof args.key === 'string' ? args.key.trim() : '';
  if (key) {
    const spec = hasOwn(all, key) ? all[key] : null;
    if (!spec) return `没有参数「${key}」。可用参数：${Object.keys(all).join('、')}`;
    return paramDoc(key, spec);
  }
  const system = typeof args.system === 'string' ? args.system.trim() : '';
  if (system) {
    if (!SYSTEM_ENUM.includes(system)) return `未知体系「${system}」。可选：${SYSTEM_ENUM.join('、')}`;
    const keys = [...new Set(SYSTEM_PARAMS[system])];
    return [
      `# ${system} 参数`,
      `必填：${SYSTEM_REQUIRED[system]}`,
      `可用键：${keys.join('、')}`,
      '',
      ...keys.map((k) => paramDoc(k, all[k])),
    ].join('\n');
  }
  return [
    '# metaphysics_chart 用法',
    ...USAGE_LINES.split('\n'),
    '',
    '# 参数索引',
    `顶层通用参数：${CORE_KEYS.join('、')}`,
    '体系专属参数放进 options；各体系可用键：',
    ...SYSTEM_ENUM.map((s) => `- ${s}：${[...new Set(SYSTEM_PARAMS[s])].join('、')}`),
    '',
    '查单个参数全文：metaphysics_help({ key: "参数名" })；查某体系：metaphysics_help({ system: "ziwei" })',
  ].join('\n');
}

/**
 * 引文库检索（metaphysics_quote）。
 *
 * 为什么单独做工具而不是预注入：全库 497 条 · 71 部，整本塞进上下文没人读得完，
 * 而「哪本书这么说的」只在需要出处时才有用。按需检索，一次几条，看完就扔。
 *
 * 引文库本体（engine/citations-fuwen.js，含原文与白话）在宿主侧是纯数据，
 * 用动态 import 挂进去：只在真调用时载入，不用它的人（绝大多数）不付这份内存。
 */
/**
 * 对话里的「命理问题先排盘」入口。
 *
 * 光有工具不够——工具描述只在工具清单里，模型凭记忆回答时也不会去看它。
 * 注册一个运行时 skill，名字与一句话会随 skill 目录进每一轮的上下文，模型看到
 * 「问命理先调 metaphysics_chart」才知道该动手，而不是背一套通书回答。
 *
 * 只放路由与调用顺序，不塞知识：知识在引擎与引文库里，塞进提示就是两套口径。
 */
const SKILL_DEF = {
  name: 'metaphysics-chart',
  description: '命理问题（八字/紫微/六爻/梅花/塔罗/风水/择日/抽签等）：先调 metaphysics_chart 排盘，再按盘面回答；不要凭记忆推算四柱、星曜或卦象。',
  // 载入时 validateDefinition 要求 source 是字符串（目录里的摘要用不到它，真读内容时才校验）
  source: 'metaphysics-plugin',
  content: [
    '# 命理问题怎么答',
    '',
    '1. 先排盘：`metaphysics_chart`（system 选体系，datetime 用公历本地时间，gender 必填，有出生地就给 address）。',
    '2. 再回答：按返回的盘面说，不要自己推四柱、安星、起卦。返回里没有的东西就说没有。',
    '3. 追问同一张盘：把返回的 handle 带回去，不要重排（重排会得到另一张盘）。',
    '4. 用户一句话改参数（换年份、改性别、换体系）：用 revise 传原话，不要自己拆参数。',
    '5. 问「凭什么这么说」：`metaphysics_quote` 查原文，返回含书名、卷章、原文与链接。',
    '6. 问参数含义：`metaphysics_help`，不要猜键名。',
    '7. 时辰不确定：hourUnknown: true 只排三柱，并说明时柱缺失。',
    '',
    '语气按 detail 档位：brief 给结论与人话，full 才给推导。盘面是参考，不是判决。',
  ].join('\n'),
};

function quoteDefinition() {
  return {
    name: 'metaphysics_quote',
    description: '在命理古法引文库（497 条 · 71 部：子平真诠、滴天髓、三命通会、紫微斗数全书、穷通宝鉴、卜筮正宗等）里检索原文：给关键词或书名，返回原文、白话与出处（书名·卷章·链接）。用来给出处、答「这句话哪来的」，不排盘。要看有哪些书就先传 works: true。',
    parameters: {
      type: 'object',
      properties: {
        query: { type: 'string', description: '关键词或原句片段，如「用神」「七杀无制」「空亡」；空格分隔多个词按任一命中计分。' },
        book: { type: 'string', description: '限定书名或 id，如 子平真诠 / 滴天髓 / ziping；书名要写全称或能唯一命中的片段。' },
        limit: { type: 'number', description: '返回条数，1–20，默认 5。' },
        works: { type: 'boolean', description: '只列书目与各自条数，不做检索。' },
      },
    },
    output: {
      schema: { type: 'object' },
      render: (_args, value) => [{ type: 'text', text: String((value && value.text) || '') }],
    },
    async execute(args) {
      return { text: await quoteText(args || {}) };
    },
  };
}

/** 引文库检索的文本面：命中计数在前，每条给原文、白话、出处 */
async function quoteText(args) {
  const { allLibraryCitations } = await import('./engine/citations-fuwen.js');
  const all = allLibraryCitations();
  const books = new Map();
  for (const c of all) books.set(c.bookName || c.book, (books.get(c.bookName || c.book) || 0) + 1);

  if (args.works === true) {
    const list = [...books.entries()].sort((a, b) => b[1] - a[1]);
    return ['# 引文库书目', `共 ${all.length} 条，${list.length} 部：`, ''
      , ...list.map(([name, n]) => `- ${name}（${n} 条）`)].join('\n');
  }

  const query = typeof args.query === 'string' ? args.query.trim() : '';
  const book = typeof args.book === 'string' ? args.book.trim() : '';
  const caps = Math.min(20, Math.max(1, Math.round(Number(args.limit) || 5)));
  if (!query) return '给一个关键词（query）再查；只想看有哪些书就传 works: true。';

  const tokens = query.split(/\s+/).filter(Boolean);
  const hay = (v) => String(v || '');
  // 书名按「全称片段」匹配；id 必须全等——`ziping` 是 `zipingzuoping` 的前缀，
  // 用 includes 会把《御定子平》一起捞进来（实测踩过）。
  const inBook = (c) => !book || hay(c.bookName).includes(book) || hay(c.book) === book;

  const hits = [];
  for (const c of all) {
    if (!inBook(c)) continue;
    let score = 0;
    for (const t of tokens) {
      if (hay(c.quote).includes(t)) score += 3;
      if (hay(c.plain).includes(t)) score += 2;
      if (hay(c.chapter).includes(t)) score += 1;
      if (hay(c.scene).includes(t)) score += 1;
      if (hay(c.bookName).includes(t)) score += 1;
      if ((c.tags || []).some((g) => hay(g).includes(t))) score += 1;
    }
    if (score > 0) hits.push({ c, score });
  }
  hits.sort((a, b) => b.score - a.score || String(a.c.id).localeCompare(String(b.c.id)));

  if (!hits.length) {
    return `没有命中「${query}」${book ? `（限《${book}》）` : ''}。换个说法，或传 works: true 看有哪些书。`;
  }
  const shown = hits.slice(0, caps);
  const out = [`命中 ${hits.length} 条（库内 ${all.length} 条 · ${books.size} 部），列前 ${shown.length} 条：`];
  for (const { c } of shown) {
    out.push('');
    out.push(`## 《${c.bookName || c.book}》${c.bookAuthor ? ` ${c.bookAuthor}` : ''} · ${c.chapter || ''}`.trim());
    out.push(`原文：${c.quote || '（缺原文）'}`);
    if (c.plain) out.push(`白话：${c.plain}`);
    if (c.url) out.push(`出处：${c.url}`);
  }
  if (hits.length > shown.length) out.push('', `还有 ${hits.length - shown.length} 条没列；换更具体的关键词或调大 limit。`);
  return out.join('\n');
}

function helpDefinition(all) {
  return {
    name: 'metaphysics_help',
    description: '查 metaphysics_chart 的参数说明：省略参数给体系索引；system 给该体系的必填项与参数全解；key 给单个参数全文。只在不确定键名或取值时调用，排盘本身不需要它。',
    parameters: {
      type: 'object',
      properties: {
        system: { type: 'string', enum: SYSTEM_ENUM, description: '要查的体系，如 ziwei / fengshui / name；省略则返回全部体系的键索引。' },
        key: { type: 'string', description: '要查的参数名，如 brightnessSchool、sitting、action；给出时优先于 system。' },
      },
    },
    output: {
      schema: { type: 'object' },
      render: (_args, value) => [{ type: 'text', text: String((value && value.text) || '') }],
    },
    async execute(args) {
      return { text: helpText(all, args || {}) };
    },
  };
}

export function apply(ctx) {
  const bad = (message) => {
    const e = new Error(message);
    e.code = 'E_INPUT';
    return e;
  };

  /**
   * 地址解析缓存：同一次会话里反复排盘（尤其是合盘两侧）不必重复请求。
   * 只缓存联网结果；离线查表本身是常数级开销。
   */
  const GEO_TTL_MS = 6 * 60 * 60 * 1000;
  const geoCache = createLru({ max: 200, ttlMs: GEO_TTL_MS, name: 'geo' });
  async function geocodeCached(address, opts) {
    const key = `${String(address).trim()}|${opts.online ? 'online' : 'offline'}`;
    const hit = geoCache.get(key);
    if (hit !== undefined) return hit;
    const value = await geocodeAddress(address, opts);
    // 联网失败不写缓存：否则会连着 6 小时把「解析失败」当成答案，网络恢复也翻不了身
    if (value && !value.onlineFailed) geoCache.set(key, value);
    return value;
  }

  /** 工具主体的实际流程：参数整形 → 地址解析（默认离线） → 排盘 */
  async function run(rawArgs) {
    if (!rawArgs || typeof rawArgs !== 'object' || Array.isArray(rawArgs)) throw bad('参数必须是对象');
    // 渐进披露写法先摊平：后面的句柄合并、地址解析与体系校验都只认扁平参数
    const args = flattenOptions(rawArgs, ALL_PARAMS, bad);
    if (args.geocode !== undefined && args.geocode !== 'offline' && args.geocode !== 'online') {
      throw bad(`geocode 只能是 offline / online，收到「${args.geocode}」`);
    }
    // 句柄先并回完整参数：后面的地址解析、日期补全与口径对照都按同一份参数走，
    // 否则追问时只带 handle 会漏掉出生地（真太阳时）与 system 判断
    let next;
    try {
      next = { ...resolveHandle(args) };
    } catch (e) {
      throw e && e.code ? e : bad(`handle 无法使用：${String((e && e.message) || e)}`);
    }
    if (typeof next.system !== 'string' || !next.system.trim()) {
      throw bad('需要 system（或带 system 的 handle）：例如 { system: "bazi", datetime: "1990-05-12T14:30", gender: "male" }');
    }
    // 一句话改参：先落到参数上，后面的地址解析、日期补全才按改后的体系走；
    // 改了什么同时留给对外回显（compute 里也会再算一遍，结果相同，这里以宿主这份为准）
    let revision = null;
    let revisionChangedAddress = false;
    if (typeof next.revise === 'string' && next.revise.trim()) {
      const rev = parseRevision(next.revise);
      const before = { ...next };
      revisionChangedAddress = typeof rev.patch.address === 'string';
      next = pruneForeignKeys({ ...next, ...rev.patch }, ownedKeys(args, rev.patch));
      revision = {
        text: rev.text,
        applied: rev.labels.map((l) => {
          const from = before[l.key] === undefined ? null : before[l.key];
          return { ...l, from, fromDisplay: displayValue(l.key, from) };
        }),
        ignored: rev.ignored,
      };
    }
    // 句柄与一句话改参都可能带来 "true"/"9" 这类字符串写法：归一后再做体系校验与排盘
    next = normalizeArgs(next, ALL_PARAMS, bad);
    if (next.shadow === true && !next.shadowVersion) next.shadowVersion = PKG_VERSION;
    // hour / date / minute 只有会读它们的体系放行：其它体系收了也不看，用户以为改的是时刻，
    // 实际仍按 datetime（或 00:00）排。宁可直接报错，也不静默排成另一张盘。
    // name 例外——它除 datetime 外还支持「年/月/日(+时/分)」分开给生辰（engine/index.js 的 name 分支真读）。
    const HOUR_SYSTEMS = new Set(['chenggu', 'xiaoliuren', 'name']);
    if (next.hour !== undefined && next.hour !== null && !HOUR_SYSTEMS.has(next.system)) {
      throw bad(`hour 仅用于 chenggu / xiaoliuren / name；${next.system} 请把时刻写进 datetime，例如 1990-05-12T14:30`);
    }
    if (next.minute !== undefined && next.minute !== null && next.system !== 'name') {
      throw bad(`minute 仅用于 name（配合 year / month / day）；${next.system} 请把时刻写进 datetime，例如 1990-05-12T14:30`);
    }
    if (next.date !== undefined && next.date !== null && next.system !== 'xiaoliuren') {
      throw bad(`date 仅用于 xiaoliuren 时间起课；${next.system} 请用 datetime`);
    }
    // 自由文本长度上限：这些串会整段进句柄（handle 是参数的 base64url），
    // 不设限就等于允许一次调用把结果撑到几百 KB——摘要、句柄、影子盘四处都要重抄一遍。
    const MAX_LEN = { address: 80, question: 300, revise: 200, ask: 200, surname: 16, givenName: 16 };
    for (const [k, lim] of Object.entries(MAX_LEN)) {
      if (typeof next[k] === 'string' && next[k].length > lim) {
        throw bad(`${k} 最长 ${lim} 个字符（收到 ${next[k].length} 个）；写要点即可，例如「成都」「今年是否适合换工作」`);
      }
    }
    for (const who of ['partner', 'partner2']) {
      const p = next[who];
      if (p && typeof p === 'object' && typeof p.address === 'string' && p.address.length > MAX_LEN.address) {
        throw bad(`${who}.address 最长 ${MAX_LEN.address} 个字符（收到 ${p.address.length} 个）`);
      }
    }
    // 经度先按引擎那把尺归一（"87.6" → 87.6；非十进制 / 超范围当场报错）：
    // 下面的 resolveGeo 只认 typeof === 'number'，不归一时数字串形式的显式经度会被联网结果顶掉，
    // 用户明明写了喀什 87.6，盘却按解析出的 121.5 排。
    try {
      next = normalizeLongitudes(next);
    } catch (e) {
      throw e && e.code ? e : bad(`经度无法使用：${String((e && e.message) || e)}`);
    }
    // 默认离线：内置表覆盖到地级市，足够真太阳时用；联网是把出生地原文发给第三方，必须显式开启
    const wantsOnline = next.geocode === 'online';
    const resolveGeo = async (person) => {
      if (!wantsOnline) return; // 离线：引擎自己会查内置表
      if (typeof person.address !== 'string' || !person.address.trim()) return;
      if (typeof person.longitude === 'number') return;
      try {
        const geo = await geocodeCached(person.address, { online: true });
        if (geo && typeof geo.lon === 'number') {
          person.longitude = geo.lon;
          // 标出来源：下一轮换了地址/一句话改参时，派生经度要丢掉重解析，
          // 否则新地址被旧经度顶掉，盘不变、不联网、也不提示。
          person.longitudeFromGeo = true;
          person.geo = geo;
        }
      } catch (e) {
        // 联网失败不影响排盘，退回内置表
      }
    };
    // 句柄里带着上一轮的经度（可能是联网派生的）。本次显式给了新地址，或一句话改了出生地，
    // 就先把派生经度清掉，让 resolveGeo 按新地址重新解析；用户亲手给的 longitude 不动。
    const dropGeo = (person) => {
      if (!person) return person;
      const out = { ...person };
      delete out.longitude;
      delete out.geo;
      delete out.longitudeFromGeo;
      return out;
    };
    const hadHandle = typeof args.handle === 'string' && args.handle.trim() !== '';
    if (hadHandle) {
      // 换了地址却没另给经度：句柄里的旧经度（可能是联网派生的）必须让位，否则盘不变。
      if ((typeof args.address === 'string' || revisionChangedAddress) && args.longitude === undefined) next = dropGeo(next);
      if (args.partner && typeof args.partner === 'object' && args.partner.longitude === undefined
        && typeof args.partner.address === 'string') next.partner = dropGeo(next.partner);
      if (args.partner2 && typeof args.partner2 === 'object' && args.partner2.longitude === undefined
        && typeof args.partner2.address === 'string') next.partner2 = dropGeo(next.partner2);
    }
    // fengshui 不在名单里：玄空/八宅只看 year/month/day/gender 与坐向，
    // 经度对盘面毫无影响，把出生地发给第三方就是纯外泄。
    if (next.system === 'bazi' || next.system === 'ziwei' || next.system === 'hepan'
      || next.system === 'trend' || next.system === 'name') {
      await resolveGeo(next);
    }
    if (next.system === 'hepan' && next.partner && typeof next.partner === 'object') {
      next.partner = { ...next.partner }; // 不改调用方传进来的对象
      await resolveGeo(next.partner);
    }
    // 第三方也按出生地修正：只给主方与对方解析，三方盘里的第三人就永远用离线表，
    // 与另外两人的口径不一致。
    if (next.system === 'hepan' && next.partner2 && typeof next.partner2 === 'object') {
      next.partner2 = { ...next.partner2 };
      await resolveGeo(next.partner2);
    }
    // 宿主有时钟：日期类体系缺日期时补「今天」，免得模型自己猜日期；
    // 择日与此刻起课同理——补上后仍会把实际采用的日期写进结果，可回溯。
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
    const DATE_ONLY = { almanac: 1, qian: 1, star: 1, wuyunliuqi: 1, taiyi: 1 };
    if (next.system === 'convert' && next.mode !== 'lunar2solar' && !next.datetime) next.datetime = today;
    if (DATE_ONLY[next.system] && !next.datetime) next.datetime = today;
    if (next.system === 'zeri' && !next.startDate) next.startDate = today;
    // 小六壬只在「没给报数」时补此刻：以前不看 num1–3，报数起课会被补上一个钟点，
    // 随后模式判成 time，三个数静默作废（返回一张按当下时辰掐的盘）。
    const castNums = ['num1', 'num2', 'num3'].some((k) => next[k] !== undefined && next[k] !== null && next[k] !== '');
    if (next.system === 'xiaoliuren' && next.mode !== 'number' && !castNums && !next.datetime && !next.date) {
      next.datetime = `${today}T${pad(now.getHours())}:${pad(now.getMinutes())}`;
    }
    // 风水 natal 的流年飞星默认看今年；玄空由 period / fortuneYear 自定，不补默认年份，
    // 否则缺省会悄悄把「默认九运」变成「按今年定运」。
    if (next.system === 'fengshui' && (next.action === undefined || next.action === 'natal')
      && next.fortuneYear === undefined) {
      next.fortuneYear = now.getFullYear();
    }
    // 工具面默认给 brief：模型九成只要结论，全文里一半以上是长论述与「规则·出处」。
    // 引擎/面板的缺省仍是 full（UI 要完整解析）；模型追问依据时显式传 detail:"full"。
    if (next.withInterpret === true && (next.detail === undefined || next.detail === null || next.detail === '')) {
      next.detail = 'brief';
    }
    if (Array.isArray(next.baguaTopics)) {
      const badT = next.baguaTopics.filter((k) => !TOPIC_KEYS.includes(k));
      if (badT.length) {
        throw bad(`baguaTopics[] 只能是 ${TOPIC_KEYS.join(' / ')}，收到「${String(badT[0]).slice(0, 24)}」`);
      }
    }
    // 六亲（B3-G4）：只收 1–2 位、且必须在 KIN_STAR 里；超 2 或非法一律 E_INPUT，不静默截断
    if (next.baguaKin !== undefined && next.baguaKin !== null) {
      if (!Array.isArray(next.baguaKin)) {
        throw bad('baguaKin 只接受数组（1–2 位六亲 key）');
      }
      const kinKeys = Object.keys(KIN_STAR);
      const badK = next.baguaKin.filter((k) => !kinKeys.includes(String(k)));
      if (badK.length) {
        throw bad(`baguaKin[] 只能是 ${kinKeys.join(' / ')}，收到「${String(badK[0]).slice(0, 24)}」`);
      }
      if (next.baguaKin.length < 1 || next.baguaKin.length > 2) {
        throw bad(`baguaKin 只能取 1–2 位（收到 ${next.baguaKin.length} 位）`);
      }
    }
    // 学业/在职锚点（v18）：给了就按它切轨，不靠年龄猜
    if (next.baguaStudyUntil !== undefined && next.baguaStudyUntil !== null) {
      const y = Number(next.baguaStudyUntil);
      if (!Number.isInteger(y) || y < 1900 || y > 2100) {
        throw bad(`baguaStudyUntil 只接受四位年份（如 2015），收到「${String(next.baguaStudyUntil).slice(0, 12)}」`);
      }
      next.baguaStudyUntil = y;
    }
    if (next.baguaMode !== undefined && next.baguaMode !== null) {
      if (!['auto', 'study', 'work'].includes(next.baguaMode)) {
        throw bad(`baguaMode 只接受 auto / study / work，收到「${String(next.baguaMode).slice(0, 12)}」`);
      }
    }
    // 卦象层其余参数同样严格校验（以前非法值静默降级：'FULL' 按 lite、乱填年份按 auto、
    // '0000-9999' 让整层悄悄消失，模型无从察觉）。空串/null 按「没给」处理，与 schema 缺省一致。
    if (next.baguaCard !== undefined && next.baguaCard !== null && next.baguaCard !== '') {
      if (!['off', 'lite', 'full'].includes(next.baguaCard)) {
        throw bad(`baguaCard 只接受 off / lite / full，收到「${String(next.baguaCard).slice(0, 12)}」`);
      }
    }
    if (next.baguaWindow !== undefined && next.baguaWindow !== null && next.baguaWindow !== '') {
      const w = Number(next.baguaWindow);
      if (!Number.isInteger(w) || w < 1 || w > 3) {
        throw bad(`baguaWindow 只接受 1 / 2 / 3 的整数（应期月窗口），收到「${String(next.baguaWindow).slice(0, 12)}」`);
      }
      next.baguaWindow = w;
    }
    if (next.baguaYears !== undefined && next.baguaYears !== null && next.baguaYears !== '') {
      const y = String(next.baguaYears).trim();
      const m = /^(\d{4})-(\d{4})$/.exec(y);
      if (y !== 'auto' && y !== 'past' && !m) {
        throw bad(`baguaYears 只接受 auto / past / YYYY-YYYY（如 2020-2030），收到「${String(next.baguaYears).slice(0, 12)}」`);
      }
      if (m) {
        const a = Number(m[1]);
        const b = Number(m[2]);
        if (b < a) throw bad(`baguaYears 起止倒置：收到「${y}」，应写作 ${m[2]}-${m[1]}`);
        if (a < MIN_YEAR || b > MAX_YEAR) throw bad(`baguaYears 超出可计算范围（${MIN_YEAR}–${MAX_YEAR}）：收到「${y}」`);
        if (b - a + 1 > BAGUA_YEARS_MAX) {
          throw bad(`baguaYears 一次最多 ${BAGUA_YEARS_MAX} 年（收到 ${b - a + 1} 年）：请分段，如 ${a}-${a + BAGUA_YEARS_MAX - 1}`);
        }
      }
      next.baguaYears = y;
    }
    const out = compute(next);
    if (revision) out.revision = revision;
    // 显式要求时才做口径对照：每次要额外排 2–3 张盘，默认不付这笔开销
    if (next.diff === true) {
      const cmp = caliberCompare(next);
      if (cmp.switches.length) out.caliber = cmp;
    }
    // 卦象层（默认 off）：Host 侧装配后挂到结果上；引擎只负责排版与渲染。
    // 词表与装配器都是 Host-only，浏览器分块里没有它们。
    if (next.system === 'bazi' && next.baguaCard && next.baguaCard !== 'off') {
      try {
        const payload = buildBaguaCards(out, {
          level: next.baguaCard === 'full' ? 'full' : 'lite',
          topics: Array.isArray(next.baguaTopics) ? next.baguaTopics : [],
          kin: Array.isArray(next.baguaKin) ? next.baguaKin : [],
        });
        if (payload) {
          payload.dayunSections = buildDayunSections(out);
          payload.years = buildYears(out, next, {
            years: next.baguaYears === undefined ? 'auto' : next.baguaYears,
            window: next.baguaWindow === undefined ? 2 : next.baguaWindow,
            level: next.baguaCard === 'full' ? 'full' : 'lite',
            topics: Array.isArray(next.baguaTopics) ? next.baguaTopics : [],
            nowYear: now.getFullYear(),
          });
          // B2：画像与筛查（出身/学历/童年）——只读既有判定，判据写死在 bagua-profile
          payload.origin = buildOrigin(out);
          payload.education = buildEducation(out);
          payload.childhood = screenChildhood(out, { natalArgs: next });
          // v10：事业线（当前／过去／未来各年在进/守/退与关键关系），边界写在 note 里
          payload.events = buildEvents(out, next, {
            from: payload.years.from,
            to: payload.years.to,
            ...(Number.isInteger(next.baguaStudyUntil) ? { studyUntil: next.baguaStudyUntil } : {}),
            ...(next.baguaMode ? { mode: next.baguaMode } : {}),
          });
          payload.careerLine = buildCareerLine(out, {
            natalArgs: next,
            from: payload.years.from,
            to: payload.years.to,
            nowYear: now.getFullYear(),
          });
          out.bagua = payload;
          if (out.interpret) {
            out.interpret = interpret(out, {
              question: typeof next.question === 'string' ? next.question : '',
              direction: typeof next.direction === 'string' ? next.direction : 'general',
            });
          }
          const layer = baguaTraceLayer(payload);
          if (layer) {
            out.trace = Array.isArray(out.trace) ? [...out.trace, layer] : [layer];
            out.traceText = traceMarkdown(out.trace, { system: out.system });
          }
        }
      } catch (e) {
        out.baguaError = String((e && e.message) || e);
      }
    }
    return out;
  }

  // 88 个参数的单一来源：顶层/options 只是它的两种视图，help 也读这一份。
  // 新增参数只改这里与 CORE_KEYS/OPTION_KEYS/OPTION_HINTS，别在两个地方各写一份。
  const ALL_PARAMS = {
        handle: {
          type: 'string',
          description:
            '排盘句柄（mc1.xxx.yyy）：带到下一次调用即可只给增量参数，不必重报出生信息；截断或改字报 E_HANDLE。',
        },
        revise: {
          type: 'string',
          description:
            '一句话改参：把用户原话放这里（如「女命」「换成紫微看 2030 年事业」），引擎翻译成参数补丁并在 revision 回报；识别不到不猜。',
        },
        system: {
          type: 'string',
          enum: SYSTEM_ENUM,
          description: 'bazi = 四柱八字；ziwei = 紫微斗数；liuyao = 六爻；tarot = 塔罗；meihua = 梅花；daliuren = 大六壬；hepan = 合盘（需 partner）；qimen = 奇门遁甲；almanac = 黄历；zeri = 择日；chenggu = 称骨；xiaoliuren = 小六壬；qian = 每日福签；guanyin = 观音灵签；star = 星座；mbti = 十六型人格；constitution = 中医体质；wuyunliuqi = 五运六气；taiyi = 太乙神数；trend = 人生 K 线；fengshui = 风水（八宅/飞星/门主灶/玄空下卦）；name = 起名；convert = 公农历互转。',
        },
        datetime: {
          type: 'string',
          description:
            '公历本地时间，如 1990-05-12T14:30。bazi / ziwei 必填；almanac / star 只需日期；日期类体系省略时补今天。',
        },
        date: {
          type: 'string',
          description: '仅 xiaoliuren 时间起课：日期 YYYY-MM-DD（与 hour 成对）。',
        },
        hour: {
          type: 'integer',
          description: '时辰小时 0–23：chenggu 补时辰、xiaoliuren 时间起课、name 生辰。',
        },
        minute: {
          type: 'integer',
          description: '分钟 0–59，仅 name 配合 year/month/day 用。',
        },
        dst: {
          type: 'boolean',
          description: '是否校正 1986–1991 夏令时，默认 true。',
        },
        gender: {
          type: 'string',
          enum: ['male', 'female'],
          description: '性别 male / female，bazi / ziwei / hepan 必填。',
        },
        address: {
          type: 'string',
          description:
            '出生地（省/市即可），用于真太阳时；与 longitude 同时给出时以后者为准。',
        },
        geocode: {
          type: 'string',
          enum: ['offline', 'online'],
          description:
            '地址解析：offline（默认，内置表）/ online（发第三方 Nominatim，仅明确要求区县时）。',
        },
        longitude: {
          type: 'number',
          description:
            '出生地经度（东经为正），如乌鲁木齐 87.6、北京 116.4。',
        },
        latitude: {
          type: 'number',
          description:
            '出生地纬度（北纬为正），如池州 30.66、北京 39.9。只用于 star 的上升星座与十二宫：与 longitude 一起给即可，不必再填 address。',
        },
        lateZi: {
          type: 'boolean',
          description:
            '23:00 后是否算次日；多数体系默认 true，qimen 默认 false。',
        },
        trueSolar: {
          type: 'boolean',
          description: '是否启用真太阳时，默认 true；无经度时退回平太阳时。',
        },
        lines: {
          type: 'array',
          items: { type: 'number' },
          description:
            '六爻，自下而上六个值：6 老阴(动)、7 少阳、8 少阴、9 老阳(动)。省略则随机摇卦。',
        },
        question: {
          type: 'string',
          description: '所问之事：liuyao / tarot / meihua 用于取象，withInterpret 时写进解析。',
        },
        task: {
          type: 'string',
          enum: ['嫁娶', '订婚', '领证', '提亲', '收送聘金', '满月酒', '开业', '交易', '投资', '签订合同', '签约', '纳财', '入宅', '搬家', '搬家入宅', '动土', '装修', '装修建造', '安葬', '出行', '旅行', '赴任', '访亲友', '祭祀', '求医', '入学', '试车买车'],
          description: '仅 zeri 使用：要挑的事项。',
        },
        startDate: {
          type: 'string',
          description: '仅 zeri 使用：起算日（公历 YYYY-MM-DD）。省略则由宿主补今天；给了 candidates 时不需要。',
        },
        days: {
          type: 'number',
          description: '仅 zeri 使用：往后考察天数，1–60，默认 30；给了 candidates 时忽略。',
        },
        candidates: {
          type: 'array',
          items: { type: 'string' },
          description: '仅 zeri 使用：候选日比较（2–12 个真实公历日期，如 ["2026-12-01","2026-12-08"]）。给了就只比这几天，结果多一个 compare（这一组最优、同分者、分差）与逐日并排；不替代 startDate 扫区间。',
        },
        shengXiao: {
          type: 'string',
          enum: ['鼠', '牛', '虎', '兔', '龙', '蛇', '马', '羊', '猴', '鸡', '狗', '猪'],
          description: '仅 zeri 使用：当事人属相，用于排除冲煞日（不给则不排除）。',
        },
        mode: {
          type: 'string',
          enum: ['solar2lunar', 'lunar2solar', 'time', 'number'],
          description:
            '取值按体系：convert solar2lunar/lunar2solar；meihua、xiaoliuren 取 time/number（给 upper/lower 或 num1–3 即按数字，只给 datetime 即按时间；两组同给报 E_INPUT）。',
        },
        lunarYear: { type: 'integer', description: '仅 convert 的 lunar2solar：农历年份，如 2026。' },
        lunarMonth: { type: 'integer', description: '仅 convert 的 lunar2solar：农历月份 1–12。' },
        lunarDay: { type: 'integer', description: '仅 convert 的 lunar2solar：农历日 1–30（小月无三十）。' },
        isLeapMonth: { type: 'boolean', description: '仅 convert 的 lunar2solar：该月是否为闰月。' },
        num1: { type: 'number', description: '仅 xiaoliuren 报数模式：第一个数（1–99）。' },
        num2: { type: 'number', description: '仅 xiaoliuren 报数模式：第二个数（1–99）。' },
        num3: { type: 'number', description: '仅 xiaoliuren 报数模式：第三个数（1–99）。' },
        direction: {
          type: 'string',
          enum: ['general', 'wealth', 'career', 'love', 'health', 'study', 'travel'],
          description: '询问方向（配合 withInterpret）：general / wealth / career / love / health / study / travel。',
        },
        cross: {
          type: 'boolean',
          description: 'bazi / ziwei：为同一出生信息再排另一套盘，返回交叉验证，不合并数值。',
        },
        hourUnknown: {
          type: 'boolean',
          description: '出生时刻未知（bazi / trend）：只排三柱并标注；ziwei / hepan 直接阻断。',
        },
        diff: {
          type: 'boolean',
          description: '口径对照（bazi / ziwei / qimen）：按另一档口径再排一次，只列差异不改盘。',
        },
        shadow: {
          type: 'boolean',
          description: '影子盘：结果附短 ID，同参数同 ID，用于回放/对拍。',
        },
        monthGrid: {
          type: 'boolean',
          description: '黄历（almanac）专用：true 时在结果附当月月历概览（monthGrid），供面板月视图；默认不附。',
        },
        trace: {
          type: 'boolean',
          description: '推导链（liuyao / bazi / ziwei / qimen / daliuren）：返回每层规则与中间值，另给 traceText。',
        },
        verifyPast: {
          type: 'number',
          description: '验前事（bazi）：传年数，返回过去 N 年流年信号行。',
        },
        rectify: {
          type: 'boolean',
          description: '生时校正（bazi）：配合 events 给候选时辰排序。',
        },
        events: {
          type: 'array',
          description: '生时校正用的过去事件：年份 + 类别。',
          items: {
            type: 'object',
            properties: {
              year: { type: 'integer', description: '事件发生的公历年份，如 2019' },
              kind: { type: 'string', enum: ['career', 'wealth', 'love', 'move', 'health', 'other'], description: '事件类别' },
            },
            required: ['year'],
          },
        },
        ask: {
          type: 'string',
          description: '追问：围绕已算好的盘回答某年/某方面，只取盘面字段。',
        },
        withInterpret: {
          type: 'boolean',
          description: '是否附带解析与详解，默认 false；追问依据时再开。仅八字/紫微/六爻/梅花/大六壬/奇门/塔罗产出解析；合盘、人生 K 线、起名与速查类不产这一段。',
        },
        detail: {
          type: 'string',
          enum: ['brief', 'lean', 'full'],
          description: '解析档位（仅 withInterpret）：brief＝结论+说人话+一页读懂+短分节（默认）/ lean＝加名词解释与全表行 / full＝全论述与原文；三档都带能力边界与免责声明。',
        },
        asOf: {
          type: 'string',
          description: '基准时刻（如 2026-10-22T16:00）：紫微定流月日时，八字定流年起点，塔罗记抽牌时刻。',
        },
        seed: {
          type: 'number',
          description: '随机种子（tarot / liuyao / guanyin）：同 seed 可复现。',
        },
        juMethod: {
          type: 'string',
          enum: ['chaibu', 'chaoshen', 'zhirun'],
          description: '奇门取局流派：chaibu 拆补（默认）、chaoshen 超神接气、zhirun 置闰。仅 qimen 使用。',
        },
        lateZiHourMode: {
          type: 'string',
          enum: ['same-day', 'next-day'],
          description: '奇门晚子时（23:00–24:00）归当日还是次日，默认 same-day。仅 qimen 使用。',
        },
        partner: {
          type: 'object',
          description: '合盘对方：datetime + gender 必填，address 可选。仅 hepan 使用。',
          properties: {
            datetime: { type: 'string', description: '对方公历本地时间，如 1998-05-20T10:30' },
            gender: { type: 'string', enum: ['male', 'female'], description: '对方性别（决定对方大运/大限顺逆）' },
            address: { type: 'string', description: '对方出生地（省/市即可）' },
            trueSolar: { type: 'boolean', description: '对方是否启用真太阳时' },
          },
          required: ['datetime', 'gender'],
        },
        partner2: {
          type: 'object',
          description: '三方合盘（可选）：第三个人的出生信息，字段与 partner 相同。给了就多回 triple——你×对方、你×第三方、对方×第三方三对分数并列，不合成「三人总分」。仅 hepan 使用；null 与省略等价，不要传 null。',
          properties: {
            datetime: { type: 'string', description: '第三方公历本地时间，如 1988-09-09T08:00' },
            gender: { type: 'string', enum: ['male', 'female'], description: '第三方性别' },
            address: { type: 'string', description: '第三方出生地（省/市即可）' },
            trueSolar: { type: 'boolean', description: '第三方是否启用真太阳时' },
          },
          required: ['datetime', 'gender'],
        },
        chart: {
          type: 'string',
          enum: ['bazi', 'ziwei'],
          description: '仅 hepan 使用：合盘底层用哪套盘（bazi 四柱合参 / ziwei 紫微合盘），默认 bazi。',
        },
        rectifyHours: {
          type: 'array',
          items: { type: 'integer', minimum: 0, maximum: 23 },
          description: '仅八字 rectify 使用：只在这些时辰（0–23）里候选；省略则用全部十二时辰。用于已知大致时段时缩小范围。',
        },
        upper: { type: 'number', description: '梅花数字起卦：第一个数（定上卦），与 lower 成对。' },
        lower: { type: 'number', description: '梅花数字起卦：第二个数（定下卦）。' },
        changing: { type: 'number', description: '梅花数字起卦：可手动指定动爻（1-6）；省略则按两数之和取。' },
        count: {
          type: 'number',
          enum: [1, 3, 5],
          description: '塔罗张数：1 单张指引、3 过去现在未来、5 五张局势。默认 3。给了 spread 时以 spread 为准。',
        },
        spread: {
          type: 'string',
          enum: ['one', 'three', 'five', 'celtic', 'either', 'relation', 'timeflow'],
          description: '塔罗牌阵：one 单张｜three 过去现在未来｜five 五张｜celtic 凯尔特十字｜either 二选一｜relation 关系阵｜timeflow 时间流。不给则按 count。',
        },
        leapMonth: {
          type: 'string',
          enum: ['split', 'next', 'prev'],
          description: '紫微斗数：闰月口径。split（默认，按日切分：1–15 归本月、16 起归次月，主流排盘口径）、next（整月归次月）、prev（整月归本月）。',
        },
        leapAsNext: {
          type: 'boolean',
          description: '紫微斗数：旧写法，true 等同 leapMonth: next。',
        },
        school: {
          type: 'string',
          enum: ['deepseek', 'tongxing', 'zhongzhou'],
          description: '紫微斗数：流派框，一次设满全部流派开关。deepseek＝本仓现行口径（亮度用全书派表，与 iztro 168 格逐格相同）；tongxing＝亮度换回旧通行表（六位对称倾向，与别家常见观感一致）；zhongzhou＝中州派（命主按年支、天马按月支、天使天伤中州、截空不排、大耗改岁破）。单项开关仍可覆盖。',
        },
        brightnessSchool: {
          type: 'string',
          enum: ['default', 'QS', 'TX', 'XD1', 'ZZ', 'XD2'],
          description: '紫微斗数：星曜亮度流派。default 与 QS 同为全书派七档表（default 是本仓默认，QS 是同一张表的具名档）；TX 为旧通行表（六位对称倾向）；XD1 现代派七档；ZZ/XD2 五档。只影响十四主星的庙旺得利平不陷。',
        },
        gengYearSihua: {
          type: 'string',
          enum: ['GYWYT', 'GYWTY', 'GYWFT', 'GYWFX', 'GYWTX'],
          description: '紫微斗数：庚干四化变体，默认 GYWYT（阳武阴同）。仅作用于生年四化。',
        },
        tianmaSchool: {
          type: 'string',
          enum: ['year-branch', 'month-branch'],
          description: '紫微斗数：天马安法。year-branch（默认）按年支三合，month-branch 改按生月三合。',
        },
        tiankongSchool: {
          type: 'string',
          enum: ['off', 'normal', 'shun-jia-shi'],
          description: '紫微斗数：天空安法。off（默认不排）、normal（年支顺行一位）、shun-jia-shi（年支加生时）。',
        },
        jiekongSchool: {
          type: 'string',
          enum: ['off', 'double', 'single', 'zhanyan'],
          description: '紫微斗数：截空/旬空安法。off（默认不排）、single 单星、double 正副双星、zhanyan 占验派；非 off 时同时排旬空、副旬。',
        },
        kuiyueSchool: {
          type: 'string',
          enum: ['qs1', 'qs2', 'zhong-yiming'],
          description: '紫微斗数：天魁天钺安法，默认 qs1（全书理解一），差异集中在庚辛壬癸年。',
        },
        tianshiTianshang: {
          type: 'string',
          enum: ['normal', 'zhongzhou'],
          description: '紫微斗数：天伤天使安法。normal（默认，天伤交友、天使疾厄）、zhongzhou（阴男阳女互换）。',
        },
        changshengSchool: {
          type: 'string',
          enum: ['yin-yang-shun-ni', 'shui-tu', 'huo-tu'],
          description: '紫微斗数：长生十二神起点流派。默认 yin-yang-shun-ni；huo-tu 把土五局起点从申改寅；shui-tu 与默认同。',
        },
        lateZishi: {
          type: 'string',
          enum: ['current-day', 'next-day', 'all-current', 'day-cur-time-next'],
          description: '紫微斗数：晚子时口径。current-day（默认，23:00 后仍按当日）、next-day（起盘日顺延次日）；另两个别名保留为兼容值。',
        },
        shenzhuSchool: {
          type: 'string',
          enum: ['common', 'verse'],
          description: '紫微斗数：身主安法（只影响子/午年生人）。common（默认，通行表）子午皆火星；verse 按安身主诀「子午安身铃火宿」逐字取子铃星、午火星。',
        },
        mingzhuSchool: {
          type: 'string',
          enum: ['soul-branch', 'year-branch'],
          description: '紫微斗数：命主取法。两派共用同一张十二支→命主星的表（子贪狼、丑亥巨门、寅戌禄存、卯酉文曲、辰申廉贞、巳未武曲、午破军），分歧只在拿哪个地支去查：soul-branch（默认，通行本 /《紫微斗数全书》卷二「安命主」）用命宫地支，year-branch（中州派口径）用生年年支。命主的定义是「依地支指定的一颗星」，命宫里不一定有它，换取法不改任何宫位与星曜落宫。实测命宫地支与生年年支重合的只占约 8%，两派约九成的人结果不同。',
        },
        zuoyaoSchool: {
          type: 'string',
          enum: ['minimal', 'full'],
          description: '紫微斗数：杂曜取盘。minimal（默认，通行简盘 49 颗，与旧盘和存档一致）；full 另按安星诀补入十二颗杂曜（解神、天巫、天月、阴煞、天官、天福、天厨、蜚廉、天德、年解、天才、天寿），共 61 颗。诀文属近代通行辑本并核，非《紫微斗数全书》原文。',
        },
        liunianSihua: {
          type: 'string',
          enum: ['year-stem', 'life-palace-stem'],
          description: '紫微斗数：流年四化的取干口径。year-stem（默认）用该年干支的天干，life-palace-stem 改用该年流年命宫那一宫的宫干（另一档：按流年命宫宫干取）。年干随年份走，命宫宫干由五虎遁从生年干起，两者是两张表，实测十二年会换十二次，四颗化星全变。每年回显 sihuaStem / sihuaStemFrom 说明实际用了哪一干。',
        },
        sihuaVariant: {
          type: 'string',
          enum: ['default', '廉破曲阳', '贪阴阳机', '阳武同阴', '阳武府同', '阳武府相',
            '阳武同相', '巨阳武昌', '梁紫府武', '梁紫相武', '破巨阳贪'],
          description: '紫微斗数：十干四化变体，整表替换生年、宫干自化、大限宫干、飞星与流年所查的那张表。default（默认）各干取通行表；其余取值按通行变体口诀四字命名，依禄权科忌顺序念，如 廉破曲阳 = 廉贞禄破军权文曲科太阳忌。可选：廉破曲阳（甲）、贪阴阳机（戊）、阳武同阴/阳武府同/阳武府相/阳武同相（庚）、巨阳武昌（辛）、梁紫府武/梁紫相武（壬）、破巨阳贪（癸）；乙丙丁己四干无变体。变体天干与所查该干不符时不生效，不会串表。与庚干那一项重叠时以本参数为准。',
        },
        jieluSchool: {
          type: 'string',
          enum: ['off', 'zhongzhou'],
          description: '紫微斗数：截路空亡（截空、副截、旬空、副旬这一组杂曜）取舍。off（默认，通行本）照常排；zhongzhou（中州派）整组不排——《中州派紫微斗数》体系不收截路空亡。只影响杂曜清单，不动宫盘与主星。需 jiekongSchool 非 off 才能看到差别。',
        },
        suipoSchool: {
          type: 'string',
          enum: ['off', 'zhongzhou'],
          description: '紫微斗数：岁前十二神的记名口径。off（默认，通行本）照常；zhongzhou（中州派）把「大耗」改记作「岁破」，宫位不变、只换名字。依据《中州派紫微斗数》岁前十二神以岁破代大耗。',
        },
        action: {
          type: 'string',
          enum: ['natal', 'advise', 'xuankong', 'assess', 'generate'],
          description: '子动作。fengshui：natal（默认，算八宅命卦+流年飞星，需生日与性别）、advise（算宅卦门主灶布局，需 sitting 或 facing，出生信息可选）、xuankong（玄空下卦/替卦九宫盘，需 sitting 或 facing，运由 period 或 fortuneYear 定，缺省九运并注明；兼向报 sittingOffset/degree，飞星报 fortuneDate/fortuneTime）；name：assess（默认，评估已有名字，需 surname + givenName；可带 style 给出风格参考，附生肖/三才十二项/七维评分/典籍出处）、generate（生成候选名，需生辰，可选 surname / limit / style / fixed / nameLength）。',
        },
        toAge: {
          type: 'number',
          description: '仅 trend 使用：算到几岁（10–100，默认 100）。',
        },
        sitting: { type: 'string', description: '仅 fengshui advise / xuankong：坐山（24 山之一，如 子/午/乾）。与 facing 至少给一个（玄空按坐向定山盘/向盘）。' },
        facing: { type: 'string', description: '仅 fengshui advise / xuankong：向山（24 山之一）。缺 sitting 时按对宫反推。' },
        fortuneYear: {
          type: 'number',
          description: '仅 fengshui natal / xuankong：natal 用它定流年九宫飞星（省略则按今年）；xuankong 用它定三元九运（省略按九运）。',
        },
        period: {
          type: 'number',
          description: '仅 fengshui xuankong：三元九运的运（1–9）。优先于 fortuneYear 与飞星日期；省略时按 fortuneYear 定，再缺省按九运（2024–2043）并注明。',
        },
        sittingOffset: {
          type: 'number',
          description: '仅 fengshui xuankong：坐山偏离本山中心的度数（−7.5–7.5，正数向下一山）。超过 4.5° 自动按沈氏替卦排盘。与 sittingDegree 二选一；坐向都给须一致。',
        },
        sittingDegree: {
          type: 'number',
          description: '仅 fengshui xuankong：坐山罗盘度数（0–360）。引擎换算为相对本山中心的偏移，超过 4.5° 用替卦。',
        },
        facingOffset: {
          type: 'number',
          description: '仅 fengshui xuankong：向山偏离本山中心的度数（−7.5–7.5）。给了 sittingOffset/degree 时可省略；两者都给须一致。',
        },
        facingDegree: {
          type: 'number',
          description: '仅 fengshui xuankong：向山罗盘度数（0–360）。用于反推兼向，与坐山读数须一致。',
        },
        fortuneDate: {
          type: 'string',
          description: '仅 fengshui xuankong：飞星日期 YYYY-MM-DD（公历）。给了才排月/日/时紫白；只给 fortuneYear 时只排年星。',
        },
        fortuneTime: {
          type: 'string',
          description: '仅 fengshui xuankong：飞星时刻 HH:MM（默认 12:00）；日星 23:00 后归次日。',
        },
        surname: { type: 'string', description: '仅 name 使用：姓氏，如「李」（复姓整体写，如「欧阳」）。' },
        givenName: { type: 'string', description: '仅 name assess 使用：名（1–2 个汉字）。' },
        limit: { type: 'number', description: '仅 name generate 使用：候选个数（1–20，默认 10）。' },
        style: {
          type: 'string',
          enum: ['modern', 'gentle', 'grand', 'poetic', '现代型', '温润型', '大气型', '诗意型'],
          description: '仅 name 使用：起名风格——modern/现代型（简洁清亮）、gentle/温润型（温和书卷）、grand/大气型（开阔端正）、poetic/诗意型（意象典故）。只用于候选排序与风格匹配参考，不是吉名判定。',
        },
        fixed: {
          type: 'string',
          description: '仅 name generate 使用：字辈 / 固定用字（1–2 个汉字）。给 1 字时置于双字名名首（字辈位）；给 2 字时整名固定，只计算评分。',
        },
        nameLength: {
          type: 'integer',
          enum: [1, 2],
          description: '仅 name generate 使用：名字字数，1 为单字名、2 为双字名（默认 2）。',
        },
        charElements: {
          type: 'object',
          description: '仅 name 使用：给未收录字指定五行，如 {"琰":"火"}。字库里有该字时以字库为准。',
          additionalProperties: { type: 'string', enum: ['木', '火', '土', '金', '水'] },
        },
        strokeOverrides: {
          type: 'object',
          description: '仅 name 使用：逐字覆盖康熙笔画，如 {"沐":8}。用于字库未收的字或按别派笔画计算。',
          additionalProperties: { type: 'integer', minimum: 1 },
        },
        surnameStrokes: {
          type: 'object',
          description: '仅 name 使用：按姓氏逐字覆盖康熙笔画，如 {"欧":15,"阳":17}；strokeOverrides 优先。',
          additionalProperties: { type: 'integer', minimum: 1 },
        },
        year: { type: 'integer', description: '公历出生年（仅 name 的 assess/generate，配合 month/day/hour；也可直接用 datetime）。' },
        month: { type: 'integer', description: '公历出生月 1–12（仅 name）。' },
        day: { type: 'integer', description: '公历出生日 1–31（仅 name）。' },
        answers: {
          type: 'array',
          items: { type: ['integer', 'null'] },
          description: '仅 mbti 使用：按题目顺序的 24 个分数，1（完全不像）–5（很像我）；跳过某题传 null。不给则返回问卷题目，答满 12 题即可出类型。',
        },
        no: {
          type: 'integer',
          minimum: 1,
          maximum: 100,
          description: '仅 guanyin：指定签号 1–100；省略则随机摇一签。',
        },
        except: {
          type: 'integer',
          minimum: 1,
          maximum: 100,
          description: '仅 guanyin：上一签的签号，重摇时避开它，免得连着摇回同一支。',
        },
        baguaCard: {
          type: 'string',
          enum: ['off', 'lite', 'full'],
          description: '仅 bazi：卦象层 off/lite/full，默认 off',
        },
        baguaTopics: {
          type: 'array',
          items: { type: 'string' },
          description: '仅 bazi：议题 key（origin/family/career/wealth/marriage/health/move/lawsuit/kin）',
        },
        baguaYears: {
          type: 'string',
          description: `仅 bazi：auto（中考年起）/ past（出生年起，只留最近 ${BAGUA_YEARS_MAX} 年）/ YYYY-YYYY（单次最多 ${BAGUA_YEARS_MAX} 年，更长的分段查）`,
        },
        baguaStudyUntil: {
          type: 'integer',
          description: '仅 bazi：最后一年在学，如 2015',
        },
        baguaMode: {
          type: 'string',
          enum: ['auto', 'study', 'work'],
          description: '仅 bazi：auto/study/work',
        },
        baguaWindow: {
          type: 'integer',
          enum: [1, 2, 3],
          description: '仅 bazi：应期月窗口 1–3',
        },
        baguaKin: {
          type: 'array',
          items: { type: 'string' },
          description: '仅 bazi：六亲取象 1–2 位（father/mother/sibling/spouse/child）；省略则按议题推断。',
        },
  };

  const definition = {
    name: TOOL_NAME,
    description: DESCRIPTION,
    parameters: {
      type: 'object',
      // 不写 required：只带 handle 的追问是文档主推用法，schema 层拦住会让宿主先拒绝。
      // 真正的必填校验放到 run()：system 或 handle 至少给一个。
      properties: buildProperties(ALL_PARAMS),
    },
    output: {
      schema: { type: 'object' },
      render: (_args, value) => {
        printCacheMetrics();
        return [{ type: 'text', text: renderText(value) }];
      },
    },
    async execute(args) {
      try {
        // 必须 await：直接 `return run(args)` 会让异步拒绝绕过下面的 catch
        return await run(args);
      } catch (e) {
        // 统一错误面：带错误码的入参错误直接透传文案，内部异常也带上码，避免堆栈式消息直出给模型
        const code = (e && e.code) || 'E_INTERNAL';
        const message = (e && e.message) || String(e);
        const wrapped = new Error(`[${code}] ${message}`);
        // 文案带码是给模型看的；code 字段留给调用方与测试判定，别在边界上丢掉
        wrapped.code = code;
        throw wrapped;
      }
    },
  };

  // 运行时 skill：让「对话里问命理」有个稳定入口。
  //
  // 必须用 ctx.inject 而不是直接读 ctx.skills：cordis 的服务要注入才拿得到，
  // 直接读拿到的是 undefined（第一版就是这么静默失败的）。ctx.inject 是可选注入——
  // 宿主没有 skills 服务时这段回调根本不跑，插件照常加载，不像写进 inject 会让整插件不可加载。
  // 官方插件 dsh-sandbox-local 挂 ACL 诊断 skill 用的是同一写法。
  if (typeof ctx.inject === 'function') {
    ctx.inject(['skills'], (skillsCtx) => {
      skillsCtx.effect(() => skillsCtx.skills.register(SKILL_DEF));
    });
  }

  // help 先注册、chart 后注册：工具列表里两者都在，而测试与宿主按最后一次注册取主工具。
  ctx.effect(() => ctx.tools.register(helpDefinition(ALL_PARAMS)));
  ctx.effect(() => ctx.tools.register(quoteDefinition()));
  ctx.effect(() => ctx.tools.register(definition));
}



