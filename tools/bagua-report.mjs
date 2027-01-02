// 生成 B5 报告：出身 / 学历 / 大运 / 逐年 四章 + 依据链附录（v7 §3.7）。
//
// 数据来源只有一个：已装插件（或本仓）的 metaphysics_chart 工具返回的 `bagua` 负载，
// 本脚本只做排版，不重算、不判断。用法：
//   node tools/bagua-report.mjs --datetime 1997-09-19T08:00 --gender male --address 北京 \
//     --years auto --window 2 --out "D:\玄学\1997-09-19-已历经分析.md"
//
// 兼容旧写法：位置参数视为输出路径；`--args 时间,性别,地址` 一次给三项；`--entry` 指定入口。
// 计划 §9 的六个开关（--datetime/--gender/--address/--years/--window/--out）必须生效：
// 曾经这些开关被静默忽略，换盘请求会按默认盘出报告（错得很安静），故此处显式校验、未知开关直接报错。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { BAGUA_CORE } from '../engine/bagua-core.js';

// 气卦取法的中文名（负载里是 wuxing，直接印出来是拼音，报告要给人看）
const YIFA_NAME = { wuxing: '五行法（干支五行 → 卦）' };
const guaName = (k) => (k && BAGUA_CORE[k] ? BAGUA_CORE[k].name : '—');

const root = path.resolve(import.meta.dirname, '..');
const KNOWN = new Set(['out', 'datetime', 'gender', 'address', 'years', 'window', 'args', 'entry', 'topics', 'study-until']);
const studyUntilRaw = (() => { const i = process.argv.slice(2).indexOf('--study-until'); return i >= 0 ? process.argv.slice(2)[i + 1] : undefined; })();
const studyUntil = studyUntilRaw === undefined ? NaN : Number(studyUntilRaw);
const argv = process.argv.slice(2);
const flagOf = (name) => {
  const i = argv.indexOf(`--${name}`);
  return i >= 0 && i + 1 < argv.length ? argv[i + 1] : undefined;
};
const positional = [];
for (let i = 0; i < argv.length; i += 1) {
  const cur = argv[i];
  if (!cur.startsWith('--')) { positional.push(cur); continue; }
  const name = cur.slice(2);
  if (!KNOWN.has(name)) {
    console.error(`未知参数 ${cur}；可用：--out --datetime --gender --address --years --window --topics --entry --args`);
    process.exit(2);
  }
  i += 1; // 跳过该开关的取值
}

const outFile = path.resolve(
  flagOf('out') || positional[0] || path.join(root, '先后天八卦-目标盘-报告.md'),
);
const preset = flagOf('args') ? flagOf('args').split(',') : [];
const datetime = flagOf('datetime') || preset[0] || '1997-09-19T08:00';
const gender = flagOf('gender') || preset[1] || 'male';
const address = flagOf('address') || preset[2] || '北京';
const years = flagOf('years') || 'past';
const windowFlag = flagOf('window');
const windowWidth = windowFlag === undefined ? 2 : Number(windowFlag);

if (!['male', 'female'].includes(gender)) {
  console.error(`--gender 只接受 male/female，收到 ${gender}`);
  process.exit(2);
}
if (!['auto', 'past', 'none'].includes(years) && !/^\d{4}-\d{4}$/.test(years)) {
  console.error(`--years 只接受 auto/past/YYYY-YYYY，收到 ${years}`);
  process.exit(2);
}
if (![1, 2, 3].includes(windowWidth)) {
  console.error(`--window 只接受 1/2/3，收到 ${windowFlag}`);
  process.exit(2);
}

// --entry：从「已装插件」的路径载入（B5 要用工具真实输出；默认走本仓 index.js）
const entryFile = flagOf('entry') ? path.resolve(flagOf('entry')) : path.join(root, 'index.js');

// --topics：报告按议题过滤（计划 §B1-2「报告注明已按议题过滤：<key>」）；非法 key 直接报错，不静默忽略
const topicsFlag = flagOf('topics');
const topics = topicsFlag ? topicsFlag.split(',').map((s) => s.trim()).filter(Boolean) : [];
const { TOPIC_KEYS } = await import(pathToFileURL(path.join(root, 'engine', 'bagua-topics.js')).href);
const badTopic = topics.filter((k) => !TOPIC_KEYS.includes(k));
if (badTopic.length) {
  console.error(`--topics 只接受 ${TOPIC_KEYS.join('/')}，收到 ${badTopic[0]}`);
  process.exit(2);
}

