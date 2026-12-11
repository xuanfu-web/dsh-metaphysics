// 名人库入库校验器：公历生日 → 四柱（缺时辰出三柱），并可选与外部声明对拍。
//
// 为什么需要它：名人盘的真错不在「排不出来」，而在「排出来的那天根本不是史料记的那天」。
// 抽 5 条样本就有 2 条错（一条盘在标称年份不存在，一条整盘是别人的），
// 人工核来源的成本远高于让机器把四柱反推回公历、再跟已公开生日比一次。
//
// 用法：
//   node tools/audit-figures.mjs                      # 跑 tools/figures-sample.json
//   node tools/audit-figures.mjs --file 路径.json      # 跑指定数据
//   node tools/audit-figures.mjs --json               # 输出机器可读结果（供 sxtwl 对拍）
//   node tools/audit-figures.mjs --strict             # 有「不符」时退出码 1（当闸门用）
//   node tools/audit-figures.mjs --file 路径.json --wushudun
//                                                     # 只验「时柱 vs 日干」的五鼠遁自洽，
//                                                     # 不排盘、不卡 1600 年边界（公元前也适用）
//
// 数据字段（每条）：
//   name     姓名（必填）
//   era      朝代/时期（必填，用来锁 60 年周期）
//   role     身份一句话（可选）
//   birthday 公历生日 YYYY-MM-DD（必填；1582 年前的日期必须用儒略历标签，见文末说明）
//   hour     0–23，缺省null 表示时辰不详 → 只出三柱
//   sex      'male' | 'female'（定大运顺逆，缺省 male）
//   source   出处（必填，空字符串视为不合格）
//   claim    外部声明的四柱，如 "甲子 丙寅 戊辰 庚申"；给了就逐字对拍
//
// 边界：引擎支持 1600–2400（engine/validate.js）。超出直接判「超范围」，
// 不做静默降级——1582 年前的儒略/格里高利换历还没做，降级会产出一整片偏 8 天的盘。
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { buildBazi } from '../engine/bazi.js';

const root = path.resolve(import.meta.dirname, '..');
const argv = process.argv.slice(2);
const flag = (name) => argv.includes(name);
const opt = (name, fallback) => {
  const i = argv.indexOf(name);
  return i >= 0 && argv[i + 1] ? argv[i + 1] : fallback;
};

const dataPath = path.resolve(root, opt('--file', 'tools/figures-sample.json'));
const asJson = flag('--json');
const strict = flag('--strict');
// 五鼠遁自检：只依赖「日干 + 时支」，不依赖公历与历法边界，
// 所以公元前四柱也能过这道闸。古人抄错时柱（日干定了、时支写对、时干却写错）
// 是四柱里最常见的一类错，零成本就能抓出来。
const wushudun = flag('--wushudun');

const STEMS = '甲乙丙丁戊己庚辛壬癸';
const BRANCHES = '子丑寅卯辰巳午未申酉戌亥';

if (!existsSync(dataPath)) {
  console.error(`✗ 找不到数据文件：${dataPath}`);
  process.exit(1);
}

const rows = JSON.parse(readFileSync(dataPath, 'utf8'));
if (!Array.isArray(rows) || !rows.length) {
  console.error('✗ 数据文件必须是非空数组');
  process.exit(1);
}

const out = [];
const problems = [];

