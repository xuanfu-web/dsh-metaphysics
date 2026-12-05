// 干支关系表对拍：六合 / 三合 / 三会 / 六冲 / 六害 / 相破 / 三刑 / 自刑 / 天干五合 / 天干四冲
//
// 表全部手抄自通行说法，不从引擎内部反推：
//   六合   子丑 寅亥 卯戌 辰酉 巳申 午未
//   三合   申子辰水 亥卯未木 寅午戌火 巳酉丑金
//   三会   寅卯辰木 巳午未火 申酉戌金 亥子丑水
//   六冲   子午 丑未 寅申 卯酉 辰戌 巳亥
//   六害   子未 丑午 寅巳 卯辰 申亥 酉戌
//   相破   子酉 丑辰 寅亥 卯午 巳申 未戌
//   三刑   寅巳申 丑戌未（按两两相刑报，与引擎口径一致）
//   自刑   辰 午 酉 亥（同支出现两次才成立）
//   天干五合 甲己 乙庚 丙辛 丁壬 戊癸
//   天干四冲 甲庚 乙辛 丙壬 丁癸
//
// 两条与直觉相反、曾经坑过对拍的地方：
//   ① 天干相冲优先于相克：丙壬、乙辛既相克又相冲，引擎只报「相冲」，不报「克」。
//      优先级是 合 → 冲 → 克。
//   ② 半合、拱合不判：流派对「生地半合 / 墓地半合 / 拱合」的取法不一，
//      这一层不在本测试的判据里，只核可确定的整组与整对。
import { buildBazi } from '../engine/bazi.js';
import { ok } from './_harness.mjs';

const BR = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
const ST = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];

const HE6 = [['子', '丑'], ['寅', '亥'], ['卯', '戌'], ['辰', '酉'], ['巳', '申'], ['午', '未']];
const SANHE = [['申', '子', '辰'], ['亥', '卯', '未'], ['寅', '午', '戌'], ['巳', '酉', '丑']];
const SANHUI = [['寅', '卯', '辰'], ['巳', '午', '未'], ['申', '酉', '戌'], ['亥', '子', '丑']];
const CHONG = [['子', '午'], ['丑', '未'], ['寅', '申'], ['卯', '酉'], ['辰', '戌'], ['巳', '亥']];
const HAI = [['子', '未'], ['丑', '午'], ['寅', '巳'], ['卯', '辰'], ['申', '亥'], ['酉', '戌']];
const PO = [['子', '酉'], ['丑', '辰'], ['寅', '亥'], ['卯', '午'], ['巳', '申'], ['未', '戌']];
const XING3 = [['寅', '巳', '申'], ['丑', '戌', '未']];
const XING1 = ['辰', '午', '酉', '亥'];
const HE5 = [['甲', '己'], ['乙', '庚'], ['丙', '辛'], ['丁', '壬'], ['戊', '癸']];
const SCHONG = [['甲', '庚'], ['乙', '辛'], ['丙', '壬'], ['丁', '癸']];
const SE = { 甲: '木', 乙: '木', 丙: '火', 丁: '火', 戊: '土', 己: '土', 庚: '金', 辛: '金', 壬: '水', 癸: '水' };
const KEE = { 木: '土', 土: '水', 水: '火', 火: '金', 金: '木' };

const chars = (s) => [...s].filter((c) => BR.includes(c) || ST.includes(c));
const typeOf = (s) => {
  if (s.includes('三会')) return '会';
  if (s.includes('三合')) return '三合';
  if (s.includes('拱')) return '拱';
  if (s.includes('半合')) return '半合';
  if (s.includes('相冲')) return '冲';
  if (s.includes('相害')) return '害';
  if (s.includes('相破')) return '破';
  if (s.includes('自刑')) return '自刑';
  if (s.includes('相刑')) return '刑';
  if (s.includes('克')) return '克';
  if (s.includes('合')) return '合';
  return '?';
};
const key = (t, cs) => `${t}:${[...cs].sort().join('')}`;

