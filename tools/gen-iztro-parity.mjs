// 生成「第三方对拍」基准：用开源 iztro（紫微斗数排盘库）独立复算一批命盘，
// 逐项比对通过后写进 test/fixtures/iztro-parity.json。
//
// 为什么不用「期望值手写」：手写期望值等于自己给自己出题。这里把 iztro 的输出原样存成
// 外部基准，再由 tools/verification.mjs 用本仓引擎复算、逐项比对，报告页与测试都读这份数据。
//
// 对齐前提（必须写在报告里，否则读的人不知道两边是不是同一套算法）：
//   - 真太阳时关闭：iztro 只吃钟面时间
//   - 夏令时关闭：iztro 不认 1986–1991 中国夏令时；本仓夏令时另有独立测试
//   - 晚子时按换日：iztro 23 点后起盘日顺延，本仓对应 lateZishi: 'next-day'（默认是 current-day）
//   - 闰月按日切分：iztro fixLeap=true，本仓 leapMonth: 'split'（也是默认）
// 这几项之外若出现不一致，就是真差异，脚本直接失败、不写 fixture。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { astro } from 'iztro';
import { buildZiwei } from '../engine/ziwei.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'test', 'fixtures', 'iztro-parity.json');
const BRANCHES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
const CN = { 〇: 0, 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9, 十: 10, 廿: 20, 卅: 30 };

// 样本故意覆盖：示例盘、闰月前后半月、晚子时/早子时、夏令时段、上下界、闰日、三连十。
const SAMPLES = [
  ['1990-05-12', 14, 30, 'female'], ['1996-01-19', 7, 31, 'male'], ['1984-06-15', 10, 0, 'male'],
  ['2000-02-29', 6, 5, 'female'], ['1901-02-19', 5, 0, 'male'], ['2099-12-31', 22, 0, 'female'],
  ['2014-11-08', 21, 30, 'female'], ['2014-10-30', 9, 0, 'male'], ['2023-03-22', 10, 0, 'male'],
  ['2023-04-10', 16, 0, 'female'], ['2020-06-01', 12, 0, 'male'], ['2020-06-10', 23, 30, 'female'],
  ['1995-11-10', 23, 30, 'female'], ['2040-12-05', 23, 30, 'female'], ['2001-01-01', 0, 10, 'male'],
  ['1987-07-09', 3, 30, 'female'], ['1988-06-01', 12, 0, 'male'], ['1991-09-10', 8, 0, 'female'],
  ['1986-05-04', 2, 30, 'male'], ['1976-10-13', 4, 30, 'female'], ['1952-07-10', 0, 30, 'male'],
  ['1930-07-13', 3, 30, 'female'], ['1949-10-01', 15, 0, 'male'], ['1966-02-10', 22, 30, 'male'],
  ['2010-10-10', 10, 10, 'female'], ['2038-10-07', 13, 30, 'male'], ['2060-03-01', 11, 0, 'female'],
  ['2008-08-08', 20, 8, 'male'], ['2099-01-15', 7, 0, 'male'], ['1905-05-05', 5, 5, 'female'],
];
// 再补 12 时辰 × 男女各一拍，铺满时辰序（用固定日期，避免随机源漂移）
for (let i = 0; i < 12; i += 1) {
  SAMPLES.push(['1975-03-16', i * 2, 20, i % 2 ? 'male' : 'female']);
}

const AXES = { trueSolar: false, dst: false, lateZishi: 'next-day', leapMonth: 'split', iztroFixLeap: true };

const cn2num = (s) => {
  if (!s) return NaN;
  const t = s.replace(/^初/, '').replace(/^正$/, '一').replace(/^冬$/, '十一').replace(/^腊$/, '十二');
  if (!/[〇一二三四五六七八九十廿卅]/.test(t)) return Number(t);
  if (t === '十') return 10;
  if (t.startsWith('廿')) return 20 + (CN[t[1]] || 0);
  if (t.startsWith('卅')) return 30 + (CN[t[1]] || 0);
  if (t.includes('十')) { const [a, b] = t.split('十'); return (a ? CN[a] : 1) * 10 + (b ? CN[b] : 0); }
  return [...t].reduce((n, ch) => n * 10 + (CN[ch] ?? NaN), 0);
};

const timeIndex = (hour) => (hour === 23 ? 12 : Math.floor((hour + 1) / 2) % 12);

