// 速查类五体系（黄历 / 择日 / 称骨 / 小六壬 / 星座）+ 夏令时校正的契约断言。
// 这些体系都是纯本地确定性计算：同一输入必须同结果，且口径要写在输出里。
import fs from 'node:fs';
import { compute } from '../engine/index.js';
import { ok } from './_harness.mjs';

const ROOT = new URL('../', import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, ROOT), 'utf8');

// ── ① 黄历：干支 / 建除 / 冲煞 / 农历 ─────────────────────────
{
  const a = compute({ system: 'almanac', datetime: '2026-10-27' });
  ok('黄历：日柱甲戌', a.ganzhi.day === '甲戌', a.ganzhi.day);
  ok('黄历：月柱戊戌', a.ganzhi.month === '戊戌', a.ganzhi.month);
  ok('黄历：年柱丙午（立春界）', a.ganzhi.year === '丙午', a.ganzhi.year);
  ok('黄历：农历九月十八', a.lunar.month === 9 && a.lunar.day === 18, `${a.lunar.month}/${a.lunar.day}`);
  ok('黄历：建除为建日', a.zhiXing === '建', a.zhiXing);
  ok('黄历：冲煞为冲龙', a.chong.shengXiao === '龙' && /冲龙/.test(a.chong.text), a.chong.text);
  ok('黄历：宜忌都是数组且非空', Array.isArray(a.yi) && a.yi.length > 0 && Array.isArray(a.ji) && a.ji.length > 0);
  // 2026-12-30：引擎端接了 almanac-full 增强层，口径由「未收录」改成「已收录」；
  // 浏览器分块仍是简表（「未收录」那一版由 chunks.test 的分块路径守着）。
  ok('黄历：引擎端口径写明已收录且仍是简表口径', /已收录/.test(a.meta.scope) && /简表/.test(a.meta.scope), a.meta.scope);
  ok('黄历：增强字段齐全（吉神宜趋 / 凶神宜忌 / 彭祖百忌）',
    Array.isArray(a.jiShen) && a.jiShen.length > 0
    && Array.isArray(a.xiongSha) && a.xiongSha.length > 0
    && Array.isArray(a.pengZu) && a.pengZu.length === 2,
    `${(a.jiShen || []).length}/${(a.xiongSha || []).length}/${(a.pengZu || []).length}`);
  ok('黄历：来源里列明 lunar-javascript 与节假日数据',
    (a.sources || []).some((s) => /lunar-javascript/.test(s)),
    (a.sources || []).slice(-2).join(' | '));
  ok('黄历：简报里带吉神与彭祖这两行',
    /吉神宜趋/.test(a.summary) && /彭祖百忌/.test(a.summary),
    a.summary.split('\n').filter((l) => /吉神宜趋|彭祖百忌/.test(l)).join(' / '));
  // 节假日与民俗节日：取已公布年份的固定日，不做区间断言
  const nationalDay = compute({ system: 'almanac', datetime: '2026-10-01' });
  ok('黄历：国庆当天认出法定节假日与调休天数',
    nationalDay.holiday && nationalDay.holiday.label === '国庆节'
    && nationalDay.holiday.status === '休' && nationalDay.holiday.totalDays === 7,
    nationalDay.holiday && `${nationalDay.holiday.label}/${nationalDay.holiday.status}/${nationalDay.holiday.totalDays}天`);
  const springFest = compute({ system: 'almanac', datetime: '2026-02-17' });
  ok('黄历：春节当天带民俗节日与习俗',
    Array.isArray(springFest.festivals) && springFest.festivals.some((f) => f.name === '春节' && f.custom.length > 6),
    springFest.festivals && springFest.festivals.map((f) => f.name).join(','));
  const again = compute({ system: 'almanac', datetime: '2026-10-27' });
  ok('黄历：同日同卦（确定性）', again.dailyHexagram.name === a.dailyHexagram.name, a.dailyHexagram.name);
  const lichun = compute({ system: 'almanac', datetime: '2024-02-10' }); // 春节，已过立春
  ok('黄历：春节当天年柱甲辰', lichun.ganzhi.year === '甲辰', lichun.ganzhi.year);
  // 立春当日 16:27 交节：通书本子按「日」记，当天即作甲辰年丙寅月，不因未到 16:27 而留在癸卯年。
  const before = compute({ system: 'almanac', datetime: '2024-02-04' });
  ok('黄历：立春当日即换年柱甲辰、月柱丙寅（按日口径）',
    before.ganzhi.year === '甲辰' && before.ganzhi.month === '丙寅', `${before.ganzhi.year}年${before.ganzhi.month}月`);
  ok('黄历：立春当日建除/值神已按寅月（成日·司命）',
    before.zhiXing === '成' && before.dayGod.name === '司命', `${before.zhiXing}/${before.dayGod.name}`);
  // 交节落在午后的另一例：2020 立春 17:03。旧实现拿当日正午比时刻，这天整日仍算丁丑月、建日、朱雀。
  const noonEdge = compute({ system: 'almanac', datetime: '2020-02-04' });
  ok('黄历：交节在午后的日子也算新节（2020 立春 17:03 → 戊寅月·闭日·明堂）',
    noonEdge.ganzhi.month === '戊寅' && noonEdge.zhiXing === '闭' && noonEdge.dayGod.name === '明堂',
    `${noonEdge.ganzhi.month}/${noonEdge.zhiXing}/${noonEdge.dayGod.name}`);
  ok('黄历：交节当日的「下一个节气」不再是自己',
    noonEdge.jieQi.next && noonEdge.jieQi.next.name !== '立春', noonEdge.jieQi.next && noonEdge.jieQi.next.name);
  const after = compute({ system: 'almanac', datetime: '2024-02-05' });
  ok('黄历：立春次日年柱仍是甲辰', after.ganzhi.year === '甲辰', after.ganzhi.year);
}

