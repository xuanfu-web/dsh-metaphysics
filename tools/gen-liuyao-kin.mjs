// 生成「第三方对拍」基准：用开源 liuyao（六爻卦象元数据与装卦库，数据取自《增删卜易》）
// 逐卦比对宫位五行、世应、六爻纳甲六亲，通过后写进 test/fixtures/liuyao-kin.json。
//
// 已知对方一处数据讹误：地山谦（兑宫五世卦）的宫五行被写成「土」，同宫另外七卦都写「金」。
// 兑为泽，兑宫属金；本仓记金。脚本把这处单列成 knownTypo 写进 meta，比对时跳过它并计数，
// 不把它当成本仓的差异，也不悄悄改成「一致」。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as L from 'liuyao';
import { buildLiuyao } from '../engine/liuyao.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'test', 'fixtures', 'liuyao-kin.json');

const cases = [];
const fails = [];
const knownTypo = [];
for (let b = 0; b < 64; b += 1) {
  const bits = Array.from({ length: 6 }, (_, i) => (b >> i) & 1);
  const ours = buildLiuyao({
    lines: bits.map((x) => (x ? 7 : 8)),
    dayGanZhi: { stem: '甲', branch: '子', name: '甲子' },
  });
  const name = ours.ben.name;
  const theirs = L.六爻卦.从卦名创建(name);
  if (!theirs) { fails.push(`${name}：对方无此卦名`); continue; }
  const info = String(theirs.宫位信息);
  const kinGong = info.slice(0, info.indexOf('（'));
  const kinElement = (info.match(/（(.+?)）/) || [])[1];
  const kin = {
    palace: kinGong,
    palaceElement: kinElement,
    shi: theirs.世爻 + 1,
    ying: theirs.应爻 + 1,
    lines: theirs.六亲干支五行,
    guaType: info.replace(/^.*）/, ''),
  };
  if (kin.palace !== ours.ben.palace) fails.push(`${name}：卦宫 ${ours.ben.palace} / ${kin.palace}`);
  if (kin.shi !== ours.ben.shi) fails.push(`${name}：世爻 ${ours.ben.shi} / ${kin.shi}`);
  if (kin.ying !== ours.ben.ying) fails.push(`${name}：应爻 ${ours.ben.ying} / ${kin.ying}`);
  const mineLines = ours.ben.lines.map((l) => `${l.liuqin}${l.ganzhi}${l.element}`);
  if (mineLines.join(',') !== kin.lines.join(',')) {
    fails.push(`${name}：纳甲六亲\n    本仓 ${mineLines.join(' ')}\n    对方 ${kin.lines.join(' ')}`);
  }
  if (kin.palaceElement !== ours.ben.palaceElement) {
    if (name === '地山谦' && kin.palaceElement === '土' && ours.ben.palaceElement === '金') {
      knownTypo.push(`${name}：对方写「兑宫（土）」，同宫另外 7 卦都写「金」；兑为泽，宫属金，本仓记金`);
    } else {
      fails.push(`${name}：宫五行 ${ours.ben.palaceElement} / ${kin.palaceElement}`);
    }
  }
  cases.push({ name, bits, kin });
}

if (fails.length) {
  console.error(`对拍不一致 ${fails.length} 例，不写 fixture：`);
  for (const f of fails) console.error('  ', f);
  process.exit(1);
}

const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'node_modules', 'liuyao', 'package.json'), 'utf8'));
const payload = {
  meta: {
    engine: 'liuyao',
    version: pkg.version,
    note: '第三方开源六爻装卦库的元数据（数据取自《增删卜易》），原样存为外部基准；本仓按同一卦的爻位复算后比对。',
    硬指标: '卦宫 / 宫五行 / 世爻 / 应爻 / 六爻纳甲（六亲·干支·五行）',
    knownTypo,
    generatedBy: 'tools/gen-liuyao-kin.mjs',
  },
  cases,
};
fs.writeFileSync(OUT, `${JSON.stringify(payload, null, 2)}\n`);
console.log(`liuyao ${pkg.version} 对拍通过 ${cases.length} 卦（对方已知讹误 ${knownTypo.length} 处），写入 ${path.relative(ROOT, OUT)}`);