function oursOf(c) {
  const z = buildZiwei({ ...c, trueSolar: AXES.trueSolar, dst: AXES.dst, lateZishi: AXES.lateZishi, leapMonth: AXES.leapMonth });
  const majors = {};
  const muta = [];
  for (const p of z.palaces) {
    for (const s of p.stars) {
      if (s.type === '主星') (majors[p.branch] ||= []).push(s.name);
      if (s.mutagen) muta.push(`${s.name}化${s.mutagen}`);
    }
  }
  const daxian = {};
  for (const p of z.palaces) if (p.daxian) daxian[p.branch] = p.daxian.start;
  return {
    lunar: `${z.lunar.monthRaw}月${z.lunar.day}${z.lunar.isLeap ? '闰' : ''}`,
    bureau: z.bureau.name,
    soul: z.palaces.find((p) => p.isSoul).branch,
    body: z.palaces.find((p) => p.isBody).branch,
    majors, muta: muta.sort(), daxian,
  };
}

function iztroOf(c) {
  const a = astro.bySolar(c.date, timeIndex(c.hour), c.gender === 'male' ? '男' : '女', AXES.iztroFixLeap, 'zh-CN');
  const majors = {};
  const muta = [];
  for (const p of a.palaces) {
    const list = (p.majorStars || []).map((s) => s.name);
    if (list.length) majors[p.earthlyBranch] = list;
    for (const s of [...(p.majorStars || []), ...(p.minorStars || [])]) if (s.mutagen) muta.push(`${s.name}化${s.mutagen}`);
  }
  const daxian = {};
  for (const p of a.palaces) if (p.decadal) daxian[p.earthlyBranch] = p.decadal.range[0];
  const m = String(a.lunarDate).match(/年(.+?)月(.+)$/);
  const monthRaw = m ? m[1] : '';
  return {
    lunar: `${cn2num(monthRaw.replace('闰', ''))}月${m ? cn2num(m[2]) : NaN}${monthRaw.includes('闰') ? '闰' : ''}`,
    bureau: a.fiveElementsClass,
    soul: a.earthlyBranchOfSoulPalace,
    body: a.earthlyBranchOfBodyPalace,
    majors, muta: muta.sort(), daxian,
  };
}

const cases = [];
const fails = [];
for (const [date, hour, minute, gender] of SAMPLES) {
  const [year, month, day] = date.split('-').map(Number);
  const c = { date, year, month, day, hour, minute, gender };
  const mine = oursOf(c);
  const ext = iztroOf(c);
  const diff = [];
  for (const k of ['lunar', 'bureau', 'soul', 'body']) if (mine[k] !== ext[k]) diff.push(`${k}: 本仓 ${mine[k]} / iztro ${ext[k]}`);
  for (const b of BRANCHES) {
    const x = (mine.majors[b] || []).slice().sort().join('、');
    const y = (ext.majors[b] || []).slice().sort().join('、');
    if (x !== y) diff.push(`${b}宫主星: 本仓 ${x || '—'} / iztro ${y || '—'}`);
    if (mine.daxian[b] !== ext.daxian[b]) diff.push(`${b}宫大限起: 本仓 ${mine.daxian[b]} / iztro ${ext.daxian[b]}`);
  }
  if (mine.muta.join('、') !== ext.muta.join('、')) diff.push(`四化: 本仓 ${mine.muta.join('、')} / iztro ${ext.muta.join('、')}`);
  if (diff.length) fails.push(`${date} ${hour}:${String(minute).padStart(2, '0')} ${gender} → ${diff.join('；')}`);
  cases.push({
    clock: `${date}T${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`,
    gender,
    iztro: ext,
  });
}

if (fails.length) {
  console.error(`对拍不一致 ${fails.length} 例，不写 fixture：`);
  for (const f of fails) console.error('  ', f);
  process.exit(1);
}

const version = JSON.parse(fs.readFileSync(path.join(ROOT, 'node_modules', 'iztro', 'package.json'), 'utf8')).version;
const payload = {
  meta: {
    engine: 'iztro',
    version,
    note: '第三方开源紫微斗数排盘库的输出，原样存为外部基准；本仓引擎按同一套流派开关复算后逐项比对。',
    axes: {
      真太阳时: '关（iztro 只吃钟面时间）',
      夏令时: '关（iztro 不认 1986–1991 中国夏令时，本仓夏令时另有独立测试）',
      晚子时: '换日（iztro 23 点后起盘日顺延，本仓 lateZishi=next-day）',
      闰月: '按日切分（iztro fixLeap=true，本仓 leapMonth=split）',
    },
    generatedBy: 'tools/gen-iztro-parity.mjs',
  },
  cases,
};
fs.writeFileSync(OUT, `${JSON.stringify(payload, null, 2)}\n`);
console.log(`iztro ${version} 对拍通过 ${cases.length} 盘，写入 ${path.relative(ROOT, OUT)}`);
