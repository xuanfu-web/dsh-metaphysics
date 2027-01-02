// 校验按 tab 拆包：入口懒加载、每个 client.<name>.js 可注册可执行，且分块引擎与源码一致
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { CHUNKS, CHUNK_OF_TAB, sharedTiersOf, SHARED_TIER_FILE, SHARED_TIERS } from '../tools/build-client.mjs';
import { ENTRY_GZIP_CAP } from '../tools/entry-budget.mjs';
import * as srcEngine from '../engine/index.js';
import { ok, eq } from './_harness.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const reactStub = {
  createElement: () => null,
  useState: (v) => [typeof v === 'function' ? v() : v, () => {}],
  useEffect: () => {},
  useRef: (v) => ({ current: v }),
};

const appSrc = read('src/app.js');
const tabs = [...appSrc.matchAll(/\{ k: '([a-z]+)'/g)].map((m) => m[1]);
ok('面板 tab 共 22 个（0.77.0 称骨撤独立入口并入八字；0.86 新增福签；0.87 新增灵签；0.90.2 撤掉生命数字）', tabs.length === 22, String(tabs.length));
ok('每个 tab 都映射到分块', tabs.every((t) => CHUNK_OF_TAB[t]), tabs.filter((t) => !CHUNK_OF_TAB[t]).join(','));
ok('分块文件名都是 client.<name>.js', Object.values(CHUNK_OF_TAB).every((f) => /^client\.[a-z]+\.js$/.test(f)));

// 八字结果卡里的称骨是 chart 块的产物：chart 块里的 buildChenggu 从 __mods.chenggu 解构而来，
// 模块不在栈里就解构成 undefined，而 dn() 合并时 `!== void 0` 会把它静默跳过——
// 症状是「左侧插件面板一个称骨字都不出，单页（全量引擎）却正常」。这里钉死，别再把模块摘掉。
ok('chart 块不带 chenggu（称骨走独立块按需补载）', !CHUNKS.chart.modules.includes('chenggu'), CHUNKS.chart.modules.join(','));
ok('chenggu 块自带 almanac（buildChenggu 要 hourToBranch）', CHUNKS.chenggu.modules.includes('almanac'), CHUNKS.chenggu.modules.join(','));

// 分块体积上限只认 tools/check-bundle.mjs 一处。
// 2026-11-07 之前这里另写死一条 232KB 硬线，和 CI 侧的 260KB 墙并存：bazi 涨到 231.2KB 时
// 余量只剩 0.8KB，而引文库的原文／白话全在不打包的 citations-fuwen.js，进分块的只是定位字段与文案。
// 现在把硬编码删掉，改读同一个 CAP——放宽的是预算，不是闸门，超了照样 FAIL。
const bundleTool = read('tools/check-bundle.mjs');
const capMatch = /const CHUNK_GZIP_CAP = ([0-9*\s.]+);/.exec(bundleTool);
if (!capMatch) throw new Error('check-bundle.mjs 里找不到 CHUNK_GZIP_CAP');
const CHUNK_GZIP_CAP = Function(`return (${capMatch[1]});`)();
ok('分块预算与 check-bundle 同源', Number.isFinite(CHUNK_GZIP_CAP) && !bundleTool.includes('232 * 1024'));

// 共享层先跑：宿主里也是「先 entry、再共享块、最后具体块」这个顺序。
// 一个 realm 复用到底：宿主的每个分块都在同一台「页面」里执行，
// globalThis.__MP_SHARED__ 就是那张共享表。以前这里每块都 runInNewContext，
// 等于每块换一个新页面——抽共享块之后那样测，公共模块必然全丢、还测不出真问题。
const realm = vm.createContext({ window: {}, console, setTimeout, clearTimeout, performance });
/** 在同一个 realm 里执行一个产物文件，返回它注册的 factory */
function loadBundle(file) {
  let reg = null;
  realm.window.__ModuleLoader__ = { load: (m) => { reg = m; } };
  vm.runInContext(read(file), realm, { filename: file });
  if (!reg) throw new Error(`${file} 没有注册模块`);
  return reg;
}

const sharedFiles = ['client.shared.js', 'client.shared-interpret.js'];
for (const file of sharedFiles) {
  // 共享分块是「公共栈只存一份」的实现，必须真存在、真注册、真把模块写进共享表
  ok(`${file} 已构建`, fs.existsSync(path.join(root, file)));
  if (!fs.existsSync(path.join(root, file))) continue;
  const code = read(file);
  const reg = loadBundle(file);
  eq(`${file} 注册 id`, reg.id, 'dsh-metaphysics');
  eq(`${file} 注册 chunk`, reg.chunk, file);
  const exp = reg.factory(() => reactStub);
  ok(`${file} 把模块写进共享表`, exp && exp.modules > 0, JSON.stringify(exp));
}
// 共享表挂在 globalThis 上（浏览器里就是 window；vm 里 window 只是普通对象，别拿它当 globalThis）
const sharedCount = vm.runInContext('Object.keys(globalThis.__MP_SHARED__ || {}).length', realm);
ok('共享表里登记了公共栈', sharedCount >= 30, String(sharedCount));
ok('共享层覆盖了所有「多块共用」的模块', SHARED_TIERS.core.length + SHARED_TIERS.interpret.length >= 40,
  `${SHARED_TIERS.core.length}+${SHARED_TIERS.interpret.length}`);
// 分层不能倒挂：核心层的模块不许依赖解释层的模块，否则轻体系会拿到 undefined
{
  const bad = [];
  for (const mod of SHARED_TIERS.core) {
    const src = read(`engine/${mod}.js`);
    for (const m of src.matchAll(/from\s+'\.\/([^']+)\.js'/g)) {
      if (SHARED_TIERS.interpret.includes(m[1])) bad.push(`${mod}→${m[1]}`);
    }
  }
  ok('核心层不依赖解释层', bad.length === 0, bad.join(','));
}

