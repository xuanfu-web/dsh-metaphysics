window.__ModuleLoader__.load({id:"dsh-metaphysics",chunk:"client.report.js",factory(){return(function(){"use strict";const E=`  /* 纸面调色板：深浅两套只换变量，版式、分页、字号不写第二份代码。
     .mp-rt 默认深色（墨底鎏金）；.mp-rt.lt 为浅色（宣纸赭石）。
     打开时先按宿主/系统的外观判定，用户也可在顶部临时改，改完重建同一份文档。 */
  .mp-rt{
    --p-paper:#1e1c19;
    --p-glow1:rgba(201,168,106,.09);
    --p-glow2:rgba(108,143,168,.07);
    --p-ink:#ded6c4;
    --p-ink-strong:#efe7d6;
    --p-ink-body:#cfc7b6;
    --p-ink-soft:#a99f8c;
    --p-ink-dim:#8b8375;
    --p-ink-faint:#918a7b;
    --p-accent:#c9a86a;
    --p-accent-strong:#e6cf9d;
    --p-accent-deep:#d8b877;
    --p-on-accent:#171309;
    --p-rule:rgba(201,168,106,.22);
    --p-rule-mid:rgba(201,168,106,.3);
    --p-rule-soft:rgba(201,168,106,.1);
    --p-fill:rgba(201,168,106,.05);
    --p-fill-2:rgba(201,168,106,.035);
    --p-tint:rgba(255,255,255,.012);
    --p-track:rgba(255,255,255,.04);
    --p-shadow:0 20px 60px -30px #000;
    --p-halo:0 0 40px rgba(201,168,106,.18);
    --p-chrome:#08070a;
    --p-bar:rgba(12,11,9,.92);
    position:fixed;inset:0;z-index:9997;overflow:auto;padding:0 0 64px;
    /* Windows 桌面壳把窗口标题栏（最小化 / 最大化 / 关闭）画在 web 内容之上，
       并在 html 上给出 --dsh-frame-chrome-top。原来 inset:0 直接铺到 y=0，
       预览工具栏恰好压在标题栏按钮下面：看起来重叠，实际点击被 caption 区吃掉。
       这里让出这段高度；普通浏览器没有该变量，回落 0。 */
    top:var(--dsh-frame-chrome-top,0px);
    background:var(--p-chrome);color:var(--p-ink);
    font:14px/1.7 "PingFang SC","Microsoft YaHei",system-ui,sans-serif}
  .mp-rt.lt{
    --p-paper:#fbf7ee;
    --p-glow1:rgba(176,138,74,.1);
    --p-glow2:rgba(96,124,150,.045);
    --p-ink:#241f18;
    --p-ink-strong:#1b1710;
    --p-ink-body:#3a342a;
    --p-ink-soft:#5f584a;
    --p-ink-dim:#6f6656;
    --p-ink-faint:#7a7160;
    --p-accent:#8a5c26;
    --p-accent-strong:#7c5120;
    --p-accent-deep:#8a5a26;
    --p-on-accent:#fdfaf2;
    --p-rule:rgba(122,94,50,.26);
    --p-rule-mid:rgba(122,94,50,.36);
    --p-rule-soft:rgba(122,94,50,.14);
    --p-fill:rgba(150,104,47,.07);
    --p-fill-2:rgba(150,104,47,.045);
    --p-tint:rgba(120,95,55,.02);
    --p-track:rgba(120,95,55,.12);
    --p-shadow:0 16px 40px -30px rgba(74,54,26,.5);
    --p-halo:none;
    --p-chrome:#efe9dc;
    --p-bar:rgba(250,246,237,.94)}
  .mp-rt *{box-sizing:border-box}
  /* 工具栏：五格定版。
     原来是 flex + flex-wrap，窄容器里「跟随外观/深色/浅色」这段会挤到第二行并和
     相邻按钮的边距叠在一起——按「浅色」实际按到的是隔壁按钮，或者只按到 segmented
     控件的缝隙。改成 grid 显式分区后，任何宽度下每个按钮都只占自己那一格。
     同时去掉了 backdrop-filter：sticky 元素叠 backdrop 在 Chromium 上会有重绘错位，
     滚动时按钮会“漂”到 .tip 上面，看起来就是重叠。 */
  .mp-rt-bar{position:sticky;top:0;z-index:3;display:grid;
    grid-template-columns:auto auto minmax(0,1fr) auto auto auto;
    grid-template-areas:"title seg tip zoom print close";
    align-items:center;gap:10px;
    padding:10px 16px;background:var(--p-bar);border-bottom:1px solid var(--p-rule)}
  .mp-rt-bar>b{grid-area:title;font-size:13px;font-weight:600;letter-spacing:.08em;
    color:var(--p-accent-strong);white-space:nowrap}
  .mp-rt-bar .sp{display:none}
  .mp-rt-bar button{font:inherit;font-size:13px;padding:6px 14px;border-radius:7px;cursor:pointer;
    border:1px solid var(--p-rule-mid);background:transparent;color:var(--p-ink);
    white-space:nowrap;justify-self:start;position:relative;z-index:1;
    /* 纸面正文的行高是给阅读用的（1.7 以上），按钮继承下来会白白高出十来像素，
       小屏工具栏因此多占一行高度——这里按控件自己的行高收住 */
    /* 宿主的全局 button 规则在窄屏给所有按钮加了 44px 触控下限，会把这一排
       控件整体撑高、挤到换行重叠——尺寸由这里自己定，不再继承外层 */
    min-height:0;min-width:0;
    line-height:1.25}
  .mp-rt-bar button:hover{border-color:var(--p-accent);color:var(--p-accent-strong)}
  .mp-rt-bar button.pri{background:var(--p-accent);border-color:var(--p-accent);color:var(--p-on-accent);font-weight:600}
  .mp-rt-bar button.pri:hover{filter:brightness(1.06);color:var(--p-on-accent)}
  .mp-rt-bar [data-rt="print"]{grid-area:print}
  .mp-rt-bar [data-rt="close"]{grid-area:close}
  /* 外观三态：跟随宿主 / 深色 / 浅色。只影响这一次预览，不改宿主设置 */
  .mp-rt-bar .seg{grid-area:seg;display:inline-flex;align-items:center;border:1px solid var(--p-rule-mid);
    border-radius:7px;overflow:hidden;justify-self:start}
  .mp-rt-bar .seg button{border:0;border-radius:0;padding:5px 10px;font-size:12px;
    color:var(--p-ink-soft);background:transparent}
  .mp-rt-bar .seg button+button{border-left:1px solid var(--p-rule-soft)}
  .mp-rt-bar .seg button[aria-pressed="true"]{background:var(--p-fill);color:var(--p-accent-strong);font-weight:600}
  /* 缩放：预览整页时最需要的一档，原来只能靠窗口宽度自动决定，没法自己收放 */
  .mp-rt-bar .zoom{grid-area:zoom;display:inline-flex;align-items:center;
    border:1px solid var(--p-rule-mid);border-radius:7px;overflow:hidden;justify-self:start}
  .mp-rt-bar .zoom button{border:0;border-radius:0;padding:5px 8px;font-size:12px;
    color:var(--p-ink-soft);background:transparent;min-width:28px;text-align:center}
  .mp-rt-bar .zoom button+button,.mp-rt-bar .zoom .zoom-val+button{border-left:1px solid var(--p-rule-soft)}
  .mp-rt-bar .zoom .zoom-val{font-size:11.5px;color:var(--p-ink-dim);padding:0 6px;
    min-width:44px;text-align:center;font-variant-numeric:tabular-nums}
  .mp-rt-bar .zoom button[aria-pressed="true"]{background:var(--p-fill);color:var(--p-accent-strong);font-weight:600}
  .mp-rt-bar .tip{grid-area:tip;min-width:0;font-size:11.5px;color:var(--p-ink-dim);line-height:1.6;
    text-align:right;padding-right:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  /* 中等宽度：提示语先撤，打印按钮独占第二行——两行定版，不再由 wrap 随机决定 */
  @media (max-width:1000px){
    .mp-rt-bar{grid-template-columns:auto auto auto auto auto;
      grid-template-areas:"title seg zoom print close"}
    .mp-rt-bar .tip{display:none}
  }
  @media (max-width:820px){
    .mp-rt-bar{grid-template-columns:auto minmax(0,1fr) auto;
      grid-template-areas:"title seg close" "zoom print print";row-gap:8px}
    .mp-rt-bar button.pri{justify-self:stretch;text-align:center}
    .mp-rt-bar .zoom{justify-self:start}
  }
  /* 窄屏：标题让位给外观段，缩放与打印各占一格 */
  @media (max-width:520px){
    .mp-rt-bar>b{display:none}
    .mp-rt-bar{padding:8px 12px;gap:6px 8px;
      grid-template-columns:minmax(0,1fr) auto;
      grid-template-areas:"seg close" "zoom print"}
    .mp-rt-bar .seg{width:100%}
    /* 三档按钮必须单行：一旦「跟随外观」被挤成两行，整个工具栏就多长 10px，
       小屏上纯属白占地方 */
    .mp-rt-bar .seg button{flex:1;padding:5px 3px;font-size:11.5px;white-space:nowrap;
      overflow:hidden;text-overflow:ellipsis;min-height:30px}
    .mp-rt-bar .zoom{justify-self:start;justify-content:flex-start}
    .mp-rt-bar .zoom button{padding:5px 6px;font-size:11.5px;min-width:26px;min-height:30px}
    .mp-rt-bar .zoom .zoom-val{min-width:36px;font-size:10.5px}
    .mp-rt-bar button.pri{justify-self:stretch;padding:6px 10px;font-size:12.5px;min-height:30px}
  }
  .mp-rt-stage{display:flex;flex-direction:column;align-items:center;gap:18px;padding:18px 10px 0}

  /* —— 纸面 —— */
  .sheet{position:relative;width:210mm;height:296.5mm;flex:none;overflow:hidden;
    padding:19mm 18mm 14mm;
    background:
      radial-gradient(150mm 90mm at 12% -6%,var(--p-glow1),transparent 62%),
      radial-gradient(120mm 80mm at 100% 108%,var(--p-glow2),transparent 66%),
      var(--p-paper);
    color:var(--p-ink);font-family:"PingFang SC","Microsoft YaHei","Hiragino Sans GB",sans-serif;
    font-size:calc(10.5pt * var(--pf,1));line-height:1.85;
    -webkit-print-color-adjust:exact;print-color-adjust:exact;
    display:flex;flex-direction:column;box-shadow:var(--p-shadow)}
  .sh{display:flex;justify-content:space-between;align-items:baseline;gap:12mm;
    padding-bottom:4mm;margin-bottom:9mm;border-bottom:1px solid var(--p-rule);
    font-size:7.5pt;letter-spacing:.26em;color:var(--p-ink-dim);text-transform:uppercase;white-space:nowrap}
  .sh i{font-style:normal;letter-spacing:.16em;color:var(--p-ink-soft);overflow:hidden;text-overflow:ellipsis}
  .sf{display:flex;justify-content:space-between;align-items:baseline;gap:8mm;margin-top:auto;
    padding-top:4mm;border-top:1px solid var(--p-rule);font-size:7.5pt;letter-spacing:.16em;color:var(--p-ink-faint)}
  .sf b{font-weight:500;color:var(--p-ink-soft);letter-spacing:.24em}

  /* —— 总览：front matter，一页读完，不编进版数 —— */
  .ov{flex:1;display:flex;flex-direction:column;gap:2.05mm;min-height:0}
  .ov-scores{display:grid;grid-template-columns:repeat(4,1fr);gap:2.5mm}
  .ov-card{position:relative;border:1px solid var(--p-rule);background:var(--p-fill-2);padding:1.9mm 2mm 1.5mm;text-align:center}
  .ov-card b{display:block;font-size:7pt;letter-spacing:.2em;color:var(--p-ink-soft);font-weight:500}
  .ov-card i{display:block;font-style:normal;font-size:23pt;line-height:1.08;color:var(--p-accent);font-variant-numeric:tabular-nums}
  .ov-card s{display:block;text-decoration:none;font-size:7.4pt;color:var(--p-ink-dim)}
  .ov-card p{margin:.6mm 0 0;font-size:6.6pt;line-height:1.3;color:var(--p-ink-soft);height:2.2em;overflow:hidden}
  .ov-card em{display:block;margin-top:.5mm;font-style:normal;font-size:6.4pt;line-height:1.3;color:var(--p-accent-deep)}
  .ov-legend{margin:.9mm 0 0;font-size:7pt;line-height:1.35;color:var(--p-ink-faint)}
  .ov-legend b{color:var(--p-ink-soft);font-weight:500}
  .ov-h1{font-size:18pt;line-height:1.25;margin:1.2mm 0 2mm}
  .ov-h{font-size:7.2pt;letter-spacing:.2em;color:var(--p-accent);text-transform:uppercase;margin:0}
  /* 宿主全局有 table{display:block}（响应式兜底）。一旦命中，colgroup 百分比与 fixed 布局
     全部失效，表格只剩内容宽、右边留一大块空白。总览两张表按真表格复原。 */
  .ov table{display:table!important;table-layout:fixed!important;width:100%;border-collapse:collapse;
    font-size:7.6pt;line-height:1.45}
  .ov thead{display:table-header-group!important}
  .ov tbody{display:table-row-group!important}
  .ov tr{display:table-row!important}
  .ov th,.ov td{display:table-cell!important}
  .ov th,.ov td{border:1px solid var(--p-rule-soft);padding:.7mm 1.4mm;text-align:left;vertical-align:middle;
    word-break:break-word;overflow-wrap:anywhere;white-space:normal}
  .ov thead th{background:var(--p-fill);color:var(--p-ink-soft);font-weight:500;letter-spacing:.06em}
  /* 深色下面 --p-rule-soft 只有 10% 白，表格框线几乎消失；两档分开给固定值 */
  .mp-rt:not(.lt) .ov th,.mp-rt:not(.lt) .ov td{border-color:rgba(222,214,196,.18)}
  .mp-rt.lt .ov th,.mp-rt.lt .ov td{border-color:rgba(36,31,24,.28)}
  .ov td b{color:var(--p-ink-strong);font-weight:600}
  .ov .dim{color:var(--p-ink-dim)}
  /* 双系统表：table-layout:fixed + colgroup 18/30/36/16，紫微列折行不撑破右边距 */
  .ov-x{width:100%;font-size:8pt;line-height:1.3}
  .ov-x thead th,.ov-x tbody th{white-space:normal}
  .ov-x td:last-child{color:var(--p-accent);font-weight:500}
  .ov-t{width:100%}
  .ov-t thead th{text-align:center;font-size:7pt}
  .ov-t thead th:first-child{text-align:left;color:var(--p-ink-faint);font-weight:600}
  .ov-t tbody th{font-weight:500;color:var(--p-ink-soft);text-align:left}
  .ov-t td{text-align:center;padding:.7mm .3mm;white-space:nowrap}
  .ov-t td b{display:inline;font-size:9.2pt;line-height:1.2;font-variant-numeric:tabular-nums}
  .ov-t td s{display:inline;text-decoration:none;font-size:6pt;color:var(--p-ink-dim);margin-left:1.4mm}
  .ov-t td.lv-shun b{color:var(--p-accent-strong)}
  .ov-t td.lv-ruo b{color:var(--p-ink-soft)}
  /* 走势：6 组 × 5 柱，组间距 14px；关键年在柱顶打三角 */
  .ov-band{display:grid;grid-template-columns:repeat(6,1fr);gap:14px}
  .ov-band>div{min-width:0}
  .ov-band span{display:block;font-size:6.6pt;line-height:1.3;color:var(--p-ink-dim);letter-spacing:.06em;
    margin-bottom:.7mm;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .ov-g5{position:relative;display:grid;grid-template-columns:repeat(5,1fr);gap:1.2mm;align-items:end;
    height:10mm;border-bottom:1px solid var(--p-rule-soft)}
  .ov-g5 i{position:relative;display:block;background:var(--p-accent);opacity:.4;min-height:1.2mm;overflow:visible}
  .ov-g5 i.hi{opacity:.82}
  /* 关键年改为柱底 2px 竖线：柱顶三角在 8pt 缩印下几乎看不见 */
  .ov-g5 i.k::after{content:'';position:absolute;left:0;right:0;bottom:0;height:min(1.3mm,34%);
    background:var(--p-ink-strong);opacity:.92;border-radius:.5px}
  /* 总断：与正文同一条左边线，不带左右偏移 */
  .ov-concl{margin:0;padding:1.35mm 0 0;border-top:1px solid var(--p-rule)}
  .ov-concl p{margin:0;font-size:7.9pt;line-height:1.5;color:var(--p-ink-body);text-align:left}
  .ov-concl p b{display:inline-block;min-width:3.6mm;color:var(--p-accent);font-weight:500;
    margin-right:1.4mm;letter-spacing:.1em}
  .ov-foot{margin:0;font-size:6.8pt;color:var(--p-ink-faint);line-height:1.5}

  .eyebrow{font:500 7.5pt/1.4 "PingFang SC",sans-serif;letter-spacing:.34em;color:var(--p-accent);text-transform:uppercase}
  h1.rt{font:600 21pt/1.35 "Songti SC","STSong","SimSun",serif;letter-spacing:.04em;margin:2.5mm 0 4mm;color:var(--p-ink-strong)}
  h2.rt{font:600 13pt/1.5 "Songti SC","STSong","SimSun",serif;letter-spacing:.06em;margin:8mm 0 3mm;
    padding-left:3mm;border-left:2px solid var(--p-accent);color:var(--p-ink-strong)}
  h3.rt{font:600 10.5pt/1.6 "PingFang SC",sans-serif;letter-spacing:.06em;margin:5mm 0 2mm;color:var(--p-accent-strong)}
  .sheet p{margin:0 0 3.6mm;text-align:justify;text-justify:inter-ideograph;color:var(--p-ink-body)}
  .sheet .lead{font-size:calc(11.5pt * var(--pf,1));line-height:1.95;color:var(--p-ink)}
  .sheet .dim{color:var(--p-ink-dim)}
  .sheet .gold{color:var(--p-accent-deep)}
  .sheet em{font-style:normal;color:var(--p-accent-strong)}
  .sheet .hr{height:1px;background:var(--p-rule-soft);margin:6mm 0}

  /* —— 表 —— */
  table.rt{width:100%;border-collapse:collapse;font-size:calc(9pt * var(--pf,1));margin:0 0 4mm}
  table.rt th{font-weight:500;font-size:7.5pt;letter-spacing:.12em;color:var(--p-ink-dim);text-align:left;
    padding:2mm 2mm 2mm 0;border-bottom:1px solid var(--p-rule-mid);white-space:nowrap}
  table.rt td{padding:2.2mm 2mm 2.2mm 0;border-bottom:1px solid var(--p-rule-soft);vertical-align:top;color:var(--p-ink-body)}
  table.rt td.num,table.rt th.num{text-align:right;font-variant-numeric:tabular-nums}
  table.rt td.nowrap{white-space:nowrap}
  table.pat td:first-child,table.pat th:first-child{white-space:nowrap;padding-right:3mm}
  table.rt tr:last-child td{border-bottom:0}
  table.rt b{font-weight:600;color:var(--p-ink-strong)}
  thead{display:table-header-group}

  /* —— 封面 —— */
  .cover{padding:20mm 18mm 14mm}
  .cover>.body{display:flex;flex-direction:column;flex:1;min-height:0}
  .cover .latin{font:500 7pt/1.6 "PingFang SC",sans-serif;letter-spacing:.52em;color:var(--p-ink-soft)}
  .cover .vert{position:absolute;right:9mm;top:26mm;writing-mode:vertical-rl;font-size:7.5pt;
    letter-spacing:.5em;color:var(--p-ink-faint)}
  .cover h1{font:600 40pt/1.24 "Songti SC","STSong","SimSun",serif;letter-spacing:.12em;color:var(--p-ink-strong);
    margin:26mm 0 6mm;text-shadow:var(--p-halo)}
  .cover h1 small{display:block;font-size:15pt;letter-spacing:.3em;color:var(--p-accent);font-weight:400;margin-top:5mm}
  .cover .sub{font-size:10pt;letter-spacing:.1em;color:var(--p-ink-soft)}
  .pillars{display:grid;grid-template-columns:repeat(4,1fr);gap:0;margin:12mm 0 10mm;
    border-top:1px solid var(--p-rule-mid);border-bottom:1px solid var(--p-rule-mid);padding:6mm 0}
  .pillars>div{padding:0 4mm;border-left:1px solid var(--p-rule-soft)}
  .pillars>div:first-child{border-left:0;padding-left:0}
  .pillars .k{font-size:7.5pt;letter-spacing:.3em;color:var(--p-ink-dim)}
  .pillars .gz{font:600 21pt/1.5 "Songti SC","STSong",serif;letter-spacing:.12em;color:var(--p-ink-strong);margin:1mm 0}
  .pillars .g{font-size:8pt;color:var(--p-ink-soft);letter-spacing:.04em}
  .meta{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:2.4mm 8mm;font-size:8.5pt}
  .meta div{display:flex;gap:3mm;border-bottom:1px dotted var(--p-rule-soft);padding-bottom:1.6mm}
  .meta span{flex:none;width:19mm;color:var(--p-ink-faint);letter-spacing:.1em}
  .meta b{font-weight:500;color:var(--p-ink-body)}
  .cover .kpi{display:grid;grid-template-columns:repeat(3,1fr);gap:6mm;margin-top:auto;
    padding-top:5mm;border-top:1px solid var(--p-rule)}
  .cover .kpi .k{font-size:7pt;letter-spacing:.24em;color:var(--p-ink-faint)}
  .cover .kpi .v{font-size:10pt;color:var(--p-ink-body);margin-top:1mm;letter-spacing:.04em}
  .cover .sf{margin-top:5mm}
  .brand-mark{font:600 16pt/1.6 "Songti SC","STSong",serif;letter-spacing:.4em;color:var(--p-accent)}

  /* —— 盘面 —— */
  .pill4{display:grid;grid-template-columns:repeat(4,1fr);gap:3mm;margin-bottom:5mm}
  .pill4 .p{border:1px solid var(--p-rule);border-radius:1.5mm;padding:3mm 3mm 2.6mm;background:var(--p-fill-2)}
  .pill4 .p .k{font-size:7pt;letter-spacing:.24em;color:var(--p-ink-dim)}
  .pill4 .p .gz{font:600 16pt/1.45 "Songti SC","STSong",serif;letter-spacing:.08em;color:var(--p-ink-strong)}
  .pill4 .p .r{font-size:8pt;color:var(--p-ink-soft);line-height:1.6}
  .pill4 .p .r em{color:var(--p-accent-deep)}

  .wux{display:flex;height:7mm;border-radius:1mm;overflow:hidden;margin:3mm 0 2mm;background:var(--p-track)}
  .wux i{display:block;height:100%}
  .wux-i{font-size:7.6pt;color:var(--p-ink-soft);display:flex;justify-content:space-between;gap:4mm;font-variant-numeric:tabular-nums}

  .stats{display:grid;grid-template-columns:repeat(3,1fr);gap:6mm;margin:4mm 0 6mm}
  .stat .k{font-size:7.5pt;letter-spacing:.22em;color:var(--p-ink-dim)}
  .stat .v{font:600 24pt/1.25 "Songti SC","STSong",serif;color:var(--p-ink-strong);letter-spacing:.03em;margin-top:1mm}
  .stat .v small{font-size:10pt;color:var(--p-ink-soft);letter-spacing:.06em;margin-left:2mm}
  .stat .n{font-size:8.2pt;line-height:1.7;color:var(--p-ink-dim);margin-top:1mm}

  .cols{display:grid;grid-template-columns:1fr 1fr;gap:8mm}
  .cols .box{border-top:1px solid var(--p-rule);padding-top:3mm}
  .box .k{font-size:7.5pt;letter-spacing:.2em;color:var(--p-ink-dim);margin-bottom:1.4mm}
  .box p{font-size:9.4pt;line-height:1.85;margin:0}

  .quote{margin:5mm 0 0;padding:4mm 5mm;border-left:2px solid var(--p-accent);background:var(--p-fill);
    font:9.6pt/1.9 "Songti SC","STSong",serif;color:var(--p-ink-body)}
  .quote small{display:block;margin-top:1.6mm;font:7.5pt/1.6 "PingFang SC",sans-serif;color:var(--p-ink-dim);letter-spacing:.1em}

  /* —— 解读 —— */
  .sec{margin-bottom:5mm;break-inside:avoid;page-break-inside:avoid}
  .sec .k{font-size:7.5pt;letter-spacing:.24em;color:var(--p-accent);margin-bottom:1.4mm}
  .sec p{margin:0;font-size:calc(10pt * var(--pf,1));line-height:1.92;color:var(--p-ink-body)}

  /* —— 紫微十二宫 —— */
  .zw{display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(4,1fr);gap:1.6mm;
    height:136mm;margin-top:2mm}
  .zw .c{border:1px solid var(--p-rule);border-radius:1.2mm;padding:2.2mm 2.4mm;overflow:hidden;
    background:var(--p-tint);display:flex;flex-direction:column;gap:.8mm}
  .zw .c.hit{border-color:var(--p-accent);background:var(--p-fill)}
  .zw .c .h{display:flex;justify-content:space-between;align-items:baseline;gap:2mm;
    font-size:7.4pt;letter-spacing:.1em;color:var(--p-ink-soft)}
  .zw .c .h b{font-weight:500;color:var(--p-accent-strong);letter-spacing:.16em}
  .zw .c .st{font-size:8.6pt;line-height:1.5;color:var(--p-ink-body)}
  .zw .c .st b{font:600 11pt/1.4 "Songti SC","STSong",serif;color:var(--p-ink-strong);letter-spacing:.04em}
  .zw .c .st i{font-style:normal;font-size:7pt;color:var(--p-accent);margin-left:.6mm;vertical-align:.5mm}
  .zw .c .ft{margin-top:auto;font-size:6.8pt;color:var(--p-ink-faint);letter-spacing:.06em}
  .zw .mid{grid-column:2/4;grid-row:2/4;display:flex;flex-direction:column;justify-content:center;gap:2.6mm;
    padding:4mm 5mm;border:1px solid var(--p-rule-mid);border-radius:1.2mm;background:var(--p-fill)}
  .zw .mid .t{font:600 15pt/1.4 "Songti SC","STSong",serif;letter-spacing:.12em;color:var(--p-ink-strong);text-align:center}
  .zw .mid .m{display:grid;grid-template-columns:auto 1fr;gap:1.2mm 4mm;font-size:8.4pt;color:var(--p-ink-soft)}
  .zw .mid .m b{font-weight:500;color:var(--p-ink-body)}
  .sheet.zw-page .zw{margin-top:1mm}
  .sheet.zw-page h2.rt{margin-top:5mm}
  .chips{display:flex;flex-wrap:wrap;gap:1.6mm;margin:2mm 0 0}
  .chips span{font-size:8pt;padding:.6mm 2.4mm;border:1px solid var(--p-rule-mid);border-radius:999px;color:var(--p-ink-soft)}

  /* —— 全解（按「版」排的叙事页） —— */
  .fr-ph{display:flex;align-items:baseline;gap:3mm;font-size:7pt;letter-spacing:.3em;color:var(--p-ink-dim);text-transform:uppercase}
  .fr-ph b{font:600 9pt/1.3 "Songti SC","STSong",serif;letter-spacing:.16em;color:var(--p-accent-deep);text-transform:none}
  .fr-ph i{margin-left:auto;font-style:normal;letter-spacing:.12em;font-size:7pt;color:var(--p-ink-faint)}
  .fr-title{font:600 20pt/1.4 "Songti SC","STSong","SimSun",serif;letter-spacing:.05em;color:var(--p-ink-strong);margin:3mm 0 3mm}
  .fr-lead{font-size:calc(10.4pt * var(--pf,1));line-height:2;color:var(--p-ink);margin:0 0 5mm;max-width:168mm;text-align:justify}
  .fr-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:5mm;margin:4mm 0 6mm}
  .fr-stat{border-top:1px solid var(--p-rule-mid);padding-top:2.4mm}
  .fr-stat .k{font-size:7pt;letter-spacing:.22em;color:var(--p-ink-dim)}
  .fr-stat .v{font:600 19pt/1.25 "Songti SC","STSong",serif;color:var(--p-ink-strong);margin:.6mm 0}
  .fr-stat .v small{font-size:9pt;font-weight:400;color:var(--p-ink-soft);margin-left:1.6mm;letter-spacing:.04em}
  .fr-stat .n{font-size:8pt;line-height:1.75;color:var(--p-ink-dim)}
  .fr-cols{display:grid;grid-template-columns:1fr 1fr;gap:4mm 8mm;margin:3mm 0 4mm}
  .fr-col .k{font-size:7pt;letter-spacing:.18em;color:var(--p-ink-dim)}
  .fr-col .v{font:600 10.5pt/1.5 "Songti SC","STSong",serif;color:var(--p-ink-strong);margin:.6mm 0}
  .fr-col p{font-size:calc(9.2pt * var(--pf,1));line-height:1.9;margin:0;color:var(--p-ink-body)}
  .fr-sec{margin:4mm 0 2mm;break-inside:avoid}
  .fr-sec .h{font:600 9.6pt/1.5 "PingFang SC",sans-serif;letter-spacing:.1em;color:var(--p-accent-strong);margin-bottom:1.4mm}
  .fr-sec p{font-size:calc(9.4pt * var(--pf,1));line-height:1.95;margin:0;text-align:justify;color:var(--p-ink-body)}
  .fr-tbwrap{margin:3mm 0 4mm}
  .fr-tbwrap .cap{font:600 9.4pt/1.5 "PingFang SC",sans-serif;letter-spacing:.06em;color:var(--p-ink-strong);margin-bottom:1.4mm}
  .fr-tbwrap table.rt{font-size:calc(8.2pt * var(--pf,1));margin-bottom:1.6mm}
  .fr-tbwrap table.rt th{font-size:7pt;padding:1.4mm 1.6mm 1.4mm 0}
  .fr-tbwrap table.rt td{padding:1.5mm 1.6mm 1.5mm 0;line-height:1.65}
  .fr-tn{font-size:7.6pt;line-height:1.75;color:var(--p-ink-faint);margin:0}
  .fr-item{padding:2.8mm 0 2.6mm;border-top:1px solid var(--p-rule-soft);break-inside:avoid}
  .fr-item:first-child{border-top:0;padding-top:0}
  .fr-ih{display:flex;align-items:baseline;gap:2.6mm;flex-wrap:wrap}
  .fr-ih .p{font:600 8pt/1.3 "Songti SC","STSong",serif;letter-spacing:.14em;color:var(--p-accent-deep);min-width:9mm}
  .fr-ih b{font:600 11pt/1.45 "Songti SC","STSong",serif;color:var(--p-ink-strong);letter-spacing:.03em}
  .fr-ih span{font-size:8.2pt;color:var(--p-ink-dim)}
  .fr-conf{margin-left:auto;font-size:7.6pt;color:var(--p-ink-faint);display:flex;align-items:center;gap:1.6mm;letter-spacing:.04em}
  .fr-conf i{display:block;width:14mm;height:1.1mm;background:var(--p-track);border-radius:1mm;overflow:hidden;position:relative}
  .fr-conf i::after{content:"";position:absolute;left:0;top:0;bottom:0;width:var(--w,0%);background:var(--p-accent);border-radius:1mm}
  .fr-item p{font-size:calc(9.2pt * var(--pf,1));line-height:1.9;margin:1.4mm 0 0;color:var(--p-ink-body);text-align:justify}
  .fr-ev{display:flex;flex-wrap:wrap;gap:1.2mm;margin-top:1.6mm}
  .fr-ev span{font-size:7.4pt;color:var(--p-ink-soft);border:1px solid var(--p-rule-soft);border-radius:999px;padding:.3mm 2mm}
  .fr-ev em{font-style:normal;font-size:7.4pt;color:var(--p-ink-faint);margin-right:.6mm;letter-spacing:.1em}
  .fr-tl{margin:2mm 0 3mm}
  .fr-tlrow{display:grid;grid-template-columns:16mm minmax(0,1fr);gap:0 5mm;padding:1.8mm 0;border-top:1px solid var(--p-rule-soft);break-inside:avoid}
  .fr-tlrow:first-child{border-top:0}
  .fr-tly{font:600 8.6pt/1.5 "Songti SC","STSong",serif;color:var(--p-ink-strong);font-variant-numeric:tabular-nums}
  .fr-tly small{display:block;font-weight:400;font-size:7pt;color:var(--p-ink-faint);letter-spacing:.04em}
  .fr-tlb b{font-size:9.2pt;color:var(--p-ink);font-weight:600;margin-right:2mm}
  .fr-tlb em{font-style:normal;font-size:7.2pt;color:var(--p-ink-faint);letter-spacing:.08em}
  .fr-tlb p{margin:.6mm 0 0;font-size:8.2pt;line-height:1.75;color:var(--p-ink-soft)}
  .fr-bars{position:relative;display:flex;align-items:stretch;gap:1.6mm;height:26mm;margin:4mm 0 2mm}
  .fr-bars::after{content:"";position:absolute;left:0;right:0;top:50%;height:1px;background:var(--p-rule)}
  .fr-bcol{flex:1;display:flex;flex-direction:column;align-items:center;gap:1mm;min-width:0}
  .fr-bhalf{flex:1;width:100%;display:flex;flex-direction:column;justify-content:flex-end}
  .fr-bhalf.top{justify-content:flex-end}
  .fr-bhalf.bot{justify-content:flex-start}
  .fr-bcol i{display:block;width:70%;margin:0 auto;background:var(--p-accent);opacity:.8;border-radius:.6mm .6mm 0 0}
  .fr-bcol i.neg{background:var(--p-ink-faint);opacity:.55;border-radius:0 0 .6mm .6mm}
  .fr-bcol span{font-size:6.8pt;color:var(--p-ink-faint);white-space:nowrap;transform:scale(.92)}
  .fr-kv{display:grid;grid-template-columns:1fr 1fr;gap:1.6mm 8mm;margin:2mm 0 4mm}
  .fr-kvi{display:flex;gap:3mm;font-size:8.4pt;line-height:1.7;border-bottom:1px dotted var(--p-rule-soft);padding-bottom:1.2mm}
  .fr-kvi b{font-weight:500;color:var(--p-ink-dim);white-space:nowrap;letter-spacing:.06em}
  .fr-kvi span{color:var(--p-ink-body)}
  .fr-act{margin:2mm 0 3mm;padding:2.6mm 4mm;border-left:1.6pt solid var(--p-accent);background:var(--p-fill);break-inside:avoid}
  .fr-act b{font:600 9.6pt/1.5 "Songti SC","STSong",serif;color:var(--p-ink-strong)}
  .fr-act p{margin:1mm 0 0;font-size:8.6pt;line-height:1.8;color:var(--p-ink-body)}
 .fr-steps{margin-top:1.2mm;padding-left:5mm;font-size:8.2pt;color:var(--p-ink-body)}
 .fr-avoid,.fr-watch{margin-top:1mm;font-size:7.6pt;line-height:1.6;color:var(--p-ink-faint)}
 .fr-avoid i,.fr-watch i{font-style:normal;color:var(--p-accent);margin-right:1.4mm}
  .fr-note{font-size:7.8pt;line-height:1.8;color:var(--p-ink-faint);border-left:1px solid var(--p-rule-soft);padding-left:3mm;margin:3mm 0 1mm}
  .fr-ebox{margin:3mm 0 1mm;padding:2.4mm 3mm;border:1px solid var(--p-rule-soft);background:var(--p-fill-2);border-radius:1.4mm}
  .fr-ebox>b{display:block;font-size:7.2pt;letter-spacing:.12em;color:var(--p-accent);margin-bottom:1.2mm}
  .fr-ebox span{display:inline-block;font-size:7.2pt;line-height:1.6;color:var(--p-ink-soft);border:1px solid var(--p-rule-soft);border-radius:99px;padding:.2mm 1.8mm;margin:0 1.2mm 1mm 0}

  /* —— 屏幕：缩放预览 —— */
  @media screen and (max-width:960px){
    .mp-rt-stage{padding:10px 0 0;gap:10px}
    .sheet{transform:scale(calc(var(--rt-scale,1)));transform-origin:top center;margin-bottom:calc(-296.5mm * (1 - var(--rt-scale,1)))}
  }

  /* —— 打印：只留纸面，工具栏与整站都收起 —— */
  @media print{
    @page{size:A4 portrait;margin:0}
    /* 纸上一律浅纸：界面是深色也印浅底，省墨、灰度可读，也不依赖「背景图形」勾选 */
    body.mp-reporting{background:#fff!important}
    body.mp-reporting>*:not(#mp-report){display:none!important}
    body.mp-reporting #mp-report{position:static;inset:auto;overflow:visible;padding:0;background:none}
    #mp-report .mp-rt-bar{display:none!important}
    #mp-report .mp-rt-stage{display:block;padding:0}
    #mp-report .sheet{width:210mm;height:296.5mm;margin:0;box-shadow:none;transform:none;
      background:#fff!important;color:#241f18!important;
      --p-ink:#241f18;--p-ink-strong:#17140f;--p-ink-body:#3a342a;--p-ink-soft:#5f584a;
      --p-ink-dim:#6f6656;--p-ink-faint:#7a7160;--p-accent:#8a5c26;--p-accent-strong:#7c5120;
      --p-accent-deep:#8a5a26;--p-rule:rgba(122,94,50,.32);--p-rule-mid:rgba(122,94,50,.42);
      --p-rule-soft:rgba(122,94,50,.18);--p-fill:rgba(122,94,50,.07);--p-fill-2:rgba(122,94,50,.05);
      break-after:page;page-break-after:always;break-inside:avoid;page-break-inside:avoid}
    #mp-report .sheet:last-child{break-after:auto;page-break-after:auto}
    #mp-report .cover h1{text-shadow:none;color:#17140f!important}
  }
  `,D={dark:{木:"#6f9a6d",火:"#bf5b41",土:"#b8945c",金:"#cfc3a8",水:"#6b8fa6"},light:{木:"#3f6b47",火:"#a8442c",土:"#8a6a33",金:"#7d7460",水:"#3d6480"}},I=t=>D[t==="light"?"light":"dark"],k="@@PAGE@@";function e(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function M(t){return e(t).replace(/\*\*([^*\n]{1,40})\*\*/g,"<b>$1</b>").replace(/\n/g,"<br>")}const w=(t,a=1)=>Number.isFinite(Number(t))?(Math.round(Number(t)*10**a)/10**a).toFixed(a):"—",T=()=>{const t=new Date,a=i=>String(i).padStart(2,"0");return`${t.getFullYear()}.${a(t.getMonth()+1)}.${a(t.getDate())}`},S={bazi:"八字",ziwei:"紫微斗数",liuyao:"六爻",meihua:"梅花易数",daliuren:"大六壬",qimen:"奇门遁甲",hepan:"合盘",tarot:"塔罗",qian:"福签",guanyin:"观音灵签",almanac:"黄历",convert:"农历换算",zeri:"择日",xiaoliuren:"小六壬",star:"星座",numerology:"生命数字",trend:"人生K线",fengshui:"风水",name:"起名",mbti:"十六型人格",constitution:"中医体质",wuyunliuqi:"五运六气",taiyi:"太乙",chenggu:"称骨"};function x(t,a){return`<section class="sheet${t.cls?" "+t.cls:""}">
      ${t.cover?"":`<div class="sh"><span>${e(t.plate||"")}</span><i>${e(t.right||"")}</i></div>`}
      <div class="body">${a}</div>
      ${t.cover?"":`<div class="sf"><b>烛微命盘 · ${e(t.sys||"")}</b><span>${e(t.foot||"")}　${e(t.page||k)}</span></div>`}
    </section>`}function L(t){const a=t&&t.pillars;return a?["year","month","day","hour"].map((i,r)=>{const n=a[i]||{};return{key:i,label:["年柱","月柱","日柱","时柱"][r],short:["年","月","日","时"][r],ganzhi:n.ganzhi||"",stem:n.stem||"",branch:n.branch||"",tenGod:i==="day"?"日主":n.stemTenGod||"",hidden:(n.hidden||[]).map(o=>o.stem+(o.tenGod?"("+o.tenGod+")":"")),nayin:n.nayin||"",dishi:n.dishi||"",shensha:n.shensha||[]}}):[]}function R(t){const a=t&&t.wuxing||{},i=["木","火","土","金","水"],r=i.reduce((n,o)=>n+(Number(a[o])||0),0)||1;return i.map(n=>({k:n,v:Number(a[n])||0,pct:(Number(a[n])||0)/r*100}))}function G(t,a){const i=a||I("dark"),r=t.map(o=>`<i style="width:${o.pct.toFixed(2)}%;background:${i[o.k]};opacity:${o.v>0?.9:0}"></i>`).join(""),n=t.map(o=>`<span>${o.k} ${w(o.v,1)}<span class="dim"> · ${w(o.pct,0)}%</span></span>`).join("");return`<div class="wux">${r}</div><div class="wux-i">${n}</div>`}function H(t,a,i){const r=L(t),n=S[t.system]||t.system||"",o=a&&a.envelope&&a.envelope.verdict&&a.envelope.verdict.headline||"",c=t.system==="bazi"&&r.length===4,d=t.system==="ziwei",m=i.fr&&i.fr.meta,s=[];if(c&&m){const p=t.dayMaster||{};s.push(["命主",`${m.gender||""}${m.age!=null?` · 周岁 ${m.age}`:""}`]),s.push(["命宫",m.minggong||"—"]),s.push(["身宫",m.shengong||"—"]),s.push(["结构",m.structure||"—"]),s.push(["报告基准",m.baseline||T()]),m.pillars&&s.push(["四柱",m.pillars]),p.stem&&s.push(["日主",`${p.stem}${p.element||""}${p.yinYang?" · "+p.yinYang:""}`])}else if(c){const p=t.dayMaster||{};s.push(["命主",`${p.stem||r[2].stem}${p.element||""}${p.yinYang?" · "+p.yinYang:""}`]),s.push(["空亡",(t.pillars.day&&t.pillars.day.kongwang||[]).join("")||"—"]),s.push(["结构",`${t.strength&&t.strength.level||"—"}${t.strength&&t.strength.score!=null?" "+w(t.strength.score,1):""}`]),s.push(["格局",t.frame&&(t.frame.primaryName||t.frame.primary&&t.frame.primary.name)||"—"])}else if(d){const p=t.soul||{},g=t.body||{};s.push(["命宫",`${p.branch||"—"}${p.ganzhi?"（"+p.ganzhi+"）":""}`]),s.push(["身宫",`${g.branch||g.palace||"—"}`]),s.push(["五行局",t.bureau&&t.bureau.name||"—"]),s.push(["命主／身主",`${t.lifeMaster||"—"}／${t.bodyMaster||"—"}`])}else s.push(["体系",n]),s.push(["时间",i.datetime||"—"]),s.push(["盘号",t.shortId||"—"]),s.push(["生成",T()]);c&&m||(s.push(["报告基准",T()]),s.push(["盘号",t.shortId||"—"]));const f=[];if(c){const p=t.frame&&t.frame.yongshen||{},g=t.dayun||{};f.push(["喜用",(p.favor||[]).join(" · ")||"—"]),f.push(["所忌",(p.avoid||[]).join(" · ")||"—"]),f.push(["起运",g.startAge?`${g.startAge.years} 岁 ${g.startAge.months||0} 个月`:"—"])}else if(d){const p=(t.palaces||[]).find(b=>b.isSoul)||{},g=(p.stars||[]).filter(b=>b.type==="主星").map(b=>b.name).join(" · ");f.push(["命宫",`${p.branch||"—"}　${g||"—"}`]);const y=(p.stars||[]).find(b=>b.type==="主星");f.push(["主星亮度",y?`${y.name} ${y.brightness||""}`.trim():"—"]);const $=(t.patterns||[]).filter(b=>b.status!=="broken");f.push(["成格",$.length?$[0].name:"—"])}else{const p=t.brief&&t.brief.chips||[];f.push(["要点",p.slice(0,2).join(" · ")||"—"]),f.push(["体系",n]),f.push(["盘号",t.shortId||"—"])}return x({cover:!0,cls:"cover",sys:n},`
      <div class="latin">ZHUWEI YANYI · PRIVATE CHART</div>
      <div class="vert">本地计算　不上传</div>
      <h1>${c?"命盘全解":e(n)+"全解"}<small>${e(i.title2||"")}</small></h1>
      <div class="sub">${e(i.sub||"")}</div>
      ${c?`<div class="pillars">${r.map(p=>`<div><div class="k">${p.short}柱</div>
        <div class="gz">${e(p.ganzhi)}</div><div class="g">${e(p.tenGod)}</div></div>`).join("")}</div>`:d?`<div class="pillars hua4">${["禄","权","科","忌"].map(p=>{const g=[];return(t.palaces||[]).forEach(y=>(y.stars||[]).forEach($=>{$.mutagen===p&&g.push($.name)})),`<div><div class="k">化${p}</div><div class="gz">${e(g.join("·")||"—")}</div></div>`}).join("")}</div>`:'<div style="height:12mm"></div>'}
      ${o?`<p class="lead" style="margin:0 0 9mm;max-width:150mm">${e(o)}</p>`:""}
      <div class="meta">${s.map(([p,g])=>`<div><span>${e(p)}</span><b>${e(g)}</b></div>`).join("")}</div>
      <div class="kpi">${f.map(([p,g])=>`<div><div class="k">${e(p)}</div><div class="v">${e(g)}</div></div>`).join("")}</div>
      <div class="sf">
        <b>烛微命盘 · ${e(n)}</b><span>${k}</span>
      </div>`)}function V(t,a){const i=L(t),r=R(t),n=t.relations||{},o=t.dayun&&t.dayun.list||[],c=i.map(s=>`<tr>
      <td><b>${s.label}</b></td>
      <td><b style="font:600 12pt/1.4 'Songti SC','STSong',serif">${e(s.ganzhi)}</b></td>
      <td>${e(s.tenGod)}</td>
      <td>${e(s.hidden.join("　"))||'<span class="dim">—</span>'}</td>
      <td>${e(s.nayin)}</td>
      <td>${e(s.dishi)}</td>
      <td class="dim" style="font-size:8pt">${e(s.shensha.slice(0,2).join("、"))}${s.shensha.length>2?" 等":""}</td>
    </tr>`).join(""),d=o.slice(0,7).map(s=>`<tr>
      <td class="num">${e(s.step)}</td>
      <td>${e(s.ganzhi)}</td>
      <td>${e(s.stemTenGod||"")}</td>
      <td class="dim">${e(String(s.fromDate||"").slice(0,10))} → ${e(String(s.toDate||"").slice(0,10))}</td>
      <td>${e(s.luck&&s.luck.tier||"—")}<span class="dim">${s.luck&&s.luck.score!=null?" "+w(s.luck.score,1):""}</span></td>
    </tr>`).join(""),m=[].concat(n.stems||[],n.branches||[]);return x({plate:"PLATE I · 盘面",right:i.map(s=>s.ganzhi).join(" · "),sys:"八字",page:k,foot:a.foot},`
      <div class="eyebrow">The Plate</div>
      <h1 class="rt">四柱与五行</h1>
      <table class="rt">
        <thead><tr><th>柱</th><th>干支</th><th>十神</th><th>藏干</th><th>纳音</th><th>地势</th><th>神煞</th></tr></thead>
        <tbody>${c}</tbody>
      </table>

      <h2 class="rt">五行分量</h2>
      ${G(r,I(a.theme))}
      <p class="dim" style="font-size:8.6pt;margin-top:1.6mm">${r.filter(s=>s.v<=.05).map(s=>s.k+"未透").join("、")||"五行皆见"}　·　分量取自插件同一套折算，不作吉凶判据</p>

      ${m.length?`<h2 class="rt">干支关系</h2><div class="chips">${m.map(s=>`<span>${e(s)}</span>`).join("")}</div>`:""}

      <h2 class="rt">大运（${e(t.dayun&&t.dayun.direction||"")}　${e(t.dayun&&t.dayun.startAge?`${t.dayun.startAge.years}岁${t.dayun.startAge.months}个月起运`:"")}）</h2>
      <table class="rt">
        <thead><tr><th class="num">步</th><th>干支</th><th>十神</th><th>起止</th><th>吉凶</th></tr></thead>
        <tbody>${d||'<tr><td colspan="5" class="dim">未排大运</td></tr>'}</tbody>
      </table>
    `)}function X(t,a,i){const r=R(t),n=t.frame||{},o=n.yongshen||{},c=n.bingyao||{},d=t.strength||{},m=a&&a.lead||t.brief&&t.brief.lead||"",s=(o.favor||[]).join("、"),f=(o.avoid||[]).join("、"),p=o.tiaohou||{};return x({plate:"PLATE II · 结构",right:`旺衰 ${w(d.score,1)}`,sys:"八字",page:k,foot:i.foot},`
      <div class="eyebrow">The Structure</div>
      <h1 class="rt">这张盘的骨架</h1>
      ${m?`<p class="lead">${e(m)}</p>`:""}
      <div class="stats">
        <div class="stat"><div class="k">旺衰</div><div class="v">${w(d.score,1)}<small>${e(d.level||"")}</small></div>
          <div class="n">${e(d.basis||"")}</div></div>
        <div class="stat"><div class="k">病 · 药</div><div class="v">${w(c.sick&&c.sick.pct,1)}<small>% → ${w(c.remedy&&c.remedy.pct,1)}%</small></div>
          <div class="n">${e(c.detail||"")}</div></div>
        <div class="stat"><div class="k">格局</div><div class="v" style="font-size:17pt">${e(n.primaryName||"—")}</div>
          <div class="n">${e((n.geju||[]).map(g=>g.name).join("｜")||"")}</div></div>
      </div>

      <div class="cols">
        <div class="box"><div class="k">用神方向</div>
          <p>喜 <span class="gold">${e(s||"—")}</span>；忌 <span class="gold">${e(f||"—")}</span>。<br>
          ${e(o.method||"")}</p></div>
        <div class="box"><div class="k">调候</div>
          <p>${e(p.narration||p.text||"—")}</p></div>
      </div>

      ${o.tiaohou&&o.tiaohou.qt&&o.tiaohou.qt.quote?`<div class="quote">「${e(o.tiaohou.qt.quote)}」
        <small>${e(o.tiaohou.qt.label||"")}　·　${e(o.tiaohou.qt.note||"")}</small></div>`:""}

      <h2 class="rt">地支与从格</h2>
      <p>${e(t.frame&&t.frame.structure&&t.frame.structure.detail||"—")}</p>
      <div class="cols">
        <div class="box"><div class="k">静态从格</div>
          <p>${e(t.frame&&t.frame.structure&&t.frame.structure.word||"—")}${t.frame&&t.frame.structure&&t.frame.structure.congRange?`（${e(t.frame.structure.congRange)}）`:""}</p></div>
        <div class="box"><div class="k">财库</div>
          <p>${e(t.frame&&t.frame.caiKu&&t.frame.caiKu.verdict||"—")}${t.frame&&t.frame.caiKu&&t.frame.caiKu.detail?`<br>${e(t.frame.caiKu.detail)}`:""}</p></div>
      </div>

      <h2 class="rt">三平衡</h2>
      <p>${e(t.frame&&t.frame.balance&&(t.frame.balance.text||t.frame.balance.detail)||"—")}</p>
    `)}function K(t,a){const i=(t&&t.sections||[]).filter(s=>s&&s.label&&String(s.text||"").trim());if(!i.length)return[];const r=[];let n=[],o=0;const c=1250,d=(s,f)=>{if(s.length<=f)return[s,""];let p=f;for(;p>Math.floor(f*.55)&&!"。；！？".includes(s[p-1]);)p--;return p<=Math.floor(f*.55)?[s.slice(0,f),s.slice(f)]:[s.slice(0,p),s.slice(p)]};for(const s of i){let f=String(s.text).replace(/\s+$/,""),p=0;for(;f;){const g=(n.length?c-o:c)-40;if(g<240){r.push(n),n=[],o=0;continue}const[y,$]=d(f,Math.min(g,1e3));n.push({label:p===0?s.label:`${s.label}（续）`,text:y}),o+=y.length+40,f=$,p+=1,f&&(r.push(n),n=[],o=0)}}n.length&&r.push(n);const m=["III","IV","V","VI","VII","VIII","IX","X","XI","XII","XIII","XIV"];return r.map((s,f)=>x({plate:`PLATE ${m[f]||"XIV"} · 解读`,right:`解读 ${f+1} / ${r.length}`,sys:S[t&&t.system||""]||t&&t.systemLabel||"",page:k,foot:a.foot},`
      ${f===0?`<div class="eyebrow">Reading</div><h1 class="rt">${e(t&&t.title||"这一张在说什么")}</h1>
        ${t&&t.lead?`<p class="lead">${e(t.lead)}</p>`:""}`:`<div class="eyebrow">Reading · ${f+1}</div>
        <h1 class="rt">${e(s[0].label||"继续读")}</h1>`}
      ${s.map((p,g)=>`<div class="sec">${f>0&&g===0?"":`<div class="k">${e(p.label)}</div>`}<p>${M(p.text)}</p></div>`).join("")}
    `))}const W=40;function N(t){if(!t)return 0;const a=(i,r)=>Math.ceil(String(i||"").length/(r||52));switch(t.t){case"stats":return 5;case"cols":return 1+Math.ceil((t.items||[]).reduce((i,r)=>i+1.4+a(r.text,30),0)/2);case"prose":return 1.6+a(t.text,56);case"table":{const i=(t.cols||[]).length||3,r=i>=6?7:i===5?9:i===4?11:i===3?15:22;return 2.4+(t.rows||[]).reduce((o,c)=>o+1.1+Math.max(1,...c.map(d=>a(d,r))),0)+(t.note?a(t.note,50):0)}case"list":return(t.items||[]).reduce((i,r)=>i+3.2+a(r.text,42)+(r.ev&&r.ev.length?.8+a(r.ev.join("　"),38):0),0);case"timeline":return(t.items||[]).reduce((i,r)=>i+2.6+a(r.note,30),0);case"bars":return 9;case"kv":return Math.ceil((t.items||[]).length/2)*1.5+1;case"action":return 1.4+a(t.text,48)+(Array.isArray(t.steps)?t.steps.reduce((i,r)=>i+.5+a(r,44),0):0)+(t.avoid?1+a(t.avoid,44):0)+(t.watch?1+a(t.watch,44):0);case"evidence":return 1.6+Math.ceil((t.items||[]).length/2);case"note":return 1+a(t.text,60);default:return 1}}function Z(t){if(!t)return"";if(t.t==="stats")return`<div class="fr-stats">${(t.items||[]).map(a=>`<div class="fr-stat"><div class="k">${e(a.k)}</div>
        <div class="v">${e(a.v)}${a.s?`<small>${e(a.s)}</small>`:""}</div>${a.n?`<div class="n">${e(a.n)}</div>`:""}</div>`).join("")}</div>`;if(t.t==="cols")return`${t.h?`<div class="fr-sec"><div class="h">${e(t.h)}</div></div>`:""}<div class="fr-cols">${(t.items||[]).map(a=>`<div class="fr-col">
        <div class="k">${e(a.k)}</div>${a.v?`<div class="v">${e(a.v)}</div>`:""}<p>${M(a.text||"")}</p></div>`).join("")}</div>`;if(t.t==="prose")return`<div class="fr-sec">${t.h?`<div class="h">${e(t.h)}</div>`:""}<p>${M(t.text||"")}</p></div>`;if(t.t==="table")return`<div class="fr-tbwrap">${t.h?`<div class="cap">${e(t.h)}</div>`:""}<table class="rt">
        <thead><tr>${(t.cols||[]).map(a=>`<th>${e(a)}</th>`).join("")}</tr></thead>
        <tbody>${(t.rows||[]).map(a=>`<tr>${a.map(i=>`<td>${e(i)}</td>`).join("")}</tr>`).join("")}</tbody></table>
        ${t.note?`<p class="fr-tn">${e(t.note)}</p>`:""}</div>`;if(t.t==="list")return`${t.h?`<div class="fr-sec"><div class="h">${e(t.h)}</div></div>`:""}${(t.items||[]).map(a=>`<div class="fr-item">
        <div class="fr-ih">${a.p||a.no?`<span class="p">${e(a.p||a.no)}</span>`:""}<b>${e(a.title)}</b>${a.sub?`<span>${e(a.sub)}</span>`:""}
          ${a.conf?`<span class="fr-conf">${e(a.conf)}%<i style="--w:${Math.max(0,Math.min(100,Number(a.conf)||0))}%"></i></span>`:""}</div>
        ${a.text?`<p>${M(a.text)}</p>`:""}
        ${a.ev&&a.ev.length?`<div class="fr-ev"><em>依据</em>${a.ev.map(i=>`<span>${e(i)}</span>`).join("")}</div>`:""}
      </div>`).join("")}`;if(t.t==="timeline")return`${t.h?`<div class="fr-sec"><div class="h">${e(t.h)}</div></div>`:""}<div class="fr-tl">${(t.items||[]).map(a=>`<div class="fr-tlrow">
        <div class="fr-tly">${e(a.year)}<small>${a.age!=null?`${a.age} 岁`:""}</small></div>
        <div class="fr-tlb"><b>${e(a.title||"")}</b>${a.conf?`<em>${e(a.conf)}%</em>`:""}<p>${e(a.note||"")}</p></div>
      </div>`).join("")}</div>`;if(t.t==="bars"){const a=Math.max(.001,...(t.items||[]).map(i=>Math.abs(Number(i.v)||0)));return`<div class="fr-bars">${(t.items||[]).map(i=>{const r=Number(i.v)||0,n=Math.round(Math.abs(r)/a*100);return`<div class="fr-bcol"><div class="fr-bhalf top">${r>0?`<i style="height:${n}%"></i>`:""}</div>
          <div class="fr-bhalf bot">${r<0?`<i class="neg" style="height:${n}%"></i>`:""}</div><span>${e(i.label)}</span></div>`}).join("")}</div>`}if(t.t==="kv")return`<div class="fr-kv">${(t.items||[]).map(a=>`<div class="fr-kvi"><b>${e(a[0])}</b><span>${e(a[1])}</span></div>`).join("")}</div>`;if(t.t==="action"){const a=Array.isArray(t.steps)&&t.steps.length?`<ol class="fr-steps">${t.steps.map(n=>`<li>${e(n)}</li>`).join("")}</ol>`:"",i=t.avoid?`<p class="fr-avoid"><i>不要</i>${e(t.avoid)}</p>`:"",r=t.watch?`<p class="fr-watch"><i>怎么验</i>${e(t.watch)}</p>`:"";return`<div class="fr-act"><b>${e(t.p)}　${e(t.title)}</b><p>${e(t.text)}</p>${a}${i}${r}</div>`}return t.t==="evidence"?`<div class="fr-ebox"><b>${e(t.h||"本页依据")}</b>${(t.items||[]).map(a=>`<span>${e(a)}</span>`).join("")}</div>`:t.t==="note"?`<p class="fr-note">${e(t.text)}</p>`:""}function U(t){const a=t.id==="appendix"?34:W,i=4.6+(t.lead?Math.ceil(String(t.lead).length/46)*1.25:0),r=[];let n=[],o=0;const c=()=>{n.length&&(r.push(n),n=[],o=0)},d=(m,s)=>{n.length&&o+s>a&&c(),n.push(m),o+=s};for(const m of t.blocks||[]){let s=m;for(;s;){const f=N(s);if(f>a&&s.t==="list"&&(s.items||[]).length>1){const p=s.items.slice();let g=0,y=0;for(;g<p.length;){const b=N({...s,items:[p[g]]});if(g>0&&y+b+.8>a)break;y+=b,g+=1}d({...s,items:p.slice(0,g)},y);const $=p.slice(g);s=$.length?{...s,items:$}:null;continue}d(s,f),s=null}}if(c(),r.length&&i>a*.4&&r[0].length>1){const m=r[0].shift();m&&r.unshift([m])}return r.length?r:[[]]}function J(t,a){if(!t||!Array.isArray(t.plates)||!t.plates.length)return[];const i=[];return t.plates.forEach(r=>{U(r).forEach((o,c)=>{i.push(x({plate:`PLATE ${r.no}${r.kicker?" · "+r.kicker:""}`,right:c?`${r.no} 续`:r.right||r.no,sys:t.system==="ziwei"?"紫微":"八字",page:k,foot:a.foot},`
          ${c===0?`<h1 class="fr-title">${e(r.title)}</h1>
            ${r.lead?`<p class="fr-lead">${e(r.lead)}</p>`:""}`:`<h1 class="fr-title">${e(r.title)}（续）</h1>`}
          ${o.map(Z).join("")}
        `))})}),i}function Q(t,a,i){if(!t||!t.rows)return"";const r=t.cross||[],n=r.reduce((h,v)=>{const z=v.conclusion==="一致"?"same":v.conclusion==="同向"?"along":v.conclusion==="待核"?"pending":"tension";return h[z]+=1,h},{same:0,along:0,tension:0,pending:0}),o=["strength","medicine","pattern","agreement"].map(h=>[h,t.scores&&t.scores[h]]).filter(h=>h[1]).map(([h,v])=>{const z=h==="agreement"&&r.length?[n.same&&`${n.same} 一致`,n.along&&`${n.along} 同向`,n.tension&&`${n.tension} 张力`,n.pending&&`${n.pending} 待核`].filter(Boolean).join(" · ")+` → ${v.score}（加权）`:"";return`<div class="ov-card"><b>${e(v.label)}</b><i>${e(v.score)}</i><s>${e(v.level.label)}</s><p>${e(v.note||"")}</p>${z?`<em>${e(z)}</em>`:""}</div>`}).join(""),c=r.map(h=>`<tr><th>${e(h.topic)}</th><td>${e(h.bazi)}</td><td class="dim">${e(h.ziwei)}</td><td>${e(h.conclusion)}</td></tr>`).join(""),d=`<tr><th>维度</th>${(t.stages||[]).map(h=>`<th>${e(h.label)}</th>`).join("")}</tr>`,m=(t.rows||[]).map(h=>`<tr><th>${e(h.label)}</th>${h.cells.map(v=>`<td class="lv-${v.level}"><b>${v.score}</b><s>${e(v.levelLabel)}</s></td>`).join("")}</tr>`).join(""),s=t.stages||[],f=Number(String(t.meta&&t.meta.birth||"").slice(0,4))||0,p=new Set((t.keyYears||[]).map(h=>{const v=h.year-f;return s.findIndex(z=>v>=z.from&&v<=z.to)}).filter(h=>h>=0)),g=(t.rows||[]).flatMap(h=>h.cells.map(v=>v.score)),y=Math.min(...g),$=Math.max(...g),b=h=>g.length?$-y>=20?Math.round(25+(h-y)/($-y)*75):Math.round(20+Math.max(0,Math.min(100,h))*.8):60,j=(t.rows||[]).map(h=>`<div><span>${e(h.label)}</span><div class="ov-g5">${h.cells.map((v,z)=>`<i class="${v.level==="shun"||v.level==="ping"?"hi ":""}${p.has(z)?"k":""}" style="height:${b(v.score)}%"></i>`).join("")}</div></div>`).join(""),ht=(t.conclusion||[]).map((h,v)=>`<p><b>${["定","看","界"][v]||"·"}</b>${e(h)}</p>`).join(""),Y=(t.keyYears||[]).slice(0,5),ut=Y.length?Y.map(h=>`${h.year}（${h.title}）`).join("　·　"):"—";return x({plate:"FRONT MATTER · 总览",right:e(t.meta&&t.meta.structureText||"").slice(0,40),sys:S[a.system]||a.system||"",page:k,foot:i.foot},`
      <div class="eyebrow">Overview</div>
      <h1 class="rt ov-h1">总览</h1>
      <p class="dim" style="font-size:8.2pt;margin:0 0 3.2mm">
        ${e(t.meta&&t.meta.pillars||"")}　·　${e(t.meta&&t.meta.birth||"")}　·　${e((t.meta&&t.meta.gender)==="female"?"坤造":"乾造")}
        　·　结构分是清晰度，不是概率。
      </p>
      <div class="ov">
        <div><div class="ov-scores">${o}</div>
          <p class="ov-legend"><b>结构分</b> ≥75 顺　60–74 平　40–59 紧　&lt;40 弱　·　柱底竖线＝关键年落在这一段　·　柱高为本盘相对高低，非绝对分</p>
        </div>

        <div><p class="ov-h">两套系统，对得上吗</p>
          <table class="ov ov-x">
            <colgroup><col style="width:18%"><col style="width:30%"><col style="width:36%"><col style="width:16%"></colgroup>
            <thead><tr><th>议题</th><th>八字给出的</th><th>紫微给出的</th><th>结论</th></tr></thead>
          <tbody>${c}</tbody></table></div>

        <div><p class="ov-h">五个阶段，六处看什么</p>
          <table class="ov ov-t">
            <colgroup><col style="width:15mm">${(t.stages||[]).map(()=>"<col>").join("")}</colgroup>
            <thead>${d}</thead><tbody>${m}</tbody></table></div>

        <div><p class="ov-h">走势</p><div class="ov-band">${j}</div></div>

        <div class="ov-concl">${ht}</div>
        <p class="ov-foot">要紧的年份：${e(ut)}</p>
      </div>
    `)}function tt(t,a){const i=(t.liunian||[]).slice(0,10);if(!i.length)return"";const r=(t.dayun&&t.dayun.list||[]).find(o=>{const c=Number(String(o.fromDate||"").slice(0,4)),d=Number(String(o.toDate||"").slice(0,4)),m=new Date().getFullYear();return m>=c&&m<=d}),n=i.map(o=>`<tr>
      <td class="num">${e(o.year)}</td>
      <td class="num dim">${e(o.age!=null?o.age:"")}</td>
      <td style="padding-left:5mm"><b>${e(o.ganzhi)}</b></td>
      <td>${e(o.stemTenGod||"")}</td>
      <td>${e(o.luck&&o.luck.tier||"—")}<span class="dim">${o.luck&&o.luck.score!=null?" "+w(o.luck.score,1):""}</span></td>
      <td class="dim">${e((o.relations||[]).join("、")||"—")}</td>
    </tr>`).join("");return x({plate:"PLATE · 逐年",right:r?`当运 ${r.ganzhi}`:"",sys:"八字",page:k,foot:a.foot},`
      <div class="eyebrow">Years</div>
      <h1 class="rt">往后十年</h1>
      <p class="dim" style="font-size:9pt">${e(r?`当前大运 ${r.ganzhi}（${r.stemTenGod||""}），${String(r.fromDate||"").slice(0,10)} 起。`:"")}
        吉凶档只按干支喜忌折算，不替代具体判断。</p>
      <table class="rt">
        <thead><tr><th class="num">年</th><th class="num">岁</th><th>干支</th><th>十神</th><th>吉凶</th><th>关系</th></tr></thead>
        <tbody>${n}</tbody>
      </table>
      ${i.filter(o=>o.suiyun&&(o.suiyun.signals||[]).length).slice(0,3).map(o=>`<p style="font-size:9pt">
        <span class="gold">${e(o.year)}</span>　${e((o.suiyun.signals||[]).map(c=>c.detail||[c.type,c.target].filter(Boolean).join("·")).join("；"))}</p>`).join("")}
    `)}const et={巳:[1,1],午:[1,2],未:[1,3],申:[1,4],酉:[2,4],戌:[3,4],亥:[4,4],子:[4,3],丑:[4,2],寅:[4,1],卯:[3,1],辰:[2,1]};function at(t,a){const i=t.palaces||[];if(i.length!==12)return"";const r=i.map(o=>{const c=et[o.branch]||[1,1],d=(o.stars||[]).map(m=>{const s=m.type==="主星";return`${s?"<b>":""}${e(m.name)}${m.brightness?`<i>${e(m.brightness)}</i>`:""}${m.mutagen?`<i>化${e(m.mutagen)}</i>`:""}${s?"</b>":""}`}).join("　");return`<div class="c${o.isSoul||o.isBody?" hit":""}" style="grid-row:${c[0]};grid-column:${c[1]}">
        <div class="h"><b>${e(o.palace)}</b><span>${e(o.ganzhi)}${o.isBody?" · 身":""}</span></div>
        <div class="st">${d||'<span class="dim">—</span>'}</div>
        <div class="ft">${o.daxian?`大限 ${e(o.daxian.start)}–${e(o.daxian.end)}`:""}${(o.selfHua||[]).length?"　自化 "+e(o.selfHua.map(m=>`${m.star}化${m.type}`).join(" ")):""}</div>
      </div>`}).join(""),n=(t.patterns||[]).slice(0,3).map(o=>`<tr>
      <td><b>${e(o.name)}</b></td><td class="dim">${e(o.evidence||"")}</td>
      <td class="nowrap">${e(o.status==="broken"?"破格":o.status==="ok"?"成格":o.status||"")}</td>
      <td class="dim" style="font-size:8pt">${e((o.breaks||[]).join("；")||"—")}</td></tr>`).join("");return x({plate:"PLATE · 十二宫",right:`${e(t.soul&&t.soul.ganzhi||"")}`,sys:"紫微",page:k,foot:a.foot,cls:"zw-page"},`
      <div class="eyebrow">The Twelve Palaces</div>
      <h1 class="rt">十二宫全图</h1>
      <div class="zw">
        ${r}
        <div class="mid">
          <div class="t">${e(t.bureau&&t.bureau.name||"")}</div>
          <div class="m">
            <span>命宫</span><b>${e(t.soul&&t.soul.branch||"")}　${e(t.soul&&t.soul.ganzhi||"")}</b>
            <span>身宫</span><b>${e(t.body&&t.body.palace||"")}</b>
            <span>命主</span><b>${e(t.lifeMaster||"")}</b>
            <span>身主</span><b>${e(t.bodyMaster||"")}</b>
            <span>大限</span><b>${e(t.daxian&&t.daxian.rule||"")}</b>
          </div>
        </div>
      </div>
      ${n?`<h2 class="rt">格局</h2><table class="rt pat">
        <colgroup><col style="width:24mm"><col><col style="width:14mm"><col style="width:56mm"></colgroup>
        <thead><tr><th>格局</th><th>依据</th><th>状态</th><th>破格条件</th></tr></thead><tbody>${n}</tbody></table>`:""}
    `)}function it(t,a,i){const r=a&&(a.limits||a.caveats)||[],n=(Array.isArray(r)?r:[r]).filter(Boolean).slice(0,6);return x({plate:"PLATE · 依据",right:"方法与边界",sys:S[t.system]||t.system||"",page:k,foot:i.foot},`
      <div class="eyebrow">Method</div>
      <h1 class="rt">这份报告怎么读</h1>
      <p>本页由插件在本机计算并排版，未上传任何数据。口径随版本走，同一输入同一输出；版本号写在下方，可与页面徽标核对。</p>
      <h2 class="rt">已知边界</h2>
      ${n.length?`<ul style="margin:0 0 4mm;padding-left:5mm;font-size:9.4pt;line-height:1.9;color:#b9b1a0">
        ${n.map(o=>`<li>${e(typeof o=="string"?o:o.text||o.note||"")}</li>`).join("")}
      </ul>`:'<p class="dim">未附边界说明，以页面「方法与验证」为准。</p>'}
      <h2 class="rt">出处</h2>
      <div class="meta">
        <div><span>版本</span><b>v${e(i.ver||"")}</b></div>
        <div><span>盘号</span><b>${e(t.shortId||"—")}</b></div>
        <div><span>体系</span><b>${e(S[t.system]||t.system||"—")}</b></div>
        <div><span>生成</span><b>${e(i.stamp||"")}</b></div>
      </div>
      <p class="dim" style="margin-top:8mm;font-size:8.6pt">内容用于传统文化学习与自我探索，不构成医疗、投资、法律或人事决策依据。</p>
      <div style="margin-top:auto;text-align:center">
        <div class="brand-mark">烛微命盘</div>
        <div class="dim" style="font-size:7.5pt;letter-spacing:.24em;margin-top:2mm">ZHUWEI YANXI · LOCAL COMPUTATION</div>
      </div>
    `)}function C(t,a){const i=t&&t.r||null;if(!i)return null;const r=t&&t.it||null,n={ver:typeof window<"u"&&window.__MP_VER||"",stamp:T(),datetime:[t.date,t.time].filter(Boolean).join(" "),sub:[t.date,t.time].filter(Boolean).join("　")+(t.gender?`　·　${t.gender==="female"?"坤造":"乾造"}`:"")+(t.address?`　·　${t.address}`:""),title2:i.system==="bazi"?[(i.dayMaster&&i.dayMaster.stem||"")+(i.dayMaster&&i.dayMaster.element||""),(i.pillars&&i.pillars.month&&i.pillars.month.branch||"")+"月",i.strength&&i.strength.level||""].filter(Boolean).join("　·　"):"",...a||{}},o=[],c=()=>o.length,d=b=>{b&&o.push(b)},m=r&&r.fullRead||null;m&&(n.fr=m),d(H(i,r,n));const s=r&&r.overview||m&&m.overview||null;s&&d(Q(s,i,n)),i.system==="bazi"?d(V(i,n)):i.system==="ziwei"&&d(at(i,n)),(i.system==="bazi"||i.system==="ziwei")&&m?J(m,n).forEach(d):(i.system==="bazi"&&d(X(i,r,n)),K(r,n).forEach(d),i.system==="bazi"&&d(tt(i,n)));const f=o.length+1,p=b=>`${String(b+1).padStart(2,"0")} / ${String(f).padStart(2,"0")}`,g=(b,j)=>b.split(k).join(p(j)),y=o.map((b,j)=>g(b,j)).join(""),$=g(it(i,r,{...n}),f-1);return{html:y+$,pages:f,css:E}}let u=null,F=!1;const l={last:null,mode:"auto",theme:"dark",mq:null,onMq:null,mo:null,docs:Object.create(null),scale:1,fit:!0,onResize:null},rt=.4,nt=2.4;function ot(){if(F)return;F=!0;const t=document.createElement("style");t.setAttribute("data-plugin","@local/metaphysics-report"),t.textContent=E,document.head.appendChild(t)}function st(){return u&&u.isConnected||(ot(),u=document.createElement("div"),u.id="mp-report",u.className="mp-rt",u.setAttribute("role","dialog"),u.setAttribute("aria-modal","true"),u.setAttribute("aria-label","精装 PDF 预览"),document.body.appendChild(u)),u}function O(){const t=(i,r,n)=>{const o=c=>(c/=255,c<=.03928?c/12.92:Math.pow((c+.055)/1.055,2.4));return .2126*o(i)+.7152*o(r)+.0722*o(n)},a=i=>{const r=i&&i.match(/rgba?\(([^)]+)\)/);if(!r)return null;const n=r[1].split(",").map(Number);return{r:n[0],g:n[1],b:n[2],a:n[3]==null?1:n[3]}};try{const i=document.documentElement,r=document.body,n=[i&&i.getAttribute("data-theme"),i&&i.getAttribute("data-color-mode"),r&&r.getAttribute("data-theme")].filter(Boolean).join(" ").toLowerCase();if(/dark|night|black/.test(n))return"dark";if(/light|day|white/.test(n))return"light";const o=[i&&i.className,r&&r.className].filter(Boolean).join(" ").toLowerCase();if(/(?:^|[\s-])(dark|night|theme-dark|dsh-dark)(?:$|[\s-])/.test(o))return"dark";if(/(?:^|[\s-])(light|theme-light|dsh-light)(?:$|[\s-])/.test(o))return"light";let c=null;for(let d=r;d&&!c;d=d.parentElement){const m=a(getComputedStyle(d).backgroundColor);m&&m.a>.5&&(c=m)}if(c){const d=t(c.r,c.g,c.b);if(d<.25)return"dark";if(d>.72)return"light"}if(r){const d=a(getComputedStyle(r).color);if(d&&t(d.r,d.g,d.b)>.6)return"dark"}}catch{}try{return window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}catch{return"light"}}function A(){if(!u||!l.last)return;l.theme=l.mode==="auto"?O():l.mode,u.classList.toggle("lt",l.theme==="light"),document.body.classList.toggle("mp-lt",l.theme==="light");const t=u.querySelector(".mp-rt-bar .tip");t&&(t.textContent=l.theme==="light"?"浅色纸面 · 直接打印，省墨":"深色纸面 · 打印时勾选「背景图形」"),u.querySelectorAll("[data-rt-theme]").forEach(n=>{n.setAttribute("aria-pressed",String(n.getAttribute("data-rt-theme")===l.mode))});const a=u.querySelector(".mp-rt-stage");if(!a)return;let i=l.docs[l.theme];if(!i){let n=null;try{n=C(l.last,{theme:l.theme})}catch(o){console.error("[metaphysics] 排版导出失败",o)}if(!n)return;i=l.docs[l.theme]={html:n.html,pfs:null}}const r=u.scrollTop;a.innerHTML=i.html,i.pfs?gt(u,i.pfs):i.pfs=ft(u),q(u),u.scrollTop=r}function lt(){const t=l.theme==="light"?"dark":"light";if(!l.last||l.docs[t])return;const a=()=>{if(!(!l.last||l.docs[t]))try{const i=C(l.last,{theme:t});i&&(l.docs[t]={html:i.html,pfs:null})}catch{}};typeof requestIdleCallback=="function"?requestIdleCallback(a,{timeout:2500}):setTimeout(a,400)}function pt(){B();try{const t=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)");t&&typeof t.addEventListener=="function"&&(l.mq=t,l.onMq=()=>{l.mode==="auto"&&A()},t.addEventListener("change",l.onMq))}catch{}try{typeof MutationObserver=="function"&&(l.mo=new MutationObserver(()=>{l.mode==="auto"&&A()}),l.mo.observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","data-color-mode","style"]}))}catch{}}function B(){if(l.mq&&l.onMq)try{l.mq.removeEventListener("change",l.onMq)}catch{}if(l.mq=null,l.onMq=null,l.mo)try{l.mo.disconnect()}catch{}l.mo=null}function P(){B(),document.body.classList.remove("mp-reporting","mp-lt"),u&&(u.remove(),u=null),document.removeEventListener("keydown",_),l.onResize&&(window.removeEventListener("resize",l.onResize),l.onResize=null),l.last=null,l.fit=!0,l.scale=1,l.docs=Object.create(null)}function _(t){t.key==="Escape"&&(t.preventDefault(),P())}function ct(t){const a=t.target&&t.target.closest?t.target.closest("[data-rt],[data-rt-theme],[data-rt-zoom]"):null;if(a){if(a.dataset.rtTheme){l.mode=a.dataset.rtTheme,A();return}if(a.dataset.rtZoom){mt(a.dataset.rtZoom);return}if(a.dataset.rt==="close"&&P(),a.dataset.rt==="print")try{window.print()}catch(i){console.error(i)}}}function mt(t){if(!u)return;const a=u.querySelector(".mp-rt-stage");if(a){if(t==="fit")l.fit=!0;else{const i=Number(a.style.getPropertyValue("--rt-scale"))||l.scale||1;l.fit=!1;const r=t==="in"?i*1.15:i/1.15;l.scale=Math.min(nt,Math.max(rt,r))}q(u)}}function dt(t,a){let i=null;try{i=C(t)}catch(o){console.error("[metaphysics] 排版导出失败",o)}if(!i){alert("这张盘还没有可导出的结果。");return}P(),l.last=t,l.mode=a&&a.theme||"auto",l.fit=!0,l.scale=1;const r=st(),n=`<div class="mp-rt-bar">
        <b>精装 PDF · 预览</b>
        <span class="sp"></span>
        <span class="seg" role="group" aria-label="纸面外观">
          <button type="button" data-rt-theme="auto" aria-pressed="true" title="跟随宿主的深浅外观">跟随外观</button>
          <button type="button" data-rt-theme="dark" aria-pressed="false" title="墨底鎏金，适合屏幕阅读">深色</button>
          <button type="button" data-rt-theme="light" aria-pressed="false" title="宣纸赭石，直接打印省墨">浅色</button>
        </span>
        <span class="tip"></span>
        <span class="zoom" role="group" aria-label="预览缩放">
          <button type="button" data-rt-zoom="out" title="缩小纸面">−</button>
          <span class="zoom-val">100%</span>
          <button type="button" data-rt-zoom="in" title="放大纸面">＋</button>
          <button type="button" data-rt-zoom="fit" aria-pressed="true" title="撑满可视宽度">适应</button>
        </span>
        <button type="button" class="pri" data-rt="print">打印 / 存为 PDF</button>
        <button type="button" data-rt="close">关闭</button>
      </div>
      <div class="mp-rt-stage"></div>`;r.innerHTML=n,document.body.classList.add("mp-reporting"),document.addEventListener("keydown",_),r.addEventListener("click",ct),A(),r.scrollTop=0,pt(),lt(),l.onResize&&window.removeEventListener("resize",l.onResize),l.onResize=()=>{u&&q(u)},window.addEventListener("resize",l.onResize)}function ft(t){const a=[1,.96,.92,.88,.84],i=[];return t.querySelectorAll(".sheet").forEach((r,n)=>{let o=1;for(const c of a){if(r.scrollHeight-r.clientHeight<=2)break;r.style.setProperty("--pf",String(c)),o=c}i[n]=o}),i}function gt(t,a){let i=0;t.querySelectorAll(".sheet").forEach(r=>{const n=a[i];i+=1,n&&n!==1&&r.style.setProperty("--pf",String(n))})}function q(t){const a=t.querySelector(".mp-rt-stage");if(!a)return;const i=a.clientWidth-20,r=20160/25.4;let n=l.fit?Math.min(1,i/r):l.scale;(!isFinite(n)||n<=0)&&(n=1),l.scale=n,a.style.setProperty("--rt-scale",n.toFixed(4));const o=t.querySelector(".mp-rt-bar .zoom-val");o&&(o.textContent=Math.round(n*100)+"%");const c=t.querySelector('.mp-rt-bar [data-rt-zoom="fit"]');c&&c.setAttribute("aria-pressed",l.fit?"true":"false")}window.__MP_REPORT={build:C,open:dt,close:P,detectTheme:O,CSS:E}})(),{report:window.__MP_REPORT}}});
