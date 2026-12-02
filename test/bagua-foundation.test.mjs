// P0 数据地基：八卦字典、干支取卦、气位冲突、脏腑/人物表、四维行业、九议题、关系柱位、神煞白名单。
//
// 这一层的失败含义：表不一致（两份真相）、覆盖有洞（某干某支取不到卦）、
// 行业短语退化成空词、关系缺柱位、神煞越界。任何一条红都不许放过。
import fs from 'node:fs';
import { ok, eq } from './_harness.mjs';
import {
  BAGUA_CORE, GUA_ORDER, CORE_FIELDS, GUA_KEY_OF_NAME, GUA_BY_PRE_NUMBER, guaKey,
} from '../engine/bagua-core.js';
import {
  GAN_GUA, ZHI_GUA, ZHI_WEI, WUXING_ZANGFU, WUXING_MATERIAL, SHISHEN_ROLE, PERSON_OF,
  SCENE_OF_GUA, GANZHI_OBJECT, industryOf, GAN_ELEMENT, ZHI_ELEMENT,
} from '../engine/bagua-lexicon.js';
import { TOPICS, TOPIC_KEYS, KIN_STAR, SHENSHA_ALLOWED, checkTopic, topicOf } from '../engine/bagua-topics.js';
import {
  relationsWithPillars, relationsWithLuck, signalsOf, shenshaOf, pickShensha,
  RELATION_TYPES, RELATION_MEANING, SHENSHA_ALLOWED as RELATE_SHENSHA, pillarLabel,
} from '../engine/bagua-relate.js';
import { TRI_ELEMENT } from '../engine/meihua.js';
import { PALACE_DIRECTION, MOUNTAINS_24 } from '../engine/fengshui.js';
import { compute } from '../engine/index.js';

// ── 一、卦字典：8 卦 × 12 字段 ───────────────────────────────
eq('八经卦齐全', GUA_ORDER.length, 8);
ok('8 个 key 都在 BAGUA_CORE 里', GUA_ORDER.every((k) => BAGUA_CORE[k] && BAGUA_CORE[k].key === k));

for (const key of GUA_ORDER) {
  const g = BAGUA_CORE[key];
  const missing = CORE_FIELDS.filter((f) => g[f] === undefined || g[f] === null || g[f] === '');
  const bitsOk = Array.isArray(g.bits) && g.bits.length === 3 && g.bits.every((b) => b === 0 || b === 1);
  ok(`卦 ${g.name} 十二字段齐全`, missing.length === 0, missing.join(','));
  ok(`卦 ${g.name} 三爻为 0/1`, bitsOk);
  ok(`卦 ${g.name} 卦德带经文出处`, g.virtue && g.virtue.src === 'classic' && /说卦/.test(g.virtue.ref));
}

eq('先天数 1–8 各一次', GUA_ORDER.map((k) => BAGUA_CORE[k].preNumber).sort((a, b) => a - b).join(','), '1,2,3,4,5,6,7,8');
eq('先天数→卦可反查', GUA_ORDER.map((k) => GUA_BY_PRE_NUMBER[BAGUA_CORE[k].preNumber]).join(','), GUA_ORDER.join(','));
eq('卦名→key 可反查', GUA_ORDER.map((k) => GUA_KEY_OF_NAME[BAGUA_CORE[k].name]).join(','), GUA_ORDER.join(','));
eq('guaKey 认 key 与中文名', `${guaKey('li')}/${guaKey('离')}/${guaKey('不存在')}`, 'li/li/null');

// ── 二、先后天方位与五行：与既有表同源 ────────────────────────
eq('先天方位（图学传统）', JSON.stringify(GUA_ORDER.map((k) => BAGUA_CORE[k].preDirection)),
  JSON.stringify(['正南', '东南', '正东', '东北', '西南', '正西', '西北', '正北']));
eq('后天方位与 fengshui.PALACE_DIRECTION 逐项相等',
  GUA_ORDER.every((k) => BAGUA_CORE[k].postDirection === PALACE_DIRECTION[BAGUA_CORE[k].name]) ? 'same' : 'diff', 'same');
