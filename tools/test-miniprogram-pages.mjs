// 小程序页面逻辑冒烟：在 Node 里用最小 wx / Page 桩，真实加载构建产物里的页面脚本，
// 依次走 首页 → 23 个体系的 表单.onLoad/onSubmit → 结果.onLoad → 分享/复制/档案回看。
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const root = path.resolve(import.meta.dirname, '..');
const outDir = path.join(root, 'miniprogram');
const require = createRequire(import.meta.url);

// ── 桩环境 ──
const storage = new Map();
const nav = [];
let clipboard = '';
const toasts = [];
let modalConfirm = true;
global.wx = {
  getStorageSync: (k) => (storage.has(k) ? storage.get(k) : ''),
  setStorageSync: (k, v) => { storage.set(k, JSON.parse(JSON.stringify(v))); },
  removeStorageSync: (k) => { storage.delete(k); },
  setNavigationBarTitle: () => {},
  setClipboardData: (o) => { clipboard = o.data; },
  navigateTo: (o) => { nav.push(o.url); if (o.complete) o.complete(); },
  navigateBack: () => { nav.push('BACK'); },
  reLaunch: (o) => { nav.push(o.url); },
  showToast: (o) => { toasts.push(o.title); },
  showModal: (o) => { if (o.success) o.success({ confirm: modalConfirm }); },
  pageScrollTo: (o) => { if (o && o.success) o.success(); },
  createSelectorQuery: () => {
    const q = {
      in: () => q,
      select: () => q,
      selectAll: () => q,
      selectViewport: () => q,
      boundingClientRect: () => q,
      scrollOffset: () => q,
      exec: (cb) => cb([{ id: 'fr-top', height: 150 }, [], { scrollTop: 0 }]),
    };
    return q;
  },
};
global.getCurrentPages = () => [{}, {}];
let appCfg = null;
global.App = (cfg) => { appCfg = cfg; };
require(path.join(outDir, 'app.js'));
if (!appCfg) throw new Error('app.js 未调用 App()');
global.getApp = () => appCfg;
const appJson = JSON.parse(fs.readFileSync(path.join(outDir, 'app.json'), 'utf8'));
function loadPage(rel) {
  let captured = null;
  global.Page = (cfg) => { captured = cfg; };
  const abs = path.join(outDir, rel);
  delete require.cache[require.resolve(abs)];
  require(abs);
  if (!captured) throw new Error('页面没有调用 Page(): ' + rel);
  const pg = Object.create(captured);
  pg.data = JSON.parse(JSON.stringify(captured.data || {}));
  // 模拟小程序 setData：支持 'a.b' 路径写法
  pg.setData = function (patch) {
    for (const k of Object.keys(patch || {})) {
      if (k.includes('.')) {
        const parts = k.split('.');
        let o = this.data;
        for (let i = 0; i < parts.length - 1; i++) { if (!o[parts[i]]) o[parts[i]] = {}; o = o[parts[i]]; }
        o[parts[parts.length - 1]] = patch[k];
      } else {
        this.data[k] = patch[k];
      }
    }
  };
  return pg;
}

// ── 索引页 ──
const index = loadPage('pages/index/index.js');
index.onLoad();
index.onShow();
if ((index.data.all || []).length !== 23) throw new Error('首页体系数不是 23：' + (index.data.all || []).length);
if ((index.data.groups || []).length !== 4) throw new Error('首页分组数不是 4');
const routes = [];
for (const s of index.data.all) {
  index.openSys({ currentTarget: { dataset: { sys: s.k } } });
  const url = nav[nav.length - 1];
  const want = `/sub/${s.chunk}/pages/form/form?sys=${s.k}`;
  if (url !== want) throw new Error(`首页入口 ${s.k} 路由不对：${url}，期望 ${want}`);
  routes.push(url);
}
console.log('✓ 首页：23 个入口路由全部指向存在的分包路径');

