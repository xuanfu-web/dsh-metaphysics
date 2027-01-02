// 把 engine/*.js 打进浏览器产物：入口 client.js 只带界面，引擎按 tab 拆成 client.<name>.js。
// 每个模块包在独立 IIFE 里，避免顶层同名冲突（NAYIN_NAMES / PALACE_NAMES / GENERATES 等）。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { GROUPS } from '../src/groups.mjs';
import { DIRECTIONS } from '../engine/interpret.js';
// 未发版改动清单（面板报错行要带出去，见 src/app.js 的错误边界）
import { unreleasedFromChangelog } from './unreleased.mjs';
import { stripKitCssSource } from './css-strip.mjs';
import { ENTRY_SOURCES } from './entry-budget.mjs';

const unreleasedLine = () =>
  `    window.__MP_UNRELEASED = ${unreleasedFromChangelog(path.join(root, 'CHANGELOG.md')).length};`;

const root = path.resolve(import.meta.dirname, '..');
const ORDER = ['fail', 'bool', 'diff', 'fingerprint', 'validate', 'datetime', 'lru', 'nayin', 'sanhe', 'vsop-earth', 'calendar', 'lunar', 'geo', 'random', 'dst', 'shensha', 'shensha-plain', 'report-order', 'tiaohou', 'qiongtong',
  'classics', 'structure', 'hehua', 'geju', 'bazi', 'marriage-verdict', 'marriage', 'facets', 'yijing-text', 'liuyao', 'yingqi', 'ziwei-zuoyao', 'ziwei-words', 'ziwei', 'tarot-cards', 'tarot', 'meihua', 'daliuren-classics', 'daliuren', 'hepan', 'timing', 'trend', 'fengshui', 'name-extra', 'surname-data', 'name-data', 'name-knowledge', 'name', 'ziwei-hepan', 'qimen-ganying', 'qimen', 'qimen-interpret', 'interpret-data', 'festival-data', 'folk-festivals', 'almanac', 'qian', 'guanyin-data', 'guanyin', 'star', 'moon', 'ascendant', 'astro-text', 'astro', 'mbti', 'constitution', 'chenggu', 'wuyunliuqi', 'taiyi', 'xiaoliuren', 'zeri-shensha', 'zeri', 'convert', 'ask-focus', 'interpret-plain', 'interpret-knowledge', 'liuyao-bushizhengzong', 'limits', 'guide', 'citations', 'bazi-words', 'term-dict', 'envelope', 'facts', 'interpret', 'followup', 'crosscheck', 'verify-record', 'verify', 'rectify', 'trace', 'revise', 'handle', 'bridge', 'qimen-prompt', 'event-prompt', 'plain-summary', 'headline', 'bagua-version', 'claims', 'claims-plain', 'prose-ziwei', 'prose', 'overview', 'full-read', 'full-read-ziwei', 'index'];

export const MODULE_ORDER = ORDER;

// 拆包：入口只带界面与懒加载器，各 tab 的引擎按组落到 client.<name>.js。
// 分块之间不共享代码（宿主的 chunk 协议只支持自包含分块），所以公共模块按需重复。
const COMMON = ['fail', 'bool', 'validate', 'datetime', 'diff', 'fingerprint', 'lru', 'vsop-earth', 'calendar', 'lunar', 'geo', 'dst', 'nayin', 'sanhe', 'random', 'handle', 'bridge', 'ask-focus'];
// limits 是能力边界清单，interpret 的结果里要带它，所以并进解释栈；漏了会静默变成 undefined
// guide 放三层导读：interpret 的结果要带它，所以同样并进解释栈（漏了会静默 undefined）
// facts 是事实层：interpret 的段落靠 refsFor 挂引用，漏了就整块 undefined（不是降级，是直接抛）
const INTERPRET = ['term-dict', 'envelope', 'facts', 'interpret-data', 'interpret-knowledge', 'liuyao-bushizhengzong', 'limits', 'guide', 'ask-focus', 'interpret-plain', 'citations', 'interpret'];
const ASK = ['followup'];
// 问事解读提示：liuyao/meihua/daliuren/qimen/tarot/xiaoliuren 这六个问事体系要带，命盘类不带
const EVENT_PROMPT = ['qimen-prompt', 'event-prompt'];
// 顶部人话总结：凡是要调 compute 的块都得带。漏了的块不报错，只会在结果里
// 静默留一个 briefError（分块里 plainSummary 是 undefined）——第一屏直接消失。
// headline 同理：没有 brief 的 10 个体系靠它出事实型头卡，漏了就是一张空白的顶。
const BRIEF = ['plain-summary', 'headline'];
// 八字栈：命盘类四 tab 的公共底子（紫微与合盘也是在它之上补模块，见 CHART_STACK）
// 顶部人话总结：只有八字与紫微有，所以挂在这条栈上，不塞进 INTERPRET
const BAZI_STACK = [...COMMON, 'shensha', 'tiaohou', 'qiongtong', 'structure', 'hehua', 'geju', 'bazi', 'bazi-words', 'classics', ...BRIEF, ...INTERPRET];

