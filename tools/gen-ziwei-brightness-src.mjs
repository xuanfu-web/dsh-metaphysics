// 从上游快照重建 test/fixtures/ziwei-brightness-src.json（全星亮度对拍基准）。
//
// 来源（2026-12-09 抓取，快照与本脚本同目录）：
//   tools/ziwei-school-tables.upstream.ts  ← lib/ziwei/school-tables.generated.ts
//   tools/ziwei-school-data.upstream.ts    ← lib/ziwei/school-data.ts（星 ID → 星名）
// 上游仓库：https://github.com/Renhuai123/ziwei-doushu
//
// 只做「解析 → 换键 → 去首位占位」，不改任何格子的值；0 = 该星在该宫默认留白。
// 用法：node tools/gen-ziwei-brightness-src.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const read = (f) => fs.readFileSync(path.join(HERE, f), 'utf8');

const tablesSrc = read('ziwei-school-tables.upstream.ts');
const dataSrc = read('ziwei-school-data.upstream.ts');

// 星名映射：{ 1: '紫微', ... }，跳过注释里写成 `31天刑` 这类文字，只认 `数字: '星名'`
const names = new Map();
const nameBlock = dataSrc.match(/SCHOOL_STAR_ID_TO_NAME[^=]*=\s*\{([\s\S]*?)\n\};/);
if (!nameBlock) throw new Error('上游快照里找不到 SCHOOL_STAR_ID_TO_NAME');
for (const m of nameBlock[1].matchAll(/(\d+)\s*:\s*'([^']+)'/g)) names.set(Number(m[1]), m[2]);
if (names.size < 50) throw new Error(`星名映射只有 ${names.size} 条，疑似解析失败`);

const SB_KEYS = { QS: 'SB_QS', XD1: 'SB_XD1', ZZ: 'SB_ZZ', XD2: 'SB_XD2' };
const rows = {};
const starIds = {};
for (const [school, varName] of Object.entries(SB_KEYS)) {
  const m = tablesSrc.match(new RegExp(`\\b${varName}:\\s*(\\[[\\s\\S]*?\\]),\\s*//`));
  if (!m) throw new Error(`上游快照里找不到 ${varName}`);
  const table = JSON.parse(m[1]);
  const out = {};
  for (const [id, name] of names) {
    const row = table[id];
    if (!Array.isArray(row) || row.length !== 13) throw new Error(`${varName} 第 ${id} 行不是 13 元数组`);
    if (row[0] !== 0) throw new Error(`${varName} 第 ${id} 行首位不是占位 0`);
    out[name] = row.slice(1); // 去掉「子起一」的 0 占位，留下子丑寅卯辰巳午未申酉戌亥 12 格
    if (school === 'QS') starIds[name] = id;
  }
  rows[school] = out;
}

const fixture = {
  meta: {
    source: 'Renhuai123/ziwei-doushu',
    file: 'lib/ziwei/school-tables.generated.ts',
    url: 'https://github.com/Renhuai123/ziwei-doushu/blob/main/lib/ziwei/school-tables.generated.ts',
    nameFile: 'lib/ziwei/school-data.ts',
    nameUrl: 'https://github.com/Renhuai123/ziwei-doushu/blob/main/lib/ziwei/school-data.ts',
    fetchedAt: '2026-12-09',
    encoding: '原表每行 13 元（首位 0 占位，宫位子起一）；此处去掉首位，只留子丑寅卯辰巳午未申酉戌亥 12 元。QS/XD1 七档（1庙2旺3得4利5平6不7陷），ZZ/XD2 五档（1庙2旺3平4闲5陷），0 = 该宫默认留白不显示。',
    labels: {
      QS: 'SB_QS 全星亮度·全书派',
      XD1: 'SB_XD1 全星亮度·现代修正1(对方默认)',
      ZZ: 'SB_ZZ 全星亮度·中州派',
      XD2: 'SB_XD2 全星亮度·现代修正2',
    },
    starCount: names.size,
    cellsPerTable: names.size * 12,
    note: '2026-12-09 补全到全星：14 主星 + 六吉 + 禄马六煞 + 杂曜，逐格照抄上游四张表，不按别派诀文或 iztro 回头改。行号即上游星 ID，starIds 记录中文名对应的行号。',
  },
  starIds,
  rows,
};

const out = path.join(ROOT, 'test', 'fixtures', 'ziwei-brightness-src.json');
fs.writeFileSync(out, `${JSON.stringify(fixture, null, 2)}\n`);
console.log(`已写出 ${path.relative(ROOT, out)}：${names.size} 星 × 12 宫 × 4 表 = ${names.size * 12 * 4} 格`);
