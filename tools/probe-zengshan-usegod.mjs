#!/usr/bin/env node
// 粗探：从《增删卜易》卦例初探 220 例的“选取用神”段里提取单一六亲标签，
// 看当前按“问事方向”取用神的引擎能覆盖多少、吻合多少。
// 这不是精确率评测：书里的用神是随卦、随亲属关系下的，正则会误提也会漏提。
// Run: node tools/probe-zengshan-usegod.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { effectiveDirection } from '../engine/ask-focus.js';
import { YONGSHEN_RULES } from '../engine/liuyao.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'sources', 'zengshan-buyi-220.json'), 'utf8'));
const SIX = '父母|兄弟|妻财|官鬼|子孙';
const PATS = [
  new RegExp(`(?:故|终|应|当|而|就|则|仍|只|皆|都|先|可)?取(?:${SIX})?[^。；]{0,10}?(${SIX})(?:爻|金|木|水|火|土)?[^。；]{0,20}?为用神`, 'g'),
  new RegExp(`以(${SIX})(?:爻)?[^。；]{0,12}?为用神`, 'g'),
  new RegExp(`(${SIX})(?:爻)?为用神`, 'g'),
  new RegExp(`取(世爻|世)[^。；]{0,12}?为用`, 'g'),
  new RegExp(`以(世爻|世)[^。；]{0,12}?为用神`, 'g'),
  new RegExp(`用神(?:取|为|选)?(${SIX}|世爻)`, 'g'),
];

const rows = [];
const counts = {};
for (const c of data.cases) {
  const text = c.sections.find((s) => s.name.includes('选取用神'))?.text || '';
  const hits = {};
  for (const re of PATS) {
    for (const m of text.matchAll(re)) {
      const pre = text.slice(Math.max(0, m.index - 5), m.index);
      if (/[不非误错勿莫]|并非|而非|不能|不可|不以/.test(pre)) continue;
      const label = m[1] === '世' ? '世爻' : m[1];
      (hits[label] ??= []).push(m.index);
    }
  }
  const labels = Object.keys(hits);
  let guess = null;
  if (labels.length === 1) { guess = labels[0]; counts[guess] = (counts[guess] || 0) + 1; }
  if (!guess) continue;

  const direction = effectiveDirection('', c.question);
  const rule = YONGSHEN_RULES[direction];
  const prediction = direction === 'travel' ? '世爻' : rule?.liuqin || null;
  rows.push({ id: c.id, question: c.question, guess, direction, prediction });
}

const withPrediction = rows.filter((r) => r.prediction);
const matches = withPrediction.filter((r) => r.prediction === r.guess);
const report = {
  cases: data.cases.length,
  singleLabel: rows.length,
  multiLabel: data.cases.length - rows.length - data.cases.filter((c) => {
    const text = c.sections.find((s) => s.name.includes('选取用神'))?.text || '';
    return !PATS.some((re) => [...text.matchAll(re)].some((m) => {
      const pre = text.slice(Math.max(0, m.index - 5), m.index);
      return !/[不非误错勿莫]|并非|而非|不能|不可|不以/.test(pre);
    }));
  }).length,
  labels: counts,
  enginePrediction: withPrediction.length,
  guessMatches: matches.length,
  mismatchSamples: withPrediction.filter((r) => r.prediction !== r.guess).slice(0, 12),
};
console.log(JSON.stringify(report, null, 2));
