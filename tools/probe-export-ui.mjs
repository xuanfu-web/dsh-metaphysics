#!/usr/bin/env node
// 导出界面探针：把「存盘面图」「存 PDF 预览工具栏」「深浅色切换」这三处
// 放进真浏览器里，量出实际几何与命中结果，而不是靠读 CSS 猜。
//
// 用法：node tools/probe-export-ui.mjs [--out probe.json] [--keep]
// 前置：先 npm run build:desktop（读根目录 命理排盘.html）。
//
// 为什么需要它：这三处的问题都是「看得见但点不动」，静态断言测不到——
// 按钮 rect 相交、被相邻元素盖住、主题类切了但纸上没变，都只有在布局算完之后才成立。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';

const root = path.resolve(import.meta.dirname, '..');
const pageFile = path.join(root, '命理排盘.html');
const argOut = process.argv.indexOf('--out');
const outFile = argOut > 0 ? path.resolve(process.argv[argOut + 1]) : path.join(root, 'probe-export-ui.json');

const CANDIDATES = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
].filter(Boolean);
const exe = CANDIDATES.find((p) => { try { return fs.existsSync(p); } catch (e) { return false; } });
if (!exe) { console.log('跳过：没找到 Chrome / Edge，设 CHROME_PATH 再跑。'); process.exit(0); }
if (!fs.existsSync(pageFile)) { console.error('缺 命理排盘.html，先 npm run build:desktop'); process.exit(1); }

const VIEWPORTS = [
  { name: 'wide', width: 1280, height: 900 },
  { name: 'mid', width: 900, height: 800 },
  { name: 'narrow', width: 520, height: 800 },
];

const report = { exe, page: pageFile, viewports: {}, longCard: null, theme: null, errors: [] };

const browser = await chromium.launch({ executablePath: exe, headless: true });

async function boot(width, height) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => report.errors.push('pageerror: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error') report.errors.push('console: ' + m.text().slice(0, 200)); });
  await page.goto(pathToFileURL(pageFile).href, { waitUntil: 'load', timeout: 180000 });
  await page.evaluate(() => {
    const b = [...document.querySelectorAll('button')].find((x) => /八字看这人/.test(x.textContent || ''));
    if (b) b.click();
  });
  await page.fill('#date', '1990-06-22');
  await page.fill('#time', '10:00');
  await page.selectOption('#gender', 'male').catch(() => {});
  await page.click('#go');
  await page.waitForSelector('[data-act="pdf"]', { timeout: 180000 });
  return { ctx, page };
}

// 量工具栏：每个可直接点的控件取 rect，两两判相交，中心点做命中测试
const MEASURE = () => {
  const bar = document.querySelector('#mp-report .mp-rt-bar');
  if (!bar) return { ok: false, reason: 'no bar' };
  const nodes = [...bar.querySelectorAll('button, .seg, b, .tip')];
  const rects = nodes.map((el) => {
    const r = el.getBoundingClientRect();
    return {
      tag: el.tagName.toLowerCase(),
      act: el.getAttribute('data-rt') || el.getAttribute('data-rt-theme') || '',
      text: (el.textContent || '').trim().slice(0, 12),
      x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height),
    };
  });
  // 只比可点的按钮，文字节点互相压着无所谓
  const btns = rects.filter((r) => r.tag === 'button');
  const overlaps = [];
  for (let i = 0; i < btns.length; i += 1) {
    for (let j = i + 1; j < btns.length; j += 1) {
      const a = btns[i]; const b = btns[j];
      const ix = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
      const iy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
      const area = Math.max(0, ix) * Math.max(0, iy);
      if (area > 4) {
        overlaps.push({
          a: a.text || a.act, b: b.text || b.act,
          area: Math.round(area),
          pctOfSmaller: Math.round((area / Math.min(a.w * a.h, b.w * b.h)) * 100),
        });
      }
    }
  }
  // 命中测试：中心点上最顶层的元素是不是这个按钮本身（或它的子节点）
  const hits = btns.map((r) => {
    const cx = r.x + r.w / 2; const cy = r.y + r.h / 2;
    const top = document.elementFromPoint(cx, cy);
    const el = [...bar.querySelectorAll('button')].find((b) => {
      const q = b.getBoundingClientRect();
      return Math.abs(q.x - r.x) < 1.5 && Math.abs(q.y - r.y) < 1.5;
    });
    const own = !!top && !!el && (top === el || el.contains(top));
    return { text: r.text || r.act, hitSelf: own, topTag: top ? top.tagName.toLowerCase() : null, topClass: top ? String(top.className || '').slice(0, 40) : null };
  });
  const br = bar.getBoundingClientRect();
  return {
    ok: true,
    barHeight: Math.round(br.height),
    barRows: (() => { const ys = [...new Set(rects.map((r) => r.y))].sort((a, b) => a - b); return ys.length; })(),
    controls: rects,
    overlaps,
    hits,
    blocked: hits.filter((h) => !h.hitSelf).map((h) => h.text),
  };
};

