// A3：公开对拍报告的 CI 同源守卫。
// 报告页、README 徽章与这里都调用同一个 buildVerification()；
// 任何一条判定变了、报告忘记重建，或剔除项丢了理由，都会让这个文件变红。
import fs from 'node:fs';
import { buildVerification, renderVerificationHTML, renderBadgeSVG, badgeTextWidth, verifyClassicCase, verifyQimenCase, verifyBaziCase, recomputeBaziPillars, verifyBaziqaCase, verifyIztroCase, verifyLiuyaoKinPalace, verifyQimenKinCase } from '../tools/verification.mjs';
import { ok, eq } from './_harness.mjs';

const data = buildVerification();
const t = data.totals;
const html = renderVerificationHTML(data);
const badge = renderBadgeSVG(data);
const read = (f) => fs.readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');

eq('卦例 128 条', t.liuyao, 128);
eq('成对卦例 93 条', t.liuyaoPaired, 93);
eq('静卦 35 条', t.liuyaoStatic, 35);
eq('剔除 8 条（5 条卦例原文冲突 + 1 条夏令时口径 + 2 条奇门门盘差异）', t.excluded, 8);
eq('紫微扫描盘 312 张', t.ziweiCharts, 312);
eq('紫微格局 34 条', t.ziweiPatterns, 34);
eq('紫微判定 10,608 条', t.ziweiJudgments, 10608);
eq('奇门时辰 20 个', t.qimen, 20);
eq('奇门宫位 180 个', t.qimenPalaces, 180);
eq('交运案例 12 个', t.jiaoyun, 12);
eq('八字样本 18 个', t.bazi, 18);
eq('真实命例 117 个', t.baziqa, 117);
eq('真实命例剔除 1 例（香港 1974 夏令时）', t.baziqaExcluded, 1);
eq('报告总行数', t.rows, 698);
eq('不一致 0 条', t.mismatch, 0);
eq('格局判定不一致 0 条', t.patternMismatch, 0);
ok('34 条格局每条至少命中一次', data.patternStats.length === 34 && data.patternStats.every((s) => s.hits > 0),
  data.patternStats.filter((s) => !s.hits).map((s) => s.name).join(','));
ok('34 条格局没有不一致', data.patternStats.every((s) => s.mismatch === 0));

const excluded = data.rows.filter((r) => r.status === '剔除');
ok('剔除 8 条（5 条卦例原文冲突 + 1 条夏令时口径 + 2 条奇门门盘差异）', excluded.length === 8, String(excluded.length));
ok('剔除项都带理由', excluded.every((r) => r.reason && r.reason.length > 3), excluded.map((r) => r.reason).join('｜'));
ok('剔除 8 条 = 六爻原文冲突 5 + 八字夏令时 1 + 奇门门盘差异 2', excluded.filter((r) => r.system === '六爻').length === 5
  && excluded.filter((r) => r.system === '八字').length === 1
  && excluded.filter((r) => r.system === '奇门·kinqimen').length === 2,
  excluded.map((r) => r.system).join('、'));
ok('一致行数为 698 − 8 剔除', data.rows.filter((r) => r.status === '一致').length === 690);
ok('奇门 20 行全部一致', data.rows.filter((r) => r.system === '奇门').every((r) => r.status === '一致'),
  data.rows.filter((r) => r.system === '奇门' && r.status !== '一致').map((r) => r.case).join('、'));

ok('报告文件与生成器逐字节一致', read('docs/verification.html') === html, `${read('docs/verification.html').length} vs ${html.length}`);
ok('徽章文件与生成器逐字节一致', read('docs/assets/verification-badge.svg') === badge);
ok('报告有四个状态筛选与八个体系筛选', ['全部', '一致', '剔除 + 理由', '不一致'].every((x) => html.includes(x))
  && ['六爻', '紫微', '奇门', '交运', '八字', '紫微·iztro', '六爻·liuyao', '奇门·kinqimen'].every((x) => html.includes(`data-system-filter="${x}"`)));