eq('八卦五行与 meihua.TRI_ELEMENT 同源',
  GUA_ORDER.every((k) => BAGUA_CORE[k].wuxing === TRI_ELEMENT[BAGUA_CORE[k].name]) ? 'same' : 'diff', 'same');
eq('后天数与洛书一致', JSON.stringify(Object.fromEntries(GUA_ORDER.map((k) => [BAGUA_CORE[k].name, BAGUA_CORE[k].postNumber]))),
  JSON.stringify({ 乾: 6, 兑: 7, 离: 9, 震: 3, 巽: 4, 坎: 1, 艮: 8, 坤: 2 }));
ok('对待成对且先天数相加为九', GUA_ORDER.every((k) => {
  const o = BAGUA_CORE[BAGUA_CORE[k].opposite];
  return o && o.opposite === k && BAGUA_CORE[k].preNumber + o.preNumber === 9;
}));

// ── 三、干支取卦（五行法）────────────────────────────────────
eq('十干全覆盖', Object.keys(GAN_GUA).length, 10);
eq('十二支全覆盖', Object.keys(ZHI_GUA).length, 12);
ok('每个干都取到合法卦', Object.values(GAN_GUA).every((k) => BAGUA_CORE[k]));
ok('每个支都取到合法卦', Object.values(ZHI_GUA).every((k) => BAGUA_CORE[k]));
eq('金分两卦：庚→乾（阳）、辛→兑（阴）', `${GAN_GUA.庚}/${GAN_GUA.辛}`, 'qian/dui');
eq('木分两卦：甲→震、乙→巽', `${GAN_GUA.甲}/${GAN_GUA.乙}`, 'zhen/xun');
eq('土分两卦：戊→艮、己→坤', `${GAN_GUA.戊}/${GAN_GUA.己}`, 'gen/kun');
eq('火只一卦：丙丁→离', `${GAN_GUA.丙}/${GAN_GUA.丁}`, 'li/li');
eq('水只一卦：壬癸→坎', `${GAN_GUA.壬}/${GAN_GUA.癸}`, 'kan/kan');
eq('支取卦与支五行一致（抽查寅丑申酉）',
  ['寅', '丑', '申', '酉'].map((z) => BAGUA_CORE[ZHI_GUA[z]].wuxing).join(','), '木,土,金,金');
eq('支取卦与支本气五行一致（全量）',
  Object.keys(ZHI_GUA).every((z) => BAGUA_CORE[ZHI_GUA[z]].wuxing === ZHI_ELEMENT[z]) ? 'same' : 'diff', 'same');
eq('干取卦与干本气五行一致（全量）',
  Object.keys(GAN_GUA).every((g) => BAGUA_CORE[GAN_GUA[g]].wuxing === GAN_ELEMENT[g]) ? 'same' : 'diff', 'same');

// ── 四、气位冲突：恰好六个 ───────────────────────────────────
eq('位卦由 MOUNTAINS_24 派生且覆盖十二支', Object.keys(ZHI_WEI).length, 12);
eq('位卦与 24 山表逐项相等',
  MOUNTAINS_24.filter((r) => ZHI_GUA[r.m]).every((r) => ZHI_WEI[r.m] === guaKey(r.gua)) ? 'same' : 'diff', 'same');
const clash = Object.keys(ZHI_GUA).filter((z) => ZHI_GUA[z] !== ZHI_WEI[z]);
eq('卦级气位不同恰好八支（含同五行的丑卯）', clash.sort().join(','), '丑,亥,卯,寅,巳,戌,申,辰');
const clashEl = clash.filter((z) => BAGUA_CORE[ZHI_GUA[z]].wuxing !== BAGUA_CORE[ZHI_WEI[z]].wuxing);
eq('五行级冲突恰好是 寅辰巳申戌亥', clashEl.sort().join(','), '亥,寅,巳,戌,申,辰');
const sameEl = clash.filter((z) => BAGUA_CORE[ZHI_GUA[z]].wuxing === BAGUA_CORE[ZHI_WEI[z]].wuxing);
eq('同五行不同卦只有 丑卯', sameEl.sort().join(','), '丑,卯');
ok('六冲六合处气位一致（子午酉）', ['子', '午', '酉'].every((z) => ZHI_GUA[z] === ZHI_WEI[z]));
ok('卯是气位分的典型（气在巽、位在震）', ZHI_GUA['卯'] === 'xun' && ZHI_WEI['卯'] === 'zhen');