// 分块文件：注册名、返回 Engine、体积预算
for (const name of Object.keys(CHUNKS)) {
  const file = `client.${name}.js`;
  const full = path.join(root, file);
  ok(`${file} 已构建`, fs.existsSync(full));
  if (!fs.existsSync(full)) continue;
  const code = fs.readFileSync(full, 'utf8');
  const reg = loadBundle(file);
  eq(`${file} 注册 id`, reg.id, 'dsh-metaphysics');
  eq(`${file} 注册 chunk`, reg.chunk, file);
  const exp = reg.factory(() => reactStub);
  if (name === 'report') {
    // 报告分块是纯界面：不返回 Engine，只把 window.__MP_REPORT 挂上
    ok(`${file} 挂 __MP_REPORT.open`, exp && exp.report && typeof exp.report.open === 'function');
  } else if (name === 'overview' || name === 'prose') {
    // uiOnly 的纯数据块：不带 index（省 90KB），只把自己挂上 window.__MP_<NAME>。
    // overview 挂 buildOverview，prose 挂 proseOf / PROSE_IDS，形状不同但规矩一样。
    const payload = (exp && (exp.overview || exp.prose)) || globalThis[`__MP_${name.toUpperCase()}`];
    const wantKey = name === 'overview' ? 'buildOverview' : 'proseOf';
    ok(`${file} 挂 __MP_${name.toUpperCase()}.${wantKey}`, payload && typeof payload[wantKey] === 'function');
    ok(`${file} 不带统一入口（体积换来的）`, !code.includes('__mods.index ='));
    ok(`${file} 不依赖 require.async`, !code.includes('require.async('));
  } else {
    ok(`${file} 返回 Engine.compute`, exp && exp.Engine && typeof exp.Engine.compute === 'function');
    // 分块不再自带公共栈：它从共享表取用（这就是 0.84 省下 1.6MB 与去掉全量 diff 噪音的地方）
    ok(`${file} 改用共享表（不自建 __MP_SHARED__）`, code.includes('__MP_SHARED__'), file);
    ok(`${file} 不依赖 require.async`, !code.includes('require.async('));
  }
  const gz = zlib.gzipSync(Buffer.from(code, 'utf8')).length;
  // 旧口径（220 → 228 → 232KB）已废：那三次抬线抬的是 geo 坐标表与入参守卫，
  // 不是引文库。原文外移后分块增长只来自定位字段、卡片文案与 CHANGELOG 条目，
  // 继续用 232KB 卡着只会逼人去改闸门数字，而不是去拆真正的大家伙。
  // 真要往 COMMON 里塞大表，bundle-budget.test.mjs 的「合计在预算内」仍会拦下来。
  ok(`${file} gzip < ${Math.round(CHUNK_GZIP_CAP / 1024)}KB`, gz < CHUNK_GZIP_CAP,
    `${Math.round(gz / 1024)}KB / 上限 ${Math.round(CHUNK_GZIP_CAP / 1024)}KB`);
}