if (wushudun) {
  for (const r of rows) {
    const label = r.name || '（无名）';
    const claim = (r.claim || '').trim().split(/\s+/);
    if (claim.length !== 4) {
      problems.push(`${label}：claim 不是四柱（${r.claim || '空'}）`);
      out.push({ name: label, status: 'rejected', why: '四柱不完整，无法验五鼠遁' });
      continue;
    }
    const dStem = STEMS.indexOf(claim[2][0]);
    const hBranch = BRANCHES.indexOf(claim[3][1]);
    if (dStem < 0 || hBranch < 0) {
      problems.push(`${label}：日柱或时柱不是干支（${claim[2]} ${claim[3]}）`);
      out.push({ name: label, status: 'rejected', why: '日柱/时柱不是干支' });
      continue;
    }
    const expect = STEMS[(dStem * 2 + hBranch) % 10] + BRANCHES[hBranch];
    const okGz = expect === claim[3];
    if (!okGz) problems.push(`${label}：书载时柱 ${claim[3]}，五鼠遁应为 ${expect}`);
    out.push({ name: label, era: r.era, claim: claim.join(' '), expect, status: 'ok', verdict: okGz ? '五鼠遁·自洽' : '五鼠遁·**不自洽**', source: r.source });
  }
} else {

for (const r of rows) {
  const label = r.name || '（无名）';
  const bad = (why) => {
    out.push({ name: label, status: 'rejected', why });
    problems.push(`${label}：${why}`);
  };

  if (!r.name || !r.era || !r.birthday || !r.source) {
    bad('缺少必填字段（name / era / birthday / source）');
    continue;
  }
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(r.birthday);
  if (!m) {
    bad(`生日格式不是 YYYY-MM-DD：${r.birthday}`);
    continue;
  }
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  if (y < 1600 || y > 2400) {
    bad(`生日 ${r.birthday} 超出引擎可算范围 1600–2400（1582 年前的换历分支尚未实现）`);
    continue;
  }

  const hourKnown = Number.isInteger(r.hour);
  let bazi;
  try {
    bazi = buildBazi({
      year: y, month: mo, day: d,
      hour: hourKnown ? r.hour : 0,
      minute: 0,
      gender: r.sex === 'female' ? 'female' : 'male',
      hourUnknown: !hourKnown,
      trueSolar: false, // 古人无出生地经纬度，真太阳时不成立
      dst: false,
      nowYear: y, // 流年窗口钉在出生年，避免拉出 2026 年的行
    });
  } catch (e) {
    bad(`引擎拒绝：${e.message}`);
    continue;
  }

  const p = bazi.pillars;
  const got = [p.year.ganzhi, p.month.ganzhi, p.day.ganzhi, p.hour && p.hour.ganzhi ? p.hour.ganzhi : '—'];
  const gotText = got.filter((x) => x !== '—').join(' ');
  const claim = (r.claim || '').trim();
  let verdict = hourKnown ? '四柱' : '三柱（时辰不详）';
  if (claim) {
    const norm = claim.split(/\s+/).join(' ');
    verdict = norm === gotText ? `${verdict}·与声明一致` : `${verdict}·**与声明不符**`;
    if (norm !== gotText) problems.push(`${label}：声明 ${norm}，实算 ${gotText}`);
  }

  out.push({
    name: label, era: r.era, role: r.role || '', birthday: r.birthday,
    hour: hourKnown ? r.hour : null,
    pillars: got, status: 'ok', verdict, source: r.source,
    startAge: hourKnown ? `${bazi.dayun?.[0]?.startAge ?? '?'} 岁起运` : null,
  });
}
}

if (asJson) {
  console.log(JSON.stringify(out, null, 2));
} else if (wushudun) {
  for (const o of out) {
    if (o.status === 'rejected') {
      console.log(`✗ ${o.name}  剔除：${o.why}`);
      continue;
    }
    console.log(`${o.verdict.includes('不自洽') ? '✗' : '✓'} ${o.name.padEnd(6, '　')} ${o.claim}  ${o.verdict}`);
  }
  const bad = out.filter((o) => o.verdict && o.verdict.includes('不自洽')).length;
  console.log(`\n共 ${rows.length} 条：五鼠遁自洽 ${out.length - bad}，不自洽 ${bad}`);
  if (problems.length) {
    console.log('\n问题清单：');
    for (const p of problems) console.log(`  - ${p}`);
  }
} else {
  for (const o of out) {
    if (o.status === 'rejected') {
      console.log(`✗ ${o.name}  剔除：${o.why}`);
      continue;
    }
    const time = o.hour === null ? '时辰不详' : `${String(o.hour).padStart(2, '0')} 时`;
    console.log(`✓ ${o.name.padEnd(6, '　')} ${o.birthday}  ${time}  ${o.pillars.filter((x) => x !== '—').join(' ')}  ${o.verdict}`);
  }
  const ok = out.filter((o) => o.status === 'ok');
  const full = ok.filter((o) => o.hour !== null).length;
  const mismatch = ok.filter((o) => o.verdict.includes('不符')).length;
  console.log(`\n共 ${rows.length} 条：入库 ${ok.length}（四柱 ${full}，三柱 ${ok.length - full}），剔除 ${rows.length - ok.length}，与声明不符 ${mismatch}`);
  if (problems.length) {
    console.log('\n问题清单：');
    for (const p of problems) console.log(`  - ${p}`);
  }
}

if (strict && problems.length) process.exit(1);

// 给将来的维护者：若要收 1582 年前的人物，先给 engine/calendar.js 的 toJDN 加儒略历分支。
// 现在的 toJDN 是纯前推格里高利公式，CUTOVER_JD 只用在场时区上；直接把 MIN_YEAR 往下调，
// 会让所有 1582 年前的盘整体偏 8–10 天，且偏得很整齐，测试不容易发现。
