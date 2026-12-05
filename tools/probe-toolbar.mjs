// 工具栏复现：打开用户实际在看的那个 html，排一盘，开预览，把每一格点一遍。
// 只量事实（状态有没有变、有没有报错、按钮在不在框里），不改任何东西。
// 用法：node tools/probe-toolbar.mjs [html路径]
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const CANDIDATES = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
].filter(Boolean);
const exe = CANDIDATES.find((p) => { try { return fs.existsSync(p); } catch { return false; } });
if (!exe) { console.log('没找到 Chrome/Edge'); process.exit(0); }

const target = path.resolve(process.argv[2] || 'C:/Users/Administrator/Desktop/办公与办事/命理排盘.html');
console.log('目标:', target);
console.log('大小:', fs.statSync(target).size, '字节');
console.log('时间:', fs.statSync(target).mtime.toISOString());
const src = fs.readFileSync(target, 'utf8');
console.log('含 seg-ed:', src.includes('seg-ed'), '含 data-rt-edition:', src.includes('data-rt-edition'));

const browser = await chromium.launch({ executablePath: exe, headless: true });
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, colorScheme: 'light' });
const page = await ctx.newPage();
const errs = [];
page.on('pageerror', (e) => errs.push('pageerror: ' + e.message));
page.on('console', (m) => { if (m.type() === 'error') errs.push('console: ' + m.text()); });

await page.goto('file:///' + target.replace(/\\/g, '/'), { waitUntil: 'load' });
await page.waitForTimeout(1000);

const first = await page.evaluate(() => ({
  api: Object.keys(window.__MP_REPORT || {}),
  tabs: [...document.querySelectorAll('[data-tab]')].map((e) => e.getAttribute('data-tab')),
  buttons: [...document.querySelectorAll('button')].map((b) => b.textContent.trim()).filter(Boolean).slice(0, 30),
  hasReport: !!document.querySelector('#mp-report'),
}));
console.log('\n首屏:', JSON.stringify(first, null, 1));
console.log('首屏错误:', errs);

// 排一盘八字
const clicked = await page.evaluate(() => {
  const tab = document.querySelector('[data-tab="bazi"]');
  if (tab) tab.click();
  return !!tab;
});
await page.waitForTimeout(400);
const plan = await page.evaluate(() => {
  const b = [...document.querySelectorAll('button')].find((x) => /排盘|开始推算|看看/.test(x.textContent || ''));
  if (b) { b.click(); return b.textContent.trim(); }
  return null;
});
await page.waitForTimeout(2500);
console.log('\n切 tab:', clicked, '点排盘:', plan);

const afterPlan = await page.evaluate(() => ({
  hasCard: !!document.querySelector('.mp-card, .pp-bz, .result'),
  bodyLen: (document.body.innerText || '').length,
  errText: (document.querySelector('.mp-err, .error') || {}).textContent || '',
}));
console.log('排盘后:', JSON.stringify(afterPlan));

// 开预览
const opened = await page.evaluate(() => {
  const b = [...document.querySelectorAll('button')].find((x) => /精装|PDF|导出/.test(x.textContent || ''));
  if (b) { b.click(); return b.textContent.trim(); }
  return null;
});
await page.waitForTimeout(2000);
console.log('\n点导出:', opened);

const bar = await page.evaluate(() => {
  const root = document.querySelector('#mp-report');
  if (!root) return { missing: true };
  const b = root.querySelector('.mp-rt-bar');
  if (!b) return { noBar: true };
  const br = b.getBoundingClientRect();
  const items = [...b.querySelectorAll('button')].map((x) => {
    const r = x.getBoundingClientRect();
    return {
      t: x.textContent.trim().slice(0, 8),
      attrs: [...x.attributes].map((a) => a.name + '=' + a.value).filter((s) => /data-rt|aria-pressed/.test(s)),
      rect: [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)],
    };
  });
  return {
    barRect: [Math.round(br.x), Math.round(br.y), Math.round(br.width), Math.round(br.height)],
    items,
    sheets: root.querySelectorAll('.sheet').length,
    stageLen: (root.querySelector('.mp-rt-stage') || {}).innerHTML ? root.querySelector('.mp-rt-stage').innerHTML.length : 0,
    display: getComputedStyle(root).display,
    zIndex: getComputedStyle(root).zIndex,
  };
});
console.log('\n工具栏:', JSON.stringify(bar, null, 1));
console.log('开预览后错误:', errs);