// 入口：只带界面，按 tab 取分块；切换 tab 后仍用对应分块的 Engine
const entry = read('client.js');
// 入口预算：只算界面，不含引擎。卦例库抽屉（480 条历史上限 + 四态 + 筛选 + 导出）
// 2026-11-12：新增「体质」（第 20 个体系）、「运气」（第 21 个）与「太乙」（第 22 个）之后，
// 入口从 338.4KB/102.2KB 涨到 346.9KB/104.1KB；gzip 门槛由 CI 侧统一（105KB），raw 放这里（345KB）。
// 这不是无上限：P4-2 五运六气 / P4-3 太乙再涨 5KB 以上，就该把问卷或盘面拆到分块，而不是继续抬线。
// 入口 gzip 上限只认 tools/entry-budget.mjs 一处（2026-12-29 起）：
// 2026-11-12 那次事故的教训是「CI 紧、测试松」——体积超线只会让一边红，另一边还绿；
// 当时靠从 check-bundle.mjs 源码里正则抠数来统一，本轮把数搬到 entry-budget.mjs 后直接 import。
// 松档放宽到 180KB 的理由见该文件的头部注释，结构守卫改由 test/entry-structure.test.mjs 承担。
// 356KB：0.71 的「说人话」层给入口加了约 1.3KB（22 个体系共用一段读法，不是按体系复制）。
// 2026-11-14：356 → 400KB（按字符数算，中文一字一 char）。与 gzip 门槛同一次放宽。
// 0.90.2 第三层复查：盘面图多了六爻两列卦象、塔罗牌阵、体质结论行（约 1KB 字符），400 → 404KB。
// 2026-12-09：验前事沉淀（勾选即存 / 出盘恢复 / 清空入口）在两条链各加一段界面代码，
// 进入口而不是引擎块，404 → 406KB。这是界面功能，不是引擎漏进首屏——引擎仍在分块里。
// 2026-12-11：太乙考据段折叠（details + 少量 CSS）入入口，406 → 407KB，同上界面功能。
// 2026-12-19：起名评估卡补七维分数、生肖与三才十二项，候选卡补评分与生肖徽标，407 → 410KB。
// 2026-12-30：黄历补当月月历格子（休班/节气/民俗节日上色 + hover）与时辰倾向行，410 → 412KB。
// 同前几条，都是界面渲染，引擎仍在分块里；gzip 131KB 远低于 CI 墙 180KB。
// 2026-12-30（晚）：五子功能面板卡片化，小六壬/星座/公农历专属速查卡 + 择日「看黄历月视图」联动按钮
// 入入口（panel-kit + app.js 分派），412 → 418KB。gzip 仍 132KB，首屏墙 180KB 不动。
// 2026-12-31：可视化增强（五行分量分行条形图 / 十二时辰吉凶时间带 / 择日候选评分条），
// 全部落在 panel-kit 的渲染与 CSS，引擎与分块零改动，418 → 419KB。gzip 133KB，首屏墙 180KB 不动。
// 2026-12-31 续：紫微主星分布速览图 + 长段「首句+展开」折叠，仍在 panel-kit，420 → 422KB。
// 五行条形图 / 择日评分条 / 紫微速览 / 长段折叠 / 喜忌徽标 / 时辰时间带 / 月历点击之后，
// 又加月历值日色点、吉时摘要、长段批量展开与「存结果图」长图导出，又加「双盘对比」卡与逐项对照解读，实测原始体积约 446KB；
// 2026-12-31 再把六爻 / 梅花的盘面接入同一套视觉（卦纸卡、起卦条、盘面标签栏、体用卡），全在 panel-kit 的 CSS 与标记层，
// 入口原始体积 446 → 456KB，gzip 约 145KB，仍低于 180KB 首屏硬上限；原始体积预算随之抬到 462KB，只覆盖界面层增量。
// 2026-12-31 又加紫微盘面打磨与中宫文字减负折叠（细项/图例/杂曜说明默认收起），实测约 463.5KB、gzip 约 146KB；
// 原始预算抬到 470KB 只覆盖界面层增量，首屏 gzip 180KB 硬上限不动。
// 2027-01-01：询问方向新增「自动（按问题）」（app.js 的选项与提示、panel-kit 的回显后缀），
// 属于问事层界面，不是引擎漏进首屏；原始预算 470 → 476KB，gzip 180KB 硬上限不动。
// 2027-01-01：展示层文案净化器（panel-kit 内的 SOFTEN_RULES）属于界面层，不计引擎；472 → 476KB。
const ENTRY_RAW_CAP = 476 * 1024;
const entryGz = zlib.gzipSync(Buffer.from(entry, 'utf8')).length;
ok(`client.js gzip < ${Math.round(ENTRY_GZIP_CAP / 1024)}KB（首屏不背引擎）`, entryGz < ENTRY_GZIP_CAP, `${Math.round(entryGz / 1024)}KB`);
ok('入口体积接近界面而非整套引擎', entry.length < ENTRY_RAW_CAP, `${Math.round(entry.length / 1024)}KB`);
ok('入口暴露 __mpEnsureEngine', entry.includes('__mpEnsureEngine'));

