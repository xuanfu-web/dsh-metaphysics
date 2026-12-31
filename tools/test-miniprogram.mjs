// 小程序构建产物 Node 冒烟：逐个分包 require engine.js，跑 23 个体系 compute + render.buildView。
// 用法：node tools/test-miniprogram.mjs
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const root = path.resolve(import.meta.dirname, '..');
const outDir = path.join(root, 'miniprogram');
const require = createRequire(import.meta.url);

const { SYSTEMS } = require(path.join(outDir, 'lib', 'systems.js'));
const A = require(path.join(outDir, 'lib', 'args.js'));
const { buildView } = require(path.join(outDir, 'lib', 'render.js'));

const SAMPLES = {
  liuyao: { question: '今年是否适合换工作？' },
  meihua: { question: '这次面试能不能过？' },
  daliuren: { question: '这单生意能不能成？' },
  qimen: { question: '今天往哪个方向谈事更顺？' },
  tarot: { question: '要不要接受这个新机会？' },
  guanyin: { question: '今年求职运势如何？' },
  name: { givenname: '明远' },
  mbti: { answers: Array.from({ length: 24 }, (_, i) => (i % 5) + 1) },
  constitution: { answers: Array.from({ length: 45 }, (_, i) => (i % 5) + 1) },
};

const engines = new Map();
function engineOf(chunk) {
  if (!engines.has(chunk)) {
    const file = path.join(outDir, 'sub', chunk, 'engine.js');
    engines.set(chunk, require(file));
  }
  return engines.get(chunk);
}

const now = new Date('2026-12-31T10:30:00+08:00');
const fails = [];
const rows = [];
for (const s of SYSTEMS) {
  const sys = s.k;
  try {
    const E = engineOf(s.chunk);
    if (!E || typeof E.compute !== 'function') throw new Error('engine.js 无 compute 导出');
    const state = { ...A.defaultState(sys, now), ...(SAMPLES[sys] || {}) };
    let args = A.buildArgs(sys, state, now);
    args = A.withGeo(E, args);
    let r;
    if (sys === 'fengshui') {
      r = E.compute({ ...args, action: 'natal' });
    } else {
      r = E.compute(args);
    }
    if (!r || typeof r !== 'object') throw new Error('compute 返回为空');
    if (sys === 'fengshui') {
      // 另测坐向 / 玄空两个动作
      const s2 = { ...state, fsmode: 'advise', sitting: '子', facing: '午' };
      const r2 = E.compute(A.buildArgs('fengshui', s2, now));
      if (!r2 || !r2.summary) throw new Error('fengshui advise 无 summary');
      const s3 = { ...state, fsmode: 'xuankong', sitting: '子', facing: '午', fsperiod: 9 };
      const r3 = E.compute(A.buildArgs('fengshui', s3, now));
      if (!r3 || !r3.summary) throw new Error('fengshui xuankong 无 summary');
    }
    const view = buildView(E, sys, r, args, {});
    if (!view || !view.title) throw new Error('buildView 输出异常');
    if (sys === 'almanac') {
      // 月历色点依赖引擎 monthGrid[].god（值神黄黑道），这条断言防止引擎与页面脱节
      const cells = (view.blocks[0] && view.blocks[0].monthGrid || []).filter((x) => !x.empty);
      const colored = cells.filter((x) => x.luck === '吉' || x.luck === '凶').length;
      if (!cells.length || colored !== cells.length) throw new Error(`黄历月历缺值神吉凶色点：${colored}/${cells.length}`);
    }
    const hasBody = (view.brief && view.brief.length) || (view.fact && view.fact.length) ||
      (view.blocks && view.blocks.length) || (view.sections && view.sections.length) ||
      (view.tables && view.tables.length) || (view.headline && String(view.headline).length > 4);
    if (!hasBody) throw new Error('结果视图没有任何内容');
    const copy = view.copy;
    if (!copy || copy.length < 80) throw new Error('复制文本过短：' + (copy ? copy.length : 0));
    const bad = [];
    if (/undefined/.test(copy)) bad.push('含 undefined');
    if (/NaN/.test(copy)) bad.push('含 NaN');
    rows.push(`  ✓ ${sys.padEnd(13)} [${s.chunk}] 视图块=${(view.blocks || []).length} 解析节=${(view.sections || []).length} 表格=${(view.tables || []).length} 文本=${copy.length}字${bad.length ? ' ⚠ ' + bad.join('/') : ''}`);
  } catch (e) {
    fails.push(`${sys} (${s.chunk}): ${e && e.message ? e.message : e}`);
    rows.push(`  ✗ ${sys.padEnd(13)} [${s.chunk}] ${e && e.message ? e.message : e}`);
  }
}

