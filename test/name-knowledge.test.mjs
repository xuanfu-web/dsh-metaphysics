// 起名知识增强：数据表、生肖判定、七维评分、候选排序与卡片展示的回归。
// 这里锁住已经踩过的坑：生肖五行把用户指定字读丢、虎年「辰」既宜又忌、
// 中性看却被标「需留意」、未算维度被从七维数组里悄悄删掉、生成备注与固定字不符。
import fs from 'node:fs';
import vm from 'node:vm';
import { compute } from '../engine/index.js';
import { CHAR_LIB, assessName, generateNames, normalizeStyle, classicsForName, sancaiSections } from '../engine/name.js';
import { EXTRA_READING } from '../engine/name-extra.js';
import {
  ZODIAC_PROFILES, ZODIAC_BY_BRANCH, NAME_STYLES, NAME_PACKS, STYLE_LABEL,
  CHAR_IMAGERY, SHULI_81_DETAIL, NAME_CLASSICS, componentsOf,
} from '../engine/name-knowledge.js';
import { ok, eq } from './_harness.mjs';

const sandbox = { window: {}, console };
vm.runInNewContext(fs.readFileSync(new URL('../src/panel-kit.js', import.meta.url), 'utf8'), sandbox, { filename: 'panel-kit.js' });
const PP = sandbox.window.__PP;
const ELS = ['木', '火', '土', '金', '水'];
const LIB = new Set(CHAR_LIB.map((c) => c[0]));
const EL = new Map(CHAR_LIB.map((c) => [c[0], { el: c[1], g: c[3] }]));
const list = (x) => [...x];

// ── 一、知识表：条数、形状、宜忌互斥 ─────────────────────────────
eq('十二生肖各一份档案', ZODIAC_PROFILES.length, 12);
eq('生肖名不重复', new Set(ZODIAC_PROFILES.map((z) => z.name)).size, 12);
eq('十二地支各一份档案', Object.keys(ZODIAC_BY_BRANCH).length, 12);
eq('午位取马', ZODIAC_BY_BRANCH['午'] && ZODIAC_BY_BRANCH['午'].name, '马');
ok('生肖档案字段齐全', ZODIAC_PROFILES.every((z) => z.name && z.branch && ELS.includes(z.element) && z.traits.length >= 8 && z.advice.length >= 10));
ok('生肖五行宜忌都非空且取值合法', ZODIAC_PROFILES.every((z) => z.favorElements.length && z.avoidElements.length
  && [...z.favorElements, ...z.avoidElements].every((x) => ELS.includes(x))));
ok('生肖五行宜忌两列不交叉', ZODIAC_PROFILES.every((z) => z.favorElements.every((x) => !z.avoidElements.includes(x))), ZODIAC_PROFILES.map((z) => z.favorElements.filter((x) => z.avoidElements.includes(x))).flat());
ok('生肖偏旁宜忌各自不重复', ZODIAC_PROFILES.every((z) => new Set(z.favorComponents).size === z.favorComponents.length && new Set(z.avoidComponents).size === z.avoidComponents.length));
ok('生肖偏旁宜忌两列不交叉（虎年辰土）', ZODIAC_PROFILES.every((z) => z.favorComponents.every((x) => !z.avoidComponents.includes(x))), ZODIAC_PROFILES.flatMap((z) => z.favorComponents.filter((x) => z.avoidComponents.includes(x)).map((x) => `${z.name}:${x}`)));
ok('偏旁查询对未收字给空数组而不是猜', componentsOf('龘').length === 0 && Array.isArray(componentsOf('宸')) && componentsOf('宸').includes('辰'));

eq('四型风格', Object.keys(NAME_STYLES).join(','), 'modern,gentle,grand,poetic');
eq('四型中文名', Object.values(STYLE_LABEL).join('、'), '现代型、温润型、大气型、诗意型');
ok('每型男女各有 16 个样例，双字且不重复', ['modern', 'gentle', 'grand', 'poetic'].every((k) => ['male', 'female'].every((g) => {
  const arr = NAME_PACKS[k] && NAME_PACKS[k][g];
  return Array.isArray(arr) && arr.length === 16 && new Set(arr).size === 16 && arr.every((n) => [...n].length === 2);
})));
ok('样例名字用字全部在字库内', Object.values(NAME_PACKS).every((byGender) => Object.values(byGender).every((arr) => arr.every((n) => [...n].every((ch) => LIB.has(ch))))));
ok('男名样例不含女用字标记，女名样例不含男用字标记', Object.values(NAME_PACKS).every((byGender) => byGender.male.every((n) => [...n].every((ch) => ['m', 'n'].includes(EL.get(ch).g))) && byGender.female.every((n) => [...n].every((ch) => ['f', 'n'].includes(EL.get(ch).g)))));
ok('同一风格的男女样例不重名', Object.values(NAME_PACKS).every((byGender) => byGender.male.every((n) => !byGender.female.includes(n))));