// ── 五、脏腑 / 人物 / 场景 / 物件 ────────────────────────────
eq('五行脏腑五行齐全', Object.keys(WUXING_ZANGFU).sort().join(','), '土,木,水,火,金');
ok('每行脏腑官窍情志都有值', Object.values(WUXING_ZANGFU).every((x) => x.zang && x.fu && x.qiao && x.zhi));
eq('五行材质五行齐全', Object.keys(WUXING_MATERIAL).length, 5);
eq('十神人物表十项', Object.keys(PERSON_OF).length, 10);
eq('十神职能表十项', Object.keys(SHISHEN_ROLE).length, 10);
ok('人物表不写「贵人」这类裸词', !Object.values(PERSON_OF).some((x) => /贵人/.test(x)));
ok('人物表每项都带具体关系或身份', Object.values(PERSON_OF).every((x) => x.length >= 4));
eq('八场景齐全', Object.keys(SCENE_OF_GUA).length, 8);
eq('干与支物件表齐 22 条', Object.keys(GANZHI_OBJECT).length, 22);

// ── 六、四维行业合成 ─────────────────────────────────────────
const golden = [
  { tenGod: '正官', wuxing: '金', ganzhi: '庚申', gua: '乾', must: '机械' },
  { tenGod: '七杀', wuxing: '火', ganzhi: '丙午', gua: '离', must: '电' },
  { tenGod: '正财', wuxing: '水', ganzhi: '壬子', gua: '坎', must: '贸易' },
  { tenGod: '偏财', wuxing: '金', ganzhi: '辛酉', gua: '兑', must: '五金' },
  { tenGod: '食神', wuxing: '木', ganzhi: '甲寅', gua: '震', must: '教育' },
  { tenGod: '伤官', wuxing: '火', ganzhi: '丁巳', gua: '离', must: '电子' },
  { tenGod: '正印', wuxing: '土', ganzhi: '己丑', gua: '艮', must: '地产' },
  { tenGod: '偏印', wuxing: '水', ganzhi: '癸亥', gua: '坎', must: '研究' },
  { tenGod: '比肩', wuxing: '木', ganzhi: '乙卯', gua: '巽', must: '渠道' },
  { tenGod: '劫财', wuxing: '金', ganzhi: '辛酉', gua: '乾', must: '拆解' },
  { tenGod: '正官', wuxing: '土', ganzhi: '戊辰', gua: '坤', must: '农业' },
  { tenGod: '偏财', wuxing: '金', ganzhi: '庚子', gua: '乾', must: '金融' },
];
for (const g of golden) {
  const r = industryOf(g);
  ok(`行业「${g.tenGod}${g.wuxing}${g.ganzhi}${g.gua}」合成非空且含关键词`, r.phrase.length > 8 && r.phrase.includes(g.must), r.phrase);
  ok(`行业「${g.tenGod}」四维无缺失`, r.missing.length === 0, r.missing.join(','));
  ok(`行业「${g.tenGod}」四维来源可追`, Object.values(r.parts).every((x) => typeof x === 'string' && x.length > 0));
}
{
  const same = industryOf({ tenGod: '正官', wuxing: '金', ganzhi: '庚申', gua: '乾' });
  eq('卦五行与五行同源 → 强', same.strength, '强');
  const clashCase = industryOf({ tenGod: '正财', wuxing: '水', ganzhi: '壬子', gua: '离' });
  eq('卦五行与五行相克 → 弱', clashCase.strength, '弱');
  ok('相克有说明', clashCase.notes.some((n) => /相克/.test(n)), clashCase.notes.join('|'));
  const missing = industryOf({ tenGod: '正官' });
  ok('缺维时列出缺失并以 X 代 Y', missing.missing.length >= 2 && missing.notes.some((n) => /以.*代/.test(n)), missing.missing.join(','));
  eq('五行缺省时由干本气推', industryOf({ tenGod: '正官', ganzhi: '庚申' }).parts.material, WUXING_MATERIAL['金']);
  eq('未知卦名不猜（gua 传空）', industryOf({ tenGod: '正官', wuxing: '金', ganzhi: '庚申', gua: '' }).parts.scene, null);
}

