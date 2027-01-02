// 《卜筮正宗》规矩层：只把能与卦面逐项核对的五类关系摆出来。
//
// 盯四件事：
//   ① 回头克按原文取用神立场：用神、原神遇之为阻力，忌神、仇神遇之为助力；回头生反看；
//   ② 卦回头克、世应俱空、动爻逢日合、用神入墓各有独立边界，不把入墓直接判凶；
//   ③ 用神不上卦时只报本爻关系，不冒充原神、忌神、仇神；
//   ④ 计算、解析、面板三处可见，且没有旧结果字段时不硬凑。
import fs from 'node:fs';
import vm from 'node:vm';
import { compute } from '../engine/index.js';
import { interpret } from '../engine/interpret.js';
import { bushiZhengzongRules } from '../engine/liuyao-bushizhengzong.js';
import { ok } from './_harness.mjs';

const cast = (lines, datetime, direction = 'career') => compute({ system: 'liuyao', lines, datetime, direction });
const sigOf = (r, label) => (r.bushizhengzong && r.bushizhengzong.signals || []).find((s) => s.label === label) || null;

// ── ① 回头克：用神本爻为阻力，仇神反为助力 ─────────────────────
const yongKe = cast([7, 6, 7, 7, 6, 6], '2024-02-10T08:00');
const yongKeSig = sigOf(yongKe, '回头克·第2爻');
ok('回头克·用神本爻命中', !!yongKeSig && yongKeSig.tone === 'caution', JSON.stringify(yongKeSig));
ok('回头克·用神本爻文案', yongKeSig && /用神本爻/.test(yongKeSig.text) && /对所求是阻力/.test(yongKeSig.text), yongKeSig && yongKeSig.text);
ok('回头克·原文定位到十八问答第二问', yongKeSig && yongKeSig.quoteId === 'bszz-huitou-ke' && /原神、用神遇回头克则凶/.test(yongKeSig.text));

const chouKe = cast([6, 8, 7, 9, 6, 6], '2025-06-01T12:00');
const chouKeSig = sigOf(chouKe, '回头克·第5爻');
ok('回头克·仇神反为助力', !!chouKeSig && chouKeSig.tone === 'support' && /这一爻是仇神/.test(chouKeSig.text) && /对所求是助力/.test(chouKeSig.text), chouKeSig && chouKeSig.text);
const xieKeSig = sigOf(chouKe, '回头克·第1爻');
ok('回头克·泄神只录不判', !!xieKeSig && xieKeSig.tone === 'info' && /这一爻是泄神/.test(xieKeSig.text) && /只报关系，不判吉凶/.test(xieKeSig.text), xieKeSig && xieKeSig.text);

// ── ② 回头生反看：用神得生为助力，仇神得生为阻力 ───────────────
const yongSheng = cast([9, 7, 8, 9, 8, 6], '2024-02-10T08:00');
const yongShengSig = sigOf(yongSheng, '回头生·第1爻');
ok('回头生·用神本爻为助力', !!yongShengSig && yongShengSig.tone === 'support' && /用神本爻/.test(yongShengSig.text) && /对所求是助力/.test(yongShengSig.text), yongShengSig && yongShengSig.text);
const zhengSheng = cast([7, 7, 9, 6, 6, 7], '2025-06-01T12:00');
const chouShengSig = sigOf(zhengSheng, '回头生·第4爻');
ok('回头生·仇神为阻力', !!chouShengSig && chouShengSig.tone === 'caution' && /这一爻是仇神/.test(chouShengSig.text) && /对所求是阻力/.test(chouShengSig.text), chouShengSig && chouShengSig.text);
const yuanShengSig = sigOf(zhengSheng, '回头生·第5爻');
ok('回头生·原神为助力', !!yuanShengSig && yuanShengSig.tone === 'support' && /这一爻是原神/.test(yuanShengSig.text) && /对所求是助力/.test(yuanShengSig.text), yuanShengSig && yuanShengSig.text);

// ── ③ 用神不上卦：不冒充四神，文案不重复 ───────────────────────
const hidden = cast([9, 8, 9, 8, 7, 9], '2026-03-15T10:00');
const hiddenSig = sigOf(hidden, '回头生·第6爻');
ok('用神不上卦只报本爻关系', !!hiddenSig && hiddenSig.tone === 'info' && /用神不上卦，不归四神/.test(hiddenSig.text), hiddenSig && hiddenSig.text);
ok('用神不上卦不写成未取用神', hiddenSig && !/未取用神/.test(hiddenSig.text) && !/只报关系，只报关系/.test(hiddenSig.text));

// ── ④ 其余四类各自命中 ───────────────────────────────────────
const guaKe = cast([7, 8, 7, 7, 7, 9], '2026-11-07T09:30');
const guaKeSig = sigOf(guaKe, '卦回头克');
ok('卦回头克命中', !!guaKeSig && guaKeSig.tone === 'caution' && /变宫克本宫/.test(guaKeSig.text) && guaKeSig.quoteId === 'bszz-huitou-ke', guaKeSig && guaKeSig.text);