// 命盘类四 tab（八字 / 紫微 / 合盘 / 趋势）合并成一个 chart 块。
//
// 为什么合并：这四块原先各自背一套完整的公共栈（index 42KB + interpret 49KB +
// interpret-knowledge 22KB + plain-summary 15KB + classics 12KB ≈ 140KB gzip）。
// 用户在四个 tab 之间切换时，每切一次就重复下载一遍这 140KB——「八字 → 紫微 → 合盘」
// 一条最普通的路径累计 809KB，其中约 405KB 是重复的公共栈。
//
// 合并后实测 gzip 247KB，与原来单块 bazi 的 247KB 几乎相同：说明公共栈真的只存了一份。
// 这不是「抽共享块」——DSH 的模块系统要求分块自包含（dsh.client.external 只解析到冻结
// 静态表或独立动态包 row，而本插件只注册一个 entry id），分块之间无法互相引用。
// 在一个自包含分块内让四个 tab 共用一套栈，是唯一能真正去掉重复的路径。
const CHART_STACK = [...new Set([
  ...BAZI_STACK,
  // 八字：内嵌人生 K 线 + 可开紫微交叉验证
  // marriage：婚姻这一层（类型 / 对象起卦 / 动婚年份）只服务八字卡，挂这里不进 BAZI_STACK，
  // 免得 name 块白背一份。
  // facets：人生六面（事业/财运/学业/健康/子女/六亲）同理，只有八字卡会用到。
  'marriage', 'facets', 'trend', 'ziwei-zuoyao', 'ziwei', 'ziwei-words',
  // 全解（0.88.0）：八字与紫微的「命盘全解」数据层。只进 chart 块——它只服务这两张卡。
  // 总览（0.90 M1）**不在这里**：它带 timing + claims 共约 7KB gzip，塞进来 chart 块就顶到
  // 100KB 预算；改走 client.overview.js，导出 PDF 前按需取，full-read 拿不到时留 null。
  'claims',
  // 断语版投影（0.90 M2）与核心 claims 分开：总览只用核心校验，投影只服务 chart 的版别切换。
  // 两个都要显式列出来——模块缺席时 buildModule 会把它解构成 undefined 而不报错，
  // 表现是「切了版没有反应」，一路静默退化。
  'claims-plain',
  'full-read', 'full-read-ziwei',
  // 八字卡里嵌的称骨**不**进 chart 栈。它需要的 hourToBranch 来自 almanac 模块，
  // 而 chart 栈里没有 almanac：模块塞进 chart 块只会解构成 undefined，
  // 到运行时才炸 `M is not a function`，再被 app.js 那个 catch 吞成 chenggu=null，
  // 表现是「面板一个称骨字都不出、单页却正常」。称骨走 client.chenggu.js 按需补载，
  // 那个块自带 almanac，排八字时 ensureEngine('chenggu') 拉一次就够。
  // 紫微：可开八字交叉验证（八字已在 BAZI_STACK 里）
  // 合盘：双方可能是八字或紫微，两套引擎 + 合盘模板
  'ziwei-hepan', 'hepan',
  'crosscheck', 'verify-record', 'verify', 'rectify', 'trace', ...ASK,
])];