// ── ② 择日：事项适配 + 冲属相排除 ────────────────────────────
{
  const z = compute({ system: 'zeri', task: '开业', startDate: '2026-10-27', days: 7 });
  ok('择日：推荐日含 10-29（宜开市）', z.best.includes('2026-10-29'), z.best.join(','));
  ok('择日：必回逐日列表', Array.isArray(z.days) && z.days.length === 7, String(z.days.length));
  ok('择日：回避项带理由', z.avoid.length > 0 && /\d{4}-\d{2}-\d{2}（/.test(z.avoid[0]), z.avoid[0]);
  ok('择日：口径写明排序引导而非结论', /排序引导/.test(z.meta.scope), z.meta.scope);

  // 丙子日冲马：给了属相马，该日必须被排除，且不进推荐/可用
  const withChong = compute({ system: 'zeri', task: '开业', startDate: '2026-10-27', days: 7, shengXiao: '马' });
  const chongDay = withChong.days.find((d) => d.chong === '马');
  ok('择日：冲属相日被排除', !!chongDay && chongDay.excluded === true, chongDay ? chongDay.date : '无');
  ok('择日：排除日不进推荐/可用', !withChong.best.includes(chongDay.date) && !withChong.usable.includes(chongDay.date));
  ok('择日：排除计数与列表一致', withChong.excludedCount === withChong.days.filter((d) => d.excluded).length, String(withChong.excludedCount));

  let threw = '';
  try { compute({ system: 'zeri', task: '开业' }); } catch (e) { threw = e.message; }
  ok('择日：缺起算日必须报错而不是静默取今天', /startDate/.test(threw), threw);
  let badTask = '';
  try { compute({ system: 'zeri', task: '考试', startDate: '2026-10-27' }); } catch (e) { badTask = e.message; }
  ok('择日：不支持的事项列出可选清单', /不支持的事项/.test(badTask) && /开业/.test(badTask), badTask);
}