let entryReg = null;
// 入口测试单独一个 realm（它自己也有一份 window.__MP_SHARED__），
// 但块与共享块必须在**同一个** realm 里跑，才等于宿主里「一个页面加载多块」的真实情形
const sandbox = vm.createContext({
  window: { __ModuleLoader__: { load: (m) => { entryReg = m; } }, localStorage: { getItem: () => null, setItem() {} } },
  console, setTimeout,
  document: { createElement: () => ({ style: {}, setAttribute() {}, appendChild() {}, remove() {} }), head: { appendChild() {} } },
});
vm.runInContext(entry, sandbox, { filename: 'client.js' });
const requested = [];
const requireStub = (n) => { if (n === 'react') return reactStub; throw new Error(`unexpected require: ${n}`); };
requireStub.async = async (spec) => {
  requested.push(spec);
  const file = spec.replace('./', '');
  let reg = null;
  sandbox.window.__ModuleLoader__ = { load: (m) => { reg = m; } };
  vm.runInContext(read(file), sandbox, { filename: file });
  if (!reg) throw new Error(`${file} 没有注册模块`);
  return reg.factory(requireStub);
};
const surface = entryReg.factory(requireStub);
ok('入口 factory 返回 apply', typeof surface.apply === 'function');

const cases = {
  bazi: { system: 'bazi', datetime: '1990-05-12T14:30', gender: 'female', longitude: 116.4, shadow: true, trace: true, verifyPast: 6, cross: true, withInterpret: true, question: 'r', direction: 'career' },
  ziwei: { system: 'ziwei', datetime: '1990-05-12T14:30', gender: 'female', shadow: true, trace: true, cross: true, withInterpret: true },
  trend: { system: 'trend', datetime: '1990-05-12T14:30', gender: 'female' },
  hepan: { system: 'hepan', datetime: '1990-05-12T14:30', gender: 'female', partner: { datetime: '1992-08-15T10:00', gender: 'female', trueSolar: true } },
  name: { system: 'name', action: 'assess', surname: '张', givenName: '三', datetime: '1990-05-12T14:30', gender: 'female' },
  fengshui: { system: 'fengshui', action: 'natal', datetime: '1990-05-12T14:30', gender: 'female' },
  liuyao: { system: 'liuyao', lines: [9, 7, 8, 8, 7, 6], question: 'x', shadow: true, trace: true, withInterpret: true, direction: 'career' },
  meihua: { system: 'meihua', datetime: '2026-10-31T12:00', question: 'x', withInterpret: true },
  qimen: { system: 'qimen', datetime: '2026-10-31T12:00', question: 'x', trace: true, direction: 'career', withInterpret: true },
  daliuren: { system: 'daliuren', datetime: '2026-10-31T12:00', question: 'x', trace: true, withInterpret: true },
  tarot: { system: 'tarot', count: 3, question: 'x', withInterpret: true, seed: 42 },
  guanyin: { system: 'guanyin', seed: 42, question: 'x' },
  almanac: { system: 'almanac', datetime: '2026-10-31T12:00' },
  convert: { system: 'convert', mode: 'solar2lunar', datetime: '2026-10-31T12:00' },
  zeri: { system: 'zeri', startDate: '2026-10-31', task: '开业', days: 5 },
  chenggu: { system: 'chenggu', datetime: '1990-05-12T14:30', gender: 'female' },
  xiaoliuren: { system: 'xiaoliuren', mode: 'time', datetime: '2026-10-31T12:00' },
  star: { system: 'star', datetime: '1990-05-12' },
  mbti: { system: 'mbti', answers: [3, 2, 4, 1, 5, 3, 2, 4, 1, 5, 3, 2, 4, 1, 5, 3, 2, 4, 1, 5, 3, 2, 4, 1] },
};

