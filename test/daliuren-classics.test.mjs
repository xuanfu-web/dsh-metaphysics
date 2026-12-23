// 大六壬：天将定位修正 + 《黄帝金匮玉衡经》经占字段。
import { buildDaliuren, ZHI } from '../engine/daliuren.js';
import {
  analyzeDaliurenClassics, monthBranchOf, seasonOfMonth, qiOfElement,
} from '../engine/daliuren-classics.js';
import { plainSummary } from '../engine/plain-summary.js';

let pass = 0;
let fail = 0;
const eq = (a, b, name) => {
  if (a === b) { pass++; console.log(`PASS  ${name}`); return; }
  fail++; console.log(`FAIL  ${name}  -> 期望 ${JSON.stringify(b)}，实际 ${JSON.stringify(a)}`);
};
const ok = (cond, name, extra = '') => {
  if (cond) { pass++; console.log(`PASS  ${name}`); return; }
  fail++; console.log(`FAIL  ${name}${extra ? `  -> ${extra}` : ''}`);
};

// —— 天将：贵人乘天盘神，临地盘宫起将，顺逆看所临地盘 ——
const r = buildDaliuren({ year: 2026, month: 12, day: 23, hour: 13, minute: 0 });
eq(r.dayGanZhi, '辛未', '盘例日柱辛未');
eq(r.hourZhi, '未', '盘例未时');
eq(r.jieqi.name, '冬至', '盘例节气冬至');
eq(r.guiren.zhi, '午', '辛日昼贵所乘天盘神为午');
eq(r.guiren.lin, '子', '天盘午临地盘子');
eq(r.pan.find((p) => p.tian === '午').di, '子', '天盘午落在地盘子宫');
eq(r.pan.find((p) => p.tian === '午').jiangFull, '贵人', '贵人随天盘午而乘，不落在地盘午宫');
eq(r.pan.find((p) => p.di === '子').jiangFull, '贵人', '地盘子宫乘贵人');
eq(r.pan.find((p) => p.di === '午').jiangFull, '天空', '地盘午宫乘风后一位天空');
eq(r.guiren.reverse, false, '贵人临子（亥至辰）顺行');

let badGui = 0; let badJiang = 0; let reverseSeen = 0; let forwardSeen = 0;
for (let i = 0; i < 90; i++) {
  const d = new Date(Date.UTC(2026, 0, 1 + i));
  for (const h of [1, 9, 17]) {
    const c = buildDaliuren({ year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate(), hour: h, minute: 30 });
    const p = c.pan.find((x) => x.tian === c.guiren.zhi);
    if (!p || p.di !== c.guiren.lin || p.jiang !== '贵') badGui++;
    if (c.guiren.reverse !== ['巳', '午', '未', '申', '酉', '戌'].includes(c.guiren.lin)) badGui++;
    if (c.guiren.reverse) reverseSeen++; else forwardSeen++;
    for (const k of ['chu', 'zhong', 'mo']) {
      const t = c.sanChuan[k];
      if (c.pan.find((x) => x.tian === t.zhi).jiang !== t.jiang || c.pan.find((x) => x.tian === t.zhi).jiang !== c.pan.find((x) => x.di === t.lin).jiang) badJiang++;
    }
    for (const k of c.siKe) {
      // 天盘神所乘之将，和三传同用「天盘支 → 所临地盘宫 → 天将」的查法。
      const truth = c.pan.find((x) => x.tian === k.shang).jiang;
      if (truth !== k.jiang) badJiang++;
    }
  }
}
eq(badGui, 0, '270 盘：贵人所乘神、临宫、顺逆定向全部自洽');
eq(badJiang, 0, '270 盘：四课上神与三传天将与天地盘映射一致');
ok(reverseSeen > 0 && forwardSeen > 0, '抽样同时覆盖贵人顺行与逆行', `顺 ${forwardSeen} / 逆 ${reverseSeen}`);

