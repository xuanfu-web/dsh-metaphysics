#!/usr/bin/env node
// 全体系 × 多宽度 UI 矩阵：把单页 20 个 tab 在 360/390/430/768/1024/1440 六个宽度下各排一次盘，
// 量四件事——有没有横向溢出、结果区有没有元素比容器宽（被裁）、最窄的字是几号、结果是不是真的出来了。
//
// 为什么单独做这一层：e2e-dom 只在 390 与 1280 各挑了一两个体系看，剩下的体系在窄屏什么样子没人量过。
// 「手机上某个 tab 撑出一屏横向滚动条」这种问题，只有把每个 tab 都量一遍才会露出来。
//
// 用法：npm run matrix            （需要本机 Chrome / Edge；找不到就跳过并返回 0）
//      npm run matrix -- --shots  （额外把最窄与最宽各存一张截图）
//      CHROME_PATH=... npm run matrix
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const root = path.resolve(import.meta.dirname, '..');
const pageFile = path.join(root, '命理排盘.html');
const WIDTHS = [360, 390, 430, 768, 1024, 1440];
const MIN_FONT = 10; // 正文最小可读字号：低于它就记一条
const shots = process.argv.includes('--shots');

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
if (!fs.existsSync(pageFile)) {
  console.error('缺交付物：命理排盘.html 不存在，先跑 npm run build:desktop');
  process.exit(1);
}

const browser = await chromium.launch({ executablePath: exe, headless: true, args: ['--allow-file-access-from-files'] });
const rows = [];
const problems = [];

const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: 'light' });
const page = await ctx.newPage();
await page.goto('file:///' + pageFile.replace(/\\/g, '/'), { waitUntil: 'load' });
await page.waitForTimeout(400);

// tab 全表从 DOM 里取（在最宽的视口下取，窄屏会藏掉一部分），别在脚本里再抄一遍
const tabs = await page.evaluate(() => {
  const seen = new Map();
  document.querySelectorAll('[data-tab]').forEach((el) => {
    const k = el.getAttribute('data-tab');
    const label = (el.textContent || '').replace(/\s+/g, ' ').trim();
    if (k && !seen.has(k) && label) seen.set(k, label);
  });
  return [...seen].map(([k, label]) => ({ k, label }));
});

// 同一个 tab 可能有两套按钮（宽屏/窄屏各一份，另一份隐藏），点第一个可见的
async function clickTab(key) {
  const n = await page.locator(`[data-tab="${key}"]`).count();
  for (let i = 0; i < n; i += 1) {
    const el = page.locator(`[data-tab="${key}"]`).nth(i);
    if (await el.isVisible()) { await el.click(); return true; }
  }
  return false;
}

// 首屏按「想干什么」分组，每组只露前 4 个，其余收在「更多」里；量矩阵要先把每组都展开，
// 否则永远只量到 15 个入口，剩下 7 个体系一次都没上过屏。
async function expandGroups() {
  const n = await page.locator('.tmore').count();
  for (let i = 0; i < n; i += 1) {
    const b = page.locator('.tmore').nth(i);
    if (!(await b.isVisible())) continue;
    if ((await b.getAttribute('aria-expanded')) === 'true') continue;
    await b.click();
    await page.waitForTimeout(40);
  }
}

// 问事类体系要先填「所问之事」；起名要一个名字；人格/体质是分页问卷，要逐页答完。
// 这里按用户最省事的路径都填一遍，否则这几类 tab 永远停在「待输入」，量不到它们的结果区。
async function prepare(k) {
  await page.evaluate(() => {
    const q = document.getElementById('question');
    if (q && !q.value.trim() && q.offsetParent) {
      q.value = '今年是否适合换工作？';
      q.dispatchEvent(new Event('input', { bubbles: true }));
    }
    const gn = document.getElementById('givenname');
    if (gn && !gn.value.trim() && gn.offsetParent) {
      gn.value = '沐宸';
      gn.dispatchEvent(new Event('input', { bubbles: true }));
    }
    const names = new Set();
    document.querySelectorAll('input[type="radio"]').forEach((r) => {
      if (!r.offsetParent || r.checked || names.has(r.name)) return;
      names.add(r.name);
      r.checked = true;
      r.dispatchEvent(new Event('change', { bubbles: true }));
    });
  });
  if (k !== 'mbti' && k !== 'constitution') return;
  // 问卷：每页点满第一项，翻到最后一页，再点「看结果」。两套问卷的 id 前缀不同（mbti / cs）
  const pre = k === 'mbti' ? 'mbti' : 'cs';
  for (let i = 0; i < 14; i += 1) {
    await page.evaluate((pfx) => {
      document.querySelectorAll(`#${pfx}-qs .mb-q`).forEach((row) => {
        const r = row.querySelector('input[type="radio"]');
        if (r && !r.checked) { r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); }
      });
    }, pre);
    const next = page.locator(`#${pre}-next`);
    if (!(await next.count()) || !(await next.isVisible()) || !(await next.isEnabled())) break;
    await next.click();
    await page.waitForTimeout(40);
  }
}

