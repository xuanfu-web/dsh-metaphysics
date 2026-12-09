// 星曜亮度：五套表的结构守卫 + 与 iztro 的外部对拍 + 与上游原表的全星逐格对拍。
//
// 背景：亮度是「这颗星在这个宫算强还是弱」的唯一输入。十四主星 168 格用
// iztro 2.6.5 对拍（test/fixtures/iztro-brightness.json）；61 颗全星（主星 +
// 六吉 + 禄马六煞 + 杂曜）用 Renhuai123/ziwei-doushu 的四张原表逐格对拍
// （test/fixtures/ziwei-brightness-src.json，由 tools/gen-ziwei-brightness-src.mjs
// 从 tools/*upstream.ts 快照重建）。
//
// 结论与口径：
//   · default 从全书派 QS 派生；QS 与 iztro 只在「天梁巳」一格不同，本仓从出处记「得」。
//   · TX 是 0.90.5 之前的旧通行表（六位对称版），只有十四主星；切到 TX 时其余星留白，
//     不能拿 QS 的值顶上。TX 与 iztro 的 24 格差异属流派差异，清单写死在这里。
//   · ZZ / XD2 是五档表，与七档表本来不能逐档对齐，差异数只作记录、不作对错判据。
//   · 上游表里 0 = 默认口径留白，盘面不写 brightness 字段；副截/旬空借截空/副旬行。
import fs from 'node:fs';
import { BRIGHTNESS, BRIGHTNESS_SCHOOLS, schoolBrightness } from '../engine/ziwei.js';
import { compute } from '../engine/index.js';
import { ok, eq } from './_harness.mjs';

const FIX = JSON.parse(fs.readFileSync(new URL('./fixtures/iztro-brightness.json', import.meta.url), 'utf8'));
const STARS = ['紫微', '天机', '太阳', '武曲', '天同', '廉贞', '天府', '太阴', '贪狼', '巨门', '天相', '天梁', '七杀', '破军'];
const BRANCHES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
const TABLES = { default: { levels: null, rows: BRIGHTNESS } };
for (const [k, t] of Object.entries(BRIGHTNESS_SCHOOLS)) TABLES[k] = { levels: t.levels, rows: t.rows };
const at = (name, star, branch) => {
  const t = TABLES[name];
  const row = t.rows[star];
  if (!row) return undefined; // 本仓个别杂曜不在上游 61 星内——留白，不硬塞别派的值
  const i = BRANCHES.indexOf(branch);
  return t.levels ? t.levels[row[i]] : row[i];
};

// ── ① 基准本身 ────────────────────────────────────────────────
eq('基准 168 格齐全', Object.keys(FIX.cells).length, 168);
eq('基准来源写明版本', FIX.meta.version, '2.6.5');
ok('基准里的值都在七档之内', Object.values(FIX.cells).every((v) => ['庙', '旺', '得', '利', '平', '不', '陷'].includes(v)),
  [...new Set(Object.values(FIX.cells))].join(''));

// ── ② 五套表的结构 ────────────────────────────────────────────
for (const [name, t] of Object.entries(TABLES)) {
  const rows = Object.keys(t.rows);
  ok(`${name}：14 主星齐全`, STARS.every((s) => Array.isArray(t.rows[s])), STARS.filter((s) => !t.rows[s]).join(','));
  eq(`${name}：星数（TX 14，其余 61）`, rows.length, name === 'TX' ? 14 : 61);
  ok(`${name}：每星 12 宫`, rows.every((s) => t.rows[s].length === 12), rows.filter((s) => t.rows[s].length !== 12).join(','));
  const max = t.levels ? t.levels.length - 1 : 7;
  ok(`${name}：档位编号在 0–${max} 之间（0=留白）`,
    t.levels
      ? rows.every((s) => t.rows[s].every((v) => Number.isInteger(v) && v >= 0 && v <= max))
      // default 存的是中文档名，不是编号；'' 表示留白
      : rows.every((s) => t.rows[s].every((v) => v === '' || ['庙', '旺', '得', '利', '平', '不', '陷'].includes(v))),
    rows.map((s) => `${s}:${t.rows[s].join('')}`).join(' '));
  // 太阳在子（午夜）必须是全表最暗的两档、在午（正午）必须是最亮的两档；太阴相反。
  // 这条不依赖流派，任何一派写反了都会当场露出来。七档表里「不」与「陷」都算暗。
  const DARK = ['陷', '不'];
  const BRIGHT = ['庙', '旺'];
  ok(`${name}：太阳子暗、午庙旺`, DARK.includes(at(name, '太阳', '子')) && BRIGHT.includes(at(name, '太阳', '午')),
    `子${at(name, '太阳', '子')} 午${at(name, '太阳', '午')}`);
  ok(`${name}：太阴子庙旺、午暗`, BRIGHT.includes(at(name, '太阴', '子')) && DARK.includes(at(name, '太阴', '午')),
    `子${at(name, '太阴', '子')} 午${at(name, '太阴', '午')}`);
  // 太阳/太阴在隔六支的宫位上必须**都不同档**：这是天体的性质（昼夜与朔望），不是流派选择。
  // 口径文档里那句「六位对称」只适用于其余诸星的大体规律，拿它去校太阳太阴必错。
  const sym = [];
  for (let i = 0; i < 6; i += 1) {
    if (at(name, '太阳', BRANCHES[i]) === at(name, '太阳', BRANCHES[i + 6])) sym.push(`太阳${BRANCHES[i]}${BRANCHES[i + 6]}`);
    if (at(name, '太阴', BRANCHES[i]) === at(name, '太阴', BRANCHES[i + 6])) sym.push(`太阴${BRANCHES[i]}${BRANCHES[i + 6]}`);
  }
  eq(`${name}：太阳太阴在六对宫位上全部不同档`, sym.length, 0);
}

