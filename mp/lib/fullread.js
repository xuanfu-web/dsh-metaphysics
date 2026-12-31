// 「全解」数据层（小程序原生版）：把引擎产出的 fullRead（八字 12 版 / 紫微 10 版，依据版 + 断语版）
// 规整成 WXML 能直接循环的视图模型。不碰 DOM / wx；文案一个字不改，只挑字段、拆首句、配色。
// 用法：const view = buildFullReadData(E, sys, r, args)；失败返回 null（页面退回普通结果页）。

const PLATE_META = {
  skeleton: { label: '骨架', icon: '架', acc: '#3f5c8a' },
  cross: { label: '对照', icon: '照', acc: '#2f6b5f' },
  seven: { label: '七件事', icon: '七', acc: '#6b4a8a' },
  review: { label: '走过的路', icon: '路', acc: '#8a5a00' },
  origin: { label: '来源', icon: '源', acc: '#2f6b4f' },
  career: { label: '事业', icon: '业', acc: '#2f5c8a' },
  marriage: { label: '感情', icon: '缘', acc: '#a72c23' },
  health: { label: '健康', icon: '养', acc: '#3f7a4f' },
  decade: { label: '十年', icon: '十', acc: '#7a6a1a' },
  timing: { label: '应期', icon: '期', acc: '#2f6f8a' },
  actions: { label: '对策', icon: '策', acc: '#b5472f' },
  appendix: { label: '口径', icon: '典', acc: '#8c8474' },
};

const META_LABEL = {
  gender: '造', birth: '生辰', age: '周岁', pillars: '四柱', minggong: '命宫', shengong: '身宫',
  structure: '结构', baseline: '基准',
};

const VERDICT_TEXT = { signal: '信号', bind: '牵扯', avoid: '回避', move: '可动', stay: '宜守', warn: '留意', good: '顺' };

const arr = (v) => (Array.isArray(v) ? v : []);
const str = (v) => (v == null ? '' : String(v));
const has = (v) => (Array.isArray(v) ? v.length > 0 : (v != null && String(v).trim() !== ''));

/** 取字段：plain 版优先 plainX，空则退回 X；依据版直接 X */
function f(o, key, plain) {
  if (!o) return '';
  if (plain) {
    const pk = 'plain' + key.charAt(0).toUpperCase() + key.slice(1);
    if (has(o[pk])) return o[pk];
  }
  return o[key] == null ? '' : o[key];
}

/** 首句拆出来加粗：命中句末标点才拆，不截字、不改字 */
function splitLead(text) {
  const t = str(text).trim();
  if (!t) return { lead: '', rest: '' };
  const m = /^(.{4,64}?[。！？!?；;])/.exec(t);
  if (m && m[0].length < t.length) return { lead: m[0], rest: t.slice(m[0].length).trim() };
  return { lead: '', rest: t };
}

function confClass(c) {
  const n = Number(c);
  if (!Number.isFinite(n)) return 'none';
  if (n >= 80) return 'high';
  if (n >= 60) return 'mid';
  return 'low';
}

function normStats(b, plain) {
  return {
    t: 'stats',
    items: arr(b.items).map((x) => ({
      k: str(f(x, 'k', plain)), v: str(f(x, 'v', plain)), s: str(x.s || ''),
      n: str(f(x, 'n', plain)),
    })),
  };
}

function normCols(b, plain) {
  return {
    t: 'cols',
    h: str(f(b, 'h', plain)),
    items: arr(b.items).map((x) => {
      const p = splitLead(f(x, 'text', plain));
      return { k: str(f(x, 'k', plain)), v: str(f(x, 'v', plain)), lead: p.lead, rest: p.rest };
    }),
  };
}

function normProse(b, plain) {
  const p = splitLead(f(b, 'text', plain));
  return { t: 'prose', h: str(f(b, 'h', plain)), lead: p.lead, rest: p.rest };
}