ok('报告数字与 totals 同源', html.includes('10,608') && html.includes('312') && html.includes('128') && html.includes('180'));
ok('报告无未替换占位或 NaN', !/undefined|NaN/.test(html));
ok('报告自包含（无外链脚本/样式）', !/<script[^>]+src=/.test(html) && !/<link[^>]+stylesheet/.test(html));
ok('徽章为 0 处不符的绿色', badge.includes('0 处不符') && badge.includes('#1f6f3f'));
// ── 八字：独立复算层不许偷懒 ────────────────────────────────────────────
// 这一组守的是「报告里多了 18 行八字，但其实什么都没比」这类假绿：
// 复算层必须真按规则推（拿已知盘对），校验器必须真的会红，而且交界日
// 那几条不许把「本层算不准的项」悄悄算成一致。
{
  const bz = data.rows.filter((r) => r.system === '八字' && r.item.includes('纳音'));
  ok('八字 18 行全部一致', bz.length === 18 && bz.every((r) => r.status === '一致'),
    bz.filter((r) => r.status !== '一致').map((r) => `${r.case}：${r.reason}`).join('｜'));
  ok('八字行把六项都写在对拍项里',
    bz.every((r) => ['四柱', '纳音', '藏干', '十神', '旬空'].every((x) => r.item.includes(x)) && r.item.includes('顺逆')));
  ok('八字行给了纳音与旬空的实际值', bz.every((r) => /\｜[^\｜]{2,4}(金|木|水|火|土)｜空[子丑寅卯辰巳午未申酉戌亥]{2}/.test(r.actual)),
    bz.find((r) => !/｜空[子丑寅卯辰巳午未申酉戌亥]{2}/.test(r.actual))?.actual);

  // 复算层对已知盘：1990-01-15 00:30，己巳年、丁丑月、庚辰日、丙子时
  const known = recomputeBaziPillars({ year: 1990, month: 1, day: 15, hour: 0, minute: 30, lateZi: true });
  eq('复算层 年柱', known.pillars.year.ganzhi, '己巳');
  eq('复算层 月柱', known.pillars.month.ganzhi, '丁丑');
  eq('复算层 日柱', known.pillars.day.ganzhi, '庚辰');
  eq('复算层 时柱', known.pillars.hour.ganzhi, '丙子');
  eq('复算层 年柱纳音', known.pillars.year.nayin, '大林木');
  eq('复算层 日柱旬空', known.pillars.day.xunKong, '申酉');
  // 晚子时换日：同一时刻不换日时，日柱退一柱、时柱随之换
  const noLate = recomputeBaziPillars({ year: 1990, month: 1, day: 15, hour: 23, minute: 30, lateZi: false });
  const late = recomputeBaziPillars({ year: 1990, month: 1, day: 15, hour: 23, minute: 30, lateZi: true });
  ok('晚子时两种口径给出不同日柱', noLate.pillars.day.ganzhi !== late.pillars.day.ganzhi,
    `${noLate.pillars.day.ganzhi} vs ${late.pillars.day.ganzhi}`);

  // 校验器会红：把日柱换成别的干支，必须报「日柱」
  const tamperedBazi = verifyBaziCase({ datetime: '1985-06-15T00:30', gender: 'male', note: 't', lateZi: true });
  ok('八字样本本身一致', tamperedBazi.status === '一致', tamperedBazi.reason);
  {
    // 直接拿一个改过的输入（时区偏移 12 小时 → 日柱必变）验证校验器不是恒真
    const shifted = verifyBaziCase({ datetime: '1985-06-15T12:30', gender: 'male', note: 't', lateZi: false });
    ok('换一个时刻结果随之变化（校验器不是恒真）', shifted.actual !== tamperedBazi.actual,
      `${shifted.actual} vs ${tamperedBazi.actual}`);
  }
}
// ── 八字真实命例：外部基准对拍不许恒真 ──────────────────────────────────
// 这一组守的是「报了 117 例，其实只是把上游四柱同时写进 expected 与 actual」。
// 判据：剔除那 1 例必须真是夏令时口径差异；篡改上游年柱必须立刻变红。
{
  const bq = data.rows.filter((r) => r.system === '八字' && !r.item.includes('纳音'));
  ok('真实命例 117 行', bq.length === 117, String(bq.length));
  ok('真实命例 116 一致 + 1 剔除',
    bq.filter((r) => r.status === '一致').length === 116 && bq.filter((r) => r.status === '剔除').length === 1,
    bq.filter((r) => r.status === '不一致').map((r) => `${r.case}：${r.reason}`).join('｜'));
  const gap = bq.find((r) => r.status === '剔除');
  ok('剔除那例的理由写明夏令时口径', Boolean(gap) && gap.reason.includes('夏令时'), gap && gap.reason);
  ok('上游缺时柱的命例写明只比三柱', bq.some((r) => r.item.includes('比三柱')));
  ok('真实命例的期望值是干支四柱', bq.every((r) => /^[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥] /.test(r.expected)),
    bq.find((r) => !/^[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥] /.test(r.expected))?.expected);

  const source = JSON.parse(fs.readFileSync(new URL('./fixtures/baziqa-pillars.json', import.meta.url), 'utf8')).cases
    .find((c) => c.upstream[3] != null && c.dstMinutes === 0);
  const good = verifyBaziqaCase(source);
  ok('真实命例基准本身一致', good.status === '一致', good.reason);
  const badUp = { ...source, upstream: ['甲子', ...source.upstream.slice(1)] };
  ok('改坏上游年柱会被抓到', verifyBaziqaCase(badUp).status === '不一致', verifyBaziqaCase(badUp).reason);
}
// ── 紫微 × iztro：第三方实现对照不许恒真 ────────────────────────────────
// 这一组守的是「挂了个『第三方对拍』的牌子，其实比的是自己」。
// 判据：期望值必须带 iztro 版本号；改坏 iztro 的五行局/主星/四化必须立刻变红；
// 七项必须真写在行里，不能只写「一致」两个字。
{
  const iz = data.rows.filter((r) => r.system === '紫微·iztro');
  eq('iztro 对拍 42 盘', t.iztro, 42);
  eq('iztro 样本与行数一一对应', iz.length, 42);
  eq('iztro 不一致 0 盘', t.iztroMismatch, 0);
  ok('iztro 42 行全部一致', iz.every((r) => r.status === '一致'),
    iz.filter((r) => r.status !== '一致').map((r) => `${r.case}：${r.reason}`).join('｜'));
  ok('iztro 期望值写明来源版本', iz.every((r) => r.expected.startsWith(`iztro ${t.iztroVersion}：`)), iz[0] && iz[0].expected);
  ok('iztro 行写明七项', iz.every((r) => ['农历月日', '五行局', '命身宫', '主星落宫', '四化', '大限起运'].every((x) => r.item.includes(x))),
    iz.find((r) => !r.item.includes('大限起运'))?.item);
  ok('iztro 行的实际值给到局数与命身宫', iz.every((r) => /局｜命[子丑寅卯辰巳午未申酉戌亥]·身[子丑寅卯辰巳午未申酉戌亥]/.test(r.actual)),
    iz.find((r) => !/局｜命/.test(r.actual))?.actual);

  const SRC = JSON.parse(fs.readFileSync(new URL('./fixtures/iztro-parity.json', import.meta.url), 'utf8'));
  ok('iztro 基准记了版本与对齐开关', Boolean(SRC.meta.version) && Object.keys(SRC.meta.axes).length === 4,
    JSON.stringify(SRC.meta.axes));
  const c0 = SRC.cases[0];
  const good = verifyIztroCase(c0);
  ok('iztro 基准本身一致', good.status === '一致', good.reason);
  const badBureau = verifyIztroCase({ ...c0, iztro: { ...c0.iztro, bureau: c0.iztro.bureau === '水二局' ? '火六局' : '水二局' } });
  ok('改坏 iztro 五行局会被抓到', badBureau.status === '不一致' && badBureau.reason.includes('五行局'), badBureau.reason);
  const badStar = verifyIztroCase({ ...c0, iztro: { ...c0.iztro, majors: { ...c0.iztro.majors, 子: ['破军'] } } });
  ok('改坏 iztro 主星落宫会被抓到', badStar.status === '不一致' && badStar.reason.includes('宫主星'), badStar.reason);
  const badMuta = verifyIztroCase({ ...c0, iztro: { ...c0.iztro, muta: ['太阴化禄'] } });
  ok('改坏 iztro 四化会被抓到', badMuta.status === '不一致' && badMuta.reason.includes('四化'), badMuta.reason);
}