for (const width of WIDTHS) {
  await page.setViewportSize({ width, height: 800 });
  // 平铺视图才能看到全部 22 个 tab（分组视图是 21 张精选卡，星座只留在平铺里）
  const flat = page.locator('[data-view="flat"]').first();
  if (await flat.count() && await flat.isVisible()) { await flat.click(); await page.waitForTimeout(80); }
  await expandGroups();
  for (const { k, label } of tabs) {
    // 先清掉上一个体系的结果，免得「这个 tab 没出结果」被上一次的残留掩盖
    await page.evaluate(() => { const o = document.getElementById('out'); if (o) o.innerHTML = ''; });
    if (!(await clickTab(k))) continue;
    await page.waitForTimeout(60);
    await prepare(k);
    await page.waitForTimeout(60);
    let ran = false;
    // 其他体系走「排盘 / 起卦」，问卷类走「看结果」——两个按钮都是页面上真实存在的入口
    for (const sel of ['#go', `#${k === 'mbti' ? 'mbti' : 'cs'}-submit`]) {
      const btn = page.locator(sel);
      if (!(await btn.count()) || !(await btn.isVisible())) continue;
      if (!(await btn.isEnabled())) continue;
      await btn.click();
      ran = true;
      break;
    }
    await page.waitForTimeout(420);
    const m = await page.evaluate((minFont) => {
      const de = document.documentElement;
      const out = document.getElementById('out');
      const cs = getComputedStyle(de);
      const overflow = de.scrollWidth - de.clientWidth;
      let widest = 0; let who = '';
      if (out) {
        out.querySelectorAll('*').forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.width > widest && r.width > out.clientWidth + 2) {
            widest = r.width;
            who = el.tagName.toLowerCase() + (el.className ? '.' + String(el.className).split(' ')[0] : '');
          }
        });
      }
      // 最窄的字：只看结果区里真有文字的节点，不把隐藏元素和纯图标算进来
      let minSize = 99; let minWho = '';
      if (out) {
        out.querySelectorAll('*').forEach((el) => {
          if (!el.offsetParent && el.tagName !== 'BODY') return;
          const txt = (el.textContent || '').trim();
          if (!txt) return;
          const hasTextNode = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
          if (!hasTextNode) return;
          const fs2 = parseFloat(getComputedStyle(el).fontSize);
          if (fs2 && fs2 < minSize) { minSize = fs2; minWho = el.tagName.toLowerCase() + (el.className ? '.' + String(el.className).split(' ')[0] : ''); }
        });
      }
      return {
        len: out ? out.innerHTML.length : 0,
        empty: out ? !out.textContent.trim() : true,
        overflow,
        widest: Math.round(widest),
        who,
        minSize: minSize === 99 ? null : minSize,
        minWho,
        pad: cs.paddingLeft,
        scrollbar: window.innerWidth - de.clientWidth,
        lowFont: minSize !== 99 && minSize < minFont,
      };
    }, MIN_FONT);
    const row = { width, tab: k, label, ran, ...m };
    rows.push(row);
    // 待输入的体系没排盘，但它的表单同样要量：横向溢出、字号一样会出问题
    if (ran && m.empty) problems.push(`${width}px · ${label} 没出结果`);
    else if (m.overflow > 2) problems.push(`${width}px · ${label} 横向溢出 ${m.overflow}px（${m.who || '未知来源'}）`);
    else if (m.widest > 0 && m.widest > width) problems.push(`${width}px · ${label} 有元素宽 ${m.widest}px（${m.who}）`);
    else if (m.lowFont) problems.push(`${width}px · ${label} 字号 ${m.minSize}px（${m.minWho}）低于 ${MIN_FONT}px`);
  }
}

if (shots) {
  await page.setViewportSize({ width: 360, height: 800 });
  for (const k of ['ziwei', 'bazi', 'qimen', 'daliuren']) {
    if (await clickTab(k)) { await page.waitForTimeout(60); const g = page.locator('#go'); if (await g.isVisible()) await g.click(); await page.waitForTimeout(400); }
    await page.screenshot({ path: path.join(root, '.print-out', `_r11-matrix-360-${k}.png`) });
  }
}

await browser.close();

// 每个宽度的汇总：体系数 / 溢出 / 最窄字 / 最宽元素占视口比例
const byWidth = WIDTHS.map((w) => {
  const all = rows.filter((r) => r.width === w);
  const list = all.filter((r) => r.ran);
  const fonts = list.map((r) => r.minSize).filter((x) => x);
  return {
    width: w,
    tabs: all.length,
    ran: list.length,
    needsInput: all.filter((r) => !r.ran).map((r) => r.label),
    empty: list.filter((r) => r.empty).length,
    overflow: list.filter((r) => r.overflow > 2).length,
    worstOverflow: Math.max(0, ...list.map((r) => r.overflow)),
    minFont: fonts.length ? Math.min(...fonts) : null,
    lowFont: list.filter((r) => r.lowFont).length,
  };
});

const head = '| 宽度 | 体系 | 已排盘 | 待输入 | 溢出 | 最大溢出 | 最窄字 | 字低于 10px |';
const sep = '|---|---|---|---|---|---|---|---|';
console.log(head);
console.log(sep);
for (const s of byWidth) {
  console.log(`| ${s.width}px | ${s.tabs} | ${s.ran - s.empty}/${s.ran} | ${s.needsInput.length ? s.needsInput.join('、') : '—'} | ${s.overflow} | ${s.worstOverflow}px | ${s.minFont == null ? '—' : s.minFont + 'px'} | ${s.lowFont} |`);
}

const outDir = path.join(root, '.print-out');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'ui-matrix.json'), `${JSON.stringify({ widths: WIDTHS, minFont: MIN_FONT, byWidth, rows }, null, 1)}\n`);

if (problems.length) {
  console.log(`\n问题 ${problems.length} 条：`);
  for (const p of problems.slice(0, 30)) console.log('  ' + p);
  process.exit(1);
}
console.log(`\n全绿：${rows.length} 个组合（${WIDTHS.length} 个宽度 × ${tabs.length} 个体系）无溢出、无低字、全部出结果。`);