export const CHUNKS = {
  chart: {
    // 四个 tab 同块：一次下载后切换不再摇块（engine-lazy 按 tab 缓存分块文件）
    tabs: ['bazi', 'ziwei', 'hepan', 'trend'],
    modules: CHART_STACK,
  },
  // 精装 PDF 预览：只服务宿主面板的「存 PDF」，不进 chart（否则每次排盘都多背 ~20KB）。
  // 点按钮时才 require.async('./client.report.js')，加载后挂 window.__MP_REPORT。
  report: { tabs: [], modules: [], uiOnly: true },
  // 总览（0.90 M1）：一页静态结构盘的数据层。自带 timing（应期口径）与 claims（措辞闸），
  // 约 7KB gzip，放进入口会破「余量 ≥10KB」，放进 chart 会顶到 100KB 预算，所以单独成块，
  // 点「存 PDF」时才 require.async 取一次。块里通过 index 转出 Engine.buildOverview。
  // 长文层（八字十二版 + 紫微十版）：点开预览先取这一块，再摇 client.report.js。
  // uiOnly 块的最后一个模块就是挂 window 的那个：prose.js 导出 proseOf/PROSE_IDS，
  // 分块尾拼装的 tailUi 会写成 window.__MP_PROSE = __mods.prose，正好是 report.js 要读的名字。
  // prose-ziwei.js 排在前面，靠自身末尾那句 globalThis.__MP_PROSE_ZW 副作用留下（不被 tree-shake）。
  prose: { tabs: [], modules: ['prose-ziwei', 'prose'], uiOnly: true },
  overview: { tabs: [], modules: ['timing', 'claims', 'overview'], uiOnly: true },

  name: {
    tabs: ['name'],
    modules: [...COMMON, 'shensha', 'tiaohou', 'qiongtong', 'structure', 'hehua', 'geju', 'bazi', 'bazi-words',
      'classics', 'name-extra', 'surname-data', 'name-data', 'name-knowledge', 'name', ...BRIEF, ...ASK],
  },
  fengshui: { tabs: ['fengshui'], modules: [...COMMON, 'fengshui', ...BRIEF, ...ASK] },
  // 经文原文表只给六爻/梅花用（12KB gzip），所以挂在这一块，不进 INTERPRET 抬另外 7 块
  liuyao: { tabs: ['liuyao', 'meihua'], modules: [...COMMON, 'classics', 'yijing-text', 'liuyao', 'yingqi', 'meihua', ...INTERPRET, ...ASK, ...BRIEF, ...EVENT_PROMPT, 'trace'] },
  qimen: { tabs: ['qimen'], modules: [...COMMON, 'classics', 'qimen-ganying', 'qimen', 'qimen-interpret', ...INTERPRET, ...ASK, ...BRIEF, ...EVENT_PROMPT, 'trace'] },
  daliuren: { tabs: ['daliuren'], modules: [...COMMON, 'classics', 'daliuren-classics', 'daliuren', ...INTERPRET, ...ASK, ...BRIEF, ...EVENT_PROMPT, 'trace'] },
  // 逐张牌库只有塔罗用（16KB 原文），所以只挂在本块，不进公共栈
  tarot: { tabs: ['tarot'], modules: [...COMMON, 'classics', 'tarot-cards', 'tarot', ...INTERPRET, ...ASK, ...BRIEF, ...EVENT_PROMPT] },
  almanac: { tabs: ['almanac'], modules: [...COMMON, 'interpret-data', 'classics', 'festival-data', 'folk-festivals', 'almanac', ...BRIEF, ...ASK] },
  convert: { tabs: ['convert'], modules: [...COMMON, 'interpret-data', 'classics', 'festival-data', 'folk-festivals', 'almanac', 'convert', ...BRIEF, ...ASK] },
  zeri: { tabs: ['zeri'], modules: [...COMMON, 'interpret-data', 'classics', 'festival-data', 'folk-festivals', 'almanac', 'zeri-shensha', 'zeri', ...BRIEF, ...ASK] },
  chenggu: { tabs: ['chenggu'], modules: [...COMMON, 'interpret-data', 'classics', 'festival-data', 'folk-festivals', 'almanac', 'chenggu', ...BRIEF, ...ASK] },
  xiaoliuren: { tabs: ['xiaoliuren'], modules: [...COMMON, 'interpret-data', 'classics', 'festival-data', 'folk-festivals', 'almanac', 'xiaoliuren', ...ASK, ...BRIEF, ...EVENT_PROMPT] },
  qian: { tabs: ['qian'], modules: [...COMMON, 'classics', 'qian', ...BRIEF, ...ASK] },
  guanyin: { tabs: ['guanyin'], modules: [...COMMON, 'classics', 'guanyin-data', 'guanyin', ...BRIEF, ...ASK] },
  star: { tabs: ['star'], modules: [...COMMON, 'classics', 'star', ...BRIEF, ...ASK] },
  // 星盘（0.90.6）：月亮 / 上升 / 十二宫 / 月相。**不进** star 块——那块 cap 34KB 已用到 32.4，
  // 而月球周期项表与恒星时都只服务「给了出生时刻或出生地」的人：纯日期查太阳星座的人
  // 不该为一个从没用到的月亮多下一块。所以单独成块，由前端在需要时显式补载。
  // tabs 写的 'astro' 不是真 tab（面板上没有这个入口）：CHUNK_OF_TAB 靠它生成
  // __MP_CHUNKS__['astro']，ensureEngine('astro') 才能取到这个文件——与 chenggu 同一个手法。
  astro: { tabs: ['astro'], modules: [...COMMON, 'classics', 'star', 'moon', 'ascendant', 'astro-text', 'astro', ...BRIEF, ...ASK] },
  mbti: { tabs: ['mbti'], modules: [...COMMON, 'classics', 'mbti', ...BRIEF, ...ASK] },
  constitution: { tabs: ['constitution'], modules: [...COMMON, 'classics', 'constitution', ...BRIEF, ...ASK] },
  wuyunliuqi: { tabs: ['wuyunliuqi'], modules: [...COMMON, 'classics', 'wuyunliuqi', ...BRIEF, ...ASK] },
  taiyi: { tabs: ['taiyi'], modules: [...COMMON, 'classics', 'taiyi', ...BRIEF, ...ASK] },
};

