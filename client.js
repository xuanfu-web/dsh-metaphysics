window.__ModuleLoader__.load({id:"dsh-metaphysics",version:"0.92.0",factory(ra){const Ft=(function(){try{return ra("react")}catch{return globalThis.React}})();if(!Ft)return{inject:[],apply(){}};const d=Ft.createElement,ii={bazi:"client.chart.js",ziwei:"client.chart.js",hepan:"client.chart.js",trend:"client.chart.js",name:"client.name.js",fengshui:"client.fengshui.js",liuyao:"client.liuyao.js",meihua:"client.liuyao.js",qimen:"client.qimen.js",daliuren:"client.daliuren.js",tarot:"client.tarot.js",almanac:"client.almanac.js",convert:"client.convert.js",zeri:"client.zeri.js",chenggu:"client.chenggu.js",xiaoliuren:"client.xiaoliuren.js",qian:"client.qian.js",guanyin:"client.guanyin.js",star:"client.star.js",astro:"client.astro.js",mbti:"client.mbti.js",constitution:"client.constitution.js",wuyunliuqi:"client.wuyunliuqi.js",taiyi:"client.taiyi.js"},ri={"client.chart.js":["core","interpret"],"client.report.js":["core"],"client.prose.js":["core"],"client.overview.js":["core","interpret"],"client.name.js":["core"],"client.fengshui.js":["core"],"client.liuyao.js":["core","interpret"],"client.qimen.js":["core","interpret"],"client.daliuren.js":["core","interpret"],"client.tarot.js":["core","interpret"],"client.almanac.js":["core"],"client.convert.js":["core"],"client.zeri.js":["core"],"client.chenggu.js":["core"],"client.xiaoliuren.js":["core"],"client.qian.js":["core"],"client.guanyin.js":["core"],"client.star.js":["core"],"client.astro.js":["core"],"client.mbti.js":["core"],"client.constitution.js":["core"],"client.wuyunliuqi.js":["core"],"client.taiyi.js":["core"]},rr={core:"client.shared.js",interpret:"client.shared-interpret.js"},oi=[{key:"general",label:"综合",dim:null,focus:""},{key:"wealth",label:"财运",dim:"work",focus:"钱财进出的落点主要看「工作与职业选择」与「事业发展」这两条。"},{key:"career",label:"事业",dim:"career",focus:"事业发展这条与你的问题最直接。"},{key:"love",label:"感情",dim:"love",focus:"感情这条与你的问题最直接。"},{key:"health",label:"健康",dim:"health",focus:"健康这条与你的问题最直接；下面只作提醒，不作任何诊断。"},{key:"study",label:"学业",dim:"career",focus:"学业与考试更贴近「事业发展」这条，讲的是长期积累与阶段进展。"},{key:"travel",label:"出行",dim:"overall",focus:"出行与迁动更贴近「整体运势」这条，看的是当下这一段的大环境。"}];window.__MP_VER="0.92.0",window.__MPGroups=[{title:"问一件事",hint:"心里有一件具体的事，起一卦再决定",items:[{k:"liuyao",label:"六爻",tip:"问一件具体事，最接地气"},{k:"tarot",label:"塔罗",tip:"抽牌看选择"},{k:"meihua",label:"梅花",tip:"见闻起卦"},{k:"xiaoliuren",label:"小六壬",tip:"掐指一算"},{k:"qian",label:"福签",tip:"今天抽一支"},{k:"guanyin",label:"灵签",tip:"一事一签，可重摇"}]},{title:"看一个人",hint:"看自己或身边人的性情与格局",items:[{k:"bazi",label:"八字",tip:"看这人一辈子的大盘"},{k:"ziwei",label:"紫微",tip:"分宫细看哪方面顺哪方面堵"},{k:"hepan",label:"合盘",tip:"两人合不合"},{k:"mbti",label:"人格",tip:"16 型问卷"},{k:"constitution",label:"体质",tip:"九种体质"},{k:"trend",label:"人生K",tip:"一生走势",wide:!0}]},{title:"查日子",hint:"挑时间、换农历，看一年的气与方位",items:[{k:"almanac",label:"黄历",tip:"今日宜忌"},{k:"zeri",label:"择日",tip:"挑好日子"},{k:"convert",label:"农历",tip:"公历农历"},{k:"wuyunliuqi",label:"运气",tip:"一年大势"},{k:"fengshui",label:"风水",tip:"房屋朝向"},{k:"name",label:"起名",tip:"八字选字"}]},{title:"古籍考据",hint:"古法三式与整年气运：偏研究向，日常咨询少用",items:[{k:"qimen",label:"奇门",tip:"看方位时机"},{k:"daliuren",label:"六壬",tip:"占事断来意"},{k:"taiyi",label:"太乙",tip:"积年推局"}]}],window.__MP_UNRELEASED=0;const X={};X.DIRECTIONS=oi,X.compute=()=>{throw new Error("命理引擎尚未加载")};const si=Object.create(null),_n=Object.create(null);function or(o){return ii[o]||ii.bazi||"client.chart.js"}const pi=()=>typeof performance<"u"&&performance.now?performance.now():Date.now(),li={},Qt=Object.create(null);function di(o){if(li[o])return Promise.resolve();if(!Qt[o]){const s=rr[o];Qt[o]=ra.async(`./${s}`).then(()=>{const T=globalThis.__MP_SHARED_READY__;if(!T||T[o]!==!0)throw new Error(`命理引擎共享分块 ${s} 未注册`);li[o]=!0}).catch(T=>{throw Qt[o]=null,T})}return Qt[o]}async function sr(o){const s=ri&&ri[o]||["core"];await di("core"),s.includes("interpret")&&await di("interpret")}async function pr(o){const s=or(o);let T=si[s];const se=!!T,me=pi();if(!T){if(!ra||typeof ra.async!="function")throw new Error("当前宿主不支持客户端分块加载（require.async 缺失），请升级 DeepSeek Harness");await sr(s);let ie=_n[s];ie||(ie=ra.async(`./${s}`).then(ce=>{const pe=ce&&(ce.Engine||ce.default);if(!pe||typeof pe.compute!="function")throw new Error(`命理引擎分块 ${s} 未返回 Engine`);return si[s]=pe,pe}),_n[s]=ie,ie.catch(()=>{}).then(()=>{delete _n[s]})),T=await ie}for(const ie of Object.keys(T))T[ie]!==void 0&&(X[ie]=T[ie]);return Array.isArray(X.DIRECTIONS)||(X.DIRECTIONS=oi),window.Engine=X,window.__MP_ENGINE_READY__=!0,window.__MP_LAST_LOAD={tab:o,chunk:s,cached:se,ms:Math.round((pi()-me)*10)/10},X}window.__mpEnsureEngine=pr,window.Engine=X,(function(){const o={liuyao:!0,meihua:!0,daliuren:!0,tarot:!0},s=re=>!!o[re],T={general:"other",wealth:"business",career:"career",love:"love",health:"other",study:"career",travel:"action"},se=re=>T[re]||"other",me="#ffffff",ie="#1c1a15";function ce(re){const O=String(re??"").match(/rgba?\(([^)]+)\)/i);if(!O)return null;const ee=O[1].split(/[,\s/]+/).filter(Boolean).map(Number);return ee.length<3||ee.slice(0,3).some(de=>!Number.isFinite(de))||ee.length>3&&Number.isFinite(ee[3])&&ee[3]<.95?null:[ee[0],ee[1],ee[2]]}function pe(re){const O=String(re||"").replace("#",""),ee=O.length===3?O.split("").map(de=>de+de).join(""):O;return/^[0-9a-f]{6}$/i.test(ee)?[0,2,4].map(de=>parseInt(ee.slice(de,de+2),16)):null}function Ae(re){const O=ee=>{const de=ee/255;return de<=.03928?de/12.92:Math.pow((de+.055)/1.055,2.4)};return .2126*O(re[0])+.7152*O(re[1])+.0722*O(re[2])}function Te(re,O){const ee=Ae(re),de=Ae(O),qe=Math.max(ee,de),Se=Math.min(ee,de);return(qe+.05)/(Se+.05)}function Ve(re){const O=typeof re=="string"?ce(re):re;return O?Te(O,pe(me))>=Te(O,pe(ie))?me:ie:""}function Ie(re){const O=String(re??"").trim();if(!O)return{lines:null,warning:""};const ee=O.split(/[^0-9]+/).filter(Boolean).map(Number),de=ee.filter(qe=>![6,7,8,9].includes(qe));return ee.length===6&&de.length===0?{lines:ee,warning:""}:{lines:null,warning:ee.length!==6?`爻值需要正好 6 个数字（当前 ${ee.length} 个），本次按随机摇卦。`:`爻值只能是 6/7/8/9（收到 ${de.join("/")}），本次按随机摇卦。`}}function Ue(re){const O=String(re??"").trim();if(!O)return null;const ee=Number(O);return Number.isFinite(ee)?ee:null}function ze(re){const O=re instanceof Date?re:new Date,ee=de=>String(de).padStart(2,"0");return`${O.getFullYear()}-${ee(O.getMonth()+1)}-${ee(O.getDate())}`}window.__MPCore={NEED_ASK:o,needAsk:s,parseLines:Ie,toNumber:Ue,parseRGB:ce,hexToRGB:pe,luminance:Ae,contrastRatio:Te,pickOnColor:Ve,ON_DARK:me,ON_LIGHT:ie,kindOfDirection:se,todayStamp:ze}})(),(function(){const o=`
.mp-cmp,.mp-br,.pp,.mp-it,.mp-al,.mp-cg,.mp-cl,.mp-cli,.mp-kline,.mp-mb,.mp-mb-paper,.mp-nm,.mp-quick,.mp-cdiff,.mp-shadow,.mp-trace-card,.mp-trace-layer,.mp-prof,.mp-ty,.mp-wl,.zw-map,.mp-zw-tags,.mp-env,.mp-env-head{--ink:#1b1b1b;--ink2:#3f3a33;--muted:#6f6a60;--label:#696356;--faint:#726b5c;
  --line:#c8c1b2;--dimline:#b9b2a4;--hair:#e9e2d3;

  --bg:#f4f2ec;--card:#fdfdfb;--band:#f7f5ef;--hover:#eeece5;--hover2:#e6e4dc;
  --tri:#eef0ea;--soul:#f7ece9;--sel:#f5efe9;--link:#f0efe9;
  --red:#a02c26;--red-rgb:160,44,38;--env-good:#2f6b4f;--env-warn:#7d5410;--env-alt:#3a5570;--lu:#3d5a52;--lu-rgb:61,90,82;
  --quan:#6e5a2e;--quan-rgb:110,90,46;--ke:#3a5568;--ke-rgb:58,85,104;--ji:#a02c26;
  --br-good:#4c7a5c;--br-bad:#9c5b56;--on-accent:#fff;--gold:#a72c23;--panel2:#f8f3e9;--dim:#6f6a60;--good:#1f6f3f;--warn:#8a5a00;--cg-on:#14130f;--wx-wood:#176d3f;--wx-fire:#a02222;--wx-earth:#683f27;--wx-metal:#7d6f12;--wx-water:#18558b;
  --tg-bi:#4e5d6b;--tg-shi:#55685c;--tg-cai:#6e5a2e;--tg-guan:#8a4a42;--tg-yin:#5d5570;

  --ink3:#726b5c;--fx:"Kaiti SC",KaiTi,"STKaiti","Songti SC",serif;--sans:system-ui,-apple-system,"Microsoft YaHei",sans-serif;--kai:"Kaiti SC",KaiTi,"STKaiti",serif;
  --shadow:0 1px 2px rgba(35,28,18,.05),0 18px 40px -30px rgba(35,28,18,.42);

    --dur:150ms;--dur-fast:100ms;--ease:cubic-bezier(.32,.72,.24,1);
    --r-sm:6px;--r-md:10px;--r-lg:14px;

    --cg-top-a:#c9a227;--cg-top-b:#e6b84c;--cg-good-a:#2e7d5b;--cg-good-b:#4caf87;--cg-mid-a:#5b6b9d;--cg-mid-b:#7d8fc4;--cg-weak-a:#a1702d;--cg-weak-b:#c9924f;--cg-low-a:#8a4a4a;--cg-low-b:#b06a6a;
    --glow:0 0 0 1px rgba(var(--lu-rgb),.25),0 0 12px rgba(var(--lu-rgb),.12)}

.pp{border:1px solid var(--line);background:var(--bg);color:var(--ink);font-family:"Songti SC","SimSun","Microsoft YaHei",serif;font-size:12.5px;line-height:1.55;
  border-radius:12px;overflow:hidden;box-shadow:var(--shadow);container-type:inline-size}

@media screen and (prefers-color-scheme:dark){
  .mp-cmp,.mp-br,.pp,.mp-it,.mp-al,.mp-cg,.mp-cl,.mp-cli,.mp-kline,.mp-mb,.mp-mb-paper,.mp-nm,.mp-quick,.mp-cdiff,.mp-shadow,.mp-trace-card,.mp-trace-layer,.mp-prof,.mp-ty,.mp-wl,.zw-map,.mp-zw-tags,.mp-env,.mp-env-head{--ink:#eae5d9;--ink2:#d5cfc2;--muted:#aca598;--label:#a49c8e;--faint:#928b7e;
    --line:#514a3e;--dimline:#5f5849;--hair:#2f2b23;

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

.pp-soul{box-shadow:inset 0 0 0 2px rgba(var(--red-rgb),.35);background:linear-gradient(180deg,rgba(var(--red-rgb),.05),transparent 60%)}
.pp-soul:hover,.pp-soul:focus-visible{background:var(--card);box-shadow:inset 0 0 0 2px rgba(var(--red-rgb),.4),var(--glow)}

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

.pp-m.view{background:transparent;box-shadow:inset 0 0 0 1px currentColor}
.pp-m.view.lu{color:var(--lu)}.pp-m.view.quan{color:var(--quan)}.pp-m.view.ke{color:var(--ke)}.pp-m.view.ji{color:var(--ji)}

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

.pp-shen::after{content:"身";position:absolute;top:4px;left:4px;font-size:12px;color:var(--on-accent);background:var(--muted);padding:0 3px;border-radius:2px;z-index:1}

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

.tg-bi{color:var(--tg-bi)}.tg-shi{color:var(--tg-shi)}.tg-cai{color:var(--tg-cai)}.tg-guan{color:var(--tg-guan)}.tg-yin{color:var(--tg-yin)}

.wx-wood{color:var(--wx-wood)}.wx-fire{color:var(--wx-fire)}.wx-earth{color:var(--wx-earth)}.wx-metal{color:var(--wx-metal)}.wx-water{color:var(--wx-water)}
.bz-zhuri{color:var(--red);font-weight:700}

.wx-bars{display:grid;gap:5px;margin:2px 0 4px}
.wx-bar-row{display:grid;grid-template-columns:minmax(30px,max-content) 1fr 86px;align-items:center;gap:9px}
.wx-bar-name{font-size:13px;font-weight:700;display:flex;align-items:center;gap:3px;white-space:nowrap}
.wx-bar-name svg{width:12px;height:12px}
.wx-bar-track{height:12px;border-radius:3px;background:color-mix(in srgb,var(--ink) 7%,transparent);overflow:hidden}
.wx-bar-fill{height:100%;border-radius:3px;min-width:2px}
.wx-bar-num{font-size:11.5px;color:var(--ink2);font-variant-numeric:tabular-nums;text-align:right;white-space:nowrap}
.wx-bar-num em{font-style:normal;color:var(--muted);margin-left:5px}
.wx-bar-row.zero .wx-bar-num{color:var(--muted)}

.wx-tag{font-style:normal;font-size:9.5px;padding:0 4px;border-radius:3px;margin-left:2px;font-weight:500}
.wx-tag.fav{color:var(--lu);border:1px solid var(--lu)}
.wx-tag.avo{color:var(--ji);border:1px solid var(--ji)}
@media (max-width:640px){.wx-bar-row{grid-template-columns:26px 1fr 74px;gap:7px}.wx-bar-num{font-size:10.5px}}
.pp-rel{margin-top:10px;font-size:13px;line-height:1.9}
.pp-rel b{color:var(--muted);font-weight:400;margin-right:10px}
.pp-str{margin-top:10px;font-size:13px;line-height:1.8}
.pp-str b{color:var(--red);font-size:15px;margin:0 4px}
.pp-drel{font-style:normal;color:var(--red);font-size:12px}

.pp-struct{margin-top:6px;font-size:12.5px;line-height:1.75;color:var(--ink2)}
.pp-struct .pp-st-code{font-weight:700;letter-spacing:.06em;color:var(--ink);margin-right:6px}
.pp-struct .pp-st-odd{color:var(--quan)}
.pp-anhe{margin-top:6px;font-size:12.5px;line-height:1.75;color:var(--ink2)}
.pp-anhe b{color:var(--muted);font-weight:400;margin-right:8px}
.pp-dim{color:var(--muted)}

.pp-sy-src{margin-top:6px;font-size:11.5px;line-height:1.55}
.pp-r{display:none}
.pp-modes{display:flex;align-items:center;border-bottom:1px solid var(--line);font-family:system-ui,sans-serif}

.pp-modes label{min-height:44px;display:inline-flex;align-items:center;padding:3px 20px;font-size:12.5px;color:var(--muted);cursor:pointer;border-right:1px solid var(--line);user-select:none}
.pp-modes label:hover{background:var(--hover2)}

.pp-soon{margin-left:auto;padding-right:10px;font-size:12px;color:var(--muted)}
.pp-body{display:none}

.pp-cal{display:flex;align-items:center;gap:5px;font-size:11px;color:var(--muted);padding:2px 2px 4px;line-height:1.5;flex-wrap:wrap}
.pp-cal b{font-weight:600;color:var(--ink2)}
.pp-cal .cal-sep{color:var(--faint)}
.pp-cal .cal-sc::after{content:"四化派"}
#ppm-sc-feixing:checked~.pp-body .pp-cal .cal-sc::after{content:"飞星派"}
#ppm-sc-sanhe:checked~.pp-body .pp-cal .cal-sc::after{content:"三合派"}

#ppm-sc-feixing:checked~.pp-body .pp-grid,
#ppm-sc-sanhe:checked~.pp-body .pp-grid{animation:ppSchoolIn .3s ease-out}
@keyframes ppSchoolIn{from{opacity:.55}to{opacity:1}}
#ppm-ben:checked~.pp-body.ben,#ppm-da:checked~.pp-body.da,#ppm-ln:checked~.pp-body.ln{display:block}
#ppm-ben:checked~.pp-modes label[for="ppm-ben"],#ppm-da:checked~.pp-modes label[for="ppm-da"],#ppm-ln:checked~.pp-modes label[for="ppm-ln"]{background:var(--red);color:var(--on-accent)}

.pp-time{border-top:none}
.pp-time label{min-height:32px;padding:2px 13px;font-size:12px;color:var(--muted)}
#ppm-t-month:checked~.pp-time label[for="ppm-t-month"],
#ppm-t-day:checked~.pp-time label[for="ppm-t-day"],
#ppm-t-hour:checked~.pp-time label[for="ppm-t-hour"]{background:var(--lu);color:var(--on-accent)}
.pp-tri{background:var(--tri)}
.pp-soul{background:var(--soul)}

.pp-schools{border-top:none}
.pp-schools label{min-height:38px;padding:2px 16px;font-size:12px}
#ppm-sc-sihe:checked~.pp-schools label[for="ppm-sc-sihe"],
#ppm-sc-feixing:checked~.pp-schools label[for="ppm-sc-feixing"],
#ppm-sc-sanhe:checked~.pp-schools label[for="ppm-sc-sanhe"]{background:var(--lu);color:var(--on-accent)}

.pp-fx{display:none;margin-top:3px;font-size:10.5px;line-height:1.55;color:var(--muted);border-top:1px dashed var(--hair);padding-top:2px}
.pp-fx i{font-style:normal;white-space:nowrap;margin-right:4px}
.pp-fx i em{font-style:normal;color:var(--faint)}
#ppm-sc-feixing:checked~.pp-body .pp-fx{display:block}

.pp-hs{display:none;margin-top:3px;font-size:10.5px;line-height:1.55;color:var(--muted);border-top:1px dashed var(--hair);padding-top:2px}
.pp-hs i{font-style:normal;white-space:nowrap;margin-right:4px}
.pp-hs i em{font-style:normal;color:var(--faint)}
#ppm-d-hs:checked~.pp-body .pp-hs{display:block}

.pp-rigan{display:none;margin-top:6px;padding:5px 11px;border:1px solid var(--line);background:var(--band);font-size:12px;line-height:1.7;color:var(--muted)}
.pp-rigan b{color:var(--ink);font-weight:600;margin-right:8px}
.pp-rigan i{font-style:normal;margin-right:10px;white-space:nowrap}
.pp-rigan i em{font-style:normal}
.pp-rigan i .rl{color:var(--lu)}.pp-rigan i .rq{color:var(--quan)}.pp-rigan i .rk{color:var(--ke)}.pp-rigan i .rj{color:var(--ji)}
#ppm-d-rigan:checked~.pp-rigan{display:block}
#ppm-sc-feixing:checked~.pp-body .pp-m.view,
#ppm-sc-feixing:checked~.pp-body .pp-viewhua{display:none}

#ppm-sc-sanhe:checked~.pp-body .pp-m,
#ppm-sc-sanhe:checked~.pp-body .pp-zha,
#ppm-sc-sanhe:checked~.pp-body .pp-viewhua,
#ppm-sc-sanhe:checked~.pp-flywrap{display:none}

.pp-zha{display:inline-block;margin-right:3px;vertical-align:-1px;line-height:0;cursor:help}
.pp-zha .z-a{width:19px;height:8px;display:block;overflow:visible}
.pp-zha .z-shaft{fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round}
.pp-zha .z-head{fill:currentColor;stroke:none}
.pp-zha.lu{color:var(--lu)}.pp-zha.quan{color:var(--quan)}
.pp-zha.ke{color:var(--ke)}.pp-zha.ji{color:var(--ji)}
#ppm-sc-sihe:checked~.pp-flywrap{display:block}
#ppm-sc-feixing:checked~.pp-flywrap{display:block}

.pp-zhlegend{display:flex;gap:10px;align-items:center;justify-content:center;font-size:12px;color:var(--muted);margin-top:4px}
.pp-zhlegend i{font-style:normal;font-weight:600}
.pp-zhlegend .z-lu{color:var(--lu)}.pp-zhlegend .z-quan{color:var(--quan)}
.pp-zhlegend .z-ke{color:var(--ke)}.pp-zhlegend .z-ji{color:var(--ji)}

.pp-paper{position:relative}
.pp::before{content:"";position:absolute;inset:0;pointer-events:none;z-index:0;opacity:.5;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='p'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='2' seed='7'/%3E%3CfeColorMatrix values='0 0 0 0 0.32 0 0 0 0 0.29 0 0 0 0 0.24 0 0 0 0.10 0'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23p)'/%3E%3C/svg%3E")}
.pp>*{position:relative;z-index:1}
.pp-borrow{font-size:9.5px;color:var(--muted);margin-top:1px;letter-spacing:.02em}

.pp-cell{cursor:pointer;transition:background .14s ease,box-shadow .14s ease;outline:none}
.pp-cell:hover{background:var(--hover)}

.pp-cell:focus-visible{box-shadow:inset 0 0 0 2px var(--red)}
.pp-cell.pp-sel{background:var(--sel);box-shadow:inset 0 0 0 2px rgba(var(--red-rgb),.55)}

.pp-sf{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2}
.pp-sf line{stroke:var(--ink);stroke-width:1.2px;stroke-dasharray:3 2.4;opacity:.38;vector-effect:non-scaling-stroke}
.pp-sf circle{fill:var(--ink);opacity:.45}

.pp-cell.pp-link{background:var(--link);box-shadow:inset 0 0 0 1.5px rgba(var(--red-rgb),.3)}
.pp-detail{display:none;border-top:1px solid var(--line);background:var(--card);padding:11px 14px 13px;font-family:system-ui,sans-serif}
.pp-detail.open{display:block}
.pp-detail .dt-dh{display:flex;align-items:center;flex-wrap:wrap;gap:4px 10px;padding-bottom:6px;margin-bottom:7px;border-bottom:1px dashed var(--line)}
.pp-detail .dt-dh b{font-size:15.5px;color:var(--red);letter-spacing:.04em}
.pp-detail .dt-dh span{font-size:12.5px;color:var(--muted)}
.pp-detail .dt-dh .dt-x{margin-left:auto;font-size:12.5px;color:var(--muted);border:none;background:none;text-decoration:underline;text-decoration-style:dotted;text-underline-offset:3px;min-height:44px;min-width:48px;display:inline-flex;align-items:center;justify-content:center;padding:0 10px;cursor:pointer;user-select:none}
.pp-detail .dt-dh .dt-x:hover{color:var(--red)}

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

.mp-hex{display:block;width:104px;height:12px;flex:0 0 auto;color:var(--ink);overflow:visible}
.mp-hex.hex-on{color:var(--red)}
.mp-hex.dim{color:var(--dimline)}
.mp-hex.sm{width:74px;height:9px}
.mp-hex.md{width:88px;height:10px}

.mp-hy-ln{display:flex;align-items:center;gap:4px;min-width:0}
.mp-hy-mv{flex:0 0 10px;font-style:normal;font-size:11px;line-height:1;color:var(--red);text-align:center}

.mp-wxi{display:inline-block;width:12px;height:12px;vertical-align:-2px;margin-right:3px;flex:0 0 auto}

.mp-trig{display:inline-block;width:14px;height:10px;vertical-align:-1px;margin-right:4px;color:currentColor}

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

.mp-trib .mp-hy-row.hy-plain{grid-template-columns:30px minmax(0,1fr);gap:8px}
.mp-trib .mp-hex{width:100%;max-width:none;min-width:0;height:12px;flex:1 1 auto}

.mp-ly-tags{margin-top:14px;padding:2px 14px;border:1px solid var(--hair);border-radius:14px;background:color-mix(in srgb,var(--card) 74%,var(--band))}
.mp-ly-row{display:grid;grid-template-columns:42px minmax(0,1fr);gap:10px;align-items:start;padding:8px 0;border-top:1px solid var(--hair)}
.mp-ly-row:first-child{border-top:none}
.mp-ly-k{font-family:var(--sans);font-size:11.5px;letter-spacing:.08em;color:var(--label);line-height:2.1;white-space:nowrap}
.mp-ly-row .pp-chips{margin-top:0;gap:6px}
.mp-ly .pp-chip{font-size:12px;padding:2px 10px;border-radius:999px;border:1px solid var(--hair);background:var(--card);color:var(--ink2);line-height:1.65}
.mp-ly .pp-chip.ok{color:var(--lu);border-color:color-mix(in srgb,var(--lu) 34%,var(--hair));background:color-mix(in srgb,var(--lu) 8%,var(--card))}
.mp-ly .pp-chip.warn{color:var(--quan);border-color:color-mix(in srgb,var(--quan) 34%,var(--hair));background:color-mix(in srgb,var(--quan) 8%,var(--card))}
.mp-mh-mini{display:flex;flex-direction:column;gap:4px;width:100%;margin-top:2px}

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

.mp-curve{margin-top:8px;border:1px solid var(--line);border-radius:8px;background:var(--card);padding:10px 12px 8px}
.mp-curve-h{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;font-size:12px;color:var(--label);font-family:system-ui,sans-serif;margin-bottom:4px}
.mp-curve-h b{font-size:12.5px;color:var(--ink);font-weight:600}
.mp-curve-h span{font-size:11.5px;color:var(--muted)}
.mp-curve svg{display:block;width:100%;height:auto;overflow:visible}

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

@media (max-width:520px){.mp-curve .cv-lbl.age{font-size:9px}}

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

.mp-it{margin-top:14px;border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:12px;overflow:hidden;box-shadow:var(--shadow);container-type:inline-size;
  font-family:"Songti SC","SimSun","Microsoft YaHei",serif;font-size:13px;line-height:1.75}
.mp-it *{box-sizing:border-box}

.mp-it-head{display:flex;align-items:center;gap:9px;flex-wrap:wrap;width:100%;padding:12px 16px;border:none;border-bottom:1px solid var(--line);background:var(--card);color:inherit;font:inherit;font-family:inherit;text-align:left;cursor:pointer;-webkit-appearance:none;appearance:none}
.mp-it-head:hover{background:var(--band)}
.mp-it-head:focus-visible{outline:2px solid var(--red);outline-offset:-3px}
.mp-it-arrow{flex:none;font-size:12px;line-height:1;color:var(--red);transition:transform .16s ease}
.mp-it.folded .mp-it-arrow{transform:rotate(-90deg)}
.mp-it.folded .mp-it-wrap{display:none}
.mp-it-hint{margin-left:auto;font-size:12px;color:var(--muted);font-family:system-ui,sans-serif}
.mp-it-title{font-size:15px;font-weight:700;letter-spacing:.08em;color:var(--red)}
.mp-it-tag{font-size:12px;color:var(--muted);border:1px solid var(--line);border-radius:999px;padding:1px 9px;font-family:system-ui,sans-serif}

.mp-it-ask{padding:10px 16px;background:var(--band);border-bottom:1px dashed var(--line);font-size:13px;line-height:1.8;color:var(--ink2);font-family:system-ui,sans-serif}
.mp-it-ask .ask-q{font-weight:600;color:var(--ink)}

.mp-it-ask .ask-sep{color:var(--muted);margin:0 7px}
.mp-it-ask .ask-d{color:var(--lu)}

.mp-it-focus{margin-left:6px;font-size:12px;color:var(--lu);border:1px solid rgba(var(--lu-rgb),.35);border-radius:999px;padding:1px 9px;font-family:system-ui,sans-serif}
.mp-it-dim.focus{background:linear-gradient(90deg,rgba(var(--lu-rgb),.06),transparent 60%);border-left:2px solid var(--lu);padding-left:10px}
.mp-it-lead{padding:11px 16px;font-size:13px;color:var(--ink2);border-bottom:1px dashed var(--line)}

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

.mp-askcopy-row{display:flex;align-items:center;gap:8px;margin:8px 0 0;padding:0;flex-wrap:wrap}
.mp-askcopy{border:1px solid var(--red);background:transparent;color:var(--red);font:inherit;font-size:12px;padding:4px 11px;border-radius:999px;cursor:pointer;transition:background .14s,color .14s}
.mp-askcopy:hover{background:var(--red);color:var(--on-accent)}
.mp-askcopy-hint{color:var(--muted);font-size:11.5px}

.pp-warn{margin:8px 0 0;padding:7px 10px;border:1px solid color-mix(in srgb,var(--quan) 34%,var(--line));border-radius:8px;background:color-mix(in srgb,var(--quan) 10%,transparent);color:var(--ink2);font-size:11.5px;line-height:1.55}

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

.mp-it-limits{margin:0 16px 12px;font-size:12px;line-height:1.85;color:var(--muted);border-top:1px dashed var(--line);padding-top:8px}
.mp-it-limits summary{cursor:pointer;font-family:system-ui,sans-serif;letter-spacing:.06em;color:var(--label);margin-bottom:6px}
.mp-it-limits div{margin-bottom:7px}
.mp-it-limits b{display:block;color:var(--ink2);font-weight:600;margin-bottom:1px}

.mp-it-err{margin:12px 16px;padding:9px 12px;border-left:2px solid var(--red);background:var(--soul);font-size:12.5px;line-height:1.8;color:var(--ink2)}
.mp-it-err b{color:var(--red);margin-right:6px}
.mp-it-body{padding:2px 16px 12px}
.mp-it-dim{padding:12px 0;border-bottom:1px dashed var(--line)}
.mp-it-dim:last-of-type{border-bottom:none}
.mp-it-dh{display:flex;align-items:center;gap:8px;margin-bottom:6px}
.mp-it-dno{flex:none;width:20px;height:20px;border-radius:50%;background:var(--red);color:var(--on-accent);font-size:12px;display:flex;align-items:center;justify-content:center;font-family:system-ui,sans-serif}
.mp-it-dlabel{font-size:14.5px;font-weight:700;letter-spacing:.04em}
.mp-it-dtext{font-size:13.5px;line-height:1.9;text-align:justify}

.mp-it-dev{margin-top:7px;font-size:12px;line-height:1.75;color:var(--muted)}
.mp-it-dev b{color:var(--label);font-weight:600;margin-right:7px;font-family:system-ui,sans-serif;font-size:11px;letter-spacing:.1em}
.mp-it-adv{margin-top:8px;padding:9px 12px;background:var(--band);border-left:2px solid var(--red);font-size:13px;line-height:1.85}

.mp-it-know{margin-top:8px;display:flex;flex-direction:column;gap:6px}
.know-row{display:flex;gap:8px;align-items:flex-start;font-size:12px;line-height:1.8;color:var(--ink2)}
.know-status{flex:none;margin-top:2px;padding:1px 6px;border-radius:4px;font-size:10.5px;letter-spacing:.04em;font-family:system-ui,sans-serif;border:1px solid var(--line);color:var(--muted);white-space:nowrap}

.know-status.settled{color:var(--good)}
.know-status.variant{color:var(--warn)}
.know-status.todo{color:var(--red)}
.know-body b{display:block;font-size:12.5px;color:var(--ink);font-weight:600;margin-bottom:2px}
.know-body i{display:block;font-style:normal;color:var(--muted);font-size:11.5px;margin-top:2px}
.know-body em{display:block;font-style:normal;color:var(--warn);font-size:11.5px;margin-top:2px}

.know-disc{margin-top:2px;padding-top:8px;border-top:1px dashed var(--line);font-size:11.5px;line-height:1.7;color:var(--muted)}
.mp-it-adv b{color:var(--red);font-weight:600;margin-right:7px;font-family:system-ui,sans-serif;font-size:12px;letter-spacing:.1em}
.mp-it-secs{border-top:1px solid var(--line);padding:12px 16px 2px;background:var(--card)}
.mp-it-sec{margin-bottom:11px}
.mp-it-sh{font-size:13px;font-weight:700;color:var(--lu);letter-spacing:.06em;margin-bottom:4px}
.mp-it-stext{font-size:13.5px;line-height:1.9;color:var(--ink2);text-align:justify}

.mp-it-sec.tone-good,.mp-it-sec.tone-watch,.mp-it-sec.tone-bad{padding-left:8px}
.mp-it-sec.tone-good{border-left:2px solid var(--lu)}
.mp-it-sec.tone-watch{border-left:2px solid var(--quan)}
.mp-it-sec.tone-bad{border-left:2px solid var(--red)}
.mp-it-sec.tone-good .mp-it-sh{color:var(--lu)}
.mp-it-sec.tone-watch .mp-it-sh{color:var(--quan)}
.mp-it-sec.tone-bad .mp-it-sh{color:var(--red)}

.mp-it-p{margin:0 0 5px}
.mp-it-p:last-child{margin-bottom:0}

.mp-it-method{border-top:1px dashed var(--line);padding-top:9px;margin-top:2px}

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

.mp-sig-qr[data-qr-for="wx"] img{width:240px;height:240px}
.mp-sig-note{color:var(--faint)}

@media print{.mp-sig-qr{display:none!important}}

.mp-it-knowref{margin-top:7px;font-size:11.5px;font-family:system-ui,sans-serif}
.mp-it-knowref a{color:var(--muted);text-decoration:none;border-bottom:1px dashed var(--line)}
.know-flag{margin-left:8px;color:var(--quan);font-size:11px}
.know-dim{font-style:normal;color:var(--muted);font-size:11px;margin-right:6px;font-family:system-ui,sans-serif}
.mp-it-p b{color:var(--ink);font-weight:700;letter-spacing:.02em}
.mp-it-key{font-weight:700;color:var(--ink);font-size:1.12em;letter-spacing:.01em}

.mp-tq{font-weight:600}
.mp-tq-star{color:var(--tg-bi)}
.mp-tq-quan{color:var(--quan)}
.mp-tq-ke{color:var(--ke)}

.mp-fold{display:inline}
.mp-fold>summary{display:inline-block;cursor:pointer;list-style:none;margin-left:8px;padding:0 7px;border:1px solid var(--line);border-radius:999px;font-size:11px;color:var(--muted);background:var(--band)}
.mp-fold>summary::-webkit-details-marker{display:none}
.mp-fold>summary:hover{color:var(--ink);border-color:var(--lu)}
.mp-fold[open]>summary{color:var(--lu);border-color:var(--lu)}
.mp-fold-body{margin-top:6px}
.mp-foldbar{display:flex;align-items:center;gap:8px;justify-content:flex-end;margin-bottom:6px;font-size:11px;color:var(--muted)}
.mp-foldbar button{border:1px solid var(--line);background:var(--band);color:var(--muted);border-radius:999px;padding:1px 9px;font-size:11px;cursor:pointer}
.mp-foldbar button:hover{color:var(--ink);border-color:var(--lu)}

.mp-outline{margin:12px 16px 0;border:1px solid var(--line);border-left:3px solid var(--lu);border-radius:8px;background:var(--card);padding:10px 12px}
.mp-outline-h{font-size:12px;font-weight:700;letter-spacing:.12em;color:var(--lu);margin-bottom:6px;font-family:system-ui,sans-serif}
.mp-outline-row{display:grid;grid-template-columns:56px minmax(0,1fr);gap:8px;padding:3px 0;font-size:13px;line-height:1.7;color:var(--ink2)}
.mp-outline-row b{color:var(--label);font-weight:600;font-family:system-ui,sans-serif}

.mp-toc{display:flex;flex-wrap:wrap;gap:6px 10px;margin:10px 16px 0;padding:8px 10px;border:1px dashed var(--line);border-radius:8px;font-size:12px;font-family:system-ui,sans-serif}
.mp-toc a{color:var(--lu);text-decoration:none;border-bottom:1px dotted rgba(var(--lu-rgb),.5)}
.mp-toc a:hover{color:var(--ink)}

.mp-it-ev{margin-top:7px;border:1px solid var(--line);border-radius:6px;background:var(--band);font-size:12px;font-family:system-ui,sans-serif}
.mp-it-ev>summary{cursor:pointer;padding:6px 9px;color:var(--muted);list-style:none}
.mp-it-ev>summary::-webkit-details-marker{display:none}
.mp-it-ev>summary::before{content:'▸ ';color:var(--label)}
.mp-it-ev[open]>summary::before{content:'▾ '}
.mp-it-ev-body{padding:2px 9px 8px;display:flex;flex-direction:column;gap:4px}
.mp-it-ev-item{color:var(--ink2);line-height:1.7;padding-left:12px;position:relative}
.mp-it-ev-item::before{content:'·';position:absolute;left:2px;color:var(--label)}
.mp-it-ev-tech{margin-top:4px;color:var(--label);font-size:11px;letter-spacing:.06em}

.mp-it-conf{font-size:11px;font-family:system-ui,sans-serif;border-radius:999px;padding:1px 8px;margin-left:6px;border:1px solid var(--line);color:var(--muted)}
.mp-it-conf.c-强{color:var(--lu);border-color:rgba(var(--lu-rgb),.4)}
.mp-it-conf.c-中{color:var(--label);border-color:var(--line)}
.mp-it-conf.c-弱{color:var(--red);border-color:rgba(var(--red-rgb),.4)}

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

.mp-shortid{margin:6px 0 0;font-size:11.5px;line-height:1.6;color:var(--faint);letter-spacing:.02em;font-family:system-ui,sans-serif}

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

.mp-tables{border-top:1px solid var(--line);padding:12px 16px 4px;background:var(--card)}
.mp-table-wrap{margin-bottom:12px}
.mp-table-h{font-size:12px;font-weight:700;letter-spacing:.1em;color:var(--lu);margin-bottom:5px;font-family:system-ui,sans-serif}
.mp-table-scroll{overflow-x:auto;border:1px solid var(--line);border-radius:8px}
.mp-table{width:100%;border-collapse:collapse;font-size:12px;line-height:1.6;color:var(--ink2);font-family:system-ui,sans-serif}
.mp-table th,.mp-table td{padding:5px 9px;text-align:left;vertical-align:top;border-bottom:1px solid var(--line);white-space:nowrap}

.mp-table th{background:var(--band);color:var(--ink2);font-weight:600;font-size:11px;letter-spacing:.06em}
.mp-table tbody tr:last-child td{border-bottom:none}
.mp-table tbody tr:nth-child(even) td{background:rgba(0,0,0,.02)}

@media print{
  .mp-toc{display:none}
  .mp-it.folded .mp-it-wrap{display:block}
  .mp-table-scroll{overflow:visible}
  .mp-table th,.mp-table td{white-space:normal}
  .mp-table-wrap,.mp-it-sec,.mp-it-dim{break-inside:avoid}
  .mp-table-wrap{page-break-inside:avoid}
}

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

  .mp-cross-b{grid-template-columns:1fr;gap:6px}
  .mp-cross-cell b{display:inline;margin-right:6px;letter-spacing:.06em}
  .mp-toc{flex-wrap:nowrap;overflow-x:auto;gap:8px;margin:10px 0 0;padding:6px 11px;border:0;border-bottom:1px solid var(--line);border-radius:0;scrollbar-width:none}
  .mp-toc::-webkit-scrollbar{display:none}
  .mp-toc a{flex:0 0 auto;display:inline-flex;align-items:center;min-height:44px;padding:0 12px;border:1px solid var(--line);border-radius:999px;color:var(--lu);text-decoration:none}
  .mp-toc a:hover{color:var(--ink)}
  .mp-it-ev>summary{display:flex;align-items:center;min-height:44px;padding:0 9px}
  .mp-it-gloss summary{display:flex;align-items:center;min-height:44px;margin-bottom:2px}
}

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

.mp-fu{margin:12px 16px;border:1px solid var(--line);border-left:3px solid var(--lu);border-radius:8px;background:var(--card);padding:10px 12px;font-size:13px;line-height:1.8;color:var(--ink2)}
.mp-fu.miss{border-left-color:var(--red)}
.mp-fu-h{font-size:12px;font-weight:700;letter-spacing:.08em;color:var(--lu);margin-bottom:4px;font-family:system-ui,sans-serif}
.mp-fu.miss .mp-fu-h{color:var(--red)}
.mp-fu-ev{margin-top:5px;font-size:12px;color:var(--muted);font-family:system-ui,sans-serif}
.mp-quick{margin:12px 16px;border:1px solid var(--line);border-radius:8px;background:var(--card);padding:12px 14px}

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

.mp-zr-scorecell{min-width:86px}
.mp-zr-scorebar{height:5px;border-radius:2px;background:color-mix(in srgb,var(--ink) 8%,transparent);margin-top:4px;overflow:hidden}
.mp-zr-scorebar i{display:block;height:100%;border-radius:2px;background:var(--muted)}
.mp-zr-scorebar i.good{background:var(--lu)}
.mp-zr-scorebar i.bad{background:var(--ji)}

tr.top .mp-zr-scorebar i.good{background:var(--lu)}
.mp-zr-v{display:inline-block;padding:0 6px;border-radius:3px;border:1px solid var(--line);font-size:11px;white-space:nowrap}
.mp-zr-v.good{color:var(--lu);border-color:var(--lu)}
.mp-zr-v.bad{color:var(--ji);border-color:var(--ji)}
.mp-zr-why{color:var(--ink2);min-width:180px}
.mp-zr-lists{display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:9px;font-size:11.5px;color:var(--ink2)}
.mp-zr-lists em{font-style:normal;color:var(--muted);margin-right:4px}
.mp-zr-note{margin:6px 0 0;font-size:11px;color:var(--muted);line-height:1.7}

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

.mp-al-mcell{cursor:pointer}
.mp-al-mcell:hover{border-color:var(--lu);background:color-mix(in srgb,var(--lu) 6%,var(--card))}
.mp-al-mcell:focus-visible{outline:2px solid var(--lu);outline-offset:1px}

.mp-al-mcell .god-dot{display:inline-block;width:5px;height:5px;border-radius:50%;margin-right:3px;vertical-align:2px}
.mp-al-mcell .god-dot.g{background:var(--lu)}
.mp-al-mcell .god-dot.b{background:var(--ji)}
.mp-al-month-legend{font-size:10px;color:var(--muted);margin-top:5px}
.mp-al-month-legend i{display:inline-block;width:5px;height:5px;border-radius:50%;margin:0 3px 0 8px}
.mp-al-month-legend i.g{background:var(--lu)}.mp-al-month-legend i.b{background:var(--ji)}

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

@media (max-width:640px){
  .pp-modes{flex-wrap:wrap}
  .pp-modes label{padding:6px 16px}
  .pp-soon{margin-left:0;padding:6px 10px;width:100%;border-top:1px solid var(--line)}

  .pp-grid{grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(4,minmax(0,auto));gap:0;padding:0;--zw-l1:12px;--zw-l2:10.5px;--zw-l3:10px;--zw-l4:10px}
  .pp-cell{min-height:0;padding:3px 2px 4px;border-radius:0}
  .pp-center{grid-column:2/4;grid-row:2/4;order:0;border-radius:0;padding:5px 3px;gap:2px}
  .pp-center .ct-t1{font-size:12px;margin-bottom:2px;letter-spacing:.02em}
  .pp-center .ct-t2{font-size:9px;line-height:1.4}
  .pp-center .ct-t3{font-size:10.5px;letter-spacing:.16em;margin:2px 0}
  .pp-center .ct-t4{font-size:9px;line-height:1.45}
  .pp-center .pp-legend{font-size:10px;gap:4px;margin-top:3px;flex-wrap:wrap;line-height:1.4}

  .pp-stars{flex-direction:column;flex-wrap:nowrap;align-items:flex-start;justify-content:flex-start;gap:1px;line-height:1.4;min-height:0}
  .pp-st.main{font-size:var(--zw-l1)}
  .pp-st.good,.pp-st.bad,.pp-st.aux{font-size:var(--zw-l2)}
  .pp-st.minor{font-size:var(--zw-l3)}
  .pp-m{font-size:10px;padding:0 1px;vertical-align:0}
  .pp-b{font-size:10px;margin-left:3px;opacity:.9}
  .pp-ages{font-size:var(--zw-l4);line-height:1.45;margin-top:2px;word-break:break-all}
  .pp-foot{font-size:var(--zw-l4);line-height:1.4;gap:2px}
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

  .mp-ly{padding:12px 12px 10px}
  .mp-ly-day{margin-left:0}
  .mp-hy-wrap{grid-template-columns:1fr;gap:12px}
  .mp-hy-box{min-width:0;width:100%}
  .mp-hy-row{grid-template-columns:16px 30px minmax(56px,1fr) 46px 42px 32px;gap:6px;font-size:12.5px}
  .mp-hy-sy{width:16px;height:16px;font-size:9.5px}
  .mp-hy-row.hy-plain{grid-template-columns:30px minmax(0,1fr)}

  .mp-hex{width:100%;max-width:104px;min-width:56px;height:12px;flex:1 1 auto}
  .mp-hex.sm{max-width:74px;min-width:52px;height:10px}
  .mp-hex.md{max-width:88px;min-width:56px;height:11px}

  .mp-mh{padding:10px}
  .mp-mh-main{grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
  .mp-mh-main>.mp-hexbox:first-child{grid-column:1/-1;grid-row:auto;padding:12px 14px 13px}
  .mp-hexbox.hb-mini{min-width:0;padding:10px 10px 11px}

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

@container (max-width:640px){
  .pp-modes{flex-wrap:wrap}
  .pp-modes label{padding:6px 16px}
  .pp-soon{margin-left:0;padding:6px 10px;width:100%;border-top:1px solid var(--line)}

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

  .pp-cell{padding:2px 1px 3px}
  .pp-st.main{font-size:11px}
  .pp-st.good,.pp-st.bad,.pp-st.aux{font-size:10px}
  .pp-foot .ft-pn{font-size:10px}
  .pp-center .ct-t1{font-size:11px}
  .pp-center .ct-t2,.pp-center .ct-t4{font-size:10px}
  .mp-dl-sc-c{min-width:80px}

  .mp-ly{padding:10px 10px 8px}
  .mp-ly-tags{padding:2px 10px}
  .mp-ly-row{grid-template-columns:36px minmax(0,1fr);gap:6px}
  .mp-hy-box{padding:10px 10px 12px}
  .mp-hy-row{grid-template-columns:16px 30px minmax(56px,1fr) 42px 38px 28px;gap:4px;font-size:11.5px}
  .mp-hy-row.hy-plain{grid-template-columns:28px minmax(0,1fr);gap:6px}
  .mp-mh-main{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
}

@container (max-width:430px){
  .pp-cell{padding:2px 1px 3px}
  .pp-st.main{font-size:11px}
  .pp-st.good,.pp-st.bad,.pp-st.aux{font-size:10px}
  .pp-foot .ft-pn{font-size:10px}
  .pp-center .ct-t1{font-size:11px}
  .pp-center .ct-t2,.pp-center .ct-t4{font-size:10px}
  .mp-dl-sc-c{min-width:80px}

  .mp-ly{padding:10px 10px 8px}
  .mp-ly-tags{padding:2px 10px}
  .mp-ly-row{grid-template-columns:36px minmax(0,1fr);gap:6px}
  .mp-hy-box{padding:10px 10px 12px}
  .mp-hy-row{grid-template-columns:16px 30px minmax(56px,1fr) 42px 38px 28px;gap:4px;font-size:11.5px}
  .mp-hy-row.hy-plain{grid-template-columns:28px minmax(0,1fr);gap:6px}
  .mp-mh-main{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
}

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

@media (prefers-reduced-motion: reduce){
  .pp *,.mp-it *,.mp-al *,.mp-btn,.mp-chip{transition:none!important;animation:none!important}
}

.pp table tbody tr{transition:background var(--dur-fast) var(--ease)}
.pp table tbody tr:hover{background:var(--hover)}

.pp{transition:box-shadow var(--dur) var(--ease)}

.pp-disp{font-family:var(--sans);border-bottom:1px solid var(--line);background:var(--band);font-size:12px}
.pp-disp>summary{cursor:pointer;padding:5px 12px;color:var(--muted);user-select:none;list-style:none;min-height:32px;display:flex;align-items:center}
.pp-disp>summary::-webkit-details-marker{display:none}
.pp-disp>summary::before{content:"▸";margin-right:6px;font-size:10px;color:var(--label)}
.pp-disp[open]>summary::before{content:"▾"}
.pp-disp-g{display:flex;flex-wrap:wrap;gap:2px 14px;padding:3px 12px 8px;border-top:1px dashed var(--hair)}

.pp-preset{display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:7px 12px 1px;font-size:11.5px;color:var(--label)}
.pp-preset span{letter-spacing:.06em}
.pp-preset button{font:inherit;font-size:11.5px;padding:2px 11px;border:1px solid var(--line);border-radius:999px;background:var(--card);color:var(--ink2);cursor:pointer;min-height:26px}
.pp-preset button:hover{border-color:var(--lu)}
.pp-preset button.on{background:var(--lu);color:var(--on-accent);border-color:var(--lu)}
.pp-disp-g>span{width:100%;font-size:11px;color:var(--label);letter-spacing:.06em;margin-bottom:1px}
.pp-disp label{display:inline-flex;align-items:center;gap:5px;cursor:pointer;color:var(--ink2);user-select:none;padding:2px 0;min-height:26px}
.pp-disp-box{width:13px;height:13px;border:1px solid var(--line);border-radius:3px;background:var(--card);display:inline-block;flex:none}
.pp-disp label:hover .pp-disp-box{border-color:var(--lu)}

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

#ppm-d-ss:not(:checked)~.pp-body .pp-ss-txt{display:none}
#ppm-d-sbg:not(:checked)~.pp-body .pp-st.st-sbg{display:none}
#ppm-d-zha:not(:checked)~.pp-body .pp-zha{display:none}
#ppm-d-zha:not(:checked)~.pp-zhlegend{display:none}
#ppm-d-ages:not(:checked)~.pp-body .pp-ages{display:none}
#ppm-d-sizhu:not(:checked)~.pp-body .ct-t3{display:none}

.ct-t3nj{font-size:11.5px;letter-spacing:.2em;font-weight:500;color:var(--muted)}
.ct-t3nj .nj-tag{font-style:normal;letter-spacing:.08em;font-size:10px;color:var(--lu);border:1px solid currentColor;border-radius:3px;padding:0 3px;margin-left:6px;vertical-align:1px}
#ppm-d-njq:not(:checked)~.pp-body .ct-t3nj{display:none}

#ppm-d-tjz:not(:checked)~.pp-body .pp-detail .dt-taiji{display:none}

#ppm-d-small:not(:checked)~.pp-body .pp-st.aux,#ppm-d-small:not(:checked)~.pp-body .pp-st.minor{display:none}
#ppm-d-shen:not(:checked)~.pp-body .pp-shen::after{display:none}
#ppm-d-hua:not(:checked)~.pp-body .pp-m{display:none}
#ppm-d-sf:not(:checked)~.pp-body .pp-cell.pp-tri{background:var(--bg)}
#ppm-d-sf:not(:checked)~.pp-body .pp-cell.pp-link{background:var(--bg);box-shadow:none}
#ppm-d-sf:not(:checked)~.pp-body svg.pp-sf{display:none}

#ppm-d-zha-bold:checked~.pp-body .pp-zha .z-shaft{stroke-width:2.8}
#ppm-d-bad-ink:checked~.pp-body .pp-st.bad{color:var(--ink)}
#ppm-d-bad-ink:checked~.pp-body .pp-st.bad::before{content:none}
#ppm-d-bold:checked~.pp-body .pp-st.main,#ppm-d-bold:checked~.pp-body .pp-st.good{font-weight:700}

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

.pp{font-size:13px;line-height:1.9;padding:10px 14px 6px}
.pp-bz th{padding:9px 2px 8px;background:var(--band);border-bottom:1px solid var(--line);font-size:12px;letter-spacing:.08em}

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

.mp-it-sh{margin:0 0 6px}

h3.mp-it-sh{display:block}
.mp-outline-h{margin:0 0 6px}
h3.mp-outline-h{display:block}
.mp-kline-title{margin:0;font-size:12.5px;color:var(--ink);font-weight:600;line-height:inherit}
.mp-yiyan-h{display:inline;margin:0;font:inherit;font-weight:700;letter-spacing:inherit}

.mp-env{margin:0 0 16px;padding:18px 20px 20px;border:1px solid var(--hair,var(--line));border-radius:16px;background:var(--card);box-shadow:var(--shadow)}
.mp-env-f-row:first-child{border-top:none}
.mp-env-adv{margin-top:16px;padding-top:14px}

.mp-env-adv b,.mp-env-adv h3{margin:0;font-size:11.5px;letter-spacing:.14em;color:var(--label,var(--muted));font-weight:600}

h3.mp-env-adv-h{display:block}
.mp-env-adv ol{margin:8px 0 0;padding-left:21px;font-size:13.5px;line-height:1.95}
.mp-env-adv li{margin:5px 0}
.mp-env-adv li::marker{color:var(--red);font-weight:600}

.mp-env-risk{margin-top:14px;padding:11px 13px;border:1px solid color-mix(in srgb,var(--env-warn) 30%,transparent);
  border-radius:10px;background:color-mix(in srgb,var(--env-warn) 7%,var(--card));font-size:13px;line-height:1.75}
.mp-env-risk b,.mp-env-risk h3{display:inline;margin:0 8px 0 0;font-size:12px;font-weight:600;color:var(--env-warn);letter-spacing:.06em}
.mp-env-tl{margin-top:16px;padding-top:14px}
.mp-env-tl-row{gap:10px;padding:4px 0;font-size:13px}
.mp-env-tl-w{font-variant-numeric:tabular-nums}
.mp-env-tl-p{padding:2px 8px;border-radius:999px;background:var(--band);color:var(--ink2);font-size:11.5px;letter-spacing:.04em}
.mp-env-cf{margin-top:14px;padding-top:12px}
.mp-env-cf summary{font-size:12px;color:var(--label,var(--muted))}

#out>section:not([class]){margin:16px 0 6px}

.mp-env-cond,.mp-env-cf-item,.mp-it-ask,.mp-it-lead,.mp-guide-check,.mp-guide-parts,.mp-br-sec,
.mp-hp-triple th,.mp-hp-triple td,.pp-fx,.pp-hs,.pp-detail .dt-dh,.mp-it-dim{border-style:solid;border-color:var(--hair,var(--line))}

.mp-it-plain{margin:12px 16px 0;padding:13px 16px;border:1px solid var(--hair,var(--line));border-radius:12px;background:var(--band)}
.askbox{margin-top:16px;padding:12px 14px;border:1px solid var(--hair,var(--line));border-radius:12px;background:var(--panel2)}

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

.mp-br{padding:18px 20px 15px;border-radius:16px;overflow:hidden;position:relative;
  box-shadow:0 1px 2px color-mix(in srgb,var(--ink) 6%,transparent),0 20px 36px -30px color-mix(in srgb,var(--ink) 42%,transparent)}
.mp-br::before{content:"";position:absolute;left:0;top:0;bottom:0;width:3px;border-radius:3px 0 0 3px;
  background:linear-gradient(180deg,var(--red),color-mix(in srgb,var(--gold) 55%,transparent))}
.mp-br.mp-fh::before{background:linear-gradient(180deg,var(--gold),color-mix(in srgb,var(--lu) 55%,transparent))}
.mp-br-h>b{font-size:14px;letter-spacing:.12em}
.mp-br-chips span{background:color-mix(in srgb,var(--card) 84%,var(--band));box-shadow:inset 0 1px 0 var(--hair)}
.mp-br-lead{font-size:15.5px;font-weight:600;line-height:1.85;letter-spacing:.01em;margin-bottom:12px}
.mp-br-sec b{color:var(--label);letter-spacing:.05em}

.mp-br-sec{border-left:none;border-right:none;border-bottom:none}
.mp-br-adv b{color:var(--label);letter-spacing:.05em}
.mp-env-head{border-radius:18px;
  background:linear-gradient(155deg,var(--card) 0%,color-mix(in srgb,var(--gold) 5%,var(--card)) 100%)}
.mp-it{border-radius:16px}
.mp-it-sh{letter-spacing:.08em}
.mp-it table,.mp-al table,.pp table{font-variant-numeric:tabular-nums}
.mp-br-more>summary{padding:2px 0;transition:color var(--dur) var(--ease)}
.mp-br-more>summary:hover{color:var(--red)}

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
`,s=window.__PP=window.__PP||{};s.CSS=o,s.sameEntry=function(t,r){return!t||!r?!1:t.kind===r.kind&&t.date===r.date&&t.time===r.time&&t.gender===r.gender&&!!t.hourUnknown==!!r.hourUnknown&&t.trueSolar!==!1==(r.trueSolar!==!1)&&t.lateZi!==!1==(r.lateZi!==!1)&&t.address===r.address&&t.lines===r.lines&&t.question===r.question&&t.mhMode===r.mhMode&&t.upper===r.upper&&t.lower===r.lower&&t.direction===r.direction&&t.spread===r.spread&&t.changing===r.changing&&(t.kind!=="qimen"||t.qimenRule===r.qimenRule&&t.qLateZi===r.qLateZi)&&(t.kind!=="zeri"||t.task===r.task&&t.days===r.days&&t.shengXiao===r.shengXiao&&t.zCand===r.zCand)&&(t.kind!=="xiaoliuren"||t.xlrMode===r.xlrMode&&t.num1===r.num1&&t.num2===r.num2&&t.num3===r.num3)&&(t.kind!=="trend"||t.toAge===r.toAge)&&(t.kind!=="fengshui"||t.fsMode===r.fsMode&&t.fsPeriod===r.fsPeriod&&t.sitting===r.sitting&&t.facing===r.facing)&&(t.kind!=="name"||t.nnMode===r.nnMode&&t.surname===r.surname&&t.givenName===r.givenName&&t.limitN===r.limitN)&&(t.kind!=="convert"||t.convMode===r.convMode&&t.lunarDate===r.lunarDate&&!!t.leapMonth==!!r.leapMonth)&&(t.kind!=="hepan"||t.hpChart===r.hpChart&&t.partnerDate===r.partnerDate&&t.partnerTime===r.partnerTime&&t.partnerGender===r.partnerGender&&t.partnerAddress===r.partnerAddress&&!!t.thirdOn==!!r.thirdOn&&t.p2Date===r.p2Date&&t.p2Time===r.p2Time&&t.p2Gender===r.p2Gender&&t.p2Address===r.p2Address)};const T="data:image/webp;base64,UklGRloFAABXRUJQVlA4TE0FAAAvj8AjAA8w//M///MfeLDs/p/bRlKpKQx7wi5Hm3O55RfY3smJNUEYHucdoq+b3YFwqTECxI287k3PsMe8bItozoFovsAakilA3ihRmKC/4FL9AFaRPekBIvoPwXHbSFIZEOCemT086fYf8MUpmUDIY8jVeg0FRwMe09zva3GaZZIkqwCXkSWZ1jibAx1WCdHXcpllUB4bAozPsd3KpVxhDZcYZCITLBbiVKYIlKMdLSvcwbnNpTvwtCC8Z6KsZeouuOIKLlpqDkE8TFyhceiHaaAwd3zi/tDjLapOSN4PmOdrvOWH9wIlK3aj8jjjumW2xMj4ga9FiWAwSOWNhh9oMcdr3cFI3miPo/ZouWwxH9PC9988GSiE5mNmDhD+i1fCrpJk5sDDxPBfrUOqysxKnbuQUmqsNPR8LMjMXHwgyqOTVCqYmYsKd/hcJE5o3IGnZIKEl6J8zeLA0WB8Lrdye6xX0HCJNc6AOKlLKfsMOIy47/t+GIYhcZZYZ6mFfZZkgtZyNABA/Ox4eQGsCwCw8H6/nALZuM1Bq0/WXO6e+Jn42RaA/l+eT9QOm03nmt8vARl2R8OYKlSbTsfvzy1Dy27zxBPizSUgdZ7nMe3+8SdcPiOBoyXW+n9n+xl4D5trvoaTIAhHEcXwejjvNA2H5GHSwwdPCI237uENlecU4xNVD5z7fnkYpgjotwTgccvcqbnEyAohfHMq7iFQdXyi4uAb3ve1CFWQFjEieOBzfuArYzQe46oV4ke+licqyE18wjlsek9gAQBSFRFFO7BNp6MbxoxYZeJaizoIf7nEJbYAAD3D/mzPwQFReoxVWaFAIA9c11zG5plLklB5djiMJVlAIDQnaqClrj+BhRU54sLS6WhLMMI4tqf11dq3fmjEcdsJfvbHLZcFxxPiA+fFG7Uin8Q7cK47fvkeMAXGURxXNdSmtmEcE/4h8ITcOt971mpmkx34HwUAo1Bqtp/twXu8IQhpTHHVMOXfamo0U/G9utGFaf4BPAE4Wt0F1GyGHTjQ0bX9XUiKY1DTfRjjGFWz+TJPAFWYBgCMH7RMmPd63NfOQ48lmaTIutwzjzDru5M3huby5KtPCAELVF5g98m+8R56diPD94liqumOr83JkeHwBnmViSeENqdLqlzRhPCXf6BZa2B2BvR4b9GQjaM4Ahhn5w3j8TBmVnzQjMLEJ723IHx/iSx7Q/0WsaEh/BdPa+6NCF5LlLWAIsSf7PUNvy76i7eW8l6WFopAXsUZPygPT2UajMY3CJUd5WFZSwsi0Ce7Q3sfAOLduvKsQBwBj/fOAdG/8vIgHY8RXzWxaWPFX/5yCcjjo3dXq2KN2RkmuC4gSnmyRKDyXBE89LgWpfAbTzAbmkbGBH8SEB+YplD3871qPHW38kjLVaGgJo0ncymuKJm6JMlrPL0NkQZGS/Oulv+zmgduAQXsrU3RLzGdZnJw4wahsrbJga1rkLVxnvgAFxcXuK8UYWdvf7ndAqsVsMe+ubkWkIMBgVA1t9u01iVZa27Ai1quoLCztyS2wFqj+CfO9vYm1QupAyVHEUXE/aFFKFfJ4ZCYvZEbgfx9inYP2NoAgMZm7y8vsmCg4hjU2P4Hp9Ms6Fp3ejPKrA5qBH/AZVgfW2AB+Xoa5Ihgz+Hc6KbuUEaoeJi4tkEzFFw8oKyZLxZYyEGY5oijnaxwl88XmMpu2B0iZpVMZCJKYxAORnWQtf2xBbDSusDsbG/OAJ7w9dG7r6eFytUfAJcRrvnaebmbujcYXQU8pnHo69deHaQBRRTZ5+1Y4ni1XK1Vvj/DF6YAAA==",se="data:image/webp;base64,UklGRhIDAABXRUJQVlA4TAYDAAAvfAKfAA8w//M///MfeJDc2LbcRlfwtFQIDIWhkaEpFIXgZQ+EHsB/731fhne3h4j+Q5IkN25U+EBjlo4GiFnO9d1q+V8/V5jaByt+FIu44lH1gZMXUUR11FC0wtUjzLAMVXu5ndJxrxfgU5q6C9TUYvhRIjzLGI8aap2VLQBR3BTXkFdLb3/xBrc22pimTG0j2gQdiEAXeoBjO7nAhJ5ruikqizU5UwMA6OeoBPPEXpQNS9zrC0SYCjITZX2NS5ciZkMyFG0k3VeUUY8yow6MCFcvpOTWvJOovGRzlK4+qsi9WFEtsgcZQxDu1BSbnAk9cWYmzcBLB1sZ+MLCxSGXc6KMRBu2sifSjBxZASb0NEvSNFOnWj2tdCLs3GOPLjX0UJkOo4w+gMio415D4NR2CQi7612ER5dnco5dcHBTn7oUEZOTdl8mLq4qykysPsCGNVV6R2F8rZaT0XuUYY8aJaeVXoQrVTvaNesS+UDkmSJfu/toswAdExPRChitFWVUrQjUNONNblFE3q67E7mrSjNF0iXAcNmjCgk9RHeeLVorwUznHLsX9UNQ94Li5HnHSzMXsbKjMbmaoKoGVZxzqI4ty6gmBru7rta9qG473NwjvY8OVUQlGeNezc9lka9NvZN8dKtQuaNIM2XePF52x+Q7iY1DlyYBhRl9KlWPUibuqibeTc1eNMU0As96gf72V9Nh8xpiN6ZuKRJorrrgsJnFmNwKLpLOqDwZj/KMCnSnVJYLLLj51UfzbppmqOamG7PteNn98+oGcFNmSRpl7AzzMpNmRlNyLaH21zZVVYFGd5xicj8owJxqbZrRIahZl+SXr/O1Ti20buJ4NXFxFWP6cr5WJNA1RSZnVqET7y5Z5gpTpHbtRPwoD+1BdCLKNQ8WIjmHpbuFp1O7utDDvmZMLr9M3lEwMHfXU9I/MOuFGQdP+Bq/qGpT8eZhRh0vXecekkdIr0emqSqV3ryO2pwz8Xsc7NFlnoG9rubphgVS/SgpZ2Wb5Bz1tfDy/f6P0P/5swA=",me="2027-01-06",ie=e=>String(e).padStart(2,"0");function ce(e){const t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(e||""));if(!t)return!1;const r=Number(t[1]),p=Number(t[2]),i=Number(t[3]);if(p<1||p>12||i<1)return!1;const c=[31,r%4===0&&r%100!==0||r%400===0?29:28,31,30,31,30,31,31,30,31,30,31];return i<=c[p-1]}function pe(e){const t=/^(\d{4})\s*[年./-]\s*(\d{1,2})\s*[月./-]\s*(\d{1,2})\s*日?$/.exec(String(e||"").trim());if(!t)return"";const r=`${t[1]}-${ie(t[2])}-${ie(t[3])}`;return ce(r)?r:""}function Ae(e){const t=String(e||"").trim();if(/^\d{0,4}(-\d{0,2}){0,2}$/.test(t))return t;if(/[年月日/.]/.test(t)){const p=pe(t);if(p)return p}const r=t.replace(/\D/g,"").slice(0,8);return r.length<=4?r:r.length<=6?`${r.slice(0,4)}-${r.slice(4)}`:`${r.slice(0,4)}-${r.slice(4,6)}-${r.slice(6)}`}function Te(e){try{return JSON.parse(window.localStorage.getItem(e)||"null")}catch{return null}}function Ve(e,t){try{window.localStorage.setItem(e,JSON.stringify(t))}catch{}}function Ie(e){let t=2166136261;for(let r=0;r<e.length;r+=1)t^=e.charCodeAt(r),t=Math.imul(t,16777619)>>>0;return(t>>>0).toString(36)}function Ue(e){const t=new Date(e);if(Number.isNaN(t.getTime()))return"";const r=i=>new Date(i.getFullYear(),i.getMonth(),i.getDate()).getTime(),p=Math.round((r(new Date)-r(t))/864e5);return p<=0?"今天":p===1?"昨天":`${ie(t.getMonth()+1)}-${ie(t.getDate())}`}function ze(){const e=new Date;return{date:`${e.getFullYear()}-${ie(e.getMonth()+1)}-${ie(e.getDate())}`,time:`${ie(e.getHours())}:${ie(e.getMinutes())}`}}s.isoDateOk=ce,s.normalizeDateText=pe,s.maskDateText=Ae,s.storeGet=Te,s.storeSet=Ve,s.hash36=Ie,s.dayLabel=Ue,s.nowParts=ze;const re=".mp-askfree,.mp-askbox,.mp-askblock,.mp-askonly,.mp-seat";s.ASK_FREE=re,s.lockParams=function(e,t){if(!e||!e.querySelectorAll)return 0;let r=0;return e.querySelectorAll("input, select, textarea").forEach(p=>{if(p.closest(re)){p.disabled=!1,p.readOnly=!1;return}p.tagName==="SELECT"||p.type==="checkbox"||p.type==="radio"||p.type==="button"?p.disabled=!!t:p.readOnly=!!t,r++}),r};const O={主星:"main",吉星:"good",煞星:"bad",辅星:"aux",杂曜:"minor"},ee={禄:"lu",权:"quan",科:"ke",忌:"ji"},de=new Set(["三台","八座","恩光","天贵"]),qe={庙:"good",旺:"good",得:"mid",利:"mid",平:"mid",不:"bad",陷:"bad"},Se={巳:[1,1],午:[1,2],未:[1,3],申:[1,4],辰:[2,1],酉:[2,4],卯:[3,1],戌:[3,4],寅:[4,1],丑:[4,2],子:[4,3],亥:[4,4]},Ge={乾:[1,1,1],兑:[1,1,0],离:[1,0,1],震:[1,0,0],巽:[0,1,1],坎:[0,1,0],艮:[0,0,1],坤:[0,0,0]},Ja=["初爻","二爻","三爻","四爻","五爻","上爻"],a=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"),Aa=(e,t)=>{const r=String(e??""),p=t?l=>a(l).replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>"):l=>a(l),i=r.match(/^(\s*[^。！？!?]{6,79}[。！？!?])([\s\S]+)$/);return!i||!i[2].trim()?p(r):`<b class="mp-it-key">${p(i[1])}</b>${p(i[2])}`},Qa=(e,t,r)=>{const x=Math.round(43),w=e?`<rect x="0" y="${2.5}" width="104" height="7" rx="${1.6}" fill="currentColor"/>`:`<rect x="0" y="${2.5}" width="${x}" height="7" rx="${1.6}" fill="currentColor"/><rect x="${x+18}" y="${2.5}" width="${104-x-18}" height="7" rx="${1.6}" fill="currentColor"/>`;return`<svg class="mp-hex${t?" hex-on":""}${r?" "+r:""}" viewBox="0 0 104 12" preserveAspectRatio="none" aria-hidden="true" focusable="false">${w}</svg>`},Ta={木:"M6 1.6V10.8M6 5.2 2.6 2.2M6 7.4 9.4 4.4",火:"M6 1.4C7.6 3.6 9.2 5.4 9.2 7.6A3.2 3.2 0 0 1 2.8 7.6C2.8 5.4 4.4 3.6 6 1.4Z",土:"M1.6 9.6h8.8M6 2.4v7.2M3.4 5.6h5.2",金:"M6 1.2 10.6 6 6 10.8 1.4 6Z",水:"M1.4 7.2C2.9 4.2 4.5 10.2 6 7.2 7.5 4.2 9.1 10.2 10.6 7.2"},et=e=>{const t=Ta[e];return t?`<svg class="mp-wxi" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="${t}" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`:""},lt=e=>`<svg class="mp-trig" viewBox="0 0 14 10" aria-hidden="true" focusable="false">${(Ge[e]||[0,0,0]).slice().reverse().map((p,i)=>{const l=i*4;return p?`<rect x="0" y="${l}" width="14" height="2" rx="0.6" fill="currentColor"/>`:`<rect x="0" y="${l}" width="5.6" height="2" rx="0.6" fill="currentColor"/><rect x="8.4" y="${l}" width="5.6" height="2" rx="0.6" fill="currentColor"/>`}).join("")}</svg>`;s._hexBar=Qa,s._wxIcon=et,s._triGlyph=lt;function mn(e,t,r){return!e||!e.length?"":e.map(p=>{const i=O[p.type]||"aux",l=p.mutagen?`<i class="pp-m ${ee[p.mutagen]}">${p.mutagen}</i>`:"",c=t&&t[p.name],m=c?`<i class="pp-m view ${ee[c]}">${c}</i>`:"",f=p.brightness?`<em class="pp-b ${qe[p.brightness]||"mid"}">${p.brightness}</em>`:"",x=p.inTemple?'<em class="pp-b good">庙</em>':"",w=r&&r[p.name]?at(r[p.name],p.name):"",C=de.has(p.name)?" st-sbg":"";return`<span class="pp-st ${i}${C}">${w}${p.name}${f}${x}${l}${m}</span>`}).join("")}function Nt(e){const t=[];for(let r=0;r<6;r++)t.push(e+r*12);return t.join(",")}const Fa=["命宫","兄弟","夫妻","子女","财帛","疾厄","迁移","交友","官禄","田宅","福德","父母"],Ze=["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"],Ye=e=>(e%12+12)%12,dt=(e,t)=>e!==t&&[Ye(t+4),Ye(t+8),Ye(t+6)].includes(e);function gn(e,t,r,p,i,l,c,m){const f=Se[e.branch]||[1,1],x=Ze.indexOf(e.branch),w=["pp-cell"];x===t?w.push("pp-soul"):dt(x,t)&&w.push("pp-tri"),e.isBody&&w.push("pp-shen"),m&&e.branch===m&&w.push("pp-laiyin"),f[0]===4&&w.push("pp-lastrow"),f[1]===4&&w.push("pp-lastcol");const C=e.shensha||{},$=Fa[Ye(t-x)];let k="";if(x===t&&p){const Y=S=>(O[S.type]||"")==="main";if(!(e.stars||[]).some(Y)){const S=p.find(E=>Ze.indexOf(E.branch)===Ye(x+6)),U=S?(S.stars||[]).filter(Y):[];U.length&&(k=`<div class="pp-borrow" title="命宫无主星，借对宫（迁移宫）主星">借 ${U.map(E=>E.name).join(" ")}</div>`)}}return`<div class="${w.join(" ")}" data-pi="${x}" data-view="${r}" role="button" tabindex="0" aria-expanded="false" style="grid-row:${f[0]};grid-column:${f[1]}">
      <div class="pp-stars">${mn(e.stars,i,un(e))}</div>
      ${k}
      <div class="pp-ages">${Nt(e.xiaoxian.age)}</div>
      ${ct(e,l)}
      ${At(e,c)}
      <div class="pp-foot">
        <div class="ft-l">
          <span class="ft-dx"><span class="pp-ss-txt">${C.boshi}</span> ${e.daxian.start}-${e.daxian.end}</span>
          <span class="pp-ss-txt">${C.jiangqian}</span>
          <span class="pp-ss-txt">${C.suiqi}</span>
        </div>
        <div class="ft-r">
          <span class="pp-ss-txt">${C.changsheng}</span>
          <span>${e.ganzhi}</span>
          <span class="ft-pn">${$}</span>
        </div>
      </div>
    </div>`}function at(e,t){return`<span class="pp-zha ${ee[e]}" title="自化${a(e)}：${a(t)}·宫干化回本宫"><svg class="z-a" viewBox="0 0 22 9" role="img" aria-label="自化${a(e)}">
        <path class="z-shaft" d="M1 7C6.6 7 11.4 5.6 17.2 3.2"/>
        <path class="z-head" d="M20.2 2 17.8 4.9 16.6 1.9Z"/>
      </svg></span>`}s._zhaMark=at;function un(e){const t={};for(const r of e.selfHua||[])!r||!r.star||!ee[r.type]||t[r.star]||(t[r.star]=r.type);return t}function ct(e,t){const r=t&&t[e.branch]||[];if(!r.length)return"";const p=r.map(i=>`<i class="${ee[i.type]||""}" title="${a(i.star)}化${a(i.type)}">${a(i.type)}<em>→${a(i.palace||"未上盘")}</em></i>`).join("");return`<div class="pp-fx">${a(e.ganzhi)}宫干 ${p}</div>`}function At(e,t){const r=t&&t[e.branch]||null;return r?`<div class="pp-hs">${Object.entries(r).map(([i,l])=>`<i>${a(i)}<em>${a(l)}</em></i>`).join("")}</div>`:""}function Gt(e){try{const t=window.Engine||window.__PP&&window.__PP.Engine;if(!t||!t.buildBazi||!e.input)return"";const r=t.buildBazi({year:e.input.year,month:e.input.month,day:e.input.day,hour:e.input.hour,minute:e.input.minute,gender:e.input.gender,trueSolar:!1});return["year","month","day","hour"].map(p=>r.pillars[p].ganzhi).join(" ")}catch{return""}}function Fn(e){try{const t=window.Engine||window.__PP&&window.__PP.Engine;return!t||!t.buildBazi||!e.input?null:t.buildBazi({year:e.input.year,month:e.input.month,day:e.input.day,hour:e.input.hour,minute:e.input.minute,gender:e.input.gender,trueSolar:!1}).pillars.day.stem}catch{return null}}s.ziweiHTML=function(e){const t=Ze.indexOf(e.soul.branch),r=e.liunian&&e.liunian[0]||null,p=r?r.age:1,i=e.palaces.find(q=>p>=q.daxian.start&&p<=q.daxian.end)||e.palaces[0],l=Ze.indexOf(i.branch),c=r?Ze.indexOf(r.lifePalace.branch):t,m=q=>{const P={};for(const j of q||[])j&&j.star&&(P[j.star]=j.type);return P},f=(e.daxianList||[]).find(q=>q.branch===i.branch)||null,x={da:m(f&&f.mutagenHits),ln:m(r&&r.mutagenHits)},w={};for(const q of e.daxianList||[])w[q.branch]=q.mutagenHits||[];const C=(()=>{const q=Fn(e);if(!q)return null;const P=(e.daxianList||[]).find(ke=>ke.stem===q);if(!P)return null;const j={};for(const ke of e.palaces)for(const ge of ke.stars||[])ge.name in j||(j[ge.name]=ke.branch);return{stem:q,items:(P.mutagenHits||[]).map(ke=>({type:ke.type,star:ke.star,branch:j[ke.star]||null,palace:j[ke.star]?(e.palaces.find(ge=>ge.branch===j[ke.star])||{}).palace:null}))}})();let $=null;if(r){$={};for(const[q,P]of Object.entries(r))/^(流|年解)/.test(q)&&typeof P=="string"&&Ze.includes(P)&&($[P]=$[P]||{},$[P][q]=P)}const k={da:f&&f.yunStars?(()=>{const q={};for(const[P,j]of Object.entries(f.yunStars))(q[j]=q[j]||{})[P]=j;if(f.yunSuiqi)for(const[P,j]of Object.entries(f.yunSuiqi))(q[j]=q[j]||{})[P]=j;if(f.yunJiangqian)for(const[P,j]of Object.entries(f.yunJiangqian))(q[j]=q[j]||{})[P]=j;return q})():null,ln:$};if(e.liunian&&e.liunian.length){const q=e.liunian.find(P=>P.ganzhi===(e._lnSel||e.liunian[0].ganzhi))||e.liunian[0];if(q.lnSuiqi)for(const[P,j]of Object.entries(q.lnSuiqi))($[j]=$[j]||{})[P]=j;if(q.lnJiangqian)for(const[P,j]of Object.entries(q.lnJiangqian))($[j]=$[j]||{})[P]=j}const Y=(q,P)=>e.palaces.map(j=>gn(j,q,P,e.palaces,x[P]||null,w,k[P]||null,e.laiyin&&e.laiyin.branch)).join(""),S=(q,P)=>`<div class="pp-center">
        ${P==="da"?`<div class="ct-t1">大限 ${i.ganzhi}　${i.daxian.start}–${i.daxian.end} 虚岁</div>`:P==="ln"&&r?`<div class="ct-t1">流年 ${r.ganzhi}　虚岁 ${r.age}</div>`:`<div class="ct-t1">${e.daxian.rule.slice(0,2)}　${e.bureau.name}</div>`}
        <div class="ct-t2">公历 ${e.input.year}-${String(e.input.month).padStart(2,"0")}-${String(e.input.day).padStart(2,"0")} ${String(e.input.hour).padStart(2,"0")}:${String(e.input.minute).padStart(2,"0")}</div>
        <div class="ct-t2">农历 ${e.lunar.year}年${e.lunar.isLeap?`闰${e.lunar.monthRaw||e.lunar.month}`:e.lunar.month}月${e.lunar.day}日${e.hourBranch}时${e.lunar.isLeap&&e.lunar.monthRaw&&e.lunar.month!==e.lunar.monthRaw?`（按${e.lunar.month}月起盘）`:""}</div>
        ${Gt(e)?`<div class="ct-t3">${Gt(e)}</div>`:""}
        ${e.nonJieqi?`<div class="ct-t3 ct-t3nj" title="${a(e.nonJieqi.note)}">${e.nonJieqi.year} ${e.nonJieqi.month} ${e.nonJieqi.day} ${e.nonJieqi.hour}<em class="nj-tag">非节气</em></div>`:""}
        <div class="ct-t4">命主 ${e.lifeMaster}${e.lifeMasterNote?`<span class="pp-dim" title="${a(e.lifeMasterNote)}">＊</span>`:""}　身主 ${e.bodyMaster}${e.bodyMasterNote?`<span class="pp-dim" title="${a(e.bodyMasterNote)}">＊</span>`:""}</div>
        <div class="ct-t4">命宫 ${e.soul.branch}　身宫 ${e.body.branch}</div>
        ${P==="da"||P==="ln"?`<div class="ct-t4 pp-viewhua">${P==="da"?"大限":"流年"}四化　${(P==="da"?x.da:x.ln)&&Object.keys(P==="da"?x.da:x.ln).length?Object.entries(P==="da"?x.da:x.ln).map(([ke,ge])=>`${ke}化${ge}`).join("　"):'<span class="pp-dim">未飞四化</span>'}</div>`:""}
        <div class="pp-copts">
          <details class="pp-cmore"><summary>盘心细项</summary>
            <div class="ct-t4">子年斗君 ${e.doujun?e.doujun.zinian:"—"}　流年斗君 ${r&&r.doujun?r.doujun:"—"}</div>
            <div class="ct-t4">紫微 ${e.ziwei}　天府 ${e.tianfu}　${P==="da"?"大限命宫 "+Ze[l]:P==="ln"?"流年命宫 "+Ze[c]:"本命命宫 "+e.soul.branch}</div>
          </details>
          <div class="pp-legend"><span class="pp-m lu">禄</span><span class="pp-m quan">权</span><span class="pp-m ke">科</span><span class="pp-m ji">忌</span><details class="pp-lg"><summary>图例</summary><div class="pp-lg-b"><span class="lg-t">实心=生年四化</span><span class="lg-t">空心=大限/流年四化</span><span class="lg-t">箭头=自化</span><span class="lg-t">红框=命宫</span><span class="lg-t">浅底=三方四正</span></div></details></div>
        </div>
      </div>`,U=q=>{const P=q==="da"?`大限 ${i.ganzhi}`:q==="ln"&&r?`流年 ${r.ganzhi}`:"本命",j=(Gt(e)||"").split(" ")[0]||"";return`<div class="pp-cal"><b class="cal-sc"></b><span class="cal-sep">·</span><span>${P}</span>${j?`<span class="cal-sep">·</span><span>${e.input.year} ${j}</span>`:""}</div>`},E=(q,P,j)=>`<div class="pp-body ${q}" data-view="${j}" data-soul="${P}">${U(j)}<div class="pp-grid">${Y(P,j)}${S(P,j)}</div><div class="pp-detail"></div></div>`,ae=e.changqu,G=ae?`<div class="pp-chips">
      <span class="pp-chip">昌 ${ae.wenchang.branch}（${ae.wenchang.palace}）</span>
      <span class="pp-chip">曲 ${ae.wenqu.branch}（${ae.wenqu.palace}）</span>
      <span class="pp-chip">${ae.relation}</span>
      <span class="pp-chip">入命三方 ${ae.inSoulSanfang?"是":"否"}</span>
      <span class="pp-chip ${ae.absorb.label==="杂"?"warn":"ok"}">吸收·${ae.absorb.label}</span>
    </div>`:"",te=(e.patterns||[]).length?`<div class="pp-chips">${e.patterns.map(q=>{const P=q.status==="broken"&&Array.isArray(q.breaks)&&q.breaks.length,j=`${q.evidence||""}${P?`；破格：${q.breaks.join("；")}`:""}`;return`<span class="pp-chip ${P?"broken":q.tone==="good"?"ok":q.tone==="bad"?"warn":""}" title="${a(j)}">${q.name}${P?"（破格）":""}</span>`}).join("")}</div>`:"",L=(e.daxianList||[]).length?`<div class="pp-chips">${e.daxianList.slice(0,8).map(q=>`<span class="pp-chip" title="${a(`${q.ganzhi} 宫干四化：`+q.mutagenHits.map(P=>`${P.star}化${P.type}→${P.palace||"未上盘"}`).join("、"))}">${q.branch} ${q.ages[0]}-${q.ages[1]}</span>`).join("")}</div>`:"",M=r&&r.mutagenHits&&r.mutagenHits.length?`<div class="pp-chips">${r.mutagenHits.map(q=>`<span class="pp-chip ${q.type==="忌"?"warn":q.type==="禄"?"ok":""}">${q.star}化${q.type}→${q.palace||"未上盘"}</span>`).join("")}</div>`:"",N=e.zuoyao,b=N?N.placed&&N.placed.length?`<div class="pp-sec"><div class="pp-sec-h">杂曜全表 · 已排 ${N.placed.length} 颗（${N.starTotal} 颗盘）</div>
        <div class="pp-chips">${N.placed.map(q=>`<span class="pp-chip${q.inTemple?" ok":""}" title="${a(q.meaning||"")}">${a(q.name)} ${a(q.branch)}（${a(q.palace)}）${q.inTemple?"·庙":""}</span>`).join("")}</div>
        <details class="pp-zy"><summary>逐颗安星诀（${N.placed.length} 条 · 出多处近代通行辑本并核，属通行说，不是《全书》原文）</summary><div class="pp-zy-v">${a(N.verses).replace(/\n/g,"<br>")}</div></div></details>
        ${N.skipped&&N.skipped.length?`<div class="pp-zy-s">${N.skipped.map(q=>a(q)).join("")}</div>`:""}</div>`:`<div class="pp-sec"><details class="pp-zy-s pp-zy-min"><summary class="pp-sec-h">杂曜 · 本盘 ${N.starTotal} 颗（通行简盘）</summary>
        <div class="zy-s-v">开「杂曜全表」追加十二颗：解神·天巫·天月·阴煞（生月）／天官·天福·天厨（生年干）／蜚廉·天德·年解（生年支）／天才（命宫＋生年支）·天寿（身宫＋生年支）。${N.skipped&&N.skipped.length?`不另立：${N.skipped.map(q=>a(q)).join("")}`:""}</div></details></div>`:"",ye=e.flyChains?(()=>{const q=["禄","权","科","忌"].map(P=>{const j=e.flyChains[P];if(!j||!j.steps.length)return"";const ke=j.path.map(Z=>String(Z).replace(/宫$/,"")).join("→"),ge=j.steps.map(Z=>`${Z.from}（${Z.fromStem}）化${P}${Z.star}→${Z.to}`).join("；");return`<span class="pp-chip ${P==="忌"?"warn":P==="禄"?"ok":""}" title="${a(ge)}">飞${P} ${a(ke)}${j.closed?"↺":""}</span>`}).join("");return q?`<div class="pp-chips">${q}</div>`:""})():"",we=e.flyComposite&&Array.isArray(e.flyComposite.labels)&&e.flyComposite.labels.length?`<div class="pp-chips">${e.flyComposite.labels.map(q=>{const P=/忌/.test(q)?"warn":/自化/.test(q)?"":"ok",j=_=>String(_).replace(/^.*?会/,"").replace(/^禄忌同宫/,"").replace(/自化$/,""),ke=(e.flyComposite.targets||[]).find(_=>_.palace===j(q)),ge=ke?ke.incoming.map(_=>`${_.from}化${_.type}${_.star}`).join("、"):e.flyComposite.note;return`<span class="pp-chip ${P}" title="${a(ge)}">三方四正 ${a(q)}</span>`}).join("")}</div>`:"",$e=e.flow,_e=$e?(()=>{const q=ge=>(ge.mutagenHits||[]).length?ge.mutagenHits.map(_=>`<i>${_.star}化${_.type}<em>→${_.palace||"未上盘"}</em></i>`).join(""):'<i class="dim">宫干无四化</i>',P=(ge,_,Z,W)=>`<div class="flow-row" data-t="${ge}"><b>${_}</b><span class="flow-p"><span class="flow-k">${Z.ganzhi||"—"}　落${Z.palace||"未上盘"}（${Z.branch}）</span>${W?`<em class="flow-same">${W}</em>`:""}</span><span class="flow-m">${q(Z)}</span></div>`,ke=$e.day.branch===$e.month.branch?"（日数走满一圈，故同宫）":"";return`<div class="pp-flow">
        <div class="flow-row"><b>基准</b><span class="flow-p">${$e.asOf.solar}</span><span class="flow-m">农历 ${$e.asOf.lunar}　流年 ${$e.asOf.yearGanzhi}（斗君 ${$e.year.doujun}）</span></div>
        ${P("month",`流月 ${$e.month.index} 月`,$e.month)}
        ${P("day",`流日 ${$e.day.index} 日`,$e.day,ke)}
        ${P("hour",`流时 ${Ze[$e.hour.hourIndex]}时`,$e.hour)}
      </div>`})():"";s._zw=e;const J={巳:[1,1],午:[1,2],未:[1,3],申:[1,4],辰:[2,1],酉:[2,4],卯:[3,1],戌:[3,4],寅:[4,1],丑:[4,2],子:[4,3],亥:[4,4]},Me=`<div class="zw-map" role="img" aria-label="紫微主星分布速览">${(e.palaces||[]).map(q=>{const P=J[q.branch];if(!P)return"";const j=(q.stars||[]).filter(ge=>ge.type==="主星"),ke=j.length?j.map(ge=>`${a(ge.name)}${ge.mutagen?`<em class="${ge.mutagen==="禄"?"lu":ge.mutagen==="权"?"quan":ge.mutagen==="科"?"ke":"ji"}">${a(ge.mutagen)}</em>`:""}${ge.brightness?`<u${/陷|不/.test(ge.brightness)?' class="fall"':""}>${a(ge.brightness)}</u>`:""}`).join("·"):"空宫";return`<div class="zw-mc${q.isSoul?" soul":""}${q.isBody?" body":""}${j.length?"":" empty"}" style="grid-area:${P[0]}/${P[1]}"><b>${a(q.branch)}<i>${a(q.palace||"")}</i></b><span class="zw-ms">${ke}</span>${q.isSoul?'<span class="zw-tag">命</span>':""}${q.isBody?'<span class="zw-tag b">身</span>':""}</div>`}).join("")}<div class="zw-map-center">主星分布</div></div>`;return s.briefHTML(e)+Me+`<div class="pp">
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
      ${$e?'<input type="checkbox" id="ppm-t-month" class="pp-r"><input type="checkbox" id="ppm-t-day" class="pp-r"><input type="checkbox" id="ppm-t-hour" class="pp-r">':""}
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
      ${$e?`<div class="pp-modes pp-time">
        <label for="ppm-t-month">＋流月</label><label for="ppm-t-day">＋流日</label><label for="ppm-t-hour">＋流时</label>
        <span class="pp-soon">要落到这个月这几天，再往下一层</span>
      </div>`:""}
      <div class="pp-modes pp-schools">
        <label for="ppm-sc-sihe">四化</label><label for="ppm-sc-feixing">飞星</label><label for="ppm-sc-sanhe">三合</label>
      </div>
      ${E("ben",t,"ben")}
      ${E("da",l,"da")}
      ${E("ln",c,"ln")}
      ${(()=>{if(!C)return"";const q={禄:"rl",权:"rq",科:"rk",忌:"rj"},P=C.items.map(j=>`<i><em class="${q[j.type]||""}">${j.type}</em>${a(j.star)}<em>${a(j.branch||"?")}${j.palace?`·${a(j.palace)}`:""}</em></i>`).join("");return`<div class="pp-rigan"><b>日干${a(C.stem)}四化</b>${P}</div>`})()}
      <div class="pp-zhlegend">自化图示　<span class="z-lu">${s._zhaMark("禄","本宫")}禄</span><span class="z-quan">${s._zhaMark("权","本宫")}权</span><span class="z-ke">${s._zhaMark("科","本宫")}科</span><span class="z-ji">${s._zhaMark("忌","本宫")}忌</span></div>
      <div class="pp-flywrap">${ye}${we}</div>
      ${_e}
    </div>${(()=>{const q=G+te+L+M+b;return q?`<div class="mp-zw-tags">${q}</div>`:""})()}`};function La(e){return e.length?e.map(t=>{const r=O[t.type]||"aux",p=t.brightness?`<em class="dt-br ${qe[t.brightness]||"mid"}">${t.brightness}</em>`:"",i=t.inTemple?'<em class="dt-br good">庙</em>':"",l=t.mutagen?`<i class="pp-m ${ee[t.mutagen]}">${t.mutagen}</i>`:"";return`<span class="dt-st ${r}">${t.name}${p}${i}${l}</span>`}).join(""):'<span class="dt-empty">无</span>'}function mt(e,t){const r=s._zw;if(!r)return"";const p=L=>r.palaces.find(M=>Ze.indexOf(M.branch)===L),i=p(e)||r.palaces.find(L=>Ze.indexOf(L.branch)===e);if(!i)return"";const l=Ze.indexOf(i.branch),c=Fa[Ye(t-l)],m=i.shensha||{},f=i.stars.filter(L=>L.type==="主星"),x=i.stars.filter(L=>L.type==="吉星"||L.type==="辅星"),w=i.stars.filter(L=>L.type==="煞星"),C=i.stars.filter(L=>!["主星","吉星","辅星","煞星"].includes(L.type)),$=(i.selfHua||[]).length?i.selfHua.map(L=>`<span class="dt-self">${at(L.type,L.star||"本宫")}${a(L.star||"")}</span>`).join(""):'<span class="dt-empty">无</span>',k=[Ye(l+4),Ye(l+8),Ye(l+6)].map(L=>{const M=p(L),N=Fa[Ye(t-L)],b=M?M.stars.filter(we=>we.type==="主星").map(we=>we.name).join("、"):"",ye=L===Ye(l+6)?"对宫":"三合";return`<span class="dt-st">${N}[${Ze[L]}]<b>${b||"无主星"}</b><em>${ye}</em></span>`}).join(""),Y=p(Ye(l+6)),S=Y?Y.stars.filter(L=>L.type==="主星"):[],U=f.length?La(f):`<span class="dt-empty">无主星</span><span class="dt-tri">　借对宫 <b>${S.length?S.map(L=>L.name).join("、"):"亦无主星"}</b></span>`,E=(L,M)=>`<div class="dt-dr"><span class="dt-k">${L}</span><div class="dt-v">${M}</div></div>`,ae=Fa.length,G=Ye(t-l),te=Fa.map((L,M)=>{const N=Ye(l+(M-G+ae)%ae);return`<span class="dt-st">${Fa[M]}[${Ze[N]}]</span>`}).join("");return`<div class="dt-dh">
        <b>${c}</b><span>${i.branch}宫 · ${i.ganzhi}</span>
        <span>大限 ${i.daxian.start}–${i.daxian.end} 虚岁</span>
        <span>小限起 ${i.xiaoxian.age} 岁（虚岁）</span>
        ${i.isBody?"<span>· 身宫</span>":""}
        <span class="dt-x" data-pp-close="1">收起</span>
      </div>
      ${E("主星",U)}
      ${E("吉辅",La(x))}
      ${w.length?E("煞星",La(w)):""}
      ${C.length?E("杂曜",La(C)):""}
      ${E("宫干四化",$)}
      ${E("十二神",`<span class="dt-tri">长生 ${m.changsheng||"—"}　博士 ${m.boshi||"—"}　将前 ${m.jiangqian||"—"}　岁前 ${m.suiqi||"—"}</span>`)}
      ${E("三方四正",`<span class="dt-tri">${k}</span>`)}
      ${E("太极转换",`<span class="dt-tri dt-taiji">以${c}[${i.branch}]立太极${te}</span>`)}
      <div class="hint">三方四正在盘上已同步标出（浅红描边）。再点一次本宫可收起。</div>`}function gt(e){e.querySelectorAll(".pp-cell.pp-sel,.pp-cell.pp-link").forEach(t=>{t.classList.remove("pp-sel"),t.classList.remove("pp-link")}),e.querySelectorAll('.pp-cell[aria-expanded="true"]').forEach(t=>t.setAttribute("aria-expanded","false"))}const In={};function Zt(e,t){Yt(e);const r=e.querySelector(".pp-grid");if(!r)return;const p=[t,(t+6)%12,(t+4)%12,(t+8)%12],i=f=>{const x=e.querySelector('.pp-cell[data-pi="'+f+'"]');if(!x)return null;const w=Number(x.style.gridRow),C=Number(x.style.gridColumn),$=Math.min(75,Math.max(25,(w-.5)*25));return C===1?[25,$]:[75,$]},l=p.map(i);if(l.some(f=>!f))return;const c=document.createElementNS("http://www.w3.org/2000/svg","svg");c.setAttribute("class","pp-sf"),c.setAttribute("viewBox","0 0 100 100"),c.setAttribute("preserveAspectRatio","none");const m=(f,x,w,C)=>{const $=document.createElementNS("http://www.w3.org/2000/svg","line");$.setAttribute("x1",f),$.setAttribute("y1",x),$.setAttribute("x2",w),$.setAttribute("y2",C),c.appendChild($)};m(l[0][0],l[0][1],l[1][0],l[1][1]),m(l[1][0],l[1][1],l[2][0],l[2][1]),m(l[2][0],l[2][1],l[3][0],l[3][1]),m(l[3][0],l[3][1],l[0][0],l[0][1]);for(let f=0;f<4;f++){const x=document.createElementNS("http://www.w3.org/2000/svg","circle");x.setAttribute("cx",l[f][0]),x.setAttribute("cy",l[f][1]),x.setAttribute("r",f===0?.9:.7),f===0&&x.setAttribute("style","fill:var(--red);opacity:.85"),c.appendChild(x)}r.style.position="relative",r.appendChild(c)}function Yt(e){const t=e.querySelector("svg.pp-sf");t&&t.remove()}const ka=["ppm-d-ss","ppm-d-sbg","ppm-d-zha","ppm-d-ages","ppm-d-sizhu","ppm-d-rigan","ppm-d-njq","ppm-d-tjz","ppm-d-small","ppm-d-shen","ppm-d-hua","ppm-d-sf","ppm-d-laiyin","ppm-d-zha-bold","ppm-d-bad-ink","ppm-d-bold","ppm-d-hs"],fn={simple:["ppm-d-hua","ppm-d-shen"],std:["ppm-d-ss","ppm-d-sbg","ppm-d-zha","ppm-d-ages","ppm-d-sizhu","ppm-d-small","ppm-d-shen","ppm-d-hua","ppm-d-sf","ppm-d-laiyin"],expert:ka.slice()};function Kt(e,t){const r=fn[e];if(!r||typeof document>"u")return!1;const p=t&&t.querySelector?t:document;return ka.forEach(i=>{const l=p.querySelector("#"+i);l&&(l.checked=r.indexOf(i)>=0)}),p.querySelectorAll("[data-pp-preset]").forEach(i=>{i.classList.toggle("on",i.getAttribute("data-pp-preset")===e)}),!0}s.DISP_PRESETS=fn,s.DISP_ALL=ka,s.applyDispPreset=Kt;function pa(){if(pa.done||typeof document>"u"||!document.addEventListener)return;pa.done=!0;const e=t=>{const r=t.closest(".pp-body");if(!r)return;const p=r.querySelector(".pp-detail");if(!p)return;if(t.classList.contains("pp-sel")){gt(r),Yt(r),p.classList.remove("open"),p.innerHTML="";return}gt(r);const i=Number(t.dataset.pi),l=Number(r.dataset.soul);Zt(r,i),r.querySelectorAll(".pp-cell").forEach(m=>{const f=Number(m.dataset.pi);(f===Ye(i+4)||f===Ye(i+8)||f===Ye(i+6))&&m.classList.add("pp-link")}),t.classList.add("pp-sel"),t.setAttribute("aria-expanded","true"),p.innerHTML=mt(i,l),p.classList.add("open")};document.addEventListener("click",t=>{const r=t.target,p=r&&r.closest?r.closest("[data-pp-preset]"):null;if(p){Kt(p.getAttribute("data-pp-preset"),p.closest(".pp"));return}if(r&&r.closest&&r.closest("[data-pp-close]")){const l=r.closest(".pp-body");if(l){gt(l),Yt(l);const c=l.querySelector(".pp-detail");c&&(c.classList.remove("open"),c.innerHTML="");return}}const i=r&&r.closest?r.closest(".pp-cell[data-pi]"):null;i&&e(i)}),document.addEventListener("keydown",t=>{if(t.key!=="Enter"&&t.key!==" ")return;const r=t.target&&t.target.closest?t.target.closest(".pp-cell[data-pi]"):null;r&&(t.preventDefault(),e(r))}),document.addEventListener("change",t=>{const r=t.target;if(!r||!r.id||ka.indexOf(r.id)<0)return;const p=r.closest?r.closest(".pp"):null;p&&p.querySelectorAll("[data-pp-preset]").forEach(i=>i.classList.remove("on"))})}s.bindZiwei=pa,s._palaceDetailHTML=mt,pa();function Tt(e,t){const r=t||{},p=e.slice().sort((i,l)=>l.position-i.position);return r.plain?p.map(i=>`<div class="mp-hy-row hy-plain${i.moving?" is-mv":""}">
        <span class="mp-hy-nm">${i.name||Ja[i.position-1]}</span>
        ${Qa(i.yinYang==="阳",i.moving)}
      </div>`).join(""):p.map(i=>{const l=i.yinYang==="阳",c=r.shiYing?i.position===r.shi?'<span class="mp-hy-sy is-shi">世</span>':i.position===r.ying?'<span class="mp-hy-sy is-ying">应</span>':"<span></span>":"<span></span>",m=i.moving?`<i class="mp-hy-mv" title="动爻">${l?"○":"×"}</i>`:'<i class="mp-hy-mv"></i>',f=tt[i.element]||"",x=a(i.ganzhi||""),w=f&&x?`<span class="${f}">${x}</span>`:x;return`<div class="mp-hy-row${i.moving?" is-mv":""}">
        ${c}
        <span class="mp-hy-nm">${i.name||Ja[i.position-1]}</span>
        <span class="mp-hy-ln">${Qa(l,i.moving)}${m}</span>
        <span class="mp-hy-gz">${w}</span>
        <span class="mp-hy-lq">${a(i.liuqin||"")}</span>
        <span class="mp-hy-ls">${a(i.liushen||"")}</span>
      </div>`}).join("")}s.liuyaoHTML=function(e){const t=(N,b,ye)=>`<div class="mp-hy-box ${ye}">
      <div class="mp-hy-h"><span class="mp-ly-kind">${N}</span><b>${a(b.name)}</b><span class="mp-ly-gsub">${a(b.palace)} · ${a(b.palaceElement)}</span></div>
      <div class="mp-hy">${Tt(b.lines,{shiYing:!0,shi:b.shi,ying:b.ying})}</div>
    </div>`,r=t("本卦",e.ben,"is-ben"),p=e.bian?t("变卦",e.bian,"is-bian"):`<div class="mp-hy-box is-quiet"><div class="mp-hy-h"><b>六爻安静</b><span class="mp-ly-gsub">无动爻，不取变卦</span></div>
          <div class="mp-ly-quiet">断卦以本卦卦辞与世应生克为主。</div></div>`,i=e.cast||{},l=Array.isArray(i.lines)?i.lines:[],c=(Array.isArray(i.notation)?i.notation:[]).map((N,b)=>{const ye=String(N).split(/\s+/);return`<span class="mp-ly-tok${l[b]===6||l[b]===9?" is-mv":""}">${a(ye[0]||"")}${ye[1]?`<i>${a(ye[1])}</i>`:""}</span>`}).join(""),m=e.body&&Array.isArray(e.body.labels)?e.body.labels:[],f=m.length?`<div class="pp-chips">${m.map(N=>`<span class="pp-chip ${/伏吟/.test(N)||/反吟/.test(N)||/化退神/.test(N)?"warn":/六冲|散/.test(N)?"":"ok"}">${a(N)}</span>`).join("")}</div>`:'<div class="pp-chips"><span class="pp-chip">卦体无六冲、六合、伏吟、反吟</span></div>',x=e.useGod&&e.useGod.liuqin?e.useGod:null,w=x?`<div class="pp-chips">${x.labels.map(N=>`<span class="pp-chip ${/空亡|退神|受克|泄气|不上卦/.test(N)?"warn":/持世|化进|六合|得飞神生/.test(N)?"ok":""}">${a(N)}</span>`).join("")}</div>`:'<div class="pp-chips"><span class="pp-chip">用神未取（未指明所问之事）</span></div>',C=e.useGodStrength&&Array.isArray(e.useGodStrength.labels)?e.useGodStrength:null,$=C&&C.labels.length?`<div class="pp-chips">${C.labels.map(N=>`<span class="pp-chip ${/死|囚|月破|受日辰克|泄|耗/.test(N)?"warn":/旺|相|得日辰生|比和/.test(N)?"ok":""}">${a(N)}</span>`).join("")}</div>`:"",k=e.fushenAccess&&Array.isArray(e.fushenAccess.labels)?e.fushenAccess:null,Y=k&&k.labels.length?`<div class="pp-chips">${k.labels.map(N=>`<span class="pp-chip ${/可出/.test(N)?"ok":/受压难出|有助有压/.test(N)?"warn":""}">伏神${a(N)}</span>`).join("")}</div>`:"",S=e.yingqi&&Array.isArray(e.yingqi.labels)?e.yingqi:null,U=S&&S.labels.length?`<div class="pp-chips">${S.labels.map(N=>`<span class="pp-chip ${/应期偏速/.test(N)?"ok":/应期待解/.test(N)?"warn":""}" title="只列地支，不出日期">${a(N)}</span>`).join("")}</div>`:"",E=e.jinTuiPower&&Array.isArray(e.jinTuiPower.labels)?e.jinTuiPower:null,ae=E&&E.labels.length?`<div class="pp-chips">${E.labels.map(N=>`<span class="pp-chip ${/后劲足|退得缓/.test(N)?"ok":/有限|进得虚|退得实|月破|未定/.test(N)?"warn":""}">${a(N)}</span>`).join("")}</div>`:"",G=e.hexStrength&&Array.isArray(e.hexStrength.labels)?e.hexStrength:null,te=G&&G.labels.length?`<div class="pp-chips">${G.labels.map(N=>`<span class="pp-chip ${/死|囚|月破|冲空/.test(N)?"warn":/旺|相/.test(N)?"ok":""}">${a(N)}</span>`).join("")}</div>`:"",L=(N,b)=>b?`<div class="mp-ly-row"><span class="mp-ly-k">${N}</span>${b}</div>`:"",M=L("卦体",f)+L("用神",w)+L("旺衰",$)+L("伏神",Y)+L("应期",U)+L("进退",ae)+L("全卦",te);return s.briefHTML(e)+`<div class="pp mp-ly">
      <div class="mp-ly-head">
        <div class="mp-ly-cast"><span class="mp-ly-lab">起卦</span><span class="mp-ly-hint">自下而上</span><span class="mp-ly-toks">${c}</span></div>
        <span class="mp-ly-day"><i>日辰</i><b>${a(e.dayGanZhi.name)}</b></span>
      </div>
      <div class="mp-hy-wrap">${r}${p}</div>
      <div class="mp-ly-tags">${M}</div>
    </div>`},s.meihuaHTML=function(e){const t=(S,U,E,ae,G)=>{const L=[...Ge[ae]||[0,0,0],...Ge[E]||[0,0,0]].slice().reverse().map(M=>Qa(!!M,!1,"sm")).join("");return`<div class="mp-hexbox hb-mini">
        <div class="hb-h">${S}</div>
        <div class="hb-n">${U}</div>
        <div class="mp-mh-mini">${L}</div>
        <div class="hb-s">${G||`上${E} 下${ae}`}</div>
      </div>`},r=S=>{const U=Lt[S];return U?`<span class="mp-trib-el ${tt[U]||""}">${et(U)}${U}</span>`:""},p=e.lines.slice().sort((S,U)=>U.position-S.position),i=p.slice(0,3),l=p.slice(3),c=e.moving>=4,m=(S,U,E,ae)=>`<div class="mp-trib">
      <div class="mp-trib-h"><span class="mp-trib-k">${S}</span>${lt(U)}<b class="mp-trib-n">${U}</b>${r(U)}<span class="mp-tritag ${ae?"tritag-ti":"tritag-yong"}">${ae?"体":"用"}</span></div>
      <div class="mp-hy">${Tt(E,{plain:!0})}</div>
    </div>`,f=`<div class="mp-hexbox">
      <div class="hb-h"><span>本卦</span><span class="hb-move">动 ${e.movingName}</span></div>
      <div class="hb-n">${e.ben.name}</div>
      ${m("上卦",e.ben.upper,i,!c)}
      ${m("下卦",e.ben.lower,l,c)}
      <div class="hb-s">${e.source}</div>
    </div>`,x=e.bodyUse.level,w=x.includes("凶")?"bad":x.includes("吉")?"good":"flat",C=(S,U,E,ae,G,te)=>`<span class="mp-mh-side ${S}"><span class="mp-tritag ${E}">${U}</span><b>${a(ae)}</b><em class="${tt[G]||""}">${a(G)}</em><small>${te}</small></span>`,$=`<div class="mp-mh-rel is-${w}">
      <div class="mp-mh-duo">
        ${C("is-ti","体","tritag-ti",e.bodyUse.body.trigram,e.bodyUse.body.element,"代表你")}
        ${C("is-yong","用","tritag-yong",e.bodyUse.use.trigram,e.bodyUse.use.element,"代表所问")}
      </div>
      <div class="mp-mh-verdict"><span class="mh-lv ${w}">${a(x)}</span><span>${a(e.bodyUse.relation)}</span></div>
    </div>`,k=ut(e.cuo.name)||["",""],Y=ut(e.zong.name)||["",""];return s.briefHTML(e)+`<div class="pp mp-mh">
      <div class="mp-mh-main">
        ${f}
        ${t("互卦",e.hu.name,e.hu.upper,e.hu.lower,"中藏之象")}
        ${t("变卦",e.bian.name,e.bian.upper,e.bian.lower,`动 ${e.movingName} 后`)}
        ${t("错卦",e.cuo.name,k[0],k[1],"六爻全变")}
        ${t("综卦",e.zong.name,Y[0],Y[1],"整卦倒转")}
      </div>
      ${$}
    </div>`};const xn={乾为天:["乾","乾"],天风姤:["乾","巽"],天山遁:["乾","艮"],天地否:["乾","坤"],风地观:["巽","坤"],山地剥:["艮","坤"],火地晋:["离","坤"],火天大有:["离","乾"],坎为水:["坎","坎"],水泽节:["坎","兑"],水雷屯:["坎","震"],水火既济:["坎","离"],泽火革:["兑","离"],雷火丰:["震","离"],地火明夷:["坤","离"],地水师:["坤","坎"],艮为山:["艮","艮"],山火贲:["艮","离"],山天大畜:["艮","乾"],山泽损:["艮","兑"],火泽睽:["离","兑"],天泽履:["乾","兑"],风泽中孚:["巽","兑"],风山渐:["巽","艮"],震为雷:["震","震"],雷地豫:["震","坤"],雷水解:["震","坎"],雷风恒:["震","巽"],地风升:["坤","巽"],水风井:["坎","巽"],泽风大过:["兑","巽"],泽雷随:["兑","震"],巽为风:["巽","巽"],风天小畜:["巽","乾"],风火家人:["巽","离"],风雷益:["巽","震"],天雷无妄:["乾","震"],火雷噬嗑:["离","震"],山雷颐:["艮","震"],山风蛊:["艮","巽"],离为火:["离","离"],火山旅:["离","艮"],火风鼎:["离","巽"],火水未济:["离","坎"],山水蒙:["艮","坎"],风水涣:["巽","坎"],天水讼:["乾","坎"],天火同人:["乾","离"],坤为地:["坤","坤"],地雷复:["坤","震"],地泽临:["坤","兑"],地天泰:["坤","乾"],雷天大壮:["震","乾"],泽天夬:["兑","乾"],水天需:["坎","乾"],水地比:["坎","坤"],兑为泽:["兑","兑"],泽水困:["兑","坎"],泽地萃:["兑","坤"],泽山咸:["兑","艮"],水山蹇:["坎","艮"],地山谦:["坤","艮"],雷山小过:["震","艮"],雷泽归妹:["震","兑"]},Lt={乾:"金",兑:"金",离:"火",震:"木",巽:"木",坎:"水",艮:"土",坤:"土"},tt={木:"wx-wood",火:"wx-fire",土:"wx-earth",金:"wx-metal",水:"wx-water"},Ei=e=>Lt[e]?` ${Lt[e]}`:"",ut=e=>xn[e]||null;s.daliurenHTML=function(e){const t=e.sanChuan,r=(x,w)=>`<div class="mp-dl-sc-c">
      <div class="mp-dl-sc-k">${w}</div>
      <div class="mp-dl-sc-z">${x.zhi}</div>
      <div class="mp-dl-sc-j">${x.jiangFull||x.jiang}</div>
      <div class="mp-dl-sc-l">${x.liuQin}${x.xunKong?" · 空":""}</div>
    </div>`,p=`<div class="mp-dl-sc-c ge">
      <div class="mp-dl-sc-k">格局</div>
      <div class="mp-dl-sc-gn">${e.geJu.name}</div>
      <div class="mp-dl-sc-l">${e.geJu.detail}</div>
    </div>`,i=e.siKe.slice().map(x=>`<div class="mp-dl-sk-c">
      <div class="mp-dl-sk-k">${["一课","二课","三课","四课"][x.position-1]||x.position+"课"}</div>
      <div class="mp-dl-sk-s">${x.shang}</div>
      <div class="mp-dl-sk-x">${x.xia}</div>
      <div class="mp-dl-sk-r">${x.relation} · ${x.jiangFull||x.jiang}</div>
    </div>`).join(""),l=e.pan.map(x=>{const w=Se[x.di]||[1,1];return`<div class="mp-dl-pc" style="grid-row:${w[0]};grid-column:${w[1]}">
        <div class="tz">${x.tian}</div>
        <div class="dz">地盘 ${x.di}</div>
        <div class="jz">${x.jiangFull}</div>
      </div>`}).join(""),c=`<div class="mp-dl-c">
      <div class="dl-t1">${e.dayGanZhi}日　${e.hourZhi}时</div>
      <div class="dl-t2">${e.dayNight}贵 · 月将 ${e.yueJiang.name}${e.yueJiang.zhi} · 贵人${e.guiren.reverse?"逆":"顺"}行</div>
      <div class="dl-t3">${t.chu.zhi} → ${t.zhong.zhi} → ${t.mo.zhi}</div>
      <div class="dl-t2">节气 ${e.jieqi.name}${e.jieqi.time?" "+e.jieqi.time:""}</div>
    </div>`,m=e.classics;let f="";if(m&&m.yong){const x=[];m.qi&&x.push(`<div class="mp-dl-cl-card"><h4>用神气机</h4><div class="mp-dl-cl-key">${a(m.qi.label)}</div><p>${a(m.qi.text)}</p></div>`),m.imagery&&x.push(`<div class="mp-dl-cl-card"><h4>发用取象</h4><div class="mp-dl-cl-key">${a(m.yong.zhi)}属${a(m.yong.element)} · ${a(m.imagery.hint)}</div><p>${a(m.imagery.text)}</p></div>`),m.relation&&x.push(`<div class="mp-dl-cl-card"><h4>课体顺逆</h4><div class="mp-dl-cl-key">${a(m.relation.label)}</div><p>${a(m.relation.text)}</p></div>`),m.timing&&x.push(`<div class="mp-dl-cl-card"><h4>喜忌期</h4><div class="mp-dl-cl-key">喜 ${a(m.timing.joy.stems)}（${a(m.timing.joy.element)}）　避 ${a(m.timing.foe.stems)}（${a(m.timing.foe.element)}）</div><p>${a(m.timing.text)}</p></div>`);const w=(m.signals||[]).map(C=>`<div class="mp-dl-cl-sig ${a(C.tone||"info")}"><b>${a(C.name)}</b><span>${a(C.text)}</span></div>`).join("");f=`<section class="mp-dl-cl" aria-label="经占">
        <div class="mp-dl-cl-h"><b>经占</b><span>${a(m.source)} · 只取盘面可验算的条文</span></div>
        <div class="mp-dl-cl-grid">${x.join("")}</div>
        ${w}
        <p class="mp-dl-cl-note">${a(m.note)}</p>
      </section>`}return s.briefHTML(e)+`<div class="pp mp-dl">
      <div class="mp-dl-head">日 ${e.dayGanZhi}　时 ${e.hourZhi}（${e.dayNight}贵）　月将 ${e.yueJiang.name}${e.yueJiang.zhi}　节气 ${e.jieqi.name}　贵人${e.guiren.reverse?"逆":"顺"}行</div>
      <div class="mp-dl-sc">${r(t.chu,"初传")}${r(t.zhong,"中传")}${r(t.mo,"末传")}${p}</div>
      <div class="mp-dl-sk">${i}</div>
      <div class="mp-dl-pan2">${l}${c}</div>
      ${(e.shensha||[]).length?`<div class="mp-dl-ss"><b>神煞</b>${e.shensha.map(x=>`<span title="${a(x.note||"")}">${x.name}<i>${x.branch}</i></span>`).join("")}</div>`:""}
      ${f}
      <div class="mp-dl-legend"><span>大字＝天盘支</span><span>小字＝地盘（固定十二支）</span><span>右下＝天将</span></div>
    </div>`},s.tarotHTML=function(e){const t=e.cards.map(i=>`
      <div class="mp-tt-card ${i.upright?"tt-up":"tt-rev"}">
        <div class="mp-tt-pos" title="${a(i.positionHint||"")}">${i.position}</div>
        <div class="mp-tt-name">${i.name}${i.number?`<span class="mp-tt-no">${i.number}</span>`:""}</div>
        ${i.en?`<div class="mp-tt-en">${i.en}</div>`:""}
        <div class="mp-tt-ori">${i.orientation}</div>
        ${i.image?`<div class="mp-tt-img">牌面：${i.image}</div>`:""}
        ${i.core?`<div class="mp-tt-core">${i.core}</div>`:""}
        <div class="mp-tt-kw">${i.keywords.map(l=>`<span>${l}</span>`).join("")}</div>
        <div class="mp-tt-el">${i.arcana} · ${i.element}${i.suit?" · "+i.suit+(i.rankCn?i.rankCn:""):""}${i.domain?" · "+i.domain:""}${i.astro?` · ${i.astro}`:i.role?` · ${i.role}`:""}</div>
      </div>`).join(""),r=e.question?a(e.question):'<span class="pp-dim">（未填写，可在上方输入后重抽）</span>',p=(e.reading||[]).map(i=>`<p>${a(i)}</p>`).join("");return s.briefHTML(e)+`<div class="pp mp-tt">
      <div class="mp-tt-q"><b>所问</b>${r}</div>
      <div class="mp-tt-head">${e.spread}${e.castAt?`　·　抽牌于 ${e.castAt}`:""}</div>
      <div class="mp-tt-grid">${t}</div>
      <div class="mp-tt-read"><div class="mp-tt-rt">牌面解读</div>${p}</div>
      <div class="mp-tt-note"><div class="mp-tt-rt">你的记录</div>
        <textarea class="mp-tt-ta" rows="4" placeholder="写下判断或对照后的想法……（仅本页可见，不保存）"></textarea>
      </div>
      ${e.systemNote?`<div class="mp-tt-tip">${e.systemNote}</div>`:""}
      <div class="mp-tt-tip">塔罗用于自我觉察与娱乐，不作确定性预言。</div>
    </div>`},s.QIAN_CUP_SVG='<svg viewBox="0 0 96 124" role="presentation" focusable="false"><ellipse class="qn-shadow" cx="48" cy="118" rx="29" ry="5"/><rect class="qn-stick" x="33" y="8" width="7" height="50" rx="3" transform="rotate(-8 36 33)"/><rect class="qn-stick hot" x="43" y="2" width="7" height="58" rx="3" transform="rotate(2 46 31)"/><rect class="qn-stick" x="55" y="10" width="7" height="48" rx="3" transform="rotate(11 58 34)"/><path class="qn-body" d="M20 42h56l-5 64a4 4 0 0 1-4 4H29a4 4 0 0 1-4-4Z"/><ellipse class="qn-rim" cx="48" cy="42" rx="28" ry="8"/><text class="qn-zi" x="48" y="84" text-anchor="middle">签</text></svg>',s.qianOracleHTML=function(){return`<span class="mp-qn-o-cup" aria-hidden="true">${s.QIAN_CUP_SVG}</span><span class="mp-qn-o-tx"><b>轻点一下</b><i>摇一摇 · 抽今日福签</i></span>`},s.qianHTML=function(e){if(!e||e.system!=="qian"||!e.slip)return s.quickHTML(e);const t=e.slip,r={上上:"ss",上:"s",中:"z",平:"p"}[t.level]||"p",p=String(t.no).padStart(2,"0"),i=(e.history||[]).map((l,c)=>`<li class="mp-qn-h-row lv-${{上上:"ss",上:"s",中:"z",平:"p"}[l.level]||"p"}${c===0?" on":""}" title="${a(l.date)} ${a(l.weekday)} · ${a(l.level)} · ${a(l.title)}">
        <span class="mp-qn-h-d"><i class="mp-qn-h-l" aria-hidden="true"></i>${a(l.date.slice(5))}</span>
        <span class="mp-qn-h-t">${a(l.title)}</span>
      </li>`).join("");return s.briefHTML(e)+`<div class="pp mp-qn mp-qn-lv-${r}" aria-label="今日福签">
      <div class="mp-qn-stage">
        <div class="mp-qn-cup" aria-hidden="true">
          ${s.QIAN_CUP_SVG}
        </div>
        <div class="mp-qn-card">
          <div class="mp-qn-top">
            <span class="mp-qn-kicker">第 ${p} 签 · 共 ${a(t.total)} 支 · ${a(t.level)}</span>
            <span class="mp-qn-seal" aria-hidden="true">${a(t.level)}</span>
          </div>
          <h2 class="mp-qn-title">${a(t.title)}</h2>
          <p class="mp-qn-verse"><span>${a(t.verse[0])}</span><span>${a(t.verse[1])}</span></p>
          <div class="mp-qn-blk"><b>签意</b><p>${a(t.meaning)}</p></div>
          <div class="mp-qn-blk"><b>今日可为</b><p>${a(t.advice)}</p></div>
          <div class="mp-qn-chips">${(t.chips||[]).map(l=>`<span>${a(l)}</span>`).join("")}</div>
        </div>
      </div>
      <p class="mp-qn-aside">${a(e.aside)}</p>
      <div class="mp-qn-meta">
        <span>${a(e.meta.date)}</span><span>${a(e.meta.weekday)}</span>
        <span>${a(e.meta.lunar)}</span><span>${a(e.meta.ganzhi)}</span>
      </div>
      <div class="mp-qn-hist">
        <div class="mp-qn-histh"><b>近七日</b><span>一日一签 · 不重摇</span></div>
        <ol>${i}</ol>
      </div>
      <p class="mp-qn-tip">${a(e.rules)}　${a(e.disclaimer)}</p>
    </div>`},s.guanyinOracleHTML=function(){return`<span class="mp-qn-o-cup" aria-hidden="true">${s.QIAN_CUP_SVG}</span><span class="mp-qn-o-tx"><b>轻点一下</b><i>摇一摇 · 抽一支灵签</i></span>`},s.guanyinHTML=function(e){if(!e||e.system!=="guanyin"||!e.slip)return s.quickHTML(e);const t=e.slip,r={上:"s",中:"z",下:"x"}[t.level]||"z",p=String(t.no).padStart(2,"0"),i=String(e.meta&&e.meta.question||"").trim(),l=(t.poem||[]).map(c=>`<span>${a(c)}</span>`).join("");return s.briefHTML(e)+`<div class="pp mp-qn mp-lq mp-lq-lv-${r}" aria-label="观音灵签">
      <div class="mp-qn-stage">
        <div class="mp-qn-cup" aria-hidden="true">
          ${s.QIAN_CUP_SVG}
        </div>
        <div class="mp-qn-card">
          <div class="mp-qn-top">
            <span class="mp-qn-kicker">第 ${p} 签 · 共 ${a(t.total)} 支 · ${a(t.level)}签 · ${a(t.palace)}</span>
            <span class="mp-qn-seal" aria-hidden="true">${a(t.level)}</span>
          </div>
          <h2 class="mp-qn-title">${a(t.title)}</h2>
          <p class="mp-qn-verse mp-lq-verse">${l}</p>
          ${t.omen?`<p class="mp-lq-omen">${a(t.omen)}</p>`:""}
          <div class="mp-qn-blk"><b>签意</b><p>${a(t.meaning)}</p></div>
          <div class="mp-qn-blk"><b>可为</b><p>${a(t.advice)}</p></div>
          <div class="mp-qn-chips">${(t.chips||[]).map(c=>`<span>${a(c)}</span>`).join("")}</div>
        </div>
      </div>
      ${e.aside?`<p class="mp-qn-aside">${a(e.aside)}</p>`:""}
      ${i?`<p class="mp-lq-ask"><b>所问</b>${a(i)}</p>`:""}
      <div class="mp-qn-meta">
        <span>${a(t.level)}签</span><span>${a(t.palace)}</span>
        <span>第 ${t.no} / ${a(t.total)} 签</span><span>${a(e.meta&&e.meta.method||"摇签")}</span>
      </div>
      <button type="button" class="mp-qn-again" data-lq-again>再摇一签</button>
      <p class="mp-qn-tip">${a(e.rules)}　${a(e.disclaimer)}</p>
    </div>`};const nt=e=>{if(!e||!Array.isArray(e.pairs)||!e.pairs.length)return"";const r='<tr><th scope="col">一对</th><th scope="col">契合度</th>'+(e.pairs[0].dimensions||[]).map(c=>`<th scope="col">${a(c.label)}</th>`).join("")+"</tr>",p=e.pairs.map(c=>`<tr><th scope="row">${a(c.a)} × ${a(c.b)}</th><td>${c.total==null?"—":`${a(c.total)}/100`}<span class="mp-hp-lv">${a(c.level||"")}</span></td>`+(c.dimensions||[]).map(m=>`<td>${m.score>=0?"+":""}${a(m.score)}</td>`).join("")+"</tr>").join(""),i=e.spread>=3&&e.best?`最顺：<b>${a(e.best.a)} × ${a(e.best.b)}</b>（${a(e.best.total)}/100）`+(e.hardest?`；最需磨合：<b>${a(e.hardest.a)} × ${a(e.hardest.b)}</b>（${a(e.hardest.total)}/100）`:""):`三对分数接近（相差 ${a(e.spread)} 分），不排名`,l=e.focus&&e.focus.spread>=3?`<p>差异最大的一维：<b>${a(e.focus.label)}</b>（三对相差 ${a(e.focus.spread)} 分）</p>`:"";return`<div class="mp-hp-triple">
      <div class="mp-hp-ith">三方合盘 · 三对并列</div>
      <table><thead>${r}</thead><tbody>${p}</tbody></table>
      <p>${i}</p>${l}
      <p>${a(e.note||"")}</p>
    </div>`};s.hepanHTML=function(e){const t=(p,i)=>`<div class="mp-hp-side">
      <div class="mp-hp-who">${i}</div>
      <div class="mp-hp-gz">${p.pillars.join(" ")}</div>
      <div class="mp-hp-kv"><span>日主</span><b>${p.dayMaster}</b></div>
      <div class="mp-hp-kv"><span>日支</span><b>${p.dayBranch}</b></div>
      <div class="mp-hp-kv"><span>强弱</span><b>${p.strength||"—"}</b></div>
      <div class="mp-hp-kv"><span>喜用</span><b>${p.favor||"—"}</b></div>
    </div>`,r=e.dimensions.map(p=>`<div class="mp-hp-dim">
      <div class="mp-hp-dimh"><span>${p.label}</span><b class="${p.score>=10?"good":p.score<0?"bad":""}">${p.score>=0?"+":""}${p.score}</b></div>
      <div class="mp-hp-dimt">${p.text}</div>
    </div>`).join("");return s.briefHTML(e)+`<div class="pp mp-hp">
      <div class="mp-hp-head"><b>${e.score.level}</b><span>${e.score.total}/100</span></div>
      <div class="mp-hp-sides">${t(e.a,"你")}${t(e.b,"对方")}</div>
      <div class="mp-hp-dims">${r}</div>
      ${nt(e.triple)}
      <div class="mp-hp-notes">${e.notes.map(p=>`<p>${p}</p>`).join("")}</div>
    </div>`},s.qimenFactsHTML=function(e){if(!e||!e.palaces)return"";const t=(i,l)=>`<div class="relation__row"><dt>${a(i)}</dt><dd>${a(l)}</dd></div>`,r=i=>i&&["旺","相","休","囚","死"].filter(c=>Array.isArray(i[c])&&i[c].length).map(c=>`${c} ${i[c].join("、")}`).join("；")||"—";return`<dl class="relation mp-qm-facts" aria-label="奇门盘面事实">${[["局数",`${e.ju}${e.yuan?`（${e.yuan}）`:""}`],["节气",`${e.jieqi||"—"}${e.jieqiTime?`（${e.jieqiTime}）`:""}`],["四柱",`${e.siZhu?`${e.siZhu.year} ${e.siZhu.month} ${e.siZhu.day} ${e.siZhu.time}`:"—"}`],["值符",e.zhiFu?`${e.zhiFu.star} · ${e.zhiFu.gong}宫`:"—"],["值使",e.zhiShi?`${e.zhiShi.gate} · ${e.zhiShi.gong}宫`:"—"],["旬首",e.xunshou||"—"],["空亡",(e.kongWang||[]).join("")||"—"],["驿马",e.ma&&e.ma.zhi?`${e.ma.zhi}${e.ma.gong?`（${e.ma.gong}宫）`:""}`:"—"],["换局规则",e.juMethodNote||e.juMethod||"—"],["晚子时",e.lateZiHourMode==="next-day"?"23:00 后归次日":"23:00 后仍归当日"],["击刑",e.conditions&&e.conditions.jiXing&&e.conditions.jiXing.length?e.conditions.jiXing.map(i=>`${i.palace}宫${i.stem}`).join("、"):"本盘无"],["三奇入墓",e.conditions&&e.conditions.ruMu&&e.conditions.ruMu.length?e.conditions.ruMu.map(i=>`${i.palace}宫${i.stem}`).join("、"):"本盘无"],["六仪入墓",e.conditions&&e.conditions.liuYiRuMu&&e.conditions.liuYiRuMu.length?e.conditions.liuYiRuMu.map(i=>`${i.palace}宫${i.stem}`).join("、"):"本盘无"],["十干克应",[...e.palaces||[],e.centerPalace].filter(l=>l&&l.ganYing).map(l=>`${l.palace}宫 ${l.ganYing.tian}加${l.ganYing.di}「${l.ganYing.name}」`).join("；")||"—"],["月令",e.month&&e.month.branch?`${e.month.branch}（${e.month.element}）`:"—"],["门旺衰",r(e.states&&e.states.gate)],["星旺衰",r(e.states&&e.states.star)],["干旺衰",r(e.states&&e.states.stem)],["干宫生克",(()=>{const i=["干克宫","宫克干","干生宫","宫生干","比和"],l={};for(const c of e.palaces||[]){const m=c.stemRelation||null;!m||m.type==="unknown"||!c.tianPan||(l[m.type]=l[m.type]||[]).push(c.tianPan)}return i.filter(c=>l[c]).map(c=>c+" "+l[c].join("、")).join("；")||"—"})()]].map(([i,l])=>t(i,l)).join("")}</dl>`};const ft=[["4","9","2"],["3","5","7"],["8","1","6"]];s.qimenHTML=function(e){const t={};for(const p of e.palaces)t[p.palace]=p;const r=p=>{if(p==="5")return`<div class="pp-qm-cell center">
          <div class="pp-qm-ju">${e.ju}</div>
          <div class="pp-qm-kv">${e.siZhu.year} ${e.siZhu.month}</div>
          <div class="pp-qm-kv">${e.siZhu.day} ${e.siZhu.time}</div>
          <div class="pp-qm-kv dim">${e.jieqi} ${e.yuan}</div>
        </div>`;const i=t[p]||{};return`<div class="pp-qm-cell">
        <div class="pp-qm-top"><span class="god">${i.god||""}</span><span class="mk">${i.kong?"空":""}${i.ma?"马":""}</span></div>
        <div class="pp-qm-mid"><span class="tp">${i.tianPan||""}</span><span class="star">${i.star||""}</span></div>
        <div class="pp-qm-mid"><span class="dp">${i.diPan||""}</span><span class="gate">${i.gate||""}</span></div>
        <div class="pp-qm-bot"><span>${i.anGan||""}</span><span class="no">${p}</span></div>
        <div class="pp-qm-bot"><span class="dim">${i.stemRelation&&i.stemRelation.type!=="unknown"?i.stemRelation.type:""}</span><span class="dim">${i.stemState||""}</span></div>
        <div class="pp-qm-bot"><span class="dim">${i.ganYing?a(`${i.ganYing.tian}加${i.ganYing.di} ${i.ganYing.name}`):""}</span></div>
      </div>`};return s.briefHTML(e)+`<div class="pp mp-qm">
      <div class="mp-qm-head">
        <b>${e.ju}</b>
        <span>${e.siZhu.year} ${e.siZhu.month} ${e.siZhu.day} ${e.siZhu.time}</span>
        <span>节气 ${e.jieqi}（${e.jieqiTime}）</span>
        <span>值符 ${e.zhiFu.star}（${e.zhiFu.gong}宫）　值使 ${e.zhiShi.gate}（${e.zhiShi.gong}宫）</span>
        <span>旬首 ${e.xunshou}　空亡 ${e.kongWang.join("")||"—"}　驿马 ${e.ma.zhi||"—"}</span>
      </div>
      <div class="mp-qm-grid">${ft.map(p=>p.map(r).join("")).join("")}</div>
      <div class="mp-qm-legend">上＝九星　中＝天盘干／八门　下＝地盘干／宫号　角落＝八神</div>
      <div class="mp-qm-rules">${e.rules.map(p=>`<p>${p}</p>`).join("")}</div>
    </div>`},s.ziweiHepanHTML=function(e){const t=(i,l)=>`<div class="mp-hp-side">
      <div class="mp-hp-who">${l}</div>
      <div class="mp-hp-gz">命宫 ${i.soul.branch}　夫妻 ${i.soul.branch,""}${i.spouseStars.length,""}</div>
      <div class="mp-hp-kv"><span>命宫主星</span><b>${i.soulStars.join("、")||"无正曜"}</b></div>
      <div class="mp-hp-kv"><span>夫妻宫主星</span><b>${i.spouseStars.join("、")||"无正曜"}</b></div>
      <div class="mp-hp-kv"><span>五行局</span><b>${i.bureau}</b></div>
      <div class="mp-hp-kv"><span>身宫</span><b>${i.body.branch}（${i.body.lands||"—"}）</b></div>
      <div class="mp-hp-kv"><span>生年四化</span><b>${i.natalSihua.join("、")}</b></div>
    </div>`,r=e.dimensions.map(i=>`<div class="mp-hp-dim">
      <div class="mp-hp-dimh"><span>${i.label}</span><b class="${i.score>=10?"good":i.score<0?"bad":""}">${i.score>=0?"+":""}${i.score}</b></div>
      <div class="mp-hp-dimt">${i.text}</div>
    </div>`).join(""),p=i=>(e.interactions||[]).filter(l=>l.who===i).map(l=>`<li><b class="m-${l.mutagen}">${l.mutagen}</b>${l.star}：本命${l.ownPalace} → 对方${l.landingPalace||"盘外"}${l.strong?"<i>（强）</i>":""}</li>`).join("");return s.briefHTML(e)+`<div class="pp mp-hp">
      <div class="mp-hp-head"><b>${e.score.level}</b><span>${e.score.total}/100　紫微合盘</span></div>
      <div class="mp-hp-sides">${t(e.a,"你")}${t(e.b,"对方")}</div>
      <div class="mp-hp-dims">${r}</div>
      <div class="mp-hp-inter">
        <div><div class="mp-hp-ith">你的四化 落在对方</div><ul>${p("你")||"<li>无</li>"}</ul></div>
        <div><div class="mp-hp-ith">对方的四化 落在你</div><ul>${p("对方")||"<li>无</li>"}</ul></div>
      </div>
      ${nt(e.triple)}
      <div class="mp-hp-notes">${e.notes.map(i=>`<p>${i}</p>`).join("")}</div>
    </div>`},s.curveHTML=function(e){const t=e&&e.dayun&&Array.isArray(e.dayun.list)?e.dayun.list:[],r=e&&Array.isArray(e.liunian)?e.liunian:[];if(t.length<2)return"";const p=R=>typeof R=="number"&&isFinite(R)?R:0,i=R=>R.luck?p(R.luck.score):0,l=4.2,c=-2.2,m=p(e.dayun.startAge&&e.dayun.startAge.years),f=t.length?t[t.length-1].startAge+10:m+80,x=r.map(R=>p(R.age)).filter(R=>R>0),w=Math.min(m,...x.length?x:[m]),C=Math.max(f,...x.length?x:[f]),$=Math.max(1,C-w),k=640,Y=190,S={t:14,r:16,b:26,l:30},U=k-S.l-S.r,E=Y-S.t-S.b,ae=R=>S.l+(R-w)/$*U,G=R=>S.t+E-(Math.max(c,Math.min(l,R))-c)/(l-c)*E,L=[{from:1.2,to:l,cls:"b-good"},{from:.55,to:1.2,cls:"b-good"},{from:-.8,to:.55,cls:"b-flat"},{from:-1.45,to:-.8,cls:"b-bad"},{from:c,to:-1.45,cls:"b-bad"}].map(R=>`<rect class="cv-band ${R.cls}" x="${S.l}" y="${G(R.to).toFixed(1)}" width="${U}" height="${(G(R.from)-G(R.to)).toFixed(1)}"/>`).join(""),M=10/$*U,N=[];t.forEach((R,ue)=>{const Be=p(R.startAge),Xe=i(R),ga=Math.max(S.l,ae(Be)),ba=Math.min(S.l+U,ae(Be+10));N.push(`${ga.toFixed(1)},${G(Xe).toFixed(1)}`),N.push(`${ba.toFixed(1)},${G(Xe).toFixed(1)}`)});const b=N.length?`<polyline class="cv-dy" points="${N.join(" ")}"/>`:"",ye=N.length?`<polygon class="cv-dyfill" points="${S.l},${(S.t+E).toFixed(1)} ${N.join(" ")} ${(S.l+U).toFixed(1)},${(S.t+E).toFixed(1)}"/>`:"",we=r.filter(R=>R.luck&&typeof R.luck.score=="number").map(R=>({x:ae(p(R.age)),y:G(p(R.luck.score)),y0:p(R.year),gz:R.ganzhi,tier:R.luck.tier,v:p(R.luck.score),age:p(R.age)})),$e=we.length>1?`<polyline class="cv-ln" points="${we.map(R=>`${R.x.toFixed(1)},${R.y.toFixed(1)}`).join(" ")}"/>`:"",_e={大吉:"var(--lu)",吉:"var(--lu)",平:"var(--muted)",忌:"var(--red)",大忌:"var(--red)"},J=we.length?Math.min(...we.map(R=>R.y0)):null,Me=we.map(R=>`<circle class="cv-dot${R.y0===J?" now":""}" cx="${R.x.toFixed(1)}" cy="${R.y.toFixed(1)}" fill="${_e[R.tier]||"var(--muted)"}"><title>${a(`${R.y0}年（${R.age}岁）${R.gz}　${R.tier} ${R.v}`)}</title></circle>`).join(""),q=`<line class="cv-ax zero" x1="${S.l}" y1="${G(0).toFixed(1)}" x2="${S.l+U}" y2="${G(0).toFixed(1)}"/><line class="cv-ax" x1="${S.l}" y1="${S.t}" x2="${S.l}" y2="${S.t+E}"/>`,P=$>60?10:5,j=[];for(let R=Math.ceil(w/P)*P;R<=C;R+=P)j.push(`<text class="cv-lbl age" x="${ae(R).toFixed(1)}" y="${(S.t+E+13).toFixed(1)}" text-anchor="middle">${R}岁</text>`);const ke=`<text class="cv-lbl" x="${(S.l-5).toFixed(1)}" y="${(G(2.4)+3).toFixed(1)}" text-anchor="end">吉</text><text class="cv-lbl" x="${(S.l-5).toFixed(1)}" y="${(G(0)+3).toFixed(1)}" text-anchor="end">平</text><text class="cv-lbl" x="${(S.l-5).toFixed(1)}" y="${(G(-1.8)+3).toFixed(1)}" text-anchor="end">忌</text>`,ge=t.slice().sort((R,ue)=>i(ue)-i(R)),_=ge[0],Z=ge[ge.length-1],W=_&&i(_)>.55?`<text class="cv-lbl" x="${ae(p(_.startAge)+5).toFixed(1)}" y="${(G(i(_))-5).toFixed(1)}" text-anchor="middle">▲${_.startAge}岁 ${_.luck.tier}</text>`:"",y=Z&&i(Z)<-.8?`<text class="cv-lbl" x="${ae(p(Z.startAge)+5).toFixed(1)}" y="${(G(i(Z))+11).toFixed(1)}" text-anchor="middle">▼${Z.startAge}岁 ${Z.luck.tier}</text>`:"",K=`<div class="cv-legend">
      <span><i style="background:var(--quan)"></i>大运（阶梯，一步十年）</span>
      <span><i style="background:var(--ke)"></i>流年（逐年折线）</span>
      <span>绿带＝吉　灰带＝平　红带＝忌</span>
    </div>`,he=`<div class="cv-tip">曲线只呈现引擎已给出的行运评分（${c} ~ ${l}），不预测具体事件；档位与依据见下方「大运 / 流年」各节。悬停看逐年详情。</div>`;return`<div class="mp-curve">
      <div class="mp-curve-h"><b>人生运势曲线</b><span>${w}–${C} 岁（虚岁）　${e.dayun.rule}，${m} 岁起运${e.dayun.jiao&&e.dayun.jiao.at?`，交运 ${e.dayun.jiao.at}`:""}</span></div>
      <svg viewBox="0 0 ${k} ${Y}" role="img" aria-label="人生运势曲线：${w} 到 ${C} 岁的大运与流年评分走势">
        ${L}${q}${ye}${b}${$e}${Me}${j.join("")}${ke}${W}${y}
      </svg>
      ${K}${he}
    </div>`},s.trendChart=function(e){const t=e&&Array.isArray(e.points)?e.points:[];if(t.length<2)return"";const r=e&&Array.isArray(e.segments)?e.segments:[],p=_=>typeof _=="number"&&isFinite(_)?_:0,i=720,l=322,c={t:34,r:46,b:66,l:36},m=i-c.l-c.r,f=l-c.t-c.b,x=t.length,w=m/x,C=_=>c.l+(_+.5)*w,$=_=>c.t+f-Math.max(0,Math.min(100,_))/100*f,k=Math.max(1.1,Math.min(10,w*.62)),Y=_=>p(_.score),S=c.t+f,U=S+20,E=22,G=`klclip${(()=>{let _=2166136261;const Z=W=>{const y=String(W??"");for(let K=0;K<y.length;K++)_^=y.charCodeAt(K),_=Math.imul(_,16777619)};Z(x),Z(t[0]&&t[0].age),Z(t[x-1]&&t[x-1].age);for(const W of t)Z(W&&W.score);return(_>>>0).toString(36)})()}`,te=r.map((_,Z)=>{const W=Math.max(0,_.startAge-1),y=Math.min(x-1,_.endAge-1);if(y<W)return"";const K=c.l+W*w,he=Math.max(.6,(y-W+1)*w),ue=Z%2===1?`<rect class="kl-band" x="${K.toFixed(1)}" y="${c.t}" width="${he.toFixed(1)}" height="${f}"/><rect class="kl-stripband" x="${K.toFixed(1)}" y="${U}" width="${he.toFixed(1)}" height="${E}"/>`:"",Be=Z===0?"":`<line class="kl-segline" x1="${K.toFixed(1)}" y1="${c.t}" x2="${K.toFixed(1)}" y2="${S}"/>`,Xe=Math.min(Math.max(c.l+(W+y+1)/2*w,c.l+22),c.l+m-22);return ue+Be+`<text class="kl-seg" x="${Xe.toFixed(1)}" y="${(U+15).toFixed(1)}" text-anchor="middle">${a(_.ganZhi)}</text>`}).join(""),L=[0,25,50,75,100].map(_=>`<line class="kl-grid${_===50?" mid":""}" x1="${c.l}" y1="${$(_).toFixed(1)}" x2="${c.l+m}" y2="${$(_).toFixed(1)}"/><text class="kl-lbl" x="${c.l-6}" y="${($(_)+3).toFixed(1)}" text-anchor="end">${_}</text>`).join(""),M=t.map((_,Z)=>{const W=_.kline||{},y=p(W.open),K=p(W.close),he=Math.min(100,p(W.high)),R=Math.max(0,p(W.low)),ue=K>=y,Be=$(y),Xe=$(K),ga=Math.min(Be,Xe),ba=Math.max(.8,Math.abs(Be-Xe)),Ee=C(Z),sa=`${_.age}岁（${_.year}年 ${_.ganZhi}）${K}分${_.dayunGanZhi?` · ${_.dayunGanZhi}运`:""}`;return`<g class="kl-c${ue?" up":" down"}"><title>${a(sa)}</title><line x1="${Ee.toFixed(2)}" y1="${$(he).toFixed(1)}" x2="${Ee.toFixed(2)}" y2="${$(R).toFixed(1)}"/><rect x="${(Ee-k/2).toFixed(2)}" y="${ga.toFixed(1)}" width="${k.toFixed(2)}" height="${ba.toFixed(1)}" rx="0.7"/></g>`}).join(""),N=_=>{const Z=[];for(let W=0;W<x;W++){if(W+1<_)continue;let y=0;for(let K=W+1-_;K<=W;K++)y+=Y(t[K]);Z.push({i:W,v:y/_})}return Z},b=_=>N(_).map((Z,W)=>`${W?"L":"M"}${C(Z.i).toFixed(1)} ${$(Z.v).toFixed(1)}`).join(" "),ye=(_,Z)=>{const W=N(_);if(!W.length)return"";const y=W[W.length-1];return{cls:Z,y:$(y.v),text:`<text class="kl-ma-lbl ${Z}" x="${c.l+m+5}" y="${$(y.v).toFixed(1)}" text-anchor="start">${y.v.toFixed(0)}</text>`}},we=ye(10,"m10"),$e=ye(5,"m5"),_e=(()=>{if(!$e||!we)return`${we?we.text:""}${$e?$e.text:""}`;let _=$e.y,Z=we.y;if(Math.abs(_-Z)<10){const W=Math.min(_,Z),y=Math.max(_,Z);_=W-6,Z=y+6}return`<text class="kl-ma-lbl m10" x="${c.l+m+5}" y="${Z.toFixed(1)}" text-anchor="start">${N(10).slice(-1)[0].v.toFixed(0)}</text><text class="kl-ma-lbl m5" x="${c.l+m+5}" y="${_.toFixed(1)}" text-anchor="start">${N(5).slice(-1)[0].v.toFixed(0)}</text>`})();let J=t[0],Me=t[0];for(const _ of t)Y(_)>Y(J)&&(J=_),Y(_)<Y(Me)&&(Me=_);const q=(_,Z,W)=>{const y=t.indexOf(_),K=C(y),he=$(Y(_)),R=Math.min(Math.max(K,c.l+26),c.l+m-26),ue=Z==="hi"?he-8<c.t+6?14:W:he+12>c.t+f-2?-8:W;return`<g class="kl-mark ${Z}"><circle cx="${K.toFixed(1)}" cy="${he.toFixed(1)}" r="2"/><circle class="ring" cx="${K.toFixed(1)}" cy="${he.toFixed(1)}" r="4.6"/><text x="${R.toFixed(1)}" y="${(he+ue).toFixed(1)}" text-anchor="middle">${_.age}岁 ${Y(_)}</text></g>`},P=x>60?10:5,j=t.filter(_=>_.age%P===0).map(_=>`<text class="kl-lbl age" x="${C(t.indexOf(_)).toFixed(1)}" y="${(S+14).toFixed(1)}" text-anchor="middle">${_.age}</text>`).join(""),ke=`<text class="kl-lbl axis" x="${c.l}" y="${(l-6).toFixed(1)}">年龄（虚岁）</text><text class="kl-lbl axis" x="${c.l+m}" y="${(l-6).toFixed(1)}" text-anchor="end">每岁一分 · 满分 100</text>`;return`<div class="mp-kline-fig">
      <svg viewBox="0 0 ${i} ${l}" role="img" aria-label="人生K线：1 到 ${x} 岁的逐年评分蜡烛图">
        <defs><clipPath id="${G}"><rect x="${c.l}" y="${c.t}" width="${m}" height="${f}"/></clipPath></defs>
        ${te}${L}
        <g clip-path="url(#${G})">
          ${M}
          <path class="kl-ma m10" d="${b(10)}"/><path class="kl-ma m5" d="${b(5)}"/>
        </g>
        ${_e}
        ${q(J,"hi",-8)}${q(Me,"lo",12)}
        ${j}${ke}
      </svg><div class="kl-legend"><span><i class="up"></i>阳线：比上一岁高</span><span><i class="down"></i>阴线：比上一岁低</span><span><i class="m5"></i>5 年均线</span><span><i class="m10"></i>10 年均线</span><span>虚线＝大运交界</span></div></div>`},s.trendHTML=function(e,t){if(!e)return"";const r=!(t&&t.brief===!1),p=s.trendChart(e);if(!p)return s.quickHTML(e);const i=Array.isArray(e.segments)?e.segments:[],l=e.highlights&&typeof e.highlights=="object"?e.highlights:{},c=e.meta||{},m=c.strength||{},f=i.map(L=>`<span class="kl-chip">${a(L.ganZhi)}<em>${L.startAge}–${L.endAge}</em></span>`).join(""),x=(Array.isArray(l.best)?l.best:[]).map(L=>`<div class="kl-hl hi">${a(L)}</div>`).join(""),w=(Array.isArray(l.worst)?l.worst:[]).map(L=>`<div class="kl-hl lo">${a(L)}</div>`).join(""),C=c.boundaryNote?`<div class="mp-kline-note">${a(c.boundaryNote)}</div>`:l.suppressed?`<div class="mp-kline-note">${a(l.suppressed)}</div>`:"",$=Array.isArray(e.points)?e.points:[],k=L=>typeof L.score=="number"&&isFinite(L.score)?L.score:0,Y=$.map(k),S=Y.length?Y.reduce((L,M)=>L+M,0)/Y.length:0,U=Y.length?Math.max(...Y)-Math.min(...Y):0,E=i.map(L=>{const M=$.filter(N=>N.age>=L.startAge&&N.age<=L.endAge).map(k);return{ganZhi:L.ganZhi,v:M.length?M.reduce((N,b)=>N+b,0)/M.length:0}}).filter(L=>L.v>0).sort((L,M)=>M.v-L.v),ae=!!(m.boundary||l.suppressed),G=[`<span><em>全段均值</em><b>${S.toFixed(0)}</b></span>`];!ae&&E.length&&(G.push(`<span><em>最好大运</em><b class="hi">${a(E[0].ganZhi)} ${E[0].v.toFixed(0)}</b></span>`),G.push(`<span><em>最差大运</em><b class="lo">${a(E[E.length-1].ganZhi)} ${E[E.length-1].v.toFixed(0)}</b></span>`)),G.push(`<span><em>波动幅度</em><b>${U.toFixed(0)}</b></span>`);const te=`<div class="kl-stats">${G.join("")}</div>`;return(r?s.briefHTML(e):"")+`<section class="mp-kline" aria-label="人生K线结果">
      <div class="mp-kline-h"><h2 class="mp-kline-title">人生 K 线</h2><span>${a(c.birth||"")}　日主 ${a(c.dayMaster||"")}　${a(m.level||"")}${m.score?`（${m.score}）`:""}</span></div>
      ${p}
      ${te}
      ${f?`<div class="kl-segs">${f}</div>`:""}
      ${x||w?`<div class="kl-hls">${x}${w}</div>`:""}
      ${C}
      <div class="mp-kline-tip">逐岁分数由大运与流年十神按固定表确定性计分（1–100），只表五行力量的顺逆，不预测具体事件；横轴岁数为虚岁（出生当年计 1 岁），与全解流年表的周岁列相差 1 岁属正常；旺衰落在换档阈值附近时，不出高低年份结论。</div>
    </section>`},s.chengguHTML=function(e){if(!e)return"";const t=e.weights||{},r=e.song||{},p=["year","month","day","hour"].map(m=>{const f=t[m]||{label:"",qian:0},x=String(f.label||"").split(" ")[0]||"",w=String(f.label||"").split(" ")[1]||"";return`<div class="cg-cell"><em>${a(x)}</em><b>${a(w)}</b></div>`}).join(""),i=String(r.text||""),l=i?i.replace(/[。]$/,"").split("；").map((m,f)=>`<span>${a(m)}${f===0?"；":"。"}</span>`).join(""):"",c=e.verdict&&e.verdict.band?e.verdict.band:"";return`<section class="mp-cg" aria-label="称骨结果">
      <div class="mp-cg-h"><b>称骨</b><span>${a(e.lunar&&e.lunar.text?e.lunar.text:"")}</span></div>
      <div class="mp-cg-w">${p}</div>
      <div class="mp-cg-tot"><em>骨重合计</em><b>${a(e.total&&e.total.label?e.total.label:"")}</b>${c?`<i>${a(c)}</i>`:""}</div>
      <div class="mp-cg-song"><div class="mp-cg-song-h">称骨歌 · ${a(e.total&&e.total.label?e.total.label:"")}</div>
        <div class="mp-cg-verse">${l||'<span class="mp-cg-miss">该骨重未见通行本歌诀</span>'}</div>
        <div class="mp-cg-plain"><em>释义</em>${a(r.plain||"")}</div></div>
      ${e.verdict&&e.verdict.text?`<div class="mp-cg-band"><em>分档</em>${a(e.verdict.text)}</div>`:""}
      <div class="mp-cg-note">骨重与歌诀为通行本口径（各版本歌诀有异文，断句标点已统一）；男女同表，本盘只收一套歌诀，旧本另有女命歌诀此处不另出；释义为白话自撰，只作字面直解，属民俗娱乐参考，不构成命运断言。</div>
    </section>`},s.nameHTML=function(e){if(!e)return"";const t={木:"wood",火:"fire",土:"earth",金:"metal",水:"water"},r=k=>k==="未收录"?'<span class="mp-nm-el">未收录</span>':`<span class="mp-nm-el wx-${t[k]||"earth"}">${a(k)}</span>`,p=(k,Y)=>`<div class="mp-nm-h"><b>${a(k)}</b>${Y?`<i>${a(Y)}</i>`:""}</div>`;if(e.action==="generate"){const k=e.bazi&&e.bazi.favorable?e.bazi.favorable.join("、"):"",Y=(e.candidates||[]).map(S=>{const U=S.wuge&&S.wuge.available?(()=>{const te=S.wuge.rows.filter(N=>N.level==="吉").length,L=S.wuge.rows.filter(N=>N.level==="凶").length;return`<span class="mp-nm-fit${L===0&&te>=4?" ok":L>=2?" no":""}" title="${a(S.wuge.summary)}">五格 ${te}/5 吉</span>`})():"",E=S.phonetics&&S.phonetics.available?`<span class="mp-nm-fit${S.phonetics.level==="拗口"?" no":S.phonetics.level==="顺口"?" ok":""}" title="${a((S.phonetics.issues||[]).map(te=>te.text).join("；"))}">${a(S.phonetics.level)}</span>`:"",ae=S.score?S.score.total==null?`<span class="mp-nm-fit" title="${a(S.score.summary||"")}">评分未评</span>`:`<span class="mp-nm-fit${S.score.total>=85?" ok":S.score.total<65?" no":""}" title="${a(S.score.summary||"")}">评 ${S.score.total}·${a(S.score.grade)}</span>`:"",G=S.zodiac&&S.zodiac.available?`<span class="mp-nm-fit" title="${a(S.zodiac.text||"")}">生肖${a(S.zodiac.name)}${a(S.zodiac.level)}</span>`:"";return`<div class="mp-nm-c"><b>${a(S.name)}</b><span class="mp-nm-els">${S.chars.map(te=>r(te.element)).join("")}${U}${E}${ae}${G}</span><em>${a(S.chars.map(te=>te.char+"·"+te.meaning).join("　"))}</em></div>`}).join("");return`<section class="mp-nm" aria-label="候选名">
        ${p("候选名",`姓 ${e.surname}（${e.gender}）${k?`　喜用 ${k}`:""}`)}
        <div class="mp-nm-cand">${Y}</div>
        <div class="mp-nm-note">${(e.notes||[]).map(S=>"※ "+a(S)).join("<br>")}</div>
      </section>`}const i=(e.chars||[]).map(k=>{const Y=k.favorable===!0?'<span class="mp-nm-fit ok">合喜用</span>':k.favorable===!1?'<span class="mp-nm-fit no">不合喜用</span>':'<span class="mp-nm-fit">不判</span>',S=k.source==="user"?"用户指定":k.source==="lib"?"字库":"未收录",U=k.suggest&&k.suggest.length?`<div class="mp-nm-sug"><b>可换</b>${k.suggest.map(E=>`<span class="wx-${t[E.element]||"earth"}">${a(E.char)}（${a(E.element)}）</span>`).join("")}</div>`:"";return`<div class="mp-nm-row"><div class="mp-nm-ch">${a(k.char)}</div>
        <div class="mp-nm-b"><div class="mp-nm-t">${r(k.element)}<span>${a(S)}</span>${Y}</div>
        <div class="mp-nm-m">${a(k.meaning)}</div>${U}</div></div>`}).join(""),l=e.bazi?`<div class="mp-nm-m">八字：${a(e.bazi.dayMaster&&e.bazi.dayMaster.stem?`${e.bazi.dayMaster.stem}（${e.bazi.dayMaster.element}）`:String(e.bazi.dayMaster||""))}　${a(e.bazi.strength?`${e.bazi.strength.level}（${e.bazi.strength.score}）`:"")}　喜用 ${a((e.bazi.favorable||[]).join("、"))}</div>
         <div class="mp-nm-m">${a(e.bazi.basis||"")}</div>`:"",c=k=>k==="吉"?"is-ok":k==="半吉"?"is-half":"is-bad",m=e.wuge&&e.wuge.available?`<div class="mp-nm-wu">
          <div class="mp-nm-wu-h"><b>五格</b><i>康熙笔画 · 通行本 81 数理</i></div>
          <div class="mp-nm-wu-rows">${e.wuge.rows.map(k=>`<div class="mp-nm-wu-c ${c(k.level)}"><em>${a(k.key)}</em><b>${k.strokes}</b><i>${a(`${k.level} · ${k.name}`)}</i></div>`).join("")}</div>
          <div class="mp-nm-m">笔画：${e.wuge.strokes.map(k=>`${a(k.char)}${k.strokes}${k.source==="user"?"（指定）":""}`).join(" ＋ ")}</div>
          <div class="mp-nm-m">三才：${a(e.wuge.sancai.text)}</div>
          ${e.wuge.sancai.sections?`<details class="mp-nm-m"><summary>三才十二项简断</summary>${e.wuge.sancai.sections.map(k=>`<div>· ${a(k.label)}：${a(k.text)}</div>`).join("")}</details>`:""}
        </div>`:`<div class="mp-nm-wu"><div class="mp-nm-wu-h"><b>五格</b><i>这一版算不了</i></div><div class="mp-nm-m">${a(e.wuge?e.wuge.reason:"未算")}</div></div>`,f=e.phonetics&&e.phonetics.available?`<div class="mp-nm-ph"><b>音韵</b><span class="mp-nm-ph-lv${e.phonetics.level==="顺口"?" ok":e.phonetics.level==="拗口"?" bad":" warn"}">${a(e.phonetics.level)}</span><em>${a(e.phonetics.chars.map(k=>`${k.py}${k.tone}`).join(" "))}　声调 ${a(e.phonetics.tonePattern)}${(e.phonetics.alt||[]).length?`　又读 ${a(e.phonetics.alt.map(k=>`${k.char} ${k.py}${k.tone}`).join("、"))}`:""}</em>${(e.phonetics.issues||[]).map(k=>`<span class="mp-nm-ph-i">${a(k.text)}</span>`).join("")}</div>`:`<div class="mp-nm-ph"><b>音韵</b><em>${a(e.phonetics?e.phonetics.reason:"未算")}</em></div>`,x=e.score?`<div class="mp-nm-wu"><div class="mp-nm-wu-h"><b>七维评分</b><i>${e.score.total==null?"未评":`${a(e.score.total)}/100 · ${a(e.score.grade)}`}</i></div><div class="mp-nm-m">${e.score.dims.map(k=>`${a(k.label)} ${k.score==null?"未评":k.score}`).join("　")}</div><div class="mp-nm-m">${a(e.score.summary||"")}</div></div>`:"",w=e.zodiac?`<div class="mp-nm-ph"><b>生肖</b><span class="mp-nm-ph-lv${e.zodiac.available&&e.zodiac.score>=80?" ok":e.zodiac.available&&e.zodiac.score<66?" bad":" warn"}">${e.zodiac.available?`${a(e.zodiac.name)} ${e.zodiac.score}`:a(e.zodiac.name||"生肖")}</span><em>${a(e.zodiac.available?e.zodiac.text:e.zodiac.reason||"未算")}</em>${e.zodiac.available&&e.zodiac.advice?`<span class="mp-nm-ph-i">${a(e.zodiac.advice)}</span>`:""}</div>`:"",C=e.classics&&e.classics.length||e.imagery&&e.imagery.length?`<div class="mp-nm-wu"><div class="mp-nm-wu-h"><b>典籍与意象</b><i>取意参考</i></div>${(e.classics||[]).map(k=>`<div class="mp-nm-m">「${a(k.chars)}」${a(k.text)} —— ${a(k.source)}</div>`).join("")}${(e.imagery||[]).map(k=>`<div class="mp-nm-m">${a(k.char)}：${a(k.text)}</div>`).join("")}</div>`:"",$=Array.isArray(e.advice)&&e.advice.length?`<div class="mp-nm-note">${e.advice.map(k=>"※ "+a(k)).join("<br>")}</div>`:"";return`<section class="mp-nm" aria-label="名字评估">
      ${p(e.fullName||"",`字库 ${e.stats&&e.stats.libSize?e.stats.libSize:""} 字${e.stats&&e.stats.unknown?`　未收录 ${e.stats.unknown}`:""}`)}
      ${i}
      ${l}
      ${m}
      ${f}
      ${x}
      ${w}
      ${C}
      ${$}
      <div class="mp-nm-verd">${a(e.verdict||"")}</div>
      <div class="mp-nm-note">${(e.notes||[]).map(k=>"※ "+a(k)).join("<br>")}</div>
    </section>`},s.briefHTML=function(e){return e?e.brief?s.summaryHTML(e.brief):s.factHeadHTML(e.factHead):""},s.oneLineHTML=function(e,t){if(!e||!e.strength||!e.strength.level)return"";const r=t||{},p=r.life||null,i=r.marriage||null,l=e.dayMaster||{},c=e.pillars&&e.pillars.month&&e.pillars.month.branch||"",m=`${l.stem||""}${l.element||""}${e.strength.level}${c?`，生${c}月`:""}`,f=[],x=p&&p.career&&p.career.type&&p.career.type.label;if(x&&f.push(`事业偏${String(x).split("、")[0]}`),p&&p.wealth&&p.wealth.tier){const k=String(p.wealth.tier).split("（")[0];f.push(k==="平"?"财平":`财是${k}`)}const w=i&&i.types&&i.types[0];w&&w.label&&f.push(`婚缘${String(w.label).replace(/型$/,"")}`);const C=i&&i.windows?i.windows.filter(k=>!k.past)[0]:null;return C&&f.push(`最可能动在 ${C.year} 年（周岁 ${C.age}）`),`<section aria-label="一眼看" style="margin:10px 0 0;padding:9px 12px;border-left:3px solid var(--gold)"><p style="margin:0;line-height:1.65">${f.length?`<h2 class="mp-yiyan-h">一眼看</h2>　${a(m)}：${a(f.join("；"))}。`:`${a(m)}。`}</p></section>`},s.summaryHTML=function(e){if(!e||!e.lead)return"";const t=m=>`<div class="mp-br-sec"><b>${a(m.h)}</b><p>${a(m.t)}</p></div>`,r=(e.sections||[]).filter(m=>!m.fold).map(t).join(""),p=(e.sections||[]).filter(m=>m.fold),i=p.length?`<details class="mp-br-more"><summary>展开其余 ${p.length} 段考据</summary>${p.map(t).join("")}</details>`:"",l=e.advice&&e.advice.length?`<div class="mp-br-adv"><b>可以试着做的</b><ul>${e.advice.map(m=>`<li>${a(m)}</li>`).join("")}</ul></div>`:"",c=e.chips&&e.chips.length?`<div class="mp-br-chips">${e.chips.map(m=>`<span>${a(m)}</span>`).join("")}</div>`:"";return`<section class="mp-br" aria-label="先说结论">
      <div class="mp-br-h"><b>${a(e.title||"先看这一张")}</b>${c}</div>
      <p class="mp-br-lead">${a(e.lead)}</p>
      ${r}${i}
      ${l}
      ${e.caveat?`<p class="mp-br-cav">※ ${a(e.caveat)}</p>`:""}
      ${e.footer?`<p class="mp-br-foot">${a(e.footer)}</p>`:""}
    </section>`},s.factHeadHTML=function(e){if(!e||!e.headline)return"";const t=(e.facts||[]).map(r=>`<div class="mp-br-sec"><b>${a(r.k)}</b><p>${a(r.v)}</p></div>`).join("");return`<section class="mp-br mp-fh" aria-label="先说结论">
      <div class="mp-br-h"><b>${a(e.kicker||"一览")}</b></div>
      <p class="mp-br-lead">${a(e.headline)}</p>
      ${t}
      ${e.note?`<p class="mp-br-cav">※ ${a(e.note)}</p>`:""}
    </section>`},s.baziHTML=function(e,t){const r=[["year","年柱"],["month","月柱"],["day","日柱"],["hour","时柱"]].filter(([v])=>e.pillars[v]),p={year:"年",month:"月",day:"日",hour:"时"},i={木:"wood",火:"fire",土:"earth",金:"metal",水:"water"},l={比肩:"tg-bi",劫财:"tg-bi",食神:"tg-shi",伤官:"tg-shi",偏财:"tg-cai",正财:"tg-cai",七杀:"tg-guan",正官:"tg-guan",偏印:"tg-yin",正印:"tg-yin"},c=v=>`<span class="tg ${l[v]||""}">${v}</span>`,m=v=>`<span class="wx-${i[v]||"earth"}">${et(v)}${v}</span>`,f=v=>`<span class="ss-s ${v.luck||"neutral"}" title="${a(`${v.cat} · ${v.via}查${v.target} ｜ ${v.rule}`)}">${v.name}</span>`,x=(v,I)=>`<tr><td class="bz-lbl">${v}</td>${r.map(([fe])=>`<td data-c="${p[fe]}">${I(e.pillars[fe],fe)}</td>`).join("")}</tr>`,w=`<thead><tr><th scope="col" aria-label="项目"></th>${r.map(([v,I])=>`<th scope="col"${v==="day"?' class="bz-hdr-day"':""}>${I}</th>`).join("")}</tr></thead>`,C={寅:"木",卯:"木",巳:"火",午:"火",申:"金",酉:"金",亥:"水",子:"水",辰:"土",戌:"土",丑:"土",未:"土"},$={木:"火",火:"土",土:"金",金:"水",水:"木"},k={木:"土",土:"水",水:"火",火:"金",金:"木"},Y=C[e.pillars.month.branch]||"土",S=["木","火","土","金","水"],U=v=>v===Y?"旺":$[Y]===v?"相":$[v]===Y?"休":k[v]===Y?"囚":"死",E=`<tr><td class="bz-lbl">五行</td><td class="bz-wxs" colspan="${r.length}">${["旺","相","休","囚","死"].map(v=>{const I=S.find(fe=>U(fe)===v)||Y;return`<i><b class="wx-${i[I]}">${I}</b><em>${v}</em></i>`}).join("")}</td></tr>`,ae=[x("十神",(v,I)=>I==="day"?`<span class="bz-zhuri">${e.input.gender==="male"?"元男":"元女"}</span>`:v.stemTenGod?c(v.stemTenGod):'<span class="pp-dim">—</span>'),x("天干",v=>`<span class="bz-big ${"wx-"+i[v.stemElement]}">${v.stem}</span>`),x("地支",v=>`<span class="bz-big ${"wx-"+i[v.branchElement]}">${v.branch}</span>`),x("藏干",v=>v.hidden.map(I=>`<i class="bz-cg wx-${i[I.element]}">${I.stem}·${I.element}</i>`).join("")),x("支神",v=>v.hidden.map(I=>c(I.tenGod)).join("<br>")),x("纳音",v=>v.nayin),x("空亡",v=>`<span class="pp-dim">${v.kongwang.join("")}</span>`),x("地势",v=>v.dishi),x("自坐",v=>v.zizuo),x("神煞",v=>v.shenshaDetail&&v.shenshaDetail.length?`<span class="pp-ss">${v.shenshaDetail.map(f).join("")}</span>`:'<span class="pp-dim">—</span>'),E].join(""),G=Object.entries(e.wuxing).map(([v,I])=>`<span class="pp-chip wx-${i[v]}">${et(v)}${v} ${I}</span>`).join(""),te=S.map(v=>Number(e.wuxing[v])||0),L=te.reduce((v,I)=>v+I,0)||1,M=Math.max.apply(null,te)||1,N=te.map(v=>Math.round(v/L*100)),b=100-N.reduce((v,I)=>v+I,0);b&&(N[te.indexOf(M)]+=b);const ye=e.frame&&e.frame.yongshen||{},we=ye.favor||[],$e=ye.avoid||[],_e=`<div class="wx-bars" role="img" aria-label="五行分量：${S.map((v,I)=>`${v}${N[I]}%`).join("，")}">${S.map((v,I)=>{const fe=te[I],u=Math.max(fe>0?2:0,fe/M*100),H=we.includes(v)?'<i class="wx-tag fav">喜用</i>':$e.includes(v)?'<i class="wx-tag avo">所忌</i>':"";return`<div class="wx-bar-row${fe<=0?" zero":""}"><span class="wx-bar-name wx-${i[v]}">${et(v)}${v}${H}</span><span class="wx-bar-track"><span class="wx-bar-fill" style="display:block;width:${u.toFixed(2)}%;background:var(--wx-${i[v]})"></span></span><span class="wx-bar-num">${fe.toFixed(1)}<em>${fe<=0?"未透":`${N[I]}%`}</em></span></div>`}).join("")}</div>`,J=e.frame||{},Me=v=>v==="大吉"||v==="吉"?"ok":v==="大忌"||v==="忌"?"warn":"",q=(v,I)=>I?`<div class="pp-sec"><div class="pp-sec-h">${v}</div>${I}</div>`:"",P=J.patternScore,j=P?`<div class="pp-tl pp-dim" title="${a(P.detail||"")}">成格分 ${P.grade?`${a(P.grade)}　${P.score}/100`:"外格不评分"}　${a(P.verdict||"")}</div>`:"",ke=J.geju&&J.geju.length?`
      <div class="pp-tl">${J.primary?`主格 <b>${a(J.primary.name)}</b>　${a(J.primary.evidence)}`:""}</div>
      <div class="pp-chips">${J.geju.map(v=>{const I=v.status==="破格",fe=v.status==="待定"||v.status==="假从",u=`${v.evidence||""}${Array.isArray(v.breaks)&&v.breaks.length?`；破：${v.breaks.join("；")}`:""}`;return`<span class="pp-chip ${I?"broken":fe?"warn":""}" title="${a(u)}">${a(v.name)}<i class="pp-drel">${a(v.kind)}${v.status?`·${a(v.status)}`:""}</i></span>`}).join("")}</div>${j}`:"",ge=(()=>{const v=Array.isArray(J.yongshen&&J.yongshen.neutral)?J.yongshen.neutral:[],I=new Set(J.yongshen&&J.yongshen.neutralTenGods||[]);return`${(J.yongshen&&J.yongshen.avoidTenGods||[]).filter(u=>!I.has(u)).map(u=>`<span class="pp-chip warn">${a(u)}</span>`).join("")}${[...I].map(u=>`<span class="pp-chip neu" title="局中分量近零，按中性偏忌看">${a(u)}</span>`).join("")}${v.length?`<span class="pp-chip neu" title="忌神中全局不足 0.5 分的那几行；仍在忌里参与行运评分">中性偏忌 ${v.map(u=>`${a(u.element)} ${a(u.weight)} 分`).join("、")}</span>`:""}`})(),_=J.yongshen?`
      <div class="pp-tl">喜 ${J.yongshen.favor.map(m).join("")}　忌 ${J.yongshen.avoid.map(m).join("")}　<span class="pp-dim">${a(J.yongshen.method)}</span></div>
      <div class="pp-chips">${J.yongshen.favorTenGods.map(v=>`<span class="pp-chip ok">${a(v)}</span>`).join("")}${ge}</div>
      ${(J.yongshen.disputed||[]).length?`<div class="pp-tl pp-dim">有争议：${J.yongshen.disputed.map(v=>`${a(v.element)}（扶抑为${a(v.favorRole)}·${a(v.favorVerb)}，${a(v.climate)}盘调候忌${a(v.element)}）`).join("、")}　保留在喜用，不列入忌</div>`:""}
      ${J.yongshen.combination?`<div class="pp-tl">组合取舍（官杀该制还是该化）</div><div class="pp-chips">${J.yongshen.combination.rows.map(v=>`<span class="pp-chip ${/忌|慎用|耗身/.test(v.action)?"warn":/^(用|可化|可用)/.test(v.action)?"ok":"neu"}" title="${a(v.note)}">${a(v.role)} ${a(v.action)}</span>`).join("")}</div>`:""}
      <div class="pp-tl pp-dim">${a(J.yongshen.detail)}</div>`:"",Z=e.climate||J.yongshen&&J.yongshen.climate||null,W=Z?(()=>{const v=Math.max(2,Math.min(98,Math.round(((Number(Z.temp)||0)+3)/6*100))),I=Z.need?`<em>调候取</em><b>${a(Z.need.stem+Z.need.element)}</b>`:"<em>气候平和</em>",fe=!!(J.yongshen&&Array.isArray(J.yongshen.disputed))&&J.yongshen.disputed.some(xe=>xe.element===Z.avoidElement),u=Z.need?`<em>忌</em><b>${a(Z.avoidElement)}</b>${fe?'<span class="pp-dim">（有争议）</span>':""}`:"",H=(Z.evidence||[]).length?`<em>依据</em><span>${a(Z.evidence.join("、"))}</span>`:"",ne=Z.priority==="调候优先"?'<span class="mp-cli-p">调候优先</span>':'<span class="mp-cli-p">扶抑为主</span>',Q=e.frame&&e.frame.yongshen&&e.frame.yongshen.qt,ve=Q?`<div class="mp-qt">
          <div class="mp-qt-h"><b>穷通宝鉴</b><span>${a(Q.label)}</span></div>
          <div class="mp-qt-y"><em>用神</em>${Q.yong.map((xe,oe)=>`<b class="${oe===0?"first":""}">${a(xe)}</b>`).join("")}<em>首取 ${a(Q.primary)}</em></div>
          <div class="mp-qt-q" title="${a(Q.quote)}">「${a(Q.quote)}」<span>第 ${Q.chapter} 章${Q.truncated?" · 首段更长，摘句下略":""}${Q.note?" · "+a(Q.note):""}</span></div>
        </div>`:"";return`<section class="mp-cli" aria-label="寒暖燥湿">
        <div class="mp-cli-h"><b>寒暖燥湿</b><span class="mp-cli-k">${a(Z.label||"")}</span>${ne}</div>
        <div class="mp-cli-bar" title="寒 ← → 热"><i style="left:${v}%"></i></div>
        <div class="mp-cli-axis"><span>寒</span><span>平</span><span>热</span></div>
        <div class="mp-cli-row">${I}${u}${H}</div>
        <div class="mp-cli-narr">${a(Z.narration||"")}</div>
        ${ve}
      </section>`})():"",y=J.godStats?`<div class="pp-chips">${Object.entries(J.godStats.groups).map(([v,I])=>`<span class="pp-chip">${v} ${I}</span>`).join("")}</div>`:"",K=e.dayun.list.map(v=>{const I=v.luck||null;return`<span class="pp-chip ${I?Me(I.tier):""}" title="${a(`${v.fromDate?`${v.fromDate} 交运；`:""}${I?`${I.tier} ${I.score}｜${(I.reasons||[]).join("；")}`:""}`)}">${v.startAge} ${v.ganzhi}${v.relations&&v.relations.length?` <i class="pp-drel">${v.relations.join("")}</i>`:""}${I?` ${I.tier}`:""}</span>`}).join(""),he=e.liunian&&e.liunian.length?`<div class="pp-chips">${e.liunian.slice(0,8).map(v=>{const I=v.luck||null,fe=v.suiyun&&Array.isArray(v.suiyun.signals)?v.suiyun.signals:[],u=fe.length?`｜${fe.map(H=>H.detail).join("；")}`:"";return`<span class="pp-chip ${I?Me(I.tier):""}" title="${a(I?`${I.tier} ${I.score}｜${(I.reasons||[]).join("；")}${u}`:u.replace(/^｜/,""))}">${v.year} ${v.ganzhi}${I?` ${I.tier}`:""}</span>`}).join("")}</div>`:"",R=(e.liunian||[]).filter(v=>v.suiyun&&Array.isArray(v.suiyun.signals)&&v.suiyun.signals.length),ue=e.suiyunClassic,Be=ue?`<div class="pp-dim pp-sy-src" title="${a(ue.plain||"")}">《${a(ue.bookName||"")}·${a(ue.chapter||"")}》「${a(ue.quote||"")}」</div>`:"",Xe=R.length?`<div class="pp-tl pp-dim">岁运提示（只标干支变动，不判吉凶）</div><div class="pp-chips">${R.map(v=>`<span class="pp-chip" title="${a(`${v.suiyun.signals.map(I=>I.detail).join("；")}｜${v.suiyun.note||""}`)}">${v.year} ${a(v.suiyun.signals.map(I=>`${I.type}${(I.type.startsWith("流年")||I.type.startsWith("大运"))&&I.target?`·${I.target}`:""}`).join("/"))}</span>`).join("")}</div>${Be}`:"",ga=e.strength&&e.strength.boundary&&e.strength.boundary.near&&e.strength.boundary.nearest?`<span class="pp-chip warn" title="${a(e.strength.boundary.plain||"")}">临界·离${a(e.strength.boundary.nearest.to)} ${e.strength.boundary.nearest.gap} 分</span>`:"",ba=e.strength?`<div class="pp-str">日主强弱：<b>${e.strength.level}</b>${e.strength.score}${ga}　<span class="pp-dim">${e.strength.detail}</span></div>`:"",Ee=e.strength&&e.strength.branchStructure,sa=Ee?(()=>{const v=Ee.branches.map(ne=>`${a(ne.label)}${a(ne.branch)}<i class="pp-drel">·${a(ne.camp)}</i>${Ee.placeholderHour&&ne.key==="hour"?'<span class="pp-dim">占位</span>':""}`).join(" "),I=Ee.odd&&Ee.odd.length?`<span class="pp-st-odd">异类 ${Ee.odd.map(ne=>`${a(ne.label)}${a(ne.branch)}（${ne.weight}分）`).join("、")}</span>`:'<span class="pp-st-odd">无异类</span>',fe=Ee.congProb!=null?`　从格 ${a(Ee.congRange)}`:"　不套从格概率",u=Ee.balance||{},H=u.branch?`　支 ${u.branch.A}:${u.branch.B}　合干 ${u.total?`${u.total.A}:${u.total.B}`:"—"}`:"";return`<div class="pp-struct" title="${a(`${Ee.method}；${Ee.note}`)}"><span class="pp-st-code">${a(Ee.code)}</span>${v}　${I}${fe}${H}<span class="pp-dim">　静态结构，只作标注，不改上面的旺衰评分</span></div>`})():"",We=e.relations&&Array.isArray(e.relations.anhe)?e.relations.anhe:[],ha=We.length?`<div class="pp-anhe" title="${a(e.relations.anheNote||"")}"><b>暗合</b>${We.map(v=>a(v)).join("　")}<span class="pp-dim">　另列，不并入上面的合冲刑害；${We.length===1?"只一对，按口径可忽略":`共 ${We.length} 对`}</span></div>`:"",Je=e.shensha&&e.shensha.groups||[],_a=Je.length?`
      <div class="pp-ssx">
        <div class="ssx-h"><b>神煞全览</b><span>共 ${e.shensha.count} 见 · ${Je.length} 类 · 悬停看查法</span></div>
        ${Je.map(v=>`<div class="pp-ssg"><span class="ssg-gt">${v.cat}</span><span class="ssg-gi">${v.items.map(I=>`<span class="pp-ssi ${I.luck||"neutral"}" title="${a(`${I.via}查${I.target} ｜ ${I.rule}`)}">${I.name}<em>${I.pillars.map(fe=>p[fe]||"").join("")}</em></span>`).join("")}</span></div>`).join("")}
        <div class="ssx-h" style="border-top:none;padding-top:4px;margin-top:4px">神煞只作参考，吉凶仍须看格局、旺衰与行运。</div>
      </div>`:"",va=t&&t.marriage,ja=va?(()=>{const v=va,I=(v.windows||[]).map(u=>`<span class="mp-mar-y${u.past?" past":""}${u.critical?" crit":""}" title="${a(`${u.ganzhi}年 · ${u.dayun?u.dayun+"运 · ":""}${u.critical?`分数 ${u.score}，只高出进窗口线 ${u.margin} 分，换权重会跳年 · `:""}${(u.reasons||[]).join("；")}`)}">${u.year}<em>${u.verdictText?`${u.verdictText}·`:""}周岁 ${u.age}${u.critical?" · 临界":""}</em></span>`).join("");return`<section class="mp-mar" aria-label="婚姻">
        <div class="mp-mar-h"><b>婚姻</b><i class="mp-mar-tag">${a(v.type&&v.type.label||"")}</i></div>
        <div class="mp-mar-yrs">${I||'<span class="pp-dim">20–45 岁未见明显动婚年份</span>'}</div>
        ${I?'<div class="mp-mar-key">成＝明确落定（定关系 / 见家长 / 结婚）；散＝断裂或异地；动＝只被引动，方向未定；临界＝分数贴着进窗口线，换权重会跳年</div>':""}
        <ol class="mp-mar-lines">${(v.lines||[]).map(u=>`<li>${a(u)}</li>`).join("")}</ol>
        <details class="mp-mar-b"><summary>依据与口径</summary><div>${a(v.basis||"")}</div></details>
      </section>`})():"",Pa=t&&t.life,na=Pa?(()=>{const v=Pa,I=[["career","事业",v.career],["wealth","财运",v.wealth],["study","学业",v.study],["health","健康",v.health],["children","子女",v.children],["kin","六亲",v.kin]].filter(u=>u[2]&&Array.isArray(u[2].lines)&&u[2].lines.length);if(!I.length)return"";const fe=(u,H,ne)=>`<div class="mp-life-f" data-face="${u}"><b>${a(H)}</b>${ne.lines.map(Q=>`<p>${a(Q)}</p>`).join("")}</div>`;return`<section class="mp-life" aria-label="人生六面">
        <div class="mp-life-h"><b>人生六面</b><i class="mp-life-tag">事业 · 财运 · 学业 · 健康 · 子女 · 六亲</i></div>
        <div class="mp-life-grid">${I.map(([u,H,ne])=>fe(u,H,ne)).join("")}</div>
        <details class="mp-life-b"><summary>口径</summary><div>六面共用同一套原料（十神权重、用神喜忌、大运流年），各自口径见每段末尾说明。属规则化读法，不是对具体事件的断言。</div></details>
      </section>`})():"",Ke=t&&t.chenggu,da=Ke?(()=>{const v=Ke,I=["year","month","day","hour"].map(u=>{const H=v.weights&&v.weights[u]||{label:""};return`<span class="mp-bzcg-w">${a(String(H.label).split(" ")[0])} <b>${a(String(H.label).split(" ")[1]||"")}</b></span>`}).join(""),fe={上上:"band-top",中上:"band-good",中平:"band-mid",中下:"band-weak",下下:"band-low"}[v.verdict&&v.verdict.band]||"band-mid";return`<section class="mp-bzcg open" aria-label="袁天罡称骨">
        <div class="mp-bzcg-h"><b>袁天罡称骨</b><i class="mp-bzcg-tag">民俗参考</i></div>
        <div class="mp-bzcg-hero"><b>${a(v.total&&v.total.label||"")}</b><span class="mp-bzcg-bandchip ${fe}">${a(v.verdict&&v.verdict.band||"")}</span></div>
        <div class="mp-bzcg-lunar">${a(v.lunar&&v.lunar.text||"")}</div>
        <div class="mp-bzcg-ws">${I}</div>
        ${v.song&&v.song.text?`<div class="mp-bzcg-song">「${a(v.song.text)}」</div>`:""}
        ${v.song&&v.song.plain?`<div class="mp-bzcg-plain"><em>释义</em>${a(v.song.plain)}</div>`:""}
        ${v.verdict&&v.verdict.text?`<div class="mp-bzcg-band">${a(v.verdict.text)}</div>`:""}
        <div class="mp-bzcg-note">称骨为通行本口径的民俗参考，与上方四柱旺衰是两套独立口径，互不推导。</div>
      </section>`})():"";return s.briefHTML(e)+s.oneLineHTML(e,t)+`<div class="pp" style="padding:12px">
      <table class="pp-bz">${w}<tbody>${ae}</tbody></table>
      <div class="mp-bzcg-note">行名（十神 / 藏干 / 纳音 / 空亡 / 地势 / 自坐 / 神煞）是命理术语，白话对照见解读区「名词解释」。</div>
      ${e.hourUnknown?'<div class="pp-warn" role="note">时柱暂缺：只排年/月/日三柱，起运与交运按日估算。时柱按正午暂算，涉及时柱的结论仅供参考。</div>':""}
      <div class="pp-rel"><div><b>天干</b>${e.relations&&e.relations.stems.length?e.relations.stems.join(" · "):"—"}</div>
      <div><b>地支</b>${e.relations&&e.relations.branches.length?e.relations.branches.join(" · "):"—"}</div></div>
      ${ba}
      ${sa}
      ${ha}
      ${q("格局",ke)}
      ${q("用神",_)}
      ${ja}
      ${na}
      ${W}
      ${Array.isArray(e.classics)&&e.classics.length?`<section class="mp-cl" aria-label="古籍原文">
        <div class="mp-cl-h"><b>古籍原文</b><span>照录通行本，释义为白话自撰</span></div>
        ${e.classics.map(v=>`<div class="mp-cl-e">
          <div class="mp-cl-t"><b>${a(({ziping:"子平真诠",ditian:"滴天髓",sanming:"三命通会"}[v.book]||v.book)+"·"+v.chapter)}</b></div>
          <div class="mp-cl-q">「${a(v.quote)}」</div>
          <div class="mp-cl-p">${a(v.plain)}</div>
        </div>`).join("")}
      </section>`:""}
      ${q("五行与十神",`<div class="pp-chips">${G}</div>${_e}${y}`)}
      ${q("大运",`${s.curveHTML(e)}<div class="pp-chips">${K}</div>`)}
      ${he?q("流年",he+Xe):""}
      ${e.palaces?q("胎命身",`<div class="pp-chips">
        <span class="pp-chip" title="${a(e.palaces.taiyuan.note)}">胎元 ${a(e.palaces.taiyuan.ganzhi)}</span>
        ${e.palaces.taixi?`<span class="pp-chip" title="${a(e.palaces.taixi.note)}">胎息 ${a(e.palaces.taixi.ganzhi)}</span>`:""}
        ${e.palaces.minggong?`<span class="pp-chip" title="${a(e.palaces.minggong.note)}">命宫 ${a(e.palaces.minggong.ganzhi)}</span>`:""}
        ${e.palaces.shengong?`<span class="pp-chip" title="${a(e.palaces.shengong.note)}">身宫 ${a(e.palaces.shengong.ganzhi)}</span>`:""}
        ${!e.palaces.minggong||!e.palaces.shengong?'<span class="pp-chip" title="命宫与身宫由生月与生时支合数定宫；时柱暂缺，这两宫不排">命宫·身宫 时柱暂缺不排</span>':""}
      </div>`):""}
      ${_a}
      ${da}
      <div style="margin-top:8px;font-size:12px;color:var(--muted)">上一节 ${e.jieqi.previous.name} ${e.jieqi.previous.time}　下一节 ${e.jieqi.next.name} ${e.jieqi.next.time}　${e.dayun.rule}，${e.dayun.startAge.years}岁起运${e.dayun.jiao&&e.dayun.jiao.at?`（交运 ${e.dayun.jiao.at}，${e.dayun.jiao.frame}）`:""}${e.dayun.startAgeExact&&Number.isInteger(e.dayun.startAgeExact.years)?`　精确 ${e.dayun.startAgeExact.years}年${e.dayun.startAgeExact.months}月${e.dayun.startAgeExact.days}天${e.dayun.startAgeExact.hours}时（截断到日时；上面是四舍五入到月）`:""}</div>
    </div>`};const it={natal:"命盘解析",divination:"卦象解析",card:"牌阵解析"},xt={同向:"good",有张力:"watch",互补:"alt"},bt=e=>`<div class="mp-cross">${e.map(t=>{const r=xt[t.stance]||"plain";return`<div class="mp-cross-row">
      <div class="mp-cross-h"><span class="mp-cross-l">${a(t.label)}</span><span class="mp-cross-tag t-${r}">${a(t.stance||"—")}</span></div>
      <div class="mp-cross-b">
        <div class="mp-cross-cell"><b>八字</b><span>${a(t.bazi||"—")}</span></div>
        <div class="mp-cross-cell"><b>紫微</b><span>${a(t.ziwei||"—")}</span></div>
      </div>
      ${t.note?`<div class="mp-cross-note">${a(t.note)}</div>`:""}
    </div>`}).join("")}</div>`,ht={positive:["偏顺","good"],negative:["偏卡","watch"],mixed:["两头都有","alt"],undetermined:["暂难定向","plain"]},bn={high:"高",medium:"中",low:"低"},vt={木:"木",火:"火",土:"土",金:"金",水:"水"};s.envRatio=function(){try{if(typeof location<"u"&&location.search){const e=/[?&]env=(\d{1,3})/.exec(location.search);if(e)return Math.max(0,Math.min(100,Number(e[1])))}if(typeof localStorage<"u"){const e=localStorage.getItem("mp-env-ratio");if(e!==null&&e!=="")return Math.max(0,Math.min(100,Number(e)))}}catch{}return 100},s.envFor=function(e,t){const r=e&&e.envelope;if(!r||t&&t.envelope===!1)return null;const p=s.envRatio();if(p>=100)return r;if(p<=0)return null;const i=typeof window<"u"&&(window.Engine||window.__PP&&window.__PP.Engine)||null;return i&&typeof i.pickVariant=="function"?i.pickVariant(r.meta&&r.meta.chart_id,p)==="envelope"?r:null:r},s.envelopeHeadHTML=function(e){if(!e||!e.verdict||!e.verdict.headline)return"";const t=e.verdict,[r,p]=ht[t.direction]||ht.undetermined,i=(e.evidence||[]).length,l=(e.factors||[]).length,c=(e.conflicts||[]).length,m=`按 ${i} 条盘面事实、${l} 条关键因素推出来的${c?`；其中 ${c} 处各家有分歧，已在文末标明`:""}。把握说的是这套规则推得有多一致，不是这件事实际发生的概率。`;return`<div class="mp-env-head">
      <h2 class="mp-env-kicker">结论</h2>
      <div class="mp-env-hl">${a(t.headline)}</div>
      <div class="mp-env-row">
        <span class="mp-env-dir t-${p}">${a(r)}</span>
        <details class="mp-env-confq">
          <summary class="mp-env-conf">把握 ${a(bn[t.confidence]||"中")}</summary>
          <div class="mp-env-confq-body">${a(m)}</div>
        </details>
        ${e.degraded?'<span class="mp-env-deg">已简化</span>':""}
      </div>
      ${t.condition?`<div class="mp-env-cond">${a(t.condition)}</div>`:""}
    </div>`},s.envelopeHTML=function(e){if(!e||!Array.isArray(e.factors)||!e.factors.length)return"";const t=new Map((e.evidence||[]).map(m=>[m.id,m])),r=e.factors.map((m,f)=>{const x=(m.evidence_refs||[]).map($=>t.get($)).filter(Boolean),w=x.length?`<details class="mp-env-why"><summary>为什么</summary><div class="mp-env-why-body">${x.map($=>`<div class="mp-env-ev"><b>${a($.label)}</b><span>${a($.detail)}</span></div>`).join("")}</div></details>`:"",C=m.duplicate_count?`<span class="mp-env-dup">另有 ${m.duplicate_count} 处同义表述已并入</span>`:"";return`<div class="mp-env-f-row">
        <div class="mp-env-f-no">${f+1}</div>
        <div class="mp-env-f-main">
          <div class="mp-env-f-top"><b>${a(m.name)}</b><span class="mp-env-f-state">${a(m.state)}</span>${C}</div>
          <div class="mp-env-f-impact">${a(m.impact)}</div>
          ${w}
        </div>
      </div>`}).join(""),p=(e.timeline||[]).length?`<div class="mp-env-tl">${e.timeline.map(m=>`<div class="mp-env-tl-row"><span class="mp-env-tl-w">${a(m.window)}</span>${m.pace?`<span class="mp-env-tl-p">${a(m.pace)}</span>`:""}${m.note?`<span class="mp-env-tl-n">${a(m.note)}</span>`:""}</div>`).join("")}</div>`:"",i=(e.advice||[]).length?`<div class="mp-env-adv"><h3 class="mp-env-adv-h">怎么做</h3><ol>${e.advice.map(m=>`<li>${a(m)}</li>`).join("")}</ol></div>`:"",l=e.risk?`<div class="mp-env-risk"><h3 class="mp-env-risk-h">留意</h3>${a(e.risk)}</div>`:"",c=(e.conflicts||[]).length?`<details class="mp-env-cf"><summary>流派说明（${e.conflicts.length} 条）</summary><div class="mp-env-cf-body">${e.conflicts.map(m=>`<div class="mp-env-cf-item"><b>${a(m.topic)}</b>${(m.views||[]).map(f=>`<div class="mp-env-cf-view"><span>${a(f.school)}</span>${a(f.stance)}</div>`).join("")}${m.note?`<em>${a(m.note)}</em>`:""}</div>`).join("")}</div></details>`:"";return`<div class="mp-env">
      <h2 class="mp-env-sec-h">关键几点</h2>
      <div class="mp-env-f">${r}</div>
      ${p}${i}${l}${c}
    </div>`},s.interpretHTML=function(e,t){if(!e||!(e.dimensions&&e.dimensions.length||e.sections&&e.sections.length)&&!e.error&&!e.answer)return"";const p=!!(t&&t.folded),i=(e.dimensions||[]).map((y,K)=>`<div class="mp-it-dim${y.focused?" focus":""}">
      <div class="mp-it-dh"><span class="mp-it-dno">${K+1}</span><span class="mp-it-dlabel">${a(y.label)}</span>${y.focused?'<span class="mp-it-focus">最贴近你的问题</span>':""}${y.confidence?`<span class="mp-it-conf c-${a(y.confidence)}" title="这一维推演的稳定程度，不是这件事发生的概率">把握 ${a(y.confidence)}</span>`:""}</div>
      ${y.plain?`<div class="mp-it-dplain">${a(y.plain)}</div>`:""}
      <div class="mp-it-dtext">${Aa(y.text)}</div>
      ${y.evidence&&y.evidence.length?`<details class="mp-it-ev"><summary>依据 · ${a(y.evidence.length)} 条盘面事实</summary><div class="mp-it-ev-body">${y.evidence.map(he=>`<span class="mp-it-ev-item">${a(he)}</span>`).join("")}<span class="mp-it-ev-tech">技法：${a(e.technique||e.systemLabel||"")}</span></div></details>`:""}
      ${y.knowledge&&y.knowledge.length?`<div class="mp-it-knowref"><a href="#mp-sec-know">依据与出处 ${y.knowledge.length} 条 →</a>${y.knowledge.some(he=>he.status!=="settled")?'<span class="know-flag">本维有异说或待核实</span>':""}</div>`:""}
      ${y.advice?`<div class="mp-it-adv"><b>建议</b>${a(y.advice)}</div>`:""}
    </div>`).join(""),l=e.outline&&e.outline.length?`<div class="mp-outline"><h3 class="mp-outline-h">一页读懂</h3>${e.outline.map(y=>`<div class="mp-outline-row"><b>${a(y.label)}</b><span>${a(y.text)}</span></div>`).join("")}</div>`:"",c=e.sections||[],m=c.filter(y=>y.kind!=="method"),f=c.filter(y=>y.kind==="method"),x=c.length?`<nav class="mp-toc" aria-label="报告目录">${m.map(y=>`<a href="#mp-sec-${a(y.key)}">${a(y.label)}</a>`).join("")}${f.length?'<a href="#mp-sec-method">方法与出处</a>':""}</nav>`:"",w=e.tables&&e.tables.length?`<div class="mp-tables">${e.tables.filter(y=>Array.isArray(y.rows)&&y.rows.length).map(y=>`<div class="mp-table-wrap">
          <div class="mp-table-h">${a(y.title)}</div>
          <div class="mp-table-scroll"><table class="mp-table">
            <thead><tr>${y.columns.map(K=>`<th scope="col">${a(K)}</th>`).join("")}</tr></thead>
            <tbody>${y.rows.map(K=>`<tr>${K.map((he,R)=>`<td data-label="${a(y.columns[R]||"")}">${a(he)}</td>`).join("")}</tr>`).join("")}</tbody>
          </table></div>
        </div>`).join("")}</div>`:"",C=220,$=y=>String(y||"").split(`
`).map(K=>{if(K.length<=C)return`<div class="mp-it-p">${Aa(K,!0)}</div>`;const he=K.match(/^(\s*[^。！？!?]{6,79}[。！？!?])([\s\S]+)$/),R=he?he[1]:`${K.slice(0,60)}…`,ue=he?he[2]:K.slice(60);return`<div class="mp-it-p">${Aa(R,!0)}<details class="mp-fold"><summary>展开这段（共 ${K.length} 字）</summary><div class="mp-fold-body">${Aa(ue,!0)}</div></details></div>`}).join(""),k=/(父母|兄弟|子孙|妻财|官鬼|体卦|用卦|互卦|变卦|本卦|之卦|乾卦|兑卦|离卦|震卦|巽卦|坎卦|艮卦|坤卦)/g,Y=y=>String(y||"").replace(k,K=>/体卦|用卦|互卦|变卦|本卦|之卦/.test(K)?`<span class="mp-tq mp-tq-quan">${K}</span>`:/乾卦|兑卦|离卦|震卦|巽卦|坎卦|艮卦|坤卦/.test(K)?`<span class="mp-tq mp-tq-ke">${K}</span>`:`<span class="mp-tq mp-tq-star">${K}</span>`),S=(e.dimensions||[]).reduce((y,K)=>y.concat((K.knowledge||[]).map(he=>({...he,dimLabel:K.label}))),[]),U=Array.isArray(e.facts)?e.facts:[],E={};for(let y=0;y<U.length;y+=1)E[U[y].id]=y+1;const ae=y=>{const K=Array.isArray(y.refs)?y.refs.filter(R=>E[R]):[];return K.length?`<div class="mp-it-refs"><a href="#mp-facts">${K.map(R=>E[R]).sort((R,ue)=>R-ue).map(R=>`[${R}]`).join("")}</a> 盘面事实</div>`:""},G=U.length?`<details class="mp-it-sec mp-it-facts" id="mp-facts">
        <summary><span class="mp-it-sh">盘面事实</span><span class="mp-it-mnum">${U.length} 条 · 正文里的 [n] 指这里</span></summary>
        <div class="mp-it-sub">${U.map((y,K)=>`<div class="fact-row"><em class="fact-no">[${K+1}]</em>${y.group===y.label?"":`<em class="fact-g">${a(y.group)}</em>`}<b>${a(y.label)}</b><span>${a(y.value)}</span></div>`).join("")}</div>
      </details>`:"",te=y=>`<div class="mp-it-sec${y.tone?` tone-${a(y.tone)}`:""}" id="mp-sec-${a(y.key)}">
        <h3 class="mp-it-sh">${a(y.label)}${ae(y)}</h3>
        <div class="mp-it-stext">${Array.isArray(y.items)&&y.items.length?bt(y.items):Y($(y.text))}</div>
      </div>`,L=f.length||S.length?`<details class="mp-it-sec mp-it-method" id="mp-sec-method">
        <summary><span class="mp-it-sh">方法与出处</span><span class="mp-it-mnum">${f.length?`${f.length} 段`:""}${f.length&&S.length?" · ":""}${S.length?`依据 ${S.length} 条`:""} · 怎么算的、哪里没算、口径分歧</span></summary>
        ${S.length?`<div class="mp-it-sub" id="mp-sec-know"><div class="mp-it-sh">依据与出处</div>${S.map(y=>`<div class="know-row"><span class="know-status ${a(y.status)}">${a(y.statusLabel)}</span><span class="know-body"><em class="know-dim">${a(y.dimLabel)}</em><b>${a(y.gist)}</b>${a(y.detail)}${y.source?`<i>出处：${a(y.source)}</i>`:""}${y.note?`<em>注：${a(y.note)}</em>`:""}</span></div>`).join("")}${e.knowledgeNote?`<div class="know-disc">${a(e.knowledgeNote)}</div>`:""}</div>`:""}
        ${f.map(y=>`<div class="mp-it-sub"><div class="mp-it-sh">${a(y.label)}</div><div class="mp-it-stext">${Array.isArray(y.items)&&y.items.length?bt(y.items):$(y.text)}</div></div>`).join("")}
      </details>`:"",M=c.length||S.length||U.length?`<div class="mp-it-secs"><div class="mp-foldbar"><span>长段已折成首句</span><button type="button" data-fold-all="1">全部展开</button><button type="button" data-fold-all="0">全部收起</button></div>${m.map(te).join("")}${G}${L}</div>`:"",N=[e.systemLabel,it[e.moduleType]||e.moduleType].filter(Boolean),b=e.ask,ye=b&&b.question?a(b.question):"",we=b&&(ye||b.direction&&b.direction!=="general")?`<div class="mp-it-ask">${ye?`<span class="ask-q">问题：${ye}</span><span class="ask-sep">｜</span>`:""}<span class="ask-d">询问方向：${a(b.directionLabel||"综合")}</span></div>`:"",$e=e.answer?`<div class="mp-it-ans"><b>${ye?"先答所问":"先看结论"}</b>${a(e.answer)}</div>`:"",_e=e.plain?`<div class="mp-it-plain"><b>说人话</b>${a(e.plain)}</div>`:"",J=e.followups&&e.followups.length?`<div class="mp-it-fu"><b>还可以这样追问</b><ul>${e.followups.map(y=>`<li>${a(y)}</li>`).join("")}</ul></div>`:"",Me=e.glossary&&e.glossary.length?`<details class="mp-it-gloss"><summary>名词解释（${e.glossary.length} 条）</summary>${e.glossary.map(y=>`<div><span>${a(y.term)}</span>${a(y.plain)}</div>`).join("")}</details>`:"",q=e.limits&&e.limits.length?`<details class="mp-it-limits"><summary>本插件不回答什么（${e.limits.length} 条）</summary>${e.limits.map(y=>`<div><b>${a(y.title)}</b>${a(y.text)}</div>`).join("")}</details>`:"",j=e.system&&/^(liuyao|meihua|daliuren|qimen|tarot|xiaoliuren)$/.test(e.system)?`<div class="mp-askcopy-row"><button type="button" class="mp-askcopy" data-mp-askcopy="${a(e.system)}">复制问事提示</button><span class="mp-askcopy-hint">把这张盘和你的问题打包成一段提示，粘到任何对话里都能用</span></div>`:"",ke=e.guide?`<details class="mp-guide">
      <summary><b>${a(e.guide.title)}</b><span class="mp-guide-sub">数 / 象 / 辞</span></summary>
      <div class="mp-guide-body">
        <p class="mp-guide-lead">${a(e.guide.lead)}</p>
        <ol class="mp-guide-layers">${(e.guide.layers||[]).map(y=>`<li><b>${a(y.name)}<i>${a(y.sub)}</i></b><span>${a(y.text)}</span><em>${a(y.hint)}</em></li>`).join("")}</ol>
        <div class="mp-guide-check"><b>${a(e.guide.check.title)}</b><ol>${(e.guide.check.items||[]).map(y=>`<li>${a(y)}</li>`).join("")}</ol><p>${a(e.guide.check.tail)}</p></div>
        <div class="mp-guide-parts"><b>${a(e.guide.parts.title)}</b><ul>${(e.guide.parts.rows||[]).map(y=>`<li><span>${a(y[0])}</span>${a(y[1])}</li>`).join("")}</ul><p>${a(e.guide.parts.tail)}</p></div>
        <p class="mp-guide-close">${a(e.guide.closing)}</p>
      </div></details>`:"",ge=t&&t.noBody?"":s.envelopeHTML(s.envFor(e,t)),_=e.fullRead&&window.__MP_FULL?window.__MP_FULL.html(e.fullRead):"",Z=`${l}${x}<div class="mp-it-body">${i}</div>${M}${w}${ke}${J}${Me}`,W=_?`${_}<details class="mp-fr-fold"><summary>分维解析、盘面事实与报告目录（原有内容，点开看）</summary>${Z}</details>`:Z;return`<div class="mp-it${p?" folded":""}">
      <button type="button" class="mp-it-head" aria-expanded="${p?"false":"true"}">
        <span class="mp-it-arrow" aria-hidden="true">▾</span>
        <span class="mp-it-title">解析与详解</span>${N.map(y=>`<span class="mp-it-tag">${a(y)}</span>`).join("")}
        <span class="mp-it-hint">${p?"点击展开":"点击收起"}</span>
      </button>
      <div class="mp-it-wrap">
        ${ge}
        ${j}
        ${we}
        ${$e}
        ${_e}
        ${e.lead&&!_?`<div class="mp-it-lead">${a(e.lead)}</div>`:""}
        ${e.error?`<div class="mp-it-err">这段解读这次没生出来，盘面数据本身是好的${e.errorId?`（编号 ${a(e.errorId)}，反馈时报它）`:""}${window.__MPCompose&&window.__MPCompose.devOn&&window.__MPCompose.devOn()?`<details class="mp-it-errd"><summary>失败原因（只在开发者视图显示）</summary><code>${a(e.error)}</code></details>`:""}</div>`:""}
        ${W}
        ${q}
        <div class="mp-it-dis">${a(e.disclaimer)}</div>
      </div>
    </div>`},s.followupHTML=function(e){if(!e)return"";const t=e.evidence&&e.evidence.length?`<div class="mp-fu-ev">依据：${e.evidence.map(r=>a(r)).join("；")}　置信度：${a(e.confidence||"弱")}</div>`:"";return`<div class="mp-fu${e.ok?"":" miss"}">
      <div class="mp-fu-h">追问 · ${a(e.question)}</div>
      <div class="mp-fu-a">${a(e.answer)}</div>
      ${t}
    </div>`},s.solarLineHTML=function(e){if(!e)return"";const t=e.solarTime||{},r=typeof t.offsetMinutes=="number"?t.offsetMinutes:typeof e.offsetMinutes=="number"?e.offsetMinutes:null;if(r==null||!r)return"";const p=String(t.trueSolarText||e.trueSolarText||"");if(/时辰未知/.test(p))return"";const i=r>0?"+":"−",l=(Math.round(Math.abs(r)*10)/10).toFixed(1),c=/(\d{1,2}:\d{2})/.exec(p),m=String(t.note||""),f=/夏令时/.test(m)?'<b class="mp-solar-dst">已扣夏令时 1 小时</b>':"",x=m?`<details class="mp-solar-why"><summary>怎么算的</summary><div>${a(m)}</div></details>`:"";return`<p class="mp-solar">真太阳时修正 <b>${i}${l} 分</b>${c?`，时柱按 <b>${a(c[1])}</b> 起`:""}${f}${x}<span>（勾掉「真太阳时」就按钟表时间排）</span></p>`},s.envHeadHTML=function(e,t){const r=s.envFor(e,t),p=r?s.envelopeHeadHTML(r):"";return p||s.factHeadHTML(e&&e.factHead)},s.envBodyHTML=function(e,t){return s.envelopeHTML(s.envFor(e,t))},s.resultWithInterpret=function(e,t,r){const p=r&&r.noHead?"":s.envHeadHTML(t,r),i=s.interpretHTML(t,r);return p+(e||"")+i},s.caliberHTML=function(e){const t=e&&Array.isArray(e.switches)?e.switches.filter(f=>f&&f.key):[];if(!t.length)return"";const r=t.filter(f=>!f.error&&f.total>0),p=r.length?`${t.length} 组开关中 ${r.length} 组影响此盘：${r.map(f=>f.short||f.title).join("、")}。`:`本盘对 ${t.length} 组开关都不敏感：换成另一档也不变。`,i=f=>{if(f.error)return`<div class="mp-cdiff-same">未能对照：${a(f.error)}</div>`;if(!f.total)return'<div class="mp-cdiff-same">无变化 · 此盘不受这一开关影响</div>';const x=Array.isArray(f.roots)?f.roots:[];return x.length?`<div class="mp-cdiff-roots">${x.map(w=>`<div class="mp-cdiff-root"><span class="mp-cdiff-k">${a(w.label)}</span><span class="mp-cdiff-from">${a(w.from)}</span><span class="mp-cdiff-arrow" aria-hidden="true">→</span><span class="mp-cdiff-to">${a(w.to)}</span></div>`).join("")}</div>`:`<div class="mp-cdiff-same">无单一根因；逐字段差异 ${Number(f.total)||0} 处</div>`},l=f=>{const x=(Array.isArray(f.views)?f.views:[]).filter(w=>w&&w.changed);return f.error||!f.total||!x.length?"":`<table class="mp-cview"><thead><tr><th scope="col">项</th><th scope="col">${a(f.currentLabel)}</th><th scope="col">${a(f.altLabel)}</th></tr></thead><tbody>`+x.map(w=>`<tr><th scope="row">${a(w.label)}</th><td>${a(w.current)}</td><td>${a(w.alt)}</td></tr>`).join("")+"</tbody></table>"},c=f=>{const x=Array.isArray(f.categories)?f.categories:[];if(f.error||!f.total||!x.length)return"";const w=x.slice(0,6);return`<div class="mp-cdiff-cats">${w.map(C=>`<span class="mp-cdiff-cat">${a(C.name)} ${Number(C.count)||0} 处</span>`).join("")}`+(x.length>w.length?`<span class="mp-cdiff-cat">另 ${x.length-w.length} 类</span>`:"")+"</div>"},m=t.map(f=>`<div class="mp-cdiff-row"><div class="mp-cdiff-h"><b>${a(f.title)}</b><span class="mp-cdiff-count${f.total>0?" on":""}">${f.error?"未能对照":f.total?`${Number(f.total)||0} 处`:"无变化"}</span></div><div class="mp-cdiff-ab"><span class="mp-cdiff-pill now">当前 · ${a(f.currentLabel)}</span><span class="mp-cdiff-arrow" aria-hidden="true">→</span><span class="mp-cdiff-pill alt">换成 · ${a(f.altLabel)}</span></div>${i(f)}${l(f)}${c(f)}</div>`).join("");return`<details class="mp-cdiff" aria-label="口径对照">
      <summary><span class="mp-cdiff-title">口径对照</span><span class="mp-cdiff-lead">${a(p)}</span><span class="mp-cdiff-more">展开逐字差异</span></summary>
      <div class="mp-cdiff-body">${m}
        <div class="mp-cdiff-note">同一组输入、只换一个开关；只列变化字段与根因，不判哪套口径更准，也不改上方盘面。</div>
      </div>
    </details>`},s.handleHTML=function(e){return typeof e!="string"||!e?"":`<section class="mp-handle" aria-label="排盘句柄">
      <span class="mp-handle-title">排盘句柄</span>
      <code class="mp-handle-code" title="${a(e)}">${a(e)}</code>
      <button type="button" class="mp-handle-copy" data-handle-copy="${a(e)}" aria-label="复制排盘句柄">复制句柄</button>
      <span class="mp-handle-hint">追问同一张盘时把它连同增量参数（年份、方向、所问之事）一并交给助手，不必重报出生信息。句柄是编码不是加密，含出生时间与出生地，别公开贴出。</span>
    </section>`},s.revisionHTML=function(e){if(!e||typeof e!="object")return"";const t=Array.isArray(e.applied)?e.applied:[],r=Array.isArray(e.ignored)?e.ignored:[];if(!t.length&&!r.length)return"";const p=t.map(i=>{const l=i.fromDisplay==null?"（未设）":i.fromDisplay;return`<li><span class="k">${a(i.label||i.key)}</span><span class="v"><span class="old">${a(l)}</span> → <span class="new">${a(i.display)}</span></span></li>`}).join("");return`<section class="mp-revise" aria-label="一句话改参">
      <div class="mp-revise-head"><span class="mp-revise-title">一句话改参</span><span class="mp-revise-text">「${a(e.text||"")}」</span></div>
      ${p?`<ul class="mp-revise-list">${p}</ul>`:'<p class="mp-revise-ignored">没有识别到可改的参数，仍按原参数排盘。</p>'}
      ${r.length?`<p class="mp-revise-ignored">未处理：${a(r.join("；"))}</p>`:""}
    </section>`},s.shadowHTML=function(e,t){if(!e||!e.id)return"";const r=[];e.version&&r.push(`版本 <b>${a(e.version)}</b>`),e.baseId&&r.push(`基础指纹 <b>${a(e.baseId)}</b>`),r.push("同参数同 ID");const p=[];e.reproducible===!1&&p.push(`不可复算：${a(e.reason||"参数不足")}`);const i=e.reproducible===!0&&e.asOfPinned===!1&&(e.system==="bazi"||e.system==="ziwei")?'<div class="mp-shadow-hint">未固定 asOf：流年 / 流月随「此刻」变化；要逐字比对请在输入里固定 asOf。</div>':"",l=t&&t.sameId!==!1&&(t.versionChanged||Number(t.total)>0);let c="";if(l){const m=Number(t.total)||0,f=a(t.fromVersion||"—"),x=a(t.toVersion||e.version||"—"),w=Array.isArray(t.roots)?t.roots:[],C=w.slice(0,8),$=C.length?`<div class="mp-cdiff-roots">${C.map(S=>`<div class="mp-cdiff-root"><span class="mp-cdiff-k">${a(S.label)}</span><span class="mp-cdiff-from">${a(S.from)}</span><span class="mp-cdiff-arrow" aria-hidden="true">→</span><span class="mp-cdiff-to">${a(S.to)}</span></div>`).join("")}`+(w.length>C.length?`<div class="same">另 ${w.length-C.length} 处根因</div>`:"")+"</div>":`<div class="same">${m?"无单一根因；逐字段变化 "+m+" 处":"字段 0 处变化：同一张盘跨版本逐字一致"}</div>`,k=Array.isArray(t.categories)?t.categories:[],Y=k.length?`<div class="mp-cdiff-cats">${k.slice(0,6).map(S=>`<span class="mp-cdiff-cat">${a(S.name)} ${Number(S.count)||0} 处</span>`).join("")}`+(k.length>6?`<span class="mp-cdiff-cat">另 ${k.length-6} 类</span>`:"")+"</div>":"";c=`<details class="mp-shadow-diff"${m>0?" open":""}>
        <summary><b>与上次同盘比对</b><span class="tag">${f} → ${x} · ${m?`${m} 处变化`:"0 处变化"}</span></summary>
        ${$}${Y}
        <div class="note">同一 baseId（同一组归一化参数）的两次结果；只比盘面字段，不含摘要、解析与古籍等文本层。</div>
      </details>`}return`<section class="mp-shadow" aria-label="影子盘">
      <div class="mp-shadow-head"><span class="mp-shadow-title">影子盘</span><code class="mp-shadow-id">${a(e.id)}</code>
        <button type="button" class="mp-shadow-copy" data-shadow-copy="${a(e.id)}" aria-label="复制影子盘 ID">复制 ID</button></div>
      <div class="mp-shadow-meta">${r.join('<span aria-hidden="true">·</span>')}</div>
      ${p.map(m=>`<div class="mp-shadow-warn">⚠ ${m}</div>`).join("")}
      ${i}
      ${c}
    </section>`},s.shadowTrack=function(e){const t=window.Engine||window.__PP&&window.__PP.Engine;if(!t||!t.shadowSnapshot||!t.shadowDiff)return null;let r=null;try{r=t.shadowSnapshot(e)}catch{return null}if(!r||!r.shadow||!r.shadow.baseId)return null;const p="mp-shadow-v1";let i={};try{const m=window.localStorage?window.localStorage.getItem(p):null,f=m?JSON.parse(m):{};f&&typeof f=="object"&&!Array.isArray(f)&&(i=f)}catch{i={}}const l=i[r.shadow.baseId];let c=null;if(l)try{c=t.shadowDiff(l,r)}catch{c=null}r.at=Date.now(),i[r.shadow.baseId]=r;try{const m=Object.keys(i);if(m.length>24){m.sort((f,x)=>(Number(i[f]&&i[f].at)||0)-(Number(i[x]&&i[x].at)||0));for(const f of m.slice(0,m.length-24))delete i[f]}window.localStorage&&window.localStorage.setItem(p,JSON.stringify(i))}catch{}return c};const rt="dsh-metaphysics/profiles-v1",Ia=24,Ct=16,Et=40,hn=60,Ca=["bazi","ziwei","liuyao","tarot","meihua","daliuren","hepan","qimen","almanac","zeri","chenggu","xiaoliuren","star","mbti","trend","fengshui","name","convert"];s.PROF_KEY=rt,s.PROF_MAX=Ia,s.PROF_KINDS=Ca;const vn={bazi:"八字",ziwei:"紫微",liuyao:"六爻",tarot:"塔罗",meihua:"梅花",daliuren:"六壬",hepan:"合盘",qimen:"奇门",almanac:"黄历",zeri:"择日",chenggu:"称骨",xiaoliuren:"小六壬",star:"星座",mbti:"人格",trend:"人生K线",fengshui:"风水",name:"起名",convert:"农历"};s.profKindLabel=e=>vn[e]||String(e||"");const De=e=>typeof e=="string";function yt(e){if(!e||typeof e!="object"||Array.isArray(e)||!De(e.id)||!e.id||e.id.length>40||!De(e.kind)||Ca.indexOf(e.kind)<0)return null;const t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(e.date||""));if(!t)return null;const r=Number(t[1]),p=Number(t[2]),i=Number(t[3]);if(p<1||p>12||i<1||i>new Date(r,p,0).getDate())return null;const l=De(e.time)&&/^([01]?\d|2[0-3]):[0-5]\d$/.test(e.time)?e.time:"";return{id:e.id,kind:e.kind,label:De(e.label)?e.label.slice(0,Ct):"",date:e.date,time:e.hourUnknown===!0?"":l,hourUnknown:e.hourUnknown===!0,trueSolar:e.trueSolar!==!1,lateZi:e.lateZi!==!1,gender:e.gender==="male"||e.gender==="female"?e.gender:"",address:De(e.address)?e.address.slice(0,Et):"",note:De(e.note)?e.note.slice(0,hn):"",pinned:e.pinned===!0,createdAt:Number(e.createdAt)||0,lastUsedAt:Number(e.lastUsedAt)||0,uses:Number(e.uses)||0}}function Ba(){try{const e=window.localStorage?window.localStorage.getItem(rt):null,t=e?JSON.parse(e):[];return Array.isArray(t)?t:[]}catch{return[]}}function Ua(e){return e.slice().sort((t,r)=>(r.pinned?1:0)-(t.pinned?1:0)||(r.lastUsedAt||r.createdAt||0)-(t.lastUsedAt||t.createdAt||0)||(r.createdAt||0)-(t.createdAt||0))}s.profilesLoad=function(){const e=[],t=Object.create(null);for(const r of Ba()){const p=yt(r);p&&!t[p.id]&&(t[p.id]=1,e.push(p))}return Ua(e)},s.profilesSave=function(e){const t=Ua(Array.isArray(e)?e.slice(0,Ia):[]);try{return window.localStorage?(window.localStorage.setItem(rt,JSON.stringify(t)),!0):!1}catch{return!1}};let wt=0;s.profilesNewId=function(){const e=Object.create(null);for(const r of s.profilesLoad())e[r.id]=1;let t;do t=`p${Date.now().toString(36)}${(wt++).toString(36)}`;while(e[t]);return t},s.profilesPut=function(e){const t=yt(Object.assign({id:s.profilesNewId(),createdAt:Date.now(),lastUsedAt:Date.now()},e));if(!t)return{ok:!1,list:s.profilesLoad()};const r=s.profilesLoad(),p=r.findIndex(i=>i.id===t.id);if(p>=0){const i=r[p];t.createdAt=i.createdAt||t.createdAt,t.lastUsedAt=i.lastUsedAt,t.uses=i.uses,t.pinned=i.pinned,r.splice(p,1,t)}else r.push(t);if(r.length>Ia){const i=r.slice().sort((m,f)=>(m.lastUsedAt||m.createdAt)-(f.lastUsedAt||f.createdAt)),l=i.find(m=>m.id!==t.id)||i[0],c=r.indexOf(l);c>=0&&r.splice(c,1)}return s.profilesSave(r)?{ok:!0,list:Ua(r),item:t}:{ok:!1,list:s.profilesLoad()}},s.profilesRemove=function(e){const t=s.profilesLoad().filter(r=>r.id!==e);return s.profilesSave(t)?t:s.profilesLoad()},s.profilesPin=function(e){const t=s.profilesLoad().map(r=>r.id===e?Object.assign({},r,{pinned:!r.pinned}):r);return s.profilesSave(t)?Ua(t):s.profilesLoad()},s.profilesTouch=function(e){let t=!1;const r=s.profilesLoad().map(p=>p.id!==e?p:(t=!0,Object.assign({},p,{lastUsedAt:Date.now(),uses:(p.uses||0)+1})));return t?s.profilesSave(r)?Ua(r):s.profilesLoad():r};const yn=864e5;function $t(e){const t=Number(e)||0;if(!t)return"未排过";const r=Math.floor((Date.now()-t)/yn);if(r<=0)return"今天排过";if(r===1)return"昨天排过";if(r<30)return`${r} 天前排过`;const p=new Date(t);return`${p.getFullYear()}-${String(p.getMonth()+1).padStart(2,"0")}-${String(p.getDate()).padStart(2,"0")} 排过`}s.profilesAgo=$t;const _t="dsh-metaphysics/cases-v1",la=480,kt=["pending","hit","miss","void"],zt={pending:"待验",hit:"应验",miss:"未应",void:"作废"},wn=120;s.CASE_KEY=_t,s.CASE_MAX=la,s.CASE_STATUS=kt,s.caseStatusLabel=e=>zt[e]||zt.pending;function za(e){if(!e||typeof e!="object"||Array.isArray(e)||!De(e.id)||!e.id||e.id.length>64)return null;const t=e.entry;if(!t||typeof t!="object"||Array.isArray(t)||!De(t.kind)||Ca.indexOf(t.kind)<0||!De(t.date)&&!De(t.time)&&!De(t.question))return null;const r=Number(e.at||t.at)||0;return r?{id:e.id,at:r,status:kt.indexOf(e.status)>=0?e.status:"pending",note:De(e.note)?e.note.slice(0,wn):"",question:De(t.question)?t.question.slice(0,80):"",entry:t}:null}function ot(){try{const e=window.localStorage?window.localStorage.getItem(_t):null,t=e?JSON.parse(e):[];return Array.isArray(t)?t:[]}catch{return[]}}function Ea(e){if(!window.localStorage)return!1;try{return window.localStorage.setItem(_t,JSON.stringify(e.slice(0,la))),!0}catch{return!1}}s.casesSave=Ea,s.casesLoad=function(){return ot().map(za).filter(Boolean).sort((e,t)=>t.at-e.at||(e.id<t.id?1:-1))},s.casesNewId=function(){const e={};ot().forEach(r=>{r&&r.id&&(e[r.id]=1)});let t="";for(let r=0;r<8&&(t="c"+Date.now().toString(36)+Math.floor(Math.random()*1296).toString(36),!!e[t]);r+=1);return t},s.casesAdd=function(e,t){const r=t||{};if(!e||typeof e!="object"||Array.isArray(e))return{ok:!1,list:s.casesLoad()};const p=s.casesLoad(),i=Number(e.at)||Date.now();if(p.some(f=>f.at>i-6e4&&s.sameEntry(f.entry,e)))return{ok:!0,dup:!0,list:s.casesLoad()};const c=za({id:s.casesNewId(),at:i,status:r.status||"pending",note:r.note||"",entry:e});if(!c)return{ok:!1,list:s.casesLoad()};const m=[c].concat(p.filter(f=>f.id!==c.id)).slice(0,la);return Ea(m)?{ok:!0,item:c,list:m}:{ok:!1,list:s.casesLoad()}},s.casesSetStatus=function(e,t){if(kt.indexOf(t)<0)return s.casesLoad();const r=ot().map(za).filter(Boolean).map(p=>p.id===e?Object.assign({},p,{status:t}):p);return Ea(r)?r:s.casesLoad()},s.casesRemove=function(e){const t=ot().map(za).filter(Boolean).filter(r=>r.id!==e);return Ea(t)?t:s.casesLoad()},s.casesExport=function(e){return(Array.isArray(e)?e:s.casesLoad()).map(r=>JSON.stringify({id:r.id,at:r.at,atISO:new Date(r.at).toISOString(),kind:r.entry.kind,label:De(r.entry.label)?r.entry.label:"",question:r.question,status:r.status,note:r.note,params:r.entry})).join(`
`)};const $n=/^(\d{4})-(\d{2})-(\d{2})$/,Pt=/^(\d{1,2}):(\d{2})(:\d{2})?$/;function kn(e){const t=De(e)&&$n.exec(e.trim());return t?t[2]+"-"+t[3]:""}function Bn(e){const t=De(e)&&Pt.exec(e.trim());return t?t[1]+":00":""}s.casesExportMasked=function(e){return(Array.isArray(e)?e:s.casesLoad()).map(r=>{const p=r.entry||{},i={};return Object.keys(p).forEach(l=>{if(l!=="address"){if(l==="date"){const c=kn(p[l]);c&&(i.date=c);return}if(l==="time"){const c=Bn(p[l]);c&&(i.time=c);return}l!=="question"&&(i[l]=p[l])}}),JSON.stringify({id:r.id,kind:p.kind||"",label:De(p.label)?p.label:"",status:r.status,note:"",params:i})}).join(`
`)},s.casesMigrate=function(e){const t=Array.isArray(e)?e:[];if(!t.length)return{added:0,list:s.casesLoad()};const r=ot().map(za).filter(Boolean),p={};r.forEach(l=>{p[l.id]=1});let i=0;for(let l=0;l<t.length;l+=1){const c=t[l];if(!c||typeof c!="object"||!De(c.kind))continue;const m=Number(c.at)||0,f=`h-${m||"0"}-${l}-${c.kind}`;if(p[f])continue;const x=za({id:f,at:m||Date.now(),status:"pending",entry:c});x&&(p[f]=1,r.push(x),i+=1)}return i&&Ea(r.sort((l,c)=>c.at-l.at)),{added:i,list:s.casesLoad()}};const zn={male:"♂",female:"♀"};s.profilesHTML=function(e,t){const r=t||{},p=(Array.isArray(e)?e:[]).map(l=>{const c=yt(l);if(!c)return"";const m=[c.date,c.hourUnknown?"时辰未知":c.time,c.address].filter(Boolean).join(" "),f=r.editingId&&c.id===r.editingId,x=r.armedDel&&c.id===r.armedDel;return`<div class="mp-prof-card${c.pinned?" pinned":""}${f?" editing":""}" data-id="${a(c.id)}">
        <button type="button" class="mp-prof-use" data-mp-prof="use" data-id="${a(c.id)}"
          title="${a(`用「${c.label||c.kind}」的出生信息直接排盘`)}">
          <span class="mp-prof-nm">${a(c.label||"未命名")}${c.gender?`<i class="sx">${zn[c.gender]||""}</i>`:""}</span>
          <span class="mp-prof-sys">${a(s.profKindLabel?s.profKindLabel(c.kind):c.kind)}</span>
          <span class="mp-prof-bd">${a(m)}</span>
          <span class="mp-prof-at">${a($t(c.lastUsedAt||c.createdAt))}${c.uses?` · ${c.uses} 次`:""}${c.pinned?" · 置顶":""}</span>
        </button>
        <span class="mp-prof-ops">
          <button type="button" data-mp-prof="pin" data-id="${a(c.id)}" class="${c.pinned?"on":""}"
            aria-pressed="${c.pinned?"true":"false"}" title="置顶这张档案">${c.pinned?"已置顶":"置顶"}</button>
          <button type="button" data-mp-prof="edit" data-id="${a(c.id)}" title="把这张档案读回输入框，改完再存">改名</button>
          <button type="button" data-mp-prof="del" data-id="${a(c.id)}" class="${x?"on":""}"
            title="${x?"再点一次就从本机删除这张档案":"从本机删除这张档案（点两次确认）"}">${x?"确认删除":"删除"}</button>
        </span>
      </div>`}).join(""),i=p?`<div class="mp-prof-list">${p}</div>`:'<p class="mp-prof-empty">还没有存过命盘。填好出生信息，给这张盘起个称呼，点「存为我的命盘」——下次进来一点就出盘，不必重报。</p>';return`<section class="mp-prof" aria-label="我的命盘">
      <div class="mp-prof-h"><b>我的命盘</b><span class="mp-prof-sub">只存本机 · 不上传${e&&e.length?` · ${e.length}/${Ia}`:""}</span></div>
      ${i}
      ${r.bar||""}
    </section>`},s.profilesBarHTML=function(e){const t=e||{};return`<div class="mp-prof-bar">
        <input class="mp-prof-name" type="text" maxlength="${Ct}" placeholder="称呼，如「我」「妈妈」" aria-label="档案称呼" value="${a(t.name||"")}">
        <button type="button" data-mp-prof="put"${t.canAdd===!1?" disabled":""}>${a(t.editingId?"更新这张档案":"存为我的命盘")}</button>
        ${t.editingId?'<button type="button" class="ghost" data-mp-prof="cancel">取消改名</button>':""}
        <span class="mp-prof-tip">${a(t.tip||(t.editingId?"改完出生信息或称呼，点「更新这张档案」覆盖原档。":"存的是出生时间与出生地这些输入，不是结果。"))}</span>
      </div>`},s.profEvent=function(e){let t=e&&e.closest?e.closest("[data-mp-prof]"):null;if(!t)return null;const r=t.getAttribute("data-mp-prof");return t.tagName==="BUTTON"&&t.disabled?null:{action:r,id:t.getAttribute("data-id")||"",name:t}};const jt=["bazi","trend"],Un=["bazi","ziwei","liuyao","meihua","daliuren","qimen","hepan","chenggu","trend","fengshui","name","xiaoliuren"];s.profUsable=function(e){return!e||typeof e!="object"?!1:e.hourUnknown===!0||e.time?!0:Un.indexOf(String(e.kind||""))<0},s.profFromForm=function(e,t,r){const p=e||{},i=p.hourUnknown===!0&&jt.indexOf(String(p.kind||""))>=0;return!i&&!/^([01]?\d|2[0-3]):[0-5]\d$/.test(String(p.time||"").trim())?null:yt(Object.assign({id:r||s.profilesNewId(),kind:String(p.kind||""),label:String(t||"").trim().slice(0,Ct)||(s.profKindLabel?s.profKindLabel(p.kind):String(p.kind||"")),date:String(p.date||""),time:String(p.time||""),hourUnknown:i,gender:String(p.gender||""),address:String(p.address||""),trueSolar:p.trueSolar!==!1,lateZi:p.lateZi!==!1,pinned:!1,createdAt:Date.now(),lastUsedAt:0,uses:0}))},s.traceHTML=function(e,t,r){if(!Array.isArray(e)||!e.length)return"";const p={liuyao:"六爻",bazi:"八字",ziwei:"紫微",qimen:"奇门",daliuren:"大六壬"}[t]||"命盘",i=e.map(f=>f&&f.field).filter(Boolean).join(" → "),l=typeof r=="string"?r:"",c=(f,x)=>{const w=String(f??"");return w.length>x?`${w.slice(0,x)}…`:w},m=e.map((f,x)=>{const w=Array.isArray(f.inputs)?f.inputs:[];return`<details class="mp-trace-step"${x===0?" open":""}>
        <summary><span class="mp-trace-no">${x+1}</span><span class="mp-trace-field">${a(f.field)}</span><span class="mp-trace-res">${a(c(f.result,44))}</span></summary>
        <div class="mp-trace-detail">
          <div class="mp-trace-rule"><b>规则</b>${a(f.rule)}</div>
          ${w.length?`<dl class="mp-trace-inputs">${w.map(C=>`<dt>${a(C.label)}</dt><dd>${a(C.value)}</dd>`).join("")}</dl>`:""}
          <div class="mp-trace-result"><b>结果</b>${a(f.result)}</div>
          ${f.source?`<div class="mp-trace-src"><b>出处</b>${a(f.source)}</div>`:""}
        </div>
      </details>`}).join("");return`<button type="button" class="mp-trace-card" data-trace-open aria-haspopup="dialog" aria-controls="mp-trace-layer">
        <span class="mp-trace-title">推导链</span><span class="mp-trace-flow">${a(i)}</span><span class="mp-trace-count">${e.length} 层 · 查看</span>
      </button>
      <div class="mp-trace-layer" id="mp-trace-layer" data-trace-layer aria-hidden="true">
        <div class="mp-trace-back" data-trace-close></div>
        <aside class="mp-trace-drawer" role="dialog" aria-modal="true" aria-labelledby="mp-trace-title">
          <div class="mp-trace-head">
            <div><b id="mp-trace-title">推导链 · ${a(p)}</b><span>${e.length} 层 · 每层给出规则、输入、结果与出处；只读，不重算</span></div>
            ${l?'<button type="button" class="mp-trace-copy" data-trace-copy aria-label="复制整条推导链的 Markdown">复制 Markdown</button>':""}
            <button type="button" class="mp-trace-close" data-trace-close aria-label="关闭推导链">✕</button>
          </div>
          <div class="mp-trace-body">${m}</div>
          ${l?`<textarea class="mp-trace-md" data-trace-md readonly hidden>${a(l)}</textarea>`:""}
        </aside>
      </div>`},s.almanacHTML=function(e){if(!e||!e.meta)return s.quickHTML(e);const t=e.ganzhi||{},r=e.dayGod||null,p=(L,M)=>(L||[]).map(N=>`<span class="mp-al-chip${M?` ${M}`:""}">${a(N)}</span>`).join(""),i=(L,M)=>M?`<div class="mp-al-cell"><em>${a(L)}</em><b>${a(M)}</b></div>`:"",l=e.xiu?`${e.xiu.name}宿（${e.xiu.luck}·${e.xiu.zheng}·${e.xiu.animal}）`:"",c=e.nayin&&e.nayin.day?e.nayin.day.name:"",m=e.chong?`${e.chong.text}${e.chong.sha?` ${e.chong.sha}`:""}`:"",f=new Date,x=`${f.getFullYear()}-${String(f.getMonth()+1).padStart(2,"0")}-${String(f.getDate()).padStart(2,"0")}`,w=e.meta.date===x?Ze[Math.floor((f.getHours()+1)%24/2)]:null,C=(e.hours||[]).map(L=>`<span class="mp-al-hour ${L.luck==="吉"?"good":"bad"}${L.zhi===w?" now":""}"${L.advice?` title="${a(L.advice)}"`:""}><i>${a(L.zhi)}</i><em>${a((L.ganZhi||"").slice(0,1))}</em><b>${a(L.shen||"")}</b><u>${a(L.luck||"")}</u></span>`).join(""),$=(e.hours||[]).filter(L=>L.advice).map(L=>`${a(L.zhi)}时·${a(L.advice)}`).join("　"),k=$?`<div class="mp-al-row mp-al-adv"><em>时辰倾向</em><span class="mp-al-adv-txt">${$}</span></div>`:"",Y=(e.hours||[]).filter(L=>L.luck==="吉"),S=Y.length?`<div class="mp-al-goodh">今日吉时 <b>${Y.map(L=>`${a(L.zhi)}时`).join("、")}</b><span>共 ${Y.length} 个${Y[0]&&Y[0].shen?` · 首推${a(Y[0].zhi)}时（${a(Y[0].shen)}）`:""}</span></div>`:"",U=e.positions||{},E=(L,M)=>M?`<span class="mp-al-chip">${a(L)}·${a(typeof M=="string"?M:M.dir||"")}</span>`:"",ae=e.lucky||{},G=r?`<span class="mp-al-badge ${r.luck==="吉"?"good":"bad"}">${a(r.name)}·${a(r.type)}·${a(r.luck)}</span>`:"";let te="";if(Array.isArray(e.monthGrid)&&e.monthGrid.length){const L=M=>{const N=M.holiday||null,b=M.weekday==="日"||M.weekday==="六",ye=["mp-al-mcell"];M.date===e.meta.date&&ye.push("today"),N?ye.push(N.status==="休"?"rest":"work"):b&&ye.push("weekend"),M.term&&ye.push("term");const we=[];M.term&&we.push(`<i class="term">${a(M.term.name)}</i>`),N&&we.push(`<i class="${N.status==="休"?"rest":"work"}">${N.status}·${a(N.label)}</i>`),M.festivals&&M.festivals.length&&we.push(`<i class="fest">${a(M.festivals.map(Me=>Me.name).join("、"))}</i>`);const $e=[`${M.date}　星期${M.weekday}`,`农历${M.lunarText}`,`建除 ${M.zhiXing}日${M.god&&M.god.name?` · 值神${M.god.name}（${M.god.luck}）`:""}`,N?N.status==="休"?`休：${N.label}（第${N.dayIndex}/${N.totalDays}天）`:`班：${N.label}调休`:"",M.festivals&&M.festivals.length?`习俗：${M.festivals.map(Me=>Me.custom).join("；")}`:"",M.term?`节气：${M.term.name}`:""].filter(Boolean).join(`
`),_e=M.date.slice(8),J=M.god&&M.god.luck?`<u class="god-dot ${M.god.luck==="吉"?"g":"b"}" title="值神 ${a(M.god.name)}·${a(M.god.type)}"></u>`:"";return`<div class="${ye.join(" ")}" title="${a($e)}" data-alm-date="${a(M.date)}" role="button" tabindex="0" aria-label="查看 ${a(M.date)} 黄历"><b>${J}${a(Number(_e))}</b><span>${a(M.lunarText.slice(2))}</span>${we.length?`<em>${we.join("")}</em>`:""}</div>`};te=`<div class="mp-al-month"><div class="mp-al-month-head">${a(e.meta.date.slice(0,7))}　月历</div><div class="mp-al-month-grid">${e.monthGrid.map(L).join("")}</div><div class="mp-al-month-legend"><i class="g"></i>黄道吉<i class="b"></i>黑道凶　·　点任意一天看当天</div></div>`}return`<section class="mp-al" aria-label="黄历">
      <div class="mp-al-h"><b>${a(e.meta.date||"")}</b><i>${a(e.meta.weekday||"")}　${a((e.lunar||{}).text||"")}</i></div>
      ${te}
      <div class="mp-al-gz">${a(t.year||"")}年　${a(t.month||"")}月　${a(t.day||"")}日　属${a(t.shengXiao||"")}　建除 ${a(e.zhiXing||"")}日　${G}</div>
      <div class="mp-al-yiji">
        <div class="mp-al-col"><em>宜</em><div class="mp-al-chips">${p(e.yi)}</div></div>
        <div class="mp-al-col"><em>忌</em><div class="mp-al-chips">${p(e.ji)}</div></div>
      </div>
      <div class="mp-al-grid">${i("二十八宿",l)}${i("日柱纳音",c)}${i("胎神",e.taiShen)}${i("冲煞",m)}</div>
      <div class="mp-al-row"><em>吉神方位</em><div class="mp-al-chips">${E("喜神",U.xiShen)}${E("财神",U.caiShen)}${E("福神",U.fuShen)}${E("阳贵",U.yangGui)}${E("阴贵",U.yinGui)}</div></div>
      <div class="mp-al-row"><em>时刻吉凶</em><div class="mp-al-hours">${C}</div></div>
      ${S}
      ${k}
      <div class="mp-al-row"><em>吉配生肖</em><div class="mp-al-chips">${ae.liuhe?`<span class="mp-al-chip">六合·${a(ae.liuhe)}</span>`:""}${p(ae.sanhe||[])}</div></div>
      ${e.dailyHexagram?`<div class="mp-al-hex">每日一卦：<b>${a(e.dailyHexagram.name)}</b>　${a(e.dailyHexagram.meaning||"")}</div>`:""}
      <div class="mp-al-note">${a(e.meta&&e.meta.scope||"")}</div>
    </section>`};const Ot=" liuyao tarot meihua daliuren qimen xiaoliuren ",jn=" almanac zeri convert star wuyunliuqi ",Vt={cast:"先看卦名或牌名——事情此刻的样子；再看动爻、正逆位，变化在那里。",person:"先找「你」那一格（日主、命宫或主质）；再看被强调的字或星。",day:"先看今天值什么，再看宜忌那几栏。"};s.plainHTML=function(e){if(!e||e.system==="taiyi"||e.system==="qian"||e.system==="guanyin")return"";const t=e.brief&&e.brief.lead||"";if(!t)return"";const r=" "+String(e.system||"")+" ",p=Ot.indexOf(r)>=0?Vt.cast:jn.indexOf(r)>=0?Vt.day:Vt.person;return'<div class="mp-pl"><p class="mp-pl-lead">'+a(t)+'</p><p class="mp-pl-how">'+a(p)+"</p></div>"},s.taiyiHTML=function(e){if(!e||!e.taiyi||!e.meta)return"";const t=e.taiyi,r=e.wenchang||{},p=e.shiji||{},i=e.jishen||{},l=e.suan||{},c=e.jiang||{},m=e.geju||{},x=[[9,"巽"],[2,"离"],[7,"坤"],[4,"震"],[5,"中"],[6,"兑"],[3,"艮"],[8,"坎"],[1,"乾"]].map(Z=>{const W=Z[0],y=Z[1],K=t.palace===W,he=r.num===W,R=p.palace===W,ue=(K?'<i class="mp-ty-mark">太乙</i>':"")+(R?'<i class="mp-ty-mark s">始击</i>':"")+(he?'<i class="mp-ty-mark w">文昌</i>':"");return`<div class="mp-ty-cell${K?" on":""}${y==="中"?" mid":""}"><b>${a(y)}</b><em>${W}</em>${ue}</div>`}).join(""),w=e.scope&&e.scope.notCovered||[],C=e.month||{},$=e.day||{},k=e.hour||{},Y=C.taiyi&&C.taiyi.palaceName||"",S=String(C.taiyi&&C.taiyi.unitInPalace||""),U=C.mu?C.mu.pos+"（"+C.mu.god+"）":"",E=C.jishen&&C.jishen.branch||"",ae=$.taiyi&&$.taiyi.palaceName||"",G=String($.taiyi&&$.taiyi.unitInPalace||""),te=$.mu?$.mu.pos+"（"+$.mu.god+"）":"",L=$.jishen&&$.jishen.branch||"",M=k.taiyi&&k.taiyi.palaceName||"",N=String(k.taiyi&&k.taiyi.unitInPalace||""),b=k.jishen&&k.jishen.branch||"",ye=e.jixiong||{},we=e.verdict||{},$e=we.grade||ye.grade||"xiong",_e=we.label||ye.label||"凶",J=e.shenjiang||{},Me=J.rows?`${J.stem}日、${J.day?"昼贵":"夜贵"}起${J.startBranch}${J.dir>0?"顺":"逆"}行；吉神下：${(J.goods||[]).join("、")||"无"}；凶神下：${(J.bads||[]).join("、")||"无"}`:"未排",q=ye.grade||"xiong",P=ye.label||"凶",j=e.gate&&e.gate.gate||"",ke={掩:"客方的目和太乙挤在同一格",击:"始击挨在太乙左右",格:"太乙和始击隔一格正面对上",对:"文昌从对面顶过来",提:"客大将和文昌挤在一格",迫:"有将贴得太近，就在太乙前后一格",囚:"有将被关在太乙那一格里",关:"主客两边的人撞在一处"},ge=(m.list||[]).map(Z=>{const W=String(Z).charAt(0);return ke[W]?W+"——"+ke[W]:String(Z)}),_=q==="xiong"?`太乙站在${t.palaceName}宫（${t.dir}），值${j}门，判凶：主客两边有几样撞到了一起。`:q==="daji"?`太乙站在${t.palaceName}宫（${t.dir}），值${j}门，判大吉：位置和数都顺，门也在吉道上。`:q==="buhe"?`太乙站在${t.palaceName}宫（${t.dir}），值${j}门，判不和：位置不冲突，但数上不合。`:`太乙站在${t.palaceName}宫（${t.dir}），值${j}门，判吉：位置不冲突。`;return`<section class="mp-ty" aria-label="太乙神数">
      <div class="mp-ty-h">
        <span class="mp-ty-y">${a(String(e.meta.year))} 年</span>
        <span class="mp-ty-j">${a(e.meta.dunText||"")}${a(String(e.meta.ju))}局</span>
        <span class="mp-ty-m">太乙临 ${a(t.palaceName||"")} 宫</span>
        <span class="mp-ty-m">${a(j)}</span>
      </div>
      <div class="mp-ty-g">${x}</div>
      <div class="mp-ty-plain">
        <p class="mp-ty-lead">${a(_)}</p>
        <p>先看太乙落在哪一格——那是「主」这一年的位置，整张盘围着它转。</p>
        <p>${a(j)}门一值三十年，管的是这三十年的大环境，不是今年单一年的事。</p>
        <p>判${a(P)}，是因为${a(ge.length?ge.join("；"):"八种位置关系一个都没犯")}。</p>
        <p class="mp-ty-close">这一层只摆位置和数，不回答事情成不成；想看每一步怎么来的，展开下面的细目。</p>
      </div>
      <details class="mp-ty-det">
        <summary>细目（想核对推导再展开）</summary>
        <div class="mp-ty-sec"><em>太乙</em>第 ${a(String(t.palace||""))} 宫（${a(t.dir||"")}），三年里的第 ${a(String(t.yearInPalace||""))} 年，${a(t.li||"")}</div>
        <div class="mp-ty-sec"><em>八门</em>${a(j)}　八门三十年一转，1954 年从休门起</div>
        <div class="mp-ty-sec"><em>文昌</em>${a(r.pos||"")}（${a(r.god||"")}，${a(r.palaceName||"")}宫）　十八年一周</div>
        <div class="mp-ty-sec"><em>定目</em>${a(e.dingmu&&e.dingmu.pos||"")}（${a(e.dingmu&&e.dingmu.god||"")}）　<em>三基</em>君${a(e.sanji&&e.sanji.jun||"")} 臣${a(e.sanji&&e.sanji.chen||"")} 民${a(e.sanji&&e.sanji.min||"")}</div>
        <div class="mp-ty-sec"><em>五福</em>${a(e.wufu&&e.wufu.palaceName||"")}宫　<em>大游</em>${a(e.dayou&&e.dayou.palaceName||"")}宫　<em>十精</em>天乙${a(e.shijing&&e.shijing.tianyi||"")} 地乙${a(e.shijing&&e.shijing.diyi||"")} 直符${a(e.shijing&&e.shijing.zhifu||"")}</div>
        <div class="mp-ty-sec"><em>数和</em>主算 ${a(e.heshu&&e.heshu.zhu&&e.heshu.zhu.text||"")}　客算 ${a(e.heshu&&e.heshu.ke&&e.heshu.ke.text||"")}</div>
        <div class="mp-ty-sec"><em>月计</em>太乙在 ${a(Y)} 宫（第 ${a(S)} 月）　天目 ${a(U)}　计神 ${a(E)}</div>
        <div class="mp-ty-sec"><em>日计</em>太乙在 ${a(ae)} 宫（第 ${a(G)} 日）　天目 ${a(te)}　计神 ${a(L)}</div>
        <div class="mp-ty-sec"><em>时计</em>太乙在 ${a(M)} 宫（第 ${a(N)} 时）　计神 ${a(b)}</div>
        <div class="mp-ty-sec"><em>吉凶</em><b class="mp-ty-jx ${a($e)}">${a(_e)}</b> ${a(e.jixiong&&e.jixiong.text||"")}</div>
        <div class="mp-ty-sec"><em>神将</em>${a(Me)}</div>
        <div class="mp-ty-sec"><em>计神</em>${a(i.branch||"")}（${a(i.god||"")}）　<em>始击</em>${a(p.pos||"")}（${a(p.god||"")}，${a(p.palaceName||"")}宫）</div>
        <div class="mp-ty-sec"><em>主算</em>${a(String(l.zhu||""))}　主大将${a(c.zhuDaName||"")}宫　主参将${a(c.zhuCanName||"")}宫</div>
        <div class="mp-ty-sec"><em>客算</em>${a(String(l.ke||""))}　客大将${a(c.keDaName||"")}宫　客参将${a(c.keCanName||"")}宫</div>
        <div class="mp-ty-sec"><em>格局</em>${m.list&&m.list.length?a(m.list.join("；")):"四将不相犯，没有掩、迫、囚、格、关"}</div>
        <div class="mp-ty-sec"><em>积年</em>${a(String(e.meta.jinian||""))}　残年 ${a(String(e.meta.rest360||""))}　${a(e.year?e.year.jiName:"")}${a(e.year?String(e.year.jiYear):"")}年　${a(e.year?e.year.yuanName:"")}第 ${a(e.year?String(e.year.yuanYear):"")} 年</div>
        <div class="mp-ty-note">算到太乙、八门、文昌、计神、始击、主客算与四将、五种格局；${a(w.join("、"))}未收录，盘上不显示。将落中五时只标数不加宫名。</div>
      </details>
    </section>`},s.wuyunliuqiHTML=function(e){if(!e||!e.zhongyun||!e.year)return"";const t=e.zhongyun,r=e.current||{},p=[];e.special&&e.special.taiYi&&p.push("太乙天符"),e.special&&e.special.tianFu&&!e.special.taiYi&&p.push("天符"),e.special&&e.special.suiHui&&!e.special.taiYi&&p.push("岁会"),e.special&&e.special.tongTianFu&&p.push("同天符"),e.special&&e.special.tongSuiHui&&p.push("同岁会");const i=(c,m)=>(c||[]).map(f=>{const x=m?f.qi:f.name,w=m?!!(r.keQi&&r.keQi.qi===f.qi):!!(r.keYun&&r.keYun.name===f.name),C=m?f.sitian?"司天":f.zaiquan?"在泉":"":f.taiShao||"";return`<div class="mp-wl-step${w?" on":""}"><span class="mp-wl-no">${f.no}</span><span>${a(x||"")}</span><span class="mp-wl-tg">${a(C)}</span><span class="mp-wl-tm">${a(f.startTime||"")}—${a(f.endTime||"")}</span></div>`}).join(""),l=p.map(c=>`<span class="mp-wl-tag on">${a(c)}</span>`).join("");return`<section class="mp-wl" aria-label="五运六气">
      <div class="mp-wl-h">
        <span class="mp-wl-y">${a(e.year.ganzhi)}</span>
        <span class="mp-wl-z">${a(t.name)}</span>
        <span class="mp-wl-m">${a(e.year.startTime||"")} — ${a(e.year.endTime||"")}</span>
      </div>
      ${l?`<div class="mp-wl-sec"><em>格局</em>${l}</div>`:""}
      <div class="mp-wl-sec"><em>司天在泉</em>${a(e.sitian.qi)}司天　${a(e.zaiquan.qi)}在泉</div>
      <div class="mp-wl-sec"><em>此刻</em>${a(r.text||"")}</div>
      <div class="mp-wl-sec"><em>客运五步</em></div>
      <div class="mp-wl-steps">${i(e.keYun,!1)}</div>
      <div class="mp-wl-sec"><em>客气六步</em></div>
      <div class="mp-wl-steps">${i(e.keQi,!0)}</div>
      <div class="mp-wl-note">${a(e.scope?e.scope.note:"")}</div>
    </section>`},s.constitutionHTML=function(e){if(!e)return"";if(e.paper&&Array.isArray(e.questions)){const i=e.questions.map(l=>`<li><span class="mp-cs-no">${l.no}</span><span class="mp-cs-t">${a(l.text)}</span><em>${a(l.name)}</em></li>`).join("");return`<section class="mp-cs-paper" aria-label="中医体质问卷">
        <div class="mp-cs-h"><span><b>中医体质问卷</b><i>${e.scaleCount} 种体质 × ${e.itemsPerScale} 题 · 1 没有 / 5 总是</i></span>
        <span class="mp-cs-count">填完分数再看结果</span></div>
        <ol>${i}</ol>
        <div class="mp-cs-note">${a(e.note||"")}</div>
      </section>`}const t=e.primary||{},r=(e.scales||[]).map(i=>{const l=Math.max(0,Math.min(100,i.converted||0)),c=i.level&&i.level!=="否";return`<div class="mp-cs-row${t.key===i.key?" main":""}">
        <span class="mp-cs-n">${a(i.name)}</span>
        <span class="mp-cs-track"><i class="${c?"on":""}" style="width:${l}%"></i><b class="mp-cs-tick" style="left:40%"></b></span>
        <span class="mp-cs-v">${l}</span>
        <span class="mp-cs-l">${a(i.level||"")}</span>
      </div>`}).join(""),p=(e.care||[]).map(i=>`<li>${a(i)}</li>`).join("");return`<section class="mp-cs" aria-label="中医体质结果">
      <div class="mp-cs-h">
        <span class="mp-cs-main">${a(t.name||"—")}</span>
        <span class="mp-cs-meta"><b>${a(t.oneLine||"")}</b><i>${e.secondary?`兼夹 ${a(e.secondary.name)}（${Math.round(e.secondary.converted)}）`:"无兼夹"}${e.flat?" · 区分度不足":""}</i></span>
        <span class="mp-cs-count">已答 ${e.meta?e.meta.answered:0}/${e.meta?e.meta.total:0} 题</span>
      </div>
      <div class="mp-cs-bars">${r}</div>
      <div class="mp-cs-sec"><em>这体质</em>${a(t.trait||"")}</div>
      <div class="mp-cs-sec"><em>倾向</em>${a(t.tendency||"")}</div>
      <div class="mp-cs-care"><b>调养方向</b><ul>${p}</ul></div>
      <div class="mp-cs-note">${a(e.note||"")}</div>
    </section>`},s.mbtiHTML=function(e){if(!e)return"";if(e.needAnswers&&Array.isArray(e.questions)){const i=e.questions.map(l=>`<li>${a(l.text)}</li>`).join("");return`<section class="mp-mb-paper" aria-label="十六型人格问卷">
        <div class="mp-mb-h">
          <span class="mp-mb-meta"><b>十六型人格问卷</b><i>${e.total} 题 · 每题 1 完全不像 / 5 很像我</i></span>
          <span class="mp-mb-count">填完分数再看结果</span>
        </div>
        <ol>${i}</ol>
        <div class="mp-mb-note">${a(e.note||"")}</div>
      </section>`}const t=(e.dims||[]).map(i=>{const l=Math.round((i.pct||0)*100),c=i.picked===i.left,m=Math.max(2,l),f=c?i.leftSay:i.rightSay;return`<div class="mp-mb-dim">
        <div class="mp-mb-dh"><b class="${c?"on":""}">${a(i.left)}</b><em>${a(i.name)}</em><b class="${c?"":"on"}">${a(i.right)}</b></div>
        <div class="mp-mb-bar ${c?"l":"r"}"><em style="width:${m}%"></em></div>
        <div class="mp-mb-df">取 ${a(i.picked)} · ${a(i.strength)} ${l}%</div>
        <div class="mp-mb-ds">${a(f)}</div>
      </div>`}).join(""),r=e.profile||{},p=(r.stack||[]).map((i,l)=>`<span class="${l===0?"lead":""}"><b>${a(i.code)}</b>${a(i.say)}</span>`).join("");return`<section class="mp-mb" aria-label="十六型人格结果">
      <div class="mp-mb-h">
        <span class="mp-mb-code">${a(e.type||"")}</span>
        <span class="mp-mb-meta"><b>${a(r.title||"")}</b><i>${a(r.keywords||"")}</i></span>
        <span class="mp-mb-count">已答 ${e.answered||0}/${e.total||0} 题</span>
      </div>
      <div class="mp-mb-body">
        <div class="mp-mb-dims">${t}</div>
        <div class="mp-mb-sec"><em>一句</em>${a(r.oneLine||"")}</div>
        <div class="mp-mb-two">
          <div><b>优势</b>${(r.strengths||[]).map(i=>a(i)).join("；")}</div>
          <div><b>留意</b>${(r.blindspots||[]).map(i=>a(i)).join("；")}</div>
        </div>
        ${p?`<div class="mp-mb-sec"><em>认知功能</em>主导 ${a((r.stack[0]||{}).code||"")} → 依次展开</div><div class="mp-mb-fn">${p}</div>`:""}
        <div class="mp-mb-sec"><em>工作</em>${a(r.work||"")}</div>
        <div class="mp-mb-sec"><em>关系</em>${a(r.love||"")}</div>
        <div class="mp-mb-sec"><em>学习</em>${a(r.study||"")}</div>
        <div class="mp-mb-sec"><em>课题</em>${a(r.growth||"")}</div>
      </div>
      <div class="mp-mb-note">${a(e.note||"")}</div>
    </section>`};const Xt=[["巽","离","坤"],["震","中","兑"],["艮","坎","乾"]],Wt={坎:"正北",艮:"东北",震:"正东",巽:"东南",离:"正南",坤:"西南",兑:"正西",乾:"西北",中:"中宫"},qn=["生气","延年","天医","伏位"],Fe=(e,t)=>`<span class="mp-fs-chip${t?" "+t:""}">${a(e)}</span>`,Ga=(e,t,r)=>`<div class="mp-fs-cell${e==="中"?" center":""}"><div class="mp-fs-top"><span class="mp-fs-gua">${a(e)}</span><span class="mp-fs-dir">${a(Wt[e]||"")}</span>${t||""}</div>`+(r||"")+"</div>",st=e=>e.length?`<dl class="mp-fs-facts">${e.map(([t,r])=>`<div class="mp-fs-row"><dt>${a(t)}</dt><dd>${a(r)}</dd></div>`).join("")}</dl>`:"",Ht=(e,t,r,p,i,l)=>`<section class="mp-quick mp-fs" aria-label="风水结果"><div class="mp-quick-h"><b>${a(e)}</b>${t?`<span class="mp-fs-sub">${a(t)}</span>`:""}</div>`+(r.length?`<div class="mp-fs-chips">${r.join("")}</div>`:"")+p+i+l.filter(Boolean).map(c=>`<div class="mp-fs-note">${a(c)}</div>`).join("")+"</section>",qt=(e,t)=>`<div class="mp-fs-grid" role="group" aria-label="${a(t)}">`+Xt.map(r=>r.map(p=>{const i=e.find(m=>m&&m.palace===p);if(!i)return Ga(p,"","");const l=qn.includes(i.star),c=`<span class="mp-fs-star"${i.role?` title="${a(i.role)}"`:""}>${a(i.star)}<em class="${l?"ok":"bad"}">${l?"吉":"凶"}</em></span>`;return Ga(p,c,"")}).join("")).join("")+"</div>";function Sn(e,t){const r=t.period,p={};for(const $ of e.palaces||[])p[$.palace]=$;const i=`<div class="mp-fs-key">每宫依次为 <b>运</b>／<b>山</b>／<b>向</b> 三星；底色高亮＝当运（${a(r)}运）</div><div class="mp-fs-grid" role="group" aria-label="玄空九宫（运/山/向）">`+Xt.map($=>$.map(k=>{const Y=p[k];if(!Y)return Ga(k,"","");const S=[["运",Y.yun],["山",Y.shan],["向",Y.xiang]].map(([U,E])=>`<span class="${E===r?"on":""}" title="${a(U)}星 ${a(E)}">${a(E)}</span>`).join("");return Ga(k,"",`<div class="mp-fs-nums">${S}</div>`)}).join("")).join("")+"</div>",l=e.wangShanWangXiang||{},c=t.jianXiang||{},m=e.timeFlying||null,f=[Fe(c.active?`兼${c.jian} ${c.offset}° · 替卦`:"正向 · 下卦",c.active?"ok":""),Fe(`山盘 ${t.shanCenter.star}${t.shanCenter.name} · ${t.shanCenter.fly}`),Fe(`向盘 ${t.xiangCenter.star}${t.xiangCenter.name} · ${t.xiangCenter.fly}`),Fe(l.byChart?"盘面：到山到向":"盘面：未到山到向",l.byChart?"ok":""),Fe(l.byTable===null?"表法：替卦不套":l.byTable?"表法：在列":"表法：未列",l.byTable?"ok":"")],x=($,k)=>`${k} ${$.star}${$.name}（${$.fly}，${$.basis}${$.mode==="替卦"?`；原运星 ${$.original}${$.replaced?"，已替":"，用替而未替"}`:""}）`,w=m?[["year","年"],["month","月"],["day","日"],["hour","时"]].filter(([$])=>m[$]).map(([$,k])=>`${k}${m[$].centerName}（${m[$].fly}）`).join("　"):"",C=st([...c.active?[["替卦",`${c.note}${l.byTable===null?" 正向旺山旺向表不适用于替卦。":""}`]]:[],["入中",`${x(t.shanCenter,"山盘")}；${x(t.xiangCenter,"向盘")}`],["当运",`山星${r}落 ${e.dangYun.shan.text}；向星${r}落 ${e.dangYun.xiang.text}`],["合十",`山星：${(e.heshi.shan||[]).join("、")||"无"}；向星：${(e.heshi.xiang||[]).join("、")||"无"}`],["表法",`${l.note||""}${(l.table||[]).length?` 本运所列：${l.table.join("、")}。`:" 本运表法无局。"}`],...w?[["年月日时",`${w}${m.meta&&m.meta.note?`　${m.meta.note}`:""}`]]:[]]);return Ht(c.active?"玄空替卦":"玄空下卦",`${t.periodLabel} · 坐${t.sitting} · 向${t.facing}`,f,i,C,[t.note,e.disclaimer])}function Rt(e,t){const r=e.mingGua||{},p=qt([...e.luckyDirections||[],...e.unluckyDirections||[]],"八宅八向（吉凶）"),i=[Fe(r.compatible||"—"),Fe(`${t.gender}命 · ${t.guaYear} 年立春界`)],l=[];if(e.yearlyFlying){const c=e.yearlyFlying;l.push(["年紫白",`${c.centerName}入中；${c.palaces.filter(m=>m.palace!=="中").map(m=>`${m.palace}${m.name}`).join("、")}`])}return Ht("八宅命卦",`${r.num}${r.gua}（${r.group}）· ${r.direction}`,i,p,st(l),[t.note,e.disclaimer])}function Mn(e,t){const r=e.layout||{},p=qt(e.houseStars||[],"宅卦八向（吉凶）"),i=[Fe(`${t.houseGua}宅 · ${t.houseGroup}`),Fe(`坐${t.sitting}`),Fe(`向${t.facing}`)],l=[["门",r.door],["灶",r.stove],["床",r.bed],["厕",r.toilet]];return e.mingMatch&&l.push(["命宅配",e.mingMatch.text]),Ht("门主灶",`${t.houseGua}宅 · 坐${t.sitting} · 向${t.facing}`,i,p,st(l),[t.birthNote,e.disclaimer])}s.fengshuiHTML=function(e){if(!e||e.system!=="fengshui")return s.quickHTML(e);const t=e.meta||{};return t.action==="xuankong"?Sn(e,t):t.action==="advise"?Mn(e,t):Rt(e,t)},s.perfHTML=function(e){if(!e)return"";const t=m=>typeof m=="number"&&isFinite(m)?`${Math.max(0,Math.round(m))}ms`:"",r=e.cached===!0?"（已缓存）":e.cached===!1?"（首次加载）":"",p=[];t(e.engineMs)&&p.push(`引擎 ${t(e.engineMs)}${r}`),t(e.computeMs)&&p.push(`排盘 ${t(e.computeMs)}`),t(e.renderMs)&&p.push(`渲染 ${t(e.renderMs)}`);const i=t(e.totalMs);if(!p.length&&!i)return"";const l=i?`首屏 ${i}`:"耗时";return`<div class="mp-perf" title="本机这一次的实测耗时，不含网络与服务端；换机器、首次加载与已缓存会不同">${p.length?`${l}｜${p.join(" · ")}`:l}</div>`},s.zeriHTML=function(e){if(!e||!e.compare||e.compare.mode!=="candidates"||!Array.isArray(e.days))return s.quickHTML(e);const t=e.meta||{},r=e.shenshaRef||{},p=e.compare.best?e.compare.best.date:"",i=Math.max.apply(null,e.days.map(x=>Number(x.score)||0).concat([1])),l=e.days.map(x=>{const w=x.date===p,C=x.excluded||x.verdict==="回避"?"bad":x.verdict==="推荐"?"good":"",$=x.grade||{},k=$.label?`<b>${a($.label)}</b><em>吉${a($.ji)} / 凶${a($.xiong)}　${a($.decision||"")}</em>`:"—",Y=(x.luckyHours||[]).length?`<em>${a(x.luckyHours.join("、"))}</em>`:"—",S=Math.max(0,(Number(x.score)||0)/i*100),U=S>0?`<span class="mp-zr-scorebar" aria-hidden="true"><i class="${C}" style="width:${S.toFixed(1)}%"></i></span>`:"";return`<tr class="mp-zr-row${w?" top":""}${x.excluded?" off":""}">
        <th scope="row"><b>${a(x.date)}</b>${w?'<i class="mp-zr-best">最优</i>':""}
          <em>${a(x.weekday)}　${a(x.lunar)}</em></th>
        <td><b>${a(x.dayGanZhi)}</b><em>${a(x.zhiXing)}日</em></td>
        <td class="mp-zr-scorecell"><span class="mp-zr-score">${a(x.score)}</span>${U}</td>
        <td class="mp-zr-grade">${k}</td>
        <td><span class="mp-zr-v ${C}">${a(x.verdict)}</span></td>
        <td class="mp-zr-why">${a(x.reasons.join("；")||"无特别加减分")}</td>
        <td class="mp-zr-lucky">${Y}</td>
      </tr>`}).join(""),c=(x,w)=>`<span><em>${a(x)}</em>${w.length?a(w.join("、")):"无"}</span>`,m=e.compare.best?`这一组最优：<b>${a(e.compare.best.date)}</b>（${a(e.compare.best.score)} 分 · ${a(e.compare.best.verdict)}）`+(e.compare.best.ties.length>1?`；同分 ${a(e.compare.best.ties.filter(x=>x!==e.compare.best.date).join("、"))}`:""):"这一组都因冲属相被排除，没有可用的日子",f=e.compare.best?`<button type="button" class="mp-zr-go" data-go-almanac data-go-almanac-date="${a(e.compare.best.date)}"
          title="切到黄历月视图，看该日全貌">看黄历月视图 <span class="mp-zr-go-d">${a(e.compare.best.date)}</span></button>`:"";return`<section class="mp-zr" aria-label="择日候选比较">
      <div class="mp-zr-h"><b>择日 · ${a(t.task||"")}</b>
        <span>候选 ${a(t.days)} 天${t.shengXiao?`　当事人属${a(t.shengXiao)}`:"（未给属相，未做冲煞排除）"}</span></div>
      <div class="mp-zr-lead">${m}</div>
      ${f}
      <table class="mp-zr-t"><thead><tr>
        <th scope="col">日期</th><th scope="col">日干支 / 建除</th><th scope="col">分</th><th scope="col">卷十等第</th><th scope="col">结论</th><th scope="col">理由</th><th scope="col">吉时</th>
      </tr></thead><tbody>${l}</tbody></table>
      <div class="mp-zr-lists">
        ${c("推荐",e.best)}${c("可用",e.usable)}${c("回避",e.avoid)}
      </div>
      <p class="mp-zr-note">${a(e.compare.note||"")}</p>
      ${r.text?`<p class="mp-zr-note">神煞依据：${a(r.text)}（${a(r.edition||"")}）；起法 ${a((r.volumes||[]).join("、"))}。未实现起法：${a((r.unsupported||[]).join("、"))}（不计分）。</p>`:""}
      ${r.juan10?`<p class="mp-zr-note">卷十依据：${a(r.juan10.text)}（${a(r.juan10.corpusLines||"")}）；${a(r.juan10.thresholdsNote||"")}${a(r.juan10.note||"")}</p>`:""}
      <p class="mp-zr-note">${a(t.scope||"")}</p>
      <p class="mp-zr-note">${a(e.disclaimer||"")}</p>
    </section>`},s.xiaoliurenHTML=function(e){if(!e||!(e.scenes||e.timingHint))return s.quickHTML(e);const t=(l,c)=>c?`<span class="mp-al-chip">${a(l)}：${a(c)}</span>`:"",r=(l,c)=>c?`<div class="mp-al-cell"><em>${a(l)}</em><b>${a(c)}</b></div>`:"",p=(e.scenes||[]).map(l=>`<p class="mp-xl-s"><em>${a(l.topic)}</em><b>${a(l.result)}</b>${l.text?`<span>${a(l.text)}</span>`:""}</p>`).join(""),i=e.timingHint?`<div class="mp-al-row"><em>起卦时机</em><b>${a(e.timingHint)}</b></div>`:"";return`<section class="mp-quick" aria-label="小六壬结果">
      <div class="mp-quick-h"><b>小六壬</b>${t("所问",e.question||"")}${t("得",e.result?`${e.result}·${e.luck||""}`:"")}</div>
      ${p||""}
      ${i}
      ${r("时辰",e.hourWeight?`${e.hourWeight.branch}时·${e.hourWeight.lean}`:"报数起课，时辰不参与")}
    </section>`},s.starHTML=function(e){if(!e||!Array.isArray(e.dims))return s.quickHTML(e);const t=i=>`<div class="mp-al-row"><em>${a(i.name)}</em><span class="mp-st-stars">${"★".repeat(i.stars)}${"☆".repeat(5-i.stars)}</span><b class="mp-st-dim">${a(i.text)}</b></div>`,r=(e.luckyHours||[]).length?`<div class="mp-al-row"><em>当日吉时</em><b>${a(e.luckyHours.join("、"))}</b></div>`:"",p=e.week?`<div class="mp-al-row"><em>本周运</em><b>${a(e.week.level)}</b><span>${a(e.week.text)}</span></div>`:"";return`<section class="mp-quick" aria-label="星座运势结果">
      <div class="mp-quick-h"><b>星座 · ${a(e.sign&&e.sign.name||"")}</b></div>
      ${e.dims.map(t).join("")}
      ${r}
      ${p}
    </section>`},s.convertHTML=function(e){if(!e||!e.festival)return s.quickHTML(e);const t=(i,l)=>l?`<div class="mp-al-cell"><em>${a(i)}</em><b>${a(l)}</b></div>`:"",r=(e.holidays||[]).map(i=>`<p class="mp-xl-s"><em>${a(i.name)}</em>${i.custom?`<span>习俗：${a(i.custom)}</span>`:""}</p>`).join(""),p=e.direction==="lunar2solar"?"农历→公历":"公历→农历";return`<section class="mp-quick" aria-label="公农历转换结果">
      <div class="mp-quick-h"><b>公农历转换</b><span class="mp-zr-go-d">${a(p)}</span></div>
      <div class="mp-al-row mp-al-cells">
        ${t("公历",e.solarText||"")}${t("农历",e.lunarText||e.lunarTextStr||"")}
      </div>
      <div class="mp-al-row"><em>今日为</em><b>${a(e.festival)}</b></div>
      ${r||""}
    </section>`},s.quickHTML=function(e){if(!e)return"";const r={almanac:"黄历",zeri:"择日",chenggu:"称骨",xiaoliuren:"小六壬",star:"星座",trend:"人生 K 线",fengshui:"风水",name:"起名",convert:"公农历转换",mbti:"十六型人格"}[e.system]||"速查",p=e.summary||"",i=p?`<pre class="mp-quick-pre">${a(p)}</pre>`:"";return`<section class="mp-quick" aria-label="${a(r)}结果">
      <div class="mp-quick-h"><b>${a(r)}</b></div>
      ${i}
    </section>`},s.summaryCardPNG=function(e,t,r){try{if(typeof document>"u"||!document.createElement)return"";const p=r||{},i=t,l=i&&i.outline||[],c=(i&&i.tables||[]).filter(u=>Array.isArray(u.rows)&&u.rows.length),m=String(e&&e.system||""),f={bazi:"八字",ziwei:"紫微斗数",liuyao:"六爻",meihua:"梅花易数",qimen:"奇门遁甲",daliuren:"大六壬",hepan:"合盘",tarot:"塔罗",almanac:"黄历",zeri:"择日",chenggu:"称骨",xiaoliuren:"小六壬",qian:"福签",guanyin:"观音灵签",star:"星座",trend:"人生K线",fengshui:"风水",name:"起名",taiyi:"太乙",wuyunliuqi:"五运六气",convert:"公农历换算",mbti:"十六型人格",constitution:"中医体质"},x=String(i&&i.systemLabel||""),w=/^[\x20-\x7e]+$/.test(x)?f[m]||x:x||f[m]||m||"命理报告",C=900,$=44,k=C-$*2,Y=24,S="rgb(27,27,27)",U="rgb(63,58,51)",E="rgb(31,111,63)",ae="rgb(111,106,96)",G="rgb(138,131,120)",te="rgb(229,225,216)",L="rgb(238,235,228)",M=(u,H)=>`${H?"600 ":""}${u}px "PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif`,N=document.createElement("canvas");N.width=C,N.height=4200;const b=N.getContext?N.getContext("2d"):null;if(!b)return"";const ye="，。、；：？！）〕】》」』”’…·%,.;:?!)]}",we="（〔【《「『“‘([{",$e=(u,H)=>{const ne=String(u),Q=[];let ve="";const xe=oe=>b.measureText(oe).width<=H;for(let oe=0;oe<ne.length;oe+=1){const Le=ne[oe];if(ve&&!xe(ve+Le)){if(ye.includes(Le)&&ve.length>1){const Ce=ve.slice(-1);Q.push(ve.slice(0,-1)),ve=Ce+Le;continue}if(we.includes(ve.slice(-1))&&ve.length>1){const Ce=ve.slice(-1);Q.push(ve.slice(0,-1)),ve=Ce+Le;continue}const Pe=Math.max(ve.lastIndexOf("　"),ve.lastIndexOf(" "));Pe>ve.length*.5?(Q.push(ve.slice(0,Pe)),ve=ve.slice(Pe+1)+Le):(Q.push(ve),ve=Le);continue}ve+=Le}ve&&Q.push(ve);for(let oe=1;oe<Q.length;oe+=1){if(Q[oe].length>2||Q[oe-1].length<2)continue;const Le=Q[oe-1].slice(-1)+Q[oe];xe(Le)&&(Q[oe-1]=Q[oe-1].slice(0,-1),Q[oe]=Le)}return Q.length?Q:[""]},_e=(u,H)=>{let ne=String(u).replace(/…+$/,"");if(b.measureText(ne+"…").width<=H)return ne+"…";for(;ne.length>1&&b.measureText(ne+"…").width>H;)ne=ne.slice(0,-1);return ne.replace(/[，、；：,;:\s]+$/,"")+"…"},J=(u,H,ne)=>{const Q=$e(u,H),ve=Q.slice(0,ne);return Q.length>ne&&(ve[ne-1]=_e(ve[ne-1],H)),ve},Me=i&&i.envelope||null,q=Me&&Me.verdict||null,P=e&&e.slip||null,j=String(q&&q.headline||e&&e.brief&&e.brief.headline||e&&e.factHead&&e.factHead.headline||e&&e.brief&&e.brief.lead||(P&&P.no?`第 ${P.no} 签「${P.title||""}」${P.level?"（"+P.level+"）":""}`:"")).trim(),ke=String(e&&e.brief&&e.brief.lead||q&&q.condition||e&&e.factHead&&e.factHead.note||"").trim(),ge=u=>String(u).replace(/[^\u4e00-\u9fa5A-Za-z0-9]/g,""),_=ge(j),Z=u=>{const H=ge(u);return H.length>=6&&_.length>=6&&(_.includes(H)||H.includes(_))},W=ke&&Z(ke)||m==="tarot"&&e&&Array.isArray(e.cards)?"":ke;b.fillStyle=S,b.font=M(26,!0);let y=54;b.fillText(`${w} · 盘面`,$,y);const K=[],he=e&&e.solarTime||null,R=u=>String(u).padStart(2,"0"),ue=e&&e.input||{},Be=e&&e.meta||{},Xe=u=>u&&u.year?`${u.year}-${R(u.month)}-${R(u.day)}`:"",ga=u=>u&&u.year?`${Xe(u)}${u.hour===void 0?"":" "+R(u.hour)+":"+R(u.minute||0)}`:"",ba=ue.datetime?String(ue.datetime).replace("T"," "):typeof ue.solar=="string"?`${ue.solar}${ue.hour===void 0?"":" "+R(ue.hour)+":"+R(ue.minute||0)}`:ga(ue.civil||(ue.solar&&typeof ue.solar=="object"?ue.solar:null))||ga(ue),Ee=he&&he.civilText||ba||p.time||Be.datetime||Be.date||Be.solarDate||Be.startDate||Be.birth||e&&e.castAt;Ee&&K.push(String(Ee).replace("T"," ")),he&&he.trueSolarText&&he.civilText&&he.trueSolarText!==he.civilText&&K.push(`真太阳 ${String(he.trueSolarText).slice(11)}`),(he&&/减 1 小时/.test(String(he.note||""))||ue.dst&&ue.dst.applied)&&K.push("夏令时已校正"),ue.gender&&K.push(ue.gender==="male"?"男":"女"),ue.address&&K.push(String(ue.address)),K.length?(b.fillStyle=ae,b.font=M(13),b.fillText(J(K.join("　"),k,1)[0],$,y+24),y+=62):y+=34;const We=u=>{b.fillStyle=E,b.font=M(16,!0),b.fillText(u,$,y),y+=26};if(j){b.fillStyle=E,b.font=M(15,!0),b.fillText("结论",$,y),y+=26,b.fillStyle=S,b.font=M(22,!0);const u=J(j,k,3);if(u.forEach((H,ne)=>b.fillText(H,$,y+ne*32)),y+=u.length*32,W){b.font=M(14);const H=J(W,k,2);b.fillStyle=ae,b.font=M(14),H.forEach((ne,Q)=>b.fillText(ne,$,y+4+Q*24)),y+=4+H.length*24}y+=20}const ha=()=>{We("四柱");const u=["year","month","day","hour"],H=["年柱","月柱","日柱","时柱"],ne=k/4,Q=y+6;b.font=M(13),H.forEach((Ce,Oe)=>{b.fillStyle=G,b.fillText(Ce,$+Oe*ne+14,y-4)}),u.forEach((Ce,Oe)=>{const oa=e.pillars[Ce];if(!oa)return;const Qe=$+Oe*ne;b.strokeStyle=te,b.lineWidth=1,b.strokeRect(Qe+2,Q,ne-8,150),b.fillStyle=S,b.font=M(30,!0),b.fillText(oa.stem,Qe+16,Q+42),b.fillText(oa.branch,Qe+16,Q+80),b.fillStyle=G,b.font=M(12.5),b.fillText(oa.stemTenGod||"",Qe+68,Q+40),b.fillStyle=U,b.font=M(12.5),b.fillText("藏 "+(oa.hidden||[]).map(He=>He.stem).join("·"),Qe+16,Q+108),b.fillStyle=G,b.font=M(11.5),b.fillText(oa.nayin||"",Qe+16,Q+132)}),y=Q+150+22;const ve=e&&e.wuxing||{},xe=["木","火","土","金","水"],oe=xe.map(Ce=>Number(ve[Ce])||0),Le=oe.reduce((Ce,Oe)=>Ce+Oe,0);if(Le>0){We("五行占比");const Ce=Math.max.apply(null,oe)||1,Oe=oe.map(Qe=>Math.round(Qe/Le*100)),oa=100-Oe.reduce((Qe,He)=>Qe+He,0);oa&&(Oe[oe.indexOf(Ce)]+=oa),xe.forEach((Qe,He)=>{const Ka=oe[He],_i=Oe[He],qa=y+He*24;b.fillStyle=U,b.font=M(13),b.fillText(Qe,$,qa+10),b.fillStyle=L,b.fillRect($+24,qa,600,11),Ka>0&&(b.fillStyle=E,b.fillRect($+24,qa,Math.max(2,600*(Ka/Ce)),11)),b.fillStyle=ae,b.font=M(12),b.fillText(`${_i}%`,$+636,qa+10)}),y+=xe.length*24+12}const Pe=e.dayun&&e.dayun.list||[];if(Pe.length){const Ce=e.dayun.startAge&&e.dayun.startAge.years||0;We(`大运 · 起运 ${Ce} 岁`);const Oe=Pe.slice(0,8),oa=k/Oe.length;Oe.forEach((Qe,He)=>{const Ka=$+He*oa;b.fillStyle=S,b.font=M(16,!0),b.fillText(Qe.ganzhi,Ka,y+14),b.fillStyle=ae,b.font=M(11.5),b.fillText(`${Qe.startAge} 岁`,Ka,y+34)}),y+=64}},Je=()=>{We("十二宫");const u=4,H=8,ne=(k-H*(u-1))/u,Q=100;e.palaces.forEach((xe,oe)=>{const Le=$+oe%u*(ne+H),Pe=y+Math.floor(oe/u)*(Q+H);b.strokeStyle=te,b.lineWidth=1,b.strokeRect(Le,Pe,ne,Q),b.fillStyle=S,b.font=M(13.5,!0),b.fillText(String(xe.palace||""),Le+8,Pe+18),b.fillStyle=G,b.font=M(11.5);const Ce=`${xe.branch||""}${xe.isBody?" · 身":""}`;b.fillText(Ce,Le+ne-8-b.measureText(Ce).width,Pe+18);const Oe=(xe.stars||[]).filter(He=>He.type==="主星"),oa=(xe.stars||[]).filter(He=>He.type!=="主星");b.fillStyle=U,b.font=M(12.5);const Qe=Oe.length?Oe.map(He=>`${He.name}${He.brightness?" "+He.brightness:""}${He.mutagen?"·"+He.mutagen:""}`).join("　"):"（无主星）";$e(Qe,ne-16).slice(0,2).forEach((He,Ka)=>b.fillText(He,Le+8,Pe+38+Ka*17)),oa.length&&(b.fillStyle=ae,b.font=M(11),b.fillText(J(oa.map(He=>He.name).join("·"),ne-16,1)[0],Le+8,Pe+76)),xe.daxian&&(b.fillStyle=G,b.font=M(10.5),b.fillText(`${xe.daxian.start}–${xe.daxian.end}`,Le+8,Pe+92))});const ve=Math.ceil(e.palaces.length/u);y+=ve*Q+(ve-1)*H+34},_a=m==="bazi"&&e&&e.pillars||m==="ziwei"&&e&&Array.isArray(e.palaces)&&e.palaces.length||m==="liuyao"&&e&&e.ben||m==="tarot"&&e&&Array.isArray(e.cards)&&e.cards.length,va=(u,H=k)=>J(u,H,1)[0],ja=()=>{const u=(e.cards||[]).filter(Boolean);u.length&&(We("牌阵"),u.forEach(H=>{b.fillStyle=S,b.font=M(15,!0),b.fillText(va(`${H.position}　${H.name}`,k-120),$,y),b.fillStyle=E,b.font=M(13,!0),b.fillText(H.orientation||"",C-$-44,y),y+=21;const ne=[H.astro||H.role,(H.keywords||[]).join("、")].filter(Boolean).join("　");ne&&(b.fillStyle=G,b.font=M(11.5),b.fillText(va(ne),$,y),y+=17),H.image&&(b.font=M(11),b.fillText(va(`牌面：${H.image}`),$,y),y+=17),y+=8}),y+=6)},Pa=()=>{const u=[e.ben,e.bian].filter(Q=>Q&&Array.isArray(Q.lines)&&Q.lines.length);if(!u.length)return;We("卦象");const H=Math.round((k-40)/2),ne=27;u.forEach((Q,ve)=>{const xe=$+ve*(H+40);b.fillStyle=E,b.font=M(14,!0),b.fillText(`${ve?"变卦":"本卦"} ${Q.name||""}`,xe,y),b.fillStyle=G,b.font=M(11),b.fillText(`${Q.palace||""}${Q.palaceElement?"·"+Q.palaceElement:""}`,xe+118,y),Q.lines.slice().reverse().forEach((oe,Le)=>{const Pe=y+24+Le*ne;b.fillStyle=oe.moving?S:U,oe.yinYang==="阴"?(b.fillRect(xe,Pe,25,6),b.fillRect(xe+37,Pe,25,6)):b.fillRect(xe,Pe,62,6),oe.moving&&(b.strokeStyle=E,b.beginPath(),b.arc(xe+72,Pe+3,4,0,6.29),b.stroke());const Ce=oe.position===Q.shi?"世":oe.position===Q.ying?"应":"";Ce&&(b.fillStyle=G,b.font=M(10.5),b.fillText(Ce,xe+84,Pe+7)),b.fillStyle=U,b.font=M(11.5),b.fillText(va(`${oe.ganzhi||""}${oe.element||""}　${oe.liuqin||""}${oe.liushen?"/"+oe.liushen:""}`,H-90),xe+100,Pe+7)})}),y+=24+6*ne+14};m==="bazi"&&e&&e.pillars?ha():m==="ziwei"&&e&&Array.isArray(e.palaces)&&e.palaces.length?Je():m==="liuyao"&&e&&e.ben?Pa():m==="tarot"&&e&&Array.isArray(e.cards)&&ja();const na=l.map(u=>({label:String(u.label||""),text:String(u.text||"")})).filter(u=>u.text.trim()),Ke=(na.length?[]:String(e&&e.summary||"").split(`
`).map(u=>u.trim().replace(/^【[^】]*】\s*/,"").replace(/^\d{4}-\d{2}-\d{2}\s*/,"")).filter(u=>u&&!/^(口径|※|⚠|注：|神煞依据|卷十依据|比较口径|起法)/.test(u))).filter(u=>!Z(u));if(na.length)We("摘要"),na.slice(0,5).forEach(u=>{b.fillStyle=G,b.font=M(13.5,!0),b.fillText(u.label,$,y),b.fillStyle=U,b.font=M(15);const H=J(u.text,k-78,3);H.forEach((ne,Q)=>b.fillText(ne,$+78,y+Q*Y)),y+=H.length*Y+10}),na.length>5&&(b.fillStyle=G,b.font=M(12),b.fillText(`另有 ${na.length-5} 条摘要，见 PDF`,$,y+4),y+=22),y+=8;else if(Ke.length){We("盘面要点");const u=18,H=[];let ne=0;const Q=m==="liuyao"&&e&&e.ben?Ke.filter(xe=>!/^(上爻|五爻|四爻|三爻|二爻|初爻)/.test(xe)&&!/^(本卦|变卦)/.test(xe)&&!/宫·[金木水火土]）$/.test(xe)):m==="tarot"&&e&&Array.isArray(e.cards)?Ke.filter(xe=>!/^(过去|现在|未来)[：、（]/.test(xe)&&!/^牌面：/.test(xe)&&!/^你问的是/.test(xe)&&!/抽牌于/.test(xe)&&!(e.question&&ge(xe)===ge(e.question))):Ke;for(const xe of Q){if(ne>=u)break;b.font=M(14.5);const oe=J(xe,k,Math.min(2,u-ne));H.push(oe),ne+=oe.length}if(ne>=u&&Q.length>H.length){const xe=H[H.length-1];xe[xe.length-1]=_e(xe[xe.length-1],k)}b.fillStyle=U,b.font=M(14.5);let ve=y+10;H.forEach(xe=>{xe.forEach(oe=>{b.fillText(oe,$,ve),ve+=22}),ve+=6}),y=ve+6}const da=_a?null:c[0]||null;if(da){const u=da.rows.slice(0,8);b.fillStyle=E,b.font=M(16,!0),b.fillText(da.title,$,y),y+=24,b.fillStyle=G,b.font=M(13),b.fillText(J(da.columns.join(" · "),k,1)[0],$,y),y+=10,b.strokeStyle=te,b.beginPath(),b.moveTo($,y),b.lineTo(C-$,y),b.stroke(),y+=22,b.fillStyle=U,b.font=M(14),u.forEach(H=>{b.fillText(J(H.filter(Boolean).join(" · "),k,1)[0],$,y),y+=32}),da.rows.length>u.length&&(b.fillStyle=G,b.font=M(12),b.fillText(`另有 ${da.rows.length-u.length} 行也在这张表里，见 PDF`,$,y-14),y+=12)}const v=Math.min(Math.round(y+78),N.height),I=document.createElement("canvas");I.width=C,I.height=v;const fe=I.getContext?I.getContext("2d"):null;return fe?(fe.fillStyle="rgb(255,255,255)",fe.fillRect(0,0,C,v),fe.drawImage&&fe.drawImage(N,0,0,C,v,0,0,C,v),fe.fillStyle=E,fe.fillRect(0,0,C,8),fe.strokeStyle=te,fe.lineWidth=1,fe.beginPath(),fe.moveTo($,v-56),fe.lineTo(C-$,v-56),fe.stroke(),fe.fillStyle=G,fe.font=M(12),fe.fillText("内容用于传统文化学习与自我探索，不构成医疗、投资、法律或人事决策依据。",$,v-34),fe.fillText("dsh-metaphysics · 本机计算，未上传任何数据 · 完整解读见 PDF",$,v-16),I.toDataURL?I.toDataURL("image/png"):""):""}catch(p){return s.summaryCardPNG.lastError=p&&p.message||String(p),typeof console<"u"&&console.warn&&console.warn("[metaphysics] 盘面图生成失败："+s.summaryCardPNG.lastError),""}};const ma=e=>{const t=/^data:([^;,]*)(;base64)?,([\s\S]*)$/i.exec(String(e||""));if(!t)return null;const r=t[1]||"application/octet-stream";try{const p=t[2]?atob(t[3]):decodeURIComponent(t[3]),i=new Uint8Array(p.length);for(let l=0;l<p.length;l+=1)i[l]=p.charCodeAt(l)&255;return new Blob([i],{type:r})}catch{return null}};s.longImagePNG=async function(e,t){s.longImagePNG.lastError="";const r=p=>(s.longImagePNG.lastError=p&&p.message||String(p||"未知错误"),"");try{if(!e||!e.cloneNode)return r("没有可导出的结果节点");const p=t||{},i=e.getBoundingClientRect?Math.ceil(e.getBoundingClientRect().width):0,l=Math.max(360,Math.min(1400,p.width||i||900)),c=e.cloneNode(!0);c.querySelectorAll(".mp-bar,.mp-askbox,.mp-bridge,.mp-nudge,.exp,.nudge,.no-print,.mp-foldbar,.mp-crash").forEach(E=>E.remove());const m=(()=>{const E=getComputedStyle(document.body).backgroundColor;return E&&E!=="transparent"&&E!=="rgba(0, 0, 0, 0)"?E:getComputedStyle(document.documentElement).getPropertyValue("--bg").trim()||"Canvas"})(),f=document.createElement("div");f.className=document.body.className,f.style.cssText=`position:fixed;left:-100000px;top:0;width:${l}px;background:${m};pointer-events:none;z-index:-1;`,f.appendChild(c),document.body.appendChild(f);const x=Math.max(80,Math.ceil(f.scrollHeight)+2);if(x>32e3)return f.remove(),r(`结果展开后约 ${x}px，超过单张图片上限；先收起几段再导出，或改用「存 PDF」`);const w=c.outerHTML.replace(/<(area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)([^>]*)>/gi,(E,ae,G)=>`<${ae}${G.replace(/\s*\/$/,"")}/>`);f.remove();const C=[...document.querySelectorAll("style")].map(E=>E.textContent||"").join(`
`)+`
*{animation:none!important;transition:none!important;scroll-behavior:auto!important}`;let $="";const k=getComputedStyle(document.documentElement);for(const E of k)E&&E.startsWith("--")&&($+=`${E}:${k.getPropertyValue(E)};`);const Y=a(`${document.documentElement.className||""} ${document.body.className||""}`.trim()),S=`<svg xmlns="http://www.w3.org/2000/svg" width="${l}" height="${x}"><style>${C}</style><foreignObject width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml" class="${Y}" style="width:${l}px;background:${m};${$}">${w}</div></foreignObject></svg>`;return await new Promise((E,ae)=>{const G=new Image;G.onload=()=>{try{const te=Math.max(1,Math.min(p.scale||2,32e3/x,8e3/l)),L=document.createElement("canvas");L.width=Math.round(l*te),L.height=Math.round(x*te);const M=L.getContext("2d");M.fillStyle=m,M.fillRect(0,0,L.width,L.height),M.drawImage(G,0,0,L.width,L.height);const b=L.width*L.height>8e6?L.toDataURL("image/jpeg",.92):L.toDataURL("image/png");!b||b==="data:,"||b.length<100?ae(new Error(`结果太长（约 ${x}px），超出单张图片上限；可改用「存 PDF」`)):E(b)}catch(te){ae(te)}},G.onerror=()=>ae(new Error("结果图渲染失败（SVG 未载入）")),G.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(S)})}catch(p){return r(p)}},s.saveDataURL=async function(e,t){const r={ok:!1,how:"",reason:""};if(!e)return r.reason="没有可保存的内容",r;const p=t||"download.png";let i=ma(e);if(!i)try{i=await(await fetch(e)).blob()}catch{i=null}let l="";try{i&&typeof URL.createObjectURL=="function"&&(l=URL.createObjectURL(i))}catch{l=""}const c=l||e,m=i&&i.type||"image/png",f=typeof window<"u"&&window.dshDesktop&&window.dshDesktop.fileActions||null;if(f&&typeof f.save=="function")try{const w=await f.save({url:c,name:p,mediaType:m,mode:"saveAs"});if(w&&w.status==="saved")return r.ok=!0,r.how="desktop",r.path=w.path||"",r;if(w&&w.status==="cancelled")return r.how="cancel",r.reason="已取消",r;if(w&&w.status==="requested")return r.ok=!0,r.how="download",r.reason="已交给浏览器下载",r;r.reason=w&&(w.reason||w.message)||"桌面宿主未完成保存"}catch(w){r.reason=w&&w.message||String(w)}if(!(!!f||typeof navigator<"u"&&/Electron/i.test(navigator.userAgent||""))&&i&&typeof window<"u"&&typeof window.showSaveFilePicker=="function")try{const w=(p.split(".").pop()||"png").toLowerCase(),$=await(await window.showSaveFilePicker({suggestedName:p,types:[{description:w.toUpperCase()+" 文件",accept:{[m]:["."+w]}}]})).createWritable();return await $.write(i),await $.close(),r.ok=!0,r.how="picker",r}catch(w){if(w&&w.name==="AbortError")return r.reason="已取消",r.how="cancel",r;r.reason=w&&w.message||String(w),w&&w.name==="SecurityError"&&(r.reason="宿主不允许另存为")}try{const w=document.createElement("a");return w.href=c,w.download=p,w.rel="noopener",document.body.appendChild(w),w.click(),w.remove(),l&&setTimeout(()=>{try{URL.revokeObjectURL(l)}catch{}},3e4),r.ok=!0,r.how="download",r}catch(w){r.reason="浏览器下载不可用："+(w&&w.message||String(w))}try{const w=window.open("","_blank");if(w&&w.document){w.document.title=p;const C=w.document.createElement("p");C.textContent="右键图片 →「图片另存为」即可保存："+p,C.style.cssText="font:14px/1.7 system-ui,sans-serif;margin:12px";const $=w.document.createElement("img");return $.src=e,$.alt=p,$.style.cssText="max-width:100%;display:block;margin:0 12px 12px",w.document.body.style.margin="0",w.document.body.appendChild(C),w.document.body.appendChild($),r.how="window",r.reason=r.reason||"宿主未提供下载通道",r}}catch{}if(l)try{URL.revokeObjectURL(l)}catch{}return r.reason=r.reason||"宿主拦住了一切保存方式，可以改用「存 PDF」",r},s.compareHTML=function(e){return s._cmpBase=e||null,!e||e.system!=="bazi"?"":`<section class="mp-cmp" aria-label="双盘对比">
    <div class="mp-cmp-hd"><b>双盘对比</b><span>填另一人的生辰，并排看两个八字的差异与互补</span><i>机械口径 · 不下合婚断语</i></div>
    <div class="mp-cmp-form">
      <label>对方生辰 <input type="text" inputmode="numeric" data-cmp-date placeholder="1995-01-01" maxlength="10" autocomplete="off" aria-label="对方出生日期"></label>
      <label>时刻 <input type="text" inputmode="numeric" data-cmp-time placeholder="09:30" maxlength="5" autocomplete="off" aria-label="对方出生时刻"></label>
      <label>性别 <select data-cmp-gender aria-label="对方性别"><option value="male">男</option><option value="female">女</option></select></label>
      <button type="button" class="mp-cmp-go" data-cmp-go>对比</button>
      <span class="mp-cmp-msg" role="status" aria-live="polite"></span>
    </div>
    <div class="mp-cmp-out" data-cmp-out></div>
  </section>`};const Jt={木:"wood",火:"fire",土:"earth",金:"metal",水:"water"},Za=["木","火","土","金","水"],Ya={木:"火",火:"土",土:"金",金:"水",水:"木"},xa={木:"土",土:"水",水:"火",火:"金",金:"木"};function Nn(e,t){return!e||!t?"":e===t?"同属"+e:Ya[e]===t?`${e}生${t}`:Ya[t]===e?`${t}生${e}`:xa[e]===t?`${e}克${t}`:xa[t]===e?`${t}克${e}`:""}s.compareBodyHTML=function(e,t){if(!e||!t||!e.pillars||!t.pillars)return"";const r=Jt,p=u=>["year","month","day","hour"].map(H=>u.pillars[H]?`${u.pillars[H].stem}${u.pillars[H].branch}`:"—").join("　"),i=u=>u.frame&&u.frame.yongshen||{},l=(u,H,ne,Q)=>{const ve=u.dayMaster||{},xe=i(u),oe=xe.favor||[],Le=xe.avoid||[],Pe=(Array.isArray(xe.neutral)?xe.neutral:[]).map(Oe=>typeof Oe=="string"?Oe:Oe&&Oe.element||"").filter(Boolean),Ce=u.input&&u.input.gender==="male"?"乾造":"坤造";return`<div class="cmp-p ${ne}">
      <div class="cmp-p-h"><span class="cmp-badge">${H}</span><b>${a(Q)}</b><em>${a(Ce)}</em></div>
      <div class="cmp-pz">${a(p(u))}</div>
      <div class="cmp-pm"><b class="wx-${r[ve.element]||"earth"}">${a((ve.stem||"")+(ve.element||""))}</b><span>日主</span><i>${a(u.strength&&u.strength.level||"")}</i></div>
      <div class="cmp-ys">
        ${oe.length?`<span class="fav">喜 ${a(oe.join(" "))}</span>`:""}
        ${Le.length?`<span class="avo">忌 ${a(Le.join(" "))}</span>`:""}
        ${Pe.length?`<span class="neu">中 ${a(Pe.join(" "))}</span>`:""}
      </div>
    </div>`},c=Za.map(u=>Number(e.wuxing[u])||0),m=Za.map(u=>Number(t.wuxing[u])||0),f=c.reduce((u,H)=>u+H,0)||1,x=m.reduce((u,H)=>u+H,0)||1,w=c.map(u=>u/f),C=m.map(u=>u/x),$=Math.max(...w,...C)||1,k=Za.map((u,H)=>`<div class="cmp-wx-row">
      <b class="wx-${r[u]}">${u}</b>
      <div class="cmp-wx-bars">
        <div class="cmp-wx-bar a"><i style="width:${(w[H]/$*100).toFixed(1)}%;background:var(--wx-${r[u]})"></i></div>
        <div class="cmp-wx-bar b"><i style="width:${(C[H]/$*100).toFixed(1)}%;background:var(--wx-${r[u]})"></i></div>
      </div>
      <span class="cmp-wx-num"><em class="a">${Math.round(w[H]*100)}%</em><em class="b">${Math.round(C[H]*100)}%</em></span>
    </div>`).join(""),Y=w.reduce((u,H,ne)=>u+H*C[ne],0),S=Math.sqrt(w.reduce((u,H)=>u+H*H,0))||1,U=Math.sqrt(C.reduce((u,H)=>u+H*H,0))||1,E=Math.round(Y/(S*U)*100),ae=E>=92?"结构非常接近":E>=78?"结构相近":E>=60?"各有侧重":"分布差异明显",G=e.dayMaster&&e.dayMaster.element||"",te=t.dayMaster&&t.dayMaster.element||"",L=Nn(G,te),M=u=>Za[u.indexOf(Math.max(...u))],N=M(c),b=M(m),ye=i(e).favor||[],we=i(t).favor||[],$e=i(e).avoid||[],_e=i(t).avoid||[],J=ye.filter(u=>u===b),Me=we.filter(u=>u===N),q=$e.filter(u=>u===b),P=_e.filter(u=>u===N),j=[];if(j.push(`<div class="cmp-note"><b>日主</b><span>甲 ${a(G)} · 乙 ${a(te)}${L?`，${a(L)}`:""}；${e.strength&&t.strength?`强弱为 甲${a(e.strength.level)} / 乙${a(t.strength.level)}`:""}</span></div>`),j.push(`<div class="cmp-note"><b>五行</b><span>分布相似度 ${E}%（${ae}）；最旺的一行 甲为${a(N)}、乙为${a(b)}</span></div>`),J.length||Me.length){const u=[];J.length&&u.push(`甲喜${a(J.join(" "))}，恰是乙最旺的一行`),Me.length&&u.push(`乙喜${a(Me.join(" "))}，恰是甲最旺的一行`),j.push(`<div class="cmp-note g"><b>互补</b><span>${u.join("；")}</span></div>`)}if(q.length||P.length){const u=[];q.length&&u.push(`甲忌${a(q.join(" "))}，而乙这一行最旺`),P.length&&u.push(`乙忌${a(P.join(" "))}，而甲这一行最旺`),j.push(`<div class="cmp-note r"><b>相冲</b><span>${u.join("；")}</span></div>`)}const ke={寅:"木",卯:"木",巳:"火",午:"火",申:"金",酉:"金",亥:"水",子:"水",辰:"土",戌:"土",丑:"土",未:"土"},ge=u=>{const H=String(u.strength&&u.strength.level||"");return H==="身强"||H==="偏强"?"strong":H==="身弱"||H==="偏弱"?"weak":"mid"},_=ge(e),Z=ge(t),W=a(e.strength&&e.strength.level||"—"),y=a(t.strength&&t.strength.level||"—"),K=u=>u.dayMaster&&u.dayMaster.yinYang||"",he=u=>`${a(u.dayMaster&&u.dayMaster.stem+u.dayMaster.element||"—")}<span class="pp-dim"> ${a(K(u))}</span>`;let R="";G&&te&&(G===te?R="日主五行相同：思路与反应方式容易接近，也容易在同一处同时较劲。":Ya[G]===te?R=`${G}生${te}：甲的五行生乙，甲容易先付出、带一带乙；也留意别让一个人一直托着另一个人。`:Ya[te]===G?R=`${te}生${G}：乙的五行生甲，乙容易先付出、带一带甲；也留意别让一个人一直托着另一个人。`:xa[G]===te?R=`${G}克${te}：甲在这段关系里更容易拿主意、定节奏；乙的感受记得多问一句。`:xa[te]===G&&(R=`${te}克${G}：乙在这段关系里更容易拿主意、定节奏；甲的感受记得多问一句。`));let ue="";W===y?_==="strong"?ue=`两边都是${W}：主见都足，谁都不太服管；把分工和谁拍板先说好，比争对错省力。`:_==="weak"?ue=`两边都是${W}：容易先顾对方、把自己的需要往后放；谁先开口要什么很关键。`:ue=`两边都是${W}：起伏不大，遇事多能商量着来。`:_==="strong"&&Z==="strong"?ue="两边都偏强：主见都足，谁都不太服管；把分工和谁拍板先说好，比争对错省力。":_==="weak"&&Z==="weak"?ue="两边都偏弱：容易先顾对方、把自己的需要往后放；谁先开口要什么很关键。":_==="strong"&&Z==="weak"||_==="weak"&&Z==="strong"?ue="一强一弱：强的一方更常扛事、拍板，弱的一方更会顺着走；别让分工滑成一个人说了算。":_==="strong"||Z==="strong"?ue="一边偏强、一边在中间：硬的先出面扛，软一点的那边替两个人踩刹车，配合起来稳。":_==="weak"||Z==="weak"?ue="一边偏弱、一边在中间：弱的那头需要被顾及，中间那边多接一句就顺。":ue="两边都在中和区间：起伏不大，遇事多能商量着来。";const Be=ke[e.pillars.month&&e.pillars.month.branch||""]||"",Xe=ke[t.pillars.month&&t.pillars.month.branch||""]||"",ga=e.pillars.month&&e.pillars.month.branch||"",ba=t.pillars.month&&t.pillars.month.branch||"",Ee=Be&&Xe&&ga&&ba?Be===Xe?`同生${Be}旺的季节：起手的气候一样，习惯与节奏容易接近。`:`甲生${Be}旺之季、乙生${Xe}旺之季：各自成势的季节不同，做事节奏与偏好天然不一样，多互相解释一句。`:"",sa=(()=>{if(!N||!b)return"";if(N===b)return`两边最旺的都是${N}：这一行上容易同频，也容易一起过旺；两个人都缺的那一行要另外补。`;const u=Ya[N]===b?`甲旺的${N}正好生乙旺的${b}，甲的用力容易托到乙身上`:Ya[b]===N?`乙旺的${b}正好生甲旺的${N}，乙的用力容易托到甲身上`:xa[N]===b?`甲旺的${N}克乙旺的${b}，两边的强项会互相顶，讲清边界更要紧`:xa[b]===N?`乙旺的${b}克甲旺的${N}，两边的强项会互相顶，讲清边界更要紧`:"";return`甲最旺${N}、乙最旺${b}${u?`：${u}`:"：强项不在同一处，正好互相补位"}。`})(),We=ye.filter(u=>we.includes(u)),ha=$e.filter(u=>_e.includes(u)),Je=u=>u.join("、"),_a=ye.length||we.length?We.length?`两边喜用重叠在${Je(We)}：有共同想补的方向，容易一起往一处使劲。`:`甲的喜用是${Je(ye)||"—"}，乙的是${Je(we)||"—"}，没有重叠：各自需要的东西不同，最好明说，别默认对方懂。`:"",va=$e.length||_e.length?ha.length?`两边都忌${Je(ha)}：这${ha.length>1?"几":"一"}行两边都容易过或添堵，少一起往这里加码。`:`甲忌${Je($e)||"—"}、乙忌${Je(_e)||"—"}，没有重叠：各自要避开的不是同一处，按自己的来就好。`:"",ja=e.frame&&e.frame.primary&&e.frame.primary.name||"",Pa=t.frame&&t.frame.primary&&t.frame.primary.name||"",na=ja.replace(/格$/,""),Ke=Pa.replace(/格$/,""),da=na||Ke?na&&Ke?na===Ke?`同属${na}格：做事路数接近，容易彼此看懂，也容易在同一处卡住。`:`甲${na}格、乙${Ke}格：处理事情的路数不同，能补上对方不擅长的那一面。`:`一边有明确格局、一边以外格看（${na?`甲${na}格`:`乙${Ke}格`}）：路数不必硬类比。`:"",v=E>=92?"两边结构几乎一样：舒服，但也要留神一起偏。":E>=78?"结构相近：多数时候容易同频，差异的那一两行就是互补的地方。":E>=60?"各有侧重：强项不在同一处，正好互相补位，但需要多解释一句。":"分布差异明显：在意和用力的地方差得远，互补空间大，磨合也要多点耐心。",fe=`<div class="cmp-ij">
    <div class="cmp-ij-hd"><b>逐项对照解读</b><span>按两盘的实际取值逐项说，给的是可以拿来观察的方向，不是定论</span></div>
    <div class="cmp-ij-head"><span>项目</span><span>甲 · 本盘</span><span>乙 · 对比盘</span></div>
    ${[{k:"日主",a:he(e),b:he(t),say:R},{k:"身强弱",a:W,b:y,say:ue},{k:"月令",a:`${a(ga)}（${a(Be)}旺）`,b:`${a(ba)}（${a(Xe)}旺）`,say:Ee},{k:"最旺五行",a:`<b class="wx-${r[N]||""}">${a(N)}</b>`,b:`<b class="wx-${r[b]||""}">${a(b)}</b>`,say:sa,key:"top"},{k:"喜用",a:a(Je(ye)||"—"),b:a(Je(we)||"—"),say:_a,tone:"g"},{k:"所忌",a:a(Je($e)||"—"),b:a(Je(_e)||"—"),say:va,tone:"r"},{k:"格局",a:a(ja||"以外格看"),b:a(Pa||"以外格看"),say:da},{k:"五行结构",a:"—",b:"—",say:`分布相似度 ${E}%，${v}`,skipCols:!0,tone:E>=78?"g":""}].filter(u=>u.say||u.k).map(u=>`<div class="cmp-ij-row"><span class="cmp-ij-k">${a(u.k)}</span>${u.skipCols?'<span class="cmp-ij-v a" data-tag="甲">—</span><span class="cmp-ij-v b" data-tag="乙">—</span>':`<span class="cmp-ij-v a" data-tag="甲">${u.a}</span><span class="cmp-ij-v b" data-tag="乙">${u.b}</span>`}${u.say?`<span class="cmp-ij-say${u.tone?" "+u.tone:""}">${a(u.say)}</span>`:""}</div>`).join("")}
  </div>`;return`<div class="cmp-grid">${l(e,"甲","a","本盘")}${l(t,"乙","b","对比盘")}</div>
    <div class="cmp-wx">
      <div class="cmp-wx-h"><b>五行分布对比</b><span><i></i>甲 <i class="b"></i>乙</span></div>
      ${k}
    </div>
    <div class="cmp-notes">${j.join("")}</div>
    ${fe}
    <p class="cmp-foot">※ 以上只做两盘五行、喜忌与结构的机械对照，不是合婚结论；五行分量按本盘合计折算百分比，两根条按两人中的最大占比统一标尺。</p>`},typeof document<"u"&&typeof document.addEventListener=="function"&&!s._cmpBound&&(s._cmpBound=!0,document.addEventListener("click",e=>{const t=e.target&&e.target.closest?e.target.closest("[data-cmp-go]"):null;if(!t)return;const r=t.closest(".mp-cmp");if(!r)return;const p=r.querySelector(".mp-cmp-msg"),i=r.querySelector("[data-cmp-out]"),l=E=>{p&&(p.textContent=E||"")},c=s._cmpBase,m=typeof window<"u"&&window.Engine||null;if(!c||c.system!=="bazi"){l("当前结果不是八字，无法对比");return}if(!m||typeof m.compute!="function"){l("引擎尚未就绪，稍后再点一次");return}const f=r.querySelector("[data-cmp-date]"),x=r.querySelector("[data-cmp-time]"),w=r.querySelector("[data-cmp-gender]"),C=f?String(f.value||"").trim():"";let $="";const k=/^(\d{4})[-/.]?(\d{1,2})[-/.]?(\d{1,2})$/.exec(C);if(k){const E=Number(k[1]),ae=Number(k[2]),G=Number(k[3]),te=new Date(Date.UTC(E,ae-1,G));E>=1900&&E<=2100&&te.getUTCMonth()===ae-1&&te.getUTCDate()===G&&($=`${E}-${String(ae).padStart(2,"0")}-${String(G).padStart(2,"0")}`)}if(!$){l("对方出生日期按 1995-01-01 这样填");return}const Y=x&&/^\d{1,2}:\d{2}/.test(x.value)?x.value:"12:00",S=w&&w.value||"male";l("正在排第二张盘…");let U=null;try{U=m.compute({system:"bazi",datetime:`${$}T${Y}`,gender:S,trueSolar:!0,lateZi:!0})}catch{U=null}if(!U||!U.pillars){l("对方这张盘没排出来，检查日期是否有效");return}i&&(i.innerHTML=s.compareBodyHTML(c,U)),l(`已按 ${$} ${Y} 排出对比盘`)}));const Dt="https://registry.npmjs.org/dsh-metaphysics/latest";s.signatureHTML=function(e){const t=window&&window.__MP_VER?String(window.__MP_VER).trim():"",r=s.wxQrLive(e);return`<div class="mp-sig">
        <span class="mp-sig-brand">烛微命盘${t?`<i>v${a(t)}</i>`:""}</span>
        <button type="button" class="mp-sig-btn" data-mp-qr="qq" aria-expanded="false">腾讯频道 pd48189034 · 看二维码</button>
        ${r?'<button type="button" class="mp-sig-btn" data-mp-qr="wx" aria-expanded="false">微信群 · 看二维码</button>':`<span class="mp-sig-note">微信群二维码已过期（${me} 前有效），长期入口是腾讯频道</span>`}
        <button type="button" class="mp-sig-btn" data-mp-chk>检查更新</button>
        <span class="mp-sig-msg" role="status" aria-live="polite"></span>
        <div class="mp-sig-qr" data-qr-for="qq"><img src="${T}" alt="腾讯频道「烛微命盘」二维码，频道号 pd48189034" width="132" height="132" loading="lazy"><span>微信或 QQ 扫一扫，加入频道；也可以在腾讯频道里直接搜 pd48189034。</span></div>
        ${r?`<div class="mp-sig-qr" data-qr-for="wx"><img src="${se}" alt="微信群「dsh-metaphysics」群二维码，${me} 前有效" width="240" height="240" loading="lazy"><span>微信扫一扫进群；群码 7 天有效，过期后走腾讯频道。</span></div>`:""}
      </div>`},s.wxQrLive=function(e){let t;if(typeof e=="string"&&/^\d{4}-\d{2}-\d{2}/.test(e))t=e.slice(0,10);else{const r=e instanceof Date?e:new Date(e===void 0?Date.now():e);if(isNaN(r.getTime()))return!0;t=`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,"0")}-${String(r.getDate()).padStart(2,"0")}`}return t<=me};const An=(e,t)=>{const r=String(e).split(".").map(i=>parseInt(i,10)||0),p=String(t).split(".").map(i=>parseInt(i,10)||0);for(let i=0;i<Math.max(r.length,p.length);i+=1){const l=(r[i]||0)-(p[i]||0);if(l)return l>0?1:-1}return 0};s.checkUpdate=function(e,t){const r=window&&window.__MP_VER?String(window.__MP_VER).trim():"",p=x=>{e&&(e.textContent=x||"")},i=window&&typeof window.fetch=="function"?window.fetch:typeof fetch=="function"?fetch:null;if(!i)return p("");t&&(t.disabled=!0),p("正在查…");let l=null;try{l=new AbortController}catch{l=null}const c=setTimeout(()=>{try{l&&l.abort()}catch{}},8e3),m=x=>{clearTimeout(c),t&&(t.disabled=!1),p(x)};let f;try{f=i(Dt,l?{cache:"no-store",signal:l.signal}:{cache:"no-store"})}catch{return m("")}f.then(x=>x&&x.ok?x.json():null).then(x=>{const w=x&&x.version?String(x.version):"";return w?r?An(w,r)>0?m(`v${w} 可用，重装插件后生效`):m(`已是最新（v${r}）`):m(`最新 v${w}`):m("")}).catch(()=>m(""))},typeof document<"u"&&document&&typeof document.addEventListener=="function"&&!window.__MP_SIG_BOUND&&(window.__MP_SIG_BOUND=!0,document.addEventListener("click",e=>{const t=e.target&&e.target.closest?e.target.closest("[data-mp-qr]"):null;if(t){const p=t.parentElement&&t.parentElement.querySelector(`.mp-sig-qr[data-qr-for="${t.getAttribute("data-mp-qr")}"]`);if(p){const i=!p.classList.contains("on");typeof p.classList.toggle=="function"&&p.classList.toggle("on",i),t.setAttribute("aria-expanded",i?"true":"false")}return}const r=e.target&&e.target.closest?e.target.closest("[data-mp-chk]"):null;if(r){const p=r.parentElement&&r.parentElement.querySelector(".mp-sig-msg");s.checkUpdate(p,r)}}))})(),(function(){const o="mp.view",s=["perf","revision","handle","shadow","trace","caliber"],T=["head","chart","compare","shortId","castAt","solar","body","interpret","followup","extra","sign"],se={chart:["bazi","ziwei","hepan","trend","fengshui","name"],ask:["liuyao","meihua","daliuren","qimen","tarot","xiaoliuren"],judge:["wuyunliuqi","taiyi","zeri"],quiz:["mbti","constitution"],lookup:["almanac","chenggu","qian","guanyin","star","convert"]},me={quiz:["followup"],lookup:["followup"]};function ie(ze){const re=String(ze||""),O=Object.keys(se);for(let ee=0;ee<O.length;ee++)if(se[O[ee]].indexOf(re)>=0)return O[ee];return"chart"}const ce=()=>{try{return window.localStorage||null}catch{return null}},pe=ze=>String(ze??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function Ae(){try{const ze=window.location||{},re=/(?:^|[?&#])dev=([^&]*)/.exec(String((ze.search||"")+(ze.hash||"")));if(re)return re[1]!=="0"&&re[1]!=="false";const O=ce();return!!(O&&O.getItem(o)==="dev")}catch{return!1}}function Te(ze){const re=ce();if(re)try{re.setItem(o,ze?"dev":"user")}catch{}return!!ze}function Ve(ze){if(!ze||ze.__mpDevBound)return;ze.__mpDevBound=!0;let re=0,O=0;ze.addEventListener("click",()=>{const ee=Date.now();if(re=ee-O>1200?1:re+1,O=ee,re<5)return;re=0;const de=Te(!Ae());ze.title=de?"已切到开发者视图（再点五下切回）":"",typeof window.__MPRepaint=="function"&&window.__MPRepaint()})}function Ie(ze,re){const O=ze||{},ee=re||{},de=typeof ee.mode=="string"?ee.mode==="dev":Ae(),qe=me[ie(ee.system)]||[],Se=T.filter(Ge=>qe.indexOf(Ge)<0);return de&&Se.push(...s),Se.push("exportBar"),Se.map(Ge=>O[Ge]).filter(Boolean).join("")}function Ue(ze){const re=typeof ze=="string"?ze.replace(/^LY-/,""):"";return re?'<p class="mp-shortid" title="同一组参数、同一版本算出来是同一个编号；回看或反馈时报它就行">盘号 '+pe(re)+"</p>":""}window.__MPCompose={DEV_SECTIONS:s,USER_SEGS:T,TIER:se,TIER_SKIP:me,tierOf:ie,devOn:Ae,setDev:Te,bindDevSwitch:Ve,composeResult:Ie,shortIdHTML:Ue,esc:pe}})();try{typeof ra=="function"&&typeof ra.async=="function"&&(window.__mpReq=ra)}catch{}function lr(o,s){return window.__MPCompose&&window.__MPCompose.composeResult?window.__MPCompose.composeResult(o,{system:s}):Object.keys(o).map(T=>o[T]).filter(Boolean).join("")}const en=new Set;function dr(){return!!(window.__MPCompose&&window.__MPCompose.devOn&&window.__MPCompose.devOn())}const ci="dsh-metaphysics/history-v1";function cr(){try{const o=window.localStorage&&window.localStorage.getItem(ci),s=o?JSON.parse(o):[];return Array.isArray(s)?s.filter(T=>T&&typeof T=="object"&&typeof T.kind=="string").slice(0,20):[]}catch{return[]}}function mi(o){try{window.localStorage&&window.localStorage.setItem(ci,JSON.stringify(o.slice(0,20)))}catch{}}const mr=window.__PP&&typeof window.__PP.sameEntry=="function"?window.__PP.sameEntry:()=>!1;function gr(o,s){if(o==="bazi"){const se=["year","month","day","hour"].map(me=>s.pillars&&s.pillars[me]).filter(Boolean).map(me=>me.ganzhi).join(" ");return s.hourUnknown||s.pillars&&!s.pillars.hour?`${se}（时柱暂缺）`:se}return o==="ziwei"?`${s.soul?s.soul.branch:""}宫 ${s.bureau?s.bureau.name:""} ${s.lunar?s.lunar.year+"年":""}`.trim():o==="liuyao"?s.ben&&s.ben.name?s.ben.name:"":o==="meihua"?s.ben&&s.ben.name?`${s.ben.name} 动${s.moving}`:"":o==="daliuren"?`${s.dayGanZhi||""} ${s.geJu?s.geJu.name:""}`:""}const B=window.__PP,Mt=()=>typeof performance<"u"&&performance.now?performance.now():Date.now();let ca=0;const It=typeof window.__mpEnsureEngine=="function"?window.__mpEnsureEngine:async()=>window.Engine,ur=`
/* 侧栏底色跟宿主令牌走：宿主换主题时，字色与表面一起换，不会出现“字跟宿主、底跟系统”。
   纹理只留一层中性灰噪点，深浅底上都只是极轻的纤维，不再写死暖白/墨黑两套图。 */
.mp-wrap{height:100%;width:100%;box-sizing:border-box;overflow:auto;padding:20px 24px 40px;color:var(--dsw-alias-label-primary);font-size:14px;container-type:inline-size;
  background-color:var(--dsw-alias-bg-base,var(--dsw-alias-bg-layer-1,#f5f1e8));
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='w'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='2' seed='7'/%3E%3CfeColorMatrix values='0 0 0 0 0.5 0 0 0 0 0.5 0 0 0 0 0.5 0 0 0 0.05 0'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23w)'/%3E%3C/svg%3E");
  background-attachment:local}
/* 内容统一收在同一列居中，避免宽屏下输入框拉成一条 */
.mp-wrap>*{max-width:940px;margin-left:auto;margin-right:auto}
/* ── 表单卡片：等宽栅格，问题独占一行，按钮落在右下 ── */
.mp-panel{position:relative;background:var(--dsw-alias-bg-layer-1,#f7f4ec);border:1px solid var(--dsw-alias-border-l1,#d8d2c2);border-radius:16px;padding:18px 20px 16px;margin-bottom:16px;
  box-shadow:0 1px 2px color-mix(in srgb,var(--dsw-alias-label-primary) 5%,transparent),0 16px 34px -30px color-mix(in srgb,var(--dsw-alias-label-primary) 45%,transparent)}
.mp-panel>*{position:relative;z-index:1}
.mp-row{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px 14px;align-items:end}
.mp-lbl{display:block;height:18px;line-height:18px;font-size:12.5px;color:var(--dsw-alias-label-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mp-checks{display:flex;gap:20px;flex-wrap:wrap;margin-top:13px;font-size:12.5px;color:var(--dsw-alias-label-secondary)}
.mp-checks label{display:inline-flex;align-items:center;gap:6px;cursor:pointer}
/* 输入区第五项（交叉验证勾选）独占一行：留在四列里会空出半格，窄栏下又把日期挤成一条 */
.mp-row>.mp-checks{grid-column:1/-1;margin-top:0}
.mp-askblock{margin-top:14px;display:flex;flex-direction:column;gap:5px}
.mp-actions{display:flex;justify-content:flex-end;gap:8px;margin-top:14px}
/* ── 首屏：最近用过 / 分组卡片 / 分组↔平铺（与独立页同一套信息架构） ── */
.mp-start{margin-bottom:14px;container-type:inline-size}
.mp-start-top{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px}
.mp-recent{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.mp-recent[hidden]{display:none}
.mp-recent-lbl{font-size:11.5px;font-weight:700;letter-spacing:.1em;color:var(--dsw-alias-brand-primary)}
.mp-recent-list{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.mp-rc{display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:999px;border:1px solid var(--dsw-alias-border-l1);
  background:color-mix(in srgb,var(--dsw-alias-bg-layer-2) 72%,transparent);color:var(--dsw-alias-label-primary);
  font-family:inherit;font-size:12.5px;cursor:pointer;transition:border-color .14s,background .14s}
.mp-rc:hover{border-color:var(--dsw-alias-brand-primary);background:var(--dsw-alias-bg-layer-2)}
.mp-rc i{font-style:normal;font-size:11px;color:var(--dsw-alias-label-secondary)}
.mp-viewsw{margin-left:auto;display:inline-flex;padding:3px;border:1px solid var(--dsw-alias-border-l1);border-radius:999px;background:var(--dsw-alias-bg-layer-2)}
.mp-viewsw button{border:none;background:transparent;color:var(--dsw-alias-label-secondary);font-family:inherit;font-size:12px;padding:4px 11px;border-radius:999px;cursor:pointer;transition:background .14s,color .14s}
.mp-viewsw button:hover{color:var(--dsw-alias-label-primary)}
.mp-viewsw button.on{background:var(--dsw-alias-brand-primary);color:var(--mp-on-brand,#fff)}
.mp-groups{display:grid;grid-template-columns:repeat(auto-fit,minmax(238px,1fr));gap:12px}
.mp-tgroup{--gac:var(--dsw-alias-brand-primary);position:relative;overflow:hidden;padding:13px 13px 11px;border:1px solid color-mix(in srgb,var(--gac) 20%,var(--dsw-alias-border-l1,#ded7c7));border-radius:16px;
  background:
    radial-gradient(120% 85% at 0% 0%,color-mix(in srgb,var(--gac) 9%,transparent),transparent 58%),
    linear-gradient(180deg,var(--dsw-alias-bg-layer-2,#f7f3ea),color-mix(in srgb,var(--dsw-alias-bg-layer-2,#f7f3ea) 88%,var(--dsw-alias-bg-layer-1,#fff)));
  box-shadow:0 1px 2px color-mix(in srgb,var(--dsw-alias-label-primary) 5%,transparent),0 16px 30px -26px color-mix(in srgb,var(--gac) 50%,transparent)}
.mp-tgroup::before{content:"";position:absolute;left:0;top:16px;bottom:16px;width:3px;border-radius:0 3px 3px 0;
  background:linear-gradient(180deg,var(--gac),color-mix(in srgb,var(--gac) 16%,transparent))}
.mp-tgroup-head h2{display:flex;align-items:center;gap:8px;margin:0;font-size:14px;font-weight:700;color:var(--dsw-alias-label-primary);letter-spacing:.06em}
.mp-tgroup-head h2::before{content:"问";flex:none;display:inline-grid;place-items:center;width:26px;height:26px;border-radius:8px;
  font:600 13px/1 "Songti SC","SimSun",serif;letter-spacing:0;color:var(--gac);
  background:color-mix(in srgb,var(--gac) 12%,transparent);
  box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--gac) 26%,transparent)}
.mp-tgroup:nth-child(1) .mp-tgroup-head h2::before{content:"问"}
.mp-tgroup:nth-child(2) .mp-tgroup-head h2::before{content:"人"}
.mp-tgroup:nth-child(3) .mp-tgroup-head h2::before{content:"日"}
.mp-tgroup:nth-child(4) .mp-tgroup-head h2::before{content:"典"}
.mp-tgroup-head p{margin:3px 0 10px;padding-left:34px;font-size:11.5px;line-height:1.55;color:var(--dsw-alias-label-secondary)}
.mp-ttools{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;grid-auto-rows:1fr}
.mp-tool{position:relative;display:grid;grid-template-columns:26px minmax(0,1fr);column-gap:8px;align-items:center;padding:8px 9px;text-align:left;border:1px solid color-mix(in srgb,var(--dsw-alias-border-l1) 78%,transparent);border-radius:11px;
  background:linear-gradient(180deg,color-mix(in srgb,var(--dsw-alias-bg-layer-1,#fff) 72%,transparent),color-mix(in srgb,var(--dsw-alias-bg-layer-2,#f7f3ea) 52%,transparent));
  color:var(--dsw-alias-label-primary);font-family:inherit;cursor:pointer;
  transition:border-color .15s,background .15s,box-shadow .15s,transform .15s}
.mp-tool::before{grid-column:1;grid-row:1 / span 2;display:grid;place-items:center;width:26px;height:26px;border-radius:8px;
  font:600 13px/1 "Songti SC","SimSun",serif;letter-spacing:0;color:var(--gac);
  background:color-mix(in srgb,var(--gac) 11%,transparent);
  box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--gac) 24%,transparent);
  transition:background .15s,color .15s}
.mp-tool[data-tab="liuyao"]::before{content:"爻"}
.mp-tool[data-tab="tarot"]::before{content:"牌"}
.mp-tool[data-tab="meihua"]::before{content:"梅"}
.mp-tool[data-tab="xiaoliuren"]::before{content:"六"}
.mp-tool[data-tab="qian"]::before{content:"福"}
.mp-tool[data-tab="guanyin"]::before{content:"观"}
.mp-tool[data-tab="bazi"]::before{content:"八"}
.mp-tool[data-tab="ziwei"]::before{content:"紫"}
.mp-tool[data-tab="hepan"]::before{content:"合"}
.mp-tool[data-tab="mbti"]::before{content:"格"}
.mp-tool[data-tab="constitution"]::before{content:"质"}
.mp-tool[data-tab="trend"]::before{content:"K"}
.mp-tool[data-tab="almanac"]::before{content:"黄"}
.mp-tool[data-tab="zeri"]::before{content:"择"}
.mp-tool[data-tab="convert"]::before{content:"农"}
.mp-tool[data-tab="wuyunliuqi"]::before{content:"运"}
.mp-tool[data-tab="fengshui"]::before{content:"风"}
.mp-tool[data-tab="name"]::before{content:"名"}
.mp-tool[data-tab="qimen"]::before{content:"奇"}
.mp-tool[data-tab="daliuren"]::before{content:"壬"}
.mp-tool[data-tab="taiyi"]::before{content:"乙"}
.mp-tool b{grid-column:2;grid-row:1;align-self:end;font-size:13px;font-weight:600;letter-spacing:.02em;line-height:1.35}
.mp-tool span{grid-column:2;grid-row:2;align-self:start;min-width:0;font-size:11px;line-height:1.4;color:var(--dsw-alias-label-secondary);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;white-space:normal;overflow:hidden}
/* 触屏点完按钮会保留 :hover，浅色底一旦盖住选中态的实心品牌底，白字就落在白底上 = 整块空白卡。
   所以 hover 只作用于未选中的；选中态另外钉一遍，避免以后规则顺序一变又复活。 */
.mp-tool:not(.on):hover{border-color:color-mix(in srgb,var(--gac) 52%,var(--dsw-alias-border-l1));background:var(--dsw-alias-bg-layer-1);transform:translateY(-1px);box-shadow:0 10px 18px -16px color-mix(in srgb,var(--gac) 65%,transparent)}
.mp-tool:not(.on):hover::before{background:color-mix(in srgb,var(--gac) 18%,transparent)}
.mp-tool.on:hover{background:var(--dsw-alias-brand-primary);border-color:transparent}
.mp-tool.on{border-color:transparent;background:var(--dsw-alias-brand-primary);box-shadow:0 8px 18px -12px var(--dsw-alias-brand-primary)}
.mp-tool.on b,.mp-tool.on span{color:var(--mp-on-brand,#fff)}
.mp-tool.on::before{color:var(--mp-on-brand,#fff);background:color-mix(in srgb,var(--mp-on-brand,#fff) 20%,transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--mp-on-brand,#fff) 30%,transparent)}
.mp-tmore{display:flex;grid-column:1/-1;align-items:center;justify-content:center;gap:6px;padding:8px;border:1px dashed color-mix(in srgb,var(--gac) 38%,var(--dsw-alias-border-l1));border-radius:11px;
  background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 42%,transparent);color:var(--dsw-alias-label-secondary);font-family:inherit;font-size:12px;cursor:pointer;transition:border-color .15s,color .15s,background .15s}
.mp-tmore:hover{color:var(--gac);border-color:var(--gac);background:var(--dsw-alias-bg-layer-1)}
/* 侧栏宽度不等于窗口宽度：用容器查询决定每组先露 4 项、其余折在「还有 N 个」后面 */
/* 首屏每组只露 4 项，其余折在「还有 N 个」后面（宽窄屏同一口径） */
.mp-tgroup:not(.open) .mp-ttools>.mp-tool:nth-child(n+5){display:none}
@container (max-width:560px){
  /* 窄侧栏：视图开关另起一行右对齐，避免和「最近用过」挤在同一行被裁掉 */
  .mp-start-top{flex-direction:column;align-items:stretch;gap:8px}
  .mp-viewsw{margin-left:0;align-self:flex-end}
  .mp-tool.wide{grid-column:1/-1}
}
.mp-tabs{display:grid;grid-template-columns:repeat(auto-fit,minmax(74px,1fr));gap:6px;margin-bottom:14px;width:100%;max-width:940px}
.mp-tabs.hide{display:none}
.mp-tab{padding:7px 10px;border-radius:999px;border:1px solid transparent;background:color-mix(in srgb,var(--dsw-alias-bg-layer-2) 62%,transparent);color:var(--dsw-alias-label-secondary);cursor:pointer;font-size:13px;white-space:nowrap;
  transition:background .16s,color .16s,border-color .16s,box-shadow .16s}
.mp-tab:not(.on):hover{background:var(--dsw-alias-bg-layer-2);border-color:var(--dsw-alias-border-l1);color:var(--dsw-alias-label-primary)}
.mp-tab.on:hover{background:var(--dsw-alias-brand-primary);border-color:transparent;color:var(--mp-on-brand,#fff)}
.mp-tab.on{background:var(--dsw-alias-brand-primary);border-color:transparent;color:var(--mp-on-brand,#fff);font-weight:600;box-shadow:0 8px 18px -12px var(--dsw-alias-brand-primary)}
/* ── 起卦快捷行：折叠一条，展开就是六个占卜体系的一键起卦 ──
   放在输入区最上面：占卜这类是「当下就问」的用法，先选体系再填时刻的路径太长。 */
.mp-castrow{margin:0 0 10px;border:1px solid var(--dsw-alias-border-l1);border-radius:12px;background:color-mix(in srgb,var(--dsw-alias-bg-layer-2) 48%,transparent);overflow:hidden}
.mp-castrow-h{display:flex;align-items:center;gap:8px;width:100%;min-height:34px;padding:6px 10px;border:0;background:none;color:var(--dsw-alias-label-secondary);font-family:inherit;font-size:12.5px;text-align:left;cursor:pointer}
.mp-castrow-h:hover{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary)}
.mp-castrow-t{font-weight:600;color:var(--dsw-alias-label-primary);white-space:nowrap}
.mp-castrow-l{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;opacity:.78}
.mp-castrow-i{font-style:normal;opacity:.6}
.mp-castlist{display:flex;flex-wrap:wrap;gap:6px;padding:0 10px 9px}
.mp-castchip{min-height:30px;padding:5px 11px;border-radius:999px;border:1px solid var(--dsw-alias-border-l1);background:color-mix(in srgb,var(--dsw-alias-bg-layer-2) 62%,transparent);color:var(--dsw-alias-label-primary);font-family:inherit;font-size:12.5px;cursor:pointer;
  transition:background .16s,color .16s,border-color .16s}
.mp-castchip:not(.on):hover{background:var(--dsw-alias-bg-layer-2);border-color:color-mix(in srgb,var(--dsw-alias-border-l1) 45%,var(--dsw-alias-brand-primary))}
.mp-castchip.on:hover{background:var(--dsw-alias-brand-primary);border-color:transparent;color:var(--mp-on-brand,#fff)}
.mp-castchip.on{border-color:transparent;background:var(--dsw-alias-brand-primary);color:var(--mp-on-brand,#fff);font-weight:600}
.mp-wl-h{display:flex;flex-wrap:wrap;gap:8px;padding-bottom:7px}
.mp-wl-y{font-size:15px;font-weight:700}
.mp-wl-z{font-weight:600;color:var(--dsw-alias-brand-primary,#3b6fe0)}
.mp-wl-m,.mp-wl-tm,.mp-wl-tg,.mp-wl-no{font-size:11px;color:var(--dsw-alias-label-tertiary,#8a8f9a)}
.mp-wl-tag{display:inline-block;margin:0 6px 4px 0;padding:1px 8px;border-radius:999px;background:var(--dsw-alias-fill-tertiary,#eceef2)}
.mp-wl-tag.on{background:var(--dsw-alias-brand-primary,#3b6fe0);color:var(--mp-on-brand,#fff)}
.mp-wl-sec,.mp-wl-note{font-size:13px;line-height:1.6;padding-bottom:5px}
.mp-wl-sec em{font-style:normal;margin-right:6px}
.mp-wl-steps{display:flex;flex-direction:column;gap:3px}
.mp-wl-step{display:grid;grid-template-columns:16px 1fr 34px auto;gap:7px;font-size:12px;padding:3px 7px;border-radius:7px}
.mp-wl-step.on{background:var(--dsw-alias-fill-tertiary,#eceef2);font-weight:600}
.mp-ty-h{display:flex;flex-wrap:wrap;gap:8px;align-items:baseline;padding-bottom:7px}
.mp-ty-y{font-size:15px;font-weight:700}
.mp-ty-j{font-weight:600;color:var(--dsw-alias-brand-primary,#3b6fe0)}
.mp-ty-m{font-size:11px;color:var(--dsw-alias-label-tertiary,#8a8f9a)}
.mp-ty-g{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin:2px 0 8px}
.mp-ty-cell{position:relative;border-radius:8px;background:var(--dsw-alias-fill-tertiary,#eceef2);padding:7px 6px;text-align:center;font-size:12px;min-height:50px}
.mp-ty-cell b{display:block;font-size:13px}
.mp-ty-cell em{font-style:normal;font-size:11px;color:var(--dsw-alias-label-tertiary,#8a8f9a)}
.mp-ty-cell.on{background:var(--dsw-alias-brand-primary,#3b6fe0);color:var(--mp-on-brand,#fff)}
.mp-ty-cell.on em{color:var(--mp-on-brand,#fff)}
.mp-ty-cell.mid{opacity:.5}
.mp-ty-mark{position:absolute;top:3px;right:4px;font-style:normal;font-size:10px;padding:0 4px;border-radius:999px;background:var(--mp-on-brand,#fff);color:var(--dsw-alias-brand-primary,#3b6fe0)}
.mp-ty-jx{font-weight:600}
.mp-ty-jx.xiong{color:var(--dsw-alias-state-error-primary,#b3261e)}
.mp-ty-jx.buhe{color:var(--dsw-alias-state-warning-primary,#a86a00)}
.mp-ty-jx.daji{color:var(--dsw-alias-brand-primary,#3b6fe0);font-weight:700}
.mp-ty-jx.ji{color:var(--dsw-alias-brand-primary,#3b6fe0)}
.mp-ty-mark.s{top:19px;background:var(--dsw-alias-fill-tertiary,#eceef2);color:var(--dsw-alias-label-secondary,#5a6070)}
.mp-ty-plain{padding:9px 2px 10px;border-top:1px solid var(--dsw-alias-line-secondary,#ececf0);margin-top:8px}
.mp-ty-plain p{margin:0 0 6px;font-size:13px;line-height:1.65;color:var(--dsw-alias-label-secondary,#5a6070)}
.mp-ty-plain .mp-ty-lead{font-size:14px;font-weight:600;color:var(--dsw-alias-label-primary,#1f2328)}
.mp-ty-plain .mp-ty-close{font-size:12px;color:var(--dsw-alias-label-tertiary,#8a8f9a);margin-bottom:0}
.mp-ty-det{margin-top:4px}
.mp-ty-det summary{cursor:pointer;font-size:12px;color:var(--dsw-alias-label-tertiary,#8a8f9a);padding:4px 0}
.mp-ty-mark.w{right:auto;left:4px;color:var(--dsw-alias-label-secondary,#5a6070)}
.mp-ty-sec{font-size:13px;line-height:1.6;padding-bottom:4px}
.mp-ty-sec em{font-style:normal;margin-right:6px;color:var(--dsw-alias-label-tertiary,#8a8f9a)}
.mp-ty-note{font-size:11px;line-height:1.6;color:var(--dsw-alias-label-tertiary,#8a8f9a)}
.mp-castask{padding:0 10px 9px}
.mp-castgo{box-sizing:border-box;width:100%;min-height:30px;padding:5px 11px;border-radius:8px;border:1px dashed var(--dsw-alias-border-l1);background:none;color:var(--dsw-alias-label-secondary);font-family:inherit;font-size:12px;cursor:pointer}
.mp-castgo:hover{color:var(--dsw-alias-label-primary);border-color:var(--dsw-alias-brand-primary)}
.mp-field{display:flex;flex-direction:column;gap:5px;font-size:13px;color:var(--dsw-alias-label-secondary);min-width:0}
/* 「时辰未知」勾选：与时刻框同一行，字小一号，不抢主操作 */
.mp-chk{display:inline-flex;align-items:center;gap:5px;font-size:12.5px;color:var(--dsw-alias-label-secondary);cursor:pointer;user-select:none;white-space:nowrap}
.mp-chk input{margin:0;accent-color:var(--dsw-alias-brand-primary)}
.mp-input:disabled{opacity:.45;cursor:not-allowed}
/* box-sizing 必须写明：Chrome 下 select 默认 border-box、input 默认 content-box，同为 36px 时 input 实高 50px，底对齐后性别下拉的顶边比日期框低 14px */
.mp-input{box-sizing:border-box;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-primary);border-radius:9px;padding:7px 11px;font-size:14px;outline:none;width:100%;min-width:0;height:36px;
  transition:border-color .14s,box-shadow .14s,background .14s}
.mp-input:hover{border-color:color-mix(in srgb,var(--dsw-alias-border-l1) 45%,var(--dsw-alias-brand-primary))}
.mp-input:focus{border-color:var(--dsw-alias-brand-primary);box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-brand-primary) 18%,transparent)}
/* 所问之事：多行文本，视觉与其他输入框一致 */
.mp-textarea{box-sizing:border-box;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-primary);border-radius:9px;padding:8px 11px;font-size:14px;outline:none;width:100%;min-width:0;resize:vertical;line-height:1.5;font-family:inherit;
  transition:border-color .14s,box-shadow .14s}
.mp-textarea:hover{border-color:color-mix(in srgb,var(--dsw-alias-border-l1) 45%,var(--dsw-alias-brand-primary))}
.mp-textarea:focus{border-color:var(--dsw-alias-brand-primary);box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-brand-primary) 18%,transparent)}
.mp-textarea.invalid{border-color:var(--dsw-alias-state-error-primary)}
/* 出盘后参数区只读：值还在、看得见，只是不能随手改——要改先点「修改参数」。
   缩进用的是面板自己那一套网格，这里只压视觉，不动布局。 */
.mp-panel.mp-locked .mp-input,.mp-panel.mp-locked .mp-textarea{opacity:.62;cursor:default}
.mp-panel.mp-locked .mp-input:hover,.mp-panel.mp-locked .mp-textarea:hover{border-color:var(--dsw-alias-border-l1)}
/* 勾选框只有 disabled、没有 readOnly，锁住后照样黑字可点 */
.mp-panel.mp-locked .mp-chk{cursor:default;opacity:.62}
/* ── 人格问卷：4 题一页，1–5 单选；题面与刻度说明都来自引擎 ── */
.mp-quiz-wrap{grid-column:1 / -1;display:flex;flex-direction:column;gap:6px}
.mp-quiz-top{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.mp-quiz-bar{flex:1 1 160px;min-width:110px;height:6px;border:1px solid var(--dsw-alias-border-l1);border-radius:999px;background:var(--dsw-alias-bg-layer-1);overflow:hidden}
.mp-quiz-bar i{display:block;height:100%;border-radius:999px;background:var(--dsw-alias-brand-primary);transition:width .18s ease}
.mp-quiz-count{font-size:12px;color:var(--dsw-alias-label-secondary);font-variant-numeric:tabular-nums;white-space:nowrap}
.mp-quiz-list{display:flex;flex-direction:column;gap:8px;margin-top:8px}
.mp-quiz-q{padding:10px 12px;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-bg-layer-1)}
.mp-quiz-qt{display:flex;gap:8px;align-items:baseline;font-size:13px;line-height:1.6;color:var(--dsw-alias-label-primary)}
.mp-quiz-qt b{flex:none;padding-top:1px;font:600 11px/1.4 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;letter-spacing:.04em;color:var(--dsw-alias-brand-primary)}
.mp-quiz-opts{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;margin-top:8px}
.mp-quiz-o{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:6px 4px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-secondary);cursor:pointer;text-align:center;
  transition:border-color .14s,background .14s,color .14s}
.mp-quiz-o input{position:absolute;inset:0;margin:0;opacity:0;cursor:pointer}
.mp-quiz-o b{font-size:13px;font-weight:600;color:var(--dsw-alias-label-primary);font-variant-numeric:tabular-nums}
.mp-quiz-o span{font-size:11px;line-height:1.3}
.mp-quiz-o:hover{border-color:var(--dsw-alias-brand-primary)}
.mp-quiz-o.on{border-color:transparent;background:var(--dsw-alias-brand-primary)}
.mp-quiz-o.on b,.mp-quiz-o.on span{color:var(--mp-on-brand,#fff)}
.mp-quiz-o:focus-within{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}
.mp-quiz-nav{display:flex;align-items:center;gap:8px;margin-top:10px;flex-wrap:wrap}
.mp-quiz-btn{padding:6px 14px;border-radius:8px;border:1px solid var(--dsw-alias-border-l1);background:transparent;color:var(--dsw-alias-label-primary);font-family:inherit;font-size:12.5px;cursor:pointer;min-height:32px}
.mp-quiz-btn:hover:not(:disabled){border-color:var(--dsw-alias-brand-primary)}
.mp-quiz-btn:disabled{opacity:.42;cursor:not-allowed}
.mp-quiz-btn.primary{border-color:transparent;background:var(--dsw-alias-brand-primary);color:var(--mp-on-brand,#fff);font-weight:600}
.mp-quiz-hint{margin-left:auto;font-size:12px;color:var(--dsw-alias-label-secondary);line-height:1.6}
/* 中医体质（P4）：九条转化分横条 + 40 分判定线；文字全部来自引擎，字体只负责排版 */
.mp-cs{border-radius:12px;overflow:hidden;background:var(--dsw-alias-bg-base,#fff);border:1px solid var(--dsw-alias-line-secondary,#ececf0)}
.mp-cs-h{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:10px 12px;border-bottom:1px solid var(--dsw-alias-line-secondary,#ececf0)}
.mp-cs-main{font-size:20px;font-weight:800;letter-spacing:.04em}
.mp-cs-meta{display:flex;flex-direction:column;gap:1px;flex:1 1 160px;min-width:0}
.mp-cs-meta b{font-size:13px;font-weight:600;line-height:1.5}
.mp-cs-meta i{font-size:12px;font-style:normal;color:var(--dsw-alias-label-secondary,#8b8f98)}
.mp-cs-count{font-size:12px;color:var(--dsw-alias-label-secondary,#8b8f98);white-space:nowrap}
.mp-cs-bars{display:flex;flex-direction:column;gap:5px;padding:10px 12px 8px}
.mp-cs-row{display:grid;grid-template-columns:52px 1fr 30px 52px;align-items:center;gap:8px;font-size:12px;line-height:1.4}
.mp-cs-row.main{font-weight:700}
.mp-cs-n{white-space:nowrap}
.mp-cs-track{position:relative;height:8px;border-radius:999px;background:var(--dsw-alias-fill-tertiary,#eceef2)}
.mp-cs-track i{display:block;height:100%;border-radius:999px;background:var(--dsw-alias-fill-quaternary,#c9cdd6)}
.mp-cs-track i.on{background:var(--dsw-alias-brand-primary,#3b6fe0)}
.mp-cs-tick{position:absolute;top:0;bottom:0;width:1px;background:var(--dsw-alias-label-tertiary,#b9bec9)}
.mp-cs-v{text-align:right;color:var(--dsw-alias-label-primary,#222)}
.mp-cs-l{color:var(--dsw-alias-label-secondary,#8b8f98);font-size:11px}
.mp-cs-sec{padding:2px 12px 6px;font-size:13px;line-height:1.7}
.mp-cs-sec em{display:inline-block;margin-right:6px;padding:0 6px;border-radius:4px;font-style:normal;font-size:11px;background:var(--dsw-alias-fill-tertiary,#f0f1f4);color:var(--dsw-alias-label-secondary,#666)}
.mp-cs-care{padding:4px 12px 8px;font-size:13px;line-height:1.7}
.mp-cs-care b{display:block;margin-bottom:2px}
.mp-cs-care ul{margin:0;padding-left:18px}
.mp-cs-note{padding:6px 12px 10px;font-size:12px;line-height:1.6;color:var(--dsw-alias-label-secondary,#8b8f98)}
.mp-cs-paper{padding:8px 12px;font-size:13px;line-height:1.7}
.mp-cs-paper ol{margin:6px 0;padding-left:20px}
.mp-cs-paper li{margin:2px 0}
.mp-cs-no{display:inline-block;min-width:22px;color:var(--dsw-alias-label-secondary,#9aa0a6);font-variant-numeric:tabular-nums}
.mp-cs-paper li em{margin-left:6px;font-style:normal;font-size:11px;color:var(--dsw-alias-label-secondary,#9aa0a6)}
.mp-cs-paper .mp-cs-h{display:flex;align-items:center;gap:10px;padding:0 0 6px}
.mp-cs-paper .mp-cs-h i{font-size:12px;font-style:normal;color:var(--dsw-alias-label-secondary,#8b8f98)}
.mp-cs-paper .mp-cs-count{font-size:12px;color:var(--dsw-alias-label-secondary,#8b8f98)}
.mp-cs-paper .mp-cs-note{font-size:12px;color:var(--dsw-alias-label-secondary,#8b8f98)}
.mp-btn{padding:8px 22px;border-radius:9px;border:none;background:var(--dsw-alias-brand-primary);color:var(--mp-on-brand,#fff);cursor:pointer;font-size:14px;font-weight:600;min-width:132px;
  box-shadow:0 10px 20px -14px var(--dsw-alias-brand-primary);transition:transform .14s,filter .14s,box-shadow .14s}
.mp-btn:hover{filter:brightness(1.06);transform:translateY(-1px)}
.mp-btn:active{transform:none;filter:brightness(.98)}
.mp-btn:disabled{opacity:.5;cursor:not-allowed;transform:none!important;filter:none!important}
.mp-btn.ghost:disabled:hover{background:transparent;color:var(--dsw-alias-label-secondary)}
.mp-btn.ghost{background:transparent;border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary);box-shadow:none}
.mp-btn.ghost:hover{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);filter:none}
.mp-seg{display:flex;width:100%;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;overflow:hidden;height:36px}
.mp-seg button{flex:1;padding:0 8px;background:transparent;border:none;color:var(--dsw-alias-label-secondary);font-size:13px;cursor:pointer}
.mp-seg button.on{background:var(--dsw-alias-brand-primary);color:var(--mp-on-brand,#fff)}
/* 奇门「换局规则」：fieldset + 原生 radio（语义优先，外观沿用面板浅色块） */
.mp-qmrule{grid-column:1 / -1;border:0;margin:0;padding:0;display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px}
.mp-qmrule legend{padding:0}
.mp-qmopts{display:flex;flex-wrap:wrap;gap:8px}
.mp-qmopt{display:inline-flex;align-items:center;gap:7px;padding:7px 12px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;font-size:13px;cursor:pointer;color:var(--dsw-alias-label-primary)}
.mp-qmopt input{accent-color:var(--dsw-alias-brand-primary);margin:0}
.mp-qmhelp{flex:1 1 100%;font-size:12.5px;color:var(--dsw-alias-label-secondary)}
.mp-qmhelp summary{cursor:pointer}
.mp-qmhelp p{margin:6px 0 0}
/* 奇门盘面事实：dt/dd 键值表，事实与结论分开 */
.relation{display:flex;flex-direction:column;gap:6px;margin:14px 0 0;padding:12px;background:var(--dsw-alias-bg-layer-2);border-left:3px solid var(--dsw-alias-brand-primary);border-radius:8px}
.relation__row{display:grid;grid-template-columns:96px minmax(0,1fr);gap:8px;align-items:baseline}
.relation__row dt{margin:0;font-size:12.5px;color:var(--dsw-alias-label-secondary)}
.relation__row dd{margin:0;font-size:13.5px;color:var(--dsw-alias-label-primary)}
.mp-hist{margin-bottom:14px}
.mp-hist-h{display:flex;align-items:center;justify-content:space-between;font-size:12px;color:var(--dsw-alias-label-secondary);margin-bottom:6px}
.mp-hist-clear{background:transparent;border:none;color:var(--dsw-alias-label-secondary);font-size:12px;cursor:pointer;padding:0}
.mp-hist-clear:hover{color:var(--dsw-alias-state-error-primary)}
.mp-hist-list{display:flex;gap:8px;flex-wrap:wrap}
.mp-hist-item{display:flex;align-items:baseline;gap:6px;padding:6px 10px;border-radius:9px;border:1px solid var(--dsw-alias-border-l1);background:transparent;color:var(--dsw-alias-label-primary);font-size:12px;cursor:pointer;max-width:100%}
.mp-hist-item:hover{border-color:var(--dsw-alias-brand-primary)}
.mp-hist-acts{display:flex;align-items:center;gap:10px}
.mp-hist-more{color:var(--dsw-alias-brand-primary)}
.mp-cases-layer{position:fixed;inset:0;z-index:60;display:flex;justify-content:flex-end;background:rgba(0,0,0,.28)}
.mp-cases-box{display:flex;flex-direction:column;width:min(540px,100vw);height:100%;background:var(--dsw-alias-bg-layer-1);border-left:1px solid var(--dsw-alias-border-l1)}
.mp-cases-h,.mp-cases-f{display:flex;align-items:center;gap:10px;padding:10px 16px;border:0 solid var(--dsw-alias-border-l1)}
.mp-cases-h{justify-content:space-between;border-bottom-width:1px;font-size:13.5px;color:var(--dsw-alias-label-primary)}
.mp-cases-f{border-top-width:1px}
.mp-cases-x{background:none;border:0;color:var(--dsw-alias-label-secondary);font-size:15px;cursor:pointer;line-height:1}
.mp-cases-tabs{display:flex;gap:6px;flex-wrap:wrap;padding:10px 16px 2px}
.mp-cases-list{flex:1;overflow:auto;padding:8px 12px 12px}
.mp-case{display:flex;align-items:center;gap:8px;padding:7px 10px;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;margin-bottom:8px}
.mp-case-main{flex:1;min-width:0;display:flex;align-items:baseline;gap:7px;background:none;border:0;color:var(--dsw-alias-label-primary);font-size:12.5px;text-align:left;cursor:pointer;padding:0}
.mp-case-main b{font-weight:600;flex:none}
.mp-case-main span{color:var(--dsw-alias-label-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.mp-case-main i{font-style:normal;color:var(--dsw-alias-label-secondary);opacity:.65;font-size:11px;flex:none;margin-left:auto}
.mp-case-sel{flex:none;background:none;border:1px solid var(--dsw-alias-border-l1);border-radius:6px;color:var(--dsw-alias-label-secondary);font-size:11px;padding:1px 2px;cursor:pointer}
.mp-case-del{flex:none;background:none;border:0;color:var(--dsw-alias-label-secondary);font-size:11px;cursor:pointer;opacity:.7}
.mp-case-del:hover{color:var(--dsw-alias-state-error-primary);opacity:1}
.mp-cases-tip{font-size:11px;color:var(--dsw-alias-label-secondary);line-height:1.5}
.mp-hist-item b{font-weight:600}
.mp-hist-item span{color:var(--dsw-alias-label-secondary)}
.mp-hist-item i{font-style:normal;color:var(--dsw-alias-label-secondary);opacity:.7;font-size:11px}.mp-hint{font-size:12.5px;color:var(--dsw-alias-label-secondary);line-height:1.7;margin:0 0 14px;padding-left:2px}
.mp-card{margin-top:18px;padding:16px 18px;border-radius:16px;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);
  box-shadow:0 1px 2px color-mix(in srgb,var(--dsw-alias-label-primary) 5%,transparent),0 18px 40px -32px color-mix(in srgb,var(--dsw-alias-label-primary) 42%,transparent)}
.mp-flat{margin-top:16px;padding:0;border:none;background:transparent;border-radius:0}
.mp-dim{color:var(--dsw-alias-label-secondary)}
.mp-err{margin-top:16px;padding:9px 14px;border-radius:8px;border-left:3px solid var(--dsw-alias-state-error-primary);background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 8%,transparent);color:var(--dsw-alias-state-error-primary);font-size:13px}
.mp-empty{margin-top:26px;padding:34px 24px;border:1px dashed var(--dsw-alias-border-l1);border-radius:12px;text-align:center;color:var(--dsw-alias-label-secondary);font-size:13px;line-height:2}
.mp-empty b{display:block;font-size:15px;color:var(--dsw-alias-label-primary);margin-bottom:6px;font-weight:600}
.mp-note{margin-top:12px;padding:9px 14px;border-radius:10px;font-size:12px;background:color-mix(in srgb,var(--dsw-alias-state-warning-primary) 14%,transparent);color:var(--dsw-alias-state-warning-primary)}
.mp-bar{display:flex;gap:8px;align-items:center;margin-top:14px}
/* 追问：输入 + 结果卡 */
.mp-askbox{display:flex;gap:8px;align-items:center;margin-top:12px}
.mp-askbox .mp-input{flex:1;min-width:0}
/* C3 桥替代：一排小芯片（完整提问 / 精简追问 / 参数 / 深链），桥不可用时就是主通道 */
.mp-bridge{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:8px}
.mp-bridge-lbl{font-size:11.5px;color:var(--dsw-alias-label-secondary)}
.mp-bridge .mp-chip{font-size:11.5px;padding:3px 9px}
.mp-fx{margin-top:10px}

.mp-verify,.mp-rect{margin-top:12px;padding:12px;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-bg-layer-2)}
.mp-verify-h{font-size:12px;font-weight:700;letter-spacing:.08em;color:var(--dsw-alias-label-secondary);margin-bottom:8px;display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}
.mp-verify-saved{font-weight:400;letter-spacing:0;font-size:11px;color:var(--dsw-alias-label-tertiary,#8a8f9a)}
.mp-verify-row{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12.5px;padding:3px 0}
.mp-verify-btns{display:flex;gap:4px}
.mp-chip{font-size:11.5px;padding:2px 8px;border-radius:999px;border:1px solid var(--dsw-alias-border-l1);background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer}.mp-chip.on{background:var(--dsw-alias-brand-primary);color:var(--mp-on-brand,#fff);border-color:transparent}
.mp-verify-foot{display:flex;align-items:flex-start;gap:8px;margin-top:8px;flex-wrap:wrap}
/* 反馈入口：常驻底部，低调但不隐藏；窄栏下按钮换行不挤压 */
.mp-fb{margin-top:26px;padding-top:12px;border-top:1px solid var(--dsw-alias-border-l1)}
.mp-fb-h{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.mp-fb-t{font-size:12px;color:var(--dsw-alias-label-secondary);flex:1;min-width:180px}
.mp-fb-b{margin-top:8px;font-size:11.5px;color:var(--dsw-alias-label-secondary);opacity:.85;line-height:1.7}
.mp-fb-note{color:var(--dsw-alias-brand-primary)}
/* 应验提示：低调一行，可关；说清只在本机，别给人「被收集」的感觉 */
.mp-nudge{margin-top:12px;padding:10px 12px;border-radius:10px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-secondary);font-size:12px;line-height:1.75}
.mp-nudge-x{margin-left:8px;padding:2px 8px;border-radius:6px;border:1px solid var(--dsw-alias-border-l1);background:transparent;color:var(--dsw-alias-label-secondary);font-family:inherit;font-size:11.5px;cursor:pointer}
.mp-nudge-x:hover{border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-brand-primary)}
.mp-verify-fit{font-size:12px;color:var(--dsw-alias-label-secondary);line-height:1.7;flex:1;min-width:0}
.mp-rect-row{display:flex;gap:6px;margin-bottom:6px}
.mp-rect-row .mp-input{flex:1;min-width:0}
.mp-rect-cand{font-size:12px;padding:5px 8px;border-radius:6px;background:var(--dsw-alias-bg-layer-1);margin-top:4px;color:var(--dsw-alias-label-secondary)}
.mp-rect-cand.best{border-left:3px solid var(--dsw-alias-brand-primary);color:var(--dsw-alias-label-primary)}
.mp-rect-err{color:var(--dsw-alias-label-secondary);font-size:12px}
.mp-checks{flex-direction:row;align-items:center;gap:7px;font-size:12.5px}
.mp-checks input{width:15px;height:15px;accent-color:var(--dsw-alias-brand-primary)}
/* 起卦类 tab 的「已自动取当前时刻」提示（.mp-hint 的补充行，不额外占横向空间） */
.mp-auto{margin:-8px 0 14px;padding-left:2px;font-size:12.5px;line-height:1.7;color:var(--dsw-alias-label-secondary)}
/* 结果头部的「起卦时刻」一行 */
.mp-cast{margin:0 0 14px;padding-left:2px;font-size:12.5px;line-height:1.7;color:var(--dsw-alias-label-secondary)}
.mp-cast b{color:var(--dsw-alias-label-primary);font-weight:600}
/* ── 窄屏 / 手机：网格降列，按钮占满 ──
   侧栏宽度不等于窗口宽度：面板常被拖到 600px 左右而宿主窗口仍是 1200px，
   用视口媒体查询会继续排四列，输入框被压成 117px、标签截断。
   改按 .mp-wrap 的容器宽度降列（容器查询见下方），媒体查询只保留给整页布局。 */
@container (max-width:860px){
  .mp-row{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@container (max-width:480px){
  .mp-row{grid-template-columns:1fr}
}
@media (max-width:720px){
  .mp-wrap{padding:14px 14px 36px}
  /* 19 个 tab 铺网格要占掉大半个首屏：窄屏改单行横滑，44px 触摸目标、滚动条藏起来 */
  .mp-tabs{display:flex;flex-wrap:nowrap;gap:8px;overflow-x:auto;overscroll-behavior-x:contain;margin:0 -14px 12px;padding:2px 14px 6px;scrollbar-width:none}
  .mp-tabs::-webkit-scrollbar{display:none}
  .mp-tab{flex:0 0 auto;min-height:44px;padding:10px 16px;font-size:13.5px;text-align:center}
  .mp-rc{min-height:36px}
  .mp-input,.mp-textarea{padding:10px 12px;font-size:16px;min-height:44px;height:auto}
  .mp-textarea{min-height:76px}
  .mp-quiz-q{padding:9px 10px}
  .mp-quiz-o{padding:8px 3px;min-height:50px}
  .mp-quiz-o span{font-size:10px}
  .mp-quiz-btn{flex:1 1 auto;min-height:44px}
  .mp-quiz-hint{flex-basis:100%;margin-left:0}
  .mp-actions{margin-top:12px}
  .mp-btn{width:100%;padding:12px;font-size:15px;min-height:46px;min-width:0}
  .mp-hint,.mp-auto,.mp-cast{font-size:12.5px}
  .mp-empty{margin-top:18px;padding:24px 16px;font-size:12.5px}
  .mp-bar{flex-wrap:wrap}
}
@media (max-width:420px){
  .mp-wrap{padding:12px 10px 32px}
  .mp-tabs{margin-left:-10px;margin-right:-10px;padding-left:10px;padding-right:10px}
  .mp-tab{font-size:13px;padding:9px 13px}
}
/* 键盘可达：面板里的按钮/链接都要有可见焦点环 */
:where(.mp-btn,.mp-tab,.mp-chip,.mp-hist-item,.mp-hist-clear,.mp-qmopt,.seg button):focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}
@media (prefers-reduced-motion:reduce){
  *,*::before,*::after{transition-duration:.001ms!important;animation-duration:.001ms!important}
}
`,{useState:D,useEffect:$a,useRef:gi}=Ft;function Co(o){return window.__PP.isoDateOk(o)}function fr(o){return window.__PP.normalizeDateText(o)}function xr(o){return window.__PP.maskDateText(o)}function Pn(o){const s=o.value||"",[T,se]=D(s),me=gi(s);$a(()=>{me.current=s,se(s)},[s]);const ie=()=>{const ce=T.trim();if(!ce){se(me.current),o.onInvalid&&o.onInvalid("");return}const pe=fr(ce);if(pe){me.current=pe,se(pe),pe!==s&&o.onChange(pe);return}se(me.current),o.onInvalid&&o.onInvalid(ce)};return d("input",{className:"mp-input",type:"text",inputMode:"numeric",autoComplete:"off",placeholder:"年-月-日，如 1990-05-12",value:T,onChange:ce=>{se(xr(ce.target.value))},onBlur:ie,onKeyDown:ce=>{ce.key==="Enter"&&(ce.preventDefault(),ie())}})}const an=4,Va=12,tn=5,Xa=27,On=45;let nn=null;function rn(){if(nn)return nn;let o=null;try{o=X.compute({system:"mbti"})}catch{o=null}const s=o&&o.questions||[];return s.length?(nn={total:o&&o.total||s.length,questions:s,scale:o&&o.scale||{}},nn):{total:0,questions:[],scale:{}}}function br(o){const{answers:s,page:T,onPick:se,onPage:me,onSubmit:ie,onClear:ce}=o,pe=rn(),Ae=Math.max(1,Math.ceil(pe.total/an)),Te=T*an,Ve=pe.questions.slice(Te,Te+an),Ie=s.filter(O=>O!=null).length,Ue=pe.total?Math.round(Ie/pe.total*100):0,ze=T>=Ae-1,re=Ie>=Va;return d("div",{className:"mp-quiz"},d("div",{className:"mp-quiz-top"},d("div",{className:"mp-quiz-bar","aria-hidden":"true"},d("i",{style:{width:Ue+"%"}})),d("span",{className:"mp-quiz-count"},`第 ${T+1} / ${Ae} 页 · 已答 ${Ie} / ${pe.total}`)),d("div",{className:"mp-quiz-list"},Ve.map((O,ee)=>{const de=Te+ee;return d("div",{key:O.id||de,className:"mp-quiz-q"},d("div",{className:"mp-quiz-qt"},d("b",null,String(de+1).padStart(2,"0")),d("span",null,O.text)),d("div",{className:"mp-quiz-opts",role:"radiogroup","aria-label":`第 ${de+1} 题`},[1,2,3,4,5].map(qe=>d("label",{key:qe,className:"mp-quiz-o"+(s[de]===qe?" on":"")},d("input",{type:"radio",name:`mpmbq${de}`,value:String(qe),checked:s[de]===qe,onChange:()=>se(de,qe)}),d("b",null,String(qe)),d("span",null,pe.scale[qe]||"")))))})),d("div",{className:"mp-quiz-nav"},d("button",{className:"mp-quiz-btn",disabled:T<=0,onClick:()=>me(-1)},"上一页"),ze?null:d("button",{className:"mp-quiz-btn",onClick:()=>me(1)},"下一页"),d("button",{className:"mp-quiz-btn primary",disabled:!re,onClick:ie},"看结果"),d("button",{className:"mp-quiz-btn",onClick:ce},"清空"),d("span",{className:"mp-quiz-hint"},re?`已够 ${Va} 题，可以看结果；答完 ${pe.total} 题会更准。`:`答满 ${Va} 题可先看结果（还差 ${Va-Ie} 题）。`)))}function hr(o){const{paper:s,answers:T,page:se,onPick:me,onPage:ie,onSubmit:ce,onClear:pe}=o;if(!s||!Array.isArray(s.questions))return d("div",{className:"mp-quiz"},d("div",{className:"mp-quiz-hint"},"正在加载问卷题面…"));const Ae=s.questions.length,Te=Math.max(1,Math.ceil(Ae/tn)),Ve=se*tn,Ie=s.questions.slice(Ve,Ve+tn),Ue=T.filter(de=>de!=null).length,ze=Ae?Math.round(Ue/Ae*100):0,re=se>=Te-1,O=Ue>=Xa,ee=de=>{const qe=(s.scale||[]).filter(Se=>Se&&Se.v===de)[0];return qe?qe.label:String(de)};return d("div",{className:"mp-quiz"},d("div",{className:"mp-quiz-top"},d("div",{className:"mp-quiz-bar","aria-hidden":"true"},d("i",{style:{width:ze+"%"}})),d("span",{className:"mp-quiz-count"},`第 ${se+1} / ${Te} 页 · 已答 ${Ue} / ${Ae}`)),d("div",{className:"mp-quiz-list"},Ie.map((de,qe)=>{const Se=Ve+qe;return d("div",{key:de.no||Se,className:"mp-quiz-q"},d("div",{className:"mp-quiz-qt"},d("b",null,String(Se+1).padStart(2,"0")),d("span",null,de.text)),d("div",{className:"mp-quiz-opts",role:"radiogroup","aria-label":`第 ${Se+1} 题`},[1,2,3,4,5].map(Ge=>d("label",{key:Ge,className:"mp-quiz-o"+(T[Se]===Ge?" on":"")},d("input",{type:"radio",name:`mpcsq${Se}`,value:String(Ge),checked:T[Se]===Ge,onChange:()=>me(Se,Ge)}),d("b",null,String(Ge)),d("span",null,ee(Ge))))))})),d("div",{className:"mp-quiz-nav"},d("button",{className:"mp-quiz-btn",disabled:se<=0,onClick:()=>ie(-1)},"上一页"),re?null:d("button",{className:"mp-quiz-btn",onClick:()=>ie(1)},"下一页"),d("button",{className:"mp-quiz-btn primary",disabled:!O,onClick:ce},"看结果"),d("button",{className:"mp-quiz-btn",onClick:pe},"清空"),d("span",{className:"mp-quiz-hint"},O?`已够 ${Xa} 题，可以看结果；答完 ${Ae} 题会更准。`:`答满 ${Xa} 题可先看结果（还差 ${Xa-Ue} 题）。`)))}class vr extends(Ft.Component||Object){constructor(s){super(s),this.state={err:null}}static getDerivedStateFromError(s){return{err:s}}componentDidCatch(s,T){console.error("[metaphysics] 面板渲染异常",s,T)}render(){if(!this.state.err)return this.props.children;const s=this.state.err,T=String(s&&s.stack||"").split(`
`).slice(0,14).join(`
`);return d("div",{className:"mp-wrap"},d("div",{className:"mp-panel"},d("div",{className:"mp-lbl"},"命理面板渲染出错——把下面这段发给我"),d("pre",{style:{whiteSpace:"pre-wrap",fontSize:12,lineHeight:1.5,maxHeight:320,overflow:"auto",margin:"8px 0"}},String(s&&s.message||s)+`

`+T),d("div",{className:"mp-lbl"},"环境：__PP "+typeof B+" · Engine "+typeof window.Engine+" · React "+typeof Ft+" · 版本 "+(typeof B=="object"&&B&&(window.__MP_VER||"?"))+(window.__MP_UNRELEASED?" · 未发版改动 "+window.__MP_UNRELEASED+" 项":""))))}}function yr(o){const s=o&&o.size?o.size:20,T=o&&o.active;return d("svg",{width:s,height:s,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.6,strokeLinecap:"round","aria-hidden":!0,style:{opacity:T?1:.72}},d("circle",{cx:12,cy:12,r:8.2}),d("path",{d:"M12 3.8a4.1 4.1 0 0 1 0 8.2 4.1 4.1 0 0 0 0 8.2"}),d("circle",{cx:12,cy:8,r:1.1,fill:"currentColor",stroke:"none"}),d("circle",{cx:12,cy:16,r:1.1,fill:"currentColor",stroke:"none"}))}const Ma=[{k:"ziwei",label:"紫微",timeLabel:"出生时刻",hint:"紫微斗数需要出生日期、时刻与性别；出生地只影响真太阳时修正。"},{k:"bazi",label:"八字",timeLabel:"出生时刻",hint:"四柱八字按节气与真太阳时定时柱，出生地越准，时柱越稳。"},{k:"liuyao",label:"六爻",timeLabel:"起卦时刻",hint:"六爻不需要出生时间：只用起卦当下的日辰定六神、月建定旺衰，卦由摇出。"},{k:"meihua",label:"梅花",timeLabel:"起卦时刻",hint:"梅花用起卦时刻的年月日时数成卦，也可直接给两个数字起卦；与出生时间无关。"},{k:"daliuren",label:"六壬",timeLabel:"起卦时刻",hint:"大六壬用起卦时刻的日干支、时支与月将起天地盘；同样与出生时间无关。"},{k:"qimen",label:"奇门",timeLabel:"起局时刻",hint:"奇门时家转盘：用起局时刻定节气、三元与局数；换局规则决定符头与节气如何对齐。"},{k:"hepan",label:"合盘",timeLabel:"你的出生时刻",hint:"合盘按「日主 + 夫妻宫 + 五行互补」看两个人的相处与互补，需要双方出生信息。"},{k:"tarot",label:"塔罗",timeLabel:"",hint:"塔罗不看时间，只记录抽牌时刻与你的提问。"},{k:"qian",label:"福签",timeLabel:"",hint:"每日福签按公历日期抽一支，同一天结果一致、不设重摇；签文为插件原创。"},{k:"guanyin",label:"灵签",timeLabel:"",hint:"观音灵签一百支，一事一签、可重摇；签诗按民间通行本录入，白话签意与建议为插件自撰。"},{k:"almanac",label:"黄历",timeLabel:"",hint:"黄历按公历日期查农历、干支、宜忌、时辰吉凶、二十八宿与吉神方位；只做本地计算。"},{k:"convert",label:"农历",timeLabel:"",hint:"公农历互转：公历生日可反查农历；只知道农历生日时，可转成公历再排盘。"},{k:"zeri",label:"择日",timeLabel:"",hint:"择日把区间内每天的建除宜忌与事项适配打分排序，并按属相排除冲煞日。"},{k:"xiaoliuren",label:"小六壬",timeLabel:"起课时刻",hint:"小六壬用农历月/日/时掐指，也可用三个随机数起课。"},{k:"star",label:"星座",timeLabel:"出生时刻（可选）",hint:"星座按真实太阳黄经取宫（与二十四节气同一套算法），不查日期表；换宫那天会标出两种可能。填了出生时刻才出月亮星座与月相，再填出生地才有上升星座。星级由日期哈希生成，是娱乐项。"},{k:"mbti",label:"人格",timeLabel:"",hint:"十六型人格是 24 道自我报告题的 MBTI 风格测算：4 题一页，按 1–5 打分，答满 12 题即可看结果；只作自我参照，不是官方量表。"},{k:"constitution",label:"体质",timeLabel:"",hint:"中医体质是九种体质各 5 题的自评问卷（共 45 题，1 没有 / 5 总是），按转化分判主次体质并给调养方向；不是医学诊断。"},{k:"wuyunliuqi",label:"运气",timeLabel:"",hint:"五运六气按大寒分年：中运、司天在泉、六步。"},{k:"taiyi",label:"太乙",timeLabel:"",hint:"太乙神数按积年推局：太乙落宫、八门、文昌、计神、始击、主客算与四将。"},{k:"trend",label:"人生K线",timeLabel:"出生时刻",hint:"人生 K 线按大运与流年十神给逐年运势分，画成走势图。"},{k:"fengshui",label:"风水",timeLabel:"",hint:"风水看八宅命卦、大游年四吉四凶与流年九宫飞星；也可按坐向看门主灶倾向，或按运与坐向排玄空下卦盘。"},{k:"name",label:"起名",timeLabel:"",hint:"起名按八字喜用匹配字库五行，可评估现有名字或生成候选名。"}];function Eo(o){return String(o).padStart(2,"0")}const Hn=["almanac","convert","zeri","xiaoliuren","qian","star","trend","fengshui","name","constitution","wuyunliuqi","taiyi"],ui=[{sys:"liuyao",label:"六爻",tip:"摇一卦：只用起卦当下定六神旺衰，所问之事写下面（必填）"},{sys:"meihua",label:"梅花",tip:"梅花易数：按起卦时刻的年月日时成卦，也可改成两个数字起卦"},{sys:"daliuren",label:"六壬",tip:"大六壬：按起卦时刻的日干支、时支与月将起天地盘"},{sys:"qimen",label:"奇门",tip:"奇门遁甲：时家转盘，默认拆补取局，可换超神接气/置闰"},{sys:"tarot",label:"塔罗",tip:"塔罗：不看时间，点一下就抽牌；牌阵在下面选"},{sys:"xiaoliuren",label:"小六壬",tip:"小六壬：按起课时刻推算，也可切报数起课"}],fi="mp.cast.open",wr=Array.isArray(window.__MPGroups)?window.__MPGroups:[],xi="mp.recent.tabs",bi="mp.first.view",hi=3;function Bt(o){return window.__PP.storeGet(o)}function Ut(o,s){window.__PP.storeSet(o,s)}const vi="mp.verify.v1",$r=12;function on(){const o=Bt(vi);return o&&typeof o=="object"?o:{}}function yi(o){Ut(vi,o)}const wi="mp.panel.result.v1",kr=6,zr=6,$i=5e5,jr=16e5;let sn=null,pn=null,ln=null;const Rn={computeHits:0,cacheHits:0};typeof window<"u"&&(window.__MPStats=Rn);function qr(o){return window.__PP.hash36(o)}function ki(){const o=Bt(wi);return o&&typeof o=="object"&&!Array.isArray(o)?o:{}}function Sr(o){if(!o)return null;const s=ki()[o];return s&&s.result&&s.result.r&&new Date(s.at).getYear()===new Date().getYear()?s:null}function Mr(o,s){if(!(!o||!s))try{if(JSON.stringify(s).length>$i)return;const T=ki();T[o]=s;const se=ce=>{try{return JSON.stringify(ce).length}catch{return $i}},me=Object.keys(T).sort((ce,pe)=>(T[ce].at||0)-(T[pe].at||0));let ie=me.reduce((ce,pe)=>ce+se(T[pe]),0);for(;me.length&&(me.length>zr||ie>jr);){const ce=me.shift();ie-=se(T[ce]),delete T[ce]}Ut(wi,T)}catch{}}function Nr(o){return window.__PP.dayLabel(o)}function dn(){return window.__PP.nowParts()}const Ar={ziwei:"birth",bazi:"birth",hepan:"birth",liuyao:"cast",meihua:"cast",daliuren:"cast",qimen:"cast",tarot:"none",almanac:"date",zeri:"date",star:"date",convert:"date",trend:"birth",fengshui:"birth",name:"birth",xiaoliuren:"cast",qian:"date",guanyin:"none",mbti:"none",constitution:"none",wuyunliuqi:"date",taiyi:"date"},zi={date:"1990-05-12",time:"14:30"},cn=o=>Ar[o]||"none",fa=window.__MPCore||{},Da=fa.needAsk||(o=>!1),be={ref:null,seats:[],seatOk:{},chipOn:!0,seatDisposers:[],contribution:"",keys:"",injectType:"",spec:"",errs:[],regs:0,mounted:0},Na={r:null,q:"",it:null,entry:null};let Wa="";function ji(){const o=[];return o.push("inputActions "+(be.ref?"已拿到":"未拿到")),o.push("渲染 "+be.mounted+" 次"),o.push("注册 "+be.regs+" 次"),o.push("inject "+(be.injectType||"?")),o.push("槽位 "+(be.spec||"?")),be.contribution&&o.push("贡献 "+be.contribution),be.errs.length&&o.push("错误："+be.errs.join(" / ")),"桥自检："+o.join("；")}function qi(o){if(be.errs.length>=3)return;const s=o&&o.message?String(o.message):String(o);be.errs.push(s.slice(0,90))}function Tr(o){if(!o)return null;const s=o.inputActions;if(s&&typeof s.setDraft=="function"&&typeof s.submit=="function")return s;const T=o.actions&&o.actions.input;return T&&typeof T.setDraft=="function"&&typeof T.submit=="function"?T:null}function Dn(o,s){const T=Tr(o);return $a(()=>{if(be.seats.indexOf(s)<0&&be.seats.push(s),be.keys=o?Object.keys(o).join(","):"",T){be.ref=T;try{window.__MPComposer=T}catch{}}return()=>{be.ref===T&&(be.ref=null)}},[T,s]),T}function Lr(){const o=Na.r;if(!o)return"";try{const s=X.askPrompt?X.askPrompt(o,{question:Na.q,interpret:Na.it}):null;return s&&s.text||String(o.summary||"")}catch{return String(o.summary||"")}}function Cr(o){return be.mounted+=1,Dn(o,"input.right")?d("button",{type:"button",className:"mp-chip ok",title:Na.r?"把上一张盘的摘要和问题发进对话窗":"先在侧栏「烛微命盘」里排一张盘",onClick:()=>{const T=Lr();T&&Mi(T)}},"命理·问"):d("span",{className:"mp-chip warn",title:"命理：已占住输入框槽位，但没拿到 inputActions；把这句话告诉作者"},"命理·未就绪")}function Si(o){return be.mounted+=1,Dn(o,"composer.dock"),null}function Er(o){return be.mounted+=1,Dn(o,"input.right"),null}function Mi(o){let s=be.ref;if(!s)try{s=window.__MPComposer||null}catch{s=null}return!s||typeof s.setDraft!="function"||typeof s.submit!="function"?!1:(s.setDraft(o),s.submit(),!0)}function _r(o){const s=o.kind==="ziwei"?B.ziweiHTML(o.r):o.kind==="bazi"?B.baziHTML(o.r,{chenggu:o.chenggu,marriage:o.marriage,life:o.life})+(o.trend?B.trendHTML(o.trend,{brief:!1}):""):o.kind==="meihua"?B.meihuaHTML(o.r):o.kind==="daliuren"?B.daliurenHTML(o.r):o.kind==="qimen"?B.qimenHTML(o.r)+B.qimenFactsHTML(o.r):o.kind==="hepan"?o.r.chart==="ziwei"?B.ziweiHepanHTML(o.r):B.hepanHTML(o.r):o.kind==="tarot"?B.tarotHTML(o.r):o.kind==="qian"?B.qianHTML(o.r):o.kind==="guanyin"?B.guanyinHTML(o.r):o.kind==="liuyao"?B.liuyaoHTML(o.r):o.kind==="almanac"?B.almanacHTML(o.r):o.kind==="zeri"?B.zeriHTML(o.r):o.kind==="trend"?B.trendHTML(o.r):o.kind==="name"?B.nameHTML(o.r):o.kind==="mbti"?B.mbtiHTML(o.r):o.kind==="constitution"?B.constitutionHTML(o.r):o.kind==="wuyunliuqi"?B.wuyunliuqiHTML(o.r):o.kind==="taiyi"?B.taiyiHTML(o.r):o.kind==="fengshui"?B.fengshuiHTML(o.r):o.kind==="xiaoliuren"?B.xiaoliurenHTML(o.r):o.kind==="star"?B.starHTML(o.r):o.kind==="convert"?B.convertHTML(o.r):B.quickHTML(o.r),T=s.startsWith('<section class="mp-br"')?s.indexOf("</section>"):-1,se=T<0?s:s.slice(T+10),me=T<0?"":s.slice(0,T+10);return se+B.plainHTML(o.r)+me}function Pr(o){const s=!!o.open,T=d("button",{type:"button",className:"mp-castrow-h","aria-expanded":s?"true":"false","aria-controls":"mp-castlist",onClick:o.onToggle,title:"展开六个占卜体系的起卦入口：点一个就切过去，并用当前时刻起卦"},d("span",{className:"mp-castrow-t"},"起卦"),d("span",{className:"mp-castrow-l"},s?"六个占卜体系，点一下就起":ui.map(se=>se.label).join(" · ")),d("i",{className:"mp-castrow-i","aria-hidden":"true"},s?"▴":"▾"));return s?d("div",{key:"cast",className:"mp-castrow open"},T,d("div",{key:"list",id:"mp-castlist",className:"mp-castlist"},ui.map(se=>d("button",{key:se.sys,type:"button",className:"mp-castchip"+(o.tab===se.sys?" on":""),"data-cast":se.sys,"aria-pressed":o.tab===se.sys?"true":"false",title:se.tip,onClick:()=>o.onCast(se.sys)},se.label))),o.hasResult?d("div",{key:"ask",className:"mp-castask"},d("button",{type:"button",className:"mp-castgo",onClick:o.onAsk,title:o.flash==="sent"?"已送进对话窗，回复在对话里":o.flash==="copied"?"对话入口没开，提问已复制到剪贴板：粘进对话窗回车即可":o.flash==="manual"?"对话入口没开，也拿不到剪贴板：改用下面「复制文字结果」":"把这张盘和所问之事发进 DSH 对话窗（与下面的「问进对话」同一个通路）"},o.flash==="sent"?"已送进对话":o.flash==="copied"?"已复制，去粘一下":o.flash==="manual"?"请点下面的「复制文字结果」":o.flash==="failed"?"发送失败，看底部提示":"把这张盘问进对话")):null):d("div",{key:"cast",className:"mp-castrow"},T)}function Or(){const o=!!be.seatLocked,[s,T]=D(()=>{if(o)return be.conversationSeats===!1?"off":be.chipOn===!1?"quiet":"on";const pe=Ti();return Li(pe)?Ci(pe)?"on":"quiet":"off"}),se=s!=="off",me=s==="quiet";return d("label",{className:"mp-chk mp-seat",title:o?"由宿主 profile 配置指定，要改请改 profile":me?"点一下关掉；现在是安静模式：座位在、输入条上不画按钮，重启生效":se?"点一下改成安静模式（不画按钮），再点一下关掉；重启生效":"点一下打开：输入条旁多一个「命理·问」；重启生效"},d("input",{type:"checkbox",checked:se,disabled:o,onChange:()=>{const pe=s==="on"?"quiet":s==="quiet"?"off":"on";T(pe);try{window.localStorage.setItem("metaphysics.conversationSeats",pe)}catch{}}}),se?me?" 对话入口：开（不画按钮）":" 对话入口：开":" 对话入口：关")}function Hr(){const[o,s]=D("ziwei"),[T,se]=D(!1),me=gi(o);$a(()=>{me.current=o},[o]);const[ie,ce]=D("1990-05-12"),[pe,Ae]=D("14:30"),[Te,Ve]=D(!1),[Ie,Ue]=D("female"),[ze,re]=D(""),[O,ee]=D("1992-08-15"),[de,qe]=D("10:00"),[Se,Ge]=D("female"),[Ja,a]=D(""),[Aa,Qa]=D("bazi"),[Ta,et]=D(!1),[lt,mn]=D("1990-01-01"),[Nt,Fa]=D("12:00"),[Ze,Ye]=D("male"),[dt,gn]=D(""),[at,un]=D("chaibu"),[ct,At]=D(!0),[Gt,Fn]=D(()=>{try{return window.localStorage.getItem("dsh-metaphysics/nudge-off")==="1"}catch{return!1}}),[La,mt]=D(!0),[gt,In]=D("same-day"),[Zt,Yt]=D(!1),[ka,fn]=D(""),[Kt,pa]=D(""),[Tt,xn]=D("");$a(()=>{if(!Tt)return;const n=setTimeout(()=>xn(""),2600);return()=>clearTimeout(n)},[Tt]);const[Lt,tt]=D(null),[,Ei]=D(0);$a(()=>{const n=g=>{if(!g.ctrlKey||!g.shiftKey||String(g.key||"").toLowerCase()!=="d")return;const z=window.__MPCompose;!z||!z.setDev||!z.devOn||(g.preventDefault(),z.setDev(!z.devOn()),Ei(A=>A+1))};return window.addEventListener("keydown",n),()=>window.removeEventListener("keydown",n)},[]);const[ut,nt]=D({}),[ft,it]=D(null),[xt,bt]=D(null),[ht,bn]=D([{year:"2019",kind:"career"},{year:"2022",kind:"love"}]),[vt,rt]=D(null),[Ia,Ct]=D("开业"),[Et,hn]=D("30"),[Ca,vn]=D(""),[De,yt]=D(""),[Ba,Ua]=D("solar2lunar"),[wt,yn]=D(""),[$t,_t]=D(!1),[la,kt]=D("time"),[zt,wn]=D(""),[za,ot]=D(""),[Ea,$n]=D(""),[Pt,kn]=D(()=>new Array(rn().total).fill(null)),[Bn,zn]=D(0),[jt,Un]=D(null),[Ot,jn]=D(()=>new Array(On).fill(null)),[Vt,Xt]=D(0),[Wt,qn]=D("60"),[Fe,Ga]=D("natal"),[st,Ht]=D("9"),[qt,Sn]=D("子"),[Rt,Mn]=D("午"),[ma,Jt]=D("assess"),[Za,Ya]=D("李"),[xa,Nn]=D(""),[Dt,An]=D("6"),[e,t]=D(!1),[r,p]=D(""),[i,l]=D(null),[c,m]=D(!1),[f,x]=D(""),[w,C]=D(""),[$,k]=D(null);$a(()=>{const n=document.querySelector(".mp-panel");if(!n)return;const g=!!i&&!c&&o!=="guanyin";n.classList.toggle("mp-locked",g),B&&B.lockParams&&B.lockParams(n,g)},[i,c,o]);const[Y,S]=D(()=>cr()),[U,E]=D(()=>Bt(bi)==="flat"?"flat":"group"),[ae,G]=D(()=>{const n=Bt(xi);return Array.isArray(n)?n:[]}),[te,L]=D({}),[M,N]=D(null),[b,ye]=D(()=>B.profilesLoad()),[we,$e]=D(null),[_e,J]=D(""),[Me,q]=D(""),[P,j]=D(""),[ke,ge]=D(!1),[_,Z]=D("three"),[W,y]=D(""),[K,he]=D("general");function R(){return ka.trim()||(i&&(Da(i.kind)||i.kind==="guanyin")?String(W||"").trim():"")}$a(()=>{i&&i.r&&(Na.r=i.r,Na.q=R(),Na.it=i.it||null);const n=i&&i.it;n&&n.error&&!en.has(n.errorId||n.error)&&(en.size>40&&en.clear(),en.add(n.errorId||n.error),console.warn("[metaphysics] 解读未生成 "+(n.errorId||""),n.error))},[i,ka,W]);const[ue,Be]=D(null),[Xe,ga]=D(Bt(fi)===!0),[ba,Ee]=D(!1),[sa,We]=D("time"),[ha,Je]=D(""),[_a,va]=D(""),[ja,Pa]=D(""),[na,Ke]=D(""),[da,v]=D({birth:null,cast:null}),I=Ma.find(n=>n.k===o)||Ma[0],fe=o==="bazi"||o==="ziwei"||o==="hepan"||o==="trend"||o==="fengshui"||o==="name",u=cn(o),H=!(o==="meihua"&&sa==="number"),ne=fe||o==="star",Q=o!=="tarot"&&o!=="mbti"&&o!=="constitution"&&o!=="guanyin"&&H,ve=Q&&(u!=="date"||o==="star"),xe=ve,oe=async(n,g,z,A)=>{const h=n||o,le=z||sa,Ne=h==="bazi"||h==="trend",ta=A&&typeof A.hourUnknown=="boolean"?A.hourUnknown:Te,Re=g||(Ne&&ta?{date:ie,time:"12:00"}:{date:ie,time:pe}),Oa=A&&A.gender?A.gender:Ie,ua=A&&typeof A.address=="string"?A.address:ze,wa=A&&typeof A.trueSolar=="boolean"?A.trueSolar:ct,ea=A&&typeof A.lateZi=="boolean"?A.lateZi:La,Ha=A&&typeof A.lines=="string"?A.lines:r,Sa=A&&typeof A.question=="string"?A.question:W,Xn=Mt(),Ji=++ca,St=()=>Ji!==ca;k(null),j("");try{let pt=0,Qi=null;ge(!0);try{const V=h==="star"&&(ua.trim()||Re&&Re.time)?"astro":h;await It(V);const ia=window.__MP_LAST_LOAD;pt=ia&&typeof ia.ms=="number"?ia.ms:Mt()-Xn,Qi=ia&&typeof ia.cached=="boolean"?ia.cached:null}catch(V){if(St())return;q(V&&V.message?V.message:String(V)),l(null);return}finally{St()||ge(!1)}if(St())return;const Wn=`${Re.date}T${Re.time}`,F={system:h};if(F.shadow=h!=="mbti"&&h!=="constitution"&&h!=="guanyin",F.trace=h==="liuyao"||h==="bazi"||h==="ziwei"||h==="qimen"||h==="daliuren",h!=="tarot"&&h!=="guanyin"&&(F.datetime=h==="star"?Re&&Re.time?`${Re.date}T${Re.time}`:Re.date:Wn),h==="almanac"&&(F.monthGrid=!0),h==="star"&&ua.trim())try{const V=X.resolveAddress(ua.trim());V&&typeof V.lon=="number"&&(F.geo={lon:V.lon,lat:V.lat},F.address=ua.trim())}catch(V){console.error("[metaphysics] 星座地址解析失败，按无出生地处理",V)}if(h==="bazi"||h==="ziwei"||h==="hepan"||h==="trend"){if(F.gender=Oa,F.trueSolar=wa,ua.trim()){F.address=ua.trim();try{const V=await X.geocodeAddress(F.address,{online:e});V&&typeof V.lon=="number"&&(F.longitude=V.lon,F.geo=V)}catch(V){console.error("[metaphysics] 地址解析失败，退回内置表",V)}if(St())return}(h==="bazi"||h==="ziwei")&&(F.cross=Zt),F.lateZi=ea,Ne&&ta&&(F.hourUnknown=!0)}if(h==="liuyao"){const V=fa.parseLines(Ha);V.lines?F.lines=V.lines:V.warning&&j(V.warning)}if(h==="qimen"&&(F.juMethod=at,F.lateZiHourMode=gt,F.direction=K),h==="bazi"&&(F.verifyPast=6),h==="zeri"){F.startDate=Re.date,F.task=Ia,F.days=Number(Et)||30,Ca&&(F.shengXiao=Ca);const V=De.split(/[,，、\s]+/).filter(Boolean);V.length&&(F.candidates=V)}if(h==="xiaoliuren")if(F.mode=la,la==="number"){const V=[zt,za,Ea].map(ia=>String(ia??"").trim());if(V.some(ia=>ia===""||!Number.isFinite(Number(ia)))){q("报数起课要三个数，1 到 99 随口报就行，比如 7、13、29。"),l(null);return}F.num1=Number(V[0]),F.num2=Number(V[1]),F.num3=Number(V[2])}else{F.date=Re.date;const V=Number(String(Re.time).split(":")[0]);F.hour=Number.isFinite(V)?V:12}if(h==="mbti"){delete F.datetime;const V=Pt.slice();for(;V.length&&V[V.length-1]==null;)V.pop();V.length&&(F.answers=V)}if(h==="constitution"&&(delete F.datetime,F.answers=Ot.slice()),h==="trend"&&Ne&&ta&&(F.hourUnknown=!0),h==="trend"&&(F.toAge=Number(Wt)||60),h==="fengshui"&&(F.action=Fe,Fe==="natal"?F.gender=Oa:(F.sitting=qt,F.facing=Rt,delete F.datetime,Fe==="xuankong"&&(F.period=Number(st)||9))),h==="name"){if(F.action=ma,F.surname=Za.trim(),!F.surname||ma==="assess"&&!xa.trim()){q(ma==="assess"?"起名要先填姓和名，一个字也行。":"起名要先填姓。"),l(null);return}ma==="generate"?(F.gender=Oa,F.limit=Number(Dt)||6,F.trueSolar=wa,F.lateZi=ea):(F.givenName=xa.trim(),(!Re.date||!Re.time)&&delete F.datetime)}if(h==="convert")if(F.system="convert",Ba==="lunar2solar"){const V=/^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(wt).trim());if(!V){q("农历日期要按「年-月-日」填，例如 2026-9-17；闰月单独勾选。"),l(null);return}F.mode="lunar2solar",F.lunarYear=Number(V[1]),F.lunarMonth=Number(V[2]),F.lunarDay=Number(V[3]),F.isLeapMonth=$t,delete F.datetime}else F.mode="solar2lunar";if(h==="tarot"&&(F.spread=_),h==="guanyin"){const V=A&&A.draw;V?(V.seed!==void 0&&(F.seed=V.seed),V.except!==void 0&&(F.except=V.except),V.no!==void 0&&(F.no=V.no)):(F.seed=Date.now()+Math.random(),i&&i.kind==="guanyin"&&i.r&&i.r.slip&&(F.except=i.r.slip.no)),Sa.trim()&&(F.question=Sa.trim())}if(h==="hepan"&&(F.chart=Aa,F.partner={datetime:`${O}T${de}`,gender:Se,address:Ja.trim()||void 0,trueSolar:wa},Ta&&(F.partner2={datetime:`${lt}T${Nt}`,gender:Ze,address:dt.trim()||void 0,trueSolar:wa})),Da(h)){if(!Sa.trim()){q("请先填写「所问之事」——一句话即可，例如：今年是否适合换工作？"),Ee(!0),l(null);return}Ee(!1),F.question=Sa.trim(),h==="liuyao"&&(F.direction=K)}if(h==="meihua"&&(F.mode=le,le==="number")){if(ha.trim()===""||_a.trim()===""){q("数字起卦需要填两个数（第一个数定上卦、第二个数定下卦）。"),l(null);return}if(F.upper=Number(ha),F.lower=Number(_a),!Number.isFinite(F.upper)||!Number.isFinite(F.lower)){q("两个数都要是数字，例如 17 和 29。"),l(null);return}ja!==""&&(F.changing=Number(ja))}h==="trend"&&!F.asOf&&fa.todayStamp&&(F.asOf=fa.todayStamp());const er=qr(`${kr}|${JSON.stringify(F)}`),En=h==="guanyin"?null:Sr(er);if(En&&En.result&&En.result.kind===h){if(St())return;Rn.cacheHits++,l(En.result),m(!1),k({engineMs:pt,computeMs:0,cached:!0,totalMs:Mt()-Xn,renderMs:null}),tt(null),bt(null),nt({}),rt(null),q(""),Ke("");return}const So=Mt();Rn.computeHits++;const Ra=X.compute(F),Mo=Mt()-So;let Jn=null;try{Jn=B.shadowTrack?B.shadowTrack(Ra):null}catch{Jn=null}let Qn=null;if(h==="bazi"&&!ta){if(!X.buildChenggu){try{await It("chenggu")}catch{}if(St())return}if(X.buildChenggu)try{Qn=X.buildChenggu({year:Number(Re.date.slice(0,4)),month:Number(Re.date.slice(5,7)),day:Number(Re.date.slice(8,10)),hour:Number(Re.time.slice(0,2)),minute:Number(Re.time.slice(3,5)),lateZi:ea})}catch{Qn=null}}let ei=null;if(h==="bazi"&&X.buildMarriage)try{ei=X.buildMarriage(Ra)}catch{ei=null}let ai=null;if(h==="bazi"&&X.buildFacets)try{ai=X.buildFacets(Ra)}catch{ai=null}let ti=null;if(h==="bazi")try{ti=X.compute({system:"trend",datetime:Wn,gender:Oa,toAge:100,trueSolar:wa,lateZi:ea,...fa.todayStamp?{asOf:F.asOf||fa.todayStamp()}:{},...F.dst!==void 0?{dst:F.dst}:{},...F.address?{address:F.address}:{},...typeof F.longitude=="number"?{longitude:F.longitude}:{},...F.geo?{geo:F.geo}:{}})}catch{ti=null}let ni=null;if(X.caliberCompare)try{ni=X.caliberCompare(F)}catch{ni=null}const No=Da(h)||h==="qimen"?{question:Da(h)?Sa.trim():"",direction:K}:void 0,aa=X.interpret?X.interpret(Ra,No):null;if(aa&&Ra.cross&&X.crossSection&&(aa.sections=[...aa.sections||[],X.crossSection(Ra.cross)]),aa&&h==="bazi"&&X.buildFullRead)try{let V=null;try{V=X.compute({system:"ziwei",datetime:Wn,gender:Oa,trueSolar:wa})}catch{V=null}aa.fullRead=X.buildFullRead(Ra,{zw:V,editions:"both"}),typeof window<"u"&&window.__MP_DBG&&console.info("[mp-fr]",JSON.stringify({pl:aa.fullRead&&typeof aa.fullRead.platesPlain,len:aa.fullRead&&aa.fullRead.platesPlain?aa.fullRead.platesPlain.length:-1,ed:aa.fullRead&&aa.fullRead.editions,pc:aa.fullRead&&aa.fullRead.plateCount}))}catch{aa.fullRead=null}if(aa&&h==="ziwei"&&X.buildZiweiFullRead)try{aa.fullRead=X.buildZiweiFullRead(Ra,{editions:"both"})}catch{aa.fullRead=null}const Ao=cn(h)==="cast"&&(h!=="meihua"||le==="time"),ar={kind:h,r:Ra,it:aa,at:Re,timed:Ao,trend:ti,caliber:ni,shadowDiff:Jn,chenggu:Qn,marriage:ei,life:ai,gender:Oa,address:ua,trueSolar:wa,lateZi:ea};l(ar),m(!1),h!=="guanyin"&&Mr(er,{result:ar,at:Date.now()});const tr=V=>{typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>V>1?tr(V-1):nr()):setTimeout(nr,0)},nr=()=>{Ji===ca&&k({engineMs:pt,computeMs:Mo,cached:Qi,totalMs:Mt()-Xn,renderMs:null})};if(tr(2),tt(null),bt(null),nt({}),rt(null),q(""),Ke(""),h!=="tarot"&&h!=="guanyin"&&h!=="mbti"&&h!=="constitution"){const V=!!(Ne&&ta),ia={kind:h,date:Re.date,time:V?"":Re.time,hourUnknown:V,gender:Oa,address:ua,trueSolar:wa,lateZi:ea,lines:h==="liuyao"?Ha:"",question:Da(h)?Sa.trim():"",direction:K,spread:_,mhMode:le,upper:ha,lower:_a,changing:ja,...h==="qimen"?{qimenRule:at,qLateZi:gt}:{},...h==="zeri"?{task:Ia,days:Et,shengXiao:Ca,zCand:De}:{},...h==="xiaoliuren"?{xlrMode:la,num1:zt,num2:za,num3:Ea}:{},...h==="trend"?{toAge:Wt}:{},...h==="fengshui"?{fsMode:Fe,fsPeriod:st,sitting:qt,facing:Rt}:{},...h==="name"?{nnMode:ma,surname:Za,givenName:xa,limitN:Dt}:{},...h==="convert"?{convMode:Ba,lunarDate:wt,leapMonth:$t}:{},...h==="hepan"?{hpChart:Aa,partnerDate:O,partnerTime:de,partnerGender:Se,partnerAddress:Ja,thirdOn:Ta,p2Date:lt,p2Time:Nt,p2Gender:Ze,p2Address:dt}:{},label:gr(h,Ra),at:Date.now()};S(To=>{const ir=[ia,...To.filter(Lo=>!mr(Lo,ia))].slice(0,20);return mi(ir),ir}),h!=="tarot"&&h!=="guanyin"&&h!=="mbti"&&h!=="constitution"&&(Na.entry=ia),Ki(!1)}}catch(pt){if(St())return;q(pt&&pt.message?pt.message:String(pt)),l(null)}},Le=async n=>{const g=cn(n),z=++ca;if(q(""),n==="mbti"){j(""),ge(!0);try{await It(n)}catch(h){z===ca&&q(h&&h.message?h.message:String(h))}finally{z===ca&&ge(!1)}if(z!==ca)return;s(n),Pt.filter(h=>h!=null).length>=Va?oe(n):l(null);return}if(n==="constitution"){j(""),ge(!0);try{if(await It(n),z===ca&&!jt){const h=X.compute({system:"constitution"});h&&h.paper&&Un(h)}}catch(h){z===ca&&q(h&&h.message?h.message:String(h))}finally{z===ca&&ge(!1)}if(z!==ca)return;s(n),Ot.filter(h=>h!=null).length>=Xa?oe(n):l(null);return}if(s(n),n==="guanyin"){l(null);return}if(g==="none"){oe(n);return}const A=da[g]||(g==="star"?{date:dn().date,time:""}:g==="cast"||g==="date"?dn():{date:zi.date,time:zi.time});ce(A.date),Ae(A.time),oe(n,A)},Pe=n=>{Ma.some(g=>g.k===n)&&G(g=>{const z=(g||[]).filter(h=>h&&h.tab&&h.tab!==n),A=[{tab:n,at:Date.now()}].concat(z).slice(0,hi);return Ut(xi,A),A})},Ce=n=>{const g=n==="flat"?"flat":"group";E(g),Ut(bi,g)},Oe=n=>{Pe(n),Le(n)},oa=()=>{const n=!Xe;ga(n),Ut(fi,n)},Qe=n=>{Oe(n)},He=n=>{ce(n),u!=="none"&&v(g=>Object.assign({},g,{[u]:{date:n,time:pe}}))},Ka=n=>{Ae(n),u!=="none"&&v(g=>Object.assign({},g,{[u]:{date:ie,time:n}}))},_i=()=>{const n=dn();ce(n.date),Ae(n.time),u!=="none"&&v(g=>Object.assign({},g,{[u]:null})),oe(o,n)},qa=()=>{if(o==="mbti"){const n=Pt.filter(g=>g!=null).length;if(n<Va){j(`先答满 ${Va} 题再看结果（现答 ${n} 题，还差 ${Va-n} 题）。`);return}oe(o);return}if(o==="constitution"){const n=Ot.filter(g=>g!=null).length;if(n<Xa){j(`先答满 ${Xa} 题再看结果（现答 ${n} 题，还差 ${Xa-n} 题）。`);return}oe(o);return}if(u==="cast"&&!da[u]){const n=dn();ce(n.date),Ae(n.time),oe(o,n);return}oe(o)},Pi=()=>{if(T)return;if(!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion:reduce)").matches)){qa();return}se(!0),window.setTimeout(()=>{se(!1),(me.current==="qian"||me.current==="guanyin")&&qa()},1050)},Ur=()=>{const n={date:"1990-05-12",time:"14:30"};s("bazi"),Ue("male"),re("河北石家庄"),v(g=>Object.assign({},g,{birth:n})),ce(n.date),Ae(n.time),oe("bazi",n,null,{gender:"male",address:"河北石家庄"})},Oi=n=>{We(n),oe(o,{date:ie,time:pe},n)},Gr=()=>!!(window.matchMedia&&window.matchMedia("(max-width: 640px)").matches),Gn=()=>ue===null?Gr():ue,Tn=(n,g,z)=>{if(!g)return;const A=le=>{n.textContent=le?"已复制":"复制失败",setTimeout(()=>{n.textContent=z},1400)},h=()=>{try{const le=document.createElement("textarea");le.value=g,le.setAttribute("readonly",""),le.style.position="fixed",le.style.opacity="0",document.body.appendChild(le),le.select();const Ne=!!(document.execCommand&&document.execCommand("copy"));return document.body.removeChild(le),Ne}catch{return!1}};try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(g).then(()=>A(!0),()=>A(h()));return}}catch{}A(h())},Zr=n=>Tn(n,n.getAttribute("data-shadow-copy")||"","复制 ID"),Yr=n=>Tn(n,n.getAttribute("data-handle-copy")||"","复制句柄"),Kr=n=>{const g=n.closest(".mp-trace-layer")||document.getElementById("mp-trace-layer"),z=g&&g.querySelector("[data-trace-md]");Tn(n,z?z.value:"","复制 Markdown")},Vr=()=>{try{return String(location.href).split("#")[0]}catch{return""}},Xr=()=>{if(!i||!i.r)return null;try{return X.askPackages?X.askPackages(i.r,{question:R(),interpret:i.it,base:Vr()}):null}catch{return null}},Hi=[["full","复制提问","完整提问：盘面摘要 + 阅读层次 + 回答骨架，粘进任何对话窗都能用"],["brief","复制精简","一句话版：体系 + 盘号 + 你的问题，够助手认出是哪张盘"],["structured","复制参数","结构化参数（JSON）：助手可直接照 args 调 compute，不必解析自然语言"],["link","复制深链","深链：把这张盘的参数编进链接，打开即还原同一张盘（换台机器、发给朋友都行）"]],Wr=(n,g)=>{const z=Xr();if(!z){pa("还没有可以复制的盘：先排一张。");return}const A=n==="link"?z.link:z[n];if(!A){pa(n==="link"?"这张盘没拿到盘号（随机抽牌只复现参数、不复现牌面），深链做不出来；用「复制提问」那一档。":"这一档暂时是空的，换一档试试。");return}Tn(g,A,Hi.find(h=>h[0]===n)[1]),n==="link"&&pa("深链已复制：打开就还原这张盘，也可以直接发给别人。链接里是编码不是加密，别公开贴。")},Jr=()=>{const n=document.getElementById("mp-trace-layer");if(!n)return;n.classList.add("open"),n.setAttribute("aria-hidden","false");const g=n.querySelector("[data-trace-close]");g&&g.focus&&g.focus()},Ri=()=>{const n=document.getElementById("mp-trace-layer");if(!n)return;n.classList.remove("open"),n.setAttribute("aria-hidden","true");const g=document.querySelector("[data-trace-open]");g&&g.focus&&g.focus()},Qr=n=>{if(n.target&&n.target.closest?n.target.closest("[data-lq-again]"):null){qa();return}const z=n.target&&n.target.closest?n.target.closest("[data-shadow-copy]"):null;if(z){Zr(z);return}const A=n.target&&n.target.closest?n.target.closest("[data-handle-copy]"):null;if(A){Yr(A);return}if(n.target&&n.target.closest?n.target.closest("[data-trace-open]"):null){Jr();return}const le=n.target&&n.target.closest?n.target.closest("[data-trace-copy]"):null;if(le){Kr(le);return}if(n.target&&n.target.closest?n.target.closest("[data-mp-askcopy]"):null){to();return}if(n.target&&n.target.closest?n.target.closest("[data-trace-close]"):null){Ri();return}const Re=n.target&&n.target.closest?n.target.closest("[data-go-almanac]"):null;if(Re){const ea=Re.getAttribute("data-go-almanac-date");ea&&ce(ea),s("almanac");return}const Oa=n.target&&n.target.closest?n.target.closest("[data-alm-date]"):null;if(Oa){const ea=Oa.getAttribute("data-alm-date");ea&&(ce(ea),oe("almanac",{date:ea,time:pe}));return}const ua=n.target&&n.target.closest?n.target.closest(".mp-it-head"):null;if(ua){const ea=ua.closest(".mp-it");if(!ea)return;const Ha=!ea.classList.contains("folded");ea.classList.toggle("folded",Ha),ua.setAttribute("aria-expanded",Ha?"false":"true");const Sa=ua.querySelector(".mp-it-hint");Sa&&(Sa.textContent=Ha?"点击展开":"点击收起"),Be(Ha);return}const wa=n.target&&n.target.closest?n.target.closest("[data-fold-all]"):null;if(wa){const ea=wa.getAttribute("data-fold-all")==="1",Ha=wa.closest(".mp-it-secs");Ha&&Ha.querySelectorAll("details.mp-fold").forEach(Sa=>{Sa.open=ea})}},Di=(n,g)=>{if(!i||!(Da(o)||o==="qimen"))return;const z={question:Da(o)?(g===void 0?W:g).trim():"",direction:n===void 0?K:n},A=X.interpret?X.interpret(i.r,z):null;let h=i.r;if((o==="liuyao"||o==="qimen")&&h&&h.trace&&X.buildTrace)try{const le=o==="liuyao"?X.buildTrace(h,{direction:z.direction,gender:h.useGod&&h.useGod.gender||"male",refresh:!0}):X.buildTrace(h,{direction:z.direction});le&&(h=Object.assign({},h,{trace:le}))}catch{}l(Object.assign({},i,{r:h,it:A}))},eo=n=>{if(!n||!n.timed||!n.at)return"";const g=/^\d{4}-\d{2}-\d{2}$/.test(String(n.at.date))?n.at.date:"",z=/^\d{2}:\d{2}(:\d{2})?$/.test(String(n.at.time))?String(n.at.time).slice(0,5):"";return!g||!z?"":`<div class="mp-cast">起卦时刻：<b>${g} ${z}</b>　（来自你的本机时间，点「此刻」可重新取当下）</div>`},ao=()=>{try{const n=i&&i.r?X.renderText?X.renderText(i.r):i.r.summary||"":"";if(!n)return;const g=()=>{try{const A=document.createElement("textarea");A.value=n,A.setAttribute("readonly",""),A.style.cssText="position:fixed;left:-9999px;top:0",document.body.appendChild(A),A.select();const h=!!(document.execCommand&&document.execCommand("copy"));return A.remove(),h}catch{return!1}},z=A=>Ke(A?"已复制":"复制失败");if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(n).then(()=>z(!0),()=>z(g()));return}z(g())}catch{Ke("复制失败")}},to=()=>{if(!i||!i.r||!window.Engine||!window.Engine.buildEventPrompt)return;const n=fa&&fa.kindOfDirection?fa.kindOfDirection(K):"other";let g;try{g=window.Engine.buildEventPrompt(i.r,{question:(W||"").trim(),kind:n,gender:Ie,timeKnown:!0})}catch{g=null}g&&g.text&&navigator.clipboard.writeText(g.text).then(()=>Ke("已复制问事提示"),()=>Ke("复制失败"))},Fi=()=>{if(!(!i||!i.r)){if(!ka.trim()){j("先写一句要问的，再点追问");return}try{tt(X.followup?X.followup(i.r,ka.trim()):null)}catch(n){tt({question:ka.trim(),ok:!1,answer:"追问失败："+(n&&n.message?n.message:n),evidence:[],confidence:"弱"})}}},Ii=()=>{if(!i||!i.r)return"none";try{const n=X.askPrompt?X.askPrompt(i.r,{question:R(),interpret:i.it}):null,g=n&&n.text?n.text:String(i.r.summary||"");if(Mi(g))return pa("已发到对话窗，往下看回复。"),"sent";const z="（"+ji()+"）";return navigator.clipboard&&navigator.clipboard.writeText?(navigator.clipboard.writeText(g).then(()=>pa("对话输入框还没就绪"+z+"，已复制提问；粘进对话窗回车即可。"),()=>pa("对话输入框还没就绪"+z+"，复制也没成功；先点「复制文字结果」再贴。")),"copied"):(pa("对话输入框还没就绪"+z+"；先点「复制文字结果」再贴进对话窗。"),"manual")}catch(n){return pa("发到对话窗失败："+(n&&n.message?n.message:n)),"failed"}},no=()=>{const n=[],g=window.__MP_VER||"未知";n.push("# 命理插件反馈"),n.push(""),n.push("## 我遇到的情况"),n.push(""),n.push("（在这里写一句就好：哪里不对 / 读不懂哪一段 / 算得和别人不一样 / 想加什么。下面这些是自动带的复现信息，不用改。）"),n.push(""),n.push("## 复现信息"),n.push(""),n.push("- 插件版本：v"+g);{const Ne=Number(window.__MP_UNRELEASED)||0;Ne&&n.push("- 未发版改动："+Ne+" 项（版本号未变，说明这份产物比 v"+g+" 新）")}const z=Ma.find(Ne=>Ne.k===o)?.label||o;if(n.push("- 体系："+z+(z===o?"":"（"+o+"）")),W&&n.push("- 所问之事："+W),K&&K!=="general"){const Ne=(Array.isArray(X.DIRECTIONS)?X.DIRECTIONS:[]).find(ta=>ta.key===K);n.push("- 询问方向："+(Ne?Ne.label:K))}n.push(""),n.push("### 输入"),n.push(""),n.push("```");const A=cn(o);o!=="tarot"&&o!=="mbti"&&o!=="constitution"&&!(o==="meihua"&&sa==="number")&&(n.push(`日期：${ie}`),A!=="date"&&n.push(`时刻：${Te?"（未知，按三柱排）":pe}`),A==="birth"&&(n.push(`性别：${Ie==="male"?"男":"女"}`),ze&&n.push(`出生地：${ze}`),n.push(`真太阳时：${ct?"开":"关"}　晚子时换日：${La?"开":"关"}`)),o==="qimen"&&n.push(`奇门取局：${at}`),Zt&&n.push("交叉验证：开"));const le={合盘:()=>{n.push(`对方：${O} ${de} ${Se==="male"?"男":"女"}${Ja?" "+Ja:""}（${Aa} 盘）`),Ta&&n.push(`第三方：${lt} ${Nt} ${Ze==="male"?"男":"女"}${dt?" "+dt:""}`)},择日:()=>{n.push(`事项：${Ia}　起算：${ie}　天数：${Et}${Ca?"　属相："+Ca:""}${De?"　候选日："+De:""}`)},起名:()=>{n.push(`姓：${Za||"（未填）"}　名：${xa||"（未填）"}　模式：${ma}${ma==="generate"?"　候选数："+(Dt||"默认"):""}`)},公农历:()=>{n.push(`模式：${Ba}${wt?"　农历输入："+wt:""}${$t?"（闰月）":""}`)},小六壬:()=>{n.push(`模式：${la}${la==="number"?`　报数：${zt}/${za}/${Ea}`:""}`)},风水:()=>{n.push(`动作：${Fe}${Fe==="natal"?"":`　坐：${qt}　向：${Rt}`}${Fe==="xuankong"?`　运：${st}`:""}`)}};if(le[z]&&le[z](),n.push("```"),n.push(""),Me&&(n.push("### 报错原文"),n.push(""),n.push("```"),n.push(String(Me)),n.push("```"),n.push("")),i&&i.r){n.push("### 结果摘要（引擎原文，前 40 行）"),n.push(""),n.push("```");const Ne=String(i.r.summary||(X.renderText?X.renderText(i.r):"")||"");n.push(Ne.split(`
`).slice(0,40).join(`
`)),n.push("```"),i.r.handle&&(n.push(""),n.push("盘号（可据此复现同一张盘）：`"+i.r.handle+"`"))}else n.push("### 结果摘要"),n.push(""),n.push("（这次没有生成盘面——如果是在排盘过程中出错，上面的「报错原文」就是关键。）");return n.push(""),n.push("## 联系渠道"),n.push(""),n.push("- GitHub issue：https://github.com/xuanfu-web/dsh-metaphysics/issues"),n.push("- 邮件：1129440028@qq.com"),n.push("- 腾讯频道：https://pd.qq.com/s/Nb18ikqqfl"),n.push("  （排盘求助 / 命例交流 / 功能与bug / 术语与依据，贴图贴盘都比邮件方便）"),n.push("- 微信群：dsh-metaphysics"),n.join(`
`)},Bi=()=>{const n=no();try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(n).then(()=>{x("已复制"),C("粘到 issue / 邮件 / 群里即可")}).catch(()=>{x("复制失败"),C("可改用「存 .md」或手动选中")});else{const g=document.createElement("textarea");g.value=n,g.style.cssText="position:fixed;left:-9999px;top:0",document.body.appendChild(g),g.select();const z=document.execCommand&&document.execCommand("copy");g.remove(),x(z?"已复制":"复制失败"),C(z?"粘到 issue / 邮件 / 群里即可":"可改用「存 .md」或手动选中")}}catch{x("复制失败"),C("可改用「存 .md」")}setTimeout(()=>{x(""),C("")},4e3)},io=()=>{try{Bi()}catch{}const n=encodeURIComponent("[反馈] "+(Ma.find(g=>g.k===o)?.label||o)+(Me?"：报错":"：使用问题"));try{window.open("https://github.com/xuanfu-web/dsh-metaphysics/issues/new?title="+n,"_blank","noopener")}catch{C("浏览器拦了弹窗，请手动打开 GitHub issues")}},ro=()=>{if(!(!i||!i.r))try{const n=X.renderText?X.renderText(i.r):i.r.summary||"",g=new Blob([n],{type:"text/markdown;charset=utf-8"}),z=document.createElement("a");z.href=URL.createObjectURL(g),z.download=`烛微命盘报告-${i.r.system}.md`,document.body.appendChild(z),z.click(),z.remove(),setTimeout(()=>URL.revokeObjectURL(z.href),2e3)}catch(n){console.error("[metaphysics] 导出失败",n)}},oo=async()=>{if(!i||!i.r){j("还没有可导出的结果，先排一次盘");return}if(!B||typeof B.summaryCardPNG!="function"){j("当前宿主缺少盘面图组件，可以改用「存 PDF」");return}j("正在生成盘面图…");let n="";try{n=B.summaryCardPNG(i.r,i.it,{time:i.timed?datetime:""})}catch{n=""}if(!n){const A=B.summaryCardPNG.lastError?"："+B.summaryCardPNG.lastError:"";j("盘面图生成失败"+A+"；可以先点「存 PDF」");return}const g=`烛微命盘盘面-${i.r.system}.png`;let z;try{z=typeof B.saveDataURL=="function"?await B.saveDataURL(n,g):{ok:!1,how:"",reason:"当前版本缺少保存组件"}}catch(A){z={ok:!1,how:"",reason:A&&A.message||String(A)}}if(z.ok){z.how==="desktop"||z.how==="picker"?j(`已保存：${z.path?z.path:g}`):j(`已交给下载：${g}；没看到文件就再点一次，或用「存 PDF」`);return}if(z.how==="window"){j("宿主没有下载通道，已在新窗口打开图片，右键「图片另存为」即可");return}if(z.how==="cancel"){j("已取消保存");return}j("盘面图保存失败："+(z.reason||"未知原因")+"；可以改用「存 PDF」")},so=async()=>{if(!i||!i.r){j("还没有可导出的结果，先排一次盘");return}if(!B||typeof B.longImagePNG!="function"){j("当前宿主缺少长图组件，可以改用「存 PDF」");return}const n=document.querySelector('.mp-card.mp-flat[role="region"]')||document.querySelector(".mp-card.mp-flat");if(!n){j("没找到结果区，先排一次盘");return}j("正在生成长图…");let g="";try{g=await B.longImagePNG(n)}catch{g=""}if(!g){const le=B.longImagePNG.lastError?"："+B.longImagePNG.lastError:"";j("长图生成失败"+le+"；可以先点「存 PDF」");return}const z=g.startsWith("data:image/jpeg")?"jpg":"png",A=`烛微命盘结果-${i.r.system}.${z}`;let h;try{h=typeof B.saveDataURL=="function"?await B.saveDataURL(g,A):{ok:!1,how:"",reason:"当前版本缺少保存组件"}}catch(le){h={ok:!1,how:"",reason:le&&le.message||String(le)}}if(h.ok){h.how==="desktop"||h.how==="picker"?j(`已保存：${h.path?h.path:A}`):j(`已交给下载：${A}；没看到文件就再点一次，或用「存 PDF」`);return}if(h.how==="window"){j("宿主没有下载通道，已在新窗口打开图片，右键「图片另存为」即可");return}if(h.how==="cancel"){j("已取消保存");return}j("长图保存失败："+(h.reason||"未知原因")+"；可以改用「存 PDF」")},po=async()=>{if(!i||!i.r)return;const n=i.at||{},g=Object.assign({},i,{date:n.date||i.date||"",time:n.time||i.time||"",gender:i.gender||Ie}),z=h=>{try{h.open(g)}catch(le){j("PDF 预览打开失败："+(le&&le.message?le.message:String(le)))}};if(await(async()=>{const h=g.it;if(h&&(!h.overview&&h.fullRead&&h.fullRead.overview&&(h.overview=h.fullRead.overview),!h.overview))try{!window.__MP_OVERVIEW&&typeof ra=="function"&&typeof ra.async=="function"&&(ln=ln||ra.async("./client.overview.js").catch(ta=>{throw ln=null,ta}),await ln);const le=window.__MP_OVERVIEW;if(!le||typeof le.buildOverview!="function"||!g.r)return;let Ne=null;if(g.r.system==="bazi"&&window.Engine&&typeof window.Engine.compute=="function")try{Ne=window.Engine.compute({system:"ziwei",datetime:[g.date,g.time].filter(Boolean).join("T"),gender:g.gender,trueSolar:g.trueSolar!==!1})}catch{Ne=null}h.overview=le.buildOverview({bazi:g.r,ziwei:Ne})}catch{}})(),window.__MP_REPORT&&typeof window.__MP_REPORT.open=="function"){z(window.__MP_REPORT);return}if(typeof ra!="function"||typeof ra.async!="function"){j("当前宿主不支持 PDF 预览；先点「存 .md」或「存盘面图」，或到网页版导出。");return}sn||(sn=ra.async("./client.report.js").then(()=>{if(!window.__MP_REPORT||typeof window.__MP_REPORT.open!="function")throw new Error("报告模块未注册");return window.__MP_REPORT}).catch(h=>{throw sn=null,h})),!pn&&typeof ra.async=="function"&&(pn=ra.async("./client.prose.js").catch(h=>{pn=null,console.warn("[metaphysics] 长文层没取到",h)}),await pn),sn.then(z,h=>{j("PDF 预览加载失败："+(h&&h.message?h.message:String(h))+"；可先存 .md。")})},Ln={fontSize:12,padding:"5px 12px"},Ui=n=>{const g=i&&i.r;if(!g||!g.past||!g.shortId||!X.buildRecord)return;const z=X.buildRecord({shortId:g.shortId,input:g.input,rows:g.past.rows,marks:n,at:new Date().toISOString().slice(0,10)});if(!z.rows.some(h=>h.mark==="yes"||h.mark==="no"))return;const A=on();A[g.shortId]=z,Object.keys(A).sort((h,le)=>String(A[le]&&A[le].at||"").localeCompare(String(A[h]&&A[h].at||""))).slice($r).forEach(h=>{delete A[h]}),yi(A),X.recordSummary&&it(X.recordSummary(z))};$a(()=>{const n=i&&i.r;if(!n||!n.past||!n.shortId||!X.reusable){it(null);return}const g=on()[n.shortId];if(!g){it(null);return}if(!X.reusable(g,n.past.rows,n.shortId).ok){it(null);return}nt(X.marksFrom?X.marksFrom(g,n.past.rows):{}),it(X.recordSummary?X.recordSummary(g):null)},[i]);const lo=()=>{const n=i&&i.r;if(!n||!n.shortId)return;const g=on();delete g[n.shortId],yi(g),nt({}),it(null),bt(null)},co=()=>{!i||!i.r||!i.r.past||(bt(X.verifyFit?X.verifyFit(i.r.past.rows,ut):null),Ui(ut))},mo=()=>{try{const n=X.exportCases?X.exportCases(on(),{at:new Date().toISOString().slice(0,10)}):null;if(!n||!n.cases.length){j("还没有勾过「准 / 不准」的年份，先核对几项再导出");return}const g=JSON.stringify(n,null,2),z=new Blob([g],{type:"application/json;charset=utf-8"}),A=document.createElement("a");A.href=URL.createObjectURL(z),A.download=`烛微核对记录-${n.summary.confirmed}条.json`,document.body.appendChild(A),A.click(),A.remove(),setTimeout(()=>URL.revokeObjectURL(A.href),2e3),j(`已导出 ${n.summary.cases} 张盘 / ${n.summary.confirmed} 条确认事实；贴进 accuracy-cases.json 才进台账`)}catch(n){j("导出失败："+(n&&n.message?n.message:String(n)))}},go=()=>{if(!(!i||i.kind!=="bazi"))try{const n=i.at||{date:ie,time:pe},[g,z,A]=String(n.date).split("-").map(Number),[,h]=String(n.time).split(":").map(Number),le=ht.filter(Ne=>Number(Ne.year)).map(Ne=>({year:Number(Ne.year),kind:Ne.kind}));rt(X.rectifyBirth?X.rectifyBirth({base:{year:g,month:z,day:A,minute:Number.isFinite(h)?h:0},gender:i.gender||Ie,events:le,lateZi:typeof i.lateZi=="boolean"?i.lateZi:La,trueSolar:typeof i.trueSolar=="boolean"?i.trueSolar:ct,address:String(i.address||"").trim()||void 0}):{error:"当前客户端未加载生时校正模块"})}catch(n){rt({error:n&&n.message?n.message:String(n)})}},je=(n,g)=>d("label",{className:"mp-field"},d("span",{className:"mp-lbl"},n),g),Gi=n=>{s(n.kind),n.date&&ce(n.date),n.time&&Ae(n.time),Ve(!!n.hourUnknown),n.gender&&Ue(n.gender),re(n.address||""),typeof n.trueSolar=="boolean"&&At(n.trueSolar),typeof n.lateZi=="boolean"&&mt(n.lateZi),p(n.lines||""),y(n.question||""),he(n.direction||"general"),Z(n.spread||{1:"one",3:"three",5:"five"}[n.count]||"three"),We(n.mhMode||"time"),Je(n.upper||""),va(n.lower||""),Pa(n.changing||""),n.kind==="qimen"&&(typeof n.qimenRule=="string"&&un(n.qimenRule),typeof n.qLateZi=="string"&&In(n.qLateZi)),n.kind==="zeri"&&(typeof n.task=="string"&&Ct(n.task),n.days!=null&&hn(String(n.days)),typeof n.shengXiao=="string"&&vn(n.shengXiao),typeof n.zCand=="string"&&yt(n.zCand)),n.kind==="xiaoliuren"&&(kt(n.xlrMode==="number"?"number":"time"),n.num1!=null&&wn(String(n.num1)),n.num2!=null&&ot(String(n.num2)),n.num3!=null&&$n(String(n.num3))),n.kind==="trend"&&n.toAge!=null&&qn(String(n.toAge)),n.kind==="fengshui"&&(typeof n.fsMode=="string"&&Ga(n.fsMode),n.fsPeriod!=null&&Ht(String(n.fsPeriod)),typeof n.sitting=="string"&&Sn(n.sitting),typeof n.facing=="string"&&Mn(n.facing)),n.kind==="name"&&(typeof n.nnMode=="string"&&Jt(n.nnMode),typeof n.surname=="string"&&Ya(n.surname),typeof n.givenName=="string"&&Nn(n.givenName),n.limitN!=null&&An(String(n.limitN))),n.kind==="convert"&&(typeof n.convMode=="string"&&Ua(n.convMode),typeof n.lunarDate=="string"&&yn(n.lunarDate),typeof n.leapMonth=="boolean"&&_t(n.leapMonth)),n.kind==="hepan"&&(n.hpChart&&Qa(n.hpChart),typeof n.partnerDate=="string"&&ee(n.partnerDate),typeof n.partnerTime=="string"&&qe(n.partnerTime),typeof n.partnerGender=="string"&&Ge(n.partnerGender),typeof n.partnerAddress=="string"&&a(n.partnerAddress),typeof n.thirdOn=="boolean"&&et(n.thirdOn),typeof n.p2Date=="string"&&mn(n.p2Date),typeof n.p2Time=="string"&&Fa(n.p2Time),typeof n.p2Gender=="string"&&Ye(n.p2Gender),typeof n.p2Address=="string"&&gn(n.p2Address)),Ee(!1),N(n)},uo=()=>{S([]),mi([])},[ya,Cn]=D(()=>{try{return B.casesLoad()}catch{return[]}}),[fo,Zi]=D(!1),[Zn,Yi]=D("all"),[Yn,Ki]=D(!1),xo=()=>{try{Cn(B.casesLoad())}catch{}Yi("all"),Zi(!0)},Kn=()=>Zi(!1),bo=n=>n==="all"?ya.length:ya.filter(g=>g.status===n).length,Vn=Zn==="all"?ya:ya.filter(n=>n.status===Zn),ho=()=>{if(!Na.entry){j("这张盘没有可存的参数，重排一次再存。");return}try{const n=B.casesAdd(Na.entry);n&&n.ok?(Cn(n.list),Ki(!0)):j("卦例没能存进本机（存储被禁用或已满），排盘不受影响。")}catch{j("卦例没能存进本机（存储被禁用或已满），排盘不受影响。")}},Vi=n=>{const g=n?B.casesExportMasked(ya):B.casesExport(ya);if(!g){j("还没有可导出的卦例");return}try{const z=new Blob([g],{type:"application/x-ndjson;charset=utf-8"}),A=URL.createObjectURL(z),h=document.createElement("a");h.href=A,h.download=n?`metaphysics-cases-masked-${new Date().toISOString().slice(0,10)}.jsonl`:`metaphysics-cases-${new Date().toISOString().slice(0,10)}.jsonl`,document.body.appendChild(h),h.click(),h.remove(),setTimeout(()=>{try{URL.revokeObjectURL(A)}catch{}},1e3),j(n?`已导出 ${ya.length} 条卦例（脱敏：去年份、时刻整点化、去出生地）`:`已导出 ${ya.length} 条卦例（JSONL）`)}catch(z){j("导出失败："+(z&&z.message?z.message:"当前环境不支持下载"))}},vo=n=>{const g=n.entry||{},z=new Date(n.at),A=h=>String(h).padStart(2,"0");return d("div",{key:n.id,className:"mp-case"},d("button",{className:"mp-case-main",onClick:()=>{Gi(Object.assign({},g)),Kn()},title:[g.date,g.hourUnknown?"时辰未知":g.time,g.address].filter(Boolean).join(" ")||"点一下回填这组参数并重排"},d("b",null,B.profKindLabel(g.kind)),d("span",null,g.label||n.question||"—"),d("i",null,`${A(z.getMonth()+1)}-${A(z.getDate())} ${A(z.getHours())}:${A(z.getMinutes())}`)),d("select",{className:"mp-case-sel",value:n.status,title:"标应验状态",onChange:h=>Cn(B.casesSetStatus(n.id,h.target.value))},B.CASE_STATUS.map(h=>d("option",{key:h,value:h},B.caseStatusLabel(h)))),d("button",{className:"mp-case-del",title:"删除这条",onClick:()=>Cn(B.casesRemove(n.id))},"删"))},yo=["bazi","ziwei","trend"],Xi=n=>{s(n.kind),ce(n.date),n.time&&Ae(n.time),Ve(!!n.hourUnknown),n.gender&&Ue(n.gender),re(n.address||""),At(n.trueSolar!==!1),mt(n.lateZi!==!1)},wo=n=>{const g=B.profEvent(n.target);if(!g)return;const z=h=>b.find(le=>le.id===h),A=n.currentTarget.querySelector(".mp-prof-name");if(J(""),g.action==="use"){const h=z(g.id);if(!h)return;if(!B.profUsable(h)){j("这张档案没有出生时刻，先补上时刻再存一次。");return}Wa="",ye(B.profilesTouch(h.id)),Xi(h),oe(h.kind,{date:h.date,time:h.hourUnknown?"12:00":h.time},void 0,{gender:h.gender||void 0,address:h.address||"",hourUnknown:!!h.hourUnknown,trueSolar:h.trueSolar!==!1,lateZi:h.lateZi!==!1});return}if(g.action==="edit"){const h=z(g.id);if(!h)return;Xi(h),Wa=h.label,$e(h.id);return}if(g.action==="cancel"){Wa="",$e(null);return}if(g.action==="pin"){ye(B.profilesPin(g.id));return}if(g.action==="del"){if(_e!==g.id){J(g.id);return}ye(B.profilesRemove(g.id)),we===g.id&&(Wa="",$e(null)),j("已从本机删除这张档案卡（不影响已经排出来的盘）。");return}if(g.action==="put"){const h=we,le=B.profFromForm({kind:o,date:ie,time:pe,hourUnknown:Te,gender:Ie,address:ze,trueSolar:ct,lateZi:La},A?A.value:Wa,we||void 0);if(!le){j("先填好出生日期（和时刻），再存档案。");return}const Ne=B.profilesPut(le);if(!Ne.ok){j("档案没能存进本机（存储被禁用或已满），排盘不受影响。");return}ye(Ne.list),Wa="",$e(null),A&&(A.value=""),j(`${h?"已更新档案":"已存入我的命盘"}「${Ne.item.label}」。`)}},$o=n=>{const g=n.target&&n.target.closest?n.target.closest(".mp-prof-name"):null;g&&(Wa=g.value)},ko=n=>{const g=X.formOf?X.formOf(n):null;if(!g){oe("ziwei");return}const z=Ma.some(ta=>ta.k===g.tab)?g.tab:"ziwei",A={date:g.date||ie,time:g.time||pe},h=g.lines===void 0?void 0:Array.isArray(g.lines)?g.lines.join(" "):String(g.lines);g.date&&ce(g.date),g.time&&Ae(g.time),g.gender&&Ue(g.gender),typeof g.address=="string"&&re(g.address),typeof g.trueSolar=="boolean"&&At(g.trueSolar),typeof g.lateZi=="boolean"&&mt(g.lateZi),h!==void 0&&p(h),g.question&&y(g.question),s(z);let le=null;if(z==="guanyin"&&g.rest){le={};for(const ta of["no","seed","except"])g.rest[ta]!==void 0&&(le[ta]=g.rest[ta],delete g.rest[ta]);Object.keys(le).length||(le=null)}const Ne=X.restNote?X.restNote(g):"";pa(`已按深链还原：${n.label}${g.question?`｜${g.question}`:""}${Ne?`　${Ne}`:""}`),oe(z,A,void 0,{gender:g.gender,address:g.address,trueSolar:g.trueSolar,lateZi:g.lateZi,lines:h,question:g.question,draw:le})};$a(()=>{let n=!1;const g=ca;return(async()=>{let z=null;try{await It(o);const A=typeof location<"u"?String(location.href):"";A&&A.indexOf("mp=")>=0&&window.Engine&&window.Engine.parseAskLink&&(z=window.Engine.parseAskLink(A))}catch{z=null}if(!(n||ca!==g)){if(z&&z.ok)try{ko(z);return}catch{}oe("ziwei")}})(),()=>{n=!0}},[]),$a(()=>{if(!M)return;const n=M.kind;N(null),oe(n)},[M]),$a(()=>{const n=g=>{if(g.key!=="Escape")return;const z=document.getElementById("mp-trace-layer");z&&z.classList.contains("open")&&Ri()};return document.addEventListener("keydown",n),()=>document.removeEventListener("keydown",n)},[]);const Wi=(ae||[]).filter(n=>n&&Ma.some(g=>g.k===n.tab)).slice(0,hi),zo=n=>(Ma.find(g=>g.k===n)||{}).label||n,jo=({k:n,label:g,tip:z,wide:A})=>d("button",{key:n,type:"button",title:z,className:"mp-tool"+(A?" wide":"")+(o===n?" on":""),"data-tab":n,onClick:()=>Oe(n)},d("b",null,g),d("span",null,z)),qo=[d("div",{key:"profiles",className:"mp-profwrap",onClick:wo,onInput:$o,dangerouslySetInnerHTML:{__html:B.profilesHTML(b,{editingId:we,armedDel:_e,bar:yo.indexOf(o)>=0?B.profilesBarHTML({editingId:we,name:Wa}):""})}}),d("section",{key:"start",className:"mp-start","aria-label":"选择要算的事"},d("div",{className:"mp-start-top"},d("div",{className:"mp-recent",hidden:Wi.length===0},d("span",{className:"mp-recent-lbl"},"最近用过"),d("span",{className:"mp-recent-list"},Wi.map(n=>d("button",{key:n.tab,type:"button",className:"mp-rc",onClick:()=>Oe(n.tab)},zo(n.tab),d("i",null,Nr(n.at)))))),d("div",{className:"mp-viewsw",role:"group","aria-label":"首屏视图"},d("button",{type:"button",className:U==="group"?"on":"","aria-pressed":U==="group"?"true":"false",onClick:()=>Ce("group")},"分组"),d("button",{type:"button",className:U==="flat"?"on":"","aria-pressed":U==="flat"?"true":"false",onClick:()=>Ce("flat")},"平铺"))),U==="group"?d("div",{className:"mp-groups"},wr.map(n=>{const g=!!te[n.title],z=Math.max(0,n.items.length-4);return d("section",{key:n.title,className:"mp-tgroup"+(g?" open":"")},d("div",{className:"mp-tgroup-head"},d("h2",null,n.title),d("p",null,n.hint)),d("div",{className:"mp-ttools"},n.items.map(jo),z>0?d("button",{key:"more",type:"button",className:"mp-tmore","aria-expanded":g?"true":"false",onClick:()=>L(A=>Object.assign({},A,{[n.title]:!g}))},g?"收起":`还有 ${z} 个`):null))})):null),d("div",{key:"tabs",className:"mp-tabs"+(U==="flat"?"":" hide"),role:"tablist","aria-label":"命理体系"},Ma.map(n=>d("button",{key:n.k,role:"tab","aria-selected":o===n.k?"true":"false",tabIndex:o===n.k?0:-1,className:"mp-tab"+(o===n.k?" on":""),onClick:()=>Oe(n.k)},n.label))),d("div",{key:"head",className:"mp-panel"},Pr({tab:o,open:Xe,onToggle:oa,onCast:Qe,onAsk:()=>xn(Ii()),hasResult:!!i,flash:Tt}),d(Or),d("div",{className:"mp-row"},Q?je(ne?"出生日期（公历）":u==="date"?"日期（公历）":"起卦日期（公历）",d(Pn,{value:ie,onChange:He,onInvalid:()=>j("日期请按「年-月-日」填写，例如 1990-05-12。")})):null,ve?je(o==="star"?"出生时刻（可选）":fe?"出生时刻":"起卦时刻",d("input",{className:"mp-input",type:"time",value:pe,disabled:Te&&(o==="bazi"||o==="trend"),onChange:n=>Ka(n.target.value)})):null,o==="bazi"||o==="trend"?d("label",{className:"mp-chk",title:"不知道出生时辰时勾这里：不排时柱，起运按日估算，结果首行会写明"},d("input",{type:"checkbox",checked:Te,onChange:n=>Ve(n.target.checked)})," 时辰未知"):null,fe?je("性别",d("select",{className:"mp-input",value:Ie,onChange:n=>Ue(n.target.value)},d("option",{value:"female"},"女"),d("option",{value:"male"},"男"))):null,ne?je(o==="star"?"出生地（可选，用于上升星座）":"出生地（省/市即可）",d("input",{className:"mp-input",placeholder:"如 河北石家庄 / 成都",value:ze,onChange:n=>re(n.target.value)})):null,o==="bazi"||o==="ziwei"?d("label",{className:"mp-field mp-checks"},d("input",{type:"checkbox",checked:Zt,onChange:n=>Yt(n.target.checked)}),d("span",{className:"mp-lbl"},"八字 × 紫微 交叉验证")):null,o==="hepan"?je("对方出生日期",d(Pn,{value:O,onChange:ee,onInvalid:()=>j("对方出生日期请按「年-月-日」填写，例如 1992-08-15。")})):null,o==="hepan"?je("对方出生时刻",d("input",{className:"mp-input",type:"time",value:de,onChange:n=>qe(n.target.value)})):null,o==="hepan"?je("对方性别",d("select",{className:"mp-input",value:Se,onChange:n=>Ge(n.target.value)},d("option",{value:"female"},"女"),d("option",{value:"male"},"男"))):null,o==="hepan"?je("合盘方式",d("div",{className:"mp-seg"},d("button",{className:Aa==="bazi"?"on":"",onClick:()=>Qa("bazi")},"八字"),d("button",{className:Aa==="ziwei"?"on":"",onClick:()=>Qa("ziwei")},"紫微"))):null,o==="hepan"?je("对方出生地（可空）",d("input",{className:"mp-input",placeholder:"如 四川成都",value:Ja,onChange:n=>a(n.target.value)})):null,o==="hepan"?d("label",{className:"mp-field mp-checks"},d("input",{type:"checkbox",checked:Ta,onChange:n=>et(n.target.checked)}),d("span",{className:"mp-lbl"},"三方合盘（加入第三人）")):null,o==="hepan"&&Ta?je("第三方出生日期",d(Pn,{value:lt,onChange:mn,onInvalid:()=>j("第三方出生日期请按「年-月-日」填写，例如 1990-01-01。")})):null,o==="hepan"&&Ta?je("第三方出生时刻",d("input",{className:"mp-input",type:"time",value:Nt,onChange:n=>Fa(n.target.value)})):null,o==="hepan"&&Ta?je("第三方性别",d("select",{className:"mp-input",value:Ze,onChange:n=>Ye(n.target.value)},d("option",{value:"female"},"女"),d("option",{value:"male"},"男"))):null,o==="hepan"&&Ta?je("第三方出生地（可空）",d("input",{className:"mp-input",placeholder:"如 广东广州",value:dt,onChange:n=>gn(n.target.value)})):null,o==="qimen"?d("fieldset",{key:"qmr",className:"mp-qmrule"},d("legend",{className:"mp-lbl"},"换局规则"),d("div",{className:"mp-qmopts",role:"radiogroup","aria-label":"奇门换局规则"},[["chaibu","拆补"],["chaoshen","超神接气"],["zhirun","置闰"]].map(([n,g])=>d("label",{key:n,className:"mp-qmopt"},d("input",{type:"radio",name:"qimen_rule",value:n,checked:at===n,onChange:()=>un(n)}),d("span",null,g)))),d("div",{className:"mp-field"},d("span",{className:"mp-lbl"},"晚子时"),d("select",{className:"mp-input",value:gt,onChange:n=>In(n.target.value)},d("option",{value:"same-day"},"23:00 后归当日"),d("option",{value:"next-day"},"23:00 后归次日"))),d("details",{className:"mp-qmhelp"},d("summary",null,"三种规则有什么区别？"),d("p",null,"决定符头与节气如何对齐、是否插入闰局；同一个时刻在不同规则下可能得到不同局数。默认「拆补」与工具层一致。"))):null,Da(o)||o==="qimen"?je(o==="qimen"?"询问方向（定用神）":"询问方向",d("select",{className:"mp-input mp-askonly",value:K,onChange:n=>{he(n.target.value),Di(n.target.value)}},(X.DIRECTIONS||[]).map(n=>d("option",{key:n.key,value:n.key},n.label)))):null,o==="tarot"?je("牌阵",d("select",{className:"mp-input",value:_,onChange:n=>Z(n.target.value)},d("option",{value:"one"},"1 张 · 单张指引"),d("option",{value:"three"},"3 张 · 过去现在未来"),d("option",{value:"five"},"5 张 · 五张局势"),d("option",{value:"celtic"},"10 张 · 凯尔特十字"),d("option",{value:"either"},"5 张 · 二选一"),d("option",{value:"relation"},"7 张 · 关系阵"),d("option",{value:"timeflow"},"3 张 · 时间流"))):null,o==="liuyao"?je("六爻（可空）",d("input",{className:"mp-input",placeholder:"空则随机，如 9 7 8 8 7 6",value:r,onChange:n=>p(n.target.value)})):null,o==="meihua"?je("起卦方式",d("div",{className:"mp-seg"},d("button",{className:sa==="time"?"on":"",onClick:()=>Oi("time")},"时间"),d("button",{className:sa==="number"?"on":"",onClick:()=>Oi("number")},"数字"))):null,o==="meihua"&&sa==="number"?je("第一个数",d("input",{className:"mp-input",value:ha,placeholder:"如 17",onChange:n=>Je(n.target.value)})):null,o==="meihua"&&sa==="number"?je("第二个数",d("input",{className:"mp-input",value:_a,placeholder:"如 29",onChange:n=>va(n.target.value)})):null,o==="meihua"&&sa==="number"?je("动爻（可空）",d("input",{className:"mp-input",value:ja,placeholder:"1-6",onChange:n=>Pa(n.target.value)})):null,o==="zeri"?je("所办事项",d("select",{className:"mp-input",value:Ia,onChange:n=>Ct(n.target.value)},[["常用",["嫁娶","搬家入宅","出行","开业","签订合同","祭祀"]],["婚嫁",["嫁娶","订婚","领证","提亲","收送聘金","满月酒"]],["生活",["搬家","入宅","旅行","访亲友","入学","求医","祭祀"]],["建造",["动土","装修","装修建造","安葬","试车买车"]],["工商",["开业","交易","投资","签订合同","签约","纳财","赴任"]]].map(([n,g])=>d("optgroup",{key:n,label:n},g.map(z=>d("option",{key:`${n}-${z}`,value:z},z)))))):null,o==="convert"?je("转换方向",d("div",{className:"mp-seg"},d("button",{className:Ba==="solar2lunar"?"on":"",onClick:()=>Ua("solar2lunar")},"公历 → 农历"),d("button",{className:Ba==="lunar2solar"?"on":"",onClick:()=>Ua("lunar2solar")},"农历 → 公历"))):null,o==="convert"&&Ba==="lunar2solar"?je("农历日期",d("input",{className:"mp-input",value:wt,placeholder:"如 2026-9-17",onChange:n=>yn(n.target.value)})):null,o==="convert"&&Ba==="lunar2solar"?d("label",{className:"mp-check"},d("input",{type:"checkbox",checked:$t,onChange:n=>_t(n.target.checked)})," 闰月"):null,o==="zeri"?je("看多少天",d("input",{className:"mp-input",type:"number",min:1,max:60,value:Et,onChange:n=>hn(n.target.value)})):null,o==="zeri"?je("候选日（可空，只比这几天）",d("input",{className:"mp-input",placeholder:"如 2026-12-01, 2026-12-08, 2026-12-15",value:De,onChange:n=>yt(n.target.value)})):null,o==="zeri"?je("当事人属相（可空）",d("select",{className:"mp-input",value:Ca,onChange:n=>vn(n.target.value)},d("option",{value:""},"不排除"),["鼠","牛","虎","兔","龙","蛇","马","羊","猴","鸡","狗","猪"].map(n=>d("option",{key:n,value:n},n)))):null,o==="xiaoliuren"?je("起课方式",d("div",{className:"mp-seg"},d("button",{className:la==="time"?"on":"",onClick:()=>kt("time")},"时间"),d("button",{className:la==="number"?"on":"",onClick:()=>kt("number")},"报数"))):null,o==="xiaoliuren"&&la==="number"?je("第一个数",d("input",{className:"mp-input",type:"number",min:1,max:99,value:zt,onChange:n=>wn(n.target.value)})):null,o==="xiaoliuren"&&la==="number"?je("第二个数",d("input",{className:"mp-input",type:"number",min:1,max:99,value:za,onChange:n=>ot(n.target.value)})):null,o==="xiaoliuren"&&la==="number"?je("第三个数",d("input",{className:"mp-input",type:"number",min:1,max:99,value:Ea,onChange:n=>$n(n.target.value)})):null,o==="mbti"?d("div",{className:"mp-quiz-wrap"},d("div",{className:"mp-lbl"},"十六型人格问卷 · 4 题一页，按 1（完全不像）到 5（很像我）打分"),d(br,{answers:Pt,page:Bn,onPick:(n,g)=>kn(z=>{const A=z.slice();return A[n]=g,A}),onPage:n=>zn(g=>Math.max(0,Math.min(g+n,Math.max(0,Math.ceil(rn().total/an)-1)))),onSubmit:qa,onClear:()=>{kn(new Array(rn().total).fill(null)),zn(0),l(null)}})):null,o==="constitution"?d("div",{className:"mp-quiz-wrap"},d("div",{className:"mp-lbl"},"中医体质问卷 · 9 种体质各 5 题，共 45 题 · 5 题一页，按 1（没有）到 5（总是）打分"),d(hr,{paper:jt,answers:Ot,page:Vt,onPick:(n,g)=>jn(z=>{const A=z.slice();return A[n]=g,A}),onPage:n=>Xt(g=>Math.max(0,Math.min(g+n,Math.max(0,Math.ceil((jt&&jt.questions?jt.questions.length:On)/tn)-1)))),onSubmit:qa,onClear:()=>{jn(new Array(On).fill(null)),Xt(0),l(null)}})):null,o==="trend"?je("算到几岁",d("input",{className:"mp-input",type:"number",min:10,max:100,value:Wt,onChange:n=>qn(n.target.value)})):null,o==="fengshui"?je("看什么",d("div",{className:"mp-seg"},d("button",{className:Fe==="natal"?"on":"",onClick:()=>Ga("natal")},"命卦"),d("button",{className:Fe==="advise"?"on":"",onClick:()=>Ga("advise")},"门主灶"),d("button",{className:Fe==="xuankong"?"on":"",onClick:()=>Ga("xuankong")},"玄空"))):null,o==="fengshui"&&Fe!=="natal"?je("坐山（24 山）",d("input",{className:"mp-input",value:qt,placeholder:"如 子 / 乾",onChange:n=>Sn(n.target.value)})):null,o==="fengshui"&&Fe!=="natal"?je("朝向（24 山）",d("input",{className:"mp-input",value:Rt,placeholder:"如 午 / 巽",onChange:n=>Mn(n.target.value)})):null,o==="fengshui"&&Fe==="xuankong"?je("运（1–9）",d("input",{className:"mp-input",type:"number",min:1,max:9,value:st,onChange:n=>Ht(n.target.value)})):null,o==="name"?je("看什么",d("div",{className:"mp-seg"},d("button",{className:ma==="assess"?"on":"",onClick:()=>Jt("assess")},"评名字"),d("button",{className:ma==="generate"?"on":"",onClick:()=>Jt("generate")},"生成候选"))):null,o==="name"?je("姓",d("input",{className:"mp-input",value:Za,placeholder:"如 李",onChange:n=>Ya(n.target.value)})):null,o==="name"&&ma==="assess"?je("名字",d("input",{className:"mp-input",value:xa,placeholder:"如 沐宸",onChange:n=>Nn(n.target.value)})):null,o==="name"&&ma==="generate"?je("候选个数",d("input",{className:"mp-input",type:"number",min:1,max:20,value:Dt,onChange:n=>An(n.target.value)})):null),fe?d("div",{className:"mp-checks"},d("label",{title:"按出生地经度把钟表时间换算成真太阳时"},d("input",{type:"checkbox",checked:ct,onChange:n=>At(n.target.checked)}),"真太阳时"),d("label",{title:"23:00–23:59 出生时：勾选=按次日日柱起时柱；不勾=仍用当日日柱"},d("input",{type:"checkbox",checked:La,onChange:n=>mt(n.target.checked)}),"晚子时换日"),d("label",{title:"开启后会请求 OpenStreetMap，把区县/村落到更精确的坐标"},d("input",{type:"checkbox",checked:e,onChange:n=>t(n.target.checked)}),"联网精确到区县")):null,Da(o)||o==="guanyin"?d("div",{className:"mp-askblock"},d("span",{className:"mp-lbl"},o==="guanyin"?"所问之事（可留空）":"所问之事（必填）"),d("textarea",{className:"mp-textarea"+(ba?" invalid":""),rows:2,value:W,placeholder:o==="guanyin"?"心里那件事，一句话即可；不写也行。":"用一句话描述所问之事，例如：今年是否适合换工作？",onChange:n=>{y(n.target.value),Ee(!1)},onBlur:n=>Di(void 0,n.target.value)})):null,o==="mbti"||o==="constitution"?null:d("div",{key:"actions",className:"mp-actions"},d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginRight:8},onClick:Ur,title:"用固定示例盘看完整报告（不改动你已填的数据）"},"看示例"),i&&!c?d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginRight:8},onClick:()=>m(!0),title:"出盘后参数区是只读的：点这里解锁，改完再点排盘更新结果"},"修改参数"):null,d("button",{className:"mp-btn",onClick:qa,title:"时间仍为自动时，点它会取当下再起卦"},o==="tarot"?"抽牌":o==="qian"||o==="guanyin"?"摇签":o==="bazi"||o==="ziwei"?"排盘":o==="hepan"?"合盘":o==="qimen"?"起局":Hn.indexOf(o)>=0?"看结果":"起卦"))),d("div",{key:"hint",className:"mp-hint"},I.hint),Y.length||ya.length?d("div",{key:"hist",className:"mp-hist"},d("div",{className:"mp-hist-h"},d("span",null,Y.length?"最近排过":"卦例库"),d("span",{className:"mp-hist-acts"},Y.length?d("button",{className:"mp-hist-clear",onClick:uo,title:"只清「最近排过」，卦例库不动"},"清空最近"):null,d("button",{className:"mp-hist-clear mp-hist-more",onClick:xo},ya.length?`卦例库 ${ya.length}`:"卦例库"))),d("div",{className:"mp-hist-list"},Y.map((n,g)=>d("button",{key:g,className:"mp-hist-item",title:`${String(n.date||"")} ${n.hourUnknown?"时辰未知":String(n.time||"")}`,onClick:()=>Gi(n)},d("b",null,(Ma.find(z=>z.k===n.kind)||{}).label||n.kind),d("span",null,n.label||"—"),d("i",null,`${String(n.date||"").slice(5)} ${n.hourUnknown?"时辰未知":String(n.time||"")}`))))):null,u==="cast"&&H?d("div",{key:"auto",className:"mp-auto"},da.cast?`起卦时刻用的是你手动填的（${pe}）；想跟随当下，把时间改回或清空即可。`:`起卦时刻已自动取本机时间（${pe}），每次点起卦都会重新取当下；想固定时刻就在上面改。`):null,Me?d("div",{key:"err",className:"mp-err",role:"alert"},Me):null,P?d("div",{key:"ntc",className:"mp-note",role:"status"},P):null,ke?d("div",{key:"load",className:"mp-note",role:"status"},"正在加载本页需要的引擎…"):null,!i&&!Me?d("div",{key:"empty",className:"mp-empty"},o==="qian"?d("button",{key:"qoracle",type:"button",className:"mp-qn-oracle"+(T?" shaking":""),title:"点一下，摇一支今日福签",onClick:Pi,dangerouslySetInnerHTML:{__html:B.qianOracleHTML()}}):o==="guanyin"?d("button",{key:"loracle",type:"button",className:"mp-qn-oracle mp-lq-oracle"+(T?" shaking":""),title:"点一下，摇一支观音灵签",onClick:Pi,dangerouslySetInnerHTML:{__html:B.guanyinOracleHTML()}}):null,d("b",null,o==="ziwei"||o==="bazi"?"填好出生信息，点「排盘」":o==="tarot"?"写下想问的事，点「抽牌」":o==="qian"?"轻点签筒，摇出今天的福签":o==="guanyin"?"轻点签筒，摇一支观音灵签":o==="mbti"?"按 1–5 给题目打分，答满 12 题就能看结果":o==="constitution"?"按 1–5 给题目打分，答满 27 题就能看结果":Hn.indexOf(o)>=0?"填好参数，点「看结果」":"写下所问之事，点「起卦」"),o==="ziwei"||o==="bazi"?"出生日期、时刻与性别即可；出生地只影响真太阳时。默认填的是示例生辰，排自己的盘请先改日期与时刻。":o==="qian"?"同一天只此一签，次日自换；想回看前几天，结果里列了最近七日。":o==="guanyin"?"一事一签，同一件事可以重摇；签号与签文只在本机计算。":o==="mbti"?"4 题一页，答案只在本地参与计算，不会上传。":o==="constitution"?"5 题一页，答案只在本地参与计算，不会上传；这是自评问卷，不是医学诊断。":Hn.indexOf(o)>=0?"按上面的选项填好参数即可；全部在本机计算，不上传。":"起卦时刻已自动取当下，也可以手动改。"):null,i?d("div",{key:"card",className:"mp-card mp-flat",role:"region","aria-label":"排盘结果","aria-live":"polite",onClick:Qr,dangerouslySetInnerHTML:{__html:lr({head:B.envHeadHTML(i.it,{folded:Gn()})||B.factHeadHTML(i.r&&i.r.factHead),body:B.envBodyHTML(i.it,{folded:Gn()}),chart:_r(i),compare:i.r&&i.r.system==="bazi"?B.compareHTML(i.r):"",shortId:window.__MPCompose?window.__MPCompose.shortIdHTML(i.r.shortId):"",castAt:eo(i),solar:B.solarLineHTML(i.r),interpret:B.resultWithInterpret("",i.it,{folded:Gn(),noHead:!0,noBody:!0}),sign:B.signatureHTML(),revision:B.revisionHTML(i.r.revision),handle:B.handleHTML(i.r.handle),shadow:B.shadowHTML(i.r.shadow,i.shadowDiff),trace:B.traceHTML(i.r.trace,i.r.system,i.r.traceText),caliber:B.caliberHTML(i.caliber),perf:B.perfHTML($)},i.r&&i.r.system)}}):null,i?d("div",{key:"bar",className:"mp-bar"},d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px"},onClick:ao,title:"复制盘面 + 原解析文字；全解请用「存 PDF」"},na||"复制文字结果"),d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginLeft:8},onClick:po,title:"打开 A4 精装预览：封面、盘面、全解、应期、方法页；可打印或另存为 PDF"},"存 PDF"),d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginLeft:8},onClick:ro,title:"导出盘面 + 原解析为 Markdown；全解请用「存 PDF」"},"存 .md"),d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginLeft:8},onClick:oo,title:"生成 PNG：四柱 / 十二宫 + 一句结论 + 五条摘要，适合直接发人；解释留在 PDF 里"},"存盘面图"),d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginLeft:8},onClick:so,title:"把整份结果拍成一张长图：盘面、图形、解读都在；按当前展开状态导出，要全文先点「全部展开」"},"存结果图"),i.kind!=="guanyin"?d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginLeft:8},onClick:ho,disabled:!!Yn,title:Yn?"这张盘已经在本机卦例库里，不用重复存":"把这张盘的参数存进卦例库，日后可回填重排、标应验"},Yn?"已存入卦例库":"存入卦例库"):null):null,i&&i.kind!=="guanyin"&&!Gt?d("p",{key:"nudge",className:"mp-nudge"},"这张盘只在你自己这台设备上算，不上传、不联网。过些天回头想看看它准不准，先「存入卦例库」，之后在卦例库里标应验就行——愿意记就记，不记也能照常用。",d("button",{type:"button",className:"mp-nudge-x",onClick:()=>{try{window.localStorage.setItem("dsh-metaphysics/nudge-off","1")}catch{}Fn(!0)},title:"以后不再出现这行"},"不再提示")):null,i?d("div",{key:"ask",className:"mp-askbox",style:{flexWrap:"wrap"}},d("input",{className:"mp-input",value:ka,maxLength:120,placeholder:"追问：如 2027 年事业怎么样（回车提交）",onChange:n=>fn(n.target.value),onKeyDown:n=>{n.key==="Enter"&&Fi()}}),d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px"},onClick:Fi},"追问"),d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginLeft:8},onClick:Ii,title:be.ref?"把这张盘的摘要和你的问题一起发进 DSH 对话窗，由对话里的模型接着答":"对话窗没接上：点它会把提问放进剪贴板，粘进对话窗就行"},"问进对话"),be.ref?null:d("div",{key:"bridgediag",className:"mp-note",style:{marginTop:6,fontSize:11,flexBasis:"100%"}},(be.conversationSeats===!1?be.seatLocked?"对话入口被 profile 关掉了（metaphysics 段里 conversationSeats: false）：下面这些按钮只会把提问放进剪贴板。要开就改 profile，重启 dsh。":"对话入口关着：下面这些按钮只会把提问放进剪贴板。把表单顶部「对话入口：关」改成开，重启面板后生效。":"对话窗没接上：下面这些按钮会把提问放进剪贴板，选一条粘进对话窗就行。")+(dr()?"（"+ji()+"）":"")),Kt?d("div",{key:"chatnote",className:"mp-note",style:{marginTop:6,fontSize:12,flexBasis:"100%"}},Kt):null):null,i?d("div",{key:"bridge",className:"mp-bridge"},d("span",{className:"mp-bridge-lbl"},be.ref?"桥可用；也可以：":"这些会复制到剪贴板："),Hi.map(([n,g,z])=>d("button",{key:n,type:"button",className:"mp-chip","data-bridge-copy":n,title:z,onClick:A=>Wr(n,A.currentTarget)},g))):null,Lt?d("div",{key:"fx",className:"mp-fx",dangerouslySetInnerHTML:{__html:B.followupHTML(Lt)}}):null,i&&i.kind==="bazi"&&i.r.past?d("div",{key:"verify",className:"mp-verify"},d("div",{className:"mp-verify-h"},"先核对过去几年：这盘说的事，对得上吗",ft?d("span",{className:"mp-verify-saved"},`已存 ${ft.answered} 项 · ${ft.at}`):null),i.r.past.rows.map(n=>d("div",{key:n.year,className:"mp-verify-row"},d("span",{className:"mp-verify-txt"},`${n.year} ${n.ganzhi} · ${n.theme}`),d("span",{className:"mp-verify-btns"},["yes","no","unsure"].map(g=>d("button",{key:g,className:"mp-chip"+(ut[n.year]===g?" on":""),onClick:()=>{const z=Object.assign({},ut,{[n.year]:g});nt(z),Ui(z)}},g==="yes"?"准":g==="no"?"不准":"不确定"))))),d("div",{className:"mp-verify-foot"},d("button",{className:"mp-btn ghost",style:Ln,onClick:co},"算贴合度"),xt?d("span",{className:"mp-verify-fit"},`命中 ${xt.yes}/${xt.answered}（${xt.level}）：${xt.advice}`):null,ft?d("button",{className:"mp-btn ghost",style:Ln,onClick:lo},"清空已存"):null,ft?d("button",{className:"mp-btn ghost",style:Ln,onClick:mo},"导出核对记录"):null)):null,i&&i.kind==="bazi"?d("div",{key:"rect",className:"mp-rect"},d("div",{className:"mp-verify-h"},"不确定几点出生？填几件过去的事，反推时辰"),ht.map((n,g)=>d("div",{key:g,className:"mp-rect-row"},d("input",{className:"mp-input",type:"number",min:1900,max:2100,value:n.year,onChange:z=>bn(ht.map((A,h)=>h===g?Object.assign({},A,{year:z.target.value}):A))}),d("select",{className:"mp-input",value:n.kind,onChange:z=>bn(ht.map((A,h)=>h===g?Object.assign({},A,{kind:z.target.value}):A))},[["career","事业变动"],["wealth","财运"],["love","感情"],["move","搬迁/出行"],["health","健康"],["other","其他"]].map(([z,A])=>d("option",{key:z,value:z},A))))),d("button",{className:"mp-btn ghost",style:Ln,onClick:go},"计算候选时辰"),vt?vt.error?d("div",{className:"mp-rect-err"},vt.error):d("div",{className:"mp-rect-out"},d("div",{className:"mp-verify-fit"},vt.note),vt.candidates.slice(0,6).map(n=>d("div",{key:n.hour,className:"mp-rect-cand"+(n===vt.best?" best":"")},`${n.label} · 时柱 ${n.hourGanzhi} · 日柱 ${n.dayGanzhi} · 命中 ${n.hits}/${n.total}`))):null):null,!i&&!Me?d("div",{key:"ph",className:"mp-dim",style:{marginTop:24,fontSize:12}},"选择体系后点「排盘」。所有计算在本机完成，不上传任何数据。"):null,d("div",{key:"fb",className:"mp-fb"},d("div",{className:"mp-fb-h"},d("span",{className:"mp-fb-t"},"用得不对、读不懂、或算得跟别家不一样？"),d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"4px 10px"},onClick:Bi,title:"生成一份含输入、版本、环境与结果摘要的报告，粘贴到 issue / 邮件 / 群聊即可"},f||"复制反馈报告"),d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"4px 10px",marginLeft:6},onClick:()=>io(),title:"在浏览器打开 GitHub issue（报告已复制到剪贴板，粘进去即可）"},"开 issue")),d("div",{className:"mp-fb-b"},"有疑问？",d("a",{href:"mailto:1129440028@qq.com?subject="+encodeURIComponent("[反馈] 烛微命盘"),style:{color:"inherit"},title:"点开直接写邮件，不用复制任何东西"},"1129440028@qq.com"),"　·　",d("a",{href:"https://pd.qq.com/s/Nb18ikqqfl",target:"_blank",rel:"noopener noreferrer",style:{color:"inherit"},title:"腾讯频道「烛微命盘」：排盘求助、命例交流、功能与bug、术语与依据"},"交流频道"),w?d("span",{className:"mp-fb-note"},"　"+w):null)),fo?d("div",{key:"cases",className:"mp-cases-layer",role:"dialog","aria-modal":"true","aria-label":"卦例库",onClick:n=>{n.target===n.currentTarget&&Kn()}},d("div",{className:"mp-cases-box"},d("div",{className:"mp-cases-h"},d("b",null,`卦例库 · ${Vn.length}/${ya.length}`),d("button",{className:"mp-cases-x",onClick:Kn,"aria-label":"关闭"},"✕")),d("div",{className:"mp-cases-tabs"},[["all","全部"]].concat(B.CASE_STATUS.map(n=>[n,B.caseStatusLabel(n)])).map(n=>d("button",{key:n[0],className:"mp-chip"+(Zn===n[0]?" on":""),onClick:()=>Yi(n[0])},`${n[1]} ${bo(n[0])}`))),d("div",{className:"mp-cases-list"},Vn.length?Vn.map(n=>vo(n)):d("div",{className:"mp-empty"},"这一栏还空着。看结果时点「存入卦例库」，想要的盘才会记进来；过些天回来标应验。")),d("div",{className:"mp-cases-f"},d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"4px 10px"},onClick:()=>Vi(!1)},"导出 JSONL"),d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"4px 10px",marginLeft:6},onClick:()=>Vi(!0),title:"去掉出生年份（只留月日）、时刻整点化、去掉出生地——发给群里也不露个人信息"},"导出脱敏版"),d("span",{className:"mp-cases-tip"},"只存参数与一句摘要，不存盘面；点条目回填重排。")))):null];return d("div",{className:"mp-wrap"},qo)}function Ni(o){try{if(typeof styles<"u"&&styles&&typeof styles.insert=="function")return styles.insert(o)}catch(s){console.error("[metaphysics] styles.insert 不可用，改用 DOM 注入",s)}try{const s=document.createElement("style");return s.setAttribute("data-plugin","@local/metaphysics"),s.textContent=o,document.head.appendChild(s),()=>s.remove()}catch(s){return console.error("[metaphysics] DOM 注入样式也失败",s),()=>{}}}try{window.__MP_INJECT_STYLE=Ni}catch{}let Ai=!1;function Rr(){try{const o=document.documentElement;if(!o||!document.body)return;const s=document.createElement("span");s.setAttribute("aria-hidden","true"),s.style.cssText="position:absolute;left:-9999px;top:0;width:0;height:0;pointer-events:none;background:var(--dsw-alias-brand-primary)",document.body.appendChild(s);const T=getComputedStyle(s).backgroundColor;s.remove();const se=fa&&typeof fa.pickOnColor=="function"?fa.pickOnColor(T):"";se&&o.style&&o.style.getPropertyValue("--mp-on-brand")!==se&&o.style.setProperty("--mp-on-brand",se)}catch{}}function Dr(){try{const o=document.documentElement,s=document.body,T=[o&&o.className,o&&o.getAttribute("data-theme"),o&&o.getAttribute("data-color-mode"),s&&s.className,s&&s.getAttribute("data-theme"),s&&s.getAttribute("data-color-mode")].filter(Boolean).join(" ");if(/(^|[\s_-])(dark|night|dim)([\s_-]|$)/i.test(T))return"dark";if(/(^|[\s_-])(light|day)([\s_-]|$)/i.test(T))return"light";const se=me=>{if(!me)return"";try{return getComputedStyle(me).backgroundColor||""}catch{return""}};for(const me of[s,o]){const ie=se(me),ce=/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/.exec(ie);if(!ce||ce[4]!==void 0&&parseFloat(ce[4])<=.4)continue;const pe=[ce[1],ce[2],ce[3]].map(Te=>(Te=parseInt(Te,10)/255,Te<=.03928?Te/12.92:Math.pow((Te+.055)/1.055,2.4)));return .2126*pe[0]+.7152*pe[1]+.0722*pe[2]<.45?"dark":"light"}}catch{}try{return window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}catch{return"light"}}function Fr(){try{const o=document.documentElement;if(!o)return;const s=Dr();o.getAttribute("data-mp-theme")!==s&&o.setAttribute("data-mp-theme",s)}catch{}}function Ir(){if(Ai)return;Ai=!0;const o=()=>{Fr(),Rr()};o();try{const s=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)");s&&typeof s.addEventListener=="function"&&s.addEventListener("change",o)}catch{}try{if(typeof MutationObserver=="function"){const s=T=>{T&&new MutationObserver(o).observe(T,{attributes:!0,attributeFilter:["class","data-theme","data-color-mode","style"]})};s(document.documentElement),s(document.body)}}catch{}}function Ti(o,s){const T=ie=>{try{return!!(ie&&typeof ie=="object"&&"conversationSeats"in ie)}catch{return!1}},se=ie=>{try{return ie()}catch{return}},me=[s,se(()=>o.config),se(()=>o.options.config),se(()=>o.plugin.config),se(()=>o.scope.config)].find(T);if(me)return be.seatLocked=!0,me;try{const ie=localStorage.getItem("metaphysics.conversationSeats");if(ie)return{conversationSeats:ie}}catch{}return null}function Li(o){if(!o||typeof o!="object")return!0;const s=o.conversationSeats;if(s==null)return!0;if(s===!1||s===0)return!1;const T=String(s).trim().toLowerCase();return!(T==="false"||T==="0"||T==="off"||T==="no"||T==="none"||T==="hidden")}function Ci(o){const s=o&&typeof o=="object"?o.conversationSeats:void 0;if(s==null)return!0;const T=String(s).trim().toLowerCase();return!(T==="quiet"||T==="silent"||T==="nobutton"||T==="no-button"||T==="buttonless")}function Br(o,s){try{const O=Ni(ur+(B&&B.CSS?B.CSS:""));typeof o.effect=="function"&&typeof O=="function"&&o.effect(()=>O)}catch(O){console.error("[metaphysics] 样式注入失败",O)}try{Ir()}catch(O){console.error("[metaphysics] 字色同步失败",O)}let T=null;try{T=o&&o.slots||(o&&typeof o.get=="function"?o.get("slots"):null)}catch(O){console.error("[metaphysics] 取 slots 服务失败",O)}if(!T||typeof T.register!="function"){console.error("[metaphysics] slots 服务不可用，面板未注册");return}try{be.injectType=typeof T.inject;const O=typeof T.spec=="function"?T.spec("conversation.input.right"):null;be.spec=O?O.kind+"/"+O.scope:"未声明"}catch(O){be.spec="取声明失败",qi(O)}const se=O=>{if(typeof O=="function")return O;if(O&&typeof O=="object"){for(const ee of["dispose","off","cancel","unregister"])if(typeof O[ee]=="function")return()=>{try{O[ee]()}catch{}}}return()=>{}},me=(O,ee)=>{try{const de=T.register(O,ee);return be.regs+=1,be.seatOk[O.name]=!0,se(de)}catch(de){return qi(de),()=>{}}},ie=(O,ee)=>{const de=()=>{const qe=ee();return be.contribution=(be.contribution?be.contribution+",":"")+(O+(typeof qe=="function"?" 已挂上":" 未挂上")),qe};try{typeof T.inject=="function"?T.inject(O,de):de()}catch(qe){console.error("[metaphysics] 等待槽位失败："+O,qe);try{de()}catch(Se){console.error("[metaphysics] 直接注册也失败："+O,Se)}}};ie("sidebar.panellist",()=>me({name:"sidebar.panellist",id:"metaphysics",order:20,label:()=>"烛微命盘 v"+(window.__MP_VER||"")},yr)),ie("main",()=>me({name:"main",key:"metaphysics"},O=>d(vr,null,d(Hr,O))));const ce=(O,ee)=>{const de=()=>{try{const Se=T.inject(O,ee);return be.contribution=(be.contribution?be.contribution+",":"")+(O.replace("conversation.","")+(typeof Se=="function"?" 已挂上":" 未挂上")),Se}catch(Se){console.error("[metaphysics] 槽位注册失败："+O,Se);try{return ee()}catch(Ge){console.error("[metaphysics] 直接注册也失败："+O,Ge);return}}};let qe;try{typeof o.effect=="function"?qe=o.effect(de,"metaphysics: "+O):qe=de()}catch(Se){console.error("[metaphysics] effect 包裹失败："+O,Se),qe=de()}typeof qe=="function"&&be.seatDisposers.push(qe)},pe=Ti(o,s),Ae=Li(pe);be.conversationSeats=Ae,be.chipOn=Ci(pe);const Te=()=>be.chipOn===!1?Er:Cr;if(!Ae)return;ce("conversation.input.right",()=>me({name:"conversation.input.right",id:"metaphysics-ask",order:40},Te())),ce("conversation.composer.dock",()=>me({name:"conversation.composer.dock",id:"metaphysics-dock",order:60},Si));let Ve=!1;const Ie=()=>{be.ref||Ve||(Ve=!0,be.seatOk["conversation.input.right"]||me({name:"conversation.input.right",id:"metaphysics-ask",order:40},Te()),be.seatOk["conversation.composer.dock"]||me({name:"conversation.composer.dock",id:"metaphysics-dock",order:60},Si))};let Ue=20;const ze=()=>!!(be.seatOk["conversation.input.right"]&&be.seatOk["conversation.composer.dock"]),re=()=>{be.ref||Ue<=0||ze()||(Ue-=1,Ie(),!ze()&&setTimeout(re,700))};try{setTimeout(re,700)}catch{}try{document.addEventListener("pointerdown",()=>{Ve=!1,Ie()},{once:!0,capture:!0})}catch{}}return{inject:["slots"],apply(o,s){try{Br(o,s)}catch(T){console.error("[metaphysics] apply 异常",T)}}}}});
