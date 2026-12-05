/**
 * 断语版与依据版的「同一句话不能张冠李戴」检测。
 *
 * 为什么单开一个文件：这一轮豆包连续报出的三条（C08/C09 的「最重是官杀：靠吸收与消化」、
 * 配偶星 0% 却说「缘分不缺」、配偶星 0% 却说「分歧在轻重」）是同一个病根——
 * 同一段语义在依据版和断语版各生成一次，改了其中一处，另一处还留着旧口径。
 * `editions.test.mjs` 量的是「术语清没清干净」「表还在不在」「压缩率」，量不到「说的是不是同一个东西」。
 *
 * 三条判据：
 *   ① 标签与描述必须同族：「规则与压力」（官杀）后面不能接「靠吸收与消化」（印）。
 *   ② 极值词必须与盘面一致：写「最重」的那一路，得是 c.g 里真最大的那组。
 *   ③ 两版对同一件事的判断不能相反：配偶星 0% 时，两版都不许说「质量不差」。
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as E from '../engine/index.js';

const cases = JSON.parse(fs.readFileSync(new URL('../test/fixtures/accuracy-cases.json', import.meta.url), 'utf8'));

/** 五组十神：白话标签 / 描述 / 盘面键，三者一一对应。 */
const GROUPS = [
  { key: '印', label: '吸收与安全感', trait: '靠吸收与消化' },
  { key: '比劫', label: '自我与同辈', trait: '自我边界清楚' },
  { key: '食伤', label: '表达与手艺', trait: '要表达、要交付' },
  { key: '财', label: '资源与回报', trait: '对资源、价格' },
  { key: '官杀', label: '规则与压力', trait: '对规则与评价' },
];

const build = (cs) => {
  const b = cs.birth;
  const r = E.compute({ system: 'bazi', datetime: b.datetime, gender: b.gender, place: b.place, trueSolar: b.trueSolar, lateZi: b.lateZi });
  let zw = null;
  try { zw = E.compute({ system: 'ziwei', datetime: b.datetime, gender: b.gender, place: b.place, trueSolar: b.trueSolar }); } catch { zw = null; }
  const fr = E.buildFullRead(r, { zw, editions: 'both' });
  return { r, fr };
};

const texts = (plates) => {
  const out = [];
  for (const p of plates || []) {
    for (const b of p.blocks || []) {
      for (const k of ['text', 'plain', 'h', 'plainH', 'title', 'plainTitle', 'note', 'plainNote', 'lead', 'plainLead']) {
        if (typeof b[k] === 'string' && b[k]) out.push({ plate: p.id, k, s: b[k] });
      }
      if (typeof b.head === 'string' && b.head) out.push({ plate: p.id, k: 'head', s: b.head });
      for (const it of b.items || []) {
        if (typeof it === 'string') out.push({ plate: p.id, k: 'item', s: it });
        else for (const k of ['title', 'text', 'plainTitle', 'plainText', 'body']) if (typeof it[k] === 'string') out.push({ plate: p.id, k: 'item.' + k, s: it[k] });
      }
      for (const row of b.rows || []) for (const cell of row) if (typeof cell === 'string') out.push({ plate: p.id, k: 'row', s: cell });
    }
  }
  return out;
};

test('① 标签与描述必须同族：不能借别的十神的性子', () => {
  const bad = [];
  for (const cs of cases) {
    let fr;
    try { ({ fr } = build(cs)); } catch { continue; }
    for (const [tag, plates] of [['依据', fr.plates], ['断语', fr.platesPlain]]) {
      for (const { plate, s } of texts(plates)) {
        const at = s.indexOf('最重');
        if (at < 0) continue;
        // 取「最重…」往后的一句话，看里面挂的标签和描述是不是同一组
        const rest = s.slice(at + 2);
        const stop = rest.search(/[。；]/);
        const seg = s.slice(at, at + 2 + (stop < 0 ? 60 : stop));
        const hitLabel = GROUPS.find((g) => seg.includes(g.label));
        const hitTrait = GROUPS.find((g) => seg.includes(g.trait));
        if (hitLabel && hitTrait && hitLabel.key !== hitTrait.key) {
          bad.push(`${cs.id} ${tag}/${plate}: 「${hitLabel.label}」却接「${hitTrait.trait}」 —— ${seg.slice(0, 60)}`);
        }
      }
    }
  }
  assert.deepEqual(bad, [], '标签与描述不同族：\n' + bad.join('\n'));
});

test('② 说「最重」的那一路，必须是盘面上真最大的那组', () => {
  const bad = [];
  for (const cs of cases) {
    let r, fr;
    try { ({ r, fr } = build(cs)); } catch { continue; }
    const g = r.g || {};
    const realTop = Object.keys(g).sort((a, b) => (g[b] || 0) - (g[a] || 0))[0];
    const realLabel = (GROUPS.find((x) => x.key === realTop) || {}).label;
    if (!realLabel) continue;
    for (const [tag, plates] of [['断语', fr.platesPlain]]) {
      for (const { plate, s } of texts(plates)) {
        if (!/最重的一?路|最重的是|最重的一组/.test(s)) continue;
        const at = s.search(/最重的一?路|最重的是|最重的一组/);
        const seg = s.slice(at, at + 60);
        const hit = GROUPS.find((x) => seg.includes(x.label));
        if (hit && hit.key !== realTop) {
          bad.push(`${cs.id} ${tag}/${plate}: 文本说最重是「${hit.label}」，盘面最大是「${realLabel}」(${(g[realTop] * 10).toFixed(1)}%) —— ${seg.slice(0, 50)}`);
        }
      }
    }
  }
  assert.deepEqual(bad, [], '极值词与盘面不符：\n' + bad.join('\n'));
});

test('③ 配偶星为 0 时，两版都不许说「质量不差」', () => {
  const bad = [];
  const checked = [];
  for (const cs of cases) {
    let r, fr;
    try { ({ r, fr } = build(cs)); } catch { continue; }
    const sp = fr && fr.ctxBrief ? fr.ctxBrief.spouseW : undefined;
    // 盘面取不到就跳过，不臆造判据
    if (typeof sp !== 'number') continue;
    if (sp >= 0.05) continue;
    checked.push(cs.id);
    for (const [tag, plates] of [['依据', fr.plates], ['断语', fr.platesPlain]]) {
      const mp = (plates || []).find((p) => p.id === 'marriage');
      if (!mp) continue;
      for (const { s } of texts([mp])) {
        if (/质量不差|缘分不缺/.test(s)) bad.push(`${cs.id} ${tag}: 配偶星 0% 仍写「${(s.match(/质量不差|缘分不缺/) || [''])[0]}」`);
      }
    }
  }
  assert.ok(checked.length > 0, '没取到任何配偶星为 0 的盘，判据失效');
  assert.deepEqual(bad, [], '配偶星为 0 却说不缺：\n' + bad.join('\n'));
});