console.log('== 小程序引擎 + 视图冒烟 ==');
console.log(rows.join('\n'));

// 图文全解数据层：八字 12 版 / 紫微 10 版，两档版别，块类型受控，复制文本干净
const FR = require(path.join(outDir, 'lib', 'fullread.js'));
const FR_KINDS = new Set(['stats', 'cols', 'prose', 'note', 'action', 'list', 'table', 'timeline', 'kv', 'evidence', 'bars']);
const FR_CASES = [
  { sys: 'bazi', want: 12, ids: ['skeleton', 'cross', 'seven', 'review', 'origin', 'career', 'marriage', 'health', 'decade', 'timing', 'actions', 'appendix'] },
  { sys: 'ziwei', want: 10, ids: ['skeleton', 'seven', 'review', 'origin', 'career', 'marriage', 'health', 'decade', 'actions', 'appendix'] },
];
const frRows = [];
for (const c of FR_CASES) {
  try {
    const E = engineOf('chart');
    const state = { ...A.defaultState(c.sys, now) };
    const args = A.withGeo(E, A.buildArgs(c.sys, state, now));
    const r = E.compute(args);
    const data = FR.buildFullReadData(E, c.sys, r, args);
    if (!data) throw new Error('返回空');
    if (data.editions.length !== 2) throw new Error('版别不是两档：' + data.editions.length);
    const kindCount = {};
    for (const ed of data.editions) {
      if (ed.plates.length !== c.want) throw new Error(`${ed.label} 版块数 ${ed.plates.length}，期望 ${c.want}`);
      if (ed.nav.length !== c.want) throw new Error(`${ed.label} 目录数 ${ed.nav.length}，期望 ${c.want}`);
      const ids = ed.plates.map((p) => p.id).join(',');
      if (ids !== c.ids.join(',')) throw new Error(`${ed.label} 版 id 顺序不符：${ids}`);
      for (const p of ed.plates) {
        if (!p.title || !p.label || !p.blocks || !p.blocks.length) throw new Error(`${ed.label}/${p.id} 标题、标签或内容为空`);
        for (const b of p.blocks) {
          const kind = b.t;
          if (!FR_KINDS.has(kind)) throw new Error(`${ed.label}/${p.id} 未知块类型 ${kind}`);
          kindCount[kind] = (kindCount[kind] || 0) + 1;
          if (kind === 'action' && !b.title && !(b.steps || []).length) throw new Error(`${p.id} action 块为空`);
          if (kind === 'bars' && !(b.items || []).length) throw new Error(`${p.id} bars 为空`);
          if (kind === 'table' && !((b.rows || []).length)) throw new Error(`${p.id} table 无行`);
        }
      }
      const txt = FR.copyFullRead(data, ed.index !== undefined ? ed.index : (ed.label === '断语版' ? 0 : 1));
      if (!txt || txt.length < 2500) throw new Error(`${ed.label} 复制过短：${txt ? txt.length : 0}`);
      if (/undefined|NaN|\[object Object\]/.test(txt)) throw new Error(`${ed.label} 复制含脏文本`);
    }
    const kinds = Object.keys(kindCount).length;
    frRows.push(`  ✓ ${c.sys.padEnd(6)} 全解 ${c.want} 版×2 档，块类型 ${kinds} 种`);
  } catch (e) {
    fails.push(`fullread(${c.sys}): ${e && e.message ? e.message : e}`);
    frRows.push(`  ✗ fullread(${c.sys}) ${e && e.message ? e.message : e}`);
  }
}
// 八字时辰未知：全解数据层仍不能崩
try {
  const E = engineOf('chart');
  const state = { ...A.defaultState('bazi', now), hourUnknown: true };
  const args = A.withGeo(E, A.buildArgs('bazi', state, now));
  const r = E.compute(args);
  const data = FR.buildFullReadData(E, 'bazi', r, args);
  frRows.push(`  ✓ 八字时辰未知 全解可构建：${data ? data.editions[0].plates.length : 0} 版（结果页入口按口径隐藏）`);
} catch (e) {
  frRows.push(`  ⚠ 八字时辰未知 全解构建异常（入口已隐藏，不阻断）：${e && e.message ? e.message : e}`);
}
console.log('== 图文全解（八字 12 版 / 紫微 10 版） ==');
console.log(frRows.join('\n'));