function normNote(b, plain) {
  return { t: 'note', h: str(f(b, 'h', plain)), text: str(f(b, 'text', plain)) };
}

function normAction(b, plain) {
  const p = splitLead(f(b, 'text', plain));
  return {
    t: 'action', p: str(b.p || ''), title: str(f(b, 'title', plain)),
    lead: p.lead, rest: p.rest,
    steps: arr(f(b, 'steps', plain)).map(str).filter(Boolean),
    avoid: str(f(b, 'avoid', plain)), watch: str(f(b, 'watch', plain)),
    ev: arr(b.ev).map(str).filter(Boolean),
  };
}

function normList(b, plain) {
  return {
    t: 'list', h: str(f(b, 'h', plain)),
    items: arr(b.items).map((x) => {
      const p = splitLead(f(x, 'text', plain));
      const steps = arr(f(x, 'steps', plain)).map(str).filter(Boolean);
      const conf = Number(x.conf);
      return {
        no: str(x.p || x.no || ''), title: str(f(x, 'title', plain)), sub: str(f(x, 'sub', plain)),
        lead: p.lead, rest: p.rest,
        ev: arr(x.ev).map(str).filter(Boolean),
        conf: Number.isFinite(conf) ? conf : null,
        confClass: confClass(conf), confShown: str(x.confShown || ''),
        action: str(f(x, 'action', plain)),
        steps,
        avoid: str(f(x, 'avoid', plain)), watch: str(f(x, 'watch', plain)),
      };
    }),
  };
}

function normTable(b, plain) {
  const cols = arr(f(b, 'cols', plain)).map(str);
  const rows = arr(f(b, 'rows', plain)).map((r) => (Array.isArray(r) ? r : [r]).map(str));
  return {
    t: 'table', h: str(f(b, 'h', plain)), cols, rows,
    note: str(f(b, 'note', plain)),
    wide: cols.length > 4,
  };
}

function normTimeline(b, plain) {
  return {
    t: 'timeline', h: str(f(b, 'h', plain)),
    items: arr(b.items).map((x) => {
      const p = splitLead(f(x, 'note', plain));
      const conf = Number(x.conf);
      const v = str(x.verdict || '');
      return {
        year: str(x.year || ''), age: str(x.age != null ? x.age + ' 岁' : ''),
        title: str(f(x, 'title', plain)), lead: p.lead, rest: p.rest,
        verdict: v, verdictText: VERDICT_TEXT[v] || str(x.verdictText || ''),
        conf: Number.isFinite(conf) ? conf : null, confClass: confClass(conf),
        confShown: str(x.confShown || ''),
      };
    }),
  };
}

function normKv(b, plain) {
  void plain;
  return {
    t: 'kv',
    items: arr(b.items).map((row) => {
      const a = Array.isArray(row) ? row : [row];
      const k = a[0] && typeof a[0] === 'object' ? str(a[0].k || '') : str(a[0] || '');
      const v = a[0] && typeof a[0] === 'object' ? str(a[0].v || '') : str(a[1] || '');
      const note = a[0] && typeof a[0] === 'object' ? str(a[0].note || '') : str(a[2] || '');
      return { k, v, note };
    }),
  };
}

function normEvidence(b, plain) {
  return { t: 'evidence', h: str(f(b, 'h', plain)), items: arr(b.items).map(str).filter(Boolean) };
}

function normBars(b, plain) {
  void plain;
  return {
    t: 'bars',
    items: arr(b.items).map((x) => {
      const v = Number(x.v) || 0;
      const tier = str(x.tier || '');
      const cls = /大吉|吉/.test(tier) ? 'good' : (/大忌|忌|凶/.test(tier) ? 'bad' : 'mid');
      const half = Math.max(2, Math.min(50, Math.abs(v) * 50));
      return {
        label: str(x.label || ''), sub: str(x.sub || ''), tier,
        tierText: str(x.tierText || tier),
        cls,
        leftPct: v >= 0 ? 50 : 50 - half,
        widthPct: half,
        vText: (v > 0 ? '+' : '') + String(Math.round(v * 100) / 100),
      };
    }),
  };
}

