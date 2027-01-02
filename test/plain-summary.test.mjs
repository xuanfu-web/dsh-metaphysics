// 盘面顶部的人话总结（engine/plain-summary.js）。
//
// 这块东西的价值全在「第一屏」：它必须在盘面之前、必须说人话、必须每句都指得回盘上的一个事实。
// 所以断言盯三件事——确定性（同盘同文）、不越界（不下吉凶断语）、顺序（真的在最前）。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { compute, renderText } from '../engine/index.js';
import { plainSummary } from '../engine/plain-summary.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let pass = 0;
const fails = [];
const ok = (c, name, extra = '') => { if (c) { pass++; console.log('PASS ', name); } else { fails.push(`${name}${extra ? ' -> ' + extra : ''}`); console.log('FAIL ', name, extra); } };
const eq = (a, b, name) => ok(a === b, name, `期望 ${b}，实际 ${a}`);

const SHE = { system: 'bazi', datetime: '1996-12-14T08:00', gender: 'female', address: '安徽池州' };

// ── 一、八字：结构齐全、每句都有落点 ─────────────────────
{
  const r = compute({ ...SHE, hourUnknown: true });
  const b = r.brief;
  ok(!!b && !!b.lead, '生成了总结');
  ok(/乙木/.test(b.lead), '总纲点到日主');
  ok(/火/.test(b.lead), '总纲点出最需要的五行（这一盘寒湿需火）');
  // 气候档名整串匹配：寒 / 温热 / 湿热 不能落回「寒暖相对均衡」
  const COLD = compute({ system: 'bazi', datetime: '1952-02-07T13:30', gender: 'male', address: '北京' });
  const HOT = compute({ system: 'bazi', datetime: '1990-05-12T14:30', gender: 'male', address: '成都' });
  ok(/天寒水旺/.test(COLD.brief.lead), '寒档总纲写天寒水旺，不再写均衡');
  ok(/火土偏燥/.test(HOT.brief.lead), '燥热档总纲写火土偏燥');
  // 调候取物落在忌里时，不许再劝「最需要」或「多接触」
  ok(/喜忌里火是忌/.test(COLD.brief.lead) && !/最需要的是火/.test(COLD.brief.lead), '火是忌时改口，不写最需要火');
  ok(!COLD.brief.advice.some((a) => /多接触火/.test(a)), '火是忌时建议里不再推多接触火');
  eq(b.sections.length, 4, '四段：底色 / 感情 / 卡点 / 所以呢（落点与时间）');
  ok(b.sections.every((s) => s.h && s.t.length >= 15), '每段都有标题且不是一句话敷衍');
  ok(b.advice.length >= 2, '至少两条可执行建议');
  ok(b.advice.every((a) => a.length >= 8), '建议不是空话');
  ok(b.chips.includes('时柱暂缺'), '时辰未知时，标签里先标出来');
  ok(/时柱暂缺/.test(b.caveat) && /七成/.test(b.caveat), '补充说明讲清「只有六个字、约七成信息」');
  ok(/官杀/.test(b.sections[1].t), '女命感情看官杀');
  ok(/配偶宫|日支/.test(b.sections[1].t), '感情落到配偶宫这一处');
  // 第四段是「所以呢」：必须落到盘上的具体一格，再给时间窗
  ok(/落在[年月日时][干支]/.test(b.sections[3].t), '第四段把压力落到具体柱位（年/月/日/时 + 干或支）');
  ok(/年/.test(b.sections[3].t) && /(变动|动往|感受)/.test(b.sections[3].t), '第四段给出时间窗，且措辞留在「感受/变动」这一档');
  ok(!/一定|必然|注定/.test(b.sections[3].t), '第四段不下定论');
}

// ── 二、男命取财星，不能套用女命说法 ─────────────────────
{
  const m = compute({ ...SHE, gender: 'male' });
  const t = m.brief.sections[1].t;
  ok(/财星/.test(t), '男命配偶星取财星');
  ok(!/女命看配偶星/.test(t), '男命不写「女命」');
}

// ── 三、确定性：同一张盘必须逐字一致 ─────────────────────
{
  const a = compute({ ...SHE, hourUnknown: true }).brief;
  const b = compute({ ...SHE, hourUnknown: true }).brief;
  eq(JSON.stringify(a), JSON.stringify(b), '同一输入两次生成完全一致（不许有随机成分）');
}