eq('意象条目 111 条', Object.keys(CHAR_IMAGERY).length, 111);
ok('意象均为单字、非空释义，111 字全部在主字库', Object.entries(CHAR_IMAGERY).filter(([ch]) => LIB.has(ch)).length === 111 && Object.entries(CHAR_IMAGERY).every(([ch, text]) => [...ch].length === 1 && text.length >= 2));
eq('补收捷：五行金，捷字有读音与康熙笔画', [EL.get('捷').el, ...EXTRA_READING.find((x) => x[0] === '捷').slice(1)], ['金', 'jie', 2, 12]);

eq('81 数理简释按 1–81 编号', SHULI_81_DETAIL.length, 82);
ok('第 0 位留空，81 条简释都非空', SHULI_81_DETAIL[0] === '' && SHULI_81_DETAIL.slice(1).every((x) => typeof x === 'string' && x.length >= 16));
eq('典籍名句 262 条且无逐字重复', [NAME_CLASSICS.length, new Set(NAME_CLASSICS.map((q) => q.text)).size], [262, 262]);
ok('名句都有原句、书名与出处类型', NAME_CLASSICS.every((q) => q.text && q.text.length >= 5 && q.book && typeof q.author === 'string' && q.kind));

// ── 二、生肖评估：五行、偏旁、用户指定字、中性基准 ───────────────
const HORSE = { year: 1990, month: 8, day: 15, hour: 10, gender: 'male' };
const GOOD = assessName({ surname: '李', givenName: '浩然', ...HORSE });
eq('庚午年取生肖马', GOOD.zodiac.name, '马');
eq('马年浩然评分 88', GOOD.zodiac.score, 88);
eq('88 分属较合', GOOD.zodiac.level, '较合');
ok('正面命中五行火与偏旁氵', GOOD.zodiac.matches.elements.favor.includes('火') && GOOD.zodiac.matches.components.favor.includes('氵'), GOOD.zodiac.matches);
ok('浩然五行匹配落到各自分类且不相交', GOOD.zodiac.matches.elements.favor.every((e) => GOOD.zodiac.favorElements.includes(e)) && GOOD.zodiac.matches.elements.avoid.every((e) => GOOD.zodiac.avoidElements.includes(e)) && GOOD.zodiac.matches.elements.favor.every((e) => !GOOD.zodiac.matches.elements.avoid.includes(e)));

const TIGER = assessName({ surname: '李', givenName: '宸', year: 1998, month: 8, day: 15, hour: 10, gender: 'male' });
eq('戊寅年取生肖虎', TIGER.zodiac.name, '虎');
ok('虎年宸只命中辰土忌用，不再同时算宜用', TIGER.zodiac.matches.components.avoid.includes('辰') && !TIGER.zodiac.matches.components.favor.includes('辰'), TIGER.zodiac.matches.components);

const OVERRIDE = assessName({ surname: '李', givenName: '龘', ...HORSE, charElements: { '龘': '火' } });
eq('生僻字指定火后生肖五行命中火', OVERRIDE.zodiac.matches.elements.favor.join('、'), '火');
eq('指定字的生肖五行不落入忌用', OVERRIDE.zodiac.matches.elements.avoid.length, 0);
ok('生肖结语写出火而非空值', /五行 火 在宜用之列/.test(OVERRIDE.zodiac.text), OVERRIDE.zodiac.text);
eq('指定火是马年宜用，生肖评 80', [OVERRIDE.zodiac.score, OVERRIDE.zodiac.level], [80, '平']);

const NEUTRAL = assessName({ surname: '李', givenName: '雨雪', ...HORSE });
eq('马年雨雪属水，五行不在宜忌两端', [NEUTRAL.zodiac.matches.elements.favor.length, NEUTRAL.zodiac.matches.elements.avoid.length], [0, 0]);
eq('中性基准落在平档，不标需留意', [NEUTRAL.zodiac.score, NEUTRAL.zodiac.level], [68, '平']);
ok('中性结语说明按中性看', /未命中已整理的宜忌部件，按中性看/.test(NEUTRAL.zodiac.text), NEUTRAL.zodiac.text);

