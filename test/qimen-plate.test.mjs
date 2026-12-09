// 奇门盘面：值符值使怎么转、天盘怎么跟着转。
//
// 定局（局数）上一轮已经用阴阳互补 + 符头定元验过，这轮验「拿到局之后怎么排」。
// 这一层没有外部软件可直接对拍，但有五条彼此独立的结构约束，任何一条被破坏都能当场看出来：
//   ① 值符星必须是「旬首所落之宫」的地盘星（旬首宫由旬首那一仪的地盘位定）；
//   ② 值符宫必须是「时干」的地盘宫（时干为甲则用旬首仪）——即「值符随时干」；
//   ③ 值使门必须是「旬首所落之宫」的地盘门；
//   ④ 值使宫必须从旬首宫起，按时辰数逐位走（阳遁顺、阴遁逆，九宫数序）；
//   ⑤ 天盘九星必须是地盘九星的整体旋转（沿洛书逆行序 1-6-7-2-9-4-3-8 偏移唯一），
//      且天盘干必须等于「该星原宫」的地盘干——这两条一起卡住「星与干各自乱飞」。
import { compute } from '../engine/index.js';
import { ok, eq } from './_harness.mjs';

const ORIG = { 天蓬: 1, 天芮: 2, 天冲: 3, 天辅: 4, 天禽: 5, 天心: 6, 天柱: 7, 天任: 8, 天英: 9 };
const GATE_ORIG = { 休门: 1, 死门: 2, 伤门: 3, 杜门: 4, 开门: 6, 惊门: 7, 生门: 8, 景门: 9 };
const CYCLE = [1, 6, 7, 2, 9, 4, 3, 8]; // 洛书逆行：坎→乾→兑→坤→离→巽→震→艮
const BRANCHES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
const wrap9 = (n) => ((n - 1) % 9 + 9) % 9 + 1;
const stepOf = (from, to) => (CYCLE.indexOf(to) - CYCLE.indexOf(from) + 8) % 8;
const starName = (s) => (s === '禽芮' ? '天芮' : s); // 中五寄坤二，榜上写「禽芮」

// 覆盖两种遁、多个局、以及跨旬的时辰
const DATES = [
  '2026-12-09T07:00', '2026-12-09T10:00', '2026-12-09T15:00',
  '2026-01-05T14:00', '2026-01-20T09:00', '2026-03-15T21:00',
  '2026-06-20T09:00', '2026-06-25T23:00', '2026-09-10T11:00',
  '2025-11-11T13:00', '2025-05-05T05:00', '2024-08-08T08:00',
];

const bad = { f1: [], f2: [], f3: [], f4: [], f5: [], f6: [], f7: [], f8: [] };
let sawYang = 0;
let sawYin = 0;