// ── 各体系：表单 → 结果 ──
const { SYSTEMS } = require(path.join(outDir, 'lib', 'systems.js'));
const failures = [];
const rows = [];
const SAMPLE_INPUT = {
  liuyao: { question: '今年是否适合换工作？' },
  meihua: { question: '这次面试能不能过？' },
  daliuren: { question: '这单生意能不能成？' },
  qimen: { question: '今天往哪个方向谈事更顺？' },
  tarot: { question: '要不要接受这个新机会？' },
  guanyin: { question: '今年求职运势如何？' },
  name: { givenname: '明远' },
};
for (const s of SYSTEMS) {
  const sys = s.k;
  try {
    const chunk = s.chunk;
    const form = loadPage(`sub/${chunk}/pages/form/form.js`);
    form.onLoad({ sys });
    if (s.quiz) {
      if (!form.data.quiz || form.data.quiz.total < 24) throw new Error('问卷未生成');
      form.st.answers = Array(form.data.quiz.total).fill(3);
    } else {
      if (!Array.isArray(form.data.fields) || !form.data.fields.length) throw new Error('表单字段为空');
      Object.assign(form.st, SAMPLE_INPUT[sys] || {});
    }
    const before = nav.length;
    form.onSubmit();
    const url = nav[before];
    if (url !== `../result/result?sys=${sys}`) throw new Error('提交后未跳结果页：' + url + ' / toast=' + toasts[toasts.length - 1]);
    if (form.data.submitting) throw new Error('submitting 未复位');

    const result = loadPage(`sub/${chunk}/pages/result/result.js`);
    result.onLoad({ sys });
    if (result.data.err) throw new Error('结果页报错：' + result.data.err);
    const v = result.data.view;
    if (!v || !v.title) throw new Error('结果视图为空');
    const blocks = (v.blocks || []).length;
    if (sys === 'bazi' && blocks < 2) throw new Error('八字缺称骨卡，blocks=' + blocks);
    // 分享 + 复制
    const share = result.onShareAppMessage();
    if (!share || !String(share.path).startsWith(`/sub/${chunk}/pages/result/result?sys=${sys}`)) throw new Error('分享路径不对：' + (share && share.path));
    clipboard = '';
    result.copyAll();
    if (clipboard.length < 80) throw new Error('复制内容过短');
    // 档案回看
    const arch = require(path.join(outDir, 'lib', 'store.js')).archives()[0];
    if (!arch) throw new Error('未写入本机档案');
    const replay = loadPage(`sub/${chunk}/pages/result/result.js`);
    replay.onLoad({ sys, aid: encodeURIComponent(arch.id) });
    if (replay.data.err || !replay.data.view) throw new Error('档案回看失败：' + replay.data.err);
    // 分享链接直开（args 参数）
    const shared = loadPage(`sub/${chunk}/pages/result/result.js`);
    shared.onLoad({ sys, args: encodeURIComponent(JSON.stringify(arch.args)) });
    if (shared.data.err || !shared.data.view) throw new Error('分享参数直开失败：' + shared.data.err);
    storage.delete('mp.pending');
    rows.push(`  ✓ ${sys.padEnd(13)} ${s.quiz ? '问卷' : '表单'}→结果→分享→档案  OK  (块=${blocks} 复制=${clipboard.length}字)`);
  } catch (e) {
    failures.push(`${sys}: ${e && e.message ? e.message : e}`);
    rows.push(`  ✗ ${sys.padEnd(13)} ${e && e.message ? e.message : e}`);
  }
}

// 首页档案列表 + 关于页
index.onShow();
if (!index.data.archives.length) failures.push('首页档案列表为空');
if (index.data.archives.length) {
  index.openArchive({ currentTarget: { dataset: { id: index.data.archives[0].id } } });
  if (!String(nav[nav.length - 1]).includes('pages/result/result?sys=')) failures.push('首页档案回看路由不对');
}
const about = loadPage('pages/about/about.js');
if (about.onLoad) about.onLoad();
console.log('✓ 首页档案入口 / 关于页 已加载');