const UNKNOWN = assessName({ surname: '李', givenName: '龘', ...HORSE });
eq('生僻字不指定五行时生肖不给分', [UNKNOWN.zodiac.available, UNKNOWN.zodiac.score, UNKNOWN.zodiac.level], [false, null, undefined]);
ok('生肖未评分说明原因', /没有可判五行或偏旁数据/.test(UNKNOWN.zodiac.reason || ''), UNKNOWN.zodiac.reason);

// ── 三、七维评分：缺项保留 null，只让已算项进入加权 ───────────────
const WEIGHT = { phonetic: 1.1, semantic: 1.2, wuge: 1.0, wuxing: 1.2, commonness: 0.7, modernity: 0.7, pairing: 0.9 };
const KEYS = ['phonetic', 'semantic', 'wuge', 'wuxing', 'commonness', 'modernity', 'pairing'];
const totalFrom = (sc) => {
  const rated = sc.dims.filter((d) => d.score != null);
  return Math.round(rated.reduce((n, d) => n + d.score * WEIGHT[d.key], 0) / rated.reduce((n, d) => n + WEIGHT[d.key], 0));
};
const gradeOf = (n) => (n >= 92 ? '上上' : n >= 85 ? '上' : n >= 78 ? '中上' : n >= 70 ? '中' : n >= 60 ? '中下' : '下');

const FULL = assessName({ surname: '李', givenName: '沐宸', ...HORSE, style: 'modern' });
eq('有生辰有笔画时七维都有分', [FULL.score.dims.length, FULL.score.dims.every((d) => d.score != null)], [7, true]);
eq('七维顺序固定', FULL.score.dims.map((d) => d.key).join(','), KEYS.join(','));
ok('七维总分与分项加权一致', FULL.score.total === totalFrom(FULL.score), `${FULL.score.total} vs ${totalFrom(FULL.score)}`);
eq('档位随总分', FULL.score.grade, gradeOf(FULL.score.total));
ok('强弱项只来自已算分维度', FULL.score.strengths.every((d) => d.score >= 80) && FULL.score.weaknesses.every((d) => d.score < 65));

const NO_BIRTH = assessName({ surname: '李', givenName: '沐宸' });
eq('未给生辰仍保留七个维度', NO_BIRTH.score.dims.length, 7);
eq('未给生辰时五行八字显式 null', NO_BIRTH.score.dims.find((d) => d.key === 'wuxing').score, null);
eq('未给生辰时五行 desc 说明未评', NO_BIRTH.score.dims.find((d) => d.key === 'wuxing').desc, '未给生辰，五行合否未评');
ok('未给生辰时不计空项，其余六维加权', NO_BIRTH.score.dims.filter((d) => d.score != null).length === 6 && NO_BIRTH.score.total === totalFrom(NO_BIRTH.score), `${NO_BIRTH.score.total} vs ${totalFrom(NO_BIRTH.score)}`);
ok('未给生辰时不出生肖、八字字段', NO_BIRTH.zodiac === null && !Object.prototype.hasOwnProperty.call(NO_BIRTH, 'bazi'));

const NO_WUGE = assessName({ surname: '李', givenName: '龘' });
eq('缺字库笔画和读音时仍有七维', NO_WUGE.score.dims.length, 7);
eq('五格未算为 null', [NO_WUGE.wuge.available, NO_WUGE.score.dims.find((d) => d.key === 'wuge').score], [false, null]);
eq('读音未算为 null', NO_WUGE.score.dims.find((d) => d.key === 'phonetic').score, null);
eq('全未收录时五行也未算', NO_WUGE.score.dims.find((d) => d.key === 'wuxing').score, null);
ok('七维全缺时不伪造总分', NO_WUGE.score.total === null && NO_WUGE.score.grade === '未评' && NO_WUGE.score.dims.every((d) => d.score === null), NO_WUGE.score);
ok('评分摘要不含空分项', !/null|undefined|NaN/.test(NO_WUGE.score.summary), NO_WUGE.score.summary);
const USER_EL = assessName({ surname: '李', givenName: '龘', ...HORSE, charElements: { 龘: '水' } });
ok('用户指定五行只补五行判断，不伪补字义常用与时代分', USER_EL.score.dims.find((d) => d.key === 'wuxing').score != null && ['semantic', 'commonness', 'modernity', 'pairing'].every((k) => USER_EL.score.dims.find((d) => d.key === k).score === null) && USER_EL.score.total === totalFrom(USER_EL.score), USER_EL.score);