// ── ③ 与 iztro 对拍 ───────────────────────────────────────────
{
  const diffOf = (name) => STARS.flatMap((s) => BRANCHES
    .filter((b) => FIX.cells[`${s}|${b}`] !== at(name, s, b))
    .map((b) => `${s}${b}`));
  // QS 与 iztro 只在「天梁巳」这一格不同：源表记「得」，iztro 与通行诀都记「陷」。
  // 本仓以出处为准（见 test/fixtures/ziwei-brightness-src.json），差异点名保留。
  eq('QS 与 iztro 差 1 格（天梁巳：源表得 / iztro 陷）', diffOf('QS').join(','), '天梁巳');
  eq('fixture 记的 QS 差异数为 1', FIX.meta.diffCounts.QS, 1);

  // 默认表就是全书派：必须与 QS 同一张表，因此与 iztro 也只差那一格。
  eq('默认表与 iztro 差 1 格（同上）', diffOf('default').join(','), '天梁巳');
  eq('默认表与 QS 是同一张表', Object.keys(TABLES.default.rows)
    .every((star) => BRANCHES.every((b) => at('default', star, b) === at('QS', star, b))), true);

  // 旧通行表（TX）与 iztro 的 24 格差异是流派差异：清单写死，防止有人「顺手改平」
  const TX_DIFF = ['紫微寅', '天机辰', '天机戌', '太阳丑', '太阳午', '太阳酉', '太阳戌', '天同丑',
    '天同寅', '天同未', '天府辰', '天府戌', '太阴寅', '太阴午', '太阴未', '巨门丑', '巨门未',
    '天相卯', '天相未', '天相酉', '天梁卯', '天梁戌', '七杀卯', '七杀酉'];
  eq('旧通行表与 iztro 的差异清单未漂移', diffOf('TX').sort().join(','), TX_DIFF.slice().sort().join(','));
  eq('fixture 记的 TX 差异数为 24', FIX.meta.diffCounts.TX, 24);
  eq('fixture 记的 default 差异数为 1', FIX.meta.diffCounts.default, 1);

  // 五档表的差异数只作记录：数值变化时必须同步更新 fixture（重跑生成器）
  eq('XD1 差异数', diffOf('XD1').length, FIX.meta.diffCounts.XD1);
  eq('ZZ 差异数', diffOf('ZZ').length, FIX.meta.diffCounts.ZZ);
  eq('XD2 差异数', diffOf('XD2').length, FIX.meta.diffCounts.XD2);
}