// —— 倒映查表：未知输入不致抛错 ——
eq(analyzeDaliurenClassics({}), null, '空盘不出经占');
ok(analyzeDaliurenClassics({ sanChuan: { chu: { zhi: '甲' } } }) === null, '非地支不硬解');
eq(monthBranchOf('未知'), null, '未知节气不收月建');

// —— 四时旺相休囚死：节气月建与四季土旺 ——
eq(monthBranchOf('立春'), '寅', '立春入寅月');
eq(monthBranchOf('春分'), '卯', '春分仍在卯月');
eq(monthBranchOf('冬至'), '子', '冬至仍在子月');
eq(monthBranchOf('大寒'), '丑', '大寒仍在丑月');
eq(seasonOfMonth('寅').seasonKey, '春', '寅月为春');
eq(seasonOfMonth('寅').table.旺, '木', '春木旺');
eq(seasonOfMonth('寅').table.相, '火', '春火相');
eq(seasonOfMonth('寅').table.休, '水', '春水休');
eq(seasonOfMonth('寅').table.囚, '金', '春金囚');
eq(seasonOfMonth('寅').table.死, '土', '春土死');
eq(seasonOfMonth('辰').seasonKey, '四季', '辰月按四季土旺');
eq(seasonOfMonth('辰').table.旺, '土', '四季土旺');
eq(seasonOfMonth('未').table.相, '金', '四季金相');
eq(seasonOfMonth('戌').table.休, '火', '四季火休');
eq(seasonOfMonth('丑').table.囚, '木', '四季木囚');
eq(seasonOfMonth('丑').table.死, '水', '四季水死');
eq(seasonOfMonth('午').table.旺, '火', '夏火旺');
eq(seasonOfMonth('酉').table.旺, '金', '秋金旺');
eq(seasonOfMonth('子').table.旺, '水', '冬水旺');
eq(qiOfElement('火', { 旺: '木', 相: '火', 休: '水', 囚: '金', 死: '土' }), '相', '五行取气有逆查');
for (const m of ['寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥', '子', '丑']) {
  const t = seasonOfMonth(m).table;
  ok(['木', '火', '土', '金', '水'].every((e) => ['旺', '相', '休', '囚', '死'].some((k) => t[k] === e)), `${m}月五行各有一气`);
}

// —— 经占：用神气机、发用取象、喜忌期 ——
const c = r.classics;
ok(Boolean(c), '排盘自带 classics');
eq(c.source, '《黄帝金匮玉衡经》', '经占标出处');
eq(c.yong.zhi, '巳', '盘例初传巳');
eq(c.yong.element, '火', '初传巳属火');
eq(c.qi.monthZhi, '子', '冬至盘月建子');
eq(c.qi.seasonKey, '冬', '子月属冬');
eq(c.qi.level, '死', '冬月火为死气');
eq(c.qi.label, '子月属冬月 · 初传火为死气', '气机标签');
eq(c.imagery.clause, '得火，忧口舌', '火用取口舌');
eq(c.timing.joy.element, '土', '火生土为喜期');
eq(c.timing.joy.stems, '戊己', '喜期用戊己');
eq(c.timing.foe.element, '水', '水克火为凶期');
eq(c.timing.foe.stems, '壬癸', '凶期用壬癸');
eq(c.timing.branches, undefined, '期干与期支分列，不混字段');
ok(c.signals.some((s) => s.id === 'yong-yin-yang' && s.name === '用起阴辰'), '巳为阴支，出用起阴辰');

// —— 顺逆：重审逆取、元首顺取、比用／涉害仍以实际取用之课为准 ——
const xia = buildDaliuren({ year: 2026, month: 1, day: 1, hour: 17, minute: 30 });
eq(xia.dayGanZhi, '乙亥', '逆取盘例乙亥日');
eq(xia.geJu.detail, '重审', '乙亥酉时重审');
eq(xia.classics.relation.kind, '下贼上', '重审对应下贼上');
eq(xia.classics.relation.order, '逆', '下贼上为逆');
ok(xia.classics.relation.text.includes('四课') && xia.classics.relation.text.includes('卯') && xia.classics.relation.text.includes('未'), '逆取说明指到实课');
eq(xia.sanChuan.chu.zhi, '未', '乙亥酉时四课下贼上，取上神未为初传');
eq(xia.pan.find((p) => p.tian === '未').jiangFull, xia.sanChuan.chu.jiangFull, '初传未的天将与天地盘一致');

