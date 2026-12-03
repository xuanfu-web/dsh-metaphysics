// 临时探针：M1.2 版式验收（脚注口径 / 柱高归一 / 柱底竖线 / 表头 / 边框色）
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const CANDIDATES = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
];
const exe = CANDIDATES.find((p) => fs.existsSync(p));
const file = 'file:///' + path.resolve('命理排盘.html').replace(/\\/g, '/');

const browser = await chromium.launch({ executablePath: exe, headless: true });
const page = await browser.newPage({ viewport: { width: 1280, height: 1400 }, deviceScaleFactor: 2 });
await page.goto(file);
await page.waitForSelector('#go', { timeout: 20000 });
// 默认体系是紫微；总览只挂在八字全解上，先切到八字
const picked = await page.evaluate(() => {
  const btns = [...document.querySelectorAll('button')];
  const b = btns.find((x) => (x.textContent || '').trim() === '八字');
  if (!b) return false;
  b.click();
  return true;
});
console.log('switch bazi=' + picked);
await page.waitForTimeout(400);
await page.fill('#date', '1990-05-12');
await page.fill('#time', '14:30');
await page.click('#go');
await page.waitForTimeout(1200);
await page.click('[data-act="pdf"]');
await page.waitForSelector('#mp-report .sheet', { timeout: 20000 });
await page.waitForTimeout(900);
await page.evaluate(() => {
  document.querySelector('#mp-report .mp-rt-stage').style.setProperty('--rt-scale', '1');
});
await page.waitForTimeout(600);

const measure = () =>
  page.evaluate(() => {
    const sheets = [...document.querySelectorAll('#mp-report .sheet')];
    const ov = sheets.find((s) => s.querySelector('.ov')) || sheets[1];
    const cards = [...ov.querySelectorAll('.ov-card')];
    const ems = cards.map((c) => (c.querySelector('em') || {}).textContent || '');
    const bars = [...ov.querySelectorAll('.ov-g5 i')].map((i) => {
      const r = i.getBoundingClientRect();
      return { h: +r.height.toFixed(1), k: i.classList.contains('k') };
    });
    const kBar = [...ov.querySelectorAll('.ov-g5 i.k')][0];
    const headCell = ov.querySelector('.ov-t thead th');
    const sCell = ov.querySelector('.ov-t tbody td s');
    const cm = headCell ? getComputedStyle(headCell) : null;
    return {
      sheets: sheets.length,
      titles: sheets.map((s) => ((s.querySelector('h1') || {}).textContent || '').trim().slice(0, 12)),
      hasOv: !!ov.querySelector('.ov'),
      foot: ems[ems.length - 1] || '',
      barCount: bars.length,
      barMax: bars.length ? Math.max(...bars.map((b) => b.h)) : 0,
      barMin: bars.length ? Math.min(...bars.map((b) => b.h)) : 0,
      kCount: bars.filter((b) => b.k).length,
      kAfter: kBar ? getComputedStyle(kBar, '::after').height : null,
      headText: (headCell && headCell.textContent || '').trim(),
      borderBottom: cm ? cm.borderBottomColor : null,
      gradeFont: sCell ? getComputedStyle(sCell).fontSize : null,
      gradeMargin: sCell ? getComputedStyle(sCell).marginLeft : null,
      legend: (ov.querySelector('.ov-legend') || {}).textContent || '',
    };
  });

const shot = async (name) => {
  const idx = await page.evaluate(() => {
    const ss = [...document.querySelectorAll('#mp-report .sheet')];
    return ss.findIndex((s) => s.querySelector('.ov'));
  });
  if (idx < 0) { console.log('NO .ov sheet, skip ' + name); return; }
  await page.locator('#mp-report .sheet').nth(idx).screenshot({ path: name });
};

await page.click('[data-rt-theme="dark"]').catch(() => {});
await page.waitForTimeout(500);
console.log('dark ' + JSON.stringify(await measure()));
await shot('shots/m12-dark.png');
await page.locator('.ov-band').screenshot({ path: 'shots/m12-band-dark.png' });

await page.click('[data-rt-theme="light"]').catch(() => {});
await page.waitForTimeout(500);
console.log('light ' + JSON.stringify(await measure()));
await shot('shots/m12-light.png');
await page.locator('.ov-band').screenshot({ path: 'shots/m12-band-light.png' });

await browser.close();



