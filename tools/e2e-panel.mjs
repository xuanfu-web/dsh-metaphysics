#!/usr/bin/env node
// 面板真机回归：把宿主侧栏里那套 UI（src/app.js）真的挂起来点一遍。
//
// 为什么单页 E2E 覆盖不到它：app.js 不是网页，是宿主里的客户端插件——要 React、要
// 槽位服务（slots）、要分块引擎、要 conversation inputActions。单页那份跑的是
// src/web-ui.js，两条渲染链只有 panel-kit 是共用的。上次「时辰未知」就是在共用层修的，
// 但面板自己的状态（勾选、历史、深链落地、首屏卡片）一直只有静态字符串测试。
//
// 做法：用真实 Chrome + 真实 React，配一个最小宿主——假 slots 注册表、假 ctx.effect、
// 打好的全量 client（assemble()），然后把 PanelIcon 画进侧栏、把主面板画进 #main，
// 再照用户的操作顺序点。不联网、不写仓库外文件。
//
// 用法：npm run e2e:panel   （没有 Chrome / Edge 时打印跳过并返回 0）
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { chromium } from 'playwright-core';
import { build } from 'esbuild';
import { assemble } from './build-client.mjs';

const root = path.resolve(import.meta.dirname, '..');

// M2 双版本抽样：四个旺衰分支各取一盘（偏弱只有 C10 一盘）。
// test/editions.test.mjs 会读这一行，用来断言「抽样覆盖了引擎算出的全部分支」——
// 以后引擎多出第 5 种分支而这里没补盘，那条断言会红，不会静默漏测。
const PLAIN_SAMPLE = ['C01', 'C05', 'C04', 'C10'];

const CANDIDATES = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);

const exe = CANDIDATES.find((p) => { try { return fs.existsSync(p); } catch (e) { return false; } });
if (!exe) {
  console.log('跳过：本机没有找到 Chrome / Edge。设 CHROME_PATH 指向浏览器后再跑。');
  process.exit(0);
}

let pass = 0;
const fails = [];
const ok = (c, name, extra = '') => {
  if (c) { pass += 1; console.log('PASS  ' + name + (extra ? '  -> ' + extra : '')); }
  else { fails.push(name + (extra ? ' -> ' + extra : '')); console.log('FAIL  ' + name + (extra ? '  -> ' + extra : '')); }
};

// ── 一、素材：React（打成 IIFE）+ 全量 client（含引擎）────────────
// 面板在宿主里拿的是宿主的 React；这里用同版本真 React，行为一致（hooks、事件委托、
// 错误边界都走真实现，不写迷你替身——替身测不出「我们和 React 的用法对不对」）。
const tmp = {
  react: path.join(root, '_panel-react.js'),
  client: path.join(root, '_panel-client.js'),
  full: path.join(root, '_panel-full.js'),
  html: path.join(root, '_panel-harness.html'),
};

const reactBundle = await build({
  stdin: {
    contents: `
      import * as React from 'react';
      import * as ReactDOM from 'react-dom';
      import * as ReactDOMClient from 'react-dom/client';
      window.React = React;
      window.ReactDOM = Object.assign({}, ReactDOM, { createRoot: ReactDOMClient.createRoot });
    `,
    resolveDir: root,
    loader: 'js',
  },
  bundle: true,
  format: 'iife',
  platform: 'browser',
  define: { 'process.env.NODE_ENV': '"development"' },
  write: false,
  logLevel: 'silent',
});
fs.writeFileSync(tmp.react, reactBundle.outputFiles[0].text, 'utf8');
fs.writeFileSync(tmp.client, assemble(), 'utf8');
// 真实宿主里全解渲染层随 client.chart.js 到，入口 client.js 不带；这里补上同一份源码，
// 再手动 install 一次，等价于 chart 块加载后的状态。
fs.writeFileSync(tmp.full, fs.readFileSync(path.join(root, 'src', 'full-read-view.js'), 'utf8'), 'utf8');

const HARNESS_HTML = `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><title>面板宿主（测试用）</title>
<style>
  /* 宿主的设计令牌：面板只读这些变量，不自己定颜色。深色靠 prefers-color-scheme 换值，
     和真实宿主一样——所以「深色下选中块字看不见」这类问题在这里能复现。 */
  :root{
    --dsw-alias-bg-layer-1:#ffffff; --dsw-alias-bg-layer-2:#f6f7f9;
    --dsw-alias-border-l1:#e3e5ea; --dsw-alias-label-primary:#1b1d21;
    --dsw-alias-label-secondary:#5b6068; --dsw-alias-brand-primary:#2f5bea;
    --dsw-alias-state-error-primary:#c0392b; --dsw-alias-state-warning-primary:#a86a00;
  }
  @media (prefers-color-scheme: dark){
    :root{
      --dsw-alias-bg-layer-1:#17181c; --dsw-alias-bg-layer-2:#202329;
      --dsw-alias-border-l1:#33363d; --dsw-alias-label-primary:#eceef2;
      --dsw-alias-label-secondary:#a6abb5; --dsw-alias-brand-primary:#8fb0ff;
      --dsw-alias-state-error-primary:#ff8a7a; --dsw-alias-state-warning-primary:#e0b055;
    }
  }
  html,body{height:100%}
  body{margin:0;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);
    font:14px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI","Microsoft YaHei",sans-serif}
  #root{height:100%}
  .host{display:flex;height:100%}
  #sidebar{width:56px;flex:none;border-right:1px solid var(--dsw-alias-border-l1);
    display:flex;flex-direction:column;align-items:center;padding-top:10px;gap:6px;
    background:var(--dsw-alias-bg-layer-2)}
  #side-icon{width:36px;height:36px;border:none;border-radius:9px;background:transparent;cursor:pointer;
    display:flex;align-items:center;justify-content:center;color:var(--dsw-alias-label-primary)}
  #side-icon:hover{background:var(--dsw-alias-bg-layer-1)}
  #main{flex:1;min-width:0;overflow:auto;background:var(--dsw-alias-bg-layer-1)}
</style></head>
<body><div id="root"></div>
<script>
  // 宿主的分块协议：插件加载时把 factory 交给宿主，宿主再喂给它 require。
  window.__ModuleLoader__ = {
    mods: {},
    load(m) { this.mods[m.id] = m; window.__MP_MODULE__ = m; },
  };
</script>
<script src="./_panel-react.js"></script>
<script src="./_panel-client.js"></script>
<script src="./_panel-full.js"></script>
<script>window.__MP_FULL.install();</script>
</body></html>`;
fs.writeFileSync(tmp.html, HARNESS_HTML, 'utf8');