const PARTIAL = UNKNOWN.score;
ok('有生辰但名字全未收录：五行 null，生肖未评分', PARTIAL.dims.find((d) => d.key === 'wuxing').score === null && UNKNOWN.zodiac.available === false, PARTIAL.dims);

// ── 四、三才十二项、典籍检索、卡片 ──────────────────────────────
const SECTIONS = ['总论', '性格', '意志', '事业', '家庭', '婚姻', '子女', '社交', '精神', '财运', '健康', '老运'];
eq('三才简断正好十二项且顺序固定', FULL.wuge.sancai.sections.map((x) => x.label).join(','), SECTIONS.join(','));
ok('三才十二项都有正文，档位与总论一致', FULL.wuge.sancai.sections.every((x) => x.text.length >= 12) && ['顺', '逆', 'mixed'].includes(FULL.wuge.sancai.tone) && FULL.wuge.sancai.summary.startsWith('三才 ') && FULL.wuge.sancai.summary.includes(FULL.wuge.sancai.toneLabel), FULL.wuge.sancai.summary);
eq('无三才数据时不出简断', sancaiSections(null), null);
const mockSancai = (...relations) => sancaiSections({
  available: true,
  sancai: { elements: ['木', '火', '土'], relations: relations.map((rel) => ({ rel })) },
});
const sancaiSoft = mockSancai('被生', '被生');
const sancaiHard = mockSancai('被克', '被克');
const sancaiMix = mockSancai('被生', '克');
ok('三才两个被生仍算相生一路，不误判无助力', sancaiSoft.tone === '顺' && /偏顺/.test(sancaiSoft.text) && /相生同类为主/.test(sancaiSoft.sections[0].text), sancaiSoft.text);
ok('三才两个被克仍算两组受制', sancaiHard.tone === '逆' && /偏逆/.test(sancaiHard.text) && /两组都偏克/.test(sancaiHard.sections[0].text), sancaiHard.text);
ok('三才一被生一克按参半，且逐项不把被生说成受制', sancaiMix.tone === 'mixed' && sancaiMix.relations.join(',') === '被生,克' && /一边有助、一边有制/.test(sancaiMix.sections[0].text) && /愿意提携/.test(sancaiMix.sections.find((x) => x.label === '社交').text) && /技能、专业/.test(sancaiMix.sections.find((x) => x.label === '财运').text), sancaiMix.text);
ok('三才两组被克时财运走稳健提示', /技能、专业/.test(sancaiHard.sections.find((x) => x.label === '财运').text), sancaiHard.sections.find((x) => x.label === '财运').text);
ok('五格行附 81 数理简释', FULL.wuge.rows.length === 5 && FULL.wuge.rows.every((r) => r.detail && r.detail.length >= 16), FULL.wuge.rows.map((r) => [r.num, r.detail]));

const CLS = classicsForName('浩然', 6);
ok('浩然能检出含用字的原句，至多 6 条', CLS.length > 0 && CLS.length <= 6, CLS.length);
ok('检索结果给出原句、书名、作者、出处', CLS.every((q) => q.text && q.book && q.source && q.chars.split('').every((ch) => '浩然'.includes(ch) && q.text.includes(ch))));
ok('检索结果按原句去重', new Set(CLS.map((q) => q.text)).size === CLS.length);
eq('全是虚词的名字不硬配名句', classicsForName('之乎者也').length, 0);

const HTML_A = PP.nameHTML(FULL);
ok('评名卡片展示七维评分与总分档位', /七维评分/.test(HTML_A) && HTML_A.includes(`${FULL.score.total}/100 · ${FULL.score.grade}`));
ok('评名卡片逐项展示七维', FULL.score.dims.every((d) => HTML_A.includes(`${d.label} ${d.score}`)));
ok('评名卡片展示生肖分数与建议', /<b>生肖<\/b>/.test(HTML_A) && HTML_A.includes(`马 ${FULL.zodiac.score}`) && HTML_A.includes(escHtml(FULL.zodiac.advice)));
ok('评名卡片展示三才十二项', /三才十二项简断/.test(HTML_A) && SECTIONS.every((x) => HTML_A.includes(`· ${x}：`)));
ok('未评项在卡片上显示未评而不是 null', PP.nameHTML(NO_BIRTH).includes('五行八字 未评') && PP.nameHTML(NO_WUGE).includes('七维评分</b><i>未评') && !/null|undefined/.test(PP.nameHTML(NO_WUGE)));
if (FULL.classics.length) ok('评名卡片展示典籍出处', HTML_A.includes('典籍与意象') && HTML_A.includes(escHtml(FULL.classics[0].text)));