const { apply } = await import(pathToFileURL(entryFile).href);
const tools = [];
apply({ tools: { register: (d) => { tools.push(d); return () => {}; } }, effect: (f) => f() });
const chart = tools.find((t) => t.name === 'metaphysics_chart');

const args = {
  system: 'bazi',
  datetime,
  gender,
  address,
  baguaCard: 'full',
  baguaYears: years, // 报告默认 past：要覆盖童年区间，从出生年起
  baguaWindow: windowWidth,
  ...(topics.length ? { baguaTopics: topics } : {}),
  ...(Number.isInteger(studyUntil) ? { studyUntil } : {}),
};
const r = await chart.execute(args);
if (!r.bagua) {
  console.error(`工具未返回 bagua 层：${r.baguaError || '未知原因'}`);
  process.exit(1);
}
const b = r.bagua;
const L = [];
const push = (...xs) => L.push(...xs);

const civil = r.input && r.input.civil ? r.input.civil : {};
const birth = `${civil.year}-${String(civil.month).padStart(2, '0')}-${String(civil.day).padStart(2, '0')} ${String(civil.hour).padStart(2, '0')}:${String(civil.minute || 0).padStart(2, '0')}`;
const pillars = ['year', 'month', 'day', 'hour'].map((k) => b.pillars[k]).filter(Boolean)
  .map((p) => `${p.label}${p.ganzhi}`).join(' ');

push(`# 先后天八卦 × 八字 · 取象层版本报告`, '');
push(`- 盘：${birth}（${gender === 'female' ? '女' : '男'}）· ${address || '未填地址'}`);
push(`- 四柱：${pillars}`);
push(`- 日主：${r.dayMaster ? r.dayMaster.stem + r.dayMaster.element : '—'}｜旺衰：${r.strength ? r.strength.level : '—'}｜格局：${r.frame && r.frame.primaryName ? r.frame.primaryName : '—'}`);
push(`- 用神：喜 ${(r.frame && r.frame.yongshen ? r.frame.yongshen.favor : []).join('/') || '—'}｜忌 ${(r.frame && r.frame.yongshen ? r.frame.yongshen.avoid : []).join('/') || '—'}`);
push(`- 取象层版本：${b.version}（${YIFA_NAME[b.yifa] || b.yifa}）｜影子盘 ${r.shortId || '—'}`);
push('', `> ${b.notes && b.notes[0] ? b.notes[0] : '本层为取象增益，不改旺衰、格局、用神与吉凶判定'}`, '');

// ── 第一章 出身背景 ───────────────────────────────────────────
push('## 第一章　出身背景', '');
if (b.origin) {
  push(`**层级**：${b.origin.level}（置信度：${b.origin.confidence}）`, '');
  push('**依据**：');
  for (const x of b.origin.basis) push(`- ${x}`);
  push('', '**关键宫位**：');
  for (const p of b.origin.palaces) {
    push(`- ${p.palace}（${p.label || p.pillar}）${p.ganzhi}｜十神 ${p.tenGod || '—'}｜藏 ${p.hidden.map((h) => `${h.stem}${h.tenGod}`).join('/') || '无'}｜印 ${p.yin ? '有' : '无'}${p.shensha.length ? `｜神煞 ${p.shensha.join('/')}` : ''}`);
  }
  push('', `**紫微**：${b.origin.ziweiTone}`, '');
} else push('（本盘未取到出身判据）', '');

// ── 第二章 学历 ──────────────────────────────────────────────
push('## 第二章　学历与考运', '');
if (b.education) {
  push(`**区间**：${b.education.range}（置信度：${b.education.confidence}）`, '');
  push('**依据**：');
  for (const x of b.education.basis) push(`- ${x}`);
  push('', '**考运年**：');
  for (const e of b.education.examYears) {
    if (e.stage === 'postgrad') {
      push(`- 22–25 岁（${e.from}–${e.to}）：${e.evidence.join('；')}`);
    } else {
      push(`- ${e.year} ${e.gz} ${e.stage === 'middle' ? '中考' : '高考'}：评级 ${e.rating}${e.tier === '降一档' ? '（该年伤印，降一档）' : ''}${e.shifted ? `（原落点 ${e.originalYear} 无文书象，顺延一年）` : ''}`);
      push(`  - ${e.evidence.join('；')}`);
    }
  }
  push('', `**紫微**：${b.education.ziweiTone}`, '');
} else push('（本盘未取到学历判据）', '');

