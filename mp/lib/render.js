// 结果页视图模型：把引擎结果 + 解析对象转成 WXML 能直接循环的数据，不碰 DOM / wx。
// 设计原则：每个体系先吃通用层（brief / factHead / 解析 dimensions·sections·tables），
// 再叠一块本体系的盘面可视化；没有专属盘面的体系（奇门/六壬/太乙/运气…）靠解析表格兜底。

// 浅色纸面五行色，与网页版 src/report.js EL_COLOR.light 同源（木翠绿 / 火正红 / 土深褐 / 金橄榄金 / 水靛蓝）
const EL_COLOR = { 木: '#176d3f', 火: '#a02222', 土: '#683f27', 金: '#7d6f12', 水: '#18558b' };

const clip = (s, n) => {
  const t = String(s == null ? '' : s);
  return t.length > n ? t.slice(0, n) + '…' : t;
};
const num = (v, d) => (typeof v === 'number' && Number.isFinite(v) ? v : (Number.isFinite(Number(v)) ? Number(v) : d));
const arr = (v) => (Array.isArray(v) ? v : []);

function tierClass(tier) {
  const t = String(tier || '');
  if (/大吉|吉/.test(t)) return 'good';
  if (/大忌|忌|凶/.test(t)) return 'bad';
  return 'mid';
}