// ── 四、不越界：不下吉凶断语、不给死时间 ─────────────────
{
  const b = compute({ ...SHE, hourUnknown: true }).brief;
  const all = JSON.stringify(b);
  const absolute = (all.match(/一定会|必然|注定|肯定会|百分之百|保证会|绝对会/g) || []);
  eq(absolute.length, 0, '不得出现绝对化断语');
  ok(!/12:00/.test(all), '不得出现 12:00 占位');
  ok(/不是断语/.test(b.footer), '结尾写明「不是断语」');
}

// ── 五、时柱齐全时不留那句补充说明 ───────────────────────
{
  const b = compute(SHE).brief;   // 带时辰
  eq(b.caveat, '', '时辰齐全时不给「只有七成信息」的补充说明');
  ok(!b.chips.includes('时柱暂缺'), '时辰齐全时标签里不出现时柱暂缺');
}

// ── 六、紫微：命宫/身宫落到具体位置 ─────────────────────
{
  const r = compute({ system: 'ziwei', datetime: '1996-12-14T08:00', gender: 'female', address: '安徽池州' });
  const b = r.brief;
  ok(!!b && b.sections.length === 5, '紫微五段：来因与生年四化 / 底色 / 感情 / 卡点 / 所以呢');
  ok(b.chips.some((c) => /命宫在/.test(c)), '标签标出命宫位置');
  ok(b.lead.includes(r.soul.branch), '总纲里的命宫支与盘面一致');
  // 论命次第（北派讲义第十讲）：先说来因宫与生年四化，再说命宫与飞化，别一上来甩串连
  ok(/因/.test(b.sections[0].h), '首段标题就点明「因从哪来」');
  ok(/来因宫在.{1,4}宫/.test(b.sections[0].t), '首段点出来因宫落在哪一宫');
  ok(/生年四化是禄落.{1,4}宫/.test(b.sections[0].t), '首段按禄权科忌的次序摊出生年四化落宫');
  ok(/忌落/.test(b.sections[0].t) && !/化忌最后落在/.test(b.sections[0].t), '首段只报四化落点，不提前甩飞化串连');
  ok(/夫妻宫/.test(b.sections[2].t), '感情落到夫妻宫');
  // 紫微的落点是宫位：大限宫要说清是哪一宫、多少岁到多少岁
  ok(/大限走.{1,4}宫/.test(b.sections[4].t) && /\d+–\d+ 岁/.test(b.sections[4].t), '末段标出当前大限宫与起止岁数');
  ok(/化忌最后落在.{1,4}宫/.test(b.sections[4].t), '末段标出化忌的落宫');
  const all = JSON.stringify(b);
  eq((all.match(/一定会|必然|注定|肯定会/g) || []).length, 0, '紫微总结同样不下断语');
}

// ── 六·五、对话侧也先给人话（模型照这段复述，就不会一开口是术语表）──
{
  const r = compute({ ...SHE, hourUnknown: true });
  const txt = renderText(r);
  ok(txt.startsWith('【先说结论】'), '对话文本以「先说结论」开头');
  ok(txt.indexOf('先说结论') < txt.indexOf('【四柱】'), '人话在四柱之前');
  ok(!/12:00/.test(txt), '对话文本同样不含 12:00');
}

// ── 七、异常输入不产出半成品 ─────────────────────────────
{
  ok(plainSummary(null) === null, '空输入返回 null');
  ok(plainSummary({ system: 'liuyao' }) === null, '连卦都没有时不硬凑总结');
}

