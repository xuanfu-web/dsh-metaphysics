// 双盘对比 + 逐项对照解读（小程序原生数据层）
// 口径同网页版 src/panel-kit.js 的 compareBodyHTML：只比机械口径（四柱、日主、强弱、喜用、五行分量），
// 不下「合不合适」的断语；第二张盘走同一个 engine.compute，不复制任何命理规则。
// 用法：const out = computeCompare(E, baseR, { date, time, gender }); 失败时 { ok:false, error }。

const EL_COLOR = { 木: '#176d3f', 火: '#a02222', 土: '#683f27', 金: '#7d6f12', 水: '#18558b' };
const ELC = { 木: 'wood', 火: 'fire', 土: 'earth', 金: 'metal', 水: 'water' };
const WX = ['木', '火', '土', '金', '水'];
const SHENG = { 木: '火', 火: '土', 土: '金', 金: '水', 水: '木' };
const KE = { 木: '土', 土: '水', 水: '火', 火: '金', 金: '木' };
const SEASON_EL = { 寅: '木', 卯: '木', 巳: '火', 午: '火', 申: '金', 酉: '金', 亥: '水', 子: '水', 辰: '土', 戌: '土', 丑: '土', 未: '土' };

function str(v) { return v == null ? '' : String(v); }

/** 日主五行之间的关系说法：同 / 我生 / 生我 / 我克 / 克我 */
function cmpRelation(a, b) {
  if (!a || !b) return '';
  if (a === b) return '同属' + a;
  if (SHENG[a] === b) return `${a}生${b}`;
  if (SHENG[b] === a) return `${b}生${a}`;
  if (KE[a] === b) return `${a}克${b}`;
  if (KE[b] === a) return `${b}克${a}`;
  return '';
}

/** 对方生辰入参校验与归一化：日期容错 1995-01-01 / 1995/1/1 / 19950101，真日期、1900–2100 年 */
function parsePartner(input) {
  const raw = input || {};
  const dateRaw = str(raw.date).trim();
  let date = '';
  const dm = /^(\d{4})[-/.]?(\d{1,2})[-/.]?(\d{1,2})$/.exec(dateRaw);
  if (dm) {
    const y = Number(dm[1]);
    const mo = Number(dm[2]);
    const dd = Number(dm[3]);
    const probe = new Date(Date.UTC(y, mo - 1, dd));
    if (y >= 1900 && y <= 2100 && probe.getUTCMonth() === mo - 1 && probe.getUTCDate() === dd) {
      date = `${y}-${String(mo).padStart(2, '0')}-${String(dd).padStart(2, '0')}`;
    }
  }
  if (!date) return { ok: false, error: '对方出生日期按 1995-01-01 这样填' };
  const tRaw = str(raw.time).trim();
  const tm = /^(\d{1,2}):(\d{2})/.exec(tRaw);
  let time = '12:00';
  if (tm) {
    const hh = Math.min(23, Number(tm[1]));
    const mm = Math.min(59, Number(tm[2]));
    time = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
  }
  const gender = raw.gender === 'female' ? 'female' : 'male';
  return { ok: true, date, time, gender, datetime: `${date}T${time}` };
}

function normNeutral(ys) {
  return (Array.isArray(ys && ys.neutral) ? ys.neutral : [])
    .map((x) => (typeof x === 'string' ? x : (x && x.element) || ''))
    .filter(Boolean);
}

function cardOf(r, tag, cls, label) {
  const dm = r.dayMaster || {};
  const ys = (r.frame && r.frame.yongshen) || {};
  const fav = Array.isArray(ys.favor) ? ys.favor.map(str).filter(Boolean) : [];
  const avo = Array.isArray(ys.avoid) ? ys.avoid.map(str).filter(Boolean) : [];
  const neu = normNeutral(ys);
  const four = ['year', 'month', 'day', 'hour'].map((k) => {
    const p = r.pillars && r.pillars[k];
    return p ? `${str(p.stem)}${str(p.branch)}` : '—';
  }).join('　');
  return {
    tag, cls, label,
    sex: (r.input && r.input.gender === 'male') ? '乾造' : '坤造',
    pillars: four,
    dm: str(dm.stem) + str(dm.element),
    dmEl: str(dm.element),
    dmCls: 'wx-' + (ELC[dm.element] || 'earth'),
    level: str((r.strength && r.strength.level) || ''),
    fav, avo, neu,
    favText: fav.join(' '),
    avoText: avo.join(' '),
    neuText: neu.join(' '),
  };
}