function copyText(parts) {
  // 极简纯文本拼装，供「复制全文」按钮使用
  const out = [];
  const push = (t) => { if (t) out.push(String(t)); };
  const v = parts;
  if (v.title) push(v.title);
  if (v.brief) {
    push(v.brief.lead);
    for (const s of arr(v.brief.sections)) push(`【${s.h}】${s.t}`);
    for (const a of arr(v.brief.advice)) push('· ' + (typeof a === 'string' ? a : a.text || ''));
  }
  if (v.fact) {
    push(v.fact.headline);
    for (const f of arr(v.fact.facts)) push(`${f.k}：${f.v}`);
    push(v.fact.note);
  }
  if (!v.brief && !v.fact && v.summary) push(v.summary);
  if (v.env) {
    push(`【${v.env.headline}】${v.env.direction || ''} ${v.env.confidence || ''}`);
    for (const f of arr(v.env.factors)) push(`· ${f.name}：${f.state} ${f.impact || ''}`);
    if (v.env.advice && v.env.advice.length) push('建议：' + v.env.advice.join('；'));
    if (v.env.risk) push('留意：' + v.env.risk);
  }
  for (const d of arr(v.dims)) push(`【${d.label}】${d.text}${d.advice ? '\n' + d.advice : ''}`);
  for (const s of arr(v.sections)) push(`【${s.label}】${s.text}`);
  const gz = (x) => (x == null ? '' : (typeof x === 'string' ? x : (x.ganzhi || x.text || x.name || '')));
  for (const b of arr(v.blocks)) {
    switch (b.type) {
      case 'bazi':
        for (const p of arr(b.pillars)) push(`${p.label}：${p.ganzhi}${p.tenGod ? ' ' + p.tenGod : ''}${p.hidden ? '（藏干 ' + p.hidden + '）' : ''}${p.nayin ? ' ' + p.nayin : ''}`);
        push('五行：' + arr(b.wuxing).map((x) => `${x.name}${x.val}(${x.pct}%)`).join(' '));
        if (arr(b.dayun).length) push('大运：' + b.dayun.map((x) => `${x.ganzhi}${x.age ? '(' + x.age + ')' : ''}`).join(' '));
        if (b.liunian) push(`流年：${b.liunian.year || ''} ${b.liunian.ganzhi || ''} ${b.liunian.tier || ''} ${b.liunian.note || ''}`.trim());
        break;
      case 'ziwei':
        push(`${b.soul || ''} ${b.bureau || ''} ${b.lunar || ''}`.trim());
        for (const p of arr(b.palaces)) push(`${p.isSoul ? '★' : ''}${p.palace} ${p.ganzhi}：${arr(p.main).join('、')}${arr(p.aux).length ? '（' + p.aux.join('、') + '）' : ''} ${p.daxian ? '大限 ' + p.daxian : ''}`);
        if (arr(b.patterns).length) push('格局：' + b.patterns.join('、'));
        break;
      case 'liuyao':
        push(`本卦 ${b.benName || ''}${b.bianName ? ' → 变卦 ' + b.bianName : ''}　日辰 ${b.dayGanZhi || ''}　用神 ${b.useGod || ''}`);
        for (const l of arr(b.lines)) push(`${l.name || l.pos} ${l.yang ? '━━━' : '━ ━'}${l.moving ? ' ○' : ''} ${l.liuqin || ''} ${l.liushen || ''} ${l.ganzhi || ''}${l.shi ? ' 世' : ''}${l.ying ? ' 应' : ''}`);
        break;
      case 'meihua':
        push(`本卦 ${b.ben}　互卦 ${b.hu}　变卦 ${b.bian}　错卦 ${b.cuo}　综卦 ${b.zong}${b.movingName ? '　动爻 ' + b.movingName : ''}`);
        for (const l of arr(b.lines)) push(`${l.name || l.pos} ${l.yang ? '━━━' : '━ ━'}${l.moving ? ' ○' : ''}`);
        if (b.bodyUse) push('体用：' + b.bodyUse);
        break;
      case 'almanac':
        push(`${b.lunar || ''} ${gz(b.gz.year)}年 ${gz(b.gz.month)}月 ${gz(b.gz.day)}日 ${gz(b.gz.hour)}时`.trim());
        if (arr(b.yi).length) push('宜：' + b.yi.join('、'));
        if (arr(b.ji).length) push('忌：' + b.ji.join('、'));
        push([b.zhiXing && '建除 ' + b.zhiXing, b.dayGod && '值神 ' + b.dayGod, b.xiu && '星宿 ' + b.xiu, b.chong && '冲煞 ' + b.chong, b.taiShen && '胎神 ' + b.taiShen, b.nayin && '纳音 ' + b.nayin].filter(Boolean).join('　'));
        if (arr(b.hours).length) push('时辰：' + b.hours.map((h) => `${h.name}${h.luck || ''}`).join(' '));
        break;
      case 'tarot':
        if (b.spread) push('牌阵：' + b.spread);
        for (const c of arr(b.cards)) push(`${c.idx}. ${c.position || ''} ${c.name}（${c.orientation || (c.upright ? '正位' : '逆位')}）${c.keywords ? ' ' + c.keywords : ''}${c.core ? '\n   ' + c.core : ''}`);
        break;
      case 'slip':
        push(`${b.no != null ? '第 ' + b.no + ' 签' : ''} ${b.title || ''} ${b.level || ''}`.trim());
        for (const l of arr(b.lines)) push(l);
        if (b.meaning) push(b.meaning);
        if (b.advice) push('建议：' + b.advice);
        break;
      case 'trend':
        push('走势：' + arr(b.bars).map((x) => `${x.age}岁 ${x.score}`).join('　'));
        if (b.best) push('高峰：' + b.best.map((x) => (typeof x === 'string' ? x : `${x.ganZhi || x.age || ''}${x.note ? ' ' + x.note : ''}`)).join('；'));
        if (b.worst) push('低谷：' + b.worst.map((x) => (typeof x === 'string' ? x : `${x.ganZhi || x.age || ''}${x.note ? ' ' + x.note : ''}`)).join('；'));
        break;
      case 'mbti':
        push(`${b.code} ${b.title}${b.oneLine ? '　' + b.oneLine : ''}`);
        if (arr(b.keywords).length) push('关键词：' + b.keywords.join('、'));
        for (const d of arr(b.dims)) push(`${d.name}：${d.picked || ''}（${d.left} ${d.leftPct}% / ${d.right} ${d.rightPct}%）${d.strength ? ' ' + d.strength : ''}`);
        break;
      case 'constitution':
        push(`主质：${b.primary.name}（转化分 ${b.primary.converted}，${b.primary.level}）${b.secondary ? ' 兼 ' + b.secondary : ''}`);
        if (b.primary.oneLine) push(b.primary.oneLine);
        if (b.primary.tendency) push('倾向：' + b.primary.tendency);
        if (arr(b.primary.care).length) push('调养：' + b.primary.care.join('；'));
        if (arr(b.scales).length) push('九质得分：' + b.scales.map((s) => `${s.name}${s.converted}`).join(' '));
        break;
      case 'fengshui':
        push(`命卦 ${b.gua}（${b.group || ''} ${b.direction || ''}）`);
        if (arr(b.lucky).length) push('四吉：' + b.lucky.map((x) => `${x.star}${x.direction}`).join('　'));
        if (arr(b.unlucky).length) push('四凶：' + b.unlucky.map((x) => `${x.star}${x.direction}`).join('　'));
        break;
      case 'name':
        push(`${b.fullName}　总分 ${b.total} ${b.grade || ''}${b.summary ? '　' + b.summary : ''}`);
        for (const d of arr(b.dims)) push(`${d.label}：${d.score}${d.desc ? '　' + d.desc : ''}`);
        if (arr(b.wuge).length) push('五格：' + b.wuge.map((w) => `${w.name || w.key}${w.num}（${w.level || ''}）`).join(' '));
        break;
      case 'zeri':
        if (b.bestText) push('首选：' + b.bestText);
        if (b.usableText) push('可用：' + b.usableText);
        for (const d of arr(b.days)) push(`${d.date} ${d.zhiXing || ''} ${d.score}分 ${d.verdict || ''}`);
        break;
      case 'xiaoliuren':
        if (arr(b.steps).length) push('落宫：' + b.steps.join(' → '));
        push(`${b.palace}（${b.luck}）${b.text ? ' ' + b.text : ''}`);
        if (b.timingHint) push(b.timingHint);
        for (const s of arr(b.scenes)) push(`${s.name}：${s.text}`);
        break;
      case 'star':
        push(`${b.name}（${b.element || ''}·${b.planet || ''}）${b.keywords ? '　' + b.keywords : ''}`);
        if (b.text) push(b.text);
        for (const d of arr(b.daily && b.daily.dims)) push(`${d.name} ${'★'.repeat(d.stars)} ${d.text || ''}`.trim());
        if (b.daily && (b.daily.color || b.daily.number != null)) push(`幸运色 ${b.daily.color || ''}　幸运数 ${b.daily.number != null ? b.daily.number : ''}`);
        break;
      case 'chenggu':
        push(`骨重 ${b.label}　${b.band}`);
        if (b.text) push(b.text);
        if (b.songTitle) push(b.songTitle);
        if (b.songText) push(b.songText);
        if (b.songPlain) push(b.songPlain);
        break;
      case 'hepan':
        push(`合盘得分 ${b.total}（${b.level || ''}）`);
        break;
      case 'qimen':
        if (b.siZhuText) push('四柱：' + b.siZhuText);
        push(`${b.dun || ''}${b.juNumber != null ? b.juNumber + '局' : ''}${b.ju ? ' ' + b.ju : ''}　值符 ${b.zhiFu || ''}　值使 ${b.zhiShi || ''}`.trim());
        break;
      case 'daliuren':
        push(`日干支 ${b.dayGanZhi}　时支 ${b.hourZhi}${b.geJu ? '　课格 ' + b.geJu : ''}`);
        for (const c of arr(b.chuan)) push(`${c.label}：${c.zhi} ${c.jiang} ${c.liuqin}`);
        break;
      case 'taiyi':
        push(`太乙神数 ${b.year} 年（积年 ${b.jinian}，${b.dunText}${b.ju}局）`);
        push(`太乙落 ${b.palace} ${b.dir || ''} ${b.li || ''}　主算 ${b.zhu != null ? b.zhu : ''}　客算 ${b.ke != null ? b.ke : ''}　${b.grade || ''}`);
        if (b.gradeText) push(b.gradeText);
        break;
      case 'wuyun':
        push(`${b.year}年 ${b.ganzhi}　中运 ${b.zhongyun}　司天 ${b.sitian}　在泉 ${b.zaiquan}`);
        break;
      default: break;
    }
  }
  for (const t of arr(v.tables)) {
    push(`【${t.title}】`);
    if (arr(t.columns).length) push(arr(t.columns).join(' | '));
    for (const row of arr(t.rows)) push(arr(row).join(' | '));
  }
  if (v.plain) push(v.plain);
  if (v.disclaimer) push(v.disclaimer);
  return out.join('\n');
}

