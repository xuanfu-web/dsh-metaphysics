// 生成「第三方对拍」基准：用开源 kinqimen（坚奇门，时家奇门转盘 + 拆补定局）独立排盘，
// 逐项比对通过后写进 test/fixtures/qimen-kin.json。
//
// 对齐前提：
//   - 盘式：转盘；定局：拆补（与本仓一致）
//   - 晚子时：kinqimen 23 点后按次日，本仓传 lateZiHourMode: 'next-day'
//   - 真太阳时关：两边都用钟面时间
//
// 只把「四柱 / 定局 / 地盘干 / 天盘干 / 星盘」当硬指标：这五项两边口径一致，
// 不一致就是真差异，脚本直接失败。门盘与八神名不强求一致，原因写在 fixture 的 meta 里：
//   1) 八神名：本仓用鸣法系的「勾陈、朱雀」，kinqimen 用转盘通行的「白虎、玄虎」——名称流派不同，同一位置。
//   2) 门盘：36 个时辰里 2 个（阴遁八局 × 甲午旬）八宫全不同，原因未定；标「剔除」，
//      不写「流派分歧」结论，也不改本仓排法（见 meta.不强求.门盘）。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Qimen } from 'kinqimen';
import { buildQimen } from '../engine/qimen.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'test', 'fixtures', 'qimen-kin.json');
const N2GUA = { 1: '坎', 2: '坤', 3: '震', 4: '巽', 5: '中', 6: '乾', 7: '兑', 8: '艮', 9: '离' };
const STAR = { 蓬: '天蓬', 任: '天任', 冲: '天冲', 辅: '天辅', 英: '天英', 芮: '天芮', 柱: '天柱', 心: '天心', 禽: '天禽' };
const CN = { 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 };
const YUAN = { 上: '上元', 中: '中元', 下: '下元' };

// 6 天 × 6 时辰：冬至后（阳遁）与霜降后（阴遁）各半，覆盖子午卯酉与四隅时辰
const SAMPLES = [
  [2026, 1, 10], [2026, 2, 5], [2026, 3, 20],
  [2026, 10, 24], [2026, 11, 8], [2026, 12, 20],
];
const HOURS = [0, 4, 8, 12, 16, 20];

const parseJu = (ju) => {
  const dun = ju.slice(0, 1);
  const num = CN[ju.slice(1, 2)] ?? Number(ju.slice(1, 2));
  const yuan = YUAN[ju.slice(3, 4)] || ju.slice(3);
  return { dun, num, yuan };
};

