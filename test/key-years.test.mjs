// 关键年不许跑出这张盘的运程。
//
// 起因：keyYearsOf() 只写了 `year >= nowYear` 一道下界，既不看出生年、也不看大运排到哪，
// 于是同一份 PDF 里第 2 页和第 X/XI 页互相打脸：
//   · 1900 年生的 X01 —— 总览写「要紧的年份：2026（丙午…）」，127 岁；
//                      应期页写「基准年 2026 年不在这段运程里，所以这一页不排流年表」。
//   · 2099 年生的 X02 —— 总览写 2026、2028…，全是出生前 63–73 年的年份，年龄是负的。
// 这里钉住两件事：纸上印的年份必须落在 [出生年, 末步大运 + 9] 内；排不出来时必须带一句理由。
import fs from 'node:fs';
import path from 'node:path';
import { ok, eq } from './_harness.mjs';
import * as Engine from '../engine/index.js';
import { buildOverview } from '../engine/overview.js';
import { buildTimeline } from '../engine/timing.js';

const root = path.resolve(import.meta.dirname, '..');
const cases = JSON.parse(fs.readFileSync(path.join(root, 'test', 'fixtures', 'accuracy-cases.json'), 'utf8'));
const NOW = 2026;

let beforeBirth = 0;      // 印出出生年之前的年份（含负年龄）
let afterDayun = 0;       // 印出末步大运走完之后的年份
let noNote = 0;           // 排不出关键年，却没给理由
let orderBad = 0;         // 年份乱序或重复
let c01Empty = 0;         // 正常盘（1990 年生）反而排不出关键年——修过头了
let dynBad = 0;           // 大运事件本身没排出来，下面的判据就都是空转
let coverAgeBad = 0;      // 封面印出负年龄（「命主 · 周岁 −73」「报告基准 …（周岁 −73）」）

for (const cs of cases) {
  const base = { calendar: 'solar', datetime: cs.birth.datetime, gender: cs.birth.gender,
    trueSolar: cs.birth.trueSolar, lateZi: cs.birth.lateZi, nowYear: NOW };
  const bazi = Engine.compute({ system: 'bazi', ...base });
  const birth = (bazi.input && bazi.input.civil) || {};
  const birthY = Number(birth.year) || null;
  const tl = buildTimeline({ r: bazi, birth, nowYear: NOW, ageConvention: 'solar' });
  const dy = ((tl.events || []).filter((e) => e.kind === 'dayun').map((e) => Number(e.year)));
  const dayunEnd = dy.length ? Math.max(...dy) + 9 : null;

  if (!birthY || !dy.length) dynBad += 1;

  const ov = buildOverview({ bazi, ziwei: null, nowYear: NOW });
  const ky = ov.keyYears || [];

  for (const k of ky) {
    if (birthY && Number(k.year) < birthY) beforeBirth += 1;
    if (dayunEnd && Number(k.year) > dayunEnd) afterDayun += 1;
    if (Number(k.age) < 0) beforeBirth += 1;
  }
  const years = ky.map((k) => Number(k.year));
  if (years.some((y, i) => i > 0 && y <= years[i - 1])) orderBad += 1;

  if (!ky.length && !ov.keyYearsNote) noNote += 1;

  if (cs.id === 'C01' && !ky.length) c01Empty += 1;

  // 封面：出生之前的盘不许印负年龄（X02 原来印「乾造 · 周岁 -73」）
  const fr = Engine.buildFullRead(bazi, { editions: 'both', nowYear: NOW, now: new Date(NOW, 11, 5) });
  if (Number(fr.meta.age) < 0) coverAgeBad += 1;
  if (/周岁\s*-/.test(String(fr.meta.baseline || ''))) coverAgeBad += 1;
  if (fr.meta.age == null && !/早于出生日/.test(String(fr.meta.baseline || ''))) coverAgeBad += 1;
}

eq('⓪ 17 盘都排得出生年与大运（排不出就别算通过）', dynBad, 0);
eq('① 关键年不印出生之前的年份（含负年龄）', beforeBirth, 0);
eq('② 关键年不印末步大运走完之后的年份', afterDayun, 0);
eq('③ 排不出关键年时必须带一句理由', noNote, 0);
eq('④ 关键年按年份升序且不重复', orderBad, 0);
eq('⑤ 正常盘（C01）仍然排得出关键年（没修过头）', c01Empty, 0);
eq('⑥ 封面不印负年龄（命主 / 报告基准）', coverAgeBad, 0);
ok('17 盘全量覆盖', cases.length === 17);