const shiYing = cast([8, 6, 8, 8, 7, 7], '2026-11-07T09:30');
const shiYingSig = sigOf(shiYing, '世应俱空');
ok('世应俱空命中', !!shiYingSig && shiYingSig.tone === 'caution' && /世爻未、应爻未都落旬空/.test(shiYingSig.text) && /人无准实/.test(shiYingSig.text), shiYingSig && shiYingSig.text);
ok('世应俱空定位到黄金策', shiYingSig && shiYingSig.quoteId === 'lj-shikong');

const dongHe = sigOf(zhengSheng, '动爻逢日合·第5爻');
ok('动爻逢日合命中且看用神立场', !!dongHe && dongHe.tone === 'caution' && /第5爻子发动，与日辰丑六合/.test(dongHe.text) && /这一爻是原神，对所求是阻力/.test(dongHe.text), dongHe && dongHe.text);
ok('动爻逢日合定位到黄金策', dongHe && dongHe.quoteId === 'lj-donghe');
const dongHe2 = sigOf(zhengSheng, '动爻逢日合·第4爻');
ok('日合只查动爻', !dongHe2 && !(zhengSheng.bushizhengzong.signals || []).some((s) => s.kind === 'dong-he' && s.position !== 5));

const rumu = sigOf(yongSheng, '用神入墓·第4爻');
ok('用神化墓命中', !!rumu && rumu.tone === 'info' && /用神（4爻午火）墓在戌/.test(rumu.text) && /化出戌/.test(rumu.text) && /不直接当凶/.test(rumu.text), rumu && rumu.text);
ok('用神入墓定位到黄金策', rumu && rumu.quoteId === 'lj-rumu');
ok('入墓只按日辰月建化墓三处', !(yongSheng.bushizhengzong.signals || []).some((s) => s.kind === 'yong-rumu' && !/遇(日辰|月建|化出)/.test(s.text)));

// ── ⑤ 五类边界与说明 ─────────────────────────────────────────
const allKinds = new Set();
for (const r of [yongKe, chouKe, yongSheng, zhengSheng, hidden, guaKe, shiYing]) {
  for (const s of r.bushizhengzong.signals) allKinds.add(s.kind);
}
ok('五类信号均能出现', ['yao-huitou', 'gua-huitou', 'shi-ying-kong', 'dong-he', 'yong-rumu'].every((k) => allKinds.has(k)), [...allKinds].join(','));
ok('说明写明只取五项、不改旺衰', /只核对回头生克、卦回头克、世应俱空、动爻逢日合、用神入墓五项/.test(yongKe.bushizhengzong.note) && /不改旺衰、不折分数、不换算日期/.test(yongKe.bushizhengzong.note));
const empty = bushiZhengzongRules({}, null);
ok('空结果不硬造反例', Array.isArray(empty.signals) && empty.signals.length === 0);
const noUseGod = bushiZhengzongRules(yongKe, null, {});
const noRole = noUseGod.signals.find((s) => s.kind === 'yao-huitou');
ok('缺用神时仍只报关系', !!noRole && /未指明所问/.test(noRole.text) && noRole.tone === 'info', noRole && noRole.text);

// ── ⑥ 解析与面板可见，旧结果不硬凑 ───────────────────────────
const it = interpret(yongKe, { direction: 'career' });
const sec = (it.sections || []).find((x) => x.key === 'bushizhengzong');
ok('解析有卜筮正宗段', !!sec && sec.label === '卜筮正宗规矩', sec && sec.label);
ok('解析列出阻力与只录两种口吻', /【阻力】第2爻官鬼丑土发动/.test(sec.text) && /【只录】用神（2爻丑土）墓在辰/.test(sec.text), sec.text.slice(0, 120));
ok('解析写明不折分不换算日期', /不改旺衰、不折分数、不换算日期/.test(sec.text));

const sandbox = { window: {}, console };
vm.runInNewContext(fs.readFileSync(new URL('../src/panel-kit.js', import.meta.url), 'utf8'), sandbox, { filename: 'panel-kit.js' });
const html = sandbox.window.__PP.liuyaoHTML(yongKe);
ok('面板显示正宗标签行', html.includes('正宗') && html.includes('回头克·第2爻') && html.includes('用神入墓·第2爻'));
ok('面板 chip 带全文提示', html.includes('这一爻是用神本爻，对所求是阻力'));

const old = JSON.parse(JSON.stringify(yongKe));
delete old.bushizhengzong;
ok('旧结果解析不出正宗段', !(interpret(old, { direction: 'career' }).sections || []).some((x) => x.key === 'bushizhengzong'));
ok('旧结果面板不报错也不出正宗标签', !sandbox.window.__PP.liuyaoHTML(old).includes('回头克·第2爻'));