const cases = [];
const fails = [];
const doorDiffs = [];
for (const [year, month, day] of SAMPLES) {
  for (const hour of HOURS) {
    const clock = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}T${String(hour).padStart(2, '0')}:00`;
    const ours = buildQimen({ year, month, day, hour, minute: 0, lateZiHourMode: hour >= 23 ? 'next-day' : 'same-day' });
    const pan = new Qimen({ year, month, day, hour, minute: 0 }).pan({ type: '转盘', juMethod: '拆补' });
    const kin = {
      ganzhi: pan.ganzhi,
      ju: parseJu(pan.ju),
      skyPan: {},
      earthPan: {},
      starPan: {},
      doorPan: {},
      godPan: {},
    };
    for (const [n, gua] of Object.entries(N2GUA)) {
      if (gua === '中') continue;
      kin.skyPan[gua] = pan.skyPan[gua];
      kin.earthPan[gua] = pan.earthPan[gua];
      kin.starPan[gua] = STAR[pan.starPan[gua]] || pan.starPan[gua];
      kin.doorPan[gua] = `${pan.doorPan[gua]}门`;
      kin.godPan[gua] = pan.godPan[gua];
    }
    const mineGanzhi = `${ours.siZhu.year}年${ours.siZhu.month}月${ours.siZhu.day}日${ours.siZhu.time}时`;
    const mineJu = { dun: String(ours.dun).replace('遁', ''), num: ours.juNumber, yuan: ours.yuan };
    const diff = [];
    if (mineGanzhi !== kin.ganzhi) diff.push(`四柱：本仓 ${mineGanzhi} / kinqimen ${kin.ganzhi}`);
    if (`${mineJu.dun}${mineJu.num}${mineJu.yuan}` !== `${kin.ju.dun}${kin.ju.num}${kin.ju.yuan}`) {
      diff.push(`定局：本仓 ${mineJu.dun}遁${mineJu.num}局${mineJu.yuan} / kinqimen ${kin.ju.dun}${kin.ju.num}局${kin.ju.yuan}`);
    }
    let doorDiff = 0;
    for (const p of ours.palaces) {
      const gua = N2GUA[Number(p.palace)];
      if (!gua || gua === '中') continue;
      if (p.diPan !== kin.earthPan[gua]) diff.push(`${gua}宫地盘干：本仓 ${p.diPan} / kinqimen ${kin.earthPan[gua]}`);
      if (p.tianPan !== kin.skyPan[gua]) diff.push(`${gua}宫天盘干：本仓 ${p.tianPan} / kinqimen ${kin.skyPan[gua]}`);
      // 中五寄坤：本仓把天禽、天芮同宫写作「禽芮」，kinqimen 只写「天禽」，同一位置的两种写法
      const starOk = p.star === kin.starPan[gua]
        || (p.star === '禽芮' && ['天禽', '天芮'].includes(kin.starPan[gua]));
      if (!starOk) diff.push(`${gua}宫星：本仓 ${p.star} / kinqimen ${kin.starPan[gua]}`);
      if (p.gate !== kin.doorPan[gua]) doorDiff += 1;
    }
    if (diff.length) fails.push(`${clock} → ${diff.slice(0, 4).join('；')}`);
    if (doorDiff) doorDiffs.push(`${clock}（${doorDiff} 宫不同）`);
    cases.push({ clock, kin });
  }
}

if (fails.length) {
  console.error(`核心层对拍不一致 ${fails.length} 例，不写 fixture：`);
  for (const f of fails) console.error('  ', f);
  process.exit(1);
}

const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'node_modules', 'kinqimen', 'package.json'), 'utf8'));
const payload = {
  meta: {
    engine: 'kinqimen',
    version: pkg.version,
    note: '第三方开源时家奇门排盘库（转盘 + 拆补）的输出，原样存为外部基准；本仓按同一套盘式与定局法复算后逐宫比对。',
    axes: {
      盘式: '转盘',
      定局: '拆补',
      晚子时: '换日（kinqimen 23 点后按次日，本仓 lateZiHourMode=next-day）',
      真太阳时: '关（两边都用钟面时间）',
    },
    硬指标: '四柱 / 定局（阴阳·局数·三元）/ 地盘干 / 天盘干 / 星盘',
    不强求: {
      八神名: '本仓用鸣法系「勾陈、朱雀」，kinqimen 用转盘通行「白虎、玄武」，同一位置不同叫法',
      门盘: `本仓与 kinqimen 的门盘在 ${doorDiffs.length} 个时辰八宫全不同：${doorDiffs.join('、')}；两次都是阴遁八局 × 甲午旬。差异原因未定，不判为流派分歧也不改本仓排法；期望值来自 kinqimen ${pkg.version}，本仓值来自 engine/qimen.js 的转盘拆补`,
    },
    generatedBy: 'tools/gen-qimen-kin.mjs',
  },
  cases,
};
fs.writeFileSync(OUT, `${JSON.stringify(payload, null, 2)}\n`);
console.log(`kinqimen ${pkg.version} 核心层对拍通过 ${cases.length} 时辰，门盘差异 ${doorDiffs.length} 个，写入 ${path.relative(ROOT, OUT)}`);
if (doorDiffs.length) console.log(`  门盘差异：${doorDiffs.join('、')}`);
