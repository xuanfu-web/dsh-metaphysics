// 紫微全解：十版结构与句子必须从这张盘的宫位、星曜、四化、大限、流年里长出来。
// 同时守住「换盘不炸」——紫微的空宫、无大限、无流年都比八字更常见。
import { compute, buildZiweiFullRead } from '../engine/index.js';
import { ok, eq } from './_harness.mjs';

const build = (datetime, gender = 'male') => {
  const r = compute({ system: 'ziwei', datetime, gender });
  return { r, fr: buildZiweiFullRead(r) };
};

const A = build('1990-05-12T14:30', 'female');
const B = build('1985-03-05T08:00', 'male');
const C = build('2000-11-11T15:30', 'female');
const D = build('1978-12-24T05:00', 'male');
const all = [A, B, C, D];

// ── ① 版式：十版固定，标题跟命宫与五行局走 ───────────────────
eq('四张盘都出十版', all.map((x) => x.fr.plates.length).join(','), '10,10,10,10');
ok('标题是「命宫 + 五行局 + 紫微全解」', all.every((x) => x.fr.title === `${x.r.soul.branch}宫 · ${x.r.bureau.name} 紫微全解`),
  all.map((x) => x.fr.title).join(' / '));
ok('版次标签是十版', all.every((x) => x.fr.versionLabel === '十版'));
ok('阅读说明是紫微路线', all.every((x) => x.fr.readNote.includes('命身骨架') && x.fr.readNote.includes('七件事')));

// ── ② 句子跟着盘走：骨架、七件事、流年窗 ──────────────────────
ok('骨架句以本盘命宫开头', all.every((x) => x.fr.plates[0].lead.startsWith(`命宫在${x.r.soul.branch}`)),
  all.map((x) => x.fr.plates[0].lead.slice(0, 18)).join(' / '));
eq('骨架句四张盘全不同', new Set(all.map((x) => x.fr.plates[0].lead)).size, 4);
const seven = (x) => x.fr.plates[1].blocks.find((b) => b.t === 'list');
ok('七件事固定七条', all.every((x) => seven(x).items.length === 7),
  all.map((x) => seven(x).items.length).join(','));
ok('七件事每条都有依据、置信度、动作', all.every((x) => seven(x).items.every((i) => i.ev.length && i.conf >= 45 && i.conf <= 88 && i.action)),
  all.map((x) => seven(x).items.filter((i) => !i.action).length).join(','));
const firstThing = (x) => seven(x).items.slice(0, 3).map((i) => i.title).join(' / ');
ok('七件事前三条随盘变化（至少两种）', new Set(all.map(firstThing)).size >= 2,
  all.map(firstThing).join(' | '));
const careerTop = (x) => x.fr.plates[4].blocks.find((b) => b.t === 'cols').items[0].v;
ok('官禄结构随盘变化（至少两种）', new Set(all.map(careerTop)).size >= 2,
  all.map(careerTop).join(' / '));
const windows = (x) => {
  const tl = x.fr.plates[5].blocks.find((b) => b.t === 'timeline');
  return tl ? tl.items.map((i) => i.year).join(',') : '';
};
ok('关系时间窗随盘变化（至少三种）', new Set(all.map(windows)).size >= 3, all.map(windows).join(' | '));

// ── ③ 动作与附录：动作从七件事来，附录能复核大限 ──────────────
const actions = (x) => x.fr.plates[8].blocks.filter((b) => b.t === 'action');
ok('对策页最多五条，且每条有动作文本', all.every((x) => actions(x).length >= 3 && actions(x).length <= 5 && actions(x).every((b) => b.text && b.title)),
  all.map((x) => actions(x).length).join(','));
const table = (x) => x.fr.plates[9].blocks.find((b) => b.t === 'table');
ok('附录大限表有十二行', all.every((x) => table(x) && table(x).rows.length === 12),
  all.map((x) => table(x) && table(x).rows.length).join(','));

// ── ④ 边界：只接受紫微盘；缺字段不炸 ──────────────────────────
const bazi = compute({ system: 'bazi', datetime: '1990-05-12T14:30', gender: 'female' });
eq('传入八字盘返回 null', buildZiweiFullRead(bazi), null);
eq('传入空值返回 null', buildZiweiFullRead(null), null);
const minimal = { system: 'ziwei', palaces: [], daxianList: [], liunian: [] };
let minimalOk = false;
try {
  const fr = buildZiweiFullRead(minimal);
  minimalOk = !!(fr && fr.plates.length === 10);
} catch (e) { minimalOk = false; }
ok('极简空盘仍能出十版而不抛错', minimalOk);

// ── ⑤ 扫盘：跨年代、性别、时辰都不许炸，也不许漏出 undefined ──
let crashed = 0;
let charts = 0;
const bad = [];
for (let y = 1955; y <= 2005; y += 5) {
  for (const [m, d, h] of [[2, 17, 1], [6, 4, 9], [9, 23, 15], [12, 8, 21]]) {
    for (const g of ['male', 'female']) {
      charts += 1;
      try {
        const r = compute({ system: 'ziwei', datetime: `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}T${String(h).padStart(2, '0')}:00`, gender: g });
        const fr = buildZiweiFullRead(r);
        if (!fr || fr.plates.length !== 10) throw new Error('plates=' + (fr && fr.plates.length));
        for (const p of fr.plates) if (!p.title || !p.blocks || !p.blocks.length) throw new Error('empty plate ' + p.no);
        const s = JSON.stringify(fr);
        if (/undefined|null|NaN/.test(s)) bad.push(`${y}-${m}-${d} ${h}时 ${g}`);
      } catch (e) { crashed += 1; console.log(`  ${y}-${m}-${d} ${h}时 ${g}: ${e.message}`); }
    }
  }
}
eq(`${charts} 张盘扫盘无异常`, crashed, 0);
eq('扫盘结果没有 undefined/null/NaN', bad.length, 0);