// ── 七、九议题表 ─────────────────────────────────────────────
eq('九类议题齐全', TOPIC_KEYS.length, 9);
eq('议题 key 与表一致', TOPIC_KEYS.join(','), Object.keys(TOPICS).join(','));
for (const k of TOPIC_KEYS) {
  const problems = checkTopic(TOPICS[k]);
  ok(`议题 ${k} 自检通过`, problems.length === 0, problems.join(';'));
}
eq('topicOf 未知返回 null', topicOf('nope'), null);
eq('诉讼不取四枚神煞', TOPICS.lawsuit.shensha.length, 0);
eq('每议题神煞 ≤2', TOPIC_KEYS.every((k) => TOPICS[k].shensha.length <= 2) ? 'ok' : 'over', 'ok');
ok('议题神煞都在白名单内', TOPIC_KEYS.every((k) => TOPICS[k].shensha.every((s) => SHENSHA_ALLOWED.includes(s))));
eq('两处白名单同源', RELATE_SHENSHA.join(','), SHENSHA_ALLOWED.join(','));
eq('六亲：父偏财', KIN_STAR.father.star, '偏财');
eq('六亲：母正印', KIN_STAR.mother.star, '正印');
eq('六亲：兄弟比劫', KIN_STAR.sibling.star, '比肩/劫财');
eq('六亲：男配偶正财', KIN_STAR.spouse.male, '正财');
eq('六亲：女配偶正官', KIN_STAR.spouse.female, '正官');
eq('六亲：男子女官杀', KIN_STAR.child.male, '官杀');
eq('六亲：女子女食伤', KIN_STAR.child.female, '食伤');
{
  const bad = { ...TOPICS.career, shensha: ['桃花', '羊刃', '驿马'] };
  ok('议题自检拦下超过 2 枚神煞', checkTopic(bad).some((p) => /超过 2 枚/.test(p)));
  const bad2 = { ...TOPICS.career, shensha: ['天乙贵人'] };
  ok('议题自检拦下越界神煞', checkTopic(bad2).some((p) => /越界/.test(p)));
  ok('议题自检拦下空主柱', checkTopic({ ...TOPICS.career, pillars: [] }).some((p) => /主柱为空/.test(p)));
}