/** tab → 分块文件名；未列出的 tab 回落到 bazi（22 个 tab 全覆盖由测试兜底） */
export const CHUNK_OF_TAB = Object.fromEntries(
  Object.entries(CHUNKS).flatMap(([name, def]) => def.tabs.map((tab) => [tab, `client.${name}.js`])),
);

/**
 * 共享分块：在 ≥2 个分块里都出现的模块，只存一份，落到 client.shared.js。
 *
 * 为什么现在能这么干（以前注释里写的是「分块之间无法互相引用」）：宿主
 * `require.async('./client.*.js')` 对文件名不设白名单——dsh-client-modules 里
 * `CLIENT_CHUNK = /^client\.[A-Za-z0-9][A-Za-z0-9._-]*\.js$/`，chunkUrl 也照这个名字拼，
 * 所以任意 package-local 分块都能取；而入口里的 `__mpEnsureEngine` 本来就是 async，
 * 可以先 await 共享块、再 await 具体块。共享块把模块写进 globalThis.__MP_SHARED__，
 * 具体块从这张表里取，于是公共栈只下载、只存一份。
 *
 * 为什么 index **不**进共享块：分块 factory 是同步的（宿主 materialize 直接调
 * `factory(...)` 取 exports），而 buildModule 把 import 降级成
 * `const {x} = (__mods.dep || {})`——引用在 factory 执行那一刻就定死了。
 * index 若定义在共享块里，它看到的体系就只有共享块加载那一刻已有的那几个，
 * 之后各块补进来的体系会永久 undefined。所以 index 仍按块各建一次，
 * 它引用的公共模块则全部来自共享表（公共模块在共享块里已就位，顺序天然正确）。
 */
const chunkModuleCount = {};
const chunksHaving = {};
for (const name of Object.keys(CHUNKS)) {
  if (CHUNKS[name].uiOnly) { chunksHaving[name] = new Set(); continue; }
  const set = new Set([...CHUNKS[name].modules, 'revise', 'handle', 'index']);
  chunksHaving[name] = set;
  for (const mod of set) chunkModuleCount[mod] = (chunkModuleCount[mod] || 0) + 1;
}
const seedShared = ORDER.filter((mod) => mod !== 'index' && (chunkModuleCount[mod] || 0) >= 2);

