#!/usr/bin/env node
/**
 * 把某一盘的断语版导成可读文本（人读用，不进产物）。
 *
 * 用法：node tools/dump-plain.mjs C01 > C01-plain.txt
 * 输出顺序照 report 的排版：版标题 → 导语 → 每个块（小标题、正文、列表、表、对策）。
 * 不渲染证据块，断语版本来就没有它。
 */
import fs from 'node:fs';
import path from 'node:path';
import * as Engine from '../engine/index.js';
import { buildFullRead } from '../engine/full-read.js';

const root = path.resolve(import.meta.dirname, '..');
const cases = JSON.parse(fs.readFileSync(path.join(root, 'test', 'fixtures', 'accuracy-cases.json'), 'utf8'));

const id = process.argv[2] || 'C01';
const c = cases.find((x) => x.id === id);
if (!c) {
  console.error('没有这一盘：' + id);
  process.exit(1);
}

const base = {
  datetime: c.birth.datetime,
  gender: c.birth.gender,
  place: c.birth.place || '北京',
  trueSolar: true,
  lateZi: !!c.birth.lateZi,
};
const r = Engine.compute({ system: 'bazi', ...base });
let zw = null;
try { zw = Engine.compute({ system: 'ziwei', ...base }); } catch (e) { zw = null; }

const fr = buildFullRead(r, { zw, editions: 'both' });
const out = [];
const pad = (n) => '  '.repeat(n);
const say = (s) => { if (s) out.push(s); };

out.push(`# ${id} · 断语版全文`);
out.push('');
out.push(`出生：${c.birth.datetime}　${c.birth.gender === 'female' ? '坤造' : '乾造'}　${c.birth.place || '北京'}`);
out.push(`结构：${(r.strength && r.strength.level) || ''}｜${(r.climate && r.climate.kind) || ''}｜${(r.frame && r.frame.primary && r.frame.primary.name) || ''}`);
out.push(`版数：${fr.plates.length}（依据版） / ${(fr.platesPlain || []).length}（断语版）　字数：依据 ${fr.plates.map((p) => JSON.stringify(p).length).reduce((a, b) => a + b, 0)} / 断语 ${(fr.platesPlain || []).map((p) => JSON.stringify(p).length).reduce((a, b) => a + b, 0)}`);
out.push('');

// 总览是 front matter，两版都出；断语版取 plain 字段
const ov = fr.overview;
if (ov) {
  out.push('─'.repeat(48));
  out.push('FRONT MATTER · 总览（断语版）');
  out.push(`结构：${ov.meta.plainStructureText}`);
  out.push('');
  Object.values(ov.scores).forEach((s) => out.push(`· ${s.plainLabel || s.label}　${s.score}　${s.level.label}　${s.plainNote || s.note || ''}`));
  out.push('');
  out.push('两套系统，对得上吗');
  (ov.cross || []).forEach((c) => out.push(`· ${c.topic}｜${c.plainBazi || c.bazi}｜${c.plainZiwei || c.ziwei}｜${c.conclusion}`));
  out.push('');
  out.push('六处里看什么（分数为结构清晰度，不是概率）');
  (ov.rows || []).forEach((row) => out.push(`· ${row.label}　${row.cells.map((c) => `${c.score}${c.levelLabel ? '（' + c.levelLabel + '）' : ''}`).join('　')}`));
  out.push('');
  out.push((ov.plainConclusion || []).map((s, i) => `${['定', '看', '界'][i] || '·'}　${s}`).join('\n'));
  if ((ov.keyYears || []).length) out.push(`要紧的年份：${ov.keyYears.map((k) => `${k.year}（${k.plainTitle || k.title}）`).join('　·　')}`);
  out.push('');
}

for (const p of fr.platesPlain || []) {
  out.push('─'.repeat(48));
  out.push(`PLATE ${p.no}${p.kicker ? ' · ' + p.kicker : ''}　${p.title}`);
  if (p.lead) out.push(`导语：${p.lead}`);
  out.push('');
  for (const b of p.blocks || []) {
    if (b.h) { out.push(`【${b.h}】`); }
    switch (b.t) {
      case 'prose':
      case 'note':
        say(b.text);
        break;
      case 'action': {
        out.push(`▸ ${b.p || ''}${b.title ? '　' + b.title : ''}`.trim());
        say(b.text);
        (b.steps || []).forEach((s, i) => out.push(`${pad(1)}${i + 1}. ${s}`));
        if (b.avoid) out.push(`${pad(1)}不要：${b.avoid}`);
        if (b.watch) out.push(`${pad(1)}怎么验：${b.watch}`);
        break;
      }
      case 'list':
        (b.items || []).forEach((x) => {
          const head = [x.p || x.no || '', x.title || '', x.sub || '', x.confShown || ''].filter(Boolean).join('　');
          out.push(`· ${head}`);
          if (x.text) out.push(`${pad(1)}${x.text}`);
        });
        break;
      case 'timeline':
        (b.items || []).forEach((x) => {
          out.push(`· ${x.year}${x.age != null ? `（${x.age} 岁）` : ''}　${x.title || ''}${x.confShown ? `　${x.confShown}` : ''}`);
          if (x.note) out.push(`${pad(1)}${x.note}`);
        });
        break;
      case 'cols':
        (b.items || []).forEach((x) => {
          out.push(`· ${x.k || ''}：${x.text || ''}`);
        });
        break;
      case 'table':
        (b.cols || []).length && out.push(`　表｜${b.cols.join(' | ')}`);
        (b.rows || []).forEach((row) => out.push(`　　${row.join(' | ')}`));
        if (b.note) out.push(`　注：${b.note}`);
        break;
      case 'bars':
        // 柱图给档位词，不把模型内部的分值露出来
        out.push(`　档位｜${(b.items || []).map((x) => `${x.label} ${x.tierText || x.tier || x.v}`).join('　')}`);
        break;
      case 'kv':
        out.push(`　键值｜${(b.items || []).map((x) => `${x[0]} ${x[1]}`).join('　')}`);
        break;
      case 'stats':
        out.push(`　统计｜${(b.items || []).map((x) => `${x.k} ${x.v}`).join('　')}`);
        break;
      default:
        break;
    }
    out.push('');
  }
}

console.log(out.join('\n'));