// 黄历例外（2026-12-30）：引擎端多一层 almanac-full（lunar-javascript 同源的吉神宜趋 / 凶神宜忌 /
// 彭祖百忌），浏览器分块装不上它，compute 走 try/catch 退回 almanac 简表。
// 所以这一项改成「分块结果是源码结果的简表投影」：剥掉三个引擎端独有字段后必须逐字节相同，
// 且它们一个都不许出现在分块结果里。这不是放宽比对，是把差异写成可执行的形状。
// 节假日、民俗节日、holidayYears 是纯查表（festival-data / folk-festivals），两端都有，参与逐字节比对。
const ENHANCED_ONLY = ['jiShen', 'xiongSha', 'pengZu', 'enhanced'];
// 文案层（meta 口径、sources 来源清单、summary 简报、factHead 头卡）本来就随增强层不同，
// 不参与投影比对；它们的差异单独断言（引擎端「已收录」+ 带吉神行，分块端「未收录」+ 不带）。
const COPY_LAYER = ['meta', 'sources', 'summary', 'factHead'];
const simpleView = (r) => {
  const o = JSON.parse(JSON.stringify(r));
  for (const k of [...ENHANCED_ONLY, ...COPY_LAYER]) delete o[k];
  return o;
};
let same = 0;
const diffs = [];
let almanacSrc = null;
let almanacChunk = null;
for (const [tab, args] of Object.entries(cases)) {
  try {
    await sandbox.window.__mpEnsureEngine(tab);
    if (tab === 'almanac') {
      almanacSrc = srcEngine.compute(args);
      almanacChunk = sandbox.window.Engine.compute(args);
      if (JSON.stringify(simpleView(almanacSrc)) === JSON.stringify(simpleView(almanacChunk))) same += 1;
      else diffs.push(`${tab}（简表投影）`);
      continue;
    }
    const a = JSON.stringify(srcEngine.compute(args));
    const b = JSON.stringify(sandbox.window.Engine.compute(args));
    if (a === b) same += 1;
    else diffs.push(tab);
  } catch (e) {
    diffs.push(`${tab}:${e.message}`);
  }
}
ok('19 个体系的分块引擎与源码逐字节一致', same === 19, `一致 ${same}/19${diffs.length ? '，差异 ' + diffs.join('；') : ''}`);
ok('黄历：引擎端走增强层（enhanced=true）', almanacSrc && almanacSrc.enhanced === true);
const leaked = almanacChunk ? ENHANCED_ONLY.filter((k) => k in almanacChunk && almanacChunk[k] !== undefined) : ['未取到分块结果'];
ok('黄历：引擎端独有字段（吉神宜趋/凶神宜忌/彭祖百忌）不进浏览器分块', leaked.length === 0, leaked.join(',') || '无');
ok('黄历：节假日与民俗节日两端一致（2026-10-31 普通日，无 holiday；holidayYears 两端都有）',
  JSON.stringify(almanacSrc.holiday) === JSON.stringify(almanacChunk.holiday)
  && JSON.stringify(almanacSrc.festivals) === JSON.stringify(almanacChunk.festivals)
  && JSON.stringify(almanacSrc.holidayYears) === JSON.stringify(almanacChunk.holidayYears));
