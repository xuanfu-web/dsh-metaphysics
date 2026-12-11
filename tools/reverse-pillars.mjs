// 四柱 → 公历反推。古籍命例（《命谱》《滴天髓阐微》《三命通会》）只给四柱干支，
// 要给公历才能算起运、才能跟史传生日对账；没这一步，入库的盘永远只能是「书上这么写」。
//
// 用法：
//   node tools/reverse-pillars.mjs --pillars "辛卯 丁酉 庚午 丙子" --from 1700 --to 1720
//   node tools/reverse-pillars.mjs --pillars "乙亥 乙酉 乙酉" --from 1200 --to 1240   # 三柱也行
//   node tools/reverse-pillars.mjs --pillars "..." --from ... --to ... --json
//
// 判定口径：
//   · 三柱（年月日）同时成立的那一天才算命中；时柱另判，用五鼠遁从日干反查时干，
//     对不上说明这条时柱本身不成立（与年份无关，纯代数）。
//   · 命中为空 = 这组四柱在该区间内不可能存在，直接判错，不必再核来源。
//   · 命中多于一条 = 区间给宽了；缩小区间到人物的朝代即可唯一。
//
// 边界：引擎支持 1600 年起（engine/validate.js）。1582 年前的儒略/格里高利换历尚未实现，
// 这里也不越界——古代命例的反推结果会整体偏 8–10 天，比不反推更危险。
import {
  STEMS, BRANCHES, ganzhiName, sexagenaryIndex, dayGanzhiIndex,
  partsToJd, termWindow, previousJie,
} from '../engine/calendar.js';

const MIN_YEAR = 1600;

// 节 → 月支（与 engine/bazi.js 的 JIE_TO_MONTH_BRANCH 同表；那边未导出，这里保持逐字一致）
const JIE_TO_MONTH_BRANCH = { 0: 1, 2: 2, 4: 3, 6: 4, 8: 5, 10: 6, 12: 7, 14: 8, 16: 9, 18: 10, 20: 11, 22: 0 };

const HOUR_WINDOW = {
  子: '23–01（跨日，23 点后按次日日柱）', 丑: '01–03', 寅: '03–05', 卯: '05–07',
  辰: '07–09', 巳: '09–11', 午: '11–13', 未: '13–15', 申: '15–17',
  酉: '17–19', 戌: '19–21', 亥: '21–23',
};

const argv = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = argv.indexOf(name);
  return i >= 0 && argv[i + 1] ? argv[i + 1] : fallback;
};

const raw = opt('--pillars', '');
const from = Number(opt('--from', 0));
const to = Number(opt('--to', 0));
const asJson = argv.includes('--json');

const parts = raw.trim().split(/\s+/).filter(Boolean);
if (parts.length < 3 || parts.length > 4) {
  console.error('✗ --pillars 需要三个或四个干支，用空格分隔，例如 "辛卯 丁酉 庚午 丙子"');
  process.exit(1);
}
for (const p of parts) {
  if (!/^[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]$/.test(p)) {
    console.error(`✗ 「${p}」不是合法干支`);
    process.exit(1);
  }
}
if (!from || !to || from > to) {
  console.error('✗ 需要 --from 与 --to 指定公历年份区间，且 from ≤ to');
  process.exit(1);
}
if (from < MIN_YEAR) {
  console.error(`✗ ${from} 早于 ${MIN_YEAR} 年：1582 年前的换历分支尚未实现，反推结果会整体偏 8–10 天，先别反推`);
  process.exit(1);
}

const [py, pm, pd] = parts;
const ph = parts[3] || null;

// 五鼠遁：日干定子时干，时支定偏移；这是纯代数，不需要年份，可以先判时柱是否自洽
let hourConsistent = null;
if (ph) {
  const expectedStem = STEMS[(((STEMS.indexOf(pd[0]) % 5) * 2) + BRANCHES.indexOf(ph[1])) % 10];
  hourConsistent = expectedStem === ph[0];
}

function pillarsAt(year, month, day) {
  const civilJd = partsToJd({ year, month, day, hour: 12, minute: 0 });
  const terms = termWindow(year, { jieOnly: true });
  const prevJie = previousJie(terms, civilJd);
  const lichun = terms.find((t) => t.index === 2 && t.year === year);
  const solarYear = lichun && civilJd < lichun.jd ? year - 1 : year;
  const yearIdx = (((solarYear - 4) % 60) + 60) % 60;
  const monthBranchIdx = JIE_TO_MONTH_BRANCH[prevJie.index];
  const yinMonthStem = ((STEMS.indexOf(STEMS[yearIdx % 10]) % 5) * 2 + 2) % 10;
  const monthOffset = ((monthBranchIdx - 2) % 12 + 12) % 12;
  const monthIdx = sexagenaryIndex((yinMonthStem + monthOffset) % 10, monthBranchIdx);
  const dayIdx = dayGanzhiIndex(Math.floor(civilJd + 0.5));
  return {
    year: ganzhiName(yearIdx).name,
    month: ganzhiName(monthIdx).name,
    day: ganzhiName(dayIdx).name,
    jie: prevJie.name,
  };
}

function daysInMonth(y, m) {
  const leap = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
  return [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1];
}

const hits = [];
for (let y = from; y <= to && hits.length < 200; y++) {
  for (let m = 1; m <= 12; m++) {
    for (let d = 1; d <= daysInMonth(y, m); d++) {
      const p = pillarsAt(y, m, d);
      if (p.year === py && p.month === pm && p.day === pd) {
        hits.push({
          date: `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`,
          jie: p.jie,
          hourWindow: ph ? HOUR_WINDOW[ph[1]] : null,
        });
      }
    }
  }
}

const result = {
  pillars: parts.join(' '),
  range: [from, to],
  hourConsistent,
  hits,
  verdict: hits.length === 0
    ? '无解：这三柱在该区间内不可能同日成立'
    : hits.length === 1
      ? '唯一解'
      : `多解（${hits.length} 条，区间给宽了）`,
};

if (asJson) {
  console.log(JSON.stringify(result, null, 2));
  process.exit(0);
}

if (ph) {
  console.log(`时柱 ${ph}：${hourConsistent ? '五鼠遁自洽' : '五鼠遁不自洽（该时柱与日干矛盾，不必再查年份）'}`);
}
if (!hits.length) {
  console.log(`✗ ${result.verdict}（${from}–${to}）`);
  console.log('  可能是：干支抄错、朝代区间不对，或这条盘本就是从别处串来的。');
} else {
  console.log(`✓ ${result.verdict}（${from}–${to}）`);
  for (const h of hits) {
    console.log(`  ${h.date}  ${h.jie}后${h.hourWindow ? `  ${parts[3][1]}时 ${h.hourWindow}` : ''}`);
  }
}