// ── 图文全解：结果页入口 → 全解页（断语/依据切换、目录跳转、复制） ──
const frRows = [];
for (const [sys, wantPlates] of [['bazi', 12], ['ziwei', 10]]) {
  try {
    const chunk = 'chart';
    const form = loadPage(`sub/${chunk}/pages/form/form.js`);
    form.onLoad({ sys });
    Object.assign(form.st, SAMPLE_INPUT[sys] || {});
    form.onSubmit();
    const result = loadPage(`sub/${chunk}/pages/result/result.js`);
    result.onLoad({ sys });
    if (result.data.err) throw new Error('结果页报错：' + result.data.err);
    if (!result.data.canFullRead) throw new Error('结果页未出现全解入口');
    if (result.data.frCount !== wantPlates) throw new Error('全解版数不对：' + result.data.frCount);
    const before = nav.length;
    result.openFullRead();
    const url = nav[before];
    if (url !== `../fullread/fullread?sys=${sys}`) throw new Error('全解入口路由不对：' + url);
    const fr = loadPage(`sub/${chunk}/pages/fullread/fullread.js`);
    fr.onLoad({ sys });
    if (fr.data.err) throw new Error('全解页报错：' + fr.data.err);
    if ((fr.data.tabs || []).length !== 2) throw new Error('版别切换不是两档');
    if (!fr.data.totalPlates) throw new Error('未设置 totalPlates');
    if ((fr.data.plates || []).length !== (fr.data.editionLabel === '依据版' ? wantPlates : (sys === 'bazi' ? 12 : 10))) {
      throw new Error('当前版块数与标签不符：' + fr.data.editionLabel + ' / ' + fr.data.plates.length);
    }
    const plainPlates = fr.data.plates.length;
    let plainBlocks = 0;
    for (const p of fr.data.plates) plainBlocks += (p.blocks || []).length;
    if (plainBlocks < 30) throw new Error('版块内容过少：' + plainBlocks);
    clipboard = '';
    fr.copyAll();
    if (clipboard.length < 2000) throw new Error('全解复制过短：' + clipboard.length);
    if (/undefined|NaN|\[object Object\]/.test(clipboard)) throw new Error('全解复制出现脏文本');
    // 切到依据版
    fr.onEd({ currentTarget: { dataset: { i: 1 } } });
    if (fr.data.edIndex !== 1) throw new Error('版别切换失败');
    if (fr.data.plates.length < plainPlates) throw new Error('依据版版块变少：' + fr.data.plates.length);
    if (!fr.data.plates[0].lead) throw new Error('依据版缺 lead');
    // 目录跳转（取一个板块 id）
    const anyId = fr.data.plates[fr.data.plates.length - 1].id;
    fr.navH = 150;
    fr.onNav({ currentTarget: { dataset: { id: anyId } } });
    if (fr.data.activeId !== anyId) throw new Error('目录高亮未更新');
    // 无参数直开要报错而不是白屏
    storage.delete('mp.fullread.pending');
    const bare = loadPage(`sub/${chunk}/pages/fullread/fullread.js`);
    bare.onLoad({ sys: 'bazi' });
    if (!bare.data.err) throw new Error('无参数直开未给出提示');
    frRows.push(`  ✓ ${sys.padEnd(6)} 结果页入口→全解 ${wantPlates} 版→版别切换→目录→复制=${clipboard.length}字  OK`);
  } catch (e) {
    failures.push(`fullread(${sys}): ${e && e.message ? e.message : e}`);
    frRows.push(`  ✗ fullread(${sys}) ${e && e.message ? e.message : e}`);
  }
}
// ── 双盘对比：八字结果页内输入对方生辰 → 对比 → 复制 / 收起 / 非法输入提示 ──
const cmpRows = [];
try {
  const chunk = 'chart';
  const form = loadPage(`sub/${chunk}/pages/form/form.js`);
  form.onLoad({ sys: 'bazi' });
  Object.assign(form.st, SAMPLE_INPUT.bazi || {});
  form.onSubmit();
  storage.delete('mp.compare.last');
  const result = loadPage(`sub/${chunk}/pages/result/result.js`);
  result.onLoad({ sys: 'bazi' });
  if (!result.data.canCompare) throw new Error('八字结果页未开启双盘对比');
  if (result.data.cmpRes) throw new Error('未点对比前不应有结果');
  // 非法日期：提示且不残留旧结果
  result.onCmpInput({ currentTarget: { dataset: { field: 'date' } }, detail: { value: '1995-02-30' } });
  result.runCompare();
  if (result.data.cmpRes || !/1995-01-01/.test(result.data.cmpMsg || '')) throw new Error('非法日期未给提示：' + result.data.cmpMsg);
  // 正确入参
  result.onCmpInput({ currentTarget: { dataset: { field: 'date' } }, detail: { value: '1995-01-01' } });
  result.onCmpInput({ currentTarget: { dataset: { field: 'time' } }, detail: { value: '09:30' } });
  result.onCmpGender({ currentTarget: { dataset: { g: 'female' } } });
  result.runCompare();
  const c = result.data.cmpRes;
  if (!c || !c.ok) throw new Error('对比没出结果：' + result.data.cmpMsg);
  if (result.data.cmp.gender !== 'female') throw new Error('性别切换失败');
  if (!/已按 1995-01-01 09:30 排出对比盘/.test(result.data.cmpMsg)) throw new Error('状态文案不对：' + result.data.cmpMsg);
  if (c.items.length !== 8 || c.wxRows.length !== 5) throw new Error('对比数据不完整');
  clipboard = '';
  result.copyCompare();
  if (clipboard.length < 400 || !/逐项对照解读/.test(clipboard)) throw new Error('复制对照过短或缺标题：' + clipboard.length);
  // 记住上次对方生辰
  const again = loadPage(`sub/${chunk}/pages/result/result.js`);
  again.onLoad({ sys: 'bazi' });
  if (again.data.cmp.date !== '1995-01-01' || again.data.cmp.gender !== 'female') throw new Error('未预填上次对方生辰：' + JSON.stringify(again.data.cmp));
  result.clearCompare();
  if (result.data.cmpRes) throw new Error('收起后结果未清空');
  // 非八字结果页不出现对比
  const zi = loadPage(`sub/${chunk}/pages/result/result.js`);
  storage.delete('mp.pending');
  const zf = loadPage(`sub/${chunk}/pages/form/form.js`);
  zf.onLoad({ sys: 'ziwei' });
  Object.assign(zf.st, SAMPLE_INPUT.ziwei || {});
  zf.onSubmit();
  zi.onLoad({ sys: 'ziwei' });
  if (zi.data.canCompare) throw new Error('紫微结果页不应开启八字双盘对比');
  cmpRows.push(`  ✓ 八字双盘对比：输入→对比→复制=${clipboard.length}字→预填→收起  OK；紫微不显示`);
} catch (e) {
  failures.push(`compare(page): ${e && e.message ? e.message : e}`);
  cmpRows.push(`  ✗ compare(page) ${e && e.message ? e.message : e}`);
}
checkHandlers('sub/chart/pages/fullread/fullread.wxml', 'sub/chart/pages/fullread/fullread.js');
console.log('✓ 图文全解：结果页入口与全解页已检查');
console.log(frRows.join('\n'));
console.log(cmpRows.join('\n'));