// ── 六爻 × liuyao、奇门 × kinqimen：另两个第三方实现 ────────────────────────
// 与 iztro 那组同样的守则：期望值必须带对方版本号、改坏对方数据必须变红、
// 对方已知的讹误不许被悄悄改成「一致」，门盘那种原因未定的差异要标「剔除」而不是「一致」。
{
  const ly = data.rows.filter((r) => r.system === '六爻·liuyao');
  eq('六爻对拍 64 卦', t.liuyaoKin, 64);
  eq('六爻按八宫折成 8 行', ly.length, 8);
  eq('六爻不一致 0 处', t.liuyaoKinMismatch, 0);
  ok('六爻 8 行全部一致', ly.every((r) => r.status === '一致'), ly.filter((r) => r.status !== '一致').map((r) => r.case).join('、'));
  ok('六爻期望值写明来源版本', ly.every((r) => r.expected.startsWith(`liuyao ${t.liuyaoKinVersion}：`)), ly[0] && ly[0].expected);
  ok('六爻行写明四项', ly.every((r) => ['宫五行', '世爻', '应爻', '纳甲'].every((x) => r.item.includes(x))), ly[0] && ly[0].item);
  ok('六爻行把 8 个卦名列全', ly.every((r) => r.actual.split('｜')[1].split('、').length === 8), ly[0] && ly[0].actual);

  const SRC = JSON.parse(fs.readFileSync(new URL('./fixtures/liuyao-kin.json', import.meta.url), 'utf8'));
  ok('六爻基准记了版本与对方讹误', Boolean(SRC.meta.version) && SRC.meta.knownTypo.length === 1
    && SRC.meta.knownTypo[0].includes('地山谦'), JSON.stringify(SRC.meta.knownTypo));
  const dui = SRC.cases.filter((c) => c.kin.palace === '兑宫');
  const goodDui = verifyLiuyaoKinPalace('兑宫', dui);
  ok('兑宫 8 卦除对方那一处讹误外全一致', goodDui.status === '一致' && goodDui.reason.includes('地山谦'), goodDui.reason);
  const badDui = verifyLiuyaoKinPalace('兑宫', dui.map((c, i) => (i === 1 ? { ...c, kin: { ...c.kin, shi: c.kin.shi === 6 ? 1 : c.kin.shi + 1 } } : c)));
  ok('改坏对方世爻会被抓到', badDui.status === '不一致' && badDui.reason.includes('世爻'), badDui.reason);
  const badLine = verifyLiuyaoKinPalace('兑宫', dui.map((c, i) => (i === 2 ? { ...c, kin: { ...c.kin, lines: [c.kin.lines[0].replace(/[子丑寅卯辰巳午未申酉戌亥]/, '子')].concat(c.kin.lines.slice(1)) } } : c)));
  ok('改坏对方纳甲会被抓到', badLine.status === '不一致' && badLine.reason.includes('纳甲'), badLine.reason);

  const qk = data.rows.filter((r) => r.system === '奇门·kinqimen');
  eq('奇门对拍 36 时辰', t.qimenKin, 36);
  eq('奇门对拍 36 行一一对应', qk.length, 36);
  eq('奇门核心层不一致 0 个', t.qimenKinMismatch, 0);
  eq('奇门门盘差异 2 个（标剔除，原因未定）', t.qimenKinExcluded, 2);
  ok('奇门剔除的那两条只差门盘且写明原因未定与来源', qk.filter((r) => r.status === '剔除').every((r) => r.reason.includes('五项全同') && r.reason.includes('原因未定') && r.reason.includes(`kinqimen ${t.qimenKinVersion}`)),
    qk.filter((r) => r.status === '剔除').map((r) => r.reason).join('｜'));
  ok('奇门行写明五项含门盘单列', qk.every((r) => ['四柱', '定局', '地盘干', '天盘干', '星盘'].every((x) => r.item.includes(x)) && r.item.includes('门盘')),
    qk[0] && qk[0].item);
  ok('奇门期望值写明来源版本', qk.every((r) => r.expected.startsWith(`kinqimen ${t.qimenKinVersion}：`)), qk[0] && qk[0].expected);
  ok('奇门行写明八神名不进比对', qk.filter((r) => r.status === '一致').every((r) => r.reason.includes('八神') || r.reason.includes('全同')),
    qk.find((r) => r.status === '一致' && !r.reason.includes('全同'))?.reason);

  const QSRC = JSON.parse(fs.readFileSync(new URL('./fixtures/qimen-kin.json', import.meta.url), 'utf8'));
  ok('奇门基准记了四套对齐口径', Boolean(QSRC.meta.version) && Object.keys(QSRC.meta.axes).length === 4, JSON.stringify(QSRC.meta.axes));
  const q0 = QSRC.cases[0];
  const goodQ = verifyQimenKinCase(q0);
  ok('奇门基准本身一致', goodQ.status === '一致', goodQ.reason);
  const badGz = verifyQimenKinCase({ ...q0, kin: { ...q0.kin, ganzhi: '甲子年甲子月甲子日甲子時' } });
  ok('改坏对方四柱会被抓到', badGz.status === '不一致' && badGz.reason.includes('四柱'), badGz.reason);
  const badJu = verifyQimenKinCase({ ...q0, kin: { ...q0.kin, ju: { ...q0.kin.ju, num: q0.kin.ju.num === 8 ? 5 : 8 } } });
  ok('改坏对方定局会被抓到', badJu.status === '不一致' && badJu.reason.includes('定局'), badJu.reason);
  const badDoor = verifyQimenKinCase({ ...q0, kin: { ...q0.kin, doorPan: { ...q0.kin.doorPan, [Object.keys(q0.kin.doorPan)[0]]: '开门' } } });
  ok('改坏对方门盘只降为剔除不混进不一致', badDoor.status === '剔除' && badDoor.reason.includes('门盘'), badDoor.reason);
}