// ── 七·五、问事五类 + 合盘 + 运势：都要有第一屏，且不许出现 undefined ──
// 这一组以前根本没有：八字紫微之外七个体系一律不给总结，用户点开六爻先看到的是
// 一整屏术语。断言盯三件事——给得出来、字段不留 undefined、结论不越界。
{
  const CASES = {
    liuyao: { system: 'liuyao', datetime: '2026-11-01T22:10', lines: [9, 7, 8, 8, 7, 6], question: '这份工作要不要接', direction: 'career' },
    meihua: { system: 'meihua', mode: 'time', datetime: '2026-11-01T22:10', question: '这周能不能谈成' },
    daliuren: { system: 'daliuren', datetime: '2026-11-01T22:10', question: '这笔钱能不能收回来' },
    qimen: { system: 'qimen', datetime: '2026-11-01T22:10', question: '下周出差顺不顺利' },
    tarot: { system: 'tarot', count: 3, question: '要不要换工作' },
    hepan: { system: 'hepan', datetime: '1990-05-12T14:30', gender: 'male', partner: { datetime: '1992-08-03T09:20', gender: 'female' } },
    trend: { system: 'trend', datetime: '1990-05-12T14:30', gender: 'female', asOf: '2026-11-02' },
  };
  for (const [name, input] of Object.entries(CASES)) {
    const r = compute(input);
    const b = r.brief;
    ok(!!b && !!b.lead, `${name}：生成了第一屏总结`);
    if (!b) continue;
    const all = JSON.stringify(b);
    ok(!/undefined|null|NaN/.test(all), `${name}：文字里没有 undefined / null / NaN 漏出来`);
    ok((b.sections || []).length >= 1 && b.sections.every((s) => s.h && s.t && s.t.length >= 10), `${name}：每段都有标题且不是一句敷衍`);
    ok((b.advice || []).length >= 1, `${name}：至少给一条可做的事`);
    ok(/不是断语/.test(b.footer || ''), `${name}：结尾写明「不是断语」`);
    ok(!/一定会|必然|注定|百分之百/.test(all), `${name}：不下绝对化断语`);
    // 问事类必须回显用户问的那句话，否则第一屏读起来和用户没关系
    if (input.question) ok(b.lead.includes(input.question), `${name}：总纲回显了用户的问题`);
  }
}

// ── 七·五补、奇门甲日：甲隐六仪，日干要遁成旬首六仪才落宫，不能留残句 ──
{
  // 甲辰日、庚午时：日干甲在盘面上不出现，须按旬首遁到壬（甲辰壬）落离宫。
  const jia = compute({ system: 'qimen', datetime: '2000-06-15T12:00', question: '今年事业' }).brief;
  ok(!!jia && /甲（遁壬）/.test(jia.lead), '日干甲标出遁壬，读者能对回盘面', jia && jia.lead);
  ok(!/门与宫的关系没算到|盘中取不到/.test(jia.lead), '甲日总纲不再出残句', jia && jia.lead);
  ok(/落在离宫/.test(jia.lead), '遁壬落到离宫（甲辰旬首壬）', jia && jia.lead);
  ok(/你这边门与宫是宫生门/.test(jia.lead), '甲这一侧给出门宫关系', jia && jia.lead);

  // 甲子日遁戊；顺带确认非甲的日子不变。
  const jiazi = compute({ system: 'qimen', datetime: '2024-01-01T06:00' }).brief;
  ok(/甲（遁戊）/.test(jiazi.lead) && /落在兑宫/.test(jiazi.lead), '甲子日遁戊落兑宫', jiazi && jiazi.lead);
  const normal = compute({ system: 'qimen', datetime: '2026-11-01T22:10' }).brief;
  ok(/日干 己 /.test(normal.lead) && /你这边门与宫是宫生门/.test(normal.lead), '非甲日文案保持原样', normal && normal.lead);
}

// ── 七·六、六爻停在「综合」：没有用神也要给世应版，并说清为什么 ──
{
  const base = { system: 'liuyao', datetime: '2026-11-01T22:10', lines: [9, 7, 8, 8, 7, 6], question: '今年能换个岗位吗', direction: 'general' };
  const gen = compute(base);            // 显式选综合（不传方向会自动按问题判断），取不到用神
  ok(!gen.useGod, '综合方向确实不取用神（前提成立）');
  const g = gen.brief;
  ok(!!g && !!g.lead, '没有用神时仍给出世应版总结');
  ok(/世爻/.test(g.sections[0].t) && /应爻/.test(g.sections[1].t), '世应各占一段');
  ok(/没有取用神|未指定所问之事/.test(g.lead + g.caveat), '把「为什么没有结论」写明白');
  ok(/询问方向/.test(g.advice[0]), '第一条建议是让用户补选方向（下一步明确）');
  // 爻位是「第几爻」，不是「几爻动」——写成 "1、6 爻动" 会被读成六个爻在动
  ok(/第 1、6 爻动/.test(g.lead), '动爻写清是第几爻', g.lead);
  ok(g.chips.includes('2 爻动'), '标签里的动爻数量与爻位对得上', g.chips.join('/'));

  // 选上方向之后必须切换到用神版，两种版本不能同时出现
  const car = compute({ ...base, direction: 'career' }).brief;
  ok(/官鬼/.test(car.lead), '选定方向后改看用神（官鬼）');
  ok(!/没有取用神/.test(car.lead), '用神版不再说「没有取用神」');
}

