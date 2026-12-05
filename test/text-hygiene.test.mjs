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

// ── 七、七版正文的「出生」节点按本盘气候说话（原来写死 C01 的「未土助燥」，
//     16/17 盘照印：寒湿盘一边在骨架写「寒湿」，一边在这一页说「容易上火」）
function fullRead(datetime, gender = 'male') {
  const r = Engine.compute({ system: 'bazi', datetime, gender, nowYear: NOW });
  return Engine.buildFullRead(r, { editions: 'both' });
}
function plateTexts(fr, id) {
  const p = (fr.plates || []).find((x) => x.id === id);
  if (!p) return '';
  return JSON.stringify(p);
}
{
  const cold = fullRead('1900-01-05T08:00');
  const coldText = plateTexts(cold, 'review');
  eq('寒湿盘不再印「未土助燥」', /未土助燥/.test(coldText) ? 1 : 0, 0);
  ok('寒湿盘的出生节点按气候写', /守在?子月，偏寒湿|偏寒湿，手脚凉/.test(coldText.replace(/\\/g, '')), coldText.slice(0, 80));
  const hot = fullRead('1990-05-12T14:30');
  const hotText = plateTexts(hot, 'review');
  ok('燥热盘仍说燥热', /偏燥热/.test(hotText.replace(/\\/g, '')), hotText.slice(0, 80));
}

// ── 八、版四节点不许越过大运（1900 生的盘原来排到 92/96/100 岁）
{
  const fr = fullRead('1900-01-05T08:00');
  const p = (fr.plates || []).find((x) => x.id === 'review');
  const years = (p && p.blocks ? p.blocks.filter((b) => b.t === 'timeline')[0] : null);
  const items = (years && years.items) || [];
  ok('过去盘仍有回顾节点', items.length > 0, 'items=' + items.length);
  eq('版四节点不超过 88 岁（末步大运）', items.filter((x) => Number(x.year) > 1988).length, 0);
  ok('版四右标与节点同步收在运程末尾', /1900 — 1988/.test(String(p && p.right)), String(p && p.right));
}

// ── 九、婚姻时间窗不许排到运程外（原来排到 116–131 岁）
{
  const fr = fullRead('1900-01-05T08:00');
  const p = (fr.plates || []).find((x) => x.id === 'marriage');
  const txt = JSON.stringify(p);
  eq('婚期窗不越过 1988 年', /20[1-9][0-9]/.test(txt.replace(/""/g, '')) ? 1 : 0, 0);
  eq('婚期窗也不印三位数年龄', /1[0-9]{2}\s*岁/.test(txt) ? 1 : 0, 0);
}

// ── 十、十年页右标与表体首末年份一致（2099 生的盘原来页眉写 2026 — 2035、表体排 2099–2108）
{
  const fr = fullRead('2099-12-31T23:30', 'female');
  const p = (fr.plates || []).find((x) => x.id === 'decade');
  const tbl = (p && p.blocks ? p.blocks.filter((b) => b.t === 'table')[0] : null);
  const rows = (tbl && tbl.rows) || [];
  ok('未来盘有十年表', rows.length > 0, 'rows=' + rows.length);
  eq('十年页右标首年 = 表体首行', String(p && p.right).split(' — ')[0], rows[0] && rows[0][0]);
  eq('十年页右标末年 = 表体末行', String(p && p.right).split(' — ')[1], rows[rows.length - 1] && rows[rows.length - 1][0]);
}

// ── 十一、长文版「你现在的位置」不许把运走完的人说成「还在起点」、
//      也不许给还没出生的人算出「离下一步还有 76 年」
{
  const { proseOf } = await import('../engine/prose.js');
  const past = fullRead('1900-01-05T08:00');
  const pastTxt = JSON.stringify(proseOf('decade', past.ctxBrief));
  ok('运已走完就说走完', pastTxt.includes('这一步运已经走完'), pastTxt.slice(0, 80));
  eq('运已走完不再说「还在运的起点」', /还在运的起点/.test(pastTxt) ? 1 : 0, 0);
  const future = fullRead('2099-12-31T23:30', 'female');
  const futTxt = JSON.stringify(proseOf('decade', future.ctxBrief));
  ok('还没出生的盘讲清出生年', futTxt.includes('才出生'), futTxt.slice(0, 80));
  eq('未出生不印两位数以上的「离下一步还有」', /离下一步还有\s*\d{2,}/.test(futTxt) ? 1 : 0, 0);
}
