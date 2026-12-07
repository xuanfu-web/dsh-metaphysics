// 全解不是一篇写死的稿子：版式固定（有紫微盘时十一版），结构固定，句子必须从这张盘的字段里长出来。
//
// 这条测试守两件事：
//   ① 换一张盘，骨架句、七件事排序、婚姻时间窗都要跟着变——否则「参考版式」就退化成模板填空；
//   ② 任意盘都不许炸。0.88.0 首版只在一张戊土盘上验过，扫盘时遇到「病药只算出一头」的盘，
//      在 by.remedy.pct 上直接抛 TypeError；这类盘在从旺/从弱里并不少见。
import { compute, buildFullRead } from '../engine/index.js';
import { ok, eq } from './_harness.mjs';

const build = (datetime, gender = 'male', withZw = true) => {
  const r = compute({ system: 'bazi', datetime, gender });
  const zw = withZw ? compute({ system: 'ziwei', datetime, gender }) : null;
  return { r, fr: buildFullRead(r, { zw }) };
};

const A = build('1990-06-22T10:00');
const B = build('1985-03-05T08:00', 'female');
const C = build('2000-11-11T15:30');
const D = build('1978-12-24T05:00', 'female');
const all = [A, B, C, D];

// ── ① 版式与标题：带紫微盘十二版（多一版双盘核对），标题跟着年柱 ─────
eq('四张盘都出十二版', all.map((x) => x.fr.plates.length).join(','), '12,12,12,12');
// 总览是 front matter、盘面页是前置页，两个都不算一「版」：plateCount 等于长文条数
eq('plateCount 就是十二版', all.map((x) => x.fr.plateCount).join(','), '12,12,12,12');
eq('总览归 frontMatter', all.map((x) => (x.fr.frontMatter || []).join('+')).join(','), 'overview,overview,overview,overview');
ok('versionLabel 写「总览 + 十二版」', all.every((x) => x.fr.versionLabel === '总览 + 十二版'),
  all.map((x) => x.fr.versionLabel).join(' / '));
ok('总览数据随全解一起出（6 维 5 阶段）', all.every((x) => x.fr.overview && x.fr.overview.rows.length === 6),
  all.map((x) => (x.fr.overview ? x.fr.overview.rows.length : 'null')).join(','));
eq('第三版就是双盘核对', all.map((x) => (x.fr.plates[1] || {}).id).join(','), 'cross,cross,cross,cross');
ok('标题是「年柱 + 命盘全解」', all.every((x) => x.fr.title === `${x.r.pillars.year.ganzhi}命盘全解`),
  all.map((x) => x.fr.title).join(' / '));

// ── ② 句子跟着盘走：骨架、七件事、婚姻窗 ──────────────────────
eq('骨架句四张盘全不同', new Set(all.map((x) => x.fr.plates[0].lead)).size, 4);
ok('骨架句以本盘日主开头', all.every((x) => x.fr.plates[0].lead.startsWith(`${x.r.dayMaster.stem}${x.r.dayMaster.element}`)),
  all.map((x) => x.fr.plates[0].lead.slice(0, 12)).join(' / '));
const firstThing = (x) => x.fr.plates[2].blocks.find((b) => b.t === 'list').items[0].title;
ok('七件事的首位随盘变化（至少两种）', new Set(all.map(firstThing)).size >= 2,
  all.map(firstThing).join(' / '));
const windows = (x) => {
  const tl = x.fr.plates[6].blocks.find((b) => b.t === 'timeline');
  return tl ? tl.items.map((i) => i.year).join(',') : '';
};
ok('婚姻时间窗随盘变化', new Set(all.map(windows)).size >= 3, all.map(windows).join(' | '));
const careerTop = (x) => x.fr.plates[5].blocks.find((b) => b.t === 'table').rows[0][1];
// 四张盘刚好都落在「技术／专业岗」，所以改成扫盘看分布：守的是「不是所有盘都挤一档」，
// 而不是要求这四张必须各不相同——四条样本撞在一起就误报，是测试写窄了，不是引擎退化了。
const careerTops = [];
for (let i = 0; i < 40; i++) {
  const y = 1952 + (i * 7) % 60;
  const m = 1 + (i * 5) % 12;
  const dd = 1 + (i * 3) % 27;
  const hh = (i * 9) % 24;
  const dt = `${y}-${String(m).padStart(2, '0')}-${String(dd).padStart(2, '0')}T${String(hh).padStart(2, '0')}:00`;
  const x = build(dt, i % 2 ? 'female' : 'male', false);
  const call = x.fr.plates.find((p) => p.kicker === 'CALLING') || x.fr.plates[4];
  const tb = call && call.blocks.find((b) => b.t === 'table');
  if (tb && tb.rows[0]) careerTops.push(tb.rows[0][1]);
}
ok('职业结构首位不是一个模子（40 盘里至少三种）', new Set(careerTops).size >= 3,
  `${careerTops.length} 盘：${[...new Set(careerTops)].join(' / ')}`);

// ── ③ 紫微可选：有就出双系统核对，没有就少一块，不许报错 ──────
ok('有紫微时出「双系统核对」', JSON.stringify(A.fr).includes('双系统核对'));
const solo = build('1990-06-22T10:00', 'male', false);
eq('不传紫微就退回十一版', solo.fr.plates.length, 11);
ok('不传紫微时骨架里不出现「双系统核对」', !JSON.stringify(solo.fr.plates[0]).includes('双系统核对'));

// ── ④ 扫盘：跨年代、跨性别、跨时辰，都不许炸 ──────────────────
let crashed = 0;
let charts = 0;
for (let y = 1955; y <= 2005; y += 5) {
  for (const [m, d, h] of [[2, 17, 1], [6, 4, 9], [9, 23, 15], [12, 8, 21]]) {
    for (const g of ['male', 'female']) {
      charts += 1;
      try {
        const r = compute({ system: 'bazi', datetime: `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}T${String(h).padStart(2, '0')}:00`, gender: g });
        const fr = buildFullRead(r, { zw: null });
        if (fr.plates.length !== 11) throw new Error('plates=' + fr.plates.length);
        for (const p of fr.plates) if (!p.title || !p.blocks.length) throw new Error('empty plate ' + p.no);
      } catch (e) { crashed += 1; console.log(`  ${y}-${m}-${d} ${h}时 ${g}: ${e.message}`); }
    }
  }
}
eq(`${charts} 张盘扫盘无异常`, crashed, 0);
