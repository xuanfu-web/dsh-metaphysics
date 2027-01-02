window.__ModuleLoader__.load({id:"dsh-metaphysics",chunk:"client.report.js",factory(){return(function(){"use strict";function Z(){return globalThis.__MP_PROSE||window.__MP_PROSE||null}const _=`  /* 纸面调色板：深浅两套只换变量，版式、分页、字号不写第二份代码。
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
  /* 运势：6 组 × 5 柱，组间距 14px；关键年在柱顶打三角 */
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
  /* 五行分量条形图（纸面版）：与面板同一套分行条形，颜色用 elColor 按纸面取。
     纸页高度固定，这里比原来的色带多占约 14mm，仍在「四柱与五行」页的留白内（实测页高未超）。 */
  .wuxb{display:grid;gap:calc(1mm * var(--pf,1));margin:calc(1.5mm * var(--pf,1)) 0 calc(.6mm * var(--pf,1))}
  .wuxb-row{display:grid;grid-template-columns:9mm 1fr 26mm;align-items:center;gap:3mm}
  .wuxb-n{font-size:calc(9pt * var(--pf,1));font-weight:700;line-height:1.2}
  .wuxb-t{height:calc(2.5mm * var(--pf,1));border-radius:.6mm;background:var(--p-track);overflow:hidden}
  .wuxb-f{display:block;height:100%;border-radius:.6mm}
  .wuxb-v{font-size:calc(8pt * var(--pf,1));color:var(--p-ink-soft);text-align:right;font-variant-numeric:tabular-nums}
  .wuxb-v em{font-style:normal;color:var(--p-ink-dim);margin-left:2mm}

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
  .fr-key{font-weight:700;color:var(--p-ink-strong)}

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
  `,U={dark:{木:"#47d188",火:"#f28888",土:"#e8832c",金:"#edd997",水:"#55a3e7"},light:{木:"#176d3f",火:"#a02222",土:"#683f27",金:"#7d6f12",水:"#18558b"}},L=t=>U[t==="light"?"light":"dark"],k="@@PAGE@@";function a(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function A(t){return String(t??"").split(`
`).map(r=>{const e=o=>a(o).replace(/\*\*([^*\n]{1,40})\*\*/g,"<b>$1</b>"),i=r.match(/^(\s*[^。！？!?]{6,79}[。！？!?])([\s\S]+)$/);return i&&i[2].trim()?`<b class="fr-key">${e(i[1])}</b>${e(i[2])}`:e(r)}).join("<br>")}const x=(t,r=1)=>Number.isFinite(Number(t))?(Math.round(Number(t)*10**r)/10**r).toFixed(r):"—",V=t=>/^[一二三四五六七八九十]{1,3}$/.test(String(t))?`（${t}）`:t;function X(t){const r=t&&t.solarTime||null,e=t&&t.input&&t.input.geo;return r?e?r.trueSolarText&&r.trueSolarText!==r.civilText?`${r.trueSolarText}（钟面 ${r.civilText}）`:`${r.civilText||"—"}（经度差不足一分钟）`:`未校正（缺出生地）：按钟面 ${r.civilText||"—"} 起，补上出生地后时柱可能变`:"—"}const C=()=>{const t=new Date,r=e=>String(e).padStart(2,"0");return`${t.getFullYear()}.${r(t.getMonth()+1)}.${r(t.getDate())}`},j={bazi:"八字",ziwei:"紫微斗数",liuyao:"六爻",meihua:"梅花易数",daliuren:"大六壬",qimen:"奇门遁甲",hepan:"合盘",tarot:"塔罗",qian:"灵签",guanyin:"传统灵签",almanac:"黄历",convert:"农历换算",zeri:"择日",xiaoliuren:"小六壬",star:"星座",trend:"人生K线",fengshui:"风水",name:"起名",mbti:"十六型人格",constitution:"中医体质",wuyunliuqi:"五运六气",taiyi:"太乙",chenggu:"称骨"};function z(t,r){return`<section class="sheet${t.cls?" "+t.cls:""}">
      ${t.cover?"":`<div class="sh"><span>${a(t.plate||"")}</span><i>${a(t.right||"")}</i></div>`}
      <div class="body">${r}</div>
      ${t.cover?"":`<div class="sf"><b>烛微命盘 · ${a(t.sys||"")}</b><span>${a(t.foot||"")}　${a(t.page||k)}</span></div>`}
    </section>`}function O(t){const r=t&&t.pillars;return r?["year","month","day","hour"].map((e,i)=>{const o=r[e]||{};return{key:e,label:["年柱","月柱","日柱","时柱"][i],short:["年","月","日","时"][i],ganzhi:o.ganzhi||"",stem:o.stem||"",branch:o.branch||"",tenGod:e==="day"?"日主":o.stemTenGod||"",hidden:(o.hidden||[]).map(n=>n.stem+(n.tenGod?"("+n.tenGod+")":"")),nayin:o.nayin||"",dishi:o.dishi||"",shensha:o.shensha||[]}}):[]}function B(t){const r=t&&t.wuxing||{},e=["木","火","土","金","水"],i=e.reduce((o,n)=>o+(Number(r[n])||0),0)||1;return e.map(o=>({k:o,v:Number(r[o])||0,pct:(Number(r[o])||0)/i*100}))}function Mt(t,r){const e=r||L("dark"),i=t.map(n=>`<i style="width:${n.pct.toFixed(2)}%;background:${e[n.k]};opacity:${n.v>0?.9:0}"></i>`).join(""),o=t.map(n=>`<span>${n.k} ${x(n.v,1)}<span class="dim"> · ${x(n.pct,0)}%</span></span>`).join("");return`<div class="wux">${i}</div><div class="wux-i">${o}</div>`}function J(t,r){const e=r||L("dark"),i=Math.max.apply(null,t.map(l=>l.v))||1,o=t.map(l=>Math.round(l.pct)),n=100-o.reduce((l,m)=>l+m,0);return n&&(o[t.findIndex(l=>l.v===i)]+=n),`<div class="wuxb">${t.map((l,m)=>`<div class="wuxb-row"><span class="wuxb-n" style="color:${e[l.k]}">${l.k}</span><span class="wuxb-t"><span class="wuxb-f" style="width:${Math.max(l.v>0?2:0,l.v/i*100).toFixed(2)}%;background:${e[l.k]}"></span></span><span class="wuxb-v">${x(l.v,1)}<em>${l.v<=0?"未透":`${o[m]}%`}</em></span></div>`).join("")}</div>`}function Q(t,r,e){const i=O(t),o=j[t.system]||t.system||"",n=r&&r.envelope&&r.envelope.verdict&&r.envelope.verdict.headline||"",l=t.system==="bazi"&&i.length===4,m=t.system==="ziwei",p=e.fr&&e.fr.meta,s=[];if(l&&p){const f=t.dayMaster||{};s.push(["命主",`${p.gender||""}${p.age!=null?` · 周岁 ${p.age}`:""}`]),s.push(["命宫",p.minggong||"—"]),s.push(["身宫",p.shengong||"—"]),s.push(["结构",p.structure||"—"]),s.push(["报告基准",p.baseline||C()]),p.pillars&&s.push(["四柱",p.pillars]),f.stem&&s.push(["日主",`${f.stem}${f.element||""}${f.yinYang?" · "+f.yinYang:""}`])}else if(l){const f=t.dayMaster||{};s.push(["命主",`${f.stem||i[2].stem}${f.element||""}${f.yinYang?" · "+f.yinYang:""}`]),s.push(["空亡",(t.pillars.day&&t.pillars.day.kongwang||[]).join("")||"—"]),s.push(["结构",`${t.strength&&t.strength.level||"—"}${t.strength&&t.strength.score!=null?" "+x(t.strength.score,1):""}`]),s.push(["格局",t.frame&&(t.frame.primaryName||t.frame.primary&&t.frame.primary.name)||"—"])}else if(m){const f=t.soul||{},h=t.body||{};s.push(["命宫",`${f.branch||"—"}${f.ganzhi?"（"+f.ganzhi+"）":""}`]),s.push(["身宫",`${h.branch||h.palace||"—"}`]),s.push(["五行局",t.bureau&&t.bureau.name||"—"]),s.push(["命主／身主",`${t.lifeMaster||"—"}／${t.bodyMaster||"—"}`])}else s.push(["体系",o]),s.push(["时间",e.datetime||"—"]),s.push(["盘号",t.shortId||"—"]),s.push(["生成",C()]);l&&p||(s.push(["报告基准",C()]),s.push(["盘号",t.shortId||"—"]));const d=[];if(l){const f=t.frame&&t.frame.yongshen||{},h=t.dayun||{};d.push(["喜用",(f.favor||[]).join(" · ")||"—"]),d.push(["所忌",(f.avoid||[]).join(" · ")||"—"]),d.push(["起运",h.startAge?`${h.startAge.years} 岁 ${h.startAge.months||0} 个月`:"—"]),d.push(["时辰",X(t)])}else if(m){const f=(t.palaces||[]).find(b=>b.isSoul)||{},h=(f.stars||[]).filter(b=>b.type==="主星").map(b=>b.name).join(" · ");d.push(["命宫",`${f.branch||"—"}　${h||"—"}`]);const y=(f.stars||[]).find(b=>b.type==="主星");d.push(["主星亮度",y?`${y.name} ${y.brightness||""}`.trim():"—"]);const w=(t.patterns||[]).filter(b=>b.status!=="broken");d.push(["成格",w.length?w[0].name:"—"])}else{const f=t.brief&&t.brief.chips||[],h=t.factHead||null;d.push(["要点",h&&h.headline||f.slice(0,2).join(" · ")||"—"]),d.push(["体系",o]),d.push(["盘号",t.shortId||"—"])}return z({cover:!0,cls:"cover",sys:o},`
      <div class="latin">ZHUWEI YANYI · PRIVATE CHART</div>
      <div class="vert">本地计算　不上传</div>
      <h1>${l?"盘面全解":a(o)+"全解"}<small>${a(e.title2||"")}</small></h1>
      <div class="sub">${a(e.sub||"")}</div>
      ${l?`<div class="pillars">${i.map(f=>`<div><div class="k">${f.short}柱</div>
        <div class="gz">${a(f.ganzhi)}</div><div class="g">${a(f.tenGod)}</div></div>`).join("")}</div>`:m?`<div class="pillars hua4">${["禄","权","科","忌"].map(f=>{const h=[];return(t.palaces||[]).forEach(y=>(y.stars||[]).forEach(w=>{w.mutagen===f&&h.push(w.name)})),`<div><div class="k">化${f}</div><div class="gz">${a(h.join("·")||"—")}</div></div>`}).join("")}</div>`:'<div style="height:12mm"></div>'}
      ${n?`<p class="lead" style="margin:0 0 9mm;max-width:150mm">${a(n)}</p>`:""}
      <div class="meta">${s.map(([f,h])=>`<div><span>${a(f)}</span><b>${a(h)}</b></div>`).join("")}</div>
      <div class="kpi">${d.map(([f,h])=>`<div><div class="k">${a(f)}</div><div class="v">${a(h)}</div></div>`).join("")}</div>
      <div class="sf">
        <b>烛微命盘 · ${a(o)}</b><span>${k}</span>
      </div>`)}function tt(t,r){const e=O(t),i=B(t),o=t.relations||{},n=t.dayun&&t.dayun.list||[],l=e.map(s=>`<tr>
      <td><b>${s.label}</b></td>
      <td><b style="font:600 12pt/1.4 'Songti SC','STSong',serif">${a(s.ganzhi)}</b></td>
      <td>${a(s.tenGod)}</td>
      <td>${a(s.hidden.join("　"))||'<span class="dim">—</span>'}</td>
      <td>${a(s.nayin)}</td>
      <td>${a(s.dishi)}</td>
      <td class="dim" style="font-size:8pt">${a(s.shensha.slice(0,2).join("、"))}${s.shensha.length>2?" 等":""}</td>
    </tr>`).join(""),m=n.slice(0,7).map(s=>`<tr>
      <td class="num">${a(s.step)}</td>
      <td>${a(s.ganzhi)}</td>
      <td>${a(s.stemTenGod||"")}</td>
      <td class="dim">${a(String(s.fromDate||"").slice(0,10))} → ${a(String(s.toDate||"").slice(0,10))}</td>
      <td>${a(s.luck&&s.luck.tier||"—")}<span class="dim">${s.luck&&s.luck.score!=null?" "+x(s.luck.score,1):""}</span></td>
    </tr>`).join(""),p=[].concat(o.stems||[],o.branches||[]);return z({plate:"盘面",right:e.map(s=>s.ganzhi).join(" · "),sys:"八字",page:k,foot:r.foot},`
      <div class="eyebrow">The Plate</div>
      <h1 class="rt">四柱与五行</h1>
      <table class="rt">
        <thead><tr><th>柱</th><th>干支</th><th>十神</th><th>藏干</th><th>纳音</th><th>地势</th><th>神煞</th></tr></thead>
        <tbody>${l}</tbody>
      </table>

      <h2 class="rt">五行分量</h2>
      ${J(i,L(r.theme))}
      <p class="dim" style="font-size:8.6pt;margin-top:.8mm;line-height:1.5">${i.filter(s=>s.v<=.05).map(s=>s.k+"未透").join("、")||"五行皆见"}　·　分量取自工具同一套折算，不作吉凶判据</p>

      
      ${p.length?`<h2 class="rt">干支关系</h2><div class="chips">${p.slice(0,8).map(s=>`<span>${a(s)}</span>`).join("")}${p.length>8?`<span class="more">另 ${p.length-8} 项</span>`:""}</div>`:""}

      <h2 class="rt">大运（${a(t.dayun&&t.dayun.direction||"")}　${a(t.dayun&&t.dayun.startAge?`${t.dayun.startAge.years}岁${t.dayun.startAge.months}个月起运`:"")}${n.length>7?`　共 ${n.length} 步，此页列前 7 步`:""}）</h2>
      <table class="rt">
        <thead><tr><th class="num">步</th><th>干支</th><th>十神</th><th>起止</th><th>吉凶</th></tr></thead>
        <tbody>${m||'<tr><td colspan="5" class="dim">未排大运</td></tr>'}</tbody>
      </table>
    `)}function et(t,r,e){const i=B(t),o=t.frame||{},n=o.yongshen||{},l=o.bingyao||{},m=t.strength||{},p=r&&r.lead||t.brief&&t.brief.lead||"",s=(n.favor||[]).join("、"),d=(n.avoid||[]).join("、"),f=n.tiaohou||{};return z({plate:"结构",right:`旺衰 ${x(m.score,1)}`,sys:"八字",page:k,foot:e.foot},`
      <div class="eyebrow">The Structure</div>
      <h1 class="rt">这张盘的骨架</h1>
      ${p?`<p class="lead">${a(p)}</p>`:""}
      <div class="stats">
        <div class="stat"><div class="k">旺衰</div><div class="v">${x(m.score,1)}<small>${a(m.level||"")}</small></div>
          <div class="n">${a(m.basis||"")}</div></div>
        <div class="stat"><div class="k">病 · 药</div><div class="v">${x(l.sick&&l.sick.pct,1)}<small>% → ${x(l.remedy&&l.remedy.pct,1)}%</small></div>
          <div class="n">${a(l.detail||"")}</div></div>
        <div class="stat"><div class="k">格局</div><div class="v" style="font-size:17pt">${a(o.primaryName||"—")}</div>
          <div class="n">${a((o.geju||[]).map(h=>h.name).join("｜")||"")}</div></div>
      </div>

      <div class="cols">
        <div class="box"><div class="k">用神方向</div>
          <p>喜 <span class="gold">${a(s||"—")}</span>；忌 <span class="gold">${a(d||"—")}</span>。<br>
          ${a(n.method||"")}</p></div>
        <div class="box"><div class="k">调候</div>
          <p>${a(f.narration||f.text||"—")}</p></div>
      </div>

      ${n.tiaohou&&n.tiaohou.qt&&n.tiaohou.qt.quote?`<div class="quote">「${a(n.tiaohou.qt.quote)}」
        <small>${a(n.tiaohou.qt.label||"")}　·　${a(n.tiaohou.qt.note||"")}</small></div>`:""}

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
    `)}function at(t,r){const e=t&&t.factHead||null,i=String(t&&t.summary||"").split(`
`).map(d=>d.trim()).filter(Boolean),o=(e&&Array.isArray(e.facts)?e.facts:[]).filter(d=>d&&d.k&&d.v);if(!i.length&&!o.length)return"";const n=e&&e.kicker||j[t.system]||"一览",l=i[0]||"",m=i.slice(1),p=e&&e.headline||l.replace(/^【[^】]*】\s*/,""),s=e&&e.headline?l.replace(/^【[^】]*】\s*/,""):"";return z({plate:"正文",right:j[t.system]||"",sys:j[t.system]||"",page:k,foot:r.foot},`
      <div class="eyebrow">${a(n)}</div>
      <h1 class="rt">${a(p)}</h1>
      ${s?`<p class="lead">${a(s)}</p>`:""}
      ${o.length?`<table class="rt">${o.map(d=>`<tr><th>${a(d.k)}</th><td>${a(d.v)}</td></tr>`).join("")}</table>`:""}
      ${m.map(d=>`<div class="sec"><p>${a(d)}</p></div>`).join("")}
      ${e&&e.note?`<div class="sec"><p class="dim">${a(e.note)}</p></div>`:""}
    `)}function it(t,r){const e=(t&&t.sections||[]).filter(p=>p&&p.label&&String(p.text||"").trim());if(!e.length)return[];const i=[];let o=[],n=0;const l=1250,m=(p,s)=>{if(p.length<=s)return[p,""];let d=s;for(;d>Math.floor(s*.55)&&!"。；！？".includes(p[d-1]);)d--;return d<=Math.floor(s*.55)?[p.slice(0,s),p.slice(s)]:[p.slice(0,d),p.slice(d)]};for(const p of e){let s=String(p.text).replace(/\s+$/,""),d=0;for(;s;){const f=(o.length?l-n:l)-40;if(f<240){i.push(o),o=[],n=0;continue}const[h,y]=m(s,Math.min(f,1e3));o.push({label:d===0?p.label:`${p.label}（续）`,text:h}),n+=h.length+40,s=y,d+=1,s&&(i.push(o),o=[],n=0)}}return o.length&&i.push(o),i.map((p,s)=>z({plate:"解读",right:`解读 ${s+1} / ${i.length}`,sys:j[t&&t.system||""]||t&&t.systemLabel||"",page:k,foot:r.foot},`
      ${s===0?`<div class="eyebrow">Reading</div><h1 class="rt">${a(t&&t.title||"这一张在说什么")}</h1>
        ${t&&t.lead?`<p class="lead">${a(t.lead)}</p>`:""}`:`<div class="eyebrow">Reading · ${s+1}</div>
        <h1 class="rt">${a(p[0].label||"继续读")}</h1>`}
      ${p.map((d,f)=>`<div class="sec">${s>0&&f===0?"":`<div class="k">${a(d.label)}</div>`}<p>${A(d.text)}</p></div>`).join("")}
    `))}const nt=40;function F(t){if(!t)return 0;const r=(e,i)=>Math.ceil(String(e||"").length/(i||52));switch(t.t){case"stats":return 5;case"cols":return 1+Math.ceil((t.items||[]).reduce((e,i)=>e+1.4+r(i.text,30),0)/2);case"prose":return 1.6+r(t.text,56);case"table":{const e=(t.cols||[]).length||3,i=e>=6?7:e===5?9:e===4?11:e===3?15:22;return 2.4+(t.rows||[]).reduce((n,l)=>n+1.1+Math.max(1,...l.map(m=>r(m,i))),0)+(t.note?r(t.note,50):0)}case"list":return(t.items||[]).reduce((e,i)=>e+3.2+r(i.text,42)+(i.ev&&i.ev.length?.8+r(i.ev.join("　"),38):0),0);case"timeline":return(t.items||[]).reduce((e,i)=>e+2.6+r(i.note,30),0);case"bars":return 9;case"kv":return Math.ceil((t.items||[]).length/2)*1.5+1;case"action":return 1.4+r(t.text,48)+(Array.isArray(t.steps)?t.steps.reduce((e,i)=>e+.5+r(i,44),0):0)+(t.avoid?1+r(t.avoid,44):0)+(t.watch?1+r(t.watch,44):0);case"evidence":return 1.6+Math.ceil((t.items||[]).length/2);case"note":return 1+r(t.text,60);default:return 1}}function rt(t,r){if(!t)return"";if(t.t==="stats")return`<div class="fr-stats">${(t.items||[]).map(e=>`<div class="fr-stat"><div class="k">${a(e.k)}</div>
        <div class="v">${a(e.v)}${e.s?`<small>${a(e.s)}</small>`:""}</div>${e.n?`<div class="n">${a(e.n)}</div>`:""}</div>`).join("")}</div>`;if(t.t==="cols")return`${t.h?`<div class="fr-sec"><div class="h">${a(t.h)}</div></div>`:""}<div class="fr-cols">${(t.items||[]).map(e=>`<div class="fr-col">
        <div class="k">${a(e.k)}</div>${e.v?`<div class="v">${a(e.v)}</div>`:""}<p>${A(e.text||"")}</p></div>`).join("")}</div>`;if(t.t==="prose")return`<div class="fr-sec">${t.h?`<div class="h">${a(t.h)}</div>`:""}<p>${A(t.text||"")}</p></div>`;if(t.t==="table")return`<div class="fr-tbwrap">${t.h?`<div class="cap">${a(t.h)}</div>`:""}<table class="rt">
        <thead><tr>${(t.cols||[]).map(e=>`<th>${a(e)}</th>`).join("")}</tr></thead>
        <tbody>${(t.rows||[]).map(e=>`<tr>${e.map(i=>`<td>${a(i)}</td>`).join("")}</tr>`).join("")}</tbody></table>
        ${t.note?`<p class="fr-tn">${a(t.note)}</p>`:""}</div>`;if(t.t==="list")return`${t.h?`<div class="fr-sec"><div class="h">${a(t.h)}</div></div>`:""}${(t.items||[]).map(e=>`<div class="fr-item">
        <div class="fr-ih">${e.p||e.no?`<span class="p">${a(V(e.p||e.no))}</span>`:""}<b>${a(e.title)}</b>${e.sub?`<span>${a(e.sub)}</span>`:""}
          ${e.confShown?`<span class="fr-conf">${a(e.confShown)}</span>`:e.conf?`<span class="fr-conf">${a(e.conf)}%<i style="--w:${Math.max(0,Math.min(100,Number(e.conf)||0))}%"></i></span>`:""}</div>
        ${e.text?`<p>${A(e.text)}</p>`:""}
        ${e.ev&&e.ev.length?`<div class="fr-ev"><em>依据</em>${e.ev.map(i=>`<span>${a(i)}</span>`).join("")}</div>`:""}
      </div>`).join("")}`;if(t.t==="timeline")return`${t.h?`<div class="fr-sec"><div class="h">${a(t.h)}</div></div>`:""}<div class="fr-tl">${(t.items||[]).map(e=>`<div class="fr-tlrow">
        <div class="fr-tly">${a(e.year)}<small>${e.age!=null?`${e.age} ${t.ageConvention==="zhxu"?"虚岁":"周岁"}`:""}</small></div>
        <div class="fr-tlb"><b>${a(e.title||"")}</b>${e.confShown?`<em>${a(e.confShown)}</em>`:e.conf?`<em>${a(e.conf)}%</em>`:""}<p>${a(e.note||"")}</p></div>
      </div>`).join("")}</div>`;if(t.t==="bars"){const e=Math.max(.001,...(t.items||[]).map(i=>Math.abs(Number(i.v)||0)));return`<div class="fr-bars">${(t.items||[]).map(i=>{const o=Number(i.v)||0,n=Math.round(Math.abs(o)/e*100);return`<div class="fr-bcol"><div class="fr-bhalf top">${o>0?`<i style="height:${n}%"></i>`:""}</div>
          <div class="fr-bhalf bot">${o<0?`<i class="neg" style="height:${n}%"></i>`:""}</div><span>${a(i.label)}</span></div>`}).join("")}</div>`}if(t.t==="kv")return`<div class="fr-kv">${(t.items||[]).map(e=>`<div class="fr-kvi"><b>${a(e[0])}</b><span>${a(r&&e[2]?e[2]:e[1])}</span></div>`).join("")}</div>`;if(t.t==="action"){const e=r&&t.plainTitle?t.plainTitle:t.title,i=r&&t.plain?t.plain:t.text,o=r&&Array.isArray(t.plainSteps)&&t.plainSteps.length?t.plainSteps:t.steps,n=r&&t.plainWatch?t.plainWatch:t.watch,l=Array.isArray(o)&&o.length?`<ol class="fr-steps">${o.map(s=>`<li>${a(s)}</li>`).join("")}</ol>`:"",m=t.avoid?`<p class="fr-avoid"><i>不要</i>${a(t.avoid)}</p>`:"",p=n?`<p class="fr-watch"><i>怎么验</i>${a(n)}</p>`:"";return`<div class="fr-act"><b>${a(t.p)}　${a(e)}</b><p>${a(i)}</p>${l}${m}${p}</div>`}return t.t==="evidence"?`<div class="fr-ebox"><b>${a(t.h||"本页依据")}</b>${(t.items||[]).map(e=>`<span>${a(e)}</span>`).join("")}</div>`:t.t==="note"?`<p class="fr-note">${a(r&&t.plain?t.plain:t.text)}</p>`:""}function ot(t){const r=t.id==="appendix"?34:nt,e=4.6+(t.lead?Math.ceil(String(t.lead).length/46)*1.25:0),i=[];let o=[],n=0;const l=()=>{o.length&&(i.push(o),o=[],n=0)},m=(s,d)=>{o.length&&n+d>r&&l(),o.push(s),n+=d},p=(t.prose||[]).map(s=>({t:"prose",text:s})).concat(t.blocks||[]);for(const s of p){let d=s;for(;d;){const f=F(d);if(f>r&&d.t==="list"&&(d.items||[]).length>1){const h=d.items.slice();let y=0,w=0;for(;y<h.length;){const M=F({...d,items:[h[y]]});if(y>0&&w+M+.8>r)break;w+=M,y+=1}m({...d,items:h.slice(0,y)},w);const b=h.slice(y);d=b.length?{...d,items:b}:null;continue}m(d,f),d=null}}if(l(),i.length&&e>r*.4&&i[0].length>1){const s=i[0].shift();s&&i.unshift([s])}return i.length?i:[[]]}function st(t,r){if(!t||!Array.isArray(t.plates)||!t.plates.length)return[];const e=r&&r.edition==="plain"&&Array.isArray(t.platesPlain)&&t.platesPlain.length?t.platesPlain:t.plates,i=!!(r&&r.edition==="plain"&&Array.isArray(t.platesPlain)&&t.platesPlain.length),o=t&&t.ctxBrief||null,n=Z(),l=[];return e.forEach(m=>{const p=o&&n&&!i?Object.assign({},m,{prose:n.proseOf(m.id,o)}):m;ot(p).forEach((d,f)=>{l.push(z({plate:`${p.no}、${p.kicker||""}`,right:f?`${p.no}、（续）`:p.right||`${p.no}、`,sys:t.system==="ziwei"?"紫微":"八字",page:k,foot:r.foot},`
          ${f===0?`<h1 class="fr-title">${a(p.title)}</h1>
            ${p.lead?`<p class="fr-lead">${a(p.lead)}</p>`:""}`:`<div class="fr-cont">${a(p.title)}（续）</div>`}
          ${d.map(h=>rt(h,i)).join("")}
        `))})}),l}function lt(t,r,e){if(!t||!t.rows)return"";const i=!!(e&&e.edition==="plain"),o=t.meta||{},n=i&&o.plainStructureText||o.structureText||"",l=t.cross||[],m=l.reduce((g,v)=>{const S=v.conclusion==="一致"?"same":v.conclusion==="同向"?"along":v.conclusion==="待核"?"pending":"tension";return g[S]+=1,g},{same:0,along:0,tension:0,pending:0}),p=["strength","medicine","pattern","agreement"].map(g=>[g,t.scores&&t.scores[g]]).filter(g=>g[1]).map(([g,v])=>{const S=g==="agreement"&&l.length?[m.same&&`${m.same} 一致`,m.along&&`${m.along} 同向`,m.tension&&`${m.tension} 张力`,m.pending&&`${m.pending} 待核`].filter(Boolean):[],N=!!v.pending,W=N?`${m.pending} 处待核`:S.length?`${S.join(" · ")} → ${v.score}（加权）`:"";return`<div class="ov-card"><b>${a(i&&v.plainLabel||v.label)}</b><i>${N?"—":a(v.score)}</i><s>${N?"待核":a(v.level.label)}</s><p>${a(i&&v.plainNote||v.note||"")}${W?`<em>${a(W)}</em>`:""}</p></div>`}).join(""),s=l.map(g=>`<tr><th>${a(g.topic)}</th><td>${a(i&&g.plainBazi||g.bazi)}</td><td class="dim">${a(i&&g.plainZiwei||g.ziwei)}</td><td>${a(g.conclusion)}</td></tr>`).join(""),d=`<tr><th>维度</th>${(t.stages||[]).map(g=>`<th>${a(g.label)}</th>`).join("")}</tr>`,f=(t.rows||[]).map(g=>`<tr><th>${a(g.label)}</th>${g.cells.map(v=>`<td class="lv-${v.level}"><b>${v.score}</b><s>${a(v.levelLabel)}</s></td>`).join("")}</tr>`).join(""),h=t.stages||[],y=Number(String(t.meta&&t.meta.birth||"").slice(0,4))||0,w=new Set((t.keyYears||[]).map(g=>{const v=g.year-y;return h.findIndex(S=>v>=S.from&&v<=S.to)}).filter(g=>g>=0)),b=(t.rows||[]).flatMap(g=>g.cells.map(v=>v.score)),M=Math.min(...b),$=Math.max(...b),T=g=>b.length?$-M>=20?Math.round(25+(g-M)/($-M)*75):Math.round(20+Math.max(0,Math.min(100,g))*.8):60,zt=(t.rows||[]).map(g=>`<div><span>${a(g.label)}</span><div class="ov-g5">${g.cells.map((v,S)=>`<i class="${v.level==="shun"||v.level==="ping"?"hi ":""}${w.has(S)?"k":""}" style="height:${T(v.score)}%"></i>`).join("")}</div></div>`).join(""),St=(i?t.plainConclusion||t.conclusion:t.conclusion||[]).map((g,v)=>`<p><b>${["定","看","界"][v]||"·"}</b>${a(g)}</p>`).join(""),K=(t.keyYears||[]).slice(0,5),jt=K.length?K.map(g=>`${g.year}（${i&&g.plainTitle||g.title}）`).join("　·　"):t.keyYearsNote||"—";return z({plate:"总览",right:a(n).slice(0,40),sys:j[r.system]||r.system||"",page:k,foot:e.foot},`
      <div class="eyebrow">Overview</div>
      <h1 class="rt ov-h1">总览</h1>
      <p class="dim" style="font-size:8.2pt;margin:0 0 3.2mm">
        ${a(t.meta&&t.meta.pillars||"")}　·　${a(t.meta&&t.meta.birth||"")}　·　${a((t.meta&&t.meta.gender)==="female"?"坤造":"乾造")}
        　·　结构分是清晰度，不是概率。
      </p>
      <div class="ov">
        <div><div class="ov-scores">${p}</div>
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
            <thead>${d}</thead><tbody>${f}</tbody></table></div>

        <div><p class="ov-h">运势</p><div class="ov-band">${zt}</div></div>

        <div class="ov-concl">${St}</div>
        <p class="ov-foot">要紧的年份：${a(jt)}</p>
      </div>
    `)}function pt(t,r){const e=(t.liunian||[]).slice(0,10);if(!e.length)return"";const i=(t.dayun&&t.dayun.list||[]).find(n=>{const l=Number(String(n.fromDate||"").slice(0,4)),m=Number(String(n.toDate||"").slice(0,4)),p=new Date().getFullYear();return p>=l&&p<=m}),o=e.map(n=>`<tr>
      <td class="num">${a(n.year)}</td>
      <td class="num dim">${a(n.age!=null?n.age:"")}</td>
      <td style="padding-left:5mm"><b>${a(n.ganzhi)}</b></td>
      <td>${a(n.stemTenGod||"")}</td>
      <td>${a(n.luck&&n.luck.tier||"—")}<span class="dim">${n.luck&&n.luck.score!=null?" "+x(n.luck.score,1):""}</span></td>
      <td class="dim">${a((n.relations||[]).join("、")||"—")}</td>
    </tr>`).join("");return z({plate:"逐年",right:i?`当运 ${i.ganzhi}`:"",sys:"八字",page:k,foot:r.foot},`
      <div class="eyebrow">Years</div>
      <h1 class="rt">往后十年</h1>
      <p class="dim" style="font-size:9pt">${a(i?`当前大运 ${i.ganzhi}（${i.stemTenGod||""}），${String(i.fromDate||"").slice(0,10)} 起。`:"")}
        吉凶档只按干支喜忌折算，不替代具体判断。</p>
      <table class="rt">
        <thead><tr><th class="num">年</th><th class="num">虚岁</th><th>干支</th><th>十神</th><th>吉凶</th><th>关系</th></tr></thead>
        <tbody>${o}</tbody>
      </table>
      ${e.filter(n=>n.suiyun&&(n.suiyun.signals||[]).length).slice(0,3).map(n=>`<p style="font-size:9pt">
        <span class="gold">${a(n.year)}</span>　${a((n.suiyun.signals||[]).map(l=>l.detail||[l.type,l.target].filter(Boolean).join("·")).join("；"))}</p>`).join("")}
    `)}const ct={巳:[1,1],午:[1,2],未:[1,3],申:[1,4],酉:[2,4],戌:[3,4],亥:[4,4],子:[4,3],丑:[4,2],寅:[4,1],卯:[3,1],辰:[2,1]};function mt(t,r){const e=t.palaces||[];if(e.length!==12)return"";const i=e.map(n=>{const l=ct[n.branch]||[1,1],m=(n.stars||[]).map(p=>{const s=p.type==="主星";return`${s?"<b>":""}${a(p.name)}${p.brightness?`<i>${a(p.brightness)}</i>`:""}${p.mutagen?`<i>化${a(p.mutagen)}</i>`:""}${s?"</b>":""}`}).join("　");return`<div class="c${n.isSoul||n.isBody?" hit":""}" style="grid-row:${l[0]};grid-column:${l[1]}">
        <div class="h"><b>${a(n.palace)}</b><span>${a(n.ganzhi)}${n.isBody?" · 身":""}</span></div>
        <div class="st">${m||'<span class="dim">—</span>'}</div>
        <div class="ft">${n.daxian?`大限 ${a(n.daxian.start)}–${a(n.daxian.end)}`:""}${(n.selfHua||[]).length?"　自化 "+a(n.selfHua.map(p=>`${p.star}化${p.type}`).join(" ")):""}</div>
      </div>`}).join(""),o=(t.patterns||[]).slice(0,3).map(n=>`<tr>
      <td><b>${a(n.name)}</b></td><td class="dim">${a(n.evidence||"")}</td>
      <td class="nowrap">${a(n.status==="broken"?"破格":n.status==="formed"||n.status==="ok"?"成格":n.status==="n/a"?"未判":n.status||"")}</td>
      <td class="dim" style="font-size:8pt">${a((n.breaks||[]).join("；")||"—")}</td></tr>`).join("");return z({plate:"十二宫",right:`${a(t.soul&&t.soul.ganzhi||"")}`,sys:"紫微",page:k,foot:r.foot,cls:"zw-page"},`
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
      ${o?`<h2 class="rt">格局</h2><table class="rt pat">
        <colgroup><col style="width:24mm"><col><col style="width:14mm"><col style="width:56mm"></colgroup>
        <thead><tr><th>格局</th><th>依据</th><th>状态</th><th>破格条件</th></tr></thead><tbody>${o}</tbody></table>`:""}
    `)}function dt(t,r,e){const i=r&&(r.limits||r.caveats)||[],o=(Array.isArray(i)?i:[i]).filter(Boolean).slice(0,6);return z({plate:"依据",right:"方法与边界",sys:j[t.system]||t.system||"",page:k,foot:e.foot},`
      <div class="eyebrow">Method</div>
      <h1 class="rt">这份报告怎么读</h1>
      <p>本页由工具在本机计算并排版，未上传任何数据。口径随版本走，同一输入同一输出；版本号写在下方，可与页面徽标核对。</p>
      <h2 class="rt">这套算法固定在哪几条上</h2>
      <ul style="margin:0 0 3mm;padding-left:5mm;font-size:8.8pt;line-height:1.8;color:#b9b1a0">
        <li>取格看月令、透干优先；旺衰按得令、得地、得势三项加权判定——得令权重最大，所以身强偏强占一半以上，这是口径，不是人人都强。喜忌按「调候优先、扶抑校验」：气候没到失衡时，仍以扶抑为主；从格只认真从。</li>
        <li>紫微按《全书》安星与十干四化，亮度用六位对称那一版；格局只对会照立，判不了的写「未判」。</li>
        <li>与别家最可能差的三处：旺衰是否加权、贪狼亮度用逐宫表还是对称表、从格是否反转喜忌。都没有唯一解，选一个并写明。</li>
      </ul>
      <h2 class="rt">已知边界</h2>
      ${o.length?`<ul style="margin:0 0 4mm;padding-left:5mm;font-size:9.4pt;line-height:1.9;color:#b9b1a0">
        ${o.map(n=>`<li>${a(typeof n=="string"?n:n.text||n.note||"")}</li>`).join("")}
      </ul>`:'<p class="dim">本盘没有计算：流月与流日、神煞折算、藏干动态引化；真太阳时不含历史时区与夏令时。取用按「调候优先、扶抑校验」。所以这一版只给方向与区间，不给日子。</p>'}
      <h2 class="rt">出处</h2>
      <div class="meta">
        <div><span>版本</span><b>v${a(e.ver||"")}</b></div>
        <div><span>盘号</span><b>${a(t.shortId||"—")}</b></div>
        <div><span>体系</span><b>${a(j[t.system]||t.system||"—")}</b></div>
        <div><span>生成</span><b>${a(e.stamp||"")}</b></div>
      </div>
      <p class="dim" style="margin-top:4mm;font-size:8.6pt">内容用于玄学学习与自我探索，不构成医疗、投资、法律或人事决策依据。</p>
      <div style="margin-top:auto;text-align:center">
        <div class="brand-mark">烛微命盘</div>
        <div class="dim" style="font-size:7.5pt;letter-spacing:.24em;margin-top:1mm">ZHUWEI YANXI · LOCAL COMPUTATION</div>
      </div>
    `)}function q(t,r){const e=t&&t.r||null;if(!e)return null;const i=t&&t.it||null,o={ver:typeof window<"u"&&window.__MP_VER||"",stamp:C(),datetime:[t.date,t.time].filter(Boolean).join(" "),sub:[t.date,t.time].filter(Boolean).join("　")+(t.gender?`　·　${t.gender==="female"?"坤造":"乾造"}`:"")+(t.address?`　·　${t.address}`:""),title2:e.system==="bazi"?[(e.dayMaster&&e.dayMaster.stem||"")+(e.dayMaster&&e.dayMaster.element||""),(e.pillars&&e.pillars.month&&e.pillars.month.branch||"")+"月",e.strength&&e.strength.level||""].filter(Boolean).join("　·　"):"",...r||{}},n=[],l=()=>n.length,m=$=>{$&&n.push($)},p=i&&i.fullRead||null;p&&(o.fr=p),m(Q(e,i,o));const s=i&&i.overview||p&&p.overview||null;if(s&&m(lt(s,e,o)),e.system==="bazi"?m(tt(e,o)):e.system==="ziwei"&&m(mt(e,o)),(e.system==="bazi"||e.system==="ziwei")&&p)st(p,o).forEach(m);else{e.system==="bazi"&&m(et(e,i,o));const $=it(i,o);$.length?$.forEach(m):m(at(e,o)),e.system==="bazi"&&m(pt(e,o))}const d=n.length+1,f=$=>`${String($+1).padStart(2,"0")} / ${String(d).padStart(2,"0")}`,h=($,T)=>$.split(k).join(f(T)),y=n.map(($,T)=>h($,T)).join(""),w=h(dt(e,i,{...o}),d-1),b=y+w;return{html:window.__PP&&typeof window.__PP.softenHTML=="function"?window.__PP.softenHTML(b):b,pages:d,css:_}}let u=null,H=!1;const c={last:null,mode:"auto",theme:"dark",edition:"evidence",hasPlain:!1,mq:null,onMq:null,mo:null,docs:Object.create(null),scale:1,fit:!0,onResize:null},ft=.4,gt=2.4;function ht(){if(H)return;H=!0;const t=document.createElement("style");t.setAttribute("data-plugin","@local/metaphysics-report"),t.textContent=_,document.head.appendChild(t)}function ut(){return u&&u.isConnected||(ht(),u=document.createElement("div"),u.id="mp-report",u.className="mp-rt",u.setAttribute("role","dialog"),u.setAttribute("aria-modal","true"),u.setAttribute("aria-label","精装 PDF 预览"),document.body.appendChild(u)),u}function Y(){const t=(e,i,o)=>{const n=l=>(l/=255,l<=.03928?l/12.92:Math.pow((l+.055)/1.055,2.4));return .2126*n(e)+.7152*n(i)+.0722*n(o)},r=e=>{const i=e&&e.match(/rgba?\(([^)]+)\)/);if(!i)return null;const o=i[1].split(",").map(Number);return{r:o[0],g:o[1],b:o[2],a:o[3]==null?1:o[3]}};try{const e=document.documentElement,i=document.body,o=[e&&e.getAttribute("data-theme"),e&&e.getAttribute("data-color-mode"),i&&i.getAttribute("data-theme")].filter(Boolean).join(" ").toLowerCase();if(/dark|night|black/.test(o))return"dark";if(/light|day|white/.test(o))return"light";const n=[e&&e.className,i&&i.className].filter(Boolean).join(" ").toLowerCase();if(/(?:^|[\s-])(dark|night|theme-dark|dsh-dark)(?:$|[\s-])/.test(n))return"dark";if(/(?:^|[\s-])(light|theme-light|dsh-light)(?:$|[\s-])/.test(n))return"light";let l=null;for(let m=i;m&&!l;m=m.parentElement){const p=r(getComputedStyle(m).backgroundColor);p&&p.a>.5&&(l=p)}if(l){const m=t(l.r,l.g,l.b);if(m<.25)return"dark";if(m>.72)return"light"}if(i){const m=r(getComputedStyle(i).color);if(m&&t(m.r,m.g,m.b)>.6)return"dark"}}catch{}try{return window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}catch{return"light"}}function P(){if(!u||!c.last)return;c.theme=c.mode==="auto"?Y():c.mode,u.classList.toggle("lt",c.theme==="light"),document.body.classList.toggle("mp-lt",c.theme==="light");const t=u.querySelector(".mp-rt-bar .tip");t&&(t.textContent=c.theme==="light"?"浅色纸面 · 直接打印，省墨":"深色纸面 · 打印时勾选「背景图形」"),u.querySelectorAll("[data-rt-theme]").forEach(n=>{n.setAttribute("aria-pressed",String(n.getAttribute("data-rt-theme")===c.mode))}),u.querySelectorAll("[data-rt-edition]").forEach(n=>{n.setAttribute("aria-pressed",String(n.getAttribute("data-rt-edition")===c.edition))});const r=u.querySelector(".mp-rt-stage");if(!r)return;const e=c.theme+"|"+c.edition;let i=c.docs[e];if(!i){let n=null;try{n=q(c.last,{theme:c.theme,edition:c.edition})}catch(l){console.error("[metaphysics] 排版导出失败",l)}if(!n){r.innerHTML='<div class="mp-rt-fail">这张盘的结果不完整，排版没跑出来。关掉预览重新排一次盘再看。</div>';return}i=c.docs[e]={html:n.html,pfs:null}}const o=u.scrollTop;r.innerHTML=i.html,i.pfs?xt(u,i.pfs):i.pfs=kt(u),R(u),u.scrollTop=o}function vt(){const t=c.theme==="light"?"dark":"light",r=t+"|"+c.edition;if(!c.last||c.docs[r])return;const e=()=>{if(!(!c.last||c.docs[r]))try{const i=q(c.last,{theme:t,edition:c.edition});i&&(c.docs[r]={html:i.html,pfs:null})}catch{}};typeof requestIdleCallback=="function"?requestIdleCallback(e,{timeout:2500}):setTimeout(e,400)}function bt(){I();try{const t=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)");t&&typeof t.addEventListener=="function"&&(c.mq=t,c.onMq=()=>{c.mode==="auto"&&P()},t.addEventListener("change",c.onMq))}catch{}try{typeof MutationObserver=="function"&&(c.mo=new MutationObserver(()=>{c.mode==="auto"&&P()}),c.mo.observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","data-color-mode","style"]}))}catch{}}function I(){if(c.mq&&c.onMq)try{c.mq.removeEventListener("change",c.onMq)}catch{}if(c.mq=null,c.onMq=null,c.mo)try{c.mo.disconnect()}catch{}c.mo=null}function E(){I(),document.body.classList.remove("mp-reporting","mp-lt"),u&&(u.remove(),u=null),document.removeEventListener("keydown",D),c.onResize&&(window.removeEventListener("resize",c.onResize),c.onResize=null),c.last=null,c.fit=!0,c.scale=1,c.edition="evidence",c.hasPlain=!1,c.docs=Object.create(null)}function D(t){t.key==="Escape"&&(t.preventDefault(),E())}function yt(t){const r=t.target&&t.target.closest?t.target.closest("[data-rt],[data-rt-theme],[data-rt-edition],[data-rt-zoom]"):null;if(r){if(r.dataset.rtTheme){c.mode=r.dataset.rtTheme,P();return}if(r.dataset.rtEdition){G(r.dataset.rtEdition);return}if(r.dataset.rtZoom){$t(r.dataset.rtZoom);return}if(r.dataset.rt==="close"&&E(),r.dataset.rt==="print"){const e=u.querySelector(".mp-rt-stage");if(!(e?e.querySelectorAll(".sheet").length:0)){alert("纸面还没排出来，等一秒或重新打开预览再打印。");return}try{window.print()}catch(o){console.error(o)}}}}function $t(t){if(!u)return;const r=u.querySelector(".mp-rt-stage");if(r){if(t==="fit")c.fit=!0;else{const e=Number(r.style.getPropertyValue("--rt-scale"))||c.scale||1;c.fit=!1;const i=t==="in"?e*1.15:e/1.15;c.scale=Math.min(gt,Math.max(ft,i))}R(u)}}function G(t){const r=t==="plain"?"plain":"evidence";c.edition!==r&&(c.edition=r,u&&c.last&&P())}async function wt(t,r){if(!window.__MP_PROSE&&window.__mpReq)try{await window.__mpReq.async("./client.prose.js")}catch(l){console.warn("[metaphysics] 长文层没取到",l)}let e=null;try{e=q(t)}catch(l){console.error("[metaphysics] 排版导出失败",l)}if(!e){alert("这张盘还没有可导出的结果。");return}E(),c.last=t,c.mode=r&&r.theme||"auto",c.fit=!0,c.scale=1;const i=t&&t.it&&t.it.fullRead||null;c.hasPlain=!!(i&&Array.isArray(i.platesPlain)&&i.platesPlain.length),window.__MP_DBG&&console.info("[mp-open]",JSON.stringify({has:c.hasPlain,it:!!(t&&t.it),keys:i?Object.keys(i).slice(0,14):null,pl:i?typeof i.platesPlain:"none",len:i&&Array.isArray(i.platesPlain)?i.platesPlain.length:-1})),c.edition="evidence";const o=ut(),n=`<div class="mp-rt-bar${c.hasPlain?" has-edition":""}">
        <b>精装 PDF · 预览</b>
        <span class="sp"></span>
        <span class="seg" role="group" aria-label="纸面外观">
          <button type="button" data-rt-theme="auto" aria-pressed="true" title="跟随宿主的深浅外观">跟随外观</button>
          <button type="button" data-rt-theme="dark" aria-pressed="false" title="墨底鎏金，适合屏幕阅读">深色</button>
          <button type="button" data-rt-theme="light" aria-pressed="false" title="宣纸赭石，直接打印省墨">浅色</button>
        </span>
        ${c.hasPlain?`<span class="seg seg-ed" role="group" aria-label="版别">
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
      <div class="mp-rt-stage"></div>`;o.innerHTML=n,document.body.classList.add("mp-reporting"),document.addEventListener("keydown",D),o.addEventListener("click",yt),P(),o.scrollTop=0,bt(),vt(),c.onResize&&window.removeEventListener("resize",c.onResize),c.onResize=()=>{u&&R(u)},window.addEventListener("resize",c.onResize)}function kt(t){const r=[1,.96,.92,.88,.84,.8,.76,.72],e=[];return t.querySelectorAll(".sheet").forEach((i,o)=>{let n=1;for(const l of r){if(i.scrollHeight-i.clientHeight<=2)break;i.style.setProperty("--pf",String(l)),n=l}e[o]=n}),e}function xt(t,r){let e=0;t.querySelectorAll(".sheet").forEach(i=>{const o=r[e];e+=1,o&&o!==1&&i.style.setProperty("--pf",String(o))})}function R(t){const r=t.querySelector(".mp-rt-stage");if(!r)return;const e=r.clientWidth-20,i=20160/25.4;let o=c.fit?Math.min(1,e/i):c.scale;(!isFinite(o)||o<=0)&&(o=1),c.scale=o,r.style.setProperty("--rt-scale",o.toFixed(4));const n=t.querySelector(".mp-rt-bar .zoom-val");n&&(n.textContent=Math.round(o*100)+"%");const l=t.querySelector('.mp-rt-bar [data-rt-zoom="fit"]');l&&l.setAttribute("aria-pressed",c.fit?"true":"false")}window.__MP_REPORT={build:q,open:wt,close:E,detectTheme:Y,setEdition:G,edition:()=>c.edition,CSS:_}})(),{report:window.__MP_REPORT}}});
