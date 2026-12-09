// 生成「星曜亮度」的外部基准：用 iztro 2.6.5 把 14 主星 × 12 宫的亮度全部取一遍，
// 写进 test/fixtures/iztro-brightness.json。
//
// 为什么单独一份 fixture：亮度表是纯查表，14×12=168 格，肉眼核不可能核完；而它是
// 「这颗星在这个宫到底算强还是弱」的唯一输入，错一格就换一套断语。iztro 是目前
// 唯一的第三方紫微实现，拿它当基准比手写期望值可信。
//
// 覆盖方式：紫微落宫决定十四主星的相对位置，所以只要让紫微走遍十二宫，168 格就齐了。
// 脚本扫日期直到覆盖满 168 格，缺一格就直接失败——不写半份基准。
//
// 与其余对拍同一套对齐前提（亮度只看星与宫支，与真太阳时/晚子时/闰月无关，
// 但仍按同一组开关取盘，避免「换一组开关就换一张盘」的疑义）。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { astro } from 'iztro';
import { BRIGHTNESS, BRIGHTNESS_SCHOOLS } from '../engine/ziwei.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'test', 'fixtures', 'iztro-brightness.json');
const STARS = ['紫微', '天机', '太阳', '武曲', '天同', '廉贞', '天府', '太阴', '贪狼', '巨门', '天相', '天梁', '七杀', '破军'];
const BRANCHES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];

const cells = {};
outer:
for (let y = 1960; y <= 2005; y += 1) {
  for (let m = 1; m <= 12; m += 1) {
    for (const d of [3, 9, 15, 21, 27]) {
      const ds = `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      let chart;
      try { chart = astro.bySolar(ds, 2, '男', true, 'zh-CN'); } catch { continue; }
      for (const p of chart.palaces) {
        const branch = String(p.earthlyBranch);
        for (const s of (p.majorStars || [])) {
          if (!STARS.includes(s.name)) continue;
          const key = `${s.name}|${branch}`;
          if (cells[key] === undefined) cells[key] = s.brightness;
        }
      }
      if (Object.keys(cells).length >= STARS.length * 12) break outer;
    }
  }
}

const missing = [];
for (const s of STARS) for (const b of BRANCHES) if (cells[`${s}|${b}`] === undefined) missing.push(`${s}${b}`);
if (missing.length) {
  console.error(`✗ 覆盖不全，缺 ${missing.length} 格：${missing.join(' ')}`);
  process.exit(1);
}

// 各派与本基准的差异（写进 meta，测试直接读，避免两份数字各算一遍）
const tables = { default: { levels: null, rows: BRIGHTNESS } };
for (const [k, t] of Object.entries(BRIGHTNESS_SCHOOLS)) tables[k] = { levels: t.levels, rows: t.rows };
const diffs = {};
for (const [name, t] of Object.entries(tables)) {
  const list = [];
  for (const s of STARS) {
    BRANCHES.forEach((b, i) => {
      const want = cells[`${s}|${b}`];
      const got = t.levels ? t.levels[t.rows[s][i]] : t.rows[s][i];
      if (got !== want) list.push({ cell: `${s}${b}`, ours: got, iztro: want });
    });
  }
  diffs[name] = list;
}

// 「帝星落陷」自动扫：紫微、天府在 ZZ（中州派）与 XD2（现代修正2）里各有落陷格。
// 这是**出处如此**（Renhuai123/ziwei-doushu 的 SB_ZZ / SB_XD2 原表就这么记），
// 不是本仓录入错误——2026-12-09 曾按通行诀把它们改成「旺」，拿到出处后已撤回。
// 保留自动扫只为把这几格摆在报告里，将来若哪天又新增，一眼能看见。
const anomalies = [];
for (const [school, t] of Object.entries(tables)) {
  if (school === 'default') continue; // 默认表由 brightness.test.mjs 单独核
  for (const star of ['紫微', '天府']) {
    const row = t.rows[star];
    if (!row) continue;
    BRANCHES.forEach((b, i) => {
      if (t.levels[row[i]] === '陷') {
        anomalies.push({ school, cell: `${star}${b}`, ours: '陷', why: '出处如此（中州派/现代修正2 原表），非录入错误' });
      }
    });
  }
}

const payload = {
  meta: {
    source: 'iztro',
    version: '2.6.5',
    generatedBy: 'tools/gen-iztro-brightness.mjs',
    generatedAt: new Date().toISOString().slice(0, 10),
    axes: 'iztro 默认：真太阳时关、夏令时关、晚子时换日、fixLeap=true。亮度只由「星 + 宫支」决定，与这些开关无关',
    cells: Object.keys(cells).length,
    diffCounts: Object.fromEntries(Object.entries(diffs).map(([k, v]) => [k, v.length])),
    diffs,
    anomalies,
    note: 'default 与各派之外还有一层差异：default 是全书系七档表，QS 与 iztro 几乎逐格相同（修掉天梁巳后为 168/168）；'
      + 'ZZ / XD2 为五档表，与七档表本来就不能逐档对齐，差异数只作记录、不作对错判据',
  },
  cells,
};

fs.writeFileSync(OUT, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
console.log(`✓ 写入 ${path.relative(ROOT, OUT)}：168 格，${Object.entries(diffs).map(([k, v]) => `${k} ${v.length}`).join(' / ')}`);