const she = buildDaliuren({ year: 2026, month: 1, day: 1, hour: 9, minute: 30 });
eq(she.geJu.name, '涉害', '乙亥巳时涉害');
eq(she.classics.relation.kind, '上克下', '涉害本例从上克下取用');
eq(she.classics.relation.order, '顺', '上克下为顺');
ok(she.classics.relation.text.includes('上神卯') || she.classics.relation.text.includes('下神未'), '顺取说明指到未卯课');

// —— 玉衡章两条机括：三言比、时克日／时用俱克日 ——
const san = buildDaliuren({ year: 2024, month: 1, day: 1, hour: 9, minute: 30 });
eq(san.dayGanZhi, '甲子', '三言比例：甲子日');
eq(`${san.sanChuan.chu.zhi}${san.sanChuan.zhong.zhi}${san.sanChuan.mo.zhi}`, '戌午寅', '三传戌午寅同属火局');
ok(san.classics.signals.some((s) => s.id === 'san-yan-bi' && s.name === '三言比'), '三传成三合类局出三言比');
const one = buildDaliuren({ year: 2026, month: 12, day: 23, hour: 13, minute: 0 });
ok(!one.classics.signals.some((s) => s.id === 'san-yan-bi'), '三传巳亥巳不误报三言比');
const shi = buildDaliuren({ year: 2024, month: 1, day: 1, hour: 17, minute: 30 });
eq(shi.dayGanZhi, '甲子', '时克日例：甲子日');
eq(shi.hourZhi, '酉', '时克日例：酉时');
ok(shi.classics.signals.some((s) => s.id === 'shi-ke-ri' && s.name === '时克日'), '酉金克甲木，只出时克日');
ok(!shi.classics.signals.some((s) => s.id === 'shi-yong-ke-ri'), '初传辰土未同克甲木，不升级为时用俱克日');
const both = buildDaliuren({ year: 2023, month: 1, day: 1, hour: 5, minute: 30 });
eq(both.dayGanZhi, '己未', '时用俱克例：己未日');
eq(both.hourZhi, '卯', '时用俱克例：卯时');
eq(both.sanChuan.chu.zhi, '卯', '时用俱克例：初传卯');
ok(both.classics.signals.some((s) => s.id === 'shi-yong-ke-ri' && s.name === '时用俱克日'), '卯木克己土且初传同克，升级为时用俱克日');
const normal = buildDaliuren({ year: 2026, month: 1, day: 1, hour: 1, minute: 30 });
ok(!normal.classics.signals.some((s) => s.id === 'shi-ke-ri' || s.id === 'shi-yong-ke-ri'), '时支不克日干不误报');
ok(normal.classics.signals.some((s) => s.id === 'yong-yin-yang' && s.name === '用起阳辰'), '阳支初传出用起阳辰');
const spoken = plainSummary(r);
const classicSection = spoken && spoken.sections.find((x) => x.h.includes('金匮玉衡经'));
ok(Boolean(classicSection), '纯文本摘要也带出经占一层');
ok(Boolean(classicSection) && classicSection.t.includes('初传巳火为用') && classicSection.t.includes('死气')
  && classicSection.t.includes('喜期取戊己') && classicSection.t.includes('凶期避壬癸'), '摘要把气机、喜忌期转成可读文字');
ok(Boolean(classicSection) && classicSection.t.includes('用起阳辰') === false, '巳为阴支时摘要不夹带阳辰信号');
ok(spoken && spoken.caveat.includes('十干取象') && spoken.caveat.includes('不是公历日期'), '摘要标明经占日期是十干取象');

console.log(`\n${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