// ── 七·七、命盘方向与问事类型的映射：财运/学业也要取到现实核对清单 ──
{
  const base = { system: 'liuyao', datetime: '2026-11-01T22:10', lines: [9, 7, 8, 8, 7, 6] };
  for (const [dir, word] of [['wealth', '合同'], ['career', '职责'], ['study', '职责']]) {
    const b = compute({ ...base, direction: dir }).brief;
    ok(!!b, `${dir}：有总结`);
    if (!b) continue;
    ok(b.advice.length >= 2, `${dir}：带上了现实核对清单（不止一条空建议）`);
    ok(new RegExp(word).test(b.advice.join('')), `${dir}：清单落到「${word}」这类具体事上`);
  }
}

// ── 七·八、运势的「现在」由 asOf 决定，引擎不许读挂钟 ──────────
{
  const base = { system: 'trend', datetime: '1990-05-12T14:30', gender: 'female' };
  const a = compute({ ...base, asOf: '2026-11-02' }).brief;
  const b = compute({ ...base, asOf: '2026-11-02' }).brief;
  eq(JSON.stringify(a), JSON.stringify(b), '同一条线两次生成完全一致（不依赖当下时刻）');
  ok(/你现在 37 岁（2026 年）/.test(a.lead), '按 asOf 标出当前年龄与年份');
  ok(/第 \d+ 年/.test(a.lead), '写清在这一步里走到第几年');
  // 换一个 asOf，位置必须跟着变——否则等于又把年份写死了
  const c = compute({ ...base, asOf: '2031-06-01' }).brief;
  ok(/你现在 42 岁（2031 年）/.test(c.lead), '换 asOf 位置随之变化');
  // 不给 asOf：不许猜「现在」，并且要说明为什么不标
  const d = compute(base).brief;
  ok(!/你现在/.test(d.lead), '没给 asOf 时不假装知道现在几点');
  ok(/没给当前日期/.test(d.lead), '没给 asOf 时说明原因（不让读者以为是漏写）');
}

// ── 八、渲染：方框必须在盘面之前，且只出现一次 ───────────
{
  const sandboxWindow = {};
  new Function('window', fs.readFileSync(path.join(root, 'src', 'panel-kit.js'), 'utf8'))(sandboxWindow);
  const PP = sandboxWindow.__PP;

  const RENDER = [
    ['bazi', 'baziHTML', { system: 'bazi', datetime: '1996-12-14T08:00', gender: 'female', address: '安徽池州', hourUnknown: true }],
    ['ziwei', 'ziweiHTML', { system: 'ziwei', datetime: '1996-12-14T08:00', gender: 'female', address: '安徽池州' }],
    ['liuyao', 'liuyaoHTML', { system: 'liuyao', datetime: '2026-11-01T22:10', lines: [9, 7, 8, 8, 7, 6], question: '要不要接', direction: 'career' }],
    ['meihua', 'meihuaHTML', { system: 'meihua', mode: 'time', datetime: '2026-11-01T22:10', question: '能不能成' }],
    ['daliuren', 'daliurenHTML', { system: 'daliuren', datetime: '2026-11-01T22:10', question: '钱能不能回来' }],
    ['qimen', 'qimenHTML', { system: 'qimen', datetime: '2026-11-01T22:10', question: '出差顺不顺' }],
    ['tarot', 'tarotHTML', { system: 'tarot', count: 3, question: '换不换工作' }],
    ['hepan', 'hepanHTML', { system: 'hepan', datetime: '1990-05-12T14:30', gender: 'male', partner: { datetime: '1992-08-03T09:20', gender: 'female' } }],
    ['trend', 'trendHTML', { system: 'trend', datetime: '1990-05-12T14:30', gender: 'female', asOf: '2026-11-02' }],
  ];
  for (const [sys, fn, input] of RENDER) {
    const r = compute(input);
    const html = PP[fn](r);
    const bi = html.indexOf('class="mp-br"');
    const pi = html.search(/<div class="pp|<section class="mp-kline/);
    ok(bi >= 0, `${sys}：渲染出总结方框`);
    ok(bi < pi, `${sys}：方框在盘面之前（先给结论，再给依据）`);
    eq((html.match(/class="mp-br"/g) || []).length, 1, `${sys}：方框只渲染一次`);
    ok(html.includes('不是断语'), `${sys}：方框带免责尾句`);
    ok(!/undefined/.test(html), `${sys}：渲染结果里不许有 undefined`);
  }
  // 没有 brief 时不渲染空壳
  ok(PP.summaryHTML(null) === '' && PP.summaryHTML({}) === '', '没有总结时不渲染空壳');
  ok(PP.briefHTML(null) === '' && PP.briefHTML({}) === '', 'briefHTML 对空结果返回空串');

  // 太乙首屏只留人话段，考据段（含积年）收进折叠；别的体系没有 fold 就照旧全铺
  {
    const ty = compute({ system: 'taiyi', datetime: '2026-12-11T12:00' }).brief;
    const folded = ty.sections.filter((s) => s.fold);
    const shown = ty.sections.filter((s) => !s.fold);
    ok(folded.length >= 4, `太乙：${folded.length} 段考据标了折叠`);
    ok(shown.some((s) => /落在哪一宫/.test(s.h)) && shown.some((s) => /卦象吉凶/.test(s.h)), '太乙：落宫与卦象吉凶留在首屏');
    ok(folded.some((s) => /积年/.test(s.t)) && folded.some((s) => /定目|三基/.test(s.h)), '太乙：积年与定目三基收进折叠');
    const html = PP.summaryHTML(ty);
    ok(/<details class="mp-br-more">/.test(html), '太乙：渲染出折叠区');
    ok(!/<details[^>]*open/.test(html), '太乙：折叠默认收起');
    const foldBlock = html.slice(html.indexOf('<details class="mp-br-more">'));
    ok(/积年/.test(foldBlock) && html.indexOf('mp-br-lead') < html.indexOf('<details'), '太乙：考据在折叠区、总纲在前');
    // 别的体系不该凭空多出折叠区
    const mhHtml = PP.summaryHTML(compute({ system: 'meihua', mode: 'time', datetime: '2026-11-01T22:10' }).brief);
    ok(!/mp-br-more/.test(mhHtml), '梅花：没有 fold 字段就不出折叠区');
  }

  // 八字页把 K 线整块接在下面：那一页最上面已经有八字本人话，K 线不能再顶一个方框
  {
    const t = compute({ system: 'trend', datetime: '1990-05-12T14:30', gender: 'female', asOf: '2026-11-02' });
    ok(PP.trendHTML(t).includes('class="mp-br"'), '单独看运势：K 线自带人话方框');
    const inline = PP.trendHTML(t, { brief: false });
    ok(!inline.includes('class="mp-br"') && inline.includes('mp-kline'), '嵌在八字页：K 线不再重复方框');
  }
}