const NORM = {
  stats: normStats, cols: normCols, prose: normProse, note: normNote, action: normAction,
  list: normList, table: normTable, timeline: normTimeline, kv: normKv, evidence: normEvidence, bars: normBars,
};

function normBlock(b, plain) {
  const fn = NORM[b && b.t];
  if (!fn) return null;
  try { return fn(b, plain); } catch (e) { return null; }
}

function normPlate(p, plain) {
  const meta = PLATE_META[p.id] || { label: str(f(p, 'title', plain)).slice(0, 4) || str(p.id), icon: '版', acc: '#3f5c8a' };
  const leadRaw = f(p, 'lead', plain);
  const lp = splitLead(leadRaw);
  return {
    id: str(p.id || ''), no: str(p.no || ''), kicker: str(p.kicker || ''),
    label: meta.label, icon: meta.icon, acc: meta.acc,
    title: str(f(p, 'title', plain)),
    right: str(f(p, 'right', plain)),
    lead: lp.lead, rest: lp.rest,
    hasLead: !!(lp.lead || lp.rest),
    blocks: arr(p.blocks).map((b) => normBlock(b, plain)).filter(Boolean),
  };
}

function normEdition(plates, plain) {
  const list = arr(plates).map((p) => normPlate(p, plain)).filter((p) => p.id);
  return {
    plates: list,
    nav: list.map((p, i) => ({ id: p.id, no: p.no, label: p.label, icon: p.icon, acc: p.acc, idx: i + 1 })),
  };
}

function metaRows(meta) {
  const m = meta && typeof meta === 'object' ? meta : {};
  const out = [];
  for (const k of Object.keys(META_LABEL)) {
    if (has(m[k])) out.push({ k: META_LABEL[k], v: str(m[k]) });
  }
  return out;
}

/**
 * 主入口：八字/紫微返回规整后的全解视图，其余体系或失败返回 null。
 * 口径同网页版 src/app.js：八字按同一组出生信息现算紫微再 buildFullRead；紫微直接 buildZiweiFullRead。
 */
function buildFullReadData(E, sys, r, args) {
  if (!E || !r) return null;
  try {
    let fr = null;
    let label = '';
    if (sys === 'bazi' && typeof E.buildFullRead === 'function') {
      let zw = null;
      try {
        zw = E.compute({
          system: 'ziwei', datetime: args.datetime, gender: args.gender,
          trueSolar: args.trueSolar, lateZi: args.lateZi,
          hourUnknown: args.hourUnknown, address: args.address,
          longitude: args.longitude, geo: args.geo,
        });
      } catch (e) { zw = null; }
      fr = E.buildFullRead(r, { zw, editions: 'both' });
      label = '八字全解';
    } else if (sys === 'ziwei' && typeof E.buildZiweiFullRead === 'function') {
      fr = E.buildZiweiFullRead(r, { editions: 'both' });
      label = '紫微全解';
    }
    if (!fr) return null;
    const ev = normEdition(fr.plates, false);
    const plain = normEdition(fr.platesPlain, true);
    const editions = [];
    // 默认先给「断语版」（白话），再给「依据版」
    if (plain.plates.length) editions.push({ key: 'plain', label: '断语版', hint: '白话解读', plates: plain.plates, nav: plain.nav });
    if (ev.plates.length) editions.push({ key: 'ev', label: '依据版', hint: '盘面依据与推演', plates: ev.plates, nav: ev.nav });
    if (!editions.length) return null;
    return {
      sys, label,
      title: str(fr.title || label),
      metaRows: metaRows(fr.meta),
      editionTabs: editions.map((e) => ({ key: e.key, label: e.label, hint: e.hint, count: e.plates.length })),
      editions,
      readNote: str(fr.readNote || ''),
      versionLabel: str(fr.versionLabel || ''),
    };
  } catch (e) {
    return null;
  }
}