function buildBazi(r) {
  const order = [['year', '年柱'], ['month', '月柱'], ['day', '日柱'], ['hour', '时柱']];
  const pillars = [];
  for (const [k, label] of order) {
    const p = r.pillars && r.pillars[k];
    if (!p) continue;
    pillars.push({
      label,
      ganzhi: p.ganzhi,
      stem: p.stem, branch: p.branch,
      stemColor: EL_COLOR[p.stemElement] || '#333',
      branchColor: EL_COLOR[p.branchElement] || '#333',
      tenGod: p.stemTenGod || '',
      nayin: p.nayin || '',
      hidden: arr(p.hidden).map((h) => `${h.stem}·${h.tenGod}`).join(' '),
      shensha: arr(p.shensha).slice(0, 5).join('、'),
    });
  }
  const wx = r.wuxing || {};
  const keys = ['木', '火', '土', '金', '水'];
  const total = keys.reduce((n, k) => n + num(wx[k], 0), 0) || 1;
  const wuxing = keys.map((k) => ({
    name: k, val: num(wx[k], 0), pct: Math.max(2, Math.round((num(wx[k], 0) / total) * 100)),
    color: EL_COLOR[k],
  }));
  const dayun = arr(r.dayun && r.dayun.list).slice(0, 8).map((x) => ({
    ganzhi: x.ganzhi,
    age: (x.startAge != null ? x.startAge + ' 岁' : ''),
    from: clip(x.fromDate || '', 10),
    tier: (x.luck && (x.luck.tier || x.luck.grade)) || '',
    tierClass: tierClass(x.luck && (x.luck.tier || x.luck.grade)),
  }));
  const ln = r.liunian && r.liunian[0];
  const liunian = ln ? {
    year: ln.year, ganzhi: ln.ganzhi, age: ln.age,
    tier: (ln.luck && ln.luck.tier) || '',
    tierClass: tierClass(ln.luck && ln.luck.tier),
    note: clip(ln.luck && ln.luck.note || '', 60),
  } : null;
  return { type: 'bazi', pillars, wuxing, dayun, liunian };
}

