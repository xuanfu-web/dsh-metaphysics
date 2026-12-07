import fs from 'node:fs';
// 断语 → 出处（engine/citations.js 的 PLATE_CITES / citesForPlate）。
//
// 这张表回答的是「你凭什么这么说」：每一版长文末尾印一行「出处：《书》卷章」，
// 读者据此去引文库核原文。判据三条：
//   ① 表里每个 id 都能在 engine/citations.js 里解析出书名与卷章（写错就是假出处）；
//   ② 没有古法依据的版（CROSS-CHECK 八字紫微对照）宁可不印，不编；
//   ③ 印出来的行不能把版面压垮——紫微的卷章名常长到一句话，超过 14 字只留卷次。
import { compute } from '../engine/index.js';
import { buildFullRead } from '../engine/full-read.js';
import { buildZiweiFullRead } from '../engine/full-read-ziwei.js';
import { citationOf } from '../engine/citations.js';
import { citesForPlate, withPlateCites } from '../engine/citations.js';
import { ok } from './_harness.mjs';

// ── ① 表本身的完整性 ────────────────────────────────────────────
const SRC = fs.readFileSync(new URL('../engine/citations.js', import.meta.url), 'utf8');
// 表在 citations.js 里是拼起来的字符串，直接数 id 出现的次数，
// 再交给运行时接口逐条解析——两边都数，写错的书名才会露出来。
const table = SRC.slice(SRC.indexOf('const PLATE_CITES'), SRC.indexOf('export function citesForPlate'));
const IDS = [...table.matchAll(/[a-z]+-[a-z0-9-]+/g)].map((m) => m[0]);
const BAD = IDS.filter((id) => !citationOf(id));
ok('表里条目能被扫到（解析没失效）', IDS.length >= 20, String(IDS.length));
ok('表里每个引文 id 都能解析出书名（写错就是假出处）', BAD.length === 0, BAD.join(' / '));
ok('表里有足够的条目（≥ 20 条），不是摆样子', IDS.length >= 20, String(IDS.length));

ok('八字九版有出处、CROSS-CHECK 没有（八字与紫微对照没有古法依据）',
  citesForPlate('bazi', 'THE STRUCTURE').length > 0 && citesForPlate('bazi', 'CROSS-CHECK').length === 0);
ok('紫微 UNION 留空（那一版讲的是八字夫妻宫，紫微只作旁证）',
  citesForPlate('ziwei', 'UNION').length === 0 && citesForPlate('ziwei', 'THE STRUCTURE').length > 0);
ok('认不出的版返回空数组，不抛', Array.isArray(citesForPlate('bazi', 'NOPE')) && citesForPlate('bazi', 'NOPE').length === 0);
ok('不认识的体系返回空数组', citesForPlate('qimen', 'THE STRUCTURE').length === 0);
ok('输出格式是《书名》卷章', /^《[^》]+》.+/.test(citesForPlate('bazi', 'THE STRUCTURE')[0]), citesForPlate('bazi', 'THE STRUCTURE')[0]);
ok('紫微的长卷章被截成卷次（否则一行顶两行正文）',
  citesForPlate('ziwei', 'ORIGIN').every((x) => !x.includes('论诸星同垣各司所宜')), citesForPlate('ziwei', 'ORIGIN').join('；'));

// ── ② withCites 只加一行，不动既有内容 ──────────────────────────
const plate = { kicker: 'THE STRUCTURE', blocks: [{ t: 'prose', text: '正文' }, { t: 'evidence', items: ['原有证据'] }] };
const [withLine] = withPlateCites([plate], 'bazi');
ok('原内容一格不动', withLine.blocks[0].text === '正文' && withLine.blocks[1].items[0] === '原有证据');
ok('出处行追加在 evidence 末尾', /^出处：/.test(withLine.blocks[1].items[1]), withLine.blocks[1].items[1]);
ok('原版不被改（纯函数）', plate.blocks[1].items.length === 1);
ok('没有 evidence 的版补一个 evidence 块', withPlateCites([{ kicker: 'TIMING', blocks: [] }], 'bazi')[0].blocks[0].t === 'evidence');
ok('没有出处的版原样返回（不改形状）', withPlateCites([{ kicker: 'CROSS-CHECK', blocks: [] }], 'bazi')[0].blocks.length === 0);

// 断语版不印出处：书名与卷章本身就是术语，断语版那条「正文零术语」的断言会当场红
// （实测 51 处）。出处是核对用的，属于依据版；断语版是给人读的。
const plainPlate = withPlateCites([{ kicker: 'TIMING', blocks: [{ t: 'note', text: '断语' }] }], 'bazi', true)[0];
ok('asNote 分支产出 note 行而非 evidence', plainPlate.blocks.length === 2 && plainPlate.blocks[1].t === 'note');

// ── ③ 真盘：两版都带，且版数与长文一致 ──────────────────────────
const r = compute({
  system: 'bazi', datetime: '1990-05-12 14:30', calendar: 'solar',
  gender: 'male', address: '北京', nowYear: 2026,
});
const fr = buildFullRead(r, { editions: 'both' });
const cited = (p) => (p.blocks || []).some((b) => (b.t === 'note' && String(b.text || '').startsWith('出处：'))
  || (b.t === 'evidence' && (b.items || []).some((x) => String(x).startsWith('出处：'))));
ok('依据版十一版全部带出处', fr.plates.length === 11 && fr.plates.every(cited), fr.plates.filter((p) => !cited(p)).map((p) => p.kicker).join(','));
ok('断语版十一版一个出处都不印（书名也是术语）',
  fr.platesPlain.length === 11 && fr.platesPlain.every((p) => !cited(p)),
  fr.platesPlain.filter(cited).map((p) => p.kicker).join(','));
ok('C01 第一版的出处是论用神',
  fr.plates[0].blocks.find((b) => b.t === 'evidence').items.some((x) => String(x).includes('《子平真诠》八、论用神')),
  fr.plates[0].blocks.find((b) => b.t === 'evidence').items.slice(-1)[0]);
ok('两版页数不变（出处只是加一行字，不改版数）', fr.plates.length === fr.platesPlain.length);

const zr = compute({ system: 'ziwei', datetime: '1990-05-12 14:30', calendar: 'solar', gender: 'male' });
const zfr = buildZiweiFullRead(zr, { editions: 'both' });
ok('紫微十版带出处', zfr.plates.length === 10 && zfr.plates.filter(cited).length >= 9,
  zfr.plates.filter((p) => !cited(p)).map((p) => p.kicker).join(','));
ok('紫微 UNION 那一版不印出处', !cited(zfr.plates.find((p) => p.kicker === 'UNION')));

// 同一章挂好几条时，光印卷章会让不同版看着像同一个出处（骨髓赋里的立命/对宫/运限、
// 论诸星同垣里的庙旺/机月/魁钺）。这条钉住：紫微十版里除刻意留空的 UNION，出处两两不同。
{
  const zsrc = fs.readFileSync(new URL('../engine/full-read-ziwei.js', import.meta.url), 'utf8');
  const used = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十'].map((no) => {
    const m = zsrc.match(new RegExp("plate\\('" + no + "', '([^']+)'"));
    return m ? citesForPlate('ziwei', m[1]).join('；') : '';
  }).filter(Boolean);
  ok('紫微各版出处两两不同（同章多条用短标签分开）', new Set(used).size === used.length, JSON.stringify(used));
}
ok('同章多条的引文有人工短标签', /const CITE_LABEL = \{/.test(SRC) && /'zw-gusu-mingshen': '骨髓赋·立命'/.test(SRC));