/**
 * 两盘对比主体：传入两张已排好的八字盘结果。
 * 返回可直接喂 WXML 的视图模型（不带 HTML），以及用于「复制对照」的纯文本。
 */
function buildCompare(a, b, meta) {
  if (!a || !b || !a.pillars || !b.pillars) return null;
  const ca = cardOf(a, '甲', 'a', '本盘');
  const cb = cardOf(b, '乙', 'b', '对比盘');

  const wa = WX.map((e) => Number(a.wuxing && a.wuxing[e]) || 0);
  const wb = WX.map((e) => Number(b.wuxing && b.wuxing[e]) || 0);
  const ta = wa.reduce((x, y) => x + y, 0) || 1;
  const tb = wb.reduce((x, y) => x + y, 0) || 1;
  const pa = wa.map((v) => v / ta);
  const pb = wb.map((v) => v / tb);
  const maxP = Math.max(...pa, ...pb) || 1;
  const wxRows = WX.map((e, i) => ({
    el: e,
    cls: 'wx-' + ELC[e],
    color: EL_COLOR[e],
    aW: Number(((pa[i] / maxP) * 100).toFixed(1)),
    bW: Number(((pb[i] / maxP) * 100).toFixed(1)),
    aPct: Math.round(pa[i] * 100),
    bPct: Math.round(pb[i] * 100),
  }));

  // 五行分布余弦相似度：只看形状像不像，不是吉凶
  const dot = pa.reduce((s, v, i) => s + v * pb[i], 0);
  const na = Math.sqrt(pa.reduce((s, v) => s + v * v, 0)) || 1;
  const nb = Math.sqrt(pb.reduce((s, v) => s + v * v, 0)) || 1;
  const sim = Math.round((dot / (na * nb)) * 100);
  const simWord = sim >= 92 ? '结构非常接近' : sim >= 78 ? '结构相近' : sim >= 60 ? '各有侧重' : '分布差异明显';

  const dmA = str(a.dayMaster && a.dayMaster.element);
  const dmB = str(b.dayMaster && b.dayMaster.element);
  const rel = cmpRelation(dmA, dmB);
  const top = (arr) => WX[arr.indexOf(Math.max(...arr))];
  const topA = top(wa);
  const topB = top(wb);
  const ysa = (a.frame && a.frame.yongshen) || {};
  const ysb = (b.frame && b.frame.yongshen) || {};
  const favA = ca.fav;
  const favB = cb.fav;
  const avoA = ca.avo;
  const avoB = cb.avo;
  const helpAB = favA.filter((e) => e === topB);
  const helpBA = favB.filter((e) => e === topA);
  const clashAB = avoA.filter((e) => e === topB);
  const clashBA = avoB.filter((e) => e === topA);

  const notes = [];
  notes.push({
    k: '日主', tone: '',
    text: `甲 ${dmA} · 乙 ${dmB}${rel ? `，${rel}` : ''}${a.strength && b.strength ? `；强弱为 甲${str(a.strength.level)} / 乙${str(b.strength.level)}` : ''}`,
  });
  notes.push({
    k: '五行', tone: '',
    text: `分布相似度 ${sim}%（${simWord}）；最旺的一行 甲为${topA}、乙为${topB}`,
  });
  if (helpAB.length || helpBA.length) {
    const parts = [];
    if (helpAB.length) parts.push(`甲喜${helpAB.join(' ')}，恰是乙最旺的一行`);
    if (helpBA.length) parts.push(`乙喜${helpBA.join(' ')}，恰是甲最旺的一行`);
    notes.push({ k: '互补', tone: 'g', text: parts.join('；') });
  }
  if (clashAB.length || clashBA.length) {
    const parts = [];
    if (clashAB.length) parts.push(`甲忌${clashAB.join(' ')}，而乙这一行最旺`);
    if (clashBA.length) parts.push(`乙忌${clashBA.join(' ')}，而甲这一行最旺`);
    notes.push({ k: '相冲', tone: 'r', text: parts.join('；') });
  }

  // ── 逐项对照解读：每项都从两盘实际取值出发，给一句能拿来观察的白话，不下定论 ──
  const catOf = (r) => {
    const lv = String((r.strength && r.strength.level) || '');
    if (lv === '身强' || lv === '偏强') return 'strong';
    if (lv === '身弱' || lv === '偏弱') return 'weak';
    return 'mid';
  };
  const catA = catOf(a);
  const catB = catOf(b);
  const lvA = str((a.strength && a.strength.level) || '—');
  const lvB = str((b.strength && b.strength.level) || '—');
  const yinYang = (r) => str(r.dayMaster && r.dayMaster.yinYang);
  const dmCell = (r) => `${str(r.dayMaster && (r.dayMaster.stem + r.dayMaster.element)) || '—'}${yinYang(r) ? ' ' + yinYang(r) : ''}`;
  let relSay = '';
  if (dmA && dmB) {
    if (dmA === dmB) relSay = '日主五行相同：思路与反应方式容易接近，也容易在同一处同时较劲。';
    else if (SHENG[dmA] === dmB) relSay = `${dmA}生${dmB}：甲的五行生乙，甲容易先付出、带一带乙；也留意别让一个人一直托着另一个人。`;
    else if (SHENG[dmB] === dmA) relSay = `${dmB}生${dmA}：乙的五行生甲，乙容易先付出、带一带甲；也留意别让一个人一直托着另一个人。`;
    else if (KE[dmA] === dmB) relSay = `${dmA}克${dmB}：甲在这段关系里更容易拿主意、定节奏；乙的感受记得多问一句。`;
    else if (KE[dmB] === dmA) relSay = `${dmB}克${dmA}：乙在这段关系里更容易拿主意、定节奏；甲的感受记得多问一句。`;
  }
  let strSay = '';
  if (lvA === lvB) {
    if (catA === 'strong') strSay = `两边都是${lvA}：主见都足，谁都不太服管；把分工和谁拍板先说好，比争对错省力。`;
    else if (catA === 'weak') strSay = `两边都是${lvA}：容易先顾对方、把自己的需要往后放；谁先开口要什么很关键。`;
    else strSay = `两边都是${lvA}：起伏不大，遇事多能商量着来。`;
  } else if (catA === 'strong' && catB === 'strong') strSay = '两边都偏强：主见都足，谁都不太服管；把分工和谁拍板先说好，比争对错省力。';
  else if (catA === 'weak' && catB === 'weak') strSay = '两边都偏弱：容易先顾对方、把自己的需要往后放；谁先开口要什么很关键。';
  else if ((catA === 'strong' && catB === 'weak') || (catA === 'weak' && catB === 'strong')) strSay = '一强一弱：强的一方更常扛事、拍板，弱的一方更会顺着走；别让分工滑成一个人说了算。';
  else if (catA === 'strong' || catB === 'strong') strSay = '一边偏强、一边在中间：硬的先出面扛，软一点的那边替两个人踩刹车，配合起来稳。';
  else if (catA === 'weak' || catB === 'weak') strSay = '一边偏弱、一边在中间：弱的那头需要被顾及，中间那边多接一句就顺。';
  else strSay = '两边都在中和区间：起伏不大，遇事多能商量着来。';

  const monthA = str(a.pillars.month && a.pillars.month.branch);
  const monthB = str(b.pillars.month && b.pillars.month.branch);
  const seasonA = SEASON_EL[monthA] || '';
  const seasonB = SEASON_EL[monthB] || '';
  const monthSay = seasonA && seasonB && monthA && monthB
    ? (seasonA === seasonB
      ? `同生${seasonA}旺的季节：起手的气候一样，习惯与节奏容易接近。`
      : `甲生${seasonA}旺之季、乙生${seasonB}旺之季：各自成势的季节不同，做事节奏与偏好天然不一样，多互相解释一句。`)
    : '';

  const topSay = (() => {
    if (!topA || !topB) return '';
    if (topA === topB) return `两边最旺的都是${topA}：这一行上容易同频，也容易一起过旺；两个人都缺的那一行要另外补。`;
    const flow = SHENG[topA] === topB ? `甲旺的${topA}正好生乙旺的${topB}，甲的用力容易托到乙身上`
      : SHENG[topB] === topA ? `乙旺的${topB}正好生甲旺的${topA}，乙的用力容易托到甲身上`
        : KE[topA] === topB ? `甲旺的${topA}克乙旺的${topB}，两边的强项会互相顶，讲清边界更要紧`
          : KE[topB] === topA ? `乙旺的${topB}克甲旺的${topA}，两边的强项会互相顶，讲清边界更要紧`
            : '';
    return `甲最旺${topA}、乙最旺${topB}${flow ? `：${flow}` : '：强项不在同一处，正好互相补位'}。`;
  })();

  const favBoth = favA.filter((e) => favB.includes(e));
  const avoBoth = avoA.filter((e) => avoB.includes(e));
  const joinWx = (arr) => arr.join('、');
  const favSay = (favA.length || favB.length)
    ? (favBoth.length
      ? `两边喜用重叠在${joinWx(favBoth)}：有共同想补的方向，容易一起往一处使劲。`
      : `甲的喜用是${joinWx(favA) || '—'}，乙的是${joinWx(favB) || '—'}，没有重叠：各自需要的东西不同，最好明说，别默认对方懂。`)
    : '';
  const avoSay = (avoA.length || avoB.length)
    ? (avoBoth.length
      ? `两边都忌${joinWx(avoBoth)}：这${avoBoth.length > 1 ? '几' : '一'}行两边都容易过或添堵，少一起往这里加码。`
      : `甲忌${joinWx(avoA) || '—'}、乙忌${joinWx(avoB) || '—'}，没有重叠：各自要避开的不是同一处，按自己的来就好。`)
    : '';
  const geA0 = str(a.frame && a.frame.primary && a.frame.primary.name);
  const geB0 = str(b.frame && b.frame.primary && b.frame.primary.name);
  // 格名本身常带「格」字（月劫格 / 正印格），拼句子前剥掉，避免「月劫格格」
  const geA = geA0.replace(/格$/, '');
  const geB = geB0.replace(/格$/, '');
  const geSay = (geA || geB)
    ? (geA && geB
      ? (geA === geB
        ? `同属${geA}格：做事路数接近，容易彼此看懂，也容易在同一处卡住。`
        : `甲${geA}格、乙${geB}格：处理事情的路数不同，能补上对方不擅长的那一面。`)
      : `一边有明确格局、一边以外格看（${geA ? `甲${geA}格` : `乙${geB}格`}）：路数不必硬类比。`)
    : '';
  const simSay = sim >= 92 ? '两边结构几乎一样：舒服，但也要留神一起偏。'
    : sim >= 78 ? '结构相近：多数时候容易同频，差异的那一两行就是互补的地方。'
      : sim >= 60 ? '各有侧重：强项不在同一处，正好互相补位，但需要多解释一句。'
        : '分布差异明显：在意和用力的地方差得远，互补空间大，磨合也要多点耐心。';

  const items = [
    { k: '日主', a: dmCell(a), b: dmCell(b), say: relSay },
    { k: '身强弱', a: lvA, b: lvB, say: strSay },
    { k: '月令', a: `${monthA}（${seasonA}旺）`, b: `${monthB}（${seasonB}旺）`, say: monthSay },
    { k: '最旺五行', a: topA, b: topB, aCls: 'wx-' + (ELC[topA] || ''), bCls: 'wx-' + (ELC[topB] || ''), say: topSay },
    { k: '喜用', a: joinWx(favA) || '—', b: joinWx(favB) || '—', say: favSay, tone: 'g' },
    { k: '所忌', a: joinWx(avoA) || '—', b: joinWx(avoB) || '—', say: avoSay, tone: 'r' },
    { k: '格局', a: geA0 || '以外格看', b: geB0 || '以外格看', say: geSay },
    { k: '五行结构', a: '—', b: '—', say: `分布相似度 ${sim}%，${simSay}`, skipCols: true, tone: sim >= 78 ? 'g' : '' },
  ].filter((it) => it.say || it.k).map((it) => ({
    k: it.k, a: it.a, b: it.b, say: it.say || '',
    aCls: it.aCls || '', bCls: it.bCls || '',
    tone: it.tone || '', skipCols: !!it.skipCols,
  }));

  const foot = '※ 以上只做两盘五行、喜忌与结构的机械对照，不是合婚结论；五行分量按本盘合计折算百分比，两根条按两人中的最大占比统一标尺。';
  const out = {
    ok: true,
    meta: meta || {},
    a: ca, b: cb,
    wxRows, sim, simWord,
    notes, items, foot,
  };
  out.copyText = copyCompare(out);
  return out;
}