function buildZiwei(r) {
  const palaces = arr(r.palaces).map((p) => ({
    palace: p.palace || '',
    ganzhi: p.ganzhi || '',
    isSoul: !!p.isSoul,
    isBody: !!p.isBody,
    main: arr(p.stars).filter((x) => x.type === '主星' || x.type === '吉星' || x.type === '煞星').map((x) => `${x.name}${x.brightness ? '·' + x.brightness : ''}`).slice(0, 4),
    aux: arr(p.stars).filter((x) => !['主星', '吉星', '煞星'].includes(x.type)).map((x) => x.name).slice(0, 4),
    daxian: p.daxian ? `${p.daxian.start}–${p.daxian.end}` : '',
  }));
  return {
    type: 'ziwei', palaces,
    soul: r.soul ? `${r.soul.palace || ''} ${r.soul.ganzhi || ''}` : '',
    bureau: r.bureau ? r.bureau.name : '',
    lunar: r.lunar ? `农历 ${r.lunar.year}年 ${r.lunar.month}月 ${r.lunar.day}日` : '',
    patterns: arr(r.patterns).slice(0, 5).map((x) => x.name || x).filter(Boolean),
  };
}

function buildLiuyao(r) {
  const ben = r.ben || {};
  const lines = arr(ben.lines).slice().sort((a, b) => b.position - a.position).map((l) => ({
    pos: l.position, name: l.name,
    yang: l.yinYang === '阳',
    moving: !!l.moving,
    liuqin: l.liuqin || '', liushen: l.liushen || '', ganzhi: l.ganzhi || '',
    shi: l.position === ben.shi, ying: l.position === ben.ying,
  }));
  return {
    type: 'liuyao',
    benName: ben.name || '', bianName: (r.bian && r.bian.name) || '',
    lines,
    dayGanZhi: (r.dayGanZhi && (r.dayGanZhi.name || r.dayGanZhi.ganzhi)) || r.dayGanZhi || '',
    useGod: r.useGod && (r.useGod.name || r.useGod.liuqin) || '',
  };
}

function buildMeihua(r) {
  const lines = arr(r.lines).slice().sort((a, b) => b.position - a.position).map((l) => ({
    pos: l.position, name: l.name, yang: l.yinYang === '阳', moving: !!l.moving,
  }));
  return {
    type: 'meihua',
    ben: r.ben ? r.ben.name : '', hu: r.hu ? r.hu.name : '', bian: r.bian ? r.bian.name : '',
    cuo: r.cuo ? r.cuo.name : '', zong: r.zong ? r.zong.name : '',
    moving: r.moving, movingName: r.movingName || '', lines,
    bodyUse: r.bodyUse && typeof r.bodyUse === 'object' ? (r.bodyUse.text || '') : (typeof r.bodyUse === 'string' ? r.bodyUse : ''),
  };
}