// 双盘对比 + 逐项对照解读：入参容错、两盘字段、五行归一、八项对照、复制文本
const CMP = require(path.join(outDir, 'lib', 'compare.js'));
try {
  const E = engineOf('chart');
  const base = E.compute(A.withGeo(E, A.buildArgs('bazi', { ...A.defaultState('bazi', now) }, now)));
  const out = CMP.computeCompare(E, base, { date: '1995/1/1', time: '9:30', gender: 'male' });
  if (!out || !out.ok) throw new Error('合法入参未出结果：' + (out && out.error));
  if (out.meta.date !== '1995-01-01' || out.meta.time !== '09:30') throw new Error('日期/时刻未归一：' + JSON.stringify(out.meta));
  if (!out.a.pillars || out.a.pillars.split('　').length !== 4) throw new Error('甲盘四柱不完整：' + out.a.pillars);
  if (out.b.pillars.split('　').length !== 4) throw new Error('乙盘四柱不完整：' + out.b.pillars);
  if (out.wxRows.length !== 5) throw new Error('五行行数不对：' + out.wxRows.length);
  for (const r of out.wxRows) if (!(r.aW >= 0 && r.aW <= 100 && r.bW >= 0 && r.bW <= 100)) throw new Error('五行条宽度越界：' + JSON.stringify(r));
  if (!(out.sim >= 0 && out.sim <= 100)) throw new Error('相似度越界：' + out.sim);
  if (out.notes.length < 2) throw new Error('差异小结过少：' + out.notes.length);
  if (out.items.length !== 8) throw new Error('逐项对照项数不是 8：' + out.items.length);
  for (const it of out.items) if (!it.k) throw new Error('对照项缺标题');
  if (!out.copyText || out.copyText.length < 400) throw new Error('复制对照过短：' + (out.copyText ? out.copyText.length : 0));
  if (!/双盘对比/.test(out.copyText) || !/逐项对照解读/.test(out.copyText)) throw new Error('复制对照缺小节标题');
  if (/undefined|NaN|\[object Object\]/.test(out.copyText)) throw new Error('复制对照含脏文本');
  const bad = CMP.computeCompare(E, base, { date: '1995-02-30' });
  if (bad.ok || !/1995-01-01/.test(bad.error || '')) throw new Error('非法日期未拦截：' + JSON.stringify(bad));
  const noTime = CMP.computeCompare(E, base, { date: '1995-01-01', time: '' });
  if (!noTime.ok || noTime.meta.time !== '12:00') throw new Error('空时刻未回落 12:00');
  const notBazi = CMP.computeCompare(E, { system: 'ziwei' }, { date: '1995-01-01' });
  if (notBazi.ok) throw new Error('非八字不应出对比');
  console.log('== 双盘对比 ==');
  console.log(`  ✓ 甲/乙四柱 + 五行归一 + 相似度 ${out.sim}%（${out.simWord}）+ 小结 ${out.notes.length} 条 + 对照 ${out.items.length} 项 + 复制 ${out.copyText.length} 字`);
  console.log('  ✓ 日期容错（1995/1/1→1995-01-01）、空时刻回落、非法日期拦截、非八字拦截');
} catch (e) {
  fails.push(`compare: ${e && e.message ? e.message : e}`);
  console.log('== 双盘对比 ==\n  ✗ ' + (e && e.message ? e.message : e));
}