// ── 第三章 大运 ──────────────────────────────────────────────
push('## 第三章　大运（每步总述）', '');
push('| 步 | 大运 | 年龄 | 十神 | 评级 | 主题 | 关键关系 |', '|---|---|---|---|---|---|---|');
for (const s of b.dayunSections || []) {
  push(`| ${s.step} | ${s.gz} | ${s.ages[0]}–${s.ages[1]} | ${s.tg} | ${s.rating || '—'} | ${s.theme} | ${s.keyRelations.join('、') || '—'} |`);
}
push('');

// 事业线（v10）：作为第三章子节，保住「四章 + 附录 A/B」的结构不被改编
if (b.careerLine && Array.isArray(b.careerLine.rows) && b.careerLine.rows.length) {
  const cl = b.careerLine;
  push('### 事业线（逐年 进／守／退）', '');
  push(`> ${cl.note}`, '');
  push('| 年 | 干支 | 评级 | 大运 | 进/守/退 | 关键关系 | 高/中/低 |', '|---|---|---|---|---|---|---|');
  for (const row of cl.rows) {
    push(`| ${row.year} | ${row.gz} | ${row.rating} | ${row.dayun} | ${row.motion} | ${(row.keyRelations || []).join('、') || '—'} | ${row.tiers.高}/${row.tiers.中}/${row.tiers.低} |`);
  }
  push('');
}

// 事件层（v11）：把逐年落成「哪一类事 + 往哪走 + 把握」，与总览分开，避免和四栏块混淆
if (b.events && Array.isArray(b.events.rows) && b.events.rows.length) {
  push('### 事件层（逐年：财／工作／婚／健康／家）', '');
  push(`> ${b.events.note}`, '');
  push('| 年 | 干支 | 评级 | 财·进 | 财·出（含量级） | 工作／学业 | 婚／感情 | 健康 | 家 | 应期月 |', '|---|---|---|---|---|---|---|---|---|---|');
  // 默认值（维持/平稳/学业平稳）显示为「—」：空白＝这一年这一格没大事
  const isDefault = (s) => ['维持/平稳', '学业平稳', '—'].includes(s);
  // 三个维度分开写（类型｜方向·量级·把握），避免「中」既是量级又是把握
  const DIRS = { 出: '支出', 进: '进账', '出（换资产）': '支出换资产', '出(换资产)': '支出换资产' };
  const SCALES = { 大: '大额', 中: '中额', 小: '小额' };
  const cell = (d, withScale) => {
    if (!d || !d.type || isDefault(d.type)) return '—';
    const dir = d.dir ? (DIRS[d.dir] || String(d.dir).replace(/[（）()]/g, '')) : '';
    const scale = withScale && d.scale ? (SCALES[d.scale] || d.scale) : '';
    const head = [dir, scale].filter(Boolean).join('·');
    const detail = d.detail ? `（${d.detail}）` : '';
    const effect = d.effect ? `→${d.effect}` : '';
    return `${d.type}${detail}${effect}｜${head ? `${head}·` : ''}把握${d.prob}`;
  };
  for (const e of b.events.rows) {
    const rawMain = e.primary || (e.track === 'study' ? e.study : e.work);
    const main = (!rawMain || isDefault(rawMain.type)) ? '—' : `${rawMain.type}｜把握${rawMain.prob}${e.track === 'study' ? '（学业）' : ''}`;
    const months = Array.isArray(e.months) && e.months.length ? e.months.join('、') : '未取';
    push(`| ${e.year} | ${e.gz} | ${e.rating} | ${cell(e.wealthIn, false)} | ${cell(e.wealthOut, true)} | ${main} | ${cell(e.marriage, false)} | ${cell(e.health, false)} | ${cell(e.family, false)} | ${months} |`);
  }
  // 依据附录：每格挂的那条关系（柱位/卦/过程/果/分/档）——不进正文，只做可追溯
  const srcRows = [];
  for (const e of b.events.rows) {
    for (const [key, label] of [['wealthIn', '财·进'], ['wealthOut', '财·出'], ['primary', '工作/学业'], ['marriage', '婚'], ['health', '健康'], ['family', '家']]) {
      const cell = e[key];
      if (!cell || !cell.source) continue;
      const s = cell.source;
      srcRows.push(`| ${e.year} | ${label} | ${cell.type} | ${s.relation} | ${s.members.join('/')} | ${(s.gua && `${s.gua.wei || '—'}/${s.gua.qi || '—'}`) || '—'} | ${s.process || '—'} | ${s.result || '—'} | ${s.score} | ${s.tier || '—'} |`);
    }
  }
  if (srcRows.length) {
    push('### 事件层依据（每格挂的那条关系）', '');
    push('| 年 | 格 | 结论 | 关系 | 柱位 | 卦（位／气） | 过程 | 果 | 分 | 档 |', '|---|---|---|---|---|---|---|---|---|---|');
    for (const row of srcRows) push(row);
    push('');
  }  const sc = b.events.school;
  if (sc) push('', `学业判定：印 ${sc.yin}｜财 ${sc.cai}｜官杀 ${sc.guan}｜比劫 ${sc.bijie}｜早入社会倾向 **${sc.early}**${sc.basis.length ? `｜${sc.basis.join('；')}` : ''}`);
  push('');
}

