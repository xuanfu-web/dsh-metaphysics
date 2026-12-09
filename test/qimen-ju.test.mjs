// 奇门定局：三元表 + 符头定元 + 局数取值，三层各用一条独立约束卡住。
//
// 背景：这张表最容易「记错一格」——我本轮凭记忆写的对照表就在寒露/霜降/小雪三处
// 与实现不同，靠下面第 ② 条（阴阳遁互补）才判出是记忆错、实现对。所以测试不写成
// 「硬编码 24 条 + 与实现比对」（那只是把实现抄一遍），而是：
//   ① 口诀明文给出的 12 个节气逐条对照（这 12 条各派一致、无争议）；
//   ② 阴阳遁 12 对节气的三元数必须逐位相加为 10 —— 这是「阳遁顺推、阴遁逆推」的
//      直接推论，任何一格写错都会让某一对的和偏离 10，且无法被「抄错同一处」掩盖；
//   ③ 符头定元（子午卯酉上元 / 寅申巳亥中元 / 辰戌丑未下元），与表无关地验一遍；
//   ④ 实际排盘取数：局数必须等于「当日节气 + 当日元」在表里的那一位。
import { QIMEN_JU_TABLE } from '../engine/qimen.js';
import { compute } from '../engine/index.js';
import { ok, eq } from './_harness.mjs';

const NAMES = ['冬至', '小寒', '大寒', '立春', '雨水', '惊蛰', '春分', '清明', '谷雨', '立夏', '小满', '芒种',
  '夏至', '小暑', '大暑', '立秋', '处暑', '白露', '秋分', '寒露', '霜降', '立冬', '小雪', '大雪'];
// 阳遁十二 ↔ 阴遁十二：按节气次序一一对应（相隔半年），三元数逐位互补
const PAIRS = [['冬至', '夏至'], ['小寒', '小暑'], ['大寒', '大暑'], ['立春', '立秋'],
  ['雨水', '处暑'], ['惊蛰', '白露'], ['春分', '秋分'], ['清明', '寒露'],
  ['谷雨', '霜降'], ['立夏', '立冬'], ['小满', '小雪'], ['芒种', '大雪']];

// ── ① 表结构 ──────────────────────────────────────────────────
eq('三元表 24 节气齐全', Object.keys(QIMEN_JU_TABLE).length, 24);
ok('每个节气都在表里', NAMES.every((n) => typeof QIMEN_JU_TABLE[n] === 'string'), '缺项');
ok('每项三位数字、1–9、互不相同', NAMES.every((n) => {
  const d = QIMEN_JU_TABLE[n].split('').map(Number);
  return d.length === 3 && d.every((x) => x >= 1 && x <= 9) && new Set(d).size === 3;
}), NAMES.map((n) => n + QIMEN_JU_TABLE[n]).join(' '));

// ── ② 口诀明文（各派一致，无争议的 12 条） ─────────────────────
const KOUJUE = {
  冬至: '174', 惊蛰: '174', 小寒: '285', 大寒: '396', 春分: '396', 雨水: '963',
  立春: '852', 清明: '417', 立夏: '417', 谷雨: '528', 小满: '528', 芒种: '639',
  夏至: '936', 白露: '936', 小暑: '825', 大暑: '714', 秋分: '714', 立秋: '258',
  处暑: '147', 大雪: '471',
};
const kbad = Object.entries(KOUJUE).filter(([n, v]) => QIMEN_JU_TABLE[n] !== v).map(([n, v]) => `${n} 应为${v}、实为${QIMEN_JU_TABLE[n]}`);
ok('口诀明文的 20 个节气逐条一致', kbad.length === 0, kbad.join('；'));

// ── ③ 阴阳遁互补（本轮判错/判对的依据） ───────────────────────
{
  const bad = [];
  for (const [a, b] of PAIRS) {
    const x = QIMEN_JU_TABLE[a].split('').map(Number);
    const y = QIMEN_JU_TABLE[b].split('').map(Number);
    const sums = x.map((v, i) => v + y[i]);
    if (!sums.every((s) => s === 10)) bad.push(`${a}${QIMEN_JU_TABLE[a]} ↔ ${b}${QIMEN_JU_TABLE[b]}：逐位和 ${sums.join(',')}`);
  }
  eq('12 对节气逐位互补（和恒为 10）', bad.length, 0);
  ok('互补核对无例外可见', bad.length === 0, bad.join('；'));
}

// ── ④ 符头定元 + 实际取数 ─────────────────────────────────────
const FU_TOU = {
  上元: ['甲子', '己卯', '甲午', '己酉'],
  中元: ['甲寅', '己巳', '甲申', '己亥'],
  下元: ['甲辰', '己未', '甲戌', '己丑'],
};
const YUAN_IDX = { 上元: 0, 中元: 1, 下元: 2 };
{
  let headDays = 0;
  let checkedDays = 0;
  const yuanBad = [];
  const juBad = [];
  for (let m = 1; m <= 12; m++) {
    for (let d = 1; d <= 28; d += 1) {
      const dt = `2024-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}T10:00`;
      const r = compute({ system: 'qimen', datetime: dt });
      const yuan = String(r.yuan).replace(/[（(].*$/, '');
      const idx = YUAN_IDX[yuan];
      if (idx === undefined) { yuanBad.push(`${dt} 元不可解析：${r.yuan}`); continue; }
      checkedDays += 1;
      // 符头日：日干支直接决定元
      const hit = Object.entries(FU_TOU).find(([, list]) => list.includes(r.siZhu.day));
      if (hit) {
        headDays += 1;
        if (hit[0] !== yuan) yuanBad.push(`${dt} ${r.siZhu.day} 属${hit[0]}，引擎记${yuan}`);
      }
      // 局数：必须等于「当日节气 + 当日元」在表里的那一位
      const want = QIMEN_JU_TABLE[r.jieqi];
      if (!want) { juBad.push(`${dt} 节气「${r.jieqi}」不在表内`); continue; }
      const num = '一二三四五六七八九'.indexOf(String(r.ju).replace(/^.*?([一二三四五六七八九])局.*$/, '$1')) + 1;
      if (num !== Number(want[idx])) juBad.push(`${dt} ${r.jieqi}${yuan} 应为 ${want[idx]} 局，实为 ${num}（${r.ju}）`);
    }
  }
  ok('全年抽样里确有符头日（否则「符头定元」等于没测）', headDays >= 40, `${headDays} 个`);
  ok('符头日的元与「子午卯酉上元 / 寅申巳亥中元 / 辰戌丑未下元」一致', yuanBad.length === 0, yuanBad.slice(0, 4).join('；'));
  ok('实际排盘局数 = 表[节气][元]', juBad.length === 0, juBad.slice(0, 4).join('；'));
  ok('取数核对覆盖全年抽样', checkedDays >= 300, `${checkedDays} 天`);
}

// ── ⑤ 节气切换：拆补以当日节气为准，节气当天按交节时刻分属 ──────
{
  const before = compute({ system: 'qimen', datetime: '2024-02-04T10:00' });
  const after = compute({ system: 'qimen', datetime: '2024-02-04T18:00' });
  eq('立春前属大寒', before.jieqi, '大寒');
  eq('立春后属立春', after.jieqi, '立春');
  ok('交节前后局数按各自节气取', before.ju.split('（')[0] !== after.ju.split('（')[0], `${before.ju} → ${after.ju}`);
}