// 模块依赖：共享层的模块在**共享块加载那一刻**就要把依赖解构到手，所以依赖必须同层或更早的层
// （解构 `const {x} = (__mods.dep || {})` 是同步的，dep 还没进表就等于 x 永久 undefined）。
// 这里做闭包：共享模块的依赖一律拉进共享，层级取「用它的人里最早的那层」。
const depsOf = new Map();
for (const mod of ORDER) {
  const src = fs.readFileSync(path.join(root, 'engine', `${mod}.js`), 'utf8');
  depsOf.set(mod, [...src.matchAll(/from\s+'\.\/([^']+)\.js'/g)].map((m) => m[1]).filter((d) => ORDER.includes(d) && d !== 'index'));
}

// 共享块再分两层：解释栈（interpret / envelope / knowledge …）只有带 interpret 的那几块要，
// 黄历、星盘、人格这些轻体系不该为了排一张盘去多下 120KB。判定——凡是「包含它的每一块
// 都带 interpret」的模块，就归第二层；其余归第一层（核心）。
const interpretSeed = seedShared.filter((mod) =>
  Object.values(chunksHaving).every((set) => !set.has(mod) || set.has('interpret')),
);
const tierOf = {};
for (const mod of seedShared) tierOf[mod] = interpretSeed.includes(mod) ? 'interpret' : 'core';
let changed = true;
while (changed) {
  changed = false;
  for (const mod of Object.keys(tierOf)) {
    for (const dep of depsOf.get(mod) || []) {
      if (!tierOf[dep]) {
        tierOf[dep] = tierOf[mod];
        changed = true;
      } else if (tierOf[dep] === 'interpret' && tierOf[mod] === 'core') {
        // 核心层的东西依赖解释层的东西，只能把被依赖的挪到核心层（层序不能倒过来）
        tierOf[dep] = 'core';
        changed = true;
      }
    }
  }
}
export const SHARED_MODULES = ORDER.filter((mod) => tierOf[mod]);
export const SHARED_TIERS = {
  core: ORDER.filter((mod) => tierOf[mod] === 'core'),
  interpret: ORDER.filter((mod) => tierOf[mod] === 'interpret'),
};
export const SHARED_CHUNK_FILE = 'client.shared.js';
export const SHARED_TIER_FILE = { core: 'client.shared.js', interpret: 'client.shared-interpret.js' };



/** 模块名可能带连字符，作为对象 key 时要加引号 */
const modRef = (dep) => (/^[A-Za-z0-9_$]+$/.test(dep) ? `__mods.${dep}` : `__mods['${dep}']`);

/**
 * 保守的注释/空白剥离（不做重命名、不压行内代码）。
 * 只处理「整行注释」与「行内没有引号时的行尾 //」，不触碰字符串与模板字面量内容；
 * 目的是把体积降下来，同时保证任何一行都还是原来的语义。
 */
export function stripComments(code) {
  const lines = code.split(/\r\n|\r|\n/);
  const out = [];
  let inBlock = false;
  for (const raw of lines) {
    const line = raw.replace(/\s+$/, '');
    const t = line.trim();
    if (inBlock) {
      const end = t.indexOf('*/');
      if (end >= 0) { inBlock = false; const rest = t.slice(end + 2).trim(); if (rest) out.push(rest); }
      continue;
    }
    if (t === '') { out.push(''); continue; }          // 空行稍后合并
    if (t.startsWith('//')) continue;                   // 整行注释
    if (t.startsWith('/*')) {                           // 从行首开始的块注释
      const end = t.indexOf('*/');
      if (end >= 0) { const rest = t.slice(end + 2).trim(); if (rest) out.push(rest); }
      else inBlock = true;
      continue;
    }
    // 行尾注释：仅当该行不含引号时才动（'http://' 这类字符串安全）
    if (!/['"`]/.test(line)) {
      const idx = line.search(/\s\/\/\s/);
      if (idx > 0) { out.push(line.slice(0, idx)); continue; }
    }
    out.push(line);
  }
  // 连续空行压成一行
  const collapsed = [];
  for (const l of out) {
    if (l === '' && collapsed[collapsed.length - 1] === '') continue;
    collapsed.push(l);
  }
  return collapsed.join('\n');
}

/**
 * 行首缩进压缩：只在「模板字符串之外」的行做。
 * 模板字面量里的内容（HTML / CSS / 文案）一个字都不能动，所以先扫出所有模板字面量的字符区间。
 */
export function collapseIndent(code) {
  // 1) 标记模板字面量占据的区间
  const tplRanges = [];
  let i = 0;
  let start = -1;
  let mode = null; // 单/双/模板
  while (i < code.length) {
    const c = code[i];
    const d = code[i + 1];
    if (mode === null) {
      if (c === "'") { mode = "'"; i++; continue; }
      if (c === '"') { mode = '"'; i++; continue; }
      if (c === '`') { mode = '`'; start = i; i++; continue; }
      if (c === '/' && d === '/') { while (i < code.length && code[i] !== '\n') i++; continue; }
      if (c === '/' && d === '*') { i += 2; while (i < code.length && !(code[i] === '*' && code[i + 1] === '/')) i++; i += 2; continue; }
      i++; continue;
    }
    if (mode === "'" || mode === '"') {
      if (c === '\\') { i += 2; continue; }
      if (c === mode) mode = null;
      i++; continue;
    }
    // 模板内
    if (c === '\\') { i += 2; continue; }
    if (c === '`') { tplRanges.push([start, i]); mode = null; i++; continue; }
    if (c === '$' && d === '{') {
      // 模板插值里的代码不算模板内容，但简化处理：整体仍视作模板区间
      i += 2;
      let depth = 1;
      while (i < code.length && depth > 0) {
        if (code[i] === '{') depth++;
        else if (code[i] === '}') depth--;
        i++;
      }
      continue;
    }
    i++;
  }

  const inTpl = (pos) => tplRanges.some(([a, b]) => pos >= a && pos <= b);
  const lines = code.split('\n');
  let pos = 0;
  const out = lines.map((line) => {
    const lineStart = pos;
    pos += line.length + 1;
    if (!line.trim()) return '';
    if (inTpl(lineStart)) return line;          // 模板内容原样保留
    return line.replace(/^[ \t]+/, '');          // 普通代码行去掉缩进
  });
  return out.join('\n');
}

export function buildModule(name) {
  const file = path.join(root, 'engine', `${name}.js`);
  let code = fs.readFileSync(file, 'utf8');
  const exported = new Set();

  // 转出语句 `export { a, b } from './m.js'`：先降级成 import 交给下面统一处理，
  // 同时把名字登记进导出集合（否则 __mods.x 里拿不到它）。不先降级的话，
  // 兜底的 export 规则只吃掉花括号，会留下 ` from './m.js'` 变成语法错。
  code = code.replace(/^export\s*\{([^{}]*)\}\s*from\s*'\.\/([a-z-]+)\.js';?/gm, (_m, names, dep) => {
    for (const n of names.split(',').map((x) => x.trim()).filter(Boolean)) {
      exported.add(n.split(/\s+as\s+/).pop().trim());
    }
    return `import { ${names} } from './${dep}.js';`;
  });
  code = code.replace(
    /^import\s*\{([\s\S]*?)\}\s*from\s*'\.\/([a-z-]+)\.js';?/gm,
    // 缺失模块给空对象：分块只带本组用到的模块，统一入口对其它体系的引用必须能安全落空
    (_m, names, dep) => `const { ${names.split(',').map((s) => s.trim()).filter(Boolean).join(', ')} } = (${modRef(dep)} || {});`,
  );
  // 打包进 IIFE 后 export default 不合法，直接去掉（调用方统一用命名导出）
  code = code.replace(/^export\s+default\s+.*;?\s*$/gm, '');
  code = code.replace(/^export\s*\{([\s\S]*?)\};?/gm, (_m, names) => {
    for (const n of names.split(',').map((s) => s.trim()).filter(Boolean)) exported.add(n);
    return '';
  });
  code = code.replace(/^export\s+(async\s+)?(function|const|let|class)\s+([A-Za-z0-9_$]+)/gm, (_m, isAsync, kind, id) => {
    exported.add(id);
    return `${isAsync ? 'async ' : ''}${kind} ${id}`;
  });

  return `${modRef(name)} = (function () {\n${code}\nreturn { ${[...exported].join(', ')} };\n})();\n`;
}

const readSrc = (name) => fs.readFileSync(path.join(root, 'src', name), 'utf8');
const readPkg = () => JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));

