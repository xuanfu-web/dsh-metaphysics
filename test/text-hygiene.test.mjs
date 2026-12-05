// 文案里不许出现引擎内部值，也不许排出「出生前」的年份。
//
// 三个都是实测排出来的：
//   · 六爻不给起卦时间 → 逐爻行写成「1爻父母卯木·旬空：月建unknown，耗」，
//     `unknown` 是 monthState 的引擎内部取值，本该被换成人话。
//   · 2099 年生的盘 → 流年窗口从「今年」起排，第一行是「2026 丙午（-72岁·正财）」，
//     年龄是负数，等于把出生前的事当成流年讲。
//   · 地支关系导语原来用冒号收尾，而每条读法自带「类别：解释」，
//     连起来就是「「丑未相冲、午丑相害」：三合三会：几股力并成一股」这种连缀双冒号。
import { ok, eq } from './_harness.mjs';
import * as Engine from '../engine/index.js';

const NOW = 2026;

// ── 一、未来盘的流年不许出现出生前的年份
{
  const r = Engine.compute({ system: 'bazi', datetime: '2099-12-31T23:30', gender: 'female', nowYear: NOW });
  const ln = r.liunian || [];
  ok('未来盘也排得出流年', ln.length > 0, `liunian=${ln.length}`);
  eq('未来盘的流年不早于出生年', ln.filter((l) => l.year < 2099).length, 0);
  eq('未来盘的虚岁不为负', ln.filter((l) => Number(l.age) < 1).length, 0);
  eq('未来盘的首行就是出生那年', ln[0] && ln[0].year, 2099);
  eq('liunianFrom 与首行一致', r.liunianFrom, 2099);
}

// ── 二、过去盘的流年照常从今年起（别把窗口整体挪走）
{
  const r = Engine.compute({ system: 'bazi', datetime: '1990-05-12T14:30', gender: 'male', nowYear: NOW });
  eq('常规盘流年仍从今年起', r.liunian[0].year, NOW);
  ok('常规盘虚岁为正', r.liunian.every((l) => l.age > 0));
}

// ── 三、六爻不给起卦时间时，正文不许露 unknown
{
  const r = Engine.compute({ system: 'liuyao', seed: 7 });
  const it = Engine.interpret(r);
  const text = [(it.lead || ''), ...(it.dimensions || []).map((d) => d.text), ...(it.sections || []).map((s) => s.text || '')].join('\n');
  eq('六爻正文不含 unknown', /unknown/.test(text) ? 1 : 0, 0);
  ok('六爻缺时间时讲清了「未定」', text.includes('未定') || text.includes('没有月建'), text.slice(0, 40));
}

// ── 四、地支关系导语不再连缀双冒号
{
  const r = Engine.compute({ system: 'bazi', datetime: '1990-05-12T14:30', gender: 'male', nowYear: NOW });
  const it = Engine.interpret(r);
  const all = [(it.lead || ''), ...(it.dimensions || []).map((d) => (d.text || '') + (d.advice || '')), ...(it.sections || []).map((s) => s.text || '')].join('\n');
  eq('正文不出现「」：某某：」这种连缀双冒号', /」：[^。；，\n]{0,8}：/.test(all) ? 1 : 0, 0);
}

// ── 五、流年越过大运就不上纸（1900 年生的盘在 2026 年排到 127 岁，与应期页「不在这张盘的运程里」打脸）
{
  const r = Engine.compute({ system: 'bazi', datetime: '1900-01-05T08:00', gender: 'male', nowYear: NOW });
  const it = Engine.interpret(r);
  const text = [(it.lead || ''), ...(it.dimensions || []).map((d) => d.text), ...(it.sections || []).map((s) => s.text || '')].join('\n');
  const ln = (it.tables || []).find((t) => t.key === 'liunian');
  eq('越过末步大运的盘不排流年表', ln ? ln.rows.length : 0, 0);
  eq('正文不出现三位数虚岁', /1[0-9]{2}\s*岁/.test(text) ? 1 : 0, 0);
  ok('正文讲清了为什么没有流年', text.includes('基准年已经越过这张盘的大运'), text.slice(0, 60));
}

// ── 六、常规盘的流年表照常在（别把整张表一刀切掉）
{
  const r = Engine.compute({ system: 'bazi', datetime: '1990-05-12T14:30', gender: 'male', nowYear: NOW });
  const it = Engine.interpret(r);
  const ln = (it.tables || []).find((t) => t.key === 'liunian');
  ok('常规盘仍然排流年表', !!(ln && ln.rows.length >= 5), ln ? 'rows=' + ln.rows.length : 'none');
  eq('流年表首行就是今年', ln && ln.rows[0][0], String(NOW));
}