// ① 存盘面图：拦掉真正落盘的两条路（另存为对话框 / <a download>），看按钮到底做了什么事。
//    前置：先把精装预览关掉——浮层开着时 body.mp-reporting 会把面板藏起来，
//    [data-act="png"] 虽然还能派发 click，但那不是用户真实场景。
async function probeLongCard(page) {
  try {
    await page.evaluate(() => {
      const b = document.querySelector('#mp-report [data-rt="close"]');
      if (b) b.click();
    });
    await page.waitForTimeout(300);
  } catch (e) { /* 没开浮层就直接量 */ }
  return page.evaluate(async () => {
    const log = { clicks: [], notices: [], canvasOk: null, reason: null, savePicker: 0 };
    const orig = HTMLAnchorElement.prototype.click;
    HTMLAnchorElement.prototype.click = function patched() {
      log.clicks.push({ download: this.download || '', hrefHead: (this.href || '').slice(0, 30), hrefLen: (this.href || '').length });
      return undefined; // 不真的下载，避免 headless 里落盘
    };
    // Electron/Chromium 里 showSaveFilePicker 存在时优先走它；这里让它像用户按了取消，
    // 好让代码落到 <a download> 那一档，两条路都能被观察到
    const origPick = window.showSaveFilePicker;
    window.showSaveFilePicker = async () => {
      log.savePicker += 1;
      throw Object.assign(new Error('probe cancel'), { name: 'AbortError' });
    };
    const btn = document.querySelector('[data-act="png"]');
    if (!btn) { HTMLAnchorElement.prototype.click = orig; window.showSaveFilePicker = origPick; return { missing: true, log }; }
    // 生成层单独量一次：拿到空串就说明 canvas 那一段挂了
    try {
      const PP = window.__PP || {};
      if (typeof PP.summaryCardPNG === 'function') {
        const r = window.__MP_LAST__ ? window.__MP_LAST__() : null;
        if (r) {
          const url = PP.summaryCardPNG(r.r, r.it);
          log.canvasOk = typeof url === 'string' && url.startsWith('data:image/png');
        } else {
          log.reason = 'no __MP_LAST__';
        }
      } else {
        log.reason = 'no summaryCardPNG';
      }
    } catch (e) { log.reason = String((e && e.message) || e); }
    btn.click();
    await new Promise((res) => setTimeout(res, 700));
    HTMLAnchorElement.prototype.click = orig;
    window.showSaveFilePicker = origPick;
    log.notices = [...document.querySelectorAll('.notice,.toast,[role="status"],.mp-notice,.pp-notice')]
      .map((n) => (n.textContent || '').trim().slice(0, 60)).filter(Boolean).slice(0, 6);
    return log;
  });
}

try {
  for (const vp of VIEWPORTS) {
    const { ctx, page } = await boot(vp.width, vp.height);
    // 打开精装预览
    let opened = true;
    try {
      await page.click('[data-act="pdf"]', { timeout: 120000 });
      await page.waitForSelector('#mp-report .mp-rt-bar', { timeout: 180000 });
    } catch (e) { opened = false; report.viewports[vp.name] = { opened: false, error: String((e && e.message) || e).slice(0, 200) }; }
    if (opened) {
      await page.waitForTimeout(600);
      const m = await page.evaluate(MEASURE);
      report.viewports[vp.name] = { opened: true, ...m };
      // 主题切换：点「浅色」再点「深色」，看纸面底色真的变了没
      if (vp.name === 'wide') {
        const themeProbe = async (label) => page.evaluate((sel) => {
          const root = document.querySelector('#mp-report');
          const sheet = root && root.querySelector('.sheet');
          const cs = sheet ? getComputedStyle(sheet) : null;
          const btn = root && root.querySelector(`[data-rt-theme="${sel}"]`);
          return {
            mode: sel,
            pressed: btn ? btn.getAttribute('aria-pressed') : null,
            rootClass: root ? root.className : null,
            bodyClass: document.body.className,
            sheetBg: cs ? cs.backgroundColor : null,
            tip: (root && root.querySelector('.tip') ? root.querySelector('.tip').textContent : '').trim(),
          };
        }, label);
        const seq = [];
        for (const mode of ['light', 'dark', 'auto']) {
          await page.evaluate((m2) => { const b = document.querySelector(`#mp-report [data-rt-theme="${m2}"]`); if (b) b.click(); }, mode);
          await page.waitForTimeout(260);
          seq.push(await themeProbe(mode));
        }
        report.theme = seq;
      }
    }
    if (vp.name === 'wide') report.longCard = await probeLongCard(page);
    await ctx.close();
  }
} finally {
  await browser.close();
}

fs.writeFileSync(outFile, JSON.stringify(report, null, 2), 'utf8');
console.log('→ ' + outFile);
for (const [k, v] of Object.entries(report.viewports)) {
  const line = v.opened
    ? `${k}: bar ${v.barHeight}px / ${v.barRows} 行 / 重叠 ${v.overlaps.length} 对 / 点不到 ${v.blocked.length} 个${v.blocked.length ? ' → ' + v.blocked.join('、') : ''}`
    : `${k}: 未打开（${v.error}）`;
  console.log('  ' + line);
}
if (report.longCard) {
  // probeLongCard 返回的就是页面里的 log（btn 缺失时是 { missing:true, log }），两种形状都认
  const lc = report.longCard.log && !report.longCard.clicks ? report.longCard.log : report.longCard;
  console.log(`  存盘面图: clicks=${(lc.clicks || []).length} canvas=${lc.canvasOk} picker=${lc.savePicker} 提示=${JSON.stringify(lc.notices || [])}${lc.reason ? ' reason=' + lc.reason : ''}${report.longCard.missing ? ' [按钮没找到]' : ''}`);
}
if (report.theme) console.log('  主题: ' + report.theme.map((t) => `${t.mode}:${t.pressed}/${t.sheetBg}`).join('  '));
if (report.errors.length) console.log('  页面错误: ' + report.errors.slice(0, 4).join(' | '));