function blockText(b) {
  const out = [];
  const push = (s) => { if (s) out.push(String(s)); };
  const para = (lead, rest) => push(lead && rest ? lead + rest : (lead || rest));
  switch (b.t) {
    case 'stats':
      for (const x of b.items) push(`${x.k}：${x.v}${x.s ? ' ' + x.s : ''}${x.n ? '（' + x.n + '）' : ''}`);
      break;
    case 'cols':
      if (b.h) push('【' + b.h + '】');
      for (const x of b.items) { push(x.k + (x.v ? ' · ' + x.v : '')); para(x.lead, x.rest); }
      break;
    case 'prose':
      if (b.h) push('【' + b.h + '】');
      para(b.lead, b.rest);
      break;
    case 'note':
      push('※ ' + (b.h ? b.h + '：' : '') + b.text);
      break;
    case 'action':
      push(`▸ ${b.p || ''} ${b.title}`.trim());
      para(b.lead, b.rest);
      b.steps.forEach((s, i) => push(`  ${i + 1}. ${s}`));
      if (b.avoid) push('不要：' + b.avoid);
      if (b.watch) push('怎么验：' + b.watch);
      break;
    case 'list':
      if (b.h) push('【' + b.h + '】');
      for (const x of b.items) {
        push(`${x.no ? x.no + '、' : ''}${x.title}${x.sub ? '（' + x.sub + '）' : ''}${x.conf != null ? ' · 把握 ' + x.conf + '%' : (x.confShown ? ' · 把握 ' + x.confShown : '')}`);
        para(x.lead, x.rest);
        if (x.action) push('可以：' + x.action);
        x.steps.forEach((s, i) => push(`  ${i + 1}. ${s}`));
        if (x.avoid) push('不要：' + x.avoid);
        if (x.watch) push('怎么验：' + x.watch);
        if (x.ev.length) push('依据：' + x.ev.join('；'));
      }
      break;
    case 'table':
      if (b.h) push('【' + b.h + '】');
      if (b.cols.length) push(b.cols.join(' | '));
      for (const row of b.rows) push(row.join(' | '));
      if (b.note) push('注：' + b.note);
      break;
    case 'timeline':
      if (b.h) push('【' + b.h + '】');
      for (const x of b.items) {
        push(`${x.year || ''}${x.age ? '（' + x.age + '）' : ''} ${x.title}${x.verdictText ? ' [' + x.verdictText + ']' : ''}${x.conf != null ? ' 把握 ' + x.conf + '%' : ''}`);
        para(x.lead, x.rest);
      }
      break;
    case 'kv':
      for (const x of b.items) push(`${x.k}：${x.v}${x.note ? '（' + x.note + '）' : ''}`);
      break;
    case 'evidence':
      if (b.h) push('【' + b.h + '】');
      for (const s of b.items) push('· ' + s);
      break;
    case 'bars':
      push('走势：' + b.items.map((x) => `${x.label}${x.sub ? x.sub : ''} ${x.vText} ${x.tierText}`).join('　'));
      break;
    default: break;
  }
  return out.join('\n');
}

/** 复制全文：按当前版别拼成纯文本 */
function copyFullRead(data, edIndex) {
  if (!data || !data.editions) return '';
  const ed = data.editions[edIndex] || data.editions[0];
  if (!ed) return '';
  const out = [];
  const push = (s) => { if (s) out.push(String(s)); };
  push(data.title + '（' + ed.label + '）');
  for (const m of data.metaRows) push(`${m.k}：${m.v}`);
  for (const p of ed.plates) {
    push(`\n第${p.no}版 · ${p.title}${p.right ? '　【' + p.right + '】' : ''}`);
    if (p.lead || p.rest) push(p.lead + p.rest);
    for (const b of p.blocks) push(blockText(b));
  }
  if (data.readNote) push('\n' + data.readNote);
  return out.join('\n');
}

module.exports = { buildFullReadData, copyFullRead, PLATE_META, splitLead };
