/**
 * 精装排版导出（A4 · 墨底鎏金）
 *
 * 为什么单独一个文件：这不是「把页面打印一遍」，而是把同一份结果重新排成一份文档——
 * 封面、盘面、结构、解读、逐年、十二宫、落款各占一页，页眉页脚与页码都由本模块给。
 * 页面里的「打印」仍是浏览器直接打印（浅色、省墨）；这里给的是可以发人、可以存档的那份。
 *
 * 三条硬规矩：
 *   ① 只读 r / it，不改任何计算结果，也不新增口径；
 *   ② 所有文本先转义——出生地、所问之事都是用户输入，直接拼进 HTML 就是一个注入口；
 *   ③ 分页是算出来的，不靠浏览器碰运气：每页固定 210×297mm，正文按字数预算切成若干页。
 */
(function () {
  'use strict';

  const CSS = `
  .mp-rt{position:fixed;inset:0;z-index:9997;overflow:auto;padding:0 0 64px;
    background:#08070a;color:#e8e2d4;font:14px/1.7 "PingFang SC","Microsoft YaHei",system-ui,sans-serif}
  .mp-rt *{box-sizing:border-box}
  .mp-rt-bar{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:10px;flex-wrap:wrap;
    padding:10px 16px;background:rgba(12,11,9,.92);border-bottom:1px solid rgba(201,168,106,.22);
    -webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
  .mp-rt-bar b{font-size:13px;font-weight:600;letter-spacing:.08em;color:#e6cf9d}
  .mp-rt-bar .sp{flex:none}
  .mp-rt-bar button{font:inherit;font-size:13px;padding:6px 14px;border-radius:7px;cursor:pointer;
    border:1px solid rgba(201,168,106,.35);background:transparent;color:#e8e2d4}
  .mp-rt-bar button:hover{border-color:#e6cf9d;color:#fff}
  .mp-rt-bar button.pri{background:#c9a86a;border-color:#c9a86a;color:#171309;font-weight:600}
  .mp-rt-bar .tip{flex:1;min-width:0;font-size:11.5px;color:#8b8375;line-height:1.6;text-align:right;padding-right:4px}
  @media (max-width:760px){.mp-rt-bar .tip{display:none}}
  .mp-rt-stage{display:flex;flex-direction:column;align-items:center;gap:18px;padding:18px 10px 0}

  /* —— 纸面 —— */
  .sheet{position:relative;width:210mm;height:296.5mm;flex:none;overflow:hidden;
    padding:19mm 18mm 14mm;background:
      radial-gradient(150mm 90mm at 12% -6%,rgba(201,168,106,.09),transparent 62%),
      radial-gradient(120mm 80mm at 100% 108%,rgba(108,143,168,.07),transparent 66%),
      #0b0a08;
    color:#e8e2d4;font-family:"PingFang SC","Microsoft YaHei","Hiragino Sans GB",sans-serif;
    font-size:calc(10.5pt * var(--pf,1));line-height:1.85;
    -webkit-print-color-adjust:exact;print-color-adjust:exact;
    display:flex;flex-direction:column;box-shadow:0 20px 60px -30px #000}
  .sh{display:flex;justify-content:space-between;align-items:baseline;gap:12mm;
    padding-bottom:4mm;margin-bottom:9mm;border-bottom:1px solid rgba(201,168,106,.22);
    font-size:7.5pt;letter-spacing:.26em;color:#8b8375;text-transform:uppercase;white-space:nowrap}
  .sh i{font-style:normal;letter-spacing:.16em;color:#a99f8c;overflow:hidden;text-overflow:ellipsis}
  .sf{display:flex;justify-content:space-between;align-items:baseline;gap:8mm;margin-top:auto;
    padding-top:4mm;border-top:1px solid rgba(201,168,106,.18);font-size:7.5pt;letter-spacing:.16em;color:#7d7669}
  .sf b{font-weight:500;color:#a99f8c;letter-spacing:.24em}

  .eyebrow{font:500 7.5pt/1.4 "PingFang SC",sans-serif;letter-spacing:.34em;color:#c9a86a;text-transform:uppercase}
  h1.rt{font:600 21pt/1.35 "Songti SC","STSong","SimSun",serif;letter-spacing:.04em;margin:2.5mm 0 4mm;color:#f2ead9}
  h2.rt{font:600 13pt/1.5 "Songti SC","STSong","SimSun",serif;letter-spacing:.06em;margin:8mm 0 3mm;
    padding-left:3mm;border-left:2px solid #c9a86a;color:#efe6d3}
  h3.rt{font:600 10.5pt/1.6 "PingFang SC",sans-serif;letter-spacing:.06em;margin:5mm 0 2mm;color:#e6cf9d}
  .sheet p{margin:0 0 3.6mm;text-align:justify;text-justify:inter-ideograph;color:#cfc7b6}
  .sheet .lead{font-size:calc(11.5pt * var(--pf,1));line-height:1.95;color:#e3dccb}
  .sheet .dim{color:#8b8375}
  .sheet .gold{color:#d8b877}
  .sheet em{font-style:normal;color:#e6cf9d}
  .sheet .hr{height:1px;background:rgba(201,168,106,.2);margin:6mm 0}

  /* —— 表 —— */
  table.rt{width:100%;border-collapse:collapse;font-size:calc(9pt * var(--pf,1));margin:0 0 4mm}
  table.rt th{font-weight:500;font-size:7.5pt;letter-spacing:.12em;color:#8b8375;text-align:left;
    padding:2mm 2mm 2mm 0;border-bottom:1px solid rgba(201,168,106,.28);white-space:nowrap}
  table.rt td{padding:2.2mm 2mm 2.2mm 0;border-bottom:1px solid rgba(201,168,106,.10);vertical-align:top;color:#cfc7b6}
  table.rt td.num,table.rt th.num{text-align:right;font-variant-numeric:tabular-nums}
  table.rt td.nowrap{white-space:nowrap}
  table.pat td:first-child,table.pat th:first-child{white-space:nowrap;padding-right:3mm}
  table.rt tr:last-child td{border-bottom:0}
  table.rt b{font-weight:600;color:#efe6d3}
  thead{display:table-header-group}

  /* —— 封面 —— */
  .cover{padding:20mm 18mm 14mm}
  .cover>.body{display:flex;flex-direction:column;flex:1;min-height:0}
  .cover .latin{font:500 7pt/1.6 "PingFang SC",sans-serif;letter-spacing:.52em;color:#a99f8c}
  .cover .vert{position:absolute;right:9mm;top:26mm;writing-mode:vertical-rl;font-size:7.5pt;
    letter-spacing:.5em;color:#7d7669}
  .cover h1{font:600 40pt/1.24 "Songti SC","STSong","SimSun",serif;letter-spacing:.12em;color:#f4ecda;
    margin:26mm 0 6mm;text-shadow:0 0 40px rgba(201,168,106,.18)}
  .cover h1 small{display:block;font-size:15pt;letter-spacing:.3em;color:#c9a86a;font-weight:400;margin-top:5mm}
  .cover .sub{font-size:10pt;letter-spacing:.1em;color:#a99f8c}
  .pillars{display:grid;grid-template-columns:repeat(4,1fr);gap:0;margin:12mm 0 10mm;
    border-top:1px solid rgba(201,168,106,.3);border-bottom:1px solid rgba(201,168,106,.3);padding:6mm 0}
  .pillars>div{padding:0 4mm;border-left:1px solid rgba(201,168,106,.16)}
  .pillars>div:first-child{border-left:0;padding-left:0}
  .pillars .k{font-size:7.5pt;letter-spacing:.3em;color:#8b8375}
  .pillars .gz{font:600 21pt/1.5 "Songti SC","STSong",serif;letter-spacing:.12em;color:#f0e7d4;margin:1mm 0}
  .pillars .g{font-size:8pt;color:#a99f8c;letter-spacing:.04em}
  .meta{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:2.4mm 8mm;font-size:8.5pt}
  .meta div{display:flex;gap:3mm;border-bottom:1px dotted rgba(201,168,106,.14);padding-bottom:1.6mm}
  .meta span{flex:none;width:19mm;color:#7d7669;letter-spacing:.1em}
  .meta b{font-weight:500;color:#ddd5c3}
  .cover .kpi{display:grid;grid-template-columns:repeat(3,1fr);gap:6mm;margin-top:auto;
    padding-top:5mm;border-top:1px solid rgba(201,168,106,.18)}
  .cover .kpi .k{font-size:7pt;letter-spacing:.24em;color:#7d7669}
  .cover .kpi .v{font-size:10pt;color:#ddd5c3;margin-top:1mm;letter-spacing:.04em}
  .cover .sf{margin-top:5mm}

  /* —— 盘面 —— */
  .pill4{display:grid;grid-template-columns:repeat(4,1fr);gap:3mm;margin-bottom:5mm}
  .pill4 .p{border:1px solid rgba(201,168,106,.18);border-radius:1.5mm;padding:3mm 3mm 2.6mm;background:rgba(201,168,106,.035)}
  .pill4 .p .k{font-size:7pt;letter-spacing:.24em;color:#8b8375}
  .pill4 .p .gz{font:600 16pt/1.45 "Songti SC","STSong",serif;letter-spacing:.08em;color:#f0e7d4}
  .pill4 .p .r{font-size:8pt;color:#a99f8c;line-height:1.6}
  .pill4 .p .r em{color:#d8b877}

  .wux{display:flex;height:7mm;border-radius:1mm;overflow:hidden;margin:3mm 0 2mm;background:rgba(255,255,255,.04)}
  .wux i{display:block;height:100%}
  .wux-i{font-size:7.6pt;color:#a99f8c;display:flex;justify-content:space-between;gap:4mm;font-variant-numeric:tabular-nums}

  .stats{display:grid;grid-template-columns:repeat(3,1fr);gap:6mm;margin:4mm 0 6mm}
  .stat .k{font-size:7.5pt;letter-spacing:.22em;color:#8b8375}
  .stat .v{font:600 24pt/1.25 "Songti SC","STSong",serif;color:#f0e7d4;letter-spacing:.03em;margin-top:1mm}
  .stat .v small{font-size:10pt;color:#a99f8c;letter-spacing:.06em;margin-left:2mm}
  .stat .n{font-size:8.2pt;line-height:1.7;color:#9d9483;margin-top:1mm}

  .cols{display:grid;grid-template-columns:1fr 1fr;gap:8mm}
  .cols .box{border-top:1px solid rgba(201,168,106,.2);padding-top:3mm}
  .box .k{font-size:7.5pt;letter-spacing:.2em;color:#8b8375;margin-bottom:1.4mm}
  .box p{font-size:9.4pt;line-height:1.85;margin:0}

  .quote{margin:5mm 0 0;padding:4mm 5mm;border-left:2px solid #c9a86a;background:rgba(201,168,106,.05);
    font:9.6pt/1.9 "Songti SC","STSong",serif;color:#d8d0bf}
  .quote small{display:block;margin-top:1.6mm;font:7.5pt/1.6 "PingFang SC",sans-serif;color:#8b8375;letter-spacing:.1em}

  /* —— 解读 —— */
  .sec{margin-bottom:5mm;break-inside:avoid;page-break-inside:avoid}
  .sec .k{font-size:7.5pt;letter-spacing:.24em;color:#c9a86a;margin-bottom:1.4mm}
  .sec p{margin:0;font-size:calc(10pt * var(--pf,1));line-height:1.92;color:#d3cbbb}

  /* —— 紫微十二宫 —— */
  .zw{display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(4,1fr);gap:1.6mm;
    height:136mm;margin-top:2mm}
  .zw .c{border:1px solid rgba(201,168,106,.18);border-radius:1.2mm;padding:2.2mm 2.4mm;overflow:hidden;
    background:rgba(255,255,255,.012);display:flex;flex-direction:column;gap:.8mm}
  .zw .c.hit{border-color:rgba(201,168,106,.55);background:rgba(201,168,106,.07)}
  .zw .c .h{display:flex;justify-content:space-between;align-items:baseline;gap:2mm;
    font-size:7.4pt;letter-spacing:.1em;color:#a99f8c}
  .zw .c .h b{font-weight:500;color:#e6cf9d;letter-spacing:.16em}
  .zw .c .st{font-size:8.6pt;line-height:1.5;color:#cfc7b6}
  .zw .c .st b{font:600 11pt/1.4 "Songti SC","STSong",serif;color:#f0e7d4;letter-spacing:.04em}
  .zw .c .st i{font-style:normal;font-size:7pt;color:#c9a86a;margin-left:.6mm;vertical-align:.5mm}
  .zw .c .ft{margin-top:auto;font-size:6.8pt;color:#7d7669;letter-spacing:.06em}
  .zw .mid{grid-column:2/4;grid-row:2/4;display:flex;flex-direction:column;justify-content:center;gap:2.6mm;
    padding:4mm 5mm;border:1px solid rgba(201,168,106,.28);border-radius:1.2mm;background:rgba(201,168,106,.05)}
  .zw .mid .t{font:600 15pt/1.4 "Songti SC","STSong",serif;letter-spacing:.12em;color:#f0e7d4;text-align:center}
  .zw .mid .m{display:grid;grid-template-columns:auto 1fr;gap:1.2mm 4mm;font-size:8.4pt;color:#a99f8c}
  .zw .mid .m b{font-weight:500;color:#ddd5c3}
  .chips{display:flex;flex-wrap:wrap;gap:1.6mm;margin:2mm 0 0}
  .chips span{font-size:8pt;padding:.6mm 2.4mm;border:1px solid rgba(201,168,106,.28);border-radius:999px;color:#c3baa8}

  /* —— 屏幕：缩放预览 —— */
  @media screen and (max-width:960px){
    .mp-rt-stage{padding:10px 0 0;gap:10px}
    .sheet{transform:scale(calc(var(--rt-scale,1)));transform-origin:top center;margin-bottom:calc(-296.5mm * (1 - var(--rt-scale,1)))}
  }

  /* —— 打印：只留纸面，工具栏与整站都收起 —— */
  @media print{
    html,body{background:#0b0a08!important}
    body.mp-reporting .wrap{display:none!important}
    body.mp-reporting #mp-report{position:static;inset:auto;overflow:visible;padding:0;background:none}
    #mp-report .mp-rt-bar{display:none!important}
    #mp-report .mp-rt-stage{display:block;padding:0}
    #mp-report .sheet{width:210mm;height:296.5mm;margin:0;box-shadow:none;transform:none;
      break-after:page;page-break-after:always;break-inside:avoid;page-break-inside:avoid}
    #mp-report .sheet:last-child{break-after:auto;page-break-after:auto}
  }
  `;

  const EL_COLOR = { 木: '#6f9a6d', 火: '#bf5b41', 土: '#b8945c', 金: '#cfc3a8', 水: '#6b8fa6' };
  // 页码先占位、最后统一回填：页数要等全部页拼完才知道（尾页会随体系增减）
  const PG = '@@PAGE@@';

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  // 正文里只有 **强调** 与换行两种标记，先转义再放行这两种，避免把 markdown 原样印出来
  function rich(s) {
    return esc(s).replace(/\*\*([^*\n]{1,40})\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
  }
  const num = (v, d = 1) => (Number.isFinite(Number(v)) ? (Math.round(Number(v) * 10 ** d) / 10 ** d).toFixed(d) : '—');
  const today = () => {
    const d = new Date();
    const p = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}.${p(d.getMonth() + 1)}.${p(d.getDate())}`;
  };

  const SYS_LABEL = {
    bazi: '八字', ziwei: '紫微斗数', liuyao: '六爻', meihua: '梅花易数', daliuren: '大六壬',
    qimen: '奇门遁甲', hepan: '合盘', tarot: '塔罗', qian: '福签', guanyin: '观音灵签',
    almanac: '黄历', convert: '农历换算', zeri: '择日', xiaoliuren: '小六壬', star: '星座',
    numerology: '生命数字', trend: '人生K线', fengshui: '风水', name: '起名', mbti: '十六型人格',
    constitution: '中医体质', wuyunliuqi: '五运六气', taiyi: '太乙', chenggu: '称骨'
  };

  /** 一页纸的壳：页眉（章节 + 右标）+ 正文 + 页脚（品牌 / 页码） */
  function sheet(opt, body) {
    return `<section class="sheet${opt.cls ? ' ' + opt.cls : ''}">
      ${opt.cover ? '' : `<div class="sh"><span>${esc(opt.plate || '')}</span><i>${esc(opt.right || '')}</i></div>`}
      <div class="body">${body}</div>
      ${opt.cover ? '' : `<div class="sf"><b>烛微命盘 · ${esc(opt.sys || '')}</b><span>${esc(opt.foot || '')}　${esc(opt.page || PG)}</span></div>`}
    </section>`;
  }

  /* ── 八字：四柱 ─────────────────────────────────────────── */
  function pillarsOf(r) {
    const P = r && r.pillars;
    if (!P) return [];
    return ['year', 'month', 'day', 'hour'].map((k, i) => {
      const p = P[k] || {};
      return {
        key: k, label: ['年柱', '月柱', '日柱', '时柱'][i], short: ['年', '月', '日', '时'][i],
        ganzhi: p.ganzhi || '', stem: p.stem || '', branch: p.branch || '',
        tenGod: k === 'day' ? '日主' : (p.stemTenGod || ''),
        hidden: (p.hidden || []).map((h) => h.stem + (h.tenGod ? '(' + h.tenGod + ')' : '')),
        nayin: p.nayin || '', dishi: p.dishi || '', shensha: p.shensha || []
      };
    });
  }

  function wuxingOf(r) {
    const w = (r && r.wuxing) || {};
    const keys = ['木', '火', '土', '金', '水'];
    const total = keys.reduce((a, k) => a + (Number(w[k]) || 0), 0) || 1;
    return keys.map((k) => ({ k, v: Number(w[k]) || 0, pct: (Number(w[k]) || 0) / total * 100 }));
  }

  function wuxBar(list) {
    const seg = list.map((x) => `<i style="width:${x.pct.toFixed(2)}%;background:${EL_COLOR[x.k]};opacity:${x.v > 0 ? .9 : 0}"></i>`).join('');
    const nums = list.map((x) => `<span>${x.k} ${num(x.v, 1)}<span class="dim"> · ${num(x.pct, 0)}%</span></span>`).join('');
    return `<div class="wux">${seg}</div><div class="wux-i">${nums}</div>`;
  }

  /* ── 封面 ───────────────────────────────────────────────── */
  function coverPage(r, it, opt) {
    const ps = pillarsOf(r);
    const sys = SYS_LABEL[r.system] || r.system || '';
    const head = (it && it.envelope && it.envelope.verdict && it.envelope.verdict.headline) || '';
    const isBazi = r.system === 'bazi' && ps.length === 4;
    const zw = r.system === 'ziwei';
    const meta = [];
    if (isBazi) {
      const w = r.dayMaster || {};
      meta.push(['命主', `${w.stem || ps[2].stem}${w.element || ''}${w.yinYang ? ' · ' + w.yinYang : ''}`]);
      meta.push(['空亡', ((r.pillars.day && r.pillars.day.kongwang) || []).join('') || '—']);
      meta.push(['结构', `${(r.strength && r.strength.level) || '—'}${r.strength && r.strength.score != null ? ' ' + num(r.strength.score, 1) : ''}`]);
      meta.push(['格局', (r.frame && (r.frame.primaryName || (r.frame.primary && r.frame.primary.name))) || '—']);
    } else if (zw) {
      const soul = r.soul || {};
      const body = r.body || {};
      meta.push(['命宫', `${soul.branch || '—'}${soul.ganzhi ? '（' + soul.ganzhi + '）' : ''}`]);
      meta.push(['身宫', `${body.branch || body.palace || '—'}`]);
      meta.push(['五行局', (r.bureau && r.bureau.name) || '—']);
      meta.push(['命主／身主', `${r.lifeMaster || '—'}／${r.bodyMaster || '—'}`]);
    } else {
      meta.push(['体系', sys]);
      meta.push(['时间', opt.datetime || '—']);
      meta.push(['盘号', r.shortId || '—']);
      meta.push(['生成', today()]);
    }
    meta.push(['报告基准', today()]);
    meta.push(['盘号', r.shortId || '—']);

    const kpi = [];
    if (isBazi) {
      const ys = (r.frame && r.frame.yongshen) || {};
      const dy = r.dayun || {};
      kpi.push(['喜用', (ys.favor || []).join(' · ') || '—']);
      kpi.push(['所忌', (ys.avoid || []).join(' · ') || '—']);
      kpi.push(['起运', dy.startAge ? `${dy.startAge.years} 岁 ${dy.startAge.months || 0} 个月` : '—']);
    } else if (zw) {
      const soulP = (r.palaces || []).find((p) => p.isSoul) || {};
      const mains = (soulP.stars || []).filter((s) => s.type === '主星').map((s) => s.name).join(' · ');
      kpi.push(['命宫', `${soulP.branch || '—'}　${mains || '—'}`]);
      const first = (soulP.stars || []).find((s) => s.type === '主星');
      kpi.push(['主星亮度', first ? `${first.name} ${first.brightness || ''}`.trim() : '—']);
      const okP = (r.patterns || []).filter((p) => p.status !== 'broken');
      kpi.push(['成格', okP.length ? okP[0].name : '—']);
    } else {
      const chips = (r.brief && r.brief.chips) || [];
      kpi.push(['要点', chips.slice(0, 2).join(' · ') || '—']);
      kpi.push(['体系', sys]);
      kpi.push(['盘号', r.shortId || '—']);
    }

    return sheet({ cover: true, cls: 'cover', sys }, `
      <div class="latin">ZHUWEI YANYI · PRIVATE CHART</div>
      <div class="vert">本地计算　不上传</div>
      <h1>${isBazi ? '命盘全解' : esc(sys) + '全解'}<small>${esc(opt.title2 || '')}</small></h1>
      <div class="sub">${esc(opt.sub || '')}</div>
      ${isBazi ? `<div class="pillars">${ps.map((p) => `<div><div class="k">${p.short}柱</div>
        <div class="gz">${esc(p.ganzhi)}</div><div class="g">${esc(p.tenGod)}</div></div>`).join('')}</div>`
        : (zw ? `<div class="pillars hua4">${['禄', '权', '科', '忌'].map((t) => {
          const hit = [];
          (r.palaces || []).forEach((p) => (p.stars || []).forEach((s) => { if (s.mutagen === t) hit.push(s.name); }));
          return `<div><div class="k">化${t}</div><div class="gz">${esc(hit.join('·') || '—')}</div></div>`;
        }).join('')}</div>` : '<div style="height:12mm"></div>')}
      ${head ? `<p class="lead" style="margin:0 0 9mm;max-width:150mm">${esc(head)}</p>` : ''}
      <div class="meta">${meta.map(([k, v]) => `<div><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('')}</div>
      <div class="kpi">${kpi.map(([k, v]) => `<div><div class="k">${esc(k)}</div><div class="v">${esc(v)}</div></div>`).join('')}</div>
      <div class="sf" style="border-top:1px solid rgba(201,168,106,.18)">
        <b>烛微命盘 · ${esc(sys)}</b><span>${PG}</span>
      </div>`);
  }

  /* ── 八字：盘面页 ───────────────────────────────────────── */
  function baziPlate(r, opt) {
    const ps = pillarsOf(r);
    const wl = wuxingOf(r);
    const rel = r.relations || {};
    const dayun = (r.dayun && r.dayun.list) || [];
    const rows = ps.map((p) => `<tr>
      <td><b>${p.label}</b></td>
      <td><b style="font:600 12pt/1.4 'Songti SC','STSong',serif">${esc(p.ganzhi)}</b></td>
      <td>${esc(p.tenGod)}</td>
      <td>${esc(p.hidden.join('　')) || '<span class="dim">—</span>'}</td>
      <td>${esc(p.nayin)}</td>
      <td>${esc(p.dishi)}</td>
      <td class="dim" style="font-size:8pt">${esc(p.shensha.slice(0, 2).join('、'))}${p.shensha.length > 2 ? ' 等' : ''}</td>
    </tr>`).join('');

    const dyRows = dayun.slice(0, 7).map((d) => `<tr>
      <td class="num">${esc(d.step)}</td>
      <td>${esc(d.ganzhi)}</td>
      <td>${esc(d.stemTenGod || '')}</td>
      <td class="dim">${esc(String(d.fromDate || '').slice(0, 10))} → ${esc(String(d.toDate || '').slice(0, 10))}</td>
      <td>${esc((d.luck && d.luck.tier) || '—')}<span class="dim">${d.luck && d.luck.score != null ? ' ' + num(d.luck.score, 1) : ''}</span></td>
    </tr>`).join('');

    const rels = [].concat(rel.stems || [], rel.branches || []);
    return sheet({ plate: 'PLATE I · 盘面', right: ps.map((p) => p.ganzhi).join(' · '), sys: '八字', page: PG, foot: opt.foot }, `
      <div class="eyebrow">The Plate</div>
      <h1 class="rt">四柱与五行</h1>
      <table class="rt">
        <thead><tr><th>柱</th><th>干支</th><th>十神</th><th>藏干</th><th>纳音</th><th>地势</th><th>神煞</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>

      <h2 class="rt">五行分量</h2>
      ${wuxBar(wl)}
      <p class="dim" style="font-size:8.6pt;margin-top:1.6mm">${
        wl.filter((x) => x.v <= 0.05).map((x) => x.k + '未透').join('、') || '五行皆见'
      }　·　分量取自插件同一套折算，不作吉凶判据</p>

      ${rels.length ? `<h2 class="rt">干支关系</h2><div class="chips">${rels.map((x) => `<span>${esc(x)}</span>`).join('')}</div>` : ''}

      <h2 class="rt">大运（${esc((r.dayun && r.dayun.direction) || '')}　${esc((r.dayun && r.dayun.startAge) ? `${r.dayun.startAge.years}岁${r.dayun.startAge.months}个月起运` : '')}）</h2>
      <table class="rt">
        <thead><tr><th class="num">步</th><th>干支</th><th>十神</th><th>起止</th><th>吉凶</th></tr></thead>
        <tbody>${dyRows || '<tr><td colspan="5" class="dim">未排大运</td></tr>'}</tbody>
      </table>
    `);
  }

  /* ── 八字：结构页 ───────────────────────────────────────── */
  function baziStructure(r, it, opt) {
    const wl = wuxingOf(r);
    const f = r.frame || {};
    const ys = f.yongshen || {};
    const by = f.bingyao || {};
    const st = r.strength || {};
    const lead = (it && it.lead) || (r.brief && r.brief.lead) || '';
    const favor = (ys.favor || []).join('、');
    const avoid = (ys.avoid || []).join('、');
    const tiaohou = ys.tiaohou || {};

    return sheet({ plate: 'PLATE II · 结构', right: `旺衰 ${num(st.score, 1)}`, sys: '八字', page: PG, foot: opt.foot }, `
      <div class="eyebrow">The Structure</div>
      <h1 class="rt">这张盘的骨架</h1>
      ${lead ? `<p class="lead">${esc(lead)}</p>` : ''}
      <div class="stats">
        <div class="stat"><div class="k">旺衰</div><div class="v">${num(st.score, 1)}<small>${esc(st.level || '')}</small></div>
          <div class="n">${esc(st.basis || '')}</div></div>
        <div class="stat"><div class="k">病 · 药</div><div class="v">${num(by.sick && by.sick.pct, 1)}<small>% → ${num(by.remedy && by.remedy.pct, 1)}%</small></div>
          <div class="n">${esc(by.detail || '')}</div></div>
        <div class="stat"><div class="k">格局</div><div class="v" style="font-size:17pt">${esc(f.primaryName || '—')}</div>
          <div class="n">${esc(((f.geju || []).map((g) => g.name).join('｜')) || '')}</div></div>
      </div>

      <div class="cols">
        <div class="box"><div class="k">用神方向</div>
          <p>喜 <span class="gold">${esc(favor || '—')}</span>；忌 <span class="gold">${esc(avoid || '—')}</span>。<br>
          ${esc(ys.method || '')}</p></div>
        <div class="box"><div class="k">调候</div>
          <p>${esc((tiaohou.narration || tiaohou.text || '—'))}</p></div>
      </div>

      ${ys.tiaohou && ys.tiaohou.qt && ys.tiaohou.qt.quote ? `<div class="quote">「${esc(ys.tiaohou.qt.quote)}」
        <small>${esc(ys.tiaohou.qt.label || '')}　·　${esc(ys.tiaohou.qt.note || '')}</small></div>` : ''}

      <h2 class="rt">地支与从格</h2>
      <p>${esc((r.frame && r.frame.structure && r.frame.structure.detail) || '—')}</p>
      <div class="cols">
        <div class="box"><div class="k">静态从格</div>
          <p>${esc((r.frame && r.frame.structure && r.frame.structure.word) || '—')}${
            r.frame && r.frame.structure && r.frame.structure.congRange ? `（${esc(r.frame.structure.congRange)}）` : ''
          }</p></div>
        <div class="box"><div class="k">财库</div>
          <p>${esc((r.frame && r.frame.caiKu && r.frame.caiKu.verdict) || '—')}${
            r.frame && r.frame.caiKu && r.frame.caiKu.detail ? `<br>${esc(r.frame.caiKu.detail)}` : ''
          }</p></div>
      </div>

      <h2 class="rt">三平衡</h2>
      <p>${esc((r.frame && r.frame.balance && (r.frame.balance.text || r.frame.balance.detail)) || '—')}</p>
    `);
  }

  /* ── 解读页（按字数分页） ───────────────────────────────── */
  function interpretPages(it, opt) {
    const secs = ((it && it.sections) || []).filter((s) => s && s.label && String(s.text || '').trim());
    if (!secs.length) return [];
    const pages = [];
    let cur = [];
    let chars = 0;
    // 一页 A4 在 10pt/1.92 行高下约放得下 1700 字；留出标题与页眉的位置后取 1250，
    // 超一点的页由 autofit() 按档微缩处理，绝不切断正文。
    const BUDGET = 1250;
    // 按「页内还能放多少」动态切节：先按句末标点找断点，找不到才退回字位，
    // 这样长节能从上页的空白处接着排，不会因为整块比剩余空间大就跳到新页留白。
    const cutAt = (text, limit) => {
      if (text.length <= limit) return [text, ''];
      let i = limit;
      while (i > Math.floor(limit * 0.55) && !'。；！？'.includes(text[i - 1])) i--;
      if (i <= Math.floor(limit * 0.55)) return [text.slice(0, limit), text.slice(limit)];
      return [text.slice(0, i), text.slice(i)];
    };
    for (const s of secs) {
      let rest = String(s.text).replace(/\s+$/, '');
      let n = 0;
      while (rest) {
        const room = (cur.length ? BUDGET - chars : BUDGET) - 40;
        if (room < 240) { pages.push(cur); cur = []; chars = 0; continue; }
        const [head, tail] = cutAt(rest, Math.min(room, 1000));
        cur.push({ label: n === 0 ? s.label : `${s.label}（续）`, text: head });
        chars += head.length + 40;
        rest = tail;
        n += 1;
        if (rest) { pages.push(cur); cur = []; chars = 0; }
      }
    }
    if (cur.length) pages.push(cur);
    const ROMAN = ['III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV'];
    return pages.map((group, i) => sheet({
      plate: `PLATE ${ROMAN[i] || 'XIV'} · 解读`,
      right: `解读 ${i + 1} / ${pages.length}`,
      sys: SYS_LABEL[(it && it.system) || ''] || (it && it.systemLabel) || '',
      page: PG, foot: opt.foot
    }, `
      ${i === 0 ? `<div class="eyebrow">Reading</div><h1 class="rt">${esc((it && it.title) || '这一张在说什么')}</h1>
        ${it && it.lead ? `<p class="lead">${esc(it.lead)}</p>` : ''}` : `<div class="eyebrow">Reading · ${i + 1}</div>
        <h1 class="rt">${esc(group[0].label || '继续读')}</h1>`}
      ${group.map((s, j) => `<div class="sec">${i > 0 && j === 0 ? '' : `<div class="k">${esc(s.label)}</div>`}<p>${rich(s.text)}</p></div>`).join('')}
    `));
  }

  /* ── 逐年页 ─────────────────────────────────────────────── */
  function yearPage(r, opt) {
    const list = (r.liunian || []).slice(0, 10);
    if (!list.length) return '';
    const cur = (r.dayun && r.dayun.list || []).find((d) => {
      const y = Number(String(d.fromDate || '').slice(0, 4));
      const y2 = Number(String(d.toDate || '').slice(0, 4));
      const now = new Date().getFullYear();
      return now >= y && now <= y2;
    });
    const rows = list.map((x) => `<tr>
      <td class="num">${esc(x.year)}</td>
      <td class="num dim">${esc(x.age != null ? x.age : '')}</td>
      <td style="padding-left:5mm"><b>${esc(x.ganzhi)}</b></td>
      <td>${esc(x.stemTenGod || '')}</td>
      <td>${esc((x.luck && x.luck.tier) || '—')}<span class="dim">${x.luck && x.luck.score != null ? ' ' + num(x.luck.score, 1) : ''}</span></td>
      <td class="dim">${esc(((x.relations || []).join('、')) || '—')}</td>
    </tr>`).join('');
    return sheet({ plate: 'PLATE · 逐年', right: cur ? `当运 ${cur.ganzhi}` : '', sys: '八字', page: PG, foot: opt.foot }, `
      <div class="eyebrow">Years</div>
      <h1 class="rt">往后十年</h1>
      <p class="dim" style="font-size:9pt">${esc(cur ? `当前大运 ${cur.ganzhi}（${cur.stemTenGod || ''}），${String(cur.fromDate || '').slice(0, 10)} 起。` : '')}
        吉凶档只按干支喜忌折算，不替代具体判断。</p>
      <table class="rt">
        <thead><tr><th class="num">年</th><th class="num">岁</th><th>干支</th><th>十神</th><th>吉凶</th><th>关系</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      ${list.filter((x) => x.suiyun && (x.suiyun.signals || []).length).slice(0, 3).map((x) => `<p style="font-size:9pt">
        <span class="gold">${esc(x.year)}</span>　${esc((x.suiyun.signals || []).map((s) => s.detail || [s.type, s.target].filter(Boolean).join('·')).join('；'))}</p>`).join('')}
    `);
  }

  /* ── 紫微：十二宫 ───────────────────────────────────────── */
  const ZW_POS = { 巳: [1, 1], 午: [1, 2], 未: [1, 3], 申: [1, 4], 酉: [2, 4], 戌: [3, 4], 亥: [4, 4], 子: [4, 3], 丑: [4, 2], 寅: [4, 1], 卯: [3, 1], 辰: [2, 1] };

  function ziweiPage(r, opt) {
    const ps = r.palaces || [];
    if (ps.length !== 12) return '';
    const cells = ps.map((p) => {
      const pos = ZW_POS[p.branch] || [1, 1];
      const stars = (p.stars || []).map((s) => {
        const main = s.type === '主星';
        return `${main ? '<b>' : ''}${esc(s.name)}${s.brightness ? `<i>${esc(s.brightness)}</i>` : ''}${s.mutagen ? `<i>化${esc(s.mutagen)}</i>` : ''}${main ? '</b>' : ''}`;
      }).join('　');
      return `<div class="c${p.isSoul || p.isBody ? ' hit' : ''}" style="grid-row:${pos[0]};grid-column:${pos[1]}">
        <div class="h"><b>${esc(p.palace)}</b><span>${esc(p.ganzhi)}${p.isBody ? ' · 身' : ''}</span></div>
        <div class="st">${stars || '<span class="dim">—</span>'}</div>
        <div class="ft">${p.daxian ? `大限 ${esc(p.daxian.start)}–${esc(p.daxian.end)}` : ''}${
          (p.selfHua || []).length ? '　自化 ' + esc(p.selfHua.map((h) => `${h.star}化${h.type}`).join(' ')) : ''}</div>
      </div>`;
    }).join('');
    const pats = (r.patterns || []).slice(0, 3).map((p) => `<tr>
      <td><b>${esc(p.name)}</b></td><td class="dim">${esc(p.evidence || '')}</td>
      <td class="nowrap">${esc(p.status === 'broken' ? '破格' : p.status === 'ok' ? '成格' : (p.status || ''))}</td>
      <td class="dim" style="font-size:8pt">${esc((p.breaks || []).join('；') || '—')}</td></tr>`).join('');

    return sheet({ plate: 'PLATE · 十二宫', right: `${esc((r.soul && r.soul.ganzhi) || '')}`, sys: '紫微', page: PG, foot: opt.foot }, `
      <div class="eyebrow">The Twelve Palaces</div>
      <h1 class="rt">十二宫全图</h1>
      <div class="zw">
        ${cells}
        <div class="mid">
          <div class="t">${esc((r.bureau && r.bureau.name) || '')}</div>
          <div class="m">
            <span>命宫</span><b>${esc((r.soul && r.soul.branch) || '')}　${esc((r.soul && r.soul.ganzhi) || '')}</b>
            <span>身宫</span><b>${esc((r.body && r.body.palace) || '')}</b>
            <span>命主</span><b>${esc(r.lifeMaster || '')}</b>
            <span>身主</span><b>${esc(r.bodyMaster || '')}</b>
            <span>大限</span><b>${esc((r.daxian && r.daxian.rule) || '')}</b>
          </div>
        </div>
      </div>
      ${pats ? `<h2 class="rt">格局</h2><table class="rt pat">
        <colgroup><col style="width:24mm"><col><col style="width:14mm"><col style="width:56mm"></colgroup>
        <thead><tr><th>格局</th><th>依据</th><th>状态</th><th>破格条件</th></tr></thead><tbody>${pats}</tbody></table>` : ''}
    `);
  }

  /* ── 尾页 ───────────────────────────────────────────────── */
  function tailPage(r, it, opt) {
    const limits = (it && (it.limits || it.caveats)) || [];
    const list = (Array.isArray(limits) ? limits : [limits]).filter(Boolean).slice(0, 6);
    return sheet({ plate: 'PLATE · 依据', right: '方法与边界', sys: SYS_LABEL[r.system] || r.system || '', page: PG, foot: opt.foot }, `
      <div class="eyebrow">Method</div>
      <h1 class="rt">这份报告怎么读</h1>
      <p>本页由插件在本机计算并排版，未上传任何数据。口径随版本走，同一输入同一输出；版本号写在下方，可与页面徽标核对。</p>
      <h2 class="rt">已知边界</h2>
      ${list.length ? `<ul style="margin:0 0 4mm;padding-left:5mm;font-size:9.4pt;line-height:1.9;color:#b9b1a0">
        ${list.map((x) => `<li>${esc(typeof x === 'string' ? x : (x.text || x.note || ''))}</li>`).join('')}
      </ul>` : `<p class="dim">未附边界说明，以页面「方法与验证」为准。</p>`}
      <h2 class="rt">出处</h2>
      <div class="meta">
        <div><span>版本</span><b>v${esc(opt.ver || '')}</b></div>
        <div><span>盘号</span><b>${esc(r.shortId || '—')}</b></div>
        <div><span>体系</span><b>${esc(SYS_LABEL[r.system] || r.system || '—')}</b></div>
        <div><span>生成</span><b>${esc(opt.stamp || '')}</b></div>
      </div>
      <p class="dim" style="margin-top:8mm;font-size:8.6pt">内容用于传统文化学习与自我探索，不构成医疗、投资、法律或人事决策依据。</p>
      <div style="margin-top:auto;text-align:center">
        <div style="font:600 16pt/1.6 'Songti SC','STSong',serif;letter-spacing:.4em;color:#c9a86a">烛微命盘</div>
        <div class="dim" style="font-size:7.5pt;letter-spacing:.24em;margin-top:2mm">ZHUWEI YANXI · LOCAL COMPUTATION</div>
      </div>
    `);
  }

  /** 拼整本：封面 → 盘面 → 结构 → 解读 → 逐年 → 十二宫 → 尾页 */
  function build(last, opt0) {
    const r = (last && last.r) || null;
    if (!r) return null;
    const it = (last && last.it) || null;
    const opt = {
      ver: (typeof window !== 'undefined' && window.__MP_VER) || '',
      stamp: today(),
      datetime: [last.date, last.time].filter(Boolean).join(' '),
      sub: [last.date, last.time].filter(Boolean).join('　') + (last.gender ? `　·　${last.gender === 'female' ? '坤造' : '乾造'}` : '') +
        (last.address ? `　·　${last.address}` : ''),
      title2: r.system === 'bazi'
        ? [
          ((r.dayMaster && r.dayMaster.stem) || '') + ((r.dayMaster && r.dayMaster.element) || ''),
          ((r.pillars && r.pillars.month && r.pillars.month.branch) || '') + '月',
          (r.strength && r.strength.level) || ''
        ].filter(Boolean).join('　·　')
        : '',
      ...(opt0 || {})
    };
    const pages = [];
    const total = () => pages.length;
    const push = (html) => { if (html) pages.push(html); };

    push(coverPage(r, it, opt));
    if (r.system === 'bazi') {
      push(baziPlate(r, opt));
      push(baziStructure(r, it, opt));
    } else if (r.system === 'ziwei') {
      push(ziweiPage(r, opt));
    }
    interpretPages(it, opt).forEach(push);
    if (r.system === 'bazi') push(yearPage(r, opt));

    // 页数要等全部页拼完才知道，所以页码先占位、最后统一回填
    const n = pages.length + 1; // 尾页
    const stamp = (i) => `${String(i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`;
    const fill = (html, i) => html.split(PG).join(stamp(i));
    const body = pages.map((h, i) => fill(h, i)).join('');
    const tail = fill(tailPage(r, it, { ...opt }), n - 1);
    return { html: body + tail, pages: n, css: CSS };
  }

  /* ── 屏幕预览 + 打印 ────────────────────────────────────── */
  let root = null;
  let styled = false;

  /** 样式只注入一次：预览可能开合多次，重复插 <style> 会让页面越来越重 */
  function ensureStyle() {
    if (styled) return;
    styled = true;
    const st = document.createElement('style');
    st.setAttribute('data-plugin', '@local/metaphysics-report');
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  function ensureRoot() {
    if (root && root.isConnected) return root;
    ensureStyle();
    root = document.createElement('div');
    root.id = 'mp-report';
    root.className = 'mp-rt';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-label', '精装 PDF 预览');
    document.body.appendChild(root);
    return root;
  }

  function close() {
    document.body.classList.remove('mp-reporting');
    if (root) { root.remove(); root = null; }
    document.removeEventListener('keydown', onKey);
  }

  function onKey(e) {
    if (e.key === 'Escape') { e.preventDefault(); close(); }
  }

  function open(last) {
    let doc = null;
    try { doc = build(last); } catch (e) { console.error('[metaphysics] 排版导出失败', e); }
    if (!doc) { alert('这张盘还没有可导出的结果。'); return; }
    close();
    const el = ensureRoot();
    const shell = `<div class="mp-rt-bar">
        <b>精装 PDF · 预览</b>
        <span class="sp"></span>
        <span class="tip">深色纸面 · 打印时勾选「背景图形」</span>
        <button type="button" class="pri" data-rt="print">打印 / 存为 PDF</button>
        <button type="button" data-rt="close">关闭</button>
      </div>
      <div class="mp-rt-stage">${doc.html}</div>`;
    // 纸面 HTML 由 build() 内的 esc()/rich() 逐段转义，doc.html 是它的返回值
    el.innerHTML = shell; // html-sink:ok doc.html 全部经 esc()/rich() 生成
    document.body.classList.add('mp-reporting');
    document.addEventListener('keydown', onKey);
    el.addEventListener('click', (e) => {
      const b = e.target && e.target.closest ? e.target.closest('[data-rt]') : null;
      if (!b) return;
      if (b.dataset.rt === 'close') close();
      if (b.dataset.rt === 'print') { try { window.print(); } catch (err) { console.error(err); } }
    });
    // 窄屏：把 A4 纸面等比缩到可视宽度，避免横向滚动
    fitScale(el);
    autofit(el);
    window.addEventListener('resize', () => fitScale(el), { once: true });
    el.scrollTop = 0;
  }

  // 纸面高 296.5mm，内容若略超就按档微缩字号与行距，避免任何一页被切断
  function autofit(el) {
    const steps = [1, 0.96, 0.92, 0.88, 0.84];
    el.querySelectorAll('.sheet').forEach((sh) => {
      for (const s of steps) {
        if (sh.scrollHeight - sh.clientHeight <= 2) break;
        sh.style.setProperty('--pf', String(s));
      }
    });
  }

  function fitScale(el) {
    const stage = el.querySelector('.mp-rt-stage');
    if (!stage) return;
    const w = stage.clientWidth - 20;
    const mm = 210 * 96 / 25.4;
    const s = Math.min(1, w / mm);
    stage.style.setProperty('--rt-scale', s.toFixed(4));
  }

  window.__MP_REPORT = { build, open, close, CSS };
})();