// 逐个点
if (!bar.missing && !bar.noBar) {
  const clicks = [];
  const n = bar.items.length;
  for (let i = 0; i < n; i++) {
    const before = await page.evaluate(() => ({
      pressed: [...document.querySelectorAll('#mp-report .mp-rt-bar [aria-pressed]')].map((e) => e.textContent.trim() + ':' + e.getAttribute('aria-pressed')),
      sheets: document.querySelectorAll('#mp-report .sheet').length,
      stageLen: (document.querySelector('.mp-rt-stage') || {}).innerHTML ? document.querySelector('.mp-rt-stage').innerHTML.length : 0,
      stillOpen: !!document.querySelector('#mp-report'),
    }));
    const err0 = errs.length;
    const label = await page.evaluate((idx) => {
      const b = [...document.querySelectorAll('#mp-report .mp-rt-bar button')][idx];
      if (!b) return null;
      b.click();
      return b.textContent.trim();
    }, i);
    await page.waitForTimeout(600);
    const after = await page.evaluate(() => ({
      pressed: [...document.querySelectorAll('#mp-report .mp-rt-bar [aria-pressed]')].map((e) => e.textContent.trim() + ':' + e.getAttribute('aria-pressed')),
      sheets: document.querySelectorAll('#mp-report .sheet').length,
      stageLen: (document.querySelector('.mp-rt-stage') || {}).innerHTML ? document.querySelector('.mp-rt-stage').innerHTML.length : 0,
      stillOpen: !!document.querySelector('#mp-report'),
    }));
    clicks.push({
      i, label,
      changed: JSON.stringify(before) !== JSON.stringify(after),
      before: before.pressed.filter((p) => /true/.test(p)),
      after: after.pressed.filter((p) => /true/.test(p)),
      sheets: before.sheets + '→' + after.sheets,
      stage: before.stageLen + '→' + after.stageLen,
      open: before.stillOpen + '→' + after.stillOpen,
      newErrs: errs.slice(err0),
    });
    if (!after.stillOpen) break;
  }
  console.log('\n逐格点击:');
  clicks.forEach((c) => console.log(`  [${c.i}] ${c.label}  变化=${c.changed}  pressed=${JSON.stringify(c.after)}  sheets=${c.sheets}  stage=${c.stage}  开着=${c.open}  err=${c.newErrs.join('|') || '无'}`));
}

// 三档宽度
for (const w of [1280, 820, 520]) {
  await page.setViewportSize({ width: w, height: 900 });
  await page.waitForTimeout(300);
  const g = await page.evaluate(() => {
    const b = document.querySelector('#mp-report .mp-rt-bar');
    if (!b) return { gone: true };
    const br = b.getBoundingClientRect();
    const items = [...b.querySelectorAll('button')].map((x) => {
      const r = x.getBoundingClientRect();
      const cx = r.x + r.width / 2; const cy = r.y + r.height / 2;
      const hit = document.elementFromPoint(cx, cy);
      return { t: x.textContent.trim().slice(0, 6), r: [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)], hitOk: !!(hit && (hit === x || (hit.closest && hit.closest('button') === x))) };
    });
    return { barH: Math.round(br.height), barW: Math.round(br.width), items };
  });
  console.log(`\n${w}px:`, JSON.stringify(g));
}

await page.screenshot({ path: 'shots/probe-toolbar-520.png' }).catch(() => {});
await browser.close();
console.log('\n全部错误:', errs);
