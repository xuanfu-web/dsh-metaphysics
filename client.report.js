window.__ModuleLoader__.load({id:"dsh-metaphysics",chunk:"client.report.js",factory(){return(function(){"use strict";function W(){return globalThis.__MP_PROSE||window.__MP_PROSE||null}const q=`  /* 纸面调色板：深浅两套只换变量，版式、分页、字号不写第二份代码。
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
    grid-template-areas:"title seg tip zoom print close"}
  /* 有断语版才多一格放版别。紫微全解与旧条目没有这一套，硬留一格会让断点里的
     两行排布散成四五行——工具栏本身不难看，但它把纸面挤下去半屏 */
  .mp-rt-bar.has-edition{grid-template-columns:auto auto auto minmax(0,1fr) auto auto auto;
    grid-template-areas:"title seg edi tip zoom print close"}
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
  /* 版别两态：依据 / 断语。与外观同一套控件样式，只是落在 edi 格上。
     没有 platesPlain 的盘（旧条目、紫微全解）这一组根本不渲染——留个禁用的按钮，
     点下去没反应比看不见更糟。 */
  .mp-rt-bar .seg-ed{grid-area:edi}
.mp-rt-fail{margin:48px auto;max-width:420px;padding:18px 20px;border:1px solid var(--p-rule);border-radius:6px;background:var(--p-fill);color:var(--p-ink);font-size:14px;line-height:1.7;text-align:center}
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
    .mp-rt-bar.has-edition{grid-template-columns:auto auto auto auto auto auto;
      grid-template-areas:"title seg edi zoom print close"}
    .mp-rt-bar .tip{display:none}
  }
  @media (max-width:820px){
    .mp-rt-bar{grid-template-columns:auto minmax(0,1fr) auto;
      grid-template-areas:"title seg close" "zoom print";row-gap:8px}
    .mp-rt-bar.has-edition{grid-template-areas:"title seg close" "edi zoom print"}
    .mp-rt-bar button.pri{justify-self:stretch;text-align:center}
    .mp-rt-bar .zoom{justify-self:start}
  }
  /* 窄屏：标题让位给外观段，缩放与打印各占一格 */
  @media (max-width:520px){
    .mp-rt-bar>b{display:none}
    .mp-rt-bar{padding:8px 12px;gap:6px 8px;
      grid-template-columns:minmax(0,1fr) auto;
      grid-template-areas:"seg close" "zoom print"}
    .mp-rt-bar.has-edition{grid-template-areas:"seg close" "edi zoom" "print print"}
    .mp-rt-bar .seg{width:100%}
    .mp-rt-bar .seg-ed{width:100%}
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
  .ov-card p{margin:.6mm 0 0;font-size:6.6pt;line-height:1.3;color:var(--p-ink-soft);height:2.7em;overflow:hidden}
  .ov-card em{display:block;margin-top:.3mm;font-style:normal;font-size:6.4pt;line-height:1.3;color:var(--p-accent-deep)}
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
.chips span.more{border-style:dashed;opacity:.75}

  /* —— 全解（按「版」排的叙事页） —— */
  .fr-ph{display:flex;align-items:baseline;gap:3mm;font-size:7pt;letter-spacing:.3em;color:var(--p-ink-dim);text-transform:uppercase}
  .fr-ph b{font:600 9pt/1.3 "Songti SC","STSong",serif;letter-spacing:.16em;color:var(--p-accent-deep);text-transform:none}
  .fr-ph i{margin-left:auto;font-style:normal;letter-spacing:.12em;font-size:7pt;color:var(--p-ink-faint)}
  .fr-title{font:600 20pt/1.4 "Songti SC","STSong","SimSun",serif;letter-spacing:.05em;color:var(--p-ink-strong);margin:3mm 0 3mm}
  .fr-lead{font-size:calc(10.4pt * var(--pf,1));line-height:2;color:var(--p-ink);margin:0 0 5mm;max-width:168mm;text-align:justify}
  /* 续页只标一行「XX（续）」，不重复大标题：同一页标题只出现一次 */
  .fr-cont{font:400 9pt/1.6 "Songti SC","STSong","SimSun",serif;color:var(--p-ink-soft);letter-spacing:.08em;margin:0 0 4mm}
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
  `,Z={dark:{木:"#6f9a6d",火:"#bf5b41",土:"#b8945c",金:"#cfc3a8",水:"#6b8fa6"},light:{木:"#3f6b47",火:"#a8442c",土:"#8a6a33",金:"#7d7460",水:"#3d6480"}},L=t=>Z[t==="light"?"light":"dark"],k="@@PAGE@@";function a(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function P(t){return a(t).replace(/\*\*([^*\n]{1,40})\*\*/g,"<b>$1</b>").replace(/\n/g,"<br>")}const z=(t,o=1)=>Number.isFinite(Number(t))?(Math.round(Number(t)*10**o)/10**o).toFixed(o):"—",U=t=>/^[一二三四五六七八九十]{1,3}$/.test(String(t))?`（${t}）`:t,T=()=>{const t=new Date,o=e=>String(e).padStart(2,"0");return`${t.getFullYear()}.${o(t.getMonth()+1)}.${o(t.getDate())}`},j={bazi:"八字",ziwei:"紫微斗数",liuyao:"六爻",meihua:"梅花易数",daliuren:"大六壬",qimen:"奇门遁甲",hepan:"合盘",tarot:"塔罗",qian:"福签",guanyin:"观音灵签",almanac:"黄历",convert:"农历换算",zeri:"择日",xiaoliuren:"小六壬",star:"星座",numerology:"生命数字",trend:"人生K线",fengshui:"风水",name:"起名",mbti:"十六型人格",constitution:"中医体质",wuyunliuqi:"五运六气",taiyi:"太乙",chenggu:"称骨"};function w(t,o){return`<section class="sheet${t.cls?" "+t.cls:""}">
      ${t.cover?"":`<div class="sh"><span>${a(t.plate||"")}</span><i>${a(t.right||"")}</i></div>`}
      <div class="body">${o}</div>
      ${t.cover?"":`<div class="sf"><b>烛微命盘 · ${a(t.sys||"")}</b><span>${a(t.foot||"")}　${a(t.page||k)}</span></div>`}
    </section>`}function R(t){const o=t&&t.pillars;return o?["year","month","day","hour"].map((e,i)=>{const n=o[e]||{};return{key:e,label:["年柱","月柱","日柱","时柱"][i],short:["年","月","日","时"][i],ganzhi:n.ganzhi||"",stem:n.stem||"",branch:n.branch||"",tenGod:e==="day"?"日主":n.stemTenGod||"",hidden:(n.hidden||[]).map(r=>r.stem+(r.tenGod?"("+r.tenGod+")":"")),nayin:n.nayin||"",dishi:n.dishi||"",shensha:n.shensha||[]}}):[]}function N(t){const o=t&&t.wuxing||{},e=["木","火","土","金","水"],i=e.reduce((n,r)=>n+(Number(o[r])||0),0)||1;return e.map(n=>({k:n,v:Number(o[n])||0,pct:(Number(o[n])||0)/i*100}))}function X(t,o){const e=o||L("dark"),i=t.map(r=>`<i style="width:${r.pct.toFixed(2)}%;background:${e[r.k]};opacity:${r.v>0?.9:0}"></i>`).join(""),n=t.map(r=>`<span>${r.k} ${z(r.v,1)}<span class="dim"> · ${z(r.pct,0)}%</span></span>`).join("");return`<div class="wux">${i}</div><div class="wux-i">${n}</div>`}function V(t,o,e){const i=R(t),n=j[t.system]||t.system||"",r=o&&o.envelope&&o.envelope.verdict&&o.envelope.verdict.headline||"",c=t.system==="bazi"&&i.length===4,d=t.system==="ziwei",l=e.fr&&e.fr.meta,s=[];if(c&&l){const f=t.dayMaster||{};s.push(["命主",`${l.gender||""}${l.age!=null?` · 周岁 ${l.age}`:""}`]),s.push(["命宫",l.minggong||"—"]),s.push(["身宫",l.shengong||"—"]),s.push(["结构",l.structure||"—"]),s.push(["报告基准",l.baseline||T()]),l.pillars&&s.push(["四柱",l.pillars]),f.stem&&s.push(["日主",`${f.stem}${f.element||""}${f.yinYang?" · "+f.yinYang:""}`])}else if(c){const f=t.dayMaster||{};s.push(["命主",`${f.stem||i[2].stem}${f.element||""}${f.yinYang?" · "+f.yinYang:""}`]),s.push(["空亡",(t.pillars.day&&t.pillars.day.kongwang||[]).join("")||"—"]),s.push(["结构",`${t.strength&&t.strength.level||"—"}${t.strength&&t.strength.score!=null?" "+z(t.strength.score,1):""}`]),s.push(["格局",t.frame&&(t.frame.primaryName||t.frame.primary&&t.frame.primary.name)||"—"])}else if(d){const f=t.soul||{},h=t.body||{};s.push(["命宫",`${f.branch||"—"}${f.ganzhi?"（"+f.ganzhi+"）":""}`]),s.push(["身宫",`${h.branch||h.palace||"—"}`]),s.push(["五行局",t.bureau&&t.bureau.name||"—"]),s.push(["命主／身主",`${t.lifeMaster||"—"}／${t.bodyMaster||"—"}`])}else s.push(["体系",n]),s.push(["时间",e.datetime||"—"]),s.push(["盘号",t.shortId||"—"]),s.push(["生成",T()]);c&&l||(s.push(["报告基准",T()]),s.push(["盘号",t.shortId||"—"]));const m=[];if(c){const f=t.frame&&t.frame.yongshen||{},h=t.dayun||{};m.push(["喜用",(f.favor||[]).join(" · ")||"—"]),m.push(["所忌",(f.avoid||[]).join(" · ")||"—"]),m.push(["起运",h.startAge?`${h.startAge.years} 岁 ${h.startAge.months||0} 个月`:"—"])}else if(d){const f=(t.palaces||[]).find(v=>v.isSoul)||{},h=(f.stars||[]).filter(v=>v.type==="主星").map(v=>v.name).join(" · ");m.push(["命宫",`${f.branch||"—"}　${h||"—"}`]);const y=(f.stars||[]).find(v=>v.type==="主星");m.push(["主星亮度",y?`${y.name} ${y.brightness||""}`.trim():"—"]);const $=(t.patterns||[]).filter(v=>v.status!=="broken");m.push(["成格",$.length?$[0].name:"—"])}else{const f=t.brief&&t.brief.chips||[],h=t.factHead||null;m.push(["要点",h&&h.headline||f.slice(0,2).join(" · ")||"—"]),m.push(["体系",n]),m.push(["盘号",t.shortId||"—"])}return w({cover:!0,cls:"cover",sys:n},`
      <div class="latin">ZHUWEI YANYI · PRIVATE CHART</div>
      <div class="vert">本地计算　不上传</div>
      <h1>${c?"命盘全解":a(n)+"全解"}<small>${a(e.title2||"")}</small></h1>
      <div class="sub">${a(e.sub||"")}</div>
      ${c?`<div class="pillars">${i.map(f=>`<div><div class="k">${f.short}柱</div>
        <div class="gz">${a(f.ganzhi)}</div><div class="g">${a(f.tenGod)}</div></div>`).join("")}</div>`:d?`<div class="pillars hua4">${["禄","权","科","忌"].map(f=>{const h=[];return(t.palaces||[]).forEach(y=>(y.stars||[]).forEach($=>{$.mutagen===f&&h.push($.name)})),`<div><div class="k">化${f}</div><div class="gz">${a(h.join("·")||"—")}</div></div>`}).join("")}</div>`:'<div style="height:12mm"></div>'}
      ${r?`<p class="lead" style="margin:0 0 9mm;max-width:150mm">${a(r)}</p>`:""}
      <div class="meta">${s.map(([f,h])=>`<div><span>${a(f)}</span><b>${a(h)}</b></div>`).join("")}</div>
      <div class="kpi">${m.map(([f,h])=>`<div><div class="k">${a(f)}</div><div class="v">${a(h)}</div></div>`).join("")}</div>
      <div class="sf">
        <b>烛微命盘 · ${a(n)}</b><span>${k}</span>
      </div>`)}function J(t,o){const e=R(t),i=N(t),n=t.relations||{},r=t.dayun&&t.dayun.list||[],c=e.map(s=>`<tr>
      <td><b>${s.label}</b></td>
      <td><b style="font:600 12pt/1.4 'Songti SC','STSong',serif">${a(s.ganzhi)}</b></td>
      <td>${a(s.tenGod)}</td>
      <td>${a(s.hidden.join("　"))||'<span class="dim">—</span>'}</td>
      <td>${a(s.nayin)}</td>
      <td>${a(s.dishi)}</td>
      <td class="dim" style="font-size:8pt">${a(s.shensha.slice(0,2).join("、"))}${s.shensha.length>2?" 等":""}</td>
    </tr>`).join(""),d=r.slice(0,7).map(s=>`<tr>
      <td class="num">${a(s.step)}</td>
      <td>${a(s.ganzhi)}</td>
      <td>${a(s.stemTenGod||"")}</td>
      <td class="dim">${a(String(s.fromDate||"").slice(0,10))} → ${a(String(s.toDate||"").slice(0,10))}</td>
      <td>${a(s.luck&&s.luck.tier||"—")}<span class="dim">${s.luck&&s.luck.score!=null?" "+z(s.luck.score,1):""}</span></td>
    </tr>`).join(""),l=[].concat(n.stems||[],n.branches||[]);return w({plate:"盘面",right:e.map(s=>s.ganzhi).join(" · "),sys:"八字",page:k,foot:o.foot},`
      <div class="eyebrow">The Plate</div>
      <h1 class="rt">四柱与五行</h1>
      <table class="rt">
        <thead><tr><th>柱</th><th>干支</th><th>十神</th><th>藏干</th><th>纳音</th><th>地势</th><th>神煞</th></tr></thead>
        <tbody>${c}</tbody>
      </table>

      <h2 class="rt">五行分量</h2>
      ${X(i,L(o.theme))}
      <p class="dim" style="font-size:8.6pt;margin-top:1.6mm">${i.filter(s=>s.v<=.05).map(s=>s.k+"未透").join("、")||"五行皆见"}　·　分量取自插件同一套折算，不作吉凶判据</p>

      
      ${l.length?`<h2 class="rt">干支关系</h2><div class="chips">${l.slice(0,8).map(s=>`<span>${a(s)}</span>`).join("")}${l.length>8?`<span class="more">另 ${l.length-8} 项</span>`:""}</div>`:""}

      <h2 class="rt">大运（${a(t.dayun&&t.dayun.direction||"")}　${a(t.dayun&&t.dayun.startAge?`${t.dayun.startAge.years}岁${t.dayun.startAge.months}个月起运`:"")}）</h2>
      <table class="rt">
        <thead><tr><th class="num">步</th><th>干支</th><th>十神</th><th>起止</th><th>吉凶</th></tr></thead>
        <tbody>${d||'<tr><td colspan="5" class="dim">未排大运</td></tr>'}</tbody>
      </table>
    `)}function Q(t,o,e){const i=N(t),n=t.frame||{},r=n.yongshen||{},c=n.bingyao||{},d=t.strength||{},l=o&&o.lead||t.brief&&t.brief.lead||"",s=(r.favor||[]).join("、"),m=(r.avoid||[]).join("、"),f=r.tiaohou||{};return w({plate:"结构",right:`旺衰 ${z(d.score,1)}`,sys:"八字",page:k,foot:e.foot},`
      <div class="eyebrow">The Structure</div>
      <h1 class="rt">这张盘的骨架</h1>
      ${l?`<p class="lead">${a(l)}</p>`:""}
      <div class="stats">
        <div class="stat"><div class="k">旺衰</div><div class="v">${z(d.score,1)}<small>${a(d.level||"")}</small></div>
          <div class="n">${a(d.basis||"")}</div></div>
        <div class="stat"><div class="k">病 · 药</div><div class="v">${z(c.sick&&c.sick.pct,1)}<small>% → ${z(c.remedy&&c.remedy.pct,1)}%</small></div>
          <div class="n">${a(c.detail||"")}</div></div>
        <div class="stat"><div class="k">格局</div><div class="v" style="font-size:17pt">${a(n.primaryName||"—")}</div>
          <div class="n">${a((n.geju||[]).map(h=>h.name).join("｜")||"")}</div></div>
      </div>

      <div class="cols">
        <div class="box"><div class="k">用神方向</div>
          <p>喜 <span class="gold">${a(s||"—")}</span>；忌 <span class="gold">${a(m||"—")}</span>。<br>
          ${a(r.method||"")}</p></div>
        <div class="box"><div class="k">调候</div>
          <p>${a(f.narration||f.text||"—")}</p></div>
      </div>

      ${r.tiaohou&&r.tiaohou.qt&&r.tiaohou.qt.quote?`<div class="quote">「${a(r.tiaohou.qt.quote)}」
        <small>${a(r.tiaohou.qt.label||"")}　·　${a(r.tiaohou.qt.note||"")}</small></div>`:""}

      <h2 class="rt">地支与从格</h2>
      <p>${a(t.frame&&t.frame.structure&&t.frame.structure.detail||"—")}</p>
      <div class="cols">
        <div class="box"><div class="k">静态从格</div>
          <p>${a(t.frame&&t.frame.structure&&t.frame.structure.word||"—")}${t.frame&&t.frame.structure&&t.frame.structure.congRange?`（${a(t.frame.structure.congRange)}）`:""}</p></div>
        <div class="box"><div class="k">财库</div>
          <p>${a(t.frame&&t.frame.caiKu&&t.frame.caiKu.verdict||"—")}${t.frame&&t.frame.caiKu&&t.frame.caiKu.detail?`<br>${a(t.frame.caiKu.detail)}`:""}</p></div>
      </div>

      <h2 class="rt">三平衡</h2>
      <p>${a(t.frame&&t.frame.balance&&(t.frame.balance.text||t.frame.balance.detail)||"—")}</p>
    `)}function tt(t,o){const e=t&&t.factHead||null,i=String(t&&t.summary||"").split(`
`).map(m=>m.trim()).filter(Boolean),n=(e&&Array.isArray(e.facts)?e.facts:[]).filter(m=>m&&m.k&&m.v);if(!i.length&&!n.length)return"";const r=e&&e.kicker||j[t.system]||"一览",c=i[0]||"",d=i.slice(1),l=e&&e.headline||c.replace(/^【[^】]*】\s*/,""),s=e&&e.headline?c.replace(/^【[^】]*】\s*/,""):"";return w({plate:"正文",right:j[t.system]||"",sys:j[t.system]||"",page:k,foot:o.foot},`
      <div class="eyebrow">${a(r)}</div>
      <h1 class="rt">${a(l)}</h1>
      ${s?`<p class="lead">${a(s)}</p>`:""}
      ${n.length?`<table class="rt">${n.map(m=>`<tr><th>${a(m.k)}</th><td>${a(m.v)}</td></tr>`).join("")}</table>`:""}
      ${d.map(m=>`<div class="sec"><p>${a(m)}</p></div>`).join("")}
      ${e&&e.note?`<div class="sec"><p class="dim">${a(e.note)}</p></div>`:""}
    `)}function et(t,o){const e=(t&&t.sections||[]).filter(l=>l&&l.label&&String(l.text||"").trim());if(!e.length)return[];const i=[];let n=[],r=0;const c=1250,d=(l,s)=>{if(l.length<=s)return[l,""];let m=s;for(;m>Math.floor(s*.55)&&!"。；！？".includes(l[m-1]);)m--;return m<=Math.floor(s*.55)?[l.slice(0,s),l.slice(s)]:[l.slice(0,m),l.slice(m)]};for(const l of e){let s=String(l.text).replace(/\s+$/,""),m=0;for(;s;){const f=(n.length?c-r:c)-40;if(f<240){i.push(n),n=[],r=0;continue}const[h,y]=d(s,Math.min(f,1e3));n.push({label:m===0?l.label:`${l.label}（续）`,text:h}),r+=h.length+40,s=y,m+=1,s&&(i.push(n),n=[],r=0)}}return n.length&&i.push(n),i.map((l,s)=>w({plate:"解读",right:`解读 ${s+1} / ${i.length}`,sys:j[t&&t.system||""]||t&&t.systemLabel||"",page:k,foot:o.foot},`
      ${s===0?`<div class="eyebrow">Reading</div><h1 class="rt">${a(t&&t.title||"这一张在说什么")}</h1>
        ${t&&t.lead?`<p class="lead">${a(t.lead)}</p>`:""}`:`<div class="eyebrow">Reading · ${s+1}</div>
        <h1 class="rt">${a(l[0].label||"继续读")}</h1>`}
      ${l.map((m,f)=>`<div class="sec">${s>0&&f===0?"":`<div class="k">${a(m.label)}</div>`}<p>${P(m.text)}</p></div>`).join("")}
    `))}const at=40;function O(t){if(!t)return 0;const o=(e,i)=>Math.ceil(String(e||"").length/(i||52));switch(t.t){case"stats":return 5;case"cols":return 1+Math.ceil((t.items||[]).reduce((e,i)=>e+1.4+o(i.text,30),0)/2);case"prose":return 1.6+o(t.text,56);case"table":{const e=(t.cols||[]).length||3,i=e>=6?7:e===5?9:e===4?11:e===3?15:22;return 2.4+(t.rows||[]).reduce((r,c)=>r+1.1+Math.max(1,...c.map(d=>o(d,i))),0)+(t.note?o(t.note,50):0)}case"list":return(t.items||[]).reduce((e,i)=>e+3.2+o(i.text,42)+(i.ev&&i.ev.length?.8+o(i.ev.join("　"),38):0),0);case"timeline":return(t.items||[]).reduce((e,i)=>e+2.6+o(i.note,30),0);case"bars":return 9;case"kv":return Math.ceil((t.items||[]).length/2)*1.5+1;case"action":return 1.4+o(t.text,48)+(Array.isArray(t.steps)?t.steps.reduce((e,i)=>e+.5+o(i,44),0):0)+(t.avoid?1+o(t.avoid,44):0)+(t.watch?1+o(t.watch,44):0);case"evidence":return 1.6+Math.ceil((t.items||[]).length/2);case"note":return 1+o(t.text,60);default:return 1}}function it(t,o){if(!t)return"";if(t.t==="stats")return`<div class="fr-stats">${(t.items||[]).map(e=>`<div class="fr-stat"><div class="k">${a(e.k)}</div>
        <div class="v">${a(e.v)}${e.s?`<small>${a(e.s)}</small>`:""}</div>${e.n?`<div class="n">${a(e.n)}</div>`:""}</div>`).join("")}</div>`;if(t.t==="cols")return`${t.h?`<div class="fr-sec"><div class="h">${a(t.h)}</div></div>`:""}<div class="fr-cols">${(t.items||[]).map(e=>`<div class="fr-col">
        <div class="k">${a(e.k)}</div>${e.v?`<div class="v">${a(e.v)}</div>`:""}<p>${P(e.text||"")}</p></div>`).join("")}</div>`;if(t.t==="prose")return`<div class="fr-sec">${t.h?`<div class="h">${a(t.h)}</div>`:""}<p>${P(t.text||"")}</p></div>`;if(t.t==="table")return`<div class="fr-tbwrap">${t.h?`<div class="cap">${a(t.h)}</div>`:""}<table class="rt">
        <thead><tr>${(t.cols||[]).map(e=>`<th>${a(e)}</th>`).join("")}</tr></thead>
        <tbody>${(t.rows||[]).map(e=>`<tr>${e.map(i=>`<td>${a(i)}</td>`).join("")}</tr>`).join("")}</tbody></table>
        ${t.note?`<p class="fr-tn">${a(t.note)}</p>`:""}</div>`;if(t.t==="list")return`${t.h?`<div class="fr-sec"><div class="h">${a(t.h)}</div></div>`:""}${(t.items||[]).map(e=>`<div class="fr-item">
        <div class="fr-ih">${e.p||e.no?`<span class="p">${a(U(e.p||e.no))}</span>`:""}<b>${a(e.title)}</b>${e.sub?`<span>${a(e.sub)}</span>`:""}
          ${e.confShown?`<span class="fr-conf">${a(e.confShown)}</span>`:e.conf?`<span class="fr-conf">${a(e.conf)}%<i style="--w:${Math.max(0,Math.min(100,Number(e.conf)||0))}%"></i></span>`:""}</div>
        ${e.text?`<p>${P(e.text)}</p>`:""}
        ${e.ev&&e.ev.length?`<div class="fr-ev"><em>依据</em>${e.ev.map(i=>`<span>${a(i)}</span>`).join("")}</div>`:""}
      </div>`).join("")}`;if(t.t==="timeline")return`${t.h?`<div class="fr-sec"><div class="h">${a(t.h)}</div></div>`:""}<div class="fr-tl">${(t.items||[]).map(e=>`<div class="fr-tlrow">
        <div class="fr-tly">${a(e.year)}<small>${e.age!=null?`${e.age} 岁`:""}</small></div>
        <div class="fr-tlb"><b>${a(e.title||"")}</b>${e.confShown?`<em>${a(e.confShown)}</em>`:e.conf?`<em>${a(e.conf)}%</em>`:""}<p>${a(e.note||"")}</p></div>
      </div>`).join("")}</div>`;if(t.t==="bars"){const e=Math.max(.001,...(t.items||[]).map(i=>Math.abs(Number(i.v)||0)));return`<div class="fr-bars">${(t.items||[]).map(i=>{const n=Number(i.v)||0,r=Math.round(Math.abs(n)/e*100);return`<div class="fr-bcol"><div class="fr-bhalf top">${n>0?`<i style="height:${r}%"></i>`:""}</div>
          <div class="fr-bhalf bot">${n<0?`<i class="neg" style="height:${r}%"></i>`:""}</div><span>${a(i.label)}</span></div>`}).join("")}</div>`}if(t.t==="kv")return`<div class="fr-kv">${(t.items||[]).map(e=>`<div class="fr-kvi"><b>${a(e[0])}</b><span>${a(o&&e[2]?e[2]:e[1])}</span></div>`).join("")}</div>`;if(t.t==="action"){const e=o&&t.plainTitle?t.plainTitle:t.title,i=o&&t.plain?t.plain:t.text,n=o&&Array.isArray(t.plainSteps)&&t.plainSteps.length?t.plainSteps:t.steps,r=o&&t.plainWatch?t.plainWatch:t.watch,c=Array.isArray(n)&&n.length?`<ol class="fr-steps">${n.map(s=>`<li>${a(s)}</li>`).join("")}</ol>`:"",d=t.avoid?`<p class="fr-avoid"><i>不要</i>${a(t.avoid)}</p>`:"",l=r?`<p class="fr-watch"><i>怎么验</i>${a(r)}</p>`:"";return`<div class="fr-act"><b>${a(t.p)}　${a(e)}</b><p>${a(i)}</p>${c}${d}${l}</div>`}return t.t==="evidence"?`<div class="fr-ebox"><b>${a(t.h||"本页依据")}</b>${(t.items||[]).map(e=>`<span>${a(e)}</span>`).join("")}</div>`:t.t==="note"?`<p class="fr-note">${a(o&&t.plain?t.plain:t.text)}</p>`:""}function rt(t){const o=t.id==="appendix"?34:at,e=4.6+(t.lead?Math.ceil(String(t.lead).length/46)*1.25:0),i=[];let n=[],r=0;const c=()=>{n.length&&(i.push(n),n=[],r=0)},d=(s,m)=>{n.length&&r+m>o&&c(),n.push(s),r+=m},l=(t.prose||[]).map(s=>({t:"prose",text:s})).concat(t.blocks||[]);for(const s of l){let m=s;for(;m;){const f=O(m);if(f>o&&m.t==="list"&&(m.items||[]).length>1){const h=m.items.slice();let y=0,$=0;for(;y<h.length;){const x=O({...m,items:[h[y]]});if(y>0&&$+x+.8>o)break;$+=x,y+=1}d({...m,items:h.slice(0,y)},$);const v=h.slice(y);m=v.length?{...m,items:v}:null;continue}d(m,f),m=null}}if(c(),i.length&&e>o*.4&&i[0].length>1){const s=i[0].shift();s&&i.unshift([s])}return i.length?i:[[]]}function nt(t,o){if(!t||!Array.isArray(t.plates)||!t.plates.length)return[];const e=o&&o.edition==="plain"&&Array.isArray(t.platesPlain)&&t.platesPlain.length?t.platesPlain:t.plates,i=!!(o&&o.edition==="plain"&&Array.isArray(t.platesPlain)&&t.platesPlain.length),n=t&&t.ctxBrief||null,r=W(),c=[];return e.forEach(d=>{const l=n&&r&&!i?Object.assign({},d,{prose:r.proseOf(d.id,n)}):d;rt(l).forEach((m,f)=>{c.push(w({plate:`${l.no}、${l.kicker||""}`,right:f?`${l.no}、（续）`:l.right||`${l.no}、`,sys:t.system==="ziwei"?"紫微":"八字",page:k,foot:o.foot},`
          ${f===0?`<h1 class="fr-title">${a(l.title)}</h1>
            ${l.lead?`<p class="fr-lead">${a(l.lead)}</p>`:""}`:`<div class="fr-cont">${a(l.title)}（续）</div>`}
          ${m.map(h=>it(h,i)).join("")}
        `))})}),c}function ot(t,o,e){if(!t||!t.rows)return"";const i=!!(e&&e.edition==="plain"),n=t.meta||{},r=i&&n.plainStructureText||n.structureText||"",c=t.cross||[],d=c.reduce((g,b)=>{const S=b.conclusion==="一致"?"same":b.conclusion==="同向"?"along":b.conclusion==="待核"?"pending":"tension";return g[S]+=1,g},{same:0,along:0,tension:0,pending:0}),l=["strength","medicine","pattern","agreement"].map(g=>[g,t.scores&&t.scores[g]]).filter(g=>g[1]).map(([g,b])=>{const S=g==="agreement"&&c.length?[d.same&&`${d.same} 一致`,d.along&&`${d.along} 同向`,d.tension&&`${d.tension} 张力`,d.pending&&`${d.pending} 待核`].filter(Boolean):[],_=!!b.pending,K=_?`${d.pending} 处待核`:S.length?`${S.join(" · ")} → ${b.score}（加权）`:"";return`<div class="ov-card"><b>${a(i&&b.plainLabel||b.label)}</b><i>${_?"—":a(b.score)}</i><s>${_?"待核":a(b.level.label)}</s><p>${a(i&&b.plainNote||b.note||"")}${K?`<em>${a(K)}</em>`:""}</p></div>`}).join(""),s=c.map(g=>`<tr><th>${a(g.topic)}</th><td>${a(i&&g.plainBazi||g.bazi)}</td><td class="dim">${a(i&&g.plainZiwei||g.ziwei)}</td><td>${a(g.conclusion)}</td></tr>`).join(""),m=`<tr><th>维度</th>${(t.stages||[]).map(g=>`<th>${a(g.label)}</th>`).join("")}</tr>`,f=(t.rows||[]).map(g=>`<tr><th>${a(g.label)}</th>${g.cells.map(b=>`<td class="lv-${b.level}"><b>${b.score}</b><s>${a(b.levelLabel)}</s></td>`).join("")}</tr>`).join(""),h=t.stages||[],y=Number(String(t.meta&&t.meta.birth||"").slice(0,4))||0,$=new Set((t.keyYears||[]).map(g=>{const b=g.year-y;return h.findIndex(S=>b>=S.from&&b<=S.to)}).filter(g=>g>=0)),v=(t.rows||[]).flatMap(g=>g.cells.map(b=>b.score)),x=Math.min(...v),G=Math.max(...v),wt=g=>v.length?G-x>=20?Math.round(25+(g-x)/(G-x)*75):Math.round(20+Math.max(0,Math.min(100,g))*.8):60,xt=(t.rows||[]).map(g=>`<div><span>${a(g.label)}</span><div class="ov-g5">${g.cells.map((b,S)=>`<i class="${b.level==="shun"||b.level==="ping"?"hi ":""}${$.has(S)?"k":""}" style="height:${wt(b.score)}%"></i>`).join("")}</div></div>`).join(""),zt=(i?t.plainConclusion||t.conclusion:t.conclusion||[]).map((g,b)=>`<p><b>${["定","看","界"][b]||"·"}</b>${a(g)}</p>`).join(""),I=(t.keyYears||[]).slice(0,5),St=I.length?I.map(g=>`${g.year}（${i&&g.plainTitle||g.title}）`).join("　·　"):t.keyYearsNote||"—";return w({plate:"总览",right:a(r).slice(0,40),sys:j[o.system]||o.system||"",page:k,foot:e.foot},`
      <div class="eyebrow">Overview</div>
      <h1 class="rt ov-h1">总览</h1>
      <p class="dim" style="font-size:8.2pt;margin:0 0 3.2mm">
        ${a(t.meta&&t.meta.pillars||"")}　·　${a(t.meta&&t.meta.birth||"")}　·　${a((t.meta&&t.meta.gender)==="female"?"坤造":"乾造")}
        　·　结构分是清晰度，不是概率。
      </p>
      <div class="ov">
        <div><div class="ov-scores">${l}</div>
          <p class="ov-legend"><b>结构分</b> ≥75 顺　60–74 平　40–59 紧　&lt;40 弱　·　柱底竖线＝关键年落在这一段　·　柱高为本盘相对高低，非绝对分</p>
        </div>

        <div><p class="ov-h">两套系统，对得上吗</p>
          <table class="ov ov-x">
            <colgroup><col style="width:18%"><col style="width:30%"><col style="width:36%"><col style="width:16%"></colgroup>
            <thead><tr><th>议题</th><th>八字给出的</th><th>紫微给出的</th><th>结论</th></tr></thead>
          <tbody>${s}</tbody></table></div>

        <div><p class="ov-h">五个阶段，六处看什么</p>
          <table class="ov ov-t">
            <colgroup><col style="width:15mm">${(t.stages||[]).map(()=>"<col>").join("")}</colgroup>
            <thead>${m}</thead><tbody>${f}</tbody></table></div>

        <div><p class="ov-h">走势</p><div class="ov-band">${xt}</div></div>

        <div class="ov-concl">${zt}</div>
        <p class="ov-foot">要紧的年份：${a(St)}</p>
      </div>
    `)}function st(t,o){const e=(t.liunian||[]).slice(0,10);if(!e.length)return"";const i=(t.dayun&&t.dayun.list||[]).find(r=>{const c=Number(String(r.fromDate||"").slice(0,4)),d=Number(String(r.toDate||"").slice(0,4)),l=new Date().getFullYear();return l>=c&&l<=d}),n=e.map(r=>`<tr>
      <td class="num">${a(r.year)}</td>
      <td class="num dim">${a(r.age!=null?r.age:"")}</td>
      <td style="padding-left:5mm"><b>${a(r.ganzhi)}</b></td>
      <td>${a(r.stemTenGod||"")}</td>
      <td>${a(r.luck&&r.luck.tier||"—")}<span class="dim">${r.luck&&r.luck.score!=null?" "+z(r.luck.score,1):""}</span></td>
      <td class="dim">${a((r.relations||[]).join("、")||"—")}</td>
    </tr>`).join("");return w({plate:"逐年",right:i?`当运 ${i.ganzhi}`:"",sys:"八字",page:k,foot:o.foot},`
      <div class="eyebrow">Years</div>
      <h1 class="rt">往后十年</h1>
      <p class="dim" style="font-size:9pt">${a(i?`当前大运 ${i.ganzhi}（${i.stemTenGod||""}），${String(i.fromDate||"").slice(0,10)} 起。`:"")}
        吉凶档只按干支喜忌折算，不替代具体判断。</p>
      <table class="rt">
        <thead><tr><th class="num">年</th><th class="num">岁</th><th>干支</th><th>十神</th><th>吉凶</th><th>关系</th></tr></thead>
        <tbody>${n}</tbody>
      </table>
      ${e.filter(r=>r.suiyun&&(r.suiyun.signals||[]).length).slice(0,3).map(r=>`<p style="font-size:9pt">
        <span class="gold">${a(r.year)}</span>　${a((r.suiyun.signals||[]).map(c=>c.detail||[c.type,c.target].filter(Boolean).join("·")).join("；"))}</p>`).join("")}
    `)}const lt={巳:[1,1],午:[1,2],未:[1,3],申:[1,4],酉:[2,4],戌:[3,4],亥:[4,4],子:[4,3],丑:[4,2],寅:[4,1],卯:[3,1],辰:[2,1]};function pt(t,o){const e=t.palaces||[];if(e.length!==12)return"";const i=e.map(r=>{const c=lt[r.branch]||[1,1],d=(r.stars||[]).map(l=>{const s=l.type==="主星";return`${s?"<b>":""}${a(l.name)}${l.brightness?`<i>${a(l.brightness)}</i>`:""}${l.mutagen?`<i>化${a(l.mutagen)}</i>`:""}${s?"</b>":""}`}).join("　");return`<div class="c${r.isSoul||r.isBody?" hit":""}" style="grid-row:${c[0]};grid-column:${c[1]}">
        <div class="h"><b>${a(r.palace)}</b><span>${a(r.ganzhi)}${r.isBody?" · 身":""}</span></div>
        <div class="st">${d||'<span class="dim">—</span>'}</div>
        <div class="ft">${r.daxian?`大限 ${a(r.daxian.start)}–${a(r.daxian.end)}`:""}${(r.selfHua||[]).length?"　自化 "+a(r.selfHua.map(l=>`${l.star}化${l.type}`).join(" ")):""}</div>
      </div>`}).join(""),n=(t.patterns||[]).slice(0,3).map(r=>`<tr>
      <td><b>${a(r.name)}</b></td><td class="dim">${a(r.evidence||"")}</td>
      <td class="nowrap">${a(r.status==="broken"?"破格":r.status==="formed"||r.status==="ok"?"成格":r.status==="n/a"?"未判":r.status||"")}</td>
      <td class="dim" style="font-size:8pt">${a((r.breaks||[]).join("；")||"—")}</td></tr>`).join("");return w({plate:"十二宫",right:`${a(t.soul&&t.soul.ganzhi||"")}`,sys:"紫微",page:k,foot:o.foot,cls:"zw-page"},`
      <div class="eyebrow">The Twelve Palaces</div>
      <h1 class="rt">十二宫全图</h1>
      <div class="zw">
        ${i}
        <div class="mid">
          <div class="t">${a(t.bureau&&t.bureau.name||"")}</div>
          <div class="m">
            <span>命宫</span><b>${a(t.soul&&t.soul.branch||"")}　${a(t.soul&&t.soul.ganzhi||"")}</b>
            <span>身宫</span><b>${a(t.body&&t.body.palace||"")}</b>
            <span>命主</span><b>${a(t.lifeMaster||"")}</b>
            <span>身主</span><b>${a(t.bodyMaster||"")}</b>
            <span>大限</span><b>${a(t.daxian&&t.daxian.rule||"")}</b>
          </div>
        </div>
      </div>
      ${n?`<h2 class="rt">格局</h2><table class="rt pat">
        <colgroup><col style="width:24mm"><col><col style="width:14mm"><col style="width:56mm"></colgroup>
        <thead><tr><th>格局</th><th>依据</th><th>状态</th><th>破格条件</th></tr></thead><tbody>${n}</tbody></table>`:""}
    `)}function ct(t,o,e){const i=o&&(o.limits||o.caveats)||[],n=(Array.isArray(i)?i:[i]).filter(Boolean).slice(0,6);return w({plate:"依据",right:"方法与边界",sys:j[t.system]||t.system||"",page:k,foot:e.foot},`
      <div class="eyebrow">Method</div>
      <h1 class="rt">这份报告怎么读</h1>
      <p>本页由插件在本机计算并排版，未上传任何数据。口径随版本走，同一输入同一输出；版本号写在下方，可与页面徽标核对。</p>
      <h2 class="rt">这套算法固定在哪几条上</h2>
      <ul style="margin:0 0 3mm;padding-left:5mm;font-size:8.8pt;line-height:1.8;color:#b9b1a0">
        <li>取格看月令、透干优先；旺衰按得令、得地、得势三项加权判定——得令权重最大，所以身强偏强占一半以上，这是口径，不是人人都强。喜忌按「调候优先、扶抑校验」：气候没到失衡时，仍以扶抑为主；从格只认真从。</li>
        <li>紫微按《全书》安星与十干四化，亮度用六位对称那一版；格局只对会照立，判不了的写「未判」。</li>
        <li>与别家最可能差的三处：旺衰是否加权、贪狼亮度用逐宫表还是对称表、从格是否反转喜忌。都没有唯一解，选一个并写明。</li>
      </ul>
      <h2 class="rt">已知边界</h2>
      ${n.length?`<ul style="margin:0 0 4mm;padding-left:5mm;font-size:9.4pt;line-height:1.9;color:#b9b1a0">
        ${n.map(r=>`<li>${a(typeof r=="string"?r:r.text||r.note||"")}</li>`).join("")}
      </ul>`:'<p class="dim">本盘没有计算：流月与流日、神煞折算、藏干动态引化；真太阳时不含历史时区与夏令时。取用按「调候优先、扶抑校验」。所以这一版只给方向与区间，不给日子。</p>'}
      <h2 class="rt">出处</h2>
      <div class="meta">
        <div><span>版本</span><b>v${a(e.ver||"")}</b></div>
        <div><span>盘号</span><b>${a(t.shortId||"—")}</b></div>
        <div><span>体系</span><b>${a(j[t.system]||t.system||"—")}</b></div>
        <div><span>生成</span><b>${a(e.stamp||"")}</b></div>
      </div>
      <p class="dim" style="margin-top:4mm;font-size:8.6pt">内容用于传统文化学习与自我探索，不构成医疗、投资、法律或人事决策依据。</p>
      <div style="margin-top:auto;text-align:center">
        <div class="brand-mark">烛微命盘</div>
        <div class="dim" style="font-size:7.5pt;letter-spacing:.24em;margin-top:1mm">ZHUWEI YANXI · LOCAL COMPUTATION</div>
      </div>
    `)}function A(t,o){const e=t&&t.r||null;if(!e)return null;const i=t&&t.it||null,n={ver:typeof window<"u"&&window.__MP_VER||"",stamp:T(),datetime:[t.date,t.time].filter(Boolean).join(" "),sub:[t.date,t.time].filter(Boolean).join("　")+(t.gender?`　·　${t.gender==="female"?"坤造":"乾造"}`:"")+(t.address?`　·　${t.address}`:""),title2:e.system==="bazi"?[(e.dayMaster&&e.dayMaster.stem||"")+(e.dayMaster&&e.dayMaster.element||""),(e.pillars&&e.pillars.month&&e.pillars.month.branch||"")+"月",e.strength&&e.strength.level||""].filter(Boolean).join("　·　"):"",...o||{}},r=[],c=()=>r.length,d=v=>{v&&r.push(v)},l=i&&i.fullRead||null;l&&(n.fr=l),d(V(e,i,n));const s=i&&i.overview||l&&l.overview||null;if(s&&d(ot(s,e,n)),e.system==="bazi"?d(J(e,n)):e.system==="ziwei"&&d(pt(e,n)),(e.system==="bazi"||e.system==="ziwei")&&l)nt(l,n).forEach(d);else{e.system==="bazi"&&d(Q(e,i,n));const v=et(i,n);v.length?v.forEach(d):d(tt(e,n)),e.system==="bazi"&&d(st(e,n))}const m=r.length+1,f=v=>`${String(v+1).padStart(2,"0")} / ${String(m).padStart(2,"0")}`,h=(v,x)=>v.split(k).join(f(x)),y=r.map((v,x)=>h(v,x)).join(""),$=h(ct(e,i,{...n}),m-1);return{html:y+$,pages:m,css:q}}let u=null,B=!1;const p={last:null,mode:"auto",theme:"dark",edition:"evidence",hasPlain:!1,mq:null,onMq:null,mo:null,docs:Object.create(null),scale:1,fit:!0,onResize:null},dt=.4,mt=2.4;function ft(){if(B)return;B=!0;const t=document.createElement("style");t.setAttribute("data-plugin","@local/metaphysics-report"),t.textContent=q,document.head.appendChild(t)}function gt(){return u&&u.isConnected||(ft(),u=document.createElement("div"),u.id="mp-report",u.className="mp-rt",u.setAttribute("role","dialog"),u.setAttribute("aria-modal","true"),u.setAttribute("aria-label","精装 PDF 预览"),document.body.appendChild(u)),u}function F(){const t=(e,i,n)=>{const r=c=>(c/=255,c<=.03928?c/12.92:Math.pow((c+.055)/1.055,2.4));return .2126*r(e)+.7152*r(i)+.0722*r(n)},o=e=>{const i=e&&e.match(/rgba?\(([^)]+)\)/);if(!i)return null;const n=i[1].split(",").map(Number);return{r:n[0],g:n[1],b:n[2],a:n[3]==null?1:n[3]}};try{const e=document.documentElement,i=document.body,n=[e&&e.getAttribute("data-theme"),e&&e.getAttribute("data-color-mode"),i&&i.getAttribute("data-theme")].filter(Boolean).join(" ").toLowerCase();if(/dark|night|black/.test(n))return"dark";if(/light|day|white/.test(n))return"light";const r=[e&&e.className,i&&i.className].filter(Boolean).join(" ").toLowerCase();if(/(?:^|[\s-])(dark|night|theme-dark|dsh-dark)(?:$|[\s-])/.test(r))return"dark";if(/(?:^|[\s-])(light|theme-light|dsh-light)(?:$|[\s-])/.test(r))return"light";let c=null;for(let d=i;d&&!c;d=d.parentElement){const l=o(getComputedStyle(d).backgroundColor);l&&l.a>.5&&(c=l)}if(c){const d=t(c.r,c.g,c.b);if(d<.25)return"dark";if(d>.72)return"light"}if(i){const d=o(getComputedStyle(i).color);if(d&&t(d.r,d.g,d.b)>.6)return"dark"}}catch{}try{return window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}catch{return"light"}}function M(){if(!u||!p.last)return;p.theme=p.mode==="auto"?F():p.mode,u.classList.toggle("lt",p.theme==="light"),document.body.classList.toggle("mp-lt",p.theme==="light");const t=u.querySelector(".mp-rt-bar .tip");t&&(t.textContent=p.theme==="light"?"浅色纸面 · 直接打印，省墨":"深色纸面 · 打印时勾选「背景图形」"),u.querySelectorAll("[data-rt-theme]").forEach(r=>{r.setAttribute("aria-pressed",String(r.getAttribute("data-rt-theme")===p.mode))}),u.querySelectorAll("[data-rt-edition]").forEach(r=>{r.setAttribute("aria-pressed",String(r.getAttribute("data-rt-edition")===p.edition))});const o=u.querySelector(".mp-rt-stage");if(!o)return;const e=p.theme+"|"+p.edition;let i=p.docs[e];if(!i){let r=null;try{r=A(p.last,{theme:p.theme,edition:p.edition})}catch(c){console.error("[metaphysics] 排版导出失败",c)}if(!r){o.innerHTML='<div class="mp-rt-fail">这张盘的结果不完整，排版没跑出来。关掉预览重新排一次盘再看。</div>';return}i=p.docs[e]={html:r.html,pfs:null}}const n=u.scrollTop;o.innerHTML=i.html,i.pfs?kt(u,i.pfs):i.pfs=$t(u),E(u),u.scrollTop=n}function ht(){const t=p.theme==="light"?"dark":"light",o=t+"|"+p.edition;if(!p.last||p.docs[o])return;const e=()=>{if(!(!p.last||p.docs[o]))try{const i=A(p.last,{theme:t,edition:p.edition});i&&(p.docs[o]={html:i.html,pfs:null})}catch{}};typeof requestIdleCallback=="function"?requestIdleCallback(e,{timeout:2500}):setTimeout(e,400)}function ut(){Y();try{const t=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)");t&&typeof t.addEventListener=="function"&&(p.mq=t,p.onMq=()=>{p.mode==="auto"&&M()},t.addEventListener("change",p.onMq))}catch{}try{typeof MutationObserver=="function"&&(p.mo=new MutationObserver(()=>{p.mode==="auto"&&M()}),p.mo.observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","data-color-mode","style"]}))}catch{}}function Y(){if(p.mq&&p.onMq)try{p.mq.removeEventListener("change",p.onMq)}catch{}if(p.mq=null,p.onMq=null,p.mo)try{p.mo.disconnect()}catch{}p.mo=null}function C(){Y(),document.body.classList.remove("mp-reporting","mp-lt"),u&&(u.remove(),u=null),document.removeEventListener("keydown",H),p.onResize&&(window.removeEventListener("resize",p.onResize),p.onResize=null),p.last=null,p.fit=!0,p.scale=1,p.edition="evidence",p.hasPlain=!1,p.docs=Object.create(null)}function H(t){t.key==="Escape"&&(t.preventDefault(),C())}function vt(t){const o=t.target&&t.target.closest?t.target.closest("[data-rt],[data-rt-theme],[data-rt-edition],[data-rt-zoom]"):null;if(o){if(o.dataset.rtTheme){p.mode=o.dataset.rtTheme,M();return}if(o.dataset.rtEdition){D(o.dataset.rtEdition);return}if(o.dataset.rtZoom){bt(o.dataset.rtZoom);return}if(o.dataset.rt==="close"&&C(),o.dataset.rt==="print"){const e=u.querySelector(".mp-rt-stage");if(!(e?e.querySelectorAll(".sheet").length:0)){alert("纸面还没排出来，等一秒或重新打开预览再打印。");return}try{window.print()}catch(n){console.error(n)}}}}function bt(t){if(!u)return;const o=u.querySelector(".mp-rt-stage");if(o){if(t==="fit")p.fit=!0;else{const e=Number(o.style.getPropertyValue("--rt-scale"))||p.scale||1;p.fit=!1;const i=t==="in"?e*1.15:e/1.15;p.scale=Math.min(mt,Math.max(dt,i))}E(u)}}function D(t){const o=t==="plain"?"plain":"evidence";p.edition!==o&&(p.edition=o,u&&p.last&&M())}async function yt(t,o){if(!window.__MP_PROSE&&window.__mpReq)try{await window.__mpReq.async("./client.prose.js")}catch(c){console.warn("[metaphysics] 长文层没取到",c)}let e=null;try{e=A(t)}catch(c){console.error("[metaphysics] 排版导出失败",c)}if(!e){alert("这张盘还没有可导出的结果。");return}C(),p.last=t,p.mode=o&&o.theme||"auto",p.fit=!0,p.scale=1;const i=t&&t.it&&t.it.fullRead||null;p.hasPlain=!!(i&&Array.isArray(i.platesPlain)&&i.platesPlain.length),window.__MP_DBG&&console.info("[mp-open]",JSON.stringify({has:p.hasPlain,it:!!(t&&t.it),keys:i?Object.keys(i).slice(0,14):null,pl:i?typeof i.platesPlain:"none",len:i&&Array.isArray(i.platesPlain)?i.platesPlain.length:-1})),p.edition="evidence";const n=gt(),r=`<div class="mp-rt-bar${p.hasPlain?" has-edition":""}">
        <b>精装 PDF · 预览</b>
        <span class="sp"></span>
        <span class="seg" role="group" aria-label="纸面外观">
          <button type="button" data-rt-theme="auto" aria-pressed="true" title="跟随宿主的深浅外观">跟随外观</button>
          <button type="button" data-rt-theme="dark" aria-pressed="false" title="墨底鎏金，适合屏幕阅读">深色</button>
          <button type="button" data-rt-theme="light" aria-pressed="false" title="宣纸赭石，直接打印省墨">浅色</button>
        </span>
        ${p.hasPlain?`<span class="seg seg-ed" role="group" aria-label="版别">
          <button type="button" data-rt-edition="evidence" aria-pressed="true" title="依据与断语都在，篇幅长">依据版</button>
          <button type="button" data-rt-edition="plain" aria-pressed="false" title="只留断语，篇幅短">断语版</button>
        </span>`:""}
        <span class="tip"></span>
        <span class="zoom" role="group" aria-label="预览缩放">
          <button type="button" data-rt-zoom="out" title="缩小纸面">−</button>
          <span class="zoom-val">100%</span>
          <button type="button" data-rt-zoom="in" title="放大纸面">＋</button>
          <button type="button" data-rt-zoom="fit" aria-pressed="true" title="撑满可视宽度">适应</button>
        </span>
        <button type="button" class="pri" data-rt="print">打印 / 存为 PDF</button>
        <button type="button" data-rt="close" title="退出预览，回到结果页（Esc）">← 返回</button>
      </div>
      <div class="mp-rt-stage"></div>`;n.innerHTML=r,document.body.classList.add("mp-reporting"),document.addEventListener("keydown",H),n.addEventListener("click",vt),M(),n.scrollTop=0,ut(),ht(),p.onResize&&window.removeEventListener("resize",p.onResize),p.onResize=()=>{u&&E(u)},window.addEventListener("resize",p.onResize)}function $t(t){const o=[1,.96,.92,.88,.84,.8,.76,.72],e=[];return t.querySelectorAll(".sheet").forEach((i,n)=>{let r=1;for(const c of o){if(i.scrollHeight-i.clientHeight<=2)break;i.style.setProperty("--pf",String(c)),r=c}e[n]=r}),e}function kt(t,o){let e=0;t.querySelectorAll(".sheet").forEach(i=>{const n=o[e];e+=1,n&&n!==1&&i.style.setProperty("--pf",String(n))})}function E(t){const o=t.querySelector(".mp-rt-stage");if(!o)return;const e=o.clientWidth-20,i=20160/25.4;let n=p.fit?Math.min(1,e/i):p.scale;(!isFinite(n)||n<=0)&&(n=1),p.scale=n,o.style.setProperty("--rt-scale",n.toFixed(4));const r=t.querySelector(".mp-rt-bar .zoom-val");r&&(r.textContent=Math.round(n*100)+"%");const c=t.querySelector('.mp-rt-bar [data-rt-zoom="fit"]');c&&c.setAttribute("aria-pressed",p.fit?"true":"false")}window.__MP_REPORT={build:A,open:yt,close:C,detectTheme:F,setEdition:D,edition:()=>p.edition,CSS:q}})(),{report:window.__MP_REPORT}}});