// 入口读取器：只允许白名单里的界面文件进 client.js。
// 以前这条约束是「assembleEntry 恰好只写了五个 readSrc」这个实现事实，
// 谁往拼接里加一行 engine 模块就静默进包；2026-12-29 起改成显式拦截。
const ENTRY_SET = new Set(ENTRY_SOURCES);
const readEntrySrc = (name) => {
  if (!ENTRY_SET.has(name)) {
    throw new Error(`入口只能拼 ENTRY_SOURCES 白名单里的界面文件，${name} 不在其中（引擎请走 client.<name>.js 分块）`);
  }
  return name === 'panel-kit.js' ? stripKitCssSource(readSrc(name)) : readSrc(name);
};

/** 生成完整单包产物（测试与单文件页对照用，不是发出去的 client.js） */
export function assemble(tail) {
  const body = tail ?? readSrc('app.js');
  const core = readSrc('core.js');
  const kit = stripKitCssSource(readSrc('panel-kit.js'));
  // 塔罗牌面图集：正式链路随 tarot 分块；e2e 整包直接带上，免得再模拟异步取块。
  const tarotArt = readSrc('tarot-art.js');
  // 结果拼接的唯一入口：与正式入口共用同一份
  const compose = readSrc('compose.js');
  // 精装排版：宿主面板的「存 PDF」点开时按需取 client.report.js；测试用的整包直接带上，
  // 免得 e2e 还要模拟一次异步取块。
  const report = readSrc('report.js');
  const pkg = readPkg();
  return `// 由 tools/build-client.mjs 生成，请勿手改。
window.__ModuleLoader__.load({
  id: '${pkg.name}',
  version: '${pkg.version}',
  factory(require) {
    const React = (function () {
      try { return require('react'); } catch (e) { return globalThis.React; }
    })();
    if (!React) return { inject: [], apply() {} };
    const h = React.createElement;
    const __mods = {};
${ORDER.map(buildModule).join('\n')}
    const Engine = __mods.index;
    window.Engine = Engine;
    window.__MP_VER = '${pkg.version}';
    window.__MPGroups = ${JSON.stringify(GROUPS)};
${unreleasedLine()}
${core}
${kit}
${tarotArt}
${compose}
${report}
${body}
  },
});
`;
}

/** 正式入口：界面 + 懒加载器；引擎按 tab 落到 client.<name>.js */
export function assembleEntry(tail) {
  const body = tail ?? readEntrySrc('app.js');
  const core = readEntrySrc('core.js');
  const kit = readEntrySrc('panel-kit.js');
  // 结果拼接的唯一入口：与独立页（tools/build-html.mjs 的 page）共用同一份
  const compose = readEntrySrc('compose.js');
  const lazy = readEntrySrc('engine-lazy.js');
  const pkg = readPkg();
  return `// 由 tools/build-client.mjs 生成，请勿手改。
window.__ModuleLoader__.load({
  id: '${pkg.name}',
  version: '${pkg.version}',
  factory(require) {
    const React = (function () {
      try { return require('react'); } catch (e) { return globalThis.React; }
    })();
    if (!React) return { inject: [], apply() {} };
    const h = React.createElement;
    const __MP_CHUNKS__ = ${JSON.stringify(CHUNK_OF_TAB)};
    // 每个分块要哪几层共享模块（核心 / 解释栈），入口按这个顺序先取共享再摇块
    const __MP_CHUNK_TIERS__ = ${JSON.stringify(Object.fromEntries(
      Object.keys(CHUNKS).map((name) => [`client.${name}.js`, sharedTiersOf(name)]),
    ))};
    const __MP_SHARED_FILES__ = ${JSON.stringify(SHARED_TIER_FILE)};
    const __MP_DIRECTIONS__ = ${JSON.stringify(DIRECTIONS)};
    window.__MP_VER = '${pkg.version}';
    window.__MPGroups = ${JSON.stringify(GROUPS)};
${unreleasedLine()}
${lazy}
${core}
${kit}
${compose}
${body}
  },
});
`;
}

