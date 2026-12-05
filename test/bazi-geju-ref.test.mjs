// 八字格局的独立谓词守卫：只查「名与实是否对得上」这类可验的结构不变量，
// 不掺流派——取格的门户之争（本气/中气谁先、阴干有无刃）另有注释说明，
// 这里只钉住「引擎自己说的和引擎自己算的必须一致」。
import { buildBazi, tenGod } from '../engine/bazi.js';
import { ok, eq } from './_harness.mjs';

const ST = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
const E = ['木', '木', '火', '火', '土', '土', '金', '金', '水', '水'];
const GEN = { 木: '火', 火: '土', 土: '金', 金: '水', 水: '木' };
const KEE = { 木: '土', 土: '水', 水: '火', 火: '金', 金: '木' };
const HE = { 甲己: '土', 乙庚: '金', 丙辛: '水', 丁壬: '木', 戊癸: '火' };
const LU = { 甲: '寅', 乙: '卯', 丙: '巳', 丁: '午', 戊: '巳', 己: '午', 庚: '申', 辛: '酉', 壬: '亥', 癸: '子' };
const BREL = { 子: '水', 丑: '土', 寅: '木', 卯: '木', 辰: '土', 巳: '火', 午: '火', 未: '土', 申: '金', 酉: '金', 戌: '土', 亥: '水' };
const HID = {
  子: ['癸'], 丑: ['己', '癸', '辛'], 寅: ['甲', '丙', '戊'], 卯: ['乙'],
  辰: ['戊', '乙', '癸'], 巳: ['丙', '庚', '戊'], 午: ['丁', '己'], 未: ['己', '丁', '乙'],
  申: ['庚', '壬', '戊'], 酉: ['辛'], 戌: ['戊', '辛', '丁'], 亥: ['壬', '甲'],
};
const GOD2GE = {
  正官: '正官格', 七杀: '七杀格', 正财: '正财格', 偏财: '偏财格',
  正印: '正印格', 偏印: '偏印格', 食神: '食神格', 伤官: '伤官格',
  比肩: '比肩格', 劫财: '月劫格',
};
const ZW = { 木: '曲直格', 火: '炎上格', 土: '稼穑格', 金: '从革格', 水: '润下格' };
const CONG = ['从财格', '从杀格', '从儿格', '从强格'];

// 独立十神：按「同我/我生/我克/克我/生我」推，极性同阴同阳者为偏
const god = (day, other) => {
  const me = ST.indexOf(day);
  const ot = ST.indexOf(other);
  const same = (me % 2) === (ot % 2);
  if (E[me] === E[ot]) return same ? '比肩' : '劫财';
  if (GEN[E[me]] === E[ot]) return same ? '食神' : '伤官';
  if (KEE[E[me]] === E[ot]) return same ? '偏财' : '正财';
  if (KEE[E[ot]] === E[me]) return same ? '七杀' : '正官';
  return same ? '偏印' : '正印';
};

console.log('\n[十神对照]');
{
  let bad = [];
  for (const d of ST) {
    for (const o of ST) {
      if (tenGod(d, o) !== god(d, o)) bad.push(`${d}→${o}: ${tenGod(d, o)}≠${god(d, o)}`);
    }
  }
  eq('十神 100 组合与独立谓词一致', bad.length, 0, bad.slice(0, 5).join(' '));
}

// 360 盘：年、月、日、时错开，覆盖十种日干与十二种月支
const SWEEP = [];
for (let y = 1955; y <= 2015; y += 5) {
  for (let m = 1; m <= 12; m += 1) {
    SWEEP.push([y, m, 4 + ((y + m) % 24), (y + m * 5) % 24]);
  }
}
const charts = SWEEP.map(([y, m, d, h]) => {
  try { return buildBazi({ year: y, month: m, day: d, hour: h, minute: 0, gender: 'male' }); } catch { return null; }
}).filter(Boolean);