// ── 八、关系算子（带柱位）────────────────────────────────────
const base = JSON.parse(fs.readFileSync('test/fixtures/bagua/baseline-charts.json', 'utf8'));
for (const b of base) {
  const r = compute(b.args);
  const pairs = relationsWithPillars(r.pillars, ['year', 'month', 'day', 'hour'].filter((k) => r.pillars[k]));
  const texts = [...new Set(pairs.map((p) => p.text))].sort().join('|');
  const expect = [...new Set([...b.relations.branches, ...b.relations.stems])].sort().join('|');
  eq(`盘 ${b.id}：关系文本与默认输出一致`, texts, expect);
  ok(`盘 ${b.id}：重复文本只允许出现在不同柱对上`, (() => {
    const seen = new Set();
    for (const p of pairs) {
      const k = `${p.text}|${p.aKey}|${p.bKey}`;
      if (seen.has(k)) return false;
      seen.add(k);
    }
    return true;
  })());
  ok(`盘 ${b.id}：每条关系都有柱位与类型`, pairs.every((p) => p.aKey && p.bKey && p.type && p.type !== 'unknown'), JSON.stringify(pairs.find((p) => !p.aKey || p.type === 'unknown') || {}));
  ok(`盘 ${b.id}：柱位都是合法柱`, pairs.every((p) => ['year', 'month', 'day', 'hour'].includes(p.aKey) && ['year', 'month', 'day', 'hour'].includes(p.bKey)));
  ok(`盘 ${b.id}：类型在全集内`, pairs.every((p) => RELATION_TYPES.includes(p.type)));
  ok(`盘 ${b.id}：每种类型都有过程/结果义`, pairs.every((p) => p.meaning && p.meaning.process && p.meaning.result));
  ok(`盘 ${b.id}：柱位标签可用`, pairs.every((p) => pillarLabel(p.aKey).endsWith('柱')));
}
{
  const r = compute(base[0].args);
  const pairs = relationsWithPillars(r.pillars, ['year', 'month', 'day', 'hour']);
  const sanhui = pairs.find((p) => p.type === '三会');
  ok('三会带成员柱且长度为 3', !!sanhui && Array.isArray(sanhui.members) && sanhui.members.length === 3, JSON.stringify(sanhui));
  eq('三会成员去重', new Set(sanhui.members).size, 3);
}
{
  const r = compute(base[0].args);
  const luck = relationsWithLuck(r.pillars, { key: 'liunian', stem: '丙', branch: '午' });
  ok('流年关系能算出', luck.length > 0, String(luck.length));
  ok('流年关系都涉及流年柱', luck.every((p) => p.aKey === 'liunian' || p.bKey === 'liunian' || (p.members || []).includes('liunian')));
  ok('流年关系带类型与语义', luck.every((p) => RELATION_TYPES.includes(p.type) && p.meaning));
  eq('缺干支时返回空', relationsWithLuck(r.pillars, { key: 'liunian' }).length, 0);
}
{
  const r = compute(base[0].args);
  const sig = signalsOf(r);
  ok('能读到岁运信号', sig.length > 0, String(sig.length));
  ok('信号带年份与类型', sig.every((s) => Number.isInteger(s.year) && s.type));
  ok('信号类型在全集内', sig.every((s) => RELATION_TYPES.includes(s.type)), sig.map((s) => s.type).join(','));
  ok('信号带过程/结果义', sig.every((s) => !s.meaning || (s.meaning.process && s.meaning.result)));
}
{
  const r = compute(base[2].args);
  const sig = signalsOf(r).filter((s) => s.rawType === '岁运并临');
  ok('岁运并临能被识别', sig.length > 0, String(sig.length));
  ok('岁运并临同时挂大运与流年', sig.every((s) => s.aKey === 'dayun' && s.bKey === 'liunian'));
}

// ── 九、神煞白名单 ───────────────────────────────────────────
{
  const fake = {
    detail: {
      year: [{ name: '桃花' }, { name: '天乙贵人' }],
      month: [{ name: '羊刃' }],
      day: [{ name: '华盖' }, { name: '元辰' }],
      hour: [{ name: '驿马' }, { name: '红艳煞' }],
    },
  };
  const out = shenshaOf(fake);
  eq('只保留四枚（4 条）', out.picked.length, 4);
  ok('未被白名单命中的一律丢弃', out.picked.every((s) => SHENSHA_ALLOWED.includes(s.name)), out.picked.map((s) => s.name).join(','));
  eq('按柱归集', Object.keys(out.byPillar).join(','), 'year,month,day,hour');
  eq('每柱都带柱名', out.picked.every((s) => s.pillar), true);
  eq('pickShensha 限 2 枚', pickShensha(fake).length, 2);
  eq('pickShensha 按议题白名单过滤', pickShensha(fake, ['桃花']).map((s) => s.name).join(','), '桃花');
}
{
  const r = compute(base[0].args);
  const detail = Object.fromEntries(['year', 'month', 'day', 'hour'].map((k) => [k, r.pillars[k].shenshaDetail || []]));
  const out = shenshaOf({ detail });
  ok('真实盘里也能筛出四枚', out.picked.length > 0, out.picked.map((s) => s.name).join(','));
  ok('真实盘筛出的仍限四枚', out.picked.every((s) => SHENSHA_ALLOWED.includes(s.name)));
}

// ── 十、关系语义表完整 ───────────────────────────────────────
eq('过程/结果义覆盖全部类型', Object.keys(RELATION_MEANING).sort().join(','), [...RELATION_TYPES].sort().join(','));