function buildAlmanac(r, args) {
  const d = String(args && args.datetime || '').slice(0, 10);
  const days = arr(r.monthGrid);
  const grid = [];
  if (days.length) {
    const wdIdx = { 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 日: 0, 天: 0 };
    const first = days[0];
    const offset = (wdIdx[first.weekday] + 6) % 7;
    for (let i = 0; i < offset; i++) grid.push({ empty: true, id: 'e' + i });
    for (const x of days) {
      grid.push({
        id: x.date, date: x.date, day: String(x.date).slice(8, 10),
        lunar: x.lunarText || '', zhiXing: x.zhiXing || '',
        luck: (x.god && x.god.luck) || '',
        isToday: x.date === d,
      });
    }
  }
  return {
    type: 'almanac',
    lunar: r.lunar ? r.lunar.text : '',
    gz: r.ganzhi || {},
    yi: arr(r.yi), ji: arr(r.ji),
    chong: r.chong ? `${r.chong.text || ''} ${r.chong.sha || ''}`.trim() : '',
    dayGod: r.dayGod ? `${r.dayGod.name}·${r.dayGod.type}` : '',
    xiu: r.xiu ? `${r.xiu.zheng}宿${r.xiu.name}（${r.xiu.luck}）` : '',
    taiShen: r.taiShen || '',
    nayin: r.nayin && r.nayin.day ? r.nayin.day.name : '',
    zhiXing: r.zhiXing || '',
    hours: arr(r.hours).map((h) => ({
      name: h.name, zhi: h.zhi, ganZhi: h.ganZhi || '', luck: h.luck || '',
      type: h.type || '', shen: h.shen || '',
    })),
    monthGrid: grid,
    hasMonth: grid.length > 0,
  };
}

function buildTarot(r) {
  return {
    type: 'tarot',
    spread: typeof r.spread === 'string' ? r.spread : (r.spread && (r.spread.name || r.spread.title || r.spread.label) || ''),
    cards: arr(r.cards).map((c, i) => ({
      idx: i + 1,
      position: c.position || '', name: c.name || '',
      upright: c.upright !== false,
      orientation: c.orientation || (c.upright === false ? '逆位' : '正位'),
      keywords: arr(c.keywords).join(' · '),
      core: c.core || '',
    })),
  };
}

function buildSlip(r) {
  const s = r.slip || {};
  return {
    type: 'slip',
    no: s.no, total: s.total || '',
    level: s.level || '', title: s.title || '',
    lines: arr(s.verse).length ? arr(s.verse) : arr(s.poem),
    meaning: s.meaning || '', advice: s.advice || '',
    omen: s.omen || '', palace: s.palace || '',
    chips: arr(s.chips),
  };
}

function buildTrend(r) {
  const pts = arr(r.points);
  const step = Math.max(1, Math.ceil(pts.length / 14));
  const bars = [];
  for (let i = 0; i < pts.length; i += step) {
    const p = pts[i];
    bars.push({ age: p.age, score: p.score, h: Math.max(8, Math.min(100, num(p.score, 50))) });
  }
  const hl = r.highlights || {};
  return {
    type: 'trend', bars,
    firstAge: bars.length ? bars[0].age : '',
    lastAge: bars.length ? bars[bars.length - 1].age : '',
    segments: arr(r.segments).map((s) => `${s.ganZhi} ${s.startAge}–${s.endAge}岁`),
    best: arr(hl.best), worst: arr(hl.worst),
  };
}

function buildMbti(r) {
  return {
    type: 'mbti',
    code: r.type || '', title: r.title || '', oneLine: r.oneLine || '',
    keywords: Array.isArray(r.keywords) ? r.keywords.join(' · ') : (r.keywords || ''),
    // 引擎 pct 是 0–1 的小数（取 picked 一侧的强度），这里换成 0–100 的左右百分比
    dims: arr(r.dims).map((d) => {
      const picked = d.picked || '';
      const left = d.left || ''; const right = d.right || '';
      const raw = Math.abs(num(d.pct, 0));
      const pickedPct = Math.max(0, Math.min(100, Math.round(raw <= 1 ? raw * 100 : raw)));
      const leftPct = picked === left ? pickedPct : 100 - pickedPct;
      return {
        name: d.name || d.key || '', picked, left, right,
        leftPct, rightPct: 100 - leftPct, pickedPct,
        strength: d.strength || '', note: d.note || '',
      };
    }),
  };
}

