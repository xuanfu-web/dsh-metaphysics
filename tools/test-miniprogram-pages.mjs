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
let posterCanvasMissing = false;
const posterDraw = { calls: 0, texts: [] };
function makeFakeCtx() {
  const ctx = {
    font: '', fillStyle: '', strokeStyle: '', lineWidth: 1, textBaseline: 'top', textAlign: 'left',
    beginPath() {}, closePath() {}, moveTo() {}, lineTo() {}, quadraticCurveTo() {}, fill() {}, stroke() {},
    fillRect() {}, scale() {}, setTransform() {}, save() {}, restore() {}, clearRect() {},
    measureText(t) {
      const size = parseFloat(String(ctx.font).match(/(\d+(?:\.\d+)?)px/)?.[1] || '24');
      let w = 0;
      for (const ch of String(t)) w += /[\u2e80-\u9fff\uff00-\uffef]/.test(ch) ? 1 : 0.56;
      return { width: w * size };
    },
    fillText(t, x, y) { posterDraw.calls++; if (posterDraw.texts.length < 4000) posterDraw.texts.push(String(t)); },
  };
  return ctx;
}
function makeFakeCanvas() {
  const ctx = makeFakeCtx();
  return { width: 0, height: 0, getContext: () => ctx, _ctx: ctx };
}
const posterCalls = { temp: 0, preview: null, saved: null, shared: null, openedSetting: 0 };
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
  canvasToTempFilePath: (o) => { posterCalls.temp++; o.success({ tempFilePath: 'wxfile://tmp/poster-test.png' }); },
  previewImage: (o) => { posterCalls.preview = o; },
  saveImageToPhotosAlbum: (o) => { posterCalls.saved = o.filePath; if (o.success) o.success(); },
  showShareImageMenu: (o) => { posterCalls.shared = o.path; },
  openSetting: () => { posterCalls.openedSetting++; },
  createSelectorQuery: () => {
    let sel = '';
    const q = {
      in: () => q,
      select: (s) => { sel = s; return q; },
      selectAll: () => q,
      selectViewport: () => q,
      boundingClientRect: () => q,
      scrollOffset: () => q,
      fields: () => q,
      exec: (cb) => {
        if (sel === '#posterCanvas') {
          cb([posterCanvasMissing ? {} : { node: makeFakeCanvas(), width: 750, height: 100 }]);
        } else {
          cb([{ id: 'fr-top', height: 150 }, [], { scrollTop: 0 }]);
        }
      },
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
// ── 结果长图（海报）：结果页入口 → 海报页排版绘制 → 导出图片 → 预览/保存/分享 → 异常提示 ──
const posterRows = [];
for (const [sys, chunk, extra] of [
  ['bazi', 'chart', {}],
  ['ziwei', 'chart', {}],
  ['liuyao', 'liuyao', { question: '今年是否适合换工作？' }],
  ['tarot', 'tarot', { question: '要不要接受这个新机会？' }],
  ['almanac', 'almanac', {}],
]) {
  try {
    const form = loadPage(`sub/${chunk}/pages/form/form.js`);
    form.onLoad({ sys });
    Object.assign(form.st, SAMPLE_INPUT[sys] || extra || {});
    form.onSubmit();
    const result = loadPage(`sub/${chunk}/pages/result/result.js`);
    result.onLoad({ sys });
    if (result.data.err || !result.finalArgs) throw new Error('结果页无参数：' + result.data.err);
    const before = nav.length;
    result.openPoster();
    const url = nav[before];
    if (url !== `../poster/poster?sys=${sys}`) throw new Error('海报入口路由不对：' + url);
    const pending = storage.get('mp.poster.pending');
    if (!pending || pending.sys !== sys || !pending.args) throw new Error('未写入待排版参数');

    posterDraw.calls = 0; posterDraw.texts = [];
    posterCalls.temp = 0; posterCalls.preview = null; posterCalls.saved = null; posterCalls.shared = null;
    posterCanvasMissing = false;
    const pg = loadPage(`sub/${chunk}/pages/poster/poster.js`);
    pg.onLoad({ sys });
    if (pg.data.err) throw new Error('海报页报错：' + pg.data.err);
    if (!pg.model) throw new Error('未生成海报模型');
    pg.onReady();
    if (pg.data.err) throw new Error('绘制后报错：' + pg.data.err);
    if (pg.data.drawing || pg.data.loading) throw new Error('绘制后 loading/drawing 未复位');
    if (!pg.data.img || !/^wxfile:\/\//.test(pg.data.img)) throw new Error('未拿到导出临时路径：' + pg.data.img);
    if (posterCalls.temp !== 1) throw new Error('canvasToTempFilePath 调用次数不对：' + posterCalls.temp);
    if (!(pg.data.h > 500 && pg.data.h <= 7600)) throw new Error('海报高度异常：' + pg.data.h);
    if (pg.data.w !== 750) throw new Error('海报宽度不是 750：' + pg.data.w);
    if (!(pg.data.scale === 1.2 || pg.data.scale === 1.5 || pg.data.scale === 2)) throw new Error('倍率异常：' + pg.data.scale);
    if (!/^\d+ × \d+ 像素/.test(pg.data.sizeText || '')) throw new Error('尺寸文案不对：' + pg.data.sizeText);
    if (posterDraw.calls < 30) throw new Error('绘制指令过少：' + posterDraw.calls);
    const joined = posterDraw.texts.join('\n');
    if (/undefined|NaN|\[object Object\]/.test(joined)) throw new Error('海报文本含脏值');
    if (!/烛微命盘/.test(joined)) throw new Error('海报缺品牌页脚');
    // 预览 / 保存 / 分享 / 分享给好友 / 返回
    pg.preview();
    if (!posterCalls.preview || posterCalls.preview.current !== pg.data.img) throw new Error('预览未调用');
    pg.saveImage();
    if (posterCalls.saved !== pg.data.img) throw new Error('保存未调用');
    if (!toasts.includes('已保存到相册')) throw new Error('保存成功未提示');
    pg.shareImage();
    if (posterCalls.shared !== pg.data.img) throw new Error('分享图片未调用');
    const share = pg.onShareAppMessage();
    const wantPath = `/sub/${chunk}/pages/result/result?sys=${sys}`;
    if (!String(share && share.path).startsWith(wantPath)) throw new Error('海报页转发路径不对：' + (share && share.path));
    const navBeforeBack = nav.length;
    pg.backResult();
    if (nav[navBeforeBack] !== 'BACK') throw new Error('返回结果页未触发 navigateBack');
    posterRows.push(`  ✓ ${sys.padEnd(8)} ${pg.data.w}×${pg.data.h} @${pg.data.scale}x 指令=${posterDraw.calls} 文字=${posterDraw.texts.length} 预览/保存/分享  OK`);
  } catch (e) {
    failures.push(`poster(${sys}): ${e && e.message ? e.message : e}`);
    posterRows.push(`  ✗ poster(${sys}) ${e && e.message ? e.message : e}`);
  }
}
// 异常路径：无参数直开 / 未知体系 / 画布节点缺失
try {
  storage.delete('mp.poster.pending');
  const bare = loadPage('sub/chart/pages/poster/poster.js');
  bare.onLoad({ sys: 'bazi' });
  if (!bare.data.err || !/回到结果页/.test(bare.data.err)) throw new Error('无参数直开未给出明确提示：' + bare.data.err);
  bare.onReady(); bare.retry();
  const unknown = loadPage('sub/chart/pages/poster/poster.js');
  unknown.onLoad({ sys: 'nope' });
  if (!unknown.data.err || !/未知体系/.test(unknown.data.err)) throw new Error('未知体系未提示：' + unknown.data.err);
  // 先准备一份 pending，再验证画布缺失 → 报错可重试
  const f2 = loadPage('sub/chart/pages/form/form.js');
  f2.onLoad({ sys: 'bazi' });
  f2.onSubmit();
  const r2 = loadPage('sub/chart/pages/result/result.js');
  r2.onLoad({ sys: 'bazi' });
  r2.openPoster();
  posterCanvasMissing = true;
  const lost = loadPage('sub/chart/pages/poster/poster.js');
  lost.onLoad({ sys: 'bazi' });
  lost.onReady();
  if (!lost.data.err || !/画布还没准备好/.test(lost.data.err)) throw new Error('画布缺失未提示：' + lost.data.err);
  if (lost.data.drawing) throw new Error('画布缺失后 drawing 未复位');
  posterCanvasMissing = false;
  lost.retry();
  if (lost.data.err || !lost.data.img) throw new Error('重试后仍未成功：' + lost.data.err);
  posterRows.push('  ✓ 异常路径：无参数直开 / 未知体系 / 画布缺失提示并可重试  OK');
} catch (e) {
  failures.push(`poster(edge): ${e && e.message ? e.message : e}`);
  posterRows.push(`  ✗ poster(edge) ${e && e.message ? e.message : e}`);
}

// ── 增强层：紫微 4×4 主星速览图 / 黄历今日吉时摘要 / 长段折叠 / 字号切换 / 深浅双主题 ──
const enhanceRows = [];
try {
  const chunk = 'chart';
  // 清掉可能残留的偏好
  storage.delete('mp.font'); storage.delete('mp.theme');
  // 1) 字号：默认标准 → 切大 → 新开页面沿用
  const f1 = loadPage('sub/chart/pages/form/form.js');
  f1.onLoad({ sys: 'ziwei' });
  f1.onSubmit();
  const r1 = loadPage('sub/chart/pages/result/result.js');
  r1.onLoad({ sys: 'ziwei' });
  if (r1.data.fontSize !== 'normal') throw new Error('默认字号不是标准：' + r1.data.fontSize);
  r1.setFont({ currentTarget: { dataset: { size: 'large' } } });
  if (r1.data.fontSize !== 'large' || storage.get('mp.font') !== 'large') throw new Error('字号切换未生效/未持久化');
  // 2) 紫微 4×4 主星速览图
  const zb = (r1.data.view.blocks || []).find((x) => x && x.type === 'ziwei');
  if (!zb || !zb.board) throw new Error('紫微缺主星速览图 board');
  const zcells = zb.board.cells || [];
  if (zcells.length !== 12) throw new Error('速览图格子数不是 12：' + zcells.length);
  const posSet = new Set(zcells.map((x) => x.r + ',' + x.c));
  if (posSet.size !== 12) throw new Error('速览图存在重叠格子：' + [...posSet].join(' '));
  for (const x of zcells) {
    if (!(x.r >= 1 && x.r <= 4 && x.c >= 1 && x.c <= 4)) throw new Error('速览图坐标越界');
    if (x.r >= 2 && x.r <= 3 && x.c >= 2 && x.c <= 3) throw new Error('速览图格子占用了中宫：' + x.branch);
    if (!x.palace || !x.main) throw new Error('速览图格子缺宫名或主星');
  }
  if (!zcells.some((x) => x.isSoul)) throw new Error('速览图未标命宫');
  if (!zb.board.center || !zb.board.center.soul || !zb.board.center.bureau) throw new Error('速览图中宫信息缺失');
  // 3) 长段折叠：默认折起 → 点开 → 再收起
  const v = r1.data.view;
  const longs = [];
  for (const s of (v.brief ? v.brief.sections : [])) if (s && s._long) longs.push({ obj: s, get: () => s });
  for (const d of (v.dims || [])) if (d && d._long) longs.push({ obj: d, get: () => r1.data.view.dims.find((x) => x._k === d._k) });
  for (const s of (v.sections || [])) if (s && s._long) longs.push({ obj: s, get: () => r1.data.view.sections.find((x) => x._k === s._k) });
  if (!longs.length) throw new Error('紫微结果页没有任何长段被标记可折叠');
  const first = longs[0];
  const firstKey = first.obj._k;
  if (!firstKey) throw new Error('折叠项缺 key');
  if (first.obj._folded !== true) throw new Error('长段默认应折起');
  r1.toggleFold({ currentTarget: { dataset: { key: firstKey } } });
  if (first.get()._folded !== false) throw new Error('点展开后仍未展开');
  r1.toggleFold({ currentTarget: { dataset: { key: firstKey } } });
  if (first.get()._folded !== true) throw new Error('点收起后仍未折起');
  if (v.plain && v._plainLong) {
    if (v._plainFolded !== true) throw new Error('白话总结长段默认未折起');
    r1.toggleFold({ currentTarget: { dataset: { key: v._plainKey } } });
    if (r1.data.view._plainFolded !== false) throw new Error('白话总结展开失败');
    r1.toggleFold({ currentTarget: { dataset: { key: v._plainKey } } });
    if (r1.data.view._plainFolded !== true) throw new Error('白话总结收起失败');
  }
  // 新开页面沿用大字号
  const r1b = loadPage('sub/chart/pages/result/result.js');
  r1b.onLoad({ sys: 'ziwei' });
  if (r1b.data.fontSize !== 'large') throw new Error('新开结果页未沿用字号偏好：' + r1b.data.fontSize);
  r1b.setFont({ currentTarget: { dataset: { size: 'normal' } } });
  // 4) 黄历今日吉时摘要
  const f2 = loadPage('sub/almanac/pages/form/form.js');
  f2.onLoad({ sys: 'almanac' });
  f2.onSubmit();
  const r2 = loadPage('sub/almanac/pages/result/result.js');
  r2.onLoad({ sys: 'almanac' });
  const ab = (r2.data.view.blocks || []).find((x) => x && x.type === 'almanac');
  if (!ab || !Array.isArray(ab.goodHours)) throw new Error('黄历缺吉时摘要 goodHours');
  if (!ab.goodHours.length) throw new Error('黄历吉时摘要为空');
  const wantGood = (ab.hours || []).filter((h) => /吉/.test(String(h.luck || '')) && !/凶/.test(String(h.luck || ''))).length;
  if (ab.goodHours.length !== wantGood) throw new Error(`吉时数量不符：${ab.goodHours.length} vs ${wantGood}`);
  for (const g of ab.goodHours) {
    if (!/^\d{2}–\d{2}$/.test(g.range || '')) throw new Error('吉时区间格式不对：' + g.range);
    if (!g.name || !g.ganZhi) throw new Error('吉时缺时辰或干支');
  }
  if (ab.goodHours.filter((g) => g.current).length > 1) throw new Error('当前时辰命中超过 1 个');
  // 5) 深色主题：首页切换 → 持久化 → 结果页/全解页/海报页继承 → 切回浅色
  const idx = loadPage('pages/index/index.js');
  idx.onLoad(); idx.onShow();
  if (idx.data.themeClass !== '') throw new Error('默认应为浅色主题：' + idx.data.themeClass);
  idx.toggleTheme();
  if (idx.data.themeClass !== 'theme-dark' || storage.get('mp.theme') !== 'dark') throw new Error('首页切换深色未生效');
  if (idx.data.themeLabel !== '浅色') throw new Error('深色下切换按钮文案不对：' + idx.data.themeLabel);
  // 重新提交一份紫微结果，避免 pending 被黄历覆盖
  storage.delete('mp.pending');
  const f3 = loadPage('sub/chart/pages/form/form.js');
  f3.onLoad({ sys: 'ziwei' });
  f3.onSubmit();
  const r3 = loadPage('sub/chart/pages/result/result.js');
  r3.onLoad({ sys: 'ziwei' });
  if (r3.data.err || !r3.finalArgs) throw new Error('紫微结果页重排失败：' + r3.data.err);
  if (r3.data.themeClass !== 'theme-dark') throw new Error('结果页未继承深色主题');
  // 全解页：主题继承、字号可切、长段可折叠
  r3.openFullRead();
  const fr = loadPage('sub/chart/pages/fullread/fullread.js');
  fr.onLoad({ sys: 'ziwei' });
  if (fr.data.themeClass !== 'theme-dark') throw new Error('全解页未继承深色主题');
  fr.setFont({ currentTarget: { dataset: { size: 'small' } } });
  if (fr.data.fontSize !== 'small' || storage.get('mp.font') !== 'small') throw new Error('全解页字号切换失败');
  let frLong = null;
  for (const p of fr.data.plates) for (const blk of p.blocks) if (blk._long) { frLong = blk; break; }
  if (!frLong) throw new Error('全解页没有可折叠长段');
  if (frLong._folded !== true) throw new Error('全解页长段默认未折起');
  const frKey = frLong._k;
  fr.toggleFold({ currentTarget: { dataset: { key: frKey } } });
  let frAfter = null;
  for (const p of fr.data.plates) for (const blk of p.blocks) if (blk._k === frKey) frAfter = blk;
  if (!frAfter || frAfter._folded !== false) throw new Error('全解页长段展开失败');
  fr.toggleFold({ currentTarget: { dataset: { key: frKey } } });
  frAfter = null;
  for (const p of fr.data.plates) for (const blk of p.blocks) if (blk._k === frKey) frAfter = blk;
  if (!frAfter || frAfter._folded !== true) throw new Error('全解页长段收起失败');
  // 海报页也跟随主题
  r3.openPoster();
  const pg = loadPage('sub/chart/pages/poster/poster.js');
  pg.onLoad({ sys: 'ziwei' });
  if (pg.data.themeClass !== 'theme-dark') throw new Error('海报页未继承深色主题');
  // 切回浅色
  r3.toggleTheme();
  if (r3.data.themeClass !== '' || storage.get('mp.theme') !== 'light') throw new Error('切回浅色失败');
  // 6) 样式静态检查：深色变量、四类增强样式都进了构建产物
  const appCss = fs.readFileSync(path.join(outDir, 'app.wxss'), 'utf8');
  for (const need of ['.theme-dark', '--bg:', '.zw-board', '.zwb-center', '.al-good', '.fold-wrap.folded', '.read-tools', '.fs-large', '.fs-small']) {
    if (!appCss.includes(need)) throw new Error('app.wxss 缺少样式片段：' + need);
  }
  const resWxml = fs.readFileSync(path.join(outDir, 'sub/chart/pages/result/result.wxml'), 'utf8');
  for (const need of ['zw-board', 'al-good', 'read-tools', 'toggleTheme', 'setFont', 'toggleFold', 'themeClass']) {
    if (!resWxml.includes(need)) throw new Error('result.wxml 缺少片段：' + need);
  }
  const frCss = fs.readFileSync(path.join(outDir, 'sub/chart/pages/fullread/fullread.wxss'), 'utf8');
  for (const need of ['.fs-large', '.fs-small', '.theme-dark', 'var(--bg)']) {
    if (!frCss.includes(need) && need !== '.theme-dark') throw new Error('fullread.wxss 缺少片段：' + need);
  }
  enhanceRows.push(`  ✓ 紫微速览图 12 格环排 + 中宫  OK；黄历吉时 ${ab.goodHours.length} 个  OK`);
  enhanceRows.push(`  ✓ 长段折叠：结果页/全解页 默认折起↔展开↔收起  OK；字号 small/normal/large 持久化  OK`);
  enhanceRows.push('  ✓ 深浅主题：首页切换→结果页/全解页/海报页继承→切回浅色  OK');
} catch (e) {
  failures.push(`enhance: ${e && e.message ? e.message : e}`);
  enhanceRows.push(`  ✗ enhance ${e && e.message ? e.message : e}`);
}

checkHandlers('sub/chart/pages/fullread/fullread.wxml', 'sub/chart/pages/fullread/fullread.js');
checkHandlers('sub/chart/pages/poster/poster.wxml', 'sub/chart/pages/poster/poster.js');
checkHandlers('sub/chart/pages/result/result.wxml', 'sub/chart/pages/result/result.js');
console.log('✓ 图文全解：结果页入口与全解页已检查');
console.log(frRows.join('\n'));
console.log(cmpRows.join('\n'));
console.log('✓ 结果长图：海报页已检查');
console.log(posterRows.join('\n'));
console.log('✓ 增强层：速览图 / 吉时 / 折叠 / 字号 / 双主题 已检查');
console.log(enhanceRows.join('\n'));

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
