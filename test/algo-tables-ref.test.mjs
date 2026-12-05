import { ok, eq } from './_harness.mjs';
import { buildZiwei } from '../engine/ziwei.js';
import { HIDDEN_STEMS, RENYUAN_TABLE, tenGod } from '../engine/bazi.js';

// 三张底层表：十二宫宫干（五虎遁）、地支藏干、人元司权；外加十神定名。
//
// 为什么需要：这四样是全部文字的输入。宫干错了，自化和飞化全错；藏干错了，
// 十神权重和六亲全错。此前它们只被「十二宫齐活」「宫干是十个天干之一」这类
// 结构性断言保护过，没有一个字核过「这一宫到底该是哪个干」。
//
// 期望值一律手抄，不从引擎反推：
//   五虎遁「甲己之年丙作首，乙庚之岁戊为头，丙辛必定寻庚起，丁壬壬位顺行流，
//          若问戊癸何方发，甲寅之上好追求」——即寅宫干由年干定，逐宫顺推，12 支 10 干循环。
//   藏干   通行表（子癸、丑己癸辛、寅甲丙戊、卯乙、辰戊乙癸、巳丙庚戊、午丁己、
//          未己丁乙、申庚壬戊、酉辛、戌戊辛丁、亥壬甲）。
//   司权   人元用事逐日表，每支满 30 日，末段为本气（与藏干表首位一致）。
//   十神   《渊海子平》：同我比肩劫财、我生食神伤官、我克偏财正财、克我七杀正官、
//          生我偏印正印；同极性取前一字（比/食/偏/七/偏），异极性取后一字（劫/伤/正/正/正）。

const BRANCHES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
const STEMS = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
const fix = (x) => ((x % 12) + 12) % 12;

// ── 五虎遁 ────────────────────────────────────────────────
//     年干: 甲 乙 丙 丁 戊 己 庚 辛 壬 癸
const YIN_STEM = { 甲: '丙', 乙: '戊', 丙: '庚', 丁: '壬', 戊: '甲', 己: '丙', 庚: '戊', 辛: '庚', 壬: '壬', 癸: '甲' };

const expectStems = (yearStem) => {
  const base = STEMS.indexOf(YIN_STEM[yearStem]);
  const out = {};
  for (let i = 0; i < 12; i++) out[BRANCHES[fix(2 + i)]] = STEMS[(base + i) % 10];
  return out;
};

// 甲子…癸酉，十个年干各排一张
const charts = [];
for (let i = 0; i < 10; i++) {
  charts.push({ y: 1984 + i, c: buildZiwei({ year: 1984 + i, month: 6, day: 15, hour: 10, minute: 0, gender: 'male' }) });
}

eq('十张盘覆盖十个年干', [...new Set(charts.map(({ c }) => String(c.yearGanzhi).slice(0, 1)))].length, 10);

for (const { y, c } of charts) {
  const ys = String(c.yearGanzhi).slice(0, 1);
  const exp = expectStems(ys);
  const bad = c.palaces.filter((p) => p.stem !== exp[p.branch]).map((p) => `${p.branch}=${p.stem}/应${exp[p.branch]}`);
  ok(`${y} 年（${ys}）十二宫宫干合五虎遁`, bad.length === 0, bad.join(' '));
}

// 十二宫干支整串，钉住一张（1990 庚午年，命宫在午=壬午）
{
  const c = buildZiwei({ year: 1990, month: 5, day: 12, hour: 14, minute: 30, gender: 'female' });
  const byBranch = {};
  for (const p of c.palaces) byBranch[p.branch] = p.ganzhi;
  eq('1990 庚午年 寅宫干支', byBranch['寅'], '戊寅');
  eq('1990 庚午年 午宫干支', byBranch['午'], '壬午');
  eq('1990 庚午年 子宫干支', byBranch['子'], '戊子');
}

// ── 藏干 ──────────────────────────────────────────────────
const STD_HIDDEN = {
  子: '癸', 丑: '己癸辛', 寅: '甲丙戊', 卯: '乙', 辰: '戊乙癸', 巳: '丙庚戊',
  午: '丁己', 未: '己丁乙', 申: '庚壬戊', 酉: '辛', 戌: '戊辛丁', 亥: '壬甲',
};
for (const b of BRANCHES) {
  eq(`藏干 ${b}`, (HIDDEN_STEMS[b] || []).join(''), STD_HIDDEN[b]);
}

// ── 人元司权 ───────────────────────────────────────────────
const STD_RENYUAN = {
  子: '壬10 癸20',
  丑: '癸9 辛3 己18',
  寅: '戊7 丙7 甲16',
  卯: '甲10 乙20',
  辰: '乙9 癸3 戊18',
  巳: '戊5 庚9 丙16',
  午: '丙10 己9 丁11',
  未: '丁9 乙3 己18',
  申: '戊7 壬3 庚20',
  酉: '庚10 辛20',
  戌: '辛9 丁3 戊18',
  亥: '戊7 甲5 壬18',
};
for (const b of BRANCHES) {
  const segs = RENYUAN_TABLE[b] || [];
  eq(`司权 ${b}`, segs.map((s) => `${s[0]}${s[1]}`).join(' '), STD_RENYUAN[b]);
  eq(`司权 ${b} 满 30 日`, segs.reduce((n, s) => n + s[1], 0), 30);
  eq(`司权 ${b} 末段是本气`, segs.length ? segs[segs.length - 1][0] : null, (HIDDEN_STEMS[b] || [])[0]);
}

// ── 十神 ──────────────────────────────────────────────────
// 行=日主，列=甲…癸
const STD_GOD = {
  甲: '比肩 劫财 食神 伤官 偏财 正财 七杀 正官 偏印 正印',
  乙: '劫财 比肩 伤官 食神 正财 偏财 正官 七杀 正印 偏印',
  丙: '偏印 正印 比肩 劫财 食神 伤官 偏财 正财 七杀 正官',
  丁: '正印 偏印 劫财 比肩 伤官 食神 正财 偏财 正官 七杀',
  戊: '七杀 正官 偏印 正印 比肩 劫财 食神 伤官 偏财 正财',
  己: '正官 七杀 正印 偏印 劫财 比肩 伤官 食神 正财 偏财',
  庚: '偏财 正财 七杀 正官 偏印 正印 比肩 劫财 食神 伤官',
  辛: '正财 偏财 正官 七杀 正印 偏印 劫财 比肩 伤官 食神',
  壬: '食神 伤官 偏财 正财 七杀 正官 偏印 正印 比肩 劫财',
  癸: '伤官 食神 正财 偏财 正官 七杀 正印 偏印 劫财 比肩',
};
for (const me of STEMS) {
  const exp = STD_GOD[me].split(' ');
  const bad = STEMS.map((s, j) => (tenGod(me, s) === exp[j] ? null : `${s}=${tenGod(me, s)}/应${exp[j]}`)).filter(Boolean);
  ok(`${me} 日主十神十格`, bad.length === 0, bad.join(' '));
}
// 十神名字只用这十个，没有漏网别名
{
  const all = new Set();
  for (const me of STEMS) for (const s of STEMS) all.add(tenGod(me, s));
  const legal = new Set(['比肩', '劫财', '食神', '伤官', '偏财', '正财', '七杀', '正官', '偏印', '正印']);
  const extra = [...all].filter((x) => !legal.has(x));
  eq('十神取值只有十个正名', extra, []);
  eq('十神覆盖全部十个', all.size, 10);
}