ok('黄历：两边口径文案各自写明（引擎端已收录 / 分块未收录）',
  /已收录/.test(almanacSrc.meta.scope) && /未收录/.test(almanacChunk.meta.scope),
  `${almanacChunk.meta.scope.slice(0, 18)}…`);
ok('黄历：简报只在引擎端带吉神与彭祖行',
  /^吉神宜趋：/m.test(almanacSrc.summary) && /^彭祖百忌：/m.test(almanacSrc.summary)
  && !/^吉神宜趋：/m.test(almanacChunk.summary) && !/^彭祖百忌：/m.test(almanacChunk.summary));
// 星盘块（astro）：月亮 / 上升 / 十二宫只在这一块里。
// 与 star 块的结果**有意不同**——纯日期查询走 star 块只出太阳，带时刻或地点才取 astro 块。
// 所以这里必须先 ensureEngine('astro') 再比，拿 star 块的结果去比只会得到一个假差异。
await sandbox.window.__mpEnsureEngine('astro');
const astroArgs = { system: 'star', datetime: '1990-10-23T18:00', geo: { lon: 116.41, lat: 39.9 } };
const astroSrc = srcEngine.compute(astroArgs);
ok('星盘（月亮 / 上升 / 十二宫）在 astro 分块内与源码一致',
  JSON.stringify(astroSrc) === JSON.stringify(sandbox.window.Engine.compute(astroArgs)));
ok('astro 块真的解出了上升点与月亮', !!(astroSrc.astro && astroSrc.astro.angles && astroSrc.astro.moon), JSON.stringify(Object.keys(astroSrc.astro || {})));
// 星盘只要核心层：它没有 interpret，不该为了排一张星盘去多下 179KB 的解释栈
ok('星盘块只取核心层', JSON.stringify(sharedTiersOf('astro')) === '["core"]', JSON.stringify(sharedTiersOf('astro')));
// 合盘有八字/紫微两条路径，紫微合盘也要在 hepan 分块里复算一致
await sandbox.window.__mpEnsureEngine('hepan');
const hpZiwei = { system: 'hepan', chart: 'ziwei', datetime: '1990-05-12T14:30', gender: 'female', partner: { datetime: '1992-08-15T10:00', gender: 'female', trueSolar: true } };
ok('紫微合盘在 hepan 分块内可复算', JSON.stringify(srcEngine.compute(hpZiwei)) === JSON.stringify(sandbox.window.Engine.compute(hpZiwei)));
ok('按需拉取对应分块', requested.includes('./client.chart.js') && requested.includes('./client.mbti.js'), requested.join(','));
// 共享块的两个性质是这次改动的命门：先于具体块、且只取一次。
// 顺序反了，分块 factory 里那些 `const {x} = __mods.dep` 会拿到 undefined，
// 症状是「面板能开、盘面空白」，而且只在首次冷启时出现——正是最难查的那类。
ok('共享块先于具体块取', requested.indexOf('./client.shared.js') >= 0 && requested.indexOf('./client.shared.js') < requested.indexOf('./client.chart.js'),
  requested.join(','));
ok('共享块只取一次（不是每个分块各下一次）', requested.filter((x) => x === './client.shared.js').length === 1, requested.join(','));
ok('要解释栈的分块才取解释层', requested.indexOf('./client.shared-interpret.js') >= 0 &&
  requested.indexOf('./client.shared-interpret.js') < requested.indexOf('./client.chart.js'), requested.join(','));

