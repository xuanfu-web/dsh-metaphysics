// 结果长图（海报）数据层与排版引擎：纯计算、不依赖 wx / Canvas，可在 Node 里冒烟。
// 两段式：buildPosterModel(E, sys, r, args, view) → 语义版块；layoutPoster(model, measure) → 绘制指令 + 总高度；
// 页面拿到指令后 drawPosterPrims(ctx, prims) 画到 Canvas 2D，再导出 PNG 保存 / 分享。
// 版面按 750 逻辑像素宽设计，长图上限 5600 逻辑像素，超出即截断并提示「完整内容看结果页」。

const W = 750;
const PAD = 40;
const CW = W - PAD * 2;
const MAX_H = 7600;

const COL = {
  paper: '#f5f1e8', card: '#fbf8f1', ink: '#2a2620', ink2: '#3a3429', muted: '#8c8474',
  faint: '#a39a88', line: '#e2d9c7', hair: '#ece4d4', red: '#a72c23', gold: '#a57b2d',
  green: '#2f6b4f', band: '#f7f1e4', blue: '#3f5c8a',
};

function str(v) { return v == null ? '' : String(v); }
function arr(v) { return Array.isArray(v) ? v : []; }
function clip(s, n) { const t = str(s); return t.length > n ? t.slice(0, n) + '…' : t; }

// ───────────────────────── 语义版块构建 ─────────────────────────

function metaLine(sys, args) {
  const a = args || {};
  const parts = [];
  const dt = str(a.datetime).replace('T', ' ').slice(0, 16);
  if (dt) parts.push(dt);
  if (['bazi', 'ziwei', 'hepan', 'trend'].includes(sys) && a.gender) parts.push(a.gender === 'male' ? '男' : '女');
  if (a.question) parts.push('问：' + clip(a.question, 24));
  if (a.trueSolar === false && ['bazi', 'ziwei'].includes(sys)) parts.push('非真太阳时');
  return parts.join(' · ');
}