// ── 二、静态服务：file:// 下 localStorage 会抛 SecurityError，用本机 http 才真实
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8' };
const server = http.createServer((req, res) => {
  if (String(req.url || '').includes('favicon')) { res.writeHead(204); res.end(); return; }
  const rel = decodeURIComponent(String(req.url || '/').split('?')[0]).replace(/^\/+/, '') || '_panel-harness.html';
  const file = path.resolve(root, rel);
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404); res.end('not found'); return;
  }
  res.writeHead(200, { 'content-type': MIME[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = 'http://127.0.0.1:' + server.address().port;

const browser = await chromium.launch({ executablePath: exe, headless: true });
const ctx = await browser.newContext({ viewport: { width: 1180, height: 900 }, colorScheme: 'light', permissions: ['clipboard-read', 'clipboard-write'] });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });

// 分组卡默认只露 4 项：第 5 项往后要先点「还有 N 个」展开，否则点击超时
async function openTool(k) {
  const sel = '.mp-tool[data-tab="' + k + '"]';
  const target = page.locator(sel);
  if (await target.count()) {
    for (let i = 0; i < await target.count(); i++) {
      const el = target.nth(i);
      if (await el.isVisible()) { await el.click(); return; }
    }
  }
  const opened = await page.evaluate((key) => {
    const el = document.querySelector('.mp-tool[data-tab="' + key + '"]');
    if (!el) return false;
    const group = el.closest('.mp-tgroup');
    const more = group && group.querySelector('.mp-tmore');
    if (!more) return false;
    more.click();
    return true;
  }, k);
  if (opened) await page.waitForTimeout(300);
  await page.locator(sel).first().click();
}

await page.goto(base + '/_panel-harness.html', { waitUntil: 'load' });
await page.waitForTimeout(200);

// ── 三、装成宿主：注册槽位、调用 apply ──────────────────────────
const boot = await page.evaluate(() => {
  const mod = window.__MP_MODULE__;
  if (!mod || typeof mod.factory !== 'function') return { err: 'client 未通过 __ModuleLoader__ 注册' };
  const React = window.React;
  const require = (name) => (name === 'react' ? React : undefined);
  // 分块协议的第二半：真实宿主给的是 require.async，插件点了「存 PDF」才拉
  // client.report.js 与 client.prose.js。这里过去只 mock 了 react，
  // 于是面板端的长文层从来没被加载过——断言量到的「长文」其实全是表格，
  // 紫微压缩率看着不达标，也是因为断语版压根没有长文可压。
  require.async = async (p) => {
    const url = String(p).replace(/^\.\//, '');
    const res = await fetch('/' + url);
    if (!res.ok) throw new Error('分块取不到：' + url + ' ' + res.status);
    const src = await res.text();
    const prev = window.__MP_MODULE__;
    (0, eval)(src); // 由块自身调 __ModuleLoader__.load 注册 factory
    const m = window.__MP_MODULE__;
    if (!m || m.chunk !== url || typeof m.factory !== 'function') {
      window.__MP_MODULE__ = prev;
      throw new Error('分块没注册 factory：' + url);
    }
    const out = m.factory(() => undefined);
    window.__MP_MODULE__ = prev;
    return out;
  };
  let plugin;
  try { plugin = mod.factory(require); } catch (e) { return { err: 'factory 抛错：' + e.message }; }
  if (!plugin || typeof plugin.apply !== 'function') return { err: 'factory 没返回 apply' };

  // 假槽位：真实宿主只接受已声明的槽位，这里对所有 key 都放行，
  // 但把「注册了什么、顺序如何」原样记下来——测的就是这层接线。
  const regs = [];
  window.__MP_REGS = regs;
  const slots = {
    register(opts, comp) {
      if (!opts || !opts.name) throw new Error('slot is not declared');
      regs.push({ name: opts.name, id: opts.id || '', order: opts.order, comp });
      return { dispose() {} };
    },
    inject(key, cb) { cb(); },
    spec() { return { kind: 'zone', scope: 'session' }; },
  };
  const ctxObj = {
    slots,
    effect(fn) { try { fn(); } catch (e) { console.error(e); } },
    get: (k) => (k === 'slots' ? slots : null),
  };
  try { plugin.apply(ctxObj); } catch (e) { return { err: 'apply 抛错：' + e.message }; }
  return {
    ok: true,
    inject: plugin.inject,
    names: regs.map((r) => r.name),
  };
});

ok(!boot.err, '插件能在宿主里完成注册', boot.err || (boot.names || []).join(' / '));
ok(Array.isArray(boot.inject) && boot.inject.includes('slots'), '插件声明依赖 slots', JSON.stringify(boot.inject));
ok((boot.names || []).includes('sidebar.panellist'), '侧栏入口已注册');
ok((boot.names || []).includes('main'), '主面板已注册');
ok((boot.names || []).includes('conversation.input.right'), '会话输入条桥已注册');

// ── 四、按宿主的做法把两个槽位画出来 ────────────────────────────
const mounted = await page.evaluate(() => {
  const React = window.React;
  const ReactDOM = window.ReactDOM;
  const h = React.createElement;
  const regs = window.__MP_REGS || [];
  const icon = regs.find((r) => r.name === 'sidebar.panellist');
  const main = regs.find((r) => r.name === 'main');
  if (!icon || !main) return { err: '槽位组件缺失' };

  function Host() {
    // 宿主侧栏没有「打开/关闭面板」的语义给插件：点图标就把面板挂到 main。
    const [open, setOpen] = React.useState(true);
    return h('div', { className: 'host' },
      h('aside', { id: 'sidebar' },
        h('button', {
          id: 'side-icon', type: 'button', 'aria-label': '命理排盘',
          onClick: () => setOpen((o) => !o),
        }, h(icon.comp, { size: 20, active: open }))),
      h('div', { id: 'main' }, open ? h(main.comp) : h('div', { id: 'panel-closed' }, '面板已收起')));
  }
  ReactDOM.createRoot(document.getElementById('root')).render(h(Host));
  return { ok: true };
});
ok(!mounted.err, '面板挂载成功', mounted.err || '');
await page.waitForTimeout(600);

const text = async (sel) => (await page.locator(sel).count()) ? (await page.locator(sel).first().innerText()).trim() : '';
const outLen = () => page.evaluate(() => (document.getElementById('main') || {}).innerHTML?.length || 0);
// 出盘后参数区是只读的（A4）：要改参数得先点「修改参数」。凡是「已经出过盘、还要继续填」的地方都先叫一次。
const unlockParams = async () => {
  const btn = page.locator('button.mp-btn').filter({ hasText: '修改参数' });
  if (await btn.count()) {
    await btn.first().click();
    await page.waitForTimeout(120);
  }
};

// 首屏（面板与单页同一套信息架构：四组卡片，每组先露 4 个）
ok((await page.locator('#side-icon svg').count()) === 1, '侧栏图标画出来了');
ok((await page.locator('.mp-start').count()) === 1, '主面板出现首屏');
ok((await page.locator('.mp-tgroup').count()) === 4, '首屏四组卡片', String(await page.locator('.mp-tgroup').count()));
ok((await text('.mp-start')).includes('问一件事'), '首屏分组标题正确');
const bootResult = await outLen();
ok(bootResult > 4000, '面板打开即排默认盘（紫微）', `${bootResult} 字符`);
const bootFull = await page.evaluate(() => {
  const fr = document.querySelector('#main #mp-full-read') || document.querySelector('#mp-full-read');
  if (!fr) return {
    missing: true,
    hasFull: !!window.__MP_FULL,
    hasBuilder: !!(window.Engine && window.Engine.buildZiweiFullRead),
    frClass: document.querySelectorAll('#main .mp-fr').length,
  };
  return {
    plates: fr.querySelectorAll('.mp-fr-plate').length,
    head: (fr.querySelector('.mp-fr-head') || {}).textContent || '',
    actions: fr.querySelectorAll('.mp-fr-action').length,
    evidence: fr.querySelectorAll('.mp-fr-ebox').length,
    tables: fr.querySelectorAll('.mp-fr-tbl table').length,
    dirty: /undefined|null|NaN/.test(fr.textContent || ''),
  };
});
ok(bootFull && bootFull.plates === 10, '紫微默认盘带十版全解', bootFull ? JSON.stringify(bootFull) : '缺失');
ok(bootFull && String(bootFull.head || '').includes('十版') && String(bootFull.head || '').includes('紫微全解'), '紫微全解头部写「十版」与系统名', bootFull && String(bootFull.head || ''));
ok(bootFull && bootFull.actions === 5 && !bootFull.dirty, '紫微全解五条对策且无脏串', bootFull ? `action=${bootFull.actions} dirty=${bootFull.dirty}` : '缺失');
ok(bootFull && bootFull.evidence >= 10, '紫微全解每版有依据块（≥10）', bootFull ? `evidence=${bootFull.evidence}` : '缺失');
ok(bootFull && bootFull.tables >= 10, '紫微全解补齐三方四正 / 六亲位 / 角色 / 压力线 / 十年 / 十二宫等表（≥10）', bootFull ? `tables=${bootFull.tables}` : '缺失');
{
  const vp = page.viewportSize() || { width: 1180, height: 900 };
  await page.setViewportSize({ width: 390, height: 900 });
  await page.waitForTimeout(400);
  const narrow = await page.evaluate(() => {
    const fr = document.querySelector('#mp-full-read');
    if (!fr) return { missing: true };
    return {
      over: [...fr.querySelectorAll('.mp-fr-plate')].map((p, i) => ({ i, d: p.scrollWidth - p.clientWidth })).filter((x) => x.d > 2),
      doc: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    };
  });
  ok(!narrow.missing && narrow.over.length === 0, '紫微全解 390 宽无横向溢出', JSON.stringify(narrow));
  await page.setViewportSize(vp);
  await page.waitForTimeout(300);
}
ok(!(await page.locator('.mp-err, .mp-wrap pre').count()), '没有渲染兜底/错误块');

// ── 四·一、存盘面图：优先走 DSH 桌面桥，拿到绝对路径；取消时给明确回执 ──
{
  await page.evaluate(() => {
    window.__SAVE_MODE = 'saved';
    window.__SAVE_CALLS = [];
    window.dshDesktop = {
      fileActions: {
        save: async (req) => {
          window.__SAVE_CALLS.push({ name: req.name, mediaType: req.mediaType, mode: req.mode, url: String(req.url).slice(0, 12) });
          return window.__SAVE_MODE === 'cancel'
            ? { status: 'cancelled' }
            : { status: 'saved', path: 'C:\\Users\\Administrator\\Documents\\烛微-盘面.png' };
        },
      },
    };
  });
  const longBtn = page.locator('button.mp-btn').filter({ hasText: '存盘面图' }).first();
  await longBtn.click();
  await page.waitForFunction(() => window.__SAVE_CALLS && window.__SAVE_CALLS.length, { timeout: 30000 }).catch(() => {});
  const saved = await page.evaluate(() => ({
    calls: window.__SAVE_CALLS || [],
    notice: (document.querySelector('.mp-note') || {}).textContent || '',
  }));
  const call = saved.calls[0] || {};
  ok(saved.calls.length === 1 && call.mode === 'saveAs' && call.mediaType === 'image/png' && /\.png$/.test(call.name || ''),
    '存盘面图 · 走桌面桥「另存为」并带 PNG 文件名', JSON.stringify(saved.calls));
  ok(saved.notice.includes('已保存') && saved.notice.includes('烛微-盘面.png'), '存盘面图 · 成功后显示绝对路径', saved.notice);

  await page.evaluate(() => { window.__SAVE_MODE = 'cancel'; window.__SAVE_CALLS = []; });
  await longBtn.click();
  await page.waitForFunction(() => window.__SAVE_CALLS && window.__SAVE_CALLS.length, { timeout: 30000 }).catch(() => {});
  await page.waitForTimeout(400);
  const cancelled = await page.evaluate(() => (document.querySelector('.mp-note') || {}).textContent || '');
  ok(cancelled.includes('已取消保存'), '存盘面图 · 用户在系统对话框取消时给明确回执', cancelled);
}

// ── 四·二、宿主面板「存 PDF」：真的打开精装预览，而不是只挂一个按钮 ──
{
  // 总览（front matter）两套全解都有：八字走 full-read.js，紫微走 full-read-ziwei.js 的
  // frontMatter: ['overview']。这里是八字的双版本断言，所以照样先切八字；
  // 紫微那一套在下面「四·三」单独测，别混在一起量。
  await openTool('bazi');
  await page.waitForTimeout(300);
  const castBtn = page.locator('button.mp-btn').filter({ hasText: '推演' }).first();
  ok((await castBtn.count()) >= 1, '「存 PDF」前置：切到八字看这人有排盘按钮');
  await castBtn.click();
  await page.waitForSelector('.pp-bz', { timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(800);

  const pdfBtn = page.locator('button.mp-btn').filter({ hasText: '存 PDF' }).first();
  ok((await pdfBtn.count()) === 1, '面板结果卡有「存 PDF」按钮');
  await pdfBtn.click();
  await page.waitForSelector('#mp-report', { timeout: 15000 }).catch(() => {});
  // Windows DSH：caption 区占 40px。预览根节点必须让出这段，否则「打印/关闭/深色/浅色」
  // 会落在最小化/最大化/关闭的点击热区里。
  await page.evaluate(() => document.documentElement.style.setProperty('--dsh-frame-chrome-top', '40px'));
  await page.waitForTimeout(250);
  const chrome = await page.evaluate(() => {
    const root = document.querySelector('#mp-report');
    const bar = root && root.querySelector('.mp-rt-bar');
    if (!root || !bar) return { missing: true };
    const rr = root.getBoundingClientRect();
    const br = bar.getBoundingClientRect();
    const hits = [...bar.querySelectorAll('button')].map((b) => {
      const r = b.getBoundingClientRect();
      const el = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
      return { t: b.textContent.trim(), hit: el && el.closest ? (el.closest('button') || {}).textContent : '' };
    }).filter((x) => x.hit !== x.t);
    return { rootTop: Math.round(rr.top), barTop: Math.round(br.top), miss: hits };
  });
  ok(!chrome.missing && chrome.rootTop >= 40 && chrome.barTop >= 40 && chrome.miss.length === 0,
    '预览让出 Windows 标题栏 40px，工具栏按钮全部可点', JSON.stringify(chrome));
  await page.evaluate(() => document.documentElement.style.removeProperty('--dsh-frame-chrome-top'));
  await page.waitForTimeout(150);
  const pdf = await page.evaluate(() => {
    const root = document.querySelector('#mp-report');
    if (!root) return { missing: true };
    return {
      sheets: root.querySelectorAll('.sheet').length,
      overview: !!root.querySelector('.ov'),
      ovIndex: [...root.querySelectorAll('.sheet')].findIndex((s) => s.querySelector('.ov')),
      pageFoot: (root.querySelector('.sf') || {}).textContent ? (root.querySelector('.sf').textContent || '').includes('烛微命盘') : false,
      overflow: [...root.querySelectorAll('.sheet')].filter((s) => s.scrollHeight - s.clientHeight > 1).length,
      overflowPages: [...root.querySelectorAll('.sheet')]
        .map((s) => ({ t: ((s.querySelector('.plate') || s.querySelector('h1') || {}).textContent || '').trim().slice(0, 16), d: s.scrollHeight - s.clientHeight, pf: (s.style.getPropertyValue('--pf')||'-') }))
        .filter((x) => x.d > 1),
    };
  });
  ok(!pdf.missing && pdf.sheets >= 21 && pdf.ovIndex === 1, '八字精装：总览紧跟封面（第 2 张），总页数 >= 21', JSON.stringify({ sheets: pdf.sheets, ovIndex: pdf.ovIndex }));
  ok(pdf.overview && pdf.pageFoot, '预览含 front matter 总览与页脚口径', JSON.stringify(pdf));
  ok(pdf.overflow === 0, '预览各页无纵向截断', JSON.stringify(pdf.overflowPages || pdf.overflow));

  // 双版本（0.90 M2）：切成断语版后，同一张盘的字必须明显变短，且证据块真的消失。
  // 这里最容易出的错是「缓存键只按外观存」——切了版还是旧 HTML，页面看起来完全正常，
  // 所以量的是【同一份缓存条目内的正文长度】，不是「有没有渲染」。
  const plain = await page.evaluate(async () => {
    const API = window.__MP_REPORT;
    const stage = document.querySelector('#mp-report .mp-rt-stage');
    if (!API || !API.setEdition || !stage) return { missing: true, hasApi: !!API };
    // 只量「版页」（带 .fr-title 的那几张）：封面、盘面、总览属于依据口径，
    // 它们本来就写「日主 / 大运 / 纳甲」，把它们算进来测的就不是断语版了。
    const frText = () => [...stage.querySelectorAll('.sheet')].filter((s) => s.querySelector('.fr-title') || s.querySelector('.fr-cont'))
      .map((s) => s.innerText).join('').replace(/\s+/g, '');
    // 总览是 front matter，两版都出：单独取它，因为 .fr-title 的筛选正好把它绕过去了
    const ovOf = () => [...stage.querySelectorAll('.sheet')].filter((s) => s.querySelector('.ov'))
      .map((s) => s.innerText).join('').replace(/\s+/g, '');
    const before = frText().length;
    const ovBefore = ovOf();
    const beforeSheets = stage.querySelectorAll('.sheet').length;
    const beforeEv = stage.querySelectorAll('.fr-ebox').length;
    API.setEdition('plain');
    await new Promise((r) => setTimeout(r, 700));
    const body = frText();
    const ovAfter = ovOf();
    const after = body.length;
    const afterSheets = stage.querySelectorAll('.sheet').length;
    const afterEv = stage.querySelectorAll('.fr-ebox').length;
    const pct = [...stage.querySelectorAll('.sheet')].filter((s) => s.querySelector('.fr-title') || s.querySelector('.fr-cont'))
      .flatMap((s) => [...s.querySelectorAll('.fr-conf, .fr-tl em')]).filter((e) => /%/.test(e.textContent || '')).length;
    const terms = ['用神', '忌神', '日主', '格局', '财星', '官星', '印星', '食伤', '比劫', '藏干', '透干', '得令', '失令', '通根', '长生', '墓库', '空亡', '伏神', '世应', '纳甲', '文昌', '天乙', '大运']
      .filter((w) => (body + ovAfter).includes(w));
    // 再切回依据版：同一份 html 不能是切版时算出来的残页
    API.setEdition('evidence');
    await new Promise((r) => setTimeout(r, 700));
    const back = frText().length;
    const ovBack = ovOf();
    return { before, after, beforeSheets, afterSheets, beforeEv, afterEv, pct, terms, back, ed: API.edition(),
      ovBefore: ovBefore.length, ovAfter: ovAfter.length, ovChanged: ovBefore !== ovAfter, ovBackSame: ovBack === ovBefore };
  });
  ok(!plain.missing, '预览里能切版（__MP_REPORT.setEdition 就位）', JSON.stringify(plain));
  ok(plain.after > 0 && plain.after / plain.before <= 0.85,
    '断语版正文比依据版短 15% 以上（不是同一份旧 HTML）',
    `依据 ${plain.before} 字 → 断语 ${plain.after} 字（${(plain.after / plain.before).toFixed(3)}）`);
  ok(plain.afterEv === 0 && plain.beforeEv > 0, '断语版不出证据块，依据版有', `依据 ${plain.beforeEv} → 断语 ${plain.afterEv}`);
  ok(plain.pct === 0, '断语版不给百分比置信度', `${plain.pct} 处`);
  ok(plain.terms.length === 0, '断语版正文不出现术语（含总览页）', JSON.stringify(plain.terms));
  ok(plain.ovBefore > 0 && plain.ovChanged && plain.ovAfter > 0,
    '断语版的总览换成了白话（不是把依据版总览原样留着）',
    `总览 ${plain.ovBefore} 字 → ${plain.ovAfter} 字，changed=${plain.ovChanged}`);
  ok(plain.ovBackSame, '切回依据版，总览也回到原样（缓存键含版别）', `back=${plain.ovBackSame}`);
  ok(Math.abs(plain.back - plain.before) <= 2, '切回依据版拿到的是原长文（缓存键含版别）',
    `依据 ${plain.before} → 切回 ${plain.back}`);

  // 界面层（0.90 M2）：上面那组断言走的是 __MP_REPORT.setEdition，用户真正点的是
  // 工具栏按钮。API 能切不等于按钮接上了——onClick 少了分支的话，按钮点下去纹丝不动，
  // 而那八条 API 断言照样全绿。所以这里必须走 .click()。
  const ui = await page.evaluate(async () => {
    const bar = document.querySelector('#mp-report .mp-rt-bar');
    if (!bar) return { missing: true };
    const btns = [...bar.querySelectorAll('[data-rt-edition]')];
    if (btns.length !== 2) return { count: btns.length, labels: btns.map((b) => b.textContent.trim()) };
    const plainBtn = bar.querySelector('[data-rt-edition="plain"]');
    const evBtn = bar.querySelector('[data-rt-edition="evidence"]');
    const stage = document.querySelector('#mp-report .mp-rt-stage');
    const frLen = () => [...stage.querySelectorAll('.sheet')].filter((s) => s.querySelector('.fr-title') || s.querySelector('.fr-cont'))
      .map((s) => (s.textContent || '').replace(/\s+/g, '')).join('').length;
    const before = frLen();
    plainBtn.click();
    await new Promise((r) => setTimeout(r, 700));
    const afterClick = {
      ed: window.__MP_REPORT.edition(),
      plainPressed: plainBtn.getAttribute('aria-pressed'),
      evPressed: evBtn.getAttribute('aria-pressed'),
      len: frLen(),
    };
    evBtn.click();
    await new Promise((r) => setTimeout(r, 700));
    return { count: 2, before, afterClick, restored: window.__MP_REPORT.edition(), back: frLen() };
  });
  ok(!ui.missing && ui.count === 2, '工具栏有版别两档（依据版 / 断语版）', JSON.stringify(ui));
  ok(ui.afterClick && ui.afterClick.ed === 'plain' && ui.afterClick.plainPressed === 'true' && ui.afterClick.evPressed === 'false',
    '点「断语版」真的切过去，高亮跟着走', JSON.stringify(ui.afterClick));
  ok(ui.afterClick && ui.afterClick.len > 0 && ui.afterClick.len / ui.before <= 0.9,
    '点按钮切出来的断语版正文明显变短（不是点了没反应的旧 HTML）',
    `${ui.before} → ${ui.afterClick && ui.afterClick.len} 字`);
  ok(ui.restored === 'evidence' && Math.abs((ui.back || 0) - (ui.before || 0)) <= 2,
    '点回「依据版」复原原长文', `ed=${ui.restored} ${ui.before} → ${ui.back}`);

  // 三档宽度：版别那组是第七格，最窄一档最容易把它挤到别的控件上或者顶出工具栏。
  // 量的是矩形相交，不是「看起来还行」——重叠时按钮仍然可点，肉眼却已经错位。
  const geo = [];
  for (const vw of [1280, 820, 520]) {
    await page.setViewportSize({ width: vw, height: 900 });
    await page.waitForTimeout(300);
    geo.push(await page.evaluate((w) => {
      const bar = document.querySelector('#mp-report .mp-rt-bar');
      if (!bar) return { vw: w, missing: true };
      const br = bar.getBoundingClientRect();
      const items = [...bar.querySelectorAll('button')].map((b) => {
        const r = b.getBoundingClientRect();
        return { t: b.textContent.trim().slice(0, 6), x: r.x, y: r.y, right: r.right, bottom: r.bottom };
      });
      const overlaps = [];
      for (let i = 0; i < items.length; i++) {
        for (let j = i + 1; j < items.length; j++) {
          const a = items[i]; const b = items[j];
          if (a.x < b.right - 1 && b.x < a.right - 1 && a.y < b.bottom - 1 && b.y < a.bottom - 1) {
            overlaps.push(a.t + '×' + b.t);
          }
        }
      }
      const outside = items.filter((it) => it.right > br.right + 1 || it.bottom > br.bottom + 1 || it.x < br.x - 1).map((it) => it.t);
      return { vw: w, n: items.length, barH: Math.round(br.height), overlaps, outside };
    }, vw));
  }
  await page.setViewportSize({ width: 1180, height: 900 });
  await page.waitForTimeout(200);
  // 520 档是三行（外观 / 版别 / 打印），实测 123px：手机上工具栏高一行是正常的，
  // 但不能超过 140——再高就吃掉纸面了。
  const geoBad = geo.filter((g) => g.missing || g.overlaps.length || g.outside.length || g.barH > 140);
  ok(geoBad.length === 0, '三档宽度（1280/820/520）工具栏按钮不互相压、不出框',
    JSON.stringify(geoBad.length ? geoBad : geo.map((g) => `${g.vw}:${g.n}btn/${g.barH}px`)));

  await page.locator('[data-rt="close"]').click();
  await page.waitForTimeout(300);
  ok((await page.locator('#mp-report').count()) === 0, '关闭预览后回到面板');
  ok((await page.locator('#main .mp-card').count()) >= 1, '关闭预览后面板结果还在');
}

// ── 四·三、紫微的存 PDF：两版都要有 ───────────────────────────
// 紫微有自己的一套断语词表（engine/prose-ziwei.js），和八字那套是分开的，
// 所以和八字一样排两版。这里要证四件容易悄悄坏掉的事：工具栏出现版别两档、
// 依据版长文完整且没混进八字那套句子、切断语版确实变短变薄、切完能回到依据版。
{
  await openTool('ziwei');
  await page.waitForTimeout(250);
  await page.locator('button.mp-btn').filter({ hasText: '推演' }).first().click();
  await page.waitForTimeout(1200);
  const zwPdf = page.locator('button.mp-btn').filter({ hasText: '存 PDF' }).first();
  ok((await zwPdf.count()) === 1, '紫微结果卡也有「存 PDF」');
  await zwPdf.click();
  await page.waitForSelector('#mp-report', { timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const zwUi = await page.evaluate(async () => {
    const API = window.__MP_REPORT;
    const stage = document.querySelector('#mp-report .mp-rt-stage');
    if (!API || !stage) return { missing: true };
    const edBtns = document.querySelectorAll('#mp-report [data-rt-edition]').length;
    // 长文层是否到位：两块都由 client.prose.js 提供，缺一块就整版没有长文，
    // 页面上看是「表格都在、字数不够」，很容易误判成压缩率不达标。
    const layer = { prose: !!window.__MP_PROSE, zw: !!window.__MP_PROSE_ZW,
      of: !!(window.__MP_PROSE && typeof window.__MP_PROSE.proseOf === 'function') };
    // 版页 = 带 .fr-title 或续页 .fr-cont 的那几张
    const frText = () => [...stage.querySelectorAll('.sheet')]
      .filter((s) => s.querySelector('.fr-title') || s.querySelector('.fr-cont'))
      .map((s) => s.innerText).join('').replace(/\s+/g, '');
    const before = frText();
    const beforeSheets = stage.querySelectorAll('.sheet').length;
    API.setEdition('plain');
    await new Promise((r) => setTimeout(r, 900));
    const after = frText();
    const afterSheets = stage.querySelectorAll('.sheet').length;
    // 八字那套的专属词：紫微页里出现任何一个都说明长文串了
    const baziWords = ['日主', '十神', '藏干', '透干', '食伤', '比劫', '月令', '四柱', '纳音']
      .filter((w) => before.includes(w));
    // 紫微自己的词：至少命中两个，证明这确实是紫微长文而不是空页
    const zwWords = ['命宫', '大限', '四化', '来因', '三方四正', '宫位', '庙旺'].filter((w) => before.includes(w));
    return { edBtns, layer, beforeLen: before.length, afterLen: after.length, beforeSheets, afterSheets,
      baziWords, zwWords, hasUndef: /undefined|NaN|\[object/.test(before) };
  });
  ok(!zwUi.missing, '紫微预览能取到 stage 与 API', JSON.stringify(zwUi).slice(0, 300));
  ok(zwUi.edBtns === 2, '紫微预览也有版别两档', String(zwUi.edBtns));
  ok(zwUi.beforeLen > 3000, '紫微版页有长文（不是只剩表格）', zwUi.beforeLen + ' 字');
  ok(zwUi.baziWords.length === 0, '紫微长文没混进八字那套句子', JSON.stringify(zwUi.baziWords));
  ok(zwUi.zwWords.length >= 2, '紫微长文用的是自己的词汇', JSON.stringify(zwUi.zwWords));
  ok(!zwUi.hasUndef, '紫微长文无 undefined / NaN');
  ok(zwUi.afterLen < zwUi.beforeLen * 0.75, '切到断语版确实变短（不是没切换）',
    `依据 ${zwUi.beforeLen} → 断语 ${zwUi.afterLen}（${(zwUi.afterLen / zwUi.beforeLen).toFixed(3)}）`);
  ok(zwUi.afterSheets < zwUi.beforeSheets, '断语版页数更少', `${zwUi.beforeSheets} → ${zwUi.afterSheets}`);
  await page.locator('[data-rt="close"]').click();
  await page.waitForTimeout(300);
}
// ── 五、八字：点卡片 → 排盘 → 出结果 ────────────────────────────
await openTool('bazi');
await page.waitForTimeout(200);
ok((await page.locator('.mp-btn').filter({ hasText: '推演' }).count()) >= 1, '切到八字后有「排盘」按钮');
await page.locator('button.mp-btn').filter({ hasText: '推演' }).first().click();
await page.waitForSelector('.pp-bz', { timeout: 15000 }).catch(() => {});
ok((await page.locator('.pp-bz').count()) === 1, '八字盘面渲染出来了');
ok((await text('#main')).includes('先说结论'), '盘面上方先给一段人话（面板同样生效）');
ok((await page.locator('.mp-br').count()) === 1, '「先说结论」方框只渲染一次');
ok((await page.locator('.pp-bz').count()) === 1 && /年柱/.test(await text('.pp-bz')), '盘面含四柱表头', (await text('.pp-bz')).slice(0, 40));

const hist = await page.evaluate(() => {
  try { return JSON.parse(localStorage.getItem('dsh-metaphysics/history-v1') || '[]'); } catch (e) { return null; }
});
ok(Array.isArray(hist) && hist.length >= 1, '排过的盘进了本地历史', JSON.stringify(hist && hist.slice(0, 1)).slice(0, 80));
ok(await page.locator('.mp-recent-list .mp-rc').count() >= 1, '首屏「最近用过」出现该条目');

// ── 五·一、落款：解读收起时也得看得见，且每份报告只有一处 ───────────
// 落款以前塞在 .mp-it-wrap 里，窄屏默认 folded 时整块隐藏（八字、紫微就看不到品牌）。
// 现在它是 compose 的 sign 段；这里手动把解读折起来，证明它不跟着消失。
{
  const readSig = () => page.evaluate(() => {
    const card = document.querySelector('#main .mp-card');
    if (!card) return null;
    const all = [...card.querySelectorAll('.mp-sig')];
    const el = all[0];
    const r = el ? el.getBoundingClientRect() : null;
    const it = card.querySelector('.mp-it');
    return {
      n: all.length,
      inWrap: !!(el && el.closest('.mp-it-wrap')),
      visible: !!(el && el.offsetParent !== null && r.width > 0 && r.height > 0),
      wx: !!(el && el.querySelector('[data-mp-qr="wx"]')),
      note: !!(el && el.querySelector('.mp-sig-note')),
      wxLive: !!(window.__PP && typeof window.__PP.wxQrLive === 'function' && window.__PP.wxQrLive()),
      folded: !!(it && it.classList.contains('folded')),
    };
  });
  ok((await readSig()) && (await readSig()).n === 1, '面板 · 八字报告只有一处落款', JSON.stringify(await readSig()));
  const itBox = page.locator('#main .mp-card .mp-it').first();
  if (await itBox.count() && !(await readSig()).folded) await page.locator('#main .mp-card .mp-it-head').first().click();
  await page.waitForTimeout(120);
  const foldedSig = await readSig();
  ok(foldedSig && foldedSig.folded && !foldedSig.inWrap && foldedSig.visible
    && (foldedSig.wxLive ? foldedSig.wx : (foldedSig.note && !foldedSig.wx)),
    `面板 · 解读收起后落款仍可见（${foldedSig && foldedSig.wxLive ? '含微信群按钮' : '含群码过期说明'}）`, JSON.stringify(foldedSig));
  // 折回去，后面的用例按原状态继续
  if (foldedSig && foldedSig.folded) await page.locator('#main .mp-card .mp-it-head').first().click();
  await page.waitForTimeout(80);
}

// ── 五·五、日期框逐字输入：中间态不能被父组件回写截断 ──────────────
// 掩码把「1990-05-1」解析成合法日期后，若边敲边 onChange，父组件回写 value 会把
// 刚敲的 2 冲掉，最终静默变成 1 日。page.fill 一次写整串测不出来，这里用真键盘。
{
  // 出盘后参数区是只读的（要点「修改参数」才解锁），这里先解锁再敲
  await unlockParams();
  const dateInput = page.locator('#main label.mp-field:has(span:text-is("出生日期（公历）")) input');
  const timeInput = page.locator('#main label.mp-field:has(span:text-is("出生时刻")) input');
  await unlockParams();
  await timeInput.fill('14:30');
  await dateInput.click();
  await page.keyboard.press('Control+A');
  await page.keyboard.press('Delete');
  await page.keyboard.type('1990051', { delay: 40 });
  const mid = await dateInput.inputValue();
  ok(mid === '1990-05-1', '面板 · 打到一半的「1990-05-1」原样保留', mid);
  await page.keyboard.type('2', { delay: 40 });
  const full = await dateInput.inputValue();
  ok(full === '1990-05-12', '面板 · 接着敲 2 补成 12 日（不是 1 日）', full);

  // 不先失焦、直接点排盘：失焦提交要先于点击生效，排的必须是 12 日那张
  await page.locator('button.mp-btn').filter({ hasText: '推演' }).first().click();
  await page.waitForSelector('#main .pp-bz', { timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(500);
  const typedHist = await page.evaluate(() => {
    try { return JSON.parse(localStorage.getItem('dsh-metaphysics/history-v1') || '[]')[0] || null; } catch (e) { return null; }
  });
  ok(typedHist && typedHist.date === '1990-05-12', '面板 · 直接点排盘用的是刚敲的 12 日', JSON.stringify(typedHist && typedHist.date));
}

// ── 五·六、看示例：历史条目记的是示例盘自己的参数 ──────────────────
// 切体系 / 看示例都是「同一个 handler 里先 setState 再 run」，历史若读渲染闭包里的
// 旧 state，就会把上一张盘的性别、出生地记到示例盘名下，点回来排成另一个人。
{
  // 先把表单改成明显的另一组值，确保示例盘的参数与它不同
  await unlockParams();
  const dateInput = page.locator('#main label.mp-field:has(span:text-is("出生日期（公历）")) input');
  const addrInput = page.locator('#main label.mp-field:has(span.mp-lbl:text-matches("出生地")) input');
  const genderSel = page.locator('#main label.mp-field:has(span:text-is("性别")) select');
  await unlockParams();
  await dateInput.fill('1977-02-03');
  await unlockParams();
  await genderSel.selectOption('female');
  await unlockParams();
  await addrInput.fill('广东广州');
  await page.locator('button.mp-btn').filter({ hasText: '看示例' }).first().click();
  await page.waitForSelector('#main .pp-bz', { timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(700);
  const sampleHist = await page.evaluate(() => {
    try { return JSON.parse(localStorage.getItem('dsh-metaphysics/history-v1') || '[]')[0] || null; } catch (e) { return null; }
  });
  ok(sampleHist && sampleHist.date === '1990-05-12' && sampleHist.gender === 'male'
    && sampleHist.address === '河北石家庄', '面板 · 示例盘的历史条目是示例盘自己的参数',
  JSON.stringify(sampleHist && { d: sampleHist.date, g: sampleHist.gender, a: sampleHist.address }));
}

// ── 五·七、合盘重放：对方生日是这张盘的输入 ──────────────────────
// 历史只记主方生日时，改过对方资料再点旧条目，会拿表单里此刻的对方重排——
// 排出来的已不是当初看的那张盘，而且两条不同对方的盘还会被当成重复条目顶掉。
{
  await openTool('hepan');
  await page.waitForTimeout(700);
  const pDateInput = page.locator('#main label.mp-field:has(span:text-is("对方出生日期")) input');
  const pTimeInput = page.locator('#main label.mp-field:has(span:text-is("对方出生时刻")) input');
  const hpRun = async () => {
    // 合盘的主按钮写的是「合盘」，不是「排盘」
    await page.locator('button.mp-btn').filter({ hasText: /排盘|合盘/ }).first().click();
    await page.waitForTimeout(1300);
    return page.evaluate(() => {
      try { return JSON.parse(localStorage.getItem('dsh-metaphysics/history-v1') || '[]')[0] || null; } catch (e) { return null; }
    });
  };
  await unlockParams();
  await pDateInput.fill('1993-03-08');
  await unlockParams();
  await pTimeInput.fill('09:15');
  const first = await hpRun();
  ok(first && first.kind === 'hepan' && first.partnerDate === '1993-03-08' && first.partnerTime === '09:15',
    '面板 · 合盘历史记住对方生日与时刻', JSON.stringify(first && { d: first.partnerDate, t: first.partnerTime }));
  // 换成另一个对方再排：两条盘输入不同，不应被去重合并
  await unlockParams();
  await pDateInput.fill('1988-11-20');
  await unlockParams();
  await pTimeInput.fill('20:30');
  const second = await hpRun();
  ok(second && second.partnerDate === '1988-11-20', '面板 · 换对方后记下新的那张', JSON.stringify(second && second.partnerDate));
  const histNow = await page.evaluate(() => {
    try { return JSON.parse(localStorage.getItem('dsh-metaphysics/history-v1') || '[]'); } catch (e) { return []; }
  });
  const hpEntries = histNow.filter((x) => x && x.kind === 'hepan');
  ok(hpEntries.some((x) => x.partnerDate === '1993-03-08') && hpEntries.some((x) => x.partnerDate === '1988-11-20'),
    '面板 · 不同对方的合盘各占一条历史（未互相顶掉）', `${hpEntries.length} 条合盘`);
  // 点回第一张：表单里的对方资料必须跟着还原，重排的才是当初那张盘
  const backIdx = histNow.findIndex((x) => x && x.kind === 'hepan' && x.partnerDate === '1993-03-08');
  await page.locator('.mp-hist-item').nth(backIdx).click();
  await page.waitForTimeout(1300);
  const back = {
    date: await pDateInput.inputValue().catch(() => ''),
    time: await pTimeInput.inputValue().catch(() => ''),
  };
  ok(back.date === '1993-03-08' && back.time === '09:15', '面板 · 点历史重放会还原对方生日与时刻', JSON.stringify(back));
  // 回到八字 tab，后面的用例按八字面板继续
  await openTool('bazi');
  await page.waitForTimeout(600);
}

// ── 五·八、真太阳时 / 晚子时：开关也是这张盘的输入 ─────────────────
// 历史若不记这两个开关，重放时就跟着表单此刻的勾选走，同一张盘换个排法。
{
  await unlockParams();
  const tsBox = page.locator('#main .mp-checks label').filter({ hasText: '真太阳时' }).locator('input');
  const lateBox = page.locator('#main .mp-checks label').filter({ hasText: '晚子时换日' }).locator('input');
  ok((await tsBox.count()) === 1 && (await lateBox.count()) === 1, '面板 · 有真太阳时与晚子时开关');
  const dateInput = page.locator('#main label.mp-field:has(span:text-is("出生日期（公历）")) input');
  const timeInput = page.locator('#main label.mp-field:has(span:text-is("出生时刻")) input');
  await unlockParams();
  await dateInput.fill('1991-08-08');
  // 选在时辰边界上：关掉真太阳时是辰时，开着（河北经度偏西约 22 分钟）退回卯时
  await unlockParams();
  await timeInput.fill('08:10');
  await unlockParams();
  await tsBox.uncheck();
  await unlockParams();
  await lateBox.uncheck();
  await page.locator('button.mp-btn').filter({ hasText: '推演' }).first().click();
  await page.waitForTimeout(1300);
  const offEntry = await page.evaluate(() => {
    try { return JSON.parse(localStorage.getItem('dsh-metaphysics/history-v1') || '[]')[0] || null; } catch (e) { return null; }
  });
  ok(offEntry && offEntry.trueSolar === false && offEntry.lateZi === false,
    '面板 · 历史条目记下真太阳时与晚子时', JSON.stringify(offEntry && { ts: offEntry.trueSolar, lz: offEntry.lateZi }));
  const chartOff = await page.evaluate(() => {
    const t = document.querySelector('#main .pp-bz');
    return t ? t.innerText.replace(/\s+/g, ' ').trim() : '';
  });
  // 表单拨回默认（两个都开），再点历史：重排必须按条目当时关着的算
  await unlockParams();
  await tsBox.check();
  await unlockParams();
  await lateBox.check();
  await page.locator('.mp-hist-item').first().click();
  await page.waitForTimeout(1300);
  ok(!(await tsBox.isChecked()) && !(await lateBox.isChecked()), '面板 · 点历史重放会还原两个开关');
  const chartBack = await page.evaluate(() => {
    const t = document.querySelector('#main .pp-bz');
    return t ? t.innerText.replace(/\s+/g, ' ').trim() : '';
  });
  ok(chartOff && chartBack === chartOff, '面板 · 重放回来的是同一张盘', chartBack.slice(0, 32));
  await unlockParams();
  await tsBox.check();
  await unlockParams();
  await lateBox.check();
}

// ── 五·九、人生K线：出生地同样进真太阳时 ──────────────────────────
// K 线页是出生盘，表单给了出生地与真太阳时开关；只对八字传地址会让同一份输入
// 在两张表里算出不同的时柱。
{
  await unlockParams();
  await openTool('trend');
  await page.waitForTimeout(700);
  const dateInput = page.locator('#main label.mp-field:has(span:text-is("出生日期（公历）")) input');
  const timeInput = page.locator('#main label.mp-field:has(span:text-is("出生时刻")) input');
  const addrInput = page.locator('#main label.mp-field:has(span.mp-lbl:text-matches("出生地")) input');
  await unlockParams();
  await dateInput.fill('1991-08-08');
  await unlockParams();
  await timeInput.fill('08:10');
  await unlockParams();
  await addrInput.fill('');
  // 人生K线的主按钮写的是「起卦」
  await page.locator('#main .mp-actions button.mp-btn').last().click();
  await page.waitForTimeout(1600);
  const klNo = await text('.mp-kline');
  await unlockParams();
  await addrInput.fill('河北石家庄');
  await page.locator('#main .mp-actions button.mp-btn').last().click();
  await page.waitForTimeout(1600);
  const klYes = await text('.mp-kline');
  ok(klNo.length > 100 && klYes !== klNo, '面板 · 人生K线也把出生地换算成真太阳时', klYes.slice(0, 40));
  await unlockParams();
  await addrInput.fill('');
  await openTool('bazi');
  await page.waitForTimeout(500);
}

// ── 五·十、择日：所办事项也是这张盘的输入，历史按事项分开记 ──────────
// 只看日期会把「开业」和「嫁娶」两种择日当成同一条历史：点旧的回来，
// 下拉还停在后一次的事项上，排出来的已是另一件事。
{
  await unlockParams();
  await openTool('zeri');
  await page.waitForTimeout(600);
  const dateInput = page.locator('#main label.mp-field:has(span:text-is("日期（公历）")) input');
  const taskSel = page.locator('#main label.mp-field:has(span:text-is("所办事项")) select');
  const candInput = page.locator('#main label.mp-field:has(span:has-text("候选日")) input');
  // 填候选日才走并排表（区间模式是文字版）：候选日本身也是这张盘的输入
  const zeriRun = async () => {
    await page.locator('#main .mp-actions button.mp-btn').last().click();
    await page.waitForTimeout(1300);
    return page.evaluate(() => {
      const t = document.querySelector('#main .mp-zr');
      return t ? t.innerText.replace(/\s+/g, ' ').trim() : '';
    });
  };
  await unlockParams();
  await dateInput.fill('2026-12-01');
  await unlockParams();
  await candInput.fill('2026-12-01, 2026-12-08, 2026-12-15');
  await unlockParams();
  await taskSel.selectOption('开业');
  const kaiye = await zeriRun();
  ok(kaiye.length > 100 && kaiye.includes('开业'), '面板 · 择日按所办事项出结果', kaiye.slice(0, 40));
  const firstZeri = await page.evaluate(() => {
    try { return JSON.parse(localStorage.getItem('dsh-metaphysics/history-v1') || '[]')[0] || null; } catch (e) { return null; }
  });
  ok(firstZeri && firstZeri.kind === 'zeri' && firstZeri.task === '开业',
    '面板 · 择日历史记住所办事项', JSON.stringify(firstZeri && { k: firstZeri.kind, t: firstZeri.task }));
  await unlockParams();
  await taskSel.selectOption('嫁娶');
  const jiaqu = await zeriRun();
  ok(jiaqu !== kaiye, '面板 · 换事项后结果不同', jiaqu.slice(0, 40));
  const zeriHist = await page.evaluate(() => {
    try { return JSON.parse(localStorage.getItem('dsh-metaphysics/history-v1') || '[]'); } catch (e) { return []; }
  });
  const zeriEntries = zeriHist.filter((x) => x && x.kind === 'zeri');
  ok(zeriEntries.some((x) => x.task === '开业') && zeriEntries.some((x) => x.task === '嫁娶'),
    '面板 · 不同事项各占一条择日历史（未互相顶掉）', `${zeriEntries.length} 条择日`);
  // 点回「开业」那条：下拉与结果都要回到当初那张
  const backIdx = zeriHist.findIndex((x) => x && x.kind === 'zeri' && x.task === '开业');
  await page.locator('.mp-hist-item').nth(backIdx).click();
  await page.waitForTimeout(1300);
  const taskBack = await taskSel.inputValue().catch(() => '');
  const zeriBack = await page.evaluate(() => {
    const t = document.querySelector('#main .mp-zr');
    return t ? t.innerText.replace(/\s+/g, ' ').trim() : '';
  });
  ok(taskBack === '开业', '面板 · 点历史重放还原所办事项', taskBack);
  ok(zeriBack === kaiye, '面板 · 重放回来的是同一张择日盘', zeriBack.slice(0, 40));
  // 回到八字 tab，后面的用例按八字面板继续
  await openTool('bazi');
  await page.waitForTimeout(500);
}

// ── 六、面板独有：时辰未知的勾选联动 ────────────────────────────
const huLabel = page.locator('label.mp-chk').filter({ hasText: '时辰未知' });
ok((await huLabel.count()) === 1, '八字面板出现「时辰未知」勾选（单页是另一套控件）');
await unlockParams();
await huLabel.locator('input').check();
await page.waitForTimeout(150);
const timeDisabled = await page.evaluate(() => {
  const t = document.querySelector('#main input[type="time"]');
  return t ? t.disabled : null;
});
ok(timeDisabled === true, '勾上后时刻框被禁用（不让人以为还要填）');
await page.locator('button.mp-btn').filter({ hasText: '推演' }).first().click();
await page.waitForTimeout(1200);
const baziText = await text('#main');
const baziHtml = await page.evaluate(() => document.getElementById('main').innerHTML);
ok(baziText.includes('时柱暂缺'), '三柱盘写明「时柱暂缺」', baziText.slice(0, 160).replace(/\s+/g, ' '));
ok(!/12:00/.test(baziHtml), '结果里不出现 12:00 占位钟点', (baziHtml.match(/.{60}12:00.{60}/) || [''])[0]);
const colCount = await page.evaluate(() => document.querySelectorAll('#main table.pp-bz tbody tr:first-child td[data-c]').length);
ok(colCount === 3, '盘面只画三列', String(colCount));
ok(!/\bnull\b|undefined|NaN/.test(baziText), '结果里没有 null / undefined / NaN');

// ── 六·五、生时校正：候选时辰绑定「这张盘」──────────────────────────
// 单页 e2e-dom 已钉过两条（换盘清空、改地址不重排不串），面板是独立容器层：
// go() 里 setRectRes(null) 的时机、runRectify 取 result.* 而非表单值，都得单独验。
// 对应 docs/渲染链检查清单.md 检查表第 9、10 项。
{
  await unlockParams();
  // 上一段勾了「时辰未知」，先取消，排一张正常的八字盘
  const hu2 = page.locator('label.mp-chk').filter({ hasText: '时辰未知' });
  if (await hu2.count()) await hu2.locator('input').uncheck();
  const dateEl2 = page.locator('#main label.mp-field:has(span:text-is("出生日期（公历）")) input');
  const addrEl2 = page.locator('#main label.mp-field:has(span.mp-lbl:text-matches("出生地")) input');
  const rectBtn = page.locator('#main button.mp-btn').filter({ hasText: '计算候选时辰' });
  const rectText = () => page.evaluate(() => {
    const el = document.querySelector('#main .mp-rect-out');
    return el ? el.innerText.replace(/\s+/g, ' ').trim() : '';
  });
  const reRun = async (date) => {
    await unlockParams();
    await dateEl2.fill(date);
    await page.locator('button.mp-btn').filter({ hasText: '推演' }).first().click();
    await page.waitForSelector('#main .pp-bz', { timeout: 15000 }).catch(() => {});
    await page.waitForTimeout(500);
  };
  await reRun('1990-05-12');
  ok((await rectBtn.count()) === 1, '面板 · 八字有「计算候选时辰」按钮');
  await rectBtn.click();
  await page.waitForTimeout(400);
  const firstRect = await rectText();
  ok(firstRect.length > 20, '面板 · 生时校正给出候选时辰', firstRect.slice(0, 40));

  // 9：换一张盘，旧候选不能贴到新盘上（go() 的 setRectRes(null) 要生效）
  await reRun('1985-06-15');
  ok((await rectText()) === '', '面板 · 换一张盘后旧的候选时辰不残留', (await rectText()).slice(0, 40));

  // 10：只改出生地、不重排，候选仍按这张盘自己的输入（runRectify 读 result.address）
  await reRun('1990-05-12');
  await rectBtn.click();
  await page.waitForTimeout(400);
  const beforeAddr = await rectText();
  await unlockParams();
  await addrEl2.fill('河北石家庄');
  await rectBtn.click();
  await page.waitForTimeout(400);
  const afterAddr = await rectText();
  ok(beforeAddr.length > 20 && afterAddr === beforeAddr,
    '面板 · 改出生地不重排时候选时辰仍按这张盘的输入', afterAddr.slice(0, 40));
  await unlockParams();
  await addrEl2.fill('');
}

// ── 六·六、八字卡四块：称骨 / 婚姻 / 人生六面 / 一眼看 ──────────────
// 这四块全在共用层（panel-kit 的 baziHTML），但面板侧多一道工序：称骨不在 chart 分块里，
// 要靠 go() 里的 ensureEngine('chenggu') 按需拉一次，拉不到就被 catch 吞成 null ——
// 既不报错也不出卡。0.76 就栽在这上面（CHART_STACK 缺 chenggu），而页面全程无报错，
// 只有查 DOM 里到底有没有才守得住。对应 docs/渲染链检查清单.md 第 16 项。
{
  const errsBefore16 = errors.length;
  await unlockParams();
  const dateEl16 = page.locator('#main label.mp-field:has(span:text-is("出生日期（公历）")) input');
  const timeEl16 = page.locator('#main label.mp-field:has(span:text-is("出生时刻")) input');
  await unlockParams();
  await dateEl16.fill('1990-05-12');
  await unlockParams();
  await timeEl16.fill('14:30');
  const hu16 = page.locator('label.mp-chk').filter({ hasText: '时辰未知' });
  if (await hu16.count()) await hu16.locator('input').uncheck();
  await unlockParams();
  await page.locator('button.mp-btn').filter({ hasText: '推演' }).first().click();
  await page.waitForSelector('#main .pp-bz', { timeout: 15000 }).catch(() => {});
  // 称骨是异步拉分块后才补上的，等它出现再判断，别拿「刚排完那一刻」当结论
  await page.waitForFunction(() => {
    const h = (document.getElementById('main') || {}).innerHTML || '';
    return h.includes('mp-bzcg');
  }, null, { timeout: 12000 }).catch(() => {});
  const got16 = await page.evaluate(() => {
    const h = (document.getElementById('main') || {}).innerHTML || '';
    const one = document.querySelector('#main [aria-label="一眼看"]');
    return {
      bzcg: h.includes('mp-bzcg') && h.includes('袁天罡称骨'),
      mar: h.includes('mp-mar'),
      life: h.includes('mp-life'),
      faces: (h.match(/data-face="/g) || []).length,
      one: one ? one.textContent.trim() : '',
    };
  });
  ok(got16.bzcg, '面板 · 八字卡带称骨（chenggu 分块按需拉到）');
  ok(got16.mar, '面板 · 八字卡带婚姻');
  ok(got16.life && got16.faces === 6, '面板 · 八字卡带人生六面（六张）', String(got16.faces));
  ok(/一眼看/.test(got16.one) && got16.one.length > 12, '面板 · 首屏「一眼看」有字', got16.one.slice(0, 50));
  ok(errors.length === errsBefore16, '面板 · 四块渲染无新增 JS 报错', errors.slice(errsBefore16, errsBefore16 + 2).join(' | '));
}

// ── 七、问事体系：问题必填、复制提示按钮 ────────────────────────
await openTool('liuyao');
await page.waitForTimeout(250);
ok((await page.locator('.mp-textarea').count()) === 1, '六爻面板出现「所问之事」');
await page.locator('button.mp-btn').filter({ hasText: '起卦' }).first().click();
await page.waitForTimeout(400);
const notice = await text('.mp-note, .mp-err');
ok(notice.includes('所问之事') || notice.includes('必填') || (await page.locator('.mp-textarea.invalid').count()) === 1,
  '空着问题起卦会被拦（不静默出错盘）', notice.slice(0, 40));
await unlockParams();
await page.locator('.mp-textarea').fill('下周三之前能不能拿到书面 offer');
await page.locator('button.mp-btn').filter({ hasText: '起卦' }).first().click();
await page.waitForTimeout(1500);
ok((await text('#main')).includes('世'), '六爻出结果（含世爻）');
ok((await page.locator('[data-mp-askcopy]').count()) === 1, '结果页有「复制问事提示」按钮');

// ── 七·五、连点 10 次：面板这一层也要压一下 ───────────────────
// 引擎侧的 200 次压测（test/stress.test.mjs）测的是排盘本身；这里测的是「点」这条链：
// 每次点击都会 setState + 重渲染 + 写历史，状态若累积，点到第 10 次会开始变慢或串结果。
{
  const errsBefore = errors.length;
  for (let i = 0; i < 10; i++) {
    await page.locator('button.mp-btn').filter({ hasText: '起卦' }).first().click();
    await page.waitForTimeout(140);
  }
  await page.waitForTimeout(800);
  const st = await page.evaluate(() => {
    let hist = [];
    try { hist = JSON.parse(localStorage.getItem('dsh-metaphysics/history-v1') || '[]'); } catch (e) { hist = []; }
    return { hist: hist.length, html: document.getElementById('main').innerHTML };
  });
  ok(/世/.test(st.html), '连点 10 次后结果仍然正常（含世爻）');
  ok(st.hist <= 20, '本地历史不超过 20 条（超出丢弃最旧）', `${st.hist} 条`);
  ok(errors.length === errsBefore, '连点过程没有新增 JS 报错', errors.slice(errsBefore, errsBefore + 2).join(' | '));
  ok(st.html.length < 400000, '连点后 DOM 没有无限膨胀', `${Math.round(st.html.length / 1024)}KB`);
}

// ── 八、深色主题：选中块的字要看得见（面板用真实宿主变量）────────
await page.emulateMedia({ colorScheme: 'dark' });
await page.waitForTimeout(400);
const contrast = await page.evaluate(() => {
  const parse = (c) => (String(c).match(/[\d.]+/g) || []).slice(0, 3).map(Number);
  const lum = (rgb) => {
    const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * f(rgb[0]) + 0.7152 * f(rgb[1]) + 0.0722 * f(rgb[2]);
  };
  const ratio = (a, b) => (Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05);
  const el = document.querySelector('#main .mp-tool.on');
  if (!el) return { err: '没有选中的卡片' };
  const b = el.querySelector('b') || el;
  const cs = getComputedStyle(b);
  const bg = getComputedStyle(el).backgroundColor;
  const varOnBrand = getComputedStyle(document.documentElement).getPropertyValue('--mp-on-brand').trim();
  return { r: ratio(parse(cs.color), parse(bg)), color: cs.color, bg, varOnBrand, hostTheme: document.documentElement.getAttribute('data-mp-theme') };
});
ok(!contrast.err && contrast.r >= 4.5, '深色下选中卡片文字对比度 ≥4.5', contrast.err || `${contrast.r.toFixed(2)}:1（字 ${contrast.color} / 底 ${contrast.bg}）`);
ok(!!contrast.varOnBrand, '--mp-on-brand 由运行时按对比度写入', contrast.varOnBrand);
ok(contrast.hostTheme === 'dark', '宿主深色写入 data-mp-theme=dark', contrast.hostTheme || '未写');

// 深色全页扫：和单页 e2e-dom 同强度，不只选中卡片那一处。某块卡片忘了接宿主变量，
// 就会白字压白底；逐个「自己直接含文字」的元素算字色/底色对比度，渐变底取各色均值。
{
  const lowContrast = await page.evaluate(() => {
    const lum = (rgb) => {
      const m = String(rgb).match(/\d+(\.\d+)?/g);
      if (!m || m.length < 3) return null;
      const [r, g, b] = m.slice(0, 3).map(Number);
      const f = (v) => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4); };
      return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
    };
    const bgLum = (node) => {
      const cs2 = getComputedStyle(node);
      const c = cs2.backgroundColor;
      const a = String(c).match(/rgba?\([^)]*,\s*([\d.]+)\)/);
      const alpha = a ? Number(a[1]) : 1;
      if (alpha > 0.5) return lum(c);
      const img = cs2.backgroundImage;
      if (img && img !== 'none') {
        const cols = img.match(/rgba?\([^)]*\)/g) || [];
        // 只把不透明的渐变层当底色。像 .mp-it-dim.focus 那种 6% 的强调渐变
        // 是盖在卡片上的一层薄色，拿它当实底会算出假低对比（实测把 #8fb8a8 算成 1.81）。
        const vals = cols.filter((c) => {
          const a = c.match(/rgba\([^)]*,\s*([\d.]+)\s*\)/);
          return !a || Number(a[1]) > 0.5;
        }).map(lum).filter((v) => v != null);
        if (vals.length) return vals.reduce((x, y) => x + y, 0) / vals.length;
      }
      return null;
    };
    const bad = [];
    document.querySelectorAll('#main button, #main a, #main span, #main b, #main li, #main .mp-tool, #main .mp-lbl').forEach((el) => {
      const hasOwnText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
      const txt = (el.textContent || '').trim();
      if (!hasOwnText || !txt || txt.length > 30) return;
      const cs = getComputedStyle(el);
      if (cs.visibility === 'hidden' || cs.display === 'none' || Number(cs.opacity) < 0.2) return;
      const l1 = lum(cs.color);
      let node = el; let l2 = null;
      while (node && node !== document.documentElement) {
        l2 = bgLum(node);
        if (l2 != null) break;
        node = node.parentElement;
      }
      if (l1 == null || l2 == null) return;
      const hi = Math.max(l1, l2); const lo = Math.min(l1, l2);
      const ratio = (hi + 0.05) / (lo + 0.05);
      if (ratio < 2.2) bad.push(`${el.tagName}.${String(el.className || '').split(' ')[0]}「${txt.slice(0, 12)}」(${ratio.toFixed(2)})`);
    });
    return bad.slice(0, 6);
  });
  ok(lowContrast.length === 0, '深色下全页无明显低对比文字（对齐单页强度）', lowContrast.join('、'));
}

// 宿主主题 ≠ 系统主题：模拟「系统深、宿主显式 light」，结果卡必须回到浅色纸面，
// 不能只换外壳、卡片还停在深色。反向同理由 data-mp-theme=dark 覆盖。
{
  await page.evaluate(() => document.documentElement.setAttribute('data-theme', 'light'));
  await page.waitForTimeout(250);
  const over = await page.evaluate(() => {
    const el = document.querySelector('#main .mp-it') || document.querySelector('#main .pp');
    const cs = el ? getComputedStyle(el) : null;
    return {
      theme: document.documentElement.getAttribute('data-mp-theme'),
      bg: cs ? cs.getPropertyValue('--bg').trim() : '',
    };
  });
  ok(over.theme === 'light', '宿主显式 light 时结果卡 data-mp-theme=light', over.theme || '未写');
  ok(/^#f4f2ec$/i.test(over.bg), '系统深色下结果卡仍用浅色纸面', over.bg || '取不到');
  await page.evaluate(() => document.documentElement.removeAttribute('data-theme'));
  await page.waitForTimeout(250);
}

// ── 九、窄屏（宿主侧栏 520px）：不许横向溢出 ────────────────────
await page.setViewportSize({ width: 520, height: 820 });
await page.waitForTimeout(400);
const narrow = await page.evaluate(() => {
  const main = document.getElementById('main');
  let widest = 0; let who = '';
  main.querySelectorAll('*').forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.width > widest && r.width > main.clientWidth + 2) { widest = r.width; who = el.tagName + '.' + String(el.className || '').split(' ')[0]; }
  });
  return { overflow: main.scrollWidth - main.clientWidth, widest, who };
});
ok(narrow.overflow <= 2, '520px 面板无横向溢出', `溢出 ${narrow.overflow}px${narrow.who ? ' 来自 ' + narrow.who : ''}`);
const btnBox = await page.locator('button.mp-btn').filter({ hasText: '起卦' }).first().boundingBox().catch(() => null);
ok(btnBox && btnBox.width > 80 && btnBox.height >= 40, '窄屏主按钮仍可点', btnBox ? `${Math.round(btnBox.width)}×${Math.round(btnBox.height)}` : '取不到');

// ── 十、深链落地：带 #mp= 打开要自动还原那张盘 ──────────────────
{
  const p2 = await ctx.newPage();
  const err2 = [];
  p2.on('pageerror', (e) => err2.push(e.message));
  p2.on('console', (m) => { if (m.type() === 'error') err2.push(m.text()); });
  await p2.goto(base + '/_panel-harness.html', { waitUntil: 'load' });
  await p2.evaluate(() => {
    const mod = window.__MP_MODULE__;
    const React = window.React;
    const plugin = mod.factory((n) => (n === 'react' ? React : undefined));
    const regs = [];
    const slots = {
      register(o, c) { regs.push({ name: o.name, comp: c }); return { dispose() {} }; },
      inject(_k, cb) { cb(); },
      spec() { return { kind: 'zone', scope: 'session' }; },
    };
    plugin.apply({ slots, effect: (fn) => fn() });
    window.__MP_REGS = regs;
  });
  // 先用同一份宿主拿到一个真实句柄，再拿它当深链打开
  const link = await p2.evaluate(async () => {
    const Engine = window.Engine;
    const r = Engine.compute({ system: 'liuyao', datetime: '2026-11-01T22:10', lines: [9, 7, 8, 8, 7, 6], question: '今年考运', withInterpret: false });
    window.__MP_HANDLE = r.handle;
    return r.handle || '';
  });
  ok(!!link, '句柄取出成功', String(link).slice(0, 24));

  const p3 = await ctx.newPage();
  const err3 = [];
  p3.on('pageerror', (e) => err3.push(e.message));
  p3.on('console', (m) => { if (m.type() === 'error') err3.push(m.text()); });
  await p3.goto(base + '/_panel-harness.html#mp=' + encodeURIComponent(link) + '&q=' + encodeURIComponent('今年考运'), { waitUntil: 'load' });
  await p3.evaluate(() => {
    const mod = window.__MP_MODULE__;
    const React = window.React;
    const ReactDOM = window.ReactDOM;
    const h = React.createElement;
    const plugin = mod.factory((n) => (n === 'react' ? React : undefined));
    const regs = [];
    const slots = {
      register(o, c) { regs.push({ name: o.name, comp: c }); return { dispose() {} }; },
      inject(_k, cb) { cb(); },
      spec() { return { kind: 'zone', scope: 'session' }; },
    };
    plugin.apply({ slots, effect: (fn) => fn() });
    const main = regs.find((r) => r.name === 'main');
    ReactDOM.createRoot(document.getElementById('root')).render(h('div', { id: 'main', style: { height: '100%' } }, h(main.comp)));
  });
  await p3.waitForTimeout(2500);
  const deep = await p3.evaluate(() => ({
    html: document.getElementById('main').innerHTML,
    tabOn: (document.querySelector('#main .mp-tool.on') || {}).getAttribute
      ? document.querySelector('#main .mp-tool.on').getAttribute('data-tab') : '',
    note: (document.querySelector('#main .mp-note, #main .mp-auto') || {}).innerText || '',
    badge: (document.querySelector('#main .mp-badge') || {}).innerText || '',
  }));
  ok(deep.html.includes('世'), '深链还原的是同一张盘（六爻含世爻）');
  ok(deep.tabOn === 'liuyao', '深链把面板切到了对应体系', deep.tabOn);
  ok(deep.html.includes('今年考运'), '深链带的问题落进了结果');
  ok(err3.length === 0, '深链落地无 JS 报错', err3.slice(0, 2).join(' | '));
  await p2.close(); await p3.close();
}

// ── 十一、我的命盘：存一张卡，下次一点就出盘 ────────────────────
// 这块是「用户不用每次重报出生信息」的主路径，全程走真实点击：
// 填表 → 存档 → 改日期排别的盘 → 点档案卡 → 出生信息回填 + 出的是同一张盘。
{
  await page.setViewportSize({ width: 900, height: 900 });
  await page.emulateMedia({ colorScheme: 'light' });
  await page.waitForTimeout(300);

  const bz = page.locator('#main .pp-bz').first();
  const chartText = async () => ((await bz.count()) ? (await bz.innerText()).replace(/\s+/g, ' ').trim() : '');
  const errsBefore = errors.length;

  // 档案只描述「一个人」，占事体系不给存入条
  await openTool('liuyao');
  await page.waitForTimeout(200);
  ok((await page.locator('#main .mp-prof').count()) === 1, '六爻页也显示「我的命盘」区');
  ok((await page.locator('#main .mp-prof-name').count()) === 0, '占事体系不给「存为我的命盘」输入条');

  await openTool('bazi');
  await page.waitForTimeout(250);
  ok((await page.locator('#main .mp-prof-empty').count()) === 1, '没有档案时给一句引导而不是空框');
  ok((await page.locator('#main .mp-prof-name').count()) === 1, '八字页出现称呼输入框');

  const dateEl = '#main label.mp-field:has(span:text-is("出生日期（公历）")) input';
  const timeEl = '#main label.mp-field:has(span:text-is("出生时刻")) input';
  const addrEl = '#main label.mp-field:has(span.mp-lbl:text-matches("出生地")) input';
  const genderEl = '#main label.mp-field:has(span:text-is("性别")) select';
  // 上一节勾过「时辰未知」，时刻框是禁用的；档案要存真实钟点，先取消
  const huAgain = page.locator('#main label.mp-chk').filter({ hasText: '时辰未知' });
  if ((await huAgain.count()) && (await huAgain.locator('input').isChecked())) {
    await unlockParams();
    await huAgain.locator('input').uncheck();
    await page.waitForTimeout(200);
  }
  await unlockParams();
  await page.fill(dateEl, '1988-03-05');
  await unlockParams();
  await page.fill(timeEl, '08:30');
  await unlockParams();
  await page.selectOption(genderEl, 'male');
  await unlockParams();
  await page.fill(addrEl, '河北石家庄');
  await page.locator('button.mp-btn').filter({ hasText: '推演' }).first().click();
  await page.waitForSelector('#main .pp-bz', { timeout: 15000 });
  await page.waitForTimeout(600);
  const saved = await chartText();
  ok(/年柱/.test(saved), '存盘前先排出一张八字盘', saved.slice(0, 36));

  await unlockParams();
  await page.fill('#main .mp-prof-name', '阿测');
  await page.locator('#main button[data-mp-prof="put"]').click();
  await page.waitForTimeout(300);
  ok((await page.locator('#main .mp-prof-card').count()) === 1, '点「存为我的命盘」多出一张档案卡');
  ok((await text('#main .mp-prof-nm')).includes('阿测'), '卡面写的是称呼', await text('#main .mp-prof-nm'));
  const storedRaw = await page.evaluate(() => localStorage.getItem('dsh-metaphysics/profiles-v1'));
  const stored = (() => { try { return JSON.parse(storedRaw || '[]'); } catch (e) { return []; } })();
  ok(Array.isArray(stored) && stored.length === 1, '档案落到本机 localStorage', storedRaw ? storedRaw.slice(0, 60) : '空');
  ok(stored[0] && stored[0].date === '1988-03-05' && stored[0].time === '08:30', '存的是输入（生日/时刻），不是结果', JSON.stringify(stored[0] && { d: stored[0].date, t: stored[0].time }));
  ok(stored[0] && stored[0].kind === 'bazi' && stored[0].gender === 'male', '档案记住体系与性别');
  ok((await text('#main .mp-note')).includes('已存入我的盘面'), '存入后有回执', (await text('#main .mp-note')).slice(0, 40));
  ok((await page.locator('#main .mp-prof-name').inputValue()) === '', '存完清空称呼框，下次直接写新名字');

  // 称呼框是裸 DOM：翻一下置顶会让档案区整块重绘，已经敲进去的字不能被重绘抹掉
  await unlockParams();
  await page.fill('#main .mp-prof-name', '临时称呼');
  await page.locator('#main [data-mp-prof="pin"]').dispatchEvent('click');
  await page.waitForTimeout(250);
  ok((await page.locator('#main .mp-prof-name').inputValue()) === '临时称呼', '档案区重绘后刚敲的称呼还在', await page.locator('#main .mp-prof-name').inputValue());
  ok((await page.locator('#main .mp-prof-card.pinned').count()) === 1, '重绘来自置顶（卡片状态确实变了）');
  await page.locator('#main [data-mp-prof="pin"]').dispatchEvent('click');
  await page.waitForTimeout(250);
  await unlockParams();
  await page.fill('#main .mp-prof-name', '');

  // 窄屏不许因为多了一张卡就横向溢出（卡片网格 + 档案条都算进去）
  await page.setViewportSize({ width: 480, height: 820 });
  await page.waitForTimeout(350);
  const profNarrow = await page.evaluate(() => {
    const main = document.getElementById('main');
    return main.scrollWidth - main.clientWidth;
  });
  ok(profNarrow <= 2, '480px 有档案卡仍无横向溢出', `溢出 ${profNarrow}px`);
  await page.setViewportSize({ width: 900, height: 900 });
  await page.waitForTimeout(300);

  // 深色下档案条按钮：配色变量挂在 .mp-prof 上，档案条一旦被拼到 section 外面就拿不到，
  // 结果是「底透明 + 字继承页面色」——单页那边真就这么糊过一次，这里钉住。
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.waitForTimeout(250);
  const barContrast = await page.evaluate(() => {
    const nums = (c) => (String(c).match(/[\d.]+/g) || []).map(Number);
    const lum = (rgb) => {
      const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
      return 0.2126 * f(rgb[0]) + 0.7152 * f(rgb[1]) + 0.0722 * f(rgb[2]);
    };
    const el = document.querySelector('#main .mp-prof-bar button');
    if (!el) return { err: '没有档案条按钮' };
    const cs = getComputedStyle(el);
    const bg = nums(cs.backgroundColor);
    if (bg.length < 3 || (bg.length > 3 && bg[3] < 0.5)) return { err: `底色透明（配色变量没落到这个元素）：${cs.backgroundColor}` };
    const fg = nums(cs.color);
    if (fg.length < 3) return { err: `取不到字色：${cs.color}` };
    const a = lum(fg);
    const b = lum(bg);
    return { r: (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05), fg: cs.color, bg: cs.backgroundColor };
  });
  ok(!barContrast.err && barContrast.r >= 4.5, '深色下「存为我的命盘」按钮文字看得见',
    barContrast.err || `${barContrast.r.toFixed(2)}:1（字 ${barContrast.fg} / 底 ${barContrast.bg}）`);
  await page.emulateMedia({ colorScheme: 'light' });
  await page.waitForTimeout(200);

  // 换一张盘，再点档案卡：应当一键回到 1988 那张
  await unlockParams();
  await page.fill(dateEl, '1990-12-01');
  await page.locator('button.mp-btn').filter({ hasText: '推演' }).first().click();
  await page.waitForTimeout(1200);
  const other = await chartText();
  ok(other && other !== saved, '换了日期确实排成另一张盘', other.slice(0, 36));
  await page.locator('#main .mp-prof-use').first().click();
  await page.waitForFunction((want) => {
    const el = document.querySelector('#main .pp-bz');
    return !!el && el.innerText.replace(/\s+/g, ' ').trim() === want;
  }, saved, { timeout: 20000 }).catch(() => {});
  ok((await chartText()) === saved, '点档案卡直接出同一张盘（不必重报出生信息）', (await chartText()).slice(0, 36));
  const filled = await page.evaluate(() => {
    const f = (t) => {
      const lab = Array.from(document.querySelectorAll('#main label.mp-field'))
        .find((x) => x.querySelector('span.mp-lbl') && x.querySelector('span.mp-lbl').innerText.trim() === t);
      const inp = lab && (lab.querySelector('input') || lab.querySelector('select'));
      return inp ? inp.value : '';
    };
    return { date: f('出生日期（公历）'), time: f('出生时刻'), addr: f('出生地（省/市即可）'), gender: f('性别') };
  });
  ok(filled.date === '1988-03-05', '卡上的生日回填进日期框', filled.date);
  ok(filled.time === '08:30', '卡上的时刻回填进时刻框', filled.time);
  ok(filled.gender === 'male', '卡上的性别回填', filled.gender);
  ok(filled.addr.includes('石家庄'), '卡上的出生地回填', filled.addr);
  const afterUse = await page.evaluate(() => {
    try { return JSON.parse(localStorage.getItem('dsh-metaphysics/profiles-v1') || '[]')[0] || {}; } catch (e) { return {}; }
  });
  ok(afterUse.uses >= 1 && afterUse.lastUsedAt > 0, '用过一次就记次数（列表按最近用过排）', `uses=${afterUse.uses}`);

  // 卡面操作：hover 才出现（平时不占视觉），置顶/改名/删除都要真点得到
  // 上一步刚点过卡片，鼠标还停在卡上，:hover 是活的——先把指针挪开再验「平时收着」
  await page.mouse.move(2, 2);
  await page.waitForTimeout(200);
  const pinBtn = page.locator('#main [data-mp-prof="pin"]');
  ok(!(await pinBtn.isVisible()), '不悬停时卡面按钮不占位');
  await page.locator('#main .mp-prof-card').first().hover();
  await page.waitForTimeout(150);
  ok(await pinBtn.isVisible(), '悬停卡片后出现置顶/改名/删除');
  await pinBtn.click();
  await page.waitForTimeout(200);
  ok((await page.locator('#main .mp-prof-card.pinned').count()) === 1, '置顶后卡片带上 pinned 标记');
  ok((await text('#main [data-mp-prof="pin"]')).includes('已置顶'), '置顶按钮文案跟着变', await text('#main [data-mp-prof="pin"]'));

  await page.locator('#main [data-mp-prof="edit"]').dispatchEvent('click');
  await page.waitForTimeout(250);
  ok((await text('#main button[data-mp-prof="put"]')).includes('更新这张档案'), '改名时按钮变「更新这张档案」');
  ok((await page.locator('#main .mp-prof-name').inputValue()) === '阿测', '改名把原称呼读回输入框');
  ok((await page.locator('#main [data-mp-prof="cancel"]').count()) === 1, '改名时给一条取消退路');
  await page.locator('#main [data-mp-prof="cancel"]').dispatchEvent('click');
  await page.waitForTimeout(200);
  ok((await text('#main button[data-mp-prof="put"]')).includes('存为我的盘面'), '取消改名后按钮复原');

  // 删除点两次才算：防误触
  await page.locator('#main [data-mp-prof="del"]').dispatchEvent('click');
  await page.waitForTimeout(200);
  ok((await page.locator('#main .mp-prof-card').count()) === 1, '第一次点删除不删，只变成确认');
  ok((await text('#main [data-mp-prof="del"]')).includes('确认删除'), '按钮文案变成「确认删除」', await text('#main [data-mp-prof="del"]'));
  await page.locator('#main [data-mp-prof="del"]').dispatchEvent('click');
  await page.waitForTimeout(250);
  ok((await page.locator('#main .mp-prof-card').count()) === 0, '第二次点才真删');
  ok((await page.locator('#main .mp-prof-empty').count()) === 1, '删空后回到引导文案');
  ok((await text('#main .mp-note')).includes('删除'), '删除有回执', (await text('#main .mp-note')).slice(0, 40));
  const afterDel = await page.evaluate(() => localStorage.getItem('dsh-metaphysics/profiles-v1'));
  ok(afterDel === '[]' || !afterDel || JSON.parse(afterDel).length === 0, '删掉的档案不留在本机', String(afterDel).slice(0, 40));
  ok((await page.locator('#main .pp-bz').count()) === 1, '删档案不影响已经排出来的盘');
  ok(errors.length === errsBefore, '档案全流程无新增 JS 报错', errors.slice(errsBefore, errsBefore + 2).join(' | '));
}

// ── 十二、复制给其他 AI：主问题与追问都要进包 ────────────────────
// 命盘类没有主问题输入框、问事类有；只读追问会让问事类的「所问」退回默认开场句，
// 只读主问题又会让刚写的追问整段丢失。两侧都要验，面板这条链直通宿主。
{
  const errsBefore = errors.length;
  // ① 只填「所问之事」、追问框空着：包里的所问必须是用户的主问题
  await openTool('liuyao');
  await page.waitForTimeout(300);
  await unlockParams();
  await page.locator('.mp-textarea').fill('今年适合换工作吗');
  await page.locator('button.mp-btn').filter({ hasText: '起卦' }).first().click();
  await page.waitForTimeout(1500);
  await page.evaluate(() => navigator.clipboard.writeText('__before__'));
  await page.locator('[data-bridge-copy="full"]').click();
  await page.waitForTimeout(300);
  const lyPack = await page.evaluate(() => navigator.clipboard.readText());
  // 只看摘要之前的抬头：摘要正文里本来就有「所问：」，拿全文匹配会把默认句的错盖过去
  const lyHead = lyPack.split('——盘面摘要——')[0];
  ok(/所问：今年适合换工作吗/.test(lyHead), '面板复制提问 · 只填「所问之事」时也进包');
  ok(!/所问：请先用一句白话讲清/.test(lyHead), '面板复制提问 · 默认开场句不顶替用户问题');

  // ② 「问进对话」与复制提问同一口径：桥没就绪时它退回剪贴板，正好能读到包体
  await page.evaluate(() => navigator.clipboard.writeText('__before__'));
  await page.locator('button.mp-btn').filter({ hasText: '问进对话' }).click();
  await page.waitForTimeout(400);
  const chatPack = await page.evaluate(() => navigator.clipboard.readText());
  ok(chatPack.split('——盘面摘要——')[0].includes('所问：今年适合换工作吗'), '面板问进对话 · 只填「所问之事」时也进包');

  // ③ 八字填入追问：写在按钮左边的那句必须进包，且带上已有开场结论
  await openTool('bazi');
  await page.waitForTimeout(300);
  await page.locator('button.mp-btn').filter({ hasText: '推演' }).first().click();
  await page.waitForSelector('.pp-bz', { timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(800);
  await unlockParams();
  await page.locator('#main .mp-askbox input.mp-input').fill('2027 年事业怎么样');
  await page.evaluate(() => navigator.clipboard.writeText('__before__'));
  await page.locator('[data-bridge-copy="full"]').click();
  await page.waitForTimeout(300);
  const bzPack = await page.evaluate(() => navigator.clipboard.readText());
  ok(bzPack.includes('2027 年事业怎么样'), '面板复制提问 · 带上追问框里写的问题');
  ok(bzPack.includes('——盘面摘要——') && bzPack.includes('——回答要求——'), '面板复制提问 · 带盘面摘要与回答骨架');
  ok(bzPack.includes('——开场结论') && bzPack.includes('说人话：'), '面板复制提问 · 带面板已算好的开场结论');
  // 与单页 e2e-dom 同一把尺：包体要够别的模型直接用，缺摘要或只发骨架都不算
  ok(bzPack.length > 2000, '面板复制提问 · 内容量够别的模型直接用', `${bzPack.length} 字`);
  ok(errors.length === errsBefore, '复制提问流程无新增 JS 报错', errors.slice(errsBefore, errsBefore + 2).join(' | '));
}


// ── 十二·五、起卦快捷行：六个体系一键起卦 ──────────────────────
// 静态测试只能证明「字符串长得对」；这一段证明点下去真的换体系、真的出盘，
// 且与点 tab 走同一条 switchTo——所以六爻没填问题时照样被拦住。
{
  const errsBefore = errors.length;
  await openTool('ziwei');
  await page.waitForTimeout(300);
  ok((await page.locator('.mp-castrow-h').count()) === 1, '面板表单顶部有起卦表头');
  ok((await page.locator('.mp-castchip').count()) === 0, '起卦行默认折叠（不展开时没有 chip）');
  const headText = await text('.mp-castrow-l');
  ok(['六爻', '梅花', '六壬', '奇门', '塔罗', '小六壬'].every((l) => headText.includes(l)),
    '折叠态并排列出六个体系', headText.slice(0, 60));

  await page.locator('.mp-castrow-h').click();
  await page.waitForTimeout(250);
  ok((await page.locator('.mp-castchip').count()) === 6, '展开后六个 chip', String(await page.locator('.mp-castchip').count()));
  const order = await page.evaluate(() => [...document.querySelectorAll('.mp-castchip')].map((b) => b.getAttribute('data-cast')));
  ok(order.join(',') === 'liuyao,meihua,daliuren,qimen,tarot,xiaoliuren', 'chip 顺序与常量一致', order.join(','));
  const stored = await page.evaluate(() => localStorage.getItem('mp.cast.open'));
  ok(stored === 'true', '展开状态记进本机', String(stored));

  // 塔罗不看时间：点一下就抽牌，最不依赖输入
  await page.locator('.mp-castchip[data-cast="tarot"]').click();
  await page.waitForTimeout(1500);
  ok((await page.locator('.mp-castchip[data-cast="tarot"]').getAttribute('aria-pressed')) === 'true',
    '点过的体系高亮', String(await page.locator('.mp-castchip[data-cast="tarot"]').getAttribute('aria-pressed')));
  const tarotMain = await text('#main');
  ok(tarotMain.length > 200, '点塔罗 chip 直接出牌面（不用再点按钮）', tarotMain.length + ' 字符');

  // 已有盘时行尾给「把这张盘问进对话」，与结果卡下方那条是同一通路
  ok((await page.locator('.mp-castgo').count()) === 1, '有结果时出现「把这张盘问进对话」');
  await page.evaluate(() => navigator.clipboard.writeText('__before__'));
  await page.locator('.mp-castgo').click();
  await page.waitForTimeout(400);
  const chipPack = await page.evaluate(() => navigator.clipboard.readText());
  ok(chipPack !== '__before__' && chipPack.includes('——盘面摘要——'),
    'chip 的问进对话走既有 handoff（桥未就绪退回剪贴板）', chipPack.slice(0, 40));

  // 六爻必填：chip 与 tab 同一条 switchTo，所以这里同样会被拦住
  await page.locator('.mp-castchip[data-cast="liuyao"]').click();
  await page.waitForTimeout(700);
  ok((await page.locator('.mp-textarea').count()) === 1, '点六爻 chip 切到六爻面板');
  // 前面几段填过「所问之事」，状态还在——先清空，才能测到「没填就被拦」
  await unlockParams();
  await page.locator('.mp-textarea').fill('');
  await page.waitForTimeout(200);
  await page.locator('.mp-castchip[data-cast="liuyao"]').click();
  await page.waitForTimeout(600);
  // 面板本来就有「所问之事（必填）」这行标签，所以不能拿全文关键词当判据——
  // 只看错误行本身（setError 写进 .mp-err，role=alert），外加输入框的 invalid 态。
  const lyErr = await page.locator('.mp-err').first().innerText().catch(() => '');
  const lyInvalid = (await page.locator('.mp-textarea.invalid').count()) === 1;
  ok(/所问之事/.test(lyErr), '没填问题就起卦同样被拦（chip 没绕开必填）', lyErr.replace(/\s+/g, ' ').slice(0, 50));
  ok(lyInvalid, '被拦时输入框标红（不静默出错盘）', String(lyInvalid));
  ok(errors.length === errsBefore, '起卦快捷行全程无新增 JS 报错', errors.slice(errsBefore, errsBefore + 2).join(' | '));
}

// ── 十二·六、结果区第一块是盘面 ────────────────────────────────
// 静态测试只能证明拼接顺序写对了；这一段看真机 DOM：一屏里第一眼必须是牌面/卦象，
// 不是「12ms」「修订 3 处」这类技术行。
{
  await openTool('tarot');
  await page.waitForTimeout(300);
  // 问事体系问题必填（十二·五 末尾把框清空过），先写一句再起卦
  await unlockParams();
  await page.locator('.mp-textarea').fill('这周能不能把这件事定下来');
  if (!(await page.locator('.mp-castchip[data-cast="tarot"]').count())) {
    await page.locator('.mp-castrow-h').click();
    await page.waitForTimeout(200);
  }
  await page.locator('.mp-castchip[data-cast="tarot"]').click();
  await page.waitForSelector('.mp-card', { timeout: 8000 }).catch(() => {});
  await page.waitForTimeout(400);
  const diag = await page.evaluate(() => {
    const card = document.querySelector('.mp-card');
    const el = card && card.firstElementChild;
    return {
      hasCard: !!card,
      cardCls: card ? String(card.className) : null,
      kids: card ? [...card.children].slice(0, 4).map((x) => String(x.className || x.tagName)) : [],
      first: el ? String(el.className || el.tagName) : null,
      envFirst: !!(el && el.classList && el.classList.contains('mp-env-head')),
      ttAt: (() => {
        const kids = card ? [...card.children] : [];
        for (let i = 0; i < kids.length; i += 1) {
          if (kids[i].classList.contains('mp-tt-card') || kids[i].querySelector('.mp-tt-card')) return i;
        }
        return -1;
      })(),
      ttAnywhere: !!(card && card.querySelector('.mp-tt-card')),
    };
  });
  ok(diag.envFirst, '结果卡第一块是结论卡', JSON.stringify(diag));
  ok(diag.envFirst && diag.ttAt === 1, '塔罗牌面紧跟结论卡（L0→牌面→关键几点，与全局段序一致）', JSON.stringify(diag.kids));
  ok(!!diag.first && !/mp-perf|mp-rev|mp-handle|mp-shadow|mp-trace|mp-cast-at|mp-caliber/.test(diag.first),
    '第一块不是技术信息行', JSON.stringify(diag.kids));
  const artDiag = await page.evaluate(() => {
    const arts = [...document.querySelectorAll('.mp-tt-art')];
    const first = arts[0];
    return {
      n: arts.length,
      cards: document.querySelectorAll('.mp-tt-card').length,
      bg: first ? getComputedStyle(first).backgroundImage.slice(0, 40) : '',
      box: first && first.parentElement ? Math.round(first.parentElement.getBoundingClientRect().width) : 0,
      css: !!document.getElementById('mp-tt-art-css'),
      sum: document.querySelectorAll('.mp-tt-sum span').length,
    };
  });
  ok(artDiag.n >= 3 && artDiag.n === artDiag.cards && artDiag.bg.includes('data:image/webp'),
    '塔罗每张牌都渲染本地牌面', JSON.stringify(artDiag));
  ok(artDiag.box >= 60 && artDiag.css && artDiag.sum >= 3, '牌面尺寸、样式与牌阵摘要就位', JSON.stringify(artDiag));

  // 牌阵决定抽几张牌，是排盘参数，出盘后必须跟着锁；别把它错当成「问事层」放过。
  // 它是 tab==='tarot' 才渲染的那个 select，值默认 three。
  const spreadLock = await page.evaluate(() => {
    const labels = [...document.querySelectorAll('#main label.mp-field')];
    const f = labels.find((l) => {
      const s = l.querySelector('.mp-lbl');
      return s && s.textContent.trim() === '牌组';
    });
    const sel = f && f.querySelector('select');
    return sel ? { dis: sel.disabled, v: sel.value } : null;
  });
  ok(spreadLock && spreadLock.dis === true, '面板 · 锁定时牌阵（决定抽几张）跟着锁住',
    JSON.stringify(spreadLock));
}

// ── 十二·七、体质问卷：第 20 个体系，45 题分 9 页 ──────────────
// 引擎侧有静态测试，这一段看真机：点进去拿得到题面、能翻页、答满 27 题能出结果卡，
// 且结果卡第一块是体质盘面（chartHTML 分派），不是技术行。
{
  const errsBefore = errors.length;
  await openTool('constitution');
  await page.waitForSelector('.mp-quiz-list', { timeout: 8000 }).catch(() => {});
  await page.waitForTimeout(400);
  const head = await page.locator('.mp-quiz-count').first().innerText().catch(() => '');
  ok(/第 1 \/ 9 页/.test(head), '体质问卷一进来就是第 1 / 9 页', head.replace(/\s+/g, ' '));
  ok((await page.locator('.mp-quiz-q').count()) === 5, '一页 5 题', String(await page.locator('.mp-quiz-q').count()));
  ok((await page.locator('.mp-quiz-o').count()) === 25, '每题 5 个选项（1 没有 … 5 总是）', String(await page.locator('.mp-quiz-o').count()));
  ok((await page.locator('.mp-quiz-btn.primary').count()) === 1, '看结果在问卷导航里，没有另起主按钮', String(await page.locator('.mp-quiz-btn.primary').count()));

  // 答满 27 题：每题点第 3 个选项（「有时」），一页答完再翻页
  for (let p = 0; p < 6; p += 1) {
    const groups = page.locator('.mp-quiz-opts');
    const n = await groups.count();
    for (let i = 0; i < n; i += 1) {
      await groups.nth(i).locator('.mp-quiz-o').nth(2).click();
    }
    const next = page.locator('.mp-quiz-btn', { hasText: '下一页' });
    if (await next.count()) await next.first().click();
    await page.waitForTimeout(140);
  }
  const cnt = await page.locator('.mp-quiz-count').first().innerText().catch(() => '');
  const answered = Number((/已答 (\d+) \/ 45/.exec(cnt) || [])[1] || 0);
  ok(answered >= 27, '答满 27 题就够看结果', cnt.replace(/\s+/g, ' '));
  const goBtn = page.locator('.mp-quiz-btn.primary').first();
  const canGo = await goBtn.isEnabled().catch(() => false);
  ok(canGo, '够 27 题后「看结果」可点', String(canGo));
  await goBtn.click();
  await page.waitForSelector('.mp-card', { timeout: 8000 }).catch(() => {});
  await page.waitForTimeout(400);
  const csDiag = await page.evaluate(() => {
    const card = document.querySelector('.mp-card');
    const el = card && card.firstElementChild;
    return { hasCard: !!card, first: el ? String(el.className || el.tagName) : null, cs: !!(card && card.querySelector('.mp-cs')) };
  });
  ok(csDiag.cs, '体质结果卡里有九条横条（.mp-cs）', JSON.stringify(csDiag));
  ok(/mp-cs/.test(String(csDiag.first)), '结果卡第一块就是体质盘面', JSON.stringify(csDiag));
  ok(errors.length === errsBefore, '体质问卷全程无新增 JS 报错', errors.slice(errsBefore).join(' | '));
}

// ── 十二·八、五运六气：第 21 个体系，只要日期、不要八字 ────────
// 引擎侧有 114 条静态断言，这一段只验真机：切进去能出结果卡、第一块是运气盘面、
// 日期字段在而性别不在（TIME_KIND 是 date，不是 birth）。
{
  const errsBefore = errors.length;
  await openTool('wuyunliuqi');
  await page.waitForTimeout(500);
  const dateField = page.locator('#main .mp-panel input.mp-input[placeholder^="年-月-日"]');
  ok((await dateField.count()) >= 1, '运气 tab 有日期字段', String(await dateField.count()));
  ok((await page.locator('#main .mp-panel select').count()) === 0, '运气 tab 不显示性别下拉', String(await page.locator('#main .mp-panel select').count()));
  await page.waitForSelector('.mp-card', { timeout: 8000 }).catch(() => {});
  const info = await page.evaluate(() => {
    const card = document.querySelector('#main .mp-card');
    if (!card) return { hasCard: false };
    const first = card.firstElementChild;
    return {
      hasCard: true,
      first: first ? first.className : '',
      steps: card.querySelectorAll('.mp-wl-step').length,
      on: card.querySelectorAll('.mp-wl-step.on').length,
      tags: card.querySelectorAll('.mp-wl-tag').length,
      text: (card.textContent || '').slice(0, 60),
    };
  });
  ok(info.hasCard && /mp-wl/.test(info.first), '运气结果卡第一块是运气盘面', JSON.stringify(info).slice(0, 160));
  ok(info.steps === 11, '九步时刻表（客运 5 + 客气 6）', String(info.steps));
  ok(info.on >= 1, '当前所处那一步高亮', String(info.on));
  ok(errors.length === errsBefore, '运气 tab 全程无新增 JS 报错', errors.slice(errsBefore).join(' | '));
}

// ── 十二·九、太乙神数：第 22 个体系，九宫地盘 + 六类落点 ────────
// 引擎侧有 120 条静态断言，这一段只验真机：切进去能出结果卡、第一块是九宫图、
// 太乙那一格恰好亮一个（三年一宫，不会同时亮两格）。
{
  const errsBefore = errors.length;
  await openTool('taiyi');
  await page.waitForTimeout(500);
  const dateField = page.locator('#main .mp-panel input.mp-input[placeholder^="年-月-日"]');
  ok((await dateField.count()) >= 1, '太乙 tab 有日期字段', String(await dateField.count()));
  ok((await page.locator('#main .mp-panel select').count()) === 0, '太乙 tab 不显示性别下拉', String(await page.locator('#main .mp-panel select').count()));
  await page.waitForSelector('.mp-card', { timeout: 8000 }).catch(() => {});
  const info = await page.evaluate(() => {
    const card = document.querySelector('#main .mp-card');
    if (!card) return { hasCard: false };
    const first = card.firstElementChild;
    const on = card.querySelectorAll('.mp-ty-cell.on');
    return {
      hasCard: true,
      first: first ? first.className : '',
      cells: card.querySelectorAll('.mp-ty-cell').length,
      on: on.length,
      onText: on[0] ? (on[0].textContent || '') : '',
      wc: card.querySelectorAll('.mp-ty-mark.w').length,
      secs: card.querySelectorAll('.mp-ty-sec').length,
      text: (card.textContent || '').slice(0, 60),
    };
  });
  ok(info.hasCard && /mp-ty/.test(info.first), '太乙结果卡第一块是九宫盘面', JSON.stringify(info).slice(0, 160));
  ok(info.cells === 9, '九宫格正好九格', String(info.cells));
  ok(info.on === 1, '太乙恰好落在一格', String(info.on));
  ok(info.wc >= 1, '文昌带标记', String(info.wc));
  ok(info.secs >= 4, '落宫 / 八门 / 文昌 / 积年四行都在', String(info.secs));
  ok(/太乙|宫|局/.test(info.onText + info.text), '盘面写出了太乙落宫与局数', (info.onText + '|' + info.text).slice(0, 80));
  ok(errors.length === errsBefore, '太乙 tab 全程无新增 JS 报错', errors.slice(errsBefore).join(' | '));
}

// ── 十二·十、缺项要在界面拦住，别把引擎的参数名甩给用户 ─────────────
// 单页那边已经修过一轮（起名缺名 / 报数缺数 / 农历格式），面板是一条独立的渲染链，
// 参数构造写在 app.js 里，同一个洞得单独堵一次。这里按用户的操作顺序点出来看文案。
{
  const goBtnSel = '.mp-actions button.mp-btn:not(.ghost)';
  const clickGo = async () => {
    const b = page.locator(goBtnSel).last();
    if (await b.count()) { await b.click(); await page.waitForTimeout(350); }
  };

  // 报数起课：三个数缺一个
  await openTool('xiaoliuren');
  await page.waitForTimeout(250);
  await unlockParams();
  const numMode = page.locator('button').filter({ hasText: '报数' });
  if (await numMode.count()) { await numMode.first().click(); await page.waitForTimeout(200); }
  await clickGo();
  const xlrText = await text('#main');
  ok(/报数起课要三个数/.test(xlrText), '报数缺数时面板自己拦住', xlrText.slice(0, 40));
  ok(!/num1|向用户索要/.test(xlrText), '面板不把报数缺项的引擎话术给用户看');

  // 起名评估：姓和名都不填
  await openTool('name');
  await page.waitForTimeout(250);
  await unlockParams();
  await clickGo();
  const nameText = await text('#main');
  ok(/起名要先填姓/.test(nameText), '起名缺姓/名时面板自己拦住', nameText.slice(0, 40));
  ok(!/givenName|surname/.test(nameText), '面板不把起名的参数名给用户看');

  // 农历转公历：日期格式不对
  await openTool('convert');
  await page.waitForTimeout(250);
  await unlockParams();
  // 两个分段按钮都含「农历」二字：只点「农历 → 公历」那个，别把方向切反
  const lunarMode = page.locator('button').filter({ hasText: '农历 → 公历' });
  if (await lunarMode.count()) { await lunarMode.first().click(); await page.waitForTimeout(250); }
  const lunarBox = page.locator('input[placeholder*="2026-9-17"]');
  ok((await lunarBox.count()) >= 1, '切到「农历 → 公历」后出现农历日期框');
  if (await lunarBox.count()) { await lunarBox.first().fill('abc'); await page.waitForTimeout(120); }
  await clickGo();
  const convText = await text('#main');
  ok(/农历日期要按「年-月-日」填/.test(convText), '农历格式不对时面板给可照抄的例子', convText.slice(0, 40));
  ok(!/农历转公历请按/.test(convText), '面板文案与单页统一（不再是功能名开头那句）');
}

// ── 十三、未发版改动项数：面板运行时得真的拿得到 ────────────────
// client.js 里那行注入是构建期写进去的，源码断言看不到压缩后的形态；
// 错误边界的环境行（版本号 + 未发版改动 N 项）全靠它，所以在真 React 里读一次。
// 注入的是计数而不是清单：client.js 的 gzip 预算卡得很死，只搬两处消费点真正用到的数。
{
  const env = await page.evaluate(() => ({ ver: window.__MP_VER, n: window.__MP_UNRELEASED }));
  ok(typeof env.ver === 'string' && /^\d+\.\d+\.\d+/.test(env.ver), '面板运行时取得到版本号', String(env.ver));
  ok(typeof env.n === 'number' && Number.isFinite(env.n) && env.n >= 0, '面板运行时取得到未发版改动项数', String(env.n));
}

// ── 十四、出盘后问事层仍可改：所问之事 / 询问方向不是排盘参数 ─────────
// 参数区出盘后锁住是任务书 1.3 的要求，但「所问之事」「询问方向」改的是解读，
// 不动盘面。跟着参数一起锁死，用户出盘后就再也改不了问法、方向选择器也点不动。
{
  const goBtnSel = '.mp-actions button.mp-btn:not(.ghost)';
  const clickGo = async () => {
    const b = page.locator(goBtnSel).last();
    if (await b.count()) { await b.click(); await page.waitForTimeout(350); }
  };
  await openTool('liuyao');
  await page.waitForTimeout(250);
  await unlockParams();
  const qBox = page.locator('.mp-askblock textarea');
  ok((await qBox.count()) === 1, '面板 · 有「所问之事」输入框', String(await qBox.count()));
  if (await qBox.count()) {
    await qBox.first().fill('面板问事层能不能改');
    await clickGo();
    await page.waitForTimeout(900);
    ok(await qBox.first().isEditable(), '面板 · 出盘后「所问之事」仍可编辑');
    const dirSel = page.locator('select.mp-askonly');
    ok((await dirSel.count()) >= 1, '面板 · 有「询问方向」选择器', String(await dirSel.count()));
    if (await dirSel.count()) {
      ok(await dirSel.first().isEnabled(), '面板 · 出盘后「询问方向」仍能切换');
      const beforeDir = await text('#main');
      // 0 号现在是「自动（按问题）」，1 号是「综合」——选综合不会变，挑一个明确方向
      await dirSel.first().selectOption('love');
      await page.waitForTimeout(700);
      const afterDir = await text('#main');
      ok(beforeDir !== afterDir, '面板 · 切方向后解读跟着变（不重摇卦）');
    }
  }
  // 反向守一条：参数输入在同一个出盘态里必须真锁住，否则「问事层可改」只是没锁而已。
  // 名单与单页共用 panel-kit 的 pp.lockParams（mp-askfree 标记类），这里守住接线。
  const lockP = await page.evaluate(() => {
    const date = document.querySelector('#main .mp-input[placeholder^="年-月-日"]');
    const PP = window.__PP || {};
    return {
      dateRO: date ? date.readOnly : null,
      hasFn: typeof PP.lockParams === 'function',
      list: String(PP.ASK_FREE || ''),
    };
  });
  ok(lockP.dateRO === true, '面板 · 出盘后参数输入确实锁住（只读）', `readOnly=${lockP.dateRO}`);
  ok(lockP.hasFn && /mp-askfree/.test(lockP.list),
    '面板 · 锁定名单来自 panel-kit 共用层（mp-askfree 标记类）', lockP.list);
}

// ── 十四·五、全体系结果区文本体检 ──────────────────────────────
// 单页有「全 tab 扫一遍 #out.innerHTML 不许出现 undefined / NaN / [object Object]」，
// 面板一直是跟着各节顺带看，没有独立用例——这一节补上：把面板的每个体系都切一遍、
// 尽量排出一张盘，扫结果卡文本。排不出来的（起名没填名、报数没填数、问卷没答）计入
// skipped 并单独断言覆盖面，避免「只扫到两三个也算过」。
{
  const errsBefore = errors.length;
  const tabs = await page.evaluate(() => {
    const s = new Set();
    document.querySelectorAll('.mp-tool[data-tab]').forEach((e) => s.add(e.dataset.tab));
    return [...s];
  });
  ok(tabs.length >= 18, '面板侧拿得到全部体系 tab', `${tabs.length} 个`);
  const dirty = [];
  const scanned = [];
  const skipped = [];
  for (const k of tabs) {
    await openTool(k);
    await page.waitForTimeout(110);
    // 公共字段先填上；填不动说明是锁定态，先解锁
    await unlockParams();
    await page.evaluate(() => {
      const put = (sel, v) => {
        const n = document.querySelector(sel);
        if (!n || n.disabled || n.readOnly) return;
        n.value = v;
        n.dispatchEvent(new Event('input', { bubbles: true }));
        n.dispatchEvent(new Event('change', { bubbles: true }));
      };
      put('#main .mp-input[placeholder^="年-月-日"]', '1990-05-12');
      put('#main .mp-input[placeholder^="时"]', '14:30');
    });
    const ta = page.locator('.mp-askblock textarea');
    if (await ta.count()) {
      await unlockParams();
      await ta.first().fill('这件事能不能成').catch(() => {});
    }
    await unlockParams();
    await page.locator('.mp-actions button.mp-btn:not(.ghost)').last().click().catch(() => {});
    await page.waitForTimeout(420);
    const s = await page.evaluate(() => {
      const m = document.getElementById('main');
      if (!m) return null;
      const card = m.querySelector('.mp-card');
      return { txt: card ? card.innerText : '', err: !!m.querySelector('.mp-err') };
    });
    // 结果卡太短 = 没排出盘（必填没填 / 问卷没答），跳过但记下来
    if (!s || !s.txt || s.txt.length < 60) { skipped.push(k); continue; }
    scanned.push(k);
    if (/undefined|NaN|\[object Object\]|\bnull\b/.test(s.txt)) {
      const hit = (s.txt.match(/.{0,26}(undefined|NaN|\[object Object\]|null).{0,26}/) || [''])[0];
      dirty.push(`${k}: ${hit.replace(/\s+/g, ' ')}`);
    }
  }
  ok(dirty.length === 0, '面板 · 全体系结果区无 undefined / NaN / [object Object]',
    dirty.slice(0, 3).join(' | '));
  ok(scanned.length >= 12, '面板 · 全体系文本体检覆盖面够（不是只扫到两三个）',
    `扫了 ${scanned.length} 个：${scanned.join(',')}；跳过：${skipped.join(',') || '无'}`);
  ok(errors.length === errsBefore, '全体系体检过程无新增 JS 报错', errors.slice(errsBefore, errsBefore + 2).join(' | '));
}

// ── 十四·六、灵签：一次性动作不出现，可重摇 ───────────────────
{
  const errsBefore = errors.length;
  await openTool('guanyin');
  await page.waitForTimeout(120);
  await unlockParams();
  const go = page.locator('#main .mp-actions button.mp-btn:not(.ghost)').last();
  await go.click();
  await page.waitForTimeout(420);
  const main = await page.locator('#main').innerText();
  const no1 = (main.match(/第\s*(\d+)\s*签/) || [])[1];
  ok(!!no1, '面板 · 灵签出签', no1 ? `第 ${no1} 签` : main.slice(0, 60));
  const barBtns = await page.locator('#main .mp-bar button').allInnerTexts();
  ok(!barBtns.some((x) => x.includes('存入卦例库')), '面板 · 灵签不出「存入卦例库」', barBtns.join('/'));
  ok((await page.locator('#main .mp-nudge').count()) === 0, '面板 · 灵签不出应验提示');
  ok(barBtns.includes('复制文字结果'), '面板 · 灵签仍可复制结果');
  await go.click();
  await page.waitForTimeout(420);
  const main2 = await page.locator('#main').innerText();
  const no2 = (main2.match(/第\s*(\d+)\s*签/) || [])[1];
  ok(!!no2 && no2 !== no1, '面板 · 灵签可重摇且换一支', `${no1} → ${no2}`);
  ok(errors.length === errsBefore, '面板 · 灵签环节无新增 JS 报错', errors.slice(errsBefore, errsBefore + 2).join(' | '));
}

// ── 十五、全程无 JS 报错 ───────────────────────────────────────
ok(errors.length === 0, '面板全程无 JS 报错', errors.slice(0, 3).join(' | '));

await page.screenshot({ path: path.join(root, '_e2e-panel.png') });
await browser.close();
await new Promise((r) => server.close(r));
for (const f of Object.values(tmp)) { try { fs.unlinkSync(f); } catch (e) { /* 已删 */ } }

console.log(`\n${pass} 通过，${fails.length} 失败`);
if (fails.length) { fails.forEach((f) => console.log('  - ' + f)); process.exit(1); }






