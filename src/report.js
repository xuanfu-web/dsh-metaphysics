/**
 * 精装排版导出（A4 · 墨底鎏金）
 *
 * 为什么单独一个文件：这不是「把页面打印一遍」，而是把同一份结果重新排成一份文档——
 * 封面、盘面、结构、解读、逐年、十二宫、落款各占一页，页眉页脚与页码都由本模块给。
 * 深浅两套纸面（墨底鎏金 / 宣纸赭石）只换调色板变量，版式与分页共用；打开时跟随宿主外观。
 *
 * 三条硬规矩：
 *   ① 只读 r / it，不改任何计算结果，也不新增口径；
 *   ② 所有文本先转义——出生地、所问之事都是用户输入，直接拼进 HTML 就是一个注入口；
 *   ③ 分页是算出来的，不靠浏览器碰运气：每页固定 210×297mm，正文按字数预算切成若干页。
 */
(function () {
  'use strict';

  // 长文层：engine/prose.js 由 client.report.js 的 factory 内联在本文件之前，挂到 globalThis。
  // 变量名在压缩后不可靠（esbuild 看不到本 IIFE 里的 typeof 引用），所以只走全局这一条路。
  // 长文层（client.prose.js）是独立的按需块：点开预览时才取，取到后挂 globalThis.__MP_PROSE。
// 所以这里不能在模块加载时定格——open() 里取完块再读，读到什么算什么。
function getProse() { return globalThis.__MP_PROSE || window.__MP_PROSE || null; }

  const CSS = `  /* 纸面调色板：深浅两套只换变量，版式、分页、字号不写第二份代码。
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
  `;

  // 五行色两套（与面板同一套色板）：深浅各按纸面底色取明度，浅色纸面压深、深色纸面提亮。
  // 色相拉开（木翠绿、火正红、土深褐、金橄榄金、水靛蓝），两两 CIE76 ΔE ≥36，
  // 修掉旧版木水相近（ΔE 17）、金土相近（浅色 18、深色 6）的问题；浅纸各色对比度 ≥4.5:1。
  const EL_COLOR = {
    dark: { 木: '#47d188', 火: '#f28888', 土: '#e8832c', 金: '#edd997', 水: '#55a3e7' },
    light: { 木: '#176d3f', 火: '#a02222', 土: '#683f27', 金: '#7d6f12', 水: '#18558b' }
  };
  const elColor = (theme) => EL_COLOR[theme === 'light' ? 'light' : 'dark'];
  // 页码先占位、最后统一回填：页数要等全部页拼完才知道（尾页会随体系增减）
  const PG = '@@PAGE@@';

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  // 正文里只有 **强调** 与换行两种标记，先转义再放行这两种，避免把 markdown 原样印出来。
  // 每行首句再包一层 .fr-key：纸面上字重拉开，结论先被看见；纸页高固定，字号不动只加粗，避免挤页。
  function rich(s) {
    return String(s == null ? '' : s).split('\n').map((line) => {
      const fmt = (x) => esc(x).replace(/\*\*([^*\n]{1,40})\*\*/g, '<b>$1</b>');
      const m = line.match(/^(\s*[^。！？!?]{6,79}[。！？!?])([\s\S]+)$/);
      return m && m[2].trim() ? `<b class="fr-key">${fmt(m[1])}</b>${fmt(m[2])}` : fmt(line);
    }).join('<br>');
  }
  const num = (v, d = 1) => (Number.isFinite(Number(v)) ? (Math.round(Number(v) * 10 ** d) / 10 ** d).toFixed(d) : '—');
  // 条目编号按目录体例：一级用「一、」（在页眉上），二级用「（一）」。
  // 只包裸中文数字，'P1'、'A' 这类原样留着。
  const cnBadge = (v) => (/^[一二三四五六七八九十]{1,3}$/.test(String(v)) ? `（${v}）` : v);
  // 纸面必须自己交代「时辰是怎么来的」：真太阳时、夏令时校正过，还是根本没给出生地。
// 审读意见 P0-1：样张漏传出生地，纸上一整套四柱，读者却无从知道时柱没校正过。
function solarLine(r) {
  const st = (r && r.solarTime) || null;
  const geo = r && r.input && r.input.geo;
  if (!st) return '—';
  if (!geo) return `未校正（缺出生地）：按钟面 ${st.civilText || '—'} 起，补上出生地后时柱可能变`;
  if (st.trueSolarText && st.trueSolarText !== st.civilText) return `${st.trueSolarText}（钟面 ${st.civilText}）`;
  return `${st.civilText || '—'}（经度差不足一分钟）`;
}

const today = () => {
    const d = new Date();
    const p = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}.${p(d.getMonth() + 1)}.${p(d.getDate())}`;
  };

  const SYS_LABEL = {
    bazi: '八字', ziwei: '紫微斗数', liuyao: '六爻', meihua: '梅花易数', daliuren: '大六壬',
    qimen: '奇门遁甲', hepan: '合盘', tarot: '塔罗', qian: '灵签', guanyin: '传统灵签',
    almanac: '黄历', convert: '农历换算', zeri: '择日', xiaoliuren: '小六壬', star: '星座',
    trend: '人生K线', fengshui: '风水', name: '起名', mbti: '十六型人格',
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

  function wuxBar(list, el) {
    const color = el || elColor('dark');
    const seg = list.map((x) => `<i style="width:${x.pct.toFixed(2)}%;background:${color[x.k]};opacity:${x.v > 0 ? .9 : 0}"></i>`).join('');
    const nums = list.map((x) => `<span>${x.k} ${num(x.v, 1)}<span class="dim"> · ${num(x.pct, 0)}%</span></span>`).join('');
    return `<div class="wux">${seg}</div><div class="wux-i">${nums}</div>`;
  }

  // 分行条形图：纸面上的「五行分量」从一条细色带升级为每行一根条 + 数值 + 百分比。
  // 长度按本盘最大分量归一；百分比四舍五入后的漂移挂到最大的一路，与面板口径一致。
  function wuxBars(list, el) {
    const color = el || elColor('dark');
    const maxV = Math.max.apply(null, list.map((x) => x.v)) || 1;
    const pcts = list.map((x) => Math.round(x.pct));
    const drift = 100 - pcts.reduce((a, b) => a + b, 0);
    if (drift) pcts[list.findIndex((x) => x.v === maxV)] += drift;
    return `<div class="wuxb">${list.map((x, i) => `<div class="wuxb-row"><span class="wuxb-n" style="color:${color[x.k]}">${x.k}</span><span class="wuxb-t"><span class="wuxb-f" style="width:${Math.max(x.v > 0 ? 2 : 0, (x.v / maxV) * 100).toFixed(2)}%;background:${color[x.k]}"></span></span><span class="wuxb-v">${num(x.v, 1)}<em>${x.v <= 0 ? '未透' : `${pcts[i]}%`}</em></span></div>`).join('')}</div>`;
  }

  /* ── 封面 ───────────────────────────────────────────────── */
  function coverPage(r, it, opt) {
    const ps = pillarsOf(r);
    const sys = SYS_LABEL[r.system] || r.system || '';
    const head = (it && it.envelope && it.envelope.verdict && it.envelope.verdict.headline) || '';
    const isBazi = r.system === 'bazi' && ps.length === 4;
    const zw = r.system === 'ziwei';
    const frm = opt.fr && opt.fr.meta;
    const meta = [];
    if (isBazi && frm) {
      // 有全解时封面按全解的口径报：命主 / 命宫 / 身宫 / 结构 / 基准，五行一行装得下
      const w = r.dayMaster || {};
      meta.push(['命主', `${frm.gender || ''}${frm.age != null ? ` · 周岁 ${frm.age}` : ''}`]);
      meta.push(['命宫', frm.minggong || '—']);
      meta.push(['身宫', frm.shengong || '—']);
      meta.push(['结构', frm.structure || '—']);
      meta.push(['报告基准', frm.baseline || today()]);
      if (frm.pillars) meta.push(['四柱', frm.pillars]);
      if (w.stem) meta.push(['日主', `${w.stem}${w.element || ''}${w.yinYang ? ' · ' + w.yinYang : ''}`]);
    } else if (isBazi) {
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
    // 全解封面自己带了基准与四柱，别再追加一遍（否则「报告基准」会印两行）
    if (!(isBazi && frm)) {
      meta.push(['报告基准', today()]);
      meta.push(['盘号', r.shortId || '—']);
    }

    const kpi = [];
    if (isBazi) {
      const ys = (r.frame && r.frame.yongshen) || {};
      const dy = r.dayun || {};
      kpi.push(['喜用', (ys.favor || []).join(' · ') || '—']);
      kpi.push(['所忌', (ys.avoid || []).join(' · ') || '—']);
      kpi.push(['起运', dy.startAge ? `${dy.startAge.years} 岁 ${dy.startAge.months || 0} 个月` : '—']);
      kpi.push(['时辰', solarLine(r)]);
    } else if (zw) {
      const soulP = (r.palaces || []).find((p) => p.isSoul) || {};
      const mains = (soulP.stars || []).filter((s) => s.type === '主星').map((s) => s.name).join(' · ');
      kpi.push(['命宫', `${soulP.branch || '—'}　${mains || '—'}`]);
      const first = (soulP.stars || []).find((s) => s.type === '主星');
      kpi.push(['主星亮度', first ? `${first.name} ${first.brightness || ''}`.trim() : '—']);
      const okP = (r.patterns || []).filter((p) => p.status !== 'broken');
      kpi.push(['成格', okP.length ? okP[0].name : '—']);
    } else {
      // 没有 brief.chips 的体系（称骨、黄历、择日…）以前这里印的是「要点 —」。
      // 这些盘的 factHead 本来就是给封面写的一句话，有就用它，比空破折号强。
      const chips = (r.brief && r.brief.chips) || [];
      const fh = r.factHead || null;
      kpi.push(['要点', (fh && fh.headline) || chips.slice(0, 2).join(' · ') || '—']);
      kpi.push(['体系', sys]);
      kpi.push(['盘号', r.shortId || '—']);
    }

    return sheet({ cover: true, cls: 'cover', sys }, `
      <div class="latin">ZHUWEI YANYI · PRIVATE CHART</div>
      <div class="vert">本地计算　不上传</div>
      <h1>${isBazi ? '盘面全解' : esc(sys) + '全解'}<small>${esc(opt.title2 || '')}</small></h1>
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
      <div class="sf">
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

    // 这一页放不下整张表（实测 8 步会顶到页脚）。列前 7 步，标题里标出总步数，
    // 依据页与总览都是全量——「7 步 / 8 步」的差异从此写在纸面上，不是暗差。
    const dyRows = dayun.slice(0, 7).map((d) => `<tr>
      <td class="num">${esc(d.step)}</td>
      <td>${esc(d.ganzhi)}</td>
      <td>${esc(d.stemTenGod || '')}</td>
      <td class="dim">${esc(String(d.fromDate || '').slice(0, 10))} → ${esc(String(d.toDate || '').slice(0, 10))}</td>
      <td>${esc((d.luck && d.luck.tier) || '—')}<span class="dim">${d.luck && d.luck.score != null ? ' ' + num(d.luck.score, 1) : ''}</span></td>
    </tr>`).join('');

    const rels = [].concat(rel.stems || [], rel.branches || []);
    return sheet({ plate: '盘面', right: ps.map((p) => p.ganzhi).join(' · '), sys: '八字', page: PG, foot: opt.foot }, `
      <div class="eyebrow">The Plate</div>
      <h1 class="rt">四柱与五行</h1>
      <table class="rt">
        <thead><tr><th>柱</th><th>干支</th><th>十神</th><th>藏干</th><th>纳音</th><th>地势</th><th>神煞</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>

      <h2 class="rt">五行分量</h2>
      ${wuxBars(wl, elColor(opt.theme))}
      <p class="dim" style="font-size:8.6pt;margin-top:.8mm;line-height:1.5">${
        wl.filter((x) => x.v <= 0.05).map((x) => x.k + '未透').join('、') || '五行皆见'
      }　·　分量取自工具同一套折算，不作吉凶判据</p>

      ${/* 干支关系只放一行的量：C07（闰日 + 拉萨）能凑出 11 条，一换行就多 33px，
            这一页从 1121 变成 1142，直接压到页脚上。完整关系在版 II / 版 III 有专段，
            这里只当索引，超出的折成「另 N 项」。*/''}
      ${rels.length ? `<h2 class="rt">干支关系</h2><div class="chips">${
        rels.slice(0, 8).map((x) => `<span>${esc(x)}</span>`).join('')
      }${rels.length > 8 ? `<span class="more">另 ${rels.length - 8} 项</span>` : ''}</div>` : ''}

      <h2 class="rt">大运（${esc((r.dayun && r.dayun.direction) || '')}　${esc((r.dayun && r.dayun.startAge) ? `${r.dayun.startAge.years}岁${r.dayun.startAge.months}个月起运` : '')}${dayun.length > 7 ? `　共 ${dayun.length} 步，此页列前 7 步` : ''}）</h2>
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

    return sheet({ plate: '结构', right: `旺衰 ${num(st.score, 1)}`, sys: '八字', page: PG, foot: opt.foot }, `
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
  // 没有解读层的体系（称骨、黄历、择日、换算、小六壬…）：interpret() 返回 null，
  // interpretPages 也就排不出页，以前存 PDF 得到的是一册「封面 + 方法页」的空本子。
  // 这里用盘面自带的 factHead 与 summary 补一页——标题、要点、口径都是引擎原文，不另编。
  function factPage(r, opt) {
    const fh = (r && r.factHead) || null;
    const lines = String((r && r.summary) || '').split('\n').map((x) => x.trim()).filter(Boolean);
    const rows = (fh && Array.isArray(fh.facts) ? fh.facts : []).filter((x) => x && x.k && x.v);
    if (!lines.length && !rows.length) return '';
    const kicker = (fh && fh.kicker) || SYS_LABEL[r.system] || '一览';
    // 第一行通常是「【称骨】1996-01-19 …」这种抬头，去掉前缀当导语；没有 factHead 时退而用它当标题。
    const first = lines[0] || '';
    const rest = lines.slice(1);
    const head = (fh && fh.headline) || first.replace(/^【[^】]*】\s*/, '');
    const leadLine = (fh && fh.headline) ? first.replace(/^【[^】]*】\s*/, '') : '';
    return sheet({
      plate: '正文',
      right: SYS_LABEL[r.system] || '',
      sys: SYS_LABEL[r.system] || '',
      page: PG, foot: opt.foot
    }, `
      <div class="eyebrow">${esc(kicker)}</div>
      <h1 class="rt">${esc(head)}</h1>
      ${leadLine ? `<p class="lead">${esc(leadLine)}</p>` : ''}
      ${rows.length ? `<table class="rt">${rows.map((x) => `<tr><th>${esc(x.k)}</th><td>${esc(x.v)}</td></tr>`).join('')}</table>` : ''}
      ${rest.map((t) => `<div class="sec"><p>${esc(t)}</p></div>`).join('')}
      ${fh && fh.note ? `<div class="sec"><p class="dim">${esc(fh.note)}</p></div>` : ''}
    `);
  }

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
    return pages.map((group, i) => sheet({
      plate: '解读',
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

  /* ── 全解：按「版」排的叙事页（数据来自 engine/full-read.js） ───── */
  const FR_BUDGET = 40; // 一页按行计的预算；超出的版按块切到「（续）」，再由 autofit 微缩

  function frCost(b) {
    if (!b) return 0;
    const lines = (s, per) => Math.ceil(String(s || '').length / (per || 52));
    switch (b.t) {
      case 'stats': return 5;
      case 'cols': return 1 + Math.ceil((b.items || []).reduce((a, x) => a + 1.4 + lines(x.text, 30), 0) / 2);
      case 'prose': return 1.6 + lines(b.text, 56);
      // 表格按「最宽的一列折几行」计，而不是一律 1.5 行：
      // 新补的三方四正、六亲位、十年逐年、十二宫总表都是 4–5 列，长句会折到 3–4 行。
      case 'table': {
        const cols = (b.cols || []).length || 3;
        const per = cols >= 6 ? 7 : cols === 5 ? 9 : cols === 4 ? 11 : cols === 3 ? 15 : 22;
        const rows = (b.rows || []).reduce((a, row) => a + 1.1 + Math.max(1, ...row.map((c) => lines(c, per))), 0);
        return 2.4 + rows + (b.note ? lines(b.note, 50) : 0);
      }
      case 'list': return (b.items || []).reduce((a, x) => a + 3.2 + lines(x.text, 42) + (x.ev && x.ev.length ? 0.8 + lines(x.ev.join('　'), 38) : 0), 0);
      case 'timeline': return (b.items || []).reduce((a, x) => a + 2.6 + lines(x.note, 30), 0);
      case 'bars': return 9;
      case 'kv': return Math.ceil((b.items || []).length / 2) * 1.5 + 1;
      case 'action': return 1.4 + lines(b.text, 48)
        + (Array.isArray(b.steps) ? b.steps.reduce((a, s) => a + 0.5 + lines(s, 44), 0) : 0)
        + (b.avoid ? 1 + lines(b.avoid, 44) : 0) + (b.watch ? 1 + lines(b.watch, 44) : 0);
      case 'evidence': return 1.6 + Math.ceil((b.items || []).length / 2);
      case 'note': return 1 + lines(b.text, 60);
      default: return 1;
    }
  }

  function frBlock(b, plain) {
    if (!b) return '';
    if (b.t === 'stats') {
      return `<div class="fr-stats">${(b.items || []).map((x) => `<div class="fr-stat"><div class="k">${esc(x.k)}</div>
        <div class="v">${esc(x.v)}${x.s ? `<small>${esc(x.s)}</small>` : ''}</div>${x.n ? `<div class="n">${esc(x.n)}</div>` : ''}</div>`).join('')}</div>`;
    }
    if (b.t === 'cols') {
      return `${b.h ? `<div class="fr-sec"><div class="h">${esc(b.h)}</div></div>` : ''}<div class="fr-cols">${(b.items || []).map((x) => `<div class="fr-col">
        <div class="k">${esc(x.k)}</div>${x.v ? `<div class="v">${esc(x.v)}</div>` : ''}<p>${rich(x.text || '')}</p></div>`).join('')}</div>`;
    }
    if (b.t === 'prose') {
      return `<div class="fr-sec">${b.h ? `<div class="h">${esc(b.h)}</div>` : ''}<p>${rich(b.text || '')}</p></div>`;
    }
    if (b.t === 'table') {
      return `<div class="fr-tbwrap">${b.h ? `<div class="cap">${esc(b.h)}</div>` : ''}<table class="rt">
        <thead><tr>${(b.cols || []).map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead>
        <tbody>${(b.rows || []).map((row) => `<tr>${row.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>
        ${b.note ? `<p class="fr-tn">${esc(b.note)}</p>` : ''}</div>`;
    }
    if (b.t === 'list') {
      return `${b.h ? `<div class="fr-sec"><div class="h">${esc(b.h)}</div></div>` : ''}${(b.items || []).map((x) => `<div class="fr-item">
        <div class="fr-ih">${x.p || x.no ? `<span class="p">${esc(cnBadge(x.p || x.no))}</span>` : ''}<b>${esc(x.title)}</b>${x.sub ? `<span>${esc(x.sub)}</span>` : ''}
          ${x.confShown ? `<span class="fr-conf">${esc(x.confShown)}</span>`
            : x.conf ? `<span class="fr-conf">${esc(x.conf)}%<i style="--w:${Math.max(0, Math.min(100, Number(x.conf) || 0))}%"></i></span>` : ''}</div>
        ${x.text ? `<p>${rich(x.text)}</p>` : ''}
        ${x.ev && x.ev.length ? `<div class="fr-ev"><em>依据</em>${x.ev.map((e) => `<span>${esc(e)}</span>`).join('')}</div>` : ''}
      </div>`).join('')}`;
    }
    if (b.t === 'timeline') {
      return `${b.h ? `<div class="fr-sec"><div class="h">${esc(b.h)}</div></div>` : ''}<div class="fr-tl">${(b.items || []).map((x) => `<div class="fr-tlrow">
        <div class="fr-tly">${esc(x.year)}<small>${x.age != null ? `${x.age} ${b.ageConvention === 'zhxu' ? '虚岁' : '周岁'}` : ''}</small></div>
        <div class="fr-tlb"><b>${esc(x.title || '')}</b>${x.confShown ? `<em>${esc(x.confShown)}</em>` : x.conf ? `<em>${esc(x.conf)}%</em>` : ''}<p>${esc(x.note || '')}</p></div>
      </div>`).join('')}</div>`;
    }
    if (b.t === 'bars') {
      const max = Math.max(0.001, ...(b.items || []).map((x) => Math.abs(Number(x.v) || 0)));
      return `<div class="fr-bars">${(b.items || []).map((x) => {
        const v = Number(x.v) || 0;
        const h = Math.round(Math.abs(v) / max * 100);
        return `<div class="fr-bcol"><div class="fr-bhalf top">${v > 0 ? `<i style="height:${h}%"></i>` : ''}</div>
          <div class="fr-bhalf bot">${v < 0 ? `<i class="neg" style="height:${h}%"></i>` : ''}</div><span>${esc(x.label)}</span></div>`;
      }).join('')}</div>`;
    }
    if (b.t === 'kv') {
      // 三元组：键 / 长解释（依据版）/ 短版（断语版）。断语版没有短版时回落到长解释。
      return `<div class="fr-kv">${(b.items || []).map((x) => `<div class="fr-kvi"><b>${esc(x[0])}</b><span>${esc(plain && x[2] ? x[2] : x[1])}</span></div>`).join('')}</div>`;
    }
    if (b.t === 'action') {
      const ttl = plain && b.plainTitle ? b.plainTitle : b.title;
      const body = plain && b.plain ? b.plain : b.text;
      const stp = plain && Array.isArray(b.plainSteps) && b.plainSteps.length ? b.plainSteps : b.steps;
      const wtc = plain && b.plainWatch ? b.plainWatch : b.watch;
      const steps = (Array.isArray(stp) && stp.length)
        ? `<ol class="fr-steps">${stp.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>` : '';
      const avoid = b.avoid ? `<p class="fr-avoid"><i>不要</i>${esc(b.avoid)}</p>` : '';
      const watch = wtc ? `<p class="fr-watch"><i>怎么验</i>${esc(wtc)}</p>` : '';
      return `<div class="fr-act"><b>${esc(b.p)}　${esc(ttl)}</b><p>${esc(body)}</p>${steps}${avoid}${watch}</div>`;
    }
    if (b.t === 'evidence') {
      return `<div class="fr-ebox"><b>${esc(b.h || '本页依据')}</b>${(b.items || []).map((x) => `<span>${esc(x)}</span>`).join('')}</div>`;
    }
    if (b.t === 'note') return `<p class="fr-note">${esc(plain && b.plain ? b.plain : b.text)}</p>`;
    return '';
  }

  /** 把一版按预算切成若干页：只在块边界断开，绝不切断一句话 */
  function frChunks(p) {
    // 附录（大运表＋口径＋四宫＋边界）信息密度最高，单独给更紧的预算，宁可多一页也不压字
    const budget = p.id === "appendix" ? 34 : FR_BUDGET;
    // 页头（标题 + 导语）不占块的 cost，但占真实高度；先扣掉，否则每页都在超一点。
    const head = 4.6 + (p.lead ? Math.ceil(String(p.lead).length / 46) * 1.25 : 0);
    const out = [];
    let cur = [];
    let cost = 0;
    const flush = () => { if (cur.length) { out.push(cur); cur = []; cost = 0; } };
    const put = (b, c) => {
      if (cur.length && cost + c > budget) flush();
      cur.push(b);
      cost += c;
    };
    // 长文层先排：每段当独立块参与分页，一段不和另一段挤在同一页的同一格里
    const seq = (p.prose || []).map((x) => ({ t: 'prose', text: x })).concat(p.blocks || []);
    for (const b of seq) {
      let rest = b;
      while (rest) {
        const c = frCost(rest);
        // 一整块装不下、又是可拆的 list：按条目切，宁可多一页，也不压字
        if (c > budget && rest.t === 'list' && (rest.items || []).length > 1) {
          const items = rest.items.slice();
          let n = 0, acc = 0;
          while (n < items.length) {
            const one = frCost({ ...rest, items: [items[n]] });
            if (n > 0 && acc + one + 0.8 > budget) break;
            acc += one;
            n += 1;
          }
          put({ ...rest, items: items.slice(0, n) }, acc);
          const tail = items.slice(n);
          rest = tail.length ? { ...rest, items: tail } : null;
          continue;
        }
        put(rest, c);
        rest = null;
      }
    }
    flush();
    if (out.length && head > budget * 0.4 && out[0].length > 1) {
      // head 太大时首块单独成页，避免「标题 + 一块」就已顶满
      const first = out[0].shift();
      if (first) out.unshift([first]);
    }
    return out.length ? out : [[]];
  }

  function frPages(fr, opt) {
    if (!fr || !Array.isArray(fr.plates) || !fr.plates.length) return [];
    // 版别在这里落地：断语版是同一份 plates 的投影，推理数字不变、只换表达。
    // 没有 platesPlain（旧条目 / 紫微全解）时静默回落到依据版，不报错、不出空白页。
    const plates = (opt && opt.edition === 'plain' && Array.isArray(fr.platesPlain) && fr.platesPlain.length)
      ? fr.platesPlain : fr.plates;
    const plainMode = !!(opt && opt.edition === 'plain' && Array.isArray(fr.platesPlain) && fr.platesPlain.length);
    // 长文层：ctxBrief 在 fr 里，prose 现算（__PROSE 在 IIFE 顶部解析，见上）
    const brief = (fr && fr.ctxBrief) || null;
    const proseApi = getProse();
    const pages = [];
    plates.forEach((p0) => {
      const p = (brief && proseApi && !plainMode) ? Object.assign({}, p0, { prose: proseApi.proseOf(p0.id, brief) }) : p0;
      const chunks = frChunks(p);
      chunks.forEach((blocks, ci) => {
        pages.push(sheet({
          plate: `${p.no}、${p.kicker || ''}`,
          right: ci ? `${p.no}、（续）` : (p.right || `${p.no}、`),
          sys: fr.system === 'ziwei' ? '紫微' : '八字', page: PG, foot: opt.foot
        }, `
          ${ci === 0 ? `<h1 class="fr-title">${esc(p.title)}</h1>
            ${p.lead ? `<p class="fr-lead">${esc(p.lead)}</p>` : ''}`
            : `<div class="fr-cont">${esc(p.title)}（续）</div>`}
          ${blocks.map((x) => frBlock(x, plainMode)).join('')}
        `));
      });
    });
    return pages;
  }

  /* ── 总览：Front matter，一页 ───────────────────────────── */
  function overviewPage(o, r, opt) {
    if (!o || !o.rows) return '';
    // 总览是 front matter，两版都出；断语版取 plain 字段，缺了才回落依据版
    const plain = !!(opt && opt.edition === 'plain');
    const meta = o.meta || {};
    const structureText = (plain && meta.plainStructureText) || meta.structureText || '';
    const crossList = o.cross || [];
    const tally = crossList.reduce((a, c) => {
      const k2 = c.conclusion === '一致' ? 'same' : c.conclusion === '同向' ? 'along' : c.conclusion === '待核' ? 'pending' : 'tension';
      a[k2] += 1;
      return a;
    }, { same: 0, along: 0, tension: 0, pending: 0 });
    const cards = ['strength', 'medicine', 'pattern', 'agreement']
      .map((k) => [k, o.scores && o.scores[k]]).filter((x) => x[1])
      .map(([k, s]) => {
        // 四项分开计数、各自求短路值再 filter：全 0 时拼出来是个空串，
        // 原来会变成「 → 82（加权）」，箭头孤零零挂在行首。全 0 时改说「五处待核」。
        const bits = k === 'agreement' && crossList.length
          ? [tally.same && `${tally.same} 一致`, tally.along && `${tally.along} 同向`,
             tally.tension && `${tally.tension} 张力`, tally.pending && `${tally.pending} 待核`].filter(Boolean)
          : []
        // 没排紫微时「双盘」卡不给分数：50 是中点，用 75/60/40 去套就是「紧」——
        // 没有对照证据却给一个等级，比空着更像编。卡上写「— / 待核」，只报待核几处。
        const pending = !!s.pending;
        const foot = pending
          ? `${tally.pending} 处待核`
          : (bits.length ? `${bits.join(' · ')} → ${s.score}（加权）` : '')
        // 脚注并进 p 的第二行：四张卡在同一行里等高，em 单独占位会把第 4 卡撑出卡片下沿
        return `<div class="ov-card"><b>${esc((plain && s.plainLabel) || s.label)}</b>`
          + `<i>${pending ? '—' : esc(s.score)}</i><s>${pending ? '待核' : esc(s.level.label)}</s>`
          + `<p>${esc((plain && s.plainNote) || s.note || '')}${foot ? `<em>${esc(foot)}</em>` : ''}</p></div>`;
      }).join('');

    const cross = crossList.map((c) =>
      `<tr><th>${esc(c.topic)}</th><td>${esc((plain && c.plainBazi) || c.bazi)}</td><td class="dim">${esc((plain && c.plainZiwei) || c.ziwei)}</td><td>${esc(c.conclusion)}</td></tr>`).join('');

    const head = `<tr><th>维度</th>${(o.stages || []).map((s) => `<th>${esc(s.label)}</th>`).join('')}</tr>`;
    const trend = (o.rows || []).map((row) =>
      `<tr><th>${esc(row.label)}</th>${row.cells.map((c) =>
        `<td class="lv-${c.level}"><b>${c.score}</b><s>${esc(c.levelLabel)}</s></td>`).join('')}</tr>`).join('');

    // 关键年落在哪个阶段：柱顶打三角。stage 的 from/to 是年龄，keyYears 是公历年，先折算。
    const stages = o.stages || [];
    const birthY = Number(String((o.meta && o.meta.birth) || '').slice(0, 4)) || 0;
    const kyIdx = new Set((o.keyYears || []).map((k) => {
      const age = k.year - birthY;
      return stages.findIndex((s) => age >= s.from && age <= s.to);
    }).filter((i) => i >= 0));
    const allScores = (o.rows || []).flatMap((row) => row.cells.map((c) => c.score));
    const loS = Math.min(...allScores), hiS = Math.max(...allScores);
    // 柱高按本盘 30 格相对归一；分差不足 20 时不拉伸，免得把平盘画成大起伏
    const normH = (v) => {
      if (!allScores.length) return 60;
      if (hiS - loS >= 20) return Math.round(25 + (v - loS) / (hiS - loS) * 75);
      return Math.round(20 + Math.max(0, Math.min(100, v)) * 0.8);
    };
    const band = (o.rows || []).map((row) =>
      `<div><span>${esc(row.label)}</span><div class="ov-g5">${row.cells.map((c, i) =>
        `<i class="${c.level === 'shun' || c.level === 'ping' ? 'hi ' : ''}${kyIdx.has(i) ? 'k' : ''}"`
        + ` style="height:${normH(c.score)}%"></i>`).join('')}</div></div>`).join('');

    const concl = (plain ? (o.plainConclusion || o.conclusion) : o.conclusion || []).map((s, i) =>
      `<p><b>${['定', '看', '界'][i] || '·'}</b>${esc(s)}</p>`).join('');

    const years = (o.keyYears || []).slice(0, 5);
    // 排不出关键年时不说「—」了事：写清是基准年不在运程里（X01/X02 这种）
    const yearsText = years.length
      ? years.map((k) => `${k.year}（${(plain && k.plainTitle) || k.title}）`).join('　·　')
      : (o.keyYearsNote || '—');

    return sheet({
      plate: '总览', right: esc(structureText).slice(0, 40),
      sys: SYS_LABEL[r.system] || r.system || '', page: PG, foot: opt.foot,
    }, `
      <div class="eyebrow">Overview</div>
      <h1 class="rt ov-h1">总览</h1>
      <p class="dim" style="font-size:8.2pt;margin:0 0 3.2mm">
        ${esc((o.meta && o.meta.pillars) || '')}　·　${esc((o.meta && o.meta.birth) || '')}　·　${esc((o.meta && o.meta.gender) === 'female' ? '坤造' : '乾造')}
        　·　结构分是清晰度，不是概率。
      </p>
      <div class="ov">
        <div><div class="ov-scores">${cards}</div>
          <p class="ov-legend"><b>结构分</b> ≥75 顺　60–74 平　40–59 紧　&lt;40 弱　·　柱底竖线＝关键年落在这一段　·　柱高为本盘相对高低，非绝对分</p>
        </div>

        <div><p class="ov-h">两套系统，对得上吗</p>
          <table class="ov ov-x">
            <colgroup><col style="width:18%"><col style="width:30%"><col style="width:36%"><col style="width:16%"></colgroup>
            <thead><tr><th>议题</th><th>八字给出的</th><th>紫微给出的</th><th>结论</th></tr></thead>
          <tbody>${cross}</tbody></table></div>

        <div><p class="ov-h">五个阶段，六处看什么</p>
          <table class="ov ov-t">
            <colgroup><col style="width:15mm">${(o.stages || []).map(() => '<col>').join('')}</colgroup>
            <thead>${head}</thead><tbody>${trend}</tbody></table></div>

        <div><p class="ov-h">运势</p><div class="ov-band">${band}</div></div>

        <div class="ov-concl">${concl}</div>
        <p class="ov-foot">要紧的年份：${esc(yearsText)}</p>
      </div>
    `);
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
    return sheet({ plate: '逐年', right: cur ? `当运 ${cur.ganzhi}` : '', sys: '八字', page: PG, foot: opt.foot }, `
      <div class="eyebrow">Years</div>
      <h1 class="rt">往后十年</h1>
      <p class="dim" style="font-size:9pt">${esc(cur ? `当前大运 ${cur.ganzhi}（${cur.stemTenGod || ''}），${String(cur.fromDate || '').slice(0, 10)} 起。` : '')}
        吉凶档只按干支喜忌折算，不替代具体判断。</p>
      <table class="rt">
        <thead><tr><th class="num">年</th><th class="num">虚岁</th><th>干支</th><th>十神</th><th>吉凶</th><th>关系</th></tr></thead>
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
      <td class="nowrap">${esc(p.status === 'broken' ? '破格' : (p.status === 'formed' || p.status === 'ok') ? '成格' : p.status === 'n/a' ? '未判' : (p.status || ''))}</td>
      <td class="dim" style="font-size:8pt">${esc((p.breaks || []).join('；') || '—')}</td></tr>`).join('');

    return sheet({ plate: '十二宫', right: `${esc((r.soul && r.soul.ganzhi) || '')}`, sys: '紫微', page: PG, foot: opt.foot, cls: 'zw-page' }, `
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
    return sheet({ plate: '依据', right: '方法与边界', sys: SYS_LABEL[r.system] || r.system || '', page: PG, foot: opt.foot }, `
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
      ${list.length ? `<ul style="margin:0 0 4mm;padding-left:5mm;font-size:9.4pt;line-height:1.9;color:#b9b1a0">
        ${list.map((x) => `<li>${esc(typeof x === 'string' ? x : (x.text || x.note || ''))}</li>`).join('')}
      </ul>` : `<p class="dim">本盘没有计算：流月与流日、神煞折算、藏干动态引化；真太阳时不含历史时区与夏令时。取用按「调候优先、扶抑校验」。所以这一版只给方向与区间，不给日子。</p>`}
      <h2 class="rt">出处</h2>
      <div class="meta">
        <div><span>版本</span><b>v${esc(opt.ver || '')}</b></div>
        <div><span>盘号</span><b>${esc(r.shortId || '—')}</b></div>
        <div><span>体系</span><b>${esc(SYS_LABEL[r.system] || r.system || '—')}</b></div>
        <div><span>生成</span><b>${esc(opt.stamp || '')}</b></div>
      </div>
      <p class="dim" style="margin-top:4mm;font-size:8.6pt">内容用于玄学学习与自我探索，不构成医疗、投资、法律或人事决策依据。</p>
      <div style="margin-top:auto;text-align:center">
        <div class="brand-mark">烛微命盘</div>
        <div class="dim" style="font-size:7.5pt;letter-spacing:.24em;margin-top:1mm">ZHUWEI YANXI · LOCAL COMPUTATION</div>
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
    // 全解优先：有它时导出的是全解那册，旧的结构/解读/逐年页不再重复排一遍
    const fr = (it && it.fullRead) || null;
    if (fr) opt.fr = fr;

    push(coverPage(r, it, opt));
    // 总览在封面之后、盘面页之前：它是 front matter，占一页，不进版次。
    // 两条来源：单页版里 full-read 自带 overview；分块版里它另在 client.overview.js，
    // 由 openPDF 补到 it.overview 上（那一趟可能失败，失败就当没有总览）。
    const ov = (it && it.overview) || (fr && fr.overview) || null;
    if (ov) push(overviewPage(ov, r, opt));
    if (r.system === 'bazi') {
      push(baziPlate(r, opt));
    } else if (r.system === 'ziwei') {
      push(ziweiPage(r, opt));
    }
    if ((r.system === 'bazi' || r.system === 'ziwei') && fr) {
      frPages(fr, opt).forEach(push);
    } else {
      if (r.system === 'bazi') push(baziStructure(r, it, opt));
      const ips = interpretPages(it, opt);
      if (ips.length) ips.forEach(push);
      // 没有解读层的体系（称骨、黄历、择日、换算…）走不到 interpretPages，
      // 以前「存 PDF」得到的是一册只有封面和方法页的空本子。这里用盘面自带的
      // factHead 与 summary 补一页，标题和口径都在原文里，不另编。
      else push(factPage(r, opt));
      if (r.system === 'bazi') push(yearPage(r, opt));
    }

    // 页数要等全部页拼完才知道，所以页码先占位、最后统一回填
    const n = pages.length + 1; // 尾页
    const stamp = (i) => `${String(i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`;
    const fill = (html, i) => html.split(PG).join(stamp(i));
    const body = pages.map((h, i) => fill(h, i)).join('');
    const tail = fill(tailPage(r, it, { ...opt }), n - 1);
    const fullHtml = body + tail;
    const cleanHtml = (window.__PP && typeof window.__PP.softenHTML === 'function') ? window.__PP.softenHTML(fullHtml) : fullHtml;
    return { html: cleanHtml, pages: n, css: CSS };
  }

  /* ── 屏幕预览 + 打印 ────────────────────────────────────── */
  let root = null;
  let styled = false;
  // mode = 用户这一次的选择（auto 跟随 / dark / light）；theme = 实际落到纸面上的那一套
  const state = { last: null, mode: 'auto', theme: 'dark', edition: 'evidence', hasPlain: false, mq: null, onMq: null, mo: null, docs: Object.create(null),
    scale: 1, fit: true, onResize: null };
  const ZOOM_MIN = 0.4, ZOOM_MAX = 2.4;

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

  /**
   * 当前宿主是深色还是浅色。
   *
   * dsh 换主题有三条路径，这里按可靠度依次认：① html/body 上的 data-theme / class；
   * ② 渲染后的底色与字色（只换 --dsw-alias-* 变量、不挂标记时，只有这个能说明问题）；
   * ③ 系统偏好。任一条能给出答案就返回，量不到才往下掉。
   */
  function detectTheme() {
    const LUM = (r, g, b) => {
      const lin = (v) => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); };
      return .2126 * lin(r) + .7152 * lin(g) + .0722 * lin(b);
    };
    const parse = (c) => {
      const m = c && c.match(/rgba?\(([^)]+)\)/);
      if (!m) return null;
      const p = m[1].split(',').map(Number);
      return { r: p[0], g: p[1], b: p[2], a: p[3] == null ? 1 : p[3] };
    };
    try {
      const de = document.documentElement;
      const bd = document.body;
      const flag = [de && de.getAttribute('data-theme'), de && de.getAttribute('data-color-mode'),
        bd && bd.getAttribute('data-theme')].filter(Boolean).join(' ').toLowerCase();
      if (/dark|night|black/.test(flag)) return 'dark';
      if (/light|day|white/.test(flag)) return 'light';
      const cls = [de && de.className, bd && bd.className].filter(Boolean).join(' ').toLowerCase();
      if (/(?:^|[\s-])(dark|night|theme-dark|dsh-dark)(?:$|[\s-])/.test(cls)) return 'dark';
      if (/(?:^|[\s-])(light|theme-light|dsh-light)(?:$|[\s-])/.test(cls)) return 'light';
      // ② 量渲染结果：先底色，再看字色（深色主题的字一定偏亮）
      let bg = null;
      for (let n = bd; n && !bg; n = n.parentElement) {
        const c = parse(getComputedStyle(n).backgroundColor);
        if (c && c.a > .5) bg = c;
      }
      if (bg) {
        const l = LUM(bg.r, bg.g, bg.b);
        if (l < .25) return 'dark';
        if (l > .72) return 'light';
      }
      if (bd) {
        const fg = parse(getComputedStyle(bd).color);
        if (fg && LUM(fg.r, fg.g, fg.b) > .6) return 'dark';
      }
    } catch (e) { /* 取不到样式就退回系统偏好 */ }
    try {
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } catch (e) { return 'light'; }
  }

  /** 只重排纸面，不重建壳：切外观时滚动位置与按钮状态都保住 */
  function paint() {
    if (!root || !state.last) return;
    state.theme = state.mode === 'auto' ? detectTheme() : state.mode;
    // 先把外观类切过去：颜色立刻变，用户点下去就有反馈，
    // 不必等下面那一次 build（插件面板里那份排版要几百毫秒，等它就会像“没反应”）
    root.classList.toggle('lt', state.theme === 'light');
    document.body.classList.toggle('mp-lt', state.theme === 'light');
    const tip = root.querySelector('.mp-rt-bar .tip');
    if (tip) tip.textContent = state.theme === 'light' ? '浅色纸面 · 直接打印，省墨' : '深色纸面 · 打印时勾选「背景图形」';
    root.querySelectorAll('[data-rt-theme]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-rt-theme') === state.mode));
    });
    root.querySelectorAll('[data-rt-edition]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-rt-edition') === state.edition));
    });

    const stage = root.querySelector('.mp-rt-stage');
    if (!stage) return;
    // 深浅两套纸面的正文结构一样，只有颜色与个别色板不同——按外观各存一份，
    // 第二次起切换只换 HTML，不再重排。原来每次点外观都重跑 build + autofit，
    // 12 页逐档试字号要触发布局几十次，插件面板里就是几秒的假死。
    // 缓存键必须带上版别：只按外观存的话，「先看依据版、再切断语版」会拿到同一份旧 HTML，
    // 表现为「切了没反应」——比工具栏重叠难查得多，因为页面看起来完全正常。
    const slotKey = state.theme + '|' + state.edition;
    let slot = state.docs[slotKey];
    if (!slot) {
      let doc = null;
      try { doc = build(state.last, { theme: state.theme, edition: state.edition }); } catch (e) { console.error('[metaphysics] 排版导出失败', e); }
      // 这里过去是 `if (!doc) return;`——静默返回，用户看到的就是「工具栏在、纸面空白」。
      // 空白页比报错更难查：按钮全都在，点哪个都像没反应。宁可写一行字出来。
      if (!doc) {
        stage.innerHTML = '<div class="mp-rt-fail">这张盘的结果不完整，排版没跑出来。关掉预览重新排一次盘再看。</div>';
        return;
      }
      slot = state.docs[slotKey] = { html: doc.html, pfs: null };
    }
    const y = root.scrollTop;
    stage.innerHTML = slot.html; // html-sink:ok slot.html 由 build() 内 esc()/rich() 逐段转义
    // 量过的档位直接套用；没量过才走一遍逐档试排（只在新外观第一次出现时发生）
    if (slot.pfs) applyPf(root, slot.pfs);
    else slot.pfs = autofit(root);
    fitScale(root);
    root.scrollTop = y;
  }

  /** 空闲时把另一套外观也排好，用户点「浅色」时就不用等那一次 build */
  function warmTheme() {
    // 键必须和 paint() 里那句 slotKey 同构（theme|edition），否则预热写进 docs['light']、
    // 读取找 docs['light|evidence']，两边永远碰不上：每次打开白排一遍，存下来的那份谁也读不到。
    // edition 也要跟着传，不然排出来的是依据版，而用户可能正看着断语版。
    const otherTheme = state.theme === 'light' ? 'dark' : 'light';
    const otherKey = otherTheme + '|' + state.edition;
    if (!state.last || state.docs[otherKey]) return;
    const run = () => {
      if (!state.last || state.docs[otherKey]) return;
      try {
        const doc = build(state.last, { theme: otherTheme, edition: state.edition });
        if (doc) state.docs[otherKey] = { html: doc.html, pfs: null };
      } catch (e) { /* 预热失败不影响当前预览，真切换时会再试一次并把错误抛给调用方 */ }
    };
    if (typeof requestIdleCallback === 'function') requestIdleCallback(run, { timeout: 2500 });
    else setTimeout(run, 400);
  }


  /** 跟随模式下的重判：系统偏好变了、宿主换了主题类，都重排一次 */
  function bindThemeWatch() {
    unbindThemeWatch();
    try {
      const mq = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)');
      if (mq && typeof mq.addEventListener === 'function') {
        state.mq = mq;
        state.onMq = () => { if (state.mode === 'auto') paint(); };
        mq.addEventListener('change', state.onMq);
      }
    } catch (e) { /* 老宿主没有 matchMedia */ }
    try {
      if (typeof MutationObserver === 'function') {
        state.mo = new MutationObserver(() => { if (state.mode === 'auto') paint(); });
        state.mo.observe(document.documentElement, {
          attributes: true,
          attributeFilter: ['class', 'data-theme', 'data-color-mode', 'style'],
        });
      }
    } catch (e) { /* 没有 MutationObserver 就只在系统偏好变化时重判 */ }
  }

  function unbindThemeWatch() {
    if (state.mq && state.onMq) {
      try { state.mq.removeEventListener('change', state.onMq); } catch (e) { /* 忽略 */ }
    }
    state.mq = null;
    state.onMq = null;
    if (state.mo) { try { state.mo.disconnect(); } catch (e) { /* 忽略 */ } }
    state.mo = null;
  }

  function close() {
    unbindThemeWatch();
    document.body.classList.remove('mp-reporting', 'mp-lt');
    if (root) { root.remove(); root = null; }
    document.removeEventListener('keydown', onKey);
    if (state.onResize) { window.removeEventListener('resize', state.onResize); state.onResize = null; }
    state.last = null;
    state.fit = true;
    state.scale = 1;
    // 版别跟着这一次预览走，下次打开回到依据版（不记住用户上次切到哪一版）
    state.edition = 'evidence';
    state.hasPlain = false;
    // 排版缓存跟着这张盘走：换了盘再开，旧 HTML 不能留着
    state.docs = Object.create(null);
  }

  function onKey(e) {
    if (e.key === 'Escape') { e.preventDefault(); close(); }
  }

  function onClick(e) {
    const t = e.target && e.target.closest ? e.target.closest('[data-rt],[data-rt-theme],[data-rt-edition],[data-rt-zoom]') : null;
    if (!t) return;
    if (t.dataset.rtTheme) {
      state.mode = t.dataset.rtTheme;
      paint();
      return;
    }
    if (t.dataset.rtEdition) { setEdition(t.dataset.rtEdition); return; }
    if (t.dataset.rtZoom) { zoomBy(t.dataset.rtZoom); return; }
    if (t.dataset.rt === 'close') close();
    if (t.dataset.rt === 'print') {
      // 纸面还没排出来就打印，用户拿到的是一张空白 A4，而且看起来像「打印坏了」，
      // 其实是预览里根本没内容。先数一遍，没有就当场说，不把空白页递给打印机。
      const st = root.querySelector('.mp-rt-stage');
      const n = st ? st.querySelectorAll('.sheet').length : 0;
      if (!n) { alert('纸面还没排出来，等一秒或重新打开预览再打印。'); return; }
      try { window.print(); } catch (err) { console.error(err); }
    }
  }

  // 缩放两档手动 + 一档适应。手动倍率只活在这一次预览里，关掉就复位，
  // 免得下次打开还停在上次的怪倍率上。
  function zoomBy(kind) {
    if (!root) return;
    const stage = root.querySelector('.mp-rt-stage');
    if (!stage) return;
    if (kind === 'fit') {
      state.fit = true;
    } else {
      const cur = Number(stage.style.getPropertyValue('--rt-scale')) || state.scale || 1;
      state.fit = false;
      const next = kind === 'in' ? cur * 1.15 : cur / 1.15;
      state.scale = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, next));
    }
    fitScale(root);
  }

  /**
   * 版别：'evidence' 依据版 / 'plain' 断语版。
   * 只走 paint()（重排纸面，不重建壳）：切的时候滚动位置、外观、缩放都保住。
   * 没有 platesPlain 时 paint 会回落到依据版——静默回退，不抛错，免得切一下就白屏。
   */
  function setEdition(ed) {
    const next = ed === 'plain' ? 'plain' : 'evidence';
    if (state.edition === next) return;
    state.edition = next;
    if (root && state.last) paint();
  }

  async function open(last, opts) {
    // 长文层单独成块（client.prose.js）：点开预览时才补这一趟，不推演、不导出就永远不下载。
    // 取不到也不挡住打开——少了每版上千字的长文，表格与行动条照旧。
    if (!window.__MP_PROSE && window.__mpReq) {
      try { await window.__mpReq.async('./client.prose.js'); } catch (e) { console.warn('[metaphysics] 长文层没取到', e); }
    }
    // 先试排一次：没有结果就别开空壳
    let probe = null;
    try { probe = build(last); } catch (e) { console.error('[metaphysics] 排版导出失败', e); }
    if (!probe) { alert('这张盘还没有可导出的结果。'); return; }
    close();
    state.last = last;
    state.mode = (opts && opts.theme) || 'auto';
    state.fit = true;
    state.scale = 1;
    // 有没有断语版，看 platesPlain。旧条目（schema < 4）与紫微全解都没有这一套，
    // 这时候版别那组按钮整个不渲染：留个点不动的按钮，比看不见更让人困惑。
    const _fr = (last && last.it && last.it.fullRead) || null;
    state.hasPlain = !!(_fr && Array.isArray(_fr.platesPlain) && _fr.platesPlain.length);
    if (window.__MP_DBG) console.info('[mp-open]', JSON.stringify({ has: state.hasPlain, it: !!(last && last.it), keys: _fr ? Object.keys(_fr).slice(0, 14) : null, pl: _fr ? typeof _fr.platesPlain : 'none', len: _fr && Array.isArray(_fr.platesPlain) ? _fr.platesPlain.length : -1 }));
    state.edition = 'evidence';
    const el = ensureRoot();
    const shell = `<div class="mp-rt-bar${state.hasPlain ? ' has-edition' : ''}">
        <b>精装 PDF · 预览</b>
        <span class="sp"></span>
        <span class="seg" role="group" aria-label="纸面外观">
          <button type="button" data-rt-theme="auto" aria-pressed="true" title="跟随宿主的深浅外观">跟随外观</button>
          <button type="button" data-rt-theme="dark" aria-pressed="false" title="墨底鎏金，适合屏幕阅读">深色</button>
          <button type="button" data-rt-theme="light" aria-pressed="false" title="宣纸赭石，直接打印省墨">浅色</button>
        </span>
        ${state.hasPlain ? `<span class="seg seg-ed" role="group" aria-label="版别">
          <button type="button" data-rt-edition="evidence" aria-pressed="true" title="依据与断语都在，篇幅长">依据版</button>
          <button type="button" data-rt-edition="plain" aria-pressed="false" title="只留断语，篇幅短">断语版</button>
        </span>` : ''}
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
      <div class="mp-rt-stage"></div>`;
    el.innerHTML = shell; // html-sink:ok 静态壳，不含任何用户输入
    document.body.classList.add('mp-reporting');
    document.addEventListener('keydown', onKey);
    el.addEventListener('click', onClick);
    paint();
    el.scrollTop = 0;
    bindThemeWatch();
    warmTheme();
    // 拖动窗口（或拉起侧栏）时跟着重算，否则纸面会悬在角落不跟手
    if (state.onResize) window.removeEventListener('resize', state.onResize);
    state.onResize = () => { if (root) fitScale(root); };
    window.addEventListener('resize', state.onResize);
  }

  // 纸面高 296.5mm，内容若略超就按档微缩字号与行距，避免任何一页被切断
  // （浅色版字数一样、字宽略窄，所以两套外观都走这一步）
  // 返回值是每页最终用的档位：同一套外观第二次出现时直接套用，别再逐档试一遍。
  function autofit(el) {
    // 档位往下多留三档：0.84 是原来最紧的一档，但六爻那种「经文原文 + 六亲取用 + 看象顺序」
    // 挤在一页时 0.84 还差 62px（实测需要 0.78）。缩字号好过裁正文，也好过为 9px 多翻一页。
    const steps = [1, 0.96, 0.92, 0.88, 0.84, 0.80, 0.76, 0.72];
    const pfs = [];
    el.querySelectorAll('.sheet').forEach((sh, i) => {
      let used = 1;
      for (const s of steps) {
        if (sh.scrollHeight - sh.clientHeight <= 2) break;
        sh.style.setProperty('--pf', String(s));
        used = s;
      }
      pfs[i] = used;
    });
    return pfs;
  }

  function applyPf(el, pfs) {
    let i = 0;
    el.querySelectorAll('.sheet').forEach((sh) => {
      const v = pfs[i];
      i += 1;
      if (v && v !== 1) sh.style.setProperty('--pf', String(v));
    });
  }

  // 纸面缩放：适应模式下只缩不放（窄容器贴边、宽容器保持 100%），
  // 手动模式下按用户档位走，两种都把当前比例写回工具栏，别让人猜。
  function fitScale(el) {
    const stage = el.querySelector('.mp-rt-stage');
    if (!stage) return;
    const box = stage.clientWidth - 20;
    const mm = 210 * 96 / 25.4;
    let s = state.fit ? Math.min(1, box / mm) : state.scale;
    if (!isFinite(s) || s <= 0) s = 1;
    state.scale = s;
    stage.style.setProperty('--rt-scale', s.toFixed(4));
    const lab = el.querySelector('.mp-rt-bar .zoom-val');
    if (lab) lab.textContent = Math.round(s * 100) + '%';
    const fitBtn = el.querySelector('.mp-rt-bar [data-rt-zoom="fit"]');
    if (fitBtn) fitBtn.setAttribute('aria-pressed', state.fit ? 'true' : 'false');
  }

  window.__MP_REPORT = { build, open, close, detectTheme, setEdition, edition: () => state.edition, CSS };
})();