function buildPosterModel(E, sys, r, args, view, label) {
  if (!r || !view) return null;
  const sysLabel = view.label || label || sys;
  const header = {
    seal: '烛',
    brand: '烛微命盘 · ' + sysLabel,
    title: clip(view.title || view.headline || sysLabel, 30),
    meta: metaLine(sys, args),
    shortId: str(view.shortId),
  };
  const sections = [];
  const push = (s) => { if (s) sections.push(s); };

  // 头部结论
  if (view.brief) {
    if (view.brief.title) push({ t: 'headline', text: view.brief.title });
    if (view.brief.lead) push({ t: 'lead', text: view.brief.lead });
    for (const s of arr(view.brief.sections)) push({ t: 'para', title: s.h, text: s.t });
    if (arr(view.brief.advice).length) push({ t: 'bullets', title: '可以怎么做', items: arr(view.brief.advice) });
    if (view.brief.caveat) push({ t: 'note', text: view.brief.caveat });
  } else if (view.fact) {
    if (view.fact.kicker) push({ t: 'kicker', text: view.fact.kicker });
    if (view.fact.headline) push({ t: 'headline', text: view.fact.headline });
    if (arr(view.fact.facts).length) push({ t: 'kv', title: '', rows: arr(view.fact.facts).map((f) => [str(f.k), str(f.v)]) });
    if (view.fact.note) push({ t: 'note', text: view.fact.note });
  }

  // 体系专属盘面
  for (const b of arr(view.blocks)) {
    if (!b || !b.type) continue;
    switch (b.type) {
      case 'bazi': {
        if (arr(b.pillars).length) {
          push({
            t: 'pillars', title: '四柱',
            cols: arr(b.pillars).map((p) => ({
              label: p.label, stem: p.stem, branch: p.branch,
              stemColor: p.stemColor, branchColor: p.branchColor,
              sub: [p.tenGod].filter(Boolean).join(' '),
              lines: [p.hidden ? '藏 ' + p.hidden : '', p.nayin, p.shensha ? '神 ' + p.shensha : ''].filter(Boolean),
            })),
          });
        }
        if (arr(b.wuxing).length) {
          push({
            t: 'bars', title: '五行分量', percent: true,
            items: arr(b.wuxing).map((x) => ({ label: x.name, pct: x.pct, color: x.color, tag: x.pct + '%' })),
          });
        }
        if (arr(b.dayun).length) {
          push({
            t: 'grid', title: '大运', cols: 4,
            cells: arr(b.dayun).map((d) => ({
              title: d.ganzhi, lines: [d.age, d.from, d.tier].filter(Boolean),
              hl: d.tierClass === 'good', dim: d.tierClass === 'bad',
            })),
          });
        }
        if (b.liunian && b.liunian.ganzhi) {
          push({
            t: 'kv', title: '流年',
            rows: [['流年', `${str(b.liunian.year)} ${b.liunian.ganzhi} ${b.liunian.tier || ''}`.trim()], ...(b.liunian.note ? [['提示', b.liunian.note]] : [])],
          });
        }
        break;
      }
      case 'ziwei': {
        const rows = [];
        if (b.lunar) rows.push(['农历', b.lunar]);
        if (b.bureau) rows.push(['五行局', b.bureau]);
        if (b.soul) rows.push(['命宫', b.soul]);
        if (rows.length) push({ t: 'kv', title: '', rows });
        if (arr(b.palaces).length) {
          push({
            t: 'grid', title: '十二宫', cols: 4,
            cells: arr(b.palaces).map((p) => ({
              title: (p.isSoul ? '★' : '') + p.palace + (p.ganzhi ? ' ' + p.ganzhi : ''),
              lines: [arr(p.main).join('、') || '（空宫）', p.daxian ? '限 ' + p.daxian : ''].filter(Boolean),
              hl: !!p.isSoul, dim: !arr(p.main).length,
            })),
          });
        }
        if (arr(b.patterns).length) push({ t: 'bullets', title: '格局', items: b.patterns });
        break;
      }
      case 'liuyao': {
        push({
          t: 'kv', title: '',
          rows: [
            ['本卦', b.benName + (b.bianName ? '  →  变卦 ' + b.bianName : '')],
            ['日辰', b.dayGanZhi || '—'],
            ['用神', b.useGod || '—'],
          ],
        });
        if (arr(b.lines).length) {
          push({
            t: 'lines', title: '六爻',
            items: arr(b.lines).map((l) => ({
              name: l.name || (l.pos != null ? l.pos + '爻' : ''), yang: !!l.yang, moving: !!l.moving,
              right: [l.liuqin, l.liushen, l.ganzhi, l.shi ? '世' : '', l.ying ? '应' : ''].filter(Boolean).join(' '),
            })),
          });
        }
        break;
      }
      case 'meihua': {
        push({
          t: 'kv', title: '',
          rows: [
            ['本卦', b.ben || '—'], ['互卦', b.hu || '—'], ['变卦', b.bian || '—'],
            ['错卦', b.cuo || '—'], ['综卦', b.zong || '—'],
            ['动爻', (b.movingName || '—') + (b.moving ? `（第 ${b.moving} 爻）` : '')],
            ...(b.bodyUse ? [['体用', b.bodyUse]] : []),
          ],
        });
        if (arr(b.lines).length) {
          push({ t: 'lines', title: '卦象', items: arr(b.lines).map((l) => ({ name: l.name || (l.pos + '爻'), yang: !!l.yang, moving: !!l.moving, right: l.moving ? '动' : '' })) });
        }
        break;
      }
      case 'almanac': {
        const gz = b.gz || {};
        const rows = [];
        if (b.lunar) rows.push(['农历', b.lunar]);
        if (gz.year || gz.month || gz.day) rows.push(['干支', [gz.year, gz.month, gz.day].filter(Boolean).join(' · ')]);
        if (arr(b.yi).length) rows.push(['宜', arr(b.yi).join('、')]);
        if (arr(b.ji).length) rows.push(['忌', arr(b.ji).join('、')]);
        if (b.chong) rows.push(['冲煞', b.chong]);
        if (b.dayGod) rows.push(['值神', b.dayGod]);
        if (b.xiu) rows.push(['星宿', b.xiu]);
        if (b.zhiXing) rows.push(['建除', b.zhiXing]);
        if (rows.length) push({ t: 'kv', title: '', rows });
        if (arr(b.hours).length) {
          push({ t: 'grid', title: '十二时辰', cols: 6, cells: arr(b.hours).map((h) => ({ title: h.name, lines: [h.ganZhi, h.luck].filter(Boolean), hl: /吉|黄|金/.test(h.luck || ''), dim: /凶|黑/.test(h.luck || '') })) });
        }
        break;
      }
      case 'tarot': {
        push({
          t: 'cards', title: '牌阵' + (b.spread ? ' · ' + b.spread : ''),
          items: arr(b.cards).map((c) => ({
            k: `${c.idx}. ${c.position || '牌'} · ${c.name}（${c.orientation}）`,
            text: c.core || c.keywords || '',
          })),
        });
        break;
      }
      case 'slip': {
        const rows = [];
        if (b.no != null) rows.push(['签号', `第 ${b.no} 签${b.total ? ' / ' + b.total : ''}`]);
        if (b.title) rows.push(['签题', b.title]);
        if (b.level) rows.push(['品第', b.level]);
        if (rows.length) push({ t: 'kv', title: '', rows });
        if (arr(b.lines).length) push({ t: 'verse', items: arr(b.lines) });
        if (b.meaning) push({ t: 'para', title: '签意', text: b.meaning });
        if (b.advice) push({ t: 'para', title: '建议', text: b.advice });
        break;
      }
      case 'trend': {
        if (arr(b.bars).length) {
          push({
            t: 'spark', title: '人生 K 线',
            caption: `${b.firstAge} 岁 → ${b.lastAge} 岁`,
            items: arr(b.bars).map((x) => ({ age: x.age, score: x.score })),
          });
        }
        const best = arr(b.best).map((x) => (typeof x === 'string' ? x : `${x.ganZhi || ''} ${x.age ? x.age + '岁' : ''} ${x.note || ''}`.trim()));
        const worst = arr(b.worst).map((x) => (typeof x === 'string' ? x : `${x.ganZhi || ''} ${x.age ? x.age + '岁' : ''} ${x.note || ''}`.trim()));
        if (best.length) push({ t: 'bullets', title: '高峰', items: best });
        if (worst.length) push({ t: 'bullets', title: '低谷', items: worst });
        break;
      }
      case 'mbti': {
        push({ t: 'headline', text: `${b.code} · ${b.title}` });
        if (b.oneLine) push({ t: 'lead', text: b.oneLine });
        if (arr(b.dims).length) {
          push({
            t: 'bars', title: '四维倾向',
            items: arr(b.dims).map((d) => ({
              label: `${d.left}↔${d.right}`, pct: d.leftPct,
              color: d.picked === d.left ? '#a72c23' : '#3f5c8a',
              tag: `${d.picked} ${d.pickedPct}%`,
            })),
          });
        }
        break;
      }
      case 'constitution': {
        const p = b.primary || {};
        push({ t: 'kv', title: '', rows: [['主质', `${p.name}（${p.converted} 分 · ${p.level}）`], ...(b.secondary ? [['兼夹', b.secondary]] : [])] });
        if (p.oneLine) push({ t: 'lead', text: p.oneLine });
        if (arr(p.care).length) push({ t: 'bullets', title: '调养方向', items: arr(p.care) });
        if (arr(b.scales).length) {
          push({ t: 'bars', title: '九质转化分', items: arr(b.scales).map((s) => ({ label: s.name, pct: Math.max(2, Math.min(100, s.converted)), color: s.converted >= 40 ? '#a72c23' : '#a57b2d', tag: String(s.converted) })) });
        }
        break;
      }
      case 'fengshui': {
        push({ t: 'kv', title: '', rows: [['命卦', `${b.num || ''}${b.gua || ''} · ${b.group || ''}`], ['本命方位', `${b.direction || ''} · ${b.compatible || ''}`]] });
        const items = [];
        if (arr(b.lucky).length) items.push('四吉：' + arr(b.lucky).map((x) => `${x.star} ${x.direction}`).join('　'));
        if (arr(b.unlucky).length) items.push('四凶：' + arr(b.unlucky).map((x) => `${x.star} ${x.direction}`).join('　'));
        if (items.length) push({ t: 'bullets', title: '方位', items });
        break;
      }
      case 'name': {
        push({ t: 'kv', title: '', rows: [['姓名', b.fullName || '—'], ['总分', `${b.total} ${b.grade || ''}`.trim()]] });
        if (b.summary) push({ t: 'para', title: '', text: b.summary });
        if (arr(b.dims).length) push({ t: 'bars', title: '分项', items: arr(b.dims).map((d) => ({ label: d.label, pct: Math.max(2, Math.min(100, d.score)), color: '#a57b2d', tag: String(d.score) })) });
        if (arr(b.wuge).length) push({ t: 'bullets', title: '五格', items: arr(b.wuge).map((w) => `${w.name || w.key} ${w.num}（${w.level || ''}）`) });
        break;
      }
      case 'zeri': {
        const rows = [];
        if (b.bestText) rows.push(['首选', b.bestText]);
        if (b.usableText) rows.push(['可用', b.usableText]);
        rows.push(['回避', `${b.avoidCount} 天`]);
        push({ t: 'kv', title: '', rows });
        if (arr(b.days).length) push({ t: 'bars', title: '逐日评分', items: arr(b.days).map((d) => ({ label: d.short || d.date, pct: Math.max(2, Math.min(100, d.score)), color: d.cls === 'good' ? '#2f6b4f' : (d.cls === 'bad' ? '#a72c23' : '#a57b2d'), tag: d.score + '分' })) });
        break;
      }
      case 'xiaoliuren': {
        const rows = [];
        if (arr(b.steps).length) rows.push(['落宫', arr(b.steps).join(' → ')]);
        if (b.palace) rows.push(['结果', `${b.palace}（${b.luck || ''}）`]);
        if (rows.length) push({ t: 'kv', title: '', rows });
        if (b.text) push({ t: 'para', title: '', text: b.text });
        if (b.timingHint) push({ t: 'note', text: b.timingHint });
        if (arr(b.scenes).length) push({ t: 'bullets', title: '分类提示', items: arr(b.scenes).map((s) => `${s.name}：${s.text}`) });
        break;
      }
      case 'star': {
        const rows = [['星座', `${b.name || ''}（${b.element || ''}${b.planet ? '·' + b.planet : ''}）`]];
        if (b.keywords) rows.push(['关键词', b.keywords]);
        push({ t: 'kv', title: '', rows });
        if (b.text) push({ t: 'para', title: '', text: b.text });
        const daily = b.daily || {};
        if (arr(daily.dims).length) push({ t: 'bullets', title: '今日提示', items: arr(daily.dims).map((d) => `${d.name} ${'★'.repeat(d.stars)}${'☆'.repeat(Math.max(0, 5 - d.stars))} ${d.text || ''}`.trim()) });
        if (daily.color || daily.number != null) push({ t: 'note', text: `幸运色 ${daily.color || '—'} · 幸运数 ${daily.number != null ? daily.number : '—'}` });
        break;
      }
      case 'chenggu': {
        push({ t: 'kv', title: '', rows: [['骨重', `${b.label} · ${b.band}`]] });
        if (b.text) push({ t: 'para', title: '', text: b.text });
        if (b.songTitle || b.songText) push({ t: 'verse', items: [b.songTitle, ...str(b.songText).split('\n').filter(Boolean)].filter(Boolean) });
        if (b.songPlain) push({ t: 'para', title: '', text: b.songPlain });
        break;
      }
      case 'hepan': {
        push({ t: 'score', label: '合盘得分', value: b.total, suffix: '分', sub: b.level || '' });
        break;
      }
      case 'qimen': {
        push({
          t: 'kv', title: '',
          rows: [['四柱', b.siZhuText || '—'], ['局', `${b.dun || ''}${b.juNumber != null ? b.juNumber + '局' : ''}${b.ju ? ' ' + b.ju : ''}`.trim() || '—'], ['值符', b.zhiFu || '—'], ['值使', b.zhiShi || '—']],
        });
        break;
      }
      case 'daliuren': {
        push({ t: 'kv', title: '', rows: [['日干支', b.dayGanZhi || '—'], ['时支', (b.hourZhi || '—') + '时'], ...(b.geJu ? [['课体', b.geJu]] : [])] });
        if (arr(b.chuan).length) {
          push({ t: 'grid', title: '三传', cols: 3, cells: arr(b.chuan).map((c) => ({ title: c.label, lines: [c.zhi, c.jiang, c.liuqin].filter(Boolean) })) });
        }
        break;
      }
      case 'taiyi': {
        push({
          t: 'kv', title: '',
          rows: [
            ['流年', `${b.year} 年${b.jinian ? '（积年 ' + b.jinian + '）' : ''}`],
            ['局', `${b.dunText || ''}${b.ju}局`],
            ['太乙落宫', `${b.palace}（${b.dir}）${b.li || ''}`],
            ['主算 / 客算', `${b.zhu} / ${b.ke}`],
            ['格局', b.grade || '—'],
          ],
        });
        if (b.gradeText) push({ t: 'para', title: '', text: b.gradeText });
        break;
      }
      case 'wuyun': {
        push({ t: 'kv', title: '', rows: [['年份', `${b.year} ${b.ganzhi}`], ['中运', b.zhongyun || '—'], ['司天', b.sitian || '—'], ['在泉', b.zaiquan || '—']] });
        break;
      }
      default: break;
    }
  }

  // 通用解析层（只放适合长图的部分，控制篇幅）
  if (view.env) {
    const env = view.env;
    push({ t: 'headline', text: env.headline });
    const rows = [];
    if (env.direction) rows.push(['方向', env.direction]);
    if (env.confidence) rows.push(['把握', env.confidence]);
    if (env.condition) rows.push(['前提', env.condition]);
    if (rows.length) push({ t: 'kv', title: '', rows });
    if (arr(env.advice).length) push({ t: 'bullets', title: '建议', items: arr(env.advice) });
    if (env.risk) push({ t: 'note', text: '留意：' + env.risk });
  }
  // 已有完整 brief 的体系（八字 / 紫微等），长图不再重复堆 dims 与 sections，只留一表与白话收尾
  const rich = !!view.brief;
  const dims = rich ? [] : arr(view.dims).slice(0, 3);
  for (const d of dims) {
    if (d.text) push({ t: 'para', title: d.label, text: d.text });
    if (d.advice) push({ t: 'quote', text: d.advice });
  }
  const secs = rich ? [] : arr(view.sections).slice(0, 4);
  for (const s of secs) push({ t: 'para', title: s.label, text: s.text });
  const tbs = arr(view.tables).slice(0, 1);
  for (const t of tbs) {
    if (arr(t.rows).length) push({ t: 'table', title: t.title, cols: arr(t.columns), rows: arr(t.rows).slice(0, 10), total: t.rowCount || arr(t.rows).length });
  }
  if (view.plain) push({ t: 'para', title: '白话总结', text: view.plain });
  if (!sections.length && view.summary) push({ t: 'para', title: '', text: view.summary });

  return {
    w: W, maxH: MAX_H,
    header, sections,
    footer: {
      brand: '烛微命盘 · dsh-metaphysics',
      line: '本地排盘 · 不联网 · 不上传',
      disclaimer: clip(str(view.disclaimer) || '内容为传统文化与民俗口径的本地计算，仅供自我观察参考，不构成医疗、法律、投资或命运断言。', 120),
    },
  };
}