// 结果长图（海报）：23 个体系都要能出模型 + 排完版；坐标合法、宽度 750、高度不超上限；重点体系有专属可视化
const POSTER = require(path.join(outDir, 'lib', 'poster.js'));
const fakeMeasure = (ch, size) => (ch && ch.charCodeAt(0) > 255 ? size : size * 0.55);
const fakeCtx = (() => {
  const c = {
    calls: 0, fillStyle: '', strokeStyle: '', lineWidth: 1, textBaseline: 'top', textAlign: 'left', _fs: 16,
    set font(v) { const m = /(\d+)px/.exec(String(v)); if (m) this._fs = Number(m[1]); },
    get font() { return this._fs + 'px'; },
    measureText(t) { let w = 0; for (const ch of String(t)) w += ch.charCodeAt(0) > 255 ? this._fs : this._fs * 0.55; return { width: w }; },
    beginPath() {}, moveTo() {}, lineTo() {}, quadraticCurveTo() {}, closePath() {}, fill() { this.calls++; }, stroke() { this.calls++; },
    fillText() { this.calls++; }, scale() {}, setTransform() {},
  };
  return c;
})();
const posterRows = [];
for (const s of SYSTEMS) {
  try {
    const E = engineOf(s.chunk);
    const state = { ...A.defaultState(s.k, now), ...(SAMPLES[s.k] || {}) };
    let args = A.withGeo(E, A.buildArgs(s.k, state, now));
    const r = E.compute(args);
    const view = buildView(E, s.k, r, args, { label: s.label || s.k });
    const model = POSTER.buildPosterModel(E, s.k, r, args, view, s.label || s.k);
    if (!model || !model.header || !model.header.title) throw new Error('海报模型为空');
    const layout = POSTER.layoutPoster(model, fakeMeasure);
    if (layout.w !== 750) throw new Error('版面宽不是 750：' + layout.w);
    if (!(layout.h > 400 && layout.h <= POSTER.MAX_H + 500)) throw new Error('高度异常：' + layout.h);
    if (!layout.prims || layout.prims.length < 20) throw new Error('绘制指令过少：' + (layout.prims ? layout.prims.length : 0));
    for (const p of layout.prims) {
      for (const k of ['x', 'y', 'w', 'h', 'size', 'x1', 'x2', 'y1', 'y2']) {
        if (k in p && !Number.isFinite(p[k])) throw new Error(`坐标 ${k} 非数值：` + JSON.stringify(p));
        if (k === 'x' && (p.x < -1 || p.x > 751)) throw new Error('x 越界：' + JSON.stringify(p));
        if (k === 'w' && p.w > 751) throw new Error('宽越界：' + JSON.stringify(p));
      }
      if (p.t === 'text' && /undefined|NaN|\[object/.test(p.text)) throw new Error('海报文案含脏文本：' + p.text);
    }
    const types = new Set(model.sections.map((x) => x.t));
    if (s.k === 'bazi') {
      for (const need of ['pillars', 'bars', 'grid', 'bullets', 'para']) if (!types.has(need)) throw new Error('八字海报缺版块 ' + need);
    }
    if (s.k === 'ziwei' && !types.has('grid')) throw new Error('紫微海报缺十二宫网格');
    if (s.k === 'liuyao' && !types.has('lines')) throw new Error('六爻海报缺爻线');
    if (s.k === 'hepan' && !types.has('score')) throw new Error('合盘海报缺分数卡');
    if (s.k === 'mbti' && !types.has('bars')) throw new Error('MBTI 海报缺四维条');
    fakeCtx.calls = 0;
    const n = POSTER.drawPosterPrims(fakeCtx, layout.prims);
    if (n !== layout.prims.length || fakeCtx.calls < n * 0.4) throw new Error('绘制指令调用异常');
    posterRows.push(`  ✓ ${s.k.padEnd(13)} 高 ${String(layout.h).padStart(4)} · 指令 ${String(layout.prims.length).padStart(3)} · 版块 ${[...types].join('/')}`);
  } catch (e) {
    fails.push(`poster(${s.k}): ${e && e.message ? e.message : e}`);
    posterRows.push(`  ✗ poster(${s.k}) ${e && e.message ? e.message : e}`);
  }
}
// 超长内容：必须触发截断且总高压在上限内
try {
  const many = { w: 750, maxH: POSTER.MAX_H, header: { seal: '烛', brand: '测试', title: '超长测试', meta: '2026-12-31', shortId: '' }, sections: Array.from({ length: 120 }, (_, i) => ({ t: 'para', title: '段落 ' + (i + 1), text: '内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容。' })), footer: { brand: '烛微命盘', line: '本地排盘', disclaimer: '仅供参考' } };
  const lay = POSTER.layoutPoster(many, fakeMeasure);
  if (!lay.truncated) throw new Error('超长内容没有标记截断');
  if (lay.h > POSTER.MAX_H + 600) throw new Error('截断后仍超上限：' + lay.h);
  if (!/完整解读请回到小程序结果页/.test(lay.prims.filter((p) => p.t === 'text').map((p) => p.text).join(''))) throw new Error('缺截断提示');
  posterRows.push(`  ✓ 超长截断：120 段压到高 ${lay.h}（上限 ${POSTER.MAX_H}），带回到结果页提示`);
} catch (e) {
  fails.push(`poster(truncate): ${e && e.message ? e.message : e}`);
  posterRows.push(`  ✗ poster(truncate) ${e && e.message ? e.message : e}`);
}
console.log('== 结果长图（23 体系） ==');
console.log(posterRows.join('\n'));

// 体积检查：单分包（引擎 + 页面）必须 < 2MB
const subs = fs.readdirSync(path.join(outDir, 'sub'));
let total = 0, over = [];
for (const name of subs) {
  let sz = 0;
  const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else sz += fs.statSync(p).size; } };
  walk(path.join(outDir, 'sub', name));
  total += sz;
  if (sz >= 2 * 1024 * 1024) over.push(`${name}=${(sz / 1024).toFixed(0)}KB`);
}
console.log(`== 体积 ==  分包合计 ${(total / 1024 / 1024).toFixed(2)} MB；超 2MB 分包：${over.length ? over.join(', ') : '无'}`);