function escHtml(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

// ── 五、候选生成：长度、风格、固定字、排序说明 ──────────────────
eq('风格中文别名归一', [normalizeStyle(' 诗意 '), normalizeStyle('现代型'), normalizeStyle('温润'), normalizeStyle('大气型'), normalizeStyle('')].join(','), 'poetic,modern,gentle,grand,');
const BIRTH = { surname: '李', year: 1990, month: 8, day: 15, hour: 10, gender: 'male' };
const M = compute({ system: 'name', action: 'generate', ...BIRTH, limit: 5, style: '诗意' });
eq('诗意型返回 5 个候选并回传风格', [M.action, M.candidates.length, M.style.key, M.style.label], ['generate', 5, 'poetic', '诗意型']);
ok('候选都随附七维评分、生肖与质量字段', M.candidates.every((c) => c.score && c.score.dims.length === 7 && typeof c.score.total === 'number' && c.score.total >= 0 && c.score.total <= 100 && c.zodiac && c.zodiac.available && c.zodiac.score >= 8 && c.zodiac.score <= 98 && Array.isArray(c.sources)), M.candidates.map((c) => [c.given, c.score.total, c.zodiac && c.zodiac.score]));
ok('候选都用喜用五行字，双字名且排名连续', M.candidates.every((c, i) => c.rank === i + 1 && [...c.given].length === 2 && c.chars.every((x) => M.bazi.favorable.includes(x.element) && x.favorable === true)));
ok('候选名互不重复', new Set(M.candidates.map((c) => c.given)).size === M.candidates.length, M.candidates.map((c) => c.given));
ok('生成说明写明七维与生肖口径', M.notes.some((n) => /七维参考评分/.test(n) && /生肖/.test(n)));
const HTML_M = PP.nameHTML(M);
ok('候选卡片逐条显示评分与生肖', M.candidates.every((c) => HTML_M.includes(escHtml(c.name)) && HTML_M.includes(`评 ${c.score.total}·${c.score.grade}`) && HTML_M.includes(`生肖${c.zodiac.name}${c.zodiac.level}`)), M.candidates[0].name);
const BAD_SURNAME = generateNames({ ...BIRTH, surname: '<img src=x onerror=1>', limit: 2 });
ok('候选卡片转义姓氏里的 HTML', PP.nameHTML(BAD_SURNAME).includes('&lt;img src=x onerror=1&gt;') && !PP.nameHTML(BAD_SURNAME).includes('<img src=x'));

for (const [key, label] of Object.entries(STYLE_LABEL)) {
  const G = generateNames({ ...BIRTH, gender: 'female', limit: 3, style: key });
  ok(`风格 ${label} 可生成且样例命中标记为真`, G.candidates.length === 3 && G.candidates.every((c) => c.style && c.style.key === key && (!c.inStylePack || c.inStylePack === true)));
}

const S = generateNames({ ...BIRTH, nameLength: 1, limit: 8 });
eq('单字名返回 8 个候选', S.candidates.length, 8);
ok('单字名各只有一个字且都在喜用字池', S.candidates.every((c) => [...c.given].length === 1 && c.chars.length === 1 && c.allFavorable === undefined && c.chars[0].favorable === true));
ok('单字名不跟姓同字、候选不重复', S.candidates.every((c) => !'李'.includes(c.given)) && new Set(S.candidates.map((c) => c.given)).size === 8);
ok('单字说明写清单字排序口径', S.notes.some((n) => /单字候选排序/.test(n) && /指定风格样例库/.test(n) && /单字风格命中/.test(n) && /字库散列序/.test(n)));
ok('不传风格时不把散列序说成字典原序', !S.notes.some((n) => /字典原序/.test(n)) && S.notes.some((n) => /字库内的确定性打散/.test(n)), S.notes);
const F_CHA = generateNames({ ...BIRTH, surname: '富察', limit: 2 });
ok('复姓缺逐字笔画时仍用复姓表排五格', F_CHA.candidates.length === 2 && F_CHA.candidates.every((c) => c.wuge.available && c.wuge.surnameStyle === '复姓' && c.wuge.strokes.slice(0, 2).every((x) => x.source === 'table') && c.score.dims.some((d) => d.key === 'wuge' && d.score != null)) && !F_CHA.notes.some((n) => /没按五格排序/.test(n)), F_CHA.notes);

const F_PAIR = generateNames({ ...BIRTH, fixed: '泽', nameLength: 2, limit: 4 });
ok('固定一字配双字名：4 条都以固定字作名首', F_PAIR.candidates.length === 4 && F_PAIR.candidates.every((c) => c.given.length === 2 && c.given[0] === '泽' && c.chars[0].element === '水'));
ok('固定字以外的字仍来自喜用池', F_PAIR.candidates.every((c) => c.chars[1].favorable === true && M.bazi.favorable.includes(c.chars[1].element)));
eq('固定字每条都出现，不挤占普通字的轮换名额', new Set(F_PAIR.candidates.map((c) => c.given[1])).size, 4);
ok('固定一字配双字名备注与行为一致', F_PAIR.notes.some((n) => /置于名首/.test(n) && /另一字只从喜用/.test(n)), F_PAIR.notes);
const F_SINGLE = generateNames({ ...BIRTH, fixed: '泽', nameLength: 1, limit: 5 });
eq('单字名固定一字只输出这一条', F_SINGLE.candidates.map((c) => c.given), ['泽']);
ok('单字整名固定备注不再说其余字从喜用池取', F_SINGLE.notes.some((n) => /已整名固定用字/.test(n)) && !F_SINGLE.notes.some((n) => /其余.*喜用/.test(n)), F_SINGLE.notes);
const F_FULL = generateNames({ ...BIRTH, fixed: '泽宇', nameLength: 2, limit: 5 });
eq('双字整名固定只输出这一条', F_FULL.candidates.map((c) => c.given), ['泽宇']);
ok('固定整名仍逐字核对五行与评分', F_FULL.candidates[0].chars.map((c) => c.element).join(',') === '水,土' && F_FULL.candidates[0].chars.map((c) => c.favorable).join(',') === 'false,true' && F_FULL.candidates[0].score.dims.length === 7);
ok('双字整名固定备注与新口径一致', F_FULL.notes.some((n) => /已整名固定用字/.test(n) && /核对/.test(n)), F_FULL.notes);

const F_UNKNOWN = generateNames({ ...BIRTH, fixed: '龘', nameLength: 1, charElements: { '龘': '水' } });
eq('固定生僻字可用用户指定五行兜底', [F_UNKNOWN.candidates.length, F_UNKNOWN.candidates[0].chars[0].element, F_UNKNOWN.candidates[0].chars[0].source], [1, '水', 'user']);

function throwsInput(label, fn) {
  let err = null;
  try { fn(); } catch (e) { err = e; }
  ok(label, !!err && err.code === 'E_INPUT', err ? `${err.code}: ${err.message}` : '没有抛错');
}
throwsInput('生成不接受未知风格', () => normalizeStyle('赛博'));
throwsInput('生成缺完整生日报参数错误', () => generateNames({ surname: '李', gender: 'male' }));
throwsInput('nameLength 只收 1 或 2', () => generateNames({ ...BIRTH, nameLength: 3 }));
throwsInput('单字名不能固定两个字', () => generateNames({ ...BIRTH, nameLength: 1, fixed: '泽宇' }));
throwsInput('固定字不能超过名字长度', () => generateNames({ ...BIRTH, nameLength: 2, fixed: '欧阳修' }));
throwsInput('固定字不能与姓重字（单姓）', () => generateNames({ ...BIRTH, nameLength: 2, fixed: '李' }));
throwsInput('固定字不能与复姓任一字重字', () => generateNames({ ...BIRTH, surname: '欧阳', nameLength: 2, fixed: '阳' }));
throwsInput('评名拒绝两个名字以外的长度', () => assessName({ surname: '李', givenName: '欧阳修' }));

const CHRONO = { surname: '李', givenName: '沐宸', year: 1990, month: 8, day: 15, hour: 10, minute: 30, gender: 'male', longitude: 87.6, lateZi: false, dst: false };
const FROM_NUM = compute({ system: 'name', action: 'assess', ...CHRONO });
const DIRECT = assessName({ ...CHRONO, trueSolar: true });
eq('数字年月日入口也完整转发晚子时、真太阳时与经度', JSON.stringify(FROM_NUM.bazi), JSON.stringify(DIRECT.bazi));