function buildConstitution(r) {
  const p = r.primary || {};
  const scales = arr(r.scales).map((s) => ({
    name: s.name, converted: num(s.converted, 0), level: s.level || '',
  })).sort((a, b) => b.converted - a.converted);
  return {
    type: 'constitution',
    primary: {
      name: p.name || '', converted: num(p.converted, 0), level: p.level || '',
      oneLine: p.oneLine || '', trait: p.trait || '', tendency: p.tendency || '',
      care: arr(p.care),
    },
    secondary: r.secondary && r.secondary.name ? r.secondary.name : '',
    mingled: !!r.mingled,
    scales,
  };
}

function buildFengshui(r, args) {
  if (args && args.action && args.action !== 'natal') return null;
  const g = r.mingGua || {};
  return {
    type: 'fengshui',
    gua: g.gua || '', num: g.num, direction: g.direction || '', group: g.group || '', compatible: g.compatible || '',
    lucky: arr(r.luckyDirections).map((x) => ({ star: x.star || '', palace: x.palace || '', direction: x.direction || '' })),
    unlucky: arr(r.unluckyDirections).map((x) => ({ star: x.star || '', palace: x.palace || '', direction: x.direction || '' })),
  };
}

function buildName(r) {
  const sc = r.score || {};
  return {
    type: 'name',
    fullName: r.fullName || '',
    total: num(sc.total, 0), grade: sc.grade || sc.band || '', summary: sc.summary || '',
    dims: arr(sc.dims).map((d) => ({ label: d.label || '', score: num(d.score, 0), desc: d.desc || '' })),
    wuge: arr(r.wuge && r.wuge.rows).slice(0, 5).map((x) => ({ key: x.key, num: x.num, level: x.level || '', name: x.name || '' })),
  };
}

function buildZeri(r) {
  const best = arr(r.best); const usable = arr(r.usable);
  const all = arr(r.days);
  const scores = all.map((d) => num(d.score, 0));
  const lo = Math.min(-10, ...scores); const hi = Math.max(10, ...scores);
  return {
    type: 'zeri',
    best, usable, avoidCount: arr(r.avoid).length,
    bestText: best.join('、'), usableText: usable.join('、'),
    days: all.slice(0, 14).map((d) => {
      const sc = num(d.score, 0);
      const v = String(d.verdict || '');
      return {
        date: d.date || '', short: String(d.date || '').slice(5),
        score: sc, verdict: v,
        cls: /推荐|宜|吉|上|优/.test(v) ? 'good' : (/回避|忌|凶|避|下/.test(v) ? 'bad' : 'mid'),
        zhiXing: d.zhiXing || '',
        pct: Math.max(4, Math.min(100, Math.round(((sc - lo) / (hi - lo || 1)) * 100))),
      };
    }),
  };
}

function buildXiaoliuren(r) {
  const res = r.result || {};
  return {
    type: 'xiaoliuren',
    steps: arr(r.steps),
    palace: res.palace || '', luck: res.luck || '', text: res.text || '',
    timingHint: res.timingHint || '',
    scenes: arr(res.scenes).map((s) => ({ name: s.name || '', text: s.text || '' })),
  };
}

function buildStar(r) {
  const sg = r.sign || {};
  const dl = r.daily || {};
  return {
    type: 'star',
    name: sg.name || '', element: sg.element || '', planet: sg.planet || '',
    keywords: sg.keywords || '', compatible: sg.compatible || '', text: sg.text || '',
    degree: sg.degree, provisional: !!sg.provisional,
    daily: {
      dims: arr(dl.dims).map((d) => ({ name: d.name || '', stars: Math.max(0, Math.min(5, num(d.stars, 0))), text: d.text || '' })),
      color: dl.luckyColor || '', number: dl.luckyNumber, hours: arr(dl.luckyHours),
      week: dl.week ? `${dl.week.level || ''}：${dl.week.text || ''}` : '',
    },
  };
}