// ── ③ 称骨：表值 + 四项之和 ─────────────────────────────────
{
  const c = compute({ system: 'chenggu', datetime: '1990-08-15', hour: 10 });
  ok('称骨：1990-08-15 巳时 = 五两六钱', c.total.qian === 56 && c.total.label === '五两六钱', c.total.label);
  const sum = c.weights.year.qian + c.weights.month.qian + c.weights.day.qian + c.weights.hour.qian;
  ok('称骨：合计等于四项相加', sum === c.total.qian, `${sum} vs ${c.total.qian}`);
  ok('称骨：庚午年九钱', c.weights.year.label === '庚午年 九钱', c.weights.year.label);
  ok('称骨：批语标明白话自撰', /白话自撰/.test(c.sources.join('')), c.sources.join(''));
  ok('称骨：总重落在 2.1–7.2 两的通行区间', c.total.qian >= 21 && c.total.qian <= 72, String(c.total.qian));

  let threw = '';
  try { compute({ system: 'chenggu', datetime: '1990-08-15' }); } catch (e) { threw = e.message; }
  ok('称骨：缺时辰必须报错', /时辰/.test(threw), threw);

  // 六十甲子年表逐项落在合法区间：用 1924–1983 全量扫一遍
  for (let y = 1924; y <= 1983; y++) {
    const r = compute({ system: 'chenggu', datetime: `${y}-06-15`, hour: 12 });
    if (!(r.weights.year.qian >= 5 && r.weights.year.qian <= 19)) {
      ok(`称骨：${y} 年骨重越界`, false, String(r.weights.year.qian));
      break;
    }
    if (y === 1983) ok('称骨：六十年骨重全部在 5 钱–1 两 9 钱之间', true);
  }
}

// ── ④ 小六壬：三宫递推 + 报数模式 ────────────────────────────
{
  const PAL = ['大安', '留连', '速喜', '赤口', '小吉', '空亡'];
  const pick = (n) => PAL[(((n - 1) % 6) + 6) % 6];
  const x = compute({ system: 'xiaoliuren', date: '2026-10-27', hour: 10 });
  ok('小六壬：时间起课三步落宫', x.steps.length === 3 && x.steps.every((s) => PAL.includes(s)), x.steps.join('→'));
  const [m, d, h] = [9, 18, 6]; // 农历九月十八 巳时
  const e1 = pick(m);
  const e2 = pick(PAL.indexOf(e1) + 1 + d - 1);
  const e3 = pick(PAL.indexOf(e2) + 1 + h - 1);
  ok('小六壬：与独立重算一致', e1 === x.steps[0] && e2 === x.steps[1] && e3 === x.steps[2], `${e1}→${e2}→${e3}`);
  ok('小六壬：落宫为第三宫', x.result.palace === x.steps[2], x.result.palace);
  ok('小六壬：断语带吉凶', /^[吉凶]$/.test(x.result.luck), x.result.luck);

  const n = compute({ system: 'xiaoliuren', mode: 'number', num1: 7, num2: 13, num3: 5 });
  ok('小六壬：报数 7/13/5 落小吉', n.result.palace === '小吉', n.result.palace);
  let threw = '';
  try { compute({ system: 'xiaoliuren', date: '2026-10-27' }); } catch (e) { threw = e.message; }
  ok('小六壬：时间起课缺时辰必须报错', /时辰/.test(threw), threw);
  let bad = '';
  try { compute({ system: 'xiaoliuren', mode: 'number', num1: 0, num2: 3, num3: 5 }); } catch (e) { bad = e.message; }
  ok('小六壬：报数越界必须报错', /1–99/.test(bad), bad);
}