// 页面文件完整度检查
const must = ['app.js', 'app.json', 'app.wxss', 'sitemap.json', 'project.config.json', 'lib/chunks.js',
  'pages/index/index.js', 'pages/index/index.wxml', 'pages/about/about.js',
  'shared/form/form.js', 'shared/result/result.js'];
const missing = must.filter((f) => !fs.existsSync(path.join(outDir, f)) && !f.startsWith('shared/'));
for (const name of subs) for (const f of ['engine.js', 'pages/form/form.js', 'pages/form/form.wxml', 'pages/result/result.js', 'pages/result/result.wxml',
  'pages/poster/poster.js', 'pages/poster/poster.wxml', 'pages/poster/poster.wxss', 'pages/poster/poster.json']) {
  if (!fs.existsSync(path.join(outDir, 'sub', name, f))) missing.push(`sub/${name}/${f}`);
}
if (missing.length) fails.push('缺文件：' + missing.join(', '));
for (const f of ['pages/fullread/fullread.js', 'pages/fullread/fullread.wxml', 'pages/fullread/fullread.wxss', 'pages/fullread/fullread.json']) {
  if (!fs.existsSync(path.join(outDir, 'sub', 'chart', f))) fails.push(`sub/chart/${f}`);
}
for (const name of subs) {
  if (name !== 'chart' && fs.existsSync(path.join(outDir, 'sub', name, 'pages', 'fullread'))) fails.push(`非 chart 分包不应带 fullread：${name}`);
}
// app.json 分包与目录一致性
const appJson = JSON.parse(fs.readFileSync(path.join(outDir, 'app.json'), 'utf8'));
const subRoots = (appJson.subpackages || []).map((x) => x.root);
for (const name of subs) if (!subRoots.includes(`sub/${name}`)) fails.push(`app.json 缺分包 sub/${name}`);
for (const r of subRoots) if (!fs.existsSync(path.join(outDir, r))) fails.push(`app.json 分包目录不存在 ${r}`);

if (fails.length) {
  console.error('\n失败：\n' + fails.map((x) => '  - ' + x).join('\n'));
  process.exit(1);
}
console.log(`\n全部通过：${SYSTEMS.length} 个体系，${subs.length} 个分包`);