// ── ④ 全星与来源逐格一致（QS / XD1 / ZZ / XD2 四张表出处已确认） ────
// 四张表来自 Renhuai123/ziwei-doushu 的 lib/ziwei/school-tables.generated.ts
// （SB_QS 全书派 / SB_XD1 现代修正1 / SB_ZZ 中州派 / SB_XD2 现代修正2），
// 星名映射来自同仓库 lib/ziwei/school-data.ts 的 SCHOOL_STAR_ID_TO_NAME。
// 2026-12-09 先从 14 主星核起，当天补全到 61 星 × 12 宫 × 4 表 = 2928 格。
//
// 这一条同时钉住一次误改：ZZ 紫微辰、ZZ 天府酉、XD2 紫微戌 三格源表记「陷」，
// 曾按「帝星不落陷」的通行诀改成「旺」——拿别派的诀改出处是错的，已撤回。
{
  const src = JSON.parse(fs.readFileSync(new URL('./fixtures/ziwei-brightness-src.json', import.meta.url), 'utf8'));
  eq('来源登记了四张表', Object.keys(src.rows).sort().join(','), 'QS,XD1,XD2,ZZ');
  eq('来源登记了 61 星', src.meta.starCount, 61);
  eq('来源每表 61×12=732 格', src.meta.cellsPerTable, 732);
  const ALL = Object.keys(src.starIds);
  eq('来源星名映射 61 条', ALL.length, 61);
  const bad = [];
  for (const [name, rows] of Object.entries(src.rows)) {
    eq(`${name}：来源 61 星`, Object.keys(rows).length, 61);
    for (const [star, row] of Object.entries(rows)) {
      BRANCHES.forEach((b, i) => {
        const mine = at(name, star, b);
        const theirs = TABLES[name].levels[row[i]];
        if (mine !== theirs) bad.push(`${name} ${star}${b}：本仓${mine || '留白'}/源${theirs || '留白'}`);
      });
    }
  }
  eq('四张全星表与来源逐格一致（4×61×12=2928 格）', bad.length, 0, bad.slice(0, 5).join('；'));
  ok('来源里确有「帝星落陷」三格（照抄，不是录入错误）',
    src.rows.ZZ.紫微[4] === 5 && src.rows.ZZ.天府[9] === 5 && src.rows.XD2.紫微[10] === 5,
    `ZZ紫微辰=${src.rows.ZZ.紫微[4]} ZZ天府酉=${src.rows.ZZ.天府[9]} XD2紫微戌=${src.rows.XD2.紫微[10]}`);
  eq('这三格在本仓也保持「陷」',
    [at('ZZ', '紫微', '辰'), at('ZZ', '天府', '酉'), at('XD2', '紫微', '戌')].join(','), '陷,陷,陷');
  // 留白与别名：0 不显示；副截借截空、旬空借副旬（上游 SCHOOL_NAME_ALIAS）
  ok('上游表确有留白格', Object.values(src.rows.QS).some((row) => row.includes(0)));
  eq('天魁寅留白（原表为 0）', schoolBrightness('天魁', 2), undefined);
  ok('副截逐宫借用截空那一行', BRANCHES.every((b, i) =>
    (schoolBrightness('副截', i, 'QS') || '') === at('QS', '截空', b)));
  ok('旬空逐宫借用副旬那一行', BRANCHES.every((b, i) =>
    (schoolBrightness('旬空', i, 'QS') || '') === at('QS', '副旬', b)));
}

// ── ⑤ 表真的接到盘上（不是只躺在数据里） ────────────────────────
{
  for (const school of ['default', 'QS', 'XD1', 'ZZ', 'XD2']) {
    const r = compute({ system: 'ziwei', datetime: '1996-01-19T07:31', gender: 'male', brightnessSchool: school });
    const bad = [];
    let nonMajor = 0;
    for (const p of r.palaces) {
      for (const s of p.stars) {
        const want = at(school, s.name, p.branch) || undefined;
        if (s.brightness !== want) bad.push(`${p.branch}${s.name} 盘${s.brightness || '留白'}/表${want || '留白'}`);
        if (s.brightness && s.type !== '主星') nonMajor += 1;
      }
    }
    ok(`${school}：全星盘面亮度与表逐格一致`, bad.length === 0, bad.slice(0, 3).join('；'));
    ok(`${school}：非主星也带上亮度`, nonMajor > 0, `非主星带亮度 ${nonMajor} 颗`);
  }
  // TX 旧表只收十四主星：切过去后辅星必须留白，不能偷用 QS 的值。
  const tx = compute({ system: 'ziwei', datetime: '1996-01-19T07:31', gender: 'male', brightnessSchool: 'TX' });
  const leaked = tx.palaces.flatMap((p) => p.stars).filter((s) => s.brightness && s.type !== '主星');
  eq('TX：辅星不借别派亮度', leaked.length, 0, leaked.map((s) => `${s.name}${s.brightness}`).join(','));
  // 换流派要真的换出不同的盘面（否则开关是死的）。
  // 用 TX 比：默认与 QS 现在是同一张表，比它们等于没比。
  const a = compute({ system: 'ziwei', datetime: '1996-01-19T07:31', gender: 'male', brightnessSchool: 'default' });
  const b = compute({ system: 'ziwei', datetime: '1996-01-19T07:31', gender: 'male', brightnessSchool: 'TX' });
  const bright = (r) => r.palaces.flatMap((p) => p.stars.filter((s) => s.brightness).map((s) => `${s.name}${s.brightness}`)).sort().join(',');
  ok('切到旧通行表后盘面亮度确有变化', bright(a) !== bright(b), '若此处报错说明两表结果相同');
}