/** 校验对方生辰并排第二张盘，再出对比视图 */
function computeCompare(E, base, input) {
  if (!base || base.system !== 'bazi') return { ok: false, error: '当前结果不是八字，无法对比' };
  if (!E || typeof E.compute !== 'function') return { ok: false, error: '引擎尚未就绪，稍后再点一次' };
  const p = parsePartner(input);
  if (!p.ok) return p;
  let b = null;
  try {
    b = E.compute({ system: 'bazi', datetime: p.datetime, gender: p.gender, trueSolar: true, lateZi: true });
  } catch (e) { b = null; }
  if (!b || !b.pillars) return { ok: false, error: '对方这张盘没排出来，检查日期是否有效' };
  const out = buildCompare(base, b, { date: p.date, time: p.time, gender: p.gender });
  if (!out) return { ok: false, error: '对方这张盘没排出来，检查日期是否有效' };
  out.meta = { date: p.date, time: p.time, gender: p.gender, status: `已按 ${p.date} ${p.time} 排出对比盘` };
  out.copyText = copyCompare(out);
  return out;
}

/** 纯文本版对照，供「复制对照」用 */
function copyCompare(c) {
  if (!c) return '';
  const L = [];
  L.push('【双盘对比】填另一人的生辰，并排看两个八字的差异与互补（机械口径 · 不下合婚断语）');
  if (c.meta && c.meta.date) L.push(`对比盘：${c.meta.date} ${c.meta.time || ''} · ${c.meta.gender === 'female' ? '女' : '男'}`.trim());
  const card = (p) => {
    L.push('');
    L.push(`${p.tag} · ${p.label}（${p.sex}）  ${p.pillars}`);
    L.push(`日主：${p.dm}${p.level ? ' · ' + p.level : ''}`);
    if (p.fav.length) L.push(`喜 ${p.favText}`);
    if (p.avo.length) L.push(`忌 ${p.avoText}`);
    if (p.neu.length) L.push(`中 ${p.neuText}`);
  };
  card(c.a);
  card(c.b);
  L.push('');
  L.push('— 五行分布对比（甲 / 乙）—');
  for (const r of c.wxRows) L.push(`${r.el}：甲 ${r.aPct}% ／ 乙 ${r.bPct}%`);
  L.push('');
  L.push('— 差异小结 —');
  for (const n of c.notes) L.push(`【${n.k}】${n.text}`);
  L.push('');
  L.push('— 逐项对照解读（按两盘实际取值逐项说，是观察方向，不是定论）—');
  for (const it of c.items) {
    if (it.skipCols) L.push(`· ${it.k}：${it.say}`);
    else {
      L.push(`· ${it.k}：甲 ${it.a} ｜ 乙 ${it.b}`);
      if (it.say) L.push(`  ${it.say}`);
    }
  }
  L.push('');
  L.push(c.foot || '');
  return L.join('\n').trim();
}

module.exports = { computeCompare, buildCompare, parsePartner, copyCompare, cmpRelation, EL_COLOR };