/** 分块需要哪几层共享模块：带 interpret 的那几块要解释栈，其余只要核心 */
export function sharedTiersOf(name) {
  const def = CHUNKS[name];
  if (!def) throw new Error(`未知分块：${name}`);
  const set = new Set([...def.modules, 'revise', 'handle', 'index']);
  return SHARED_TIERS.interpret.some((mod) => set.has(mod)) ? ['core', 'interpret'] : ['core'];
}

/** 共享分块：某一层公共栈只注册一次，模块写进 globalThis.__MP_SHARED__ 供各分块取用 */
export function assembleShared(tier = 'core') {
  const pkg = readPkg();
  const mods = SHARED_TIERS[tier];
  if (!mods || !mods.length) throw new Error(`未知共享层：${tier}`);
  const file = SHARED_TIER_FILE[tier];
  return `// 由 tools/build-client.mjs 生成，请勿手改。
window.__ModuleLoader__.load({
  id: '${pkg.name}',
  chunk: '${file}',
  factory(require) {
    // 两层共用一张表：核心层建表，解释层往里补
    const __mods = (globalThis.__MP_SHARED__ = globalThis.__MP_SHARED__ || {});
${mods.map(buildModule).join('\n')}
    // 各分块靠这个标记判断「这一层已经就位」，不靠猜
    (globalThis.__MP_SHARED_READY__ = globalThis.__MP_SHARED_READY__ || {})['${tier}'] = true;
    return { shared: '${tier}', modules: ${mods.length} };
  },
});
`;
}

/** 精装 PDF 预览分块：纯界面，不带引擎；点「存 PDF」才取，加载后挂 window.__MP_REPORT */
export function assembleReportChunk() {
  const pkg = readPkg();
  // 长文层（engine/prose.js + engine/prose-ziwei.js）已拆成独立的 client.prose.js（见 CHUNKS.prose）。
  // 拆的理由：两份源码约 1.1 万字中文加进来，report 块 gzip 从 41KB 涨到 60.5KB，破了 46KB 预算，
  // 而它只在「点开预览」这一个动作里用得上，没理由让每次开 PDF 都扛着。
  // 取块顺序由 app.js 保证：先 client.prose.js（挂 globalThis.__MP_PROSE），再这一块。
  return `// 由 tools/build-client.mjs 生成，请勿手改。
window.__ModuleLoader__.load({
  id: '${pkg.name}',
  chunk: 'client.report.js',
  factory() {
${readSrc('report.js')}
    return { report: window.__MP_REPORT };
  },
});
`;
}

/** 单个引擎分块：只带自家体系，公共模块从共享表取；仍注册 factory，不碰界面 */
export function assembleChunk(name) {
  const def = CHUNKS[name];
  if (!def) throw new Error(`未知分块：${name}`);
  // report 是「单文件 UI 组装」的特例；其余 uiOnly 仍走引擎分块（自包含 IIFE + 注册 factory）
  if (def.uiOnly && name === 'report') return assembleReportChunk();
  const pkg = readPkg();
  // 分块附带的界面片段：全解渲染层（window.__MP_FULL）供八字/紫微卡共用，随 chart 块一起到。
  // 不放进入口：client.js gzip 只剩 ~11KB 余量，14KB 源码的渲染层塞进去就破「余量 ≥10KB」。
  // 分块是自包含的，这里直接拼 IIFE 源码，加载完顺手把样式注入一次（已注入则跳过）。
  const ui = name === 'chart'
    ? `${readSrc('full-read-view.js')}\nif (typeof document !== 'undefined' && typeof document.getElementById === 'function' && window.__MP_FULL) window.__MP_FULL.install();\n`
    : name === 'tarot'
      ? `${readSrc('tarot-art.js')}\n`
      : '';
  // index 依赖 revise（一句话改参）与 handle（并句柄），所以带上 index 的分块必须同时带这两个。
  // uiOnly 的引擎块（overview / prose）不带 index：那会把 90KB 的 index.js 一起拖下来，
  // 而它只需要自己那几个模块；返回值给最后那个模块（prose → { prose }，overview → { overview }）
  const set = def.uiOnly
    ? new Set(def.modules)
    : new Set([...def.modules, 'revise', 'handle', 'index']);
  // 共享表里已有的模块不再重复打包（index 除外，它必须按块各建一次，见 SHARED_MODULES 注释）
  const own = ORDER.filter((m) => set.has(m) && !SHARED_MODULES.includes(m));
  if (!def.uiOnly && !own.includes('index')) throw new Error(`分块 ${name} 丢了统一入口 index`);
  // uiOnly 块把自己那份数据层挂到 window，同时也在返回值里给一份（宿主两条路都有）
  const only = def.uiOnly ? def.modules[def.modules.length - 1] : 'index';
  // uiOnly 块是拼装式的：好几个模块进同一作用域，过去只有最后一个挂到 window。
  // 其余的没人引用，esbuild 就判定整个模块无副作用、连代码一起删掉——紫微长文这样
  // 消失过一次（__MP_PROSE_ZW 恒为 undefined，页面上看着表格都在，只是字数不够）。
  // 给每个模块留一次真实读取，副作用保住，也不额外暴露全局名以外的接口。
  const uiTouch = def.uiOnly
    ? def.modules.map((m) => `    window.__MP_MOD_${m.toUpperCase().replace(/[^A-Z0-9]/g, '_')} = __mods[${JSON.stringify(m)}];\n`).join('')
    : '';
  const tailUi = def.uiOnly ? `${uiTouch}  window.__MP_${only.toUpperCase()} = __mods.${only};\n` : '';
  const ret = def.uiOnly ? `{ ${only}: __mods.${only} }` : '{ Engine: __mods.index }';
  return `// 由 tools/build-client.mjs 生成，请勿手改。
window.__ModuleLoader__.load({
  id: '${pkg.name}',
  chunk: 'client.${name}.js',
  factory(require) {
    // 共享表由 client.shared.js 建好（入口的 __mpEnsureEngine 保证先取它）；
    // 缺失时自己建一个空的，让 index 拿到的是「体系都还没到」而不是 ReferenceError
    const __mods = (globalThis.__MP_SHARED__ || (globalThis.__MP_SHARED__ = {}));
${own.map(buildModule).join('\n')}
${ui}${tailUi}    return ${ret};
  },
});
`;
}