function buildChenggu(r) {
  const v = r.verdict || {};
  const song = r.song || {};
  return {
    type: 'chenggu',
    label: (r.total && r.total.label) || '',
    band: v.band || '', text: v.text || '',
    songTitle: song.title || '', songText: song.text || '', songPlain: song.plain || '',
  };
}

function buildHepan(r) {
  const sc = r.score || {};
  return { type: 'hepan', total: num(sc.total, 0), level: sc.level || '' };
}

function buildQimen(r) {
  const sz = r.siZhu ? ['year', 'month', 'day', 'time'].map((k) => r.siZhu[k]).filter(Boolean) : [];
  const zs = r.zhiShi;
  return {
    type: 'qimen',
    ju: r.ju || '', dun: r.dun || '', juNumber: r.juNumber,
    siZhu: sz, siZhuText: sz.join(' '),
    zhiFu: r.zhiFu && (r.zhiFu.star || r.zhiFu.name || (typeof r.zhiFu === 'string' ? r.zhiFu : '')) || '',
    zhiShi: zs ? (typeof zs === 'string' ? zs : [zs.gate || zs.star || zs.name || '', zs.gong ? zs.gong + '宫' : ''].filter(Boolean).join('·')) : '',
  };
}

function buildDaliuren(r) {
  const sc = r.sanChuan || {};
  const one = (label, x) => (x ? { label, zhi: x.zhi || '', jiang: x.jiangFull || x.jiang || '', liuqin: x.liuQin || '' } : null);
  return { type: 'daliuren', dayGanZhi: r.dayGanZhi || '', hourZhi: r.hourZhi || '', chuan: [one('初传', sc.chu), one('中传', sc.zhong), one('末传', sc.mo)].filter(Boolean), geJu: r.geJu && (r.geJu.name || r.geJu) || '' };
}

function buildTaiyi(r) {
  const t = r.taiyi || {}; const v = r.verdict || {}; const s = r.suan || {}; const m = r.meta || {};
  return {
    type: 'taiyi', year: m.year || '', jinian: m.jinian || '', ju: m.ju || '', dunText: m.dunText || '',
    palace: t.palaceName || '', dir: t.dir || '', li: t.li || '', zhu: s.zhu, ke: s.ke, grade: v.label || '', gradeText: v.text || '',
  };
}

function buildWuyun(r) {
  const y = r.year || {}; const z = r.zhongyun || {}; const st = r.sitian || {}; const zq = r.zaiquan || {};
  return { type: 'wuyun', ganzhi: y.ganzhi || '', year: y.nian || '', zhongyun: z.name || '', sitian: st.qi || '', zaiquan: zq.qi || '' };
}

function buildInterpret(it) {
  if (!it || typeof it !== 'object') return { env: null, dims: [], sections: [], tables: [], plain: '', followups: [] };
  const e = it.envelope || {};
  const v = e.verdict || {};
  const env = v.headline ? {
    headline: v.headline || '',
    direction: v.direction || '', confidence: v.confidence || '',
    condition: v.condition || '',
    factors: arr(e.factors).map((f) => ({ name: f.name || '', state: f.state || '', impact: f.impact || '' })),
    timeline: arr(e.timeline).map((t) => ({ window: t.window || '', pace: t.pace || '', note: t.note || '' })),
    advice: arr(e.advice).map((x) => (typeof x === 'string' ? x : (x && x.text) || '')).filter(Boolean),
    risk: e.risk || '',
  } : null;
  const dims = arr(it.dimensions).map((d) => ({
    label: d.label || '', text: clip(d.text || '', 800), advice: clip(d.advice || '', 500),
    evidence: arr(d.evidence).slice(0, 6), confidence: d.confidence || '',
  }));
  const sections = arr(it.sections).map((s) => ({ label: s.label || s.h || '', text: clip(s.text || s.t || '', 1200) }));
  const tables = arr(it.tables).map((t) => ({
    title: t.title || '', columns: arr(t.columns), rows: arr(t.rows).slice(0, 24),
    wide: arr(t.columns).length > 5, rowCount: arr(t.rows).length,
  }));
  let plain = '';
  if (typeof it.plain === 'string') plain = it.plain;
  else if (it.plain && typeof it.plain === 'object') plain = it.plain.text || it.plain.summary || '';
  const followups = arr(it.followups).map((f) => (typeof f === 'string' ? f : (f && (f.text || f.q || f.label)) || '')).filter(Boolean).slice(0, 8);
  return { env, dims, sections, tables, plain, followups };
}