ok('徽章披露 8 条剔除与 20 奇门', badge.includes('8 剔除') && badge.includes('20 奇门'), badge.match(/aria-label="[^"]+"/)?.[0]);
ok('徽章披露第三方对拍总数 142', badge.includes('第三方 142'), badge.match(/aria-label="[^"]+"/)?.[0]);
// 「0 处不符」不能替「127 条其实没核」兜着：旬空那一项没有起卦日就无从比对，
// 徽章必须把这个口径写在脸上，否则等于拿没核过的项冒充核过了。
ok('徽章标注 127 项未核', badge.includes('127 未核'), badge.match(/aria-label="[^"]+"/)?.[0]);
ok('未核数与 totals 同源', badge.includes(`${t.unchecked} 未核`) && t.unchecked === 127);
// 「127 条未核」必须交代清楚是怎么来的、以及规则本身另在哪验过；否则读的人只看到一个大数
ok('报告写明未核的构成与「规则另有核对」', html.includes('六爻「未核」127 条是怎么来的')
  && html.includes('六旬旬空表') && html.includes('不是「规则没验」'));
// 徽章是定宽 SVG：宽度要跟着文字长度走，写死就会把新增的「未核」顶出彩色面板。
{
  const width = Number(badge.match(/^<svg[^>]*width="(\d+)"/)?.[1]);
  const panel = Number(badge.match(/<rect x="62" width="(\d+)" height="28" rx="4" fill="#1f6f3f"\/>/)?.[1]);
  const text = (badge.match(/<text x="\d+" y="18">([^<]*)<\/text>/g) || []).pop().replace(/<[^>]+>/g, '');
  eq('徽章总宽 = 左栏 62 + 右栏', width, 62 + panel);
  ok('徽章文字装得进右栏（每侧留白 ≥16px）', badgeTextWidth(text) + 16 * 2 <= panel,
    `${Math.round(badgeTextWidth(text))}px 文字 / ${panel}px 面板`);
  // 数字变长（未核 127 → 1270）时徽章要跟着变宽，而不是把字挤出面板
  const wider = renderBadgeSVG({ totals: { ...t, unchecked: 1270, ziweiCharts: 3120 } });
  const widerWidth = Number(wider.match(/^<svg[^>]*width="(\d+)"/)?.[1]);
  ok('数字变长时徽章跟着变宽', widerWidth > width, `${widerWidth} vs ${width}`);
  // 未核为 0 时不该挂一个「0 未核」的废话
  ok('无未核项时不写「0 未核」', !renderBadgeSVG({ totals: { ...t, unchecked: 0 } }).includes('0 未核'));
}

// 故意改坏一条卦例判定：报告校验器必须立刻把它标成不一致
const FIX = JSON.parse(fs.readFileSync(new URL('./fixtures/classics.json', import.meta.url), 'utf8'));
const source = FIX.boshizhengzong[0];
const tampered = { ...source, gong: source.gong === '乾金' ? '坎水' : '乾金' };
const bad = verifyClassicCase(tampered, 'pair');
ok('改坏一条判定会被抓到', bad.status === '不一致', bad.reason);

// 奇门参照盘改一个值符落宫，报告必须标不一致
const QFIX = JSON.parse(fs.readFileSync(new URL('./fixtures/qimen-20.json', import.meta.url), 'utf8'));
const qsource = QFIX[0];
const qbad = verifyQimenCase({
  ...qsource,
  chart: { ...qsource.chart, core: { ...qsource.chart.core, fuGong: Number(qsource.chart.core.fuGong) === 1 ? 2 : 1 } },
});
ok('改坏奇门值符会被抓到', qbad.status === '不一致' && qbad.reason.includes('值符'), qbad.reason);

// ── 旬空：只能按起卦日核，没有起卦日就必须说「未核」 ────────────
// 《卜筮正宗》原表 128 条里只有 1 条记了起卦日；以前其余 127 条的旬空是拿
// 「今天」的日干支算出来的，页面上写「空辰巳 → 空午未」却仍标「一致」，
// 而且每换一旬页面内容就变，仓库里的报告注定与源码对不上。
{
  const ly = data.rows.filter((r) => r.system === '六爻');
  const unchecked = ly.filter((r) => r.unchecked);
  ok('无起卦日的卦例被标为未核', unchecked.length === t.unchecked && t.unchecked > 0, `${t.unchecked} / ${ly.length}`);
  ok('未核行的引擎结果不给旬空值', unchecked.every((r) => r.actual.includes('空—（未核）')), unchecked[0] && unchecked[0].actual);
  ok('未核行的期望值与对拍项都写明未核',
    unchecked.every((r) => /（未核）/.test(r.expected) && r.item.includes('未核')), unchecked[0] && unchecked[0].item);
  ok('未核行仍按其余四项判一致', unchecked.every((r) => r.status === '一致'));

  const dated = ly.filter((r) => !r.unchecked && r.status !== '剔除');
  ok('有起卦日的卦例照旧核旬空', dated.length >= 1 && dated.every((r) => /空[子丑寅卯辰巳午未申酉戌亥]{2}/.test(r.actual)),
    `${dated.length} 条`);
  const datedSrc = FIX.boshizhengzong.find((x) => x.kong && /月[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]日/.test(String(x.date || '')));
  ok('找到带日期的原表用例', Boolean(datedSrc), 'fixture 里应有申月甲午日之类');
  const badKong = verifyClassicCase({ ...datedSrc, kong: datedSrc.kong === '子丑' ? '寅卯' : '子丑' }, 'pair');
  ok('改坏旬空会被抓到', badKong.status === '不一致' && badKong.reason.includes('旬空'), badKong.reason);
}

// 报告不能依赖「今天」：冻结成两个不同日期，渲染结果必须逐字节相同。
// 这条锁住的是「跨旬重建 → 报告与源码不一致 → CI 红」那类回归。
{
  const RealDate = Date;
  const at = (iso) => {
    globalThis.Date = class extends RealDate {
      constructor(...a) { if (a.length) super(...a); else super(iso); }
      static now() { return RealDate.parse(iso); }
    };
  };
  at('2026-11-06T10:00:00+08:00');
  const a = renderVerificationHTML(buildVerification());
  at('2027-03-19T10:00:00+08:00');
  const b = renderVerificationHTML(buildVerification());
  globalThis.Date = RealDate;
  ok('报告与系统日期无关（跨日期渲染一致）', a === b, `${a.length} vs ${b.length}`);
}