// ───────────────────────── 排版引擎 ─────────────────────────

const FONT_SANS = '-apple-system, "PingFang SC", "Noto Sans CJK SC", sans-serif';
const FONT_SERIF = '"Songti SC", "STSong", "Noto Serif CJK SC", serif';

function fontStr(weight, size, font) { return `${weight || 400} ${size}px ${font === 'serif' ? FONT_SERIF : FONT_SANS}`; }

/** 按宽度折行：逐字贪心，保留换行符；中文可任意断行，英文数字尽量不拆词 */
function wrapText(text, maxW, size, weight, measure) {
  const out = [];
  const raw = str(text).replace(/\r/g, '').split('\n');
  for (const para of raw) {
    if (!para) { out.push(''); continue; }
    let line = '';
    let w = 0;
    for (const ch of para) {
      const cw = measure(ch, size, weight);
      if (w + cw > maxW && line) {
        out.push(line);
        line = ch === ' ' ? '' : ch;
        w = ch === ' ' ? 0 : cw;
      } else {
        line += ch;
        w += cw;
      }
    }
    if (line || !out.length) out.push(line);
  }
  return out.length ? out : [''];
}

function layoutPoster(model, measure) {
  if (!model) return { w: W, h: 0, prims: [] };
  const prims = [];
  const text = (x, y, s, opt) => {
    const o = opt || {};
    prims.push({ t: 'text', x, y, text: str(s), size: o.size || 24, color: o.color || COL.ink, weight: o.weight || 400, align: o.align || 'left', font: o.font || 'sans' });
  };
  const rect = (x, y, w, h, opt) => {
    const o = opt || {};
    prims.push({ t: 'rect', x, y, w, h, r: o.r || 0, fill: o.fill || '', stroke: o.stroke || '', lw: o.lw || 1 });
  };
  const hline = (x1, y, x2, color) => { prims.push({ t: 'line', x1, y1: y, x2, y2: y, color: color || COL.hair, lw: 1 }); };

  let y = 0;

  // ── 头部 ──
  y = 46;
  const seal = 92;
  rect(PAD, y, seal, seal, { r: 22, fill: COL.red });
  text(PAD + seal / 2, y + 16, model.header.seal || '烛', { size: 50, weight: 800, color: '#fff5e8', align: 'center', font: 'serif' });
  const hx = PAD + seal + 24;
  const hw = W - PAD - hx;
  text(hx, y - 2, model.header.brand, { size: 21, color: COL.gold, weight: 600 });
  const titleLines = wrapText(model.header.title, hw, 40, 800, measure).slice(0, 2);
  let ty = y + 30;
  for (const ln of titleLines) { text(hx, ty, ln, { size: 40, weight: 800, color: COL.ink, font: 'serif' }); ty += 50; }
  y = Math.max(y + seal, ty) + 18;
  if (model.header.meta) {
    const ml = wrapText(model.header.meta, CW, 22, 400, measure).slice(0, 2);
    for (const ln of ml) { text(PAD, y, ln, { size: 22, color: COL.muted }); y += 32; }
  }
  if (model.header.shortId) { text(W - PAD, y - (model.header.meta ? 32 : 0), '盘号 ' + model.header.shortId, { size: 19, color: COL.faint, align: 'right' }); }
  y += 6;
  hline(PAD, y, W - PAD, COL.line);
  y += 26;

  // ── 版块 ──
  const contentW = CW - 48; // 卡内宽
  let truncated = false;
  const footerReserve = 300;

  const cardStart = () => {
    const startIdx = prims.length;
    const startY = y;
    return { startIdx, startY };
  };
  const cardEnd = (info, title) => {
    // 先补标题区，再回填背景
    y += 14;
    prims.splice(info.startIdx, 0, { t: 'rect', x: PAD, y: info.startY, w: CW, h: y - info.startY, r: 24, fill: COL.card, stroke: COL.line, lw: 1.5 });
    if (title) {
      prims.splice(info.startIdx + 1, 0, { t: 'rect', x: PAD + 24, y: info.startY + 27, w: 10, h: 22, r: 3, fill: COL.gold });
      prims.splice(info.startIdx + 2, 0, { t: 'text', x: PAD + 44, y: info.startY + 20, text: str(title), size: 28, color: COL.ink, weight: 800, align: 'left', font: 'serif' });
      // 标题已占位，内容起始需在标题后：简单做法是 layout 时先留标题位
    }
    y += 12;
  };

  for (const sec of model.sections) {
    if (y > MAX_H - footerReserve) { truncated = true; break; }
    const markPrims = prims.length;
    const markY = y;
    switch (sec.t) {
      case 'lead': {
        const lines = wrapText(sec.text, CW - 56, 29, 700, measure);
        const h = 34 + lines.length * 46 + 26;
        const info = cardStart();
        prims.push({ t: 'rect', x: PAD, y: info.startY, w: 8, h, r: 4, fill: COL.gold });
        let ly = info.startY + 26;
        for (const ln of lines) { prims.push({ t: 'text', x: PAD + 30, y: ly, text: ln, size: 29, color: COL.ink, weight: 700, align: 'left', font: 'serif' }); ly += 46; }
        y = info.startY + h;
        prims.splice(info.startIdx, 0, { t: 'rect', x: PAD, y: info.startY, w: CW, h, r: 24, fill: '#fffaf0', stroke: '#e6d9bd', lw: 1.5 });
        y += 22;
        break;
      }
      case 'headline': {
        const lines = wrapText(sec.text, CW, 34, 800, measure);
        for (const ln of lines) { text(PAD + 4, y, ln, { size: 34, weight: 800, color: COL.ink, font: 'serif' }); y += 46; }
        y += 8;
        break;
      }
      case 'kicker': {
        text(PAD + 4, y, sec.text, { size: 24, weight: 600, color: COL.gold });
        y += 38;
        break;
      }
      case 'note': {
        const lines = wrapText(sec.text, CW - 40, 23, 400, measure);
        const h = 24 + lines.length * 36 + 16;
        rect(PAD, y, CW, h, { r: 16, fill: COL.band });
        let ny = y + 20;
        for (const ln of lines) { text(PAD + 20, ny, ln, { size: 23, color: '#6b6354' }); ny += 36; }
        y += h + 18;
        break;
      }
      case 'quote': {
        const lines = wrapText(sec.text, CW - 44, 24, 600, measure);
        const h = 22 + lines.length * 38 + 14;
        rect(PAD + 10, y, CW - 10, h, { r: 14, fill: '#eef5ef' });
        prims.push({ t: 'rect', x: PAD + 10, y, w: 6, h, r: 3, fill: '#6fae86' });
        let qy = y + 18;
        for (const ln of lines) { text(PAD + 34, qy, ln, { size: 24, color: COL.green }); qy += 38; }
        y += h + 18;
        break;
      }
      case 'para': {
        const hasTitle = !!sec.title;
        const lines = wrapText(sec.text, contentW, 24, 400, measure);
        const info = cardStart();
        let cy = info.startY + 20;
        if (hasTitle) {
          rect(PAD + 24, cy + 6, 10, 22, { r: 3, fill: COL.gold });
          text(PAD + 44, cy, sec.title, { size: 27, weight: 800, color: COL.ink, font: 'serif' });
          cy += 46;
        }
        for (const ln of lines) {
          if (cy > info.startY + 3000) { truncated = true; break; }
          text(PAD + 24, cy, ln, { size: 24, color: COL.ink2 });
          cy += 40;
        }
        y = cy + 6;
        rect(PAD, info.startY, CW, y - info.startY, { r: 24, fill: COL.card, stroke: COL.line, lw: 1.5 });
        y += 22;
        break;
      }
      case 'bullets': {
        const items = [];
        for (const it of arr(sec.items)) {
          const lines = wrapText('· ' + str(it), contentW - 6, 24, 400, measure);
          items.push(lines);
        }
        let cy = y + 22;
        const info = cardStart();
        // 先算总高再画背景
        let total = (sec.title ? 46 : 0) + 8;
        for (const ls of items) total += ls.length * 38 + 10;
        total += 14;
        rect(PAD, y, CW, total, { r: 24, fill: COL.card, stroke: COL.line, lw: 1.5 });
        if (sec.title) {
          rect(PAD + 24, cy + 6, 10, 22, { r: 3, fill: COL.gold });
          text(PAD + 44, cy, sec.title, { size: 27, weight: 800, color: COL.ink, font: 'serif' });
          cy += 46;
        }
        cy += 8;
        for (const ls of items) {
          for (const ln of ls) { text(PAD + 24, cy, ln, { size: 24, color: COL.ink2 }); cy += 38; }
          cy += 10;
        }
        y += total + 22;
        void info;
        break;
      }
      case 'kv': {
        const rows = arr(sec.rows).filter((r) => r && (r[0] || r[1]));
        if (!rows.length) break;
        const keyW = 140;
        const valW = contentW - keyW - 20;
        const laid = rows.map((r) => {
          const kl = wrapText(str(r[0]), keyW, 23, 600, measure);
          const vl = wrapText(str(r[1]), valW, 24, 400, measure);
          return { kl, vl, h: Math.max(kl.length, vl.length) * 38 };
        });
        let total = 28 + (sec.title ? 46 : 0);
        for (const r of laid) total += r.h + 12;
        total += 6;
        rect(PAD, y, CW, total, { r: 24, fill: COL.card, stroke: COL.line, lw: 1.5 });
        let cy = y + 22;
        if (sec.title) {
          rect(PAD + 24, cy + 6, 10, 22, { r: 3, fill: COL.gold });
          text(PAD + 44, cy, sec.title, { size: 27, weight: 800, color: COL.ink, font: 'serif' });
          cy += 46;
        }
        for (const r of laid) {
          let ky = cy;
          for (const ln of r.kl) { text(PAD + 24, ky, ln, { size: 23, weight: 600, color: '#8a5a00' }); ky += 38; }
          let vy = cy;
          for (const ln of r.vl) { text(PAD + 24 + keyW + 20, vy, ln, { size: 24, color: COL.ink2 }); vy += 38; }
          cy += r.h + 12;
        }
        y += total + 22;
        break;
      }
      case 'pillars': {
        const cols = arr(sec.cols);
        const n = Math.max(1, cols.length);
        const cellW = contentW / n;
        const inner = cols.map((c) => ({
          sub: wrapText(c.sub || '', cellW - 8, 21, 600, measure),
          lines: arr(c.lines).filter(Boolean).flatMap((x) => wrapText(x, cellW - 8, 19, 400, measure)),
        }));
        let maxBody = 0;
        for (const c of inner) maxBody = Math.max(maxBody, 30 + 30 + 62 + 62 + c.sub.length * 30 + 10 + c.lines.length * 28);
        const total = 28 + 46 + maxBody + 18;
        rect(PAD, y, CW, total, { r: 24, fill: COL.card, stroke: COL.line, lw: 1.5 });
        rect(PAD + 24, y + 26, 10, 22, { r: 3, fill: COL.gold });
        text(PAD + 44, y + 20, sec.title, { size: 27, weight: 800, color: COL.ink, font: 'serif' });
        const topY = y + 22 + 46;
        cols.forEach((c, i) => {
          const cx = PAD + 24 + cellW * i;
          if (i > 0) prims.push({ t: 'line', x1: cx, y1: topY + 6, x2: cx, y2: topY + maxBody - 10, color: COL.hair, lw: 1 });
          const mid = cx + cellW / 2;
          text(mid, topY, c.label, { size: 21, color: COL.muted, align: 'center' });
          text(mid, topY + 30, c.stem, { size: 52, weight: 800, color: c.stemColor || COL.ink, align: 'center', font: 'serif' });
          text(mid, topY + 92, c.branch, { size: 52, weight: 800, color: c.branchColor || COL.ink, align: 'center', font: 'serif' });
          let cy = topY + 160;
          for (const ln of inner[i].sub) { text(mid, cy, ln, { size: 21, weight: 600, color: '#8a5a00', align: 'center' }); cy += 30; }
          cy += 8;
          for (const ln of inner[i].lines) { text(mid, cy, ln, { size: 19, color: COL.muted, align: 'center' }); cy += 28; }
        });
        y += total + 22;
        break;
      }
      case 'bars': {
        const items = arr(sec.items).filter(Boolean);
        if (!items.length) break;
        const rowH = 46;
        const total = 28 + 46 + items.length * rowH + 8;
        rect(PAD, y, CW, total, { r: 24, fill: COL.card, stroke: COL.line, lw: 1.5 });
        rect(PAD + 24, y + 26, 10, 22, { r: 3, fill: COL.gold });
        text(PAD + 44, y + 20, sec.title || '', { size: 27, weight: 800, color: COL.ink, font: 'serif' });
        let cy = y + 22 + 46;
        const labelW = 150;
        const tagW = 92;
        const trackW = contentW - labelW - tagW - 24;
        for (const it of items) {
          const pct = Math.max(2, Math.min(100, Number(it.pct) || 0));
          text(PAD + 24, cy + 6, clip(it.label, 10), { size: 23, color: COL.ink2, weight: 600 });
          rect(PAD + 24 + labelW, cy + 12, trackW, 18, { r: 9, fill: '#f1eadc' });
          rect(PAD + 24 + labelW, cy + 12, Math.max(6, Math.round(trackW * pct / 100)), 18, { r: 9, fill: it.color || COL.gold });
          text(W - PAD - 24, cy + 7, it.tag || pct + '%', { size: 21, color: COL.muted, align: 'right' });
          cy += rowH;
        }
        y += total + 22;
        break;
      }
      case 'grid': {
        const cells = arr(sec.cells);
        if (!cells.length) break;
        const cols = Math.max(2, Math.min(6, sec.cols || 4));
        const gap = 10;
        const cellW = (contentW - gap * (cols - 1)) / cols;
        const pad = 10;
        const pre = cells.map((c) => ({
          title: wrapText(c.title || '', cellW - pad * 2, 22, 700, measure).slice(0, 2),
          lines: arr(c.lines).filter(Boolean).flatMap((x) => wrapText(x, cellW - pad * 2, 18, 400, measure)).slice(0, 4),
        }));
        const rowHeights = [];
        for (let i = 0; i < cells.length; i += cols) {
          let maxH = 0;
          for (let j = i; j < Math.min(i + cols, cells.length); j++) {
            const c = pre[j];
            const h = pad + c.title.length * 28 + (c.lines.length ? 4 + c.lines.length * 25 : 0) + pad;
            maxH = Math.max(maxH, h);
          }
          rowHeights.push(maxH);
        }
        const gridH = rowHeights.reduce((s, h) => s + h + gap, 0) - gap;
        const total = 28 + 46 + gridH + 12;
        rect(PAD, y, CW, total, { r: 24, fill: COL.card, stroke: COL.line, lw: 1.5 });
        rect(PAD + 24, y + 26, 10, 22, { r: 3, fill: COL.gold });
        text(PAD + 44, y + 20, sec.title || '', { size: 27, weight: 800, color: COL.ink, font: 'serif' });
        let gy = y + 22 + 46;
        let idx = 0;
        rowHeights.forEach((rh) => {
          for (let j = 0; j < cols && idx < cells.length; j++, idx++) {
            const c = cells[idx];
            const p = pre[idx];
            const cx = PAD + 24 + j * (cellW + gap);
            rect(cx, gy, cellW, rh, {
              r: 14, fill: c.hl ? '#f8e9de' : '#fffdf8',
              stroke: c.hl ? COL.red : COL.hair, lw: c.hl ? 2 : 1,
            });
            let cy = gy + pad;
            for (const ln of p.title) { text(cx + cellW / 2, cy, ln, { size: 22, weight: 700, color: c.hl ? COL.red : COL.ink, align: 'center', font: 'serif' }); cy += 28; }
            if (p.lines.length) cy += 4;
            for (const ln of p.lines) { text(cx + cellW / 2, cy, ln, { size: 18, color: c.dim ? COL.faint : COL.muted, align: 'center' }); cy += 25; }
          }
          gy += rh + gap;
        });
        y += total + 22;
        break;
      }
      case 'lines': {
        const items = arr(sec.items);
        if (!items.length) break;
        const rowH = 46;
        const total = 28 + 46 + items.length * rowH + 8;
        rect(PAD, y, CW, total, { r: 24, fill: COL.card, stroke: COL.line, lw: 1.5 });
        rect(PAD + 24, y + 26, 10, 22, { r: 3, fill: COL.gold });
        text(PAD + 44, y + 20, sec.title || '', { size: 27, weight: 800, color: COL.ink, font: 'serif' });
        let ly = y + 22 + 46;
        for (const it of items) {
          text(PAD + 24, ly + 8, clip(it.name || '', 4), { size: 22, color: COL.muted });
          const gx = PAD + 24 + 76;
          const gw = 170;
          const barH = 12;
          const by = ly + 14;
          if (it.yang) {
            rect(gx, by, gw, barH, { r: 4, fill: COL.red });
          } else {
            rect(gx, by, gw / 2 - 9, barH, { r: 4, fill: COL.red });
            rect(gx + gw / 2 + 9, by, gw / 2 - 9, barH, { r: 4, fill: COL.red });
          }
          if (it.moving) {
            prims.push({ t: 'rect', x: gx + gw + 14, y: by - 3, w: 18, h: 18, r: 9, fill: '', stroke: COL.red, lw: 2 });
            text(gx + gw + 46, ly + 6, '动', { size: 21, color: COL.red, weight: 700 });
          }
          if (it.right) text(W - PAD - 24, ly + 8, clip(it.right, 22), { size: 21, color: COL.ink2, align: 'right' });
          ly += rowH;
        }
        y += total + 22;
        break;
      }
      case 'cards': {
        const items = arr(sec.items);
        if (!items.length) break;
        const laid = items.map((it) => ({
          k: wrapText(it.k || '', contentW, 24, 700, measure),
          text: it.text ? wrapText(it.text, contentW, 22, 400, measure).slice(0, 6) : [],
        }));
        let total = 28 + (sec.title ? 46 : 0) + 6;
        for (const it of laid) total += it.k.length * 36 + it.text.length * 34 + 18;
        rect(PAD, y, CW, total, { r: 24, fill: COL.card, stroke: COL.line, lw: 1.5 });
        let cy = y + 22;
        if (sec.title) {
          rect(PAD + 24, cy + 6, 10, 22, { r: 3, fill: COL.gold });
          text(PAD + 44, cy, sec.title, { size: 27, weight: 800, color: COL.ink, font: 'serif' });
          cy += 46;
        }
        cy += 6;
        for (const it of laid) {
          for (const ln of it.k) { text(PAD + 24, cy, ln, { size: 24, weight: 700, color: COL.ink }); cy += 36; }
          for (const ln of it.text) { text(PAD + 24, cy, ln, { size: 22, color: COL.ink2 }); cy += 34; }
          cy += 18;
        }
        y += total + 22;
        break;
      }
      case 'verse': {
        const lines = arr(sec.items).filter(Boolean).flatMap((x) => wrapText(x, contentW, 26, 600, measure));
        const total = 34 + lines.length * 42 + 20;
        rect(PAD, y, CW, total, { r: 24, fill: '#fffaf0', stroke: '#e6d9bd', lw: 1.5 });
        let vy = y + 30;
        for (const ln of lines) { text(W / 2, vy, ln, { size: 26, weight: 600, color: COL.ink, align: 'center', font: 'serif' }); vy += 42; }
        y += total + 22;
        break;
      }
      case 'score': {
        const h = 200;
        rect(PAD, y, CW, h, { r: 24, fill: COL.card, stroke: COL.line, lw: 1.5 });
        text(W / 2, y + 28, sec.label || '', { size: 24, color: COL.muted, align: 'center' });
        text(W / 2, y + 66, `${sec.value}${sec.suffix || ''}`, { size: 72, weight: 800, color: COL.red, align: 'center', font: 'serif' });
        if (sec.sub) text(W / 2, y + 152, sec.sub, { size: 26, weight: 600, color: COL.gold, align: 'center' });
        y += h + 22;
        break;
      }
      case 'spark': {
        const items = arr(sec.items);
        if (!items.length) break;
        const chartH = 150;
        const total = 28 + 46 + chartH + 44;
        rect(PAD, y, CW, total, { r: 24, fill: COL.card, stroke: COL.line, lw: 1.5 });
        rect(PAD + 24, y + 26, 10, 22, { r: 3, fill: COL.gold });
        text(PAD + 44, y + 20, sec.title || '', { size: 27, weight: 800, color: COL.ink, font: 'serif' });
        if (sec.caption) text(W - PAD - 24, y + 24, sec.caption, { size: 21, color: COL.muted, align: 'right' });
        const chartX = PAD + 24;
        const chartW = contentW;
        const baseY = y + 22 + 46 + chartH;
        const n = items.length;
        const slot = chartW / n;
        const bw = Math.max(6, Math.min(30, slot - 6));
        items.forEach((it, i) => {
          const sc = Math.max(0, Math.min(100, Number(it.score) || 50));
          const bh = Math.max(6, Math.round(chartH * sc / 100));
          const bx = chartX + i * slot + (slot - bw) / 2;
          const col = sc >= 62 ? '#3f7a4f' : sc <= 38 ? COL.red : COL.gold;
          rect(bx, baseY - bh, bw, bh, { r: 4, fill: col });
        });
        prims.push({ t: 'line', x1: chartX, y1: baseY + 2, x2: chartX + chartW, y2: baseY + 2, color: COL.line, lw: 1 });
        text(chartX, baseY + 10, `${items[0].age} 岁`, { size: 20, color: COL.muted });
        text(chartX + chartW, baseY + 10, `${items[n - 1].age} 岁`, { size: 20, color: COL.muted, align: 'right' });
        y += total + 22;
        break;
      }
      case 'table': {
        const cols = arr(sec.cols);
        const rows = arr(sec.rows);
        if (!rows.length) break;
        // 只画能放下的列（最多 4 列），列等宽
        const useCols = cols.length ? Math.min(cols.length, 4) : Math.min(4, Math.max(...rows.map((r) => arr(r).length), 1));
        const colW = contentW / useCols;
        const laid = rows.map((r) => {
          const cells = [];
          for (let j = 0; j < useCols; j++) cells.push(wrapText(arr(r)[j] != null ? str(arr(r)[j]) : '', colW - 12, 20, 400, measure).slice(0, 4));
          return { cells, h: Math.max(...cells.map((c) => c.length)) * 30 + 14 };
        });
        const headH = cols.length ? 42 : 0;
        const bodyH = laid.reduce((s, r) => s + r.h, 0);
        const total = 28 + 46 + headH + bodyH + 14;
        rect(PAD, y, CW, total, { r: 24, fill: COL.card, stroke: COL.line, lw: 1.5 });
        rect(PAD + 24, y + 26, 10, 22, { r: 3, fill: COL.gold });
        text(PAD + 44, y + 20, sec.title || '', { size: 27, weight: 800, color: COL.ink, font: 'serif' });
        let cy = y + 22 + 46;
        if (cols.length) {
          rect(PAD + 24, cy, contentW, headH, { r: 8, fill: '#f4ead7' });
          for (let j = 0; j < useCols; j++) text(PAD + 24 + j * colW + 6, cy + 10, clip(cols[j] || '', 12), { size: 20, weight: 700, color: '#5b4a2c' });
          cy += headH;
        }
        for (const r of laid) {
          prims.push({ t: 'line', x1: PAD + 24, y1: cy, x2: PAD + 24 + contentW, y2: cy, color: COL.hair, lw: 1 });
          for (let j = 0; j < useCols; j++) {
            let yy = cy + 7;
            for (const ln of r.cells[j]) { text(PAD + 24 + j * colW + 6, yy, ln, { size: 20, color: COL.ink2 }); yy += 30; }
          }
          cy += r.h;
        }
        if (sec.total > rows.length) {
          text(PAD + 24, cy + 6, `仅展示前 ${rows.length} 行（共 ${sec.total} 行）`, { size: 19, color: COL.faint });
          // 注脚占用已包含 14px 底边距内
        }
        y += total + 22;
        break;
      }
      default: break;
    }
    // 本版块放完若已挤占页脚空间，整块回滚并标记截断，保证成品高度不超预算
    if (y > MAX_H - footerReserve) {
      prims.length = markPrims;
      y = markY;
      truncated = true;
      break;
    }
  }

  if (truncated) {
    const msg = '…… 内容较长，长图到此为止；完整解读请回到小程序结果页查看。';
    const lines = wrapText(msg, CW - 40, 23, 400, measure);
    const h = 22 + lines.length * 36 + 16;
    rect(PAD, y, CW, h, { r: 16, fill: COL.band });
    let ny = y + 18;
    for (const ln of lines) { text(PAD + 20, ny, ln, { size: 23, color: COL.muted }); ny += 36; }
    y += h + 24;
  } else {
    y += 8;
  }

  // ── 页脚 ──
  hline(PAD, y, W - PAD, COL.line);
  y += 22;
  text(PAD, y, model.footer.brand, { size: 23, weight: 700, color: COL.ink, font: 'serif' });
  text(W - PAD, y + 2, model.footer.line, { size: 20, color: COL.faint, align: 'right' });
  y += 40;
  const disc = wrapText(model.footer.disclaimer, CW, 20, 400, measure);
  for (const ln of disc) { text(PAD, y, ln, { size: 20, color: COL.faint }); y += 32; }
  y += 36;

  // 背景放最前
  prims.unshift({ t: 'rect', x: 0, y: 0, w: W, h: y, r: 0, fill: COL.paper });
  return { w: W, h: Math.ceil(y), prims, truncated };
}

