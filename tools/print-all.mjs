/**
 * 盘表 × 两版 真打印（盘表读 test/fixtures/accuracy-cases.json，现 17 盘）.
 *
 * 之前只真打了 C01 一张，其余是在引擎层扫行数（6–8 行）推的「不会溢出」。
 * 推得对，但推不算数——这里把盘表里每一盘两版全打一遍 PDF，数页、量溢出、抓窄表横向溢出。
 * 第五轮起 fixture 加了 5 张极端盘（1900 / 2099 / 44 / 20 / 45 岁，extreme: true）：
 * P2/P3/P4/P10 的分支没有它们就没法复现。
 *
 * 跑法：node tools/print-all.mjs [--keep]
 *   --keep  把 PDF 留在 .print-out/ 里，方便肉眼翻
 *
 * 判据（任一不过就 FAIL，最后按盘列出）：
 *   1. PDF 页数 ≥ 10（少于此说明主结构没渲染出来）
 *   2. 页数与 .sheet 张数相等（sheet 是打印的纸面单位，1:1 才对得上）
 *   3. 没有 sheet 的内容高度超过纸面高度（纵向截断）
 *   4. 没有表格宽度超过纸面宽度（横向溢出）
 *   5. 没有 undefined / NaN / [object Object] 漏进正文
 */
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { chromium } from 'playwright-core';