const wantOf = (B) => {
  const cnt = new Map();
  for (const c of B) cnt.set(c, (cnt.get(c) || 0) + 1);
  const has = (c) => cnt.has(c);
  const w = new Set();
  for (const g of SANHUI) if (g.every(has)) w.add(key('会', g));
  for (const g of SANHE) if (g.every(has)) w.add(key('三合', g));
  for (const [a, b] of HE6) if (has(a) && has(b)) w.add(key('合', [a, b]));
  for (const [a, b] of CHONG) if (has(a) && has(b)) w.add(key('冲', [a, b]));
  for (const [a, b] of HAI) if (has(a) && has(b)) w.add(key('害', [a, b]));
  for (const [a, b] of PO) if (has(a) && has(b)) w.add(key('破', [a, b]));
  for (const g of XING3) {
    for (let i = 0; i < 3; i += 1) {
      for (let j = i + 1; j < 3; j += 1) {
        if (has(g[i]) && has(g[j])) w.add(key('刑', [g[i], g[j]]));
      }
    }
  }
  if (has('子') && has('卯')) w.add(key('刑', ['子', '卯']));
  for (const c of XING1) if ((cnt.get(c) || 0) >= 2) w.add(key('自刑', [c, c]));
  return w;
};

const fails = [];
let n = 0;
for (let y = 1955; y <= 2015; y += 4) {
  for (let m = 1; m <= 12; m += 1) {
    for (const d of [6, 16, 26]) {
      for (const h of [3, 11, 19]) {
        let r;
        try { r = buildBazi({ year: y, month: m, day: d, hour: h, minute: 0, gender: 'male' }); } catch { continue; }
        n += 1;
        const rel = r.relations || {};
        const B = ['year', 'month', 'day', 'hour'].map((k) => r.pillars[k].branch);
        const T = ['year', 'month', 'day', 'hour'].map((k) => r.pillars[k].stem);
        const tag = `${y}-${m}-${d}T${h}`;
        const wantB = wantOf(B);
        const gotB = new Set();
        for (const s of rel.branches || []) {
          const t = typeOf(s);
          if (t === '拱' || t === '半合' || t === '?') continue;
          gotB.add(key(t, chars(s)));
        }
        for (const w of wantB) if (!gotB.has(w)) fails.push(`${tag} 缺 ${w}`);
        for (const g of gotB) if (!wantB.has(g)) fails.push(`${tag} 多 ${g}`);

        const wantS = new Set();
        for (let i = 0; i < 4; i += 1) {
          for (let j = i + 1; j < 4; j += 1) {
            const a = T[i]; const b = T[j];
            if (a === b) continue;
            if (HE5.some((p) => p.includes(a) && p.includes(b))) { wantS.add(key('合', [a, b])); continue; }
            if (SCHONG.some((p) => p.includes(a) && p.includes(b))) { wantS.add(key('冲', [a, b])); continue; }
            if (KEE[SE[a]] === SE[b] || KEE[SE[b]] === SE[a]) wantS.add(key('克', [a, b]));
          }
        }
        const gotS = new Set();
        for (const s of rel.stems || []) {
          const t = typeOf(s);
          if (t === '?') continue;
          gotS.add(key(t, chars(s)));
        }
        for (const w of wantS) if (!gotS.has(w)) fails.push(`${tag} 缺干 ${w}`);
        for (const g of gotS) if (!wantS.has(g)) fails.push(`${tag} 多干 ${g}`);
      }
    }
  }
}

const uniq = [...new Set(fails)];
ok('干支关系对拍覆盖盘数', n >= 1700, `${n} 盘`);
ok('干支关系与手抄表完全一致（六合/三合/三会/冲/害/破/刑/自刑/干合/干冲）', uniq.length === 0, `${uniq.length} 处不符，例：${uniq.slice(0, 6).join(' / ')}`);

// 两条最容易写反的单点
const c1 = buildBazi({ year: 1955, month: 1, day: 6, hour: 3, minute: 0, gender: 'male' });
ok('丙壬报相冲，不报相克', c1.relations.stems.some((s) => s.includes('丙壬相冲')) && !c1.relations.stems.some((s) => s.includes('壬克丙')), JSON.stringify(c1.relations.stems));
const c2 = buildBazi({ year: 1955, month: 5, day: 6, hour: 3, minute: 0, gender: 'male' });
ok('乙庚只报合、不报庚克乙', c2.relations.stems.some((s) => s.startsWith('乙庚合')) && !c2.relations.stems.some((s) => s.includes('克乙')), JSON.stringify(c2.relations.stems));