// ───────────────────────── 绘制（Canvas 2D） ─────────────────────────

function roundRectPath(ctx, x, y, w, h, r) {
  const rr = Math.max(0, Math.min(r || 0, Math.min(w, h) / 2));
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.lineTo(x + w - rr, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
  ctx.lineTo(x + w, y + h - rr);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  ctx.lineTo(x + rr, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
  ctx.lineTo(x, y + rr);
  ctx.quadraticCurveTo(x, y, x + rr, y);
  ctx.closePath();
}

function drawPosterPrims(ctx, prims) {
  if (!ctx) return 0;
  let n = 0;
  for (const p of prims || []) {
    if (p.t === 'rect') {
      roundRectPath(ctx, p.x, p.y, p.w, p.h, p.r);
      if (p.fill) { ctx.fillStyle = p.fill; ctx.fill(); }
      if (p.stroke) { ctx.strokeStyle = p.stroke; ctx.lineWidth = p.lw || 1; ctx.stroke(); }
    } else if (p.t === 'line') {
      ctx.beginPath();
      ctx.moveTo(p.x1, p.y1);
      ctx.lineTo(p.x2, p.y2);
      ctx.strokeStyle = p.color || COL.hair;
      ctx.lineWidth = p.lw || 1;
      ctx.stroke();
    } else if (p.t === 'text') {
      ctx.font = fontStr(p.weight, p.size, p.font);
      ctx.fillStyle = p.color || COL.ink;
      ctx.textBaseline = 'top';
      ctx.textAlign = p.align === 'center' ? 'center' : (p.align === 'right' ? 'right' : 'left');
      ctx.fillText(p.text, p.x, p.y);
    }
    n++;
  }
  return n;
}

function posterScale(h) {
  if (h <= 3400) return 2;
  if (h <= 4600) return 1.5;
  return 1.2;
}

module.exports = { buildPosterModel, layoutPoster, drawPosterPrims, wrapText, posterScale, fontStr, W, PAD, CW, MAX_H, COL };