/**
 * 产物压缩：优先 esbuild（保留 UTF-8 中文，不转 \uXXXX），
 * 未安装 esbuild 时退回保守的 stripComments，保证构建永远能出产物。
 */
export async function minifyBundle(code) {
  let esbuild;
  try {
    esbuild = await import('esbuild');
  } catch (e) {
    // 只吞「没装 esbuild」；装了却压缩失败要直接报错，不能悄悄退回大体积产物
    if (e && (e.code === 'ERR_MODULE_NOT_FOUND' || e.code === 'MODULE_NOT_FOUND')) return stripComments(code);
    throw e;
  }
  const out = await esbuild.transform(code, {
    minify: true,
    target: 'es2020',
    legalComments: 'none',
    charset: 'utf8',
  });
  return out.code;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const zlib = await import('node:zlib');
  const bytes = (s) => Buffer.byteLength(s, 'utf8');
  const raw = assembleEntry();
  const out = await minifyBundle(raw);
  fs.writeFileSync(path.join(root, 'client.js'), out, 'utf8');
  if (process.argv.includes('--debug')) fs.writeFileSync(path.join(root, 'client.debug.js'), raw, 'utf8');

  const written = new Set();
  let chunkGzip = 0;
  const lines = [];
  // 共享块先写：各分块从它的表里取公共模块
  for (const tier of Object.keys(SHARED_TIER_FILE)) {
    const file = SHARED_TIER_FILE[tier];
    const sharedOut = await minifyBundle(assembleShared(tier));
    fs.writeFileSync(path.join(root, file), sharedOut, 'utf8');
    written.add(file);
    const gz = zlib.gzipSync(Buffer.from(sharedOut, 'utf8')).length;
    chunkGzip += gz;
    lines.push(`  ${file}: ${bytes(sharedOut)} bytes / gzip ${gz}（${tier} 层 ${SHARED_TIERS[tier].length} 模块）`);
  }
  for (const name of Object.keys(CHUNKS)) {
    const chunkRaw = assembleChunk(name);
    const chunkOut = await minifyBundle(chunkRaw);
    const file = `client.${name}.js`;
    fs.writeFileSync(path.join(root, file), chunkOut, 'utf8');
    written.add(file);
    const gz = zlib.gzipSync(Buffer.from(chunkOut, 'utf8')).length;
    chunkGzip += gz;
    lines.push(`  ${file}: ${bytes(chunkOut)} bytes / gzip ${gz}`);
  }
  // 清掉改名/下线分块留下的旧文件，避免宿主按旧 URL 取到过期代码
  for (const f of fs.readdirSync(root)) {
    if (/^client\..+\.js$/.test(f) && f !== 'client.debug.js' && !written.has(f)) fs.unlinkSync(path.join(root, f));
  }
  const gzip = zlib.gzipSync(Buffer.from(out, 'utf8')).length;
  console.log(`client.js written: ${bytes(out)} bytes / gzip ${gzip} (原 ${bytes(raw)}，省 ${(100 - bytes(out) / bytes(raw) * 100).toFixed(1)}%), engine modules: ${ORDER.length}`);
  console.log(`chunks: ${written.size} 个，合计 gzip ${chunkGzip}\n${lines.join('\n')}`);
}