// WXML 里用到的事件处理函数都要在页面对象里存在
function checkHandlers(rel, pageFile) {
  const wxml = fs.readFileSync(path.join(outDir, rel), 'utf8');
  const cfg = (() => { global.Page = (c) => { cfgLast = c; }; let cfgLast = null; const abs = path.join(outDir, pageFile); delete require.cache[require.resolve(abs)]; require(abs); return cfgLast; })();
  const miss = new Set();
  for (const m of wxml.matchAll(/\b(?:bind|catch)(?:tap|input|change|confirm|blur|longpress)="([A-Za-z_$][\w$]*)"/g)) {
    if (typeof cfg[m[1]] !== 'function') miss.add(m[1]);
  }
  if (miss.size) failures.push(`${rel} 绑定了不存在的处理函数：${[...miss].join(', ')}`);
}
checkHandlers('pages/index/index.wxml', 'pages/index/index.js');
checkHandlers('pages/about/about.wxml', 'pages/about/about.js');
const subs = fs.readdirSync(path.join(outDir, 'sub'));
for (const c of subs) {
  checkHandlers(`sub/${c}/pages/form/form.wxml`, `sub/${c}/pages/form/form.js`);
  checkHandlers(`sub/${c}/pages/result/result.wxml`, `sub/${c}/pages/result/result.js`);
}
console.log('✓ WXML 事件绑定与页面方法一致性 已检查');

console.log('\n== 页面流程冒烟 ==');
console.log(rows.join('\n'));
if (failures.length) {
  console.error('\n失败：\n' + failures.map((x) => '  - ' + x).join('\n'));
  process.exit(1);
}
const totalArch = storage.get('mp.archives.v1') || [];
console.log(`\n全部通过：23 个体系表单→结果全链路，档案累计测试写入 ${totalArch.length} 条`);