/**
 * 主入口：由结果页 / 冒烟测试调用
 * @param {object} E 引擎模块（含 compute/interpret 等）
 * @param {string} sys 体系 key
 * @param {object} r 计算结果
 * @param {object} args 传给 compute 的参数
 * @param {object} [opts] { chenggu }
 */
function buildView(E, sys, r, args, opts) {
  const label = (opts && opts.label) || sys;
  const briefRaw = r && r.brief;
  const brief = briefRaw ? {
    title: briefRaw.title || '',
    chips: arr(briefRaw.chips),
    lead: briefRaw.lead || '',
    sections: arr(briefRaw.sections).map((x) => ({ h: x.h || '', t: clip(x.t || '', 900) })),
    advice: arr(briefRaw.advice).map((x) => (typeof x === 'string' ? x : (x && x.text) || '')).filter(Boolean),
    caveat: briefRaw.caveat || '', footer: briefRaw.footer || '',
  } : null;
  const fh = r && r.factHead;
  const fact = fh ? {
    kicker: fh.kicker || '', headline: fh.headline || '',
    facts: arr(fh.facts).map((x) => ({ k: x.k || '', v: x.v || '' })),
    note: fh.note || '',
  } : null;
  let it = null;
  if (E && typeof E.interpret === 'function') {
    try { it = E.interpret(r, args); } catch (e) { it = null; }
  }
  const interp = buildInterpret(it);
  const blocks = [];
  switch (sys) {
    case 'bazi': blocks.push(buildBazi(r)); break;
    case 'ziwei': blocks.push(buildZiwei(r)); break;
    case 'liuyao': blocks.push(buildLiuyao(r)); break;
    case 'meihua': blocks.push(buildMeihua(r)); break;
    case 'almanac': blocks.push(buildAlmanac(r, args)); break;
    case 'tarot': blocks.push(buildTarot(r)); break;
    case 'qian': case 'guanyin': blocks.push(buildSlip(r)); break;
    case 'trend': blocks.push(buildTrend(r)); break;
    case 'mbti': blocks.push(buildMbti(r)); break;
    case 'constitution': blocks.push(buildConstitution(r)); break;
    case 'fengshui': { const b = buildFengshui(r, args); if (b) blocks.push(b); break; }
    case 'name': blocks.push(buildName(r)); break;
    case 'zeri': blocks.push(buildZeri(r)); break;
    case 'xiaoliuren': blocks.push(buildXiaoliuren(r)); break;
    case 'star': blocks.push(buildStar(r)); break;
    case 'chenggu': blocks.push(buildChenggu(r)); break;
    case 'hepan': blocks.push(buildHepan(r)); break;
    case 'qimen': blocks.push(buildQimen(r)); break;
    case 'daliuren': blocks.push(buildDaliuren(r)); break;
    case 'taiyi': blocks.push(buildTaiyi(r)); break;
    case 'wuyunliuqi': blocks.push(buildWuyun(r)); break;
    default: break;
  }
  if (opts && opts.chenggu) blocks.push(buildChenggu(opts.chenggu));

  const summary = String(r && r.summary || '');
  const warnings = summary.split('\n').filter((l) => /^⚠|^时柱|^时辰/.test(l)).slice(0, 4);
  const view = {
    sys, label,
    summary: warnings.length ? '' : summary,
    warnings,
    brief, fact,
    blocks,
    env: interp.env,
    dims: interp.dims,
    sections: interp.sections,
    tables: interp.tables,
    plain: interp.plain,
    followups: interp.followups,
    disclaimer: (it && it.disclaimer) || r && r.disclaimer || '',
    shortId: r && r.shortId || '',
    systemLabel: (it && it.systemLabel) || '',
  };
  view.title = (brief && brief.title) || (fact && fact.kicker) || label;
  view.headline = (fact && fact.headline) || (brief && brief.chips && brief.chips.join(' · ')) || label;
  view.copy = copyText(view);
  return view;
}

module.exports = { buildView, EL_COLOR, tierClass };