// ── 第四章 逐年 ──────────────────────────────────────────────
push('## 第四章　逐年（总览 + 细节）', '');
// 计划 B1-2：「报告注明已按议题过滤：<key>」——过滤了却不写明，读者会以为这就是全量关系。
// 注记只在 payload 的 `tf.note` 里（引擎唯一实现）；100% 保留时那里会写「无筛除」，此处不再自己拼串。
const tf = b.years.topicFilter;
const filterNote = (tf && tf.note) || '';
push(`区间 ${b.years.from}–${b.years.to}（${b.years.items.length} 年，${b.years.mode}，应期月窗口 ${b.years.window}）${filterNote}`, '');
push('| 年 | 干支 | 评级 | 本年最重一件事 | 关键关系 |', '|---|---|---|---|---|');
for (const y of b.years.items) {
  const keys = Array.isArray(y.p0Relations) && y.p0Relations.length ? y.p0Relations.slice(0, 3) : (y.blocks[0] ? [y.blocks[0].relation] : []);
  const evRow = (b.events && b.events.rows || []).find((x) => x.year === y.year);
  const brief = eventBrief(evRow) || '—';
  push(`| ${y.year} | ${y.gz} | ${y.rating || '—'} | ${brief} | ${keys.join('、') || '—'} |`);
}
push('');
for (const y of b.years.items) {
  if (!y.blocks.length) {
    push(`### ${y.year} ${y.gz} · ${y.rating}`, '', `本年未见判据命中的关系；评级 ${y.rating}（引擎原样）。`, '');
    continue;
  }
  push(`### ${y.year} ${y.gz} · 大运${y.dayun.gz} · ${y.rating}`, '');
  push('**四栏**', '');
  push(`- 人｜${y.columns.who}`);
  push(`- 事｜${y.columns.what}`);
  push(`- 时｜${y.columns.when.text}`);
  push(`- 地｜${y.columns.where.text}`);
  push('', '**关系块**', '');
  for (const blk of y.blocks) {
    push(`- ${blk.tier ? `【${blk.tier}】` : ``}${blk.relation} → 过程：${blk.process}｜果：${blk.result}｜应期：${(blk.yingqi || []).map((x) => `农历${x.month}月(${x.why})`).join('、') || '未取'}｜依据：${blk.reasons.join('/') || '无判据'}（分 ${blk.score}${blk.scoreParts ? `：${Object.entries(blk.scoreParts).map(([k, v]) => `${k}${v}`).join(' ')}` : ''}）`);
  }
  // §3.6：P2（单纯生克）**只给一行计数**；对话层已有此行，报告层此前缺（报告与对话不同源）
  if (y.p2Count > 0) push(`- 另有单纯生克 ${y.p2Count} 条（只计数，不展开）`);
  push('', `**结论**：${y.conclusion}`, '');
}
push('');

