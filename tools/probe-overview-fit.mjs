// 临时探针：2000 / 2880 视口下总览纸面是否水平居中（M1.2 #7 的口径确认）
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const CANDIDATES = [
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
];
const exe = CANDIDATES.find((p) => fs.existsSync(p));

const file = 'file:///' + path.resolve('命理排盘.html').replace(/\\/g, '/');

const browser = await chromium.launch({ executablePath: exe, headless: true });

for (const w of [1440, 2000, 2880]) {
  const page = await browser.newPage({ viewport: { width: w, height: 1000 }, deviceScaleFactor: 1 });
  await page.goto(file);
  await page.waitForSelector('#go', { timeout: 20000 });
  await page.fill('#date', '1990-05-12');
  await page.fill('#time', '14:30');
  await page.click('#go');
  await page.waitForTimeout(1200);
  await page.click('[data-act="pdf"]');
  await page.waitForSelector('#mp-report .sheet', { timeout: 20000 });
  await page.waitForTimeout(900);
  const r = await page.evaluate(() => {
    const stage = document.querySelector('#mp-report .mp-rt-stage');
    const sheets = [...document.querySelectorAll('#mp-report .sheet')];
    const s = sheets[1] || sheets[0];
    const rb = s.getBoundingClientRect();
    const rt = stage.getBoundingClientRect();
    return {
      vw: window.innerWidth,
      stageW: Math.round(rt.width),
      stageLeft: Math.round(rt.left),
      sheetLeft: Math.round(rb.left),
      sheetRight: Math.round(rb.right),
      sheetW: Math.round(rb.width),
      leftGap: Math.round(rb.left - rt.left),
      rightGap: Math.round(rt.right - rb.right),
      scale: getComputedStyle(document.querySelector('#mp-report')).getPropertyValue('--rt-scale').trim(),
      stageDisplay: getComputedStyle(stage).display,
      stageJustify: getComputedStyle(stage).justifyContent,
      sheetMarginLeft: getComputedStyle(s).marginLeft,
      sheetMarginRight: getComputedStyle(s).marginRight,
    };
  });
  console.log(JSON.stringify(r));
  await page.close();
}

await browser.close();