// ── 七·七、冷门体系建议随盘走：大六壬 / 梅花 / 奇门不再写死 ──
{
  // 同一体系换盘，advice 必须变；写死模板时三条断言全挂
  const pairs = [
    ['daliuren', { system: 'daliuren', datetime: '2026-11-01T22:10', question: '钱能不能收回来' },
      { system: 'daliuren', datetime: '2026-11-15T09:00', question: '工作调动' },
      /末传是(妻财|官鬼|父母|子孙|兄弟)/],
    ['meihua', { system: 'meihua', mode: 'time', datetime: '2026-11-01T22:10', question: '能否谈成' },
      { system: 'meihua', mode: 'time', datetime: '2026-11-15T09:00', question: '出行' },
      /体用是「(用生体|体生用|用克体|体克用|)/],
    ['qimen', { system: 'qimen', datetime: '2026-11-01T22:10', question: '出差' },
      { system: 'qimen', datetime: '2026-11-15T09:00', question: '求财' },
      /事情那边落(休|生|伤|杜|景|死|开|惊)门/],
  ];
  for (const [name, a, b, re] of pairs) {
    const ba = compute(a).brief, bb = compute(b).brief;
    ok(re.test(ba.advice.join('')), `${name}：建议点出盘面事实（不是死模板）`);
    ok(ba.advice.join('') !== bb.advice.join(''), `${name}：换盘后建议跟着变`);
    ok(ba.advice.length >= 2 && ba.advice.every((s) => s.length >= 8), `${name}：建议条数与长度够`);
  }
  // 大六壬末传六亲翻成对应方向：末传父母 → 文书流程
  const fu = compute({ system: 'daliuren', datetime: '2026-11-15T09:00', question: '工作调动' }).brief;
  ok(/父母/.test(fu.advice[0]) && /文书|材料|答复/.test(fu.advice[0]), '大六壬：末传父母的建议落到文书流程');
}

if (fails.length) {
  console.log(`\nFAIL ${fails.length} 项：`);
  for (const f of fails.slice(0, 12)) console.log('  -', f);
  process.exit(1);
}
console.log(`\nPASS 顶部人话总结 ${pass} 项断言`);
