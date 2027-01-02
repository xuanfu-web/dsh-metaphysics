// 共用渲染层：紫微/八字/六爻/梅花/六壬/塔罗 -> HTML 字符串。面板与独立页面共用同一份。
//
// 这个文件 366KB，但**不拆**：一百多份测试把它当「一段自包含脚本」用
// `vm.runInNewContext(读到的源码)` 直接跑——拆成多份就得让每一份读取都经过拼接器，
// 等于把「源码本身就是可执行脚本」这条最有价值的保证，换成「拼接器没写错」这个新假设。
// 读不动的时候按下面的分区找，别从头翻：
//
//   开头     ── CSS ──       报告 / 卡片 / 深色 / 打印 / 窄屏全部样式（构建期剥注释，源码保留）
//   之后     ── 共用小工具 ──  esc / 日期 / 存储 / 哈希等，两条链只此一份（window.__PP 暴露）
//   之后     ── 盘面渲染 ──    各体系卡片：八字 / 紫微 / 六爻 / 梅花 / 六壬 / 塔罗 / 黄历 …
//   末尾     ── 报告编排 ──    结论卡 → 一眼看 → 盘面 → 解析 → 追问，以及 pp.CSS 的挂载
(function () {
  const CSS = `
.mp-cmp,.mp-br,.pp,.mp-it,.mp-al,.mp-cg,.mp-cl,.mp-cli,.mp-kline,.mp-mb,.mp-mb-paper,.mp-nm,.mp-quick,.mp-cdiff,.mp-shadow,.mp-trace-card,.mp-trace-layer,.mp-prof,.mp-ty,.mp-wl,.zw-map,.mp-zw-tags,.mp-env,.mp-env-head{--ink:#1b1b1b;--ink2:#3f3a33;--muted:#6f6a60;--label:#696356;--faint:#726b5c;
  --line:#c8c1b2;--dimline:#b9b2a4;--hair:#e9e2d3;
  /* 小字对比度：--label 管 11–12.5px 的段标题、表头、折叠条，--faint 管年岁、单位、注解。
     原值 #8a8378 / #a9a296 在 --bg 上只有 3.35:1 与 2.26:1——小字本身就小，再压灰就等于没写。
     现值在 bg / card / band 三种底上都不低于 4.5:1（WCAG AA 的小字线），层级靠字号与字重拉开。 */
  /* 底色略沉作「桌面」，--card 跳到近白：原先 bg 与 card 只差 1/255，卡片感等于零。
     同一色相里塞 9 个几乎相等的浅色，谁都浮不起来。 */
  /* 水墨风：宣纸白为底、淡墨分层；米黄系整体降饱和，纸感靠 --band 的微暖留一点 */
  --bg:#f4f2ec;--card:#fdfdfb;--band:#f7f5ef;--hover:#eeece5;--hover2:#e6e4dc;
  --tri:#eef0ea;--soul:#f7ece9;--sel:#f5efe9;--link:#f0efe9;
  --red:#a02c26;--red-rgb:160,44,38;--env-good:#2f6b4f;--env-warn:#7d5410;--env-alt:#3a5570;--lu:#3d5a52;--lu-rgb:61,90,82;
  --quan:#6e5a2e;--quan-rgb:110,90,46;--ke:#3a5568;--ke-rgb:58,85,104;--ji:#a02c26;
  --br-good:#4c7a5c;--br-bad:#9c5b56;--on-accent:#fff;--gold:#a72c23;--panel2:#f8f3e9;--dim:#6f6a60;--good:#1f6f3f;--warn:#8a5a00;--cg-on:#14130f;--wx-wood:#176d3f;--wx-fire:#a02222;--wx-earth:#683f27;--wx-metal:#7d6f12;--wx-water:#18558b;
  --tg-bi:#4e5d6b;--tg-shi:#55685c;--tg-cai:#6e5a2e;--tg-guan:#8a4a42;--tg-yin:#5d5570;
  /* 之前 mp-cli / mp-qt / mp-cl / 起名卡里引用了 --ink3、--fx、--sans，却从未定义：
     var() 取不到值 → 整条声明作废，字色与字形全靠继承，楷体、弱化灰都成了摆设。
     同一类坑还有一处：--env-good / --env-warn / --env-alt 当时写成 var(--自己)，
     自引用同样让整条声明作废——浅色下「能成 / 要看条件 / 两头都有」三枚标签全靠继承色，
     看上去一模一样。现在按 --card 上的对比度（5.8–7.6:1）给实值；深色那套本来就对，不动。 */
  --ink3:#726b5c;--fx:"Kaiti SC",KaiTi,"STKaiti","Songti SC",serif;--sans:system-ui,-apple-system,"Microsoft YaHei",sans-serif;--kai:"Kaiti SC",KaiTi,"STKaiti",serif;
  --shadow:0 1px 2px rgba(35,28,18,.05),0 18px 40px -30px rgba(35,28,18,.42);
    /* 动效与圆角令牌：全站同一节奏（借鉴 wallpaper-engine 的 --we-dur/--we-ease 约定），
       reduced-motion 时整体关停，见文件尾的全局 @media。 */
    --dur:150ms;--dur-fast:100ms;--ease:cubic-bezier(.32,.72,.24,1);
    --r-sm:6px;--r-md:10px;--r-lg:14px;
    /* 称骨分档徽章五档色（0.77.0 嵌入段显眼化）：亮色渐变两端 */
    --cg-top-a:#c9a227;--cg-top-b:#e6b84c;--cg-good-a:#2e7d5b;--cg-good-b:#4caf87;--cg-mid-a:#5b6b9d;--cg-mid-b:#7d8fc4;--cg-weak-a:#a1702d;--cg-weak-b:#c9924f;--cg-low-a:#8a4a4a;--cg-low-b:#b06a6a;
    --glow:0 0 0 1px rgba(var(--lu-rgb),.25),0 0 12px rgba(var(--lu-rgb),.12)}
/* 变量与 .mp-it 共享 —— 「解析与详解」是 .pp 的兄弟节点、不在 .pp 内部，
   变量只挂在 .pp 上时它拿不到 --card/--muted/--red，头部底色会变透明、边框会退回黑色。 */
.pp{border:1px solid var(--line);background:var(--bg);color:var(--ink);font-family:"Songti SC","SimSun","Microsoft YaHei",serif;font-size:12.5px;line-height:1.55;
  border-radius:12px;overflow:hidden;box-shadow:var(--shadow);container-type:inline-size}
/* 深色：只换变量，不动任何一条选择器。用 @media screen 限定，
   打印永远走浅色 —— 深色主题下直接打印会得到一整页耗墨的深底 PDF。 */
@media screen and (prefers-color-scheme:dark){
  .mp-cmp,.mp-br,.pp,.mp-it,.mp-al,.mp-cg,.mp-cl,.mp-cli,.mp-kline,.mp-mb,.mp-mb-paper,.mp-nm,.mp-quick,.mp-cdiff,.mp-shadow,.mp-trace-card,.mp-trace-layer,.mp-prof,.mp-ty,.mp-wl,.zw-map,.mp-zw-tags,.mp-env,.mp-env-head{--ink:#eae5d9;--ink2:#d5cfc2;--muted:#aca598;--label:#a49c8e;--faint:#928b7e;
    --line:#514a3e;--dimline:#5f5849;--hair:#2f2b23;
  /* 与浅色同理：底更沉、卡片更亮，让层级在深底上也能立起来 */
    /* 暗色水墨：墨底宣纸灰字，降暖提灰 */
    --bg:#131311;--card:#1f1f1c;--band:#26261f;--hover:#2c2c26;--hover2:#35352c;
    --tri:#2a2e28;--soul:#332521;--sel:#322d27;--link:#2c2b25;
    --red:#e08a7a;--red-rgb:224,138,122;--env-good:#6dc79a;--env-warn:#e0a860;--env-alt:#9aa2ea;--lu:#8fb8a8;--lu-rgb:143,184,168;
    --quan:#c9a96a;--quan-rgb:201,169,106;--ke:#8aadc0;--ke-rgb:138,173,192;--ji:#e08a7a;
    --br-good:#79c79a;--br-bad:#e09a8c;--on-accent:#14130f;--gold:#e2755f;--panel2:#221f18;--dim:#9b9488;--good:#67b98a;--warn:#d9a052;--wx-wood:#47d188;--wx-fire:#f28888;--wx-earth:#e8832c;--wx-metal:#edd997;--wx-water:#55a3e7;
    --tg-bi:#93b7cf;--tg-shi:#8fbb9d;--tg-cai:#d3ae62;--tg-guan:#d98d84;--tg-yin:#b4a4d0;
    --ink3:#a9a193;
    --dur:150ms;--dur-fast:100ms;--ease:cubic-bezier(.32,.72,.24,1);
    --r-sm:6px;--r-md:10px;--r-lg:14px;
    --glow:0 0 0 1px rgba(var(--lu-rgb),.3),0 0 14px rgba(var(--lu-rgb),.16);
    --shadow:0 1px 2px rgba(0,0,0,.5),0 18px 40px -30px rgba(0,0,0,.9)}
}
/* 宿主面板里，结果卡也要跟宿主主题走：宿主与系统偏好不一致时（宿主浅 + 系统深，或反过来），
   不能只让外壳换了底、卡片还停在另一套纸面。宿主运行时在 html 上写 data-mp-theme；
   单页与导出不写这个属性，仍走上面的「浅色底 + 系统深色媒体查询」，打印也仍是浅色。
   两套覆盖与 base / 深色块逐项同值，test/theme.test.mjs 会比对，避免以后只改一边。 */
[data-mp-theme="light"] :is(.mp-cmp,.mp-br,.pp,.mp-it,.mp-al,.mp-cg,.mp-cl,.mp-cli,.mp-kline,.mp-mb,.mp-mb-paper,.mp-nm,.mp-quick,.mp-cdiff,.mp-shadow,.mp-trace-card,.mp-trace-layer,.mp-prof,.mp-ty,.mp-wl,.zw-map,.mp-zw-tags,.mp-env,.mp-env-head){
  --ink:#1b1b1b;--ink2:#3f3a33;--muted:#6f6a60;--label:#696356;--faint:#726b5c;
  --line:#c8c1b2;--dimline:#b9b2a4;--hair:#e9e2d3;
  --bg:#f4f2ec;--card:#fdfdfb;--band:#f7f5ef;--hover:#eeece5;--hover2:#e6e4dc;
  --tri:#eef0ea;--soul:#f7ece9;--sel:#f5efe9;--link:#f0efe9;
  --red:#a02c26;--red-rgb:160,44,38;--env-good:#2f6b4f;--env-warn:#7d5410;--env-alt:#3a5570;--lu:#3d5a52;--lu-rgb:61,90,82;
  --quan:#6e5a2e;--quan-rgb:110,90,46;--ke:#3a5568;--ke-rgb:58,85,104;--ji:#a02c26;
  --br-good:#4c7a5c;--br-bad:#9c5b56;--on-accent:#fff;--gold:#a72c23;--panel2:#f8f3e9;--dim:#6f6a60;--good:#1f6f3f;--warn:#8a5a00;--cg-on:#14130f;--wx-wood:#176d3f;--wx-fire:#a02222;--wx-earth:#683f27;--wx-metal:#7d6f12;--wx-water:#18558b;
  --tg-bi:#4e5d6b;--tg-shi:#55685c;--tg-cai:#6e5a2e;--tg-guan:#8a4a42;--tg-yin:#5d5570;
  --ink3:#726b5c;--shadow:0 1px 2px rgba(35,28,18,.05),0 18px 40px -30px rgba(35,28,18,.42);
  --glow:0 0 0 1px rgba(var(--lu-rgb),.25),0 0 12px rgba(var(--lu-rgb),.12)}
[data-mp-theme="dark"] :is(.mp-cmp,.mp-br,.pp,.mp-it,.mp-al,.mp-cg,.mp-cl,.mp-cli,.mp-kline,.mp-mb,.mp-mb-paper,.mp-nm,.mp-quick,.mp-cdiff,.mp-shadow,.mp-trace-card,.mp-trace-layer,.mp-prof,.mp-ty,.mp-wl,.zw-map,.mp-zw-tags,.mp-env,.mp-env-head){
  --ink:#eae5d9;--ink2:#d5cfc2;--muted:#aca598;--label:#a49c8e;--faint:#928b7e;
  --line:#514a3e;--dimline:#5f5849;--hair:#2f2b23;
  --bg:#131311;--card:#1f1f1c;--band:#26261f;--hover:#2c2c26;--hover2:#35352c;
  --tri:#2a2e28;--soul:#332521;--sel:#322d27;--link:#2c2b25;
  --red:#e08a7a;--red-rgb:224,138,122;--env-good:#6dc79a;--env-warn:#e0a860;--env-alt:#9aa2ea;--lu:#8fb8a8;--lu-rgb:143,184,168;
  --quan:#c9a96a;--quan-rgb:201,169,106;--ke:#8aadc0;--ke-rgb:138,173,192;--ji:#e08a7a;
  --br-good:#79c79a;--br-bad:#e09a8c;--on-accent:#14130f;--gold:#e2755f;--panel2:#221f18;--dim:#9b9488;--good:#67b98a;--warn:#d9a052;--wx-wood:#47d188;--wx-fire:#f28888;--wx-earth:#e8832c;--wx-metal:#edd997;--wx-water:#55a3e7;
  --tg-bi:#93b7cf;--tg-shi:#8fbb9d;--tg-cai:#d3ae62;--tg-guan:#d98d84;--tg-yin:#b4a4d0;
  --ink3:#a9a193;--shadow:0 1px 2px rgba(0,0,0,.5),0 18px 40px -30px rgba(0,0,0,.9);
  --glow:0 0 0 1px rgba(var(--lu-rgb),.3),0 0 14px rgba(var(--lu-rgb),.16)}
.pp *{box-sizing:border-box}
.pp-grid{display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(4,minmax(150px,auto));gap:0;border:1px solid var(--line);border-radius:16px;overflow:hidden}
.pp-cell{border-right:1px solid var(--line);border-bottom:1px solid var(--line);padding:7px 8px;display:flex;flex-direction:column;position:relative;min-height:150px;
  background:linear-gradient(158deg,color-mix(in srgb,var(--card) 62%,var(--bg)) 0%,var(--bg) 46%,color-mix(in srgb,var(--band) 70%,var(--bg)) 100%);
  transition:background var(--dur) var(--ease),box-shadow var(--dur) var(--ease)}
.pp-cell:hover,.pp-cell:focus-visible{background:var(--card);box-shadow:var(--glow);z-index:1}
/* 命宫：双环选中态（借鉴 wallpaper-engine 色板的「发丝内环 + accent 外环」，比裸描边读得清） */
.pp-soul{box-shadow:inset 0 0 0 2px rgba(var(--red-rgb),.35);background:linear-gradient(180deg,rgba(var(--red-rgb),.05),transparent 60%)}
.pp-soul:hover,.pp-soul:focus-visible{background:var(--card);box-shadow:inset 0 0 0 2px rgba(var(--red-rgb),.4),var(--glow)}
/* 右边框按「视觉列」去，不能按 nth-child：格子用 grid-column 绝对定位，DOM 顺序不等于列序 */
.pp-cell.pp-lastcol{border-right:none}
.pp-cell.pp-lastrow{border-bottom:none}
.pp-center{grid-column:2/4;grid-row:2/4;border-right:1px solid var(--line);border-bottom:1px solid var(--line);padding:16px 18px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;text-align:center;position:relative;
  background:var(--bg)}
.pp-center::before{content:"";position:absolute;inset:12px 16px;border:1px solid var(--hair);border-radius:var(--r-md);pointer-events:none}
.pp-center::after{content:"";position:absolute;inset:13px 17px;border:1px solid var(--line);border-radius:var(--r-md);opacity:.4;pointer-events:none}
.pp-center .ct-t1{font-size:17px;font-weight:700;letter-spacing:.05em;margin-bottom:6px}
.pp-center .ct-t2{font-size:12.5px;color:var(--ink)}
.pp-center .ct-t3{font-size:14px;letter-spacing:.35em;margin:6px 0;font-weight:600}
.pp-center .ct-t4{font-size:12.5px;color:var(--muted)}
/* 盘面字号四级（P1-15）：主星 > 辅曜 > 杂曜神煞 > 年龄长生，一处改全盘生效。
   竖屏段另有一套值覆盖，见「竖屏」块的 .pp-grid。第四级原 9.5px，见 ui-matrix 的量测。 */
.pp-grid{--zw-l1:13px;--zw-l2:11.5px;--zw-l3:10.5px;--zw-l4:10.5px;--zw-l5:12px}
.pp-stars{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:0 6px;font-size:var(--zw-l2);line-height:1.6;min-height:36px}
.pp-st{white-space:nowrap}
.pp-st.main{font-weight:700;font-size:var(--zw-l1);letter-spacing:.04em;text-shadow:0 0 .5px currentColor}
.pp-st.good{color:var(--lu);font-size:var(--zw-l2);font-weight:500}
.pp-st.bad{color:var(--ji);font-size:var(--zw-l2);font-weight:500}
.pp-st.bad::before{content:"·";font-weight:900;margin-right:1px}
.pp-st.aux{color:var(--muted);font-size:var(--zw-l2)}
.pp-st.minor{color:var(--faint);font-size:var(--zw-l3)}
.pp-m{display:inline-block;font-style:normal;font-size:12px;line-height:1;padding:0 2px;border-radius:2px;color:var(--on-accent);margin-left:1px;vertical-align:1px}
.pp-m.lu{background:var(--lu)}.pp-m.quan{background:var(--quan)}.pp-m.ke{background:var(--ke)}.pp-m.ji{background:var(--ji)}
/* 紫微主星分布速览（使用者反馈「加可视化图形」）：4×4 缩略宫图，只标主星、四化点与命/身，
   一眼看「哪些宫有主星、谁是空宫、四化落在哪」；完整信息仍在下方大宫格，速览不替代它。 */
.zw-map{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:3px;margin:2px 0 12px}
.zw-mc{border:1px solid var(--hair);border-radius:5px;padding:4px 6px;min-height:44px;background:var(--band);position:relative;font-size:11px;line-height:1.5}
.zw-mc>b{font-size:10px;color:var(--muted);font-weight:500;display:block}
.zw-mc>b i{font-style:normal;margin-left:4px;color:var(--ink2)}
.zw-mc .zw-ms{color:var(--ink);font-weight:600;font-size:11.5px;letter-spacing:.02em}
.zw-mc .zw-ms em{font-style:normal;font-size:9.5px;margin-left:1px}
.zw-mc .zw-ms em.lu{color:var(--quan)}.zw-mc .zw-ms em.quan{color:var(--quan)}
.zw-mc .zw-ms em.ke{color:var(--ke)}.zw-mc .zw-ms em.ji{color:var(--ji)}
.zw-mc .zw-ms u{text-decoration:none;font-size:9px;color:var(--muted);margin-left:2px}
.zw-mc .zw-ms u.fall{color:var(--ji)}
.zw-mc.empty{background:transparent;border-style:dashed}
.zw-mc.empty .zw-ms{color:var(--muted);font-weight:400}
.zw-mc.soul{border-color:var(--red);box-shadow:inset 0 0 0 1px var(--red)}
.zw-mc.body{border-color:var(--ke)}
.zw-mc .zw-tag{position:absolute;top:3px;right:4px;font-size:9px;padding:0 4px;border-radius:3px;background:var(--red);color:var(--on-accent)}
.zw-mc .zw-tag.b{background:var(--ke);left:auto;right:auto;position:static;margin-left:4px}
.zw-map-center{grid-area:2/2/4/4;display:flex;align-items:center;justify-content:center;color:var(--muted);font-size:11px;letter-spacing:.3em;border:1px dashed var(--hair);border-radius:5px}
@media (max-width:640px){.zw-mc{padding:3px 4px;min-height:40px}.zw-mc .zw-ms{font-size:10.5px}}
/* 大限/流年四化：只留色框不填充，与生年四化的实心块区分 */
.pp-m.view{background:transparent;box-shadow:inset 0 0 0 1px currentColor}
.pp-m.view.lu{color:var(--lu)}.pp-m.view.quan{color:var(--quan)}.pp-m.view.ke{color:var(--ke)}.pp-m.view.ji{color:var(--ji)}
/* 自化：宫干化回本宫。0.64.0 起不再用徽章，改在星名后画彩色小箭头（见 .pp-zha），
   与生年实心块、大限/流年空心框分成三层——所以这里不再保留 .pp-m.self 样式 */
/* 庙旺得利平不陷：星名后的等级小字。刻意压低视觉权重（灰为主、陷才微红），
   避免与四化的实心彩色方块抢层次 */
.pp-b{font-style:normal;font-size:10px;margin-left:3px;padding:0 3px;border-radius:999px;color:var(--muted);letter-spacing:0;opacity:.92;background:var(--band)}
.pp-b.good{color:var(--br-good)}
.pp-b.bad{color:var(--br-bad)}
.pp-b.good{color:var(--br-good)}
.pp-b.mid{color:var(--muted)}
.pp-b.bad{color:var(--br-bad)}
.pp-ages{margin-top:2px;font-size:var(--zw-l4);color:var(--faint);letter-spacing:.02em}
.pp-foot{margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end;gap:4px;font-size:var(--zw-l4);color:var(--muted)}
.pp-foot .ft-l{display:flex;flex-direction:column;gap:0;line-height:1.5}
.pp-foot .ft-l .ft-dx{color:var(--ink)}
.pp-foot .ft-r{display:flex;flex-direction:column;align-items:flex-end;gap:0;line-height:1.5}
.pp-foot .ft-pn{color:var(--red);font-size:14px;font-weight:700}
.pp-soul{box-shadow:inset 0 0 0 2px rgba(var(--red-rgb),.35)}
/* 注意：身宫格用 .pp-shen，不能叫 .pp-body —— .pp-body 是视图容器的类（display:none），
   两者同名会让身宫那一格整格消失（0.9.0 之前一直如此，12 宫少 1 宫）。
   下面这条 .pp-body 的「身」角标是从那次改名里漏下来的残骸：
   .pp-body 是 static 定位的整块视图容器，::after 却是 absolute，
   结果每次排盘都会在文档左上角飘出一个孤立的灰色「身」方块。已删除。 */
.pp-shen::after{content:"身";position:absolute;top:4px;left:4px;font-size:12px;color:var(--on-accent);background:var(--muted);padding:0 3px;border-radius:2px;z-index:1}
/* 来因宫角标：右上角「因」，与身宫左上角对称；开关 ppm-d-laiyin 控显隐（默认勾） */
.pp-laiyin::after{content:"因";position:absolute;top:4px;right:4px;font-size:12px;color:var(--on-accent);background:var(--ji);padding:0 3px;border-radius:2px;z-index:1}
#ppm-d-laiyin:not(:checked)~.pp-body .pp-laiyin::after{display:none}
.pp-legend{display:flex;gap:10px;align-items:center;justify-content:center;font-size:12px;color:var(--muted);margin-top:6px}
.pp-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;font-family:system-ui,sans-serif}
.pp-chip{font-size:12.5px;padding:3px 9px;border:1px solid var(--line);color:var(--muted);background:var(--bg)}
.pp-chip.ok{color:var(--lu);border-color:var(--lu)}
.pp-chip.warn{color:var(--quan);border-color:var(--quan)}
.pp-chip.broken{color:var(--quan);border-color:var(--quan);border-style:dashed}
.pp-chip.neu{color:var(--muted);border-style:dashed}
.pp-sec{margin-top:10px}
/* 流月/流日/流时：一层层往外推的三级时间盘。
   P1-18：默认整块不出现，勾哪个时间层出哪个——本命盘不需要月日时三行挡在下面。 */
.pp-flow{margin-top:9px;border:1px solid var(--line);background:var(--card);font-family:system-ui,sans-serif;display:none}
#ppm-t-month:checked~.pp-flow,#ppm-t-day:checked~.pp-flow,#ppm-t-hour:checked~.pp-flow{display:block}
.pp-flow .flow-row[data-t]{display:none}
#ppm-t-month:checked~.pp-flow .flow-row[data-t="month"],
#ppm-t-day:checked~.pp-flow .flow-row[data-t="day"],
#ppm-t-hour:checked~.pp-flow .flow-row[data-t="hour"]{display:grid}
.pp-flow .flow-row{display:grid;grid-template-columns:66px auto minmax(0,1fr);gap:0 10px;align-items:baseline;padding:6px 11px;border-top:1px solid var(--line);font-size:12.5px;line-height:1.6}
.pp-flow .flow-row:first-child{border-top:none;background:var(--band);font-size:12px;color:var(--muted)}
.pp-flow .flow-row b{color:var(--red);font-weight:600;letter-spacing:.04em;white-space:nowrap}
.pp-flow .flow-row .flow-p{color:var(--ink)}
.pp-flow .flow-row .flow-p .flow-k{white-space:nowrap}
.pp-flow .flow-row .flow-m{color:var(--muted);min-width:0}
.pp-flow .flow-row .flow-m i{font-style:normal;margin-right:6px;white-space:nowrap}
.pp-flow .flow-row .flow-m i em{font-style:normal;color:var(--faint);margin-left:2px}
.pp-flow .flow-row .flow-m i.flow-dim{color:var(--faint)}
.pp-flow .flow-row .flow-p em.flow-same{font-style:normal;color:var(--faint);font-size:11.5px;margin-left:5px}
.pp-sec-h{font-size:12.5px;letter-spacing:.08em;color:var(--label);font-weight:700;margin-bottom:2px}
.pp-tl{font-size:12.5px;color:var(--muted);line-height:1.75}
/* 四柱表：按命书版式排 —— 左侧一列窄行名，年/月/日/时四柱固定并排在右，
   不打竖线、只用极淡横线分隔。四柱必须始终并排：2×2 折行后就没法一眼横扫四柱对照了。 */
.pp-bz{width:100%;max-width:860px;margin:0 auto;border-collapse:collapse;font-size:13px;font-family:system-ui,sans-serif;table-layout:fixed}
.pp-bz th,.pp-bz td{padding:5px 2px;text-align:center;vertical-align:middle;border:none}
.pp-bz th{border-bottom:1px solid var(--line);color:var(--muted);font-weight:600;font-size:12.5px;letter-spacing:.06em}
.pp-bz th.bz-hdr-day{color:var(--red)}
.pp-bz tr+tr td{border-top:1px solid var(--hair)}
.pp-bz th:first-child,.pp-bz td.bz-lbl{width:46px}
.pp-bz td.bz-lbl{text-align:left;padding-left:3px;color:var(--muted);font-size:11.5px;line-height:1.4;white-space:nowrap}
.pp-bz .bz-big{font-size:26px;font-weight:600;line-height:1.2}
.pp-bz .bz-cg{display:block;font-style:normal;font-size:11.5px;line-height:1.55}
.pp-bz td.bz-wxs{text-align:center;font-size:12px;line-height:1.9}
.pp-bz td.bz-wxs i{display:inline-block;font-style:normal;margin:0 9px;white-space:nowrap}
.pp-bz td.bz-wxs i b{font-weight:600}
.pp-bz td.bz-wxs i em{font-style:normal;margin-left:1px;font-size:11px;color:var(--muted)}
/* 十神按五类分组着色（比劫/食伤/财/官杀/印），低饱和，不抢干支五行的主色 */
.tg-bi{color:var(--tg-bi)}.tg-shi{color:var(--tg-shi)}.tg-cai{color:var(--tg-cai)}.tg-guan{color:var(--tg-guan)}.tg-yin{color:var(--tg-yin)}
/* 五行专用色板（与语义色 --lu/--quan/--ke 解耦）：此前木借 --lu、土借 --quan、水借 --ke，木水都是低饱和暗色、
   金土在暗色下几乎同色（CIE76 ΔE 6）。现木偏翠绿、火正红、土深褐、金橄榄金、水靛蓝（暗色下方为同色相提亮）；
   变量取色见上方主题块，任意两色 ΔE ≥36，各色在对应底上对比度 ≥4.5:1。 */
.wx-wood{color:var(--wx-wood)}.wx-fire{color:var(--wx-fire)}.wx-earth{color:var(--wx-earth)}.wx-metal{color:var(--wx-metal)}.wx-water{color:var(--wx-water)}
.bz-zhuri{color:var(--red);font-weight:700}
/* 五行分量图（使用者反馈「加可视化图形」）：五根横向条，长度按各自分量相对最大值归一，
   右端标数值与百分比， weakest 的那根一眼看出。条色直接吃 --wx-*，与干支用同一套色板；
   分量只作分布展示，不作吉凶判据——口径文案照旧写在原处，图形不替代它。 */
.wx-bars{display:grid;gap:5px;margin:2px 0 4px}
.wx-bar-row{display:grid;grid-template-columns:minmax(30px,max-content) 1fr 86px;align-items:center;gap:9px}
.wx-bar-name{font-size:13px;font-weight:700;display:flex;align-items:center;gap:3px;white-space:nowrap}
.wx-bar-name svg{width:12px;height:12px}
.wx-bar-track{height:12px;border-radius:3px;background:color-mix(in srgb,var(--ink) 7%,transparent);overflow:hidden}
.wx-bar-fill{height:100%;border-radius:3px;min-width:2px}
.wx-bar-num{font-size:11.5px;color:var(--ink2);font-variant-numeric:tabular-nums;text-align:right;white-space:nowrap}
.wx-bar-num em{font-style:normal;color:var(--muted);margin-left:5px}
.wx-bar-row.zero .wx-bar-num{color:var(--muted)}
/* 喜用/所忌徽标：直接读 frame.yongshen 的五行清单，标在对应行名后面——
   哪一行是「要补的」、哪一行是「要避的」，跟条形长短对照着看 */
.wx-tag{font-style:normal;font-size:9.5px;padding:0 4px;border-radius:3px;margin-left:2px;font-weight:500}
.wx-tag.fav{color:var(--lu);border:1px solid var(--lu)}
.wx-tag.avo{color:var(--ji);border:1px solid var(--ji)}
@media (max-width:640px){.wx-bar-row{grid-template-columns:26px 1fr 74px;gap:7px}.wx-bar-num{font-size:10.5px}}
.pp-rel{margin-top:10px;font-size:13px;line-height:1.9}
.pp-rel b{color:var(--muted);font-weight:400;margin-right:10px}
.pp-str{margin-top:10px;font-size:13px;line-height:1.8}
.pp-str b{color:var(--red);font-size:15px;margin:0 4px}
.pp-drel{font-style:normal;color:var(--red);font-size:12px}
/* 八大地支结构：与日主强弱并列的第二套口径，用中性色，不与主结论抢色 */
.pp-struct{margin-top:6px;font-size:12.5px;line-height:1.75;color:var(--ink2)}
.pp-struct .pp-st-code{font-weight:700;letter-spacing:.06em;color:var(--ink);margin-right:6px}
.pp-struct .pp-st-odd{color:var(--quan)}
.pp-anhe{margin-top:6px;font-size:12.5px;line-height:1.75;color:var(--ink2)}
.pp-anhe b{color:var(--muted);font-weight:400;margin-right:8px}
.pp-dim{color:var(--muted)}
/* 岁运提示下的原文：比正文再轻一档，只做出处，不抢结论 */
.pp-sy-src{margin-top:6px;font-size:11.5px;line-height:1.55}
.pp-r{display:none}
.pp-modes{display:flex;align-items:center;border-bottom:1px solid var(--line);font-family:system-ui,sans-serif}
/* min-height:44px —— 视图切换是本盘唯一的主要控件，触摸目标必须够。
   原先 6px 上下内边距只有 31px 高，手机上是实打实的误触来源 */
.pp-modes label{min-height:44px;display:inline-flex;align-items:center;padding:3px 20px;font-size:12.5px;color:var(--muted);cursor:pointer;border-right:1px solid var(--line);user-select:none}
.pp-modes label:hover{background:var(--hover2)}
/* 提示条是「宫位可点」的唯一说明，--faint 在浅色下只有 2.3:1，换 --muted 才读得清 */
.pp-soon{margin-left:auto;padding-right:10px;font-size:12px;color:var(--muted)}
.pp-body{display:none}
/* 盘口口径条（P1-16）：学派名由 radio 驱动，层与年份在渲染时写死 */
.pp-cal{display:flex;align-items:center;gap:5px;font-size:11px;color:var(--muted);padding:2px 2px 4px;line-height:1.5;flex-wrap:wrap}
.pp-cal b{font-weight:600;color:var(--ink2)}
.pp-cal .cal-sep{color:var(--faint)}
.pp-cal .cal-sc::after{content:"四化派"}
#ppm-sc-feixing:checked~.pp-body .pp-cal .cal-sc::after{content:"飞星派"}
#ppm-sc-sanhe:checked~.pp-body .pp-cal .cal-sc::after{content:"三合派"}
/* 切学派时盘面淡入一次：换了视角要有个着落，不然像点了没反应 */
#ppm-sc-feixing:checked~.pp-body .pp-grid,
#ppm-sc-sanhe:checked~.pp-body .pp-grid{animation:ppSchoolIn .3s ease-out}
@keyframes ppSchoolIn{from{opacity:.55}to{opacity:1}}
#ppm-ben:checked~.pp-body.ben,#ppm-da:checked~.pp-body.da,#ppm-ln:checked~.pp-body.ln{display:block}
#ppm-ben:checked~.pp-modes label[for="ppm-ben"],#ppm-da:checked~.pp-modes label[for="ppm-da"],#ppm-ln:checked~.pp-modes label[for="ppm-ln"]{background:var(--red);color:var(--on-accent)}
/* 时间层 chips（P1-18）：勾上才亮，与上面三个互斥视图不是一回事 */
.pp-time{border-top:none}
.pp-time label{min-height:32px;padding:2px 13px;font-size:12px;color:var(--muted)}
#ppm-t-month:checked~.pp-time label[for="ppm-t-month"],
#ppm-t-day:checked~.pp-time label[for="ppm-t-day"],
#ppm-t-hour:checked~.pp-time label[for="ppm-t-hour"]{background:var(--lu);color:var(--on-accent)}
.pp-tri{background:var(--tri)}
.pp-soul{background:var(--soul)}
/* 三视图切换（三视图：飞星/三合/四化）——真分派，不是同一张盘的显隐开关：
   四化派（默认）：生年四化实心 + 大限/流年空心 + 自化 + 飞星链 chips；
   飞星派：每宫格内显示「宫干四化飞出」逐条（禄→某宫…），图例藏大限/流年四化；
   三合派：只看星曜庙旺与宫位结构，所有四化徽章（含生年）、自化、飞星链全部藏起。 */
.pp-schools{border-top:none}
.pp-schools label{min-height:38px;padding:2px 16px;font-size:12px}
#ppm-sc-sihe:checked~.pp-schools label[for="ppm-sc-sihe"],
#ppm-sc-feixing:checked~.pp-schools label[for="ppm-sc-feixing"],
#ppm-sc-sanhe:checked~.pp-schools label[for="ppm-sc-sanhe"]{background:var(--lu);color:var(--on-accent)}
/* 飞星派专属：宫内宫干四化行，只在飞星模式展开 */
.pp-fx{display:none;margin-top:3px;font-size:10.5px;line-height:1.55;color:var(--muted);border-top:1px dashed var(--hair);padding-top:2px}
.pp-fx i{font-style:normal;white-space:nowrap;margin-right:4px}
.pp-fx i em{font-style:normal;color:var(--faint)}
#ppm-sc-feixing:checked~.pp-body .pp-fx{display:block}
/* 运曜/流曜行：默认隐藏，勾选「显示运曜和流曜」才显示（限流盘显示组，纯增强） */
.pp-hs{display:none;margin-top:3px;font-size:10.5px;line-height:1.55;color:var(--muted);border-top:1px dashed var(--hair);padding-top:2px}
.pp-hs i{font-style:normal;white-space:nowrap;margin-right:4px}
.pp-hs i em{font-style:normal;color:var(--faint)}
#ppm-d-hs:checked~.pp-body .pp-hs{display:block}
/* 日干四化：宫格下方一行小字（禄权科忌四颗化星落宫），默认隐藏，勾 ppm-d-rigan 才显示 */
.pp-rigan{display:none;margin-top:6px;padding:5px 11px;border:1px solid var(--line);background:var(--band);font-size:12px;line-height:1.7;color:var(--muted)}
.pp-rigan b{color:var(--ink);font-weight:600;margin-right:8px}
.pp-rigan i{font-style:normal;margin-right:10px;white-space:nowrap}
.pp-rigan i em{font-style:normal}
.pp-rigan i .rl{color:var(--lu)}.pp-rigan i .rq{color:var(--quan)}.pp-rigan i .rk{color:var(--ke)}.pp-rigan i .rj{color:var(--ji)}
#ppm-d-rigan:checked~.pp-rigan{display:block}
#ppm-sc-feixing:checked~.pp-body .pp-m.view,
#ppm-sc-feixing:checked~.pp-body .pp-viewhua{display:none}
/* 三合派：四化信息整体退场（生年/自化/大限流年/图例/飞星链 chips/自化箭头） */
#ppm-sc-sanhe:checked~.pp-body .pp-m,
#ppm-sc-sanhe:checked~.pp-body .pp-zha,
#ppm-sc-sanhe:checked~.pp-body .pp-viewhua,
#ppm-sc-sanhe:checked~.pp-flywrap{display:none}
/* 自化箭头：自化是「宫干化回本宫」，箭头画在星名左边、箭头尖顶住星名，
   由左向右弧着落回这颗星——读成「这笔化飞出去又落回自己」。
   为什么必须放星名左边：放右边箭头就朝外，视觉上成了「从本宫飞出去」，意思正好反了。
   为什么 inline 在星名旁而不是绝对定位：宫格左侧会被满星曜的宫撞上（实测压住「紫微 庙」）。 */
.pp-zha{display:inline-block;margin-right:3px;vertical-align:-1px;line-height:0;cursor:help}
.pp-zha .z-a{width:19px;height:8px;display:block;overflow:visible}
.pp-zha .z-shaft{fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round}
.pp-zha .z-head{fill:currentColor;stroke:none}
.pp-zha.lu{color:var(--lu)}.pp-zha.quan{color:var(--quan)}
.pp-zha.ke{color:var(--ke)}.pp-zha.ji{color:var(--ji)}
#ppm-sc-sihe:checked~.pp-flywrap{display:block}
#ppm-sc-feixing:checked~.pp-flywrap{display:block}
/* 自化图例行：箭头颜色跟四化色走 */
.pp-zhlegend{display:flex;gap:10px;align-items:center;justify-content:center;font-size:12px;color:var(--muted);margin-top:4px}
.pp-zhlegend i{font-style:normal;font-weight:600}
.pp-zhlegend .z-lu{color:var(--lu)}.pp-zhlegend .z-quan{color:var(--quan)}
.pp-zhlegend .z-ke{color:var(--ke)}.pp-zhlegend .z-ji{color:var(--ji)}
/* 纸纹：feTurbulence 纤维噪点叠加在盘面底色上，浅色偏灰纤维、暗色同用（低透明度不抢字） */
.pp-paper{position:relative}
.pp::before{content:"";position:absolute;inset:0;pointer-events:none;z-index:0;opacity:.5;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='p'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='2' seed='7'/%3E%3CfeColorMatrix values='0 0 0 0 0.32 0 0 0 0 0.29 0 0 0 0 0.24 0 0 0 0.10 0'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23p)'/%3E%3C/svg%3E")}
.pp>*{position:relative;z-index:1}
.pp-borrow{font-size:9.5px;color:var(--muted);margin-top:1px;letter-spacing:.02em}

/* —— 宫位点击展开详情 + 三方四正联动 ——
   宫格信息密度太高（尤其竖屏 10px），宫内必然有挤掉的东西。
   点开后把该宫的完整星曜、四化、十二神、三方四正摊平看。 */
.pp-cell{cursor:pointer;transition:background .14s ease,box-shadow .14s ease;outline:none}
.pp-cell:hover{background:var(--hover)}
/* 键盘可达：宫格是 div+tabindex，焦点必须看得见（原先把 outline 关了却没补替代） */
.pp-cell:focus-visible{box-shadow:inset 0 0 0 2px var(--red)}
.pp-cell.pp-sel{background:var(--sel);box-shadow:inset 0 0 0 2px rgba(var(--red-rgb),.55)}
/* 三方四正虚线：ink 色细虚线，端点宫由 pp-sel/pp-link 底色呼应 */
.pp-sf{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2}
.pp-sf line{stroke:var(--ink);stroke-width:1.2px;stroke-dasharray:3 2.4;opacity:.38;vector-effect:non-scaling-stroke}
.pp-sf circle{fill:var(--ink);opacity:.45}
/* 选中宫的财帛/官禄/迁移三宫：能一眼看出命宫牵着哪几宫 */
.pp-cell.pp-link{background:var(--link);box-shadow:inset 0 0 0 1.5px rgba(var(--red-rgb),.3)}
.pp-detail{display:none;border-top:1px solid var(--line);background:var(--card);padding:11px 14px 13px;font-family:system-ui,sans-serif}
.pp-detail.open{display:block}
.pp-detail .dt-dh{display:flex;align-items:center;flex-wrap:wrap;gap:4px 10px;padding-bottom:6px;margin-bottom:7px;border-bottom:1px dashed var(--line)}
.pp-detail .dt-dh b{font-size:15.5px;color:var(--red);letter-spacing:.04em}
.pp-detail .dt-dh span{font-size:12.5px;color:var(--muted)}
.pp-detail .dt-dh .dt-x{margin-left:auto;font-size:12.5px;color:var(--muted);border:none;background:none;text-decoration:underline;text-decoration-style:dotted;text-underline-offset:3px;min-height:44px;min-width:48px;display:inline-flex;align-items:center;justify-content:center;padding:0 10px;cursor:pointer;user-select:none}
.pp-detail .dt-dh .dt-x:hover{color:var(--red)}
/* 用 grid 而不是 flex：flex 下长值会把整块挤到下一行，标签与内容错行 */
.pp-detail .dt-dr{font-size:13px;line-height:1.85;display:grid;grid-template-columns:62px minmax(0,1fr);align-items:baseline;gap:0 8px}
.pp-detail .dt-dr .dt-k{color:var(--label);font-size:12px;letter-spacing:.06em}
.pp-detail .dt-dr .dt-v{min-width:0}
.pp-detail .dt-st{white-space:nowrap;margin-right:7px;display:inline-block}
.pp-detail .dt-st.main{font-weight:700}
.pp-detail .dt-st.good{color:var(--lu)}
.pp-detail .dt-st.bad{color:var(--ji)}
.pp-detail .dt-st.aux{color:var(--muted)}
.pp-detail .dt-st.minor{color:var(--faint);font-size:11.5px}
.pp-detail .dt-st .dt-br{font-style:normal;font-size:11.5px;color:var(--muted);margin-left:3px}
.pp-detail .dt-st .dt-br.good{color:var(--br-good)}
.pp-detail .dt-st .dt-br.bad{color:var(--br-bad)}
.pp-detail .dt-tri{color:var(--muted)}
.pp-detail .dt-tri b{color:var(--ink);font-weight:600;margin-left:4px}
.pp-detail .dt-tri em{font-style:normal;color:var(--muted);font-size:12px;margin-left:5px}
.pp-detail .dt-tri em::before{content:"·";margin-right:3px}
.pp-detail .dt-empty{color:var(--faint);font-size:12.5px}
.pp-detail .dt-self{margin-right:10px;white-space:nowrap}
.pp-detail .hint{color:var(--faint);font-size:11.5px;margin-top:6px}
.pp-ss{display:flex;flex-wrap:wrap;gap:0 7px;font-size:12.5px;line-height:1.6}
.pp-bz .pp-ss{flex-direction:column;align-items:center;gap:0;font-size:11.5px;line-height:1.5}
.pp-ss .ss-s{white-space:nowrap;cursor:help}
.pp-ss .ss-s.good{color:var(--lu)}
.pp-ss .ss-s.bad{color:var(--ji)}
.pp-ss .ss-s.neutral{color:var(--quan)}
.pp-ssx{margin-top:10px;font-family:system-ui,sans-serif}
/* 杂曜全表：诀文整段默认折起来，点开才摊——一行一条，行高比正文松一点好对着盘看 */
.pp-zy{margin-top:6px;font-family:system-ui,sans-serif}
.pp-zy summary{font-size:12px;color:var(--label);cursor:pointer;list-style:none}
.pp-zy summary::-webkit-details-marker{display:none}
.pp-zy summary::before{content:'＋ ';color:var(--muted)}
.pp-zy[open] summary::before{content:'－ '}
.pp-zy-v{font-size:12px;line-height:1.85;color:var(--muted);margin-top:5px;padding-left:9px;border-left:2px solid var(--hair)}
.pp-zy-s{font-size:11.5px;line-height:1.7;color:var(--faint);margin-top:5px}
.pp-ssx .ssx-h{display:flex;align-items:baseline;gap:8px;font-size:12.5px;color:var(--muted);border-top:1px solid var(--line);padding-top:8px;margin-top:10px}
.pp-ssx .ssx-h b{color:var(--red);font-size:14px;font-weight:600}
.pp-ssg{display:flex;gap:8px;align-items:baseline;margin-top:5px;font-size:12.5px;line-height:1.7}
.pp-ssg .ssg-gt{flex:0 0 40px;color:var(--muted);font-size:12px;letter-spacing:.08em}
.pp-ssg .ssg-gi{display:flex;flex-wrap:wrap;gap:3px 6px}
.pp-ssi{white-space:nowrap;border:1px solid var(--line);padding:0 5px;cursor:help}
.pp-ssi.good{color:var(--lu);border-color:rgba(var(--lu-rgb),.35)}
.pp-ssi.bad{color:var(--ji);border-color:rgba(var(--red-rgb),.3)}
.pp-ssi.neutral{color:var(--quan);border-color:rgba(var(--quan-rgb),.3)}
.pp-ssi em{font-style:normal;font-size:12px;color:var(--muted);margin-left:2px}

/* —— 爻线：真线，阳为整条、阴为断开、动爻描红 —— */
/* 爻线改用内联 SVG：缩放不糊、阴爻两段的间隙按画布等比给出（原先靠 flex gap 百分比，
   字宽一变间隙就飘）。preserveAspectRatio:none 让宽高各自受 CSS 控制，
   圆角在窄屏被横向压扁的幅度只有半像素，肉眼不可见。 */
.mp-hex{display:block;width:104px;height:12px;flex:0 0 auto;color:var(--ink);overflow:visible}
.mp-hex.hex-on{color:var(--red)}
.mp-hex.dim{color:var(--dimline)}
.mp-hex.sm{width:74px;height:9px}
.mp-hex.md{width:88px;height:10px}
/* 动爻标记：老阳 ○ / 老阴 ×，与爻线同格右侧。非动爻留空位，保证六列对齐不抖 */
.mp-hy-ln{display:flex;align-items:center;gap:4px;min-width:0}
.mp-hy-mv{flex:0 0 10px;font-style:normal;font-size:11px;line-height:1;color:var(--red);text-align:center}
/* 五行符号：12×12 描边图标，取 currentColor，跟着 --wx-* 自动上色 */
.mp-wxi{display:inline-block;width:12px;height:12px;vertical-align:-2px;margin-right:3px;flex:0 0 auto}
/* 八卦小象：14×10 三爻，用于上下卦标题 */
.mp-trig{display:inline-block;width:14px;height:10px;vertical-align:-1px;margin-right:4px;color:currentColor}

/* —— 六爻：卦纸卡 + 起卦条 + 盘面标签栏 ——
   沿用结论卡的语言：圆角 16、左侧色轨、淡渐变底与轻投影；本卦朱红轨、变卦靛蓝轨。
   标签从原来一框一框的方片改成圆角药丸，并按类别分排，扫一眼知道在看哪一类。 */
.mp-ly{padding:16px 16px 14px}
.mp-ly-head{display:flex;align-items:center;gap:8px 12px;flex-wrap:wrap;margin:0 0 14px}
.mp-ly-cast{display:flex;align-items:center;gap:6px;flex-wrap:wrap;min-width:0}
.mp-ly-lab{font-family:var(--sans);font-size:11px;letter-spacing:.16em;color:var(--label);font-weight:600}
.mp-ly-hint{font-family:var(--sans);font-size:11px;color:var(--faint);letter-spacing:.04em}
.mp-ly-toks{display:inline-flex;gap:4px;flex-wrap:wrap}
.mp-ly-tok{display:inline-flex;align-items:center;gap:3px;font-family:var(--sans);font-size:11.5px;line-height:1.3;padding:3px 9px;border-radius:999px;border:1px solid var(--hair);background:var(--card);color:var(--muted);white-space:nowrap}
.mp-ly-tok i{font-style:normal;color:var(--red);font-weight:700;font-size:11px}
.mp-ly-tok.is-mv{border-color:color-mix(in srgb,var(--red) 34%,var(--line));background:color-mix(in srgb,var(--red) 6%,var(--card));color:var(--ink2)}
.mp-ly-day{display:inline-flex;align-items:baseline;gap:6px;margin-left:auto;padding:3px 10px 3px 9px;border:1px solid color-mix(in srgb,var(--red) 36%,var(--line));border-radius:9px;background:color-mix(in srgb,var(--red) 5%,var(--card))}
.mp-ly-day i{font-style:normal;font-family:var(--sans);font-size:10.5px;letter-spacing:.12em;color:var(--label)}
.mp-ly-day b{font-family:var(--kai);font-size:16px;font-weight:400;letter-spacing:.08em;color:var(--red);line-height:1.2}
.mp-hy-wrap{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:14px;align-items:start}
.mp-hy-box{position:relative;border:1px solid color-mix(in srgb,var(--line) 72%,transparent);border-radius:16px;min-width:0;padding:14px 16px 15px;
  background:linear-gradient(158deg,var(--card) 0%,var(--card) 55%,color-mix(in srgb,var(--gold) 5%,var(--card)) 100%);
  box-shadow:0 1px 2px color-mix(in srgb,var(--ink) 6%,transparent),0 20px 34px -30px color-mix(in srgb,var(--ink) 40%,transparent)}
.mp-hy-box::before{content:"";position:absolute;left:0;top:14px;bottom:14px;width:3px;border-radius:0 3px 3px 0;
  background:linear-gradient(180deg,var(--red),color-mix(in srgb,var(--gold) 55%,transparent))}
.mp-hy-box.is-bian::before{background:linear-gradient(180deg,var(--ke),color-mix(in srgb,var(--ke) 35%,transparent))}
.mp-hy-box.is-quiet::before{background:linear-gradient(180deg,var(--dimline),color-mix(in srgb,var(--dimline) 30%,transparent))}
.mp-hy-h{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px;font-family:var(--sans)}
.mp-ly-kind{font-size:11px;letter-spacing:.14em;padding:2px 8px;border-radius:999px;border:1px solid color-mix(in srgb,var(--red) 30%,var(--line));color:var(--red);background:color-mix(in srgb,var(--red) 5%,transparent);font-weight:600;line-height:1.5}
.is-bian .mp-ly-kind{border-color:color-mix(in srgb,var(--ke) 34%,var(--line));color:var(--ke);background:color-mix(in srgb,var(--ke) 6%,transparent)}
.is-quiet .mp-ly-kind{border-color:var(--line);color:var(--label);background:var(--band)}
.mp-hy-h b{font-family:var(--kai);font-weight:400;color:var(--red);font-size:22px;letter-spacing:.06em;line-height:1.2}
.is-bian .mp-hy-h b{color:var(--ke)}
.is-quiet .mp-hy-h b{color:var(--ink2);font-size:19px}
.mp-ly-gsub{color:var(--label);font-size:12px;letter-spacing:.04em}
.mp-ly-quiet{margin-top:2px;font-family:var(--sans);font-size:12.5px;line-height:1.85;color:var(--muted)}
.mp-hy{display:flex;flex-direction:column;gap:2px}
.mp-hy-row{display:grid;grid-template-columns:18px 30px minmax(56px,1fr) 52px 46px 36px;gap:6px;align-items:center;font-size:13px;font-family:var(--sans);padding:3px 4px 3px 2px;border-radius:8px}
.mp-hy-row.is-mv{background:color-mix(in srgb,var(--red) 6%,transparent)}
.mp-hy-sy{display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;border-radius:50%;font-size:10.5px;font-weight:700;line-height:1;font-family:var(--sans);letter-spacing:0}
.mp-hy-sy.is-shi{color:var(--on-accent);background:var(--red)}
.mp-hy-sy.is-ying{color:var(--ke);border:1px solid color-mix(in srgb,var(--ke) 42%,transparent);background:color-mix(in srgb,var(--ke) 8%,transparent)}
.mp-hy-nm{color:var(--muted);font-size:11.5px;letter-spacing:.04em}
.mp-hy-gz{letter-spacing:.04em;font-weight:600;font-variant-numeric:tabular-nums}
.mp-hy-lq{color:var(--ink2)}
.mp-hy-ls{color:var(--muted);font-size:12px}
.mp-hy-dn{color:var(--red);font-size:12px;font-family:var(--sans)}
.mp-hy-void{color:var(--faint)}
.mp-hy-ln .mp-hex{width:100%;max-width:124px;min-width:0}
.mp-hy-row.hy-plain{grid-template-columns:30px minmax(0,1fr);gap:8px;padding:2px 0;border-radius:0}
.mp-hy-row.hy-plain.is-mv{background:none}
/* 梅花主卦内的上下卦爻线：拉满一列，看得清爻位 */
.mp-trib .mp-hy-row.hy-plain{grid-template-columns:30px minmax(0,1fr);gap:8px}
.mp-trib .mp-hex{width:100%;max-width:none;min-width:0;height:12px;flex:1 1 auto}
/* 盘面标签栏：每排一个类别签，文字用圆角药丸 */
.mp-ly-tags{margin-top:14px;padding:2px 14px;border:1px solid var(--hair);border-radius:14px;background:color-mix(in srgb,var(--card) 74%,var(--band))}
.mp-ly-row{display:grid;grid-template-columns:42px minmax(0,1fr);gap:10px;align-items:start;padding:8px 0;border-top:1px solid var(--hair)}
.mp-ly-row:first-child{border-top:none}
.mp-ly-k{font-family:var(--sans);font-size:11.5px;letter-spacing:.08em;color:var(--label);line-height:2.1;white-space:nowrap}
.mp-ly-row .pp-chips{margin-top:0;gap:6px}
.mp-ly .pp-chip{font-size:12px;padding:2px 10px;border-radius:999px;border:1px solid var(--hair);background:var(--card);color:var(--ink2);line-height:1.65}
.mp-ly .pp-chip.ok{color:var(--lu);border-color:color-mix(in srgb,var(--lu) 34%,var(--hair));background:color-mix(in srgb,var(--lu) 8%,var(--card))}
.mp-ly .pp-chip.warn{color:var(--quan);border-color:color-mix(in srgb,var(--quan) 34%,var(--hair));background:color-mix(in srgb,var(--quan) 8%,var(--card))}
.mp-mh-mini{display:flex;flex-direction:column;gap:4px;width:100%;margin-top:2px}

/* —— 梅花：主卦 + 四图象限式排布 ——
   主卦占左侧两行，互/变/错/综四张小卡分居右侧；窄容器下自动改为主卦通栏、四张并排或两列。 */
.mp-mh{padding:16px}
.mp-mh-head{font-size:13px;color:var(--muted);margin-bottom:12px}
.mp-mh-main{display:grid;grid-template-columns:minmax(250px,1.35fr) repeat(2,minmax(0,1fr));gap:12px;align-items:stretch}
.mp-hexbox{position:relative;border:1px solid color-mix(in srgb,var(--line) 72%,transparent);border-radius:16px;padding:13px 15px 14px;min-width:0;
  background:linear-gradient(160deg,var(--card) 0%,var(--card) 55%,color-mix(in srgb,var(--gold) 5%,var(--card)) 100%);
  box-shadow:0 1px 2px color-mix(in srgb,var(--ink) 6%,transparent),0 18px 32px -30px color-mix(in srgb,var(--ink) 38%,transparent);
  transition:transform var(--dur) var(--ease),box-shadow var(--dur) var(--ease)}
.mp-hexbox:hover{transform:translateY(-2px);box-shadow:0 1px 2px color-mix(in srgb,var(--ink) 6%,transparent),0 24px 36px -28px color-mix(in srgb,var(--ink) 42%,transparent)}
.mp-mh-main>.mp-hexbox:first-child{grid-row:span 2;padding:15px 17px 16px}
.mp-mh-main>.mp-hexbox:first-child::before{content:"";position:absolute;left:0;top:16px;bottom:16px;width:3px;border-radius:0 3px 3px 0;
  background:linear-gradient(180deg,var(--red),color-mix(in srgb,var(--gold) 55%,transparent))}
.mp-hexbox.hb-mini{min-width:0;padding:11px 12px 12px}
.mp-hexbox .hb-h{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:11.5px;letter-spacing:.14em;color:var(--label);font-family:var(--sans);margin-bottom:6px;line-height:1.5}
.mp-hexbox .hb-move{font-family:var(--sans);font-size:11px;letter-spacing:.04em;color:var(--red);padding:1px 8px;border-radius:999px;border:1px solid color-mix(in srgb,var(--red) 32%,var(--line));background:color-mix(in srgb,var(--red) 5%,transparent);white-space:nowrap}
.mp-hexbox .hb-n{font-family:var(--kai);font-size:25px;font-weight:400;color:var(--red);margin-bottom:10px;letter-spacing:.08em;line-height:1.25}
.mp-hexbox.hb-mini .hb-n{font-size:19px;margin-bottom:8px}
.mp-hexbox .hb-s{font-size:11.5px;color:var(--label);margin-top:9px;font-family:var(--sans);letter-spacing:.02em;line-height:1.7}
.mp-trib{display:flex;flex-direction:column;gap:4px;padding:8px 10px 9px;border-radius:12px;border:1px solid var(--hair);background:color-mix(in srgb,var(--band) 55%,var(--card))}
.mp-trib+.mp-trib{margin-top:8px}
.mp-trib-h{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--label);font-family:var(--sans);margin-bottom:4px}
.mp-trib-k{font-size:11px;letter-spacing:.12em;color:var(--label)}
.mp-trib-n{font-family:var(--kai);font-weight:400;font-size:18px;color:var(--ink);line-height:1.2}
.mp-trib-el{display:inline-flex;align-items:center;font-size:11.5px;font-weight:600}
.mp-trib-el .mp-wxi{margin-right:2px}
.mp-tritag{font-family:var(--sans);font-size:11px;padding:1px 8px;border-radius:999px;border:1px solid var(--line);color:var(--muted);margin-left:auto;letter-spacing:.08em;line-height:1.6;white-space:nowrap}
.mp-tritag.tritag-ti{color:var(--red);border-color:color-mix(in srgb,var(--red) 40%,var(--line));background:color-mix(in srgb,var(--red) 8%,transparent);font-weight:700}
.mp-tritag.tritag-yong{color:var(--ke);border-color:color-mix(in srgb,var(--ke) 40%,var(--line));background:color-mix(in srgb,var(--ke) 8%,transparent);font-weight:600}
.mp-mh .mp-mh-mini .mp-hex{width:100%;max-width:none;min-width:0;height:9px;flex:0 0 auto}
.mp-mh-rel{position:relative;margin-top:14px;padding:12px 14px 12px 16px;border-radius:14px;border:1px solid var(--hair);background:color-mix(in srgb,var(--band) 55%,var(--card));font-family:var(--sans);overflow:hidden}
.mp-mh-rel::before{content:"";position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--quan)}
.mp-mh-rel.is-good::before{background:var(--lu)}
.mp-mh-rel.is-bad::before{background:var(--ji)}
.mp-mh-duo{display:flex;align-items:center;gap:8px 10px;flex-wrap:wrap}
.mp-mh-side{display:inline-flex;align-items:baseline;gap:6px;padding:5px 11px;border-radius:10px;border:1px solid var(--hair);background:var(--card);line-height:1.4}
.mp-mh-side small{font-size:11px;color:var(--label);letter-spacing:.04em}
.mp-mh-side b{font-family:var(--kai);font-size:20px;font-weight:400;color:var(--ink);line-height:1.2}
.mp-mh-side em{font-style:normal;font-weight:700;font-size:13px}
.mp-mh-side .mp-tritag{margin-left:0}
.mp-mh-side.is-ti{border-color:color-mix(in srgb,var(--red) 26%,var(--line));background:color-mix(in srgb,var(--red) 4%,var(--card))}
.mp-mh-side.is-yong{border-color:color-mix(in srgb,var(--ke) 26%,var(--line));background:color-mix(in srgb,var(--ke) 4%,var(--card))}
.mp-mh-verdict{display:flex;align-items:flex-start;gap:8px;margin-top:10px;padding-top:10px;border-top:1px solid var(--hair);font-size:13.5px;line-height:1.75;color:var(--ink2)}
.mp-mh-rel .mh-lv{flex:0 0 auto;font-weight:700;font-size:12px;padding:1px 9px;border-radius:999px;border:1px solid currentColor;line-height:1.7;letter-spacing:.06em}
.mp-mh-rel .mh-lv.good{color:var(--lu)}
.mp-mh-rel .mh-lv.bad{color:var(--ji)}
.mp-mh-rel .mh-lv.flat{color:var(--quan)}

/* —— 大六壬 —— */
.mp-dl{padding:16px}
.mp-dl-head{font-size:13px;color:var(--muted);margin-bottom:12px;line-height:1.7}
.mp-dl-sc{display:flex;align-items:stretch;margin:0 0 12px;flex-wrap:wrap}
.mp-dl-sc-c{border:1px solid var(--line);background:var(--card);padding:10px 18px;min-width:110px;text-align:center}
.mp-dl-sc-c+.mp-dl-sc-c{border-left:none}
.mp-dl-sc-c.ge{border-left:1px solid var(--line);background:var(--band)}
.mp-dl-sc-k{font-size:12px;letter-spacing:.16em;color:var(--muted);font-family:system-ui,sans-serif}
.mp-dl-sc-z{font-size:24px;font-weight:700;color:var(--red);line-height:1.2}
.mp-dl-sc-j{font-size:12px}
.mp-dl-sc-l{font-size:12px;color:var(--muted);font-family:system-ui,sans-serif}
.mp-dl-sc-gn{font-size:16px;font-weight:700;margin-top:1px}
.mp-dl-sk{display:flex;justify-content:center;margin-bottom:12px;flex-wrap:wrap}
.mp-dl-sk-c{border:1px solid var(--line);background:var(--card);padding:8px 14px 9px;text-align:center;min-width:82px}
.mp-dl-sk-c+.mp-dl-sk-c{border-left:none}
.mp-dl-sk-k{font-size:12px;color:var(--muted);letter-spacing:.1em;font-family:system-ui,sans-serif}
.mp-dl-sk-s{font-size:17px;font-weight:700;color:var(--red);line-height:1.3}
.mp-dl-sk-x{font-size:14.5px;color:var(--muted);line-height:1.3}
.mp-dl-sk-r{font-size:12px;color:var(--muted);font-family:system-ui,sans-serif}
.mp-dl-cl{margin-top:14px;border-top:1px solid var(--line);padding-top:12px}
.mp-dl-cl-h{display:flex;gap:8px;align-items:baseline;flex-wrap:wrap;margin-bottom:8px;font-size:12px;color:var(--muted)}
.mp-dl-cl-h b{font-size:14px;color:var(--red)}
.mp-dl-cl-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:8px}
.mp-dl-cl-card{border:1px solid var(--line);background:var(--card);padding:9px 11px;line-height:1.65}
.mp-dl-cl-card h4{margin:0 0 3px;font-size:12px;color:var(--muted);letter-spacing:.08em}
.mp-dl-cl-key{font-size:14px;font-weight:700}
.mp-dl-cl-card p{margin:2px 0 0;font-size:12.5px}
.mp-dl-cl-sig{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;padding:7px 10px;border-left:3px solid var(--gold);background:var(--band);font-size:12.5px;line-height:1.7}
.mp-dl-cl-sig.caution{border-left-color:var(--red)}
.mp-dl-cl-sig b{white-space:nowrap}
.mp-dl-cl-note{margin:8px 0 0;font-size:12px;color:var(--muted)}
.mp-qm{padding:14px}
.mp-qm-head{display:flex;flex-direction:column;gap:3px;font-size:12px;color:var(--muted);margin-bottom:12px}
.mp-qm-head b{font-size:17px;color:var(--red)}
.mp-qm-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;border:1px solid var(--line);padding:4px;background:var(--bg)}
.pp-qm-cell{border:1px solid var(--line);padding:6px 8px;min-height:74px;display:flex;flex-direction:column;justify-content:space-between;background:var(--bg)}
.pp-qm-cell.center{align-items:center;justify-content:center;text-align:center;background:var(--band)}
.pp-qm-top,.pp-qm-bot{display:flex;justify-content:space-between;font-size:10px;color:var(--muted)}
.pp-qm-mid{display:flex;justify-content:space-between;align-items:baseline}
.pp-qm-mid .tp,.pp-qm-mid .dp{font-size:15px;font-weight:700;color:var(--ink)}
.pp-qm-mid .star,.pp-qm-mid .gate{font-size:12px;color:var(--ink2)}
.pp-qm-top .god{color:var(--red);font-weight:600}
.pp-qm-top .mk{color:var(--ji);font-weight:600}
.pp-qm-ju{font-size:14px;font-weight:700;color:var(--red);margin-bottom:4px}
.pp-qm-kv{font-size:11.5px;color:var(--ink)}
.pp-qm-kv.dim{color:var(--muted)}
.mp-qm-legend,.mp-qm-rules{margin-top:10px;font-size:11px;color:var(--muted);line-height:1.7}
.mp-qm-rules p{margin:2px 0}.mp-hp{padding:14px}
.mp-hp-head{display:flex;align-items:baseline;gap:10px;margin-bottom:12px}
.mp-hp-head b{font-size:19px;color:var(--red)}
.mp-hp-head span{font-size:12px;color:var(--muted)}
.mp-hp-sides{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px}
.mp-hp-side{border:1px solid var(--line);background:var(--bg);padding:10px 12px}
.mp-hp-who{font-size:10px;letter-spacing:.14em;color:var(--muted);margin-bottom:4px}
.mp-hp-gz{font-size:15px;font-weight:700;color:var(--red);letter-spacing:.04em;margin-bottom:6px}
.mp-hp-kv{display:flex;justify-content:space-between;font-size:12px;line-height:1.7}
.mp-hp-kv span{color:var(--muted)}
.mp-hp-dims{display:flex;flex-direction:column;gap:8px}
.mp-hp-dim{border-top:1px solid var(--line);padding-top:8px}
.mp-hp-dimh{display:flex;justify-content:space-between;align-items:baseline;font-size:13px;font-weight:600}
.mp-hp-dimh b{font-size:12px;color:var(--muted)}
.mp-hp-dimh b.good{color:var(--lu)}
.mp-hp-dimh b.bad{color:var(--ji)}
.mp-hp-dimt{font-size:12px;line-height:1.8;margin-top:3px;color:var(--ink)}
.mp-hp-inter{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}
.mp-hp-ith{font-size:11px;color:var(--muted);margin-bottom:4px;letter-spacing:.06em}
.mp-hp-inter ul{margin:0;padding-left:14px;font-size:11.5px;line-height:1.8}
.mp-hp-inter li{margin-bottom:2px}
.mp-hp-inter li b{display:inline-block;min-width:14px;text-align:center;border-radius:2px;margin-right:4px;color:var(--on-accent);font-size:10px}
.mp-hp-inter li b.m-禄{background:var(--lu)}
.mp-hp-inter li b.m-权{background:var(--quan)}
.mp-hp-inter li b.m-科{background:var(--ke)}
.mp-hp-inter li b.m-忌{background:var(--ji)}
.mp-hp-inter li i{font-style:normal;color:var(--red);font-size:10px;margin-left:3px}.mp-hp-notes{margin-top:12px;font-size:11px;color:var(--muted);line-height:1.7}
.mp-hp-notes p{margin:2px 0}
/* 三方合盘：三对并列的小表。不合并总分，所以没有「三人合计」那一行 */
.mp-hp-triple{margin-top:12px;border-top:1px solid var(--line);padding-top:10px}
.mp-hp-triple table{width:100%;border-collapse:collapse;font-size:12px;line-height:1.7;margin-top:6px}
.mp-hp-triple th,.mp-hp-triple td{text-align:left;padding:4px 6px;border-bottom:1px dashed var(--line);white-space:nowrap}
.mp-hp-triple thead th{font-size:11px;color:var(--muted);font-weight:600}
.mp-hp-triple tbody th{font-weight:600;color:var(--ink)}
.mp-hp-triple tbody td{font-variant-numeric:tabular-nums;color:var(--ink2)}
.mp-hp-triple tbody td:first-of-type{font-weight:700;color:var(--red)}
.mp-hp-lv{margin-left:6px;font-size:11px;color:var(--muted);font-weight:400}
.mp-hp-triple p{margin:6px 0 0;font-size:11px;color:var(--muted);line-height:1.7}
.mp-hp-triple p b{color:var(--ink)}
.mp-dl-ss{margin-top:10px;display:flex;gap:10px;flex-wrap:wrap;align-items:baseline;font-size:12px}
.mp-dl-ss b{font-weight:600;color:var(--muted);font-size:11px;letter-spacing:.1em}
.mp-dl-ss span{color:var(--ink);cursor:help}
.mp-dl-ss i{font-style:normal;color:var(--red);margin-left:2px;font-weight:600}.mp-dl-pan2{display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(4,minmax(84px,auto));border:1px solid var(--line);background:var(--bg)}
.mp-dl-pc{border-right:1px solid var(--line);border-bottom:1px solid var(--line);padding:7px 9px;display:flex;flex-direction:column;gap:0}
.mp-dl-pc .tz{font-size:21px;font-weight:700;color:var(--red);line-height:1.2}
.mp-dl-pc .dz{font-size:12px;color:var(--muted);font-family:system-ui,sans-serif}
.mp-dl-pc .jz{font-size:12px;color:var(--quan);margin-top:auto;font-family:system-ui,sans-serif}
.mp-dl-c{grid-column:2/4;grid-row:2/4;border-right:1px solid var(--line);border-bottom:1px solid var(--line);padding:14px;display:flex;flex-direction:column;gap:4px;align-items:center;justify-content:center;text-align:center;background:var(--bg)}
.mp-dl-c .dl-t1{font-size:16px;font-weight:700;letter-spacing:.06em}
.mp-dl-c .dl-t2{font-size:12px;color:var(--muted);font-family:system-ui,sans-serif}
.mp-dl-c .dl-t3{font-size:12.5px;letter-spacing:.2em;margin-top:3px}
.mp-dl-legend{display:flex;gap:12px;justify-content:center;font-size:12px;color:var(--muted);font-family:system-ui,sans-serif;margin-top:6px}

/* —— 塔罗 —— */
/* ── 人生运势曲线 ──
   大运是阶梯（每步十年），流年是折线；两条叠在一张图上，
   一眼看出「哪段高、哪段低、现在在哪」——这类图是命理产品里最容易被截图传播的一张。
   纯内联 SVG，零依赖；颜色全部走 CSS 变量，深浅色自动跟随。 */
.mp-curve{margin-top:8px;border:1px solid var(--line);border-radius:8px;background:var(--card);padding:10px 12px 8px}
.mp-curve-h{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;font-size:12px;color:var(--label);font-family:system-ui,sans-serif;margin-bottom:4px}
.mp-curve-h b{font-size:12.5px;color:var(--ink);font-weight:600}
.mp-curve-h span{font-size:11.5px;color:var(--muted)}
.mp-curve svg{display:block;width:100%;height:auto;overflow:visible}
/* 档位色带：五个档各一条横向参考区，落在带内即该档 */
.mp-curve .cv-band{opacity:.09}
.mp-curve .cv-band.b-good{fill:var(--lu)}
.mp-curve .cv-band.b-bad{fill:var(--red)}
.mp-curve .cv-band.b-flat{fill:var(--muted)}
.mp-curve .cv-ax{stroke:var(--dimline);stroke-width:.6}
.mp-curve .cv-ax.zero{stroke:var(--line);stroke-width:.9}
.mp-curve .cv-lbl{fill:var(--muted);font-size:8px;font-family:system-ui,sans-serif}
.mp-curve .cv-lbl.age{font-size:8.5px}
.mp-curve .cv-dy{fill:none;stroke:var(--quan);stroke-width:1.6;stroke-linejoin:round}
.mp-curve .cv-dyfill{fill:var(--quan);opacity:.10}
.mp-curve .cv-ln{fill:none;stroke:var(--ke);stroke-width:1.4;stroke-linejoin:round;stroke-linecap:round}
.mp-curve .cv-dot{r:2}
.mp-curve .cv-dot.now{r:3.4;stroke:var(--card);stroke-width:1.2}
.mp-curve .cv-legend{display:flex;gap:12px;flex-wrap:wrap;margin-top:5px;font-size:11px;color:var(--muted);font-family:system-ui,sans-serif}
.mp-curve .cv-legend i{display:inline-block;width:14px;height:2px;vertical-align:3px;margin-right:4px}
.mp-curve .cv-tip{font-size:11px;color:var(--muted);line-height:1.6;margin-top:4px}
/* 窄屏：轴标签更稀，避免挤成一团 */
@media (max-width:520px){.mp-curve .cv-lbl.age{font-size:9px}}
/* ── 人生 K 线 ──
   逐年蜡烛图：实体＝该岁相对上一岁的涨跌，影线＝高低各 4 分的弹性。
   阳线暖色、阴线冷色；大运交界虚线 + 段名标在顶部；均线只作趋势参考。
   纯内联 SVG，零依赖，颜色全走变量，深浅色与打印都跟随。 */
.mp-kline{margin-top:10px;border:1px solid var(--line);border-radius:8px;background:var(--card);padding:10px 12px 9px}
.mp-kline-h{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;font-size:12px;color:var(--label);font-family:system-ui,sans-serif;margin-bottom:2px}
.mp-kline-h b{font-size:12.5px;color:var(--ink);font-weight:600}
.mp-kline-h span{font-size:11.5px;color:var(--muted)}
.mp-kline-fig svg{display:block;width:100%;height:auto;overflow:visible}
.mp-kline .kl-band{fill:var(--ink);opacity:.045}
.mp-kline .kl-grid{stroke:var(--line);stroke-width:.5;stroke-dasharray:1 4;opacity:.7}
.mp-kline .kl-grid.mid{stroke-width:.8;stroke-dasharray:3 3;opacity:.9}
.mp-kline .kl-segline{stroke:var(--dimline);stroke-width:.6;stroke-dasharray:2 3;opacity:.8}
.mp-kline .kl-seg{fill:var(--label);font-size:8.5px;font-family:system-ui,sans-serif;paint-order:stroke;stroke:var(--card);stroke-width:2.2px;stroke-linejoin:round}
.mp-kline .kl-lbl{fill:var(--muted);font-size:8px;font-family:system-ui,sans-serif}
.mp-kline .kl-lbl.age{font-size:8.5px}
.mp-kline .kl-lbl.axis{font-size:8px;letter-spacing:.02em;opacity:.85}
.mp-kline .kl-stripband{fill:var(--ink);opacity:.06;rx:2}
.mp-kline .kl-ma-lbl{font-size:8.5px;font-family:system-ui,sans-serif;paint-order:stroke;stroke:var(--card);stroke-width:2.4px;stroke-linejoin:round;fill:var(--muted)}
.mp-kline .kl-ma-lbl.m5{fill:var(--quan)}
.mp-kline .kl-ma-lbl.m10{fill:var(--ke);opacity:.9}
.mp-kline .kl-stats{display:flex;gap:14px;flex-wrap:wrap;margin-top:6px;font-size:11px;color:var(--muted);font-family:system-ui,sans-serif}
.mp-kline .kl-stats span{display:inline-flex;align-items:baseline;gap:5px}
.mp-kline .kl-stats em{font-style:normal;font-size:10.5px;color:var(--dim)}
.mp-kline .kl-stats b{font-size:12px;font-weight:600;color:var(--ink2);font-variant-numeric:tabular-nums}
.mp-kline .kl-stats b.hi{color:var(--ji)}
.mp-kline .kl-stats b.lo{color:var(--lu)}
.mp-kline .kl-c.up line{stroke:var(--ji);stroke-width:.8;opacity:.8}
.mp-kline .kl-c.up rect{fill:var(--ji);opacity:.92}
.mp-kline .kl-c.down line{stroke:var(--lu);stroke-width:.8;opacity:.8}
.mp-kline .kl-c.down rect{fill:var(--lu);opacity:.92}
.mp-kline .kl-c:hover rect{opacity:1}
.mp-kline .kl-ma{fill:none;stroke-linejoin:round;stroke-linecap:round}
.mp-kline .kl-ma.m5{stroke:var(--quan);stroke-width:1.3}
.mp-kline .kl-ma.m10{stroke:var(--ke);stroke-width:1;opacity:.85}
.mp-kline .kl-mark circle{fill:var(--quan)}
.mp-kline .kl-mark.lo circle{fill:var(--ke)}
.mp-kline .kl-mark .ring{fill:none;stroke:currentColor;stroke-width:.6;opacity:.5}
.mp-kline .kl-mark text{fill:var(--ink2);font-size:9px;font-family:system-ui,sans-serif;paint-order:stroke;stroke:var(--card);stroke-width:2.4px;stroke-linejoin:round}
.mp-kline .kl-legend{display:flex;gap:12px;flex-wrap:wrap;margin-top:6px;font-size:11px;color:var(--muted);font-family:system-ui,sans-serif}
.mp-kline .kl-legend i{display:inline-block;width:9px;height:9px;vertical-align:-1px;margin-right:4px;border-radius:1px}
.mp-kline .kl-legend i.up{background:var(--ji)}
.mp-kline .kl-legend i.down{background:var(--lu)}
.mp-kline .kl-legend i.m5{height:2px;background:var(--quan);vertical-align:3px}
.mp-kline .kl-legend i.m10{height:2px;background:var(--ke);vertical-align:3px}
.kl-segs{display:flex;flex-wrap:wrap;gap:4px 6px;margin-top:8px;font-family:system-ui,sans-serif}
.kl-chip{font-size:11px;color:var(--ink2);border:1px solid var(--hair);border-radius:99px;padding:1px 8px;background:var(--band)}
.kl-chip em{font-style:normal;color:var(--muted);margin-left:5px;font-size:10.5px}
.kl-hls{display:flex;flex-direction:column;gap:3px;margin-top:8px;font-size:11.5px;font-family:system-ui,sans-serif;color:var(--ink2)}
.kl-hl{border-left:2px solid var(--line);padding-left:7px;line-height:1.6}
.kl-hl.hi{border-color:var(--quan)}
.kl-hl.lo{border-color:var(--ke)}
.mp-kline-note{font-size:11px;color:var(--red);line-height:1.6;margin-top:6px}
.mp-kline-tip{font-size:11px;color:var(--muted);line-height:1.6;margin-top:5px}
@media print{.mp-kline{break-inside:avoid}}
.mp-tt{padding:16px}
.mp-tt-head{font-size:12.5px;color:var(--muted);margin-bottom:12px;letter-spacing:.04em}
.mp-tt-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(172px,1fr));gap:10px}
.mp-tt-card{border:1px solid var(--line);border-radius:10px;background:var(--card);padding:13px 14px;display:flex;flex-direction:column;gap:7px;min-height:168px}
.mp-tt-card.tt-rev{background:var(--band);border-style:dashed}
.mp-tt-pos{font-size:12px;color:var(--muted);letter-spacing:.14em}
.mp-tt-name{font-size:19px;font-weight:700;color:var(--red);letter-spacing:.04em}
.mp-tt-ori{font-size:12px;padding:1px 7px;border:1px solid var(--line);align-self:flex-start;color:var(--muted)}
.mp-tt-kw{display:flex;flex-wrap:wrap;gap:4px 8px;font-size:13px;line-height:1.7}
.mp-tt-kw span{border-bottom:1px dotted var(--line)}
.mp-tt-el{margin-top:auto;font-size:12px;color:var(--muted)}
.mp-tt-en{font-size:11.5px;color:var(--muted);margin-top:-5px}
.mp-tt-img{font-size:12px;color:var(--muted);line-height:1.65}
.mp-tt-core{font-size:12.5px;color:var(--ink2);line-height:1.7;border-left:2px solid var(--line);padding-left:8px}
.mp-tt-no{font-size:12px;color:var(--muted);letter-spacing:.1em;margin-left:6px}
.mp-tt-tip{margin-top:12px;font-size:12px;color:var(--muted)}
.mp-tt-q{font-size:13px;margin-bottom:6px}
.mp-tt-q b{color:var(--muted);font-weight:400;margin-right:8px}
.mp-tt-read{margin-top:14px;border-top:1px solid var(--line);padding-top:10px}
.mp-tt-rt{font-size:12px;letter-spacing:.14em;color:var(--muted);margin-bottom:6px}
.mp-tt-read p{margin:0 0 5px;font-size:13px;line-height:1.85}
.mp-tt-note{margin-top:12px}
.mp-tt-ta{width:100%;border:1px solid var(--line);background:var(--card);color:var(--ink);padding:8px;font-size:13px;font-family:inherit;line-height:1.7;resize:vertical;outline:none}
.mp-tt-ta:focus{border-color:var(--red)}

/* —— 三层披露：结论卡 / 因素卡 —— */
/* L0 独立在报告之外，所以自带一套卡片外观，不依赖 .mp-it 的边框 */
.mp-env-head{padding:15px 17px;border:1px solid var(--line);border-radius:14px;background:var(--card);box-shadow:var(--shadow);color:var(--ink);font-family:"Songti SC","SimSun","Microsoft YaHei",serif}
.mp-env-kicker{font-size:11px;letter-spacing:.18em;color:var(--muted);font-family:system-ui,sans-serif}
.mp-env-hl{margin:7px 0 0;font-size:17px;font-weight:700;line-height:1.6}
.mp-env-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:9px;font-size:12px;font-family:system-ui,sans-serif}
.mp-env-dir{padding:2px 9px;border-radius:999px;border:1px solid currentColor;line-height:1.7}
.mp-env-dir.t-good{color:var(--env-good)}
.mp-env-dir.t-watch{color:var(--env-warn)}
.mp-env-dir.t-alt{color:var(--env-alt)}
.mp-env-dir.t-plain{color:var(--muted)}
.mp-env-conf{color:var(--muted)}
/* 把握的口径：点开才展开，但一定能问到。手机上 title 不显示，所以用 details 而不是 tooltip */
.mp-env-confq{display:inline-block}
.mp-env-confq>summary{cursor:pointer;list-style:none}
.mp-env-confq>summary::-webkit-details-marker{display:none}
.mp-env-confq>summary::after{content:' ?';color:var(--muted);font-size:11px}
.mp-env-confq-body{margin-top:8px;padding:8px 10px;border-left:2px solid var(--line);font-size:12px;line-height:1.8;color:var(--muted);max-width:34em}
.mp-env-deg{color:var(--env-warn)}
.mp-env-cond{margin-top:9px;padding-top:9px;border-top:1px dashed var(--line);font-size:12.5px;line-height:1.7;color:var(--muted)}
.mp-env{margin:0 0 14px}
.mp-env-sec-h{font-size:12px;letter-spacing:.1em;color:var(--muted);font-family:system-ui,sans-serif;margin:0 0 8px}
.mp-env-f-row{display:flex;gap:10px;padding:10px 0;border-top:1px solid var(--line)}
.mp-env-f-row:first-child{border-top:none}
.mp-env-f-no{flex:none;width:20px;height:20px;border-radius:50%;background:var(--band);color:var(--muted);font-size:11px;font-family:system-ui,sans-serif;display:flex;align-items:center;justify-content:center;margin-top:2px}
.mp-env-f-main{flex:1;min-width:0}
.mp-env-f-top{display:flex;flex-wrap:wrap;align-items:baseline;gap:8px}
.mp-env-f-top b{font-size:13.5px}
.mp-env-f-state{font-size:12px;color:var(--muted);font-family:system-ui,sans-serif}
.mp-env-dup{font-size:11px;color:var(--muted);opacity:.8}
.mp-env-f-impact{margin-top:3px;font-size:13px;line-height:1.75}
.mp-env-why{margin-top:5px}
.mp-env-why summary{font-size:11.5px;color:var(--muted);cursor:pointer;font-family:system-ui,sans-serif;list-style:none}
.mp-env-why summary::-webkit-details-marker{display:none}
.mp-env-why summary::before{content:"＋ ";color:var(--red)}
.mp-env-why[open] summary::before{content:"－ "}
.mp-env-why-body{margin-top:6px;padding:8px 10px;background:var(--band);border-radius:8px}
.mp-env-ev{display:flex;gap:9px;align-items:baseline;font-size:12px;line-height:1.7;padding:3px 0}
.mp-env-ev b{flex:none;min-width:44px;color:var(--muted);font-weight:600}
.mp-env-ev span{flex:1;min-width:0;color:var(--ink);word-break:break-word}
.mp-env-tl{margin-top:10px;padding-top:10px;border-top:1px solid var(--line)}
.mp-env-tl-row{display:flex;flex-wrap:wrap;gap:8px;align-items:baseline;font-size:12.5px;padding:3px 0}
.mp-env-tl-w{font-weight:600}
.mp-env-tl-p{padding:1px 7px;border-radius:999px;background:var(--band);color:var(--muted);font-size:11px;font-family:system-ui,sans-serif}
.mp-env-tl-n{color:var(--muted)}
.mp-env-adv{margin-top:10px;padding-top:10px;border-top:1px solid var(--line)}
.mp-env-adv b{font-size:12px;letter-spacing:.08em;color:var(--muted);font-family:system-ui,sans-serif}
.mp-env-adv ol{margin:6px 0 0;padding-left:20px;font-size:13px;line-height:1.8}
.mp-env-risk{margin-top:10px;padding:8px 10px;border-radius:8px;background:var(--band);font-size:12.5px;line-height:1.7}
.mp-env-risk b{margin-right:6px;color:var(--env-warn)}
.mp-env-cf{margin-top:10px}
.mp-env-cf summary{font-size:11.5px;color:var(--muted);cursor:pointer;font-family:system-ui,sans-serif}
.mp-env-cf-body{margin-top:7px}
.mp-env-cf-item{padding:7px 0;border-top:1px dashed var(--line);font-size:12.5px;line-height:1.7}
.mp-env-cf-item b{display:block;margin-bottom:3px}
.mp-env-cf-view{padding:2px 0;color:var(--muted)}
.mp-env-cf-view span{display:inline-block;min-width:96px;color:var(--ink)}
.mp-env-cf-item em{display:block;margin-top:4px;font-style:normal;color:var(--muted);font-size:12px}
/* —— 解析与详解 —— */
/* 变量由上面的 .pp,.mp-it 共享块提供。这里原先写过 --ink:var(--ink) 这类自引用声明，
   自引用会让变量变成 guaranteed-invalid，反而把继承值也挡掉了（--card 因此彻底失效）。 */
/* container-type：dsh 侧栏是「窗口宽、报告窄」，@media 不触发；下面 ≤640 的表格/目录规则另挂一份 @container */
.mp-it{margin-top:14px;border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:12px;overflow:hidden;box-shadow:var(--shadow);container-type:inline-size;
  font-family:"Songti SC","SimSun","Microsoft YaHei",serif;font-size:13px;line-height:1.75}
.mp-it *{box-sizing:border-box}
/* 标题栏即折叠开关：整栏可点，箭头旋转表示状态 */
.mp-it-head{display:flex;align-items:center;gap:9px;flex-wrap:wrap;width:100%;padding:12px 16px;border:none;border-bottom:1px solid var(--line);background:var(--card);color:inherit;font:inherit;font-family:inherit;text-align:left;cursor:pointer;-webkit-appearance:none;appearance:none}
.mp-it-head:hover{background:var(--band)}
.mp-it-head:focus-visible{outline:2px solid var(--red);outline-offset:-3px}
.mp-it-arrow{flex:none;font-size:12px;line-height:1;color:var(--red);transition:transform .16s ease}
.mp-it.folded .mp-it-arrow{transform:rotate(-90deg)}
.mp-it.folded .mp-it-wrap{display:none}
.mp-it-hint{margin-left:auto;font-size:12px;color:var(--muted);font-family:system-ui,sans-serif}
.mp-it-title{font-size:15px;font-weight:700;letter-spacing:.08em;color:var(--red)}
.mp-it-tag{font-size:12px;color:var(--muted);border:1px solid var(--line);border-radius:999px;padding:1px 9px;font-family:system-ui,sans-serif}
/* 所问之事 + 询问方向的回显，放在引语上方，先让用户确认问的是什么 */
.mp-it-ask{padding:10px 16px;background:var(--band);border-bottom:1px dashed var(--line);font-size:13px;line-height:1.8;color:var(--ink2);font-family:system-ui,sans-serif}
.mp-it-ask .ask-q{font-weight:600;color:var(--ink)}
/* 分隔符也用 --muted，别跟 --dimline：深色下 dimline 压在 band 上只有 2.16:1，
   竖线淡到看不见。dimline 是给坐标轴线/网格/进度条底的，那些本就该淡；
   这根是夹在两段文字之间的字符，得读得出来。两条渲染链共用这份 CSS，一起生效。 */
.mp-it-ask .ask-sep{color:var(--muted);margin:0 7px}
.mp-it-ask .ask-d{color:var(--lu)}
/* 按询问方向提到最前的那一条 */
.mp-it-focus{margin-left:6px;font-size:12px;color:var(--lu);border:1px solid rgba(var(--lu-rgb),.35);border-radius:999px;padding:1px 9px;font-family:system-ui,sans-serif}
.mp-it-dim.focus{background:linear-gradient(90deg,rgba(var(--lu-rgb),.06),transparent 60%);border-left:2px solid var(--lu);padding-left:10px}
.mp-it-lead{padding:11px 16px;font-size:13px;color:var(--ink2);border-bottom:1px dashed var(--line)}
/* 白话四层：直答 / 说人话 / 每维一句话 / 追问 / 名词解释
   目的：先给结论再给依据，术语另设解释区，让「想问的人」不必先学会术语才能读懂 */
.mp-it-ans{margin:12px 16px 0;padding:12px 14px;border-left:3px solid var(--red);background:var(--band);font-size:13.5px;line-height:1.9;text-align:justify}
.mp-it-ans b{display:block;font-size:11px;letter-spacing:.12em;color:var(--red);font-family:system-ui,sans-serif;margin-bottom:5px;font-weight:600}
.mp-it-plain{margin:10px 16px 0;padding:11px 14px;border:1px dashed var(--line);border-radius:8px;font-size:13px;line-height:1.9;color:var(--ink2);text-align:justify}
.mp-it-plain b{color:var(--lu);font-weight:600;margin-right:6px}
.mp-it-dplain{margin-bottom:6px;font-size:12.5px;line-height:1.8;color:var(--lu)}
.mp-it-fu{margin:4px 16px 12px;padding:11px 14px;background:var(--band);border-radius:8px}
.mp-it-fu b{display:block;font-size:11px;letter-spacing:.12em;color:var(--label);font-family:system-ui,sans-serif;margin-bottom:6px;font-weight:600}
.mp-it-fu li{font-size:12.5px;line-height:1.85;margin-left:16px;color:var(--ink2)}
.mp-it-gloss{margin:0 16px 12px;font-size:12px;line-height:1.85;color:var(--muted)}
.mp-it-gloss summary{cursor:pointer;font-family:system-ui,sans-serif;letter-spacing:.06em;color:var(--label);margin-bottom:6px}
.mp-it-gloss span{color:var(--ink2);font-weight:600;margin-right:4px}
/* 三层导读（数 / 象 / 辞）：默认收起，展开是一篇能独立读懂的小文；深色只换变量，不另写一套 */
.mp-guide{margin:10px 0 0;border:1px solid var(--line);border-radius:10px;background:var(--band);overflow:hidden}
.mp-guide>summary{cursor:pointer;padding:8px 11px;font-size:12.5px;color:var(--ink);list-style:none;display:flex;align-items:center;gap:8px}
.mp-guide>summary::-webkit-details-marker{display:none}
.mp-guide>summary::before{content:"▸";color:var(--red);font-size:11px;line-height:1;transition:transform .16s}
.mp-guide[open]>summary::before{transform:rotate(90deg)}
.mp-guide>summary:hover{background:var(--hover)}
.mp-guide-sub{margin-left:auto;color:var(--label);font-size:11.5px;letter-spacing:.08em}
.mp-guide-body{padding:2px 12px 12px;border-top:1px solid var(--hair)}
.mp-guide-lead{margin:9px 0;color:var(--ink2);font-size:12.5px}
.mp-guide-layers{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:8px}
.mp-guide-layers li{border-left:2px solid var(--line);padding-left:9px}
.mp-guide-layers b{font-size:13px;color:var(--ink)}
.mp-guide-layers b i{font-style:normal;margin-left:6px;font-size:11px;color:var(--label);letter-spacing:.1em}
.mp-guide-layers span{display:block;color:var(--ink2);font-size:12px;margin-top:2px}
.mp-guide-layers em{display:block;font-style:normal;color:var(--muted);font-size:11.5px;margin-top:3px}
.mp-guide-check,.mp-guide-parts{margin-top:11px;padding-top:9px;border-top:1px dashed var(--line)}
.mp-guide-check b,.mp-guide-parts b{font-size:12.5px;color:var(--ink)}
.mp-guide-check ol{margin:5px 0 0;padding-left:18px;color:var(--ink2);font-size:12px}
.mp-guide-check ol li{margin:2px 0}
.mp-guide-check p,.mp-guide-parts p{margin:5px 0 0;color:var(--muted);font-size:11.5px}
.mp-guide-parts ul{margin:5px 0 0;padding:0;list-style:none;font-size:12px;color:var(--ink2)}
.mp-guide-parts li{margin:3px 0}
.mp-guide-parts li span{display:inline-block;min-width:44px;color:var(--ink);font-weight:600}
.mp-guide-close{margin:11px 0 0;color:var(--ink2);font-size:12px}
/* 复制问事提示：只有问事体系渲染；命盘类不显示按钮本身 */
.mp-askcopy-row{display:flex;align-items:center;gap:8px;margin:8px 0 0;padding:0;flex-wrap:wrap}
.mp-askcopy{border:1px solid var(--red);background:transparent;color:var(--red);font:inherit;font-size:12px;padding:4px 11px;border-radius:999px;cursor:pointer;transition:background .14s,color .14s}
.mp-askcopy:hover{background:var(--red);color:var(--on-accent)}
.mp-askcopy-hint{color:var(--muted);font-size:11.5px}
/* 三柱盘提示：表下一行，别让人以为漏画了一列 */
.pp-warn{margin:8px 0 0;padding:7px 10px;border:1px solid color-mix(in srgb,var(--quan) 34%,var(--line));border-radius:8px;background:color-mix(in srgb,var(--quan) 10%,transparent);color:var(--ink2);font-size:11.5px;line-height:1.55}
/* 顶部人话总结：第一屏唯一的「先说结论」块，边框与留白都比盘面重一档 */
.mp-wl-h{display:flex;flex-wrap:wrap;gap:8px;padding-bottom:7px}
.mp-wl-y{font-size:15px;font-weight:700}
.mp-wl-z{font-weight:600;color:var(--lu)}
.mp-wl-m,.mp-wl-tm,.mp-wl-tg,.mp-wl-no{font-size:11px;color:var(--label)}
.mp-wl-tag{display:inline-block;margin:0 6px 4px 0;padding:1px 8px;border-radius:999px;background:var(--band)}
.mp-wl-tag.on{background:var(--lu);color:var(--on-accent)}
.mp-wl-sec,.mp-wl-note{font-size:13px;line-height:1.6;padding-bottom:5px}
.mp-wl-sec em{font-style:normal;margin-right:6px}
.mp-wl-steps{display:flex;flex-direction:column;gap:3px}
.mp-wl-step{display:grid;grid-template-columns:16px 1fr 34px auto;gap:7px;font-size:12px;padding:3px 7px;border-radius:7px}
.mp-wl-step.on{background:var(--band);font-weight:600}
.mp-ty-h{display:flex;flex-wrap:wrap;gap:8px;align-items:baseline;padding-bottom:7px}
.mp-ty-y{font-size:15px;font-weight:700}
.mp-ty-j{font-weight:600;color:var(--lu)}
.mp-ty-m{font-size:11px;color:var(--label)}
.mp-pl{padding:8px 2px 2px;margin-top:6px}
.mp-pl-lead{margin:0 0 4px;font-size:14px;font-weight:600;color:var(--ink)}
.mp-pl-how{margin:0;font-size:13px;line-height:1.6;color:var(--ink2)}
.mp-ty-plain{padding:9px 2px 10px;border-top:1px solid var(--hair);margin-top:8px}
.mp-ty-plain p{margin:0 0 6px;font-size:13px;line-height:1.65;color:var(--ink2)}
.mp-ty-plain .mp-ty-lead{font-size:14px;font-weight:600;color:var(--ink)}
.mp-ty-plain .mp-ty-close{font-size:12px;color:var(--label);margin-bottom:0}
.mp-ty-det{margin-top:4px}
.mp-ty-det summary{cursor:pointer;font-size:12px;color:var(--label);padding:4px 0}
.mp-ty-g{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin:2px 0 8px}
.mp-ty-cell{position:relative;border-radius:8px;background:var(--band);padding:7px 6px;text-align:center;font-size:12px;min-height:50px}
.mp-ty-cell b{display:block;font-size:13px}
.mp-ty-cell em{font-style:normal;font-size:11px;color:var(--label)}
.mp-ty-cell.on{background:var(--lu);color:var(--on-accent)}
.mp-ty-cell.on em{color:var(--on-accent)}
.mp-ty-cell.mid{opacity:.5}
.mp-ty-mark{position:absolute;top:3px;right:4px;font-style:normal;font-size:10px;padding:0 4px;border-radius:999px;background:var(--on-accent);color:var(--lu)}
.mp-ty-jx{font-weight:600}
.mp-ty-jx.xiong{color:var(--red)}
.mp-ty-jx.buhe{color:var(--quan)}
.mp-ty-jx.daji{color:var(--lu);font-weight:700}
.mp-ty-jx.ji{color:var(--lu)}
.mp-ty-mark.s{top:19px;background:var(--band);color:var(--ink2)}
.mp-ty-mark.w{right:auto;left:4px;color:var(--ink2)}
.mp-ty-sec{font-size:13px;line-height:1.6;padding-bottom:4px}
.mp-ty-sec em{font-style:normal;margin-right:6px;color:var(--label)}
.mp-ty-note{font-size:11px;line-height:1.6;color:var(--label)}
.mp-cs{border-radius:12px;overflow:hidden;background:var(--label);border:1px solid var(--hair)}
.mp-cs-h{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:10px 12px;border-bottom:1px solid var(--hair)}
.mp-cs-main{font-size:20px;font-weight:800;letter-spacing:.04em}
.mp-cs-meta{display:flex;flex-direction:column;gap:1px;flex:1 1 160px;min-width:0}
.mp-cs-meta b{font-size:13px;font-weight:600;line-height:1.5}
.mp-cs-meta i{font-size:12px;font-style:normal;color:var(--ink2)}
.mp-cs-count{font-size:12px;color:var(--ink2);white-space:nowrap}
.mp-cs-bars{display:flex;flex-direction:column;gap:5px;padding:10px 12px 8px}
.mp-cs-row{display:grid;grid-template-columns:52px 1fr 30px 52px;align-items:center;gap:8px;font-size:12px;line-height:1.4}
.mp-cs-row.main{font-weight:700}
.mp-cs-n{white-space:nowrap}
.mp-cs-track{position:relative;height:8px;border-radius:999px;background:var(--band)}
.mp-cs-track i{display:block;height:100%;border-radius:999px;background:var(--dimline)}
.mp-cs-track i.on{background:var(--lu)}
.mp-cs-tick{position:absolute;top:0;bottom:0;width:1px;background:var(--label)}
.mp-cs-v{text-align:right;color:var(--ink)}
.mp-cs-l{color:var(--ink2);font-size:11px}
.mp-cs-sec{padding:2px 12px 6px;font-size:13px;line-height:1.7}
.mp-cs-sec em{display:inline-block;margin-right:6px;padding:0 6px;border-radius:4px;font-style:normal;font-size:11px;background:var(--band);color:var(--ink2)}
.mp-cs-care{padding:4px 12px 8px;font-size:13px;line-height:1.7}
.mp-cs-care b{display:block;margin-bottom:2px}
.mp-cs-care ul{margin:0;padding-left:18px}
.mp-cs-note{padding:6px 12px 10px;font-size:12px;line-height:1.6;color:var(--ink2)}
.mp-cs-paper{padding:8px 12px;font-size:13px;line-height:1.7}
.mp-cs-paper ol{margin:6px 0;padding-left:20px}
.mp-cs-paper li{margin:2px 0}
.mp-cs-no{display:inline-block;min-width:22px;color:var(--ink2);font-variant-numeric:tabular-nums}
.mp-cs-paper li em{margin-left:6px;font-style:normal;font-size:11px;color:var(--ink2)}
.mp-cs-paper .mp-cs-h{display:flex;align-items:center;gap:10px;padding:0 0 6px}
.mp-cs-paper .mp-cs-h i{font-size:12px;font-style:normal;color:var(--ink2)}
.mp-cs-paper .mp-cs-count{font-size:12px;color:var(--ink2)}
.mp-cs-paper .mp-cs-note{font-size:12px;color:var(--ink2)}
.mp-br{margin:0 0 12px;padding:14px 16px 12px;border:1px solid color-mix(in srgb,var(--red) 26%,var(--line));border-radius:12px;
  background:linear-gradient(180deg,color-mix(in srgb,var(--red) 6%,var(--card)),var(--card));color:var(--ink)}
.mp-br-h{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px}
.mp-br-h>b{font-size:13.5px;letter-spacing:.04em;color:var(--red)}
.mp-br-chips{display:flex;gap:5px;flex-wrap:wrap;margin-left:auto}
.mp-br-chips span{font-size:11px;padding:1px 7px;border-radius:999px;background:var(--band);border:1px solid var(--hair);color:var(--label)}
.mp-br-lead{margin:0 0 10px;font-size:13.5px;line-height:1.75;color:var(--ink)}
.mp-br-sec{margin:9px 0 0;padding-top:8px;border-top:1px dashed var(--hair)}
.mp-br-sec b{display:block;font-size:12.5px;color:var(--ink2);margin-bottom:3px}
.mp-br-sec p{margin:0;font-size:12.5px;line-height:1.75;color:var(--ink2)}
/* 考据段折叠：首屏留人话，细节点开才铺 */
.mp-br-more{margin:9px 0 0;padding-top:8px;border-top:1px dashed var(--hair)}
.mp-br-more>summary{cursor:pointer;font-size:12px;color:var(--label);list-style:none}
.mp-br-more>summary::-webkit-details-marker{display:none}
.mp-br-more>summary::before{content:'▸ ';color:var(--red)}
.mp-br-more[open]>summary::before{content:'▾ '}
.mp-br-more .mp-br-sec{margin-top:10px}
.mp-br-adv{margin:10px 0 0;padding-top:8px;border-top:1px dashed var(--hair)}
.mp-br-adv b{display:block;font-size:12.5px;color:var(--ink2);margin-bottom:4px}
.mp-br-adv ul{margin:0;padding-left:17px;font-size:12.5px;line-height:1.7;color:var(--ink2)}
.mp-br-adv li{margin:2px 0}
.mp-br-cav{margin:10px 0 0;padding:7px 9px;border-radius:8px;background:color-mix(in srgb,var(--quan) 12%,transparent);color:var(--ink2);font-size:11.5px;line-height:1.6}
.mp-br-foot{margin:8px 0 0;color:var(--muted);font-size:11px}
/* 能力边界：与名词解释同款轻量折叠，但每条要能读到「为什么不答」 */
.mp-it-limits{margin:0 16px 12px;font-size:12px;line-height:1.85;color:var(--muted);border-top:1px dashed var(--line);padding-top:8px}
.mp-it-limits summary{cursor:pointer;font-family:system-ui,sans-serif;letter-spacing:.06em;color:var(--label);margin-bottom:6px}
.mp-it-limits div{margin-bottom:7px}
.mp-it-limits b{display:block;color:var(--ink2);font-weight:600;margin-bottom:1px}
/* 解析生成失败：这属于"这段没出来"，不是断语，用警示色单独一行 */
.mp-it-err{margin:12px 16px;padding:9px 12px;border-left:2px solid var(--red);background:var(--soul);font-size:12.5px;line-height:1.8;color:var(--ink2)}
.mp-it-err b{color:var(--red);margin-right:6px}
.mp-it-body{padding:2px 16px 12px}
.mp-it-dim{padding:12px 0;border-bottom:1px dashed var(--line)}
.mp-it-dim:last-of-type{border-bottom:none}
.mp-it-dh{display:flex;align-items:center;gap:8px;margin-bottom:6px}
.mp-it-dno{flex:none;width:20px;height:20px;border-radius:50%;background:var(--red);color:var(--on-accent);font-size:12px;display:flex;align-items:center;justify-content:center;font-family:system-ui,sans-serif}
.mp-it-dlabel{font-size:14.5px;font-weight:700;letter-spacing:.04em}
.mp-it-dtext{font-size:13.5px;line-height:1.9;text-align:justify}
/* 依据：这条结论引用的盘面事实，弱化成灰字，不抢正文 */
.mp-it-dev{margin-top:7px;font-size:12px;line-height:1.75;color:var(--muted)}
.mp-it-dev b{color:var(--label);font-weight:600;margin-right:7px;font-family:system-ui,sans-serif;font-size:11px;letter-spacing:.1em}
.mp-it-adv{margin-top:8px;padding:9px 12px;background:var(--band);border-left:2px solid var(--red);font-size:13px;line-height:1.85}
/* 规则知识：讲「为什么这样断」并标可信度，视觉上比依据更轻，避免抢正文 */
.mp-it-know{margin-top:8px;display:flex;flex-direction:column;gap:6px}
.know-row{display:flex;gap:8px;align-items:flex-start;font-size:12px;line-height:1.8;color:var(--ink2)}
.know-status{flex:none;margin-top:2px;padding:1px 6px;border-radius:4px;font-size:10.5px;letter-spacing:.04em;font-family:system-ui,sans-serif;border:1px solid var(--line);color:var(--muted);white-space:nowrap}
/* 状态只用文字色区分，边框统一走 --line：主题测试禁止硬编码色值 */
.know-status.settled{color:var(--good)}
.know-status.variant{color:var(--warn)}
.know-status.todo{color:var(--red)}
.know-body b{display:block;font-size:12.5px;color:var(--ink);font-weight:600;margin-bottom:2px}
.know-body i{display:block;font-style:normal;color:var(--muted);font-size:11.5px;margin-top:2px}
.know-body em{display:block;font-style:normal;color:var(--warn);font-size:11.5px;margin-top:2px}
/* 效度声明：标签讲的是文本一致度，这句把边界钉在区块末尾（全报告只出现一次） */
.know-disc{margin-top:2px;padding-top:8px;border-top:1px dashed var(--line);font-size:11.5px;line-height:1.7;color:var(--muted)}
.mp-it-adv b{color:var(--red);font-weight:600;margin-right:7px;font-family:system-ui,sans-serif;font-size:12px;letter-spacing:.1em}
.mp-it-secs{border-top:1px solid var(--line);padding:12px 16px 2px;background:var(--card)}
.mp-it-sec{margin-bottom:11px}
.mp-it-sh{font-size:13px;font-weight:700;color:var(--lu);letter-spacing:.06em;margin-bottom:4px}
.mp-it-stext{font-size:13.5px;line-height:1.9;color:var(--ink2);text-align:justify}
/* 分节按「吉 / 留意 / 忌」分层：只改标题色与左侧细线，不换版式 */
.mp-it-sec.tone-good,.mp-it-sec.tone-watch,.mp-it-sec.tone-bad{padding-left:8px}
.mp-it-sec.tone-good{border-left:2px solid var(--lu)}
.mp-it-sec.tone-watch{border-left:2px solid var(--quan)}
.mp-it-sec.tone-bad{border-left:2px solid var(--red)}
.mp-it-sec.tone-good .mp-it-sh{color:var(--lu)}
.mp-it-sec.tone-watch .mp-it-sh{color:var(--quan)}
.mp-it-sec.tone-bad .mp-it-sh{color:var(--red)}
/* 长节按行分段：一行一段，行内**加粗**只强化术语，不引入其它标记 */
.mp-it-p{margin:0 0 5px}
.mp-it-p:last-child{margin-bottom:0}
/* 方法与出处：方法类段落合成一个折叠区，默认收起。summary 里只报段数与用途，不报字数 */
.mp-it-method{border-top:1px dashed var(--line);padding-top:9px;margin-top:2px}
/* 盘面事实：正文角标 [n] 指到这里。清单本身折叠——它是回查用的，不是正文 */
.mp-it-facts{border-top:1px dashed var(--line);padding-top:9px;margin-top:2px}
.mp-it-facts>summary{cursor:pointer;list-style:none;display:flex;gap:7px;align-items:baseline;flex-wrap:wrap}
.mp-it-facts>summary::-webkit-details-marker{display:none}
.mp-it-facts>summary::after{content:'▾';color:var(--faint);font-size:10px}
.mp-it-facts[open]>summary::after{content:'▴'}
.mp-it-facts .mp-it-sub{margin-top:8px;margin-bottom:0}
.fact-row{display:flex;gap:6px;align-items:baseline;font-size:12px;line-height:1.85;color:var(--muted)}
.fact-row .fact-no{font-style:normal;font-family:system-ui,sans-serif;color:var(--faint);min-width:22px;flex:none}
.fact-row .fact-g{font-style:normal;color:var(--faint);min-width:30px;flex:none}
.fact-row b{color:var(--ink2);font-weight:500;flex:none}
.fact-row span{color:var(--muted);word-break:break-word}
.mp-it-refs{display:inline;margin-left:8px;font-size:11px;color:var(--faint);font-family:system-ui,sans-serif;font-weight:400;white-space:nowrap}
.mp-it-refs a{color:var(--faint);text-decoration:none;border-bottom:1px dotted var(--line);letter-spacing:.02em}
.mp-it-refs a:hover{color:var(--ink2)}
.mp-it-method>summary{cursor:pointer;list-style:none;display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}
.mp-it-method>summary::-webkit-details-marker{display:none}
.mp-it-method>summary::after{content:'展开';font-size:11px;color:var(--muted);font-family:system-ui,sans-serif}
.mp-it-method[open]>summary::after{content:'收起'}
.mp-it-method[open]>summary{margin-bottom:8px}
.mp-it-mnum{font-size:11.5px;color:var(--muted);font-family:system-ui,sans-serif}
.mp-it-sub{margin-bottom:9px;padding-left:8px;border-left:2px solid var(--line)}
.mp-it-sub .mp-it-sh{font-size:12px;color:var(--ink2);font-weight:600}
.mp-it-sub .mp-it-stext{font-size:12px;line-height:1.85;color:var(--muted)}
/* 落款：品牌 + 频道 + 版本。只在「方法与出处」折叠里出现一次，字号跟注释同级。
   二维码内嵌（data URI），点了才显示——不从任何服务器取图，也不进首屏。 */
.mp-sig{margin-top:10px;padding-top:9px;border-top:1px solid var(--line);display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;font-size:11.5px;line-height:1.7;color:var(--muted);font-family:system-ui,sans-serif}
.mp-sig-brand{color:var(--ink2);font-weight:600;letter-spacing:.04em}
.mp-sig-brand i{font-style:normal;color:var(--faint);font-weight:400;margin-left:5px}
.mp-sig-btn{border:0;background:transparent;padding:2px 0;margin:0;font:inherit;color:var(--lu);cursor:pointer;border-bottom:1px dotted rgba(var(--lu-rgb),.5)}
.mp-sig-btn:hover{color:var(--ink)}
.mp-sig-btn[disabled]{color:var(--faint);cursor:default;border-bottom-color:transparent}
.mp-sig-msg{color:var(--muted);min-height:0}
.mp-sig-qr{display:none;flex:0 0 100%;align-items:center;gap:10px;margin-top:2px}
.mp-sig-qr.on{display:flex}
.mp-sig-qr img{width:132px;height:132px;display:block;border:1px solid var(--line);border-radius:4px;flex:none}
.mp-sig-qr span{color:var(--muted);max-width:210px}
/* 群码模块更密：按原图尺寸（240）显示，不缩采样 */
.mp-sig-qr[data-qr-for="wx"] img{width:240px;height:240px}
.mp-sig-note{color:var(--faint)}
/* 打印/PDF 不出二维码：纸上扫不了，白占一块 */
@media print{.mp-sig-qr{display:none!important}}
/* 五维正文只留出处入口，卡片本体在文末折叠区 */
.mp-it-knowref{margin-top:7px;font-size:11.5px;font-family:system-ui,sans-serif}
.mp-it-knowref a{color:var(--muted);text-decoration:none;border-bottom:1px dashed var(--line)}
.know-flag{margin-left:8px;color:var(--quan);font-size:11px}
.know-dim{font-style:normal;color:var(--muted);font-size:11px;margin-right:6px;font-family:system-ui,sans-serif}
.mp-it-p b{color:var(--ink);font-weight:700;letter-spacing:.02em}
.mp-it-key{font-weight:700;color:var(--ink);font-size:1.12em;letter-spacing:.01em}
/* 通用断语术语着色（六爻/梅花等无 plate 全解层的系统共用）：只上色不改字。
   与 full-read 的 .mp-tq 同命名，值一致；独立定义保证无 full-read 时也生效。 */
.mp-tq{font-weight:600}
.mp-tq-star{color:var(--tg-bi)}
.mp-tq-quan{color:var(--quan)}
.mp-tq-ke{color:var(--ke)}
/* 长段折叠：首句留在原地，其余收进 details。summary 做成小字按钮，不抢正文 */
.mp-fold{display:inline}
.mp-fold>summary{display:inline-block;cursor:pointer;list-style:none;margin-left:8px;padding:0 7px;border:1px solid var(--line);border-radius:999px;font-size:11px;color:var(--muted);background:var(--band)}
.mp-fold>summary::-webkit-details-marker{display:none}
.mp-fold>summary:hover{color:var(--ink);border-color:var(--lu)}
.mp-fold[open]>summary{color:var(--lu);border-color:var(--lu)}
.mp-fold-body{margin-top:6px}
.mp-foldbar{display:flex;align-items:center;gap:8px;justify-content:flex-end;margin-bottom:6px;font-size:11px;color:var(--muted)}
.mp-foldbar button{border:1px solid var(--line);background:var(--band);color:var(--muted);border-radius:999px;padding:1px 9px;font-size:11px;cursor:pointer}
.mp-foldbar button:hover{color:var(--ink);border-color:var(--lu)}
/* 一页读懂：报告顶部五条结论 */
.mp-outline{margin:12px 16px 0;border:1px solid var(--line);border-left:3px solid var(--lu);border-radius:8px;background:var(--card);padding:10px 12px}
.mp-outline-h{font-size:12px;font-weight:700;letter-spacing:.12em;color:var(--lu);margin-bottom:6px;font-family:system-ui,sans-serif}
.mp-outline-row{display:grid;grid-template-columns:56px minmax(0,1fr);gap:8px;padding:3px 0;font-size:13px;line-height:1.7;color:var(--ink2)}
.mp-outline-row b{color:var(--label);font-weight:600;font-family:system-ui,sans-serif}
/* 目录：锚点跳转；打印时隐藏 */
.mp-toc{display:flex;flex-wrap:wrap;gap:6px 10px;margin:10px 16px 0;padding:8px 10px;border:1px dashed var(--line);border-radius:8px;font-size:12px;font-family:system-ui,sans-serif}
.mp-toc a{color:var(--lu);text-decoration:none;border-bottom:1px dotted rgba(var(--lu-rgb),.5)}
.mp-toc a:hover{color:var(--ink)}
/* 证据卡：依据收进 details，默认收起，避免长报告被事实淹没 */
.mp-it-ev{margin-top:7px;border:1px solid var(--line);border-radius:6px;background:var(--band);font-size:12px;font-family:system-ui,sans-serif}
.mp-it-ev>summary{cursor:pointer;padding:6px 9px;color:var(--muted);list-style:none}
.mp-it-ev>summary::-webkit-details-marker{display:none}
.mp-it-ev>summary::before{content:'▸ ';color:var(--label)}
.mp-it-ev[open]>summary::before{content:'▾ '}
.mp-it-ev-body{padding:2px 9px 8px;display:flex;flex-direction:column;gap:4px}
.mp-it-ev-item{color:var(--ink2);line-height:1.7;padding-left:12px;position:relative}
.mp-it-ev-item::before{content:'·';position:absolute;left:2px;color:var(--label)}
.mp-it-ev-tech{margin-top:4px;color:var(--label);font-size:11px;letter-spacing:.06em}
/* 置信度标签 */
.mp-it-conf{font-size:11px;font-family:system-ui,sans-serif;border-radius:999px;padding:1px 8px;margin-left:6px;border:1px solid var(--line);color:var(--muted)}
.mp-it-conf.c-强{color:var(--lu);border-color:rgba(var(--lu-rgb),.4)}
.mp-it-conf.c-中{color:var(--label);border-color:var(--line)}
.mp-it-conf.c-弱{color:var(--red);border-color:rgba(var(--red-rgb),.4)}
/* 交叉验证：一个方面一张对照卡，八字与紫微左右并列，判断做成语气标签 */
.mp-cross{display:flex;flex-direction:column;gap:8px;font-family:system-ui,sans-serif}
.mp-cross-row{border:1px solid var(--line);border-radius:8px;background:var(--card);padding:9px 11px}
.mp-cross-h{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.mp-cross-l{font-size:13px;font-weight:700;color:var(--ink);letter-spacing:.02em}
.mp-cross-tag{font-size:11px;line-height:1.5;padding:1px 8px;border:1px solid currentColor;border-radius:999px;color:var(--muted)}
.mp-cross-tag.t-good{color:var(--lu)}
.mp-cross-tag.t-watch{color:var(--quan)}
.mp-cross-tag.t-alt{color:var(--ke)}
.mp-cross-b{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:4px 14px;margin-top:7px}
.mp-cross-cell{font-size:12.5px;line-height:1.75;color:var(--ink2)}
.mp-cross-cell b{display:block;font-size:10.5px;letter-spacing:.1em;color:var(--muted);font-weight:600;margin-bottom:1px}
.mp-cross-note{margin-top:7px;padding-top:6px;border-top:1px dashed var(--line);font-size:12px;line-height:1.7;color:var(--muted)}
/* 口径对照：结果下方一块可折叠的「换一个开关会变哪几个字」。
   默认收起，summary 一行给出「几组影响此盘」；展开后先列根因，再列连带分类。
   与盘面同一套变量，深色下只换变量；summary 保持 44px 触摸目标。 */
.mp-cdiff{margin:12px 0 0;border:1px solid var(--line);border-radius:10px;background:var(--card);overflow:hidden;font-family:system-ui,sans-serif}
.mp-cdiff>summary{display:flex;align-items:center;gap:8px;flex-wrap:wrap;min-height:44px;padding:8px 13px;cursor:pointer;list-style:none;color:var(--ink2);font-size:12.5px;line-height:1.6}
.mp-cdiff>summary::-webkit-details-marker{display:none}
.mp-cdiff>summary::before{content:'▸';color:var(--red);font-size:12px}
.mp-cdiff[open]>summary::before{content:'▾'}
.mp-cdiff-title{font-size:13px;font-weight:700;letter-spacing:.06em;color:var(--red)}
.mp-cdiff-lead{color:var(--muted)}
.mp-cdiff-more{margin-left:auto;color:var(--label);font-size:11.5px;white-space:nowrap}
.mp-cdiff[open] .mp-cdiff-more{display:none}
.mp-cdiff-body{padding:0 13px 12px;border-top:1px dashed var(--line)}
.mp-cdiff-row{padding:9px 0;border-bottom:1px dashed var(--line)}
.mp-cdiff-row:last-of-type{border-bottom:none}
.mp-cdiff-h{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}
.mp-cdiff-h b{font-size:12.5px;color:var(--ink);font-weight:700}
.mp-cdiff-count{margin-left:auto;font-size:11px;color:var(--muted);font-variant-numeric:tabular-nums}
.mp-cdiff-count.on{color:var(--red)}
.mp-cdiff-ab{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:5px;font-size:11.5px;color:var(--muted)}
.mp-cdiff-pill{border:1px solid var(--line);border-radius:999px;padding:1px 8px;background:var(--band)}
.mp-cdiff-pill.now{color:var(--lu);border-color:rgba(var(--lu-rgb),.4);background:color-mix(in srgb,var(--lu) 10%,transparent)}
.mp-cdiff-pill.alt{color:var(--red);border-color:rgba(var(--red-rgb),.4);background:color-mix(in srgb,var(--red) 8%,transparent)}
.mp-cdiff-arrow{color:var(--dimline)}
.mp-cdiff-roots{display:flex;flex-direction:column;gap:3px;margin-top:6px;font-size:12.5px;line-height:1.7}
.mp-cdiff-root{display:flex;align-items:baseline;gap:6px;flex-wrap:wrap}
.mp-cdiff-k{color:var(--label);font-size:11px;letter-spacing:.08em;min-width:2.2em}
.mp-cdiff-from{color:var(--ink2)}
.mp-cdiff-to{color:var(--ink);font-weight:700}
.mp-cdiff-cats{display:flex;flex-wrap:wrap;gap:4px 6px;margin-top:6px}
.mp-cdiff-cat{font-size:11px;color:var(--muted);border:1px solid var(--line);border-radius:999px;padding:0 7px;background:var(--band)}
.mp-cdiff-same{font-size:12px;color:var(--muted);margin-top:4px}
.mp-cview{width:100%;margin-top:7px;border-collapse:collapse;font-size:12px;line-height:1.6}
.mp-cview th,.mp-cview td{text-align:left;padding:3px 6px;border-bottom:1px dashed var(--line);vertical-align:top}
.mp-cview thead th{font-size:11px;font-weight:600;color:var(--label);letter-spacing:.04em;white-space:nowrap}
.mp-cview tbody th{font-weight:400;color:var(--muted);white-space:nowrap}
.mp-cview tbody td{color:var(--ink2);font-variant-numeric:tabular-nums}
.mp-cview tbody td:last-child{color:var(--ink);font-weight:700}
.mp-cdiff-note{margin-top:8px;padding-top:7px;border-top:1px dashed var(--line);font-size:11.5px;line-height:1.7;color:var(--muted)}
@media (max-width:640px){
  .mp-cdiff>summary{padding:8px 11px}
  /* 窄屏收起态只留标题与一句话总结；「展开」提示折行会把 summary 撑到 91px */
  .mp-cdiff-more{display:none}
  .mp-cdiff-body{padding:0 11px 10px}
  .mp-cdiff-h b{font-size:12px}
  .mp-cdiff-count{margin-left:0}
}
@media print{
  .mp-cdiff:not([open])>*{display:block!important}
  .mp-cdiff>summary{cursor:auto}
  .mp-cdiff-more{display:none}
  .mp-cdiff{break-inside:avoid}
}
/* 影子盘：ID + 版本 + 与上次同盘（同 baseId）的自动比对。
   ID 用等宽字体、可一键复制；比对默认只在版本变化或真有字段变化时展开。 */
/* 盘号：用户视图里唯一保留的复盘凭据。完整的影子盘（baseId / 指纹 / 同盘 diff）只在开发者视图出，
   这里只要一行小字，不能抢盘面和结论的视线。 */
.mp-shortid{margin:6px 0 0;font-size:11.5px;line-height:1.6;color:var(--faint);letter-spacing:.02em;font-family:system-ui,sans-serif}
/* 真太阳时修正：勾了开关、填了出生地之后，实际按几点起盘必须能看见——
   时柱是四柱里最容易「差一小时换一个盘」的一柱，修正不透明就等于不可核对。 */
.mp-solar{margin:6px 0 0;font-size:12px;line-height:1.75;color:var(--muted);font-family:system-ui,sans-serif}
.mp-solar b{color:var(--ink2);font-weight:600}
.mp-solar span{color:var(--faint)}
.mp-solar-dst{color:var(--env-warn);font-weight:600;margin-left:4px}
.mp-solar-why{display:inline;margin-left:6px}
.mp-solar-why>summary{cursor:pointer;list-style:none;color:var(--muted);border-bottom:1px dotted var(--line)}
.mp-solar-why>summary::-webkit-details-marker{display:none}
.mp-solar-why>div{margin-top:6px;padding:6px 9px;border-left:2px solid var(--line);font-size:11.5px;line-height:1.8;color:var(--muted)}
.mp-shadow{margin:12px 0 0;border:1px solid var(--line);border-radius:10px;background:var(--card);padding:9px 13px;font-family:system-ui,sans-serif}
.mp-shadow-head{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.mp-shadow-title{font-size:13px;font-weight:700;letter-spacing:.06em;color:var(--ke)}
.mp-shadow-id{font:600 13px/1.5 ui-monospace,SFMono-Regular,Consolas,monospace;color:var(--ink);letter-spacing:.04em;background:var(--band);border:1px solid var(--line);border-radius:6px;padding:1px 7px}
.mp-shadow-copy{margin-left:auto;min-height:40px;padding:0 12px;border:1px solid var(--line);border-radius:8px;background:var(--card);color:var(--ink2);font:inherit;font-size:12px;cursor:pointer}
.mp-shadow-copy:hover{border-color:var(--ke);color:var(--ke)}
.mp-shadow-copy:focus-visible{outline:2px solid var(--ke);outline-offset:2px}
.mp-shadow-meta{display:flex;flex-wrap:wrap;gap:2px 12px;margin-top:3px;font-size:11.5px;line-height:1.6;color:var(--muted)}
.mp-shadow-meta b{font-weight:600;color:var(--ink2)}
.mp-shadow-warn{margin-top:6px;padding:5px 8px;border-left:3px solid var(--quan);background:color-mix(in srgb,var(--quan) 8%,transparent);font-size:11.5px;line-height:1.65;color:var(--ink2)}
.mp-shadow-hint{margin-top:4px;font-size:11.5px;line-height:1.6;color:var(--muted)}
.mp-shadow-diff{margin-top:8px;border-top:1px dashed var(--line)}
.mp-shadow-diff>summary{display:flex;align-items:center;gap:8px;flex-wrap:wrap;min-height:44px;padding:4px 0 0;cursor:pointer;list-style:none;font-size:12.5px;color:var(--ink2)}
.mp-shadow-diff>summary::-webkit-details-marker{display:none}
.mp-shadow-diff>summary::before{content:'▸';color:var(--ke);font-size:12px}
.mp-shadow-diff[open]>summary::before{content:'▾'}
.mp-shadow-diff b{color:var(--ink);font-weight:700}
.mp-shadow-diff .tag{margin-left:auto;color:var(--muted);font-size:11px;white-space:nowrap}
.mp-shadow-diff .same{margin-top:4px;font-size:12px;color:var(--muted)}
.mp-shadow-diff .note{margin-top:8px;padding-top:6px;border-top:1px dashed var(--line);font-size:11.5px;line-height:1.7;color:var(--muted)}
/* 排盘句柄：追问同一张盘时复制给助手；本体是编码，提示不要公开贴出 */
.mp-handle{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:12px 0 0;padding:8px 13px;border:1px dashed var(--line);border-radius:10px;background:var(--band);font-family:system-ui,sans-serif}
.mp-handle-title{font-size:12.5px;font-weight:700;letter-spacing:.06em;color:var(--ink2)}
.mp-handle-code{flex:1 1 220px;min-width:0;font:12px/1.5 ui-monospace,SFMono-Regular,Consolas,monospace;color:var(--muted);overflow-wrap:anywhere}
.mp-handle-copy{flex:0 0 auto;min-height:40px;padding:0 12px;border:1px solid var(--line);border-radius:8px;background:var(--card);color:var(--ink2);font:inherit;font-size:12px;cursor:pointer}
.mp-handle-copy:hover{border-color:var(--ke);color:var(--ke)}
.mp-handle-copy:focus-visible{outline:2px solid var(--ke);outline-offset:2px}
.mp-handle-hint{flex-basis:100%;font-size:11.5px;line-height:1.6;color:var(--muted)}
.mp-revise{margin:12px 0 0;padding:9px 13px;border:1px solid var(--line);border-radius:10px;background:var(--band);font-family:system-ui,sans-serif}
.mp-revise-head{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}
.mp-revise-title{font-size:12.5px;font-weight:700;letter-spacing:.06em;color:var(--ke)}
.mp-revise-text{font-size:12px;line-height:1.6;color:var(--muted);overflow-wrap:anywhere}
.mp-revise-list{list-style:none;margin:6px 0 0;padding:0;display:grid;gap:3px}
.mp-revise-list li{display:flex;gap:8px;font-size:12.5px;line-height:1.6}
.mp-revise-list .k{flex:0 0 5.5em;color:var(--muted)}
.mp-revise-list .old{color:var(--muted)}
.mp-revise-list .new{color:var(--ink2);font-weight:600}
.mp-revise-ignored{margin:6px 0 0;font-size:11.5px;line-height:1.6;color:var(--muted)}
@media (max-width:640px){
  .mp-revise{padding:8px 11px}
  .mp-revise-list .k{flex-basis:4.5em}
}
@media print{
  .mp-revise{break-inside:avoid}
}
@media (max-width:640px){
  .mp-handle{padding:8px 11px}
  .mp-handle-copy{margin-left:0;min-height:44px}
}
@media print{
  .mp-handle-copy{display:none}
  .mp-handle{break-inside:avoid}
}
@media (max-width:640px){
  .mp-shadow{padding:8px 11px}
  .mp-shadow-copy{margin-left:0;min-height:44px}
  .mp-shadow-diff b{font-size:12px}
}
@media print{
  .mp-shadow-diff:not([open])>*{display:block!important}
  .mp-shadow-diff>summary{cursor:auto}
  .mp-shadow-copy{display:none}
  .mp-shadow{break-inside:avoid}
}
/* 推导链：结果顶部的入口，点开是右侧抽屉；每层可单独展开规则 / 输入 / 结果 / 出处。 */
.mp-trace-card{display:flex;align-items:center;gap:8px;flex-wrap:wrap;width:100%;margin:12px 0 0;padding:9px 13px;min-height:44px;border:1px solid var(--line);border-radius:10px;background:var(--band);color:var(--ink2);font:inherit;font-size:12.5px;line-height:1.6;text-align:left;cursor:pointer}
.mp-trace-card:hover{border-color:var(--ke)}
.mp-trace-card:focus-visible{outline:2px solid var(--ke);outline-offset:2px}
.mp-trace-title{font-size:13px;font-weight:700;letter-spacing:.06em;color:var(--ke)}
.mp-trace-flow{color:var(--muted)}
.mp-trace-count{margin-left:auto;color:var(--label);font-size:11.5px;white-space:nowrap}
.mp-trace-layer{position:fixed;inset:0;z-index:2147483000;display:none;font-family:system-ui,sans-serif;color:var(--ink)}
.mp-trace-layer.open{display:block}
.mp-trace-back{position:absolute;inset:0;background:rgba(20,18,12,.46)}
.mp-trace-drawer{position:absolute;top:0;right:0;bottom:0;width:min(440px,92vw);display:flex;flex-direction:column;background:var(--card);border-left:1px solid var(--line);box-shadow:-18px 0 40px -30px rgba(0,0,0,.6)}
.mp-trace-head{display:flex;align-items:flex-start;gap:10px;padding:14px 16px;border-bottom:1px solid var(--line);background:var(--band)}
.mp-trace-head b{display:block;font-size:15px;color:var(--ink);letter-spacing:.03em}
.mp-trace-head span{display:block;margin-top:2px;font-size:11.5px;line-height:1.6;color:var(--muted)}
.mp-trace-close{margin-left:auto;flex:0 0 auto;min-width:44px;min-height:44px;border:1px solid var(--line);border-radius:8px;background:var(--card);color:var(--ink2);font:inherit;font-size:16px;cursor:pointer}
.mp-trace-close:hover{border-color:var(--ke);color:var(--ke)}
.mp-trace-close:focus-visible{outline:2px solid var(--ke);outline-offset:2px}
.mp-trace-copy{margin-left:auto;flex:0 0 auto;min-height:44px;padding:0 12px;border:1px solid var(--line);border-radius:8px;background:var(--card);color:var(--ink2);font:inherit;font-size:12px;cursor:pointer}
.mp-trace-copy:hover{border-color:var(--ke);color:var(--ke)}
.mp-trace-copy:focus-visible{outline:2px solid var(--ke);outline-offset:2px}
.mp-trace-copy+.mp-trace-close{margin-left:0}
.mp-trace-body{flex:1;overflow:auto;padding:10px 14px 24px;overscroll-behavior:contain}
.mp-trace-step{margin:0 0 8px;border:1px solid var(--line);border-radius:10px;background:var(--bg);overflow:hidden}
.mp-trace-step>summary{display:flex;align-items:center;gap:8px;min-height:44px;padding:8px 11px;cursor:pointer;list-style:none}
.mp-trace-step>summary::-webkit-details-marker{display:none}
.mp-trace-step>summary::after{content:'▸';margin-left:8px;color:var(--dimline)}
.mp-trace-step[open]>summary::after{content:'▾'}
.mp-trace-no{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:999px;background:color-mix(in srgb,var(--ke) 14%,transparent);color:var(--ke);font-size:11.5px;font-weight:700}
.mp-trace-field{flex:0 0 auto;font-size:13px;font-weight:700;color:var(--ink)}
.mp-trace-res{min-width:0;margin-left:auto;max-width:56%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--muted);font-size:11.5px}
.mp-trace-detail{padding:0 11px 11px;border-top:1px dashed var(--line);font-size:12.5px;line-height:1.75}
.mp-trace-rule{margin-top:8px;color:var(--ink2)}
.mp-trace-rule b,.mp-trace-result b,.mp-trace-src b{display:inline-block;margin-right:6px;color:var(--label);font-size:10.5px;letter-spacing:.1em}
.mp-trace-inputs{display:grid;grid-template-columns:auto minmax(0,1fr);gap:2px 10px;margin:8px 0;padding:7px 9px;border:1px solid var(--hair);border-radius:8px;background:var(--band)}
.mp-trace-inputs dt{color:var(--label);font-size:11px}
.mp-trace-inputs dd{margin:0;color:var(--ink2);word-break:break-word}
.mp-trace-result{margin-top:8px;padding-top:7px;border-top:1px dashed var(--line);color:var(--ink)}
.mp-trace-src{margin-top:6px;color:var(--muted);font-size:11.5px}
@media (max-width:640px){
  .mp-trace-card{padding:8px 11px}
  .mp-trace-drawer{width:100vw;border-left:none}
  .mp-trace-head{padding:12px}
  .mp-trace-body{padding:8px 10px 24px}
  .mp-trace-res{max-width:46%}
}
@media print{
  .mp-trace-layer{display:none!important}
  .mp-trace-card{break-inside:avoid}
}
/* 三张表：横向可滚动，避免窄栏撑破 */
.mp-tables{border-top:1px solid var(--line);padding:12px 16px 4px;background:var(--card)}
.mp-table-wrap{margin-bottom:12px}
.mp-table-h{font-size:12px;font-weight:700;letter-spacing:.1em;color:var(--lu);margin-bottom:5px;font-family:system-ui,sans-serif}
.mp-table-scroll{overflow-x:auto;border:1px solid var(--line);border-radius:8px}
.mp-table{width:100%;border-collapse:collapse;font-size:12px;line-height:1.6;color:var(--ink2);font-family:system-ui,sans-serif}
.mp-table th,.mp-table td{padding:5px 9px;text-align:left;vertical-align:top;border-bottom:1px solid var(--line);white-space:nowrap}
/* 表头 11px 小字：用 ink2 而不是 label，浅色下 label 对 band 只有 3.5:1，读不清 */
.mp-table th{background:var(--band);color:var(--ink2);font-weight:600;font-size:11px;letter-spacing:.06em}
.mp-table tbody tr:last-child td{border-bottom:none}
.mp-table tbody tr:nth-child(even) td{background:rgba(0,0,0,.02)}
/* 打印：表格不撕页、目录隐藏、折叠的内容要展开 */
@media print{
  .mp-toc{display:none}
  .mp-it.folded .mp-it-wrap{display:block}
  .mp-table-scroll{overflow:visible}
  .mp-table th,.mp-table td{white-space:normal}
  .mp-table-wrap,.mp-it-sec,.mp-it-dim{break-inside:avoid}
  .mp-table-wrap{page-break-inside:avoid}
}
/* —— ≤640px：大运表 6 列排到 748px，窄屏只能看到左边一段且没有「还能滑」的提示，
   这里改成一列一张卡；目录横滑成胶囊、证据摘要与名词解释的点击区抬到 44px —— */
@media (max-width:640px){
  .mp-tables{padding:10px 11px 2px}
  .mp-table-wrap{margin-bottom:14px}
  .mp-table-scroll{overflow:visible;border:0;border-radius:0}
  .mp-table{display:block;width:100%}
  .mp-table thead{display:none}
  .mp-table tbody{display:block}
  .mp-table tr{display:block;border:1px solid var(--line);border-radius:8px;background:var(--card);padding:7px 10px;margin:0 0 8px}
  .mp-table td{display:grid;grid-template-columns:56px minmax(0,1fr);gap:8px;border-bottom:0;padding:2px 0;white-space:normal;font-size:12.5px;line-height:1.65}
  .mp-table td::before{content:attr(data-label);color:var(--muted);font-size:11px;line-height:1.9}
  .mp-table td:first-child{display:block;padding-bottom:3px;font-size:13px;font-weight:700;color:var(--ink)}
  .mp-table td:first-child::before{content:none}
  .mp-table tbody tr:nth-child(even) td{background:none}
  .mp-table tbody tr:last-child{margin-bottom:0}
  /* 对照卡：两列并排在 342px 里每边只剩 164px，竖排后标签跟正文走 */
  .mp-cross-b{grid-template-columns:1fr;gap:6px}
  .mp-cross-cell b{display:inline;margin-right:6px;letter-spacing:.06em}
  .mp-toc{flex-wrap:nowrap;overflow-x:auto;gap:8px;margin:10px 0 0;padding:6px 11px;border:0;border-bottom:1px solid var(--line);border-radius:0;scrollbar-width:none}
  .mp-toc::-webkit-scrollbar{display:none}
  .mp-toc a{flex:0 0 auto;display:inline-flex;align-items:center;min-height:44px;padding:0 12px;border:1px solid var(--line);border-radius:999px;color:var(--lu);text-decoration:none}
  .mp-toc a:hover{color:var(--ink)}
  .mp-it-ev>summary{display:flex;align-items:center;min-height:44px;padding:0 9px}
  .mp-it-gloss summary{display:flex;align-items:center;min-height:44px;margin-bottom:2px}
}
/* 容器查询版（dsh 侧栏 420px、窗口 1400px 时 @media 不会触发）：与上面同规则，不另立一套口径 */
@container (max-width:640px){
  .mp-tables{padding:10px 11px 2px}
  .mp-table-wrap{margin-bottom:14px}
  .mp-table-scroll{overflow:visible;border:0;border-radius:0}
  .mp-table{display:block;width:100%}
  .mp-table thead{display:none}
  .mp-table tbody{display:block}
  .mp-table tr{display:block;border:1px solid var(--line);border-radius:8px;background:var(--card);padding:7px 10px;margin:0 0 8px}
  .mp-table td{display:grid;grid-template-columns:56px minmax(0,1fr);gap:8px;border-bottom:0;padding:2px 0;white-space:normal;font-size:12.5px;line-height:1.65}
  .mp-table td::before{content:attr(data-label);color:var(--muted);font-size:11px;line-height:1.9}
  .mp-table td:first-child{display:block;padding-bottom:3px;font-size:13px;font-weight:700;color:var(--ink)}
  .mp-table td:first-child::before{content:none}
  .mp-table tbody tr:nth-child(even) td{background:none}
  .mp-table tbody tr:last-child{margin-bottom:0}
  .mp-cross-b{grid-template-columns:1fr;gap:6px}
  .mp-cross-cell b{display:inline;margin-right:6px;letter-spacing:.06em}
  .mp-toc{flex-wrap:nowrap;overflow-x:auto;gap:8px;margin:10px 0 0;padding:6px 11px;border:0;border-bottom:1px solid var(--line);border-radius:0;scrollbar-width:none}
  .mp-toc::-webkit-scrollbar{display:none}
  .mp-toc a{flex:0 0 auto;display:inline-flex;align-items:center;min-height:44px;padding:0 12px;border:1px solid var(--line);border-radius:999px;color:var(--lu);text-decoration:none}
  .mp-toc a:hover{color:var(--ink)}
  .mp-it-ev>summary{display:flex;align-items:center;min-height:44px;padding:0 9px}
  .mp-it-gloss summary{display:flex;align-items:center;min-height:44px;margin-bottom:2px}
}
/* 追问结果 */
.mp-fu{margin:12px 16px;border:1px solid var(--line);border-left:3px solid var(--lu);border-radius:8px;background:var(--card);padding:10px 12px;font-size:13px;line-height:1.8;color:var(--ink2)}
.mp-fu.miss{border-left-color:var(--red)}
.mp-fu-h{font-size:12px;font-weight:700;letter-spacing:.08em;color:var(--lu);margin-bottom:4px;font-family:system-ui,sans-serif}
.mp-fu.miss .mp-fu-h{color:var(--red)}
.mp-fu-ev{margin-top:5px;font-size:12px;color:var(--muted);font-family:system-ui,sans-serif}
.mp-quick{margin:12px 16px;border:1px solid var(--line);border-radius:8px;background:var(--card);padding:12px 14px}
/* 择日候选比较：只在给了候选日时出表；窄屏横向滚动，不把理由挤成竖排 */
.mp-zr{margin:12px 16px;border:1px solid var(--line);border-radius:8px;background:var(--card);padding:12px 14px;font-family:system-ui,sans-serif}
.mp-zr-h{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;margin-bottom:8px}
.mp-zr-h b{font-size:14px;color:var(--red)}
.mp-zr-h span{font-size:12px;color:var(--muted)}
.mp-zr-lead{font-size:13px;color:var(--ink);margin-bottom:8px}
.mp-zr-lead b{color:var(--red)}
.mp-zr-go{display:inline-block;margin:0 0 8px 8px;padding:3px 10px;font-size:11.5px;color:var(--red);background:var(--soft);border:1px solid var(--line);border-radius:14px;cursor:pointer;vertical-align:1px}
.mp-zr-go:hover{background:var(--hover);border-color:var(--red)}
.mp-zr-go .mp-zr-go-d{color:var(--ink2)}
.mp-zr-t{width:100%;border-collapse:collapse;font-size:12px;line-height:1.7}
.mp-zr-t th,.mp-zr-t td{text-align:left;padding:5px 7px;border-bottom:1px dashed var(--line);vertical-align:top}
.mp-zr-t thead th{font-size:11px;color:var(--muted);font-weight:600;white-space:nowrap}
.mp-zr-t tbody th{font-weight:600;color:var(--ink);white-space:nowrap}
.mp-zr-t tbody th em,.mp-zr-t tbody td em{display:block;font-style:normal;font-size:11px;color:var(--muted);font-weight:400}
.mp-zr-t tbody td b{color:var(--ink2)}
.mp-zr-t tbody tr.top{background:color-mix(in srgb,var(--red) 7%,transparent)}
.mp-zr-t tbody tr.off{opacity:.72}
.mp-zr-best{display:inline-block;margin-left:6px;padding:0 5px;border-radius:3px;background:var(--red);color:var(--on-accent);font-size:10px;font-style:normal;line-height:16px;vertical-align:1px}
.mp-zr-score{font-variant-numeric:tabular-nums;font-weight:700;color:var(--ink)}
/* 候选日评分条：数字之外加一根相对本组最优的横条，谁高一目了然。
   推荐走绿、回避走红、其余走弱化色；被排除的日子透明度降低，但条还在，能看出差多少。 */
.mp-zr-scorecell{min-width:86px}
.mp-zr-scorebar{height:5px;border-radius:2px;background:color-mix(in srgb,var(--ink) 8%,transparent);margin-top:4px;overflow:hidden}
.mp-zr-scorebar i{display:block;height:100%;border-radius:2px;background:var(--muted)}
.mp-zr-scorebar i.good{background:var(--lu)}
.mp-zr-scorebar i.bad{background:var(--ji)}
/* 最优行如果是「推荐」，条仍走绿（与结论色一致），不用主题红去盖它 */
tr.top .mp-zr-scorebar i.good{background:var(--lu)}
.mp-zr-v{display:inline-block;padding:0 6px;border-radius:3px;border:1px solid var(--line);font-size:11px;white-space:nowrap}
.mp-zr-v.good{color:var(--lu);border-color:var(--lu)}
.mp-zr-v.bad{color:var(--ji);border-color:var(--ji)}
.mp-zr-why{color:var(--ink2);min-width:180px}
.mp-zr-lists{display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:9px;font-size:11.5px;color:var(--ink2)}
.mp-zr-lists em{font-style:normal;color:var(--muted);margin-right:4px}
.mp-zr-note{margin:6px 0 0;font-size:11px;color:var(--muted);line-height:1.7}
/* 首屏耗时：只回显本机实测，低调放在结果底部 */
.mp-perf{margin:10px 0 0;font-size:11px;line-height:1.7;color:var(--muted);font-family:system-ui,sans-serif;font-variant-numeric:tabular-nums}
@media (max-width:640px){.mp-zr{margin:10px;padding:10px;overflow-x:auto}.mp-zr-t{min-width:560px}}
.mp-cg{margin:12px 16px;border:1px solid var(--line);border-radius:8px;background:var(--card);padding:12px 14px;font-family:system-ui,sans-serif}
.mp-cg-h{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;margin-bottom:9px}
.mp-cg-h b{font-size:13px;color:var(--ink);font-weight:600}
.mp-cg-h span{font-size:11.5px;color:var(--muted)}
.mp-cg-w{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1px;background:var(--line);border:1px solid var(--line);border-radius:6px;overflow:hidden}
.mp-cg .cg-cell{background:var(--card);padding:7px 9px}
.mp-cg .cg-cell em{display:block;font-style:normal;font-size:10.5px;color:var(--muted);margin-bottom:2px}
.mp-cg .cg-cell b{font-size:13.5px;color:var(--ink);font-weight:600;font-variant-numeric:tabular-nums}
.mp-cg-tot{display:flex;align-items:baseline;gap:8px;margin:10px 0 4px}
.mp-cg-tot em{font-style:normal;font-size:11px;color:var(--muted)}
.mp-cg-tot b{font-size:19px;color:var(--lu);font-weight:700;letter-spacing:.02em}
.mp-cg-tot i{font-style:normal;font-size:10.5px;color:var(--muted);border:1px solid var(--line);border-radius:999px;padding:1px 7px}
.mp-cg-song{margin-top:8px;padding:10px 12px;border-left:3px solid var(--quan);background:var(--band);border-radius:0 6px 6px 0}
.mp-cg-song-h{font-size:11px;color:var(--muted);margin-bottom:5px}
.mp-cg-verse{font-family:var(--kai,system-ui),serif;font-size:15px;line-height:2;color:var(--ink);letter-spacing:.03em}
.mp-cg-verse span{display:block}
.mp-cg-miss{color:var(--muted);font-size:12.5px}
.mp-cg-plain{margin-top:7px;font-size:12.5px;line-height:1.85;color:var(--ink2)}
.mp-cg-plain em,.mp-cg-band em{font-style:normal;font-size:10.5px;color:var(--muted);border:1px solid var(--line);border-radius:3px;padding:0 4px;margin-right:6px;vertical-align:1px}
.mp-cg-band{margin-top:8px;font-size:12.5px;line-height:1.8;color:var(--ink2)}
/* 八字卡内嵌称骨：常开亮色卡，金色系压过周围的灰调盘面 */
.mp-bzcg{margin-top:12px;border:2px solid color-mix(in srgb,var(--gold) 72%,var(--lu));border-radius:10px;padding:12px 14px;background:linear-gradient(135deg,color-mix(in srgb,var(--gold) 13%,var(--card)),var(--card) 58%);box-shadow:0 2px 10px color-mix(in srgb,var(--gold) 30%,transparent)}
.mp-bzcg-h{display:flex;align-items:center;gap:8px;margin-bottom:6px;flex-direction:row}
.mp-bzcg-h b{font-size:14px;color:var(--gold);font-weight:700;letter-spacing:.04em}
.mp-bzcg-tag{font-style:normal;font-size:10px;color:var(--on-accent);border:none;background:color-mix(in srgb,var(--gold) 78%,var(--lu));border-radius:99px;padding:1px 8px}
.mp-bzcg-hero{display:flex;align-items:baseline;gap:10px;margin:2px 0 4px}
.mp-bzcg-hero b{font-size:30px;color:var(--gold);font-weight:700;letter-spacing:.02em}
.mp-bzcg-bandchip{font-style:normal;font-size:12px;font-weight:700;color:var(--cg-on);border-radius:99px;padding:3px 12px}
.mp-bzcg-bandchip.band-top{background:var(--cg-top-b)}
.mp-bzcg-bandchip.band-good{background:var(--cg-good-b)}
.mp-bzcg-bandchip.band-mid{background:var(--cg-mid-b)}
.mp-bzcg-bandchip.band-weak{background:var(--cg-weak-b)}
.mp-bzcg-bandchip.band-low{background:var(--cg-low-b)}
.mp-bzcg-lunar{font-size:11px;color:var(--muted);margin-top:4px}
.mp-bzcg-ws{display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:5px;font-size:12.5px;color:var(--ink2)}
.mp-bzcg-ws b{color:var(--gold);font-weight:700}
.mp-bzcg-song{margin-top:8px;padding:8px 11px;border-left:3px solid var(--gold);background:color-mix(in srgb,var(--gold) 12%,var(--band));border-radius:0 6px 6px 0;font-family:var(--kai,system-ui),serif;font-size:14px;line-height:1.9;color:var(--ink)}
.mp-bzcg-plain{margin-top:6px;font-size:12px;line-height:1.8;color:var(--ink2)}
.mp-bzcg-plain em{font-style:normal;font-size:10.5px;color:var(--gold);border:1px solid var(--gold);border-radius:99px;padding:1px 7px;margin-right:6px;opacity:.9}
.mp-bzcg-band{margin-top:7px;font-size:12.5px;line-height:1.8;color:var(--ink);font-weight:500}
.mp-bzcg-note{margin-top:7px;font-size:11px;color:var(--muted)}
/* 婚姻层：与称骨的金色区分开，用暖红；过去年份压暗，避免与「往后看」混在一起 */
.mp-mar{margin-top:12px;border:1px solid color-mix(in srgb,var(--red) 42%,var(--line));border-radius:10px;padding:11px 13px;background:color-mix(in srgb,var(--red) 5%,var(--band))}
.mp-mar-h{display:flex;align-items:center;gap:8px;margin-bottom:4px;flex-direction:row}
.mp-mar-h b{font-size:14px;color:var(--red);font-weight:700;letter-spacing:.04em}
.mp-mar-tag{font-style:normal;font-size:11px;font-weight:700;color:var(--on-accent);border-radius:99px;padding:2px 9px;background:color-mix(in srgb,var(--red) 76%,var(--lu))}
.mp-mar-yrs{display:flex;flex-wrap:wrap;gap:6px;margin:7px 0 8px}
.mp-mar-y{font-size:12px;padding:2px 9px;border:1px solid color-mix(in srgb,var(--red) 38%,var(--line));border-radius:99px;color:var(--ink)}
.mp-mar-y em{font-style:normal;font-size:10.5px;color:var(--muted);margin-left:4px}
.mp-mar-y.past{opacity:.5}
.mp-mar-y.crit{border-style:dashed}
.mp-mar-key{margin:-1px 0 7px;font-size:11px;line-height:1.6;color:var(--muted)}
.mp-mar-lines{margin:0;padding-left:18px;font-size:12.5px;line-height:1.85;color:var(--ink2)}
.mp-mar-b{margin-top:7px;font-size:11px;color:var(--muted)}
.mp-mar-b summary{cursor:pointer}
.mp-life{margin-top:12px;border:1px solid color-mix(in srgb,var(--ke) 40%,var(--line));border-radius:10px;padding:11px 13px;background:color-mix(in srgb,var(--ke) 5%,var(--band))}
.mp-life-h{display:flex;align-items:center;gap:8px;margin-bottom:7px;flex-direction:row}
.mp-life-h b{font-size:14px;color:var(--ke);font-weight:700;letter-spacing:.04em}
.mp-life-tag{font-style:normal;font-size:11px;color:var(--muted)}
.mp-life-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:8px;align-items:start}
.mp-life-f{padding:8px 10px;border-radius:7px;background:var(--card);border:1px solid var(--hair)}
.mp-life-f>b{display:block;font-size:12px;font-weight:700;color:var(--ke);margin-bottom:4px;letter-spacing:.06em}
.mp-life-f p{margin:0 0 3px;font-size:12px;line-height:1.7;color:var(--ink2)}
.mp-life-f p:last-child{margin-bottom:0}
.mp-life-f p:first-of-type{color:var(--ink)}
.mp-life-b{margin-top:7px;font-size:11px;color:var(--muted)}
.mp-life-b summary{cursor:pointer}
.mp-cg-note{margin-top:9px;padding-top:8px;border-top:1px dashed var(--line);font-size:11px;line-height:1.7;color:var(--muted)}
@media print{.mp-cg{break-inside:avoid}}
@media (max-width:640px){.mp-cg-w{grid-template-columns:repeat(2,minmax(0,1fr))}}
.mp-quick-h{font-size:13px;color:var(--lu);margin-bottom:6px;font-family:system-ui,sans-serif}
.mp-cli{margin:10px 0;padding:10px 12px;border:1px solid var(--line);border-radius:10px;background:var(--card)}
.mp-cli-h{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--ink)}
.mp-cli-h b{font-size:13px}
.mp-cli-k{font-weight:700;color:var(--lu)}
.mp-cli-p{margin-left:auto;font-size:11.5px;color:var(--quan);background:var(--bg);border:1px solid var(--line);border-radius:999px;padding:1px 8px}
.mp-cli-bar{position:relative;margin:9px 0 4px;height:8px;border-radius:999px;background:linear-gradient(90deg,var(--quan) 0%,var(--line) 50%,var(--ji) 100%)}
.mp-cli-bar i{position:absolute;top:-3px;width:14px;height:14px;margin-left:-7px;border-radius:50%;background:var(--card);border:2px solid var(--ink);box-shadow:0 0 0 2px var(--card)}
.mp-cli-axis{display:flex;justify-content:space-between;font-size:11px;color:var(--ink3);margin-bottom:8px}
.mp-cli-row{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;font-size:12.5px;color:var(--ink2)}
.mp-cli-row em{font-style:normal;color:var(--ink3)}
.mp-cli-row b{color:var(--ink)}
.mp-cli-narr{margin-top:8px;font-size:13px;line-height:1.85;color:var(--ink2);border-left:2px solid var(--quan);padding-left:9px}
.mp-qt{margin-top:10px;padding-top:9px;border-top:1px dashed var(--line)}
.mp-qt-h{display:flex;gap:8px;align-items:baseline;font-size:12.5px}
.mp-qt-h b{color:var(--ink);letter-spacing:.02em}
.mp-qt-h span{color:var(--ink2)}
.mp-qt-y{display:flex;gap:6px;align-items:center;margin-top:6px;font-size:12.5px;color:var(--ink2);flex-wrap:wrap}
.mp-qt-y em{font-style:normal;color:var(--ink3)}
.mp-qt-y b{font-family:var(--fx);font-size:15px;color:var(--lu);font-weight:600;line-height:1.1}
.mp-qt-y b.first{color:var(--ji);border-bottom:2px solid var(--ji);padding-bottom:1px}
.mp-qt-q{margin-top:6px;font-size:12.5px;line-height:1.8;color:var(--ink2);font-family:var(--fx)}
.mp-qt-q span{display:block;font-size:11px;color:var(--ink3);font-family:var(--sans);margin-top:2px}
.mp-cl{margin-top:12px;padding:10px 12px 8px;border-left:2px solid var(--quan);border-radius:0 8px 8px 0;
  background:color-mix(in srgb,var(--band) 72%,transparent)}
.mp-cl-h{display:flex;gap:8px;align-items:baseline;font-size:12.5px;margin-bottom:7px}
.mp-cl-h b{color:var(--ink);letter-spacing:.06em}
.mp-cl-h span{color:var(--ink3);font-size:11.5px}
.mp-cl-e{padding:8px 0;border-top:1px dashed var(--hair)}
.mp-cl-e:first-of-type{border-top:0;padding-top:0}
.mp-cl-t b{font-family:var(--fx);font-size:13px;color:var(--lu);font-weight:600;letter-spacing:.03em}
.mp-cl-q{font-family:var(--fx);font-size:14px;line-height:2;color:var(--ink);margin-top:3px;letter-spacing:.02em;
  padding-left:1.05em;text-indent:-1.05em}
.mp-cl-p{font-size:12px;line-height:1.9;color:var(--ink2);margin-top:3px}
@media print{.mp-cl{break-inside:avoid}}
@media print{.mp-cli{break-inside:avoid}}
/* —— 起名评估卡片 —— */
.mp-nm{margin:12px 16px;border:1px solid var(--line);border-radius:8px;background:var(--card);padding:12px 14px;font-family:system-ui,sans-serif}
.mp-nm-h{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;border-bottom:1px solid var(--hair);padding-bottom:8px;margin-bottom:10px}
.mp-nm-h b{font-size:17px;color:var(--ink);font-weight:700}
.mp-nm-h i{font-style:normal;font-size:12px;color:var(--muted)}
.mp-nm-row{display:grid;grid-template-columns:52px 1fr;gap:10px;align-items:start;padding:8px 0;border-bottom:1px dashed var(--hair)}
.mp-nm-row:last-of-type{border-bottom:0}
.mp-nm-ch{font-size:30px;line-height:1.1;font-family:var(--fx);text-align:center;color:var(--ink)}
.mp-nm-b{min-width:0}
.mp-nm-t{display:flex;align-items:center;gap:7px;flex-wrap:wrap;font-size:12.5px;color:var(--ink2)}
.mp-nm-el{font-size:11.5px;border:1px solid currentColor;border-radius:999px;padding:0 7px;line-height:1.7}
.mp-nm-fit{font-size:11px;border-radius:999px;padding:0 7px;line-height:1.7;border:1px solid var(--line);color:var(--muted)}
.mp-nm-fit.ok{color:var(--lu);border-color:var(--lu)}
.mp-nm-fit.no{color:var(--ji);border-color:var(--ji)}
.mp-nm-m{margin-top:3px;font-size:12.5px;line-height:1.75;color:var(--ink2)}
.mp-nm-sug{margin-top:4px;font-size:12px;color:var(--muted)}
.mp-nm-sug b{font-weight:600;color:var(--ink2);margin-right:4px}
.mp-nm-sug span{white-space:nowrap;margin-right:7px}
.mp-nm-verd{margin-top:10px;padding:8px 10px;border-left:2px solid var(--quan);background:var(--band);font-size:12.5px;line-height:1.8;color:var(--ink2)}
.mp-nm-note{margin-top:8px;font-size:11.5px;line-height:1.8;color:var(--faint)}
.mp-nm-cand{margin-top:6px;border-top:1px solid var(--hair)}
.mp-nm-els{display:flex;gap:4px;align-items:center}
.mp-nm-c{display:grid;grid-template-columns:104px max-content minmax(0,1fr);gap:9px;align-items:center;padding:7px 0;border-bottom:1px dashed var(--hair);font-size:13.5px;color:var(--ink)}
.mp-nm-c:last-child{border-bottom:0}
.mp-nm-c b{font-family:var(--fx);font-size:16.5px;font-weight:600;white-space:nowrap;letter-spacing:.5px}
.mp-nm-c em{font-style:normal;font-size:11.5px;line-height:1.7;color:var(--muted);font-family:var(--sans)}
.mp-nm-wu{margin-top:10px;border-top:1px solid var(--hair);padding-top:9px}
.mp-nm-wu-h{display:flex;align-items:baseline;gap:9px;font-size:12.5px;color:var(--ink2)}
.mp-nm-wu-h b{font-weight:700;letter-spacing:.18em}
.mp-nm-wu-h i{font-style:normal;font-size:11px;color:var(--faint)}
.mp-nm-wu-rows{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;margin:7px 0 6px}
.mp-nm-wu-c{border:1px solid var(--line);border-radius:6px;padding:5px 6px;text-align:center;background:var(--band)}
.mp-nm-wu-c em{display:block;font-style:normal;font-size:10.5px;color:var(--muted);letter-spacing:.06em}
.mp-nm-wu-c b{display:block;font-size:16px;line-height:1.35;color:var(--ink);font-family:var(--sans)}
.mp-nm-wu-c i{display:block;font-style:normal;font-size:10px;line-height:1.5;color:var(--faint);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mp-nm-wu-c.is-ok{border-color:var(--lu)}
.mp-nm-wu-c.is-ok b{color:var(--lu)}
.mp-nm-wu-c.is-half{border-color:var(--quan)}
.mp-nm-wu-c.is-half b{color:var(--quan)}
.mp-nm-wu-c.is-bad b{color:var(--ji)}
.mp-nm-ph{margin-top:9px;font-size:12.5px;line-height:1.8;color:var(--ink2)}
.mp-nm-ph b{font-weight:700;letter-spacing:.18em;margin-right:6px}
.mp-nm-ph em{font-style:normal;color:var(--muted);margin-left:6px;font-family:var(--sans);font-size:11.5px}
.mp-nm-ph-lv{font-size:11px;border-radius:999px;padding:0 7px;line-height:1.7;border:1px solid var(--line);color:var(--muted)}
.mp-nm-ph-lv.ok{color:var(--lu);border-color:var(--lu)}
.mp-nm-ph-lv.warn{color:var(--quan);border-color:var(--quan)}
.mp-nm-ph-lv.bad{color:var(--ji);border-color:var(--ji)}
.mp-nm-ph-i{display:inline-block;margin:2px 6px 0 0;font-size:11.5px;color:var(--muted)}
.mp-nm-ph-i:before{content:'·';margin-right:3px;color:var(--faint)}
@media print{.mp-nm{break-inside:avoid}}
.mp-quick-pre{margin:0;white-space:pre-wrap;word-break:break-word;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:13px;line-height:1.9;color:var(--ink2)}
/* —— 风水卡片：八宅八向 / 门主灶 / 玄空九宫 ——
   此前风水结果只是一段等宽文本，「巽8/6/3」要靠读的人自己脑补方位。
   现在摆成后天八卦 3×3：玄空每宫依次是运/山/向三星，当运高亮；
   八宅每宫是星名与吉凶。颜色只取共享变量，深色与打印不另写规则。 */
.mp-fs .mp-quick-h{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}
.mp-fs-sub{font-size:11.5px;color:var(--muted);font-family:var(--sans)}
.mp-fs-chips{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}
.mp-fs-chip{font-size:11.5px;line-height:1.8;border:1px solid var(--line);border-radius:999px;padding:0 9px;color:var(--muted);background:var(--band);font-family:var(--sans)}
.mp-fs-chip.ok{color:var(--lu);border-color:color-mix(in srgb,var(--lu) 40%,var(--line))}
.mp-fs-key{margin:0 0 6px;font-size:11px;color:var(--faint);font-family:var(--sans)}
.mp-fs-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1px;background:var(--line);border:1px solid var(--line);border-radius:6px;overflow:hidden;margin-bottom:10px}
.mp-fs-cell{background:var(--card);padding:7px 9px;display:flex;flex-direction:column;gap:6px;min-height:56px}
.mp-fs-cell.center{background:var(--band)}
.mp-fs-top{display:flex;align-items:baseline;gap:6px;min-width:0}
.mp-fs-gua{font-family:var(--fx);font-size:15px;font-weight:700;line-height:1;color:var(--ink)}
.mp-fs-dir{font-size:10.5px;color:var(--muted);font-family:var(--sans);white-space:nowrap}
.mp-fs-star{margin-left:auto;font-size:12px;color:var(--ink2);font-family:var(--sans);white-space:nowrap}
.mp-fs-star em{font-style:normal;font-size:10px;margin-left:4px;padding:0 5px;border:1px solid currentColor;border-radius:999px;line-height:1.6;vertical-align:1px}
.mp-fs-star em.ok{color:var(--lu)}
.mp-fs-star em.bad{color:var(--ji)}
.mp-fs-nums{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;font-family:var(--sans);font-variant-numeric:tabular-nums}
.mp-fs-nums span{text-align:center;font-size:13px;line-height:1.7;border:1px solid var(--hair);border-radius:4px;color:var(--ink2)}
.mp-fs-nums span.on{background:var(--tri);border-color:var(--quan);color:var(--quan);font-weight:700}
.mp-fs-facts{margin:0;display:flex;flex-direction:column;gap:4px}
.mp-fs-row{display:grid;grid-template-columns:64px minmax(0,1fr);gap:8px;font-size:12px;line-height:1.75}
.mp-fs-row dt{margin:0;color:var(--muted);font-family:var(--sans)}
.mp-fs-row dd{margin:0;color:var(--ink2);word-break:break-word}
.mp-fs-note{margin-top:9px;padding-top:8px;border-top:1px dashed var(--line);font-size:11px;line-height:1.7;color:var(--muted)}
@media print{.mp-fs{break-inside:avoid}}
@media (max-width:420px){.mp-fs-cell{padding:6px}.mp-fs-gua{font-size:14px}.mp-fs-nums span{font-size:12px}}
/* —— 十六型人格卡片 ——
   旧版是「四行细条 + 段落堆叠」：字小、无层级，看着像一份导出的文档。
   现在按「类型抬头 → 四维瓦片 → 一句 → 优势/留意 → 功能链 → 场景段」分层，
   四维用左右双极加取值条，颜色只取共享变量，深色与打印都不用另写规则。 */
.mp-mb{margin:12px 16px;border:1px solid var(--line);border-radius:12px;background:var(--card);box-shadow:var(--shadow);overflow:hidden;font-family:var(--sans)}
.mp-mb-h{display:flex;flex-direction:row;align-items:center;gap:14px;flex-wrap:wrap;padding:15px 18px 14px;
  background:linear-gradient(135deg,var(--sel),var(--band) 64%,var(--card));border-bottom:1px solid var(--hair)}
.mp-mb-code{font-family:var(--fx);font-size:32px;font-weight:700;line-height:1;letter-spacing:.12em;color:var(--ink)}
.mp-mb-meta{display:flex;flex-direction:column;gap:3px;min-width:0}
.mp-mb-meta b{font-size:14.5px;font-weight:600;color:var(--ink);letter-spacing:.04em}
.mp-mb-meta i{font-style:normal;font-size:12px;line-height:1.5;color:var(--muted)}
.mp-mb-count{margin-left:auto;padding:3px 10px;border:1px solid var(--line);border-radius:999px;background:var(--card);color:var(--muted);font-size:11.5px;white-space:nowrap}
.mp-mb-body{padding:14px 18px 16px}
.mp-mb-dims{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.mp-mb-dim{border:1px solid var(--hair);border-radius:10px;background:var(--band);padding:9px 11px 10px}
.mp-mb-dh{display:flex;align-items:baseline;gap:6px;font-size:11.5px;color:var(--muted)}
.mp-mb-dh b{font-family:var(--fx);font-size:17px;font-weight:600;line-height:1.1;letter-spacing:.08em;color:var(--faint)}
.mp-mb-dh b.on{color:var(--ink)}
.mp-mb-dh em{font-style:normal;margin:0 auto;font-size:11.5px;letter-spacing:.06em}
.mp-mb-bar{position:relative;height:7px;border-radius:4px;background:var(--hair);margin:7px 0 6px;overflow:hidden}
.mp-mb-bar::after{content:"";position:absolute;left:50%;top:-1px;bottom:-1px;width:1px;background:color-mix(in srgb,var(--line) 70%,transparent)}
.mp-mb-bar em{position:absolute;top:0;bottom:0;background:linear-gradient(90deg,var(--quan),color-mix(in srgb,var(--quan) 55%,var(--card)));border-radius:4px}
.mp-mb-bar.l em{left:0}
.mp-mb-bar.r em{right:0;background:linear-gradient(270deg,var(--quan),color-mix(in srgb,var(--quan) 55%,var(--card)))}
.mp-mb-df{font-size:11.5px;color:var(--ink2);font-variant-numeric:tabular-nums}
.mp-mb-ds{margin-top:2px;font-size:11.5px;line-height:1.7;color:var(--muted)}
.mp-mb-sec{margin-top:11px;font-size:12.5px;line-height:1.85;color:var(--ink2)}
.mp-mb-sec em{display:inline-block;margin-right:7px;padding:0 7px;border:1px solid var(--hair);border-radius:5px;background:var(--band);color:var(--muted);font-size:11px;font-style:normal;letter-spacing:.08em}
.mp-mb-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:11px}
.mp-mb-two>div{border:1px solid var(--hair);border-left:3px solid var(--br-good);border-radius:8px;background:var(--card);padding:8px 10px;font-size:12.5px;line-height:1.8;color:var(--ink2)}
.mp-mb-two>div+div{border-left-color:var(--br-bad)}
.mp-mb-two b{display:block;margin-bottom:2px;font-size:11.5px;font-weight:600;letter-spacing:.08em;color:var(--br-good)}
.mp-mb-two>div+div b{color:var(--br-bad)}
.mp-mb-fn{display:flex;flex-wrap:wrap;gap:6px;margin-top:7px}
.mp-mb-fn span{font-size:11.5px;border:1px solid var(--line);border-radius:999px;background:var(--card);padding:2px 9px;color:var(--ink2)}
.mp-mb-fn span.lead{border-color:var(--quan);background:color-mix(in srgb,var(--quan) 9%,var(--card));color:var(--quan);font-weight:600}
.mp-mb-fn span b{font-weight:600;margin-right:4px}
.mp-mb-note{margin:12px 18px 14px;padding-top:10px;font-size:11px;line-height:1.7;color:var(--muted);border-top:1px solid var(--hair)}
.mp-mb-paper{margin:12px 16px;border:1px solid var(--line);border-radius:12px;background:var(--card);box-shadow:var(--shadow);overflow:hidden;font-family:var(--sans)}
.mp-mb-paper ol{counter-reset:q;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 20px;
  margin:0;padding:12px 18px 14px;list-style:none;font-size:12.5px;line-height:1.7;color:var(--ink2)}
.mp-mb-paper li{counter-increment:q;position:relative;padding:0 0 6px 26px;border-bottom:1px dashed var(--hair)}
.mp-mb-paper li::before{content:counter(q);position:absolute;left:0;top:1px;display:flex;align-items:center;justify-content:center;
  width:19px;height:19px;border:1px solid var(--hair);border-radius:50%;background:var(--band);color:var(--muted);font-size:10.5px;font-variant-numeric:tabular-nums}
.mp-mb-paper .mp-mb-note{margin:0 18px 14px}
@media (max-width:640px){.mp-mb-dims,.mp-mb-two,.mp-mb-paper ol{grid-template-columns:1fr}.mp-mb-code{font-size:26px}.mp-mb-body{padding:12px 14px 14px}.mp-mb-h{padding:13px 14px 12px}}
@media print{.mp-mb{break-inside:avoid}}
/* —— 黄历卡片 —— */
.mp-al{margin:12px 16px;border:1px solid var(--line);border-radius:8px;background:var(--card);padding:12px 14px;font-family:system-ui,sans-serif}
.mp-al-h{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;border-bottom:1px solid var(--hair);padding-bottom:8px;margin-bottom:9px}
.mp-al-h b{font-size:18px;color:var(--ink);font-weight:700;font-variant-numeric:tabular-nums}
.mp-al-h i{font-style:normal;font-size:12px;color:var(--muted)}
.mp-al-gz{font-size:12.5px;color:var(--ink2);margin-bottom:9px;display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.mp-al-badge{font-size:11px;border:1px solid var(--line);border-radius:999px;padding:1px 8px}
.mp-al-badge.good{color:var(--lu);border-color:var(--lu)}
.mp-al-badge.bad{color:var(--ji);border-color:var(--ji)}
.mp-al-yiji{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:6px 0 9px}
.mp-al-col em,.mp-al-row>em{font-style:normal;font-size:10.5px;color:var(--muted);display:block;margin-bottom:4px}
.mp-al-chips{display:flex;flex-wrap:wrap;gap:4px}
.mp-al-chip{font-size:11.5px;padding:1px 7px;border:1px solid var(--line);border-radius:999px;color:var(--ink2);white-space:nowrap}
.mp-al-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1px;background:var(--line);border:1px solid var(--line);border-radius:6px;overflow:hidden;margin:8px 0}
.mp-al-cell{background:var(--card);padding:6px 8px;min-width:0}
.mp-al-cell em{display:block;font-style:normal;font-size:10.5px;color:var(--muted);margin-bottom:2px}
.mp-al-cell b{font-size:13px;font-weight:600;color:var(--ink);line-height:1.6}
.mp-al-cells{display:flex;flex-wrap:wrap;gap:8px}
.mp-al-cells .mp-al-cell{flex:1 1 45%}
.mp-xl-s{margin:6px 0;font-size:12.5px;line-height:1.8;color:var(--ink2)}
.mp-xl-s em{font-style:normal;font-weight:600;color:var(--red);margin-right:6px}
.mp-xl-s span{display:block;color:var(--muted);font-size:11.5px;margin-left:2em}
.mp-st-stars{letter-spacing:1px;color:var(--lu);font-size:12px;margin-right:6px}
.mp-st-dim{color:var(--ink2);font-weight:500;font-size:12.5px;line-height:1.8}
.mp-al-cell b{font-size:12.5px;color:var(--ink);font-weight:600;line-height:1.45;display:block}
.mp-al-row{margin:9px 0}
/* 十二时辰吉凶时间带（使用者反馈「文字有点多、看一会迷糊」）：原来 4 列小字改成一条 12 格连续带，
   吉=绿底、凶=灰底红字，当值时辰加粗描边。鼠标悬停仍有完整吉凶与倾向；窄屏自动换 6 列。 */
.mp-al-hours{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:3px}
.mp-al-hour{display:flex;flex-direction:column;align-items:center;gap:1px;border:1px solid var(--hair);border-radius:5px;padding:4px 1px;font-size:11px;color:var(--ink2);background:var(--band);text-align:center;line-height:1.5}
.mp-al-hour i{font-style:normal;font-weight:700;font-size:12px;color:var(--ink)}
.mp-al-hour em{font-style:normal;color:var(--muted);font-size:10px}
.mp-al-hour b{font-weight:500;font-size:10px}
.mp-al-hour u{text-decoration:none;font-size:10px;font-weight:600}
.mp-al-hour.good{background:color-mix(in srgb,var(--lu) 12%,var(--band));border-color:color-mix(in srgb,var(--lu) 45%,transparent);color:var(--lu)}
.mp-al-hour.good i,.mp-al-hour.good b{color:var(--lu)}
.mp-al-hour.bad{background:color-mix(in srgb,var(--ji) 5%,var(--band))}
.mp-al-hour.bad u{color:var(--ji)}
/* 月历格子可点：点击跳到那一天（app.js 的 data-alm-date 分支接），当 hover 提示 */
.mp-al-mcell{cursor:pointer}
.mp-al-mcell:hover{border-color:var(--lu);background:color-mix(in srgb,var(--lu) 6%,var(--card))}
.mp-al-mcell:focus-visible{outline:2px solid var(--lu);outline-offset:1px}
/* 值日吉凶色点：黄道绿 / 黑道红，点在日号左侧；图例写在月历底部 */
.mp-al-mcell .god-dot{display:inline-block;width:5px;height:5px;border-radius:50%;margin-right:3px;vertical-align:2px}
.mp-al-mcell .god-dot.g{background:var(--lu)}
.mp-al-mcell .god-dot.b{background:var(--ji)}
.mp-al-month-legend{font-size:10px;color:var(--muted);margin-top:5px}
.mp-al-month-legend i{display:inline-block;width:5px;height:5px;border-radius:50%;margin:0 3px 0 8px}
.mp-al-month-legend i.g{background:var(--lu)}.mp-al-month-legend i.b{background:var(--ji)}
/* 当下时辰：仅当卡片日期就是今天时高亮，告诉读者「现在走到哪一格」 */
.mp-al-hour.now{outline:2px solid var(--red);outline-offset:-1px;font-weight:700}
.mp-al-hour.now i::after{content:'·今';font-size:9px;color:var(--red);font-weight:500}
@media (max-width:640px){.mp-al-hours{grid-template-columns:repeat(6,minmax(0,1fr))}}
.mp-al-adv .mp-al-adv-txt{font-size:11px;line-height:1.75;color:var(--ink2);display:block}
.mp-al-adv .mp-al-adv-txt::first-letter{color:var(--quan)}
.mp-al-goodh{margin:-2px 0 8px;font-size:12px;color:var(--ink2)}
.mp-al-goodh b{color:var(--lu);font-weight:600;margin:0 6px 0 4px}
.mp-al-goodh span{color:var(--muted);font-size:11px}
.mp-al-month{margin:8px 0;border:1px solid var(--hair);border-radius:8px;padding:7px 8px;background:var(--band)}
.mp-al-month-head{font-size:11px;color:var(--muted);margin-bottom:6px}
.mp-al-month-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px}
.mp-al-mcell{display:flex;flex-direction:column;gap:1px;border:1px solid var(--hair);border-radius:5px;padding:3px 4px;font-size:10.5px;line-height:1.35;min-height:46px;background:var(--card)}
.mp-al-mcell b{font-size:12px;color:var(--ink);font-weight:600}
.mp-al-mcell span{color:var(--muted);font-size:9.5px}
.mp-al-mcell em{font-style:normal;display:flex;flex-wrap:wrap;gap:2px;margin-top:auto}
.mp-al-mcell em i{font-style:normal;font-size:9px;border-radius:3px;padding:0 3px;line-height:1.4}
.mp-al-mcell em i.term{background:var(--quan);color:var(--on-accent)}
.mp-al-mcell em i.rest{background:var(--ji);color:var(--on-accent)}
.mp-al-mcell em i.work{background:var(--warn);color:var(--on-accent)}
.mp-al-mcell em i.fest{background:var(--band);color:var(--quan);border:1px solid var(--hair)}
.mp-al-mcell.weekend b{color:var(--ji)}
.mp-al-mcell.weekend span{color:var(--ji)}
.mp-al-mcell.rest{background:color-mix(in srgb,var(--ji) 8%,var(--card))}
.mp-al-mcell.rest b{color:var(--ji)}
.mp-al-mcell.work{background:color-mix(in srgb,var(--warn) 8%,var(--card))}
.mp-al-mcell.term{border-color:var(--quan)}
.mp-al-mcell.today{outline:2px solid var(--quan);outline-offset:-1px;background:color-mix(in srgb,var(--quan) 10%,var(--card))}
.mp-al-hex{margin-top:8px;font-size:12px;color:var(--ink2)}
.mp-al-hex b{color:var(--quan)}
.mp-al-note{margin-top:9px;padding-top:8px;border-top:1px dashed var(--line);font-size:11px;line-height:1.7;color:var(--muted)}
@media print{.mp-al{break-inside:avoid}}
@media (max-width:640px){.mp-al{margin:10px;padding:10px}.mp-al-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.mp-al-yiji{grid-template-columns:1fr}}.mp-quick-pre{margin:0;white-space:pre-wrap;word-break:break-word;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:13px;line-height:1.9;color:var(--ink2)}
.mp-it-dis{padding:11px 16px;border-top:1px solid var(--line);background:var(--band);font-size:12px;line-height:1.75;color:var(--muted);font-family:system-ui,sans-serif}

/* —— 竖屏（≤640px）：盘面重排为竖向卡片，页面不横向滚动 —— */
@media (max-width:640px){
  .pp-modes{flex-wrap:wrap}
  .pp-modes label{padding:6px 16px}
  .pp-soon{margin-left:0;padding:6px 10px;width:100%;border-top:1px solid var(--line)}
  /* 紫微：竖屏保持 4×4 宫盘（宫位相对位置是三合/对宫的核心，不可丢），宫内改竖向紧凑排版 */
  .pp-grid{grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(4,minmax(0,auto));gap:0;padding:0;--zw-l1:12px;--zw-l2:10.5px;--zw-l3:10px;--zw-l4:10px}
  .pp-cell{min-height:0;padding:3px 2px 4px;border-radius:0}
  .pp-center{grid-column:2/4;grid-row:2/4;order:0;border-radius:0;padding:5px 3px;gap:2px}
  .pp-center .ct-t1{font-size:12px;margin-bottom:2px;letter-spacing:.02em}
  .pp-center .ct-t2{font-size:9px;line-height:1.4}
  .pp-center .ct-t3{font-size:10.5px;letter-spacing:.16em;margin:2px 0}
  .pp-center .ct-t4{font-size:9px;line-height:1.45}
  .pp-center .pp-legend{font-size:10px;gap:4px;margin-top:3px;flex-wrap:wrap;line-height:1.4}
  /* 星曜竖排堆叠：字号走四级变量，竖屏压小一档 */
  .pp-stars{flex-direction:column;flex-wrap:nowrap;align-items:flex-start;justify-content:flex-start;gap:1px;line-height:1.4;min-height:0}
  .pp-st.main{font-size:var(--zw-l1)}
  .pp-st.good,.pp-st.bad,.pp-st.aux{font-size:var(--zw-l2)}
  .pp-st.minor{font-size:var(--zw-l3)}
  .pp-m{font-size:10px;padding:0 1px;vertical-align:0}
  .pp-b{font-size:10px;margin-left:3px;opacity:.9}
  .pp-ages{font-size:var(--zw-l4);line-height:1.45;margin-top:2px;word-break:break-all}
  .pp-foot{font-size:var(--zw-l4);line-height:1.4;gap:2px}
  .pp-foot .ft-pn{font-size:11px}
  /* 详情面板：竖屏下要接得住 4×4 网格之外的全部信息 */
  .pp-detail{padding:9px 10px 11px}
  .pp-detail .dt-dh b{font-size:14.5px}
  .pp-detail .dt-dh span{font-size:11.5px}
  .pp-detail .dt-dr{font-size:13px;line-height:1.9}
  .pp-detail .dt-dr{grid-template-columns:54px minmax(0,1fr)}
  .pp-detail .dt-dr .dt-k{font-size:11.5px}
  .pp-detail .dt-st .dt-br{font-size:11px}
  /* 流月/流日/流时：窄屏一行放不下「命宫+四化」，四化另起一行 */
  .pp-flow .flow-row{grid-template-columns:64px minmax(0,1fr);gap:1px 8px;padding:7px 9px}
  .pp-flow .flow-row .flow-m{grid-column:1/-1}
  /* 八字：四柱保持四列并排（参考命书版式），只收紧字号与行距，不折行 */
  .pp-bz{font-size:11.5px}
  .pp-bz th,.pp-bz td{padding:4px 1px}
  .pp-bz th:first-child,.pp-bz td.bz-lbl{width:38px}
  .pp-bz td.bz-lbl{font-size:10.5px}
  .pp-bz .bz-big{font-size:23px}
  .pp-bz .bz-cg{font-size:10px;line-height:1.45}
  .pp-bz .pp-ss{font-size:10px;line-height:1.4}
  .pp-bz td.bz-wxs{font-size:11px;line-height:1.8}
  .pp-bz td.bz-wxs i{margin:0 5px}
  .pp-bz td.bz-wxs i em{font-size:10px}
  .pp-bz th{font-size:11.5px}
  /* 六爻：列宽收紧，爻线自适应拉长；卦纸卡单列 */
  .mp-ly{padding:12px 12px 10px}
  .mp-ly-day{margin-left:0}
  .mp-hy-wrap{grid-template-columns:1fr;gap:12px}
  .mp-hy-box{min-width:0;width:100%}
  .mp-hy-row{grid-template-columns:16px 30px minmax(56px,1fr) 46px 42px 32px;gap:6px;font-size:12.5px}
  .mp-hy-sy{width:16px;height:16px;font-size:9.5px}
  .mp-hy-row.hy-plain{grid-template-columns:30px minmax(0,1fr)}
  /* 爻线是 SVG：宽度交给容器（flex:1），高度仍由尺寸类决定 */
  .mp-hex{width:100%;max-width:104px;min-width:56px;height:12px;flex:1 1 auto}
  .mp-hex.sm{max-width:74px;min-width:52px;height:10px}
  .mp-hex.md{max-width:88px;min-width:56px;height:11px}
  /* 梅花：主卦通栏，四张小卡并排 */
  .mp-mh{padding:10px}
  .mp-mh-main{grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
  .mp-mh-main>.mp-hexbox:first-child{grid-column:1/-1;grid-row:auto;padding:12px 14px 13px}
  .mp-hexbox.hb-mini{min-width:0;padding:10px 10px 11px}
  /* 大六壬：天地盘改 3 列卡片流，总览置顶 */
  .mp-dl{padding:10px}
  .mp-dl-sc-c{min-width:88px;padding:8px 12px}
  .mp-dl-sk-c{min-width:70px;padding:6px 8px 7px}
  .mp-dl-pan2{grid-template-columns:repeat(3,1fr);grid-template-rows:none}
  .mp-dl-pc{grid-row:auto!important;grid-column:auto!important;min-height:76px}
  .mp-dl-c{grid-row:auto!important;grid-column:1/-1!important;order:-1}
  /* 塔罗 */
  .mp-tt{padding:10px}
  .mp-tt-grid{grid-template-columns:repeat(auto-fit,minmax(150px,1fr))}
  /* 解析与详解：收窄内边距、行距放宽便于竖屏阅读 */
  .mp-it-head,.mp-it-lead,.mp-it-body,.mp-it-secs,.mp-it-dis,.mp-it-ask{padding-left:11px;padding-right:11px}
  .mp-it-head{min-height:46px}
  .mp-it-hint{margin-left:0;flex-basis:100%}
  .mp-it-dlabel{font-size:15px}
  .mp-it-dtext,.mp-it-stext,.mp-it-adv{font-size:13.5px;line-height:1.95}
  .mp-it-adv{padding:9px 10px}
}
/* —— 以下 @container 版本与上方 @media 同规则 ——
   媒体查询按「视口宽度」判断，dsh 桌面侧栏是「容器窄但视口宽」（如侧栏 420px、窗口 1400px），
   @media 不会触发，盘面会用桌面排版挤成一团。.pp 已声明 container-type:inline-size，
   这里改按容器宽度判断，侧栏、独立页、手机三处排版一致。 */
@container (max-width:640px){
  .pp-modes{flex-wrap:wrap}
  .pp-modes label{padding:6px 16px}
  .pp-soon{margin-left:0;padding:6px 10px;width:100%;border-top:1px solid var(--line)}
  /* 紫微：保持 4×4 宫盘（宫位相对位置是三合/对宫的核心，不可丢），宫内竖向紧凑排版 */
  .pp-grid{grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(4,minmax(0,auto));gap:0;padding:0}
  .pp-cell{min-height:0;padding:3px 2px 4px;border-radius:0}
  .pp-center{grid-column:2/4;grid-row:2/4;order:0;border-radius:0;padding:5px 3px;gap:2px}
  .pp-center .ct-t1{font-size:12px;margin-bottom:2px;letter-spacing:.02em}
  .pp-center .ct-t2{font-size:9px;line-height:1.4}
  .pp-center .ct-t3{font-size:10.5px;letter-spacing:.16em;margin:2px 0}
  .pp-center .ct-t4{font-size:9px;line-height:1.45}
  .pp-center .pp-legend{font-size:10px;gap:4px;margin-top:3px;flex-wrap:wrap;line-height:1.4}
  .pp-stars{flex-direction:column;flex-wrap:nowrap;align-items:flex-start;justify-content:flex-start;gap:1px;font-size:11px;line-height:1.4;min-height:0}
  .pp-st.main{font-size:11px}
  .pp-st.good,.pp-st.bad,.pp-st.aux{font-size:10.5px}
  .pp-m{font-size:10px;padding:0 1px;vertical-align:0}
  .pp-b{font-size:10px;margin-left:3px;opacity:.9}
  .pp-ages{font-size:10px;line-height:1.45;margin-top:2px;word-break:break-all}
  .pp-foot{font-size:10px;line-height:1.4;gap:2px}
  .pp-foot .ft-pn{font-size:11px}
  .pp-detail{padding:9px 10px 11px}
  .pp-detail .dt-dh b{font-size:14.5px}
  .pp-detail .dt-dh span{font-size:11.5px}
  .pp-detail .dt-dr{font-size:13px;line-height:1.9}
  .pp-detail .dt-dr{grid-template-columns:54px minmax(0,1fr)}
  .pp-detail .dt-dr .dt-k{font-size:11.5px}
  .pp-detail .dt-st .dt-br{font-size:11px}
  .pp-flow .flow-row{grid-template-columns:64px minmax(0,1fr);gap:1px 8px;padding:7px 9px}
  .pp-flow .flow-row .flow-m{grid-column:1/-1}
  .pp-bz{font-size:11.5px}
  .pp-bz th,.pp-bz td{padding:4px 1px}
  .pp-bz th:first-child,.pp-bz td.bz-lbl{width:38px}
  .pp-bz td.bz-lbl{font-size:10.5px}
  .pp-bz .bz-big{font-size:23px}
  .pp-bz .bz-cg{font-size:10px;line-height:1.45}
  .pp-bz .pp-ss{font-size:10px;line-height:1.4}
  .pp-bz td.bz-wxs{font-size:11px;line-height:1.8}
  .pp-bz td.bz-wxs i{margin:0 5px}
  .pp-bz td.bz-wxs i em{font-size:10px}
  .pp-bz th{font-size:11.5px}
  .mp-hy-wrap{gap:14px}
  .mp-hy-box{min-width:0;width:100%}
  .mp-hy-row{grid-template-columns:14px 32px minmax(64px,1fr) 46px 42px 32px;gap:6px;font-size:12.5px}
  .mp-hy-row.hy-plain{grid-template-columns:32px minmax(72px,1fr)}
  /* 爻线是 SVG：宽度交给容器（flex:1），高度仍由尺寸类决定 */
  .mp-hex{width:100%;max-width:104px;min-width:56px;height:12px;flex:1 1 auto}
  .mp-hex.sm{max-width:74px;min-width:52px;height:10px}
  .mp-hex.md{max-width:88px;min-width:56px;height:11px}
  .mp-mh{padding:10px}
  .mp-mh-main{gap:12px}
  .mp-hexbox.hb-mini{min-width:100px}
  .mp-dl{padding:10px}
  .mp-dl-sc-c{min-width:88px;padding:8px 12px}
  .mp-dl-sk-c{min-width:70px;padding:6px 8px 7px}
  .mp-dl-pan2{grid-template-columns:repeat(3,1fr);grid-template-rows:none}
  .mp-dl-pc{grid-row:auto!important;grid-column:auto!important;min-height:76px}
  .mp-dl-c{grid-row:auto!important;grid-column:1/-1!important;order:-1}
  .mp-tt{padding:10px}
  .mp-tt-grid{grid-template-columns:repeat(auto-fit,minmax(150px,1fr))}
  .mp-it-head,.mp-it-lead,.mp-it-body,.mp-it-secs,.mp-it-dis,.mp-it-ask{padding-left:11px;padding-right:11px}
  .mp-it-head{min-height:46px}
  .mp-it-hint{margin-left:0;flex-basis:100%}
  .mp-it-dlabel{font-size:15px}
  .mp-it-dtext,.mp-it-stext,.mp-it-adv{font-size:13.5px;line-height:1.95}
  .mp-it-adv{padding:9px 10px}
}
@media (max-width:430px){
  /* 窄屏手机：紫微仍保持 4×4 宫盘（相对位置不可丢），进一步收紧宫内字号与间距 */
  .pp-cell{padding:2px 1px 3px}
  .pp-st.main{font-size:11px}
  .pp-st.good,.pp-st.bad,.pp-st.aux{font-size:10px}
  .pp-foot .ft-pn{font-size:10px}
  .pp-center .ct-t1{font-size:11px}
  .pp-center .ct-t2,.pp-center .ct-t4{font-size:10px}
  .mp-dl-sc-c{min-width:80px}
  /* 六爻盘：六列固定宽 + 间隙最窄也要 260px，而 320px 屏下 .mp-hy 内容区只有 232px，
     会溢出 28px。这里把六列压到 206px、间隙让到 4px（合计 226px），
     同时把 .mp-hy-box 的左右内边距从 16 收到 10 再腾出 12px。 */
  .mp-ly{padding:10px 10px 8px}
  .mp-ly-tags{padding:2px 10px}
  .mp-ly-row{grid-template-columns:36px minmax(0,1fr);gap:6px}
  .mp-hy-box{padding:10px 10px 12px}
  .mp-hy-row{grid-template-columns:16px 30px minmax(56px,1fr) 42px 38px 28px;gap:4px;font-size:11.5px}
  .mp-hy-row.hy-plain{grid-template-columns:28px minmax(0,1fr);gap:6px}
  .mp-mh-main{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
}
/* 容器查询版：极窄侧栏 / 小屏手机（与上方 @media 同规则） */
@container (max-width:430px){
  .pp-cell{padding:2px 1px 3px}
  .pp-st.main{font-size:11px}
  .pp-st.good,.pp-st.bad,.pp-st.aux{font-size:10px}
  .pp-foot .ft-pn{font-size:10px}
  .pp-center .ct-t1{font-size:11px}
  .pp-center .ct-t2,.pp-center .ct-t4{font-size:10px}
  .mp-dl-sc-c{min-width:80px}
  /* 六爻盘：六列固定宽 + 间隙最窄也要 260px，而 320px 屏下 .mp-hy 内容区只有 232px，
     会溢出 28px。这里把六列压到 206px、间隙让到 4px（合计 226px），
     同时把 .mp-hy-box 的左右内边距从 16 收到 10 再腾出 12px。 */
  .mp-ly{padding:10px 10px 8px}
  .mp-ly-tags{padding:2px 10px}
  .mp-ly-row{grid-template-columns:36px minmax(0,1fr);gap:6px}
  .mp-hy-box{padding:10px 10px 12px}
  .mp-hy-row{grid-template-columns:16px 30px minmax(56px,1fr) 42px 38px 28px;gap:4px;font-size:11.5px}
  .mp-hy-row.hy-plain{grid-template-columns:28px minmax(0,1fr);gap:6px}
  .mp-mh-main{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
}
/* ── 我的命盘（本机档案）──
   照市面排盘 App 的「命盘列表」做：一张卡一个人，点卡直接出盘，
   改名/置顶/删除收在卡片右上角，hover 或键盘聚焦才出现——平时不占视觉。 */
.mp-prof{margin:0 0 14px;font-family:system-ui,-apple-system,"Microsoft YaHei",sans-serif}
.mp-prof-h{display:flex;align-items:center;gap:8px;margin-bottom:7px}
.mp-prof-h b{font-size:13.5px;color:var(--ink);letter-spacing:.02em}
.mp-prof-h .mp-prof-sub{font-size:11.5px;color:var(--muted)}
.mp-prof-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(164px,1fr));gap:8px}
.mp-prof-card{position:relative;border:1px solid var(--line);border-radius:12px;background:var(--card);transition:border-color .12s,box-shadow .12s}
.mp-prof-card:hover,.mp-prof-card:focus-within{border-color:var(--red);box-shadow:0 1px 2px rgba(35,28,18,.06)}
.mp-prof-card.pinned{border-color:var(--quan)}
.mp-prof-use{display:flex;flex-direction:column;gap:2px;width:100%;text-align:left;background:transparent;border:none;
  padding:9px 10px;cursor:pointer;color:inherit;font:inherit;line-height:1.4}
.mp-prof-nm{display:flex;align-items:center;gap:5px;font-size:13.5px;font-weight:600;color:var(--ink);
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding-right:52px}
.mp-prof-nm .sx{font-size:11px;font-weight:400;color:var(--muted)}
.mp-prof-sys{align-self:flex-start;font-size:10.5px;line-height:16px;padding:0 6px;border-radius:8px;
  background:var(--tri);color:var(--quan);border:1px solid color-mix(in srgb,var(--quan) 28%,transparent)}
.mp-prof-bd{font-size:11.5px;color:var(--ink2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mp-prof-at{font-size:11px;color:var(--faint)}
.mp-prof-ops{position:absolute;top:6px;right:6px;display:none;gap:4px}
.mp-prof-card:hover .mp-prof-ops,.mp-prof-card:focus-within .mp-prof-ops{display:flex}
.mp-prof-ops button{font:inherit;font-size:10.5px;line-height:18px;padding:0 6px;border-radius:6px;cursor:pointer;
  border:1px solid var(--line);background:var(--card);color:var(--muted)}
.mp-prof-ops button:hover{color:var(--red);border-color:var(--red)}
.mp-prof-ops button.on{color:var(--quan);border-color:var(--quan)}
/* 触屏没有 hover：改名/置顶/删除若只靠悬停出现，手机上永远点不到，所以常驻 */
@media (hover:none){.mp-prof-ops{display:flex}.mp-prof-nm{padding-right:0}}
.mp-prof-empty{margin:0;padding:10px 12px;border:1px solid var(--hair,var(--line));border-radius:10px;background:var(--panel2);
  font-size:12px;color:var(--muted);background:var(--band)}
.mp-prof-bar{display:flex;align-items:center;gap:8px;margin-top:9px;flex-wrap:wrap}
.mp-prof-bar input{font:inherit;font-size:12.5px;padding:6px 9px;border-radius:9px;border:1px solid var(--line);
  background:var(--card);color:var(--ink);min-width:0;flex:1 1 150px;max-width:220px}
.mp-prof-bar button{font:inherit;font-size:12.5px;padding:6px 12px;border-radius:9px;cursor:pointer;
  border:1px solid var(--red);background:var(--red);color:var(--on-accent)}
.mp-prof-bar button.ghost{background:transparent;color:var(--muted);border-color:var(--line)}
.mp-prof-bar .mp-prof-tip{font-size:11.5px;color:var(--muted)}
@media (max-width:360px){.mp-prof-list{grid-template-columns:repeat(auto-fill,minmax(140px,1fr))}}

/* 减少动态效果偏好：本面板所有过渡一律退化为即时（不覆盖用户系统设置） */
@media (prefers-reduced-motion: reduce){
  .pp *,.mp-it *,.mp-al *,.mp-btn,.mp-chip{transition:none!important;animation:none!important}
}
/* 大表行 hover：只提底色不加位移，行高稳定不被打断 */
.pp table tbody tr{transition:background var(--dur-fast) var(--ease)}
.pp table tbody tr:hover{background:var(--hover)}
/* 结果卡阴影分层：默认最轻，hover 时浮起一档（只对可交互的卡，避免整页抖动） */
.pp{transition:box-shadow var(--dur) var(--ease)}

/* —— 「显示设置」分组（group_fxp / group_4hb / group_3hp）——
   纯 CSS 显隐：勾了盘面立刻变，不重排盘、不进引擎、不进工具 schema。
   复选框必须是 .pp 的直接子元素，才能用 ~ 命中后面的 .pp-body / .pp-zhlegend。
   组1/组2 默认勾（:not(:checked) 才隐藏），组3 默认不勾（:checked 才增强，默认盘观感不变）。 */
.pp-disp{font-family:var(--sans);border-bottom:1px solid var(--line);background:var(--band);font-size:12px}
.pp-disp>summary{cursor:pointer;padding:5px 12px;color:var(--muted);user-select:none;list-style:none;min-height:32px;display:flex;align-items:center}
.pp-disp>summary::-webkit-details-marker{display:none}
.pp-disp>summary::before{content:"▸";margin-right:6px;font-size:10px;color:var(--label)}
.pp-disp[open]>summary::before{content:"▾"}
.pp-disp-g{display:flex;flex-wrap:wrap;gap:2px 14px;padding:3px 12px 8px;border-top:1px dashed var(--hair)}
/* 三档预设（P1-19）：预设只是开关集合的宏，不新增任何渲染逻辑 */
.pp-preset{display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:7px 12px 1px;font-size:11.5px;color:var(--label)}
.pp-preset span{letter-spacing:.06em}
.pp-preset button{font:inherit;font-size:11.5px;padding:2px 11px;border:1px solid var(--line);border-radius:999px;background:var(--card);color:var(--ink2);cursor:pointer;min-height:26px}
.pp-preset button:hover{border-color:var(--lu)}
.pp-preset button.on{background:var(--lu);color:var(--on-accent);border-color:var(--lu)}
.pp-disp-g>span{width:100%;font-size:11px;color:var(--label);letter-spacing:.06em;margin-bottom:1px}
.pp-disp label{display:inline-flex;align-items:center;gap:5px;cursor:pointer;color:var(--ink2);user-select:none;padding:2px 0;min-height:26px}
.pp-disp-box{width:13px;height:13px;border:1px solid var(--line);border-radius:3px;background:var(--card);display:inline-block;flex:none}
.pp-disp label:hover .pp-disp-box{border-color:var(--lu)}
/* 勾选态：17 条 :checked 各自点亮自己 label 的方框（复选框与 .pp-disp 同为 .pp 直接子元素） */
#ppm-d-ss:checked~.pp-disp label[for="ppm-d-ss"] .pp-disp-box,
#ppm-d-sbg:checked~.pp-disp label[for="ppm-d-sbg"] .pp-disp-box,
#ppm-d-zha:checked~.pp-disp label[for="ppm-d-zha"] .pp-disp-box,
#ppm-d-ages:checked~.pp-disp label[for="ppm-d-ages"] .pp-disp-box,
#ppm-d-sizhu:checked~.pp-disp label[for="ppm-d-sizhu"] .pp-disp-box,
#ppm-d-small:checked~.pp-disp label[for="ppm-d-small"] .pp-disp-box,
#ppm-d-shen:checked~.pp-disp label[for="ppm-d-shen"] .pp-disp-box,
#ppm-d-hua:checked~.pp-disp label[for="ppm-d-hua"] .pp-disp-box,
#ppm-d-sf:checked~.pp-disp label[for="ppm-d-sf"] .pp-disp-box,
#ppm-d-laiyin:checked~.pp-disp label[for="ppm-d-laiyin"] .pp-disp-box,
#ppm-d-zha-bold:checked~.pp-disp label[for="ppm-d-zha-bold"] .pp-disp-box,
#ppm-d-bad-ink:checked~.pp-disp label[for="ppm-d-bad-ink"] .pp-disp-box,
#ppm-d-bold:checked~.pp-disp label[for="ppm-d-bold"] .pp-disp-box,
#ppm-d-hs:checked~.pp-disp label[for="ppm-d-hs"] .pp-disp-box,
#ppm-d-rigan:checked~.pp-disp label[for="ppm-d-rigan"] .pp-disp-box,
#ppm-d-njq:checked~.pp-disp label[for="ppm-d-njq"] .pp-disp-box,
#ppm-d-tjz:checked~.pp-disp label[for="ppm-d-tjz"] .pp-disp-box{background:var(--lu);border-color:var(--lu);box-shadow:inset 0 0 0 2px var(--card)}
/* 组1 飞星派显示（默认全勾，取消才隐藏） */
#ppm-d-ss:not(:checked)~.pp-body .pp-ss-txt{display:none}
#ppm-d-sbg:not(:checked)~.pp-body .pp-st.st-sbg{display:none}
#ppm-d-zha:not(:checked)~.pp-body .pp-zha{display:none}
#ppm-d-zha:not(:checked)~.pp-zhlegend{display:none}
#ppm-d-ages:not(:checked)~.pp-body .pp-ages{display:none}
#ppm-d-sizhu:not(:checked)~.pp-body .ct-t3{display:none}
/* 非节气四柱行：默认隐藏，勾 ppm-d-njq 才显示（纯增强，不改默认观感） */
.ct-t3nj{font-size:11.5px;letter-spacing:.2em;font-weight:500;color:var(--muted)}
.ct-t3nj .nj-tag{font-style:normal;letter-spacing:.08em;font-size:10px;color:var(--lu);border:1px solid currentColor;border-radius:3px;padding:0 3px;margin-left:6px;vertical-align:1px}
#ppm-d-njq:not(:checked)~.pp-body .ct-t3nj{display:none}
/* 太极点转换信息：详情面板「太极转换」行，默认隐藏，勾 ppm-d-tjz 才显示 */
#ppm-d-tjz:not(:checked)~.pp-body .pp-detail .dt-taiji{display:none}
/* 组2 四化派显示（默认全勾，取消才隐藏） */
#ppm-d-small:not(:checked)~.pp-body .pp-st.aux,#ppm-d-small:not(:checked)~.pp-body .pp-st.minor{display:none}
#ppm-d-shen:not(:checked)~.pp-body .pp-shen::after{display:none}
#ppm-d-hua:not(:checked)~.pp-body .pp-m{display:none}
#ppm-d-sf:not(:checked)~.pp-body .pp-cell.pp-tri{background:var(--bg)}
#ppm-d-sf:not(:checked)~.pp-body .pp-cell.pp-link{background:var(--bg);box-shadow:none}
#ppm-d-sf:not(:checked)~.pp-body svg.pp-sf{display:none}
/* 组3 限流盘增强（默认不勾，勾了才生效；不改默认盘观感） */
#ppm-d-zha-bold:checked~.pp-body .pp-zha .z-shaft{stroke-width:2.8}
#ppm-d-bad-ink:checked~.pp-body .pp-st.bad{color:var(--ink)}
#ppm-d-bad-ink:checked~.pp-body .pp-st.bad::before{content:none}
#ppm-d-bold:checked~.pp-body .pp-st.main,#ppm-d-bold:checked~.pp-body .pp-st.good{font-weight:700}
/* ── 0.83 视觉重整 · 报告 ──────────────────────────────────────────────
   报告是「要读十分钟」的东西，工艺重点在节奏，不在装饰：
     ① 结论卡给足呼吸，判断词之后再落条件句，不再用虚线当分隔；
     ② 关键几点的行用实线分隔 + 序号外框，眼睛能顺着 1→2→3 走；
     ③ 表格的表头落一层底色，行线更细，数字等宽，标签列退到 --label；
     ④ 全站虚线改实线——虚线在这套界面里读起来像「还没做完」。
   只动外观：类名、文案、层级、断言一律不动。 */
/* 判断标签的三色随 .mp-env/.mp-env-head 一起进入插件令牌作用域，不再写到 :root：
   :root 上的 --env-* 会全局覆盖宿主同名变量；而结论卡本身已经拿到这组令牌。 */
.mp-env-head{margin:0 0 14px;padding:20px 20px 18px;border:1px solid var(--hair,var(--line));border-radius:16px;background:var(--card);box-shadow:var(--shadow)}
.mp-env-kicker{margin:0;font-size:11px;letter-spacing:.2em;color:var(--label,var(--muted));font-weight:600}
.mp-env-hl{margin:8px 0 0;font-size:19px;line-height:1.55;letter-spacing:.01em}
.mp-env-row{margin-top:12px;gap:7px}
.mp-env-dir{padding:3px 10px;border-radius:999px;background:color-mix(in srgb,currentColor 7%,transparent)}
.mp-env-conf{font-size:11.5px;letter-spacing:.03em}
.mp-env-confq>summary::after{content:' ？';font-size:11px}
.mp-env-cond{margin-top:12px;padding-top:12px;border:0;border-top:1px solid var(--hair,var(--line));font-size:13px;line-height:1.75;color:var(--ink2)}
.mp-env-sec-h{margin:20px 0 2px;font-size:12px;letter-spacing:.12em;color:var(--label,var(--muted));font-weight:600}
.mp-env-f-row{align-items:flex-start;gap:12px;padding:14px 2px;border-top:1px solid var(--hair,var(--line))}
.mp-env-f-no{width:22px;height:22px;margin-top:2px;border:1px solid var(--line);background:transparent;color:var(--label,var(--muted));font-size:11.5px}
.mp-env-f-top{gap:9px}
.mp-env-f-top b{font-size:14px;letter-spacing:.01em}
.mp-env-f-state{font-size:12px;color:var(--label,var(--muted))}
.mp-env-f-impact{margin-top:5px;font-size:13.5px;line-height:1.8}
.mp-env-why{margin-top:7px}
.mp-env-why summary{font-size:12px;letter-spacing:.02em;color:var(--label,var(--muted))}
.mp-env-why-body{margin-top:8px;padding:10px 12px;border-radius:10px}
/* 四柱 / 各体系表：表头落底色，行线更细，标签列统一退后一档 */
.pp{font-size:13px;line-height:1.9;padding:10px 14px 6px}
.pp-bz th{padding:9px 2px 8px;background:var(--band);border-bottom:1px solid var(--line);font-size:12px;letter-spacing:.08em}
/* 标签列的表头也要落同一层底色：空着不涂会在左侧留一个 47px 的缺口，表头带断成两截 */
.pp-bz th:first-child{background:var(--band)}
.pp-bz td{padding:7px 2px}
.pp-bz tr+tr td{border-top:1px solid var(--hair)}
.pp-bz td.bz-lbl{color:var(--label);font-size:11.5px;letter-spacing:.04em}
.pp-bz .bz-big{font-size:27px;letter-spacing:.02em}
.pp-sec-h{font-size:12px;letter-spacing:.1em;margin-bottom:4px}
.pp-detail .dt-dh{border-bottom:1px solid var(--hair)}
.mp-it-dtext{font-size:14px;line-height:1.95;color:var(--ink2)}
.mp-it-dplain{font-size:13px;line-height:1.85}
.mp-it-dim{padding:16px 0;border-bottom:1px solid var(--hair)}
.mp-it-dlabel{font-size:14.5px;letter-spacing:.05em}
/* 分节 / K 线 / 一眼看的标题改成 h2/h3 后，UA 默认 margin 必须收掉 */
.mp-it-sh{margin:0 0 6px}
/* 只拦 h3 那一种用法：同一个类名在「盘面事实」的 summary 里是 span，改成块级会把摘要挤成两行 */
h3.mp-it-sh{display:block}
.mp-outline-h{margin:0 0 6px}
h3.mp-outline-h{display:block}
.mp-kline-title{margin:0;font-size:12.5px;color:var(--ink);font-weight:600;line-height:inherit}
.mp-yiyan-h{display:inline;margin:0;font:inherit;font-weight:700;letter-spacing:inherit}
/* 第二遍：块与块之间给节奏 —— 一块一张卡，卡内只留一条分隔线 */
.mp-env{margin:0 0 16px;padding:18px 20px 20px;border:1px solid var(--hair,var(--line));border-radius:16px;background:var(--card);box-shadow:var(--shadow)}
.mp-env-f-row:first-child{border-top:none}
.mp-env-adv{margin-top:16px;padding-top:14px}
/* 标题改用 h2/h3 之后，UA 的默认 margin 与粗体由下面两条统一收掉——视觉一个字都不许变 */
.mp-env-adv b,.mp-env-adv h3{margin:0;font-size:11.5px;letter-spacing:.14em;color:var(--label,var(--muted));font-weight:600}
/* 页面外壳有一条给正文用的 h3 规则（display:flex;align-items:center;gap:10px）：
   它也会套到报告里的 h3 上，把分节标题和角标挤成同一行。这两处必须显式回到块级。 */
h3.mp-env-adv-h{display:block}
.mp-env-adv ol{margin:8px 0 0;padding-left:21px;font-size:13.5px;line-height:1.95}
.mp-env-adv li{margin:5px 0}
.mp-env-adv li::marker{color:var(--red);font-weight:600}
/* 「留意」是唯一该有颜色的提醒：给一层极淡琥珀底，别做成第二张结论卡 */
.mp-env-risk{margin-top:14px;padding:11px 13px;border:1px solid color-mix(in srgb,var(--env-warn) 30%,transparent);
  border-radius:10px;background:color-mix(in srgb,var(--env-warn) 7%,var(--card));font-size:13px;line-height:1.75}
.mp-env-risk b,.mp-env-risk h3{display:inline;margin:0 8px 0 0;font-size:12px;font-weight:600;color:var(--env-warn);letter-spacing:.06em}
.mp-env-tl{margin-top:16px;padding-top:14px}
.mp-env-tl-row{gap:10px;padding:4px 0;font-size:13px}
.mp-env-tl-w{font-variant-numeric:tabular-nums}
.mp-env-tl-p{padding:2px 8px;border-radius:999px;background:var(--band);color:var(--ink2);font-size:11.5px;letter-spacing:.04em}
.mp-env-cf{margin-top:14px;padding-top:12px}
.mp-env-cf summary{font-size:12px;color:var(--label,var(--muted))}
/* 红竖线的「一眼看」和四柱表之间要断开，否则竖线直接贴住表头 */
#out>section:not([class]){margin:16px 0 6px}
/* 装饰性的虚线一律换实线；虚线只留给「这条还不算定论」这类语义
   （.pp-chip.neu / .pp-chip.broken 仍保持 dashed，别动） */
.mp-env-cond,.mp-env-cf-item,.mp-it-ask,.mp-it-lead,.mp-guide-check,.mp-guide-parts,.mp-br-sec,
.mp-hp-triple th,.mp-hp-triple td,.pp-fx,.pp-hs,.pp-detail .dt-dh,.mp-it-dim{border-style:solid;border-color:var(--hair,var(--line))}
/* 说人话 / 追问问答这两块是「插话」，用浅底包起来，别和正文一个平面 */
.mp-it-plain{margin:12px 16px 0;padding:13px 16px;border:1px solid var(--hair,var(--line));border-radius:12px;background:var(--band)}
.askbox{margin-top:16px;padding:12px 14px;border:1px solid var(--hair,var(--line));border-radius:12px;background:var(--panel2)}
/* ── 每日福签：宣纸、签筒、朱印、近七日 ────────────────────────────
   一张签要能被「看见」：纸面留竖纹、签条从筒里升起、朱印压角。
   动效只有两处（签筒轻晃、签条升起），reduced-motion 由文件尾的全局规则统一关停。 */
/* 点一下的迷你签筒：空状态里的小仪式，不占结果卡的地盘 */
.mp-qn-oracle{display:flex;align-items:center;gap:10px;margin:2px auto 12px;padding:8px 18px 8px 8px;
  border:1px dashed color-mix(in srgb,var(--red) 30%,var(--line));border-radius:999px;
  background:color-mix(in srgb,var(--card) 80%,transparent);color:inherit;font:inherit;cursor:pointer;
  transition:transform .18s,box-shadow .18s,border-color .18s}
.mp-qn-oracle:hover{transform:translateY(-1px);border-color:color-mix(in srgb,var(--red) 55%,var(--line));box-shadow:var(--shadow)}
.mp-qn-oracle:focus-visible{outline:2px solid var(--red);outline-offset:3px}
.mp-qn-o-cup{flex:0 0 auto;display:block;width:42px;height:54px}
.mp-qn-o-cup svg{width:100%;height:100%;overflow:visible;transform-origin:50% 92%}
.mp-qn-oracle.shaking .mp-qn-o-cup svg{animation:mp-qn-shake 1s cubic-bezier(.36,.07,.19,.97) both}
@keyframes mp-qn-shake{0%,100%{transform:rotate(0)}12%{transform:rotate(-7deg)}24%{transform:rotate(6deg)}
  36%{transform:rotate(-5deg)}48%{transform:rotate(4deg)}60%{transform:rotate(-3deg)}72%{transform:rotate(2deg)}84%{transform:rotate(-1deg)}}
.mp-qn-o-tx{display:flex;flex-direction:column;gap:2px;text-align:left;line-height:1.3}
.mp-qn-o-tx b{font-family:var(--kai);font-size:15px;font-weight:400;letter-spacing:.08em}
.mp-qn-o-tx i{font-style:normal;font-family:var(--sans);font-size:11px;color:var(--label);letter-spacing:.05em}
.mp-qn{position:relative;margin:14px 16px 10px;padding:16px 16px 12px;border-radius:16px;overflow:hidden;
  border:1px solid var(--line);
  background:
    radial-gradient(120% 80% at 88% 0%,color-mix(in srgb,var(--red) 5%,transparent),transparent 58%),
    repeating-linear-gradient(90deg,transparent 0 31px,color-mix(in srgb,var(--line) 26%,transparent) 31px 32px),
    linear-gradient(180deg,var(--card),color-mix(in srgb,var(--band) 72%,var(--card)));
  box-shadow:var(--shadow)}
.mp-qn::before{content:'';position:absolute;inset:0 0 auto;height:3px;
  background:linear-gradient(90deg,transparent,var(--red),transparent);opacity:.55}
.mp-qn-stage{display:grid;grid-template-columns:96px minmax(0,1fr);gap:16px;align-items:start}
.mp-qn-cup{width:96px;height:124px}
.mp-qn-cup svg{width:100%;height:100%;overflow:visible;transform-origin:50% 92%;animation:mp-qn-sway 4.2s ease-in-out infinite}
@keyframes mp-qn-sway{0%,100%{transform:rotate(-2.4deg)}50%{transform:rotate(2.4deg)}}
.qn-shadow{fill:color-mix(in srgb,var(--ink) 16%,transparent)}
.qn-body{fill:color-mix(in srgb,var(--band) 70%,var(--card));stroke:var(--line);stroke-width:1.4}
.qn-rim{fill:var(--card);stroke:var(--line);stroke-width:1.4}
.qn-stick{fill:var(--card);stroke:var(--line);stroke-width:1.1}
.qn-stick.hot{fill:color-mix(in srgb,var(--red) 16%,var(--card));stroke:color-mix(in srgb,var(--red) 46%,var(--line))}
.qn-zi{fill:var(--red);font-family:var(--kai);font-size:17px;letter-spacing:.08em}
.mp-qn-card{position:relative;min-width:0;padding:14px 16px 13px;border-radius:12px;border:1px solid color-mix(in srgb,var(--line) 76%,transparent);
  background:var(--card);
  animation:mp-qn-rise .55s var(--ease) both}
@keyframes mp-qn-rise{from{opacity:0;transform:translateY(16px) rotate(-1.2deg)}to{opacity:1;transform:none}}
.mp-qn-top{display:flex;align-items:flex-start;justify-content:space-between;gap:10px}
.mp-qn-kicker{font-family:var(--sans);font-size:11px;letter-spacing:.14em;color:var(--label);line-height:1.5}
.mp-qn-seal{flex:0 0 auto;width:38px;height:46px;display:flex;align-items:center;justify-content:center;
  writing-mode:vertical-rl;font-family:var(--kai);font-size:15px;letter-spacing:.08em;line-height:1;
  color:var(--red);border:1.5px solid var(--red);border-radius:4px;padding:5px 2px;
  background:color-mix(in srgb,var(--red) 7%,transparent);opacity:.92}
.mp-qn-title{margin:2px 0 6px;font-family:var(--kai);font-size:25px;line-height:1.3;letter-spacing:.1em;font-weight:400}
.mp-qn-verse{margin:0 0 12px;font-family:var(--kai);font-size:14.5px;line-height:1.95;letter-spacing:.1em;color:var(--ink2)}
.mp-qn-verse span{display:block}
.mp-qn-verse span::before{content:'「';color:var(--faint)}
.mp-qn-verse span:last-child::after{content:'」';color:var(--faint)}
.mp-qn-blk{display:grid;grid-template-columns:52px minmax(0,1fr);gap:10px;padding:10px 0;
  border-top:1px solid color-mix(in srgb,var(--line) 52%,transparent)}
.mp-qn-blk b{font-family:var(--sans);font-size:11.5px;letter-spacing:.12em;color:var(--label);font-weight:600;padding-top:2px}
.mp-qn-blk p{margin:0;font-size:13.5px;line-height:1.85;color:var(--ink2)}
.mp-qn-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:2px}
.mp-qn-chips span{font-family:var(--sans);font-size:11px;letter-spacing:.06em;padding:3px 9px;border-radius:999px;
  border:1px solid color-mix(in srgb,var(--red) 32%,transparent);color:var(--red);background:color-mix(in srgb,var(--red) 5%,transparent)}
.mp-qn-aside{margin:14px 0 0;padding-left:110px;font-family:var(--kai);font-size:13px;line-height:1.8;color:var(--label)}
.mp-qn-meta{display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:10px;padding-top:10px;
  border-top:1px solid color-mix(in srgb,var(--line) 52%,transparent);font-family:var(--sans);font-size:11.5px;color:var(--label);letter-spacing:.03em}
.mp-qn-hist{margin-top:12px;padding:11px 13px;border-radius:10px;background:color-mix(in srgb,var(--band) 62%,transparent);
  border:1px solid color-mix(in srgb,var(--line) 46%,transparent)}
.mp-qn-histh{display:flex;align-items:baseline;justify-content:space-between;gap:10px;font-family:var(--sans);font-size:11.5px;color:var(--label)}
.mp-qn-histh b{font-size:12px;color:var(--ink2);letter-spacing:.08em}
.mp-qn-hist ol{list-style:none;display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;margin:9px 0 0;padding:0}
.mp-qn-h-row{display:flex;flex-direction:column;gap:3px;padding:6px 5px;border-radius:8px;
  border:1px solid transparent;background:color-mix(in srgb,var(--card) 62%,transparent);min-width:0}
.mp-qn-h-row.on{border-color:color-mix(in srgb,var(--red) 42%,transparent);background:color-mix(in srgb,var(--red) 5%,var(--card))}
.mp-qn-h-d{display:flex;align-items:center;gap:4px;font-family:var(--sans);font-size:10px;color:var(--faint);font-variant-numeric:tabular-nums;white-space:nowrap}
.mp-qn-h-t{font-family:var(--kai);font-size:11.5px;line-height:1.35;color:var(--ink2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mp-qn-h-l{display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--faint)}
.mp-qn-lv-ss .mp-qn-h-l,.mp-qn-h-row.lv-ss .mp-qn-h-l{background:var(--red)}
.mp-qn-lv-s .mp-qn-h-l,.mp-qn-h-row.lv-s .mp-qn-h-l{background:var(--br-good)}
.mp-qn-lv-z .mp-qn-h-l,.mp-qn-h-row.lv-z .mp-qn-h-l{background:var(--ke)}
.mp-qn-lv-p .mp-qn-h-l,.mp-qn-h-row.lv-p .mp-qn-h-l{background:var(--faint)}
.mp-qn-tip{margin:10px 0 0;font-family:var(--sans);font-size:11px;line-height:1.7;color:var(--faint)}
/* ── 观音灵签：同一套签纸，换四百句签诗 ───────────────────────────
   一百支签的诗是四句七言，沿用福签的纸面与朱印，但签意、宫位与「再摇一签」
   是灵签自己的部分：一问一签，可以重摇。 */
.mp-lq .mp-qn-stage{grid-template-columns:88px minmax(0,1fr)}
.mp-lq .mp-qn-cup{width:88px;height:114px}
.mp-lq-verse{margin:0 0 10px;font-size:15px;line-height:2.05;letter-spacing:.14em}
.mp-lq-verse span::before,.mp-lq-verse span::after{content:none}
.mp-lq-omen{margin:0 0 4px;padding:8px 10px;border-radius:8px;background:color-mix(in srgb,var(--band) 54%,transparent);
  font-family:var(--kai);font-size:12.5px;line-height:1.8;letter-spacing:.05em;color:var(--label)}
.mp-lq-ask{margin:0 0 4px;padding:8px 10px;border-left:2px solid color-mix(in srgb,var(--red) 42%,transparent);
  font-family:var(--sans);font-size:12.5px;line-height:1.75;color:var(--ink2)}
.mp-lq-ask b{font-weight:600;color:var(--label);letter-spacing:.08em;margin-right:6px}
.mp-lq-lv-s .mp-qn-seal{border-color:var(--br-good);color:var(--br-good);background:color-mix(in srgb,var(--br-good) 7%,transparent)}
.mp-lq-lv-z .mp-qn-seal{border-color:var(--ke);color:var(--ke);background:color-mix(in srgb,var(--ke) 7%,transparent)}
.mp-lq-lv-x .mp-qn-seal{border-color:var(--label);color:var(--label);background:color-mix(in srgb,var(--label) 6%,transparent)}
.mp-qn-again{margin-top:12px;padding:7px 16px;border-radius:999px;border:1px solid color-mix(in srgb,var(--red) 42%,var(--line));
  background:color-mix(in srgb,var(--red) 6%,var(--card));color:var(--red);font-family:var(--kai);
  font-size:13px;letter-spacing:.1em;cursor:pointer}
.mp-qn-again:hover{background:color-mix(in srgb,var(--red) 11%,var(--card))}
.mp-qn-again:focus-visible{outline:2px solid var(--red);outline-offset:2px}
@container (max-width:430px){
  .mp-qn{margin:10px 10px 8px;padding:12px}
  .mp-qn-stage{grid-template-columns:64px minmax(0,1fr);gap:10px}
  .mp-qn-cup{width:64px;height:88px}
  .mp-qn-title{font-size:21px}
  .mp-qn-aside{padding-left:0}
  .mp-qn-hist ol{grid-template-columns:repeat(4,minmax(0,1fr))}
}

/* ── 双盘对比：当前八字与另一人的八字并排看 ─────────────────────────
   两张个人卡 + 五行分布双条 + 机械口径的差异小结。颜色全部走主题变量，
   甲用金、乙用靛，五行条沿用五行专用色板。 */
.mp-cmp{margin:18px 0 4px;border:1px solid var(--line);border-radius:18px;overflow:hidden;
  background:linear-gradient(165deg,var(--card) 0%,var(--band) 100%);
  box-shadow:inset 0 1px 0 var(--hair),var(--shadow)}
.mp-cmp-hd{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:15px 18px 2px}
.mp-cmp-hd b{font-size:16px;letter-spacing:.05em;color:var(--ink)}
.mp-cmp-hd span{font-size:12px;color:var(--muted)}
.mp-cmp-hd i{margin-left:auto;font-style:normal;font-family:var(--kai);font-size:11.5px;color:var(--gold);
  border:1px solid color-mix(in srgb,var(--gold) 45%,var(--line));padding:2px 10px;border-radius:999px;
  background:color-mix(in srgb,var(--gold) 7%,transparent)}
.mp-cmp-form{display:flex;flex-wrap:wrap;gap:8px 10px;align-items:center;padding:10px 18px 15px}
.mp-cmp-form label{display:inline-flex;align-items:center;gap:5px;font-size:12px;color:var(--label)}
.mp-cmp-form input,.mp-cmp-form select{height:32px;border:1px solid var(--line);border-radius:9px;padding:0 9px;
  background:var(--card);color:var(--ink);font:12.5px/1 var(--sans);outline:none}
.mp-cmp-form input:focus,.mp-cmp-form select:focus{border-color:var(--gold);box-shadow:0 0 0 2px color-mix(in srgb,var(--gold) 22%,transparent)}
.mp-cmp-go{height:32px;padding:0 16px;border:1px solid var(--gold);border-radius:999px;cursor:pointer;
  background:var(--gold);color:var(--on-accent);font:600 12.5px/1 var(--sans);letter-spacing:.05em;
  transition:transform .12s ease,filter .12s ease}
.mp-cmp-go:hover{filter:brightness(1.06);transform:translateY(-1px)}
.mp-cmp-go:active{transform:none}
.mp-cmp-go:focus-visible{outline:2px solid var(--gold);outline-offset:2px}
.mp-cmp-msg{font-size:12px;color:var(--muted)}
.mp-cmp-out{padding:0 18px 18px}
.mp-cmp-out:empty{display:none}
.cmp-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.cmp-p{position:relative;border:1px solid var(--line);border-radius:14px;background:var(--card);padding:16px 15px 13px;
  box-shadow:0 1px 2px color-mix(in srgb,var(--ink) 5%,transparent)}
.cmp-p.a{border-top:3px solid var(--gold)}
.cmp-p.b{border-top:3px solid var(--ke)}
.cmp-p-h{display:flex;align-items:center;gap:8px;margin-bottom:8px}
.cmp-badge{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:8px;
  font:600 13px/1 var(--kai);color:var(--on-accent)}
.cmp-p.a .cmp-badge{background:var(--gold)}
.cmp-p.b .cmp-badge{background:var(--ke)}
.cmp-p-h b{font-size:14px;color:var(--ink)}
.cmp-p-h em{margin-left:auto;font-style:normal;font-size:11.5px;color:var(--muted);border:1px solid var(--line);
  border-radius:999px;padding:1px 9px}
.cmp-pz{font-family:var(--kai);font-size:19px;letter-spacing:.12em;color:var(--ink);margin:2px 0 10px;white-space:nowrap}
.cmp-pm{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;margin-bottom:8px}
.cmp-pm b{font-size:20px;font-family:var(--kai);letter-spacing:.04em}
.cmp-pm span{font-size:11px;color:var(--muted)}
.cmp-pm i{margin-left:auto;font-style:normal;font-size:12px;color:var(--label);font-weight:600}
.cmp-ys{display:flex;gap:6px;flex-wrap:wrap}
.cmp-ys span{font-size:11.5px;border-radius:999px;padding:2px 9px;border:1px solid var(--line)}
.cmp-ys .fav{color:var(--lu);border-color:color-mix(in srgb,var(--lu) 45%,var(--line));background:color-mix(in srgb,var(--lu) 8%,transparent)}
.cmp-ys .avo{color:var(--ji);border-color:color-mix(in srgb,var(--ji) 45%,var(--line));background:color-mix(in srgb,var(--ji) 8%,transparent)}
.cmp-ys .neu{color:var(--muted)}
.cmp-wx{margin-top:14px;border:1px solid var(--line);border-radius:14px;background:var(--card);padding:13px 15px 9px}
.cmp-wx-h{display:flex;align-items:center;gap:8px;margin-bottom:6px}
.cmp-wx-h b{font-size:13px;color:var(--ink);letter-spacing:.04em}
.cmp-wx-h span{margin-left:auto;font-size:11px;color:var(--muted);display:inline-flex;align-items:center;gap:5px}
.cmp-wx-h span i{display:inline-block;width:14px;height:4px;border-radius:99px;background:var(--gold)}
.cmp-wx-h span i.b{background:var(--ke)}
.cmp-wx-row{display:grid;grid-template-columns:30px minmax(0,1fr) 86px;gap:10px;align-items:center;padding:5px 0}
.cmp-wx-row>b{font-size:13px;text-align:center}
.cmp-wx-bars{display:flex;flex-direction:column;gap:4px}
.cmp-wx-bar{position:relative;height:9px;border-radius:99px;background:var(--band);overflow:hidden}
.cmp-wx-bar i{display:block;height:100%;border-radius:99px;min-width:0;transition:width .3s ease}
.cmp-wx-bar.b i{opacity:.55}
.cmp-wx-num{display:flex;flex-direction:column;gap:1px;font-size:11px;line-height:1.3;text-align:right;font-variant-numeric:tabular-nums}
.cmp-wx-num em{font-style:normal}
.cmp-wx-num .a{color:var(--ink)}
.cmp-wx-num .b{color:var(--muted)}
.cmp-notes{margin-top:12px;display:grid;gap:6px}
.cmp-note{display:flex;gap:9px;align-items:flex-start;padding:8px 11px;border-radius:10px;
  background:color-mix(in srgb,var(--band) 70%,transparent);font-size:12.5px;line-height:1.65;color:var(--ink2)}
.cmp-note b{flex:none;font-weight:600;color:var(--gold);min-width:4.4em;letter-spacing:.03em}
.cmp-note.g b{color:var(--lu)}
.cmp-note.r b{color:var(--ji)}
/* 逐项对照解读：三列小表，每项下面跟一句合起来看的白话 */
.cmp-ij{margin-top:14px;border:1px solid var(--line);border-radius:14px;background:var(--card);overflow:hidden}
.cmp-ij-hd{display:flex;align-items:baseline;gap:8px;padding:12px 15px 8px}
.cmp-ij-hd b{font-size:13.5px;color:var(--ink);letter-spacing:.06em}
.cmp-ij-hd span{font-size:11.5px;color:var(--muted)}
.cmp-ij-head,.cmp-ij-row{display:grid;grid-template-columns:74px minmax(0,1fr) minmax(0,1fr);gap:6px 10px;padding:0 15px}
.cmp-ij-head{font-size:11px;color:var(--label);letter-spacing:.08em;padding-bottom:5px;border-bottom:1px solid var(--line)}
.cmp-ij-head span:nth-child(2){color:var(--gold)}
.cmp-ij-head span:nth-child(3){color:var(--ke)}
.cmp-ij-row{padding-top:9px;padding-bottom:9px;border-bottom:1px solid var(--hair);align-items:start}
.cmp-ij-row:last-child{border-bottom:none}
.cmp-ij-k{font-size:12px;font-weight:600;color:var(--ink);letter-spacing:.04em}
.cmp-ij-v{font-size:12.5px;line-height:1.6;color:var(--ink2);min-width:0;word-break:break-word}
.cmp-ij-v.a{color:var(--ink)}
.cmp-ij-v.a b{color:var(--gold);font-weight:600}
.cmp-ij-say{grid-column:1 / -1;margin-top:2px;padding:6px 10px;border-radius:9px;font-size:12px;line-height:1.72;
  color:var(--ink2);background:color-mix(in srgb,var(--band) 62%,transparent);border-left:2px solid color-mix(in srgb,var(--gold) 45%,var(--line))}
.cmp-ij-say.g{background:color-mix(in srgb,var(--lu) 7%,transparent);border-left-color:color-mix(in srgb,var(--lu) 55%,var(--line))}
.cmp-ij-say.r{background:color-mix(in srgb,var(--ji) 7%,transparent);border-left-color:color-mix(in srgb,var(--ji) 50%,var(--line))}
@media(max-width:560px){
  .cmp-ij-head{display:none}
  .cmp-ij-row{grid-template-columns:1fr;gap:3px}
  .cmp-ij-v::before{content:attr(data-tag) ' ';font-size:11px;color:var(--label);letter-spacing:.06em}
  .cmp-ij-v.a::before{color:var(--gold)}
  .cmp-ij-v.b::before{color:var(--ke)}
}
.cmp-foot{margin-top:10px;font-size:11px;color:var(--muted);line-height:1.6}
@media(max-width:560px){
  .cmp-grid{grid-template-columns:1fr}
  .cmp-pz{font-size:17px;letter-spacing:.08em}
  .cmp-wx-row{grid-template-columns:26px minmax(0,1fr) 76px}
}

/* ── 视觉打磨：结论卡、报告卡与数字表 ────────────────────────────
   同样的信息层级，靠左侧色轨、渐变底与字重把「先看哪句」说得更清楚；
   颜色全部取自主题变量，深浅两套自动跟随。 */
.mp-br{padding:18px 20px 15px;border-radius:16px;overflow:hidden;position:relative;
  box-shadow:0 1px 2px color-mix(in srgb,var(--ink) 6%,transparent),0 20px 36px -30px color-mix(in srgb,var(--ink) 42%,transparent)}
.mp-br::before{content:"";position:absolute;left:0;top:0;bottom:0;width:3px;border-radius:3px 0 0 3px;
  background:linear-gradient(180deg,var(--red),color-mix(in srgb,var(--gold) 55%,transparent))}
.mp-br.mp-fh::before{background:linear-gradient(180deg,var(--gold),color-mix(in srgb,var(--lu) 55%,transparent))}
.mp-br-h>b{font-size:14px;letter-spacing:.12em}
.mp-br-chips span{background:color-mix(in srgb,var(--card) 84%,var(--band));box-shadow:inset 0 1px 0 var(--hair)}
.mp-br-lead{font-size:15.5px;font-weight:600;line-height:1.85;letter-spacing:.01em;margin-bottom:12px}
.mp-br-sec b{color:var(--label);letter-spacing:.05em}
/* 只保留顶部分隔线：border-style:solid 的通用去虚线规则会把左右下三边也打开成 medium(3px) 粗框 */
.mp-br-sec{border-left:none;border-right:none;border-bottom:none}
.mp-br-adv b{color:var(--label);letter-spacing:.05em}
.mp-env-head{border-radius:18px;
  background:linear-gradient(155deg,var(--card) 0%,color-mix(in srgb,var(--gold) 5%,var(--card)) 100%)}
.mp-it{border-radius:16px}
.mp-it-sh{letter-spacing:.08em}
.mp-it table,.mp-al table,.pp table{font-variant-numeric:tabular-nums}
.mp-br-more>summary{padding:2px 0;transition:color var(--dur) var(--ease)}
.mp-br-more>summary:hover{color:var(--red)}

/* ── 紫微盘面打磨 ──────────────────────────────────────────────
   与六爻/梅花同一套视觉语言：圆角 16 的纸面卡、左侧色轨、柔和投影、药丸标签。
   只换外观，不改宫格结构、字号变量与任何显隐开关。 */
.pp-grid{border-color:color-mix(in srgb,var(--line) 62%,transparent);
  box-shadow:0 1px 2px color-mix(in srgb,var(--ink) 6%,transparent),0 20px 34px -28px color-mix(in srgb,var(--ink) 40%,transparent)}
.pp-grid .pp-cell{border-color:color-mix(in srgb,var(--line) 55%,transparent)}
.pp-grid .pp-center{border-color:color-mix(in srgb,var(--line) 55%,transparent);
  background:radial-gradient(125% 95% at 50% 0%,color-mix(in srgb,var(--gold) 6%,transparent) 0%,transparent 58%),linear-gradient(180deg,var(--card) 0%,var(--bg) 100%)}
.pp-center .ct-t1{font-family:var(--kai);font-weight:400;color:var(--red);letter-spacing:.1em}
.pp-center .ct-t2{color:var(--ink2);font-variant-numeric:tabular-nums}
.pp-center .ct-t3{color:var(--ink)}
.pp-center .ct-t4{color:var(--label);line-height:1.7}
.pp-copts{align-self:stretch;width:100%;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px 10px}
.pp-copts .pp-cmore,.pp-copts .pp-legend{flex:none}
.pp-legend{flex-wrap:wrap;align-items:center;justify-content:center;gap:3px 6px;font-size:11.5px;color:var(--label)}
.pp-legend>span,.pp-legend .lg-t{white-space:nowrap}
.pp-legend .lg-t{line-height:1.6;letter-spacing:.01em}
/* 中宫减负：次要细项与完整图例默认收起，只留两行主信息 + 两枚小开关 */
.pp-cmore{max-width:100%;font-family:var(--sans);font-size:11px;color:var(--label)}
.pp-cmore>summary{cursor:pointer;list-style:none;min-height:24px;display:inline-flex;align-items:center;gap:3px;padding:0 8px;border:1px solid var(--hair);border-radius:999px;background:var(--card);color:var(--label);letter-spacing:.04em;font-size:11px}
.pp-cmore .ct-t4{display:block;margin-top:2px}
.pp-lg{display:inline-flex;align-items:center;font-size:11px}
.pp-lg>summary{cursor:pointer;list-style:none;min-height:22px;display:inline-flex;align-items:center;gap:3px;padding:0 6px;border:1px solid var(--hair);border-radius:999px;background:var(--card);color:var(--label);letter-spacing:.04em}
.pp-cmore>summary::-webkit-details-marker,.pp-lg>summary::-webkit-details-marker{display:none}
.pp-cmore>summary::before,.pp-lg>summary::before{content:"▸";font-size:9px;color:var(--faint)}
.pp-cmore[open]>summary::before,.pp-lg[open]>summary::before{content:"▾"}
.pp-cmore>summary:hover,.pp-lg>summary:hover{color:var(--red);border-color:color-mix(in srgb,var(--red) 30%,var(--hair))}
.pp-copts:has(.pp-cmore[open]) .pp-cmore,.pp-copts:has(.pp-lg[open]) .pp-legend{flex-basis:100%}
.pp-lg[open]{display:block;flex-basis:100%;width:100%}
.pp-lg-b{display:flex;flex-wrap:wrap;justify-content:center;gap:3px 8px;padding-top:4px}
/* 杂曜简盘的说明长段默认只留一行标题，点开才看「怎么开全表」与未另立的理由 */
.pp-zy-s>summary{cursor:pointer;list-style:none}
.pp-zy-s>summary::-webkit-details-marker{display:none}
.pp-zy-min>summary{display:inline-flex;align-items:center;gap:4px;min-height:28px}
.pp-zy-min>summary::before{content:"▸";font-size:9px;color:var(--faint);font-weight:400}
.pp-zy-min[open]>summary::before{content:"▾"}
.pp-zy-min .zy-s-v{margin-top:4px;font-size:11.5px;color:var(--faint);line-height:1.7}
.pp-modes{gap:6px;padding:6px 12px 5px;border-bottom:1px solid var(--hair);background:var(--bg)}
.pp-modes label{border:none;border-radius:999px;background:var(--band);letter-spacing:.04em;font-weight:500;
  transition:background var(--dur) var(--ease),color var(--dur) var(--ease)}
.pp-modes label:hover{background:var(--hover2)}
.pp-soon{color:var(--label);font-size:11.5px;letter-spacing:.02em}
.pp-cal{padding:1px 4px 6px;font-size:11.5px;color:var(--label);letter-spacing:.02em}
.pp-cal b{color:var(--red)}
.pp-detail{background:linear-gradient(180deg,var(--card),color-mix(in srgb,var(--band) 70%,var(--card)))}
.pp-detail .dt-dh{border-bottom-color:var(--hair)}
.pp-detail .dt-dh b{font-family:var(--kai);font-weight:700;letter-spacing:.08em}
.pp-detail .dt-dr .dt-k{font-weight:600}
.pp-rigan{margin:8px 12px 0;border:1px solid var(--hair);border-radius:12px;padding:7px 12px;background:linear-gradient(180deg,var(--card),var(--band));color:var(--ink2)}
.pp-rigan b{font-family:var(--kai);color:var(--red);letter-spacing:.05em;font-size:13px}
.pp-zhlegend{color:var(--label);font-size:11.5px;padding:6px 12px 0}
.pp-flow{margin:10px 12px 12px;border:1px solid var(--hair);border-radius:12px;overflow:hidden;background:var(--card)}
.pp-flow .flow-row{border-top-color:var(--hair)}
.pp-zy summary{padding:3px 0}
/* 盘下标签栏（昌曲/格局/大限/流年四化/杂曜）：整块收进一张圆角纸卡，标签改药丸 */
.mp-zw-tags{margin-top:14px;padding:12px 14px;border:1px solid var(--hair);border-radius:16px;
  background:linear-gradient(165deg,var(--card) 0%,color-mix(in srgb,var(--band) 75%,var(--card)) 100%);
  box-shadow:0 1px 2px color-mix(in srgb,var(--ink) 5%,transparent),0 16px 30px -28px color-mix(in srgb,var(--ink) 35%,transparent);
  display:flex;flex-direction:column;gap:9px;font-family:var(--sans)}
.mp-zw-tags>*{margin-top:0}
.mp-zw-tags .pp-chips{gap:6px}
.mp-zw-tags .pp-chip,.pp-flywrap .pp-chip{font-size:12px;line-height:1.6;padding:2px 10px;border-radius:999px;border:1px solid var(--hair);background:var(--card);color:var(--ink2)}
.mp-zw-tags .pp-chip.ok,.pp-flywrap .pp-chip.ok{color:var(--lu);border-color:color-mix(in srgb,var(--lu) 36%,var(--hair));background:color-mix(in srgb,var(--lu) 8%,var(--card))}
.mp-zw-tags .pp-chip.warn,.pp-flywrap .pp-chip.warn{color:var(--quan);border-color:color-mix(in srgb,var(--quan) 36%,var(--hair));background:color-mix(in srgb,var(--quan) 8%,var(--card))}
.mp-zw-tags .pp-chip.broken,.pp-flywrap .pp-chip.broken{color:var(--quan);border-color:color-mix(in srgb,var(--quan) 40%,var(--hair));border-style:dashed;background:color-mix(in srgb,var(--quan) 5%,var(--card))}
.mp-zw-tags .pp-chip.neu,.pp-flywrap .pp-chip.neu{color:var(--muted);border-style:dashed;background:transparent}
.mp-zw-tags .pp-sec{padding-top:10px;border-top:1px dashed var(--hair)}
.mp-zw-tags .pp-sec-h{font-family:var(--sans);font-size:12px;letter-spacing:.08em;color:var(--label);margin-bottom:6px}
.mp-zw-tags .pp-zy summary{color:var(--label);padding:2px 0}
.mp-zw-tags .pp-zy-v{border-left:2px solid color-mix(in srgb,var(--red) 35%,var(--hair));padding-left:10px}
.pp-flywrap{padding:0 12px 10px}
.pp-flywrap .pp-chips{margin-top:6px}
/* 主星分布速览：独立成卡；命/身改左侧色轨 + 圆角标签，空宫用虚线淡底 */
.zw-map{gap:5px;margin:0 0 14px;padding:8px;border:1px solid var(--hair);border-radius:16px;
  background:linear-gradient(165deg,var(--card) 0%,color-mix(in srgb,var(--band) 78%,var(--card)) 100%);
  box-shadow:0 1px 2px color-mix(in srgb,var(--ink) 5%,transparent),0 16px 30px -28px color-mix(in srgb,var(--ink) 35%,transparent)}
.zw-mc{border-color:var(--hair);border-radius:10px;background:var(--card);
  transition:border-color var(--dur) var(--ease),background var(--dur) var(--ease)}
.zw-mc:hover{border-color:color-mix(in srgb,var(--line) 70%,var(--hair));background:color-mix(in srgb,var(--card) 78%,var(--band))}
.zw-mc>b{font-family:var(--sans);font-size:10px;letter-spacing:.03em}
.zw-mc.soul{border-color:color-mix(in srgb,var(--red) 60%,var(--line));box-shadow:inset 3px 0 0 var(--red);background:color-mix(in srgb,var(--red) 6%,var(--card))}
.zw-mc.body{border-color:color-mix(in srgb,var(--ke) 55%,var(--line))}
.zw-mc .zw-tag{border-radius:999px;padding:0 6px;font-family:var(--sans);font-weight:600;letter-spacing:.04em}
.zw-mc.empty{background:color-mix(in srgb,var(--band) 55%,transparent)}
.zw-map-center{border-color:color-mix(in srgb,var(--line) 55%,transparent);border-radius:10px;
  background:radial-gradient(120% 120% at 50% 0%,color-mix(in srgb,var(--gold) 4%,transparent),transparent 60%);
  font-family:var(--kai);font-size:13px;letter-spacing:.4em;color:var(--label)}
`;
  const pp = (window.__PP = window.__PP || {});
  pp.CSS = CSS;

  /** 两次排盘是不是同一张盘——历史记录与卦例库共用这一把尺。
   *
   * 判等必须覆盖**所有换盘输入**：漏比一个字段，就会把两条不同的盘并成一条，
   * 用户存第二张时第一张被静默顶掉。2026-12-09 修的正是这件事：卦例库的
   * 一分钟内去重原先只比 kind/date/time/question/lines，换性别、换地点、
   * 切真太阳时、切流派、换牌阵动爻、换合盘对方，全被误判成重复。
   * 旧存档缺字段按对应默认值处理，兼容老条目。
   */
  pp.sameEntry = function sameEntry(a, b) {
    if (!a || !b) return false;
    return a.kind === b.kind && a.date === b.date && a.time === b.time && a.gender === b.gender
      && !!a.hourUnknown === !!b.hourUnknown
      // 真太阳时 / 晚子时也换一张盘：缺字段的旧条目按默认（都开）处理
      && (a.trueSolar !== false) === (b.trueSolar !== false)
      && (a.lateZi !== false) === (b.lateZi !== false)
      && a.address === b.address && a.lines === b.lines && a.question === b.question
      && a.mhMode === b.mhMode && a.upper === b.upper && a.lower === b.lower
      // 方向 / 牌阵 / 动爻也换一张结果：漏比就会把两条不同的盘当成重复条目顶掉
      && a.direction === b.direction && a.spread === b.spread && a.changing === b.changing
      // 各体系自己的参数（流派、事项、起卦方式等）各比各的；旧条目缺字段时两边都是 undefined
      && (a.kind !== 'qimen' || (a.qimenRule === b.qimenRule && a.qLateZi === b.qLateZi))
      && (a.kind !== 'zeri' || (a.task === b.task && a.days === b.days
        && a.shengXiao === b.shengXiao && a.zCand === b.zCand))
      && (a.kind !== 'xiaoliuren' || (a.xlrMode === b.xlrMode
        && a.num1 === b.num1 && a.num2 === b.num2 && a.num3 === b.num3))
      && (a.kind !== 'trend' || a.toAge === b.toAge)
      && (a.kind !== 'fengshui' || (a.fsMode === b.fsMode && a.fsPeriod === b.fsPeriod
        && a.sitting === b.sitting && a.facing === b.facing))
      && (a.kind !== 'name' || (a.nnMode === b.nnMode && a.surname === b.surname
        && a.givenName === b.givenName && a.limitN === b.limitN))
      && (a.kind !== 'convert' || (a.convMode === b.convMode
        && a.lunarDate === b.lunarDate && !!a.leapMonth === !!b.leapMonth))
      // 合盘换了对方的生日就是另一张盘，不能被当成重复条目顶掉
      && (a.kind !== 'hepan' || (a.hpChart === b.hpChart
        && a.partnerDate === b.partnerDate && a.partnerTime === b.partnerTime
        && a.partnerGender === b.partnerGender && a.partnerAddress === b.partnerAddress
        && !!a.thirdOn === !!b.thirdOn
        && a.p2Date === b.p2Date && a.p2Time === b.p2Time
        && a.p2Gender === b.p2Gender && a.p2Address === b.p2Address));
  };

  /* 落款二维码：腾讯频道「烛微命盘」pd48189034。
   * 从频道海报里裁二维码本体、补白边、二值化后缩到 144×144，无损 WebP（1.4KB），内嵌成 data URI：
   * 面板与独立页都不联网取图，打到纸上也不出（@media print 已隐藏）。占位串由构建时替换。 */
  const MP_SIG_QR = 'data:image/webp;base64,UklGRloFAABXRUJQVlA4TE0FAAAvj8AjAA8w//M///MfeLDs/p/bRlKpKQx7wi5Hm3O55RfY3smJNUEYHucdoq+b3YFwqTECxI287k3PsMe8bItozoFovsAakilA3ihRmKC/4FL9AFaRPekBIvoPwXHbSFIZEOCemT086fYf8MUpmUDIY8jVeg0FRwMe09zva3GaZZIkqwCXkSWZ1jibAx1WCdHXcpllUB4bAozPsd3KpVxhDZcYZCITLBbiVKYIlKMdLSvcwbnNpTvwtCC8Z6KsZeouuOIKLlpqDkE8TFyhceiHaaAwd3zi/tDjLapOSN4PmOdrvOWH9wIlK3aj8jjjumW2xMj4ga9FiWAwSOWNhh9oMcdr3cFI3miPo/ZouWwxH9PC9988GSiE5mNmDhD+i1fCrpJk5sDDxPBfrUOqysxKnbuQUmqsNPR8LMjMXHwgyqOTVCqYmYsKd/hcJE5o3IGnZIKEl6J8zeLA0WB8Lrdye6xX0HCJNc6AOKlLKfsMOIy47/t+GIYhcZZYZ6mFfZZkgtZyNABA/Ox4eQGsCwCw8H6/nALZuM1Bq0/WXO6e+Jn42RaA/l+eT9QOm03nmt8vARl2R8OYKlSbTsfvzy1Dy27zxBPizSUgdZ7nMe3+8SdcPiOBoyXW+n9n+xl4D5trvoaTIAhHEcXwejjvNA2H5GHSwwdPCI237uENlecU4xNVD5z7fnkYpgjotwTgccvcqbnEyAohfHMq7iFQdXyi4uAb3ve1CFWQFjEieOBzfuArYzQe46oV4ke+licqyE18wjlsek9gAQBSFRFFO7BNp6MbxoxYZeJaizoIf7nEJbYAAD3D/mzPwQFReoxVWaFAIA9c11zG5plLklB5djiMJVlAIDQnaqClrj+BhRU54sLS6WhLMMI4tqf11dq3fmjEcdsJfvbHLZcFxxPiA+fFG7Uin8Q7cK47fvkeMAXGURxXNdSmtmEcE/4h8ITcOt971mpmkx34HwUAo1Bqtp/twXu8IQhpTHHVMOXfamo0U/G9utGFaf4BPAE4Wt0F1GyGHTjQ0bX9XUiKY1DTfRjjGFWz+TJPAFWYBgCMH7RMmPd63NfOQ48lmaTIutwzjzDru5M3huby5KtPCAELVF5g98m+8R56diPD94liqumOr83JkeHwBnmViSeENqdLqlzRhPCXf6BZa2B2BvR4b9GQjaM4Ahhn5w3j8TBmVnzQjMLEJ723IHx/iSx7Q/0WsaEh/BdPa+6NCF5LlLWAIsSf7PUNvy76i7eW8l6WFopAXsUZPygPT2UajMY3CJUd5WFZSwsi0Ce7Q3sfAOLduvKsQBwBj/fOAdG/8vIgHY8RXzWxaWPFX/5yCcjjo3dXq2KN2RkmuC4gSnmyRKDyXBE89LgWpfAbTzAbmkbGBH8SEB+YplD3871qPHW38kjLVaGgJo0ncymuKJm6JMlrPL0NkQZGS/Oulv+zmgduAQXsrU3RLzGdZnJw4wahsrbJga1rkLVxnvgAFxcXuK8UYWdvf7ndAqsVsMe+ubkWkIMBgVA1t9u01iVZa27Ai1quoLCztyS2wFqj+CfO9vYm1QupAyVHEUXE/aFFKFfJ4ZCYvZEbgfx9inYP2NoAgMZm7y8vsmCg4hjU2P4Hp9Ms6Fp3ejPKrA5qBH/AZVgfW2AB+Xoa5Ihgz+Hc6KbuUEaoeJi4tkEzFFw8oKyZLxZYyEGY5oijnaxwl88XmMpu2B0iZpVMZCJKYxAORnWQtf2xBbDSusDsbG/OAJ7w9dG7r6eFytUfAJcRrvnaebmbujcYXQU8pnHo69deHaQBRRTZ5+1Y4ni1XK1Vvj/DF6YAAA==';

  /* 微信群「dsh-metaphysics」的群二维码：7 天一变（此张 2027-01-06 前有效）。
   * 到点后落款只留一句过期说明，不摆一张扫不进群的码；换码时改这两个常量随版本发出。
   * 637×637 纯黑 / 纯白二值图（41×41 模块，每模块 13px，四周各 4 模块白边），无损 WebP（base64 1060 字节），CSS 等比缩到 240px 显示。
   * 由新群海报按模块中心重采样后二值重绘。编码后的 WebP 原图及缩到 240px 的最近邻、双线性、双三次、Lanczos 图均用 zxing-cpp 解出同一群链接，cv2 原图与 INTER_AREA 缩图也通过；改尺寸前务必重跑解码验证。
   * 守卫见 test/signature.test.mjs：每张 base64 必须 >1000 且 <8192（纯色重编码只有 712 字节，会被判红）。
   * 两张码都用 WebP 是为了守住 client.js gzip 的 10KB 余量红线。 */
  const MP_SIG_WX_QR = 'data:image/webp;base64,UklGRhIDAABXRUJQVlA4TAYDAAAvfAKfAA8w//M///MfeJDc2LbcRlfwtFQIDIWhkaEpFIXgZQ+EHsB/731fhne3h4j+Q5IkN25U+EBjlo4GiFnO9d1q+V8/V5jaByt+FIu44lH1gZMXUUR11FC0wtUjzLAMVXu5ndJxrxfgU5q6C9TUYvhRIjzLGI8aap2VLQBR3BTXkFdLb3/xBrc22pimTG0j2gQdiEAXeoBjO7nAhJ5ruikqizU5UwMA6OeoBPPEXpQNS9zrC0SYCjITZX2NS5ciZkMyFG0k3VeUUY8yow6MCFcvpOTWvJOovGRzlK4+qsi9WFEtsgcZQxDu1BSbnAk9cWYmzcBLB1sZ+MLCxSGXc6KMRBu2sifSjBxZASb0NEvSNFOnWj2tdCLs3GOPLjX0UJkOo4w+gMio415D4NR2CQi7612ER5dnco5dcHBTn7oUEZOTdl8mLq4qykysPsCGNVV6R2F8rZaT0XuUYY8aJaeVXoQrVTvaNesS+UDkmSJfu/toswAdExPRChitFWVUrQjUNONNblFE3q67E7mrSjNF0iXAcNmjCgk9RHeeLVorwUznHLsX9UNQ94Li5HnHSzMXsbKjMbmaoKoGVZxzqI4ty6gmBru7rta9qG473NwjvY8OVUQlGeNezc9lka9NvZN8dKtQuaNIM2XePF52x+Q7iY1DlyYBhRl9KlWPUibuqibeTc1eNMU0As96gf72V9Nh8xpiN6ZuKRJorrrgsJnFmNwKLpLOqDwZj/KMCnSnVJYLLLj51UfzbppmqOamG7PteNn98+oGcFNmSRpl7AzzMpNmRlNyLaH21zZVVYFGd5xicj8owJxqbZrRIahZl+SXr/O1Ti20buJ4NXFxFWP6cr5WJNA1RSZnVqET7y5Z5gpTpHbtRPwoD+1BdCLKNQ8WIjmHpbuFp1O7utDDvmZMLr9M3lEwMHfXU9I/MOuFGQdP+Bq/qGpT8eZhRh0vXecekkdIr0emqSqV3ryO2pwz8Xsc7NFlnoG9rubphgVS/SgpZ2Wb5Bz1tfDy/f6P0P/5swA=';
  const MP_SIG_WX_UNTIL = '2027-01-06';

  /* ── 共用小工具：只此一份 ────────────────────────────────────────
   *
   * 日期掩码 / 存储读写 / 缓存哈希 / 中文日期标签 / 当前时刻——这八件事原来在
   * src/app.js（宿主面板）与 src/web-ui.js（独立页）各写一遍，连函数名都一样。
   * 当时的写法只差 pad 与 pad2、imul 是否逐步 >>>0，实测同输入同输出，所以一直
   * 没露头；但「同一件事写两处」迟早分叉：改一边忘另一边，面板认的写法独立页不认，
   * 或者哈希口径悄悄不同、缓存键对不上。这类毛病不报错，只让人觉得「有时准有时
   * 不准」。收成一份，两条链各留一行委托（见两个 src 里的同名注释）。
   *
   * 与 src/groups.mjs 同一套路：共用的事实只存一处，别处只引用。
   */
  const pad2 = (n) => String(n).padStart(2, '0');

  /** 严格的 YYYY-MM-DD，且日期真实存在（闰日、月界都算） */
  function isoDateOk(s) {
    const ymd = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || ''));
    if (!ymd) return false;
    const y = Number(ymd[1]);
    const mo = Number(ymd[2]);
    const d = Number(ymd[3]);
    if (mo < 1 || mo > 12 || d < 1) return false;
    const leap = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
    const days = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    return d <= days[mo - 1];
  }

  /** 把 1990/5/12、1990年5月12日、1990.5.12 归一成 YYYY-MM-DD；不合法返回空串 */
  function normalizeDateText(raw) {
    const ymd = /^(\d{4})\s*[年./-]\s*(\d{1,2})\s*[月./-]\s*(\d{1,2})\s*日?$/.exec(String(raw || '').trim());
    if (!ymd) return '';
    const iso = `${ymd[1]}-${pad2(ymd[2])}-${pad2(ymd[3])}`;
    return isoDateOk(iso) ? iso : '';
  }

  /** 输入过程中的数字掩码：半成品原样保留，粘贴式写法直接归一 */
  function maskDateText(raw) {
    const s = String(raw || '').trim();
    // 连字符日期在输入过程中原样保留（含只打出「1990-5-」的中间态）：刚敲下「1」
    // 就补成「01」，再敲「2」会变成 012 被截掉。等失焦时再统一补零；
    // 斜杠/中文/点号视为粘贴，直接归一。
    if (/^\d{0,4}(-\d{0,2}){0,2}$/.test(s)) return s;
    if (/[年月日/.]/.test(s)) {
      const full = normalizeDateText(s);
      if (full) return full;
    }
    const digits = s.replace(/\D/g, '').slice(0, 8);
    if (digits.length <= 4) return digits;
    if (digits.length <= 6) return `${digits.slice(0, 4)}-${digits.slice(4)}`;
    return `${digits.slice(0, 4)}-${digits.slice(4, 6)}-${digits.slice(6)}`;
  }

  /** 存储读：解析失败 / 隐私模式 / 禁用存储一律返回 null */
  function storeGet(key) {
    try { return JSON.parse(window.localStorage.getItem(key) || 'null'); } catch (e) { return null; }
  }

  /** 存储写：写不进就静默降级，不影响这次排盘 */
  function storeSet(key, val) {
    try { window.localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* 存不了不影响使用 */ }
  }

  /** FNV-1a 32 位 → base36：面板的结果缓存与独立页的盘面缓存共用同一算法 */
  function hash36(s) {
    let h = 0x811c9dc5;
    for (let i = 0; i < s.length; i += 1) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return (h >>> 0).toString(36);
  }

  /** 今天 / 昨天 / 月-日：让「最近用过」能看出是哪次 */
  function dayLabel(ts) {
    const d = new Date(ts);
    if (Number.isNaN(d.getTime())) return '';
    const day = (x) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
    const diff = Math.round((day(new Date()) - day(d)) / 86400000);
    if (diff <= 0) return '今天';
    if (diff === 1) return '昨天';
    return `${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  }

  /** 本机当前时刻（本地时区，不需要权限也不需要联网） */
  function nowParts() {
    const d = new Date();
    return {
      date: `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`,
      time: `${pad2(d.getHours())}:${pad2(d.getMinutes())}`,
    };
  }

  pp.isoDateOk = isoDateOk;
  pp.normalizeDateText = normalizeDateText;
  pp.maskDateText = maskDateText;
  pp.storeGet = storeGet;
  pp.storeSet = storeSet;
  pp.hash36 = hash36;
  pp.dayLabel = dayLabel;
  pp.nowParts = nowParts;

  /* 出盘后参数区切只读：面板与独立页各调一次，名单只在这里维护一份。
   *
   * 以前两条链各写一遍白名单——单页按 id 认 #question/#direction，面板按 class 认
   * .mp-askbox/.mp-askblock/.mp-askonly。同一件事写两处，加一个问事控件就得记得改两边，
   * 漏一处就是「出盘后问法改不动」或者「问事框被一起锁死」。现在统一成 mp-askfree 标记类：
   * 单页的两个控件已在模板里挂上（tools/build-html.mjs），面板的追问/所问/方向本来就带
   * 各自的样式类，一并列在名单里。
   *
   * select / checkbox 没有 readOnly 只能 disabled；disabled 不改 value，
   * collectArgs() 读到的参数不会因此失真，缓存键也不会漂。
   */
  // 「对话入口」是开关设置、不是出生参数：它跟着出生信息一起被锁，出盘后就再也改不动，
  // 而它的标题还写着「点这里关」——所以和问事层一样列进豁免名单。
  const ASK_FREE = '.mp-askfree,.mp-askbox,.mp-askblock,.mp-askonly,.mp-seat';
  pp.ASK_FREE = ASK_FREE;
  pp.lockParams = function (root, locked) {
    if (!root || !root.querySelectorAll) return 0;
    let n = 0;
    root.querySelectorAll('input, select, textarea').forEach((el) => {
      if (el.closest(ASK_FREE)) { el.disabled = false; el.readOnly = false; return; }
      const tag = el.tagName;
      if (tag === 'SELECT' || el.type === 'checkbox' || el.type === 'radio' || el.type === 'button') el.disabled = !!locked;
      else el.readOnly = !!locked;
      n++;
    });
    return n;
  };

  // P1-15：杂曜与辅曜分开一档——盘面四级字号（主星 > 辅曜 > 杂曜 > 年龄长生），
  // 之前 辅星/杂曜 都是 aux，四级里只有两级，杂曜和辅曜一样黑一样大，满盘糊成一片
  const TYPE_CLASS = { 主星: 'main', 吉星: 'good', 煞星: 'bad', 辅星: 'aux', 杂曜: 'minor' };

  const MUT = { 禄: 'lu', 权: 'quan', 科: 'ke', 忌: 'ji' };
  // 「显示三台八座恩光天贵」专用：这四颗是日系吉星，引擎给它们 type='吉星'，
  // 与其它吉星共用 .pp-st.good。只给这四颗追加 st-sbg 供 CSS 单独显隐；
  // 其余星（尤其十四主星）的 class 串保持字面不变，别动 upgrade.test.mjs 的顺序断言。
  const SBG = new Set(['三台', '八座', '恩光', '天贵']);
  // 庙旺得利平不陷 → 三档视觉权重：吉（庙旺）/ 中（得利平）/ 忌（不陷）
  const BR_CLASS = { 庙: 'good', 旺: 'good', 得: 'mid', 利: 'mid', 平: 'mid', 不: 'bad', 陷: 'bad' };
  const POS = {
    巳: [1, 1], 午: [1, 2], 未: [1, 3], 申: [1, 4],
    辰: [2, 1], 酉: [2, 4], 卯: [3, 1], 戌: [3, 4],
    寅: [4, 1], 丑: [4, 2], 子: [4, 3], 亥: [4, 4],
  };

  // 先天八卦：爻自下而上，1 阳 0 阴
  const TRI_BITS = {
    乾: [1, 1, 1], 兑: [1, 1, 0], 离: [1, 0, 1], 震: [1, 0, 0],
    巽: [0, 1, 1], 坎: [0, 1, 0], 艮: [0, 0, 1], 坤: [0, 0, 0],
  };
  const POS_NAME = ['初爻', '二爻', '三爻', '四爻', '五爻', '上爻'];

  // 单引号也转：本仓拼接属性一律用双引号，但「少一个字符就破功」的写法不该赌下一位
  // 贡献者守不守约定（text-node 之外的任何位置都可能被 ' 截断）。
  const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

  // 推断首句强调（使用者反馈：条文结论要第一眼看见）：每段第一句（到第一个句末标点，正文 6–79 字）
  // 包进 .mp-it-key 加粗放大，其余原样。只切分不改字——没命中句末标点时整段照旧，绝不截断。
  const leadHTML = (text, inline) => {
    const s = String(text == null ? '' : text);
    const fmt = inline
      ? (x) => esc(x).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
      : (x) => esc(x);
    const m = s.match(/^(\s*[^。！？!?]{6,79}[。！？!?])([\s\S]+)$/);
    if (!m || !m[2].trim()) return fmt(s);
    return `<b class="mp-it-key">${fmt(m[1])}</b>${fmt(m[2])}`;
  };

  /**
   * 单爻线：阳一整条，阴两段；动爻描红。
   * 用内联 SVG 而非 span+background：缩放不糊，阴爻间隙按画布坐标等比给出。
   * 画布固定 104×12，靠 CSS 控宽高（preserveAspectRatio:none），三种尺寸共用一份几何。
   */
  const hexBar = (yang, moving, size) => {
    const W = 104, H = 12, bh = 7, y = (H - bh) / 2, r = 1.6;
    const gap = 18, seg = Math.round((W - gap) / 2);
    const bars = yang
      ? `<rect x="0" y="${y}" width="${W}" height="${bh}" rx="${r}" fill="currentColor"/>`
      : `<rect x="0" y="${y}" width="${seg}" height="${bh}" rx="${r}" fill="currentColor"/>`
        + `<rect x="${seg + gap}" y="${y}" width="${W - seg - gap}" height="${bh}" rx="${r}" fill="currentColor"/>`;
    return `<svg class="mp-hex${moving ? ' hex-on' : ''}${size ? ' ' + size : ''}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true" focusable="false">${bars}</svg>`;
  };

  // 五行符号：描边取 currentColor，跟着 --wx-* 上色。形状取各元素最易辨识的意象
  // （木＝树 / 火＝焰 / 土＝「土」字骨 / 金＝菱形 / 水＝波纹），12×12 画布。
  const WX_ICON = {
    木: 'M6 1.6V10.8M6 5.2 2.6 2.2M6 7.4 9.4 4.4',
    火: 'M6 1.4C7.6 3.6 9.2 5.4 9.2 7.6A3.2 3.2 0 0 1 2.8 7.6C2.8 5.4 4.4 3.6 6 1.4Z',
    土: 'M1.6 9.6h8.8M6 2.4v7.2M3.4 5.6h5.2',
    金: 'M6 1.2 10.6 6 6 10.8 1.4 6Z',
    水: 'M1.4 7.2C2.9 4.2 4.5 10.2 6 7.2 7.5 4.2 9.1 10.2 10.6 7.2',
  };
  const wxIcon = (el) => {
    const d = WX_ICON[el];
    if (!d) return '';
    return `<svg class="mp-wxi" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  };

  /** 八卦小象：14×10 三爻，自上而下。TRI_BITS 自下而上存，这里翻过来 */
  const triGlyph = (name) => {
    const bits = (TRI_BITS[name] || [0, 0, 0]).slice().reverse();
    const rows = bits.map((b, i) => {
      const y = i * 4;
      return b
        ? `<rect x="0" y="${y}" width="14" height="2" rx="0.6" fill="currentColor"/>`
        : `<rect x="0" y="${y}" width="5.6" height="2" rx="0.6" fill="currentColor"/>`
          + `<rect x="8.4" y="${y}" width="5.6" height="2" rx="0.6" fill="currentColor"/>`;
    }).join('');
    return `<svg class="mp-trig" viewBox="0 0 14 10" aria-hidden="true" focusable="false">${rows}</svg>`;
  };

  // 供测试直接调（同 _palaceDetailHTML 的约定）：符号生成器是纯函数，单独验比从整盘反推更可靠
  pp._hexBar = hexBar;
  pp._wxIcon = wxIcon;
  pp._triGlyph = triGlyph;

  function starsHTML(stars, viewHua, selfHuaMap) {
    if (!stars || !stars.length) return '';
    return stars.map((s) => {
      const cls = TYPE_CLASS[s.type] || 'aux';
      const m = s.mutagen ? `<i class="pp-m ${MUT[s.mutagen]}">${s.mutagen}</i>` : '';
      // 大限/流年四化用空心框，与生年四化的实心框区分
      const vh = viewHua && viewHua[s.name];
      const vm = vh ? `<i class="pp-m view ${MUT[vh]}">${vh}</i>` : '';
      const b = s.brightness ? `<em class="pp-b ${BR_CLASS[s.brightness] || 'mid'}">${s.brightness}</em>` : '';
      // 全表杂曜的入庙标记（天官/天福只有四宫入庙，来路是庙地专论，不是十四主星那张亮度表）
      const tm = s.inTemple ? '<em class="pp-b good">庙</em>' : '';
      // 自化（宫干化回本宫）画成箭头，箭头尖顶在星名前——«化» 从宫干飞出去又落回这颗星，
      // 所以读作「←这笔化飞回本宫」而不是「从这颗星飞出去」。放星名前是关键：
      // 放星名后箭头朝右，视觉上就成了「飞出本宫」，意思正好反了
      const zh = (selfHuaMap && selfHuaMap[s.name]) ? zhaMark(selfHuaMap[s.name], s.name) : '';
      // 日系四吉星单独可寻址（「显示三台八座恩光天贵」开关）；其余星 class 串一字不改
      const extra = SBG.has(s.name) ? ' st-sbg' : '';
      // 顺序：自化箭头 → 星名 → 亮度灰字 → 四化色块。灰字紧贴星名变成一体，彩色实心框独立在末尾，
      // 避免两者字号差导致视觉叠压（试过 星名→四化→亮度，10px 字形会压住 8.5px 的框）
      return `<span class="pp-st ${cls}${extra}">${zh}${s.name}${b}${tm}${m}${vm}</span>`;
    }).join('');
  }

  function agesHTML(age) {
    const list = [];
    for (let i = 0; i < 6; i++) list.push(age + i * 12);
    return list.join(',');
  }

  const NAMES = ['命宫', '兄弟', '夫妻', '子女', '财帛', '疾厄', '迁移', '交友', '官禄', '田宅', '福德', '父母'];
  const BR = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
  const fx = (n) => ((n % 12) + 12) % 12;
  const isTrine = (b, m) => b !== m && [fx(m + 4), fx(m + 8), fx(m + 6)].includes(b);

  function cellHTML(p, soulIdx, view, allPalaces, viewHua, flyByBranch, hsByBranch, laiyinBranch) {
    const pos = POS[p.branch] || [1, 1];
    const b = BR.indexOf(p.branch);
    const cls = ['pp-cell'];
    if (b === soulIdx) cls.push('pp-soul');
    else if (isTrine(b, soulIdx)) cls.push('pp-tri');
    if (p.isBody) cls.push('pp-shen');
    if (laiyinBranch && p.branch === laiyinBranch) cls.push('pp-laiyin');
    if (pos[0] === 4) cls.push('pp-lastrow');
    if (pos[1] === 4) cls.push('pp-lastcol');
    const ss = p.shensha || {};
    const pname = NAMES[fx(soulIdx - b)];
    // 命无正曜：命宫无十四主星时，传统要借对宫（迁移宫）主星来看
    let borrow = '';
    if (b === soulIdx && allPalaces) {
      const isMain = (s) => (TYPE_CLASS[s.type] || '') === 'main';
      if (!(p.stars || []).some(isMain)) {
        const opp = allPalaces.find((x) => BR.indexOf(x.branch) === fx(b + 6));
        const borrowed = opp ? (opp.stars || []).filter(isMain) : [];
        if (borrowed.length) {
          borrow = `<div class="pp-borrow" title="命宫无主星，借对宫（迁移宫）主星">借 ${borrowed.map((s) => s.name).join(' ')}</div>`;
        }
      }
    }
    return `<div class="${cls.join(' ')}" data-pi="${b}" data-view="${view}" role="button" tabindex="0" aria-expanded="false" style="grid-row:${pos[0]};grid-column:${pos[1]}">
      <div class="pp-stars">${starsHTML(p.stars, viewHua, selfHuaMapOf(p))}</div>
      ${borrow}
      <div class="pp-ages">${agesHTML(p.xiaoxian.age)}</div>
      ${fxLineHTML(p, flyByBranch)}
      ${hsLineHTML(p, hsByBranch)}
      <div class="pp-foot">
        <div class="ft-l">
          <span class="ft-dx"><span class="pp-ss-txt">${ss.boshi}</span> ${p.daxian.start}-${p.daxian.end}</span>
          <span class="pp-ss-txt">${ss.jiangqian}</span>
          <span class="pp-ss-txt">${ss.suiqi}</span>
        </div>
        <div class="ft-r">
          <span class="pp-ss-txt">${ss.changsheng}</span>
          <span>${p.ganzhi}</span>
          <span class="ft-pn">${pname}</span>
        </div>
      </div>
    </div>`;
  }

  /* 自化箭头：自化的定义是「宫干化回本宫」，箭头从左侧弧进来、箭头尖顶住星名，
     读成「这笔化飞出去又落回本宫」，不是「从这颗星飞出去」。
     几何按 22×9 画：左侧起笔 → 弧线上行 → 右侧箭头尖落在星名左边缘。
     stroke 跟 currentColor 走，颜色由 .pp-zha.lu/.quan/.ke/.ji 决定。
     位置：星名左边 inline，不绝对定位——宫格左侧常被满星曜占满，绝对定位会压住星名（实测压「紫微 庙」）；
     也不能放星名右边，那样箭头朝外，语义正好反了。 */
  function zhaMark(type, star) {
    return `<span class="pp-zha ${MUT[type]}" title="自化${esc(type)}：${esc(star)}·宫干化回本宫"><svg class="z-a" viewBox="0 0 22 9" role="img" aria-label="自化${esc(type)}">
        <path class="z-shaft" d="M1 7C6.6 7 11.4 5.6 17.2 3.2"/>
        <path class="z-head" d="M20.2 2 17.8 4.9 16.6 1.9Z"/>
      </svg></span>`;
  }
  pp._zhaMark = zhaMark;

  /* selfHua → { 星名: 化类型 }，供 starsHTML 把箭头贴到对应星上。
     同一颗星一般只被一种化命中；万一多条，取第一条（数据层已按四化顺序排）。 */
  function selfHuaMapOf(p) {
    const map = {};
    for (const x of p.selfHua || []) {
      if (!x || !x.star || !MUT[x.type]) continue;
      if (!map[x.star]) map[x.star] = x.type;
    }
    return map;
  }

  /* 飞星派专属：本宫宫干四化飞到哪一宫，逐条摊在宫格内（只此模式展开，CSS 控显隐）。
     宫数据不带 mutagenHits，从 r.daxianList 借：同一宫干，飞化等价。 */
  function fxLineHTML(p, flyByBranch) {
    const hits = (flyByBranch && flyByBranch[p.branch]) || [];
    if (!hits.length) return '';
    const items = hits.map((m) => `<i class="${MUT[m.type] || ''}" title="${esc(m.star)}化${esc(m.type)}">${esc(m.type)}<em>→${esc(m.palace || '未上盘')}</em></i>`).join('');
    return `<div class="pp-fx">${esc(p.ganzhi)}宫干 ${items}</div>`;
  }

  /* 运曜/流曜小字行（「显示运曜和流曜」开关）：宫格内一行小字，形如「运禄巳 运羊午 …」。
     大限视图传该宫的 yunStars（{星名:地支}），流年视图传流X 键值对；默认隐藏，勾选 ppm-d-hs 才显示。
     返回空串时不占位（本命视图、无数据时不渲染）。 */
  function hsLineHTML(p, hsByBranch) {
    const o = (hsByBranch && hsByBranch[p.branch]) || null;
    if (!o) return '';
    const items = Object.entries(o).map(([k, br]) => `<i>${esc(k)}<em>${esc(br)}</em></i>`).join('');
    return `<div class="pp-hs">${items}</div>`;
  }

  function sizhuOf(r) {
    try {
      const E = window.Engine || (window.__PP && window.__PP.Engine);
      if (!E || !E.buildBazi || !r.input) return '';
      const b = E.buildBazi({
        year: r.input.year, month: r.input.month, day: r.input.day,
        hour: r.input.hour, minute: r.input.minute,
        gender: r.input.gender, trueSolar: false,
      });
      return ['year', 'month', 'day', 'hour'].map((k) => b.pillars[k].ganzhi).join(' ');
    } catch (e) { return ''; }
  }

  /* 日干四化：取日柱天干，查十干四化表，四颗化星按本命落宫归堆。
     口径：日干起四化（「显示日干四化」）；表用 sihuaTableOf 的通行表
     这里无法直接调引擎内部表，改用宫干自化同源法——宫干 = 生年干那颗的四化已由
     mutagenMarks 体现，日干四化是另一层。实现：window.Engine 不暴露 sihuaTableOf，
     改从宫干四化反推——十二宫宫干覆盖十干（寅申两支各占两干），日干对应的宫干四化
     可从 daxianList[].mutagenHits（按宫干分组）直接借。 */
  function dayStemOf(r) {
    try {
      const E = window.Engine || (window.__PP && window.__PP.Engine);
      if (!E || !E.buildBazi || !r.input) return null;
      const b = E.buildBazi({
        year: r.input.year, month: r.input.month, day: r.input.day,
        hour: r.input.hour, minute: r.input.minute,
        gender: r.input.gender, trueSolar: false,
      });
      return b.pillars.day.stem;
    } catch (e) { return null; }
  }

  pp.ziweiHTML = function (r) {
    const soulIdx = BR.indexOf(r.soul.branch);
    const ln = (r.liunian && r.liunian[0]) || null;
    const age = ln ? ln.age : 1;
    const dxPalace = r.palaces.find((p) => age >= p.daxian.start && age <= p.daxian.end) || r.palaces[0];
    const dxIdx = BR.indexOf(dxPalace.branch);
    const lnIdx = ln ? BR.indexOf(ln.lifePalace.branch) : soulIdx;

    // 大限 / 流年的四化：把该限干、年干飞出的四化铺到对应星上
    const huaMap = (hits) => {
      const o = {};
      for (const h of hits || []) if (h && h.star) o[h.star] = h.type;
      return o;
    };
    const dxObj = (r.daxianList || []).find((d) => d.branch === dxPalace.branch) || null;
    const huaByView = { da: huaMap(dxObj && dxObj.mutagenHits), ln: huaMap(ln && ln.mutagenHits) };

    const flyByBranch = {};
    for (const d of r.daxianList || []) flyByBranch[d.branch] = d.mutagenHits || [];

    // 日干四化：借宫干四化反推——daxianList[].mutagenHits 按「宫干→四化星」分组，
    // 找到宫干 === 日干的那一宫，其 mutagenHits 就是日干四化（同一张十干四化表）。
    // 星 → 落宫：palaces[].stars 里找星名。
    const riGanHits = (() => {
      const ds = dayStemOf(r);
      if (!ds) return null;
      const hit = (r.daxianList || []).find((d) => d.stem === ds);
      if (!hit) return null;
      const starBranch = {};
      for (const p of r.palaces) for (const s of p.stars || []) if (!(s.name in starBranch)) starBranch[s.name] = p.branch;
      return {
        stem: ds,
        items: (hit.mutagenHits || []).map((h) => ({
          type: h.type, star: h.star,
          branch: starBranch[h.star] || null,
          palace: starBranch[h.star] ? (r.palaces.find((p) => p.branch === starBranch[h.star]) || {}).palace : null,
        })),
      };
    })();
    // 运曜/流曜：按宫位摊。大限视图用 daxianList[].yunStars（{星名:地支}），流年视图用 ln 的 流X/年解 键。
    let lnHsByBranch = null;
    if (ln) {
      lnHsByBranch = {};
      for (const [k, br] of Object.entries(ln)) if (/^(流|年解)/.test(k) && typeof br === 'string' && BR.includes(br)) lnHsByBranch[br] = lnHsByBranch[br] || {}, lnHsByBranch[br][k] = br;
    }
    const hsByView = {
      da: dxObj && dxObj.yunStars
        ? (() => {
            const o = {};
            for (const [k, br] of Object.entries(dxObj.yunStars)) (o[br] = o[br] || {})[k] = br;
            // 限流十二神（随大限宫支重安的岁前/将前）并入同一小字行
            if (dxObj.yunSuiqi) for (const [k, br] of Object.entries(dxObj.yunSuiqi)) (o[br] = o[br] || {})[k] = br;
            if (dxObj.yunJiangqian) for (const [k, br] of Object.entries(dxObj.yunJiangqian)) (o[br] = o[br] || {})[k] = br;
            return o;
          })()
        : null,
      ln: lnHsByBranch,
    };
    if (r.liunian && r.liunian.length) {
      const ln0 = r.liunian.find((x) => x.ganzhi === (r._lnSel || r.liunian[0].ganzhi)) || r.liunian[0];
      if (ln0.lnSuiqi) for (const [k, br] of Object.entries(ln0.lnSuiqi)) (lnHsByBranch[br] = lnHsByBranch[br] || {})[k] = br;
      if (ln0.lnJiangqian) for (const [k, br] of Object.entries(ln0.lnJiangqian)) (lnHsByBranch[br] = lnHsByBranch[br] || {})[k] = br;
    }
    const grid = (m, kind) => r.palaces.map((p) => cellHTML(p, m, kind, r.palaces, huaByView[kind] || null, flyByBranch, hsByView[kind] || null, r.laiyin && r.laiyin.branch)).join('');
    const center = (m, kind) => {
      const mode = kind === 'da'
        ? `<div class="ct-t1">大限 ${dxPalace.ganzhi}　${dxPalace.daxian.start}–${dxPalace.daxian.end} 虚岁</div>`
        : kind === 'ln' && ln
          ? `<div class="ct-t1">流年 ${ln.ganzhi}　虚岁 ${ln.age}</div>`
          : `<div class="ct-t1">${r.daxian.rule.slice(0, 2)}　${r.bureau.name}</div>`;
      return `<div class="pp-center">
        ${mode}
        <div class="ct-t2">公历 ${r.input.year}-${String(r.input.month).padStart(2, '0')}-${String(r.input.day).padStart(2, '0')} ${String(r.input.hour).padStart(2, '0')}:${String(r.input.minute).padStart(2, '0')}</div>
        <div class="ct-t2">农历 ${r.lunar.year}年${r.lunar.isLeap ? `闰${r.lunar.monthRaw || r.lunar.month}` : r.lunar.month}月${r.lunar.day}日${r.hourBranch}时${r.lunar.isLeap && r.lunar.monthRaw && r.lunar.month !== r.lunar.monthRaw ? `（按${r.lunar.month}月起盘）` : ''}</div>
        ${sizhuOf(r) ? `<div class="ct-t3">${sizhuOf(r)}</div>` : ''}
        ${r.nonJieqi ? `<div class="ct-t3 ct-t3nj" title="${esc(r.nonJieqi.note)}">${r.nonJieqi.year} ${r.nonJieqi.month} ${r.nonJieqi.day} ${r.nonJieqi.hour}<em class="nj-tag">非节气</em></div>` : ''}
        <div class="ct-t4">命主 ${r.lifeMaster}${r.lifeMasterNote ? `<span class="pp-dim" title="${esc(r.lifeMasterNote)}">＊</span>` : ''}　身主 ${r.bodyMaster}${r.bodyMasterNote ? `<span class="pp-dim" title="${esc(r.bodyMasterNote)}">＊</span>` : ''}</div>
        <div class="ct-t4">命宫 ${r.soul.branch}　身宫 ${r.body.branch}</div>
        ${kind === 'da' || kind === 'ln' ? `<div class="ct-t4 pp-viewhua">${kind === 'da' ? '大限' : '流年'}四化　${(kind === 'da' ? huaByView.da : huaByView.ln) && Object.keys(kind === 'da' ? huaByView.da : huaByView.ln).length
          ? Object.entries(kind === 'da' ? huaByView.da : huaByView.ln).map(([s2, t]) => `${s2}化${t}`).join('　')
          : '<span class="pp-dim">未飞四化</span>'}</div>` : ''}
        <div class="pp-copts">
          <details class="pp-cmore"><summary>盘心细项</summary>
            <div class="ct-t4">子年斗君 ${r.doujun ? r.doujun.zinian : '—'}　流年斗君 ${ln && ln.doujun ? ln.doujun : '—'}</div>
            <div class="ct-t4">紫微 ${r.ziwei}　天府 ${r.tianfu}　${kind === 'da' ? '大限命宫 ' + BR[dxIdx] : kind === 'ln' ? '流年命宫 ' + BR[lnIdx] : '本命命宫 ' + r.soul.branch}</div>
          </details>
          <div class="pp-legend"><span class="pp-m lu">禄</span><span class="pp-m quan">权</span><span class="pp-m ke">科</span><span class="pp-m ji">忌</span><details class="pp-lg"><summary>图例</summary><div class="pp-lg-b"><span class="lg-t">实心=生年四化</span><span class="lg-t">空心=大限/流年四化</span><span class="lg-t">箭头=自化</span><span class="lg-t">红框=命宫</span><span class="lg-t">浅底=三方四正</span></div></details></div>
        </div>
      </div>`;
    };

    // 盘口口径条（P1-16）：学派名由 CSS 跟着 radio 换，层与年份跟视图走。
    // 学派切换原先只有 tab 高亮，滚到盘中间就不知道自己看的是哪一派了
    const calOf = (kind) => {
      const layer = kind === 'da' ? `大限 ${dxPalace.ganzhi}` : kind === 'ln' && ln ? `流年 ${ln.ganzhi}` : '本命';
      const yz = (sizhuOf(r) || '').split(' ')[0] || '';
      return `<div class="pp-cal"><b class="cal-sc"></b><span class="cal-sep">·</span><span>${layer}</span>${yz ? `<span class="cal-sep">·</span><span>${r.input.year} ${yz}</span>` : ''}</div>`;
    };
    const body = (id, m, kind) => `<div class="pp-body ${id}" data-view="${kind}" data-soul="${m}">${calOf(kind)}<div class="pp-grid">${grid(m, kind)}${center(m, kind)}</div><div class="pp-detail"></div></div>`;


    const cq = r.changqu;
    const chips = cq ? `<div class="pp-chips">
      <span class="pp-chip">昌 ${cq.wenchang.branch}（${cq.wenchang.palace}）</span>
      <span class="pp-chip">曲 ${cq.wenqu.branch}（${cq.wenqu.palace}）</span>
      <span class="pp-chip">${cq.relation}</span>
      <span class="pp-chip">入命三方 ${cq.inSoulSanfang ? '是' : '否'}</span>
      <span class="pp-chip ${cq.absorb.label === '杂' ? 'warn' : 'ok'}">吸收·${cq.absorb.label}</span>
    </div>` : '';
    const pats = (r.patterns || []).length
      ? `<div class="pp-chips">${r.patterns.map((p) => {
        const broke = p.status === 'broken' && Array.isArray(p.breaks) && p.breaks.length;
        const title = `${p.evidence || ''}${broke ? `；破格：${p.breaks.join('；')}` : ''}`;
        return `<span class="pp-chip ${broke ? 'broken' : p.tone === 'good' ? 'ok' : p.tone === 'bad' ? 'warn' : ''}" title="${esc(title)}">${p.name}${broke ? '（破格）' : ''}</span>`;
      }).join('')}</div>` : '';
    const dxs = (r.daxianList || []).length
      ? `<div class="pp-chips">${r.daxianList.slice(0, 8).map((d) => `<span class="pp-chip" title="${esc(`${d.ganzhi} 宫干四化：` + d.mutagenHits.map((m) => `${m.star}化${m.type}→${m.palace || '未上盘'}`).join('、'))}">${d.branch} ${d.ages[0]}-${d.ages[1]}</span>`).join('')}</div>` : '';
    const lnHit = ln && ln.mutagenHits && ln.mutagenHits.length
      ? `<div class="pp-chips">${ln.mutagenHits.map((m) => `<span class="pp-chip ${m.type === '忌' ? 'warn' : m.type === '禄' ? 'ok' : ''}">${m.star}化${m.type}→${m.palace || '未上盘'}</span>`).join('')}</div>` : '';
    // 杂曜全表：开了就把每颗的定宫诀摊开。星名是查得到的，诀文才是这块内容真正的价值——
    // 不看诀，十二颗杂曜在盘上只等于十二个陌生名字。
    const zy = r.zuoyao;
    const zyHTML = !zy ? '' : (zy.placed && zy.placed.length
      ? `<div class="pp-sec"><div class="pp-sec-h">杂曜全表 · 已排 ${zy.placed.length} 颗（${zy.starTotal} 颗盘）</div>
        <div class="pp-chips">${zy.placed.map((x) => `<span class="pp-chip${x.inTemple ? ' ok' : ''}" title="${esc(x.meaning || '')}">${esc(x.name)} ${esc(x.branch)}（${esc(x.palace)}）${x.inTemple ? '·庙' : ''}</span>`).join('')}</div>
        <details class="pp-zy"><summary>逐颗安星诀（${zy.placed.length} 条 · 出多处近代通行辑本并核，属通行说，不是《全书》原文）</summary><div class="pp-zy-v">${esc(zy.verses).replace(/\n/g, '<br>')}</div></div></details>
        ${zy.skipped && zy.skipped.length ? `<div class="pp-zy-s">${zy.skipped.map((s) => esc(s)).join('')}</div>` : ''}</div>`
      : `<div class="pp-sec"><details class="pp-zy-s pp-zy-min"><summary class="pp-sec-h">杂曜 · 本盘 ${zy.starTotal} 颗（通行简盘）</summary>
        <div class="zy-s-v">开「杂曜全表」追加十二颗：解神·天巫·天月·阴煞（生月）／天官·天福·天厨（生年干）／蜚廉·天德·年解（生年支）／天才（命宫＋生年支）·天寿（身宫＋生年支）。${zy.skipped && zy.skipped.length ? `不另立：${zy.skipped.map((s) => esc(s)).join('')}` : ''}</div></details></div>`);
    // 命宫四化飞星：宫干化出的星落在哪一宫，跟着同一支化串到成环
    const flyHTML = r.flyChains ? (() => {
      const chips = ['禄', '权', '科', '忌'].map((t) => {
        const ch = r.flyChains[t];
        if (!ch || !ch.steps.length) return '';
        const path = ch.path.map((p) => String(p).replace(/宫$/, '')).join('→');
        const tip = ch.steps.map((s) => `${s.from}（${s.fromStem}）化${t}${s.star}→${s.to}`).join('；');
        const cls = t === '忌' ? 'warn' : t === '禄' ? 'ok' : '';
        return `<span class="pp-chip ${cls}" title="${esc(tip)}">飞${t} ${esc(path)}${ch.closed ? '↺' : ''}</span>`;
      }).join('');
      return chips ? `<div class="pp-chips">${chips}</div>` : '';
    })() : '';
    // 三方四正一起飞：四宫 16 条按落宫归堆，只摆会聚的那几条
    const flyCompositeHTML = r.flyComposite && Array.isArray(r.flyComposite.labels) && r.flyComposite.labels.length
      ? `<div class="pp-chips">${r.flyComposite.labels.map((l) => {
        const cls = /忌/.test(l) ? 'warn' : /自化/.test(l) ? '' : 'ok';
        const palaceOf = (x) => String(x).replace(/^.*?会/, '').replace(/^禄忌同宫/, '').replace(/自化$/, '');
        const hit = (r.flyComposite.targets || []).find((t) => t.palace === palaceOf(l));
        const tip = hit ? hit.incoming.map((x) => `${x.from}化${x.type}${x.star}`).join('、') : r.flyComposite.note;
        return `<span class="pp-chip ${cls}" title="${esc(tip)}">三方四正 ${esc(l)}</span>`;
      }).join('')}</div>` : '';

    // 流月/流日/流时：流年只能看到「今年」，要落到「这个月这段时间」得再往下一层
    const fl = r.flow;
    const flowHTML = fl ? (() => {
      const muts = (p) => (p.mutagenHits || []).length
        ? p.mutagenHits.map((m) => `<i>${m.star}化${m.type}<em>→${m.palace || '未上盘'}</em></i>`).join('')
        : '<i class="dim">宫干无四化</i>';
      const row = (kind, label, p, note) =>
        `<div class="flow-row" data-t="${kind}"><b>${label}</b><span class="flow-p"><span class="flow-k">${p.ganzhi || '—'}　落${p.palace || '未上盘'}（${p.branch}）</span>${note ? `<em class="flow-same">${note}</em>` : ''}</span><span class="flow-m">${muts(p)}</span></div>`;
      // 日数走满 12 宫就回到同宫，不说明会被当成算错
      const sameAsMonth = fl.day.branch === fl.month.branch;
      const sameNote = sameAsMonth ? '（日数走满一圈，故同宫）' : '';
      return `<div class="pp-flow">
        <div class="flow-row"><b>基准</b><span class="flow-p">${fl.asOf.solar}</span><span class="flow-m">农历 ${fl.asOf.lunar}　流年 ${fl.asOf.yearGanzhi}（斗君 ${fl.year.doujun}）</span></div>
        ${row('month', `流月 ${fl.month.index} 月`, fl.month)}
        ${row('day', `流日 ${fl.day.index} 日`, fl.day, sameNote)}
        ${row('hour', `流时 ${BR[fl.hour.hourIndex]}时`, fl.hour)}
      </div>`;
    })() : '';
    pp._zw = r; // 详情面板用：点击宫位时从这里取完整宫数据
    // 主星分布速览：固定宫位布局（巳午未申 / 辰酉 / 卯戌 / 寅丑子亥），中心留空。
    // 只画引擎已给的 stars（主星/亮度/四化）与 isSoul/isBody，不新增判断。
    const ZW_POS = { 巳: [1, 1], 午: [1, 2], 未: [1, 3], 申: [1, 4], 辰: [2, 1], 酉: [2, 4], 卯: [3, 1], 戌: [3, 4], 寅: [4, 1], 丑: [4, 2], 子: [4, 3], 亥: [4, 4] };
    const mapHTML = `<div class="zw-map" role="img" aria-label="紫微主星分布速览">${(r.palaces || []).map((p) => {
      const pos = ZW_POS[p.branch];
      if (!pos) return '';
      const mains = (p.stars || []).filter((s) => s.type === '主星');
      const stars = mains.length
        ? mains.map((s) => `${esc(s.name)}${s.mutagen ? `<em class="${s.mutagen === '禄' ? 'lu' : s.mutagen === '权' ? 'quan' : s.mutagen === '科' ? 'ke' : 'ji'}">${esc(s.mutagen)}</em>` : ''}${s.brightness ? `<u${/陷|不/.test(s.brightness) ? ' class="fall"' : ''}>${esc(s.brightness)}</u>` : ''}`).join('·')
        : '空宫';
      return `<div class="zw-mc${p.isSoul ? ' soul' : ''}${p.isBody ? ' body' : ''}${mains.length ? '' : ' empty'}" style="grid-area:${pos[0]}/${pos[1]}"><b>${esc(p.branch)}<i>${esc(p.palace || '')}</i></b><span class="zw-ms">${stars}</span>${p.isSoul ? '<span class="zw-tag">命</span>' : ''}${p.isBody ? '<span class="zw-tag b">身</span>' : ''}</div>`;
    }).join('')}<div class="zw-map-center">主星分布</div></div>`;
    return pp.briefHTML(r) + mapHTML + `<div class="pp">
      <input type="radio" name="ppm" id="ppm-ben" class="pp-r" checked>
      <input type="radio" name="ppm" id="ppm-da" class="pp-r">
      <input type="radio" name="ppm" id="ppm-ln" class="pp-r">
      <input type="radio" name="ppm-sc" id="ppm-sc-sihe" class="pp-r" checked>
      <input type="radio" name="ppm-sc" id="ppm-sc-feixing" class="pp-r">
      <input type="radio" name="ppm-sc" id="ppm-sc-sanhe" class="pp-r">
      <!-- 显示设置：14 个复选框必须与 .pp-body / .pp-zhlegend 同层（.pp 的直接子元素）。
           组1/组2 默认勾（观感与旧版一致），组3 默认不勾（纯增强）。不重排盘、不进引擎。 -->
      <input type="checkbox" id="ppm-d-ss" class="pp-r" checked>
      <input type="checkbox" id="ppm-d-sbg" class="pp-r" checked>
      <input type="checkbox" id="ppm-d-zha" class="pp-r" checked>
      <input type="checkbox" id="ppm-d-ages" class="pp-r" checked>
      <input type="checkbox" id="ppm-d-sizhu" class="pp-r" checked>
      <input type="checkbox" id="ppm-d-small" class="pp-r" checked>
      <input type="checkbox" id="ppm-d-shen" class="pp-r" checked>
      <input type="checkbox" id="ppm-d-hua" class="pp-r" checked>
      <input type="checkbox" id="ppm-d-sf" class="pp-r" checked>
      <input type="checkbox" id="ppm-d-laiyin" class="pp-r" checked>
      <input type="checkbox" id="ppm-d-zha-bold" class="pp-r">
      <input type="checkbox" id="ppm-d-bad-ink" class="pp-r">
      <input type="checkbox" id="ppm-d-bold" class="pp-r">
      <input type="checkbox" id="ppm-d-hs" class="pp-r">
      <input type="checkbox" id="ppm-d-rigan" class="pp-r">
      <input type="checkbox" id="ppm-d-njq" class="pp-r">
      <input type="checkbox" id="ppm-d-tjz" class="pp-r">
      <!-- 时间层（P1-18）：流月/流日/流时默认不出，勾哪个出哪个。
           必须在 .pp-time 与 .pp-flow 之前——兄弟选择器只向后找 -->
      ${fl ? '<input type="checkbox" id="ppm-t-month" class="pp-r"><input type="checkbox" id="ppm-t-day" class="pp-r"><input type="checkbox" id="ppm-t-hour" class="pp-r">' : ''}
      <details class="pp-disp">
        <summary>显示设置 · 17 项</summary>
        <div class="pp-preset"><span>预设</span>
          <button type="button" data-pp-preset="simple">简洁</button>
          <button type="button" data-pp-preset="std" class="on">标准</button>
          <button type="button" data-pp-preset="expert">专家</button>
        </div>
        <div class="pp-disp-g"><span>飞星派显示</span>
          <label for="ppm-d-ss"><i class="pp-disp-box"></i>显示神煞</label>
          <label for="ppm-d-sbg"><i class="pp-disp-box"></i>三台八座恩光天贵</label>
          <label for="ppm-d-zha"><i class="pp-disp-box"></i>彩色箭头标识自化</label>
          <label for="ppm-d-ages"><i class="pp-disp-box"></i>流年虚岁年龄</label>
          <label for="ppm-d-sizhu"><i class="pp-disp-box"></i>中宫八字</label>
          <label for="ppm-d-rigan"><i class="pp-disp-box"></i>显示日干四化</label>
          <label for="ppm-d-njq"><i class="pp-disp-box"></i>显示非节气四柱</label>
          <label for="ppm-d-tjz"><i class="pp-disp-box"></i>显示太极点转换信息</label>
        </div>
        <div class="pp-disp-g"><span>四化派显示</span>
          <label for="ppm-d-small"><i class="pp-disp-box"></i>显示小星</label>
          <label for="ppm-d-shen"><i class="pp-disp-box"></i>显示身宫</label>
          <label for="ppm-d-hua"><i class="pp-disp-box"></i>显示命宫四化</label>
          <label for="ppm-d-sf"><i class="pp-disp-box"></i>显示三方四正</label>
          <label for="ppm-d-laiyin"><i class="pp-disp-box"></i>显示来因宫</label>
        </div>
        <div class="pp-disp-g"><span>限流盘显示</span>
          <label for="ppm-d-zha-bold"><i class="pp-disp-box"></i>自化箭头加粗</label>
          <label for="ppm-d-bad-ink"><i class="pp-disp-box"></i>六煞星黑字</label>
          <label for="ppm-d-bold"><i class="pp-disp-box"></i>主辅星加粗</label>
          <label for="ppm-d-hs"><i class="pp-disp-box"></i>显示运曜和流曜</label>
        </div>
      </details>
      <div class="pp-modes">
        <label for="ppm-ben">本命</label><label for="ppm-da">大限</label><label for="ppm-ln">流年</label>
        <span class="pp-soon">点任一宫位看详情</span>
      </div>
      ${fl ? `<div class="pp-modes pp-time">
        <label for="ppm-t-month">＋流月</label><label for="ppm-t-day">＋流日</label><label for="ppm-t-hour">＋流时</label>
        <span class="pp-soon">要落到这个月这几天，再往下一层</span>
      </div>` : ''}
      <div class="pp-modes pp-schools">
        <label for="ppm-sc-sihe">四化</label><label for="ppm-sc-feixing">飞星</label><label for="ppm-sc-sanhe">三合</label>
      </div>
      ${body('ben', soulIdx, 'ben')}
      ${body('da', dxIdx, 'da')}
      ${body('ln', lnIdx, 'ln')}
      ${(() => {
        if (!riGanHits) return '';
        const CLS = { 禄: 'rl', 权: 'rq', 科: 'rk', 忌: 'rj' };
        const items = riGanHits.items
          .map((h) => `<i><em class="${CLS[h.type] || ''}">${h.type}</em>${esc(h.star)}<em>${esc(h.branch || '?')}${h.palace ? `·${esc(h.palace)}` : ''}</em></i>`)
          .join('');
        return `<div class="pp-rigan"><b>日干${esc(riGanHits.stem)}四化</b>${items}</div>`;
      })()}
      <div class="pp-zhlegend">自化图示　<span class="z-lu">${pp._zhaMark('禄', '本宫')}禄</span><span class="z-quan">${pp._zhaMark('权', '本宫')}权</span><span class="z-ke">${pp._zhaMark('科', '本宫')}科</span><span class="z-ji">${pp._zhaMark('忌', '本宫')}忌</span></div>
      <div class="pp-flywrap">${flyHTML}${flyCompositeHTML}</div>
      ${flowHTML}
    </div>${(() => {
      const tail = chips + pats + dxs + lnHit + zyHTML;
      return tail ? `<div class="mp-zw-tags">${tail}</div>` : '';
    })()}`;
  };

  // ── 宫位详情 ────────────────────────────────────────────────
  // 4×4 宫盘必然挤（竖屏主星才 10px），宫内放不下完整星曜、四化、十二神。
  // 点开某宫后把这些摊平，并把它的三方四正一起标出来。
  function starLine(list) {
    if (!list.length) return '<span class="dt-empty">无</span>';
    return list.map((s) => {
      const cls = TYPE_CLASS[s.type] || 'aux';
      const br = s.brightness ? `<em class="dt-br ${BR_CLASS[s.brightness] || 'mid'}">${s.brightness}</em>` : '';
      const tm = s.inTemple ? '<em class="dt-br good">庙</em>' : '';
      const mu = s.mutagen ? `<i class="pp-m ${MUT[s.mutagen]}">${s.mutagen}</i>` : '';
      return `<span class="dt-st ${cls}">${s.name}${br}${tm}${mu}</span>`;
    }).join('');
  }

  function palaceDetailHTML(pi, soulIdx) {
    const r = pp._zw;
    if (!r) return '';
    const at = (idx) => r.palaces.find((p) => BR.indexOf(p.branch) === idx);
    const p = at(pi) || r.palaces.find((x) => BR.indexOf(x.branch) === pi);
    if (!p) return '';
    const b = BR.indexOf(p.branch);
    const nm = NAMES[fx(soulIdx - b)];
    const ss = p.shensha || {};
    const mains = p.stars.filter((s) => s.type === '主星');
    const auxes = p.stars.filter((s) => s.type === '吉星' || s.type === '辅星');
    const bads = p.stars.filter((s) => s.type === '煞星');
    const misc = p.stars.filter((s) => !['主星', '吉星', '辅星', '煞星'].includes(s.type));
    // 自化与盘面统一用箭头：详情里额外标出被化那颗星（盘面靠位置，这里靠文字）
    const selfHua = (p.selfHua || []).length
      ? p.selfHua.map((x) => `<span class="dt-self">${zhaMark(x.type, x.star || '本宫')}${esc(x.star || '')}</span>`).join('')
      : '<span class="dt-empty">无</span>';
    // 三方四正：三合（+4/+8）与对宫（+6）
    const tri = [fx(b + 4), fx(b + 8), fx(b + 6)].map((idx) => {
      const q = at(idx);
      const qn = NAMES[fx(soulIdx - idx)];
      const qm = q ? q.stars.filter((s) => s.type === '主星').map((s) => s.name).join('、') : '';
      const tag = idx === fx(b + 6) ? '对宫' : '三合';
      return `<span class="dt-st">${qn}[${BR[idx]}]<b>${qm || '无主星'}</b><em>${tag}</em></span>`;
    }).join('');
    const at6 = at(fx(b + 6));
    const borrowStars = at6 ? at6.stars.filter((s) => s.type === '主星') : [];
    // 空宫借对宫主星安星，是紫微实务里的固定做法，空着不写等于漏了半宫信息
    const mainRow = mains.length
      ? starLine(mains)
      : `<span class="dt-empty">无主星</span><span class="dt-tri">　借对宫 <b>${borrowStars.length ? borrowStars.map((s) => s.name).join('、') : '亦无主星'}</b></span>`;
    const row = (k, v) => `<div class="dt-dr"><span class="dt-k">${k}</span><div class="dt-v">${v}</div></div>`;
    // 太极点转换（「显示太极点转换信息」开关）：以本宫为新命宫重布十二宫名。
    // 宫序顺时针与本命同名序一致——新命宫=本宫，其后按本命十二宫顺序依次重排。
    const N = NAMES.length;
    const pivotOffset = fx(soulIdx - b); // 本宫在本命盘的宫名序
    const taiji = NAMES.map((_, i) => {
      const idx = fx(b + (i - pivotOffset + N) % N); // 从本宫起，按宫名序号推地支
      return `<span class="dt-st">${NAMES[i]}[${BR[idx]}]</span>`;
    }).join('');

    return `<div class="dt-dh">
        <b>${nm}</b><span>${p.branch}宫 · ${p.ganzhi}</span>
        <span>大限 ${p.daxian.start}–${p.daxian.end} 虚岁</span>
        <span>小限起 ${p.xiaoxian.age} 岁（虚岁）</span>
        ${p.isBody ? '<span>· 身宫</span>' : ''}
        <span class="dt-x" data-pp-close="1">收起</span>
      </div>
      ${row('主星', mainRow)}
      ${row('吉辅', starLine(auxes))}
      ${bads.length ? row('煞星', starLine(bads)) : ''}
      ${misc.length ? row('杂曜', starLine(misc)) : ''}
      ${row('宫干四化', selfHua)}
      ${row('十二神', `<span class="dt-tri">长生 ${ss.changsheng || '—'}　博士 ${ss.boshi || '—'}　将前 ${ss.jiangqian || '—'}　岁前 ${ss.suiqi || '—'}</span>`)}
      ${row('三方四正', `<span class="dt-tri">${tri}</span>`)}
      ${row('太极转换', `<span class="dt-tri dt-taiji">以${nm}[${p.branch}]立太极${taiji}</span>`)}
      <div class="hint">三方四正在盘上已同步标出（浅红描边）。再点一次本宫可收起。</div>`;
  }

  function clearMarks(body) {
    body.querySelectorAll('.pp-cell.pp-sel,.pp-cell.pp-link').forEach((c) => {
      c.classList.remove('pp-sel');
      c.classList.remove('pp-link');
    });
    // 状态同步：aria-expanded 只对当前展开的那一宫为 true
    body.querySelectorAll('.pp-cell[aria-expanded="true"]').forEach((c) => c.setAttribute('aria-expanded', 'false'));
  }

  /* 三方四正连线：点击宫位后，把本宫—对宫—财帛—官禄四点连成虚线。
     实现是纯 SVG overlay：绝对定位在 .pp-body 里、pointer-events:none 不挡点击，
     线段端点由宫位格在 grid 上的行列号换算成百分比坐标，窗口缩放自动跟随。 */
  const SF_POS = { /* 与十二宫 POS 同构：地支 → [row, col]（1-based，含中宫 2/3） */ };
  function drawSanfang(body, pi) {
    clearSanfang(body);
    const grid = body.querySelector('.pp-grid');
    if (!grid) return;
    const targets = [pi, (pi + 6) % 12, (pi + 4) % 12, (pi + 8) % 12];
    /* 三方四正连线：线只走中宫，不穿周边宫位。
       每个宫往中宫一侧的「边中点」取锚：上排宫取下边中点、下排宫取上边中点，
       左列宫取右边中点、右列宫取左边中点。中宫占 col 2~3 / row 2~3（即 25%~75%），
       锚点恰好落在中宫边界上，折线自然被中宫「接住」。 */
    const anchorOf = (b) => {
      const cell = body.querySelector('.pp-cell[data-pi="' + b + '"]');
      if (!cell) return null;
      const r = Number(cell.style.gridRow), c = Number(cell.style.gridColumn);
      /* 锚点 = 该宫「朝中宫的那条竖边」上的点：
         x 永远落在中宫边界（25 或 75），y 取该宫行的中心。
         这样线段从中宫边界出发，全部活动范围被限制在中宫矩形内，
         不会横穿左右两侧的宫位（参考盘的线也只在中间那块动）。 */
      // 左右两列宫：x 取中宫左右边界，y 取该宫行的中心（row 2/3 → y 37.5/62.5，都在中宫内）
      // 上排/下排的角宫（row 1/4）按所属左右列同样处理——y 可能越界，
      // 所以统一把 y 压回中宫范围（25~75 的 1/4、3/4 分位）。
      const yy = Math.min(75, Math.max(25, (r - 0.5) * 25));
      if (c === 1) return [25, yy];
      return [75, yy];
    };
    const pts = targets.map(anchorOf);
    if (pts.some((x) => !x)) return;
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "pp-sf");
    svg.setAttribute("viewBox", "0 0 100 100");
    svg.setAttribute("preserveAspectRatio", "none");
    const mk = (x1, y1, x2, y2) => {
      const l = document.createElementNS("http://www.w3.org/2000/svg", "line");
      l.setAttribute("x1", x1); l.setAttribute("y1", y1);
      l.setAttribute("x2", x2); l.setAttribute("y2", y2);
      svg.appendChild(l);
    };
    /* 三角/菱形画法：四个锚点首尾相连成闭环——
       本宫 → 对宫（对角线，过中心）→ 三合1 → 三合2 → 回本宫。
       两条对角交叉线 + 两条边线，落在中宫的形状就是一个斜菱形，
       形成三角形闭环。 */
    mk(pts[0][0], pts[0][1], pts[1][0], pts[1][1]);
    mk(pts[1][0], pts[1][1], pts[2][0], pts[2][1]);
    mk(pts[2][0], pts[2][1], pts[3][0], pts[3][1]);
    mk(pts[3][0], pts[3][1], pts[0][0], pts[0][1]);
    // 端点小圆点：本宫用实心红点，其余三方用墨点
    for (let i = 0; i < 4; i++) {
      const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      c.setAttribute("cx", pts[i][0]); c.setAttribute("cy", pts[i][1]); c.setAttribute("r", i === 0 ? 0.9 : 0.7);
      if (i === 0) c.setAttribute("style", "fill:var(--red);opacity:.85");
      svg.appendChild(c);
    }
    grid.style.position = "relative";
    grid.appendChild(svg);
  }
  function clearSanfang(body) {
    const old = body.querySelector("svg.pp-sf");
    if (old) old.remove();
  }

  // 全局委托：面板与独立页都不需要额外初始化，panel-kit 一加载就生效
  // ── 显示设置三档预设（P1-19）─────────────────────────────────
  // 预设是「开关集合的宏」：只批量拨 checkbox，不新增任何渲染分支。
  // 简洁 = 只看主星辅星与四化；标准 = 历来默认那 10 项；专家 = 17 项全开。
  const DISP_ALL = [
    'ppm-d-ss', 'ppm-d-sbg', 'ppm-d-zha', 'ppm-d-ages', 'ppm-d-sizhu', 'ppm-d-rigan', 'ppm-d-njq', 'ppm-d-tjz',
    'ppm-d-small', 'ppm-d-shen', 'ppm-d-hua', 'ppm-d-sf', 'ppm-d-laiyin',
    'ppm-d-zha-bold', 'ppm-d-bad-ink', 'ppm-d-bold', 'ppm-d-hs',
  ];
  const DISP_PRESETS = {
    simple: ['ppm-d-hua', 'ppm-d-shen'],
    std: ['ppm-d-ss', 'ppm-d-sbg', 'ppm-d-zha', 'ppm-d-ages', 'ppm-d-sizhu', 'ppm-d-small', 'ppm-d-shen', 'ppm-d-hua', 'ppm-d-sf', 'ppm-d-laiyin'],
    expert: DISP_ALL.slice(),
  };
  function applyDispPreset(name, root) {
    const on = DISP_PRESETS[name];
    if (!on || typeof document === 'undefined') return false;
    const scope = root && root.querySelector ? root : document;
    DISP_ALL.forEach((id) => {
      const cb = scope.querySelector('#' + id);
      if (cb) cb.checked = on.indexOf(id) >= 0;
    });
    scope.querySelectorAll('[data-pp-preset]').forEach((b) => {
      b.classList.toggle('on', b.getAttribute('data-pp-preset') === name);
    });
    return true;
  }
  pp.DISP_PRESETS = DISP_PRESETS;
  pp.DISP_ALL = DISP_ALL;
  pp.applyDispPreset = applyDispPreset;

  function bindZiwei() {
    if (bindZiwei.done || typeof document === 'undefined' || !document.addEventListener) return;
    bindZiwei.done = true;
    const toggle = (cell) => {
      const body = cell.closest('.pp-body');
      if (!body) return;
      const detail = body.querySelector('.pp-detail');
      if (!detail) return;
      // 再点同一宫 → 收起
      if (cell.classList.contains('pp-sel')) {
        clearMarks(body);
        clearSanfang(body);
        detail.classList.remove('open');
        detail.innerHTML = '';
        return;
      }
      clearMarks(body);
      const pi = Number(cell.dataset.pi);
      const soulIdx = Number(body.dataset.soul);
      drawSanfang(body, pi);
      const sel = body.querySelectorAll('.pp-cell');
      sel.forEach((c) => {
        const ci = Number(c.dataset.pi);
        if (ci === fx(pi + 4) || ci === fx(pi + 8) || ci === fx(pi + 6)) c.classList.add('pp-link');
      });
      cell.classList.add('pp-sel');
      cell.setAttribute('aria-expanded', 'true');
      detail.innerHTML = palaceDetailHTML(pi, soulIdx);
      detail.classList.add('open');
    };
    document.addEventListener('click', (e) => {
      const t = e.target;
      const pbtn = t && t.closest ? t.closest('[data-pp-preset]') : null;
      if (pbtn) {
        applyDispPreset(pbtn.getAttribute('data-pp-preset'), pbtn.closest('.pp'));
        return;
      }
      if (t && t.closest && t.closest('[data-pp-close]')) {
        const body = t.closest('.pp-body');
        if (body) {
          clearMarks(body);
          clearSanfang(body);
          const d = body.querySelector('.pp-detail');
          if (d) { d.classList.remove('open'); d.innerHTML = ''; }
          return;
        }
      }
      const cell = t && t.closest ? t.closest('.pp-cell[data-pi]') : null;
      if (cell) toggle(cell);
    });
    // 键盘可达：Enter / 空格等同于点击
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const cell = e.target && e.target.closest ? e.target.closest('.pp-cell[data-pi]') : null;
      if (!cell) return;
      e.preventDefault();
      toggle(cell);
    });
    // 手动拨任一开关 → 三档预设的高亮就不作数了，不能让人以为还在「标准」上
    document.addEventListener('change', (e) => {
      const t = e.target;
      if (!t || !t.id || DISP_ALL.indexOf(t.id) < 0) return;
      const root = t.closest ? t.closest('.pp') : null;
      if (root) root.querySelectorAll('[data-pp-preset]').forEach((b) => b.classList.remove('on'));
    });
  }
  pp.bindZiwei = bindZiwei;
  pp._palaceDetailHTML = palaceDetailHTML; // 供测试直接调
  bindZiwei();

  /** 六爻 / 梅花的卦体：上爻在最上 */
  function hexRows(lines, opt) {
    const o = opt || {};
    const sorted = lines.slice().sort((a, b) => b.position - a.position);
    if (o.plain) {
      return sorted.map((l) => `<div class="mp-hy-row hy-plain${l.moving ? ' is-mv' : ''}">
        <span class="mp-hy-nm">${l.name || POS_NAME[l.position - 1]}</span>
        ${hexBar(l.yinYang === '阳', l.moving)}
      </div>`).join('');
    }
    return sorted.map((l) => {
      const yang = l.yinYang === '阳';
      const sh = o.shiYing
        ? (l.position === o.shi ? '<span class="mp-hy-sy is-shi">世</span>' : l.position === o.ying ? '<span class="mp-hy-sy is-ying">应</span>' : '<span></span>')
        : '<span></span>';
      // 动爻标记沿用传统：老阳 ○ / 老阴 ×。非动爻留同宽空位，六列不抖
      const mv = l.moving
        ? `<i class="mp-hy-mv" title="动爻">${yang ? '○' : '×'}</i>`
        : '<i class="mp-hy-mv"></i>';
      // 纳甲干支按五行着色，与八字盘同一套 --wx-* 色板
      const wxc = WX_CLS[l.element] || '';
      const gz = esc(l.ganzhi || '');
      const gzHTML = wxc && gz ? `<span class="${wxc}">${gz}</span>` : gz;
      return `<div class="mp-hy-row${l.moving ? ' is-mv' : ''}">
        ${sh}
        <span class="mp-hy-nm">${l.name || POS_NAME[l.position - 1]}</span>
        <span class="mp-hy-ln">${hexBar(yang, l.moving)}${mv}</span>
        <span class="mp-hy-gz">${gzHTML}</span>
        <span class="mp-hy-lq">${esc(l.liuqin || '')}</span>
        <span class="mp-hy-ls">${esc(l.liushen || '')}</span>
      </div>`;
    }).join('');
  }

  pp.liuyaoHTML = function (r) {
    // 卦纸卡：本卦朱红轨、变卦靛蓝轨，卦名走楷体；类名沿用旧结构，只加不改
    const box = (kind, hex, cls) => `<div class="mp-hy-box ${cls}">
      <div class="mp-hy-h"><span class="mp-ly-kind">${kind}</span><b>${esc(hex.name)}</b><span class="mp-ly-gsub">${esc(hex.palace)} · ${esc(hex.palaceElement)}</span></div>
      <div class="mp-hy">${hexRows(hex.lines, { shiYing: true, shi: hex.shi, ying: hex.ying })}</div>
    </div>`;
    const ben = box('本卦', r.ben, 'is-ben');
    const bian = r.bian
      ? box('变卦', r.bian, 'is-bian')
      : `<div class="mp-hy-box is-quiet"><div class="mp-hy-h"><b>六爻安静</b><span class="mp-ly-gsub">无动爻，不取变卦</span></div>
          <div class="mp-ly-quiet">断卦以本卦卦辞与世应生克为主。</div></div>`;
    // 起卦条：六枚硬币的结果排成一行，动爻（老阳/老阴）描红
    const cast = r.cast || {};
    const linesVal = Array.isArray(cast.lines) ? cast.lines : [];
    const toks = (Array.isArray(cast.notation) ? cast.notation : []).map((n, i) => {
      const parts = String(n).split(/\s+/);
      const mv = linesVal[i] === 6 || linesVal[i] === 9;
      return `<span class="mp-ly-tok${mv ? ' is-mv' : ''}">${esc(parts[0] || '')}${parts[1] ? `<i>${esc(parts[1])}</i>` : ''}</span>`;
    }).join('');
    // 卦体标签由引擎算好挂在 body.labels 上（六冲/六合/伏吟/反吟），这里只负责摆位置
    const bodyLabels = (r.body && Array.isArray(r.body.labels)) ? r.body.labels : [];
    const bodyRow = bodyLabels.length
      ? `<div class="pp-chips">${bodyLabels.map((l) => {
        const cls = /伏吟/.test(l) ? 'warn' : /反吟/.test(l) ? 'warn' : /化退神/.test(l) ? 'warn' : /六冲|散/.test(l) ? '' : 'ok';
        return `<span class="pp-chip ${cls}">${esc(l)}</span>`;
      }).join('')}</div>`
      : `<div class="pp-chips"><span class="pp-chip">卦体无六冲、六合、伏吟、反吟</span></div>`;
    // 用神：引擎按询问方向算好挂在 useGod 上（含伏神与卦体联动标签），这里只摆位置
    const ug = r.useGod && r.useGod.liuqin ? r.useGod : null;
    const useRow = ug
      ? `<div class="pp-chips">${ug.labels.map((l) => {
        const cls = /空亡|退神|受克|泄气|不上卦/.test(l) ? 'warn'
          : /持世|化进|六合|得飞神生/.test(l) ? 'ok' : '';
        return `<span class="pp-chip ${cls}">${esc(l)}</span>`;
      }).join('')}</div>`
      : `<div class="pp-chips"><span class="pp-chip">用神未取（未指明所问之事）</span></div>`;
    // 旺衰：月建/日辰只给状态标签，缺月建时只有日辰那一半
    const st = r.useGodStrength && Array.isArray(r.useGodStrength.labels) ? r.useGodStrength : null;
    const strengthRow = st && st.labels.length
      ? `<div class="pp-chips">${st.labels.map((l) => {
        const cls = /死|囚|月破|受日辰克|泄|耗/.test(l) ? 'warn'
          : /旺|相|得日辰生|比和/.test(l) ? 'ok' : '';
        return `<span class="pp-chip ${cls}">${esc(l)}</span>`;
      }).join('')}</div>`
      : '';
    // 伏神出伏：用神不上卦时才出现；只摆条件档，不写应期
    const fu = r.fushenAccess && Array.isArray(r.fushenAccess.labels) ? r.fushenAccess : null;
    const fushenRow = fu && fu.labels.length
      ? `<div class="pp-chips">${fu.labels.map((l) => {
        const cls = /可出/.test(l) ? 'ok' : /受压难出|有助有压/.test(l) ? 'warn' : '';
        return `<span class="pp-chip ${cls}">伏神${esc(l)}</span>`;
      }).join('')}</div>`
      : '';
    // 应期线索：只摆触发支与快慢方向，不写日期
    const yq = r.yingqi && Array.isArray(r.yingqi.labels) ? r.yingqi : null;
    const yingqiRow = yq && yq.labels.length
      ? `<div class="pp-chips">${yq.labels.map((l) => {
        const cls = /应期偏速/.test(l) ? 'ok' : /应期待解/.test(l) ? 'warn' : '';
        return `<span class="pp-chip ${cls}" title="只列地支，不出日期">${esc(l)}</span>`;
      }).join('')}</div>`
      : '';
    // 化进/化退的力重：方向之外再叠月建日辰，单列一排，免与卦体标签混读
    const jp = r.jinTuiPower && Array.isArray(r.jinTuiPower.labels) ? r.jinTuiPower : null;
    const jinRow = jp && jp.labels.length
      ? `<div class="pp-chips">${jp.labels.map((l) => {
        const cls = /后劲足|退得缓/.test(l) ? 'ok' : /有限|进得虚|退得实|月破|未定/.test(l) ? 'warn' : '';
        return `<span class="pp-chip ${cls}">${esc(l)}</span>`;
      }).join('')}</div>`
      : '';
    // 全卦逐爻旺衰：五态分布 + 世应 + 破动空，用神那排之外的整卦视角
    const hs = r.hexStrength && Array.isArray(r.hexStrength.labels) ? r.hexStrength : null;
    const hexRow = hs && hs.labels.length
      ? `<div class="pp-chips">${hs.labels.map((l) => {
        const cls = /死|囚|月破|冲空/.test(l) ? 'warn'
          : /旺|相/.test(l) ? 'ok' : '';
        return `<span class="pp-chip ${cls}">${esc(l)}</span>`;
      }).join('')}</div>`
      : '';
    // 卜筮正宗五类信号：只展示信号标签，全文提示挂 title，旧结果无此字段时不出现
    const bz = r.bushizhengzong && Array.isArray(r.bushizhengzong.signals) ? r.bushizhengzong.signals : [];
    const bzzRow = bz.length
      ? `<div class="pp-chips">${bz.map((s) => {
        const cls = /阻力|凶|空/.test(s.tone || '') ? 'warn' : /助力|吉/.test(s.tone || '') ? 'ok' : '';
        return `<span class="pp-chip ${cls}" title="${esc(s.text || '')}">${esc(s.label)}</span>`;
      }).join('')}</div>`
      : '';
    const tagRow = (k, html) => html ? `<div class="mp-ly-row"><span class="mp-ly-k">${k}</span>${html}</div>` : '';
    const tags = tagRow('卦体', bodyRow) + tagRow('用神', useRow) + tagRow('旺衰', strengthRow)
      + tagRow('伏神', fushenRow) + tagRow('应期', yingqiRow) + tagRow('进退', jinRow) + tagRow('全卦', hexRow) + tagRow('正宗', bzzRow);
    return pp.briefHTML(r) + `<div class="pp mp-ly">
      <div class="mp-ly-head">
        <div class="mp-ly-cast"><span class="mp-ly-lab">起卦</span><span class="mp-ly-hint">自下而上</span><span class="mp-ly-toks">${toks}</span></div>
        <span class="mp-ly-day"><i>日辰</i><b>${esc(r.dayGanZhi.name)}</b></span>
      </div>
      <div class="mp-hy-wrap">${ben}${bian}</div>
      <div class="mp-ly-tags">${tags}</div>
    </div>`;
  };

  pp.meihuaHTML = function (r) {
    // 三爻成卦：由上下卦名反推爻线
    const mini = (title, name, upper, lower, note) => {
      const bits = [...(TRI_BITS[lower] || [0, 0, 0]), ...(TRI_BITS[upper] || [0, 0, 0])];
      const rows = bits.slice().reverse().map((b) => hexBar(!!b, false, 'sm')).join('');
      return `<div class="mp-hexbox hb-mini">
        <div class="hb-h">${title}</div>
        <div class="hb-n">${name}</div>
        <div class="mp-mh-mini">${rows}</div>
        <div class="hb-s">${note || `上${upper} 下${lower}`}</div>
      </div>`;
    };
    // 五行着色的小标签：符头图标 + 字，跟着 --wx-* 走
    const triEl = (tri) => {
      const el = TRI_ELEM[tri];
      if (!el) return '';
      return `<span class="mp-trib-el ${WX_CLS[el] || ''}">${wxIcon(el)}${el}</span>`;
    };
    // 本卦：分上下卦，标体用
    const benBits = r.lines.slice().sort((a, b) => b.position - a.position);
    const upperLines = benBits.slice(0, 3);
    const lowerLines = benBits.slice(3);
    const movingInUpper = r.moving >= 4;
    const trib = (label, tri, lines, isBody) => `<div class="mp-trib">
      <div class="mp-trib-h"><span class="mp-trib-k">${label}</span>${triGlyph(tri)}<b class="mp-trib-n">${tri}</b>${triEl(tri)}<span class="mp-tritag ${isBody ? 'tritag-ti' : 'tritag-yong'}">${isBody ? '体' : '用'}</span></div>
      <div class="mp-hy">${hexRows(lines, { plain: true })}</div>
    </div>`;
    const mainBox = `<div class="mp-hexbox">
      <div class="hb-h"><span>本卦</span><span class="hb-move">动 ${r.movingName}</span></div>
      <div class="hb-n">${r.ben.name}</div>
      ${trib('上卦', r.ben.upper, upperLines, !movingInUpper)}
      ${trib('下卦', r.ben.lower, lowerLines, movingInUpper)}
      <div class="hb-s">${r.source}</div>
    </div>`;

    const lv = r.bodyUse.level;
    const lvCls = lv.includes('凶') ? 'bad' : lv.includes('吉') ? 'good' : 'flat';
    const side = (cls, tag, tagCls, tri, el, role) => `<span class="mp-mh-side ${cls}"><span class="mp-tritag ${tagCls}">${tag}</span><b>${esc(tri)}</b><em class="${WX_CLS[el] || ''}">${esc(el)}</em><small>${role}</small></span>`;
    const useLine = `<div class="mp-mh-rel is-${lvCls}">
      <div class="mp-mh-duo">
        ${side('is-ti', '体', 'tritag-ti', r.bodyUse.body.trigram, r.bodyUse.body.element, '代表你')}
        ${side('is-yong', '用', 'tritag-yong', r.bodyUse.use.trigram, r.bodyUse.use.element, '代表所问')}
      </div>
      <div class="mp-mh-verdict"><span class="mh-lv ${lvCls}">${esc(lv)}</span><span>${esc(r.bodyUse.relation)}</span></div>
    </div>`;

    const cuoTri = TRI_OF(r.cuo.name) || ['', ''];
    const zongTri = TRI_OF(r.zong.name) || ['', ''];
    return pp.briefHTML(r) + `<div class="pp mp-mh">
      <div class="mp-mh-main">
        ${mainBox}
        ${mini('互卦', r.hu.name, r.hu.upper, r.hu.lower, '中藏之象')}
        ${mini('变卦', r.bian.name, r.bian.upper, r.bian.lower, `动 ${r.movingName} 后`)}
        ${mini('错卦', r.cuo.name, cuoTri[0], cuoTri[1], '六爻全变')}
        ${mini('综卦', r.zong.name, zongTri[0], zongTri[1], '整卦倒转')}
      </div>
      ${useLine}
    </div>`;
  };

  // 由卦名查上下卦（六十四卦全表，用于错卦/综卦）
  const HEX_TABLE = {
    乾为天: ['乾', '乾'], 天风姤: ['乾', '巽'], 天山遁: ['乾', '艮'], 天地否: ['乾', '坤'],
    风地观: ['巽', '坤'], 山地剥: ['艮', '坤'], 火地晋: ['离', '坤'], 火天大有: ['离', '乾'],
    坎为水: ['坎', '坎'], 水泽节: ['坎', '兑'], 水雷屯: ['坎', '震'], 水火既济: ['坎', '离'],
    泽火革: ['兑', '离'], 雷火丰: ['震', '离'], 地火明夷: ['坤', '离'], 地水师: ['坤', '坎'],
    艮为山: ['艮', '艮'], 山火贲: ['艮', '离'], 山天大畜: ['艮', '乾'], 山泽损: ['艮', '兑'],
    火泽睽: ['离', '兑'], 天泽履: ['乾', '兑'], 风泽中孚: ['巽', '兑'], 风山渐: ['巽', '艮'],
    震为雷: ['震', '震'], 雷地豫: ['震', '坤'], 雷水解: ['震', '坎'], 雷风恒: ['震', '巽'],
    地风升: ['坤', '巽'], 水风井: ['坎', '巽'], 泽风大过: ['兑', '巽'], 泽雷随: ['兑', '震'],
    巽为风: ['巽', '巽'], 风天小畜: ['巽', '乾'], 风火家人: ['巽', '离'], 风雷益: ['巽', '震'],
    天雷无妄: ['乾', '震'], 火雷噬嗑: ['离', '震'], 山雷颐: ['艮', '震'], 山风蛊: ['艮', '巽'],
    离为火: ['离', '离'], 火山旅: ['离', '艮'], 火风鼎: ['离', '巽'], 火水未济: ['离', '坎'],
    山水蒙: ['艮', '坎'], 风水涣: ['巽', '坎'], 天水讼: ['乾', '坎'], 天火同人: ['乾', '离'],
    坤为地: ['坤', '坤'], 地雷复: ['坤', '震'], 地泽临: ['坤', '兑'], 地天泰: ['坤', '乾'],
    雷天大壮: ['震', '乾'], 泽天夬: ['兑', '乾'], 水天需: ['坎', '乾'], 水地比: ['坎', '坤'],
    兑为泽: ['兑', '兑'], 泽水困: ['兑', '坎'], 泽地萃: ['兑', '坤'], 泽山咸: ['兑', '艮'],
    水山蹇: ['坎', '艮'], 地山谦: ['坤', '艮'], 雷山小过: ['震', '艮'], 雷泽归妹: ['震', '兑'],
  };
  const TRI_ELEM = { 乾: '金', 兑: '金', 离: '火', 震: '木', 巽: '木', 坎: '水', 艮: '土', 坤: '土' };
  // 五行字 → 色类（与八字盘共用 .wx-* 色板）；六爻纳甲干支、梅花上下卦五行都按这套上色
  const WX_CLS = { 木: 'wx-wood', 火: 'wx-fire', 土: 'wx-earth', 金: 'wx-metal', 水: 'wx-water' };
  const TRI_EL = (t) => (TRI_ELEM[t] ? ` ${TRI_ELEM[t]}` : '');
  const TRI_OF = (name) => HEX_TABLE[name] || null; // [上卦, 下卦]

  pp.daliurenHTML = function (r) {
    const sc = r.sanChuan;
    const cbox = (c, k) => `<div class="mp-dl-sc-c">
      <div class="mp-dl-sc-k">${k}</div>
      <div class="mp-dl-sc-z">${c.zhi}</div>
      <div class="mp-dl-sc-j">${c.jiangFull || c.jiang}</div>
      <div class="mp-dl-sc-l">${c.liuQin}${c.xunKong ? ' · 空' : ''}</div>
    </div>`;
    const ge = `<div class="mp-dl-sc-c ge">
      <div class="mp-dl-sc-k">格局</div>
      <div class="mp-dl-sc-gn">${r.geJu.name}</div>
      <div class="mp-dl-sc-l">${r.geJu.detail}</div>
    </div>`;
    const keCells = r.siKe.slice().map((x) => `<div class="mp-dl-sk-c">
      <div class="mp-dl-sk-k">${['一课', '二课', '三课', '四课'][x.position - 1] || x.position + '课'}</div>
      <div class="mp-dl-sk-s">${x.shang}</div>
      <div class="mp-dl-sk-x">${x.xia}</div>
      <div class="mp-dl-sk-r">${x.relation} · ${x.jiangFull || x.jiang}</div>
    </div>`).join('');
    const cells = r.pan.map((p) => {
      const pos = POS[p.di] || [1, 1];
      return `<div class="mp-dl-pc" style="grid-row:${pos[0]};grid-column:${pos[1]}">
        <div class="tz">${p.tian}</div>
        <div class="dz">地盘 ${p.di}</div>
        <div class="jz">${p.jiangFull}</div>
      </div>`;
    }).join('');
    const center = `<div class="mp-dl-c">
      <div class="dl-t1">${r.dayGanZhi}日　${r.hourZhi}时</div>
      <div class="dl-t2">${r.dayNight}贵 · 月将 ${r.yueJiang.name}${r.yueJiang.zhi} · 贵人${r.guiren.reverse ? '逆' : '顺'}行</div>
      <div class="dl-t3">${sc.chu.zhi} → ${sc.zhong.zhi} → ${sc.mo.zhi}</div>
      <div class="dl-t2">节气 ${r.jieqi.name}${r.jieqi.time ? ' ' + r.jieqi.time : ''}</div>
    </div>`;
    const cl = r.classics;
    let classic = '';
    if (cl && cl.yong) {
      const cards = [];
      if (cl.qi) cards.push(`<div class="mp-dl-cl-card"><h4>用神气机</h4><div class="mp-dl-cl-key">${esc(cl.qi.label)}</div><p>${esc(cl.qi.text)}</p></div>`);
      if (cl.imagery) cards.push(`<div class="mp-dl-cl-card"><h4>发用取象</h4><div class="mp-dl-cl-key">${esc(cl.yong.zhi)}属${esc(cl.yong.element)} · ${esc(cl.imagery.hint)}</div><p>${esc(cl.imagery.text)}</p></div>`);
      if (cl.relation) cards.push(`<div class="mp-dl-cl-card"><h4>课体顺逆</h4><div class="mp-dl-cl-key">${esc(cl.relation.label)}</div><p>${esc(cl.relation.text)}</p></div>`);
      if (cl.timing) cards.push(`<div class="mp-dl-cl-card"><h4>喜忌期</h4><div class="mp-dl-cl-key">喜 ${esc(cl.timing.joy.stems)}（${esc(cl.timing.joy.element)}）　避 ${esc(cl.timing.foe.stems)}（${esc(cl.timing.foe.element)}）</div><p>${esc(cl.timing.text)}</p></div>`);
      const sigs = (cl.signals || []).map((s) => `<div class="mp-dl-cl-sig ${esc(s.tone || 'info')}"><b>${esc(s.name)}</b><span>${esc(s.text)}</span></div>`).join('');
      classic = `<section class="mp-dl-cl" aria-label="经占">
        <div class="mp-dl-cl-h"><b>经占</b><span>${esc(cl.source)} · 只取盘面可验算的条文</span></div>
        <div class="mp-dl-cl-grid">${cards.join('')}</div>
        ${sigs}
        <p class="mp-dl-cl-note">${esc(cl.note)}</p>
      </section>`;
    }
    return pp.briefHTML(r) + `<div class="pp mp-dl">
      <div class="mp-dl-head">日 ${r.dayGanZhi}　时 ${r.hourZhi}（${r.dayNight}贵）　月将 ${r.yueJiang.name}${r.yueJiang.zhi}　节气 ${r.jieqi.name}　贵人${r.guiren.reverse ? '逆' : '顺'}行</div>
      <div class="mp-dl-sc">${cbox(sc.chu, '初传')}${cbox(sc.zhong, '中传')}${cbox(sc.mo, '末传')}${ge}</div>
      <div class="mp-dl-sk">${keCells}</div>
      <div class="mp-dl-pan2">${cells}${center}</div>
      ${(r.shensha || []).length ? `<div class="mp-dl-ss"><b>神煞</b>${r.shensha.map((x) => `<span title="${esc(x.note || '')}">${x.name}<i>${x.branch}</i></span>`).join('')}</div>` : ''}
      ${classic}
      <div class="mp-dl-legend"><span>大字＝天盘支</span><span>小字＝地盘（固定十二支）</span><span>右下＝天将</span></div>
    </div>`;
  };

  // 塔罗牌面图集（src/tarot-art.js，按需由页面载入）与 CARD_ROWS 顺序一致
  const tarotArtOf = () => typeof window !== 'undefined' ? window.__MP_TAROT_ART__ : null;
  const tarotArtPos = (c, TAROT_ART) => {
    if (!TAROT_ART || !TAROT_ART.slugs) return '';
    const slug = String(c.en || '').replace(/[^A-Za-z0-9]/g, '');
    const idx = String(TAROT_ART.slugs).split('|').indexOf(slug);
    if (idx < 0) return '';
    const x = idx % TAROT_ART.cols, y = Math.floor(idx / TAROT_ART.cols);
    return `background-position:${(x / (TAROT_ART.cols - 1) * 100).toFixed(4)}% ${(y / (TAROT_ART.rows - 1) * 100).toFixed(4)}%;`;
  };

  pp.tarotHTML = function (r) {
    const TAROT_ART = tarotArtOf();
    const cards = r.cards.map((c) => `
      <div class="mp-tt-card ${c.upright ? 'tt-up' : 'tt-rev'}">
        <div class="mp-tt-pos" title="${esc(c.positionHint || '')}">${c.position}</div>
        <div class="mp-tt-name">${c.name}${c.number ? `<span class="mp-tt-no">${c.number}</span>` : ''}</div>
        ${c.en ? `<div class="mp-tt-en">${c.en}</div>` : ''}
        ${TAROT_ART ? `<div class="mp-tt-artbox"><div class="mp-tt-art ${c.upright ? '' : 'rev'}" style="${tarotArtPos(c, TAROT_ART)}" aria-label="${esc(c.name)}本地牌面"></div></div>` : ''}
        <div class="mp-tt-ori">${c.orientation}</div>
        ${c.image ? `<div class="mp-tt-img">牌面：${c.image}</div>` : ''}
        ${c.core ? `<div class="mp-tt-core">${c.core}</div>` : ''}
        <div class="mp-tt-kw">${c.keywords.map((k) => `<span>${k}</span>`).join('')}</div>
        <div class="mp-tt-el">${c.arcana} · ${c.element}${c.suit ? ' · ' + c.suit + (c.rankCn ? c.rankCn : '') : ''}${c.domain ? ' · ' + c.domain : ''}${c.astro ? ` · ${c.astro}` : (c.role ? ` · ${c.role}` : '')}</div>
      </div>`).join('');
    // 所问之事是用户原文，必须转义后再进 innerHTML（塔罗面板曾漏这一处）
    const q = r.question ? esc(r.question) : '<span class="pp-dim">（未填写，可在上方输入后重抽）</span>';
    // 解读段落里会回显用户问题（"你问的是「…」"），同样走转义
    const reading = (r.reading || []).map((p) => `<p>${esc(p)}</p>`).join('');
    return pp.briefHTML(r) + `<div class="pp mp-tt">
      <div class="mp-tt-q"><b>所问</b>${q}</div>
      <div class="mp-tt-head">${r.spread}${r.castAt ? `　·　抽牌于 ${r.castAt}` : ''}</div>
      <div class="mp-tt-grid">${cards}</div>
      <div class="mp-tt-read"><div class="mp-tt-rt">牌面解读</div>${reading}</div>
      <div class="mp-tt-note"><div class="mp-tt-rt">你的记录</div>
        <textarea class="mp-tt-ta" rows="4" placeholder="写下判断或对照后的想法……（仅本页可见，不保存）"></textarea>
      </div>
      ${r.systemNote ? `<div class="mp-tt-tip">${r.systemNote}</div>` : ''}
      <div class="mp-tt-tip">塔罗用于自我觉察与娱乐，不作确定性预言。</div>
    </div>`;
  };

  /** 同一只签筒，结果卡与空状态的迷你入口共用一份 SVG，免得两处画风走散。 */
  pp.QIAN_CUP_SVG = '<svg viewBox="0 0 96 124" role="presentation" focusable="false">'
    + '<ellipse class="qn-shadow" cx="48" cy="118" rx="29" ry="5"/>'
    + '<rect class="qn-stick" x="33" y="8" width="7" height="50" rx="3" transform="rotate(-8 36 33)"/>'
    + '<rect class="qn-stick hot" x="43" y="2" width="7" height="58" rx="3" transform="rotate(2 46 31)"/>'
    + '<rect class="qn-stick" x="55" y="10" width="7" height="48" rx="3" transform="rotate(11 58 34)"/>'
    + '<path class="qn-body" d="M20 42h56l-5 64a4 4 0 0 1-4 4H29a4 4 0 0 1-4-4Z"/>'
    + '<ellipse class="qn-rim" cx="48" cy="42" rx="28" ry="8"/>'
    + '<text class="qn-zi" x="48" y="84" text-anchor="middle">签</text>'
    + '</svg>';

  /** 空状态里的迷你签筒内容；外层按钮由 app.js / web-ui.js 各自包，点击行为不写在字符串里。 */
  pp.qianOracleHTML = function () {
    return `<span class="mp-qn-o-cup" aria-hidden="true">${pp.QIAN_CUP_SVG}</span>`
      + '<span class="mp-qn-o-tx"><b>轻点一下</b><i>摇一摇 · 抽今日福签</i></span>';
  };

  pp.qianHTML = function (r) {
    if (!r || r.system !== 'qian' || !r.slip) return pp.quickHTML(r);
    const s = r.slip;
    const lv = { 上上: 'ss', 上: 's', 中: 'z', 平: 'p' }[s.level] || 'p';
    const no = String(s.no).padStart(2, '0');
    const hist = (r.history || []).map((x, i) => {
      const k = { 上上: 'ss', 上: 's', 中: 'z', 平: 'p' }[x.level] || 'p';
      return `<li class="mp-qn-h-row lv-${k}${i === 0 ? ' on' : ''}" title="${esc(x.date)} ${esc(x.weekday)} · ${esc(x.level)} · ${esc(x.title)}">
        <span class="mp-qn-h-d"><i class="mp-qn-h-l" aria-hidden="true"></i>${esc(x.date.slice(5))}</span>
        <span class="mp-qn-h-t">${esc(x.title)}</span>
      </li>`;
    }).join('');
    return pp.briefHTML(r) + `<div class="pp mp-qn mp-qn-lv-${lv}" aria-label="今日福签">
      <div class="mp-qn-stage">
        <div class="mp-qn-cup" aria-hidden="true">
          ${pp.QIAN_CUP_SVG}
        </div>
        <div class="mp-qn-card">
          <div class="mp-qn-top">
            <span class="mp-qn-kicker">第 ${no} 签 · 共 ${esc(s.total)} 支 · ${esc(s.level)}</span>
            <span class="mp-qn-seal" aria-hidden="true">${esc(s.level)}</span>
          </div>
          <h2 class="mp-qn-title">${esc(s.title)}</h2>
          <p class="mp-qn-verse"><span>${esc(s.verse[0])}</span><span>${esc(s.verse[1])}</span></p>
          <div class="mp-qn-blk"><b>签意</b><p>${esc(s.meaning)}</p></div>
          <div class="mp-qn-blk"><b>今日可为</b><p>${esc(s.advice)}</p></div>
          <div class="mp-qn-chips">${(s.chips || []).map((c) => `<span>${esc(c)}</span>`).join('')}</div>
        </div>
      </div>
      <p class="mp-qn-aside">${esc(r.aside)}</p>
      <div class="mp-qn-meta">
        <span>${esc(r.meta.date)}</span><span>${esc(r.meta.weekday)}</span>
        <span>${esc(r.meta.lunar)}</span><span>${esc(r.meta.ganzhi)}</span>
      </div>
      <div class="mp-qn-hist">
        <div class="mp-qn-histh"><b>近七日</b><span>一日一签 · 不重摇</span></div>
        <ol>${hist}</ol>
      </div>
      <p class="mp-qn-tip">${esc(r.rules)}　${esc(r.disclaimer)}</p>
    </div>`;
  };

  /** 灵签的迷你入口：与福签同一只签筒，文案说清「一事一签、可重摇」。 */
  pp.guanyinOracleHTML = function () {
    return `<span class="mp-qn-o-cup" aria-hidden="true">${pp.QIAN_CUP_SVG}</span>`
      + '<span class="mp-qn-o-tx"><b>轻点一下</b><i>摇一摇 · 抽一支灵签</i></span>';
  };

  pp.guanyinHTML = function (r) {
    if (!r || r.system !== 'guanyin' || !r.slip) return pp.quickHTML(r);
    const s = r.slip;
    const lv = { 上: 's', 中: 'z', 下: 'x' }[s.level] || 'z';
    const no = String(s.no).padStart(2, '0');
    const q = String((r.meta && r.meta.question) || '').trim();
    const poem = (s.poem || []).map((line) => `<span>${esc(line)}</span>`).join('');
    return pp.briefHTML(r) + `<div class="pp mp-qn mp-lq mp-lq-lv-${lv}" aria-label="观音灵签">
      <div class="mp-qn-stage">
        <div class="mp-qn-cup" aria-hidden="true">
          ${pp.QIAN_CUP_SVG}
        </div>
        <div class="mp-qn-card">
          <div class="mp-qn-top">
            <span class="mp-qn-kicker">第 ${no} 签 · 共 ${esc(s.total)} 支 · ${esc(s.level)}签 · ${esc(s.palace)}</span>
            <span class="mp-qn-seal" aria-hidden="true">${esc(s.level)}</span>
          </div>
          <h2 class="mp-qn-title">${esc(s.title)}</h2>
          <p class="mp-qn-verse mp-lq-verse">${poem}</p>
          ${s.omen ? `<p class="mp-lq-omen">${esc(s.omen)}</p>` : ''}
          <div class="mp-qn-blk"><b>签意</b><p>${esc(s.meaning)}</p></div>
          <div class="mp-qn-blk"><b>可为</b><p>${esc(s.advice)}</p></div>
          <div class="mp-qn-chips">${(s.chips || []).map((c) => `<span>${esc(c)}</span>`).join('')}</div>
        </div>
      </div>
      ${r.aside ? `<p class="mp-qn-aside">${esc(r.aside)}</p>` : ''}
      ${q ? `<p class="mp-lq-ask"><b>所问</b>${esc(q)}</p>` : ''}
      <div class="mp-qn-meta">
        <span>${esc(s.level)}签</span><span>${esc(s.palace)}</span>
        <span>第 ${s.no} / ${esc(s.total)} 签</span><span>${esc((r.meta && r.meta.method) || '摇签')}</span>
      </div>
      <button type="button" class="mp-qn-again" data-lq-again>再摇一签</button>
      <p class="mp-qn-tip">${esc(r.rules)}　${esc(r.disclaimer)}</p>
    </div>`;
  };

  // 三方合盘表：只并列三对，不给「三人合计」——合成总分会把「和谁相处」混为一谈
  const hepanTripleHTML = (t) => {
    if (!t || !Array.isArray(t.pairs) || !t.pairs.length) return '';
    const dims = t.pairs[0].dimensions || [];
    const head = `<tr><th scope="col">一对</th><th scope="col">契合度</th>`
      + dims.map((d) => `<th scope="col">${esc(d.label)}</th>`).join('') + '</tr>';
    const rows = t.pairs.map((p) => `<tr><th scope="row">${esc(p.a)} × ${esc(p.b)}</th>`
      + `<td>${p.total == null ? '—' : `${esc(p.total)}/100`}`
      + `<span class="mp-hp-lv">${esc(p.level || '')}</span></td>`
      + (p.dimensions || []).map((d) => `<td>${d.score >= 0 ? '+' : ''}${esc(d.score)}</td>`).join('')
      + '</tr>').join('');
    const lead = t.spread >= 3 && t.best
      ? `最顺：<b>${esc(t.best.a)} × ${esc(t.best.b)}</b>（${esc(t.best.total)}/100）`
        + (t.hardest ? `；最需磨合：<b>${esc(t.hardest.a)} × ${esc(t.hardest.b)}</b>（${esc(t.hardest.total)}/100）` : '')
      : `三对分数接近（相差 ${esc(t.spread)} 分），不排名`;
    const focus = t.focus && t.focus.spread >= 3
      ? `<p>差异最大的一维：<b>${esc(t.focus.label)}</b>（三对相差 ${esc(t.focus.spread)} 分）</p>` : '';
    return `<div class="mp-hp-triple">
      <div class="mp-hp-ith">三方合盘 · 三对并列</div>
      <table><thead>${head}</thead><tbody>${rows}</tbody></table>
      <p>${lead}</p>${focus}
      <p>${esc(t.note || '')}</p>
    </div>`;
  };

  pp.hepanHTML = function (r) {
    const side = (x, who) => `<div class="mp-hp-side">
      <div class="mp-hp-who">${who}</div>
      <div class="mp-hp-gz">${x.pillars.join(' ')}</div>
      <div class="mp-hp-kv"><span>日主</span><b>${x.dayMaster}</b></div>
      <div class="mp-hp-kv"><span>日支</span><b>${x.dayBranch}</b></div>
      <div class="mp-hp-kv"><span>强弱</span><b>${x.strength || '—'}</b></div>
      <div class="mp-hp-kv"><span>喜用</span><b>${x.favor || '—'}</b></div>
    </div>`;
    const dims = r.dimensions.map((d) => `<div class="mp-hp-dim">
      <div class="mp-hp-dimh"><span>${d.label}</span><b class="${d.score >= 10 ? 'good' : d.score < 0 ? 'bad' : ''}">${d.score >= 0 ? '+' : ''}${d.score}</b></div>
      <div class="mp-hp-dimt">${d.text}</div>
    </div>`).join('');
    return pp.briefHTML(r) + `<div class="pp mp-hp">
      <div class="mp-hp-head"><b>${r.score.level}</b><span>${r.score.total}/100</span></div>
      <div class="mp-hp-sides">${side(r.a, '你')}${side(r.b, '对方')}</div>
      <div class="mp-hp-dims">${dims}</div>
      ${hepanTripleHTML(r.triple)}
      <div class="mp-hp-notes">${r.notes.map((n) => `<p>${n}</p>`).join('')}</div>
    </div>`;
  };

  // 奇门盘面事实：键值型数据用 dl 承载，与解读区的结论分开——
  // 「事实」可复核，「关系/结论」才进解读。
  pp.qimenFactsHTML = function (r) {
    if (!r || !r.palaces) return '';
    const row = (k, v) => `<div class="relation__row"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`;
    // 门/星按月令的五态：旺 景门；相 死门、生门；…
    const stateCell = (g) => {
      if (!g) return '—';
      const parts = ['旺', '相', '休', '囚', '死'].filter((k) => Array.isArray(g[k]) && g[k].length)
        .map((k) => `${k} ${g[k].join('、')}`);
      return parts.join('；') || '—';
    };
    const rows = [
      ['局数', `${r.ju}${r.yuan ? `（${r.yuan}）` : ''}`],
      ['节气', `${r.jieqi || '—'}${r.jieqiTime ? `（${r.jieqiTime}）` : ''}`],
      ['四柱', `${r.siZhu ? `${r.siZhu.year} ${r.siZhu.month} ${r.siZhu.day} ${r.siZhu.time}` : '—'}`],
      ['值符', r.zhiFu ? `${r.zhiFu.star} · ${r.zhiFu.gong}宫` : '—'],
      ['值使', r.zhiShi ? `${r.zhiShi.gate} · ${r.zhiShi.gong}宫` : '—'],
      ['旬首', r.xunshou || '—'],
      ['空亡', (r.kongWang || []).join('') || '—'],
      ['驿马', r.ma && r.ma.zhi ? `${r.ma.zhi}${r.ma.gong ? `（${r.ma.gong}宫）` : ''}` : '—'],
      ['换局规则', r.juMethodNote || r.juMethod || '—'],
      ['晚子时', r.lateZiHourMode === 'next-day' ? '23:00 后归次日' : '23:00 后仍归当日'],
      ['击刑', (r.conditions && r.conditions.jiXing && r.conditions.jiXing.length)
        ? r.conditions.jiXing.map((x) => `${x.palace}宫${x.stem}`).join('、') : '本盘无'],
      ['三奇入墓', (r.conditions && r.conditions.ruMu && r.conditions.ruMu.length)
        ? r.conditions.ruMu.map((x) => `${x.palace}宫${x.stem}`).join('、') : '本盘无'],
      ['六仪入墓', (r.conditions && r.conditions.liuYiRuMu && r.conditions.liuYiRuMu.length)
        ? r.conditions.liuYiRuMu.map((x) => `${x.palace}宫${x.stem}`).join('、') : '本盘无'],
      ['十干克应', (() => {
        const cells = [...(r.palaces || []), r.centerPalace].filter((p) => p && p.ganYing);
        return cells.map((p) => `${p.palace}宫 ${p.ganYing.tian}加${p.ganYing.di}「${p.ganYing.name}」`).join('；') || '—';
      })()],
      ['月令', r.month && r.month.branch ? `${r.month.branch}（${r.month.element}）` : '—'],
      ['门旺衰', stateCell(r.states && r.states.gate)],
      ['星旺衰', stateCell(r.states && r.states.star)],
      ['干旺衰', stateCell(r.states && r.states.stem)],
      ['干宫生克', (() => {
        const order = ['干克宫', '宫克干', '干生宫', '宫生干', '比和'];
        const g = {};
        for (const p of r.palaces || []) {
          const rel = p.stemRelation || null;
          if (!rel || rel.type === 'unknown' || !p.tianPan) continue;
          (g[rel.type] = g[rel.type] || []).push(p.tianPan);
        }
        return order.filter((k) => g[k]).map((k) => k + ' ' + g[k].join('、')).join('；') || '—';
      })()],
    ];
    return `<dl class="relation mp-qm-facts" aria-label="奇门盘面事实">${rows.map(([k, v]) => row(k, v)).join('')}</dl>`;
  };

  // 九宫按洛书方位排布：巽4 离9 坤2 / 震3 中5 兑7 / 艮8 坎1 乾6
  const QM_ROWS = [['4', '9', '2'], ['3', '5', '7'], ['8', '1', '6']];
  pp.qimenHTML = function (r) {
    const byGong = {};
    for (const p of r.palaces) byGong[p.palace] = p;
    const cell = (g) => {
      if (g === '5') {
        return `<div class="pp-qm-cell center">
          <div class="pp-qm-ju">${r.ju}</div>
          <div class="pp-qm-kv">${r.siZhu.year} ${r.siZhu.month}</div>
          <div class="pp-qm-kv">${r.siZhu.day} ${r.siZhu.time}</div>
          <div class="pp-qm-kv dim">${r.jieqi} ${r.yuan}</div>
        </div>`;
      }
      const p = byGong[g] || {};
      return `<div class="pp-qm-cell">
        <div class="pp-qm-top"><span class="god">${p.god || ''}</span><span class="mk">${p.kong ? '空' : ''}${p.ma ? '马' : ''}</span></div>
        <div class="pp-qm-mid"><span class="tp">${p.tianPan || ''}</span><span class="star">${p.star || ''}</span></div>
        <div class="pp-qm-mid"><span class="dp">${p.diPan || ''}</span><span class="gate">${p.gate || ''}</span></div>
        <div class="pp-qm-bot"><span>${p.anGan || ''}</span><span class="no">${g}</span></div>
        <div class="pp-qm-bot"><span class="dim">${(p.stemRelation && p.stemRelation.type !== 'unknown') ? p.stemRelation.type : ''}</span><span class="dim">${p.stemState || ''}</span></div>
        <div class="pp-qm-bot"><span class="dim">${p.ganYing ? esc(`${p.ganYing.tian}加${p.ganYing.di} ${p.ganYing.name}`) : ''}</span></div>
      </div>`;
    };
    return pp.briefHTML(r) + `<div class="pp mp-qm">
      <div class="mp-qm-head">
        <b>${r.ju}</b>
        <span>${r.siZhu.year} ${r.siZhu.month} ${r.siZhu.day} ${r.siZhu.time}</span>
        <span>节气 ${r.jieqi}（${r.jieqiTime}）</span>
        <span>值符 ${r.zhiFu.star}（${r.zhiFu.gong}宫）　值使 ${r.zhiShi.gate}（${r.zhiShi.gong}宫）</span>
        <span>旬首 ${r.xunshou}　空亡 ${r.kongWang.join('') || '—'}　驿马 ${r.ma.zhi || '—'}</span>
      </div>
      <div class="mp-qm-grid">${QM_ROWS.map((row) => row.map(cell).join('')).join('')}</div>
      <div class="mp-qm-legend">上＝九星　中＝天盘干／八门　下＝地盘干／宫号　角落＝八神</div>
      <div class="mp-qm-rules">${r.rules.map((x) => `<p>${x}</p>`).join('')}</div>
    </div>`;
  };

  pp.ziweiHepanHTML = function (r) {
    const side = (x, who) => `<div class="mp-hp-side">
      <div class="mp-hp-who">${who}</div>
      <div class="mp-hp-gz">命宫 ${x.soul.branch}　夫妻 ${x.soul.branch ? '' : ''}${x.spouseStars.length ? '' : ''}</div>
      <div class="mp-hp-kv"><span>命宫主星</span><b>${x.soulStars.join('、') || '无正曜'}</b></div>
      <div class="mp-hp-kv"><span>夫妻宫主星</span><b>${x.spouseStars.join('、') || '无正曜'}</b></div>
      <div class="mp-hp-kv"><span>五行局</span><b>${x.bureau}</b></div>
      <div class="mp-hp-kv"><span>身宫</span><b>${x.body.branch}（${x.body.lands || '—'}）</b></div>
      <div class="mp-hp-kv"><span>生年四化</span><b>${x.natalSihua.join('、')}</b></div>
    </div>`;
    const dims = r.dimensions.map((d) => `<div class="mp-hp-dim">
      <div class="mp-hp-dimh"><span>${d.label}</span><b class="${d.score >= 10 ? 'good' : d.score < 0 ? 'bad' : ''}">${d.score >= 0 ? '+' : ''}${d.score}</b></div>
      <div class="mp-hp-dimt">${d.text}</div>
    </div>`).join('');
    const list = (who) => (r.interactions || []).filter((h) => h.who === who)
      .map((h) => `<li><b class="m-${h.mutagen}">${h.mutagen}</b>${h.star}：本命${h.ownPalace} → 对方${h.landingPalace || '盘外'}${h.strong ? '<i>（强）</i>' : ''}</li>`).join('');
    return pp.briefHTML(r) + `<div class="pp mp-hp">
      <div class="mp-hp-head"><b>${r.score.level}</b><span>${r.score.total}/100　紫微合盘</span></div>
      <div class="mp-hp-sides">${side(r.a, '你')}${side(r.b, '对方')}</div>
      <div class="mp-hp-dims">${dims}</div>
      <div class="mp-hp-inter">
        <div><div class="mp-hp-ith">你的四化 落在对方</div><ul>${list('你') || '<li>无</li>'}</ul></div>
        <div><div class="mp-hp-ith">对方的四化 落在你</div><ul>${list('对方') || '<li>无</li>'}</ul></div>
      </div>
      ${hepanTripleHTML(r.triple)}
      <div class="mp-hp-notes">${r.notes.map((n) => `<p>${n}</p>`).join('')}</div>
    </div>`;
  };

  /**
   * 人生运势曲线：大运作阶梯（一步十年），流年作折线，叠在同一坐标系。
   * 只吃引擎已算好的 luck.score / luck.tier，不新增任何判断。
   * @param {object} r compute('bazi') 的结果
   * @returns {string} 内联 SVG 区块；数据不足时返回空串（不画半张图）
   */
  pp.curveHTML = function (r) {
    const dyList = (r && r.dayun && Array.isArray(r.dayun.list)) ? r.dayun.list : [];
    const lnList = (r && Array.isArray(r.liunian)) ? r.liunian : [];
    // 至少要两步大运才画得出形状；流年可以有可以没有
    if (dyList.length < 2) return '';

    const num = (v) => (typeof v === 'number' && isFinite(v) ? v : 0);
    const dyScore = (d) => (d.luck ? num(d.luck.score) : 0);

    // ── 坐标范围 ──
    // 量程固定：引擎实测 score ∈ [-2, 4]（含调候修正），固定量程才能让不同盘之间可比
    // （若按各自极值自适应，每个盘的「平」位置都不一样，反而失去参照）
    const VMAX = 4.2;
    const VMIN = -2.2;
    // 起运年龄 → 覆盖到最后一运结束；流年可能超出大运末端，取并集
    const startAge = num(r.dayun.startAge && r.dayun.startAge.years);
    const dyEnd = dyList.length
      ? dyList[dyList.length - 1].startAge + 10
      : startAge + 80;
    const lnAges = lnList.map((l) => num(l.age)).filter((a) => a > 0);
    const a0 = Math.min(startAge, ...(lnAges.length ? lnAges : [startAge]));
    const a1 = Math.max(dyEnd, ...(lnAges.length ? lnAges : [dyEnd]));
    const span = Math.max(1, a1 - a0);

    // ── 画布 ──
    const W = 640, H = 190;
    const M = { t: 14, r: 16, b: 26, l: 30 };
    const pw = W - M.l - M.r;
    const ph = H - M.t - M.b;
    const X = (age) => M.l + ((age - a0) / span) * pw;
    const Y = (v) => M.t + ph - ((Math.max(VMIN, Math.min(VMAX, v)) - VMIN) / (VMAX - VMIN)) * ph;

    // ── 档位色带（背景）：大吉/吉 绿，大忌/忌 红，平 灰 ──
    // 档位实测区间：大吉 1.4~3.2｜吉 0.6~1.1｜平 -0.6~0.5｜忌 -1.3~-1.0｜大忌 -2.0~-1.6
    const BANDS = [
      { from: 1.2, to: VMAX, cls: 'b-good' },
      { from: 0.55, to: 1.2, cls: 'b-good' },
      { from: -0.8, to: 0.55, cls: 'b-flat' },
      { from: -1.45, to: -0.8, cls: 'b-bad' },
      { from: VMIN, to: -1.45, cls: 'b-bad' },
    ];
    const bands = BANDS.map((b) =>
      `<rect class="cv-band ${b.cls}" x="${M.l}" y="${Y(b.to).toFixed(1)}" width="${pw}" height="${(Y(b.from) - Y(b.to)).toFixed(1)}"/>`).join('');

    // ── 大运阶梯：每步占十年，起运点为阶跃左端 ──
    const stepW = (10 / span) * pw;
    const dyPts = [];
    dyList.forEach((d, i) => {
      const a = num(d.startAge);
      const v = dyScore(d);
      const xL = Math.max(M.l, X(a));
      const xR = Math.min(M.l + pw, X(a + 10));
      dyPts.push(`${xL.toFixed(1)},${Y(v).toFixed(1)}`);
      dyPts.push(`${xR.toFixed(1)},${Y(v).toFixed(1)}`);
    });
    // 阶梯折线 + 底部填充
    const dyLine = dyPts.length
      ? `<polyline class="cv-dy" points="${dyPts.join(' ')}"/>` : '';
    const dyFill = dyPts.length
      ? `<polygon class="cv-dyfill" points="${M.l},${(M.t + ph).toFixed(1)} ${dyPts.join(' ')} ${(M.l + pw).toFixed(1)},${(M.t + ph).toFixed(1)}"/>` : '';

    // ── 流年折线 ──
    const lnPts = lnList
      .filter((l) => l.luck && typeof l.luck.score === 'number')
      .map((l) => ({ x: X(num(l.age)), y: Y(num(l.luck.score)), y0: num(l.year), gz: l.ganzhi, tier: l.luck.tier, v: num(l.luck.score), age: num(l.age) }));
    const lnLine = lnPts.length > 1
      ? `<polyline class="cv-ln" points="${lnPts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}"/>` : '';

    // 流年点：今年（最小年份）加粗描边，其余小点；每点带 tooltip
    const TIER_FILL = { 大吉: 'var(--lu)', 吉: 'var(--lu)', 平: 'var(--muted)', 忌: 'var(--red)', 大忌: 'var(--red)' };
    const curYear = lnPts.length ? Math.min(...lnPts.map((p) => p.y0)) : null;
    const dots = lnPts.map((p) => {
      const isNow = p.y0 === curYear;
      return `<circle class="cv-dot${isNow ? ' now' : ''}" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" fill="${TIER_FILL[p.tier] || 'var(--muted)'}"><title>${esc(`${p.y0}年（${p.age}岁）${p.gz}　${p.tier} ${p.v}`)}</title></circle>`;
    }).join('');

    // ── 轴 ──
    const axes = `<line class="cv-ax zero" x1="${M.l}" y1="${Y(0).toFixed(1)}" x2="${M.l + pw}" y2="${Y(0).toFixed(1)}"/>`
      + `<line class="cv-ax" x1="${M.l}" y1="${M.t}" x2="${M.l}" y2="${M.t + ph}"/>`;
    // 年龄刻度：控制在 8 个以内，避免标签重叠
    const tickStep = span > 60 ? 10 : 5;
    const ticks = [];
    for (let a = Math.ceil(a0 / tickStep) * tickStep; a <= a1; a += tickStep) {
      ticks.push(`<text class="cv-lbl age" x="${X(a).toFixed(1)}" y="${(M.t + ph + 13).toFixed(1)}" text-anchor="middle">${a}岁</text>`);
    }
    // 纵轴刻度只标三个：好 / 平 / 差
    const yLabels = `<text class="cv-lbl" x="${(M.l - 5).toFixed(1)}" y="${(Y(2.4) + 3).toFixed(1)}" text-anchor="end">吉</text>`
      + `<text class="cv-lbl" x="${(M.l - 5).toFixed(1)}" y="${(Y(0) + 3).toFixed(1)}" text-anchor="end">平</text>`
      + `<text class="cv-lbl" x="${(M.l - 5).toFixed(1)}" y="${(Y(-1.8) + 3).toFixed(1)}" text-anchor="end">忌</text>`;

    // 峰值/谷值标注：取自引擎已有 tier，不另算
    const sorted = dyList.slice().sort((a, b) => dyScore(b) - dyScore(a));
    const best = sorted[0];
    const worst = sorted[sorted.length - 1];
    const mark = best && dyScore(best) > 0.55
      ? `<text class="cv-lbl" x="${X(num(best.startAge) + 5).toFixed(1)}" y="${(Y(dyScore(best)) - 5).toFixed(1)}" text-anchor="middle">▲${best.startAge}岁 ${best.luck.tier}</text>` : '';
    const markLo = worst && dyScore(worst) < -0.8
      ? `<text class="cv-lbl" x="${X(num(worst.startAge) + 5).toFixed(1)}" y="${(Y(dyScore(worst)) + 11).toFixed(1)}" text-anchor="middle">▼${worst.startAge}岁 ${worst.luck.tier}</text>` : '';

    const legend = `<div class="cv-legend">
      <span><i style="background:var(--quan)"></i>大运（阶梯，一步十年）</span>
      <span><i style="background:var(--ke)"></i>流年（逐年折线）</span>
      <span>绿带＝吉　灰带＝平　红带＝忌</span>
    </div>`;

    const tip = `<div class="cv-tip">曲线只呈现引擎已给出的行运评分（${VMIN} ~ ${VMAX}），不预测具体事件；档位与依据见下方「大运 / 流年」各节。悬停看逐年详情。</div>`;

    return `<div class="mp-curve">
      <div class="mp-curve-h"><b>人生运势曲线</b><span>${a0}–${a1} 岁（虚岁）　${r.dayun.rule}，${startAge} 岁起运${(r.dayun.jiao && r.dayun.jiao.at) ? `，交运 ${r.dayun.jiao.at}` : ''}</span></div>
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="人生运势曲线：${a0} 到 ${a1} 岁的大运与流年评分走势">
        ${bands}${axes}${dyFill}${dyLine}${lnLine}${dots}${ticks.join('')}${yLabels}${mark}${markLo}
      </svg>
      ${legend}${tip}
    </div>`;
  };

  /**
   * 人生 K 线：逐年蜡烛图（实体 = 该岁相对上一岁的涨跌，影线 = 高低各 4 分的弹性）。
   * 与 curveHTML 的分工：curveHTML 是八字里的「大运阶梯 + 流年折线」；这张是同一批
   * 评分的 K 线形态，单独成块可直接截图，也嵌在八字结果底部。
   */
  pp.trendChart = function (r) {
    const pts = r && Array.isArray(r.points) ? r.points : [];
    if (pts.length < 2) return '';
    const segs = r && Array.isArray(r.segments) ? r.segments : [];
    const num = (v) => (typeof v === 'number' && isFinite(v) ? v : 0);
    const W = 720, H = 322;
    const M = { t: 34, r: 46, b: 66, l: 36 };
    const pw = W - M.l - M.r, ph = H - M.t - M.b;
    const n = pts.length;
    const step = pw / n;
    const X = (i) => M.l + (i + 0.5) * step;
    const Y = (v) => M.t + ph - (Math.max(0, Math.min(100, v)) / 100) * ph;
    const bodyW = Math.max(1.1, Math.min(10, step * 0.62));
    const sc = (p) => num(p.score);
    const yb = M.t + ph;
    const stripTop = yb + 20, stripH = 22;
    // clipPath 的 id 要唯一，但**不能靠全局自增**：自增会让同一张盘两次渲染出不同的 id，
    // 截图对拍、快照测试永远对不上，同一页重复渲染也在无谓地制造新 id。
    // 改成盘面内容的短哈希——不同盘不同 id，同一张盘永远同一个 id。
    const clipKey = (() => {
      let h = 2166136261;
      const feed = (v) => {
        const t = String(v == null ? '' : v);
        for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); }
      };
      feed(n); feed(pts[0] && pts[0].age); feed(pts[n - 1] && pts[n - 1].age);
      for (const p of pts) feed(p && p.score);
      return (h >>> 0).toString(36);
    })();
    const clipId = `klclip${clipKey}`;

    // 大运交替底色 + 分界虚线 + 底部段名条（段名放条纹里，避开顶部高低岁标记）
    const bands = segs.map((s, i) => {
      const i0 = Math.max(0, s.startAge - 1);
      const i1 = Math.min(n - 1, s.endAge - 1);
      if (i1 < i0) return '';
      const x = M.l + i0 * step;
      const w = Math.max(0.6, (i1 - i0 + 1) * step);
      const tint = i % 2 === 1;
      const rect = tint
        ? `<rect class="kl-band" x="${x.toFixed(1)}" y="${M.t}" width="${w.toFixed(1)}" height="${ph}"/>`
        + `<rect class="kl-stripband" x="${x.toFixed(1)}" y="${stripTop}" width="${w.toFixed(1)}" height="${stripH}"/>` : '';
      const line = i === 0 ? ''
        : `<line class="kl-segline" x1="${x.toFixed(1)}" y1="${M.t}" x2="${x.toFixed(1)}" y2="${yb}"/>`;
      const cx = Math.min(Math.max(M.l + ((i0 + i1 + 1) / 2) * step, M.l + 22), M.l + pw - 22);
      return rect + line
        + `<text class="kl-seg" x="${cx.toFixed(1)}" y="${(stripTop + 15).toFixed(1)}" text-anchor="middle">${esc(s.ganZhi)}</text>`;
    }).join('');

    // 网格与纵轴刻度（0–100 固定量程，跨盘可比）
    const grid = [0, 25, 50, 75, 100].map((v) =>
      `<line class="kl-grid${v === 50 ? ' mid' : ''}" x1="${M.l}" y1="${Y(v).toFixed(1)}" x2="${M.l + pw}" y2="${Y(v).toFixed(1)}"/>`
      + `<text class="kl-lbl" x="${M.l - 6}" y="${(Y(v) + 3).toFixed(1)}" text-anchor="end">${v}</text>`).join('');

    // 蜡烛：影线 + 实体（影线夹在绘图区内，避免贴边溢出）
    const candles = pts.map((p, i) => {
      const k = p.kline || {};
      const o = num(k.open), c = num(k.close), hi = Math.min(100, num(k.high)), lo = Math.max(0, num(k.low));
      const up = c >= o;
      const yO = Y(o), yC = Y(c);
      const top = Math.min(yO, yC);
      const h = Math.max(0.8, Math.abs(yO - yC));
      const x = X(i);
      const title = `${p.age}岁（${p.year}年 ${p.ganZhi}）${c}分${p.dayunGanZhi ? ` · ${p.dayunGanZhi}运` : ''}`;
      return `<g class="kl-c${up ? ' up' : ' down'}"><title>${esc(title)}</title>`
        + `<line x1="${x.toFixed(2)}" y1="${Y(hi).toFixed(1)}" x2="${x.toFixed(2)}" y2="${Y(lo).toFixed(1)}"/>`
        + `<rect x="${(x - bodyW / 2).toFixed(2)}" y="${top.toFixed(1)}" width="${bodyW.toFixed(2)}" height="${h.toFixed(1)}" rx="0.7"/></g>`;
    }).join('');

    // 均线（5 / 10 年）：路径 + 末端数值标注（右端对齐，避免互相压字）
    const maSeries = (win) => {
      const out = [];
      for (let i = 0; i < n; i++) {
        if (i + 1 < win) continue;
        let sum = 0;
        for (let j = i + 1 - win; j <= i; j++) sum += sc(pts[j]);
        out.push({ i, v: sum / win });
      }
      return out;
    };
    const maPath = (win) => maSeries(win)
      .map((q, k) => `${k ? 'L' : 'M'}${X(q.i).toFixed(1)} ${Y(q.v).toFixed(1)}`).join(' ');
    const maLabel = (win, cls) => {
      const s = maSeries(win);
      if (!s.length) return '';
      const last = s[s.length - 1];
      return { cls, y: Y(last.v), text: `<text class="kl-ma-lbl ${cls}" x="${M.l + pw + 5}" y="${Y(last.v).toFixed(1)}" text-anchor="start">${last.v.toFixed(0)}</text>` };
    };
    const lab10 = maLabel(10, 'm10'), lab5 = maLabel(5, 'm5');
    const maLabels = (() => {
      if (!lab5 || !lab10) return `${lab10 ? lab10.text : ''}${lab5 ? lab5.text : ''}`;
      let y5 = lab5.y, y10 = lab10.y;
      if (Math.abs(y5 - y10) < 10) {
        const top = Math.min(y5, y10), bot = Math.max(y5, y10);
        y5 = top - 6; y10 = bot + 6;
      }
      return `<text class="kl-ma-lbl m10" x="${M.l + pw + 5}" y="${y10.toFixed(1)}" text-anchor="start">${maSeries(10).slice(-1)[0].v.toFixed(0)}</text>`
        + `<text class="kl-ma-lbl m5" x="${M.l + pw + 5}" y="${y5.toFixed(1)}" text-anchor="start">${maSeries(5).slice(-1)[0].v.toFixed(0)}</text>`;
    })();

    // 最高 / 最低岁
    let hiP = pts[0], loP = pts[0];
    for (const p of pts) {
      if (sc(p) > sc(hiP)) hiP = p;
      if (sc(p) < sc(loP)) loP = p;
    }
    const mark = (p, cls, dy) => {
      const i = pts.indexOf(p);
      const x = X(i), y = Y(sc(p));
      const tx = Math.min(Math.max(x, M.l + 26), M.l + pw - 26);
      // 最高点贴近顶部时标签改放到点下方，避免压住大运段名
      const d = cls === 'hi' ? (y - 8 < M.t + 6 ? 14 : dy) : (y + 12 > M.t + ph - 2 ? -8 : dy);
      return `<g class="kl-mark ${cls}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2"/>`
        + `<circle class="ring" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.6"/>`
        + `<text x="${tx.toFixed(1)}" y="${(y + d).toFixed(1)}" text-anchor="middle">${p.age}岁 ${sc(p)}</text></g>`;
    };

    // 年龄刻度：跨度大时 10 岁一格，否则 5 岁；轴名放最底行，避免和刻度过早挤在一起
    const tickStep = n > 60 ? 10 : 5;
    const ages = pts.filter((p) => p.age % tickStep === 0).map((p) =>
      `<text class="kl-lbl age" x="${X(pts.indexOf(p)).toFixed(1)}" y="${(yb + 14).toFixed(1)}" text-anchor="middle">${p.age}</text>`).join('');
    const xNote = `<text class="kl-lbl axis" x="${M.l}" y="${(H - 6).toFixed(1)}">年龄（虚岁）</text>`
      + `<text class="kl-lbl axis" x="${M.l + pw}" y="${(H - 6).toFixed(1)}" text-anchor="end">每岁一分 · 满分 100</text>`;

    const legend = `<div class="kl-legend"><span><i class="up"></i>阳线：比上一岁高</span>`
      + `<span><i class="down"></i>阴线：比上一岁低</span>`
      + `<span><i class="m5"></i>5 年均线</span><span><i class="m10"></i>10 年均线</span>`
      + '<span>虚线＝大运交界</span></div>';

    return `<div class="mp-kline-fig">
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="人生K线：1 到 ${n} 岁的逐年评分蜡烛图">
        <defs><clipPath id="${clipId}"><rect x="${M.l}" y="${M.t}" width="${pw}" height="${ph}"/></clipPath></defs>
        ${bands}${grid}
        <g clip-path="url(#${clipId})">
          ${candles}
          <path class="kl-ma m10" d="${maPath(10)}"/><path class="kl-ma m5" d="${maPath(5)}"/>
        </g>
        ${maLabels}
        ${mark(hiP, 'hi', -8)}${mark(loP, 'lo', 12)}
        ${ages}${xNote}
      </svg>${legend}</div>`;
  };

  /**
   * 人生 K 线整块：图 + 大运分段 + 高低年份 + 口径说明；数据不足时退回文字摘要。
   * @param {object} r trend 结果
   * @param {{brief?:boolean}} [opt] 嵌在八字页里时传 brief:false——
   *   那一页最上面已经有八字本人话，再叠一个「先说结论」会变成两个方框抢第一屏。
   */
  pp.trendHTML = function (r, opt) {
    if (!r) return '';
    const withBrief = !(opt && opt.brief === false);
    const chart = pp.trendChart(r);
    if (!chart) return pp.quickHTML(r);
    const segs = Array.isArray(r.segments) ? r.segments : [];
    const hl = (r.highlights && typeof r.highlights === 'object') ? r.highlights : {};
    const meta = r.meta || {};
    const st = meta.strength || {};
    const chips = segs.map((s) => `<span class="kl-chip">${esc(s.ganZhi)}<em>${s.startAge}–${s.endAge}</em></span>`).join('');
    const best = (Array.isArray(hl.best) ? hl.best : []).map((x) => `<div class="kl-hl hi">${esc(x)}</div>`).join('');
    const worst = (Array.isArray(hl.worst) ? hl.worst : []).map((x) => `<div class="kl-hl lo">${esc(x)}</div>`).join('');
    const note = meta.boundaryNote ? `<div class="mp-kline-note">${esc(meta.boundaryNote)}</div>`
      : (hl.suppressed ? `<div class="mp-kline-note">${esc(hl.suppressed)}</div>` : '');
    // 统计条：全段均值 / 最好大运 / 最差大运 / 波动幅度。旺衰贴阈值时不给「最好/最差大运」顺位
    const pts = Array.isArray(r.points) ? r.points : [];
    const scoreOf = (p) => (typeof p.score === 'number' && isFinite(p.score) ? p.score : 0);
    const scores = pts.map(scoreOf);
    const mean = scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : 0;
    const span = scores.length ? Math.max(...scores) - Math.min(...scores) : 0;
    const segAvg = segs.map((s) => {
      const inside = pts.filter((p) => p.age >= s.startAge && p.age <= s.endAge).map(scoreOf);
      return { ganZhi: s.ganZhi, v: inside.length ? inside.reduce((a, b) => a + b, 0) / inside.length : 0 };
    }).filter((x) => x.v > 0).sort((a, b) => b.v - a.v);
    const blocked = !!(st.boundary || hl.suppressed);
    const statCells = [`<span><em>全段均值</em><b>${mean.toFixed(0)}</b></span>`];
    if (!blocked && segAvg.length) {
      statCells.push(`<span><em>最好大运</em><b class="hi">${esc(segAvg[0].ganZhi)} ${segAvg[0].v.toFixed(0)}</b></span>`);
      statCells.push(`<span><em>最差大运</em><b class="lo">${esc(segAvg[segAvg.length - 1].ganZhi)} ${segAvg[segAvg.length - 1].v.toFixed(0)}</b></span>`);
    }
    statCells.push(`<span><em>波动幅度</em><b>${span.toFixed(0)}</b></span>`);
    const stats = `<div class="kl-stats">${statCells.join('')}</div>`;
    return (withBrief ? pp.briefHTML(r) : '') + `<section class="mp-kline" aria-label="人生K线结果">
      <div class="mp-kline-h"><h2 class="mp-kline-title">人生 K 线</h2><span>${esc(meta.birth || '')}　日主 ${esc(meta.dayMaster || '')}　${esc(st.level || '')}${st.score ? `（${st.score}）` : ''}</span></div>
      ${chart}
      ${stats}
      ${chips ? `<div class="kl-segs">${chips}</div>` : ''}
      ${best || worst ? `<div class="kl-hls">${best}${worst}</div>` : ''}
      ${note}
      <div class="mp-kline-tip">逐岁分数由大运与流年十神按固定表确定性计分（1–100），只表五行力量的顺逆，不预测具体事件；横轴岁数为虚岁（出生当年计 1 岁），与全解流年表的周岁列相差 1 岁属正常；旺衰落在换档阈值附近时，不出高低年份结论。</div>
    </section>`;
  };

  /** 称骨：四项骨重 + 合计 + 通行本歌诀原文 + 白话释义 */
  pp.chengguHTML = function (r) {
    if (!r) return '';
    const w = r.weights || {};
    const song = r.song || {};
    const cells = ['year', 'month', 'day', 'hour'].map((k) => {
      const x = w[k] || { label: '', qian: 0 };
      const name = String(x.label || '').split(' ')[0] || '';
      const val = String(x.label || '').split(' ')[1] || '';
      return `<div class="cg-cell"><em>${esc(name)}</em><b>${esc(val)}</b></div>`;
    }).join('');
    const verse = String(song.text || '');
    const lines = verse ? verse.replace(/[。]$/, '').split('；').map((s, i) => `<span>${esc(s)}${i === 0 ? '；' : '。'}</span>`).join('') : '';
    const band = r.verdict && r.verdict.band ? r.verdict.band : '';
    return `<section class="mp-cg" aria-label="称骨结果">
      <div class="mp-cg-h"><b>称骨</b><span>${esc(r.lunar && r.lunar.text ? r.lunar.text : '')}</span></div>
      <div class="mp-cg-w">${cells}</div>
      <div class="mp-cg-tot"><em>骨重合计</em><b>${esc(r.total && r.total.label ? r.total.label : '')}</b>${band ? `<i>${esc(band)}</i>` : ''}</div>
      <div class="mp-cg-song"><div class="mp-cg-song-h">称骨歌 · ${esc(r.total && r.total.label ? r.total.label : '')}</div>
        <div class="mp-cg-verse">${lines || '<span class="mp-cg-miss">该骨重未见通行本歌诀</span>'}</div>
        <div class="mp-cg-plain"><em>释义</em>${esc(song.plain || '')}</div></div>
      ${r.verdict && r.verdict.text ? `<div class="mp-cg-band"><em>分档</em>${esc(r.verdict.text)}</div>` : ''}
      <div class="mp-cg-note">骨重与歌诀为通行本口径（各版本歌诀有异文，断句标点已统一）；男女同表，本盘只收一套歌诀，旧本另有女命歌诀此处不另出；释义为白话自撰，只作字面直解，属民俗娱乐参考，不构成命运断言。</div>
    </section>`;
  };

  pp.nameHTML = function (r) {
    if (!r) return '';
    const ELC = { 木: 'wood', 火: 'fire', 土: 'earth', 金: 'metal', 水: 'water' };
    const elChip = (e) => (e === '未收录'
      ? '<span class="mp-nm-el">未收录</span>'
      : `<span class="mp-nm-el wx-${ELC[e] || 'earth'}">${esc(e)}</span>`);
    const head = (title, sub) => `<div class="mp-nm-h"><b>${esc(title)}</b>${sub ? `<i>${esc(sub)}</i>` : ''}</div>`;
    if (r.action === 'generate') {
      const fav = r.bazi && r.bazi.favorable ? r.bazi.favorable.join('、') : '';
      const cands = (r.candidates || []).map((c) => {
        const wu = c.wuge && c.wuge.available
          ? (() => {
            const good = c.wuge.rows.filter((x) => x.level === '吉').length;
            const bad = c.wuge.rows.filter((x) => x.level === '凶').length;
            const cls = bad === 0 && good >= 4 ? ' ok' : bad >= 2 ? ' no' : '';
            return `<span class="mp-nm-fit${cls}" title="${esc(c.wuge.summary)}">五格 ${good}/5 吉</span>`;
          })()
          : '';
        const ph = c.phonetics && c.phonetics.available
          ? `<span class="mp-nm-fit${c.phonetics.level === '拗口' ? ' no' : c.phonetics.level === '顺口' ? ' ok' : ''}" title="${esc((c.phonetics.issues || []).map((x) => x.text).join('；'))}">${esc(c.phonetics.level)}</span>`
          : '';
        const sc = c.score
          ? c.score.total == null
            ? `<span class="mp-nm-fit" title="${esc(c.score.summary || '')}">评分未评</span>`
            : `<span class="mp-nm-fit${c.score.total >= 85 ? ' ok' : c.score.total < 65 ? ' no' : ''}" title="${esc(c.score.summary || '')}">评 ${c.score.total}·${esc(c.score.grade)}</span>`
          : '';
        const zo = c.zodiac && c.zodiac.available
          ? `<span class="mp-nm-fit" title="${esc(c.zodiac.text || '')}">生肖${esc(c.zodiac.name)}${esc(c.zodiac.level)}</span>`
          : '';
        return `<div class="mp-nm-c"><b>${esc(c.name)}</b><span class="mp-nm-els">${c.chars.map((x) => elChip(x.element)).join('')}${wu}${ph}${sc}${zo}</span><em>${esc(c.chars.map((x) => x.char + '·' + x.meaning).join('　'))}</em></div>`;
      }).join('');
      return `<section class="mp-nm" aria-label="候选名">
        ${head('候选名', `姓 ${r.surname}（${r.gender}）${fav ? `　喜用 ${fav}` : ''}`)}
        <div class="mp-nm-cand">${cands}</div>
        <div class="mp-nm-note">${(r.notes || []).map((n) => '※ ' + esc(n)).join('<br>')}</div>
      </section>`;
    }
    const rows = (r.chars || []).map((c) => {
      const fit = c.favorable === true ? '<span class="mp-nm-fit ok">合喜用</span>'
        : c.favorable === false ? '<span class="mp-nm-fit no">不合喜用</span>'
          : '<span class="mp-nm-fit">不判</span>';
      const src = c.source === 'user' ? '用户指定' : c.source === 'lib' ? '字库' : '未收录';
      const sug = c.suggest && c.suggest.length
        ? `<div class="mp-nm-sug"><b>可换</b>${c.suggest.map((x) => `<span class="wx-${ELC[x.element] || 'earth'}">${esc(x.char)}（${esc(x.element)}）</span>`).join('')}</div>`
        : '';
      return `<div class="mp-nm-row"><div class="mp-nm-ch">${esc(c.char)}</div>
        <div class="mp-nm-b"><div class="mp-nm-t">${elChip(c.element)}<span>${esc(src)}</span>${fit}</div>
        <div class="mp-nm-m">${esc(c.meaning)}</div>${sug}</div></div>`;
    }).join('');
    const bz = r.bazi
      ? `<div class="mp-nm-m">八字：${esc(r.bazi.dayMaster && r.bazi.dayMaster.stem ? `${r.bazi.dayMaster.stem}（${r.bazi.dayMaster.element}）` : String(r.bazi.dayMaster || ''))}　${esc(r.bazi.strength ? `${r.bazi.strength.level}（${r.bazi.strength.score}）` : '')}　喜用 ${esc((r.bazi.favorable || []).join('、'))}</div>
         <div class="mp-nm-m">${esc(r.bazi.basis || '')}</div>`
      : '';
    const LV = (x) => (x === '吉' ? 'is-ok' : x === '半吉' ? 'is-half' : 'is-bad');
    const wu = r.wuge && r.wuge.available
      ? `<div class="mp-nm-wu">
          <div class="mp-nm-wu-h"><b>五格</b><i>康熙笔画 · 通行本 81 数理</i></div>
          <div class="mp-nm-wu-rows">${r.wuge.rows.map((x) => `<div class="mp-nm-wu-c ${LV(x.level)}"><em>${esc(x.key)}</em><b>${x.strokes}</b><i>${esc(`${x.level} · ${x.name}`)}</i></div>`).join('')}</div>
          <div class="mp-nm-m">笔画：${r.wuge.strokes.map((x) => `${esc(x.char)}${x.strokes}${x.source === 'user' ? '（指定）' : ''}`).join(' ＋ ')}</div>
          <div class="mp-nm-m">三才：${esc(r.wuge.sancai.text)}</div>
          ${r.wuge.sancai.sections ? `<details class="mp-nm-m"><summary>三才十二项简断</summary>${r.wuge.sancai.sections.map((d) => `<div>· ${esc(d.label)}：${esc(d.text)}</div>`).join('')}</details>` : ''}
        </div>`
      : `<div class="mp-nm-wu"><div class="mp-nm-wu-h"><b>五格</b><i>这一版算不了</i></div><div class="mp-nm-m">${esc(r.wuge ? r.wuge.reason : '未算')}</div></div>`;
    const ph = r.phonetics && r.phonetics.available
      ? `<div class="mp-nm-ph"><b>音韵</b><span class="mp-nm-ph-lv${r.phonetics.level === '顺口' ? ' ok' : r.phonetics.level === '拗口' ? ' bad' : ' warn'}">${esc(r.phonetics.level)}</span><em>${esc(r.phonetics.chars.map((x) => `${x.py}${x.tone}`).join(' '))}　声调 ${esc(r.phonetics.tonePattern)}${(r.phonetics.alt || []).length ? `　又读 ${esc(r.phonetics.alt.map((x) => `${x.char} ${x.py}${x.tone}`).join('、'))}` : ''}</em>${(r.phonetics.issues || []).map((x) => `<span class="mp-nm-ph-i">${esc(x.text)}</span>`).join('')}</div>`
      : `<div class="mp-nm-ph"><b>音韵</b><em>${esc(r.phonetics ? r.phonetics.reason : '未算')}</em></div>`;
    const scBlock = r.score
      ? `<div class="mp-nm-wu"><div class="mp-nm-wu-h"><b>七维评分</b><i>${r.score.total == null ? '未评' : `${esc(r.score.total)}/100 · ${esc(r.score.grade)}`}</i></div><div class="mp-nm-m">${r.score.dims.map((d) => `${esc(d.label)} ${d.score == null ? '未评' : d.score}`).join('　')}</div><div class="mp-nm-m">${esc(r.score.summary || '')}</div></div>`
      : '';
    const zdBlock = r.zodiac
      ? `<div class="mp-nm-ph"><b>生肖</b><span class="mp-nm-ph-lv${r.zodiac.available && r.zodiac.score >= 80 ? ' ok' : r.zodiac.available && r.zodiac.score < 66 ? ' bad' : ' warn'}">${r.zodiac.available ? `${esc(r.zodiac.name)} ${r.zodiac.score}` : esc(r.zodiac.name || '生肖')}</span><em>${esc(r.zodiac.available ? r.zodiac.text : (r.zodiac.reason || '未算'))}</em>${r.zodiac.available && r.zodiac.advice ? `<span class="mp-nm-ph-i">${esc(r.zodiac.advice)}</span>` : ''}</div>`
      : '';
    const srcBlock = (r.classics && r.classics.length) || (r.imagery && r.imagery.length)
      ? `<div class="mp-nm-wu"><div class="mp-nm-wu-h"><b>典籍与意象</b><i>取意参考</i></div>${(r.classics || []).map((d) => `<div class="mp-nm-m">「${esc(d.chars)}」${esc(d.text)} —— ${esc(d.source)}</div>`).join('')}${(r.imagery || []).map((d) => `<div class="mp-nm-m">${esc(d.char)}：${esc(d.text)}</div>`).join('')}</div>`
      : '';
    const advBlock = Array.isArray(r.advice) && r.advice.length
      ? `<div class="mp-nm-note">${r.advice.map((d) => '※ ' + esc(d)).join('<br>')}</div>`
      : '';
    return `<section class="mp-nm" aria-label="名字评估">
      ${head(r.fullName || '', `字库 ${r.stats && r.stats.libSize ? r.stats.libSize : ''} 字${r.stats && r.stats.unknown ? `　未收录 ${r.stats.unknown}` : ''}`)}
      ${rows}
      ${bz}
      ${wu}
      ${ph}
      ${scBlock}
      ${zdBlock}
      ${srcBlock}
      ${advBlock}
      <div class="mp-nm-verd">${esc(r.verdict || '')}</div>
      <div class="mp-nm-note">${(r.notes || []).map((n) => '※ ' + esc(n)).join('<br>')}</div>
    </section>`;
  };

  /**
   * 盘面顶部的人话总结（engine/plain-summary.js 的结果 → 一个方框）。
   * 位置固定在最前：先给结论，再用下面的盘面作依据——反过来大多数人读不到第二屏。
   *
   * 命盘两类、问事五类、合盘与走势都走这一个入口：没有 brief（数据不够）就返回空串，
   * 绝不让一块空方框留在页面上。各盘渲染时只写 pp.briefHTML(r)，不再各自判一次。
   */
  pp.briefHTML = function (r) {
    if (!r) return '';
    if (r.brief) return pp.summaryHTML(r.brief);
    // 没有 brief 的体系给事实型头卡；两者都没有就留空，绝不留一块空方框
    return pp.factHeadHTML(r.factHead);
  };

  /**
   * 「一眼看」：一行搬运，不重新推导。
   *
   * 六面与婚姻各自成卡之后，首屏反而是最容易被滑过去的地方——一张盘七八块，
   * 用户要的是先知道「这盘大概什么样、哪年该动」，再决定往下看哪一块。
   * 这里所有词都取自已算好的字段（strength / career / wealth / marriage / health），
   * 不再重算一遍，也不在这里下新的判断。
   */
  pp.oneLineHTML = function (r, opt) {
    if (!r || !r.strength || !r.strength.level) return '';
    const o = opt || {};
    const life = o.life || null;
    const mar = o.marriage || null;
    const dm = r.dayMaster || {};
    const mb = (r.pillars && r.pillars.month && r.pillars.month.branch) || '';
    const head = `${dm.stem || ''}${dm.element || ''}${r.strength.level}${mb ? `，生${mb}月` : ''}`;
    const bits = [];
    const ct = life && life.career && life.career.type && life.career.type.label;
    if (ct) bits.push(`事业偏${String(ct).split('、')[0]}`);
    if (life && life.wealth && life.wealth.tier) {
      const t = String(life.wealth.tier).split('（')[0];
      bits.push(t === '平' ? '财平' : `财是${t}`);
    }
    const mt = mar && mar.types && mar.types[0];
    if (mt && mt.label) bits.push(`婚缘${String(mt.label).replace(/型$/, '')}`);
    const fw = mar && mar.windows ? mar.windows.filter((w) => !w.past)[0] : null;
    if (fw) bits.push(`最可能动在 ${fw.year} 年（周岁 ${fw.age}）`);
    const body = bits.length ? `<h2 class="mp-yiyan-h">一眼看</h2>　${esc(head)}：${esc(bits.join('；'))}。` : `${esc(head)}。`;
    return `<section aria-label="一眼看" style="margin:10px 0 0;padding:9px 12px;border-left:3px solid var(--gold)"><p style="margin:0;line-height:1.65">${body}</p></section>`;
  };

  pp.summaryHTML = function (b) {
    if (!b || !b.lead) return '';
    const secHTML = (x) => `<div class="mp-br-sec"><b>${esc(x.h)}</b><p>${esc(x.t)}</p></div>`;
  const secs = (b.sections || []).filter((x) => !x.fold).map(secHTML).join('');
  const more = (b.sections || []).filter((x) => x.fold);
  const moreHTML = more.length
    ? `<details class="mp-br-more"><summary>展开其余 ${more.length} 段考据</summary>${more.map(secHTML).join('')}</details>`
    : '';
    const adv = (b.advice && b.advice.length)
      ? `<div class="mp-br-adv"><b>可以试着做的</b><ul>${b.advice.map((a) => `<li>${esc(a)}</li>`).join('')}</ul></div>`
      : '';
    const chips = (b.chips && b.chips.length)
      ? `<div class="mp-br-chips">${b.chips.map((c) => `<span>${esc(c)}</span>`).join('')}</div>`
      : '';
    return `<section class="mp-br" aria-label="先说结论">
      <div class="mp-br-h"><b>${esc(b.title || '先看这一张')}</b>${chips}</div>
      <p class="mp-br-lead">${esc(b.lead)}</p>
      ${secs}${moreHTML}
      ${adv}
      ${b.caveat ? `<p class="mp-br-cav">※ ${esc(b.caveat)}</p>` : ''}
      ${b.footer ? `<p class="mp-br-foot">${esc(b.footer)}</p>` : ''}
    </section>`;
  };

  /**
   * 事实型头卡：给没有判断可下的体系（黄历、择日、称骨、小六壬、星座、数字、人格、风水、起名、农历）。
   *
   * 与 summaryHTML 共用 mp-br 那一套版式——同一屏里两套卡片样式会让人以为它们是两种东西，
   * 实际都是「上面那句话是这份结果的入口」。差别只在字段：这里没有 advice、没有方向，
   * 只有头条 + 两三条盘面事实 + 一条注意。
   */
  pp.factHeadHTML = function (h) {
    if (!h || !h.headline) return '';
    const secs = (h.facts || []).map((x) => `<div class="mp-br-sec"><b>${esc(x.k)}</b><p>${esc(x.v)}</p></div>`).join('');
    return `<section class="mp-br mp-fh" aria-label="先说结论">
      <div class="mp-br-h"><b>${esc(h.kicker || '一览')}</b></div>
      <p class="mp-br-lead">${esc(h.headline)}</p>
      ${secs}
      ${h.note ? `<p class="mp-br-cav">※ ${esc(h.note)}</p>` : ''}
    </section>`;
  };

  pp.baziHTML = function (r, opt) {
    // 时辰未知时 pillars.hour 为 null：只画存在的柱，不能拿 null 去取 .stemTenGod
    const cols = [['year', '年柱'], ['month', '月柱'], ['day', '日柱'], ['hour', '时柱']]
      .filter(([k]) => r.pillars[k]);
    const SHORT = { year: '年', month: '月', day: '日', hour: '时' };
    const ELC = { 木: 'wood', 火: 'fire', 土: 'earth', 金: 'metal', 水: 'water' };
    // 十神按五类分组上色：比劫 / 食伤 / 财 / 官杀 / 印。低饱和，避免抢干支五行主色
    const TG = {
      比肩: 'tg-bi', 劫财: 'tg-bi',
      食神: 'tg-shi', 伤官: 'tg-shi',
      偏财: 'tg-cai', 正财: 'tg-cai',
      七杀: 'tg-guan', 正官: 'tg-guan',
      偏印: 'tg-yin', 正印: 'tg-yin',
    };
    const tg = (name) => `<span class="tg ${TG[name] || ''}">${name}</span>`;
    const el = (e) => `<span class="wx-${ELC[e] || 'earth'}">${wxIcon(e)}${e}</span>`;
    // 神煞：悬停显示「类别·查法来源查目标｜查法口诀」
    const ssTag = (x) => `<span class="ss-s ${x.luck || 'neutral'}" title="${esc(`${x.cat} · ${x.via}查${x.target} ｜ ${x.rule}`)}">${x.name}</span>`;
    // data-c：竖屏 2×2 重排时每格左上角标注柱名（桌面端不显示）
    const line = (label, fn) => `<tr><td class="bz-lbl">${label}</td>${cols.map(([k]) => `<td data-c="${SHORT[k]}">${fn(r.pillars[k], k)}</td>`).join('')}</tr>`;
    // 表头每格都要 scope=col：漏了它，读屏会把「年/月/日/时」读成一串无归属的单元格名
    const head = `<thead><tr><th scope="col" aria-label="项目"></th>${cols.map(([k, n]) => `<th scope="col"${k === 'day' ? ' class="bz-hdr-day"' : ''}>${n}</th>`).join('')}</tr></thead>`;
    // 五行旺相休囚死：以月令当令五行为基准，沿生克关系把其余四行推出来
    const SEASON_EL = { 寅: '木', 卯: '木', 巳: '火', 午: '火', 申: '金', 酉: '金', 亥: '水', 子: '水', 辰: '土', 戌: '土', 丑: '土', 未: '土' };
    const GEN = { 木: '火', 火: '土', 土: '金', 金: '水', 水: '木' };
    const OVR = { 木: '土', 土: '水', 水: '火', 火: '金', 金: '木' };
    const seasonEl = SEASON_EL[r.pillars.month.branch] || '土';
    const WX_ALL = ['木', '火', '土', '金', '水'];
    const stateOf = (e) => (e === seasonEl ? '旺'
      : GEN[seasonEl] === e ? '相'
        : GEN[e] === seasonEl ? '休'
          : OVR[e] === seasonEl ? '囚' : '死');
    const wxRow = `<tr><td class="bz-lbl">五行</td><td class="bz-wxs" colspan="${cols.length}">${
      ['旺', '相', '休', '囚', '死'].map((st) => {
        const e = WX_ALL.find((x) => stateOf(x) === st) || seasonEl;
        return `<i><b class="wx-${ELC[e]}">${e}</b><em>${st}</em></i>`;
      }).join('')}</td></tr>`;
    const rows = [
      line('十神', (p, k) => (k === 'day'
        ? `<span class="bz-zhuri">${r.input.gender === 'male' ? '元男' : '元女'}</span>`
        : (p.stemTenGod ? tg(p.stemTenGod) : '<span class="pp-dim">—</span>'))),
      line('天干', (p) => `<span class="bz-big ${'wx-' + ELC[p.stemElement]}">${p.stem}</span>`),
      line('地支', (p) => `<span class="bz-big ${'wx-' + ELC[p.branchElement]}">${p.branch}</span>`),
      // 藏干按「干·五行」一行一个，跟着五行上色
      line('藏干', (p) => p.hidden.map((x) => `<i class="bz-cg wx-${ELC[x.element]}">${x.stem}·${x.element}</i>`).join('')),
      line('支神', (p) => p.hidden.map((x) => tg(x.tenGod)).join('<br>')),
      line('纳音', (p) => p.nayin),
      line('空亡', (p) => `<span class="pp-dim">${p.kongwang.join('')}</span>`),
      line('地势', (p) => p.dishi),
      line('自坐', (p) => p.zizuo),
      line('神煞', (p) => (p.shenshaDetail && p.shenshaDetail.length
        ? `<span class="pp-ss">${p.shenshaDetail.map(ssTag).join('')}</span>`
        : '<span class="pp-dim">—</span>')),
      wxRow,
    ].join('');
    const wx = Object.entries(r.wuxing).map(([k, v]) => `<span class="pp-chip wx-${ELC[k]}">${wxIcon(k)}${k} ${v}</span>`).join('');
    // 五行分量条形图：保留原来的 chip 摘要（老断言认它），下面补一张按行排开的条形图。
    // 长度按「本盘最大分量」归一，右端同时给数值与百分比；0 分量的条留 2px 底线，标「未透」。
    const wxVals = WX_ALL.map((e) => Number(r.wuxing[e]) || 0);
    const wxTotal = wxVals.reduce((a, b) => a + b, 0) || 1;
    const wxMax = Math.max.apply(null, wxVals) || 1;
    const wxPcts = wxVals.map((v) => Math.round((v / wxTotal) * 100));
    const drift = 100 - wxPcts.reduce((a, b) => a + b, 0);
    if (drift) wxPcts[wxVals.indexOf(wxMax)] += drift;
    // 喜用 / 所忌直接读引擎口径，不另算
    const ys0 = (r.frame && r.frame.yongshen) || {};
    const wxFav = ys0.favor || [];
    const wxAvo = ys0.avoid || [];
    const wxBars = `<div class="wx-bars" role="img" aria-label="五行分量：${WX_ALL.map((e, i) => `${e}${wxPcts[i]}%`).join('，')}">${WX_ALL.map((e, i) => {
      const v = wxVals[i];
      const w = Math.max(v > 0 ? 2 : 0, (v / wxMax) * 100);
      const tag = wxFav.includes(e) ? '<i class="wx-tag fav">喜用</i>' : wxAvo.includes(e) ? '<i class="wx-tag avo">所忌</i>' : '';
      return `<div class="wx-bar-row${v <= 0 ? ' zero' : ''}"><span class="wx-bar-name wx-${ELC[e]}">${wxIcon(e)}${e}${tag}</span><span class="wx-bar-track"><span class="wx-bar-fill" style="display:block;width:${w.toFixed(2)}%;background:var(--wx-${ELC[e]})"></span></span><span class="wx-bar-num">${v.toFixed(1)}<em>${v <= 0 ? '未透' : `${wxPcts[i]}%`}</em></span></div>`;
    }).join('')}</div>`;

    // 格局 / 用神 / 十神
    const fr = r.frame || {};
    const tierCls = (t) => (t === '大吉' || t === '吉' ? 'ok' : t === '大忌' || t === '忌' ? 'warn' : '');
    const sect = (title, body) => (body ? `<div class="pp-sec"><div class="pp-sec-h">${title}</div>${body}</div>` : '');
    // 成格分是「贵格标准」那一层，不是人生判断——面板必须把这句话放在分数旁边，
    // 否则看到「不成格 20/100」的人会直接当成「命差」。
    const psc = fr.patternScore;
    const pscHTML = psc
      ? `<div class="pp-tl pp-dim" title="${esc(psc.detail || '')}">成格分 ${psc.grade ? `${esc(psc.grade)}　${psc.score}/100` : '外格不评分'}　${esc(psc.verdict || '')}</div>`
      : '';
    const gj = fr.geju && fr.geju.length ? `
      <div class="pp-tl">${fr.primary ? `主格 <b>${esc(fr.primary.name)}</b>　${esc(fr.primary.evidence)}` : ''}</div>
      <div class="pp-chips">${fr.geju.map((g) => {
        const broke = g.status === '破格';
        const pending = g.status === '待定' || g.status === '假从';
        const title = `${g.evidence || ''}${Array.isArray(g.breaks) && g.breaks.length ? `；破：${g.breaks.join('；')}` : ''}`;
        return `<span class="pp-chip ${broke ? 'broken' : pending ? 'warn' : ''}" title="${esc(title)}">${esc(g.name)}<i class="pp-drel">${esc(g.kind)}${g.status ? `·${esc(g.status)}` : ''}</i></span>`;
      }).join('')}</div>${pscHTML}` : '';
    const ysnChips = (() => {
      const neu = Array.isArray(fr.yongshen && fr.yongshen.neutral) ? fr.yongshen.neutral : [];
      const neuGods = new Set((fr.yongshen && fr.yongshen.neutralTenGods) || []);
      const warnGods = ((fr.yongshen && fr.yongshen.avoidTenGods) || []).filter((t) => !neuGods.has(t));
      return `${warnGods.map((t) => `<span class="pp-chip warn">${esc(t)}</span>`).join('')}`
        + `${[...neuGods].map((t) => `<span class="pp-chip neu" title="局中分量近零，按中性偏忌看">${esc(t)}</span>`).join('')}`
        + `${neu.length ? `<span class="pp-chip neu" title="忌神中全局不足 0.5 分的那几行；仍在忌里参与行运评分">中性偏忌 ${neu.map((n) => `${esc(n.element)} ${esc(n.weight)} 分`).join('、')}</span>` : ''}`;
    })();
    const ys = fr.yongshen ? `
      <div class="pp-tl">喜 ${fr.yongshen.favor.map(el).join('')}　忌 ${fr.yongshen.avoid.map(el).join('')}　<span class="pp-dim">${esc(fr.yongshen.method)}</span></div>
      <div class="pp-chips">${fr.yongshen.favorTenGods.map((t) => `<span class="pp-chip ok">${esc(t)}</span>`).join('')}${ysnChips}</div>
      ${(fr.yongshen.disputed || []).length
        ? `<div class="pp-tl pp-dim">有争议：${fr.yongshen.disputed.map((d) => `${esc(d.element)}（扶抑为${esc(d.favorRole)}·${esc(d.favorVerb)}，${esc(d.climate)}盘调候忌${esc(d.element)}）`).join('、')}　保留在喜用，不列入忌</div>`
        : ''}
      ${fr.yongshen.combination
        ? `<div class="pp-tl">组合取舍（官杀该制还是该化）</div><div class="pp-chips">${fr.yongshen.combination.rows.map((r) => {
          const cls = /忌|慎用|耗身/.test(r.action) ? 'warn' : /^(用|可化|可用)/.test(r.action) ? 'ok' : 'neu';
          return `<span class="pp-chip ${cls}" title="${esc(r.note)}">${esc(r.role)} ${esc(r.action)}</span>`;
        }).join('')}</div>`
        : ''}
      <div class="pp-tl pp-dim">${esc(fr.yongshen.detail)}</div>` : '';
    const cli = r.climate || (fr.yongshen && fr.yongshen.climate) || null;
    const cliCard = cli ? (() => {
      const pct = Math.max(2, Math.min(98, Math.round(((Number(cli.temp) || 0) + 3) / 6 * 100)));
      const need = cli.need ? `<em>调候取</em><b>${esc(cli.need.stem + cli.need.element)}</b>` : '<em>气候平和</em>';
      const cliDis = !!(fr.yongshen && Array.isArray(fr.yongshen.disputed)) && fr.yongshen.disputed.some((d) => d.element === cli.avoidElement);
      const avoid = cli.need ? `<em>忌</em><b>${esc(cli.avoidElement)}</b>${cliDis ? '<span class="pp-dim">（有争议）</span>' : ''}` : '';
      const ev = (cli.evidence || []).length ? `<em>依据</em><span>${esc(cli.evidence.join('、'))}</span>` : '';
      const pri = cli.priority === '调候优先' ? '<span class="mp-cli-p">调候优先</span>' : '<span class="mp-cli-p">扶抑为主</span>';
      const qt = r.frame && r.frame.yongshen && r.frame.yongshen.qt;
      const qtCard = qt ? `<div class="mp-qt">
          <div class="mp-qt-h"><b>穷通宝鉴</b><span>${esc(qt.label)}</span></div>
          <div class="mp-qt-y"><em>用神</em>${qt.yong.map((y, i) => `<b class="${i === 0 ? 'first' : ''}">${esc(y)}</b>`).join('')}<em>首取 ${esc(qt.primary)}</em></div>
          <div class="mp-qt-q" title="${esc(qt.quote)}">「${esc(qt.quote)}」<span>第 ${qt.chapter} 章${qt.truncated ? ' · 首段更长，摘句下略' : ''}${qt.note ? ' · ' + esc(qt.note) : ''}</span></div>
        </div>` : '';
      return `<section class="mp-cli" aria-label="寒暖燥湿">
        <div class="mp-cli-h"><b>寒暖燥湿</b><span class="mp-cli-k">${esc(cli.label || '')}</span>${pri}</div>
        <div class="mp-cli-bar" title="寒 ← → 热"><i style="left:${pct}%"></i></div>
        <div class="mp-cli-axis"><span>寒</span><span>平</span><span>热</span></div>
        <div class="mp-cli-row">${need}${avoid}${ev}</div>
        <div class="mp-cli-narr">${esc(cli.narration || '')}</div>
        ${qtCard}
      </section>`;
    })() : '';
    const gods = fr.godStats ? `<div class="pp-chips">${Object.entries(fr.godStats.groups).map(([k, v]) => `<span class="pp-chip">${k} ${v}</span>`).join('')}</div>` : '';

    // 行运
    const dy = r.dayun.list.map((d) => {
      const lk = d.luck || null;
      return `<span class="pp-chip ${lk ? tierCls(lk.tier) : ''}" title="${esc(`${d.fromDate ? `${d.fromDate} 交运；` : ''}${lk ? `${lk.tier} ${lk.score}｜${(lk.reasons || []).join('；')}` : ''}`)}">${d.startAge} ${d.ganzhi}${(d.relations && d.relations.length) ? ` <i class="pp-drel">${d.relations.join('')}</i>` : ''}${lk ? ` ${lk.tier}` : ''}</span>`;
    }).join('');
    const ln = (r.liunian && r.liunian.length) ? `<div class="pp-chips">${r.liunian.slice(0, 8).map((l) => {
      const lk = l.luck || null;
      const sy = (l.suiyun && Array.isArray(l.suiyun.signals)) ? l.suiyun.signals : [];
      const syTip = sy.length ? `｜${sy.map((x) => x.detail).join('；')}` : '';
      return `<span class="pp-chip ${lk ? tierCls(lk.tier) : ''}" title="${esc(lk ? `${lk.tier} ${lk.score}｜${(lk.reasons || []).join('；')}${syTip}` : syTip.replace(/^｜/, ''))}">${l.year} ${l.ganzhi}${lk ? ` ${lk.tier}` : ''}</span>`;
    }).join('')}</div>` : '';
    const sy = (r.liunian || []).filter((l) => l.suiyun && Array.isArray(l.suiyun.signals) && l.suiyun.signals.length);
    const syc = r.suiyunClassic;
    const sySrc = syc ? `<div class="pp-dim pp-sy-src" title="${esc(syc.plain || '')}">《${esc(syc.bookName || '')}·${esc(syc.chapter || '')}》「${esc(syc.quote || '')}」</div>` : '';
    const syRow = sy.length ? `<div class="pp-tl pp-dim">岁运提示（只标干支变动，不判吉凶）</div><div class="pp-chips">${sy.map((l) =>
      `<span class="pp-chip" title="${esc(`${l.suiyun.signals.map((x) => x.detail).join('；')}｜${l.suiyun.note || ''}`)}">${l.year} ${esc(l.suiyun.signals.map((x) => `${x.type}${(x.type.startsWith('流年') || x.type.startsWith('大运')) && x.target ? `·${x.target}` : ''}`).join('/'))}</span>`).join('')}</div>${sySrc}` : '';
    const bdChip = r.strength && r.strength.boundary && r.strength.boundary.near && r.strength.boundary.nearest
      ? `<span class="pp-chip warn" title="${esc(r.strength.boundary.plain || '')}">临界·离${esc(r.strength.boundary.nearest.to)} ${r.strength.boundary.nearest.gap} 分</span>`
      : '';
    const str = r.strength ? `<div class="pp-str">日主强弱：<b>${r.strength.level}</b>${r.strength.score}${bdChip}　<span class="pp-dim">${r.strength.detail}</span></div>` : '';
    // 八大地支结构：只读标注，与上面旺衰分并列。算出来却没人看得见等于没做，所以面板必须给这一行。
    const bs = r.strength && r.strength.branchStructure;
    const structHTML = bs ? (() => {
      const cols = bs.branches.map((b) => `${esc(b.label)}${esc(b.branch)}<i class="pp-drel">·${esc(b.camp)}</i>${bs.placeholderHour && b.key === 'hour' ? '<span class="pp-dim">占位</span>' : ''}`).join(' ');
      const odd = bs.odd && bs.odd.length ? `<span class="pp-st-odd">异类 ${bs.odd.map((x) => `${esc(x.label)}${esc(x.branch)}（${x.weight}分）`).join('、')}</span>` : '<span class="pp-st-odd">无异类</span>';
      const prob = bs.congProb != null ? `　从格 ${esc(bs.congRange)}` : '　不套从格概率';
      const bal = bs.balance || {};
      const balText = bal.branch ? `　支 ${bal.branch.A}:${bal.branch.B}　合干 ${bal.total ? `${bal.total.A}:${bal.total.B}` : '—'}` : '';
      return `<div class="pp-struct" title="${esc(`${bs.method}；${bs.note}`)}">`
        + `<span class="pp-st-code">${esc(bs.code)}</span>${cols}　${odd}${prob}${balText}`
        + `<span class="pp-dim">　静态结构，只作标注，不改上面的旺衰评分</span>`
        + `</div>`;
    })() : '';
    // 暗合：另列不并。一对时照课里口径标「可忽略」，不让它看起来像有效合局。
    const anheList = (r.relations && Array.isArray(r.relations.anhe)) ? r.relations.anhe : [];
    const anheHTML = anheList.length
      ? `<div class="pp-anhe" title="${esc(r.relations.anheNote || '')}"><b>暗合</b>${anheList.map((x) => esc(x)).join('　')}`
        + `<span class="pp-dim">　另列，不并入上面的合冲刑害；${anheList.length === 1 ? '只一对，按口径可忽略' : `共 ${anheList.length} 对`}</span></div>`
      : '';
    const ssGroups = (r.shensha && r.shensha.groups) || [];
    const ssx = ssGroups.length ? `
      <div class="pp-ssx">
        <div class="ssx-h"><b>神煞全览</b><span>共 ${r.shensha.count} 见 · ${ssGroups.length} 类 · 悬停看查法</span></div>
        ${ssGroups.map((g) => `<div class="pp-ssg"><span class="ssg-gt">${g.cat}</span><span class="ssg-gi">${g.items.map((i) => `<span class="pp-ssi ${i.luck || 'neutral'}" title="${esc(`${i.via}查${i.target} ｜ ${i.rule}`)}">${i.name}<em>${i.pillars.map((k) => SHORT[k] || '').join('')}</em></span>`).join('')}</span></div>`).join('')}
        <div class="ssx-h" style="border-top:none;padding-top:4px;margin-top:4px">神煞只作参考，吉凶仍须看格局、旺衰与行运。</div>
      </div>` : '';
    // 婚姻层：先给类型（一句话判据），再给年份胶囊，再给几句人话。
    // 年份胶囊只作索引，理由挂在 title 里；过去年份压暗，跟「往后看」分开。
    const marOpt = opt && opt.marriage;
    const marHTML = marOpt ? (() => {
      const m = marOpt;
      const chips = (m.windows || []).map((w) =>
        `<span class="mp-mar-y${w.past ? ' past' : ''}${w.critical ? ' crit' : ''}" title="${esc(`${w.ganzhi}年 · ${w.dayun ? w.dayun + '运 · ' : ''}${w.critical ? `分数 ${w.score}，只高出进窗口线 ${w.margin} 分，换权重会跳年 · ` : ''}${(w.reasons || []).join('；')}`)}">${w.year}<em>${w.verdictText ? `${w.verdictText}·` : ''}周岁 ${w.age}${w.critical ? ' · 临界' : ''}</em></span>`).join('');
      // 三档是同一套词（engine/marriage-verdict.js）：以前只写「最容易动 / 有动静」，
      // 读者分不清哪年是成、哪年是散，也分不清「动」是不是「成」。
      // 「临界」不是第四档，是「这一年贴线进窗口，阈值一动就跳年」的可靠性标注。
      const keys = `<div class="mp-mar-key">成＝明确落定（定关系 / 见家长 / 结婚）；散＝断裂或异地；动＝只被引动，方向未定；临界＝分数贴着进窗口线，换权重会跳年</div>`;
      return `<section class="mp-mar" aria-label="婚姻">
        <div class="mp-mar-h"><b>婚姻</b><i class="mp-mar-tag">${esc((m.type && m.type.label) || '')}</i></div>
        <div class="mp-mar-yrs">${chips || '<span class="pp-dim">20–45 岁未见明显动婚年份</span>'}</div>
        ${chips ? keys : ''}
        <ol class="mp-mar-lines">${(m.lines || []).map((l) => `<li>${esc(l)}</li>`).join('')}</ol>
        <details class="mp-mar-b"><summary>依据与口径</summary><div>${esc(m.basis || '')}</div></details>
      </section>`;
    })() : '';
    // 人生六面：事业 / 财运 / 学业 / 健康 / 子女 / 六亲。
    // 六面同源同口径，分成六张小卡并排；每面只放三到四句，不再往下铺明细。
    const lifeOpt = opt && opt.life;
    const lifeHTML = lifeOpt ? (() => {
      const L = lifeOpt;
      const FACES = [
        ['career', '事业', L.career],
        ['wealth', '财运', L.wealth],
        ['study', '学业', L.study],
        ['health', '健康', L.health],
        ['children', '子女', L.children],
        ['kin', '六亲', L.kin],
      ].filter((x) => x[2] && Array.isArray(x[2].lines) && x[2].lines.length);
      if (!FACES.length) return '';
      const card = (k, title, f) => `<div class="mp-life-f" data-face="${k}"><b>${esc(title)}</b>${f.lines.map((l) => `<p>${esc(l)}</p>`).join('')}</div>`;
      return `<section class="mp-life" aria-label="人生六面">
        <div class="mp-life-h"><b>人生六面</b><i class="mp-life-tag">事业 · 财运 · 学业 · 健康 · 子女 · 六亲</i></div>
        <div class="mp-life-grid">${FACES.map(([k, t, f]) => card(k, t, f)).join('')}</div>
        <details class="mp-life-b"><summary>口径</summary><div>六面共用同一套原料（十神权重、用神喜忌、大运流年），各自口径见每段末尾说明。属规则化读法，不是对具体事件的断言。</div></details>
      </section>`;
    })() : '';
    // 附带称骨：同一份出生信息的民俗层延伸，显眼呈现（亮色块、默认展开、骨重大字）
    const cgOpt = opt && opt.chenggu;
    const cgHTML = cgOpt ? (() => {
      const cg = cgOpt;
      const cgCells = ['year', 'month', 'day', 'hour'].map((k) => {
        const x = cg.weights && cg.weights[k] || { label: '' };
        return `<span class="mp-bzcg-w">${esc(String(x.label).split(' ')[0])} <b>${esc(String(x.label).split(' ')[1] || '')}</b></span>`;
      }).join('');
      const bandCls = { '上上': 'band-top', '中上': 'band-good', '中平': 'band-mid', '中下': 'band-weak', '下下': 'band-low' }[cg.verdict && cg.verdict.band] || 'band-mid';
      return `<section class="mp-bzcg open" aria-label="袁天罡称骨">
        <div class="mp-bzcg-h"><b>袁天罡称骨</b><i class="mp-bzcg-tag">民俗参考</i></div>
        <div class="mp-bzcg-hero"><b>${esc(cg.total && cg.total.label || '')}</b><span class="mp-bzcg-bandchip ${bandCls}">${esc(cg.verdict && cg.verdict.band || '')}</span></div>
        <div class="mp-bzcg-lunar">${esc(cg.lunar && cg.lunar.text || '')}</div>
        <div class="mp-bzcg-ws">${cgCells}</div>
        ${(cg.song && cg.song.text) ? `<div class="mp-bzcg-song">「${esc(cg.song.text)}」</div>` : ''}
        ${(cg.song && cg.song.plain) ? `<div class="mp-bzcg-plain"><em>释义</em>${esc(cg.song.plain)}</div>` : ''}
        ${cg.verdict && cg.verdict.text ? `<div class="mp-bzcg-band">${esc(cg.verdict.text)}</div>` : ''}
        <div class="mp-bzcg-note">称骨为通行本口径的民俗参考，与上方四柱旺衰是两套独立口径，互不推导。</div>
      </section>`;
    })() : '';
    return pp.briefHTML(r) + pp.oneLineHTML(r, opt) + `<div class="pp" style="padding:12px">
      <table class="pp-bz">${head}<tbody>${rows}</tbody></table>
      <div class="mp-bzcg-note">行名（十神 / 藏干 / 纳音 / 空亡 / 地势 / 自坐 / 神煞）是命理术语，白话对照见解读区「名词解释」。</div>
      ${r.hourUnknown ? `<div class="pp-warn" role="note">时柱暂缺：只排年/月/日三柱，起运与交运按日估算。时柱按正午暂算，涉及时柱的结论仅供参考。</div>` : ''}
      <div class="pp-rel"><div><b>天干</b>${(r.relations && r.relations.stems.length) ? r.relations.stems.join(' · ') : '—'}</div>
      <div><b>地支</b>${(r.relations && r.relations.branches.length) ? r.relations.branches.join(' · ') : '—'}</div></div>
      ${str}
      ${structHTML}
      ${anheHTML}
      ${sect('格局', gj)}
      ${sect('用神', ys)}
      ${marHTML}
      ${lifeHTML}
      ${cliCard}
      ${(Array.isArray(r.classics) && r.classics.length) ? `<section class="mp-cl" aria-label="古籍原文">
        <div class="mp-cl-h"><b>古籍原文</b><span>照录通行本，释义为白话自撰</span></div>
        ${r.classics.map((e) => `<div class="mp-cl-e">
          <div class="mp-cl-t"><b>${esc(({ ziping: '子平真诠', ditian: '滴天髓', sanming: '三命通会' }[e.book] || e.book) + '·' + e.chapter)}</b></div>
          <div class="mp-cl-q">「${esc(e.quote)}」</div>
          <div class="mp-cl-p">${esc(e.plain)}</div>
        </div>`).join('')}
      </section>` : ''}
      ${sect('五行与十神', `<div class="pp-chips">${wx}</div>${wxBars}${gods}`)}
      ${sect('大运', `${pp.curveHTML(r)}<div class="pp-chips">${dy}</div>`)}
      ${ln ? sect('流年', ln + syRow) : ''}
      ${r.palaces ? sect('胎命身', `<div class="pp-chips">
        <span class="pp-chip" title="${esc(r.palaces.taiyuan.note)}">胎元 ${esc(r.palaces.taiyuan.ganzhi)}</span>
        ${r.palaces.taixi ? `<span class="pp-chip" title="${esc(r.palaces.taixi.note)}">胎息 ${esc(r.palaces.taixi.ganzhi)}</span>` : ''}
        ${r.palaces.minggong ? `<span class="pp-chip" title="${esc(r.palaces.minggong.note)}">命宫 ${esc(r.palaces.minggong.ganzhi)}</span>` : ''}
        ${r.palaces.shengong ? `<span class="pp-chip" title="${esc(r.palaces.shengong.note)}">身宫 ${esc(r.palaces.shengong.ganzhi)}</span>` : ''}
        ${(!r.palaces.minggong || !r.palaces.shengong) ? '<span class="pp-chip" title="命宫与身宫由生月与生时支合数定宫；时柱暂缺，这两宫不排">命宫·身宫 时柱暂缺不排</span>' : ''}
      </div>`) : ''}
      ${ssx}
      ${cgHTML}
      <div style="margin-top:8px;font-size:12px;color:var(--muted)">上一节 ${r.jieqi.previous.name} ${r.jieqi.previous.time}　下一节 ${r.jieqi.next.name} ${r.jieqi.next.time}　${r.dayun.rule}，${r.dayun.startAge.years}岁起运${(r.dayun.jiao && r.dayun.jiao.at) ? `（交运 ${r.dayun.jiao.at}，${r.dayun.jiao.frame}）` : ''}${(r.dayun.startAgeExact && Number.isInteger(r.dayun.startAgeExact.years))
        ? `　精确 ${r.dayun.startAgeExact.years}年${r.dayun.startAgeExact.months}月${r.dayun.startAgeExact.days}天${r.dayun.startAgeExact.hours}时（截断到日时；上面是四舍五入到月）` : ''}</div>
    </div>`;
  };

  // ── 解析与详解：把 interpret() 的结构化结果渲染成卡片 ──
  const MT_LABEL = { natal: '命盘解析', divination: '卦象解析', card: '牌阵解析' };

  // 交叉验证的「判断」只有三档，各给一种语气色；未知值走中性色，不猜
  const STANCE_TONE = { 同向: 'good', 有张力: 'watch', 互补: 'alt' };
  // 一栏一个方面：标题带判断标签，八字与紫微并列，注解放最后一行，省得五段长句连读
  const crossHTML = (items) => `<div class="mp-cross">${items.map((c) => {
    const tone = STANCE_TONE[c.stance] || 'plain';
    return `<div class="mp-cross-row">
      <div class="mp-cross-h"><span class="mp-cross-l">${esc(c.label)}</span><span class="mp-cross-tag t-${tone}">${esc(c.stance || '—')}</span></div>
      <div class="mp-cross-b">
        <div class="mp-cross-cell"><b>八字</b><span>${esc(c.bazi || '—')}</span></div>
        <div class="mp-cross-cell"><b>紫微</b><span>${esc(c.ziwei || '—')}</span></div>
      </div>
      ${c.note ? `<div class="mp-cross-note">${esc(c.note)}</div>` : ''}
    </div>`;
  }).join('')}</div>`;

  // ── 三层披露：L0 结论卡（首屏第一眼）/ L1 因素与建议 / L2 逐条为什么 ──
  // 契约层给的是机读字段，这里只负责摆位置：结论在上、依据收在每一条自己的「为什么」里，
  // 不做成一个大折叠块——那样等于又回到「先收起，想看自己翻」的老路上。
  const ENV_DIR = { positive: ['偏顺', 'good'], negative: ['偏卡', 'watch'], mixed: ['两头都有', 'alt'], undetermined: ['暂难定向', 'plain'] };
  const ENV_CONF = { high: '高', medium: '中', low: '低' };
  const ENV_EL = { 木: '木', 火: '火', 土: '土', 金: '金', 水: '水' };

  /**
   * 灰度开关。默认全量走新渲染；?env=0 一键退回老渲染（出事时把 URL 参数一加就能救），
   * localStorage['mp-env-ratio'] 存 0–100 的比例做分流。都读不到就按 100。
   */
  pp.envRatio = function () {
    try {
      if (typeof location !== "undefined" && location.search) {
        const m = /[?&]env=(\d{1,3})/.exec(location.search);
        if (m) return Math.max(0, Math.min(100, Number(m[1])));
      }
      if (typeof localStorage !== "undefined") {
        const ls = localStorage.getItem("mp-env-ratio");
        if (ls !== null && ls !== "") return Math.max(0, Math.min(100, Number(ls)));
      }
    } catch (e) { /* 隐私模式或非浏览器环境读不到，按默认全量 */ }
    return 100;
  };

  /** 这一张盘这一眼到底走新渲染还是老渲染；opt.envelope === false 可强制关掉 */
  pp.envFor = function (it, opt) {
    const env = it && it.envelope;
    if (!env) return null;
    if (opt && opt.envelope === false) return null;
    const ratio = pp.envRatio();
    if (ratio >= 100) return env;
    if (ratio <= 0) return null;
    const E = (typeof window !== "undefined" && (window.Engine || (window.__PP && window.__PP.Engine))) || null;
    if (E && typeof E.pickVariant === "function") {
      return E.pickVariant(env.meta && env.meta.chart_id, ratio) === "envelope" ? env : null;
    }
    return env;
  };
  /** L0：只放结论。放在盘面之前，任何人打开第一眼看到的就是它 */
  pp.envelopeHeadHTML = function (env) {
    if (!env || !env.verdict || !env.verdict.headline) return '';
    const v = env.verdict;
    const [dl, dtone] = ENV_DIR[v.direction] || ENV_DIR.undetermined;
    // 「把握 中」单独摆着没人知道是什么的把握：点开说清它是「规则推演的一致度」，
    // 不是「这件事实际发生的概率」。这两件事混为一谈，命理就变成了许愿。
    const evN = (env.evidence || []).length;
    const fN = (env.factors || []).length;
    const cfN = (env.conflicts || []).length;
    const confWhy = `按 ${evN} 条盘面事实、${fN} 条关键因素推出来的${cfN ? `；其中 ${cfN} 处各家有分歧，已在文末标明` : ''}。把握说的是这套规则推得有多一致，不是这件事实际发生的概率。`;
    return `<div class="mp-env-head">
      <h2 class="mp-env-kicker">结论</h2>
      <div class="mp-env-hl">${esc(v.headline)}</div>
      <div class="mp-env-row">
        <span class="mp-env-dir t-${dtone}">${esc(dl)}</span>
        <details class="mp-env-confq">
          <summary class="mp-env-conf">把握 ${esc(ENV_CONF[v.confidence] || '中')}</summary>
          <div class="mp-env-confq-body">${esc(confWhy)}</div>
        </details>
        ${env.degraded ? '<span class="mp-env-deg">已简化</span>' : ''}
      </div>
      ${v.condition ? `<div class="mp-env-cond">${esc(v.condition)}</div>` : ''}
    </div>`;
  };

  /** L1+L2：因素逐条带自己的「为什么」，底部才是流派说明 */
  pp.envelopeHTML = function (env) {
    if (!env || !Array.isArray(env.factors) || !env.factors.length) return '';
    const evById = new Map((env.evidence || []).map((e) => [e.id, e]));
    const factors = env.factors.map((f, i) => {
      const refs = (f.evidence_refs || []).map((id) => evById.get(id)).filter(Boolean);
      const why = refs.length
        ? `<details class="mp-env-why"><summary>为什么</summary><div class="mp-env-why-body">${refs.map((e) => `<div class="mp-env-ev"><b>${esc(e.label)}</b><span>${esc(e.detail)}</span></div>`).join('')}</div></details>`
        : '';
      const dup = f.duplicate_count ? `<span class="mp-env-dup">另有 ${f.duplicate_count} 处同义表述已并入</span>` : '';
      return `<div class="mp-env-f-row">
        <div class="mp-env-f-no">${i + 1}</div>
        <div class="mp-env-f-main">
          <div class="mp-env-f-top"><b>${esc(f.name)}</b><span class="mp-env-f-state">${esc(f.state)}</span>${dup}</div>
          <div class="mp-env-f-impact">${esc(f.impact)}</div>
          ${why}
        </div>
      </div>`;
    }).join('');

    const tl = (env.timeline || []).length
      ? `<div class="mp-env-tl">${env.timeline.map((t) => `<div class="mp-env-tl-row"><span class="mp-env-tl-w">${esc(t.window)}</span>${t.pace ? `<span class="mp-env-tl-p">${esc(t.pace)}</span>` : ''}${t.note ? `<span class="mp-env-tl-n">${esc(t.note)}</span>` : ''}</div>`).join('')}</div>`
      : '';

    const adv = (env.advice || []).length
      ? `<div class="mp-env-adv"><h3 class="mp-env-adv-h">怎么做</h3><ol>${env.advice.map((a) => `<li>${esc(a)}</li>`).join('')}</ol></div>`
      : '';

    const risk = env.risk ? `<div class="mp-env-risk"><h3 class="mp-env-risk-h">留意</h3>${esc(env.risk)}</div>` : '';

    const cf = (env.conflicts || []).length
      ? `<details class="mp-env-cf"><summary>流派说明（${env.conflicts.length} 条）</summary><div class="mp-env-cf-body">${env.conflicts.map((c) => `<div class="mp-env-cf-item"><b>${esc(c.topic)}</b>${(c.views || []).map((v) => `<div class="mp-env-cf-view"><span>${esc(v.school)}</span>${esc(v.stance)}</div>`).join('')}${c.note ? `<em>${esc(c.note)}</em>` : ''}</div>`).join('')}</div></details>`
      : '';

    return `<div class="mp-env">
      <h2 class="mp-env-sec-h">关键几点</h2>
      <div class="mp-env-f">${factors}</div>
      ${tl}${adv}${risk}${cf}
    </div>`;
  };

  /**
   * @param {object} it interpret() 的结果
   * @param {object} [opt] { folded 是否收起 } —— 桌面默认展开、竖屏默认收起由调用方按视口决定
   */
  pp.interpretHTML = function (it, opt) {
    // 解析生成失败时 dimensions 为空但带 error：这种情况也要把壳渲染出来，否则用户只看到"没有解析"
    if (!it) return '';
    const hasBody = (it.dimensions && it.dimensions.length) || (it.sections && it.sections.length);
    if (!hasBody && !it.error && !it.answer) return '';
    const folded = !!(opt && opt.folded);
    const dims = (it.dimensions || []).map((d, i) => `<div class="mp-it-dim${d.focused ? ' focus' : ''}">
      <div class="mp-it-dh"><span class="mp-it-dno">${i + 1}</span><span class="mp-it-dlabel">${esc(d.label)}</span>${d.focused ? '<span class="mp-it-focus">最贴近你的问题</span>' : ''}${d.confidence ? `<span class="mp-it-conf c-${esc(d.confidence)}" title="这一维推演的稳定程度，不是这件事发生的概率">把握 ${esc(d.confidence)}</span>` : ''}</div>
      ${d.plain ? `<div class="mp-it-dplain">${esc(d.plain)}</div>` : ''}
      <div class="mp-it-dtext">${leadHTML(d.text)}</div>
      ${(d.evidence && d.evidence.length) ? `<details class="mp-it-ev"><summary>依据 · ${esc(d.evidence.length)} 条盘面事实</summary><div class="mp-it-ev-body">${d.evidence.map((x) => `<span class="mp-it-ev-item">${esc(x)}</span>`).join('')}<span class="mp-it-ev-tech">技法：${esc(it.technique || it.systemLabel || '')}</span></div></details>` : ''}
      ${(d.knowledge && d.knowledge.length) ? `<div class="mp-it-knowref"><a href="#mp-sec-know">依据与出处 ${d.knowledge.length} 条 →</a>${d.knowledge.some((k) => k.status !== 'settled') ? '<span class="know-flag">本维有异说或待核实</span>' : ''}</div>` : ''}
      ${d.advice ? `<div class="mp-it-adv"><b>建议</b>${esc(d.advice)}</div>` : ''}
    </div>`).join('');
    // 一页读懂：报告顶部五条结论（整体/事业/财富/感情/节奏）
    const outline = (it.outline && it.outline.length)
      ? `<div class="mp-outline"><h3 class="mp-outline-h">一页读懂</h3>${it.outline.map((o) => `<div class="mp-outline-row"><b>${esc(o.label)}</b><span>${esc(o.text)}</span></div>`).join('')}</div>`
      : '';
    // 目录：点击跳到对应分节（面板内锚点；打印时隐藏）。方法类段落合成一项，别让目录里全是「未纳入」
    const secList = it.sections || [];
    const bodySecs = secList.filter((s) => s.kind !== 'method');
    const methodSecs = secList.filter((s) => s.kind === 'method');
    const toc = secList.length
      ? `<nav class="mp-toc" aria-label="报告目录">${bodySecs.map((s) => `<a href="#mp-sec-${esc(s.key)}">${esc(s.label)}</a>`).join('')}${methodSecs.length ? '<a href="#mp-sec-method">方法与出处</a>' : ''}</nav>`
      : '';
    // 三张表：大运 / 流年 / 触发事件（数据由引擎给出，这里只渲染）
    const tables = (it.tables && it.tables.length)
      ? `<div class="mp-tables">${it.tables.filter((t) => Array.isArray(t.rows) && t.rows.length).map((t) => `<div class="mp-table-wrap">
          <div class="mp-table-h">${esc(t.title)}</div>
          <div class="mp-table-scroll"><table class="mp-table">
            <thead><tr>${t.columns.map((c) => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead>
            <tbody>${t.rows.map((row) => `<tr>${row.map((c, ci) => `<td data-label="${esc(t.columns[ci] || '')}">${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody>
          </table></div>
        </div>`).join('')}</div>`
      : '';
    // 分节正文先转义再认两种轻标记：换行分段、**术语**加粗——不引入 HTML 注入面。
    // 长段（>220 字）折成「首句结论 + 展开全文」：使用者反馈文字多看一会迷糊，
    // 默认只留加粗的首句，点「展开」才出其余。首句没命中句末标点时取前 60 字作引子，
    // 绝不截断内容——展开后一字不少。只作用于屏幕面板，PDF 仍由 report.js 全量排版。
    const FOLD_AT = 220;
    const richText = (text) => String(text || '')
      .split('\n')
      .map((line) => {
        if (line.length <= FOLD_AT) return `<div class="mp-it-p">${leadHTML(line, true)}</div>`;
        const m = line.match(/^(\s*[^。！？!?]{6,79}[。！？!?])([\s\S]+)$/);
        const head = m ? m[1] : `${line.slice(0, 60)}…`;
        const rest = m ? m[2] : line.slice(60);
        return `<div class="mp-it-p">${leadHTML(head, true)}<details class="mp-fold"><summary>展开这段（共 ${line.length} 字）</summary><div class="mp-fold-body">${leadHTML(rest, true)}</div></details></div>`;
      })
      .join('');
    // 断语术语着色（通用于无 plate 全解层的系统：六爻 / 梅花 / 奇门 / 六壬等）。
    // 六亲 → 星曜色(黛蓝)、体用卦 → 四化权色(金)、单卦名 → 四化科色(蓝)。
    // 只在已转义的正文上包 <span class="mp-tq mp-tq-*">，不改一个字；带「卦」尾避免单字误伤。
    const TQ_RE = /(父母|兄弟|子孙|妻财|官鬼|体卦|用卦|互卦|变卦|本卦|之卦|乾卦|兑卦|离卦|震卦|巽卦|坎卦|艮卦|坤卦)/g;
    const tqHTML = (text) => String(text || '').replace(TQ_RE, (m) => {
      if (/体卦|用卦|互卦|变卦|本卦|之卦/.test(m)) return `<span class="mp-tq mp-tq-quan">${m}</span>`;
      if (/乾卦|兑卦|离卦|震卦|巽卦|坎卦|艮卦|坤卦/.test(m)) return `<span class="mp-tq mp-tq-ke">${m}</span>`;
      return `<span class="mp-tq mp-tq-star">${m}</span>`;
    });
    // 出处卡片全部收进文末「方法与出处」：五维正文只留结论与建议。
    // 实测出处卡是最大膨胀源（八字 3798 字、六爻 2525 字），而那五维真正的话只有 300–600 字。
    const knowAll = (it.dimensions || []).reduce((acc, d) => acc.concat((d.knowledge || []).map((k) => ({ ...k, dimLabel: d.label }))), []);
    // 事实层：正文每段挂一个 [n]，指到文末的「盘面事实」清单。
    // 角标只认真的存在的事实——命中不到就不出角标，宁可少给，也不让读者点到空气。
    const factList = Array.isArray(it.facts) ? it.facts : [];
    const factNo = {};
    for (let i = 0; i < factList.length; i += 1) factNo[factList[i].id] = i + 1;
    const refChip = (s) => {
      const refs = Array.isArray(s.refs) ? s.refs.filter((id) => factNo[id]) : [];
      if (!refs.length) return '';
      // 按编号升序：读者是顺着 [1][4][8] 往上看，不是按怎么算出来的顺序看
      const nums = refs.map((id) => factNo[id]).sort((a, b) => a - b);
      // 锚点用 mp-facts 不用 mp-sec-facts：奇门自己有一段 key 就叫 facts，
      // 两处同 id 会让目录跳到段上、正文角标指进一段没有事实行的容器。
      return `<div class="mp-it-refs"><a href="#mp-facts">${nums.map((n) => `[${n}]`).join('')}</a> 盘面事实</div>`;
    };
    const factsBlock = factList.length ? `<details class="mp-it-sec mp-it-facts" id="mp-facts">
        <summary><span class="mp-it-sh">盘面事实</span><span class="mp-it-mnum">${factList.length} 条 · 正文里的 [n] 指这里</span></summary>
        <div class="mp-it-sub">${factList.map((f, i) => `<div class="fact-row"><em class="fact-no">[${i + 1}]</em>${f.group === f.label ? '' : `<em class="fact-g">${esc(f.group)}</em>`}<b>${esc(f.label)}</b><span>${esc(f.value)}</span></div>`).join('')}</div>
      </details>` : '';
    const secOne = (s) => `<div class="mp-it-sec${s.tone ? ` tone-${esc(s.tone)}` : ''}" id="mp-sec-${esc(s.key)}">
        <h3 class="mp-it-sh">${esc(s.label)}${refChip(s)}</h3>
        <div class="mp-it-stext">${(Array.isArray(s.items) && s.items.length) ? crossHTML(s.items) : tqHTML(richText(s.text))}</div>
      </div>`;
    // 落款不在这里出：它由 __MPCompose 的 sign 段拼在报告最末。放在本函数的
    // .mp-it-wrap 里会被默认折叠一起藏掉（八字、紫微就看不到落款）；放在
    // 「方法与出处」折叠区里更要展开两层才见得到。
    // 方法类段落（口径分歧、未纳入、量化依据、出处）收进一个折叠区：内容一字不删，
    // 只是不再和「你该怎么办」抢同一屏。默认收起，想核随时点开。
    const methodZone = (methodSecs.length || knowAll.length) ? `<details class="mp-it-sec mp-it-method" id="mp-sec-method">
        <summary><span class="mp-it-sh">方法与出处</span><span class="mp-it-mnum">${methodSecs.length ? `${methodSecs.length} 段` : ''}${methodSecs.length && knowAll.length ? ' · ' : ''}${knowAll.length ? `依据 ${knowAll.length} 条` : ''} · 怎么算的、哪里没算、口径分歧</span></summary>
        ${knowAll.length ? `<div class="mp-it-sub" id="mp-sec-know"><div class="mp-it-sh">依据与出处</div>${knowAll.map((k) => `<div class="know-row"><span class="know-status ${esc(k.status)}">${esc(k.statusLabel)}</span><span class="know-body"><em class="know-dim">${esc(k.dimLabel)}</em><b>${esc(k.gist)}</b>${esc(k.detail)}${k.source ? `<i>出处：${esc(k.source)}</i>` : ''}${k.note ? `<em>注：${esc(k.note)}</em>` : ''}</span></div>`).join('')}${it.knowledgeNote ? `<div class="know-disc">${esc(it.knowledgeNote)}</div>` : ''}</div>` : ''}
        ${methodSecs.map((s) => `<div class="mp-it-sub"><div class="mp-it-sh">${esc(s.label)}</div><div class="mp-it-stext">${(Array.isArray(s.items) && s.items.length) ? crossHTML(s.items) : richText(s.text)}</div></div>`).join('')}
      </details>` : '';
    const secs = secList.length || knowAll.length || factList.length
      ? `<div class="mp-it-secs"><div class="mp-foldbar"><span>长段已折成首句</span><button type="button" data-fold-all="1">全部展开</button><button type="button" data-fold-all="0">全部收起</button></div>${bodySecs.map(secOne).join('')}${factsBlock}${methodZone}</div>`
      // 短体系（称骨、小六壬）没有段落也没有出处：这里就是空的，落款由 compose 的 sign 段补
      : '';
    const tags = [it.systemLabel, MT_LABEL[it.moduleType] || it.moduleType].filter(Boolean);
    // 回显所问之事与询问方向：先让用户确认解读是围绕什么展开的
    const ask = it.ask;
    // 只有真的填了问题、或选了非「综合」方向时才回显；没填就只报方向，不喊「（未填写）」
    const askQ = ask && ask.question ? esc(ask.question) : '';
    const askLine = ask && (askQ || (ask.direction && ask.direction !== 'general'))
      ? `<div class="mp-it-ask">${askQ ? `<span class="ask-q">问题：${askQ}</span><span class="ask-sep">｜</span>` : ''}<span class="ask-d">询问方向：${esc(ask.directionLabel || '综合')}</span></div>`
      : '';
    // 直答与说人话：放在正文最前，先给结论再给推导；没问事时不能写「先答所问」
    const answer = it.answer ? `<div class="mp-it-ans"><b>${askQ ? '先答所问' : '先看结论'}</b>${esc(it.answer)}</div>` : '';
    const plain = it.plain ? `<div class="mp-it-plain"><b>说人话</b>${esc(it.plain)}</div>` : '';
    const fu = (it.followups && it.followups.length)
      ? `<div class="mp-it-fu"><b>还可以这样追问</b><ul>${it.followups.map((q) => `<li>${esc(q)}</li>`).join('')}</ul></div>`
      : '';
    const gloss = (it.glossary && it.glossary.length)
      ? `<details class="mp-it-gloss"><summary>名词解释（${it.glossary.length} 条）</summary>${it.glossary.map((g) => `<div><span>${esc(g.term)}</span>${esc(g.plain)}</div>`).join('')}</details>`
      : '';
    // 能力边界：折叠放在最末，默认不占视线，但必须存在且可展开。
    // 与下面的免责声明分工不同——免责声明是「别全当真」，这里是「具体哪几件我们不答、为什么」。
    const limits = (it.limits && it.limits.length)
      ? `<details class="mp-it-limits"><summary>本插件不回答什么（${it.limits.length} 条）</summary>${it.limits.map((l) => `<div><b>${esc(l.title)}</b>${esc(l.text)}</div>`).join('')}</details>`
      : '';
    // 问事体系才有「复制问事提示」：命盘类（八字/紫微/合盘/趋势/起名/风水/称骨/星座/数字/人格）不显示
    const isAskSys = it.system && /^(liuyao|meihua|daliuren|qimen|tarot|xiaoliuren)$/.test(it.system);
    const askCopy = isAskSys
      ? `<div class="mp-askcopy-row"><button type="button" class="mp-askcopy" data-mp-askcopy="${esc(it.system)}">复制问事提示</button><span class="mp-askcopy-hint">把这张盘和你的问题打包成一段提示，粘到任何对话里都能用</span></div>`
      : '';
        // 三层导读：最靠前，但默认收起——想读的人一进来就有，不想读的人不多占一屏。
    // 内容全部转义；这段只讲「哪层可复核、哪层要留个心眼」，不碰任何断语。
    const guide = it.guide ? `<details class="mp-guide">
      <summary><b>${esc(it.guide.title)}</b><span class="mp-guide-sub">数 / 象 / 辞</span></summary>
      <div class="mp-guide-body">
        <p class="mp-guide-lead">${esc(it.guide.lead)}</p>
        <ol class="mp-guide-layers">${(it.guide.layers || []).map((l) => `<li><b>${esc(l.name)}<i>${esc(l.sub)}</i></b><span>${esc(l.text)}</span><em>${esc(l.hint)}</em></li>`).join('')}</ol>
        <div class="mp-guide-check"><b>${esc(it.guide.check.title)}</b><ol>${(it.guide.check.items || []).map((q) => `<li>${esc(q)}</li>`).join('')}</ol><p>${esc(it.guide.check.tail)}</p></div>
        <div class="mp-guide-parts"><b>${esc(it.guide.parts.title)}</b><ul>${(it.guide.parts.rows || []).map((r) => `<li><span>${esc(r[0])}</span>${esc(r[1])}</li>`).join('')}</ul><p>${esc(it.guide.parts.tail)}</p></div>
        <p class="mp-guide-close">${esc(it.guide.closing)}</p>
      </div></details>` : '';
    // L1+L2：结论之后的「为什么」，逐条自带依据，不做整块折叠
    const envBody = opt && opt.noBody ? '' : pp.envelopeHTML(pp.envFor(it, opt));
    // 顺序按「看结论 → 看速览 → 看分维 → 看深究 → 最后才是导读与方法」：
    // 三层导读（guide）原先排在速览表前面，用户要先滑过一个折叠块才看到表，挪到深究之后。
    // 全解：八字与紫微各一套。有它就把「版」放到主位，原有五维/目录/事实收进一个折叠区——
    // 内容一条不删，只是不再和全解抢同一屏；没有全解（其他体系、或分块还没到）时保持原样。
    // 渲染层 __MP_FULL 随 chart 分块加载，面板与单页用的是同一份。
    // 全解不在这里渲染：它是盘面，由 pp.fullReadHTML 单独放在盘面之后、解读之前，
    // 这样「解析与详解」折叠时全解照样看得见，也不用挤满正文。
    const fullRead = '';
    const legacy = `${outline}${toc}<div class="mp-it-body">${dims}</div>${secs}${tables}${guide}${fu}${gloss}`;
    const mainBody = opt && opt.skipLegacy
      ? ''
      : (it.fullRead && window.__MP_FULL
        ? `<details class="mp-fr-fold" open><summary>分维解析、盘面事实与报告目录（原有内容）</summary>${legacy}</details>`
        : legacy);
    return `<div class="mp-it${folded ? ' folded' : ''}">
      <button type="button" class="mp-it-head" aria-expanded="${folded ? 'false' : 'true'}">
        <span class="mp-it-arrow" aria-hidden="true">▾</span>
        <span class="mp-it-title">解析与详解</span>${tags.map((t) => `<span class="mp-it-tag">${esc(t)}</span>`).join('')}
        <span class="mp-it-hint">${folded ? '点击展开' : '点击收起'}</span>
      </button>
      <div class="mp-it-wrap">
        ${envBody}
        ${askCopy}
        ${askLine}
        ${answer}
        ${plain}
        ${it.lead && !fullRead ? `<div class="mp-it-lead">${esc(it.lead)}</div>` : ''}
        ${it.error ? `<div class="mp-it-err">这段解读这次没生出来，盘面数据本身是好的${it.errorId ? `（编号 ${esc(it.errorId)}，反馈时报它）` : ''}${
          (window.__MPCompose && window.__MPCompose.devOn && window.__MPCompose.devOn())
            ? `<details class="mp-it-errd"><summary>失败原因（只在开发者视图显示）</summary><code>${esc(it.error)}</code></details>`
            : ''}</div>` : ''}
        ${mainBody}
        ${limits}
        <div class="mp-it-dis">${esc(it.disclaimer)}</div>
      </div>
    </div>`;
  };

  /** 追问结果：只展示问题、答案、依据与置信度；找不到时明确说找不到 */
  pp.followupHTML = function (fx) {
    if (!fx) return '';
    const ev = (fx.evidence && fx.evidence.length)
      ? `<div class="mp-fu-ev">依据：${fx.evidence.map((x) => esc(x)).join('；')}　置信度：${esc(fx.confidence || '弱')}</div>`
      : '';
    return `<div class="mp-fu${fx.ok ? '' : ' miss'}">
      <div class="mp-fu-h">追问 · ${esc(fx.question)}</div>
      <div class="mp-fu-a">${esc(fx.answer)}</div>
      ${ev}
    </div>`;
  };

  /**
   * 真太阳时修正回显：修正了多少分钟、时柱最终按几点起，以及怎么算出来的。
   * 只对真算了修正的盘出（offsetMinutes 为 0 或缺失就不出），不额外加噪音。
   * 1986–1991 的夏令时校正也在这条链上——那段出生的人经常被排错一小时，
   * 所以夏令时命中时主行直接点出来，不藏在折叠里。
   */
  pp.solarLineHTML = function (r) {
    if (!r) return '';
    const s = r.solarTime || {};
    const raw = typeof s.offsetMinutes === 'number' ? s.offsetMinutes
      : (typeof r.offsetMinutes === 'number' ? r.offsetMinutes : null);
    if (raw == null || !raw) return '';
    const txt = String(s.trueSolarText || r.trueSolarText || '');
    // 时辰未知根本不排时柱，修正没有落点
    if (/时辰未知/.test(txt)) return '';
    const sign = raw > 0 ? '+' : '−';
    const abs = (Math.round(Math.abs(raw) * 10) / 10).toFixed(1);
    const when = /(\d{1,2}:\d{2})/.exec(txt);
    const note = String(s.note || '');
    const dst = /夏令时/.test(note) ? '<b class="mp-solar-dst">已扣夏令时 1 小时</b>' : '';
    const why = note
      ? `<details class="mp-solar-why"><summary>怎么算的</summary><div>${esc(note)}</div></details>`
      : '';
    return `<p class="mp-solar">真太阳时修正 <b>${sign}${abs} 分</b>${when ? `，时柱按 <b>${esc(when[1])}</b> 起` : ''}${dst}${why}<span>（勾掉「真太阳时」就按钟表时间排）</span></p>`;
  };

  /** 结论卡单独取用：调用方要把它放在整个结果卡的最顶上（盘面、工具条都排它后面） */
  pp.envHeadHTML = function (it, opt) {
    const env = pp.envFor(it, opt);
    const html = env ? pp.envelopeHeadHTML(env) : '';
    if (html) return html;
    // 黄历、择日、称骨这类没有方向可判的体系没有信封，位置给事实型头卡
    return pp.factHeadHTML(it && it.factHead);
  };

  /**
   * 结果 + 解析一并渲染；opt 透传给 interpretHTML（折叠初始状态）。
   * opt.noHead = true 时不再自带结论卡——调用方已经把它提到结果卡最前面自己拼了，
   * 不这么拆就会出现两张结论卡，或者结论卡被压在「复制句柄」下面。
   */
  /** L1 摘要单独取用：紧跟在结论卡后面。盘面是「过程」，不该插在结论与摘要中间 */
  pp.envBodyHTML = function (it, opt) {
    return pp.envelopeHTML(pp.envFor(it, opt));
  };

  /** 盘面全解（八字/紫微）：独立区块，默认只露目录卡片，点开哪一版显示哪一版 */
  pp.fullReadHTML = function (it) {
    return (it && it.fullRead && window.__MP_FULL) ? window.__MP_FULL.html(it.fullRead) : '';
  };

  pp.resultWithInterpret = function (html, it, opt) {
    const head = opt && opt.noHead ? '' : pp.envHeadHTML(it, opt);
    const body = pp.interpretHTML(it, opt);
    // 落款不在这里补：它是 __MPCompose 的 sign 段，短报告（称骨、小六壬）也走同一条路，
    // 这样「每份报告恰好一处落款」只由拼接层保证，不靠两个入口各自兜底。
    return head + (html || '') + body;
  };

  /**
   * 口径对照卡：数据来自 Engine.caliberCompare（同一组输入只换一个开关）。
   * 默认收起，summary 先给「几组影响此盘」；展开后列根因与连带分类。
   */
  pp.caliberHTML = function (caliber) {
    const sws = caliber && Array.isArray(caliber.switches) ? caliber.switches.filter((s) => s && s.key) : [];
    if (!sws.length) return '';
    const affected = sws.filter((s) => !s.error && s.total > 0);
    const lead = affected.length
      ? `${sws.length} 组开关中 ${affected.length} 组影响此盘：${affected.map((s) => s.short || s.title).join('、')}。`
      : `本盘对 ${sws.length} 组开关都不敏感：换成另一档也不变。`;
    const rootsHTML = (row) => {
      if (row.error) return `<div class="mp-cdiff-same">未能对照：${esc(row.error)}</div>`;
      if (!row.total) return '<div class="mp-cdiff-same">无变化 · 此盘不受这一开关影响</div>';
      const roots = Array.isArray(row.roots) ? row.roots : [];
      if (!roots.length) return `<div class="mp-cdiff-same">无单一根因；逐字段差异 ${Number(row.total) || 0} 处</div>`;
      return `<div class="mp-cdiff-roots">${roots.map((r) => `<div class="mp-cdiff-root">`
        + `<span class="mp-cdiff-k">${esc(r.label)}</span><span class="mp-cdiff-from">${esc(r.from)}</span>`
        + `<span class="mp-cdiff-arrow" aria-hidden="true">→</span><span class="mp-cdiff-to">${esc(r.to)}</span></div>`).join('')}</div>`;
    };
    const viewsHTML = (row) => {
      const vs = (Array.isArray(row.views) ? row.views : []).filter((v) => v && v.changed);
      if (row.error || !row.total || !vs.length) return '';
      return `<table class="mp-cview"><thead><tr><th scope="col">项</th>`
        + `<th scope="col">${esc(row.currentLabel)}</th><th scope="col">${esc(row.altLabel)}</th></tr></thead><tbody>`
        + vs.map((v) => `<tr><th scope="row">${esc(v.label)}</th><td>${esc(v.current)}</td><td>${esc(v.alt)}</td></tr>`).join('')
        + '</tbody></table>';
    };
    const catsHTML = (row) => {
      const cats = Array.isArray(row.categories) ? row.categories : [];
      if (row.error || !row.total || !cats.length) return '';
      const shown = cats.slice(0, 6);
      return `<div class="mp-cdiff-cats">${shown.map((c) => `<span class="mp-cdiff-cat">${esc(c.name)} ${Number(c.count) || 0} 处</span>`).join('')}`
        + (cats.length > shown.length ? `<span class="mp-cdiff-cat">另 ${cats.length - shown.length} 类</span>` : '') + '</div>';
    };
    const rows = sws.map((row) => `<div class="mp-cdiff-row">`
      + `<div class="mp-cdiff-h"><b>${esc(row.title)}</b>`
      + `<span class="mp-cdiff-count${row.total > 0 ? ' on' : ''}">${row.error ? '未能对照' : row.total ? `${Number(row.total) || 0} 处` : '无变化'}</span></div>`
      + `<div class="mp-cdiff-ab"><span class="mp-cdiff-pill now">当前 · ${esc(row.currentLabel)}</span>`
      + `<span class="mp-cdiff-arrow" aria-hidden="true">→</span><span class="mp-cdiff-pill alt">换成 · ${esc(row.altLabel)}</span></div>`
      + `${rootsHTML(row)}${viewsHTML(row)}${catsHTML(row)}</div>`).join('');
    return `<details class="mp-cdiff" aria-label="口径对照">
      <summary><span class="mp-cdiff-title">口径对照</span><span class="mp-cdiff-lead">${esc(lead)}</span><span class="mp-cdiff-more">展开逐字差异</span></summary>
      <div class="mp-cdiff-body">${rows}
        <div class="mp-cdiff-note">同一组输入、只换一个开关；只列变化字段与根因，不判哪套口径更准，也不改上方盘面。</div>
      </div>
    </details>`;
  };

  /**
   * 排盘句柄：把这张盘的参数压成一段短串，复制给助手就能只传增量地追问。
   * 句柄是编码不是加密（里面带着出生信息），所以同时写明「别公开贴出」。
   */
  pp.handleHTML = function (handle) {
    if (typeof handle !== 'string' || !handle) return '';
    return `<section class="mp-handle" aria-label="排盘句柄">
      <span class="mp-handle-title">排盘句柄</span>
      <code class="mp-handle-code" title="${esc(handle)}">${esc(handle)}</code>
      <button type="button" class="mp-handle-copy" data-handle-copy="${esc(handle)}" aria-label="复制排盘句柄">复制句柄</button>
      <span class="mp-handle-hint">追问同一张盘时把它连同增量参数（年份、方向、所问之事）一并交给助手，不必重报出生信息。句柄是编码不是加密，含出生时间与出生地，别公开贴出。</span>
    </section>`;
  };

  /** 一句话改参的回显：改了哪些、没认哪些，和文本摘要说的是同一件事 */
  pp.revisionHTML = function (rev) {
    if (!rev || typeof rev !== 'object') return '';
    const rows = Array.isArray(rev.applied) ? rev.applied : [];
    const ignored = Array.isArray(rev.ignored) ? rev.ignored : [];
    if (!rows.length && !ignored.length) return '';
    const items = rows.map((a) => {
      const old = a.fromDisplay == null ? '（未设）' : a.fromDisplay;
      return `<li><span class="k">${esc(a.label || a.key)}</span><span class="v"><span class="old">${esc(old)}</span> → <span class="new">${esc(a.display)}</span></span></li>`;
    }).join('');
    return `<section class="mp-revise" aria-label="一句话改参">
      <div class="mp-revise-head"><span class="mp-revise-title">一句话改参</span><span class="mp-revise-text">「${esc(rev.text || '')}」</span></div>
      ${items ? `<ul class="mp-revise-list">${items}</ul>` : '<p class="mp-revise-ignored">没有识别到可改的参数，仍按原参数排盘。</p>'}
      ${ignored.length ? `<p class="mp-revise-ignored">未处理：${esc(ignored.join('；'))}</p>` : ''}
    </section>`;
  };

  /**
   * 影子盘卡：短 ID + 版本 + 基础指纹，必要时附「与上次同盘比对」。
   * 只在 compute({ shadow: true }) 的结果上渲染；没有影子盘信息时返回空串。
   */
  pp.shadowHTML = function (shadow, diff) {
    if (!shadow || !shadow.id) return '';
    const meta = [];
    if (shadow.version) meta.push(`版本 <b>${esc(shadow.version)}</b>`);
    if (shadow.baseId) meta.push(`基础指纹 <b>${esc(shadow.baseId)}</b>`);
    meta.push('同参数同 ID');
    const warn = [];
    if (shadow.reproducible === false) warn.push(`不可复算：${esc(shadow.reason || '参数不足')}`);
    const hint = (shadow.reproducible === true && shadow.asOfPinned === false
      && (shadow.system === 'bazi' || shadow.system === 'ziwei'))
      ? '<div class="mp-shadow-hint">未固定 asOf：流年 / 流月随「此刻」变化；要逐字比对请在输入里固定 asOf。</div>'
      : '';
    const showDiff = diff && diff.sameId !== false && (diff.versionChanged || Number(diff.total) > 0);
    let diffHTML = '';
    if (showDiff) {
      const total = Number(diff.total) || 0;
      const fromV = esc(diff.fromVersion || '—');
      const toV = esc(diff.toVersion || shadow.version || '—');
      const roots = Array.isArray(diff.roots) ? diff.roots : [];
      const shown = roots.slice(0, 8);
      const rootHTML = shown.length
        ? `<div class="mp-cdiff-roots">${shown.map((r) => `<div class="mp-cdiff-root">`
          + `<span class="mp-cdiff-k">${esc(r.label)}</span><span class="mp-cdiff-from">${esc(r.from)}</span>`
          + `<span class="mp-cdiff-arrow" aria-hidden="true">→</span><span class="mp-cdiff-to">${esc(r.to)}</span></div>`).join('')}`
          + (roots.length > shown.length ? `<div class="same">另 ${roots.length - shown.length} 处根因</div>` : '') + '</div>'
        : `<div class="same">${total ? '无单一根因；逐字段变化 ' + total + ' 处' : '字段 0 处变化：同一张盘跨版本逐字一致'}</div>`;
      const cats = Array.isArray(diff.categories) ? diff.categories : [];
      const catHTML = cats.length
        ? `<div class="mp-cdiff-cats">${cats.slice(0, 6).map((c) => `<span class="mp-cdiff-cat">${esc(c.name)} ${Number(c.count) || 0} 处</span>`).join('')}`
          + (cats.length > 6 ? `<span class="mp-cdiff-cat">另 ${cats.length - 6} 类</span>` : '') + '</div>'
        : '';
      diffHTML = `<details class="mp-shadow-diff"${total > 0 ? ' open' : ''}>
        <summary><b>与上次同盘比对</b><span class="tag">${fromV} → ${toV} · ${total ? `${total} 处变化` : '0 处变化'}</span></summary>
        ${rootHTML}${catHTML}
        <div class="note">同一 baseId（同一组归一化参数）的两次结果；只比盘面字段，不含摘要、解析与古籍等文本层。</div>
      </details>`;
    }
    return `<section class="mp-shadow" aria-label="影子盘">
      <div class="mp-shadow-head"><span class="mp-shadow-title">影子盘</span><code class="mp-shadow-id">${esc(shadow.id)}</code>
        <button type="button" class="mp-shadow-copy" data-shadow-copy="${esc(shadow.id)}" aria-label="复制影子盘 ID">复制 ID</button></div>
      <div class="mp-shadow-meta">${meta.join('<span aria-hidden="true">·</span>')}</div>
      ${warn.map((w) => `<div class="mp-shadow-warn">⚠ ${w}</div>`).join('')}
      ${hint}
      ${diffHTML}
    </section>`;
  };

  /**
   * 记下本次影子盘快照，并返回与同一 baseId 上一次结果的 diff；首次/无引擎时返回 null。
   * 存在 localStorage 的 mp-shadow-v1 下，最多留 24 张盘，避免无限增长。
   */
  pp.shadowTrack = function (result) {
    const E = window.Engine || (window.__PP && window.__PP.Engine);
    if (!E || !E.shadowSnapshot || !E.shadowDiff) return null;
    let snap = null;
    try { snap = E.shadowSnapshot(result); } catch (e) { return null; }
    if (!snap || !snap.shadow || !snap.shadow.baseId) return null;
    const KEY = 'mp-shadow-v1';
    let store = {};
    try {
      const raw = window.localStorage ? window.localStorage.getItem(KEY) : null;
      const parsed = raw ? JSON.parse(raw) : {};
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) store = parsed;
    } catch (e) { store = {}; }
    const prev = store[snap.shadow.baseId];
    let diff = null;
    if (prev) {
      try { diff = E.shadowDiff(prev, snap); } catch (e) { diff = null; }
    }
    snap.at = Date.now();
    store[snap.shadow.baseId] = snap;
    try {
      const keys = Object.keys(store);
      if (keys.length > 24) {
        keys.sort((a, b) => (Number(store[a] && store[a].at) || 0) - (Number(store[b] && store[b].at) || 0));
        for (const k of keys.slice(0, keys.length - 24)) delete store[k];
      }
      if (window.localStorage) window.localStorage.setItem(KEY, JSON.stringify(store));
    } catch (e) { /* 存储满/被禁用时只影响跨次比对，不影响本次结果 */ }
    return diff;
  };

  // ── 我的命盘（本机档案）────────────────────────────────────────
  // 存的是「输入」而不是结果：换台机器或清掉站点数据就没有，也不含出生时间以外的身份信息。
  // 面板与单页共用这一份实现与这一份渲染，两边看到的是同一批档案。
  const PROF_KEY = 'dsh-metaphysics/profiles-v1';
  const PROF_MAX = 24;
  const PROF_LABEL_MAX = 16;
  const PROF_ADDR_MAX = 40;
  const PROF_NOTE_MAX = 60;
  const PROF_KINDS = ['bazi', 'ziwei', 'liuyao', 'tarot', 'meihua', 'daliuren', 'hepan', 'qimen',
    'almanac', 'zeri', 'chenggu', 'xiaoliuren', 'star', 'mbti', 'trend', 'fengshui', 'name', 'convert'];
  pp.PROF_KEY = PROF_KEY;
  pp.PROF_MAX = PROF_MAX;
  pp.PROF_KINDS = PROF_KINDS;

  // 档案卡上的体系短名。面板与单页各自的 tab 标签更长（带说明），这里只要两三个字
  const PROF_KIND_LABEL = {
    bazi: '八字', ziwei: '紫微', liuyao: '六爻', tarot: '塔罗', meihua: '梅花', daliuren: '六壬',
    hepan: '合盘', qimen: '奇门', almanac: '黄历', zeri: '择日', chenggu: '称骨', xiaoliuren: '小六壬',
    star: '星座', mbti: '人格', trend: '人生K线', fengshui: '风水', name: '起名', convert: '农历',
  };
  pp.profKindLabel = (k) => PROF_KIND_LABEL[k] || String(k || '');

  const isStr = (v) => typeof v === 'string';

  /**
   * 档案来自 localStorage，等于一份用户可以自己改的外部输入：
   * 逐字段验一遍再放进列表，坏条目整条丢掉（不是把 undefined 渲染进卡片）。
   */
  function profClean(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
    if (!isStr(raw.id) || !raw.id || raw.id.length > 40) return null;
    if (!isStr(raw.kind) || PROF_KINDS.indexOf(raw.kind) < 0) return null;
    // 日期要真过一遍日历：'2020-13-45' 形如合法，但会让引擎拿一个不存在的日子排出张怪盘
    const dm = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(raw.date || ''));
    if (!dm) return null;
    const y = Number(dm[1]);
    const mo = Number(dm[2]);
    const dd = Number(dm[3]);
    if (mo < 1 || mo > 12 || dd < 1 || dd > new Date(y, mo, 0).getDate()) return null;
    const time = isStr(raw.time) && /^([01]?\d|2[0-3]):[0-5]\d$/.test(raw.time) ? raw.time : '';
    return {
      id: raw.id,
      kind: raw.kind,
      label: isStr(raw.label) ? raw.label.slice(0, PROF_LABEL_MAX) : '',
      date: raw.date,
      time: raw.hourUnknown === true ? '' : time,
      hourUnknown: raw.hourUnknown === true,
      // 两个开关也决定时柱：白名单漏掉它们时，存进去就被剥掉，载入又被消费端按默认拨成「都开」。
      // 旧档案缺字段仍按默认（都开）处理，与两端口径一致。
      trueSolar: raw.trueSolar !== false,
      lateZi: raw.lateZi !== false,
      gender: raw.gender === 'male' || raw.gender === 'female' ? raw.gender : '',
      address: isStr(raw.address) ? raw.address.slice(0, PROF_ADDR_MAX) : '',
      note: isStr(raw.note) ? raw.note.slice(0, PROF_NOTE_MAX) : '',
      pinned: raw.pinned === true,
      createdAt: Number(raw.createdAt) || 0,
      lastUsedAt: Number(raw.lastUsedAt) || 0,
      uses: Number(raw.uses) || 0,
    };
  }

  function profReadRaw() {
    try {
      const raw = window.localStorage ? window.localStorage.getItem(PROF_KEY) : null;
      const list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch (e) { return []; }
  }

  /** 置顶在前，其余按最近排过；同一秒内按创建时间兜底，保证两次渲染顺序一致 */
  function profSort(list) {
    return list.slice().sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0)
      || (b.lastUsedAt || b.createdAt || 0) - (a.lastUsedAt || a.createdAt || 0)
      || (b.createdAt || 0) - (a.createdAt || 0));
  }

  pp.profilesLoad = function () {
    const out = [];
    const seen = Object.create(null);
    for (const raw of profReadRaw()) {
      const p = profClean(raw);
      // 同 id 只留第一条：手改过的存储里出现重复 id 时，后一条会把前一条悄悄顶掉
      if (p && !seen[p.id]) { seen[p.id] = 1; out.push(p); }
    }
    return profSort(out);
  };

  pp.profilesSave = function (list) {
    const arr = profSort(Array.isArray(list) ? list.slice(0, PROF_MAX) : []);
    try {
      // 没有 localStorage 就等于没写进去，不能报成功（卡片只活这一次会话）
      if (!window.localStorage) return false;
      window.localStorage.setItem(PROF_KEY, JSON.stringify(arr));
      return true;
    } catch (e) { return false; }
  };

  // 同毫秒新建两张卡时靠这个自增序列分开；只在本页生命周期内有效
  let profSeq = 0;
  pp.profilesNewId = function () {
    const taken = Object.create(null);
    for (const p of pp.profilesLoad()) taken[p.id] = 1;
    let id;
    do { id = `p${Date.now().toString(36)}${(profSeq++).toString(36)}`; } while (taken[id]);
    return id;
  };

  /** 新增或按 id 覆盖，返回存好后的完整列表；超出上限时丢最久没排的那张 */
  pp.profilesPut = function (entry) {
    const clean = profClean(Object.assign({
      id: pp.profilesNewId(), createdAt: Date.now(), lastUsedAt: Date.now(),
    }, entry));
    if (!clean) return { ok: false, list: pp.profilesLoad() };
    const list = pp.profilesLoad();
    const i = list.findIndex((x) => x.id === clean.id);
    if (i >= 0) {
      // 更新只换出生信息与称呼：排过几次、上次什么时候排的、置没置顶归存储管，
      // 不能因为「改个称呼」就把这张卡的历史和位置抹平
      const prev = list[i];
      clean.createdAt = prev.createdAt || clean.createdAt;
      clean.lastUsedAt = prev.lastUsedAt;
      clean.uses = prev.uses;
      clean.pinned = prev.pinned;
      list.splice(i, 1, clean);
    } else list.push(clean);
    if (list.length > PROF_MAX) {
      const byUse = list.slice().sort((a, b) => (a.lastUsedAt || a.createdAt) - (b.lastUsedAt || b.createdAt));
      const drop = byUse.find((x) => x.id !== clean.id) || byUse[0];
      const at = list.indexOf(drop);
      if (at >= 0) list.splice(at, 1);
    }
    // 写不进去就别当存成功：卡片只活在本次会话里，下次进来就没了，回执必须是失败
    if (!pp.profilesSave(list)) return { ok: false, list: pp.profilesLoad() };
    return { ok: true, list: profSort(list), item: clean };
  };

  pp.profilesRemove = function (id) {
    const list = pp.profilesLoad().filter((x) => x.id !== id);
    // 写不进去就把存储里的真实状态还回去：否则卡片从界面消失、下次进来又复活
    if (!pp.profilesSave(list)) return pp.profilesLoad();
    return list;
  };

  pp.profilesPin = function (id) {
    const list = pp.profilesLoad().map((x) => (x.id === id ? Object.assign({}, x, { pinned: !x.pinned }) : x));
    if (!pp.profilesSave(list)) return pp.profilesLoad();
    return profSort(list);
  };

  /** 排过一次就记一笔：档案卡按「最近排过」排序靠它 */
  pp.profilesTouch = function (id) {
    let hit = false;
    const list = pp.profilesLoad().map((x) => {
      if (x.id !== id) return x;
      hit = true;
      return Object.assign({}, x, { lastUsedAt: Date.now(), uses: (x.uses || 0) + 1 });
    });
    if (!hit) return list;
    if (!pp.profilesSave(list)) return pp.profilesLoad();
    return profSort(list);
  };

  const DAY_MS = 86400000;
  function profAgo(ts) {
    const n = Number(ts) || 0;
    if (!n) return '未排过';
    const d = Math.floor((Date.now() - n) / DAY_MS);
    if (d <= 0) return '今天排过';
    if (d === 1) return '昨天排过';
    if (d < 30) return `${d} 天前排过`;
    const dt = new Date(n);
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')} 排过`;
  }
  pp.profilesAgo = profAgo;

  // ── 卦例库（本机命例集）────────────────────────────────────────
  // 存「这一次问的事」而不是「这个人」：同一个人可攒很多条，每条带应验状态。
  // 只存输入 + 一句摘要，不存盘面（一份结果几十 KB，几百条就撑爆 5MB 配额）；
  // 回看拿同一组参数重排，面板的 replay 走的就是这条路。
  const CASE_KEY = 'dsh-metaphysics/cases-v1';
  const CASE_MAX = 480;
  const CASE_STATUS = ['pending', 'hit', 'miss', 'void'];
  const CASE_STATUS_LABEL = { pending: '待验', hit: '应验', miss: '未应', void: '作废' };
  const CASE_NOTE_MAX = 120;
  pp.CASE_KEY = CASE_KEY;
  pp.CASE_MAX = CASE_MAX;
  pp.CASE_STATUS = CASE_STATUS;
  pp.caseStatusLabel = (s) => CASE_STATUS_LABEL[s] || CASE_STATUS_LABEL.pending;

  /** 同样是外部输入（手改/写坏/半条）：逐字段验，坏条目整条丢，别让它排出一张不存在的盘 */
  function caseClean(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
    if (!isStr(raw.id) || !raw.id || raw.id.length > 64) return null;
    const e = raw.entry;
    if (!e || typeof e !== 'object' || Array.isArray(e)) return null;
    if (!isStr(e.kind) || PROF_KINDS.indexOf(e.kind) < 0) return null;
    // 回看至少要有一套能交给 run() 的参数：出生盘有日期，起卦类有时间或所问之事
    if (!isStr(e.date) && !isStr(e.time) && !isStr(e.question)) return null;
    const at = Number(raw.at || e.at) || 0;
    if (!at) return null;
    return {
      id: raw.id,
      at,
      status: CASE_STATUS.indexOf(raw.status) >= 0 ? raw.status : 'pending',
      note: isStr(raw.note) ? raw.note.slice(0, CASE_NOTE_MAX) : '',
      question: isStr(e.question) ? e.question.slice(0, 80) : '',
      entry: e,
    };
  }

  function caseReadRaw() {
    try {
      const raw = window.localStorage ? window.localStorage.getItem(CASE_KEY) : null;
      const list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch (e) { return []; }
  }

  function caseSave(list) {
    if (!window.localStorage) return false; // 没有存储就别报成功
    try {
      window.localStorage.setItem(CASE_KEY, JSON.stringify(list.slice(0, CASE_MAX)));
      return true;
    } catch (e) { return false; }
  }
  pp.casesSave = caseSave;

  /** 新的在前；同一毫秒内按 id 兜底，保证两次渲染顺序一致 */
  pp.casesLoad = function () {
    return caseReadRaw().map(caseClean).filter(Boolean)
      .sort((a, b) => (b.at - a.at) || (a.id < b.id ? 1 : -1));
  };

  pp.casesNewId = function () {
    const taken = {};
    caseReadRaw().forEach((x) => { if (x && x.id) taken[x.id] = 1; });
    let id = '';
    for (let i = 0; i < 8; i += 1) {
      id = 'c' + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);
      if (!taken[id]) break;
    }
    return id;
  };

  /** 一分钟内参数完全相同的只留一条（连点排盘会重复）；其余照收 */
  pp.casesAdd = function (entry, opt) {
    const o = opt || {};
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
      return { ok: false, list: pp.casesLoad() };
    }
    // 取已排好序的列表：FIFO 淘汰靠这个顺序，直接用原始数组会淘汰错那一头
    const list = pp.casesLoad();
    const at = Number(entry.at) || Date.now();
    // 一分钟内同参数才算重复。判等走共用层 pp.sameEntry：历史记录也用它，
    // 一处补了新参数另一处不会再漏；漏比的代价是两张不同的盘被吞掉一张。
    const dup = list.some((x) => x.at > at - 60000 && pp.sameEntry(x.entry, entry));
    if (dup) return { ok: true, dup: true, list: pp.casesLoad() };

    const item = caseClean({
      id: pp.casesNewId(),
      at,
      status: o.status || 'pending',
      note: o.note || '',
      entry,
    });
    if (!item) return { ok: false, list: pp.casesLoad() };
    // FIFO：超上限淘汰最旧的
    const next = [item].concat(list.filter((x) => x.id !== item.id)).slice(0, CASE_MAX);
    if (!caseSave(next)) return { ok: false, list: pp.casesLoad() };
    return { ok: true, item, list: next };
  };

  pp.casesSetStatus = function (id, status) {
    if (CASE_STATUS.indexOf(status) < 0) return pp.casesLoad();
    const list = caseReadRaw().map(caseClean).filter(Boolean)
      .map((x) => (x.id === id ? Object.assign({}, x, { status }) : x));
    if (!caseSave(list)) return pp.casesLoad();
    return list;
  };

  pp.casesRemove = function (id) {
    const list = caseReadRaw().map(caseClean).filter(Boolean).filter((x) => x.id !== id);
    if (!caseSave(list)) return pp.casesLoad();
    return list;
  };

  /** 导出 JSONL：一行一条 */
  pp.casesExport = function (list) {
    const src = Array.isArray(list) ? list : pp.casesLoad();
    return src.map((x) => JSON.stringify({
      id: x.id, at: x.at, atISO: new Date(x.at).toISOString(),
      kind: x.entry.kind, label: isStr(x.entry.label) ? x.entry.label : '',
      question: x.question, status: x.status, note: x.note, params: x.entry,
    })).join('\n');
  };

  // 脱敏导出用：日期只留月日 / 时刻整点化 / 地址直接去掉 —— 足够按盘对账，拼不回一个人
  const MASK_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;
  const MASK_TIME = /^(\d{1,2}):(\d{2})(:\d{2})?$/;

  function maskDate(v) {
    const m = isStr(v) && MASK_DATE.exec(v.trim());
    return m ? m[2] + '-' + m[3] : '';
  }

  function maskTime(v) {
    const m = isStr(v) && MASK_TIME.exec(v.trim());
    return m ? m[1] + ':00' : '';
  }

  /** 脱敏导出：去出生年份（只留月日）、时刻整点化、去出生地与备注里的自由文本；保留结果结论字段 */
  pp.casesExportMasked = function (list) {
    const src = Array.isArray(list) ? list : pp.casesLoad();
    return src.map((x) => {
      const e = x.entry || {};
      const params = {};
      Object.keys(e).forEach((k) => {
        if (k === 'address') return;                       // 出生地直接去掉
        if (k === 'date') { const v = maskDate(e[k]); if (v) params.date = v; return; }
        if (k === 'time') { const v = maskTime(e[k]); if (v) params.time = v; return; }
        if (k === 'question') { return; }                  // 所问之事常带隐私，脱敏版不带
        params[k] = e[k];
      });
      return JSON.stringify({
        id: x.id, kind: e.kind || '',
        label: isStr(e.label) ? e.label : '',
        status: x.status, note: '',
        params,
      });
    }).join('\n');
  };

  /** 把旧的「最近排过」并进来（幂等：迁过的 id 带 h- 前缀） */
  pp.casesMigrate = function (histList) {
    const src = Array.isArray(histList) ? histList : [];
    if (!src.length) return { added: 0, list: pp.casesLoad() };
    const list = caseReadRaw().map(caseClean).filter(Boolean);
    const seen = {};
    list.forEach((x) => { seen[x.id] = 1; });
    let added = 0;
    for (let i = 0; i < src.length; i += 1) {
      const h = src[i];
      if (!h || typeof h !== 'object' || !isStr(h.kind)) continue;
      const at = Number(h.at) || 0;
      const id = `h-${at || '0'}-${i}-${h.kind}`;
      if (seen[id]) continue;
      const item = caseClean({ id, at: at || Date.now(), status: 'pending', entry: h });
      if (!item) continue;
      seen[id] = 1;
      list.push(item);
      added += 1;
    }
    if (added) caseSave(list.sort((a, b) => b.at - a.at));
    return { added, list: pp.casesLoad() };
  };

  const PROF_GENDER = { male: '♂', female: '♀' };

  /**
   * 档案列表的 HTML。交互全靠 data-mp-prof + data-id 事件委托，
   * 所以面板（React 容器）与单页（原生 DOM）用同一份标记就能接上。
   * opts: { editingId, armedDel, bar }
   *   bar：档案条（称呼输入 + 存入）。必须走这个参数塞进 section 里，不能由调用方拼在外面——
   *   配色变量挂在 .mp-prof 上，拼在外面就等于拿不到 --red/--on-accent，深色下按钮糊成一片。
   */
  pp.profilesHTML = function (list, opts) {
    const o = opts || {};
    const rows = (Array.isArray(list) ? list : []).map((raw) => {
      const p = profClean(raw);
      if (!p) return '';
      const birth = [p.date, p.hourUnknown ? '时辰未知' : p.time, p.address].filter(Boolean).join(' ');
      const editing = o.editingId && p.id === o.editingId;
      const armed = o.armedDel && p.id === o.armedDel;
      return `<div class="mp-prof-card${p.pinned ? ' pinned' : ''}${editing ? ' editing' : ''}" data-id="${esc(p.id)}">
        <button type="button" class="mp-prof-use" data-mp-prof="use" data-id="${esc(p.id)}"
          title="${esc(`用「${p.label || p.kind}」的出生信息直接排盘`)}">
          <span class="mp-prof-nm">${esc(p.label || '未命名')}${p.gender ? `<i class="sx">${PROF_GENDER[p.gender] || ''}</i>` : ''}</span>
          <span class="mp-prof-sys">${esc(pp.profKindLabel ? pp.profKindLabel(p.kind) : p.kind)}</span>
          <span class="mp-prof-bd">${esc(birth)}</span>
          <span class="mp-prof-at">${esc(profAgo(p.lastUsedAt || p.createdAt))}${p.uses ? ` · ${p.uses} 次` : ''}${p.pinned ? ' · 置顶' : ''}</span>
        </button>
        <span class="mp-prof-ops">
          <button type="button" data-mp-prof="pin" data-id="${esc(p.id)}" class="${p.pinned ? 'on' : ''}"
            aria-pressed="${p.pinned ? 'true' : 'false'}" title="置顶这张档案">${p.pinned ? '已置顶' : '置顶'}</button>
          <button type="button" data-mp-prof="edit" data-id="${esc(p.id)}" title="把这张档案读回输入框，改完再存">改名</button>
          <button type="button" data-mp-prof="del" data-id="${esc(p.id)}" class="${armed ? 'on' : ''}"
            title="${armed ? '再点一次就从本机删除这张档案' : '从本机删除这张档案（点两次确认）'}">${armed ? '确认删除' : '删除'}</button>
        </span>
      </div>`;
    }).join('');
    const body = rows
      ? `<div class="mp-prof-list">${rows}</div>`
      : `<p class="mp-prof-empty">还没有存过命盘。填好出生信息，给这张盘起个称呼，点「存为我的命盘」——下次进来一点就出盘，不必重报。</p>`;
    return `<section class="mp-prof" aria-label="我的命盘">
      <div class="mp-prof-h"><b>我的命盘</b><span class="mp-prof-sub">只存本机 · 不上传${list && list.length ? ` · ${list.length}/${PROF_MAX}` : ''}</span></div>
      ${body}
      ${o.bar || ''}
    </section>`;
  };

  /**
   * 档案条（称呼输入 + 存 / 取消）。单页用这份；面板那份是 React 容器，
   * 把输入框塞进 innerHTML 会每敲一个字整块重绘、光标被踢走，
   * 所以面板自己渲染同样这几个控件。
   */
  pp.profilesBarHTML = function (opts) {
    const o = opts || {};
    return `<div class="mp-prof-bar">
        <input class="mp-prof-name" type="text" maxlength="${PROF_LABEL_MAX}" placeholder="称呼，如「我」「妈妈」" aria-label="档案称呼" value="${esc(o.name || '')}">
        <button type="button" data-mp-prof="put"${o.canAdd === false ? ' disabled' : ''}>${esc(o.editingId ? '更新这张档案' : '存为我的命盘')}</button>
        ${o.editingId ? '<button type="button" class="ghost" data-mp-prof="cancel">取消改名</button>' : ''}
        <span class="mp-prof-tip">${esc(o.tip || (o.editingId ? '改完出生信息或称呼，点「更新这张档案」覆盖原档。' : '存的是出生时间与出生地这些输入，不是结果。'))}</span>
      </div>`;
  };

  /**
   * 事件委托：容器上点一次，返回 {action, id} 或 null。
   * 两边（React / 原生）都靠它，避免各写一份 closest 判断。
   */
  pp.profEvent = function (target) {
    let el = target && target.closest ? target.closest('[data-mp-prof]') : null;
    if (!el) return null;
    const action = el.getAttribute('data-mp-prof');
    if (el.tagName === 'BUTTON' && el.disabled) return null;
    return { action, id: el.getAttribute('data-id') || '', name: el };
  };

  /** 从当前输入拼一条档案（称呼取自档案输入框，缺省用体系名） */
  // 「时辰未知」只有八字与人生K线成立（紫微没有时支整盘不成立），勾选状态在体系之间
  // 是会残留的，所以在这里按体系收口，免得存出一张「紫微 · 时辰未知」的矛盾档案。
  const PROF_HU = ['bazi', 'trend'];
  // 这些体系没有时刻就排不出「这张盘」（出生类与起卦类）；其余只需日期或不需时间
  const PROF_NEEDS_TIME = ['bazi', 'ziwei', 'liuyao', 'meihua', 'daliuren', 'qimen', 'hepan',
    'chenggu', 'trend', 'fengshui', 'name', 'xiaoliuren'];
  /**
   * 这张档案能不能直接排：手改存储 / 旧版本可能留下「有日期没时刻」的卡。
   * 直接排会拿当前表单里的时刻顶上，等于排成另一个人，所以两处接线都先问这一句。
   */
  pp.profUsable = function (p) {
    if (!p || typeof p !== 'object') return false;
    if (p.hourUnknown === true || p.time) return true;
    return PROF_NEEDS_TIME.indexOf(String(p.kind || '')) < 0;
  };
  pp.profFromForm = function (form, label, id) {
    const src = form || {};
    const hu = src.hourUnknown === true && PROF_HU.indexOf(String(src.kind || '')) >= 0;
    // 没时刻就排不出「这张盘」：存下去只会变成一张点开时静默沿用上一次时刻的卡。
    // 时辰未知是显式选择，不算缺时刻。
    if (!hu && !/^([01]?\d|2[0-3]):[0-5]\d$/.test(String(src.time || '').trim())) return null;
    return profClean(Object.assign({
      id: id || pp.profilesNewId(),
      kind: String(src.kind || ''),
      label: String(label || '').trim().slice(0, PROF_LABEL_MAX) || (pp.profKindLabel ? pp.profKindLabel(src.kind) : String(src.kind || '')),
      date: String(src.date || ''),
      time: String(src.time || ''),
      hourUnknown: hu,
      gender: String(src.gender || ''),
      address: String(src.address || ''),
      // 两个开关也换一张盘：不随档案存，载入时就会跟着表单此刻的勾选排
      trueSolar: src.trueSolar !== false,
      lateZi: src.lateZi !== false,
      pinned: false,
      createdAt: Date.now(),
      lastUsedAt: 0,
      uses: 0,
    }));
  };

  /**
   * 推导链：入口卡 + 右侧抽屉。数据来自 Engine.compute({ trace: true }) 的 r.trace。
   * 每层只读展示 {field, rule, inputs, result, source}，不重算、不改盘。
   */
  pp.traceHTML = function (trace, system, markdown) {
    if (!Array.isArray(trace) || !trace.length) return '';
    const sys = ({ liuyao: '六爻', bazi: '八字', ziwei: '紫微', qimen: '奇门', daliuren: '大六壬' })[system] || '命盘';
    const flow = trace.map((t) => t && t.field).filter(Boolean).join(' → ');
    const md = typeof markdown === 'string' ? markdown : '';
    const clip = (v, n) => {
      const s = String(v == null ? '' : v);
      return s.length > n ? `${s.slice(0, n)}…` : s;
    };
    const steps = trace.map((t, i) => {
      const inputs = Array.isArray(t.inputs) ? t.inputs : [];
      return `<details class="mp-trace-step"${i === 0 ? ' open' : ''}>
        <summary><span class="mp-trace-no">${i + 1}</span><span class="mp-trace-field">${esc(t.field)}</span><span class="mp-trace-res">${esc(clip(t.result, 44))}</span></summary>
        <div class="mp-trace-detail">
          <div class="mp-trace-rule"><b>规则</b>${esc(t.rule)}</div>
          ${inputs.length ? `<dl class="mp-trace-inputs">${inputs.map((x) => `<dt>${esc(x.label)}</dt><dd>${esc(x.value)}</dd>`).join('')}</dl>` : ''}
          <div class="mp-trace-result"><b>结果</b>${esc(t.result)}</div>
          ${t.source ? `<div class="mp-trace-src"><b>出处</b>${esc(t.source)}</div>` : ''}
        </div>
      </details>`;
    }).join('');
    return `<button type="button" class="mp-trace-card" data-trace-open aria-haspopup="dialog" aria-controls="mp-trace-layer">
        <span class="mp-trace-title">推导链</span><span class="mp-trace-flow">${esc(flow)}</span><span class="mp-trace-count">${trace.length} 层 · 查看</span>
      </button>
      <div class="mp-trace-layer" id="mp-trace-layer" data-trace-layer aria-hidden="true">
        <div class="mp-trace-back" data-trace-close></div>
        <aside class="mp-trace-drawer" role="dialog" aria-modal="true" aria-labelledby="mp-trace-title">
          <div class="mp-trace-head">
            <div><b id="mp-trace-title">推导链 · ${esc(sys)}</b><span>${trace.length} 层 · 每层给出规则、输入、结果与出处；只读，不重算</span></div>
            ${md ? '<button type="button" class="mp-trace-copy" data-trace-copy aria-label="复制整条推导链的 Markdown">复制 Markdown</button>' : ''}
            <button type="button" class="mp-trace-close" data-trace-close aria-label="关闭推导链">✕</button>
          </div>
          <div class="mp-trace-body">${steps}</div>
          ${md ? `<textarea class="mp-trace-md" data-trace-md readonly hidden>${esc(md)}</textarea>` : ''}
        </aside>
      </div>`;
  };

  /**
   * 黄历卡片：日期/农历 + 干支值日 + 宜忌 + 四格（二十八宿/胎神/纳音/冲煞）
   * + 吉神方位 + 时辰吉凶 + 吉配生肖 + 每日一卦。数据全由引擎给，渲染只做排版。
   */
  pp.almanacHTML = function (r) {
    if (!r || !r.meta) return pp.quickHTML(r);
    const g = r.ganzhi || {};
    const god = r.dayGod || null;
    const chips = (list, cls) => (list || []).map((x) => `<span class="mp-al-chip${cls ? ` ${cls}` : ''}">${esc(x)}</span>`).join('');
    const cell = (k, v) => (v ? `<div class="mp-al-cell"><em>${esc(k)}</em><b>${esc(v)}</b></div>` : '');
    const xiu = r.xiu ? `${r.xiu.name}宿（${r.xiu.luck}·${r.xiu.zheng}·${r.xiu.animal}）` : '';
    const nayin = r.nayin && r.nayin.day ? r.nayin.day.name : '';
    const chong = r.chong ? `${r.chong.text}${r.chong.sha ? ` ${r.chong.sha}` : ''}` : '';
    // 当下时辰：只在「这张卡就是今天」时标。面板允许读本机时钟（引擎不许），
    // 日期与 meta.date 逐字比对，时支按 23–1 点为子、两小时一格推。
    const nowD = new Date();
    const todayStr = `${nowD.getFullYear()}-${String(nowD.getMonth() + 1).padStart(2, '0')}-${String(nowD.getDate()).padStart(2, '0')}`;
    const nowZhi = r.meta.date === todayStr ? BR[Math.floor(((nowD.getHours() + 1) % 24) / 2)] : null;
    const hours = (r.hours || []).map((h) => `<span class="mp-al-hour ${h.luck === '吉' ? 'good' : 'bad'}${h.zhi === nowZhi ? ' now' : ''}"${h.advice ? ` title="${esc(h.advice)}"` : ''}>`
      + `<i>${esc(h.zhi)}</i><em>${esc((h.ganZhi || '').slice(0, 1))}</em><b>${esc(h.shen || '')}</b>`
      + `<u>${esc(h.luck || '')}</u></span>`).join('');
    // 时家值神行动倾向：黄道时辰给「利…」、黑道给「宜避…」，纯参考不作定论。
    // 只在有时辰倾向数据时拼一行，缺失（老版本数据）就跳过，渲染不吃字段。
    const adv = (r.hours || []).filter((h) => h.advice)
      .map((h) => `${esc(h.zhi)}时·${esc(h.advice)}`).join('　');
    const advRow = adv ? `<div class="mp-al-row mp-al-adv"><em>时辰倾向</em><span class="mp-al-adv-txt">${adv}</span></div>` : '';
    // 吉时摘要：从十二时辰里挑出吉的，先说「哪几个能用、一共几个」，细节再看时间带
    const goodHours = (r.hours || []).filter((h) => h.luck === '吉');
    const goodRow = goodHours.length
      ? `<div class="mp-al-goodh">今日吉时 <b>${goodHours.map((h) => `${esc(h.zhi)}时`).join('、')}</b><span>共 ${goodHours.length} 个${goodHours[0] && goodHours[0].shen ? ` · 首推${esc(goodHours[0].zhi)}时（${esc(goodHours[0].shen)}）` : ''}</span></div>`
      : '';
    const pos = r.positions || {};
    const posRow = (k, v) => (v ? `<span class="mp-al-chip">${esc(k)}·${esc(typeof v === 'string' ? v : v.dir || '')}</span>` : '');
    const lucky = r.lucky || {};
    const godBadge = god ? `<span class="mp-al-badge ${god.luck === '吉' ? 'good' : 'bad'}">${esc(god.name)}·${esc(god.type)}·${esc(god.luck)}</span>` : '';
    // 当月月历（monthGrid 可选）：面板端只是把引擎算好的概览格子摆出来。
    // 每格 = 日号 + 农历，法定休（红）/ 调休班（紫）/ 节气（青徽）/ 民俗节日（名称）/
    // 周末（灰）；hover 出该格更细的安排与习俗。无 monthGrid（老数据/未请求）就整段跳过。
    let monthHTML = '';
    if (Array.isArray(r.monthGrid) && r.monthGrid.length) {
      const mkCell = (d) => {
        const h = d.holiday || null;
        const isWeekend = d.weekday === '日' || d.weekday === '六';
        const cls = ['mp-al-mcell'];
        if (d.date === r.meta.date) cls.push('today');
        if (h) cls.push(h.status === '休' ? 'rest' : 'work');
        else if (isWeekend) cls.push('weekend');
        if (d.term) cls.push('term');
        const tags = [];
        if (d.term) tags.push(`<i class="term">${esc(d.term.name)}</i>`);
        if (h) tags.push(`<i class="${h.status === '休' ? 'rest' : 'work'}">${h.status}·${esc(h.label)}</i>`);
        if (d.festivals && d.festivals.length) tags.push(`<i class="fest">${esc(d.festivals.map((f) => f.name).join('、'))}</i>`);
        const title = [
          `${d.date}　星期${d.weekday}`,
          `农历${d.lunarText}`,
          `建除 ${d.zhiXing}日${d.god && d.god.name ? ` · 值神${d.god.name}（${d.god.luck}）` : ''}`,
          h ? (h.status === '休' ? `休：${h.label}（第${h.dayIndex}/${h.totalDays}天）` : `班：${h.label}调休`) : '',
          d.festivals && d.festivals.length ? `习俗：${d.festivals.map((f) => f.custom).join('；')}` : '',
          d.term ? `节气：${d.term.name}` : '',
        ].filter(Boolean).join('\n');
        const jd = d.date.slice(8);
        const godDot = d.god && d.god.luck ? `<u class="god-dot ${d.god.luck === '吉' ? 'g' : 'b'}" title="值神 ${esc(d.god.name)}·${esc(d.god.type)}"></u>` : '';
        return `<div class="${cls.join(' ')}" title="${esc(title)}" data-alm-date="${esc(d.date)}" role="button" tabindex="0" aria-label="查看 ${esc(d.date)} 黄历"><b>${godDot}${esc(Number(jd))}</b><span>${esc(d.lunarText.slice(2))}</span>${tags.length ? `<em>${tags.join('')}</em>` : ''}</div>`;
      };
      monthHTML = `<div class="mp-al-month"><div class="mp-al-month-head">${esc(r.meta.date.slice(0, 7))}　月历</div><div class="mp-al-month-grid">${r.monthGrid.map(mkCell).join('')}</div><div class="mp-al-month-legend"><i class="g"></i>黄道吉<i class="b"></i>黑道凶　·　点任意一天看当天</div></div>`;
    }
    return `<section class="mp-al" aria-label="黄历">
      <div class="mp-al-h"><b>${esc(r.meta.date || '')}</b><i>${esc(r.meta.weekday || '')}　${esc((r.lunar || {}).text || '')}</i></div>
      ${monthHTML}
      <div class="mp-al-gz">${esc(g.year || '')}年　${esc(g.month || '')}月　${esc(g.day || '')}日　属${esc(g.shengXiao || '')}　建除 ${esc(r.zhiXing || '')}日　${godBadge}</div>
      <div class="mp-al-yiji">
        <div class="mp-al-col"><em>宜</em><div class="mp-al-chips">${chips(r.yi)}</div></div>
        <div class="mp-al-col"><em>忌</em><div class="mp-al-chips">${chips(r.ji)}</div></div>
      </div>
      <div class="mp-al-grid">${cell('二十八宿', xiu)}${cell('日柱纳音', nayin)}${cell('胎神', r.taiShen)}${cell('冲煞', chong)}</div>
      <div class="mp-al-row"><em>吉神方位</em><div class="mp-al-chips">${posRow('喜神', pos.xiShen)}${posRow('财神', pos.caiShen)}${posRow('福神', pos.fuShen)}${posRow('阳贵', pos.yangGui)}${posRow('阴贵', pos.yinGui)}</div></div>
      <div class="mp-al-row"><em>时刻吉凶</em><div class="mp-al-hours">${hours}</div></div>
      ${goodRow}
      ${advRow}
      <div class="mp-al-row"><em>吉配生肖</em><div class="mp-al-chips">${lucky.liuhe ? `<span class="mp-al-chip">六合·${esc(lucky.liuhe)}</span>` : ''}${chips(lucky.sanhe || [])}</div></div>
      ${r.dailyHexagram ? `<div class="mp-al-hex">每日一卦：<b>${esc(r.dailyHexagram.name)}</b>　${esc(r.dailyHexagram.meaning || '')}</div>` : ''}
      <div class="mp-al-note">${esc((r.meta && r.meta.scope) || '')}</div>
    </section>`;
  };

  /**
   * 速查类（择日/称骨/小六壬/星座/人生K线/风水/起名/公农历）的通用渲染：
   * 这些体系给的是确定性结果，不做命盘式解读，直接把引擎摘要按等宽文本呈现。
   */
  /**
   * 十六型人格：四维净分条 + 类型倾向 + 优势/留意 + 认知功能栈 + 工作/关系/学习。
   * 未答题时（引擎回问卷）改渲染题目清单，供照着逐题打分。
   */
  // 中医体质：九条转化分横条 + 判定线 40 + 调养方向。
  // 分数是数值，直接插；文字一律走 esc（check-html-sinks 按「调用了 esc」核对）。
  // 太乙神数：九宫地盘 + 太乙/文昌落点 + 八门 + 五元六纪。
  // 地盘按「南上北下」排：巽离坤 / 震中兑 / 艮坎乾。中五宫太乙不入，只作方位补全。
  // 太乙、八门、文昌、计神、始击、主客算与四将都是算实的；定目、三基五福十精、击格不在盘上出现。

  // 盘面下一句人话 + 怎么读；太乙自带白话层，返回空避重复。
  const PC = ' liuyao tarot meihua daliuren qimen xiaoliuren ';
  const PD = ' almanac zeri convert star wuyunliuqi ';
  const SAY = {
    cast: '先看卦名或牌名——事情此刻的样子；再看动爻、正逆位，变化在那里。',
    person: '先找「你」那一格（日主、命宫或主质）；再看被强调的字或星。',
    day: '先看今天值什么，再看宜忌那几栏。',
  };
  pp.plainHTML = function (r) {
    // 太乙自带白话层；福签卡本身就把寓意与建议摊开了，再插一句「先看哪里」是重复
    if (!r || r.system === 'taiyi' || r.system === 'qian' || r.system === 'guanyin') return '';
    const lead = (r.brief && r.brief.lead) || '';
    if (!lead) return '';
    const s = ' ' + String(r.system || '') + ' ';
    const say = PC.indexOf(s) >= 0 ? SAY.cast : PD.indexOf(s) >= 0 ? SAY.day : SAY.person;
    return '<div class="mp-pl"><p class="mp-pl-lead">' + esc(lead) + '</p><p class="mp-pl-how">' + esc(say) + '</p></div>';
  };

  pp.taiyiHTML = function (r) {
    if (!r || !r.taiyi || !r.meta) return '';
    const t = r.taiyi;
    const wc = r.wenchang || {};
    const sj = r.shiji || {};
    const js = r.jishen || {};
    const su = r.suan || {};
    const jj = r.jiang || {};
    const gj = r.geju || {};
    const grid = [[9, '巽'], [2, '离'], [7, '坤'], [4, '震'], [5, '中'], [6, '兑'], [3, '艮'], [8, '坎'], [1, '乾']];
    const cells = grid.map((c) => {
      const num = c[0];
      const nm = c[1];
      const on = t.palace === num;
      const w = wc.num === num;
      const sjOn = sj.palace === num;
      const marks = (on ? '<i class="mp-ty-mark">太乙</i>' : '') + (sjOn ? '<i class="mp-ty-mark s">始击</i>' : '') + (w ? '<i class="mp-ty-mark w">文昌</i>' : '');
      return `<div class="mp-ty-cell${on ? ' on' : ''}${nm === '中' ? ' mid' : ''}"><b>${esc(nm)}</b><em>${num}</em>${marks}</div>`;
    }).join('');
    const nc = (r.scope && r.scope.notCovered) || [];
    const mo = r.month || {};
    const da = r.day || {};
    const ho = r.hour || {};
    const monthN = (mo.taiyi && mo.taiyi.palaceName) || '';
    const monthU = String((mo.taiyi && mo.taiyi.unitInPalace) || '');
    const monthMu = mo.mu ? mo.mu.pos + '（' + mo.mu.god + '）' : '';
    const monthJs = (mo.jishen && mo.jishen.branch) || '';
    const dayN = (da.taiyi && da.taiyi.palaceName) || '';
    const dayU = String((da.taiyi && da.taiyi.unitInPalace) || '');
    const dayMu = da.mu ? da.mu.pos + '（' + da.mu.god + '）' : '';
    const dayJs = (da.jishen && da.jishen.branch) || '';
    const hourN = (ho.taiyi && ho.taiyi.palaceName) || '';
    const hourU = String((ho.taiyi && ho.taiyi.unitInPalace) || '');
    const hourJs = (ho.jishen && ho.jishen.branch) || '';
    const jx = r.jixiong || {};
    const vd = r.verdict || {};
    const vdGrade = vd.grade || jx.grade || 'xiong';
    const vdLabel = vd.label || jx.label || '凶';
    const sjj = r.shenjiang || {};
    const sjLine = sjj.rows
      ? `${sjj.stem}日、${sjj.day ? '昼贵' : '夜贵'}起${sjj.startBranch}${sjj.dir > 0 ? '顺' : '逆'}行；吉神下：${(sjj.goods || []).join('、') || '无'}；凶神下：${(sjj.bads || []).join('、') || '无'}`
      : '未排';
    const jxGrade = jx.grade || 'xiong';
    const jxLabel = jx.label || '凶';
    const gateName = (r.gate && r.gate.gate) || '';
    // 八种格局翻成日常话，一个词只翻一次
    const SAY = {
      掩: '客方的目和太乙挤在同一格',
      击: '始击挨在太乙左右',
      格: '太乙和始击隔一格正面对上',
      对: '文昌从对面顶过来',
      提: '客大将和文昌挤在一格',
      迫: '有将贴得太近，就在太乙前后一格',
      囚: '有将被关在太乙那一格里',
      关: '主客两边的人撞在一处',
    };
    const hits = (gj.list || []).map((x) => {
      const k = String(x).charAt(0);
      return SAY[k] ? k + '——' + SAY[k] : String(x);
    });
    const lead = jxGrade === 'xiong'
      ? `太乙站在${t.palaceName}宫（${t.dir}），值${gateName}门，判凶：主客两边有几样撞到了一起。`
      : jxGrade === 'daji'
        ? `太乙站在${t.palaceName}宫（${t.dir}），值${gateName}门，判大吉：位置和数都顺，门也在吉道上。`
        : jxGrade === 'buhe'
          ? `太乙站在${t.palaceName}宫（${t.dir}），值${gateName}门，判不和：位置不冲突，但数上不合。`
          : `太乙站在${t.palaceName}宫（${t.dir}），值${gateName}门，判吉：位置不冲突。`;
    return `<section class="mp-ty" aria-label="太乙神数">
      <div class="mp-ty-h">
        <span class="mp-ty-y">${esc(String(r.meta.year))} 年</span>
        <span class="mp-ty-j">${esc(r.meta.dunText || '')}${esc(String(r.meta.ju))}局</span>
        <span class="mp-ty-m">太乙临 ${esc(t.palaceName || '')} 宫</span>
        <span class="mp-ty-m">${esc(gateName)}</span>
      </div>
      <div class="mp-ty-g">${cells}</div>
      <div class="mp-ty-plain">
        <p class="mp-ty-lead">${esc(lead)}</p>
        <p>先看太乙落在哪一格——那是「主」这一年的位置，整张盘围着它转。</p>
        <p>${esc(gateName)}门一值三十年，管的是这三十年的大环境，不是今年单一年的事。</p>
        <p>判${esc(jxLabel)}，是因为${esc(hits.length ? hits.join('；') : '八种位置关系一个都没犯')}。</p>
        <p class="mp-ty-close">这一层只摆位置和数，不回答事情成不成；想看每一步怎么来的，展开下面的细目。</p>
      </div>
      <details class="mp-ty-det">
        <summary>细目（想核对推导再展开）</summary>
        <div class="mp-ty-sec"><em>太乙</em>第 ${esc(String(t.palace || ''))} 宫（${esc(t.dir || '')}），三年里的第 ${esc(String(t.yearInPalace || ''))} 年，${esc(t.li || '')}</div>
        <div class="mp-ty-sec"><em>八门</em>${esc(gateName)}　八门三十年一转，1954 年从休门起</div>
        <div class="mp-ty-sec"><em>文昌</em>${esc(wc.pos || '')}（${esc(wc.god || '')}，${esc(wc.palaceName || '')}宫）　十八年一周</div>
        <div class="mp-ty-sec"><em>定目</em>${esc((r.dingmu && r.dingmu.pos) || '')}（${esc((r.dingmu && r.dingmu.god) || '')}）　<em>三基</em>君${esc((r.sanji && r.sanji.jun) || '')} 臣${esc((r.sanji && r.sanji.chen) || '')} 民${esc((r.sanji && r.sanji.min) || '')}</div>
        <div class="mp-ty-sec"><em>五福</em>${esc((r.wufu && r.wufu.palaceName) || '')}宫　<em>大游</em>${esc((r.dayou && r.dayou.palaceName) || '')}宫　<em>十精</em>天乙${esc((r.shijing && r.shijing.tianyi) || '')} 地乙${esc((r.shijing && r.shijing.diyi) || '')} 直符${esc((r.shijing && r.shijing.zhifu) || '')}</div>
        <div class="mp-ty-sec"><em>数和</em>主算 ${esc((r.heshu && r.heshu.zhu && r.heshu.zhu.text) || '')}　客算 ${esc((r.heshu && r.heshu.ke && r.heshu.ke.text) || '')}</div>
        <div class="mp-ty-sec"><em>月计</em>太乙在 ${esc(monthN)} 宫（第 ${esc(monthU)} 月）　天目 ${esc(monthMu)}　计神 ${esc(monthJs)}</div>
        <div class="mp-ty-sec"><em>日计</em>太乙在 ${esc(dayN)} 宫（第 ${esc(dayU)} 日）　天目 ${esc(dayMu)}　计神 ${esc(dayJs)}</div>
        <div class="mp-ty-sec"><em>时计</em>太乙在 ${esc(hourN)} 宫（第 ${esc(hourU)} 时）　计神 ${esc(hourJs)}</div>
        <div class="mp-ty-sec"><em>吉凶</em><b class="mp-ty-jx ${esc(vdGrade)}">${esc(vdLabel)}</b> ${esc((r.jixiong && r.jixiong.text) || '')}</div>
        <div class="mp-ty-sec"><em>神将</em>${esc(sjLine)}</div>
        <div class="mp-ty-sec"><em>计神</em>${esc(js.branch || '')}（${esc(js.god || '')}）　<em>始击</em>${esc(sj.pos || '')}（${esc(sj.god || '')}，${esc(sj.palaceName || '')}宫）</div>
        <div class="mp-ty-sec"><em>主算</em>${esc(String(su.zhu || ''))}　主大将${esc(jj.zhuDaName || '')}宫　主参将${esc(jj.zhuCanName || '')}宫</div>
        <div class="mp-ty-sec"><em>客算</em>${esc(String(su.ke || ''))}　客大将${esc(jj.keDaName || '')}宫　客参将${esc(jj.keCanName || '')}宫</div>
        <div class="mp-ty-sec"><em>格局</em>${gj.list && gj.list.length ? esc(gj.list.join('；')) : '四将不相犯，没有掩、迫、囚、格、关'}</div>
        <div class="mp-ty-sec"><em>积年</em>${esc(String(r.meta.jinian || ''))}　残年 ${esc(String(r.meta.rest360 || ''))}　${esc(r.year ? r.year.jiName : '')}${esc(r.year ? String(r.year.jiYear) : '')}年　${esc(r.year ? r.year.yuanName : '')}第 ${esc(r.year ? String(r.year.yuanYear) : '')} 年</div>
        <div class="mp-ty-note">算到太乙、八门、文昌、计神、始击、主客算与四将、五种格局；${esc(nc.join('、'))}未收录，盘上不显示。将落中五时只标数不加宫名。</div>
      </details>
    </section>`;
  };

  pp.wuyunliuqiHTML = function (r) {
    if (!r || !r.zhongyun || !r.year) return '';
    const z = r.zhongyun;
    const cur = r.current || {};
    const sp = [];
    if (r.special && r.special.taiYi) sp.push('太乙天符');
    if (r.special && r.special.tianFu && !r.special.taiYi) sp.push('天符');
    if (r.special && r.special.suiHui && !r.special.taiYi) sp.push('岁会');
    if (r.special && r.special.tongTianFu) sp.push('同天符');
    if (r.special && r.special.tongSuiHui) sp.push('同岁会');
    const rows = (list, isQi) => (list || []).map((s) => {
      const nm = isQi ? s.qi : s.name;
      const on = isQi ? !!(cur.keQi && cur.keQi.qi === s.qi) : !!(cur.keYun && cur.keYun.name === s.name);
      const tag = isQi ? (s.sitian ? '司天' : s.zaiquan ? '在泉' : '') : (s.taiShao || '');
      return `<div class="mp-wl-step${on ? ' on' : ''}"><span class="mp-wl-no">${s.no}</span><span>${esc(nm || '')}</span><span class="mp-wl-tg">${esc(tag)}</span><span class="mp-wl-tm">${esc(s.startTime || '')}—${esc(s.endTime || '')}</span></div>`;
    }).join('');
    const tags = sp.map((x) => `<span class="mp-wl-tag on">${esc(x)}</span>`).join('');
    return `<section class="mp-wl" aria-label="五运六气">
      <div class="mp-wl-h">
        <span class="mp-wl-y">${esc(r.year.ganzhi)}</span>
        <span class="mp-wl-z">${esc(z.name)}</span>
        <span class="mp-wl-m">${esc(r.year.startTime || '')} — ${esc(r.year.endTime || '')}</span>
      </div>
      ${tags ? `<div class="mp-wl-sec"><em>格局</em>${tags}</div>` : ''}
      <div class="mp-wl-sec"><em>司天在泉</em>${esc(r.sitian.qi)}司天　${esc(r.zaiquan.qi)}在泉</div>
      <div class="mp-wl-sec"><em>此刻</em>${esc(cur.text || '')}</div>
      <div class="mp-wl-sec"><em>客运五步</em></div>
      <div class="mp-wl-steps">${rows(r.keYun, false)}</div>
      <div class="mp-wl-sec"><em>客气六步</em></div>
      <div class="mp-wl-steps">${rows(r.keQi, true)}</div>
      <div class="mp-wl-note">${esc(r.scope ? r.scope.note : '')}</div>
    </section>`;
  };

  pp.constitutionHTML = function (r) {
    if (!r) return '';
    if (r.paper && Array.isArray(r.questions)) {
      const items = r.questions.map((q) => `<li><span class="mp-cs-no">${q.no}</span><span class="mp-cs-t">${esc(q.text)}</span><em>${esc(q.name)}</em></li>`).join('');
      return `<section class="mp-cs-paper" aria-label="中医体质问卷">
        <div class="mp-cs-h"><span><b>中医体质问卷</b><i>${r.scaleCount} 种体质 × ${r.itemsPerScale} 题 · 1 没有 / 5 总是</i></span>
        <span class="mp-cs-count">填完分数再看结果</span></div>
        <ol>${items}</ol>
        <div class="mp-cs-note">${esc(r.note || '')}</div>
      </section>`;
    }
    const p = r.primary || {};
    const rows = (r.scales || []).map((s) => {
      const v = Math.max(0, Math.min(100, s.converted || 0));
      const on = s.level && s.level !== '否';
      const main = p.key === s.key;
      return `<div class="mp-cs-row${main ? ' main' : ''}">
        <span class="mp-cs-n">${esc(s.name)}</span>
        <span class="mp-cs-track"><i class="${on ? 'on' : ''}" style="width:${v}%"></i><b class="mp-cs-tick" style="left:40%"></b></span>
        <span class="mp-cs-v">${v}</span>
        <span class="mp-cs-l">${esc(s.level || '')}</span>
      </div>`;
    }).join('');
    const care = (r.care || []).map((c) => `<li>${esc(c)}</li>`).join('');
    return `<section class="mp-cs" aria-label="中医体质结果">
      <div class="mp-cs-h">
        <span class="mp-cs-main">${esc(p.name || '—')}</span>
        <span class="mp-cs-meta"><b>${esc(p.oneLine || '')}</b><i>${r.secondary ? `兼夹 ${esc(r.secondary.name)}（${Math.round(r.secondary.converted)}）` : '无兼夹'}${r.flat ? ' · 区分度不足' : ''}</i></span>
        <span class="mp-cs-count">已答 ${r.meta ? r.meta.answered : 0}/${r.meta ? r.meta.total : 0} 题</span>
      </div>
      <div class="mp-cs-bars">${rows}</div>
      <div class="mp-cs-sec"><em>这体质</em>${esc(p.trait || '')}</div>
      <div class="mp-cs-sec"><em>倾向</em>${esc(p.tendency || '')}</div>
      <div class="mp-cs-care"><b>调养方向</b><ul>${care}</ul></div>
      <div class="mp-cs-note">${esc(r.note || '')}</div>
    </section>`;
  };

  pp.mbtiHTML = function (r) {
    if (!r) return '';
    if (r.needAnswers && Array.isArray(r.questions)) {
      const items = r.questions.map((q) => `<li>${esc(q.text)}</li>`).join('');
      return `<section class="mp-mb-paper" aria-label="十六型人格问卷">
        <div class="mp-mb-h">
          <span class="mp-mb-meta"><b>十六型人格问卷</b><i>${r.total} 题 · 每题 1 完全不像 / 5 很像我</i></span>
          <span class="mp-mb-count">填完分数再看结果</span>
        </div>
        <ol>${items}</ol>
        <div class="mp-mb-note">${esc(r.note || '')}</div>
      </section>`;
    }
    const dims = (r.dims || []).map((d) => {
      const pct = Math.round((d.pct || 0) * 100);
      const leftOn = d.picked === d.left;
      const width = Math.max(2, pct);
      const say = leftOn ? d.leftSay : d.rightSay;
      return `<div class="mp-mb-dim">
        <div class="mp-mb-dh"><b class="${leftOn ? 'on' : ''}">${esc(d.left)}</b><em>${esc(d.name)}</em><b class="${leftOn ? '' : 'on'}">${esc(d.right)}</b></div>
        <div class="mp-mb-bar ${leftOn ? 'l' : 'r'}"><em style="width:${width}%"></em></div>
        <div class="mp-mb-df">取 ${esc(d.picked)} · ${esc(d.strength)} ${pct}%</div>
        <div class="mp-mb-ds">${esc(say)}</div>
      </div>`;
    }).join('');
    const p = r.profile || {};
    const stack = (p.stack || []).map((f, i) => `<span class="${i === 0 ? 'lead' : ''}"><b>${esc(f.code)}</b>${esc(f.say)}</span>`).join('');
    return `<section class="mp-mb" aria-label="十六型人格结果">
      <div class="mp-mb-h">
        <span class="mp-mb-code">${esc(r.type || '')}</span>
        <span class="mp-mb-meta"><b>${esc(p.title || '')}</b><i>${esc(p.keywords || '')}</i></span>
        <span class="mp-mb-count">已答 ${r.answered || 0}/${r.total || 0} 题</span>
      </div>
      <div class="mp-mb-body">
        <div class="mp-mb-dims">${dims}</div>
        <div class="mp-mb-sec"><em>一句</em>${esc(p.oneLine || '')}</div>
        <div class="mp-mb-two">
          <div><b>优势</b>${(p.strengths || []).map((s) => esc(s)).join('；')}</div>
          <div><b>留意</b>${(p.blindspots || []).map((s) => esc(s)).join('；')}</div>
        </div>
        ${stack ? `<div class="mp-mb-sec"><em>认知功能</em>主导 ${esc((p.stack[0] || {}).code || '')} → 依次展开</div><div class="mp-mb-fn">${stack}</div>` : ''}
        <div class="mp-mb-sec"><em>工作</em>${esc(p.work || '')}</div>
        <div class="mp-mb-sec"><em>关系</em>${esc(p.love || '')}</div>
        <div class="mp-mb-sec"><em>学习</em>${esc(p.study || '')}</div>
        <div class="mp-mb-sec"><em>课题</em>${esc(p.growth || '')}</div>
      </div>
      <div class="mp-mb-note">${esc(r.note || '')}</div>
    </section>`;
  };

  // ── 风水：八宅八向 / 门主灶 / 玄空九宫 ──────────────────────────
  // 与 quickHTML 的「一段文本」不同，这里把八向与九宫摆成方位网格。
  // 数值全部来自引擎结果（palaces / luckyDirections / houseStars），前端不推导。
  const FS_GRID = [['巽', '离', '坤'], ['震', '中', '兑'], ['艮', '坎', '乾']];
  const FS_DIR = { 坎: '正北', 艮: '东北', 震: '正东', 巽: '东南', 离: '正南', 坤: '西南', 兑: '正西', 乾: '西北', 中: '中宫' };
  const FS_LUCKY = ['生气', '延年', '天医', '伏位'];
  const fsChip = (text, cls) => `<span class="mp-fs-chip${cls ? ' ' + cls : ''}">${esc(text)}</span>`;
  const fsCell = (gua, head, body) => `<div class="mp-fs-cell${gua === '中' ? ' center' : ''}">`
    + `<div class="mp-fs-top"><span class="mp-fs-gua">${esc(gua)}</span><span class="mp-fs-dir">${esc(FS_DIR[gua] || '')}</span>${head || ''}</div>`
    + (body || '') + '</div>';
  const fsFacts = (rows) => (rows.length
    ? `<dl class="mp-fs-facts">${rows.map(([k, v]) => `<div class="mp-fs-row"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`
    : '');
  const fsSection = (title, sub, chips, grid, facts, notes) => `<section class="mp-quick mp-fs" aria-label="风水结果">`
    + `<div class="mp-quick-h"><b>${esc(title)}</b>${sub ? `<span class="mp-fs-sub">${esc(sub)}</span>` : ''}</div>`
    + (chips.length ? `<div class="mp-fs-chips">${chips.join('')}</div>` : '')
    + grid + facts
    + (notes.filter(Boolean).map((x) => `<div class="mp-fs-note">${esc(x)}</div>`).join(''))
    + '</section>';
  /** 八宅八向：按后天八卦方位摆格，吉凶由引擎给的星名判定 */
  const fsBaguaGrid = (list, aria) => `<div class="mp-fs-grid" role="group" aria-label="${esc(aria)}">`
    + FS_GRID.map((row) => row.map((g) => {
      const x = list.find((y) => y && y.palace === g);
      if (!x) return fsCell(g, '', '');
      const good = FS_LUCKY.includes(x.star);
      const head = `<span class="mp-fs-star"${x.role ? ` title="${esc(x.role)}"` : ''}>${esc(x.star)}`
        + `<em class="${good ? 'ok' : 'bad'}">${good ? '吉' : '凶'}</em></span>`;
      return fsCell(g, head, '');
    }).join('')).join('') + '</div>';

  function fsXuankong(r, m) {
    const period = m.period;
    const by = {};
    for (const p of r.palaces || []) by[p.palace] = p;
    const grid = `<div class="mp-fs-key">每宫依次为 <b>运</b>／<b>山</b>／<b>向</b> 三星；底色高亮＝当运（${esc(period)}运）</div>`
      + '<div class="mp-fs-grid" role="group" aria-label="玄空九宫（运/山/向）">'
      + FS_GRID.map((row) => row.map((g) => {
        const p = by[g];
        if (!p) return fsCell(g, '', '');
        const nums = [['运', p.yun], ['山', p.shan], ['向', p.xiang]]
          .map(([k, v]) => `<span class="${v === period ? 'on' : ''}" title="${esc(k)}星 ${esc(v)}">${esc(v)}</span>`).join('');
        return fsCell(g, '', `<div class="mp-fs-nums">${nums}</div>`);
      }).join('')).join('') + '</div>';
    const w = r.wangShanWangXiang || {};
    const jian = m.jianXiang || {};
    const tf = r.timeFlying || null;
    const chips = [
      fsChip(jian.active ? `兼${jian.jian} ${jian.offset}° · 替卦` : '正向 · 下卦', jian.active ? 'ok' : ''),
      fsChip(`山盘 ${m.shanCenter.star}${m.shanCenter.name} · ${m.shanCenter.fly}`),
      fsChip(`向盘 ${m.xiangCenter.star}${m.xiangCenter.name} · ${m.xiangCenter.fly}`),
      fsChip(w.byChart ? '盘面：到山到向' : '盘面：未到山到向', w.byChart ? 'ok' : ''),
      fsChip(w.byTable === null ? '表法：替卦不套' : w.byTable ? '表法：在列' : '表法：未列', w.byTable ? 'ok' : ''),
    ];
    const centerText = (c, name) => `${name} ${c.star}${c.name}（${c.fly}，${c.basis}${c.mode === '替卦' ? `；原运星 ${c.original}${c.replaced ? '，已替' : '，用替而未替'}` : ''}）`;
    const tfLine = tf
      ? [['year', '年'], ['month', '月'], ['day', '日'], ['hour', '时']].filter(([k]) => tf[k])
        .map(([k, label]) => `${label}${tf[k].centerName}（${tf[k].fly}）`).join('　')
      : '';
    const facts = fsFacts([
      ...(jian.active ? [['替卦', `${jian.note}${w.byTable === null ? ' 正向旺山旺向表不适用于替卦。' : ''}`]] : []),
      ['入中', `${centerText(m.shanCenter, '山盘')}；${centerText(m.xiangCenter, '向盘')}`],
      ['当运', `山星${period}落 ${r.dangYun.shan.text}；向星${period}落 ${r.dangYun.xiang.text}`],
      ['合十', `山星：${(r.heshi.shan || []).join('、') || '无'}；向星：${(r.heshi.xiang || []).join('、') || '无'}`],
      ['表法', `${w.note || ''}${(w.table || []).length ? ` 本运所列：${w.table.join('、')}。` : ' 本运表法无局。'}`],
      ...(tfLine ? [['年月日时', `${tfLine}${tf.meta && tf.meta.note ? `　${tf.meta.note}` : ''}`]] : []),
    ]);
    return fsSection(jian.active ? '玄空替卦' : '玄空下卦', `${m.periodLabel} · 坐${m.sitting} · 向${m.facing}`, chips, grid, facts, [m.note, r.disclaimer]);
  }

  function fsNatal(r, m) {
    const mg = r.mingGua || {};
    const grid = fsBaguaGrid([...(r.luckyDirections || []), ...(r.unluckyDirections || [])], '八宅八向（吉凶）');
    const chips = [fsChip(mg.compatible || '—'), fsChip(`${m.gender}命 · ${m.guaYear} 年立春界`)];
    const rows = [];
    if (r.yearlyFlying) {
      const fy = r.yearlyFlying;
      rows.push(['年紫白', `${fy.centerName}入中；${fy.palaces.filter((p) => p.palace !== '中')
        .map((p) => `${p.palace}${p.name}`).join('、')}`]);
    }
    return fsSection('八宅命卦', `${mg.num}${mg.gua}（${mg.group}）· ${mg.direction}`, chips, grid, fsFacts(rows), [m.note, r.disclaimer]);
  }

  function fsAdvise(r, m) {
    const lay = r.layout || {};
    const grid = fsBaguaGrid(r.houseStars || [], '宅卦八向（吉凶）');
    const chips = [fsChip(`${m.houseGua}宅 · ${m.houseGroup}`), fsChip(`坐${m.sitting}`), fsChip(`向${m.facing}`)];
    const rows = [['门', lay.door], ['灶', lay.stove], ['床', lay.bed], ['厕', lay.toilet]];
    if (r.mingMatch) rows.push(['命宅配', r.mingMatch.text]);
    return fsSection('门主灶', `${m.houseGua}宅 · 坐${m.sitting} · 向${m.facing}`, chips, grid, fsFacts(rows),
      [m.birthNote, r.disclaimer]);
  }

  pp.fengshuiHTML = function (r) {
    if (!r || r.system !== 'fengshui') return pp.quickHTML(r);
    const m = r.meta || {};
    if (m.action === 'xuankong') return fsXuankong(r, m);
    if (m.action === 'advise') return fsAdvise(r, m);
    return fsNatal(r, m);
  };

  /**
   * 首屏耗时：引擎取块 / 排盘 / 渲染三段，全部来自调用方实测。
   * 只在本机显示，不上报；缺哪段就省略哪段，不编数字。
   */
  pp.perfHTML = function (p) {
    if (!p) return '';
    const ms = (v) => (typeof v === 'number' && isFinite(v) ? `${Math.max(0, Math.round(v))}ms` : '');
    const cached = p.cached === true ? '（已缓存）' : p.cached === false ? '（首次加载）' : '';
    const segs = [];
    if (ms(p.engineMs)) segs.push(`引擎 ${ms(p.engineMs)}${cached}`);
    if (ms(p.computeMs)) segs.push(`排盘 ${ms(p.computeMs)}`);
    if (ms(p.renderMs)) segs.push(`渲染 ${ms(p.renderMs)}`);
    const total = ms(p.totalMs);
    if (!segs.length && !total) return '';
    const head = total ? `首屏 ${total}` : '耗时';
    const body = segs.length ? `${head}｜${segs.join(' · ')}` : head;
    return `<div class="mp-perf" title="本机这一次的实测耗时，不含网络与服务端；换机器、首次加载与已缓存会不同">${body}</div>`;
  };

  /**
   * 择日候选日并排：只在给了 candidates 时出表（区间模式仍用文字版，避免 60 行表淹没面板）。
   * 逐日一行，标出这一组里的最优；表里只搬引擎已算好的分数与理由，不重新判吉凶。
   */
  pp.zeriHTML = function (r) {
    if (!r || !r.compare || r.compare.mode !== 'candidates' || !Array.isArray(r.days)) return pp.quickHTML(r);
    const meta = r.meta || {};
    const ref = r.shenshaRef || {};
    const bestDate = r.compare.best ? r.compare.best.date : '';
    // 评分条以本组最高分为满格（不是绝对 100 分制）：这一组里谁更强一眼可比，
    // 数字照旧印在原位，图形只做相对比较，不改评分口径。0 分与负分不出条（不留 2% 假底线）。
    const maxScore = Math.max.apply(null, r.days.map((d) => Number(d.score) || 0).concat([1]));
    const rows = r.days.map((d) => {
      const isBest = d.date === bestDate;
      const cls = d.excluded || d.verdict === '回避' ? 'bad' : d.verdict === '推荐' ? 'good' : '';
      const g = d.grade || {};
      const gradeCell = g.label
        ? `<b>${esc(g.label)}</b><em>吉${esc(g.ji)} / 凶${esc(g.xiong)}　${esc(g.decision || '')}</em>`
        : '—';
      const luckyCell = (d.luckyHours || []).length
        ? `<em>${esc(d.luckyHours.join('、'))}</em>`
        : '—';
      const scorePct = Math.max(0, ((Number(d.score) || 0) / maxScore) * 100);
      const scoreBar = scorePct > 0
        ? `<span class="mp-zr-scorebar" aria-hidden="true"><i class="${cls}" style="width:${scorePct.toFixed(1)}%"></i></span>` : '';
      return `<tr class="mp-zr-row${isBest ? ' top' : ''}${d.excluded ? ' off' : ''}">
        <th scope="row"><b>${esc(d.date)}</b>${isBest ? '<i class="mp-zr-best">最优</i>' : ''}
          <em>${esc(d.weekday)}　${esc(d.lunar)}</em></th>
        <td><b>${esc(d.dayGanZhi)}</b><em>${esc(d.zhiXing)}日</em></td>
        <td class="mp-zr-scorecell"><span class="mp-zr-score">${esc(d.score)}</span>${scoreBar}</td>
        <td class="mp-zr-grade">${gradeCell}</td>
        <td><span class="mp-zr-v ${cls}">${esc(d.verdict)}</span></td>
        <td class="mp-zr-why">${esc(d.reasons.join('；') || '无特别加减分')}</td>
        <td class="mp-zr-lucky">${luckyCell}</td>
      </tr>`;
    }).join('');
    const list = (label, arr) => `<span><em>${esc(label)}</em>${arr.length ? esc(arr.join('、')) : '无'}</span>`;
    const bestLead = r.compare.best
      ? `这一组最优：<b>${esc(r.compare.best.date)}</b>（${esc(r.compare.best.score)} 分 · ${esc(r.compare.best.verdict)}）`
        + (r.compare.best.ties.length > 1
          ? `；同分 ${esc(r.compare.best.ties.filter((d) => d !== r.compare.best.date).join('、'))}` : '')
      : '这一组都因冲属相被排除，没有可用的日子';
    // 与黄历月视图联动：最优（及同分）日期可一键切到黄历 tab 看当天全貌，date 状态复用。
    const goAlmanac = r.compare.best
      ? `<button type="button" class="mp-zr-go" data-go-almanac data-go-almanac-date="${esc(r.compare.best.date)}"
          title="切到黄历月视图，看该日全貌">看黄历月视图 <span class="mp-zr-go-d">${esc(r.compare.best.date)}</span></button>`
      : '';
    return `<section class="mp-zr" aria-label="择日候选比较">
      <div class="mp-zr-h"><b>择日 · ${esc(meta.task || '')}</b>
        <span>候选 ${esc(meta.days)} 天${meta.shengXiao ? `　当事人属${esc(meta.shengXiao)}` : '（未给属相，未做冲煞排除）'}</span></div>
      <div class="mp-zr-lead">${bestLead}</div>
      ${goAlmanac}
      <table class="mp-zr-t"><thead><tr>
        <th scope="col">日期</th><th scope="col">日干支 / 建除</th><th scope="col">分</th><th scope="col">卷十等第</th><th scope="col">结论</th><th scope="col">理由</th><th scope="col">吉时</th>
      </tr></thead><tbody>${rows}</tbody></table>
      <div class="mp-zr-lists">
        ${list('推荐', r.best)}${list('可用', r.usable)}${list('回避', r.avoid)}
      </div>
      <p class="mp-zr-note">${esc(r.compare.note || '')}</p>
      ${ref.text ? `<p class="mp-zr-note">神煞依据：${esc(ref.text)}（${esc(ref.edition || '')}）；起法 ${esc((ref.volumes || []).join('、'))}。未实现起法：${esc((ref.unsupported || []).join('、'))}（不计分）。</p>` : ''}
      ${ref.juan10 ? `<p class="mp-zr-note">卷十依据：${esc(ref.juan10.text)}（${esc(ref.juan10.corpusLines || '')}）；${esc(ref.juan10.thresholdsNote || '')}${esc(ref.juan10.note || '')}</p>` : ''}
      <p class="mp-zr-note">${esc(meta.scope || '')}</p>
      <p class="mp-zr-note">${esc(r.disclaimer || '')}</p>
    </section>`;
  };

  /**
   * 小六壬·时辰/场景速断卡：结果 + 所问场景白话 + 起卦时机 + 时辰权重。
   * 没有 scenes/timingHint 时（老数据）退回通用 quickHTML，渲染不吃字段。
   */
  pp.xiaoliurenHTML = function (r) {
    if (!r || !(r.scenes || r.timingHint)) return pp.quickHTML(r);
    const chip = (k, v) => (v ? `<span class="mp-al-chip">${esc(k)}：${esc(v)}</span>` : '');
    const cell = (k, v) => (v ? `<div class="mp-al-cell"><em>${esc(k)}</em><b>${esc(v)}</b></div>` : '');
    const scenes = (r.scenes || []).map((s) => `<p class="mp-xl-s"><em>${esc(s.topic)}</em><b>${esc(s.result)}</b>${s.text ? `<span>${esc(s.text)}</span>` : ''}</p>`).join('');
    const timing = r.timingHint ? `<div class="mp-al-row"><em>起卦时机</em><b>${esc(r.timingHint)}</b></div>` : '';
    return `<section class="mp-quick" aria-label="小六壬结果">
      <div class="mp-quick-h"><b>小六壬</b>${chip('所问', r.question || '')}${chip('得', r.result ? `${r.result}·${r.luck || ''}` : '')}</div>
      ${scenes || ''}
      ${timing}
      ${cell('时辰', r.hourWeight ? `${r.hourWeight.branch}时·${r.hourWeight.lean}` : '报数起课，时辰不参与')}
    </section>`;
  };

  /**
   * 星座·每日运势分层卡：四维话术 + 当日吉时 + 本周运。
   * dims 缺失（老数据）退回通用 quickHTML。
   */
  pp.starHTML = function (r) {
    if (!r || !Array.isArray(r.dims)) return pp.quickHTML(r);
    const dimRow = (d) => `<div class="mp-al-row"><em>${esc(d.name)}</em>`
      + `<span class="mp-st-stars">${'★'.repeat(d.stars)}${'☆'.repeat(5 - d.stars)}</span>`
      + `<b class="mp-st-dim">${esc(d.text)}</b></div>`;
    const hours = (r.luckyHours || []).length ? `<div class="mp-al-row"><em>当日吉时</em><b>${esc(r.luckyHours.join('、'))}</b></div>` : '';
    const week = r.week ? `<div class="mp-al-row"><em>本周运</em><b>${esc(r.week.level)}</b><span>${esc(r.week.text)}</span></div>` : '';
    return `<section class="mp-quick" aria-label="星座运势结果">
      <div class="mp-quick-h"><b>星座 · ${esc((r.sign && r.sign.name) || '')}</b></div>
      ${r.dims.map(dimRow).join('')}
      ${hours}
      ${week}
    </section>`;
  };

  /**
   * 公农历转换·节假日补注卡：双向可读的转换结果 + 节假日/节气/习俗。
   * 无 festival 字段（老数据）退回通用 quickHTML。
   */
  pp.convertHTML = function (r) {
    if (!r || !r.festival) return pp.quickHTML(r);
    const cell = (k, v) => (v ? `<div class="mp-al-cell"><em>${esc(k)}</em><b>${esc(v)}</b></div>` : '');
    const festivals = (r.holidays || []).map((f) => `<p class="mp-xl-s"><em>${esc(f.name)}</em>${f.custom ? `<span>习俗：${esc(f.custom)}</span>` : ''}</p>`).join('');
    const dir = r.direction === 'lunar2solar' ? '农历→公历' : '公历→农历';
    return `<section class="mp-quick" aria-label="公农历转换结果">
      <div class="mp-quick-h"><b>公农历转换</b><span class="mp-zr-go-d">${esc(dir)}</span></div>
      <div class="mp-al-row mp-al-cells">
        ${cell('公历', r.solarText || '')}${cell('农历', r.lunarText || r.lunarTextStr || '')}
      </div>
      <div class="mp-al-row"><em>今日为</em><b>${esc(r.festival)}</b></div>
      ${festivals || ''}
    </section>`;
  };

  pp.quickHTML = function (r) {
    if (!r) return '';
    const LABEL = {
      almanac: '黄历', zeri: '择日', chenggu: '称骨', xiaoliuren: '小六壬',
      star: '星座', trend: '人生 K 线', fengshui: '风水', name: '起名', convert: '公农历转换',
      mbti: '十六型人格',
    };
    const title = LABEL[r.system] || '速查';
    const text = r.summary || '';
    const body = text ? `<pre class="mp-quick-pre">${esc(text)}</pre>` : '';
    return `<section class="mp-quick" aria-label="${esc(title)}结果">
      <div class="mp-quick-h"><b>${esc(title)}</b></div>
      ${body}
    </section>`;
  };

  /**
   * 生成「盘面图」PNG（dataURL）。零依赖：用 Canvas 2D 画，不引第三方库、不做 DOM→SVG 截图。
   *
   * 这张图是拿去发的，不是拿去读的：八字画四柱 + 五行占比 + 前八步大运，紫微画十二宫，
   * 其余体系退回「五条摘要 + 首张表」。解释一律不画——解释在 PDF 里，图上放不下，也不该放。
   * 0.90.2 之前它只画「一页读懂 + 首张表」，900 宽、一千出头高，用户点「存长图」拿到的
   * 是一张小卡；按钮已改名「存盘面图」，名字与内容对上。
   * 浏览器不支持 canvas 时返回空串，调用方据此提示改用 PDF。
   * @param {object} r compute 的结果
   * @param {object} it interpret 的结果（要 outline / tables）
   * @returns {string} data:image/png;base64,… 或 ''
   */
  pp.summaryCardPNG = function (r, it, opt) {
    try {
      if (typeof document === 'undefined' || !document.createElement) return '';
      const o = opt || {};
      // 灵签、福签没有解读信封（interpret 返回 null），别再手工补一份 outline：
      // 补出来的第一条是「签的来处」这种说明，卡上就只剩一句闲话，真正的签文反而没上。
      const cardIt = it;
      const outline = (cardIt && cardIt.outline) || [];
      const tables = ((cardIt && cardIt.tables) || []).filter((t) => Array.isArray(t.rows) && t.rows.length);
      const sys = String((r && r.system) || '');
      // 标题不能印英文 id：奇门、起名、合盘这些体系没有解读信封，原来直接拿 r.system 当标题，
      // 卡上就写着「qimen · 盘面」。
      const SYS_NAME = {
        bazi: '八字', ziwei: '紫微斗数', liuyao: '六爻', meihua: '梅花易数', qimen: '奇门遁甲',
        daliuren: '大六壬', hepan: '合盘', tarot: '塔罗', almanac: '黄历', zeri: '择日',
        chenggu: '称骨', xiaoliuren: '小六壬', qian: '福签', guanyin: '观音灵签', star: '星座',
        trend: '人生K线', fengshui: '风水', name: '起名', taiyi: '太乙',
        wuyunliuqi: '五运六气', convert: '公农历换算', mbti: '十六型人格', constitution: '中医体质',
      };
      // 信封里的 systemLabel 只是 SYSTEM_LABEL 查不到时回落的 r.system（奇门、合盘就没有中文名），
      // 所以纯 ASCII 的标签一律换成上表的中文名，别让卡上写着「qimen · 盘面」。
      const rawLabel = String((cardIt && cardIt.systemLabel) || '');
      const systemLabel = /^[\x20-\x7e]+$/.test(rawLabel) ? (SYS_NAME[sys] || rawLabel) : (rawLabel || SYS_NAME[sys] || sys || '命理报告');
      const W = 900;
      const PAD = 44;
      const CW = W - PAD * 2;
      const LINE = 24;
      const INK = 'rgb(27,27,27)';
      const BODY = 'rgb(63,58,51)';
      const SEC = 'rgb(31,111,63)';
      const MUTE = 'rgb(111,106,96)';
      const FAINT = 'rgb(138,131,120)';
      const RULE = 'rgb(229,225,216)';
      const TRACK = 'rgb(238,235,228)';
      const font = (size, bold) => `${bold ? '600 ' : ''}${size}px "PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif`;

      // 先画在一张够高的临时画布上，画完量到多高再裁成最终尺寸。
      // 原来按「标题 + 五条 + 六行表」的固定公式算高度，加一块盘面就得重推一遍公式；
      // 推错一次就是裁掉半张表，或者底下留一大片白。
      const tmp = document.createElement('canvas');
      tmp.width = W;
      tmp.height = 4200;
      const ctx = tmp.getContext ? tmp.getContext('2d') : null;
      if (!ctx) return '';
      // 折行不能只管宽度：标点落在行首（「，所以这一卦不取用神」）、整行只剩一个「。」、
      // 用空格分组的串被切在组中间（黄历十二时辰切成「酉」/「辛·朱雀凶」），
      // 单看都像排版事故。三条规则依次是：避头尾、优先在空格处断、别留单字行。
      const NO_HEAD = '，。、；：？！）〕】》」』”’…·%,.;:?!)]}';
      const NO_TAIL = '（〔【《「『“‘([{';
      const wrap = (text, maxWidth) => {
        const s = String(text);
        const out = [];
        let cur = '';
        const fits = (t) => ctx.measureText(t).width <= maxWidth;
        for (let i = 0; i < s.length; i += 1) {
          const ch = s[i];
          if (cur && !fits(cur + ch)) {
            // ① 标点不许起头：把上一字一起带下去
            if (NO_HEAD.includes(ch) && cur.length > 1) {
              const carry = cur.slice(-1);
              out.push(cur.slice(0, -1));
              cur = carry + ch;
              continue;
            }
            // ② 前括号不许留在行末：一起带下去
            if (NO_TAIL.includes(cur.slice(-1)) && cur.length > 1) {
              const carry = cur.slice(-1);
              out.push(cur.slice(0, -1));
              cur = carry + ch;
              continue;
            }
            // ③ 用空格分组的串（奇门九宫、黄历十二时辰、大运条）优先在组间断，
            //    否则「酉辛·朱雀凶」会被切成「酉」+「辛·朱雀凶」。
            const gap = Math.max(cur.lastIndexOf('　'), cur.lastIndexOf(' '));
            if (gap > cur.length * 0.5) {
              out.push(cur.slice(0, gap));
              cur = cur.slice(gap + 1) + ch;
            } else {
              out.push(cur);
              cur = ch;
            }
            continue;
          }
          cur += ch;
        }
        if (cur) out.push(cur);
        // ④ 单字成行（「爻」「。」单独一行）比少画一个字更难看：从上一行借一个字下来
        for (let i = 1; i < out.length; i += 1) {
          if (out[i].length > 2 || out[i - 1].length < 2) continue;
          const borrow = out[i - 1].slice(-1) + out[i];
          if (fits(borrow)) {
            out[i - 1] = out[i - 1].slice(0, -1);
            out[i] = borrow;
          }
        }
        return out.length ? out : [''];
      };
      const mark = (text, maxWidth) => {
        let s = String(text).replace(/…+$/, '');
        if (ctx.measureText(s + '…').width <= maxWidth) return s + '…';
        while (s.length > 1 && ctx.measureText(s + '…').width > maxWidth) s = s.slice(0, -1);
        return s.replace(/[，、；：,;:\s]+$/, '') + '…';
      };
      const take = (text, maxWidth, maxLines) => {
        const all = wrap(text, maxWidth);
        const lines = all.slice(0, maxLines);
        if (all.length > maxLines) {
          // 断在行边界也要留省略号：否则「回避日：…、2026-12-04」看起来就像本来只到 12-04
          lines[maxLines - 1] = mark(lines[maxLines - 1], maxWidth);
        }
        return lines;
      };
      const env = (cardIt && cardIt.envelope) || null;
      const v = (env && env.verdict) || null;
      const slip = (r && r.slip) || null;
      const headText = String((v && v.headline) || (r && r.brief && r.brief.headline) || (r && r.factHead && r.factHead.headline)
        // 中医体质这类有解读、但没「头条」一句的体系，第一眼会直接扑到分数表上；用它的导语顶上
        || (r && r.brief && r.brief.lead)
        || (slip && slip.no ? `第 ${slip.no} 签「${slip.title || ''}」${slip.level ? '（' + slip.level + '）' : ''}` : '')).trim();
      const subText = String((r && r.brief && r.brief.lead) || (v && v.condition) || (r && r.factHead && r.factHead.note) || '').trim();
      // 同一句话在一张卡上说三遍（结论、副标题、要点第一行都是「第 7 签·旧友重逢」）比少一句更难看。
      const norm = (s) => String(s).replace(/[^\u4e00-\u9fa5A-Za-z0-9]/g, '');
      const hn = norm(headText);
      const dupOfHead = (t) => {
        const n = norm(t);
        return n.length >= 6 && hn.length >= 6 && (hn.includes(n) || n.includes(hn));
      };
      // 塔罗的导语就是「过去…现在…未来…」那一串，牌阵摆出来以后它是逐字重述
      const sub2 = (subText && dupOfHead(subText)) || (sys === 'tarot' && r && Array.isArray(r.cards)) ? '' : subText;

      // ── 抬头 ──
      ctx.fillStyle = INK;
      ctx.font = font(26, true);
      let y = 54;
      ctx.fillText(`${systemLabel} · 盘面`, PAD, y);
      const metaBits = [];
      // 时间不是 input.datetime：各体系给的是 civil{...} 或平铺的年月日时，
      // 太阳时校正的结果在 solarTime.civilText / trueSolarText 里。原来只读 datetime，
      // 于是每张图的抬头都缺时间——同一个人的两个时辰存出来长得一模一样。
      const st = (r && r.solarTime) || null;
      const pad2 = (n) => String(n).padStart(2, '0');
      const inp = (r && r.input) || {};
      const metaIn = (r && r.meta) || {};
      const joinDate = (o) => (o && o.year ? `${o.year}-${pad2(o.month)}-${pad2(o.day)}` : '');
      const clockOf = (o) => (o && o.year
        ? `${joinDate(o)}${o.hour === undefined ? '' : ' ' + pad2(o.hour) + ':' + pad2(o.minute || 0)}`
        : '');
      // 各体系的 input 形状不一样：civil{...}、平铺 year/month/day/hour、solar 是日期串 + hour/minute。
      // 没有 input 的（黄历、择日、太乙…）时间在 meta 里。原来只读 input.datetime，抬头就全空着。
      const fromInput = inp.datetime
        ? String(inp.datetime).replace('T', ' ')
        : (typeof inp.solar === 'string'
          ? `${inp.solar}${inp.hour === undefined ? '' : ' ' + pad2(inp.hour) + ':' + pad2(inp.minute || 0)}`
          : (clockOf(inp.civil || (inp.solar && typeof inp.solar === 'object' ? inp.solar : null)) || clockOf(inp)));
      const clock = (st && st.civilText) || fromInput || o.time
        || metaIn.datetime || metaIn.date || metaIn.solarDate || metaIn.startDate || metaIn.birth
        || (r && r.castAt);
      if (clock) metaBits.push(String(clock).replace('T', ' '));
      if (st && st.trueSolarText && st.civilText && st.trueSolarText !== st.civilText) {
        metaBits.push(`真太阳 ${String(st.trueSolarText).slice(11)}`);
      }
      // 抬头印的是排盘真正用的钟面时间；夏令时动过就得说一句，否则用户会觉得自己填的 9:30 被改成了 8:30。
      const dstOn = (st && /减 1 小时/.test(String(st.note || ''))) || !!(inp.dst && inp.dst.applied);
      if (dstOn) metaBits.push('夏令时已校正');
      if (inp.gender) metaBits.push(inp.gender === 'male' ? '男' : '女');
      if (inp.address) metaBits.push(String(inp.address));
      if (metaBits.length) {
        ctx.fillStyle = MUTE;
        ctx.font = font(13);
        ctx.fillText(take(metaBits.join('　'), CW, 1)[0], PAD, y + 24);
        y += 62;
      } else {
        // 什么都没有就别留一行空白，那看起来像画漏了
        y += 34;
      }

      const sectionTitle = (text) => {
        ctx.fillStyle = SEC;
        ctx.font = font(16, true);
        ctx.fillText(text, PAD, y);
        y += 26;
      };

      // ── 结论：单独转发出去时，第一眼看到的必须是这一句 ──
      if (headText) {
        ctx.fillStyle = SEC;
        ctx.font = font(15, true);
        ctx.fillText('结论', PAD, y);
        y += 26;
        ctx.fillStyle = INK;
        ctx.font = font(22, true);
        const heads = take(headText, CW, 3);
        heads.forEach((text, i) => ctx.fillText(text, PAD, y + i * 32));
        y += heads.length * 32;
        if (sub2) {
          ctx.font = font(14);
          const subs = take(sub2, CW, 2);
          ctx.fillStyle = MUTE;
          ctx.font = font(14);
          subs.forEach((text, i) => ctx.fillText(text, PAD, y + 4 + i * 24));
          y += 4 + subs.length * 24;
        }
        y += 20;
      }

      // ── 盘面：只画盘，不画解释 ──
      const drawBazi = () => {
        sectionTitle('四柱');
        const order = ['year', 'month', 'day', 'hour'];
        const names = ['年柱', '月柱', '日柱', '时柱'];
        const colW = CW / 4;
        const boxTop = y + 6;
        ctx.font = font(13);
        names.forEach((n, i) => { ctx.fillStyle = FAINT; ctx.fillText(n, PAD + i * colW + 14, y - 4); });
        order.forEach((k, i) => {
          const p = r.pillars[k];
          if (!p) return;
          const x = PAD + i * colW;
          ctx.strokeStyle = RULE;
          ctx.lineWidth = 1;
          ctx.strokeRect(x + 2, boxTop, colW - 8, 150);
          ctx.fillStyle = INK;
          ctx.font = font(30, true);
          ctx.fillText(p.stem, x + 16, boxTop + 42);
          ctx.fillText(p.branch, x + 16, boxTop + 80);
          ctx.fillStyle = FAINT;
          ctx.font = font(12.5);
          ctx.fillText(p.stemTenGod || '', x + 68, boxTop + 40);
          ctx.fillStyle = BODY;
          ctx.font = font(12.5);
          ctx.fillText('藏 ' + (p.hidden || []).map((h) => h.stem).join('·'), x + 16, boxTop + 108);
          ctx.fillStyle = FAINT;
          ctx.font = font(11.5);
          ctx.fillText(p.nayin || '', x + 16, boxTop + 132);
        });
        y = boxTop + 150 + 22;

        const wx = (r && r.wuxing) || {};
        const els = ['木', '火', '土', '金', '水'];
        const vals = els.map((e) => Number(wx[e]) || 0);
        const tot = vals.reduce((a, b) => a + b, 0);
        if (tot > 0) {
          sectionTitle('五行占比');
          const maxV = Math.max.apply(null, vals) || 1;
          // 各自四舍五入后常常加出 101%：把误差挂到最大的一路上，别让图上出现加不满的数
          const pcts = vals.map((v) => Math.round((v / tot) * 100));
          const drift = 100 - pcts.reduce((a, b) => a + b, 0);
          if (drift) pcts[vals.indexOf(maxV)] += drift;
          els.forEach((e, i) => {
            const vv = vals[i];
            const pct = pcts[i];
            const yy = y + i * 24;
            ctx.fillStyle = BODY;
            ctx.font = font(13);
            ctx.fillText(e, PAD, yy + 10);
            ctx.fillStyle = TRACK;
            ctx.fillRect(PAD + 24, yy, 600, 11);
            if (vv > 0) {
              ctx.fillStyle = SEC;
              ctx.fillRect(PAD + 24, yy, Math.max(2, 600 * (vv / maxV)), 11);
            }
            ctx.fillStyle = MUTE;
            ctx.font = font(12);
            ctx.fillText(`${pct}%`, PAD + 636, yy + 10);
          });
          y += els.length * 24 + 12;
        }

        const dy = (r.dayun && r.dayun.list) || [];
        if (dy.length) {
          const startYr = (r.dayun.startAge && r.dayun.startAge.years) || 0;
          sectionTitle(`大运 · 起运 ${startYr} 岁`);
          const show = dy.slice(0, 8);
          const cw = CW / show.length;
          show.forEach((d, i) => {
            const x = PAD + i * cw;
            ctx.fillStyle = INK;
            ctx.font = font(16, true);
            ctx.fillText(d.ganzhi, x, y + 14);
            ctx.fillStyle = MUTE;
            ctx.font = font(11.5);
            ctx.fillText(`${d.startAge} 岁`, x, y + 34);
          });
          y += 64;
        }
      };

      const drawZiwei = () => {
        sectionTitle('十二宫');
        const cols = 4;
        const gap = 8;
        const cellW = (CW - gap * (cols - 1)) / cols;
        const cellH = 100;
        r.palaces.forEach((p, i) => {
          const cx = PAD + (i % cols) * (cellW + gap);
          const cy = y + Math.floor(i / cols) * (cellH + gap);
          ctx.strokeStyle = RULE;
          ctx.lineWidth = 1;
          ctx.strokeRect(cx, cy, cellW, cellH);
          ctx.fillStyle = INK;
          ctx.font = font(13.5, true);
          ctx.fillText(String(p.palace || ''), cx + 8, cy + 18);
          ctx.fillStyle = FAINT;
          ctx.font = font(11.5);
          const right = `${p.branch || ''}${p.isBody ? ' · 身' : ''}`;
          ctx.fillText(right, cx + cellW - 8 - ctx.measureText(right).width, cy + 18);
          const mains = (p.stars || []).filter((s) => s.type === '主星');
          const others = (p.stars || []).filter((s) => s.type !== '主星');
          ctx.fillStyle = BODY;
          ctx.font = font(12.5);
          const mainTxt = mains.length
            ? mains.map((s) => `${s.name}${s.brightness ? ' ' + s.brightness : ''}${s.mutagen ? '·' + s.mutagen : ''}`).join('　')
            : '（无主星）';
          wrap(mainTxt, cellW - 16).slice(0, 2).forEach((text, k) => ctx.fillText(text, cx + 8, cy + 38 + k * 17));
          if (others.length) {
            ctx.fillStyle = MUTE;
            ctx.font = font(11);
            ctx.fillText(take(others.map((s) => s.name).join('·'), cellW - 16, 1)[0], cx + 8, cy + 76);
          }
          if (p.daxian) {
            ctx.fillStyle = FAINT;
            ctx.font = font(10.5);
            ctx.fillText(`${p.daxian.start}–${p.daxian.end}`, cx + 8, cy + 92);
          }
        });
        const rows = Math.ceil(r.palaces.length / cols);
        y += rows * cellH + (rows - 1) * gap + 34;
      };

      const hasPlate = (sys === 'bazi' && r && r.pillars) || (sys === 'ziwei' && r && Array.isArray(r.palaces) && r.palaces.length)
        || (sys === 'liuyao' && r && r.ben) || (sys === 'tarot' && r && Array.isArray(r.cards) && r.cards.length);

      // 卡上只留一行、放不下就补省略号：三处新盘面都靠它
      const one = (s, w = CW) => take(s, w, 1)[0];

      // ── 塔罗：把牌阵摆出来。原先摘要里「清单 + 解读」整段搬上卡，同一张牌的名、正逆、
      // 牌面要在卡上出现两遍；摆成牌阵后，正文只留元素、关节、建议那几段。
      const drawTarot = () => {
        const cards = (r.cards || []).filter(Boolean);
        if (!cards.length) return;
        sectionTitle('牌阵');
        cards.forEach((c) => {
          ctx.fillStyle = INK; ctx.font = font(15, true);
          ctx.fillText(one(`${c.position}　${c.name}`, CW - 120), PAD, y);
          ctx.fillStyle = SEC; ctx.font = font(13, true);
          ctx.fillText(c.orientation || '', W - PAD - 44, y);
          y += 21;
          const meta = [c.astro || c.role, (c.keywords || []).join('、')].filter(Boolean).join('　');
          if (meta) {
            ctx.fillStyle = FAINT; ctx.font = font(11.5);
            ctx.fillText(one(meta), PAD, y); y += 17;
          }
          if (c.image) {
            ctx.font = font(11);
            ctx.fillText(one(`牌面：${c.image}`), PAD, y); y += 17;
          }
          y += 8;
        });
        y += 6;
      };

      // ── 六爻：把卦画出来。原先只有摘要，18 行上限一到，变卦被砍在四爻，看着像卦没排完。
      const drawLiuyao = () => {
        const cols = [r.ben, r.bian].filter((h) => h && Array.isArray(h.lines) && h.lines.length);
        if (!cols.length) return;
        sectionTitle('卦象');
        const colW = Math.round((CW - 40) / 2);
        const rowH = 27;
        cols.forEach((h, ci) => {
          const cx = PAD + ci * (colW + 40);
          ctx.fillStyle = SEC; ctx.font = font(14, true);
          ctx.fillText(`${ci ? '变卦' : '本卦'} ${h.name || ''}`, cx, y);
          ctx.fillStyle = FAINT; ctx.font = font(11);
          ctx.fillText(`${h.palace || ''}${h.palaceElement ? '·' + h.palaceElement : ''}`, cx + 118, y);
          // 上爻在最上面：画的时候倒过来。世应只在卦上有「第几爻」两个数字，挂在爻上永远是 undefined
          h.lines.slice().reverse().forEach((l, i) => {
            const ly = y + 24 + i * rowH;
            ctx.fillStyle = l.moving ? INK : BODY;
            if (l.yinYang === '阴') { ctx.fillRect(cx, ly, 25, 6); ctx.fillRect(cx + 37, ly, 25, 6); } else ctx.fillRect(cx, ly, 62, 6);
            if (l.moving) {
              // 动爻：留个空心圈，和 PDF 里的 ○ / ✕ 对上
              ctx.strokeStyle = SEC; ctx.beginPath(); ctx.arc(cx + 72, ly + 3, 4, 0, 6.29); ctx.stroke();
            }
            const mk = l.position === h.shi ? '世' : (l.position === h.ying ? '应' : '');
            if (mk) { ctx.fillStyle = FAINT; ctx.font = font(10.5); ctx.fillText(mk, cx + 84, ly + 7); }
            ctx.fillStyle = BODY; ctx.font = font(11.5);
            ctx.fillText(one(`${l.ganzhi || ''}${l.element || ''}　${l.liuqin || ''}${l.liushen ? '/' + l.liushen : ''}`, colW - 90), cx + 100, ly + 7);
          });
        });
        y += 24 + 6 * rowH + 14;
      };

      if (sys === 'bazi' && r && r.pillars) drawBazi();
      else if (sys === 'ziwei' && r && Array.isArray(r.palaces) && r.palaces.length) drawZiwei();
      else if (sys === 'liuyao' && r && r.ben) drawLiuyao();
      else if (sys === 'tarot' && r && Array.isArray(r.cards)) drawTarot();

      // ── 摘要：有解读提纲就取前五条；没有就把页面正文的头几行当「盘面要点」。
      // 黄历、择日、称骨、福签这些体系没有解读信封，原来只认 outline，于是卡上只剩一个标题——
      // 点「存盘面图」存出来一张白卡，比名字不符更糟。
      // 正文行先去掉开头的【体系名】和与抬头重复的日期：标题已经写了「黄历」，再印一遍日期是白占地方。
      const rows = outline
        .map((x) => ({ label: String(x.label || ''), text: String(x.text || '') }))
        .filter((x) => x.text.trim());
      // 正文里凡是复述结论的那一行，就不再印一遍
      const bodyLines = (rows.length ? [] : String((r && r.summary) || '')
        .split('\n')
        .map((s) => s.trim().replace(/^【[^】]*】\s*/, '').replace(/^\d{4}-\d{2}-\d{2}\s*/, ''))
        .filter((s) => s && !/^(口径|※|⚠|注：|神煞依据|卷十依据|比较口径|起法)/.test(s)))
        .filter((s) => !dupOfHead(s));

      if (rows.length) {
        sectionTitle('摘要');
        rows.slice(0, 5).forEach((o) => {
          ctx.fillStyle = FAINT;
          ctx.font = font(13.5, true);
          ctx.fillText(o.label, PAD, y);
          ctx.fillStyle = BODY;
          ctx.font = font(15);
          const lines = take(o.text, CW - 78, 3);
          lines.forEach((text, i) => ctx.fillText(text, PAD + 78, y + i * LINE));
          y += lines.length * LINE + 10;
        });
        // 少画了就说少画了：不然读者以为这张盘只有五条
        if (rows.length > 5) {
          ctx.fillStyle = FAINT;
          ctx.font = font(12);
          ctx.fillText(`另有 ${rows.length - 5} 条摘要，见 PDF`, PAD, y + 4);
          y += 22;
        }
        y += 8;
      } else if (bodyLines.length) {
        sectionTitle('盘面要点');
        const MAXL = 18;
        const groups = [];
        let total = 0;
        // 卦已经画在上面了，正文里那十二行爻辞就别再抄一遍；牌阵同理，清单段不再重印
        const lines = sys === 'liuyao' && r && r.ben
          ? bodyLines.filter((s) => !/^(上爻|五爻|四爻|三爻|二爻|初爻)/.test(s)
            && !/^(本卦|变卦)/.test(s) && !/宫·[金木水火土]）$/.test(s))
          : (sys === 'tarot' && r && Array.isArray(r.cards)
            ? bodyLines.filter((s) => !/^(过去|现在|未来)[：、（]/.test(s) && !/^牌面：/.test(s)
              && !/^你问的是/.test(s) && !/抽牌于/.test(s)
              // 所问已经在副标题里说过了，别再光秃秃印一行
              && !(r.question && norm(s) === norm(r.question)))
            : bodyLines);
        for (const line of lines) {
          if (total >= MAXL) break;
          ctx.font = font(14.5);
          // 一行最多给两行：择日的「回避日」动辄五百字，放开就是把整张卡变成小字文告
          const ls = take(line, CW, Math.min(2, MAXL - total));
          groups.push(ls);
          total += ls.length;
        }
        if (total >= MAXL && lines.length > groups.length) {
          const g = groups[groups.length - 1];
          g[g.length - 1] = mark(g[g.length - 1], CW);
        }
        ctx.fillStyle = BODY;
        ctx.font = font(14.5);
        let gy = y + 10;
        // 每条之间留一点空，不然「逐日排序」那几行会连成一片
        groups.forEach((ls) => {
          ls.forEach((t2) => { ctx.fillText(t2, PAD, gy); gy += 22; });
          gy += 6;
        });
        y = gy + 6;
      }

      // 没有盘面可画（六爻、塔罗、黄历……）才退回「首张表」，最多八行
      const table = hasPlate ? null : (tables[0] || null);
      if (table) {
        const shown = table.rows.slice(0, 8);
        ctx.fillStyle = SEC;
        ctx.font = font(16, true);
        ctx.fillText(table.title, PAD, y);
        y += 24;
        ctx.fillStyle = FAINT;
        ctx.font = font(13);
        ctx.fillText(take(table.columns.join(' · '), CW, 1)[0], PAD, y);
        y += 10;
        ctx.strokeStyle = RULE;
        ctx.beginPath(); ctx.moveTo(PAD, y); ctx.lineTo(W - PAD, y); ctx.stroke();
        y += 22;
        ctx.fillStyle = BODY;
        ctx.font = font(14);
        shown.forEach((row) => {
          ctx.fillText(take(row.filter(Boolean).join(' · '), CW, 1)[0], PAD, y);
          y += 32;
        });
        if (table.rows.length > shown.length) {
          ctx.fillStyle = FAINT;
          ctx.font = font(12);
          ctx.fillText(`另有 ${table.rows.length - shown.length} 行也在这张表里，见 PDF`, PAD, y - 14);
          y += 12;
        }
      }

      // ── 裁到实际高度，再补色条与页脚 ──
      const H = Math.min(Math.round(y + 78), tmp.height);
      const out = document.createElement('canvas');
      out.width = W;
      out.height = H;
      const octx = out.getContext ? out.getContext('2d') : null;
      if (!octx) return '';
      octx.fillStyle = 'rgb(255,255,255)';
      octx.fillRect(0, 0, W, H);
      if (octx.drawImage) octx.drawImage(tmp, 0, 0, W, H, 0, 0, W, H);
      octx.fillStyle = SEC;
      octx.fillRect(0, 0, W, 8);
      octx.strokeStyle = RULE;
      octx.lineWidth = 1;
      octx.beginPath(); octx.moveTo(PAD, H - 56); octx.lineTo(W - PAD, H - 56); octx.stroke();
      octx.fillStyle = FAINT;
      octx.font = font(12);
      octx.fillText('内容用于传统文化学习与自我探索，不构成医疗、投资、法律或人事决策依据。', PAD, H - 34);
      octx.fillText('dsh-metaphysics · 本机计算，未上传任何数据 · 完整解读见 PDF', PAD, H - 16);
      return out.toDataURL ? out.toDataURL('image/png') : '';
    } catch (e) {
      // 原来这里直接 return ''，调用方只能看到「空串」，顶上提示「当前环境不支持 Canvas 导出」——
      // 把真正的异常留在函数上，调用方才能把「为什么没生成」如实告诉用户。
      pp.summaryCardPNG.lastError = (e && e.message) || String(e);
      if (typeof console !== 'undefined' && console.warn) {
        console.warn('[metaphysics] 盘面图生成失败：' + pp.summaryCardPNG.lastError);
      }
      return '';
    }
  };

  /**
   * 把 data: / blob: URL 存成文件，按可靠度三级降级并如实回报用了哪一级。
   *
   * 为什么不能只写一句 a.download：桌面壳（Electron / 内嵌 webview）里，
   * <a download> 对 data: URL 常常被静默拦掉——没有 will-download 处理、也没有下载目录，
   * 点了既不落盘也不抛错，用户看到的就是「按了没反应」。
   *
   *   ⓪ dshDesktop.fileActions.save：DSH 桌面壳的原生另存为，能拿到保存后的绝对路径
   *   ① showSaveFilePicker：普通浏览器的另存为
   *   ② <a download>：常规浏览器下载
   *   ③ 新窗口打开：图已经生成好了，至少让用户右键另存，不至于白算一遍
   *
   * 为什么把桌面桥放在最前面：DSH 的窗口是 dsh-app://，showSaveFilePicker 在
   * 内嵌页里不一定接得上；就算存在，也可能立刻抛 AbortError，表现为「没有弹窗、
   * 直接提示已取消」。桌面桥走的是宿主 IPC，返回 saved / cancelled，能确认落盘。
   *
   * @returns {Promise<{ok:boolean, how:string, reason:string, path?:string}>}
   *   how = desktop | picker | download | window | cancel | ''（失败）
   */
  const dataURLToBlob = (url) => {
    const m = /^data:([^;,]*)(;base64)?,([\s\S]*)$/i.exec(String(url || ''));
    if (!m) return null;
    const type = m[1] || 'application/octet-stream';
    try {
      const raw = m[2] ? atob(m[3]) : decodeURIComponent(m[3]);
      const bytes = new Uint8Array(raw.length);
      for (let i = 0; i < raw.length; i += 1) bytes[i] = raw.charCodeAt(i) & 0xff;
      return new Blob([bytes], { type });
    } catch (e) { return null; }
  };

  /**
 * 结果长图：把真实结果 DOM 原样拍成一张 PNG（盘面 + 图形 + 解读全文），零第三方依赖。
 *
 * 与 summaryCardPNG 的分工：那张是「盘面小卡」，只有四柱 / 十二宫和五条摘要；
 * 这张是「整份结果」，分享时不用再说「解释在 PDF 里」。
 *
 * 做法：克隆结果节点 → 同文档离屏量出真实高度 → 连同样式塞进 SVG foreignObject
 * → 画进 2 倍 Canvas。不引 html2canvas；图片全走 data:，不联网、不请求外部资源。
 * 导出按当前展开状态：要全文先点「全部展开」；全文超过浏览器单图上限时如实报错，
 * 不缩成一条看不清的窄图。按钮与操作条不进图，图里只留内容。
 */
pp.longImagePNG = async function (node, opt) {
  pp.longImagePNG.lastError = '';
  const fail = (e) => {
    pp.longImagePNG.lastError = (e && e.message) || String(e || '未知错误');
    return '';
  };
  try {
    if (!node || !node.cloneNode) return fail('没有可导出的结果节点');
    const o = opt || {};
    const rectW = node.getBoundingClientRect ? Math.ceil(node.getBoundingClientRect().width) : 0;
    const width = Math.max(360, Math.min(1400, o.width || rectW || 900));
    const clone = node.cloneNode(true);
    // 操作条、追问框、复制桥、提示条、折叠控制都不进图；结果里的宫位星曜按钮是内容，保留
    clone.querySelectorAll('.mp-bar,.mp-askbox,.mp-bridge,.mp-nudge,.exp,.nudge,.no-print,.mp-foldbar,.mp-crash')
      .forEach((n) => n.remove());
    // 折叠段保持当前状态：用户看到的是首句，图里也是首句；要全文先点「全部展开」

    const bg = (() => {
      const c = getComputedStyle(document.body).backgroundColor;
      if (c && c !== 'transparent' && c !== 'rgba(0, 0, 0, 0)') return c;
      // 不写死白：宿主给的是透明底时，跟当前主题的 --bg；再不行用系统画布色
      return getComputedStyle(document.documentElement).getPropertyValue('--bg').trim() || 'Canvas';
    })();
    // 先在本文档里排版量高：类名、变量、深浅色都与用户看到的一致
    const sandbox = document.createElement('div');
    sandbox.className = document.body.className;
    sandbox.style.cssText = `position:fixed;left:-100000px;top:0;width:${width}px;background:${bg};pointer-events:none;z-index:-1;`;
    sandbox.appendChild(clone);
    document.body.appendChild(sandbox);
    const height = Math.max(80, Math.ceil(sandbox.scrollHeight) + 2);
    if (height > 32000) {
      sandbox.remove();
      return fail(`结果展开后约 ${height}px，超过单张图片上限；先收起几段再导出，或改用「存 PDF」`);
    }
    // outerHTML 是 HTML 不是 XML：input / img / br 这些空标签不自闭，SVG 解析器直接拒载
    const html = clone.outerHTML.replace(
      /<(area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)([^>]*)>/gi,
      (m, tag, attrs) => `<${tag}${attrs.replace(/\s*\/$/, '')}/>`,
    );
    sandbox.remove();

    const css = [...document.querySelectorAll('style')].map((s) => s.textContent || '').join('\n')
      // 结果卡的入场动画在 SVG 静态图里不会播放，forwards 会把内容永远停在 opacity:0
      + '\n*{animation:none!important;transition:none!important;scroll-behavior:auto!important}';
    // SVG 是独立文档，:root 上的 CSS 变量不会自己进去；把当前计算出的变量拷到包裹节点
    let vars = '';
    const rootStyle = getComputedStyle(document.documentElement);
    for (const name of rootStyle) {
      if (name && name.startsWith('--')) vars += `${name}:${rootStyle.getPropertyValue(name)};`;
    }
    const cls = esc(`${document.documentElement.className || ''} ${document.body.className || ''}`.trim());
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">`
      + `<style>${css}</style><foreignObject width="100%" height="100%">`
      + `<div xmlns="http://www.w3.org/1999/xhtml" class="${cls}" style="width:${width}px;background:${bg};${vars}">${html}</div>`
      + '</foreignObject></svg>';
    const url = await new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        try {
          const scale = Math.max(1, Math.min(o.scale || 2, 32000 / height, 8000 / width));
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(width * scale);
          canvas.height = Math.round(height * scale);
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = bg;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          const pixels = canvas.width * canvas.height;
          // 全文长图像素很大，PNG 会到几十 MB；超过 8MP 用高质量 JPG，小图仍保留 PNG 的清晰文字
          const data = pixels > 8000000 ? canvas.toDataURL('image/jpeg', 0.92) : canvas.toDataURL('image/png');
          // 全文特别长时浏览器会返回 "data:," 而不是抛错，不能把它当成成功
          if (!data || data === 'data:,' || data.length < 100) reject(new Error(`结果太长（约 ${height}px），超出单张图片上限；可改用「存 PDF」`));
          else resolve(data);
        } catch (e) { reject(e); }
      };
      img.onerror = () => reject(new Error('结果图渲染失败（SVG 未载入）'));
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    });
    return url;
  } catch (e) { return fail(e); }
};

pp.saveDataURL = async function (url, filename) {
    const out = { ok: false, how: '', reason: '' };
    if (!url) { out.reason = '没有可保存的内容'; return out; }
    const name = filename || 'download.png';
    // 先自己解 data:，不走 fetch：宿主 CSP 若没放行 data:，fetch 会静默失败，
    // 后面的 picker / 桌面桥就全部跳过，最后只剩「按了没反应」。
    let blob = dataURLToBlob(url);
    if (!blob) {
      try { blob = await (await fetch(url)).blob(); } catch (e) { blob = null; }
    }
    let objectUrl = '';
    try { if (blob && typeof URL.createObjectURL === 'function') objectUrl = URL.createObjectURL(blob); } catch (e) { objectUrl = ''; }
    const target = objectUrl || url;
    const mediaType = (blob && blob.type) || 'image/png';
    const desktop = (typeof window !== 'undefined' && window.dshDesktop && window.dshDesktop.fileActions) || null;

    // ① 桌面壳：原生另存为。saved 带绝对路径，cancelled 说明用户真的取消了。
    if (desktop && typeof desktop.save === 'function') {
      try {
        const res = await desktop.save({ url: target, name, mediaType, mode: 'saveAs' });
        if (res && res.status === 'saved') {
          out.ok = true; out.how = 'desktop'; out.path = res.path || '';
          return out;
        }
        if (res && res.status === 'cancelled') { out.how = 'cancel'; out.reason = '已取消'; return out; }
        // requested：浏览器已接管下载（Web 端语义），不要再走后面的 <a download>，
        // 否则一次点击会触发两次保存、还拿不到真实完成状态。
        if (res && res.status === 'requested') { out.ok = true; out.how = 'download'; out.reason = '已交给浏览器下载'; return out; }
        out.reason = (res && (res.reason || res.message)) || '桌面宿主未完成保存';
      } catch (e) {
        out.reason = (e && e.message) || String(e);
      }
    }

    // ② 普通浏览器：只有不在桌面壳里才用 picker。内嵌页的 picker 可能“假存在”，
    //    调用即 AbortError，用户看不到任何窗口，却被告知“已取消”。
    const embedded = !!desktop || (typeof navigator !== 'undefined' && /Electron/i.test(navigator.userAgent || ''));
    if (!embedded && blob && typeof window !== 'undefined' && typeof window.showSaveFilePicker === 'function') {
      try {
        const ext = (name.split('.').pop() || 'png').toLowerCase();
        const handle = await window.showSaveFilePicker({
          suggestedName: name,
          types: [{ description: ext.toUpperCase() + ' 文件', accept: { [mediaType]: ['.' + ext] } }],
        });
        const w = await handle.createWritable();
        await w.write(blob);
        await w.close();
        out.ok = true; out.how = 'picker';
        return out;
      } catch (e) {
        if (e && e.name === 'AbortError') { out.reason = '已取消'; out.how = 'cancel'; return out; }
        out.reason = (e && e.message) || String(e);
        if (e && e.name === 'SecurityError') { out.reason = '宿主不允许另存为'; }
      }
    }

    // ③ 常规下载。对象 URL 不要立刻 revoke，否则 Chromium 还没开始读就被掐断。
    try {
      const a = document.createElement('a');
      a.href = target;
      a.download = name;
      a.rel = 'noopener';
      document.body.appendChild(a);
      a.click();
      a.remove();
      if (objectUrl) setTimeout(() => { try { URL.revokeObjectURL(objectUrl); } catch (e) {} }, 30000);
      out.ok = true; out.how = 'download';
      return out;
    } catch (e) {
      out.reason = '浏览器下载不可用：' + ((e && e.message) || String(e));
    }

    try {
      const w = window.open('', '_blank');
      if (w && w.document) {
        w.document.title = name;
        const h = w.document.createElement('p');
        h.textContent = '右键图片 →「图片另存为」即可保存：' + name;
        h.style.cssText = 'font:14px/1.7 system-ui,sans-serif;margin:12px';
        const img = w.document.createElement('img');
        img.src = url;
        img.alt = name;
        img.style.cssText = 'max-width:100%;display:block;margin:0 12px 12px';
        w.document.body.style.margin = '0';
        w.document.body.appendChild(h);
        w.document.body.appendChild(img);
        out.how = 'window';
        out.reason = out.reason || '宿主未提供下载通道';
        return out;
      }
    } catch (e) { /* 弹窗也被拦了，落到下面统一回报 */ }

    if (objectUrl) { try { URL.revokeObjectURL(objectUrl); } catch (e) {} }
    out.reason = out.reason || '宿主拦住了一切保存方式，可以改用「存 PDF」';
    return out;
  };

/* ── 双盘对比：当前八字与另一人的八字并排看 ─────────────────────────
 *
 * 只比机械口径（四柱、日主、强弱、喜用、五行分量），不下「合不合适」的断语：
 * 比较结果写成差异与互补，判断留给人。计算二次排盘走 window.Engine.compute，
 * 与主流程同一套引擎，不复制任何命理规则。
 */
pp.compareHTML = function (r) {
  pp._cmpBase = r || null;
  if (!r || r.system !== 'bazi') return '';
  return `<section class="mp-cmp" aria-label="双盘对比">
    <div class="mp-cmp-hd"><b>双盘对比</b><span>填另一人的生辰，并排看两个八字的差异与互补</span><i>机械口径 · 不下合婚断语</i></div>
    <div class="mp-cmp-form">
      <label>对方生辰 <input type="text" inputmode="numeric" data-cmp-date placeholder="1995-01-01" maxlength="10" autocomplete="off" aria-label="对方出生日期"></label>
      <label>时刻 <input type="text" inputmode="numeric" data-cmp-time placeholder="09:30" maxlength="5" autocomplete="off" aria-label="对方出生时刻"></label>
      <label>性别 <select data-cmp-gender aria-label="对方性别"><option value="male">男</option><option value="female">女</option></select></label>
      <button type="button" class="mp-cmp-go" data-cmp-go>对比</button>
      <span class="mp-cmp-msg" role="status" aria-live="polite"></span>
    </div>
    <div class="mp-cmp-out" data-cmp-out></div>
  </section>`;
};

const CMP_ELC = { 木: 'wood', 火: 'fire', 土: 'earth', 金: 'metal', 水: 'water' };
const CMP_WX = ['木', '火', '土', '金', '水'];
const CMP_SHENG = { 木: '火', 火: '土', 土: '金', 金: '水', 水: '木' };
const CMP_KE = { 木: '土', 土: '水', 水: '火', 火: '金', 金: '木' };

/** 日主五行之间的关系说法：同 / 我生 / 生我 / 我克 / 克我 */
function cmpRelation(a, b) {
  if (!a || !b) return '';
  if (a === b) return '同属' + a;
  if (CMP_SHENG[a] === b) return `${a}生${b}`;
  if (CMP_SHENG[b] === a) return `${b}生${a}`;
  if (CMP_KE[a] === b) return `${a}克${b}`;
  if (CMP_KE[b] === a) return `${b}克${a}`;
  return '';
}

pp.compareBodyHTML = function (a, b) {
  if (!a || !b || !a.pillars || !b.pillars) return '';
  const ELC = CMP_ELC;
  const four = (r) => ['year', 'month', 'day', 'hour'].map((k) => (r.pillars[k] ? `${r.pillars[k].stem}${r.pillars[k].branch}` : '—')).join('　');
  const ysOf = (r) => (r.frame && r.frame.yongshen) || {};
  const card = (r, tag, cls, label) => {
    const dm = r.dayMaster || {};
    const ys = ysOf(r);
    const fav = ys.favor || [];
    const avo = ys.avoid || [];
    const neu = (Array.isArray(ys.neutral) ? ys.neutral : [])
      .map((x) => (typeof x === 'string' ? x : (x && x.element) || ''))
      .filter(Boolean);
    const sex = r.input && r.input.gender === 'male' ? '乾造' : '坤造';
    return `<div class="cmp-p ${cls}">
      <div class="cmp-p-h"><span class="cmp-badge">${tag}</span><b>${esc(label)}</b><em>${esc(sex)}</em></div>
      <div class="cmp-pz">${esc(four(r))}</div>
      <div class="cmp-pm"><b class="wx-${ELC[dm.element] || 'earth'}">${esc((dm.stem || '') + (dm.element || ''))}</b><span>日主</span><i>${esc((r.strength && r.strength.level) || '')}</i></div>
      <div class="cmp-ys">
        ${fav.length ? `<span class="fav">喜 ${esc(fav.join(' '))}</span>` : ''}
        ${avo.length ? `<span class="avo">忌 ${esc(avo.join(' '))}</span>` : ''}
        ${neu.length ? `<span class="neu">中 ${esc(neu.join(' '))}</span>` : ''}
      </div>
    </div>`;
  };
  const wa = CMP_WX.map((e) => Number(a.wuxing[e]) || 0);
  const wb = CMP_WX.map((e) => Number(b.wuxing[e]) || 0);
  const ta = wa.reduce((x, y) => x + y, 0) || 1;
  const tb = wb.reduce((x, y) => x + y, 0) || 1;
  const pa = wa.map((v) => v / ta);
  const pb = wb.map((v) => v / tb);
  const maxP = Math.max(...pa, ...pb) || 1;
  const rows = CMP_WX.map((e, i) => `<div class="cmp-wx-row">
      <b class="wx-${ELC[e]}">${e}</b>
      <div class="cmp-wx-bars">
        <div class="cmp-wx-bar a"><i style="width:${((pa[i] / maxP) * 100).toFixed(1)}%;background:var(--wx-${ELC[e]})"></i></div>
        <div class="cmp-wx-bar b"><i style="width:${((pb[i] / maxP) * 100).toFixed(1)}%;background:var(--wx-${ELC[e]})"></i></div>
      </div>
      <span class="cmp-wx-num"><em class="a">${Math.round(pa[i] * 100)}%</em><em class="b">${Math.round(pb[i] * 100)}%</em></span>
    </div>`).join('');

  // 五行分布余弦相似度：只看形状像不像，不是吉凶
  const dot = pa.reduce((s, v, i) => s + v * pb[i], 0);
  const na = Math.sqrt(pa.reduce((s, v) => s + v * v, 0)) || 1;
  const nb = Math.sqrt(pb.reduce((s, v) => s + v * v, 0)) || 1;
  const sim = Math.round((dot / (na * nb)) * 100);
  const simWord = sim >= 92 ? '结构非常接近' : sim >= 78 ? '结构相近' : sim >= 60 ? '各有侧重' : '分布差异明显';

  const dmA = (a.dayMaster && a.dayMaster.element) || '';
  const dmB = (b.dayMaster && b.dayMaster.element) || '';
  const rel = cmpRelation(dmA, dmB);
  const top = (arr) => CMP_WX[arr.indexOf(Math.max(...arr))];
  const topA = top(wa), topB = top(wb);
  const favA = ysOf(a).favor || [], favB = ysOf(b).favor || [];
  const avoA = ysOf(a).avoid || [], avoB = ysOf(b).avoid || [];
  const helpAB = favA.filter((e) => e === topB);
  const helpBA = favB.filter((e) => e === topA);
  const clashAB = avoA.filter((e) => e === topB);
  const clashBA = avoB.filter((e) => e === topA);

  const notes = [];
  notes.push(`<div class="cmp-note"><b>日主</b><span>甲 ${esc(dmA)} · 乙 ${esc(dmB)}${rel ? `，${esc(rel)}` : ''}；${a.strength && b.strength ? `强弱为 甲${esc(a.strength.level)} / 乙${esc(b.strength.level)}` : ''}</span></div>`);
  notes.push(`<div class="cmp-note"><b>五行</b><span>分布相似度 ${sim}%（${simWord}）；最旺的一行 甲为${esc(topA)}、乙为${esc(topB)}</span></div>`);
  if (helpAB.length || helpBA.length) {
    const parts = [];
    if (helpAB.length) parts.push(`甲喜${esc(helpAB.join(' '))}，恰是乙最旺的一行`);
    if (helpBA.length) parts.push(`乙喜${esc(helpBA.join(' '))}，恰是甲最旺的一行`);
    notes.push(`<div class="cmp-note g"><b>互补</b><span>${parts.join('；')}</span></div>`);
  }
  if (clashAB.length || clashBA.length) {
    const parts = [];
    if (clashAB.length) parts.push(`甲忌${esc(clashAB.join(' '))}，而乙这一行最旺`);
    if (clashBA.length) parts.push(`乙忌${esc(clashBA.join(' '))}，而甲这一行最旺`);
    notes.push(`<div class="cmp-note r"><b>相冲</b><span>${parts.join('；')}</span></div>`);
  }

  // ── 逐项对照解读：每项都从两盘实际取值出发，给一句能拿来观察的白话，不下定论 ──
  const SEASON_EL = { 寅: '木', 卯: '木', 巳: '火', 午: '火', 申: '金', 酉: '金', 亥: '水', 子: '水', 辰: '土', 戌: '土', 丑: '土', 未: '土' };
  const catOf = (r) => {
    const lv = String((r.strength && r.strength.level) || '');
    if (lv === '身强' || lv === '偏强') return 'strong';
    if (lv === '身弱' || lv === '偏弱') return 'weak';
    return 'mid';
  };
  const catA = catOf(a), catB = catOf(b);
  const lvA = esc((a.strength && a.strength.level) || '—');
  const lvB = esc((b.strength && b.strength.level) || '—');
  const yinYang = (r) => (r.dayMaster && r.dayMaster.yinYang) || '';
  const dmCell = (r) => `${esc((r.dayMaster && (r.dayMaster.stem + r.dayMaster.element)) || '—')}<span class="pp-dim"> ${esc(yinYang(r))}</span>`;
  let relSay = '';
  if (dmA && dmB) {
    if (dmA === dmB) relSay = '日主五行相同：思路与反应方式容易接近，也容易在同一处同时较劲。';
    else if (CMP_SHENG[dmA] === dmB) relSay = `${dmA}生${dmB}：甲的五行生乙，甲容易先付出、带一带乙；也留意别让一个人一直托着另一个人。`;
    else if (CMP_SHENG[dmB] === dmA) relSay = `${dmB}生${dmA}：乙的五行生甲，乙容易先付出、带一带甲；也留意别让一个人一直托着另一个人。`;
    else if (CMP_KE[dmA] === dmB) relSay = `${dmA}克${dmB}：甲在这段关系里更容易拿主意、定节奏；乙的感受记得多问一句。`;
    else if (CMP_KE[dmB] === dmA) relSay = `${dmB}克${dmA}：乙在这段关系里更容易拿主意、定节奏；甲的感受记得多问一句。`;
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

  const seasonA = SEASON_EL[(a.pillars.month && a.pillars.month.branch) || ''] || '';
  const seasonB = SEASON_EL[(b.pillars.month && b.pillars.month.branch) || ''] || '';
  const monthA = (a.pillars.month && a.pillars.month.branch) || '';
  const monthB = (b.pillars.month && b.pillars.month.branch) || '';
  const monthSay = seasonA && seasonB && monthA && monthB
    ? (seasonA === seasonB
      ? `同生${seasonA}旺的季节：起手的气候一样，习惯与节奏容易接近。`
      : `甲生${seasonA}旺之季、乙生${seasonB}旺之季：各自成势的季节不同，做事节奏与偏好天然不一样，多互相解释一句。`)
    : '';

  const topSay = (() => {
    if (!topA || !topB) return '';
    if (topA === topB) return `两边最旺的都是${topA}：这一行上容易同频，也容易一起过旺；两个人都缺的那一行要另外补。`;
    const flow = CMP_SHENG[topA] === topB ? `甲旺的${topA}正好生乙旺的${topB}，甲的用力容易托到乙身上`
      : CMP_SHENG[topB] === topA ? `乙旺的${topB}正好生甲旺的${topA}，乙的用力容易托到甲身上`
        : CMP_KE[topA] === topB ? `甲旺的${topA}克乙旺的${topB}，两边的强项会互相顶，讲清边界更要紧`
          : CMP_KE[topB] === topA ? `乙旺的${topB}克甲旺的${topA}，两边的强项会互相顶，讲清边界更要紧`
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
  const geA0 = (a.frame && a.frame.primary && a.frame.primary.name) || '';
  const geB0 = (b.frame && b.frame.primary && b.frame.primary.name) || '';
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
    { k: '月令', a: `${esc(monthA)}（${esc(seasonA)}旺）`, b: `${esc(monthB)}（${esc(seasonB)}旺）`, say: monthSay },
    { k: '最旺五行', a: `<b class="wx-${ELC[topA] || ''}">${esc(topA)}</b>`, b: `<b class="wx-${ELC[topB] || ''}">${esc(topB)}</b>`, say: topSay, key: 'top' },
    { k: '喜用', a: esc(joinWx(favA) || '—'), b: esc(joinWx(favB) || '—'), say: favSay, tone: 'g' },
    { k: '所忌', a: esc(joinWx(avoA) || '—'), b: esc(joinWx(avoB) || '—'), say: avoSay, tone: 'r' },
    { k: '格局', a: esc(geA0 || '以外格看'), b: esc(geB0 || '以外格看'), say: geSay },
    { k: '五行结构', a: '—', b: '—', say: `分布相似度 ${sim}%，${simSay}`, skipCols: true, tone: sim >= 78 ? 'g' : '' },
  ].filter((it) => it.say || it.k);
  // 最旺五行那一列的 b 标签要自己带颜色：CMP 的 .cmp-ij-v.a b 只给甲上金；乙沿用五行色即可
  const itemsHTML = `<div class="cmp-ij">
    <div class="cmp-ij-hd"><b>逐项对照解读</b><span>按两盘的实际取值逐项说，给的是可以拿来观察的方向，不是定论</span></div>
    <div class="cmp-ij-head"><span>项目</span><span>甲 · 本盘</span><span>乙 · 对比盘</span></div>
    ${items.map((it) => `<div class="cmp-ij-row"><span class="cmp-ij-k">${esc(it.k)}</span>${
      it.skipCols ? '<span class="cmp-ij-v a" data-tag="甲">—</span><span class="cmp-ij-v b" data-tag="乙">—</span>'
        : `<span class="cmp-ij-v a" data-tag="甲">${it.a}</span><span class="cmp-ij-v b" data-tag="乙">${it.b}</span>`
    }${it.say ? `<span class="cmp-ij-say${it.tone ? ' ' + it.tone : ''}">${esc(it.say)}</span>` : ''}</div>`).join('')}
  </div>`;

  return `<div class="cmp-grid">${card(a, '甲', 'a', '本盘')}${card(b, '乙', 'b', '对比盘')}</div>
    <div class="cmp-wx">
      <div class="cmp-wx-h"><b>五行分布对比</b><span><i></i>甲 <i class="b"></i>乙</span></div>
      ${rows}
    </div>
    <div class="cmp-notes">${notes.join('')}</div>
    ${itemsHTML}
    <p class="cmp-foot">※ 以上只做两盘五行、喜忌与结构的机械对照，不是合婚结论；五行分量按本盘合计折算百分比，两根条按两人中的最大占比统一标尺。</p>`;
};

/** 点击「对比」：读表单、排第二张八字盘、渲染对比。委托在 document 上，面板与单页共用一份。 */
if (typeof document !== 'undefined' && typeof document.addEventListener === 'function' && !pp._cmpBound) {
  pp._cmpBound = true;
  document.addEventListener('click', (e) => {
    const btn = e.target && e.target.closest ? e.target.closest('[data-cmp-go]') : null;
    if (!btn) return;
    const host = btn.closest('.mp-cmp');
    if (!host) return;
    const msg = host.querySelector('.mp-cmp-msg');
    const outBox = host.querySelector('[data-cmp-out]');
    const say = (t) => { if (msg) msg.textContent = t || ''; };
    const base = pp._cmpBase;
    const E = (typeof window !== 'undefined' && window.Engine) || null;
    if (!base || base.system !== 'bazi') { say('当前结果不是八字，无法对比'); return; }
    if (!E || typeof E.compute !== 'function') { say('引擎尚未就绪，稍后再点一次'); return; }
    const dEl = host.querySelector('[data-cmp-date]');
    const tEl = host.querySelector('[data-cmp-time]');
    const gEl = host.querySelector('[data-cmp-gender]');
    const dateRaw = dEl ? String(dEl.value || '').trim() : '';
    let date = '';
    const dm = /^(\d{4})[-/.]?(\d{1,2})[-/.]?(\d{1,2})$/.exec(dateRaw);
    if (dm) {
      const y = Number(dm[1]), mo = Number(dm[2]), dd = Number(dm[3]);
      const probe = new Date(Date.UTC(y, mo - 1, dd));
      if (y >= 1900 && y <= 2100 && probe.getUTCMonth() === mo - 1 && probe.getUTCDate() === dd) {
        date = `${y}-${String(mo).padStart(2, '0')}-${String(dd).padStart(2, '0')}`;
      }
    }
    if (!date) { say('对方出生日期按 1995-01-01 这样填'); return; }
    const time = (tEl && /^\d{1,2}:\d{2}/.test(tEl.value)) ? tEl.value : '12:00';
    const gender = (gEl && gEl.value) || 'male';
    say('正在排第二张盘…');
    let b = null;
    try {
      b = E.compute({ system: 'bazi', datetime: `${date}T${time}`, gender, trueSolar: true, lateZi: true });
    } catch (err) { b = null; }
    if (!b || !b.pillars) { say('对方这张盘没排出来，检查日期是否有效'); return; }
    if (outBox) outBox.innerHTML = pp.compareBodyHTML(base, b); // html-sink:ok 由 compareBodyHTML 转义拼装
    say(`已按 ${date} ${time} 排出对比盘`);
  });
}

  /* ── 落款的两件事：二维码显隐、手动检查更新 ───────────────────────
   *
   * 全插件只有这里会往外发一次请求，而且必须由用户点了才发：这是本地离线工具，
   * 定时轮询会让「一个不联网的东西」莫名其妙往外连，失败还得有人收拾。
   * 失败一律静默（清空提示），不弹窗、不留红字，也不写任何错误号。
   */
  const SIG_REG = 'https://registry.npmjs.org/dsh-metaphysics/latest';
  /* 落款 HTML 单独取一份：由 __MPCompose 的 sign 段拼在报告最末（折叠区之外），
   * 保证「每份报告都有一处落款、且只有一处、默认就看得见」。 */
  pp.signatureHTML = function (now) {
    const ver = (window && window.__MP_VER) ? String(window.__MP_VER).trim() : '';
    const wx = pp.wxQrLive(now);
    return `<div class="mp-sig">
        <span class="mp-sig-brand">烛微命盘${ver ? `<i>v${esc(ver)}</i>` : ''}</span>
        <button type="button" class="mp-sig-btn" data-mp-qr="qq" aria-expanded="false">腾讯频道 pd48189034 · 看二维码</button>
        ${wx
          ? '<button type="button" class="mp-sig-btn" data-mp-qr="wx" aria-expanded="false">微信群 · 看二维码</button>'
          : `<span class="mp-sig-note">微信群二维码已过期（${MP_SIG_WX_UNTIL} 前有效），长期入口是腾讯频道</span>`}
        <button type="button" class="mp-sig-btn" data-mp-chk>检查更新</button>
        <span class="mp-sig-msg" role="status" aria-live="polite"></span>
        <div class="mp-sig-qr" data-qr-for="qq"><img src="${MP_SIG_QR}" alt="腾讯频道「烛微命盘」二维码，频道号 pd48189034" width="132" height="132" loading="lazy"><span>微信或 QQ 扫一扫，加入频道；也可以在腾讯频道里直接搜 pd48189034。</span></div>
        ${wx ? `<div class="mp-sig-qr" data-qr-for="wx"><img src="${MP_SIG_WX_QR}" alt="微信群「dsh-metaphysics」群二维码，${MP_SIG_WX_UNTIL} 前有效" width="240" height="240" loading="lazy"><span>微信扫一扫进群；群码 7 天有效，过期后走腾讯频道。</span></div>` : ''}
      </div>`;
  };
  /* 群码按本地日期判活：传日期字符串可复现任意一天，测试与排错都靠它。 */
  pp.wxQrLive = function (now) {
    let day;
    if (typeof now === 'string' && /^\d{4}-\d{2}-\d{2}/.test(now)) day = now.slice(0, 10);
    else {
      const d = now instanceof Date ? now : new Date(now === undefined ? Date.now() : now);
      if (isNaN(d.getTime())) return true;
      day = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    }
    return day <= MP_SIG_WX_UNTIL;
  };
  const verCmp = (a, b) => {
    const pa = String(a).split('.').map((n) => parseInt(n, 10) || 0);
    const pb = String(b).split('.').map((n) => parseInt(n, 10) || 0);
    for (let i = 0; i < Math.max(pa.length, pb.length); i += 1) {
      const d = (pa[i] || 0) - (pb[i] || 0);
      if (d) return d > 0 ? 1 : -1;
    }
    return 0;
  };
  pp.checkUpdate = function (msgEl, btn) {
    const ver = (window && window.__MP_VER) ? String(window.__MP_VER).trim() : '';
    const say = (t) => { if (msgEl) msgEl.textContent = t || ''; };
    const f = (window && typeof window.fetch === 'function') ? window.fetch
      : (typeof fetch === 'function' ? fetch : null);
    if (!f) return say('');
    if (btn) btn.disabled = true;
    say('正在查…');
    let ctrl = null;
    try { ctrl = new AbortController(); } catch (e) { ctrl = null; }
    const timer = setTimeout(() => { try { if (ctrl) ctrl.abort(); } catch (e) {} }, 8000);
    const done = (t) => { clearTimeout(timer); if (btn) btn.disabled = false; say(t); };
    let p;
    try {
      p = f(SIG_REG, ctrl ? { cache: 'no-store', signal: ctrl.signal } : { cache: 'no-store' });
    } catch (e) { return done(''); }
    p.then((r) => (r && r.ok ? r.json() : null))
      .then((j) => {
        const latest = j && j.version ? String(j.version) : '';
        if (!latest) return done('');
        if (!ver) return done(`最新 v${latest}`);
        // 只有「远端比本地新」才提示升级；同版本、或本地比远端新（测试版）都按已最新处理
        if (verCmp(latest, ver) > 0) return done(`v${latest} 可用，重装插件后生效`);
        return done(`已是最新（v${ver}）`);
      })
      .catch(() => done(''));
  };
  // 宿主与测试里的 document 可能是残缺替身：没有 addEventListener 就什么都不绑，
  // 判定「这个环境能不能托管事件」而不是「有没有 document 这个名字」
  if (typeof document !== 'undefined' && document && typeof document.addEventListener === 'function' && !window.__MP_SIG_BOUND) {
    window.__MP_SIG_BOUND = true;
    document.addEventListener('click', (e) => {
      const q = e.target && e.target.closest ? e.target.closest('[data-mp-qr]') : null;
      if (q) {
        const row = q.parentElement && q.parentElement.querySelector(`.mp-sig-qr[data-qr-for="${q.getAttribute('data-mp-qr')}"]`);
        if (row) {
          const on = !row.classList.contains('on');
          if (typeof row.classList.toggle === 'function') row.classList.toggle('on', on);
          q.setAttribute('aria-expanded', on ? 'true' : 'false');
        }
        return;
      }
      const k = e.target && e.target.closest ? e.target.closest('[data-mp-chk]') : null;
      if (k) {
        const msg = k.parentElement && k.parentElement.querySelector('.mp-sig-msg');
        pp.checkUpdate(msg, k);
      }
    });
  }
})();