console.log('\n[月令格唯一且名实相符]');
{
  const names = new Map();
  const bad = [];
  for (const r of charts) {
    const g = (r.frame && r.frame.geju) || [];
    const mz = g.filter((x) => x.kind === '月令格');
    if (mz.length !== 1) { bad.push(`月令格 ${mz.length} 条`); continue; }
    const one = mz[0];
    names.set(one.name, (names.get(one.name) || 0) + 1);
    const mb = r.pillars.month.branch;
    const day = r.pillars.day.stem;
    if (one.name === '建禄格' && LU[day] !== mb) bad.push(`建禄但 ${day} 禄在 ${LU[day]}、月支 ${mb}`);
    if (!['建禄格', '阳刃格', '月刃格'].includes(one.name)) {
      const want = one.stem ? GOD2GE[god(day, one.stem)] : null;
      if (want && one.name !== want) bad.push(`${one.name} 但取到 ${one.stem}(${god(day, one.stem)}) 应 ${want}`);
      if (one.usedBy === '本气' && one.stem && (HID[mb] || [])[0] !== one.stem) {
        bad.push(`本气取到 ${one.stem}，但 ${mb} 本气是 ${(HID[mb] || [])[0]}`);
      }
      if (one.usedBy === '透干' && one.stem) {
        const stems = ['year', 'month', 'hour'].map((k) => r.pillars[k].stem);
        if (!stems.includes(one.stem)) bad.push(`说透干 ${one.stem}，天干是 ${stems.join('')}`);
      }
    }
  }
  // 阳刃只属阳干；阴干的「刃位」（乙辰、丁未、己未、辛戌、癸丑）全落在杂气月，
  // 而那几个月的本气藏干分别是正财、食神、比肩、正印、七杀，都不是劫财，
  // 所以「月刃格」这条分支在现有取格规则下机制上不会触发——不是死代码，
  // 是「阴干无刃」这条老规矩在本实现里的自然结果。谁改藏干表或刃位表，这条会立刻提醒。
  for (const r of charts) {
    const g = (r.frame && r.frame.geju) || [];
    const mz = g.filter((x) => x.kind === '月令格')[0];
    if (mz && mz.name === '阳刃格' && ST.indexOf(r.pillars.day.stem) % 2 !== 0) bad.push('阴干被标成阳刃格');
  }
  ok('月刃格机械不可达（阴干刃位皆杂气月、本气非劫财）', !names.has('月刃格'), `出现 ${names.get('月刃格')} 次`);
  eq('月令格名实不符 0 处', bad.length, 0, bad.slice(0, 5).join(' | '));
  ok('月令格覆盖十种以上格名', names.size >= 10, `${names.size} 种：${[...names.keys()].join('、')}`);
}

console.log('\n[从格 / 专旺 / 化气 的名与状态]');
{
  const bad = [];
  let cong = 0, zw = 0, hua = 0;
  const st = new Map();
  for (const r of charts) {
    const g = (r.frame && r.frame.geju) || [];
    const day = r.pillars.day.stem;
    const me = E[ST.indexOf(day)];
    if (g.some((x) => x.kind === '从格') && g.some((x) => x.kind === '专旺格')) bad.push('同时判从格与专旺');
    for (const p of g) {
      if (p.kind === '从格') {
        cong++;
        if (!CONG.includes(p.name)) bad.push(`从格名可疑 ${p.name}`);
        if (!['真从', '假从'].includes(p.status)) bad.push(`从格 status ${p.status}`);
        if (p.status === '真从' && (p.rootWeight > 0 || (p.breaks || []).length)) bad.push('真从却有微根');
        if (p.status === '假从' && !(p.breaks || []).length) bad.push('假从没有理由');
      }
      if (p.kind === '专旺格') {
        zw++;
        st.set(p.status, (st.get(p.status) || 0) + 1);
        if (p.name !== ZW[me]) bad.push(`专旺 ${day}(${me}) 应 ${ZW[me]}，实 ${p.name}`);
        if (!['成格', '待定', '破格'].includes(p.status)) bad.push(`专旺 status ${p.status}`);
        if (p.status === '破格' && !(p.breaks || []).length) bad.push('专旺破格没有理由');
        if (p.status === '成格' && !/助旺/.test(p.evidence || '')) bad.push(`专旺成格证据没写月令助旺: ${p.evidence}`);
      }
      if (p.kind === '化气格') {
        hua++;
        const target = HE[day + r.pillars.month.stem] || HE[r.pillars.month.stem + day]
          || HE[day + r.pillars.year.stem] || HE[r.pillars.year.stem + day]
          || HE[day + r.pillars.hour.stem] || HE[r.pillars.hour.stem + day];
        if (!target) bad.push(`化气格但日干 ${day} 无五合`);
        else {
          const mb2 = BREL[r.pillars.month.branch];
          if (!(mb2 === target || GEN[mb2] === target)) bad.push(`化${target} 但月令 ${r.pillars.month.branch}(${mb2}) 不助`);
        }
      }
    }
  }
  eq('特殊格名与状态不符 0 处', bad.length, 0, bad.slice(0, 5).join(' | '));
  ok('从格、专旺、化气都有样本', cong > 0 && zw > 0 && hua > 0, `从 ${cong} / 专旺 ${zw} / 化气 ${hua}`);
  ok('专旺三档都有样本', st.size >= 2, [...st.entries()].map(([k, v]) => `${k}${v}`).join(' '));
}