for (const datetime of DATES) {
  const r = compute({ system: 'qimen', datetime });
  if (r.dun === '阳遁') sawYang += 1; else sawYin += 1;

  const diPanOf = new Map(); // 宫 → 地盘干
  const starAt = new Map(); // 宫 → 天盘星
  const tianGanAt = new Map();
  for (const p of r.palaces) {
    diPanOf.set(Number(p.palace), p.diPan);
    starAt.set(Number(p.palace), p.star);
    tianGanAt.set(Number(p.palace), p.tianPan);
  }
  // 中五不单独出宫，但它的地盘干要算进来：时干落在中五时，值符寄坤二
  if (r.centerPalace) diPanOf.set(5, r.centerPalace.diPan);
  const ganPalace = (gan) => {
    for (const [g, s] of diPanOf) if (s === gan) return g;
    return null;
  };
  const shouBranch = r.xunshou.slice(1, 2); // 「甲辰壬」→ 辰
  const shouGan = r.xunshou.slice(-1); // → 壬（旬首所遁之仪）
  const shouPalace = ganPalace(shouGan);
  const timeGan = r.siZhu.time.slice(0, 1);
  const timeBranch = r.siZhu.time.slice(1, 2);

  // ① 值符星 = 旬首宫地盘星
  const wantStar = Object.keys(ORIG).find((k) => ORIG[k] === shouPalace) || '';
  // 宫5 寄坤二：地盘星取天芮
  const wantStarName = wantStar === '天禽' ? '天芮' : wantStar;
  if (starName(r.zhiFu.star) !== wantStarName) {
    bad.f1.push(`${datetime} 旬首${r.xunshou}在${shouPalace}宫，值符应为${wantStarName}，实为${r.zhiFu.star}`);
  }
  if (Number(r.zhiFu.yuanGong) !== shouPalace) {
    bad.f1.push(`${datetime} 值符原宫应为${shouPalace}，实为${r.zhiFu.yuanGong}`);
  }

  // ② 值符宫 = 时干地盘宫（时干为甲则用旬首仪；落中五则寄坤二）
  const targetGan = timeGan === '甲' ? shouGan : timeGan;
  const wantGongRaw = ganPalace(targetGan);
  const wantGong = wantGongRaw === 5 ? 2 : wantGongRaw;
  if (Number(r.zhiFu.gong) !== wantGong) {
    bad.f2.push(`${datetime} 时干${timeGan}（取${targetGan}）在${wantGongRaw}宫，值符却落${r.zhiFu.gong}宫`);
  }

  // ③ 值使门 = 旬首宫地盘门
  const wantGate = Object.keys(GATE_ORIG).find((k) => GATE_ORIG[k] === shouPalace) || '';
  if (r.zhiShi.gate !== wantGate) {
    bad.f3.push(`${datetime} 旬首宫${shouPalace}的地盘门应为${wantGate}，值使实为${r.zhiShi.gate}`);
  }

  // ④ 值使宫：从旬首宫按时辰数走一步，阳顺阴逆；落在中五时寄坤二（中五无门）
  const k = ((BRANCHES.indexOf(timeBranch) - BRANCHES.indexOf(shouBranch)) % 12 + 12) % 12;
  const wantShi = r.dun === '阳遁' ? wrap9(shouPalace + k) : wrap9(shouPalace - k);
  const wantShiShown = wantShi === 5 ? 2 : wantShi;
  if (Number(r.zhiShi.gong) !== wantShiShown) {
    bad.f4.push(`${datetime} ${r.dun}旬首${shouBranch}→时支${timeBranch}走${k}步，值使应为${wantShiShown}宫，实为${r.zhiShi.gong}`);
  }
  if (wantShi === 5) {
    // 寄坤二：门必须真的落在二宫，而不是只在字段里写个 2
    const p2 = r.palaces.find((p) => Number(p.palace) === 2);
    if (!p2 || p2.gate !== r.zhiShi.gate) {
      bad.f4.push(`${datetime} 值使落中五应寄坤二，二宫门却是 ${p2 ? p2.gate : '无'}`);
    }
  }

  // ⑤ 天盘九星整体旋转 + 天盘干 = 原宫地盘干
  const offsets = new Set();
  for (const [gong, starRaw] of starAt) {
    const name = starName(starRaw);
    const from = ORIG[name];
    if (!from) continue;
    offsets.add(stepOf(from, gong));
    // 天盘干：该星原宫的地盘干（禽寄坤二，取 2 或 5）
    const source = name === '天芮' ? [2, 5] : [from];
    const okGan = source.some((g) => diPanOf.get(g) === tianGanAt.get(gong));
    if (!okGan) {
      bad.f6.push(`${datetime} ${gong}宫${starRaw}应带${source.map((g) => diPanOf.get(g)).join('/')}干，实带${tianGanAt.get(gong)}`);
    }
  }
  if (offsets.size !== 1) bad.f5.push(`${datetime} 天盘偏移不唯一：${[...offsets].join(',')}`);

  // ⑦ 中五：既不出星也不出门（中宫那条单独给 centerPalace）
  const five = r.palaces.find((p) => Number(p.palace) === 5);
  if (five) bad.f7.push(`${datetime} 九宫里不该出现 5 宫`);

  // ⑧ 八神：值符神必须落在值符宫
  const godAt = r.palaces.find((p) => Number(p.palace) === Number(r.zhiFu.gong));
  const fuGod = r.palaces.find((p) => p.god === '值符');
  if (!fuGod || Number(fuGod.palace) !== Number(r.zhiFu.gong)) {
    bad.f8.push(`${datetime} 八神「值符」应在${r.zhiFu.gong}宫，实为${fuGod ? fuGod.palace : '无'}${godAt ? '' : ''}`);
  }
}

ok('样本覆盖两种遁', sawYang >= 3 && sawYin >= 3, `阳遁 ${sawYang} / 阴遁 ${sawYin}`);
ok('① 值符星取自旬首宫地盘星', bad.f1.length === 0, bad.f1.slice(0, 3).join('；'));
ok('② 值符随时干落宫', bad.f2.length === 0, bad.f2.slice(0, 3).join('；'));
ok('③ 值使门取自旬首宫地盘门', bad.f3.length === 0, bad.f3.slice(0, 3).join('；'));
ok('④ 值使逐时辰走位（阳顺阴逆、九宫数序）', bad.f4.length === 0, bad.f4.slice(0, 3).join('；'));
ok('⑤ 天盘九星为整体旋转（洛书逆序偏移唯一）', bad.f5.length === 0, bad.f5.slice(0, 3).join('；'));
ok('⑥ 天盘干 = 该星原宫地盘干', bad.f6.length === 0, bad.f6.slice(0, 3).join('；'));
ok('⑦ 九宫不含中五宫（中五单列）', bad.f7.length === 0, bad.f7.slice(0, 3).join('；'));
ok('⑧ 八神「值符」落在值符宫', bad.f8.length === 0, bad.f8.slice(0, 3).join('；'));

// 单例手核：2026-12-09 10:00 阴遁七局，旬首甲辰壬在 3 宫
{
  const r = compute({ system: 'qimen', datetime: '2026-12-09T10:00' });
  eq('阴遁七局', r.ju.split(/[（(]/)[0].trim(), '阴遁七局');
  eq('旬首为甲辰壬', r.xunshou, '甲辰壬');
  eq('壬在三宫', (r.palaces.find((p) => p.diPan === '壬') || {}).palace, '3');
  eq('值符天冲（三宫地盘星）', r.zhiFu.star, '天冲');
  eq('时干乙在八宫 → 值符落八宫', r.zhiFu.gong, '8');
  eq('值使伤门（三宫地盘门）', r.zhiShi.gate, '伤门');
  eq('旬首辰→时支巳走一步，阴遁逆数 → 二宫', r.zhiShi.gong, '2');
  eq('八宫天盘干壬 = 天冲原宫（三宫）地盘壬', (r.palaces.find((p) => Number(p.palace) === 8) || {}).tianPan, '壬');
}