const root = path.resolve(import.meta.dirname, '..');
const keep = process.argv.includes('--keep');
const onlyArg = (process.argv.find((a) => a.startsWith('--only=')) || '').slice(7);
const outDir = path.join(root, '.print-out');
if (keep && !fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

const cases = JSON.parse(fs.readFileSync(path.join(root, 'test/fixtures/accuracy-cases.json'), 'utf8'));
const exe = ['C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find((x) => fs.existsSync(x));
if (!exe) throw new Error('找不到 Chrome / Edge');

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8' };
const server = http.createServer((req, res) => {
  const rel = decodeURIComponent(String(req.url || '/').split('?')[0]).replace(/^\/+/, '') || '命理排盘.html';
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
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));

await page.goto(base + '/' + encodeURIComponent('命理排盘.html') + '?e2e=1', { waitUntil: 'load' });
await page.waitForFunction(() => !!(window.Engine && window.Engine.buildFullRead && window.__MP_REPORT), null, { timeout: 30000 });

/** PDF 页数：直接数 /Type /Page 对象，不引第三方库 */
function pdfPages(buf) {
  const s = buf.toString('latin1');
  const m = s.match(/\/Type\s*\/Page[^s]/g);
  if (m && m.length) return m.length;
  const m2 = s.match(/\/Count\s+(\d+)/);
  return m2 ? Number(m2[1]) : 0;
}

const rows = [];
for (const cs of cases.filter((x) => !onlyArg || x.id === onlyArg)) {
  const openResult = await page.evaluate(async ({ birth }) => {
    const b = { calendar: 'solar', datetime: birth.datetime, gender: birth.gender,
      trueSolar: birth.trueSolar, lateZi: birth.lateZi, nowYear: 2026,
      // fixture 里写的是 place，早先这里漏传，于是样张的四柱全是「没给出生地」那组
      address: birth.place || birth.address, longitude: birth.longitude };
    const r = window.Engine.compute({ system: 'bazi', ...b });
    let zw = null;
    try { zw = window.Engine.compute({ system: 'ziwei', ...b }); } catch (e) { zw = null; }
    const it = { fullRead: window.Engine.buildFullRead(r, { zw, editions: 'both' }) };
    if (!it.fullRead || !it.fullRead.platesPlain) return { err: '没有 platesPlain' };
    await window.__MP_REPORT.open({ r, it });
    await new Promise((res) => setTimeout(res, 900));
    return { ok: true, plates: it.fullRead.plates.length, plain: it.fullRead.platesPlain.length };
  }, { birth: cs.birth });
  if (openResult.err) { rows.push({ id: cs.id, err: openResult.err }); continue; }

  const read = await page.evaluate(() => {
    const stage = document.querySelector('#mp-report .mp-rt-stage');
    if (!stage) return { err: '没有 stage' };
    const sheets = [...stage.querySelectorAll('.sheet')];
    const over = [];
    const wide = [];
    sheets.forEach((s, i) => {
      // 纸面高度：把 sheet 的固定高度当基准（A4 比例，report.js 里定死）
      const sh = s.scrollHeight;
      const ch = s.clientHeight;
      if (sh - ch > 2) over.push(`p${i + 1}:${sh - ch}`);
      s.querySelectorAll('table, pre, .fr-tl').forEach((t) => {
        if (t.scrollWidth - t.clientWidth > 2) wide.push(`p${i + 1}`);
      });
    });
    const txt = stage.innerText || '';
    const dirty = [];
    if (/undefined/.test(txt)) dirty.push('undefined');
    if (/NaN/.test(txt)) dirty.push('NaN');
    if (/\[object Object\]/.test(txt)) dirty.push('[object Object]');
    // 模板字符串写成普通字符串时，`${...}` 会原样印出来（第五轮在应期版 evidence 行漏过一次）：
    if (/\$\{/.test(txt)) dirty.push('${');
    return { sheets: sheets.length, over, wide: [...new Set(wide)], dirty, chars: txt.replace(/\s+/g, '').length };
  });
  if (read.err) { rows.push({ id: cs.id, err: read.err }); continue; }

  // 依据版真打印
  const pdfEv = await page.pdf({ format: 'A4', printBackground: true, margin: { top: '0', right: '0', bottom: '0', left: '0' } });
  const pagesEv = pdfPages(pdfEv);
  if (keep) fs.writeFileSync(path.join(outDir, `${cs.id}-evidence.pdf`), pdfEv);

  // 断语版
  await page.evaluate(() => window.__MP_REPORT.setEdition('plain'));
  await page.waitForTimeout(1100);
  const readPlain = await page.evaluate(() => {
    const stage = document.querySelector('#mp-report .mp-rt-stage');
    const sheets = [...stage.querySelectorAll('.sheet')];
    const over = sheets.filter((s) => s.scrollHeight - s.clientHeight > 2).length;
    return { sheets: sheets.length, over, chars: (stage.innerText || '').replace(/\s+/g, '').length };
  });
  const pdfPlain = await page.pdf({ format: 'A4', printBackground: true, margin: { top: '0', right: '0', bottom: '0', left: '0' } });
  const pagesPlain = pdfPages(pdfPlain);
  if (keep) fs.writeFileSync(path.join(outDir, `${cs.id}-plain.pdf`), pdfPlain);

  await page.evaluate(() => window.__MP_REPORT.close());
  await page.waitForTimeout(250);

  rows.push({
    id: cs.id, extreme: !!cs.extreme, sheets: read.sheets, pagesEv, over: read.over, wide: read.wide, dirty: read.dirty,
    plainSheets: readPlain.sheets, pagesPlain, plainOver: readPlain.over,
    ratio: readPlain.chars / (read.chars || 1),
  });
  process.stdout.write(`  ${cs.id}  依据 ${pagesEv}p  断语 ${pagesPlain}p  ${(readPlain.chars / (read.chars || 1)).toFixed(3)}\n`);
}

await browser.close();
server.close();

// ── 判据 ──────────────────────────────────────────────
const fails = [];
for (const r of rows) {
  if (r.err) { fails.push(`${r.id}: ${r.err}`); continue; }
  if (r.pagesEv < 10) fails.push(`${r.id}: 依据版只 ${r.pagesEv} 页`);
  if (r.pagesEv !== r.sheets) fails.push(`${r.id}: 页数 ${r.pagesEv} ≠ sheet ${r.sheets}`);
  if (r.pagesPlain !== r.plainSheets) fails.push(`${r.id}: 断语页数 ${r.pagesPlain} ≠ sheet ${r.plainSheets}`);
  if (r.over.length) fails.push(`${r.id}: 纵向截断 ${r.over.join(',')}`);
  if (r.plainOver) fails.push(`${r.id}: 断语版 ${r.plainOver} 张截断`);
  if (r.wide.length) fails.push(`${r.id}: 横向溢出 ${r.wide.join(',')}`);
  if (r.dirty.length) fails.push(`${r.id}: 正文漏 ${r.dirty.join(',')}`);
  if (r.ratio > 0.85) fails.push(`${r.id}: 断语版压缩不足 ${r.ratio.toFixed(3)}`);
  // 下限对齐执行包 E.5 的 0.40。原先写 0.30 是「断语版靠删表变短」那段时间为了让 0.37 能过
  // 而放宽的，等于把闸门自己拆了。现在表要么留着、要么换成一句说明，纸面比例回到 0.42 上下。
  // 2026-12（P11）：极端盘（X01/X02）的流年表 / 应期表两版都排不出，依据版那两页是带口径的
  // 长注、断语版只有一行，光这两页就压掉约 3 个百分点；它们本来就没有可删的表，所以下限给到
  // 0.38，同时补一条「断语页数不低于依据版一半」，把靠变短过关的路堵住。
  const floor = r.extreme ? 0.38 : 0.40;
  if (r.ratio < floor) fails.push(`${r.id}: 断语版压得过狠，可能删了没替代的内容 ${r.ratio.toFixed(3)}`);
  if (r.extreme && r.pagesPlain / r.pagesEv < 0.5) fails.push(`${r.id}: 断语页数不足依据版一半`);
}
if (errors.length) fails.push('JS 报错：' + errors.slice(0, 3).join(' / '));

console.log('');
console.log('盘  依据页  断语页  压缩率  截断  横溢  脏串');
for (const r of rows) {
  if (r.err) { console.log(`${r.id}  --  ${r.err}`); continue; }
  console.log(`${r.id}  ${String(r.pagesEv).padStart(4)}  ${String(r.pagesPlain).padStart(6)}  ${r.ratio.toFixed(3)}  ${String(r.over.length).padStart(4)}  ${String(r.wide.length).padStart(4)}  ${r.dirty.length ? r.dirty.join('/') : '—'}`);
}
console.log('');
if (fails.length) {
  console.log(`✗ ${fails.length} 处不过：`);
  fails.forEach((f) => console.log('  - ' + f));
  process.exit(1);
}
console.log(`✓ ${cases.length} 盘 × 两版全部通过（依据 ${rows.reduce((a, r) => a + r.pagesEv, 0)} 页 / 断语 ${rows.reduce((a, r) => a + r.pagesPlain, 0)} 页）`);
if (keep) console.log(`PDF 留在 ${outDir}`);
