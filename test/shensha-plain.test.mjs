// 神煞白话：原词不动，释义跟人走。
// 人话只在一个地方给——「神煞」那一段：读到这里的人正对着这颗星的名字，
// 一句白话跟在括号里就够了；名词解释表不重复一遍，悬停提示也不重复一遍。
import { ok, eq } from './_harness.mjs';
import * as Engine from '../engine/index.js';
import { RULE_TABLE } from '../engine/shensha.js';
import { SHENSHA_PLAIN } from '../engine/shensha-plain.js';

const charts = [
  { system: 'bazi', datetime: '1990-06-19T14:30', gender: 'male', asOf: '2027-01-01T12:00' },
  { system: 'bazi', datetime: '1985-03-08T09:00', gender: 'female', asOf: '2027-01-01T12:00' },
  { system: 'bazi', datetime: '1997-11-25T22:10', gender: 'male', asOf: '2027-01-01T12:00' },
];

const names = Object.keys(SHENSHA_PLAIN);
ok('释义里不含内部字段名', names.every((n) => !/undefined|null|NaN/.test(SHENSHA_PLAIN[n].say + SHENSHA_PLAIN[n].use)));

// 神煞段：每个命中的名字后面都跟一句白话，且原文一个字没改
for (const args of charts) {
  const r = Engine.compute(args);
  const it = Engine.interpret(r);
  const sec = (it.sections || []).find((x) => x.key === 'shensha');
  ok('神煞段存在', !!sec);
  const text = sec ? sec.text : '';
  const hitNames = Array.from(new Set(Object.values(r.shensha.detail || {}).flat().map((e) => e.name)));
  ok('神煞段命中非空', hitNames.length > 0, String(hitNames.length));
  ok('括号里多了白话（原词被带出来了）', text.includes(`${hitNames[0]}（`), hitNames[0]);
  for (const n of hitNames) {
    ok(`神煞段带 ${n} 的白话`, text.includes(`${n}（${SHENSHA_PLAIN[n].say}）`), n);
  }
  ok('柱位行保留', /各柱落在哪/.test(text), text.slice(0, 40));
  ok('神煞段仍带两段口径', /神煞永远是枝叶/.test(text));
  // 同一个名字的释义在整篇正文里只出现一次
  const whole = it.sections.map((x) => x.text || '').join('\n');
  for (const n of hitNames) {
    const hits = whole.split(`${n}（${SHENSHA_PLAIN[n].say}）`).length - 1;
    ok(`${n} 的白话全篇只出现一次`, hits === 1, `出现 ${hits} 次`);
  }
}

// 名词解释：通用词还在，神煞不进去重复一遍
{
  const r = Engine.compute(charts[0]);
  const it = Engine.interpret(r);
  const terms = (it.glossary || []).map((g) => g.term);
  ok('名词解释仍含通用术语（日主/用神/格局）', ['日主', '格局', '十神'].every((t) => terms.includes(t)), terms.join(','));
  ok('名词解释不再重复神煞（避免同一释义说第二遍）', !terms.some((t) => SHENSHA_PLAIN[t]), terms.join(','));
  ok('通用术语数量仍守住 10 条', terms.length <= 10, String(terms.length));
}

// 悬停提示只留查法口径（原样），不再塞白话
{
  const fs = await import('node:fs');
  const src = fs.readFileSync('src/panel-kit.js', 'utf8');
  ok('悬停不再带白话表', !src.includes('const SS_SAY'));
  const m = src.match(/const ssTag = [\s\S]*?\n/);
  ok('悬停仍是「类别·查法来源查目标｜口诀」', !!m && /x\.cat.*x\.via.*x\.target.*x\.rule/.test(m[0]), m ? m[0].trim().slice(0, 80) : '');
}