// 分块只声明自己真要的共享层：黄历、星盘、人格这些轻体系不该为排一张盘多下解释栈。
// 入口是压缩过的（常量名会被改），所以这里不认源码文本，只看**真实请求了哪几个文件**。
const tiersOf = (n) => sharedTiersOf(n);
ok('轻体系只要核心层', tiersOf('mbti').join(',') === 'core' && tiersOf('almanac').join(',') === 'core',
  `mbti=${tiersOf('mbti')} almanac=${tiersOf('almanac')}`);
ok('带解析的分块要两层', tiersOf('chart').join(',') === 'core,interpret' && tiersOf('tarot').join(',') === 'core,interpret',
  `chart=${tiersOf('chart')} tarot=${tiersOf('tarot')}`);
ok('共享层文件表与产物一致', Object.values(SHARED_TIER_FILE).every((f) => sharedFiles.includes(f)),
  Object.values(SHARED_TIER_FILE).join(','));
ok('每个分块都声明了共享层', Object.keys(CHUNKS).every((n) => tiersOf(n).length > 0),
  Object.keys(CHUNKS).filter((n) => !tiersOf(n).length).join(','));
// 行为验证：只开「人格」这一个轻体系时，解释栈不该被拉下来
{
  let reg2 = null;
  const solo = vm.createContext({
    window: { __ModuleLoader__: { load: (m) => { reg2 = m; } }, localStorage: { getItem: () => null, setItem() {} } },
    console, setTimeout,
    document: { createElement: () => ({ style: {}, setAttribute() {}, appendChild() {}, remove() {} }), head: { appendChild() {} } },
  });
  vm.runInContext(entry, solo, { filename: 'client.js' });
  const asked = [];
  const stub2 = (n) => { if (n === 'react') return reactStub; throw new Error(`unexpected require: ${n}`); };
  stub2.async = async (spec) => {
    asked.push(spec);
    const file = spec.replace('./', '');
    let reg = null;
    solo.window.__ModuleLoader__ = { load: (m) => { reg = m; } };
    vm.runInContext(read(file), solo, { filename: file });
    return reg.factory(stub2);
  };
  reg2.factory(stub2);
  await solo.window.__mpEnsureEngine('mbti');
  ok('只开轻体系时不下解释栈', !asked.includes('./client.shared-interpret.js'), asked.join(','));
  ok('只开轻体系时只取两个文件', asked.length === 2 && asked.includes('./client.shared.js'), asked.join(','));
}
ok('无 interpret 的分块不会抹掉 DIRECTIONS', Array.isArray(sandbox.window.Engine.DIRECTIONS) && sandbox.window.Engine.DIRECTIONS.length === 7,
  String(sandbox.window.Engine.DIRECTIONS && sandbox.window.Engine.DIRECTIONS.length));

// 命盘类四 tab 合并成一个 chart 块：四个 tab 必须都映射到同一个文件，
// 且真正只下载一次——这正是合并的目的（原来每切一个 tab 要重复下载 140KB 公共栈）。
const chartTabs = ['bazi', 'ziwei', 'hepan', 'trend'];
ok('命盘四 tab 共用一个 chart 块', chartTabs.every((t) => CHUNK_OF_TAB[t] === 'client.chart.js'),
  chartTabs.map((t) => `${t}→${CHUNK_OF_TAB[t]}`).join(' '));
for (const t of chartTabs) await sandbox.window.__mpEnsureEngine(t);
ok('四个命盘 tab 只拉取一次 chart 块', requested.filter((x) => x === './client.chart.js').length === 1,
  `实际 ${requested.filter((x) => x === './client.chart.js').length} 次：${requested.join(',')}`);

// 切回紫微分块：上一次加载的是 mbti，入口必须把紫微分块的 Engine 重新合并回来
await sandbox.window.__mpEnsureEngine('ziwei');
const z = sandbox.window.Engine.compute(cases.ziwei);
ok('切换分块后仍能排紫微', z && z.system === 'ziwei' && z.palaces && z.palaces.length === 12);
// 紫微与八字同块：切回来后不应再摇块（缓存命中）
ok('切换 tab 不重复取块', requested.filter((x) => x === './client.chart.js').length === 1, requested.join(','));