// ── ⑤ 星座：区间边界 ────────────────────────────────────────
{
  const cases = [
    ['2026-03-21', '白羊座'], ['2026-03-20', '双鱼座'],
    ['2026-08-15', '狮子座'], ['2026-08-22', '狮子座'], ['2026-08-23', '处女座'],
    ['2026-10-27', '天蝎座'], ['2026-12-22', '摩羯座'], ['2026-01-01', '摩羯座'],
  ];
  for (const [dt, sign] of cases) {
    const r = compute({ system: 'star', datetime: dt });
    ok(`星座：${dt} = ${sign}`, r.sign.name === sign, r.sign.name);
  }
  const a = compute({ system: 'star', datetime: '2026-10-27' });
  const b = compute({ system: 'star', datetime: '2026-10-27' });
  ok('星座：同日同结果', a.daily.luckyNumber === b.daily.luckyNumber
    && a.daily.dims.map((d) => d.stars).join() === b.daily.dims.map((d) => d.stars).join());
  // 0.90.2 卡上只留星级；0.90.9+ 按用户口径开放「每日运势分层」：每维带一句话白话话术，
  // 并加吉时与周运。星级字段保留，话术由星级派生（确定性，同日同盘同话术）。
  ok('星座：每维带白话话术', a.daily.dims.length === 4 && a.daily.dims.every((d) => typeof d.text === 'string' && d.text.length > 4),
    JSON.stringify(a.daily.dims));
  ok('星座：带吉时与周运', Array.isArray(a.daily.luckyHours) && a.daily.luckyHours.length > 0
    && a.daily.week && typeof a.daily.week.level === 'string', JSON.stringify({ luckyHours: a.daily.luckyHours, week: a.daily.week }));
  ok('星座：话术随盘走且确定（同日同话术）', a.daily.dims.every((d) => d.text === compute({ system: 'star', datetime: '2026-10-27' }).daily.dims.find((x) => x.name === d.name).text));
  ok('星座：四项基调各 1–5 星', a.daily.dims.length === 4 && a.daily.dims.every((d) => d.stars >= 1 && d.stars <= 5));
  ok('星座：写明娱乐向', /娱乐/.test(a.disclaimer), a.disclaimer);
}

// ── ⑦ 夏令时：1986–1991 自动校正 ─────────────────────────────
{
  const on = compute({ system: 'bazi', datetime: '1988-07-01T00:30', gender: 'female', lateZi: false, trueSolar: false });
  const off = compute({ system: 'bazi', datetime: '1988-07-01T00:30', gender: 'female', lateZi: false, trueSolar: false, dst: false });
  ok('夏令时：1988-07-01 00:30 默认校正为 06-30 23:30', /06-30 23:30/.test(on.solarTime.civilText), on.solarTime.civilText);
  ok('夏令时：校正后日柱不同', on.pillars.day.ganzhi !== off.pillars.day.ganzhi, `${on.pillars.day.ganzhi} vs ${off.pillars.day.ganzhi}`);
  ok('夏令时：结果里记下校正说明', /夏令时/.test(on.solarTime.note), on.solarTime.note);
  ok('夏令时：dst:false 不校正', off.input.dst.applied === false);
  const zw = compute({ system: 'ziwei', datetime: '1988-07-01T00:30', gender: 'female', trueSolar: false });
  ok('夏令时：紫微同样校正并留痕', zw.input.dst.applied === true && /夏令时/.test(zw.solarTime.note));
}

// ── ⑧ 工具 schema 暴露新体系 ─────────────────────────────────
{
  const host = read('index.js');
  for (const s of ['almanac', 'zeri', 'chenggu', 'xiaoliuren', 'star']) {
    ok(`宿主 schema 暴露 ${s}`, new RegExp(`'${s}'`).test(host));
  }
  ok('宿主 schema 暴露 dst 开关', /dst: \{/.test(host) || /name: 'dst'/.test(host) || /dst: \{/.test(read('index.js')));
  ok('宿主为日期类体系补今天', /DATE_ONLY/.test(host));
  ok('宿主为择日补起算日', /zeri' && !next\.startDate/.test(host));
}