// ── 附录 A 依据链 ────────────────────────────────────────────
// 计划 §9 要求每条关系带「端、卦、规则 id、评级引用」四样，缺一不可追溯；
// 表头一度写着「十神」而单元格里并没有十神，故此处按实际字段重写列名。
push('## 附录 A　依据链', '');
push('每一年的判定链：柱位两端 → 关系 → 卦 → 规则 id → 判据 → 分数 → 评级；取象层只在上游事实之上叠加解释。', '');
push('| 年 | 档 | 关系 | 两端（柱·干支·气卦） | 卦（位／气） | 规则 id | 判据 | 分 | 评级（年／大运） | 紫微 |', '|---|---|---|---|---|---|---|---|---|---|');
for (const y of b.years.items) {
  for (const blk of y.blocks) {
    const w = blk.where || {};
    const gua = `${guaName(w.weiGua)}／${guaName(w.qiGua)}`;
    const rules = Array.isArray(blk.basis) && blk.basis.length ? blk.basis.join('/') : '—';
    // 年评级与大运评级是两套口径，必须各自带前缀，否则「忌／大吉」会被读成自相矛盾
    const rating = `年${y.rating || '—'}｜运${(y.dayun && y.dayun.rating) || '—'}`;
    const zw = blk.scoreParts && blk.scoreParts.ziwei !== undefined ? blk.scoreParts.ziwei : '—';
    push(`| ${y.year} | ${blk.tier || `—`} | ${blk.relation} | ${blk.who} | ${gua} | ${rules} | ${blk.reasons.join('/') || '无'} | ${blk.score} | ${rating} | ${zw} |`);
  }
}
push('');
if (b.cause) {
  push('**因行（病药）**：', '', `- ${b.cause.text.replace(/^因｜/, '')}`);
  if (b.cause.method) push(`- 口径：${b.cause.method}`);
  if (b.cause.detail) push(`- 实测：${b.cause.detail}`);
  push('');
}
if (b.childhood) {
  push('**童年筛查**：', '');
  push(`- 区间：${b.childhood.range.from}–${b.childhood.range.to}｜命中 ${b.childhood.expanded.length} 年`);
  for (const x of b.childhood.expanded) push(`  - ${x.year} ${x.gz}（${x.rating}）：${x.why.join('；')}`);
  for (const bg of b.childhood.background) push(`- 背景·${bg.label}：${bg.text}（依据：${bg.basis}）`);
  push('');
}

// ── 附录 B 参数与口径 ────────────────────────────────────────
push('## 附录 B　参数与口径', '');
push('**取法**', '');
push(`- 气卦：${YIFA_NAME[b.yifa] || b.yifa}；位卦：24 山（与风水的山向同一张表），两者并列并标注「气位同／分」`);
push('- 六亲：只取 1–2 位，按议题推断或由 baguaKin 指定；神煞只取桃花／羊刃／驿马／华盖，每卡 ≤2 枚，诉讼不取');
push(`- 范围：逐年 ${b.years.from}–${b.years.to}（${b.years.mode}），应期月窗口 ${b.years.window}`, '');
push('**开关**', '');
push(`- baguaCard=${args.baguaCard}｜baguaYears=${args.baguaYears}｜baguaWindow=${args.baguaWindow}`
  + `｜baguaTopics=${args.baguaTopics ? [].concat(args.baguaTopics).join('/') : '按议题推断'}`
  + `｜baguaKin=${args.baguaKin ? [].concat(args.baguaKin).join('/') : '未指定'}`, '');
push('**评级来源**', '');
push('- 年度与运程评级一律取引擎原值（大运 `luck.tier`、流年 `rating`），本层只在其上叠加解释，不改旺衰、格局、用神与吉凶判定');
push(`- 取象层版本 ${b.version}；紫微只作排序第二键（关系项 1 分宫位＋1 分方位），不进规则分`, '');
push(`*生成时间：${new Date().toISOString().slice(0, 19).replace('T', ' ')}；入口 ${entryFile}；参数 ${args.baguaCard}/${args.baguaYears}/${args.baguaWindow}。*`);

fs.writeFileSync(outFile, `${L.join('\n')}\n`, 'utf8');
const bytes = fs.statSync(outFile).size;
console.log(`written: ${outFile}（${bytes} 字节，${L.length} 行，逐年 ${b.years.items.length} 年）`);

/** 事件层 → 总览一句话：按「婚 → 学业/工作 → 财出 → 财进 → 健康 → 家」取最重的两件 */
function eventBrief(e) {
  if (!e) return '';
  const cand = [];
  const push = (rank, label, cell, extra) => {
    if (!cell || !cell.type || cell.type === '—' || /维持|平稳/.test(cell.type)) return;
    cand.push({ rank, text: `${label}：${cell.type}${extra ? `（${extra}）` : ''}`, w: cell.prob === '高' ? 0 : cell.prob === '中' ? 1 : 2 });
  };
  const SCALES = { 大: '大额', 中: '中额', 小: '小额' };
  push(0, '婚', e.marriage);
  push(1, e.track === 'study' ? '学业' : '工作', e.primary);
  push(2, '财出', e.wealthOut, e.wealthOut && SCALES[e.wealthOut.scale]);
  push(3, '财进', e.wealthIn);
  push(4, '健康', e.health);
  push(5, '家', e.family);
  return cand.sort((a, b) => a.w - b.w || a.rank - b.rank).slice(0, 2).map((x) => x.text).join(' ');
}