window.__ModuleLoader__.load({id:"dsh-metaphysics",version:"0.93.0",factory(ra){const Bt=(function(){try{return ra("react")}catch{return globalThis.React}})();if(!Bt)return{inject:[],apply(){}};const d=Bt.createElement,si={bazi:"client.chart.js",ziwei:"client.chart.js",hepan:"client.chart.js",trend:"client.chart.js",name:"client.name.js",fengshui:"client.fengshui.js",liuyao:"client.liuyao.js",meihua:"client.liuyao.js",qimen:"client.qimen.js",daliuren:"client.daliuren.js",tarot:"client.tarot.js",almanac:"client.almanac.js",convert:"client.convert.js",zeri:"client.zeri.js",chenggu:"client.chenggu.js",xiaoliuren:"client.xiaoliuren.js",qian:"client.qian.js",guanyin:"client.guanyin.js",star:"client.star.js",astro:"client.astro.js",mbti:"client.mbti.js",constitution:"client.constitution.js",wuyunliuqi:"client.wuyunliuqi.js",taiyi:"client.taiyi.js"},pi={"client.chart.js":["core","interpret"],"client.report.js":["core"],"client.prose.js":["core"],"client.overview.js":["core","interpret"],"client.name.js":["core"],"client.fengshui.js":["core"],"client.liuyao.js":["core","interpret"],"client.qimen.js":["core","interpret"],"client.daliuren.js":["core","interpret"],"client.tarot.js":["core","interpret"],"client.almanac.js":["core"],"client.convert.js":["core"],"client.zeri.js":["core"],"client.chenggu.js":["core"],"client.xiaoliuren.js":["core"],"client.qian.js":["core"],"client.guanyin.js":["core"],"client.star.js":["core"],"client.astro.js":["core"],"client.mbti.js":["core"],"client.constitution.js":["core"],"client.wuyunliuqi.js":["core"],"client.taiyi.js":["core"]},or={core:"client.shared.js",interpret:"client.shared-interpret.js"},li=[{key:"general",label:"综合",dim:null,focus:""},{key:"wealth",label:"财运",dim:"work",dims:["work","career"],focus:"钱财进出的落点主要看「工作与职业选择」与「事业发展」这两条。"},{key:"career",label:"事业",dim:"career",dims:["career"],focus:"事业发展这条与你的问题最直接。"},{key:"love",label:"感情",dim:"love",dims:["love"],focus:"感情这条与你的问题最直接。"},{key:"health",label:"健康",dim:"health",dims:["health"],focus:"健康这条与你的问题最直接；下面只作提醒，不作任何诊断。"},{key:"study",label:"学业",dim:"career",dims:["career"],focus:"学业与考试更贴近「事业发展」这条，讲的是长期积累与阶段进展。"},{key:"travel",label:"出行",dim:"overall",dims:["overall"],focus:"出行与迁动更贴近「整体运势」这条，看的是当下这一段的大环境。"}];window.__MP_VER="0.93.0",window.__MPGroups=[{title:"问一件事",hint:"心里有一件具体的事，起一卦再决定",items:[{k:"liuyao",label:"六爻",tip:"问一件具体事，最接地气"},{k:"tarot",label:"塔罗",tip:"抽牌看选择"},{k:"meihua",label:"梅花",tip:"见闻起卦"},{k:"xiaoliuren",label:"小六壬",tip:"掐指一算"},{k:"qian",label:"福签",tip:"今天翻一支"},{k:"guanyin",label:"灵签",tip:"一事一签，可再摇"}]},{title:"看一个人",hint:"看自己或身边人的性情与格局",items:[{k:"bazi",label:"八字",tip:"看这人一辈子的大盘"},{k:"ziwei",label:"紫微",tip:"分宫细看哪方面顺哪方面堵"},{k:"hepan",label:"合盘",tip:"两人合不合"},{k:"mbti",label:"人格",tip:"16 型问卷"},{k:"constitution",label:"体质",tip:"九种体质"},{k:"trend",label:"人生K",tip:"一生运势",wide:!0}]},{title:"查日子",hint:"挑时间、换农历，看一年的气与方位",items:[{k:"almanac",label:"黄历",tip:"今日宜忌"},{k:"zeri",label:"择日",tip:"挑好日子"},{k:"convert",label:"农历",tip:"公历农历"},{k:"wuyunliuqi",label:"运气",tip:"一年大势"},{k:"fengshui",label:"风水",tip:"房屋朝向"},{k:"name",label:"起名",tip:"八字选字"}]},{title:"古籍考据",hint:"古法三式与整年气运：偏研究向，日常咨询少用",items:[{k:"qimen",label:"奇门",tip:"看方位时机"},{k:"daliuren",label:"六壬",tip:"占事断来意"},{k:"taiyi",label:"太乙",tip:"积年推局"}]}],window.__MP_UNRELEASED=0;const W={};W.DIRECTIONS=li,W.compute=()=>{throw new Error("玄学引擎尚未加载")};const di=Object.create(null),Pn=Object.create(null);function sr(o){return si[o]||si.bazi||"client.chart.js"}const ci=()=>typeof performance<"u"&&performance.now?performance.now():Date.now(),mi={},an=Object.create(null);function gi(o){if(mi[o])return Promise.resolve();if(!an[o]){const s=or[o];an[o]=ra.async(`./${s}`).then(()=>{const N=globalThis.__MP_SHARED_READY__;if(!N||N[o]!==!0)throw new Error(`玄学引擎共享分块 ${s} 未注册`);mi[o]=!0}).catch(N=>{throw an[o]=null,N})}return an[o]}async function pr(o){const s=pi&&pi[o]||["core"];await gi("core"),s.includes("interpret")&&await gi("interpret")}async function lr(o){const s=sr(o);let N=di[s];const pe=!!N,ue=ci();if(!N){if(!ra||typeof ra.async!="function")throw new Error("当前宿主不支持客户端分块加载（require.async 缺失），请升级 DeepSeek Harness");await pr(s);let re=Pn[s];re||(re=ra.async(`./${s}`).then(ge=>{const de=ge&&(ge.Engine||ge.default);if(!de||typeof de.compute!="function")throw new Error(`玄学引擎分块 ${s} 未返回 Engine`);return di[s]=de,de}),Pn[s]=re,re.catch(()=>{}).then(()=>{delete Pn[s]})),N=await re}for(const re of Object.keys(N))N[re]!==void 0&&(W[re]=N[re]);return Array.isArray(W.DIRECTIONS)||(W.DIRECTIONS=li),window.Engine=W,window.__MP_ENGINE_READY__=!0,window.__MP_LAST_LOAD={tab:o,chunk:s,cached:pe,ms:Math.round((ci()-ue)*10)/10},W}window.__mpEnsureEngine=lr,window.Engine=W,(function(){const o={liuyao:!0,meihua:!0,daliuren:!0,tarot:!0},s=oe=>!!o[oe],N={general:"other",wealth:"business",career:"career",love:"love",health:"other",study:"career",travel:"action"},pe=oe=>N[oe]||"other",ue="#ffffff",re="#1c1a15";function ge(oe){const O=String(oe??"").match(/rgba?\(([^)]+)\)/i);if(!O)return null;const te=O[1].split(/[,\s/]+/).filter(Boolean).map(Number);return te.length<3||te.slice(0,3).some(me=>!Number.isFinite(me))||te.length>3&&Number.isFinite(te[3])&&te[3]<.95?null:[te[0],te[1],te[2]]}function de(oe){const O=String(oe||"").replace("#",""),te=O.length===3?O.split("").map(me=>me+me).join(""):O;return/^[0-9a-f]{6}$/i.test(te)?[0,2,4].map(me=>parseInt(te.slice(me,me+2),16)):null}function Ne(oe){const O=te=>{const me=te/255;return me<=.03928?me/12.92:Math.pow((me+.055)/1.055,2.4)};return .2126*O(oe[0])+.7152*O(oe[1])+.0722*O(oe[2])}function Te(oe,O){const te=Ne(oe),me=Ne(O),qe=Math.max(te,me),Se=Math.min(te,me);return(qe+.05)/(Se+.05)}function Ze(oe){const O=typeof oe=="string"?ge(oe):oe;return O?Te(O,de(ue))>=Te(O,de(re))?ue:re:""}function De(oe){const O=String(oe??"").trim();if(!O)return{lines:null,warning:""};const te=O.split(/[^0-9]+/).filter(Boolean).map(Number),me=te.filter(qe=>![6,7,8,9].includes(qe));return te.length===6&&me.length===0?{lines:te,warning:""}:{lines:null,warning:te.length!==6?`爻值需要正好 6 个数字（当前 ${te.length} 个），本次按随机摇卦。`:`爻值只能是 6/7/8/9（收到 ${me.join("/")}），本次按随机摇卦。`}}function Be(oe){const O=String(oe??"").trim();if(!O)return null;const te=Number(O);return Number.isFinite(te)?te:null}function ze(oe){const O=oe instanceof Date?oe:new Date,te=me=>String(me).padStart(2,"0");return`${O.getFullYear()}-${te(O.getMonth()+1)}-${te(O.getDate())}`}window.__MPCore={NEED_ASK:o,needAsk:s,parseLines:De,toNumber:Be,parseRGB:ge,hexToRGB:de,luminance:Ne,contrastRatio:Te,pickOnColor:Ze,ON_DARK:ue,ON_LIGHT:re,kindOfDirection:pe,todayStamp:ze}})(),(function(){const o=`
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
`,s=window.__PP=window.__PP||{};s.CSS=o,s.sameEntry=function(n,t){return!n||!t?!1:n.kind===t.kind&&n.date===t.date&&n.time===t.time&&n.gender===t.gender&&!!n.hourUnknown==!!t.hourUnknown&&n.trueSolar!==!1==(t.trueSolar!==!1)&&n.lateZi!==!1==(t.lateZi!==!1)&&n.address===t.address&&n.lines===t.lines&&n.question===t.question&&n.mhMode===t.mhMode&&n.upper===t.upper&&n.lower===t.lower&&n.direction===t.direction&&n.spread===t.spread&&n.changing===t.changing&&(n.kind!=="qimen"||n.qimenRule===t.qimenRule&&n.qLateZi===t.qLateZi)&&(n.kind!=="zeri"||n.task===t.task&&n.days===t.days&&n.shengXiao===t.shengXiao&&n.zCand===t.zCand)&&(n.kind!=="xiaoliuren"||n.xlrMode===t.xlrMode&&n.num1===t.num1&&n.num2===t.num2&&n.num3===t.num3)&&(n.kind!=="trend"||n.toAge===t.toAge)&&(n.kind!=="fengshui"||n.fsMode===t.fsMode&&n.fsPeriod===t.fsPeriod&&n.sitting===t.sitting&&n.facing===t.facing)&&(n.kind!=="name"||n.nnMode===t.nnMode&&n.surname===t.surname&&n.givenName===t.givenName&&n.limitN===t.limitN)&&(n.kind!=="convert"||n.convMode===t.convMode&&n.lunarDate===t.lunarDate&&!!n.leapMonth==!!t.leapMonth)&&(n.kind!=="hepan"||n.hpChart===t.hpChart&&n.partnerDate===t.partnerDate&&n.partnerTime===t.partnerTime&&n.partnerGender===t.partnerGender&&n.partnerAddress===t.partnerAddress&&!!n.thirdOn==!!t.thirdOn&&n.p2Date===t.p2Date&&n.p2Time===t.p2Time&&n.p2Gender===t.p2Gender&&n.p2Address===t.p2Address)};const N="data:image/webp;base64,UklGRloFAABXRUJQVlA4TE0FAAAvj8AjAA8w//M///MfeLDs/p/bRlKpKQx7wi5Hm3O55RfY3smJNUEYHucdoq+b3YFwqTECxI287k3PsMe8bItozoFovsAakilA3ihRmKC/4FL9AFaRPekBIvoPwXHbSFIZEOCemT086fYf8MUpmUDIY8jVeg0FRwMe09zva3GaZZIkqwCXkSWZ1jibAx1WCdHXcpllUB4bAozPsd3KpVxhDZcYZCITLBbiVKYIlKMdLSvcwbnNpTvwtCC8Z6KsZeouuOIKLlpqDkE8TFyhceiHaaAwd3zi/tDjLapOSN4PmOdrvOWH9wIlK3aj8jjjumW2xMj4ga9FiWAwSOWNhh9oMcdr3cFI3miPo/ZouWwxH9PC9988GSiE5mNmDhD+i1fCrpJk5sDDxPBfrUOqysxKnbuQUmqsNPR8LMjMXHwgyqOTVCqYmYsKd/hcJE5o3IGnZIKEl6J8zeLA0WB8Lrdye6xX0HCJNc6AOKlLKfsMOIy47/t+GIYhcZZYZ6mFfZZkgtZyNABA/Ox4eQGsCwCw8H6/nALZuM1Bq0/WXO6e+Jn42RaA/l+eT9QOm03nmt8vARl2R8OYKlSbTsfvzy1Dy27zxBPizSUgdZ7nMe3+8SdcPiOBoyXW+n9n+xl4D5trvoaTIAhHEcXwejjvNA2H5GHSwwdPCI237uENlecU4xNVD5z7fnkYpgjotwTgccvcqbnEyAohfHMq7iFQdXyi4uAb3ve1CFWQFjEieOBzfuArYzQe46oV4ke+licqyE18wjlsek9gAQBSFRFFO7BNp6MbxoxYZeJaizoIf7nEJbYAAD3D/mzPwQFReoxVWaFAIA9c11zG5plLklB5djiMJVlAIDQnaqClrj+BhRU54sLS6WhLMMI4tqf11dq3fmjEcdsJfvbHLZcFxxPiA+fFG7Uin8Q7cK47fvkeMAXGURxXNdSmtmEcE/4h8ITcOt971mpmkx34HwUAo1Bqtp/twXu8IQhpTHHVMOXfamo0U/G9utGFaf4BPAE4Wt0F1GyGHTjQ0bX9XUiKY1DTfRjjGFWz+TJPAFWYBgCMH7RMmPd63NfOQ48lmaTIutwzjzDru5M3huby5KtPCAELVF5g98m+8R56diPD94liqumOr83JkeHwBnmViSeENqdLqlzRhPCXf6BZa2B2BvR4b9GQjaM4Ahhn5w3j8TBmVnzQjMLEJ723IHx/iSx7Q/0WsaEh/BdPa+6NCF5LlLWAIsSf7PUNvy76i7eW8l6WFopAXsUZPygPT2UajMY3CJUd5WFZSwsi0Ce7Q3sfAOLduvKsQBwBj/fOAdG/8vIgHY8RXzWxaWPFX/5yCcjjo3dXq2KN2RkmuC4gSnmyRKDyXBE89LgWpfAbTzAbmkbGBH8SEB+YplD3871qPHW38kjLVaGgJo0ncymuKJm6JMlrPL0NkQZGS/Oulv+zmgduAQXsrU3RLzGdZnJw4wahsrbJga1rkLVxnvgAFxcXuK8UYWdvf7ndAqsVsMe+ubkWkIMBgVA1t9u01iVZa27Ai1quoLCztyS2wFqj+CfO9vYm1QupAyVHEUXE/aFFKFfJ4ZCYvZEbgfx9inYP2NoAgMZm7y8vsmCg4hjU2P4Hp9Ms6Fp3ejPKrA5qBH/AZVgfW2AB+Xoa5Ihgz+Hc6KbuUEaoeJi4tkEzFFw8oKyZLxZYyEGY5oijnaxwl88XmMpu2B0iZpVMZCJKYxAORnWQtf2xBbDSusDsbG/OAJ7w9dG7r6eFytUfAJcRrvnaebmbujcYXQU8pnHo69deHaQBRRTZ5+1Y4ni1XK1Vvj/DF6YAAA==",pe="data:image/webp;base64,UklGRhIDAABXRUJQVlA4TAYDAAAvfAKfAA8w//M///MfeJDc2LbcRlfwtFQIDIWhkaEpFIXgZQ+EHsB/731fhne3h4j+Q5IkN25U+EBjlo4GiFnO9d1q+V8/V5jaByt+FIu44lH1gZMXUUR11FC0wtUjzLAMVXu5ndJxrxfgU5q6C9TUYvhRIjzLGI8aap2VLQBR3BTXkFdLb3/xBrc22pimTG0j2gQdiEAXeoBjO7nAhJ5ruikqizU5UwMA6OeoBPPEXpQNS9zrC0SYCjITZX2NS5ciZkMyFG0k3VeUUY8yow6MCFcvpOTWvJOovGRzlK4+qsi9WFEtsgcZQxDu1BSbnAk9cWYmzcBLB1sZ+MLCxSGXc6KMRBu2sifSjBxZASb0NEvSNFOnWj2tdCLs3GOPLjX0UJkOo4w+gMio415D4NR2CQi7612ER5dnco5dcHBTn7oUEZOTdl8mLq4qykysPsCGNVV6R2F8rZaT0XuUYY8aJaeVXoQrVTvaNesS+UDkmSJfu/toswAdExPRChitFWVUrQjUNONNblFE3q67E7mrSjNF0iXAcNmjCgk9RHeeLVorwUznHLsX9UNQ94Li5HnHSzMXsbKjMbmaoKoGVZxzqI4ty6gmBru7rta9qG473NwjvY8OVUQlGeNezc9lka9NvZN8dKtQuaNIM2XePF52x+Q7iY1DlyYBhRl9KlWPUibuqibeTc1eNMU0As96gf72V9Nh8xpiN6ZuKRJorrrgsJnFmNwKLpLOqDwZj/KMCnSnVJYLLLj51UfzbppmqOamG7PteNn98+oGcFNmSRpl7AzzMpNmRlNyLaH21zZVVYFGd5xicj8owJxqbZrRIahZl+SXr/O1Ti20buJ4NXFxFWP6cr5WJNA1RSZnVqET7y5Z5gpTpHbtRPwoD+1BdCLKNQ8WIjmHpbuFp1O7utDDvmZMLr9M3lEwMHfXU9I/MOuFGQdP+Bq/qGpT8eZhRh0vXecekkdIr0emqSqV3ryO2pwz8Xsc7NFlnoG9rubphgVS/SgpZ2Wb5Bz1tfDy/f6P0P/5swA=",ue="2027-01-06",re=e=>String(e).padStart(2,"0");function ge(e){const n=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(e||""));if(!n)return!1;const t=Number(n[1]),p=Number(n[2]),r=Number(n[3]);if(p<1||p>12||r<1)return!1;const c=[31,t%4===0&&t%100!==0||t%400===0?29:28,31,30,31,30,31,31,30,31,30,31];return r<=c[p-1]}function de(e){const n=/^(\d{4})\s*[年./-]\s*(\d{1,2})\s*[月./-]\s*(\d{1,2})\s*日?$/.exec(String(e||"").trim());if(!n)return"";const t=`${n[1]}-${re(n[2])}-${re(n[3])}`;return ge(t)?t:""}function Ne(e){const n=String(e||"").trim();if(/^\d{0,4}(-\d{0,2}){0,2}$/.test(n))return n;if(/[年月日/.]/.test(n)){const p=de(n);if(p)return p}const t=n.replace(/\D/g,"").slice(0,8);return t.length<=4?t:t.length<=6?`${t.slice(0,4)}-${t.slice(4)}`:`${t.slice(0,4)}-${t.slice(4,6)}-${t.slice(6)}`}function Te(e){try{return JSON.parse(window.localStorage.getItem(e)||"null")}catch{return null}}function Ze(e,n){try{window.localStorage.setItem(e,JSON.stringify(n))}catch{}}function De(e){let n=2166136261;for(let t=0;t<e.length;t+=1)n^=e.charCodeAt(t),n=Math.imul(n,16777619)>>>0;return(n>>>0).toString(36)}function Be(e){const n=new Date(e);if(Number.isNaN(n.getTime()))return"";const t=r=>new Date(r.getFullYear(),r.getMonth(),r.getDate()).getTime(),p=Math.round((t(new Date)-t(n))/864e5);return p<=0?"今天":p===1?"昨天":`${re(n.getMonth()+1)}-${re(n.getDate())}`}function ze(){const e=new Date;return{date:`${e.getFullYear()}-${re(e.getMonth()+1)}-${re(e.getDate())}`,time:`${re(e.getHours())}:${re(e.getMinutes())}`}}s.isoDateOk=ge,s.normalizeDateText=de,s.maskDateText=Ne,s.storeGet=Te,s.storeSet=Ze,s.hash36=De,s.dayLabel=Be,s.nowParts=ze;const oe=".mp-askfree,.mp-askbox,.mp-askblock,.mp-askonly,.mp-seat";s.ASK_FREE=oe,s.lockParams=function(e,n){if(!e||!e.querySelectorAll)return 0;let t=0;return e.querySelectorAll("input, select, textarea").forEach(p=>{if(p.closest(oe)){p.disabled=!1,p.readOnly=!1;return}p.tagName==="SELECT"||p.type==="checkbox"||p.type==="radio"||p.type==="button"?p.disabled=!!n:p.readOnly=!!n,t++}),t};const O={主星:"main",吉星:"good",煞星:"bad",辅星:"aux",杂曜:"minor"},te={禄:"lu",权:"quan",科:"ke",忌:"ji"},me=new Set(["三台","八座","恩光","天贵"]),qe={庙:"good",旺:"good",得:"mid",利:"mid",平:"mid",不:"bad",陷:"bad"},Se={巳:[1,1],午:[1,2],未:[1,3],申:[1,4],辰:[2,1],酉:[2,4],卯:[3,1],戌:[3,4],寅:[4,1],丑:[4,2],子:[4,3],亥:[4,4]},Ye={乾:[1,1,1],兑:[1,1,0],离:[1,0,1],震:[1,0,0],巽:[0,1,1],坎:[0,1,0],艮:[0,0,1],坤:[0,0,0]},ha=["初爻","二爻","三爻","四爻","五爻","上爻"],a=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"),La=(e,n)=>{const t=String(e??""),p=n?l=>a(l).replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>"):l=>a(l),r=t.match(/^(\s*[^。！？!?]{6,79}[。！？!?])([\s\S]+)$/);return!r||!r[2].trim()?p(t):`<b class="mp-it-key">${p(r[1])}</b>${p(r[2])}`},Wa=(e,n,t)=>{const f=Math.round(43),w=e?`<rect x="0" y="${2.5}" width="104" height="7" rx="${1.6}" fill="currentColor"/>`:`<rect x="0" y="${2.5}" width="${f}" height="7" rx="${1.6}" fill="currentColor"/><rect x="${f+18}" y="${2.5}" width="${104-f-18}" height="7" rx="${1.6}" fill="currentColor"/>`;return`<svg class="mp-hex${n?" hex-on":""}${t?" "+t:""}" viewBox="0 0 104 12" preserveAspectRatio="none" aria-hidden="true" focusable="false">${w}</svg>`},Ca={木:"M6 1.6V10.8M6 5.2 2.6 2.2M6 7.4 9.4 4.4",火:"M6 1.4C7.6 3.6 9.2 5.4 9.2 7.6A3.2 3.2 0 0 1 2.8 7.6C2.8 5.4 4.4 3.6 6 1.4Z",土:"M1.6 9.6h8.8M6 2.4v7.2M3.4 5.6h5.2",金:"M6 1.2 10.6 6 6 10.8 1.4 6Z",水:"M1.4 7.2C2.9 4.2 4.5 10.2 6 7.2 7.5 4.2 9.1 10.2 10.6 7.2"},Ja=e=>{const n=Ca[e];return n?`<svg class="mp-wxi" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="${n}" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`:""},lt=e=>`<svg class="mp-trig" viewBox="0 0 14 10" aria-hidden="true" focusable="false">${(Ye[e]||[0,0,0]).slice().reverse().map((p,r)=>{const l=r*4;return p?`<rect x="0" y="${l}" width="14" height="2" rx="0.6" fill="currentColor"/>`:`<rect x="0" y="${l}" width="5.6" height="2" rx="0.6" fill="currentColor"/><rect x="8.4" y="${l}" width="5.6" height="2" rx="0.6" fill="currentColor"/>`}).join("")}</svg>`;s._hexBar=Wa,s._wxIcon=Ja,s._triGlyph=lt;function un(e,n,t){return!e||!e.length?"":e.map(p=>{const r=O[p.type]||"aux",l=p.mutagen?`<i class="pp-m ${te[p.mutagen]}">${p.mutagen}</i>`:"",c=n&&n[p.name],m=c?`<i class="pp-m view ${te[c]}">${c}</i>`:"",u=p.brightness?`<em class="pp-b ${qe[p.brightness]||"mid"}">${p.brightness}</em>`:"",f=p.inTemple?'<em class="pp-b good">庙</em>':"",w=t&&t[p.name]?Qa(t[p.name],p.name):"",L=me.has(p.name)?" st-sbg":"";return`<span class="pp-st ${r}${L}">${w}${p.name}${u}${f}${l}${m}</span>`}).join("")}function St(e){const n=[];for(let t=0;t<6;t++)n.push(e+t*12);return n.join(",")}const Ia=["命宫","兄弟","夫妻","子女","财帛","疾厄","迁移","交友","官禄","田宅","福德","父母"],Ue=["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"],Ge=e=>(e%12+12)%12,dt=(e,n)=>e!==n&&[Ge(n+4),Ge(n+8),Ge(n+6)].includes(e);function fn(e,n,t,p,r,l,c,m){const u=Se[e.branch]||[1,1],f=Ue.indexOf(e.branch),w=["pp-cell"];f===n?w.push("pp-soul"):dt(f,n)&&w.push("pp-tri"),e.isBody&&w.push("pp-shen"),m&&e.branch===m&&w.push("pp-laiyin"),u[0]===4&&w.push("pp-lastrow"),u[1]===4&&w.push("pp-lastcol");const L=e.shensha||{},k=Ia[Ge(n-f)];let z="";if(f===n&&p){const Z=q=>(O[q.type]||"")==="main";if(!(e.stars||[]).some(Z)){const q=p.find(T=>Ue.indexOf(T.branch)===Ge(f+6)),K=q?(q.stars||[]).filter(Z):[];K.length&&(z=`<div class="pp-borrow" title="命宫无主星，借对宫（迁移宫）主星">借 ${K.map(T=>T.name).join(" ")}</div>`)}}return`<div class="${w.join(" ")}" data-pi="${f}" data-view="${t}" role="button" tabindex="0" aria-expanded="false" style="grid-row:${u[0]};grid-column:${u[1]}">
      <div class="pp-stars">${un(e.stars,r,xn(e))}</div>
      ${z}
      <div class="pp-ages">${St(e.xiaoxian.age)}</div>
      ${ct(e,l)}
      ${Mt(e,c)}
      <div class="pp-foot">
        <div class="ft-l">
          <span class="ft-dx"><span class="pp-ss-txt">${L.boshi}</span> ${e.daxian.start}-${e.daxian.end}</span>
          <span class="pp-ss-txt">${L.jiangqian}</span>
          <span class="pp-ss-txt">${L.suiqi}</span>
        </div>
        <div class="ft-r">
          <span class="pp-ss-txt">${L.changsheng}</span>
          <span>${e.ganzhi}</span>
          <span class="ft-pn">${k}</span>
        </div>
      </div>
    </div>`}function Qa(e,n){return`<span class="pp-zha ${te[e]}" title="自化${a(e)}：${a(n)}·宫干化回本宫"><svg class="z-a" viewBox="0 0 22 9" role="img" aria-label="自化${a(e)}">
        <path class="z-shaft" d="M1 7C6.6 7 11.4 5.6 17.2 3.2"/>
        <path class="z-head" d="M20.2 2 17.8 4.9 16.6 1.9Z"/>
      </svg></span>`}s._zhaMark=Qa;function xn(e){const n={};for(const t of e.selfHua||[])!t||!t.star||!te[t.type]||n[t.star]||(n[t.star]=t.type);return n}function ct(e,n){const t=n&&n[e.branch]||[];if(!t.length)return"";const p=t.map(r=>`<i class="${te[r.type]||""}" title="${a(r.star)}化${a(r.type)}">${a(r.type)}<em>→${a(r.palace||"未上盘")}</em></i>`).join("");return`<div class="pp-fx">${a(e.ganzhi)}宫干 ${p}</div>`}function Mt(e,n){const t=n&&n[e.branch]||null;return t?`<div class="pp-hs">${Object.entries(t).map(([r,l])=>`<i>${a(r)}<em>${a(l)}</em></i>`).join("")}</div>`:""}function Yt(e){try{const n=window.Engine||window.__PP&&window.__PP.Engine;if(!n||!n.buildBazi||!e.input)return"";const t=n.buildBazi({year:e.input.year,month:e.input.month,day:e.input.day,hour:e.input.hour,minute:e.input.minute,gender:e.input.gender,trueSolar:!1});return["year","month","day","hour"].map(p=>t.pillars[p].ganzhi).join(" ")}catch{return""}}function In(e){try{const n=window.Engine||window.__PP&&window.__PP.Engine;return!n||!n.buildBazi||!e.input?null:n.buildBazi({year:e.input.year,month:e.input.month,day:e.input.day,hour:e.input.hour,minute:e.input.minute,gender:e.input.gender,trueSolar:!1}).pillars.day.stem}catch{return null}}s.ziweiHTML=function(e){const n=Ue.indexOf(e.soul.branch),t=e.liunian&&e.liunian[0]||null,p=t?t.age:1,r=e.palaces.find($=>p>=$.daxian.start&&p<=$.daxian.end)||e.palaces[0],l=Ue.indexOf(r.branch),c=t?Ue.indexOf(t.lifePalace.branch):n,m=$=>{const P={};for(const H of $||[])H&&H.star&&(P[H.star]=H.type);return P},u=(e.daxianList||[]).find($=>$.branch===r.branch)||null,f={da:m(u&&u.mutagenHits),ln:m(t&&t.mutagenHits)},w={};for(const $ of e.daxianList||[])w[$.branch]=$.mutagenHits||[];const L=(()=>{const $=In(e);if(!$)return null;const P=(e.daxianList||[]).find(ke=>ke.stem===$);if(!P)return null;const H={};for(const ke of e.palaces)for(const ve of ke.stars||[])ve.name in H||(H[ve.name]=ke.branch);return{stem:$,items:(P.mutagenHits||[]).map(ke=>({type:ke.type,star:ke.star,branch:H[ke.star]||null,palace:H[ke.star]?(e.palaces.find(ve=>ve.branch===H[ke.star])||{}).palace:null}))}})();let k=null;if(t){k={};for(const[$,P]of Object.entries(t))/^(流|年解)/.test($)&&typeof P=="string"&&Ue.includes(P)&&(k[P]=k[P]||{},k[P][$]=P)}const z={da:u&&u.yunStars?(()=>{const $={};for(const[P,H]of Object.entries(u.yunStars))($[H]=$[H]||{})[P]=H;if(u.yunSuiqi)for(const[P,H]of Object.entries(u.yunSuiqi))($[H]=$[H]||{})[P]=H;if(u.yunJiangqian)for(const[P,H]of Object.entries(u.yunJiangqian))($[H]=$[H]||{})[P]=H;return $})():null,ln:k};if(e.liunian&&e.liunian.length){const $=e.liunian.find(P=>P.ganzhi===(e._lnSel||e.liunian[0].ganzhi))||e.liunian[0];if($.lnSuiqi)for(const[P,H]of Object.entries($.lnSuiqi))(k[H]=k[H]||{})[P]=H;if($.lnJiangqian)for(const[P,H]of Object.entries($.lnJiangqian))(k[H]=k[H]||{})[P]=H}const Z=($,P)=>e.palaces.map(H=>fn(H,$,P,e.palaces,f[P]||null,w,z[P]||null,e.laiyin&&e.laiyin.branch)).join(""),q=($,P)=>`<div class="pp-center">
        ${P==="da"?`<div class="ct-t1">大限 ${r.ganzhi}　${r.daxian.start}–${r.daxian.end} 虚岁</div>`:P==="ln"&&t?`<div class="ct-t1">流年 ${t.ganzhi}　虚岁 ${t.age}</div>`:`<div class="ct-t1">${e.daxian.rule.slice(0,2)}　${e.bureau.name}</div>`}
        <div class="ct-t2">公历 ${e.input.year}-${String(e.input.month).padStart(2,"0")}-${String(e.input.day).padStart(2,"0")} ${String(e.input.hour).padStart(2,"0")}:${String(e.input.minute).padStart(2,"0")}</div>
        <div class="ct-t2">农历 ${e.lunar.year}年${e.lunar.isLeap?`闰${e.lunar.monthRaw||e.lunar.month}`:e.lunar.month}月${e.lunar.day}日${e.hourBranch}时${e.lunar.isLeap&&e.lunar.monthRaw&&e.lunar.month!==e.lunar.monthRaw?`（按${e.lunar.month}月起盘）`:""}</div>
        ${Yt(e)?`<div class="ct-t3">${Yt(e)}</div>`:""}
        ${e.nonJieqi?`<div class="ct-t3 ct-t3nj" title="${a(e.nonJieqi.note)}">${e.nonJieqi.year} ${e.nonJieqi.month} ${e.nonJieqi.day} ${e.nonJieqi.hour}<em class="nj-tag">非节气</em></div>`:""}
        <div class="ct-t4">命主 ${e.lifeMaster}${e.lifeMasterNote?`<span class="pp-dim" title="${a(e.lifeMasterNote)}">＊</span>`:""}　身主 ${e.bodyMaster}${e.bodyMasterNote?`<span class="pp-dim" title="${a(e.bodyMasterNote)}">＊</span>`:""}</div>
        <div class="ct-t4">命宫 ${e.soul.branch}　身宫 ${e.body.branch}</div>
        ${P==="da"||P==="ln"?`<div class="ct-t4 pp-viewhua">${P==="da"?"大限":"流年"}四化　${(P==="da"?f.da:f.ln)&&Object.keys(P==="da"?f.da:f.ln).length?Object.entries(P==="da"?f.da:f.ln).map(([ke,ve])=>`${ke}化${ve}`).join("　"):'<span class="pp-dim">未飞四化</span>'}</div>`:""}
        <div class="pp-copts">
          <details class="pp-cmore"><summary>盘心细项</summary>
            <div class="ct-t4">子年斗君 ${e.doujun?e.doujun.zinian:"—"}　流年斗君 ${t&&t.doujun?t.doujun:"—"}</div>
            <div class="ct-t4">紫微 ${e.ziwei}　天府 ${e.tianfu}　${P==="da"?"大限命宫 "+Ue[l]:P==="ln"?"流年命宫 "+Ue[c]:"本命命宫 "+e.soul.branch}</div>
          </details>
          <div class="pp-legend"><span class="pp-m lu">禄</span><span class="pp-m quan">权</span><span class="pp-m ke">科</span><span class="pp-m ji">忌</span><details class="pp-lg"><summary>图例</summary><div class="pp-lg-b"><span class="lg-t">实心=生年四化</span><span class="lg-t">空心=大限/流年四化</span><span class="lg-t">箭头=自化</span><span class="lg-t">红框=命宫</span><span class="lg-t">浅底=三方四正</span></div></details></div>
        </div>
      </div>`,K=$=>{const P=$==="da"?`大限 ${r.ganzhi}`:$==="ln"&&t?`流年 ${t.ganzhi}`:"本命",H=(Yt(e)||"").split(" ")[0]||"";return`<div class="pp-cal"><b class="cal-sc"></b><span class="cal-sep">·</span><span>${P}</span>${H?`<span class="cal-sep">·</span><span>${e.input.year} ${H}</span>`:""}</div>`},T=($,P,H)=>`<div class="pp-body ${$}" data-view="${H}" data-soul="${P}">${K(H)}<div class="pp-grid">${Z(P,H)}${q(P,H)}</div><div class="pp-detail"></div></div>`,ne=e.changqu,U=ne?`<div class="pp-chips">
      <span class="pp-chip">昌 ${ne.wenchang.branch}（${ne.wenchang.palace}）</span>
      <span class="pp-chip">曲 ${ne.wenqu.branch}（${ne.wenqu.palace}）</span>
      <span class="pp-chip">${ne.relation}</span>
      <span class="pp-chip">入命三方 ${ne.inSoulSanfang?"是":"否"}</span>
      <span class="pp-chip ${ne.absorb.label==="杂"?"warn":"ok"}">吸收·${ne.absorb.label}</span>
    </div>`:"",ee=(e.patterns||[]).length?`<div class="pp-chips">${e.patterns.map($=>{const P=$.status==="broken"&&Array.isArray($.breaks)&&$.breaks.length,H=`${$.evidence||""}${P?`；破格：${$.breaks.join("；")}`:""}`;return`<span class="pp-chip ${P?"broken":$.tone==="good"?"ok":$.tone==="bad"?"warn":""}" title="${a(H)}">${$.name}${P?"（破格）":""}</span>`}).join("")}</div>`:"",A=(e.daxianList||[]).length?`<div class="pp-chips">${e.daxianList.slice(0,8).map($=>`<span class="pp-chip" title="${a(`${$.ganzhi} 宫干四化：`+$.mutagenHits.map(P=>`${P.star}化${P.type}→${P.palace||"未上盘"}`).join("、"))}">${$.branch} ${$.ages[0]}-${$.ages[1]}</span>`).join("")}</div>`:"",S=t&&t.mutagenHits&&t.mutagenHits.length?`<div class="pp-chips">${t.mutagenHits.map($=>`<span class="pp-chip ${$.type==="忌"?"warn":$.type==="禄"?"ok":""}">${$.star}化${$.type}→${$.palace||"未上盘"}</span>`).join("")}</div>`:"",_=e.zuoyao,v=_?_.placed&&_.placed.length?`<div class="pp-sec"><div class="pp-sec-h">杂曜全表 · 已排 ${_.placed.length} 颗（${_.starTotal} 颗盘）</div>
        <div class="pp-chips">${_.placed.map($=>`<span class="pp-chip${$.inTemple?" ok":""}" title="${a($.meaning||"")}">${a($.name)} ${a($.branch)}（${a($.palace)}）${$.inTemple?"·庙":""}</span>`).join("")}</div>
        <details class="pp-zy"><summary>逐颗安星诀（${_.placed.length} 条 · 出多处近代通行辑本并核，属通行说，不是《全书》原文）</summary><div class="pp-zy-v">${a(_.verses).replace(/\n/g,"<br>")}</div></div></details>
        ${_.skipped&&_.skipped.length?`<div class="pp-zy-s">${_.skipped.map($=>a($)).join("")}</div>`:""}</div>`:`<div class="pp-sec"><details class="pp-zy-s pp-zy-min"><summary class="pp-sec-h">杂曜 · 本盘 ${_.starTotal} 颗（通行简盘）</summary>
        <div class="zy-s-v">开「杂曜全表」追加十二颗：解神·天巫·天月·阴煞（生月）／天官·天福·天厨（生年干）／蜚廉·天德·年解（生年支）／天才（命宫＋生年支）·天寿（身宫＋生年支）。${_.skipped&&_.skipped.length?`不另立：${_.skipped.map($=>a($)).join("")}`:""}</div></details></div>`:"",Y=e.flyChains?(()=>{const $=["禄","权","科","忌"].map(P=>{const H=e.flyChains[P];if(!H||!H.steps.length)return"";const ke=H.path.map(G=>String(G).replace(/宫$/,"")).join("→"),ve=H.steps.map(G=>`${G.from}（${G.fromStem}）化${P}${G.star}→${G.to}`).join("；");return`<span class="pp-chip ${P==="忌"?"warn":P==="禄"?"ok":""}" title="${a(ve)}">飞${P} ${a(ke)}${H.closed?"↺":""}</span>`}).join("");return $?`<div class="pp-chips">${$}</div>`:""})():"",le=e.flyComposite&&Array.isArray(e.flyComposite.labels)&&e.flyComposite.labels.length?`<div class="pp-chips">${e.flyComposite.labels.map($=>{const P=/忌/.test($)?"warn":/自化/.test($)?"":"ok",H=C=>String(C).replace(/^.*?会/,"").replace(/^禄忌同宫/,"").replace(/自化$/,""),ke=(e.flyComposite.targets||[]).find(C=>C.palace===H($)),ve=ke?ke.incoming.map(C=>`${C.from}化${C.type}${C.star}`).join("、"):e.flyComposite.note;return`<span class="pp-chip ${P}" title="${a(ve)}">三方四正 ${a($)}</span>`}).join("")}</div>`:"",ye=e.flow,Ae=ye?(()=>{const $=ve=>(ve.mutagenHits||[]).length?ve.mutagenHits.map(C=>`<i>${C.star}化${C.type}<em>→${C.palace||"未上盘"}</em></i>`).join(""):'<i class="dim">宫干无四化</i>',P=(ve,C,G,J)=>`<div class="flow-row" data-t="${ve}"><b>${C}</b><span class="flow-p"><span class="flow-k">${G.ganzhi||"—"}　落${G.palace||"未上盘"}（${G.branch}）</span>${J?`<em class="flow-same">${J}</em>`:""}</span><span class="flow-m">${$(G)}</span></div>`,ke=ye.day.branch===ye.month.branch?"（日数走满一圈，故同宫）":"";return`<div class="pp-flow">
        <div class="flow-row"><b>基准</b><span class="flow-p">${ye.asOf.solar}</span><span class="flow-m">农历 ${ye.asOf.lunar}　流年 ${ye.asOf.yearGanzhi}（斗君 ${ye.year.doujun}）</span></div>
        ${P("month",`流月 ${ye.month.index} 月`,ye.month)}
        ${P("day",`流日 ${ye.day.index} 日`,ye.day,ke)}
        ${P("hour",`流时 ${Ue[ye.hour.hourIndex]}时`,ye.hour)}
      </div>`})():"";s._zw=e;const V={巳:[1,1],午:[1,2],未:[1,3],申:[1,4],辰:[2,1],酉:[2,4],卯:[3,1],戌:[3,4],寅:[4,1],丑:[4,2],子:[4,3],亥:[4,4]},Le=`<div class="zw-map" role="img" aria-label="紫微主星分布速览">${(e.palaces||[]).map($=>{const P=V[$.branch];if(!P)return"";const H=($.stars||[]).filter(ve=>ve.type==="主星"),ke=H.length?H.map(ve=>`${a(ve.name)}${ve.mutagen?`<em class="${ve.mutagen==="禄"?"lu":ve.mutagen==="权"?"quan":ve.mutagen==="科"?"ke":"ji"}">${a(ve.mutagen)}</em>`:""}${ve.brightness?`<u${/陷|不/.test(ve.brightness)?' class="fall"':""}>${a(ve.brightness)}</u>`:""}`).join("·"):"空宫";return`<div class="zw-mc${$.isSoul?" soul":""}${$.isBody?" body":""}${H.length?"":" empty"}" style="grid-area:${P[0]}/${P[1]}"><b>${a($.branch)}<i>${a($.palace||"")}</i></b><span class="zw-ms">${ke}</span>${$.isSoul?'<span class="zw-tag">命</span>':""}${$.isBody?'<span class="zw-tag b">身</span>':""}</div>`}).join("")}<div class="zw-map-center">主星分布</div></div>`;return s.briefHTML(e)+Le+`<div class="pp">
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
      ${ye?'<input type="checkbox" id="ppm-t-month" class="pp-r"><input type="checkbox" id="ppm-t-day" class="pp-r"><input type="checkbox" id="ppm-t-hour" class="pp-r">':""}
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
      ${ye?`<div class="pp-modes pp-time">
        <label for="ppm-t-month">＋流月</label><label for="ppm-t-day">＋流日</label><label for="ppm-t-hour">＋流时</label>
        <span class="pp-soon">要落到这个月这几天，再往下一层</span>
      </div>`:""}
      <div class="pp-modes pp-schools">
        <label for="ppm-sc-sihe">四化</label><label for="ppm-sc-feixing">飞星</label><label for="ppm-sc-sanhe">三合</label>
      </div>
      ${T("ben",n,"ben")}
      ${T("da",l,"da")}
      ${T("ln",c,"ln")}
      ${(()=>{if(!L)return"";const $={禄:"rl",权:"rq",科:"rk",忌:"rj"},P=L.items.map(H=>`<i><em class="${$[H.type]||""}">${H.type}</em>${a(H.star)}<em>${a(H.branch||"?")}${H.palace?`·${a(H.palace)}`:""}</em></i>`).join("");return`<div class="pp-rigan"><b>日干${a(L.stem)}四化</b>${P}</div>`})()}
      <div class="pp-zhlegend">自化图示　<span class="z-lu">${s._zhaMark("禄","本宫")}禄</span><span class="z-quan">${s._zhaMark("权","本宫")}权</span><span class="z-ke">${s._zhaMark("科","本宫")}科</span><span class="z-ji">${s._zhaMark("忌","本宫")}忌</span></div>
      <div class="pp-flywrap">${Y}${le}</div>
      ${Ae}
    </div>${(()=>{const $=U+ee+A+S+v;return $?`<div class="mp-zw-tags">${$}</div>`:""})()}`};function _a(e){return e.length?e.map(n=>{const t=O[n.type]||"aux",p=n.brightness?`<em class="dt-br ${qe[n.brightness]||"mid"}">${n.brightness}</em>`:"",r=n.inTemple?'<em class="dt-br good">庙</em>':"",l=n.mutagen?`<i class="pp-m ${te[n.mutagen]}">${n.mutagen}</i>`:"";return`<span class="dt-st ${t}">${n.name}${p}${r}${l}</span>`}).join(""):'<span class="dt-empty">无</span>'}function mt(e,n){const t=s._zw;if(!t)return"";const p=A=>t.palaces.find(S=>Ue.indexOf(S.branch)===A),r=p(e)||t.palaces.find(A=>Ue.indexOf(A.branch)===e);if(!r)return"";const l=Ue.indexOf(r.branch),c=Ia[Ge(n-l)],m=r.shensha||{},u=r.stars.filter(A=>A.type==="主星"),f=r.stars.filter(A=>A.type==="吉星"||A.type==="辅星"),w=r.stars.filter(A=>A.type==="煞星"),L=r.stars.filter(A=>!["主星","吉星","辅星","煞星"].includes(A.type)),k=(r.selfHua||[]).length?r.selfHua.map(A=>`<span class="dt-self">${Qa(A.type,A.star||"本宫")}${a(A.star||"")}</span>`).join(""):'<span class="dt-empty">无</span>',z=[Ge(l+4),Ge(l+8),Ge(l+6)].map(A=>{const S=p(A),_=Ia[Ge(n-A)],v=S?S.stars.filter(le=>le.type==="主星").map(le=>le.name).join("、"):"",Y=A===Ge(l+6)?"对宫":"三合";return`<span class="dt-st">${_}[${Ue[A]}]<b>${v||"无主星"}</b><em>${Y}</em></span>`}).join(""),Z=p(Ge(l+6)),q=Z?Z.stars.filter(A=>A.type==="主星"):[],K=u.length?_a(u):`<span class="dt-empty">无主星</span><span class="dt-tri">　借对宫 <b>${q.length?q.map(A=>A.name).join("、"):"亦无主星"}</b></span>`,T=(A,S)=>`<div class="dt-dr"><span class="dt-k">${A}</span><div class="dt-v">${S}</div></div>`,ne=Ia.length,U=Ge(n-l),ee=Ia.map((A,S)=>{const _=Ge(l+(S-U+ne)%ne);return`<span class="dt-st">${Ia[S]}[${Ue[_]}]</span>`}).join("");return`<div class="dt-dh">
        <b>${c}</b><span>${r.branch}宫 · ${r.ganzhi}</span>
        <span>大限 ${r.daxian.start}–${r.daxian.end} 虚岁</span>
        <span>小限起 ${r.xiaoxian.age} 岁（虚岁）</span>
        ${r.isBody?"<span>· 身宫</span>":""}
        <span class="dt-x" data-pp-close="1">收起</span>
      </div>
      ${T("主星",K)}
      ${T("吉辅",_a(f))}
      ${w.length?T("煞星",_a(w)):""}
      ${L.length?T("杂曜",_a(L)):""}
      ${T("宫干四化",k)}
      ${T("十二神",`<span class="dt-tri">长生 ${m.changsheng||"—"}　博士 ${m.boshi||"—"}　将前 ${m.jiangqian||"—"}　岁前 ${m.suiqi||"—"}</span>`)}
      ${T("三方四正",`<span class="dt-tri">${z}</span>`)}
      ${T("太极转换",`<span class="dt-tri dt-taiji">以${c}[${r.branch}]立太极${ee}</span>`)}
      <div class="hint">三方四正在盘上已同步标出（浅红描边）。再点一次本宫可收起。</div>`}function gt(e){e.querySelectorAll(".pp-cell.pp-sel,.pp-cell.pp-link").forEach(n=>{n.classList.remove("pp-sel"),n.classList.remove("pp-link")}),e.querySelectorAll('.pp-cell[aria-expanded="true"]').forEach(n=>n.setAttribute("aria-expanded","false"))}const Bn={};function Kt(e,n){Vt(e);const t=e.querySelector(".pp-grid");if(!t)return;const p=[n,(n+6)%12,(n+4)%12,(n+8)%12],r=u=>{const f=e.querySelector('.pp-cell[data-pi="'+u+'"]');if(!f)return null;const w=Number(f.style.gridRow),L=Number(f.style.gridColumn),k=Math.min(75,Math.max(25,(w-.5)*25));return L===1?[25,k]:[75,k]},l=p.map(r);if(l.some(u=>!u))return;const c=document.createElementNS("http://www.w3.org/2000/svg","svg");c.setAttribute("class","pp-sf"),c.setAttribute("viewBox","0 0 100 100"),c.setAttribute("preserveAspectRatio","none");const m=(u,f,w,L)=>{const k=document.createElementNS("http://www.w3.org/2000/svg","line");k.setAttribute("x1",u),k.setAttribute("y1",f),k.setAttribute("x2",w),k.setAttribute("y2",L),c.appendChild(k)};m(l[0][0],l[0][1],l[1][0],l[1][1]),m(l[1][0],l[1][1],l[2][0],l[2][1]),m(l[2][0],l[2][1],l[3][0],l[3][1]),m(l[3][0],l[3][1],l[0][0],l[0][1]);for(let u=0;u<4;u++){const f=document.createElementNS("http://www.w3.org/2000/svg","circle");f.setAttribute("cx",l[u][0]),f.setAttribute("cy",l[u][1]),f.setAttribute("r",u===0?.9:.7),u===0&&f.setAttribute("style","fill:var(--red);opacity:.85"),c.appendChild(f)}t.style.position="relative",t.appendChild(c)}function Vt(e){const n=e.querySelector("svg.pp-sf");n&&n.remove()}const ja=["ppm-d-ss","ppm-d-sbg","ppm-d-zha","ppm-d-ages","ppm-d-sizhu","ppm-d-rigan","ppm-d-njq","ppm-d-tjz","ppm-d-small","ppm-d-shen","ppm-d-hua","ppm-d-sf","ppm-d-laiyin","ppm-d-zha-bold","ppm-d-bad-ink","ppm-d-bold","ppm-d-hs"],bn={simple:["ppm-d-hua","ppm-d-shen"],std:["ppm-d-ss","ppm-d-sbg","ppm-d-zha","ppm-d-ages","ppm-d-sizhu","ppm-d-small","ppm-d-shen","ppm-d-hua","ppm-d-sf","ppm-d-laiyin"],expert:ja.slice()};function Xt(e,n){const t=bn[e];if(!t||typeof document>"u")return!1;const p=n&&n.querySelector?n:document;return ja.forEach(r=>{const l=p.querySelector("#"+r);l&&(l.checked=t.indexOf(r)>=0)}),p.querySelectorAll("[data-pp-preset]").forEach(r=>{r.classList.toggle("on",r.getAttribute("data-pp-preset")===e)}),!0}s.DISP_PRESETS=bn,s.DISP_ALL=ja,s.applyDispPreset=Xt;function da(){if(da.done||typeof document>"u"||!document.addEventListener)return;da.done=!0;const e=n=>{const t=n.closest(".pp-body");if(!t)return;const p=t.querySelector(".pp-detail");if(!p)return;if(n.classList.contains("pp-sel")){gt(t),Vt(t),p.classList.remove("open"),p.innerHTML="";return}gt(t);const r=Number(n.dataset.pi),l=Number(t.dataset.soul);Kt(t,r),t.querySelectorAll(".pp-cell").forEach(m=>{const u=Number(m.dataset.pi);(u===Ge(r+4)||u===Ge(r+8)||u===Ge(r+6))&&m.classList.add("pp-link")}),n.classList.add("pp-sel"),n.setAttribute("aria-expanded","true"),p.innerHTML=mt(r,l),p.classList.add("open")};document.addEventListener("click",n=>{const t=n.target,p=t&&t.closest?t.closest("[data-pp-preset]"):null;if(p){Xt(p.getAttribute("data-pp-preset"),p.closest(".pp"));return}if(t&&t.closest&&t.closest("[data-pp-close]")){const l=t.closest(".pp-body");if(l){gt(l),Vt(l);const c=l.querySelector(".pp-detail");c&&(c.classList.remove("open"),c.innerHTML="");return}}const r=t&&t.closest?t.closest(".pp-cell[data-pi]"):null;r&&e(r)}),document.addEventListener("keydown",n=>{if(n.key!=="Enter"&&n.key!==" ")return;const t=n.target&&n.target.closest?n.target.closest(".pp-cell[data-pi]"):null;t&&(n.preventDefault(),e(t))}),document.addEventListener("change",n=>{const t=n.target;if(!t||!t.id||ja.indexOf(t.id)<0)return;const p=t.closest?t.closest(".pp"):null;p&&p.querySelectorAll("[data-pp-preset]").forEach(r=>r.classList.remove("on"))})}s.bindZiwei=da,s._palaceDetailHTML=mt,da();function Nt(e,n){const t=n||{},p=e.slice().sort((r,l)=>l.position-r.position);return t.plain?p.map(r=>`<div class="mp-hy-row hy-plain${r.moving?" is-mv":""}">
        <span class="mp-hy-nm">${r.name||ha[r.position-1]}</span>
        ${Wa(r.yinYang==="阳",r.moving)}
      </div>`).join(""):p.map(r=>{const l=r.yinYang==="阳",c=t.shiYing?r.position===t.shi?'<span class="mp-hy-sy is-shi">世</span>':r.position===t.ying?'<span class="mp-hy-sy is-ying">应</span>':"<span></span>":"<span></span>",m=r.moving?`<i class="mp-hy-mv" title="动爻">${l?"○":"×"}</i>`:'<i class="mp-hy-mv"></i>',u=et[r.element]||"",f=a(r.ganzhi||""),w=u&&f?`<span class="${u}">${f}</span>`:f;return`<div class="mp-hy-row${r.moving?" is-mv":""}">
        ${c}
        <span class="mp-hy-nm">${r.name||ha[r.position-1]}</span>
        <span class="mp-hy-ln">${Wa(l,r.moving)}${m}</span>
        <span class="mp-hy-gz">${w}</span>
        <span class="mp-hy-lq">${a(r.liuqin||"")}</span>
        <span class="mp-hy-ls">${a(r.liushen||"")}</span>
      </div>`}).join("")}s.liuyaoHTML=function(e){const n=(Y,le,ye)=>`<div class="mp-hy-box ${ye}">
      <div class="mp-hy-h"><span class="mp-ly-kind">${Y}</span><b>${a(le.name)}</b><span class="mp-ly-gsub">${a(le.palace)} · ${a(le.palaceElement)}</span></div>
      <div class="mp-hy">${Nt(le.lines,{shiYing:!0,shi:le.shi,ying:le.ying})}</div>
    </div>`,t=n("本卦",e.ben,"is-ben"),p=e.bian?n("变卦",e.bian,"is-bian"):`<div class="mp-hy-box is-quiet"><div class="mp-hy-h"><b>六爻安静</b><span class="mp-ly-gsub">无动爻，不取变卦</span></div>
          <div class="mp-ly-quiet">断卦以本卦卦辞与世应生克为主。</div></div>`,r=e.cast||{},l=Array.isArray(r.lines)?r.lines:[],c=(Array.isArray(r.notation)?r.notation:[]).map((Y,le)=>{const ye=String(Y).split(/\s+/);return`<span class="mp-ly-tok${l[le]===6||l[le]===9?" is-mv":""}">${a(ye[0]||"")}${ye[1]?`<i>${a(ye[1])}</i>`:""}</span>`}).join(""),m=e.body&&Array.isArray(e.body.labels)?e.body.labels:[],u=m.length?`<div class="pp-chips">${m.map(Y=>`<span class="pp-chip ${/伏吟/.test(Y)||/反吟/.test(Y)||/化退神/.test(Y)?"warn":/六冲|散/.test(Y)?"":"ok"}">${a(Y)}</span>`).join("")}</div>`:'<div class="pp-chips"><span class="pp-chip">卦体无六冲、六合、伏吟、反吟</span></div>',f=e.useGod&&e.useGod.liuqin?e.useGod:null,w=f?`<div class="pp-chips">${f.labels.map(Y=>`<span class="pp-chip ${/空亡|退神|受克|泄气|不上卦/.test(Y)?"warn":/持世|化进|六合|得飞神生/.test(Y)?"ok":""}">${a(Y)}</span>`).join("")}</div>`:'<div class="pp-chips"><span class="pp-chip">用神未取（未指明所问之事）</span></div>',L=e.useGodStrength&&Array.isArray(e.useGodStrength.labels)?e.useGodStrength:null,k=L&&L.labels.length?`<div class="pp-chips">${L.labels.map(Y=>`<span class="pp-chip ${/死|囚|月破|受日辰克|泄|耗/.test(Y)?"warn":/旺|相|得日辰生|比和/.test(Y)?"ok":""}">${a(Y)}</span>`).join("")}</div>`:"",z=e.fushenAccess&&Array.isArray(e.fushenAccess.labels)?e.fushenAccess:null,Z=z&&z.labels.length?`<div class="pp-chips">${z.labels.map(Y=>`<span class="pp-chip ${/可出/.test(Y)?"ok":/受压难出|有助有压/.test(Y)?"warn":""}">伏神${a(Y)}</span>`).join("")}</div>`:"",q=e.yingqi&&Array.isArray(e.yingqi.labels)?e.yingqi:null,K=q&&q.labels.length?`<div class="pp-chips">${q.labels.map(Y=>`<span class="pp-chip ${/应期偏速/.test(Y)?"ok":/应期待解/.test(Y)?"warn":""}" title="只列地支，不出日期">${a(Y)}</span>`).join("")}</div>`:"",T=e.jinTuiPower&&Array.isArray(e.jinTuiPower.labels)?e.jinTuiPower:null,ne=T&&T.labels.length?`<div class="pp-chips">${T.labels.map(Y=>`<span class="pp-chip ${/后劲足|退得缓/.test(Y)?"ok":/有限|进得虚|退得实|月破|未定/.test(Y)?"warn":""}">${a(Y)}</span>`).join("")}</div>`:"",U=e.hexStrength&&Array.isArray(e.hexStrength.labels)?e.hexStrength:null,ee=U&&U.labels.length?`<div class="pp-chips">${U.labels.map(Y=>`<span class="pp-chip ${/死|囚|月破|冲空/.test(Y)?"warn":/旺|相/.test(Y)?"ok":""}">${a(Y)}</span>`).join("")}</div>`:"",A=e.bushizhengzong&&Array.isArray(e.bushizhengzong.signals)?e.bushizhengzong.signals:[],S=A.length?`<div class="pp-chips">${A.map(Y=>`<span class="pp-chip ${/阻力|凶|空/.test(Y.tone||"")?"warn":/助力|吉/.test(Y.tone||"")?"ok":""}" title="${a(Y.text||"")}">${a(Y.label)}</span>`).join("")}</div>`:"",_=(Y,le)=>le?`<div class="mp-ly-row"><span class="mp-ly-k">${Y}</span>${le}</div>`:"",v=_("卦体",u)+_("用神",w)+_("旺衰",k)+_("伏神",Z)+_("应期",K)+_("进退",ne)+_("全卦",ee)+_("正宗",S);return s.briefHTML(e)+`<div class="pp mp-ly">
      <div class="mp-ly-head">
        <div class="mp-ly-cast"><span class="mp-ly-lab">起卦</span><span class="mp-ly-hint">自下而上</span><span class="mp-ly-toks">${c}</span></div>
        <span class="mp-ly-day"><i>日辰</i><b>${a(e.dayGanZhi.name)}</b></span>
      </div>
      <div class="mp-hy-wrap">${t}${p}</div>
      <div class="mp-ly-tags">${v}</div>
    </div>`},s.meihuaHTML=function(e){const n=(q,K,T,ne,U)=>{const A=[...Ye[ne]||[0,0,0],...Ye[T]||[0,0,0]].slice().reverse().map(S=>Wa(!!S,!1,"sm")).join("");return`<div class="mp-hexbox hb-mini">
        <div class="hb-h">${q}</div>
        <div class="hb-n">${K}</div>
        <div class="mp-mh-mini">${A}</div>
        <div class="hb-s">${U||`上${T} 下${ne}`}</div>
      </div>`},t=q=>{const K=At[q];return K?`<span class="mp-trib-el ${et[K]||""}">${Ja(K)}${K}</span>`:""},p=e.lines.slice().sort((q,K)=>K.position-q.position),r=p.slice(0,3),l=p.slice(3),c=e.moving>=4,m=(q,K,T,ne)=>`<div class="mp-trib">
      <div class="mp-trib-h"><span class="mp-trib-k">${q}</span>${lt(K)}<b class="mp-trib-n">${K}</b>${t(K)}<span class="mp-tritag ${ne?"tritag-ti":"tritag-yong"}">${ne?"体":"用"}</span></div>
      <div class="mp-hy">${Nt(T,{plain:!0})}</div>
    </div>`,u=`<div class="mp-hexbox">
      <div class="hb-h"><span>本卦</span><span class="hb-move">动 ${e.movingName}</span></div>
      <div class="hb-n">${e.ben.name}</div>
      ${m("上卦",e.ben.upper,r,!c)}
      ${m("下卦",e.ben.lower,l,c)}
      <div class="hb-s">${e.source}</div>
    </div>`,f=e.bodyUse.level,w=f.includes("凶")?"bad":f.includes("吉")?"good":"flat",L=(q,K,T,ne,U,ee)=>`<span class="mp-mh-side ${q}"><span class="mp-tritag ${T}">${K}</span><b>${a(ne)}</b><em class="${et[U]||""}">${a(U)}</em><small>${ee}</small></span>`,k=`<div class="mp-mh-rel is-${w}">
      <div class="mp-mh-duo">
        ${L("is-ti","体","tritag-ti",e.bodyUse.body.trigram,e.bodyUse.body.element,"代表你")}
        ${L("is-yong","用","tritag-yong",e.bodyUse.use.trigram,e.bodyUse.use.element,"代表所问")}
      </div>
      <div class="mp-mh-verdict"><span class="mh-lv ${w}">${a(f)}</span><span>${a(e.bodyUse.relation)}</span></div>
    </div>`,z=ut(e.cuo.name)||["",""],Z=ut(e.zong.name)||["",""];return s.briefHTML(e)+`<div class="pp mp-mh">
      <div class="mp-mh-main">
        ${u}
        ${n("互卦",e.hu.name,e.hu.upper,e.hu.lower,"中藏之象")}
        ${n("变卦",e.bian.name,e.bian.upper,e.bian.lower,`动 ${e.movingName} 后`)}
        ${n("错卦",e.cuo.name,z[0],z[1],"六爻全变")}
        ${n("综卦",e.zong.name,Z[0],Z[1],"整卦倒转")}
      </div>
      ${k}
    </div>`};const hn={乾为天:["乾","乾"],天风姤:["乾","巽"],天山遁:["乾","艮"],天地否:["乾","坤"],风地观:["巽","坤"],山地剥:["艮","坤"],火地晋:["离","坤"],火天大有:["离","乾"],坎为水:["坎","坎"],水泽节:["坎","兑"],水雷屯:["坎","震"],水火既济:["坎","离"],泽火革:["兑","离"],雷火丰:["震","离"],地火明夷:["坤","离"],地水师:["坤","坎"],艮为山:["艮","艮"],山火贲:["艮","离"],山天大畜:["艮","乾"],山泽损:["艮","兑"],火泽睽:["离","兑"],天泽履:["乾","兑"],风泽中孚:["巽","兑"],风山渐:["巽","艮"],震为雷:["震","震"],雷地豫:["震","坤"],雷水解:["震","坎"],雷风恒:["震","巽"],地风升:["坤","巽"],水风井:["坎","巽"],泽风大过:["兑","巽"],泽雷随:["兑","震"],巽为风:["巽","巽"],风天小畜:["巽","乾"],风火家人:["巽","离"],风雷益:["巽","震"],天雷无妄:["乾","震"],火雷噬嗑:["离","震"],山雷颐:["艮","震"],山风蛊:["艮","巽"],离为火:["离","离"],火山旅:["离","艮"],火风鼎:["离","巽"],火水未济:["离","坎"],山水蒙:["艮","坎"],风水涣:["巽","坎"],天水讼:["乾","坎"],天火同人:["乾","离"],坤为地:["坤","坤"],地雷复:["坤","震"],地泽临:["坤","兑"],地天泰:["坤","乾"],雷天大壮:["震","乾"],泽天夬:["兑","乾"],水天需:["坎","乾"],水地比:["坎","坤"],兑为泽:["兑","兑"],泽水困:["兑","坎"],泽地萃:["兑","坤"],泽山咸:["兑","艮"],水山蹇:["坎","艮"],地山谦:["坤","艮"],雷山小过:["震","艮"],雷泽归妹:["震","兑"]},At={乾:"金",兑:"金",离:"火",震:"木",巽:"木",坎:"水",艮:"土",坤:"土"},et={木:"wx-wood",火:"wx-fire",土:"wx-earth",金:"wx-metal",水:"wx-water"},Oi=e=>At[e]?` ${At[e]}`:"",ut=e=>hn[e]||null;s.daliurenHTML=function(e){const n=e.sanChuan,t=(f,w)=>`<div class="mp-dl-sc-c">
      <div class="mp-dl-sc-k">${w}</div>
      <div class="mp-dl-sc-z">${f.zhi}</div>
      <div class="mp-dl-sc-j">${f.jiangFull||f.jiang}</div>
      <div class="mp-dl-sc-l">${f.liuQin}${f.xunKong?" · 空":""}</div>
    </div>`,p=`<div class="mp-dl-sc-c ge">
      <div class="mp-dl-sc-k">格局</div>
      <div class="mp-dl-sc-gn">${e.geJu.name}</div>
      <div class="mp-dl-sc-l">${e.geJu.detail}</div>
    </div>`,r=e.siKe.slice().map(f=>`<div class="mp-dl-sk-c">
      <div class="mp-dl-sk-k">${["一课","二课","三课","四课"][f.position-1]||f.position+"课"}</div>
      <div class="mp-dl-sk-s">${f.shang}</div>
      <div class="mp-dl-sk-x">${f.xia}</div>
      <div class="mp-dl-sk-r">${f.relation} · ${f.jiangFull||f.jiang}</div>
    </div>`).join(""),l=e.pan.map(f=>{const w=Se[f.di]||[1,1];return`<div class="mp-dl-pc" style="grid-row:${w[0]};grid-column:${w[1]}">
        <div class="tz">${f.tian}</div>
        <div class="dz">地盘 ${f.di}</div>
        <div class="jz">${f.jiangFull}</div>
      </div>`}).join(""),c=`<div class="mp-dl-c">
      <div class="dl-t1">${e.dayGanZhi}日　${e.hourZhi}时</div>
      <div class="dl-t2">${e.dayNight}贵 · 月将 ${e.yueJiang.name}${e.yueJiang.zhi} · 贵人${e.guiren.reverse?"逆":"顺"}行</div>
      <div class="dl-t3">${n.chu.zhi} → ${n.zhong.zhi} → ${n.mo.zhi}</div>
      <div class="dl-t2">节气 ${e.jieqi.name}${e.jieqi.time?" "+e.jieqi.time:""}</div>
    </div>`,m=e.classics;let u="";if(m&&m.yong){const f=[];m.qi&&f.push(`<div class="mp-dl-cl-card"><h4>用神气机</h4><div class="mp-dl-cl-key">${a(m.qi.label)}</div><p>${a(m.qi.text)}</p></div>`),m.imagery&&f.push(`<div class="mp-dl-cl-card"><h4>发用取象</h4><div class="mp-dl-cl-key">${a(m.yong.zhi)}属${a(m.yong.element)} · ${a(m.imagery.hint)}</div><p>${a(m.imagery.text)}</p></div>`),m.relation&&f.push(`<div class="mp-dl-cl-card"><h4>课体顺逆</h4><div class="mp-dl-cl-key">${a(m.relation.label)}</div><p>${a(m.relation.text)}</p></div>`),m.timing&&f.push(`<div class="mp-dl-cl-card"><h4>喜忌期</h4><div class="mp-dl-cl-key">喜 ${a(m.timing.joy.stems)}（${a(m.timing.joy.element)}）　避 ${a(m.timing.foe.stems)}（${a(m.timing.foe.element)}）</div><p>${a(m.timing.text)}</p></div>`);const w=(m.signals||[]).map(L=>`<div class="mp-dl-cl-sig ${a(L.tone||"info")}"><b>${a(L.name)}</b><span>${a(L.text)}</span></div>`).join("");u=`<section class="mp-dl-cl" aria-label="经占">
        <div class="mp-dl-cl-h"><b>经占</b><span>${a(m.source)} · 只取盘面可验算的条文</span></div>
        <div class="mp-dl-cl-grid">${f.join("")}</div>
        ${w}
        <p class="mp-dl-cl-note">${a(m.note)}</p>
      </section>`}return s.briefHTML(e)+`<div class="pp mp-dl">
      <div class="mp-dl-head">日 ${e.dayGanZhi}　时 ${e.hourZhi}（${e.dayNight}贵）　月将 ${e.yueJiang.name}${e.yueJiang.zhi}　节气 ${e.jieqi.name}　贵人${e.guiren.reverse?"逆":"顺"}行</div>
      <div class="mp-dl-sc">${t(n.chu,"初传")}${t(n.zhong,"中传")}${t(n.mo,"末传")}${p}</div>
      <div class="mp-dl-sk">${r}</div>
      <div class="mp-dl-pan2">${l}${c}</div>
      ${(e.shensha||[]).length?`<div class="mp-dl-ss"><b>神煞</b>${e.shensha.map(f=>`<span title="${a(f.note||"")}">${f.name}<i>${f.branch}</i></span>`).join("")}</div>`:""}
      ${u}
      <div class="mp-dl-legend"><span>大字＝天盘支</span><span>小字＝地盘（固定十二支）</span><span>右下＝天将</span></div>
    </div>`};const ft=()=>typeof window<"u"?window.__MP_TAROT_ART__:null,xt=(e,n)=>{if(!n||!n.slugs)return"";const t=String(e.en||"").replace(/[^A-Za-z0-9]/g,""),p=String(n.slugs).split("|").indexOf(t);if(p<0)return"";const r=p%n.cols,l=Math.floor(p/n.cols);return`background-position:${(r/(n.cols-1)*100).toFixed(4)}% ${(l/(n.rows-1)*100).toFixed(4)}%;`};s.tarotHTML=function(e){const n=ft(),t=e.cards.map(l=>`
      <div class="mp-tt-card ${l.upright?"tt-up":"tt-rev"}">
        <div class="mp-tt-pos" title="${a(l.positionHint||"")}">${l.position}</div>
        <div class="mp-tt-name">${l.name}${l.number?`<span class="mp-tt-no">${l.number}</span>`:""}</div>
        ${l.en?`<div class="mp-tt-en">${l.en}</div>`:""}
        ${n?`<div class="mp-tt-artbox"><div class="mp-tt-art ${l.upright?"":"rev"}" style="${xt(l,n)}" aria-label="${a(l.name)}本地牌面"></div></div>`:""}
        <div class="mp-tt-ori">${l.orientation}</div>
        ${l.image?`<div class="mp-tt-img">牌面：${l.image}</div>`:""}
        ${l.core?`<div class="mp-tt-core">${l.core}</div>`:""}
        <div class="mp-tt-kw">${l.keywords.map(c=>`<span>${c}</span>`).join("")}</div>
        <div class="mp-tt-el">${l.arcana} · ${l.element}${l.suit?" · "+l.suit+(l.rankCn?l.rankCn:""):""}${l.domain?" · "+l.domain:""}${l.astro?` · ${l.astro}`:l.role?` · ${l.role}`:""}</div>
      </div>`).join(""),p=e.question?a(e.question):'<span class="pp-dim">（未填写，可在上方输入后重抽）</span>',r=(e.reading||[]).map(l=>`<p>${a(l)}</p>`).join("");return s.briefHTML(e)+`<div class="pp mp-tt">
      <div class="mp-tt-q"><b>所问</b>${p}</div>
      <div class="mp-tt-head">${e.spread}${e.castAt?`　·　抽牌于 ${e.castAt}`:""}</div>
      <div class="mp-tt-grid">${t}</div>
      <div class="mp-tt-read"><div class="mp-tt-rt">牌面解读</div>${r}</div>
      <div class="mp-tt-note"><div class="mp-tt-rt">你的记录</div>
        <textarea class="mp-tt-ta" rows="4" placeholder="写下判断或对照后的想法……（仅本页可见，不保存）"></textarea>
      </div>
      ${e.systemNote?`<div class="mp-tt-tip">${e.systemNote}</div>`:""}
      <div class="mp-tt-tip">塔罗用于自我觉察与娱乐，不作确定性预言。</div>
    </div>`},s.QIAN_CUP_SVG='<svg viewBox="0 0 96 124" role="presentation" focusable="false"><ellipse class="qn-shadow" cx="48" cy="118" rx="29" ry="5"/><rect class="qn-stick" x="33" y="8" width="7" height="50" rx="3" transform="rotate(-8 36 33)"/><rect class="qn-stick hot" x="43" y="2" width="7" height="58" rx="3" transform="rotate(2 46 31)"/><rect class="qn-stick" x="55" y="10" width="7" height="48" rx="3" transform="rotate(11 58 34)"/><path class="qn-body" d="M20 42h56l-5 64a4 4 0 0 1-4 4H29a4 4 0 0 1-4-4Z"/><ellipse class="qn-rim" cx="48" cy="42" rx="28" ry="8"/><text class="qn-zi" x="48" y="84" text-anchor="middle">签</text></svg>',s.qianOracleHTML=function(){return`<span class="mp-qn-o-cup" aria-hidden="true">${s.QIAN_CUP_SVG}</span><span class="mp-qn-o-tx"><b>轻点一下</b><i>摇一摇 · 抽今日福签</i></span>`},s.qianHTML=function(e){if(!e||e.system!=="qian"||!e.slip)return s.quickHTML(e);const n=e.slip,t={上上:"ss",上:"s",中:"z",平:"p"}[n.level]||"p",p=String(n.no).padStart(2,"0"),r=(e.history||[]).map((l,c)=>`<li class="mp-qn-h-row lv-${{上上:"ss",上:"s",中:"z",平:"p"}[l.level]||"p"}${c===0?" on":""}" title="${a(l.date)} ${a(l.weekday)} · ${a(l.level)} · ${a(l.title)}">
        <span class="mp-qn-h-d"><i class="mp-qn-h-l" aria-hidden="true"></i>${a(l.date.slice(5))}</span>
        <span class="mp-qn-h-t">${a(l.title)}</span>
      </li>`).join("");return s.briefHTML(e)+`<div class="pp mp-qn mp-qn-lv-${t}" aria-label="今日福签">
      <div class="mp-qn-stage">
        <div class="mp-qn-cup" aria-hidden="true">
          ${s.QIAN_CUP_SVG}
        </div>
        <div class="mp-qn-card">
          <div class="mp-qn-top">
            <span class="mp-qn-kicker">第 ${p} 签 · 共 ${a(n.total)} 支 · ${a(n.level)}</span>
            <span class="mp-qn-seal" aria-hidden="true">${a(n.level)}</span>
          </div>
          <h2 class="mp-qn-title">${a(n.title)}</h2>
          <p class="mp-qn-verse"><span>${a(n.verse[0])}</span><span>${a(n.verse[1])}</span></p>
          <div class="mp-qn-blk"><b>签意</b><p>${a(n.meaning)}</p></div>
          <div class="mp-qn-blk"><b>今日可为</b><p>${a(n.advice)}</p></div>
          <div class="mp-qn-chips">${(n.chips||[]).map(l=>`<span>${a(l)}</span>`).join("")}</div>
        </div>
      </div>
      <p class="mp-qn-aside">${a(e.aside)}</p>
      <div class="mp-qn-meta">
        <span>${a(e.meta.date)}</span><span>${a(e.meta.weekday)}</span>
        <span>${a(e.meta.lunar)}</span><span>${a(e.meta.ganzhi)}</span>
      </div>
      <div class="mp-qn-hist">
        <div class="mp-qn-histh"><b>近七日</b><span>一日一签 · 不重摇</span></div>
        <ol>${r}</ol>
      </div>
      <p class="mp-qn-tip">${a(e.rules)}　${a(e.disclaimer)}</p>
    </div>`},s.guanyinOracleHTML=function(){return`<span class="mp-qn-o-cup" aria-hidden="true">${s.QIAN_CUP_SVG}</span><span class="mp-qn-o-tx"><b>轻点一下</b><i>摇一摇 · 抽一支灵签</i></span>`},s.guanyinHTML=function(e){if(!e||e.system!=="guanyin"||!e.slip)return s.quickHTML(e);const n=e.slip,t={上:"s",中:"z",下:"x"}[n.level]||"z",p=String(n.no).padStart(2,"0"),r=String(e.meta&&e.meta.question||"").trim(),l=(n.poem||[]).map(c=>`<span>${a(c)}</span>`).join("");return s.briefHTML(e)+`<div class="pp mp-qn mp-lq mp-lq-lv-${t}" aria-label="观音灵签">
      <div class="mp-qn-stage">
        <div class="mp-qn-cup" aria-hidden="true">
          ${s.QIAN_CUP_SVG}
        </div>
        <div class="mp-qn-card">
          <div class="mp-qn-top">
            <span class="mp-qn-kicker">第 ${p} 签 · 共 ${a(n.total)} 支 · ${a(n.level)}签 · ${a(n.palace)}</span>
            <span class="mp-qn-seal" aria-hidden="true">${a(n.level)}</span>
          </div>
          <h2 class="mp-qn-title">${a(n.title)}</h2>
          <p class="mp-qn-verse mp-lq-verse">${l}</p>
          ${n.omen?`<p class="mp-lq-omen">${a(n.omen)}</p>`:""}
          <div class="mp-qn-blk"><b>签意</b><p>${a(n.meaning)}</p></div>
          <div class="mp-qn-blk"><b>可为</b><p>${a(n.advice)}</p></div>
          <div class="mp-qn-chips">${(n.chips||[]).map(c=>`<span>${a(c)}</span>`).join("")}</div>
        </div>
      </div>
      ${e.aside?`<p class="mp-qn-aside">${a(e.aside)}</p>`:""}
      ${r?`<p class="mp-lq-ask"><b>所问</b>${a(r)}</p>`:""}
      <div class="mp-qn-meta">
        <span>${a(n.level)}签</span><span>${a(n.palace)}</span>
        <span>第 ${n.no} / ${a(n.total)} 签</span><span>${a(e.meta&&e.meta.method||"摇签")}</span>
      </div>
      <button type="button" class="mp-qn-again" data-lq-again>再摇一签</button>
      <p class="mp-qn-tip">${a(e.rules)}　${a(e.disclaimer)}</p>
    </div>`};const Ba=e=>{if(!e||!Array.isArray(e.pairs)||!e.pairs.length)return"";const t='<tr><th scope="col">一对</th><th scope="col">契合度</th>'+(e.pairs[0].dimensions||[]).map(c=>`<th scope="col">${a(c.label)}</th>`).join("")+"</tr>",p=e.pairs.map(c=>`<tr><th scope="row">${a(c.a)} × ${a(c.b)}</th><td>${c.total==null?"—":`${a(c.total)}/100`}<span class="mp-hp-lv">${a(c.level||"")}</span></td>`+(c.dimensions||[]).map(m=>`<td>${m.score>=0?"+":""}${a(m.score)}</td>`).join("")+"</tr>").join(""),r=e.spread>=3&&e.best?`最顺：<b>${a(e.best.a)} × ${a(e.best.b)}</b>（${a(e.best.total)}/100）`+(e.hardest?`；最需磨合：<b>${a(e.hardest.a)} × ${a(e.hardest.b)}</b>（${a(e.hardest.total)}/100）`:""):`三对分数接近（相差 ${a(e.spread)} 分），不排名`,l=e.focus&&e.focus.spread>=3?`<p>差异最大的一维：<b>${a(e.focus.label)}</b>（三对相差 ${a(e.focus.spread)} 分）</p>`:"";return`<div class="mp-hp-triple">
      <div class="mp-hp-ith">三方合盘 · 三对并列</div>
      <table><thead>${t}</thead><tbody>${p}</tbody></table>
      <p>${r}</p>${l}
      <p>${a(e.note||"")}</p>
    </div>`};s.hepanHTML=function(e){const n=(p,r)=>`<div class="mp-hp-side">
      <div class="mp-hp-who">${r}</div>
      <div class="mp-hp-gz">${p.pillars.join(" ")}</div>
      <div class="mp-hp-kv"><span>日主</span><b>${p.dayMaster}</b></div>
      <div class="mp-hp-kv"><span>日支</span><b>${p.dayBranch}</b></div>
      <div class="mp-hp-kv"><span>强弱</span><b>${p.strength||"—"}</b></div>
      <div class="mp-hp-kv"><span>喜用</span><b>${p.favor||"—"}</b></div>
    </div>`,t=e.dimensions.map(p=>`<div class="mp-hp-dim">
      <div class="mp-hp-dimh"><span>${p.label}</span><b class="${p.score>=10?"good":p.score<0?"bad":""}">${p.score>=0?"+":""}${p.score}</b></div>
      <div class="mp-hp-dimt">${p.text}</div>
    </div>`).join("");return s.briefHTML(e)+`<div class="pp mp-hp">
      <div class="mp-hp-head"><b>${e.score.level}</b><span>${e.score.total}/100</span></div>
      <div class="mp-hp-sides">${n(e.a,"你")}${n(e.b,"对方")}</div>
      <div class="mp-hp-dims">${t}</div>
      ${Ba(e.triple)}
      <div class="mp-hp-notes">${e.notes.map(p=>`<p>${p}</p>`).join("")}</div>
    </div>`},s.qimenFactsHTML=function(e){if(!e||!e.palaces)return"";const n=(r,l)=>`<div class="relation__row"><dt>${a(r)}</dt><dd>${a(l)}</dd></div>`,t=r=>r&&["旺","相","休","囚","死"].filter(c=>Array.isArray(r[c])&&r[c].length).map(c=>`${c} ${r[c].join("、")}`).join("；")||"—";return`<dl class="relation mp-qm-facts" aria-label="奇门盘面事实">${[["局数",`${e.ju}${e.yuan?`（${e.yuan}）`:""}`],["节气",`${e.jieqi||"—"}${e.jieqiTime?`（${e.jieqiTime}）`:""}`],["四柱",`${e.siZhu?`${e.siZhu.year} ${e.siZhu.month} ${e.siZhu.day} ${e.siZhu.time}`:"—"}`],["值符",e.zhiFu?`${e.zhiFu.star} · ${e.zhiFu.gong}宫`:"—"],["值使",e.zhiShi?`${e.zhiShi.gate} · ${e.zhiShi.gong}宫`:"—"],["旬首",e.xunshou||"—"],["空亡",(e.kongWang||[]).join("")||"—"],["驿马",e.ma&&e.ma.zhi?`${e.ma.zhi}${e.ma.gong?`（${e.ma.gong}宫）`:""}`:"—"],["换局规则",e.juMethodNote||e.juMethod||"—"],["晚子时",e.lateZiHourMode==="next-day"?"23:00 后归次日":"23:00 后仍归当日"],["击刑",e.conditions&&e.conditions.jiXing&&e.conditions.jiXing.length?e.conditions.jiXing.map(r=>`${r.palace}宫${r.stem}`).join("、"):"本盘无"],["三奇入墓",e.conditions&&e.conditions.ruMu&&e.conditions.ruMu.length?e.conditions.ruMu.map(r=>`${r.palace}宫${r.stem}`).join("、"):"本盘无"],["六仪入墓",e.conditions&&e.conditions.liuYiRuMu&&e.conditions.liuYiRuMu.length?e.conditions.liuYiRuMu.map(r=>`${r.palace}宫${r.stem}`).join("、"):"本盘无"],["十干克应",[...e.palaces||[],e.centerPalace].filter(l=>l&&l.ganYing).map(l=>`${l.palace}宫 ${l.ganYing.tian}加${l.ganYing.di}「${l.ganYing.name}」`).join("；")||"—"],["月令",e.month&&e.month.branch?`${e.month.branch}（${e.month.element}）`:"—"],["门旺衰",t(e.states&&e.states.gate)],["星旺衰",t(e.states&&e.states.star)],["干旺衰",t(e.states&&e.states.stem)],["干宫生克",(()=>{const r=["干克宫","宫克干","干生宫","宫生干","比和"],l={};for(const c of e.palaces||[]){const m=c.stemRelation||null;!m||m.type==="unknown"||!c.tianPan||(l[m.type]=l[m.type]||[]).push(c.tianPan)}return r.filter(c=>l[c]).map(c=>c+" "+l[c].join("、")).join("；")||"—"})()]].map(([r,l])=>n(r,l)).join("")}</dl>`};const bt=[["4","9","2"],["3","5","7"],["8","1","6"]];s.qimenHTML=function(e){const n={};for(const p of e.palaces)n[p.palace]=p;const t=p=>{if(p==="5")return`<div class="pp-qm-cell center">
          <div class="pp-qm-ju">${e.ju}</div>
          <div class="pp-qm-kv">${e.siZhu.year} ${e.siZhu.month}</div>
          <div class="pp-qm-kv">${e.siZhu.day} ${e.siZhu.time}</div>
          <div class="pp-qm-kv dim">${e.jieqi} ${e.yuan}</div>
        </div>`;const r=n[p]||{};return`<div class="pp-qm-cell">
        <div class="pp-qm-top"><span class="god">${r.god||""}</span><span class="mk">${r.kong?"空":""}${r.ma?"马":""}</span></div>
        <div class="pp-qm-mid"><span class="tp">${r.tianPan||""}</span><span class="star">${r.star||""}</span></div>
        <div class="pp-qm-mid"><span class="dp">${r.diPan||""}</span><span class="gate">${r.gate||""}</span></div>
        <div class="pp-qm-bot"><span>${r.anGan||""}</span><span class="no">${p}</span></div>
        <div class="pp-qm-bot"><span class="dim">${r.stemRelation&&r.stemRelation.type!=="unknown"?r.stemRelation.type:""}</span><span class="dim">${r.stemState||""}</span></div>
        <div class="pp-qm-bot"><span class="dim">${r.ganYing?a(`${r.ganYing.tian}加${r.ganYing.di} ${r.ganYing.name}`):""}</span></div>
      </div>`};return s.briefHTML(e)+`<div class="pp mp-qm">
      <div class="mp-qm-head">
        <b>${e.ju}</b>
        <span>${e.siZhu.year} ${e.siZhu.month} ${e.siZhu.day} ${e.siZhu.time}</span>
        <span>节气 ${e.jieqi}（${e.jieqiTime}）</span>
        <span>值符 ${e.zhiFu.star}（${e.zhiFu.gong}宫）　值使 ${e.zhiShi.gate}（${e.zhiShi.gong}宫）</span>
        <span>旬首 ${e.xunshou}　空亡 ${e.kongWang.join("")||"—"}　驿马 ${e.ma.zhi||"—"}</span>
      </div>
      <div class="mp-qm-grid">${bt.map(p=>p.map(t).join("")).join("")}</div>
      <div class="mp-qm-legend">上＝九星　中＝天盘干／八门　下＝地盘干／宫号　角落＝八神</div>
      <div class="mp-qm-rules">${e.rules.map(p=>`<p>${p}</p>`).join("")}</div>
    </div>`},s.ziweiHepanHTML=function(e){const n=(r,l)=>`<div class="mp-hp-side">
      <div class="mp-hp-who">${l}</div>
      <div class="mp-hp-gz">命宫 ${r.soul.branch}　夫妻 ${r.soul.branch,""}${r.spouseStars.length,""}</div>
      <div class="mp-hp-kv"><span>命宫主星</span><b>${r.soulStars.join("、")||"无正曜"}</b></div>
      <div class="mp-hp-kv"><span>夫妻宫主星</span><b>${r.spouseStars.join("、")||"无正曜"}</b></div>
      <div class="mp-hp-kv"><span>五行局</span><b>${r.bureau}</b></div>
      <div class="mp-hp-kv"><span>身宫</span><b>${r.body.branch}（${r.body.lands||"—"}）</b></div>
      <div class="mp-hp-kv"><span>生年四化</span><b>${r.natalSihua.join("、")}</b></div>
    </div>`,t=e.dimensions.map(r=>`<div class="mp-hp-dim">
      <div class="mp-hp-dimh"><span>${r.label}</span><b class="${r.score>=10?"good":r.score<0?"bad":""}">${r.score>=0?"+":""}${r.score}</b></div>
      <div class="mp-hp-dimt">${r.text}</div>
    </div>`).join(""),p=r=>(e.interactions||[]).filter(l=>l.who===r).map(l=>`<li><b class="m-${l.mutagen}">${l.mutagen}</b>${l.star}：本命${l.ownPalace} → 对方${l.landingPalace||"盘外"}${l.strong?"<i>（强）</i>":""}</li>`).join("");return s.briefHTML(e)+`<div class="pp mp-hp">
      <div class="mp-hp-head"><b>${e.score.level}</b><span>${e.score.total}/100　紫微合盘</span></div>
      <div class="mp-hp-sides">${n(e.a,"你")}${n(e.b,"对方")}</div>
      <div class="mp-hp-dims">${t}</div>
      <div class="mp-hp-inter">
        <div><div class="mp-hp-ith">你的四化 落在对方</div><ul>${p("你")||"<li>无</li>"}</ul></div>
        <div><div class="mp-hp-ith">对方的四化 落在你</div><ul>${p("对方")||"<li>无</li>"}</ul></div>
      </div>
      ${Ba(e.triple)}
      <div class="mp-hp-notes">${e.notes.map(r=>`<p>${r}</p>`).join("")}</div>
    </div>`},s.curveHTML=function(e){const n=e&&e.dayun&&Array.isArray(e.dayun.list)?e.dayun.list:[],t=e&&Array.isArray(e.liunian)?e.liunian:[];if(n.length<2)return"";const p=F=>typeof F=="number"&&isFinite(F)?F:0,r=F=>F.luck?p(F.luck.score):0,l=4.2,c=-2.2,m=p(e.dayun.startAge&&e.dayun.startAge.years),u=n.length?n[n.length-1].startAge+10:m+80,f=t.map(F=>p(F.age)).filter(F=>F>0),w=Math.min(m,...f.length?f:[m]),L=Math.max(u,...f.length?f:[u]),k=Math.max(1,L-w),z=640,Z=190,q={t:14,r:16,b:26,l:30},K=z-q.l-q.r,T=Z-q.t-q.b,ne=F=>q.l+(F-w)/k*K,U=F=>q.t+T-(Math.max(c,Math.min(l,F))-c)/(l-c)*T,A=[{from:1.2,to:l,cls:"b-good"},{from:.55,to:1.2,cls:"b-good"},{from:-.8,to:.55,cls:"b-flat"},{from:-1.45,to:-.8,cls:"b-bad"},{from:c,to:-1.45,cls:"b-bad"}].map(F=>`<rect class="cv-band ${F.cls}" x="${q.l}" y="${U(F.to).toFixed(1)}" width="${K}" height="${(U(F.from)-U(F.to)).toFixed(1)}"/>`).join(""),S=10/k*K,_=[];n.forEach((F,fe)=>{const Fe=p(F.startAge),aa=r(F),oa=Math.max(q.l,ne(Fe)),Ke=Math.min(q.l+K,ne(Fe+10));_.push(`${oa.toFixed(1)},${U(aa).toFixed(1)}`),_.push(`${Ke.toFixed(1)},${U(aa).toFixed(1)}`)});const v=_.length?`<polyline class="cv-dy" points="${_.join(" ")}"/>`:"",Y=_.length?`<polygon class="cv-dyfill" points="${q.l},${(q.t+T).toFixed(1)} ${_.join(" ")} ${(q.l+K).toFixed(1)},${(q.t+T).toFixed(1)}"/>`:"",le=t.filter(F=>F.luck&&typeof F.luck.score=="number").map(F=>({x:ne(p(F.age)),y:U(p(F.luck.score)),y0:p(F.year),gz:F.ganzhi,tier:F.luck.tier,v:p(F.luck.score),age:p(F.age)})),ye=le.length>1?`<polyline class="cv-ln" points="${le.map(F=>`${F.x.toFixed(1)},${F.y.toFixed(1)}`).join(" ")}"/>`:"",Ae={大吉:"var(--lu)",吉:"var(--lu)",平:"var(--muted)",忌:"var(--red)",大忌:"var(--red)"},V=le.length?Math.min(...le.map(F=>F.y0)):null,Le=le.map(F=>`<circle class="cv-dot${F.y0===V?" now":""}" cx="${F.x.toFixed(1)}" cy="${F.y.toFixed(1)}" fill="${Ae[F.tier]||"var(--muted)"}"><title>${a(`${F.y0}年（${F.age}岁）${F.gz}　${F.tier} ${F.v}`)}</title></circle>`).join(""),$=`<line class="cv-ax zero" x1="${q.l}" y1="${U(0).toFixed(1)}" x2="${q.l+K}" y2="${U(0).toFixed(1)}"/><line class="cv-ax" x1="${q.l}" y1="${q.t}" x2="${q.l}" y2="${q.t+T}"/>`,P=k>60?10:5,H=[];for(let F=Math.ceil(w/P)*P;F<=L;F+=P)H.push(`<text class="cv-lbl age" x="${ne(F).toFixed(1)}" y="${(q.t+T+13).toFixed(1)}" text-anchor="middle">${F}岁</text>`);const ke=`<text class="cv-lbl" x="${(q.l-5).toFixed(1)}" y="${(U(2.4)+3).toFixed(1)}" text-anchor="end">吉</text><text class="cv-lbl" x="${(q.l-5).toFixed(1)}" y="${(U(0)+3).toFixed(1)}" text-anchor="end">平</text><text class="cv-lbl" x="${(q.l-5).toFixed(1)}" y="${(U(-1.8)+3).toFixed(1)}" text-anchor="end">忌</text>`,ve=n.slice().sort((F,fe)=>r(fe)-r(F)),C=ve[0],G=ve[ve.length-1],J=C&&r(C)>.55?`<text class="cv-lbl" x="${ne(p(C.startAge)+5).toFixed(1)}" y="${(U(r(C))-5).toFixed(1)}" text-anchor="middle">▲${C.startAge}岁 ${C.luck.tier}</text>`:"",y=G&&r(G)<-.8?`<text class="cv-lbl" x="${ne(p(G.startAge)+5).toFixed(1)}" y="${(U(r(G))+11).toFixed(1)}" text-anchor="middle">▼${G.startAge}岁 ${G.luck.tier}</text>`:"",Q=`<div class="cv-legend">
      <span><i style="background:var(--quan)"></i>大运（阶梯，一步十年）</span>
      <span><i style="background:var(--ke)"></i>流年（逐年折线）</span>
      <span>绿带＝吉　灰带＝平　红带＝忌</span>
    </div>`,we=`<div class="cv-tip">曲线只呈现引擎已给出的行运评分（${c} ~ ${l}），不预测具体事件；档位与依据见下方「大运 / 流年」各节。悬停看逐年详情。</div>`;return`<div class="mp-curve">
      <div class="mp-curve-h"><b>人生运势曲线</b><span>${w}–${L} 岁（虚岁）　${e.dayun.rule}，${m} 岁起运${e.dayun.jiao&&e.dayun.jiao.at?`，交运 ${e.dayun.jiao.at}`:""}</span></div>
      <svg viewBox="0 0 ${z} ${Z}" role="img" aria-label="人生运势曲线：${w} 到 ${L} 岁的大运与流年评分走势">
        ${A}${$}${Y}${v}${ye}${Le}${H.join("")}${ke}${J}${y}
      </svg>
      ${Q}${we}
    </div>`},s.trendChart=function(e){const n=e&&Array.isArray(e.points)?e.points:[];if(n.length<2)return"";const t=e&&Array.isArray(e.segments)?e.segments:[],p=C=>typeof C=="number"&&isFinite(C)?C:0,r=720,l=322,c={t:34,r:46,b:66,l:36},m=r-c.l-c.r,u=l-c.t-c.b,f=n.length,w=m/f,L=C=>c.l+(C+.5)*w,k=C=>c.t+u-Math.max(0,Math.min(100,C))/100*u,z=Math.max(1.1,Math.min(10,w*.62)),Z=C=>p(C.score),q=c.t+u,K=q+20,T=22,U=`klclip${(()=>{let C=2166136261;const G=J=>{const y=String(J??"");for(let Q=0;Q<y.length;Q++)C^=y.charCodeAt(Q),C=Math.imul(C,16777619)};G(f),G(n[0]&&n[0].age),G(n[f-1]&&n[f-1].age);for(const J of n)G(J&&J.score);return(C>>>0).toString(36)})()}`,ee=t.map((C,G)=>{const J=Math.max(0,C.startAge-1),y=Math.min(f-1,C.endAge-1);if(y<J)return"";const Q=c.l+J*w,we=Math.max(.6,(y-J+1)*w),fe=G%2===1?`<rect class="kl-band" x="${Q.toFixed(1)}" y="${c.t}" width="${we.toFixed(1)}" height="${u}"/><rect class="kl-stripband" x="${Q.toFixed(1)}" y="${K}" width="${we.toFixed(1)}" height="${T}"/>`:"",Fe=G===0?"":`<line class="kl-segline" x1="${Q.toFixed(1)}" y1="${c.t}" x2="${Q.toFixed(1)}" y2="${q}"/>`,aa=Math.min(Math.max(c.l+(J+y+1)/2*w,c.l+22),c.l+m-22);return fe+Fe+`<text class="kl-seg" x="${aa.toFixed(1)}" y="${(K+15).toFixed(1)}" text-anchor="middle">${a(C.ganZhi)}</text>`}).join(""),A=[0,25,50,75,100].map(C=>`<line class="kl-grid${C===50?" mid":""}" x1="${c.l}" y1="${k(C).toFixed(1)}" x2="${c.l+m}" y2="${k(C).toFixed(1)}"/><text class="kl-lbl" x="${c.l-6}" y="${(k(C)+3).toFixed(1)}" text-anchor="end">${C}</text>`).join(""),S=n.map((C,G)=>{const J=C.kline||{},y=p(J.open),Q=p(J.close),we=Math.min(100,p(J.high)),F=Math.max(0,p(J.low)),fe=Q>=y,Fe=k(y),aa=k(Q),oa=Math.min(Fe,aa),Ke=Math.max(.8,Math.abs(Fe-aa)),He=L(G),Ma=`${C.age}岁（${C.year}年 ${C.ganZhi}）${Q}分${C.dayunGanZhi?` · ${C.dayunGanZhi}运`:""}`;return`<g class="kl-c${fe?" up":" down"}"><title>${a(Ma)}</title><line x1="${He.toFixed(2)}" y1="${k(we).toFixed(1)}" x2="${He.toFixed(2)}" y2="${k(F).toFixed(1)}"/><rect x="${(He-z/2).toFixed(2)}" y="${oa.toFixed(1)}" width="${z.toFixed(2)}" height="${Ke.toFixed(1)}" rx="0.7"/></g>`}).join(""),_=C=>{const G=[];for(let J=0;J<f;J++){if(J+1<C)continue;let y=0;for(let Q=J+1-C;Q<=J;Q++)y+=Z(n[Q]);G.push({i:J,v:y/C})}return G},v=C=>_(C).map((G,J)=>`${J?"L":"M"}${L(G.i).toFixed(1)} ${k(G.v).toFixed(1)}`).join(" "),Y=(C,G)=>{const J=_(C);if(!J.length)return"";const y=J[J.length-1];return{cls:G,y:k(y.v),text:`<text class="kl-ma-lbl ${G}" x="${c.l+m+5}" y="${k(y.v).toFixed(1)}" text-anchor="start">${y.v.toFixed(0)}</text>`}},le=Y(10,"m10"),ye=Y(5,"m5"),Ae=(()=>{if(!ye||!le)return`${le?le.text:""}${ye?ye.text:""}`;let C=ye.y,G=le.y;if(Math.abs(C-G)<10){const J=Math.min(C,G),y=Math.max(C,G);C=J-6,G=y+6}return`<text class="kl-ma-lbl m10" x="${c.l+m+5}" y="${G.toFixed(1)}" text-anchor="start">${_(10).slice(-1)[0].v.toFixed(0)}</text><text class="kl-ma-lbl m5" x="${c.l+m+5}" y="${C.toFixed(1)}" text-anchor="start">${_(5).slice(-1)[0].v.toFixed(0)}</text>`})();let V=n[0],Le=n[0];for(const C of n)Z(C)>Z(V)&&(V=C),Z(C)<Z(Le)&&(Le=C);const $=(C,G,J)=>{const y=n.indexOf(C),Q=L(y),we=k(Z(C)),F=Math.min(Math.max(Q,c.l+26),c.l+m-26),fe=G==="hi"?we-8<c.t+6?14:J:we+12>c.t+u-2?-8:J;return`<g class="kl-mark ${G}"><circle cx="${Q.toFixed(1)}" cy="${we.toFixed(1)}" r="2"/><circle class="ring" cx="${Q.toFixed(1)}" cy="${we.toFixed(1)}" r="4.6"/><text x="${F.toFixed(1)}" y="${(we+fe).toFixed(1)}" text-anchor="middle">${C.age}岁 ${Z(C)}</text></g>`},P=f>60?10:5,H=n.filter(C=>C.age%P===0).map(C=>`<text class="kl-lbl age" x="${L(n.indexOf(C)).toFixed(1)}" y="${(q+14).toFixed(1)}" text-anchor="middle">${C.age}</text>`).join(""),ke=`<text class="kl-lbl axis" x="${c.l}" y="${(l-6).toFixed(1)}">年龄（虚岁）</text><text class="kl-lbl axis" x="${c.l+m}" y="${(l-6).toFixed(1)}" text-anchor="end">每岁一分 · 满分 100</text>`;return`<div class="mp-kline-fig">
      <svg viewBox="0 0 ${r} ${l}" role="img" aria-label="人生K线：1 到 ${f} 岁的逐年评分蜡烛图">
        <defs><clipPath id="${U}"><rect x="${c.l}" y="${c.t}" width="${m}" height="${u}"/></clipPath></defs>
        ${ee}${A}
        <g clip-path="url(#${U})">
          ${S}
          <path class="kl-ma m10" d="${v(10)}"/><path class="kl-ma m5" d="${v(5)}"/>
        </g>
        ${Ae}
        ${$(V,"hi",-8)}${$(Le,"lo",12)}
        ${H}${ke}
      </svg><div class="kl-legend"><span><i class="up"></i>阳线：比上一岁高</span><span><i class="down"></i>阴线：比上一岁低</span><span><i class="m5"></i>5 年均线</span><span><i class="m10"></i>10 年均线</span><span>虚线＝大运交界</span></div></div>`},s.trendHTML=function(e,n){if(!e)return"";const t=!(n&&n.brief===!1),p=s.trendChart(e);if(!p)return s.quickHTML(e);const r=Array.isArray(e.segments)?e.segments:[],l=e.highlights&&typeof e.highlights=="object"?e.highlights:{},c=e.meta||{},m=c.strength||{},u=r.map(A=>`<span class="kl-chip">${a(A.ganZhi)}<em>${A.startAge}–${A.endAge}</em></span>`).join(""),f=(Array.isArray(l.best)?l.best:[]).map(A=>`<div class="kl-hl hi">${a(A)}</div>`).join(""),w=(Array.isArray(l.worst)?l.worst:[]).map(A=>`<div class="kl-hl lo">${a(A)}</div>`).join(""),L=c.boundaryNote?`<div class="mp-kline-note">${a(c.boundaryNote)}</div>`:l.suppressed?`<div class="mp-kline-note">${a(l.suppressed)}</div>`:"",k=Array.isArray(e.points)?e.points:[],z=A=>typeof A.score=="number"&&isFinite(A.score)?A.score:0,Z=k.map(z),q=Z.length?Z.reduce((A,S)=>A+S,0)/Z.length:0,K=Z.length?Math.max(...Z)-Math.min(...Z):0,T=r.map(A=>{const S=k.filter(_=>_.age>=A.startAge&&_.age<=A.endAge).map(z);return{ganZhi:A.ganZhi,v:S.length?S.reduce((_,v)=>_+v,0)/S.length:0}}).filter(A=>A.v>0).sort((A,S)=>S.v-A.v),ne=!!(m.boundary||l.suppressed),U=[`<span><em>全段均值</em><b>${q.toFixed(0)}</b></span>`];!ne&&T.length&&(U.push(`<span><em>最好大运</em><b class="hi">${a(T[0].ganZhi)} ${T[0].v.toFixed(0)}</b></span>`),U.push(`<span><em>最差大运</em><b class="lo">${a(T[T.length-1].ganZhi)} ${T[T.length-1].v.toFixed(0)}</b></span>`)),U.push(`<span><em>波动幅度</em><b>${K.toFixed(0)}</b></span>`);const ee=`<div class="kl-stats">${U.join("")}</div>`;return(t?s.briefHTML(e):"")+`<section class="mp-kline" aria-label="人生K线结果">
      <div class="mp-kline-h"><h2 class="mp-kline-title">人生 K 线</h2><span>${a(c.birth||"")}　日主 ${a(c.dayMaster||"")}　${a(m.level||"")}${m.score?`（${m.score}）`:""}</span></div>
      ${p}
      ${ee}
      ${u?`<div class="kl-segs">${u}</div>`:""}
      ${f||w?`<div class="kl-hls">${f}${w}</div>`:""}
      ${L}
      <div class="mp-kline-tip">逐岁分数由大运与流年十神按固定表确定性计分（1–100），只表五行力量的顺逆，不预测具体事件；横轴岁数为虚岁（出生当年计 1 岁），与全解流年表的周岁列相差 1 岁属正常；旺衰落在换档阈值附近时，不出高低年份结论。</div>
    </section>`},s.chengguHTML=function(e){if(!e)return"";const n=e.weights||{},t=e.song||{},p=["year","month","day","hour"].map(m=>{const u=n[m]||{label:"",qian:0},f=String(u.label||"").split(" ")[0]||"",w=String(u.label||"").split(" ")[1]||"";return`<div class="cg-cell"><em>${a(f)}</em><b>${a(w)}</b></div>`}).join(""),r=String(t.text||""),l=r?r.replace(/[。]$/,"").split("；").map((m,u)=>`<span>${a(m)}${u===0?"；":"。"}</span>`).join(""):"",c=e.verdict&&e.verdict.band?e.verdict.band:"";return`<section class="mp-cg" aria-label="称骨结果">
      <div class="mp-cg-h"><b>称骨</b><span>${a(e.lunar&&e.lunar.text?e.lunar.text:"")}</span></div>
      <div class="mp-cg-w">${p}</div>
      <div class="mp-cg-tot"><em>骨重合计</em><b>${a(e.total&&e.total.label?e.total.label:"")}</b>${c?`<i>${a(c)}</i>`:""}</div>
      <div class="mp-cg-song"><div class="mp-cg-song-h">称骨歌 · ${a(e.total&&e.total.label?e.total.label:"")}</div>
        <div class="mp-cg-verse">${l||'<span class="mp-cg-miss">该骨重未见通行本歌诀</span>'}</div>
        <div class="mp-cg-plain"><em>释义</em>${a(t.plain||"")}</div></div>
      ${e.verdict&&e.verdict.text?`<div class="mp-cg-band"><em>分档</em>${a(e.verdict.text)}</div>`:""}
      <div class="mp-cg-note">骨重与歌诀为通行本口径（各版本歌诀有异文，断句标点已统一）；男女同表，本盘只收一套歌诀，旧本另有女命歌诀此处不另出；释义为白话自撰，只作字面直解，属民俗娱乐参考，不构成命运断言。</div>
    </section>`},s.nameHTML=function(e){if(!e)return"";const n={木:"wood",火:"fire",土:"earth",金:"metal",水:"water"},t=z=>z==="未收录"?'<span class="mp-nm-el">未收录</span>':`<span class="mp-nm-el wx-${n[z]||"earth"}">${a(z)}</span>`,p=(z,Z)=>`<div class="mp-nm-h"><b>${a(z)}</b>${Z?`<i>${a(Z)}</i>`:""}</div>`;if(e.action==="generate"){const z=e.bazi&&e.bazi.favorable?e.bazi.favorable.join("、"):"",Z=(e.candidates||[]).map(q=>{const K=q.wuge&&q.wuge.available?(()=>{const ee=q.wuge.rows.filter(_=>_.level==="吉").length,A=q.wuge.rows.filter(_=>_.level==="凶").length;return`<span class="mp-nm-fit${A===0&&ee>=4?" ok":A>=2?" no":""}" title="${a(q.wuge.summary)}">五格 ${ee}/5 吉</span>`})():"",T=q.phonetics&&q.phonetics.available?`<span class="mp-nm-fit${q.phonetics.level==="拗口"?" no":q.phonetics.level==="顺口"?" ok":""}" title="${a((q.phonetics.issues||[]).map(ee=>ee.text).join("；"))}">${a(q.phonetics.level)}</span>`:"",ne=q.score?q.score.total==null?`<span class="mp-nm-fit" title="${a(q.score.summary||"")}">评分未评</span>`:`<span class="mp-nm-fit${q.score.total>=85?" ok":q.score.total<65?" no":""}" title="${a(q.score.summary||"")}">评 ${q.score.total}·${a(q.score.grade)}</span>`:"",U=q.zodiac&&q.zodiac.available?`<span class="mp-nm-fit" title="${a(q.zodiac.text||"")}">生肖${a(q.zodiac.name)}${a(q.zodiac.level)}</span>`:"";return`<div class="mp-nm-c"><b>${a(q.name)}</b><span class="mp-nm-els">${q.chars.map(ee=>t(ee.element)).join("")}${K}${T}${ne}${U}</span><em>${a(q.chars.map(ee=>ee.char+"·"+ee.meaning).join("　"))}</em></div>`}).join("");return`<section class="mp-nm" aria-label="候选名">
        ${p("候选名",`姓 ${e.surname}（${e.gender}）${z?`　喜用 ${z}`:""}`)}
        <div class="mp-nm-cand">${Z}</div>
        <div class="mp-nm-note">${(e.notes||[]).map(q=>"※ "+a(q)).join("<br>")}</div>
      </section>`}const r=(e.chars||[]).map(z=>{const Z=z.favorable===!0?'<span class="mp-nm-fit ok">合喜用</span>':z.favorable===!1?'<span class="mp-nm-fit no">不合喜用</span>':'<span class="mp-nm-fit">不判</span>',q=z.source==="user"?"用户指定":z.source==="lib"?"字库":"未收录",K=z.suggest&&z.suggest.length?`<div class="mp-nm-sug"><b>可换</b>${z.suggest.map(T=>`<span class="wx-${n[T.element]||"earth"}">${a(T.char)}（${a(T.element)}）</span>`).join("")}</div>`:"";return`<div class="mp-nm-row"><div class="mp-nm-ch">${a(z.char)}</div>
        <div class="mp-nm-b"><div class="mp-nm-t">${t(z.element)}<span>${a(q)}</span>${Z}</div>
        <div class="mp-nm-m">${a(z.meaning)}</div>${K}</div></div>`}).join(""),l=e.bazi?`<div class="mp-nm-m">八字：${a(e.bazi.dayMaster&&e.bazi.dayMaster.stem?`${e.bazi.dayMaster.stem}（${e.bazi.dayMaster.element}）`:String(e.bazi.dayMaster||""))}　${a(e.bazi.strength?`${e.bazi.strength.level}（${e.bazi.strength.score}）`:"")}　喜用 ${a((e.bazi.favorable||[]).join("、"))}</div>
         <div class="mp-nm-m">${a(e.bazi.basis||"")}</div>`:"",c=z=>z==="吉"?"is-ok":z==="半吉"?"is-half":"is-bad",m=e.wuge&&e.wuge.available?`<div class="mp-nm-wu">
          <div class="mp-nm-wu-h"><b>五格</b><i>康熙笔画 · 通行本 81 数理</i></div>
          <div class="mp-nm-wu-rows">${e.wuge.rows.map(z=>`<div class="mp-nm-wu-c ${c(z.level)}"><em>${a(z.key)}</em><b>${z.strokes}</b><i>${a(`${z.level} · ${z.name}`)}</i></div>`).join("")}</div>
          <div class="mp-nm-m">笔画：${e.wuge.strokes.map(z=>`${a(z.char)}${z.strokes}${z.source==="user"?"（指定）":""}`).join(" ＋ ")}</div>
          <div class="mp-nm-m">三才：${a(e.wuge.sancai.text)}</div>
          ${e.wuge.sancai.sections?`<details class="mp-nm-m"><summary>三才十二项简断</summary>${e.wuge.sancai.sections.map(z=>`<div>· ${a(z.label)}：${a(z.text)}</div>`).join("")}</details>`:""}
        </div>`:`<div class="mp-nm-wu"><div class="mp-nm-wu-h"><b>五格</b><i>这一版算不了</i></div><div class="mp-nm-m">${a(e.wuge?e.wuge.reason:"未算")}</div></div>`,u=e.phonetics&&e.phonetics.available?`<div class="mp-nm-ph"><b>音韵</b><span class="mp-nm-ph-lv${e.phonetics.level==="顺口"?" ok":e.phonetics.level==="拗口"?" bad":" warn"}">${a(e.phonetics.level)}</span><em>${a(e.phonetics.chars.map(z=>`${z.py}${z.tone}`).join(" "))}　声调 ${a(e.phonetics.tonePattern)}${(e.phonetics.alt||[]).length?`　又读 ${a(e.phonetics.alt.map(z=>`${z.char} ${z.py}${z.tone}`).join("、"))}`:""}</em>${(e.phonetics.issues||[]).map(z=>`<span class="mp-nm-ph-i">${a(z.text)}</span>`).join("")}</div>`:`<div class="mp-nm-ph"><b>音韵</b><em>${a(e.phonetics?e.phonetics.reason:"未算")}</em></div>`,f=e.score?`<div class="mp-nm-wu"><div class="mp-nm-wu-h"><b>七维评分</b><i>${e.score.total==null?"未评":`${a(e.score.total)}/100 · ${a(e.score.grade)}`}</i></div><div class="mp-nm-m">${e.score.dims.map(z=>`${a(z.label)} ${z.score==null?"未评":z.score}`).join("　")}</div><div class="mp-nm-m">${a(e.score.summary||"")}</div></div>`:"",w=e.zodiac?`<div class="mp-nm-ph"><b>生肖</b><span class="mp-nm-ph-lv${e.zodiac.available&&e.zodiac.score>=80?" ok":e.zodiac.available&&e.zodiac.score<66?" bad":" warn"}">${e.zodiac.available?`${a(e.zodiac.name)} ${e.zodiac.score}`:a(e.zodiac.name||"生肖")}</span><em>${a(e.zodiac.available?e.zodiac.text:e.zodiac.reason||"未算")}</em>${e.zodiac.available&&e.zodiac.advice?`<span class="mp-nm-ph-i">${a(e.zodiac.advice)}</span>`:""}</div>`:"",L=e.classics&&e.classics.length||e.imagery&&e.imagery.length?`<div class="mp-nm-wu"><div class="mp-nm-wu-h"><b>典籍与意象</b><i>取意参考</i></div>${(e.classics||[]).map(z=>`<div class="mp-nm-m">「${a(z.chars)}」${a(z.text)} —— ${a(z.source)}</div>`).join("")}${(e.imagery||[]).map(z=>`<div class="mp-nm-m">${a(z.char)}：${a(z.text)}</div>`).join("")}</div>`:"",k=Array.isArray(e.advice)&&e.advice.length?`<div class="mp-nm-note">${e.advice.map(z=>"※ "+a(z)).join("<br>")}</div>`:"";return`<section class="mp-nm" aria-label="名字评估">
      ${p(e.fullName||"",`字库 ${e.stats&&e.stats.libSize?e.stats.libSize:""} 字${e.stats&&e.stats.unknown?`　未收录 ${e.stats.unknown}`:""}`)}
      ${r}
      ${l}
      ${m}
      ${u}
      ${f}
      ${w}
      ${L}
      ${k}
      <div class="mp-nm-verd">${a(e.verdict||"")}</div>
      <div class="mp-nm-note">${(e.notes||[]).map(z=>"※ "+a(z)).join("<br>")}</div>
    </section>`},s.briefHTML=function(e){return e?e.brief?s.summaryHTML(e.brief):s.factHeadHTML(e.factHead):""},s.oneLineHTML=function(e,n){if(!e||!e.strength||!e.strength.level)return"";const t=n||{},p=t.life||null,r=t.marriage||null,l=e.dayMaster||{},c=e.pillars&&e.pillars.month&&e.pillars.month.branch||"",m=`${l.stem||""}${l.element||""}${e.strength.level}${c?`，生${c}月`:""}`,u=[],f=p&&p.career&&p.career.type&&p.career.type.label;if(f&&u.push(`事业偏${String(f).split("、")[0]}`),p&&p.wealth&&p.wealth.tier){const z=String(p.wealth.tier).split("（")[0];u.push(z==="平"?"财平":`财是${z}`)}const w=r&&r.types&&r.types[0];w&&w.label&&u.push(`婚缘${String(w.label).replace(/型$/,"")}`);const L=r&&r.windows?r.windows.filter(z=>!z.past)[0]:null;return L&&u.push(`最可能动在 ${L.year} 年（周岁 ${L.age}）`),`<section aria-label="一眼看" style="margin:10px 0 0;padding:9px 12px;border-left:3px solid var(--gold)"><p style="margin:0;line-height:1.65">${u.length?`<h2 class="mp-yiyan-h">一眼看</h2>　${a(m)}：${a(u.join("；"))}。`:`${a(m)}。`}</p></section>`},s.summaryHTML=function(e){if(!e||!e.lead)return"";const n=m=>`<div class="mp-br-sec"><b>${a(m.h)}</b><p>${a(m.t)}</p></div>`,t=(e.sections||[]).filter(m=>!m.fold).map(n).join(""),p=(e.sections||[]).filter(m=>m.fold),r=p.length?`<details class="mp-br-more"><summary>展开其余 ${p.length} 段考据</summary>${p.map(n).join("")}</details>`:"",l=e.advice&&e.advice.length?`<div class="mp-br-adv"><b>可以试着做的</b><ul>${e.advice.map(m=>`<li>${a(m)}</li>`).join("")}</ul></div>`:"",c=e.chips&&e.chips.length?`<div class="mp-br-chips">${e.chips.map(m=>`<span>${a(m)}</span>`).join("")}</div>`:"";return`<section class="mp-br" aria-label="先说结论">
      <div class="mp-br-h"><b>${a(e.title||"先看这一张")}</b>${c}</div>
      <p class="mp-br-lead">${a(e.lead)}</p>
      ${t}${r}
      ${l}
      ${e.caveat?`<p class="mp-br-cav">※ ${a(e.caveat)}</p>`:""}
      ${e.footer?`<p class="mp-br-foot">${a(e.footer)}</p>`:""}
    </section>`},s.factHeadHTML=function(e){if(!e||!e.headline)return"";const n=(e.facts||[]).map(t=>`<div class="mp-br-sec"><b>${a(t.k)}</b><p>${a(t.v)}</p></div>`).join("");return`<section class="mp-br mp-fh" aria-label="先说结论">
      <div class="mp-br-h"><b>${a(e.kicker||"一览")}</b></div>
      <p class="mp-br-lead">${a(e.headline)}</p>
      ${n}
      ${e.note?`<p class="mp-br-cav">※ ${a(e.note)}</p>`:""}
    </section>`},s.baziHTML=function(e,n){const t=[["year","年柱"],["month","月柱"],["day","日柱"],["hour","时柱"]].filter(([h])=>e.pillars[h]),p={year:"年",month:"月",day:"日",hour:"时"},r={木:"wood",火:"fire",土:"earth",金:"metal",水:"water"},l={比肩:"tg-bi",劫财:"tg-bi",食神:"tg-shi",伤官:"tg-shi",偏财:"tg-cai",正财:"tg-cai",七杀:"tg-guan",正官:"tg-guan",偏印:"tg-yin",正印:"tg-yin"},c=h=>`<span class="tg ${l[h]||""}">${h}</span>`,m=h=>`<span class="wx-${r[h]||"earth"}">${Ja(h)}${h}</span>`,u=h=>`<span class="ss-s ${h.luck||"neutral"}" title="${a(`${h.cat} · ${h.via}查${h.target} ｜ ${h.rule}`)}">${h.name}</span>`,f=(h,E)=>`<tr><td class="bz-lbl">${h}</td>${t.map(([he])=>`<td data-c="${p[he]}">${E(e.pillars[he],he)}</td>`).join("")}</tr>`,w=`<thead><tr><th scope="col" aria-label="项目"></th>${t.map(([h,E])=>`<th scope="col"${h==="day"?' class="bz-hdr-day"':""}>${E}</th>`).join("")}</tr></thead>`,L={寅:"木",卯:"木",巳:"火",午:"火",申:"金",酉:"金",亥:"水",子:"水",辰:"土",戌:"土",丑:"土",未:"土"},k={木:"火",火:"土",土:"金",金:"水",水:"木"},z={木:"土",土:"水",水:"火",火:"金",金:"木"},Z=L[e.pillars.month.branch]||"土",q=["木","火","土","金","水"],K=h=>h===Z?"旺":k[Z]===h?"相":k[h]===Z?"休":z[h]===Z?"囚":"死",T=`<tr><td class="bz-lbl">五行</td><td class="bz-wxs" colspan="${t.length}">${["旺","相","休","囚","死"].map(h=>{const E=q.find(he=>K(he)===h)||Z;return`<i><b class="wx-${r[E]}">${E}</b><em>${h}</em></i>`}).join("")}</td></tr>`,ne=[f("十神",(h,E)=>E==="day"?`<span class="bz-zhuri">${e.input.gender==="male"?"元男":"元女"}</span>`:h.stemTenGod?c(h.stemTenGod):'<span class="pp-dim">—</span>'),f("天干",h=>`<span class="bz-big ${"wx-"+r[h.stemElement]}">${h.stem}</span>`),f("地支",h=>`<span class="bz-big ${"wx-"+r[h.branchElement]}">${h.branch}</span>`),f("藏干",h=>h.hidden.map(E=>`<i class="bz-cg wx-${r[E.element]}">${E.stem}·${E.element}</i>`).join("")),f("支神",h=>h.hidden.map(E=>c(E.tenGod)).join("<br>")),f("纳音",h=>h.nayin),f("空亡",h=>`<span class="pp-dim">${h.kongwang.join("")}</span>`),f("地势",h=>h.dishi),f("自坐",h=>h.zizuo),f("神煞",h=>h.shenshaDetail&&h.shenshaDetail.length?`<span class="pp-ss">${h.shenshaDetail.map(u).join("")}</span>`:'<span class="pp-dim">—</span>'),T].join(""),U=Object.entries(e.wuxing).map(([h,E])=>`<span class="pp-chip wx-${r[h]}">${Ja(h)}${h} ${E}</span>`).join(""),ee=q.map(h=>Number(e.wuxing[h])||0),A=ee.reduce((h,E)=>h+E,0)||1,S=Math.max.apply(null,ee)||1,_=ee.map(h=>Math.round(h/A*100)),v=100-_.reduce((h,E)=>h+E,0);v&&(_[ee.indexOf(S)]+=v);const Y=e.frame&&e.frame.yongshen||{},le=Y.favor||[],ye=Y.avoid||[],Ae=`<div class="wx-bars" role="img" aria-label="五行分量：${q.map((h,E)=>`${h}${_[E]}%`).join("，")}">${q.map((h,E)=>{const he=ee[E],x=Math.max(he>0?2:0,he/S*100),R=le.includes(h)?'<i class="wx-tag fav">喜用</i>':ye.includes(h)?'<i class="wx-tag avo">所忌</i>':"";return`<div class="wx-bar-row${he<=0?" zero":""}"><span class="wx-bar-name wx-${r[h]}">${Ja(h)}${h}${R}</span><span class="wx-bar-track"><span class="wx-bar-fill" style="display:block;width:${x.toFixed(2)}%;background:var(--wx-${r[h]})"></span></span><span class="wx-bar-num">${he.toFixed(1)}<em>${he<=0?"未透":`${_[E]}%`}</em></span></div>`}).join("")}</div>`,V=e.frame||{},Le=h=>h==="大吉"||h==="吉"?"ok":h==="大忌"||h==="忌"?"warn":"",$=(h,E)=>E?`<div class="pp-sec"><div class="pp-sec-h">${h}</div>${E}</div>`:"",P=V.patternScore,H=P?`<div class="pp-tl pp-dim" title="${a(P.detail||"")}">成格分 ${P.grade?`${a(P.grade)}　${P.score}/100`:"外格不评分"}　${a(P.verdict||"")}</div>`:"",ke=V.geju&&V.geju.length?`
      <div class="pp-tl">${V.primary?`主格 <b>${a(V.primary.name)}</b>　${a(V.primary.evidence)}`:""}</div>
      <div class="pp-chips">${V.geju.map(h=>{const E=h.status==="破格",he=h.status==="待定"||h.status==="假从",x=`${h.evidence||""}${Array.isArray(h.breaks)&&h.breaks.length?`；破：${h.breaks.join("；")}`:""}`;return`<span class="pp-chip ${E?"broken":he?"warn":""}" title="${a(x)}">${a(h.name)}<i class="pp-drel">${a(h.kind)}${h.status?`·${a(h.status)}`:""}</i></span>`}).join("")}</div>${H}`:"",ve=(()=>{const h=Array.isArray(V.yongshen&&V.yongshen.neutral)?V.yongshen.neutral:[],E=new Set(V.yongshen&&V.yongshen.neutralTenGods||[]);return`${(V.yongshen&&V.yongshen.avoidTenGods||[]).filter(x=>!E.has(x)).map(x=>`<span class="pp-chip warn">${a(x)}</span>`).join("")}${[...E].map(x=>`<span class="pp-chip neu" title="局中分量近零，按中性偏忌看">${a(x)}</span>`).join("")}${h.length?`<span class="pp-chip neu" title="忌神中全局不足 0.5 分的那几行；仍在忌里参与行运评分">中性偏忌 ${h.map(x=>`${a(x.element)} ${a(x.weight)} 分`).join("、")}</span>`:""}`})(),C=V.yongshen?`
      <div class="pp-tl">喜 ${V.yongshen.favor.map(m).join("")}　忌 ${V.yongshen.avoid.map(m).join("")}　<span class="pp-dim">${a(V.yongshen.method)}</span></div>
      <div class="pp-chips">${V.yongshen.favorTenGods.map(h=>`<span class="pp-chip ok">${a(h)}</span>`).join("")}${ve}</div>
      ${(V.yongshen.disputed||[]).length?`<div class="pp-tl pp-dim">有争议：${V.yongshen.disputed.map(h=>`${a(h.element)}（扶抑为${a(h.favorRole)}·${a(h.favorVerb)}，${a(h.climate)}盘调候忌${a(h.element)}）`).join("、")}　保留在喜用，不列入忌</div>`:""}
      ${V.yongshen.combination?`<div class="pp-tl">组合取舍（官杀该制还是该化）</div><div class="pp-chips">${V.yongshen.combination.rows.map(h=>`<span class="pp-chip ${/忌|慎用|耗身/.test(h.action)?"warn":/^(用|可化|可用)/.test(h.action)?"ok":"neu"}" title="${a(h.note)}">${a(h.role)} ${a(h.action)}</span>`).join("")}</div>`:""}
      <div class="pp-tl pp-dim">${a(V.yongshen.detail)}</div>`:"",G=e.climate||V.yongshen&&V.yongshen.climate||null,J=G?(()=>{const h=Math.max(2,Math.min(98,Math.round(((Number(G.temp)||0)+3)/6*100))),E=G.need?`<em>调候取</em><b>${a(G.need.stem+G.need.element)}</b>`:"<em>气候平和</em>",he=!!(V.yongshen&&Array.isArray(V.yongshen.disputed))&&V.yongshen.disputed.some(xe=>xe.element===G.avoidElement),x=G.need?`<em>忌</em><b>${a(G.avoidElement)}</b>${he?'<span class="pp-dim">（有争议）</span>':""}`:"",R=(G.evidence||[]).length?`<em>依据</em><span>${a(G.evidence.join("、"))}</span>`:"",ie=G.priority==="调候优先"?'<span class="mp-cli-p">调候优先</span>':'<span class="mp-cli-p">扶抑为主</span>',ae=e.frame&&e.frame.yongshen&&e.frame.yongshen.qt,se=ae?`<div class="mp-qt">
          <div class="mp-qt-h"><b>穷通宝鉴</b><span>${a(ae.label)}</span></div>
          <div class="mp-qt-y"><em>用神</em>${ae.yong.map((xe,$e)=>`<b class="${$e===0?"first":""}">${a(xe)}</b>`).join("")}<em>首取 ${a(ae.primary)}</em></div>
          <div class="mp-qt-q" title="${a(ae.quote)}">「${a(ae.quote)}」<span>第 ${ae.chapter} 章${ae.truncated?" · 首段更长，摘句下略":""}${ae.note?" · "+a(ae.note):""}</span></div>
        </div>`:"";return`<section class="mp-cli" aria-label="寒暖燥湿">
        <div class="mp-cli-h"><b>寒暖燥湿</b><span class="mp-cli-k">${a(G.label||"")}</span>${ie}</div>
        <div class="mp-cli-bar" title="寒 ← → 热"><i style="left:${h}%"></i></div>
        <div class="mp-cli-axis"><span>寒</span><span>平</span><span>热</span></div>
        <div class="mp-cli-row">${E}${x}${R}</div>
        <div class="mp-cli-narr">${a(G.narration||"")}</div>
        ${se}
      </section>`})():"",y=V.godStats?`<div class="pp-chips">${Object.entries(V.godStats.groups).map(([h,E])=>`<span class="pp-chip">${h} ${E}</span>`).join("")}</div>`:"",Q=e.dayun.list.map(h=>{const E=h.luck||null;return`<span class="pp-chip ${E?Le(E.tier):""}" title="${a(`${h.fromDate?`${h.fromDate} 交运；`:""}${E?`${E.tier} ${E.score}｜${(E.reasons||[]).join("；")}`:""}`)}">${h.startAge} ${h.ganzhi}${h.relations&&h.relations.length?` <i class="pp-drel">${h.relations.join("")}</i>`:""}${E?` ${E.tier}`:""}</span>`}).join(""),we=e.liunian&&e.liunian.length?`<div class="pp-chips">${e.liunian.slice(0,8).map(h=>{const E=h.luck||null,he=h.suiyun&&Array.isArray(h.suiyun.signals)?h.suiyun.signals:[],x=he.length?`｜${he.map(R=>R.detail).join("；")}`:"";return`<span class="pp-chip ${E?Le(E.tier):""}" title="${a(E?`${E.tier} ${E.score}｜${(E.reasons||[]).join("；")}${x}`:x.replace(/^｜/,""))}">${h.year} ${h.ganzhi}${E?` ${E.tier}`:""}</span>`}).join("")}</div>`:"",F=(e.liunian||[]).filter(h=>h.suiyun&&Array.isArray(h.suiyun.signals)&&h.suiyun.signals.length),fe=e.suiyunClassic,Fe=fe?`<div class="pp-dim pp-sy-src" title="${a(fe.plain||"")}">《${a(fe.bookName||"")}·${a(fe.chapter||"")}》「${a(fe.quote||"")}」</div>`:"",aa=F.length?`<div class="pp-tl pp-dim">岁运提示（只标干支变动，不判吉凶）</div><div class="pp-chips">${F.map(h=>`<span class="pp-chip" title="${a(`${h.suiyun.signals.map(E=>E.detail).join("；")}｜${h.suiyun.note||""}`)}">${h.year} ${a(h.suiyun.signals.map(E=>`${E.type}${(E.type.startsWith("流年")||E.type.startsWith("大运"))&&E.target?`·${E.target}`:""}`).join("/"))}</span>`).join("")}</div>${Fe}`:"",oa=e.strength&&e.strength.boundary&&e.strength.boundary.near&&e.strength.boundary.nearest?`<span class="pp-chip warn" title="${a(e.strength.boundary.plain||"")}">临界·离${a(e.strength.boundary.nearest.to)} ${e.strength.boundary.nearest.gap} 分</span>`:"",Ke=e.strength?`<div class="pp-str">日主强弱：<b>${e.strength.level}</b>${e.strength.score}${oa}　<span class="pp-dim">${e.strength.detail}</span></div>`:"",He=e.strength&&e.strength.branchStructure,Ma=He?(()=>{const h=He.branches.map(ie=>`${a(ie.label)}${a(ie.branch)}<i class="pp-drel">·${a(ie.camp)}</i>${He.placeholderHour&&ie.key==="hour"?'<span class="pp-dim">占位</span>':""}`).join(" "),E=He.odd&&He.odd.length?`<span class="pp-st-odd">异类 ${He.odd.map(ie=>`${a(ie.label)}${a(ie.branch)}（${ie.weight}分）`).join("、")}</span>`:'<span class="pp-st-odd">无异类</span>',he=He.congProb!=null?`　从格 ${a(He.congRange)}`:"　不套从格概率",x=He.balance||{},R=x.branch?`　支 ${x.branch.A}:${x.branch.B}　合干 ${x.total?`${x.total.A}:${x.total.B}`:"—"}`:"";return`<div class="pp-struct" title="${a(`${He.method}；${He.note}`)}"><span class="pp-st-code">${a(He.code)}</span>${h}　${E}${he}${R}<span class="pp-dim">　静态结构，只作标注，不改上面的旺衰评分</span></div>`})():"",Ve=e.relations&&Array.isArray(e.relations.anhe)?e.relations.anhe:[],va=Ve.length?`<div class="pp-anhe" title="${a(e.relations.anheNote||"")}"><b>暗合</b>${Ve.map(h=>a(h)).join("　")}<span class="pp-dim">　另列，不并入上面的合冲刑害；${Ve.length===1?"只一对，按口径可忽略":`共 ${Ve.length} 对`}</span></div>`:"",Xe=e.shensha&&e.shensha.groups||[],Oa=Xe.length?`
      <div class="pp-ssx">
        <div class="ssx-h"><b>神煞全览</b><span>共 ${e.shensha.count} 见 · ${Xe.length} 类 · 悬停看查法</span></div>
        ${Xe.map(h=>`<div class="pp-ssg"><span class="ssg-gt">${h.cat}</span><span class="ssg-gi">${h.items.map(E=>`<span class="pp-ssi ${E.luck||"neutral"}" title="${a(`${E.via}查${E.target} ｜ ${E.rule}`)}">${E.name}<em>${E.pillars.map(he=>p[he]||"").join("")}</em></span>`).join("")}</span></div>`).join("")}
        <div class="ssx-h" style="border-top:none;padding-top:4px;margin-top:4px">神煞只作参考，吉凶仍须看格局、旺衰与行运。</div>
      </div>`:"",ya=n&&n.marriage,st=ya?(()=>{const h=ya,E=(h.windows||[]).map(x=>`<span class="mp-mar-y${x.past?" past":""}${x.critical?" crit":""}" title="${a(`${x.ganzhi}年 · ${x.dayun?x.dayun+"运 · ":""}${x.critical?`分数 ${x.score}，只高出进窗口线 ${x.margin} 分，换权重会跳年 · `:""}${(x.reasons||[]).join("；")}`)}">${x.year}<em>${x.verdictText?`${x.verdictText}·`:""}周岁 ${x.age}${x.critical?" · 临界":""}</em></span>`).join("");return`<section class="mp-mar" aria-label="婚姻">
        <div class="mp-mar-h"><b>婚姻</b><i class="mp-mar-tag">${a(h.type&&h.type.label||"")}</i></div>
        <div class="mp-mar-yrs">${E||'<span class="pp-dim">20–45 岁未见明显动婚年份</span>'}</div>
        ${E?'<div class="mp-mar-key">成＝明确落定（定关系 / 见家长 / 结婚）；散＝断裂或异地；动＝只被引动，方向未定；临界＝分数贴着进窗口线，换权重会跳年</div>':""}
        <ol class="mp-mar-lines">${(h.lines||[]).map(x=>`<li>${a(x)}</li>`).join("")}</ol>
        <details class="mp-mar-b"><summary>依据与口径</summary><div>${a(h.basis||"")}</div></details>
      </section>`})():"",ca=n&&n.life,We=ca?(()=>{const h=ca,E=[["career","事业",h.career],["wealth","财运",h.wealth],["study","学业",h.study],["health","健康",h.health],["children","子女",h.children],["kin","六亲",h.kin]].filter(x=>x[2]&&Array.isArray(x[2].lines)&&x[2].lines.length);if(!E.length)return"";const he=(x,R,ie)=>`<div class="mp-life-f" data-face="${x}"><b>${a(R)}</b>${ie.lines.map(ae=>`<p>${a(ae)}</p>`).join("")}</div>`;return`<section class="mp-life" aria-label="人生六面">
        <div class="mp-life-h"><b>人生六面</b><i class="mp-life-tag">事业 · 财运 · 学业 · 健康 · 子女 · 六亲</i></div>
        <div class="mp-life-grid">${E.map(([x,R,ie])=>he(x,R,ie)).join("")}</div>
        <details class="mp-life-b"><summary>口径</summary><div>六面共用同一套原料（十神权重、用神喜忌、大运流年），各自口径见每段末尾说明。属规则化读法，不是对具体事件的断言。</div></details>
      </section>`})():"",ta=n&&n.chenggu,wa=ta?(()=>{const h=ta,E=["year","month","day","hour"].map(x=>{const R=h.weights&&h.weights[x]||{label:""};return`<span class="mp-bzcg-w">${a(String(R.label).split(" ")[0])} <b>${a(String(R.label).split(" ")[1]||"")}</b></span>`}).join(""),he={上上:"band-top",中上:"band-good",中平:"band-mid",中下:"band-weak",下下:"band-low"}[h.verdict&&h.verdict.band]||"band-mid";return`<section class="mp-bzcg open" aria-label="袁天罡称骨">
        <div class="mp-bzcg-h"><b>袁天罡称骨</b><i class="mp-bzcg-tag">民俗参考</i></div>
        <div class="mp-bzcg-hero"><b>${a(h.total&&h.total.label||"")}</b><span class="mp-bzcg-bandchip ${he}">${a(h.verdict&&h.verdict.band||"")}</span></div>
        <div class="mp-bzcg-lunar">${a(h.lunar&&h.lunar.text||"")}</div>
        <div class="mp-bzcg-ws">${E}</div>
        ${h.song&&h.song.text?`<div class="mp-bzcg-song">「${a(h.song.text)}」</div>`:""}
        ${h.song&&h.song.plain?`<div class="mp-bzcg-plain"><em>释义</em>${a(h.song.plain)}</div>`:""}
        ${h.verdict&&h.verdict.text?`<div class="mp-bzcg-band">${a(h.verdict.text)}</div>`:""}
        <div class="mp-bzcg-note">称骨为通行本口径的民俗参考，与上方四柱旺衰是两套独立口径，互不推导。</div>
      </section>`})():"";return s.briefHTML(e)+s.oneLineHTML(e,n)+`<div class="pp" style="padding:12px">
      <table class="pp-bz">${w}<tbody>${ne}</tbody></table>
      <div class="mp-bzcg-note">行名（十神 / 藏干 / 纳音 / 空亡 / 地势 / 自坐 / 神煞）是命理术语，白话对照见解读区「名词解释」。</div>
      ${e.hourUnknown?'<div class="pp-warn" role="note">时柱暂缺：只排年/月/日三柱，起运与交运按日估算。时柱按正午暂算，涉及时柱的结论仅供参考。</div>':""}
      <div class="pp-rel"><div><b>天干</b>${e.relations&&e.relations.stems.length?e.relations.stems.join(" · "):"—"}</div>
      <div><b>地支</b>${e.relations&&e.relations.branches.length?e.relations.branches.join(" · "):"—"}</div></div>
      ${Ke}
      ${Ma}
      ${va}
      ${$("格局",ke)}
      ${$("用神",C)}
      ${st}
      ${We}
      ${J}
      ${Array.isArray(e.classics)&&e.classics.length?`<section class="mp-cl" aria-label="古籍原文">
        <div class="mp-cl-h"><b>古籍原文</b><span>照录通行本，释义为白话自撰</span></div>
        ${e.classics.map(h=>`<div class="mp-cl-e">
          <div class="mp-cl-t"><b>${a(({ziping:"子平真诠",ditian:"滴天髓",sanming:"三命通会"}[h.book]||h.book)+"·"+h.chapter)}</b></div>
          <div class="mp-cl-q">「${a(h.quote)}」</div>
          <div class="mp-cl-p">${a(h.plain)}</div>
        </div>`).join("")}
      </section>`:""}
      ${$("五行与十神",`<div class="pp-chips">${U}</div>${Ae}${y}`)}
      ${$("大运",`${s.curveHTML(e)}<div class="pp-chips">${Q}</div>`)}
      ${we?$("流年",we+aa):""}
      ${e.palaces?$("胎命身",`<div class="pp-chips">
        <span class="pp-chip" title="${a(e.palaces.taiyuan.note)}">胎元 ${a(e.palaces.taiyuan.ganzhi)}</span>
        ${e.palaces.taixi?`<span class="pp-chip" title="${a(e.palaces.taixi.note)}">胎息 ${a(e.palaces.taixi.ganzhi)}</span>`:""}
        ${e.palaces.minggong?`<span class="pp-chip" title="${a(e.palaces.minggong.note)}">命宫 ${a(e.palaces.minggong.ganzhi)}</span>`:""}
        ${e.palaces.shengong?`<span class="pp-chip" title="${a(e.palaces.shengong.note)}">身宫 ${a(e.palaces.shengong.ganzhi)}</span>`:""}
        ${!e.palaces.minggong||!e.palaces.shengong?'<span class="pp-chip" title="命宫与身宫由生月与生时支合数定宫；时柱暂缺，这两宫不排">命宫·身宫 时柱暂缺不排</span>':""}
      </div>`):""}
      ${Oa}
      ${wa}
      <div style="margin-top:8px;font-size:12px;color:var(--muted)">上一节 ${e.jieqi.previous.name} ${e.jieqi.previous.time}　下一节 ${e.jieqi.next.name} ${e.jieqi.next.time}　${e.dayun.rule}，${e.dayun.startAge.years}岁起运${e.dayun.jiao&&e.dayun.jiao.at?`（交运 ${e.dayun.jiao.at}，${e.dayun.jiao.frame}）`:""}${e.dayun.startAgeExact&&Number.isInteger(e.dayun.startAgeExact.years)?`　精确 ${e.dayun.startAgeExact.years}年${e.dayun.startAgeExact.months}月${e.dayun.startAgeExact.days}天${e.dayun.startAgeExact.hours}时（截断到日时；上面是四舍五入到月）`:""}</div>
    </div>`};const Tt={natal:"命盘解析",divination:"卦象解析",card:"牌阵解析"},Lt={同向:"good",有张力:"watch",互补:"alt"},Wt=e=>`<div class="mp-cross">${e.map(n=>{const t=Lt[n.stance]||"plain";return`<div class="mp-cross-row">
      <div class="mp-cross-h"><span class="mp-cross-l">${a(n.label)}</span><span class="mp-cross-tag t-${t}">${a(n.stance||"—")}</span></div>
      <div class="mp-cross-b">
        <div class="mp-cross-cell"><b>八字</b><span>${a(n.bazi||"—")}</span></div>
        <div class="mp-cross-cell"><b>紫微</b><span>${a(n.ziwei||"—")}</span></div>
      </div>
      ${n.note?`<div class="mp-cross-note">${a(n.note)}</div>`:""}
    </div>`}).join("")}</div>`,Ua={positive:["偏顺","good"],negative:["偏卡","watch"],mixed:["两头都有","alt"],undetermined:["暂难定向","plain"]},Ct={high:"高",medium:"中",low:"低"},Jt={木:"木",火:"火",土:"土",金:"金",水:"水"};s.envRatio=function(){try{if(typeof location<"u"&&location.search){const e=/[?&]env=(\d{1,3})/.exec(location.search);if(e)return Math.max(0,Math.min(100,Number(e[1])))}if(typeof localStorage<"u"){const e=localStorage.getItem("mp-env-ratio");if(e!==null&&e!=="")return Math.max(0,Math.min(100,Number(e)))}}catch{}return 100},s.envFor=function(e,n){const t=e&&e.envelope;if(!t||n&&n.envelope===!1)return null;const p=s.envRatio();if(p>=100)return t;if(p<=0)return null;const r=typeof window<"u"&&(window.Engine||window.__PP&&window.__PP.Engine)||null;return r&&typeof r.pickVariant=="function"?r.pickVariant(t.meta&&t.meta.chart_id,p)==="envelope"?t:null:t},s.envelopeHeadHTML=function(e){if(!e||!e.verdict||!e.verdict.headline)return"";const n=e.verdict,[t,p]=Ua[n.direction]||Ua.undetermined,r=(e.evidence||[]).length,l=(e.factors||[]).length,c=(e.conflicts||[]).length,m=`按 ${r} 条盘面事实、${l} 条关键因素推出来的${c?`；其中 ${c} 处各家有分歧，已在文末标明`:""}。把握说的是这套规则推得有多一致，不是这件事实际发生的概率。`;return`<div class="mp-env-head">
      <h2 class="mp-env-kicker">结论</h2>
      <div class="mp-env-hl">${a(n.headline)}</div>
      <div class="mp-env-row">
        <span class="mp-env-dir t-${p}">${a(t)}</span>
        <details class="mp-env-confq">
          <summary class="mp-env-conf">把握 ${a(Ct[n.confidence]||"中")}</summary>
          <div class="mp-env-confq-body">${a(m)}</div>
        </details>
        ${e.degraded?'<span class="mp-env-deg">已简化</span>':""}
      </div>
      ${n.condition?`<div class="mp-env-cond">${a(n.condition)}</div>`:""}
    </div>`},s.envelopeHTML=function(e){if(!e||!Array.isArray(e.factors)||!e.factors.length)return"";const n=new Map((e.evidence||[]).map(m=>[m.id,m])),t=e.factors.map((m,u)=>{const f=(m.evidence_refs||[]).map(k=>n.get(k)).filter(Boolean),w=f.length?`<details class="mp-env-why"><summary>为什么</summary><div class="mp-env-why-body">${f.map(k=>`<div class="mp-env-ev"><b>${a(k.label)}</b><span>${a(k.detail)}</span></div>`).join("")}</div></details>`:"",L=m.duplicate_count?`<span class="mp-env-dup">另有 ${m.duplicate_count} 处同义表述已并入</span>`:"";return`<div class="mp-env-f-row">
        <div class="mp-env-f-no">${u+1}</div>
        <div class="mp-env-f-main">
          <div class="mp-env-f-top"><b>${a(m.name)}</b><span class="mp-env-f-state">${a(m.state)}</span>${L}</div>
          <div class="mp-env-f-impact">${a(m.impact)}</div>
          ${w}
        </div>
      </div>`}).join(""),p=(e.timeline||[]).length?`<div class="mp-env-tl">${e.timeline.map(m=>`<div class="mp-env-tl-row"><span class="mp-env-tl-w">${a(m.window)}</span>${m.pace?`<span class="mp-env-tl-p">${a(m.pace)}</span>`:""}${m.note?`<span class="mp-env-tl-n">${a(m.note)}</span>`:""}</div>`).join("")}</div>`:"",r=(e.advice||[]).length?`<div class="mp-env-adv"><h3 class="mp-env-adv-h">怎么做</h3><ol>${e.advice.map(m=>`<li>${a(m)}</li>`).join("")}</ol></div>`:"",l=e.risk?`<div class="mp-env-risk"><h3 class="mp-env-risk-h">留意</h3>${a(e.risk)}</div>`:"",c=(e.conflicts||[]).length?`<details class="mp-env-cf"><summary>流派说明（${e.conflicts.length} 条）</summary><div class="mp-env-cf-body">${e.conflicts.map(m=>`<div class="mp-env-cf-item"><b>${a(m.topic)}</b>${(m.views||[]).map(u=>`<div class="mp-env-cf-view"><span>${a(u.school)}</span>${a(u.stance)}</div>`).join("")}${m.note?`<em>${a(m.note)}</em>`:""}</div>`).join("")}</div></details>`:"";return`<div class="mp-env">
      <h2 class="mp-env-sec-h">关键几点</h2>
      <div class="mp-env-f">${t}</div>
      ${p}${r}${l}${c}
    </div>`},s.interpretHTML=function(e,n){if(!e||!(e.dimensions&&e.dimensions.length||e.sections&&e.sections.length)&&!e.error&&!e.answer)return"";const p=!!(n&&n.folded),r=(e.dimensions||[]).map((y,Q)=>`<div class="mp-it-dim${y.focused?" focus":""}">
      <div class="mp-it-dh"><span class="mp-it-dno">${Q+1}</span><span class="mp-it-dlabel">${a(y.label)}</span>${y.focused?'<span class="mp-it-focus">最贴近你的问题</span>':""}${y.confidence?`<span class="mp-it-conf c-${a(y.confidence)}" title="这一维推演的稳定程度，不是这件事发生的概率">把握 ${a(y.confidence)}</span>`:""}</div>
      ${y.plain?`<div class="mp-it-dplain">${a(y.plain)}</div>`:""}
      <div class="mp-it-dtext">${La(y.text)}</div>
      ${y.evidence&&y.evidence.length?`<details class="mp-it-ev"><summary>依据 · ${a(y.evidence.length)} 条盘面事实</summary><div class="mp-it-ev-body">${y.evidence.map(we=>`<span class="mp-it-ev-item">${a(we)}</span>`).join("")}<span class="mp-it-ev-tech">技法：${a(e.technique||e.systemLabel||"")}</span></div></details>`:""}
      ${y.knowledge&&y.knowledge.length?`<div class="mp-it-knowref"><a href="#mp-sec-know">依据与出处 ${y.knowledge.length} 条 →</a>${y.knowledge.some(we=>we.status!=="settled")?'<span class="know-flag">本维有异说或待核实</span>':""}</div>`:""}
      ${y.advice?`<div class="mp-it-adv"><b>建议</b>${a(y.advice)}</div>`:""}
    </div>`).join(""),l=e.outline&&e.outline.length?`<div class="mp-outline"><h3 class="mp-outline-h">一页读懂</h3>${e.outline.map(y=>`<div class="mp-outline-row"><b>${a(y.label)}</b><span>${a(y.text)}</span></div>`).join("")}</div>`:"",c=e.sections||[],m=c.filter(y=>y.kind!=="method"),u=c.filter(y=>y.kind==="method"),f=c.length?`<nav class="mp-toc" aria-label="报告目录">${m.map(y=>`<a href="#mp-sec-${a(y.key)}">${a(y.label)}</a>`).join("")}${u.length?'<a href="#mp-sec-method">方法与出处</a>':""}</nav>`:"",w=e.tables&&e.tables.length?`<div class="mp-tables">${e.tables.filter(y=>Array.isArray(y.rows)&&y.rows.length).map(y=>`<div class="mp-table-wrap">
          <div class="mp-table-h">${a(y.title)}</div>
          <div class="mp-table-scroll"><table class="mp-table">
            <thead><tr>${y.columns.map(Q=>`<th scope="col">${a(Q)}</th>`).join("")}</tr></thead>
            <tbody>${y.rows.map(Q=>`<tr>${Q.map((we,F)=>`<td data-label="${a(y.columns[F]||"")}">${a(we)}</td>`).join("")}</tr>`).join("")}</tbody>
          </table></div>
        </div>`).join("")}</div>`:"",L=220,k=y=>String(y||"").split(`
`).map(Q=>{if(Q.length<=L)return`<div class="mp-it-p">${La(Q,!0)}</div>`;const we=Q.match(/^(\s*[^。！？!?]{6,79}[。！？!?])([\s\S]+)$/),F=we?we[1]:`${Q.slice(0,60)}…`,fe=we?we[2]:Q.slice(60);return`<div class="mp-it-p">${La(F,!0)}<details class="mp-fold"><summary>展开这段（共 ${Q.length} 字）</summary><div class="mp-fold-body">${La(fe,!0)}</div></details></div>`}).join(""),z=/(父母|兄弟|子孙|妻财|官鬼|体卦|用卦|互卦|变卦|本卦|之卦|乾卦|兑卦|离卦|震卦|巽卦|坎卦|艮卦|坤卦)/g,Z=y=>String(y||"").replace(z,Q=>/体卦|用卦|互卦|变卦|本卦|之卦/.test(Q)?`<span class="mp-tq mp-tq-quan">${Q}</span>`:/乾卦|兑卦|离卦|震卦|巽卦|坎卦|艮卦|坤卦/.test(Q)?`<span class="mp-tq mp-tq-ke">${Q}</span>`:`<span class="mp-tq mp-tq-star">${Q}</span>`),q=(e.dimensions||[]).reduce((y,Q)=>y.concat((Q.knowledge||[]).map(we=>({...we,dimLabel:Q.label}))),[]),K=Array.isArray(e.facts)?e.facts:[],T={};for(let y=0;y<K.length;y+=1)T[K[y].id]=y+1;const ne=y=>{const Q=Array.isArray(y.refs)?y.refs.filter(F=>T[F]):[];return Q.length?`<div class="mp-it-refs"><a href="#mp-facts">${Q.map(F=>T[F]).sort((F,fe)=>F-fe).map(F=>`[${F}]`).join("")}</a> 盘面事实</div>`:""},U=K.length?`<details class="mp-it-sec mp-it-facts" id="mp-facts">
        <summary><span class="mp-it-sh">盘面事实</span><span class="mp-it-mnum">${K.length} 条 · 正文里的 [n] 指这里</span></summary>
        <div class="mp-it-sub">${K.map((y,Q)=>`<div class="fact-row"><em class="fact-no">[${Q+1}]</em>${y.group===y.label?"":`<em class="fact-g">${a(y.group)}</em>`}<b>${a(y.label)}</b><span>${a(y.value)}</span></div>`).join("")}</div>
      </details>`:"",ee=y=>`<div class="mp-it-sec${y.tone?` tone-${a(y.tone)}`:""}" id="mp-sec-${a(y.key)}">
        <h3 class="mp-it-sh">${a(y.label)}${ne(y)}</h3>
        <div class="mp-it-stext">${Array.isArray(y.items)&&y.items.length?Wt(y.items):Z(k(y.text))}</div>
      </div>`,A=u.length||q.length?`<details class="mp-it-sec mp-it-method" id="mp-sec-method">
        <summary><span class="mp-it-sh">方法与出处</span><span class="mp-it-mnum">${u.length?`${u.length} 段`:""}${u.length&&q.length?" · ":""}${q.length?`依据 ${q.length} 条`:""} · 怎么算的、哪里没算、口径分歧</span></summary>
        ${q.length?`<div class="mp-it-sub" id="mp-sec-know"><div class="mp-it-sh">依据与出处</div>${q.map(y=>`<div class="know-row"><span class="know-status ${a(y.status)}">${a(y.statusLabel)}</span><span class="know-body"><em class="know-dim">${a(y.dimLabel)}</em><b>${a(y.gist)}</b>${a(y.detail)}${y.source?`<i>出处：${a(y.source)}</i>`:""}${y.note?`<em>注：${a(y.note)}</em>`:""}</span></div>`).join("")}${e.knowledgeNote?`<div class="know-disc">${a(e.knowledgeNote)}</div>`:""}</div>`:""}
        ${u.map(y=>`<div class="mp-it-sub"><div class="mp-it-sh">${a(y.label)}</div><div class="mp-it-stext">${Array.isArray(y.items)&&y.items.length?Wt(y.items):k(y.text)}</div></div>`).join("")}
      </details>`:"",S=c.length||q.length||K.length?`<div class="mp-it-secs"><div class="mp-foldbar"><span>长段已折成首句</span><button type="button" data-fold-all="1">全部展开</button><button type="button" data-fold-all="0">全部收起</button></div>${m.map(ee).join("")}${U}${A}</div>`:"",_=[e.systemLabel,Tt[e.moduleType]||e.moduleType].filter(Boolean),v=e.ask,Y=v&&v.question?a(v.question):"",le=v&&(Y||v.direction&&v.direction!=="general")?`<div class="mp-it-ask">${Y?`<span class="ask-q">问题：${Y}</span><span class="ask-sep">｜</span>`:""}<span class="ask-d">询问方向：${a(v.directionLabel||"综合")}</span></div>`:"",ye=e.answer?`<div class="mp-it-ans"><b>${Y?"先答所问":"先看结论"}</b>${a(e.answer)}</div>`:"",Ae=e.plain?`<div class="mp-it-plain"><b>说人话</b>${a(e.plain)}</div>`:"",V=e.followups&&e.followups.length?`<div class="mp-it-fu"><b>还可以这样追问</b><ul>${e.followups.map(y=>`<li>${a(y)}</li>`).join("")}</ul></div>`:"",Le=e.glossary&&e.glossary.length?`<details class="mp-it-gloss"><summary>名词解释（${e.glossary.length} 条）</summary>${e.glossary.map(y=>`<div><span>${a(y.term)}</span>${a(y.plain)}</div>`).join("")}</details>`:"",$=e.limits&&e.limits.length?`<details class="mp-it-limits"><summary>本插件不回答什么（${e.limits.length} 条）</summary>${e.limits.map(y=>`<div><b>${a(y.title)}</b>${a(y.text)}</div>`).join("")}</details>`:"",H=e.system&&/^(liuyao|meihua|daliuren|qimen|tarot|xiaoliuren)$/.test(e.system)?`<div class="mp-askcopy-row"><button type="button" class="mp-askcopy" data-mp-askcopy="${a(e.system)}">复制问事提示</button><span class="mp-askcopy-hint">把这张盘和你的问题打包成一段提示，粘到任何对话里都能用</span></div>`:"",ke=e.guide?`<details class="mp-guide">
      <summary><b>${a(e.guide.title)}</b><span class="mp-guide-sub">数 / 象 / 辞</span></summary>
      <div class="mp-guide-body">
        <p class="mp-guide-lead">${a(e.guide.lead)}</p>
        <ol class="mp-guide-layers">${(e.guide.layers||[]).map(y=>`<li><b>${a(y.name)}<i>${a(y.sub)}</i></b><span>${a(y.text)}</span><em>${a(y.hint)}</em></li>`).join("")}</ol>
        <div class="mp-guide-check"><b>${a(e.guide.check.title)}</b><ol>${(e.guide.check.items||[]).map(y=>`<li>${a(y)}</li>`).join("")}</ol><p>${a(e.guide.check.tail)}</p></div>
        <div class="mp-guide-parts"><b>${a(e.guide.parts.title)}</b><ul>${(e.guide.parts.rows||[]).map(y=>`<li><span>${a(y[0])}</span>${a(y[1])}</li>`).join("")}</ul><p>${a(e.guide.parts.tail)}</p></div>
        <p class="mp-guide-close">${a(e.guide.closing)}</p>
      </div></details>`:"",ve=n&&n.noBody?"":s.envelopeHTML(s.envFor(e,n)),C="",G=`${l}${f}<div class="mp-it-body">${r}</div>${S}${w}${ke}${V}${Le}`,J=n&&n.skipLegacy?"":e.fullRead&&window.__MP_FULL?`<details class="mp-fr-fold" open><summary>分维解析、盘面事实与报告目录（原有内容）</summary>${G}</details>`:G;return`<div class="mp-it${p?" folded":""}">
      <button type="button" class="mp-it-head" aria-expanded="${p?"false":"true"}">
        <span class="mp-it-arrow" aria-hidden="true">▾</span>
        <span class="mp-it-title">解析与详解</span>${_.map(y=>`<span class="mp-it-tag">${a(y)}</span>`).join("")}
        <span class="mp-it-hint">${p?"点击展开":"点击收起"}</span>
      </button>
      <div class="mp-it-wrap">
        ${ve}
        ${H}
        ${le}
        ${ye}
        ${Ae}
        ${e.lead&&!C?`<div class="mp-it-lead">${a(e.lead)}</div>`:""}
        ${e.error?`<div class="mp-it-err">这段解读这次没生出来，盘面数据本身是好的${e.errorId?`（编号 ${a(e.errorId)}，反馈时报它）`:""}${window.__MPCompose&&window.__MPCompose.devOn&&window.__MPCompose.devOn()?`<details class="mp-it-errd"><summary>失败原因（只在开发者视图显示）</summary><code>${a(e.error)}</code></details>`:""}</div>`:""}
        ${J}
        ${$}
        <div class="mp-it-dis">${a(e.disclaimer)}</div>
      </div>
    </div>`},s.followupHTML=function(e){if(!e)return"";const n=e.evidence&&e.evidence.length?`<div class="mp-fu-ev">依据：${e.evidence.map(t=>a(t)).join("；")}　置信度：${a(e.confidence||"弱")}</div>`:"";return`<div class="mp-fu${e.ok?"":" miss"}">
      <div class="mp-fu-h">追问 · ${a(e.question)}</div>
      <div class="mp-fu-a">${a(e.answer)}</div>
      ${n}
    </div>`},s.solarLineHTML=function(e){if(!e)return"";const n=e.solarTime||{},t=typeof n.offsetMinutes=="number"?n.offsetMinutes:typeof e.offsetMinutes=="number"?e.offsetMinutes:null;if(t==null||!t)return"";const p=String(n.trueSolarText||e.trueSolarText||"");if(/时辰未知/.test(p))return"";const r=t>0?"+":"−",l=(Math.round(Math.abs(t)*10)/10).toFixed(1),c=/(\d{1,2}:\d{2})/.exec(p),m=String(n.note||""),u=/夏令时/.test(m)?'<b class="mp-solar-dst">已扣夏令时 1 小时</b>':"",f=m?`<details class="mp-solar-why"><summary>怎么算的</summary><div>${a(m)}</div></details>`:"";return`<p class="mp-solar">真太阳时修正 <b>${r}${l} 分</b>${c?`，时柱按 <b>${a(c[1])}</b> 起`:""}${u}${f}<span>（勾掉「真太阳时」就按钟表时间排）</span></p>`},s.envHeadHTML=function(e,n){const t=s.envFor(e,n),p=t?s.envelopeHeadHTML(t):"";return p||s.factHeadHTML(e&&e.factHead)},s.envBodyHTML=function(e,n){return s.envelopeHTML(s.envFor(e,n))},s.fullReadHTML=function(e){return e&&e.fullRead&&window.__MP_FULL?window.__MP_FULL.html(e.fullRead):""},s.resultWithInterpret=function(e,n,t){const p=t&&t.noHead?"":s.envHeadHTML(n,t),r=s.interpretHTML(n,t);return p+(e||"")+r},s.caliberHTML=function(e){const n=e&&Array.isArray(e.switches)?e.switches.filter(u=>u&&u.key):[];if(!n.length)return"";const t=n.filter(u=>!u.error&&u.total>0),p=t.length?`${n.length} 组开关中 ${t.length} 组影响此盘：${t.map(u=>u.short||u.title).join("、")}。`:`本盘对 ${n.length} 组开关都不敏感：换成另一档也不变。`,r=u=>{if(u.error)return`<div class="mp-cdiff-same">未能对照：${a(u.error)}</div>`;if(!u.total)return'<div class="mp-cdiff-same">无变化 · 此盘不受这一开关影响</div>';const f=Array.isArray(u.roots)?u.roots:[];return f.length?`<div class="mp-cdiff-roots">${f.map(w=>`<div class="mp-cdiff-root"><span class="mp-cdiff-k">${a(w.label)}</span><span class="mp-cdiff-from">${a(w.from)}</span><span class="mp-cdiff-arrow" aria-hidden="true">→</span><span class="mp-cdiff-to">${a(w.to)}</span></div>`).join("")}</div>`:`<div class="mp-cdiff-same">无单一根因；逐字段差异 ${Number(u.total)||0} 处</div>`},l=u=>{const f=(Array.isArray(u.views)?u.views:[]).filter(w=>w&&w.changed);return u.error||!u.total||!f.length?"":`<table class="mp-cview"><thead><tr><th scope="col">项</th><th scope="col">${a(u.currentLabel)}</th><th scope="col">${a(u.altLabel)}</th></tr></thead><tbody>`+f.map(w=>`<tr><th scope="row">${a(w.label)}</th><td>${a(w.current)}</td><td>${a(w.alt)}</td></tr>`).join("")+"</tbody></table>"},c=u=>{const f=Array.isArray(u.categories)?u.categories:[];if(u.error||!u.total||!f.length)return"";const w=f.slice(0,6);return`<div class="mp-cdiff-cats">${w.map(L=>`<span class="mp-cdiff-cat">${a(L.name)} ${Number(L.count)||0} 处</span>`).join("")}`+(f.length>w.length?`<span class="mp-cdiff-cat">另 ${f.length-w.length} 类</span>`:"")+"</div>"},m=n.map(u=>`<div class="mp-cdiff-row"><div class="mp-cdiff-h"><b>${a(u.title)}</b><span class="mp-cdiff-count${u.total>0?" on":""}">${u.error?"未能对照":u.total?`${Number(u.total)||0} 处`:"无变化"}</span></div><div class="mp-cdiff-ab"><span class="mp-cdiff-pill now">当前 · ${a(u.currentLabel)}</span><span class="mp-cdiff-arrow" aria-hidden="true">→</span><span class="mp-cdiff-pill alt">换成 · ${a(u.altLabel)}</span></div>${r(u)}${l(u)}${c(u)}</div>`).join("");return`<details class="mp-cdiff" aria-label="口径对照">
      <summary><span class="mp-cdiff-title">口径对照</span><span class="mp-cdiff-lead">${a(p)}</span><span class="mp-cdiff-more">展开逐字差异</span></summary>
      <div class="mp-cdiff-body">${m}
        <div class="mp-cdiff-note">同一组输入、只换一个开关；只列变化字段与根因，不判哪套口径更准，也不改上方盘面。</div>
      </div>
    </details>`},s.handleHTML=function(e){return typeof e!="string"||!e?"":`<section class="mp-handle" aria-label="排盘句柄">
      <span class="mp-handle-title">排盘句柄</span>
      <code class="mp-handle-code" title="${a(e)}">${a(e)}</code>
      <button type="button" class="mp-handle-copy" data-handle-copy="${a(e)}" aria-label="复制排盘句柄">复制句柄</button>
      <span class="mp-handle-hint">追问同一张盘时把它连同增量参数（年份、方向、所问之事）一并交给助手，不必重报出生信息。句柄是编码不是加密，含出生时间与出生地，别公开贴出。</span>
    </section>`},s.revisionHTML=function(e){if(!e||typeof e!="object")return"";const n=Array.isArray(e.applied)?e.applied:[],t=Array.isArray(e.ignored)?e.ignored:[];if(!n.length&&!t.length)return"";const p=n.map(r=>{const l=r.fromDisplay==null?"（未设）":r.fromDisplay;return`<li><span class="k">${a(r.label||r.key)}</span><span class="v"><span class="old">${a(l)}</span> → <span class="new">${a(r.display)}</span></span></li>`}).join("");return`<section class="mp-revise" aria-label="一句话改参">
      <div class="mp-revise-head"><span class="mp-revise-title">一句话改参</span><span class="mp-revise-text">「${a(e.text||"")}」</span></div>
      ${p?`<ul class="mp-revise-list">${p}</ul>`:'<p class="mp-revise-ignored">没有识别到可改的参数，仍按原参数排盘。</p>'}
      ${t.length?`<p class="mp-revise-ignored">未处理：${a(t.join("；"))}</p>`:""}
    </section>`},s.shadowHTML=function(e,n){if(!e||!e.id)return"";const t=[];e.version&&t.push(`版本 <b>${a(e.version)}</b>`),e.baseId&&t.push(`基础指纹 <b>${a(e.baseId)}</b>`),t.push("同参数同 ID");const p=[];e.reproducible===!1&&p.push(`不可复算：${a(e.reason||"参数不足")}`);const r=e.reproducible===!0&&e.asOfPinned===!1&&(e.system==="bazi"||e.system==="ziwei")?'<div class="mp-shadow-hint">未固定 asOf：流年 / 流月随「此刻」变化；要逐字比对请在输入里固定 asOf。</div>':"",l=n&&n.sameId!==!1&&(n.versionChanged||Number(n.total)>0);let c="";if(l){const m=Number(n.total)||0,u=a(n.fromVersion||"—"),f=a(n.toVersion||e.version||"—"),w=Array.isArray(n.roots)?n.roots:[],L=w.slice(0,8),k=L.length?`<div class="mp-cdiff-roots">${L.map(q=>`<div class="mp-cdiff-root"><span class="mp-cdiff-k">${a(q.label)}</span><span class="mp-cdiff-from">${a(q.from)}</span><span class="mp-cdiff-arrow" aria-hidden="true">→</span><span class="mp-cdiff-to">${a(q.to)}</span></div>`).join("")}`+(w.length>L.length?`<div class="same">另 ${w.length-L.length} 处根因</div>`:"")+"</div>":`<div class="same">${m?"无单一根因；逐字段变化 "+m+" 处":"字段 0 处变化：同一张盘跨版本逐字一致"}</div>`,z=Array.isArray(n.categories)?n.categories:[],Z=z.length?`<div class="mp-cdiff-cats">${z.slice(0,6).map(q=>`<span class="mp-cdiff-cat">${a(q.name)} ${Number(q.count)||0} 处</span>`).join("")}`+(z.length>6?`<span class="mp-cdiff-cat">另 ${z.length-6} 类</span>`:"")+"</div>":"";c=`<details class="mp-shadow-diff"${m>0?" open":""}>
        <summary><b>与上次同盘比对</b><span class="tag">${u} → ${f} · ${m?`${m} 处变化`:"0 处变化"}</span></summary>
        ${k}${Z}
        <div class="note">同一 baseId（同一组归一化参数）的两次结果；只比盘面字段，不含摘要、解析与古籍等文本层。</div>
      </details>`}return`<section class="mp-shadow" aria-label="影子盘">
      <div class="mp-shadow-head"><span class="mp-shadow-title">影子盘</span><code class="mp-shadow-id">${a(e.id)}</code>
        <button type="button" class="mp-shadow-copy" data-shadow-copy="${a(e.id)}" aria-label="复制影子盘 ID">复制 ID</button></div>
      <div class="mp-shadow-meta">${t.join('<span aria-hidden="true">·</span>')}</div>
      ${p.map(m=>`<div class="mp-shadow-warn">⚠ ${m}</div>`).join("")}
      ${r}
      ${c}
    </section>`},s.shadowTrack=function(e){const n=window.Engine||window.__PP&&window.__PP.Engine;if(!n||!n.shadowSnapshot||!n.shadowDiff)return null;let t=null;try{t=n.shadowSnapshot(e)}catch{return null}if(!t||!t.shadow||!t.shadow.baseId)return null;const p="mp-shadow-v1";let r={};try{const m=window.localStorage?window.localStorage.getItem(p):null,u=m?JSON.parse(m):{};u&&typeof u=="object"&&!Array.isArray(u)&&(r=u)}catch{r={}}const l=r[t.shadow.baseId];let c=null;if(l)try{c=n.shadowDiff(l,t)}catch{c=null}t.at=Date.now(),r[t.shadow.baseId]=t;try{const m=Object.keys(r);if(m.length>24){m.sort((u,f)=>(Number(r[u]&&r[u].at)||0)-(Number(r[f]&&r[f].at)||0));for(const u of m.slice(0,m.length-24))delete r[u]}window.localStorage&&window.localStorage.setItem(p,JSON.stringify(r))}catch{}return c};const _t="dsh-metaphysics/profiles-v1",Ga=24,Et=16,at=40,vn=60,Za=["bazi","ziwei","liuyao","tarot","meihua","daliuren","hepan","qimen","almanac","zeri","chenggu","xiaoliuren","star","mbti","trend","fengshui","name","convert"];s.PROF_KEY=_t,s.PROF_MAX=Ga,s.PROF_KINDS=Za;const yn={bazi:"八字",ziwei:"紫微",liuyao:"六爻",tarot:"塔罗",meihua:"梅花",daliuren:"六壬",hepan:"合盘",qimen:"奇门",almanac:"黄历",zeri:"择日",chenggu:"称骨",xiaoliuren:"小六壬",star:"星座",mbti:"人格",trend:"人生K线",fengshui:"风水",name:"起名",convert:"农历"};s.profKindLabel=e=>yn[e]||String(e||"");const Ee=e=>typeof e=="string";function tt(e){if(!e||typeof e!="object"||Array.isArray(e)||!Ee(e.id)||!e.id||e.id.length>40||!Ee(e.kind)||Za.indexOf(e.kind)<0)return null;const n=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(e.date||""));if(!n)return null;const t=Number(n[1]),p=Number(n[2]),r=Number(n[3]);if(p<1||p>12||r<1||r>new Date(t,p,0).getDate())return null;const l=Ee(e.time)&&/^([01]?\d|2[0-3]):[0-5]\d$/.test(e.time)?e.time:"";return{id:e.id,kind:e.kind,label:Ee(e.label)?e.label.slice(0,Et):"",date:e.date,time:e.hourUnknown===!0?"":l,hourUnknown:e.hourUnknown===!0,trueSolar:e.trueSolar!==!1,lateZi:e.lateZi!==!1,gender:e.gender==="male"||e.gender==="female"?e.gender:"",address:Ee(e.address)?e.address.slice(0,at):"",note:Ee(e.note)?e.note.slice(0,vn):"",pinned:e.pinned===!0,createdAt:Number(e.createdAt)||0,lastUsedAt:Number(e.lastUsedAt)||0,uses:Number(e.uses)||0}}function ht(){try{const e=window.localStorage?window.localStorage.getItem(_t):null,n=e?JSON.parse(e):[];return Array.isArray(n)?n:[]}catch{return[]}}function nt(e){return e.slice().sort((n,t)=>(t.pinned?1:0)-(n.pinned?1:0)||(t.lastUsedAt||t.createdAt||0)-(n.lastUsedAt||n.createdAt||0)||(t.createdAt||0)-(n.createdAt||0))}s.profilesLoad=function(){const e=[],n=Object.create(null);for(const t of ht()){const p=tt(t);p&&!n[p.id]&&(n[p.id]=1,e.push(p))}return nt(e)},s.profilesSave=function(e){const n=nt(Array.isArray(e)?e.slice(0,Ga):[]);try{return window.localStorage?(window.localStorage.setItem(_t,JSON.stringify(n)),!0):!1}catch{return!1}};let Pt=0;s.profilesNewId=function(){const e=Object.create(null);for(const t of s.profilesLoad())e[t.id]=1;let n;do n=`p${Date.now().toString(36)}${(Pt++).toString(36)}`;while(e[n]);return n},s.profilesPut=function(e){const n=tt(Object.assign({id:s.profilesNewId(),createdAt:Date.now(),lastUsedAt:Date.now()},e));if(!n)return{ok:!1,list:s.profilesLoad()};const t=s.profilesLoad(),p=t.findIndex(r=>r.id===n.id);if(p>=0){const r=t[p];n.createdAt=r.createdAt||n.createdAt,n.lastUsedAt=r.lastUsedAt,n.uses=r.uses,n.pinned=r.pinned,t.splice(p,1,n)}else t.push(n);if(t.length>Ga){const r=t.slice().sort((m,u)=>(m.lastUsedAt||m.createdAt)-(u.lastUsedAt||u.createdAt)),l=r.find(m=>m.id!==n.id)||r[0],c=t.indexOf(l);c>=0&&t.splice(c,1)}return s.profilesSave(t)?{ok:!0,list:nt(t),item:n}:{ok:!1,list:s.profilesLoad()}},s.profilesRemove=function(e){const n=s.profilesLoad().filter(t=>t.id!==e);return s.profilesSave(n)?n:s.profilesLoad()},s.profilesPin=function(e){const n=s.profilesLoad().map(t=>t.id===e?Object.assign({},t,{pinned:!t.pinned}):t);return s.profilesSave(n)?nt(n):s.profilesLoad()},s.profilesTouch=function(e){let n=!1;const t=s.profilesLoad().map(p=>p.id!==e?p:(n=!0,Object.assign({},p,{lastUsedAt:Date.now(),uses:(p.uses||0)+1})));return n?s.profilesSave(t)?nt(t):s.profilesLoad():t};const wn=864e5;function ua(e){const n=Number(e)||0;if(!n)return"未排过";const t=Math.floor((Date.now()-n)/wn);if(t<=0)return"今天排过";if(t===1)return"昨天排过";if(t<30)return`${t} 天前排过`;const p=new Date(n);return`${p.getFullYear()}-${String(p.getMonth()+1).padStart(2,"0")}-${String(p.getDate()).padStart(2,"0")} 排过`}s.profilesAgo=ua;const vt="dsh-metaphysics/cases-v1",it=480,Ot=["pending","hit","miss","void"],yt={pending:"待验",hit:"应验",miss:"未应",void:"作废"},$n=120;s.CASE_KEY=vt,s.CASE_MAX=it,s.CASE_STATUS=Ot,s.caseStatusLabel=e=>yt[e]||yt.pending;function qa(e){if(!e||typeof e!="object"||Array.isArray(e)||!Ee(e.id)||!e.id||e.id.length>64)return null;const n=e.entry;if(!n||typeof n!="object"||Array.isArray(n)||!Ee(n.kind)||Za.indexOf(n.kind)<0||!Ee(n.date)&&!Ee(n.time)&&!Ee(n.question))return null;const t=Number(e.at||n.at)||0;return t?{id:e.id,at:t,status:Ot.indexOf(e.status)>=0?e.status:"pending",note:Ee(e.note)?e.note.slice(0,$n):"",question:Ee(n.question)?n.question.slice(0,80):"",entry:n}:null}function rt(){try{const e=window.localStorage?window.localStorage.getItem(vt):null,n=e?JSON.parse(e):[];return Array.isArray(n)?n:[]}catch{return[]}}function Ea(e){if(!window.localStorage)return!1;try{return window.localStorage.setItem(vt,JSON.stringify(e.slice(0,it))),!0}catch{return!1}}s.casesSave=Ea,s.casesLoad=function(){return rt().map(qa).filter(Boolean).sort((e,n)=>n.at-e.at||(e.id<n.id?1:-1))},s.casesNewId=function(){const e={};rt().forEach(t=>{t&&t.id&&(e[t.id]=1)});let n="";for(let t=0;t<8&&(n="c"+Date.now().toString(36)+Math.floor(Math.random()*1296).toString(36),!!e[n]);t+=1);return n},s.casesAdd=function(e,n){const t=n||{};if(!e||typeof e!="object"||Array.isArray(e))return{ok:!1,list:s.casesLoad()};const p=s.casesLoad(),r=Number(e.at)||Date.now();if(p.some(u=>u.at>r-6e4&&s.sameEntry(u.entry,e)))return{ok:!0,dup:!0,list:s.casesLoad()};const c=qa({id:s.casesNewId(),at:r,status:t.status||"pending",note:t.note||"",entry:e});if(!c)return{ok:!1,list:s.casesLoad()};const m=[c].concat(p.filter(u=>u.id!==c.id)).slice(0,it);return Ea(m)?{ok:!0,item:c,list:m}:{ok:!1,list:s.casesLoad()}},s.casesSetStatus=function(e,n){if(Ot.indexOf(n)<0)return s.casesLoad();const t=rt().map(qa).filter(Boolean).map(p=>p.id===e?Object.assign({},p,{status:n}):p);return Ea(t)?t:s.casesLoad()},s.casesRemove=function(e){const n=rt().map(qa).filter(Boolean).filter(t=>t.id!==e);return Ea(n)?n:s.casesLoad()},s.casesExport=function(e){return(Array.isArray(e)?e:s.casesLoad()).map(t=>JSON.stringify({id:t.id,at:t.at,atISO:new Date(t.at).toISOString(),kind:t.entry.kind,label:Ee(t.entry.label)?t.entry.label:"",question:t.question,status:t.status,note:t.note,params:t.entry})).join(`
`)};const kn=/^(\d{4})-(\d{2})-(\d{2})$/,Un=/^(\d{1,2}):(\d{2})(:\d{2})?$/;function zn(e){const n=Ee(e)&&kn.exec(e.trim());return n?n[2]+"-"+n[3]:""}function wt(e){const n=Ee(e)&&Un.exec(e.trim());return n?n[1]+":00":""}s.casesExportMasked=function(e){return(Array.isArray(e)?e:s.casesLoad()).map(t=>{const p=t.entry||{},r={};return Object.keys(p).forEach(l=>{if(l!=="address"){if(l==="date"){const c=zn(p[l]);c&&(r.date=c);return}if(l==="time"){const c=wt(p[l]);c&&(r.time=c);return}l!=="question"&&(r[l]=p[l])}}),JSON.stringify({id:t.id,kind:p.kind||"",label:Ee(p.label)?p.label:"",status:t.status,note:"",params:r})}).join(`
`)},s.casesMigrate=function(e){const n=Array.isArray(e)?e:[];if(!n.length)return{added:0,list:s.casesLoad()};const t=rt().map(qa).filter(Boolean),p={};t.forEach(l=>{p[l.id]=1});let r=0;for(let l=0;l<n.length;l+=1){const c=n[l];if(!c||typeof c!="object"||!Ee(c.kind))continue;const m=Number(c.at)||0,u=`h-${m||"0"}-${l}-${c.kind}`;if(p[u])continue;const f=qa({id:u,at:m||Date.now(),status:"pending",entry:c});f&&(p[u]=1,t.push(f),r+=1)}return r&&Ea(t.sort((l,c)=>c.at-l.at)),{added:r,list:s.casesLoad()}};const Gn={male:"♂",female:"♀"};s.profilesHTML=function(e,n){const t=n||{},p=(Array.isArray(e)?e:[]).map(l=>{const c=tt(l);if(!c)return"";const m=[c.date,c.hourUnknown?"时辰未知":c.time,c.address].filter(Boolean).join(" "),u=t.editingId&&c.id===t.editingId,f=t.armedDel&&c.id===t.armedDel;return`<div class="mp-prof-card${c.pinned?" pinned":""}${u?" editing":""}" data-id="${a(c.id)}">
        <button type="button" class="mp-prof-use" data-mp-prof="use" data-id="${a(c.id)}"
          title="${a(`用「${c.label||c.kind}」的出生信息直接排盘`)}">
          <span class="mp-prof-nm">${a(c.label||"未命名")}${c.gender?`<i class="sx">${Gn[c.gender]||""}</i>`:""}</span>
          <span class="mp-prof-sys">${a(s.profKindLabel?s.profKindLabel(c.kind):c.kind)}</span>
          <span class="mp-prof-bd">${a(m)}</span>
          <span class="mp-prof-at">${a(ua(c.lastUsedAt||c.createdAt))}${c.uses?` · ${c.uses} 次`:""}${c.pinned?" · 置顶":""}</span>
        </button>
        <span class="mp-prof-ops">
          <button type="button" data-mp-prof="pin" data-id="${a(c.id)}" class="${c.pinned?"on":""}"
            aria-pressed="${c.pinned?"true":"false"}" title="置顶这张档案">${c.pinned?"已置顶":"置顶"}</button>
          <button type="button" data-mp-prof="edit" data-id="${a(c.id)}" title="把这张档案读回输入框，改完再存">改名</button>
          <button type="button" data-mp-prof="del" data-id="${a(c.id)}" class="${f?"on":""}"
            title="${f?"再点一次就从本机删除这张档案":"从本机删除这张档案（点两次确认）"}">${f?"确认删除":"删除"}</button>
        </span>
      </div>`}).join(""),r=p?`<div class="mp-prof-list">${p}</div>`:'<p class="mp-prof-empty">还没有存过命盘。填好出生信息，给这张盘起个称呼，点「存为我的命盘」——下次进来一点就出盘，不必重报。</p>';return`<section class="mp-prof" aria-label="我的命盘">
      <div class="mp-prof-h"><b>我的命盘</b><span class="mp-prof-sub">只存本机 · 不上传${e&&e.length?` · ${e.length}/${Ga}`:""}</span></div>
      ${r}
      ${t.bar||""}
    </section>`},s.profilesBarHTML=function(e){const n=e||{};return`<div class="mp-prof-bar">
        <input class="mp-prof-name" type="text" maxlength="${Et}" placeholder="称呼，如「我」「妈妈」" aria-label="档案称呼" value="${a(n.name||"")}">
        <button type="button" data-mp-prof="put"${n.canAdd===!1?" disabled":""}>${a(n.editingId?"更新这张档案":"存为我的命盘")}</button>
        ${n.editingId?'<button type="button" class="ghost" data-mp-prof="cancel">取消改名</button>':""}
        <span class="mp-prof-tip">${a(n.tip||(n.editingId?"改完出生信息或称呼，点「更新这张档案」覆盖原档。":"存的是出生时间与出生地这些输入，不是结果。"))}</span>
      </div>`},s.profEvent=function(e){let n=e&&e.closest?e.closest("[data-mp-prof]"):null;if(!n)return null;const t=n.getAttribute("data-mp-prof");return n.tagName==="BUTTON"&&n.disabled?null:{action:t,id:n.getAttribute("data-id")||"",name:n}};const Ht=["bazi","trend"],jn=["bazi","ziwei","liuyao","meihua","daliuren","qimen","hepan","chenggu","trend","fengshui","name","xiaoliuren"];s.profUsable=function(e){return!e||typeof e!="object"?!1:e.hourUnknown===!0||e.time?!0:jn.indexOf(String(e.kind||""))<0},s.profFromForm=function(e,n,t){const p=e||{},r=p.hourUnknown===!0&&Ht.indexOf(String(p.kind||""))>=0;return!r&&!/^([01]?\d|2[0-3]):[0-5]\d$/.test(String(p.time||"").trim())?null:tt(Object.assign({id:t||s.profilesNewId(),kind:String(p.kind||""),label:String(n||"").trim().slice(0,Et)||(s.profKindLabel?s.profKindLabel(p.kind):String(p.kind||"")),date:String(p.date||""),time:String(p.time||""),hourUnknown:r,gender:String(p.gender||""),address:String(p.address||""),trueSolar:p.trueSolar!==!1,lateZi:p.lateZi!==!1,pinned:!1,createdAt:Date.now(),lastUsedAt:0,uses:0}))},s.traceHTML=function(e,n,t){if(!Array.isArray(e)||!e.length)return"";const p={liuyao:"六爻",bazi:"八字",ziwei:"紫微",qimen:"奇门",daliuren:"大六壬"}[n]||"命盘",r=e.map(u=>u&&u.field).filter(Boolean).join(" → "),l=typeof t=="string"?t:"",c=(u,f)=>{const w=String(u??"");return w.length>f?`${w.slice(0,f)}…`:w},m=e.map((u,f)=>{const w=Array.isArray(u.inputs)?u.inputs:[];return`<details class="mp-trace-step"${f===0?" open":""}>
        <summary><span class="mp-trace-no">${f+1}</span><span class="mp-trace-field">${a(u.field)}</span><span class="mp-trace-res">${a(c(u.result,44))}</span></summary>
        <div class="mp-trace-detail">
          <div class="mp-trace-rule"><b>规则</b>${a(u.rule)}</div>
          ${w.length?`<dl class="mp-trace-inputs">${w.map(L=>`<dt>${a(L.label)}</dt><dd>${a(L.value)}</dd>`).join("")}</dl>`:""}
          <div class="mp-trace-result"><b>结果</b>${a(u.result)}</div>
          ${u.source?`<div class="mp-trace-src"><b>出处</b>${a(u.source)}</div>`:""}
        </div>
      </details>`}).join("");return`<button type="button" class="mp-trace-card" data-trace-open aria-haspopup="dialog" aria-controls="mp-trace-layer">
        <span class="mp-trace-title">推导链</span><span class="mp-trace-flow">${a(r)}</span><span class="mp-trace-count">${e.length} 层 · 查看</span>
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
      </div>`},s.almanacHTML=function(e){if(!e||!e.meta)return s.quickHTML(e);const n=e.ganzhi||{},t=e.dayGod||null,p=(A,S)=>(A||[]).map(_=>`<span class="mp-al-chip${S?` ${S}`:""}">${a(_)}</span>`).join(""),r=(A,S)=>S?`<div class="mp-al-cell"><em>${a(A)}</em><b>${a(S)}</b></div>`:"",l=e.xiu?`${e.xiu.name}宿（${e.xiu.luck}·${e.xiu.zheng}·${e.xiu.animal}）`:"",c=e.nayin&&e.nayin.day?e.nayin.day.name:"",m=e.chong?`${e.chong.text}${e.chong.sha?` ${e.chong.sha}`:""}`:"",u=new Date,f=`${u.getFullYear()}-${String(u.getMonth()+1).padStart(2,"0")}-${String(u.getDate()).padStart(2,"0")}`,w=e.meta.date===f?Ue[Math.floor((u.getHours()+1)%24/2)]:null,L=(e.hours||[]).map(A=>`<span class="mp-al-hour ${A.luck==="吉"?"good":"bad"}${A.zhi===w?" now":""}"${A.advice?` title="${a(A.advice)}"`:""}><i>${a(A.zhi)}</i><em>${a((A.ganZhi||"").slice(0,1))}</em><b>${a(A.shen||"")}</b><u>${a(A.luck||"")}</u></span>`).join(""),k=(e.hours||[]).filter(A=>A.advice).map(A=>`${a(A.zhi)}时·${a(A.advice)}`).join("　"),z=k?`<div class="mp-al-row mp-al-adv"><em>时辰倾向</em><span class="mp-al-adv-txt">${k}</span></div>`:"",Z=(e.hours||[]).filter(A=>A.luck==="吉"),q=Z.length?`<div class="mp-al-goodh">今日吉时 <b>${Z.map(A=>`${a(A.zhi)}时`).join("、")}</b><span>共 ${Z.length} 个${Z[0]&&Z[0].shen?` · 首推${a(Z[0].zhi)}时（${a(Z[0].shen)}）`:""}</span></div>`:"",K=e.positions||{},T=(A,S)=>S?`<span class="mp-al-chip">${a(A)}·${a(typeof S=="string"?S:S.dir||"")}</span>`:"",ne=e.lucky||{},U=t?`<span class="mp-al-badge ${t.luck==="吉"?"good":"bad"}">${a(t.name)}·${a(t.type)}·${a(t.luck)}</span>`:"";let ee="";if(Array.isArray(e.monthGrid)&&e.monthGrid.length){const A=S=>{const _=S.holiday||null,v=S.weekday==="日"||S.weekday==="六",Y=["mp-al-mcell"];S.date===e.meta.date&&Y.push("today"),_?Y.push(_.status==="休"?"rest":"work"):v&&Y.push("weekend"),S.term&&Y.push("term");const le=[];S.term&&le.push(`<i class="term">${a(S.term.name)}</i>`),_&&le.push(`<i class="${_.status==="休"?"rest":"work"}">${_.status}·${a(_.label)}</i>`),S.festivals&&S.festivals.length&&le.push(`<i class="fest">${a(S.festivals.map(Le=>Le.name).join("、"))}</i>`);const ye=[`${S.date}　星期${S.weekday}`,`农历${S.lunarText}`,`建除 ${S.zhiXing}日${S.god&&S.god.name?` · 值神${S.god.name}（${S.god.luck}）`:""}`,_?_.status==="休"?`休：${_.label}（第${_.dayIndex}/${_.totalDays}天）`:`班：${_.label}调休`:"",S.festivals&&S.festivals.length?`习俗：${S.festivals.map(Le=>Le.custom).join("；")}`:"",S.term?`节气：${S.term.name}`:""].filter(Boolean).join(`
`),Ae=S.date.slice(8),V=S.god&&S.god.luck?`<u class="god-dot ${S.god.luck==="吉"?"g":"b"}" title="值神 ${a(S.god.name)}·${a(S.god.type)}"></u>`:"";return`<div class="${Y.join(" ")}" title="${a(ye)}" data-alm-date="${a(S.date)}" role="button" tabindex="0" aria-label="查看 ${a(S.date)} 黄历"><b>${V}${a(Number(Ae))}</b><span>${a(S.lunarText.slice(2))}</span>${le.length?`<em>${le.join("")}</em>`:""}</div>`};ee=`<div class="mp-al-month"><div class="mp-al-month-head">${a(e.meta.date.slice(0,7))}　月历</div><div class="mp-al-month-grid">${e.monthGrid.map(A).join("")}</div><div class="mp-al-month-legend"><i class="g"></i>黄道吉<i class="b"></i>黑道凶　·　点任意一天看当天</div></div>`}return`<section class="mp-al" aria-label="黄历">
      <div class="mp-al-h"><b>${a(e.meta.date||"")}</b><i>${a(e.meta.weekday||"")}　${a((e.lunar||{}).text||"")}</i></div>
      ${ee}
      <div class="mp-al-gz">${a(n.year||"")}年　${a(n.month||"")}月　${a(n.day||"")}日　属${a(n.shengXiao||"")}　建除 ${a(e.zhiXing||"")}日　${U}</div>
      <div class="mp-al-yiji">
        <div class="mp-al-col"><em>宜</em><div class="mp-al-chips">${p(e.yi)}</div></div>
        <div class="mp-al-col"><em>忌</em><div class="mp-al-chips">${p(e.ji)}</div></div>
      </div>
      <div class="mp-al-grid">${r("二十八宿",l)}${r("日柱纳音",c)}${r("胎神",e.taiShen)}${r("冲煞",m)}</div>
      <div class="mp-al-row"><em>吉神方位</em><div class="mp-al-chips">${T("喜神",K.xiShen)}${T("财神",K.caiShen)}${T("福神",K.fuShen)}${T("阳贵",K.yangGui)}${T("阴贵",K.yinGui)}</div></div>
      <div class="mp-al-row"><em>时刻吉凶</em><div class="mp-al-hours">${L}</div></div>
      ${q}
      ${z}
      <div class="mp-al-row"><em>吉配生肖</em><div class="mp-al-chips">${ne.liuhe?`<span class="mp-al-chip">六合·${a(ne.liuhe)}</span>`:""}${p(ne.sanhe||[])}</div></div>
      ${e.dailyHexagram?`<div class="mp-al-hex">每日一卦：<b>${a(e.dailyHexagram.name)}</b>　${a(e.dailyHexagram.meaning||"")}</div>`:""}
      <div class="mp-al-note">${a(e.meta&&e.meta.scope||"")}</div>
    </section>`};const Zn=" liuyao tarot meihua daliuren qimen xiaoliuren ",qn=" almanac zeri convert star wuyunliuqi ",$t={cast:"先看卦名或牌名——事情此刻的样子；再看动爻、正逆位，变化在那里。",person:"先找「你」那一格（日主、命宫或主质）；再看被强调的字或星。",day:"先看今天值什么，再看宜忌那几栏。"};s.plainHTML=function(e){if(!e||e.system==="taiyi"||e.system==="qian"||e.system==="guanyin")return"";const n=e.brief&&e.brief.lead||"";if(!n)return"";const t=" "+String(e.system||"")+" ",p=Zn.indexOf(t)>=0?$t.cast:qn.indexOf(t)>=0?$t.day:$t.person;return'<div class="mp-pl"><p class="mp-pl-lead">'+a(n)+'</p><p class="mp-pl-how">'+a(p)+"</p></div>"},s.taiyiHTML=function(e){if(!e||!e.taiyi||!e.meta)return"";const n=e.taiyi,t=e.wenchang||{},p=e.shiji||{},r=e.jishen||{},l=e.suan||{},c=e.jiang||{},m=e.geju||{},f=[[9,"巽"],[2,"离"],[7,"坤"],[4,"震"],[5,"中"],[6,"兑"],[3,"艮"],[8,"坎"],[1,"乾"]].map(G=>{const J=G[0],y=G[1],Q=n.palace===J,we=t.num===J,F=p.palace===J,fe=(Q?'<i class="mp-ty-mark">太乙</i>':"")+(F?'<i class="mp-ty-mark s">始击</i>':"")+(we?'<i class="mp-ty-mark w">文昌</i>':"");return`<div class="mp-ty-cell${Q?" on":""}${y==="中"?" mid":""}"><b>${a(y)}</b><em>${J}</em>${fe}</div>`}).join(""),w=e.scope&&e.scope.notCovered||[],L=e.month||{},k=e.day||{},z=e.hour||{},Z=L.taiyi&&L.taiyi.palaceName||"",q=String(L.taiyi&&L.taiyi.unitInPalace||""),K=L.mu?L.mu.pos+"（"+L.mu.god+"）":"",T=L.jishen&&L.jishen.branch||"",ne=k.taiyi&&k.taiyi.palaceName||"",U=String(k.taiyi&&k.taiyi.unitInPalace||""),ee=k.mu?k.mu.pos+"（"+k.mu.god+"）":"",A=k.jishen&&k.jishen.branch||"",S=z.taiyi&&z.taiyi.palaceName||"",_=String(z.taiyi&&z.taiyi.unitInPalace||""),v=z.jishen&&z.jishen.branch||"",Y=e.jixiong||{},le=e.verdict||{},ye=le.grade||Y.grade||"xiong",Ae=le.label||Y.label||"凶",V=e.shenjiang||{},Le=V.rows?`${V.stem}日、${V.day?"昼贵":"夜贵"}起${V.startBranch}${V.dir>0?"顺":"逆"}行；吉神下：${(V.goods||[]).join("、")||"无"}；凶神下：${(V.bads||[]).join("、")||"无"}`:"未排",$=Y.grade||"xiong",P=Y.label||"凶",H=e.gate&&e.gate.gate||"",ke={掩:"客方的目和太乙挤在同一格",击:"始击挨在太乙左右",格:"太乙和始击隔一格正面对上",对:"文昌从对面顶过来",提:"客大将和文昌挤在一格",迫:"有将贴得太近，就在太乙前后一格",囚:"有将被关在太乙那一格里",关:"主客两边的人撞在一处"},ve=(m.list||[]).map(G=>{const J=String(G).charAt(0);return ke[J]?J+"——"+ke[J]:String(G)}),C=$==="xiong"?`太乙站在${n.palaceName}宫（${n.dir}），值${H}门，判凶：主客两边有几样撞到了一起。`:$==="daji"?`太乙站在${n.palaceName}宫（${n.dir}），值${H}门，判大吉：位置和数都顺，门也在吉道上。`:$==="buhe"?`太乙站在${n.palaceName}宫（${n.dir}），值${H}门，判不和：位置不冲突，但数上不合。`:`太乙站在${n.palaceName}宫（${n.dir}），值${H}门，判吉：位置不冲突。`;return`<section class="mp-ty" aria-label="太乙神数">
      <div class="mp-ty-h">
        <span class="mp-ty-y">${a(String(e.meta.year))} 年</span>
        <span class="mp-ty-j">${a(e.meta.dunText||"")}${a(String(e.meta.ju))}局</span>
        <span class="mp-ty-m">太乙临 ${a(n.palaceName||"")} 宫</span>
        <span class="mp-ty-m">${a(H)}</span>
      </div>
      <div class="mp-ty-g">${f}</div>
      <div class="mp-ty-plain">
        <p class="mp-ty-lead">${a(C)}</p>
        <p>先看太乙落在哪一格——那是「主」这一年的位置，整张盘围着它转。</p>
        <p>${a(H)}门一值三十年，管的是这三十年的大环境，不是今年单一年的事。</p>
        <p>判${a(P)}，是因为${a(ve.length?ve.join("；"):"八种位置关系一个都没犯")}。</p>
        <p class="mp-ty-close">这一层只摆位置和数，不回答事情成不成；想看每一步怎么来的，展开下面的细目。</p>
      </div>
      <details class="mp-ty-det">
        <summary>细目（想核对推导再展开）</summary>
        <div class="mp-ty-sec"><em>太乙</em>第 ${a(String(n.palace||""))} 宫（${a(n.dir||"")}），三年里的第 ${a(String(n.yearInPalace||""))} 年，${a(n.li||"")}</div>
        <div class="mp-ty-sec"><em>八门</em>${a(H)}　八门三十年一转，1954 年从休门起</div>
        <div class="mp-ty-sec"><em>文昌</em>${a(t.pos||"")}（${a(t.god||"")}，${a(t.palaceName||"")}宫）　十八年一周</div>
        <div class="mp-ty-sec"><em>定目</em>${a(e.dingmu&&e.dingmu.pos||"")}（${a(e.dingmu&&e.dingmu.god||"")}）　<em>三基</em>君${a(e.sanji&&e.sanji.jun||"")} 臣${a(e.sanji&&e.sanji.chen||"")} 民${a(e.sanji&&e.sanji.min||"")}</div>
        <div class="mp-ty-sec"><em>五福</em>${a(e.wufu&&e.wufu.palaceName||"")}宫　<em>大游</em>${a(e.dayou&&e.dayou.palaceName||"")}宫　<em>十精</em>天乙${a(e.shijing&&e.shijing.tianyi||"")} 地乙${a(e.shijing&&e.shijing.diyi||"")} 直符${a(e.shijing&&e.shijing.zhifu||"")}</div>
        <div class="mp-ty-sec"><em>数和</em>主算 ${a(e.heshu&&e.heshu.zhu&&e.heshu.zhu.text||"")}　客算 ${a(e.heshu&&e.heshu.ke&&e.heshu.ke.text||"")}</div>
        <div class="mp-ty-sec"><em>月计</em>太乙在 ${a(Z)} 宫（第 ${a(q)} 月）　天目 ${a(K)}　计神 ${a(T)}</div>
        <div class="mp-ty-sec"><em>日计</em>太乙在 ${a(ne)} 宫（第 ${a(U)} 日）　天目 ${a(ee)}　计神 ${a(A)}</div>
        <div class="mp-ty-sec"><em>时计</em>太乙在 ${a(S)} 宫（第 ${a(_)} 时）　计神 ${a(v)}</div>
        <div class="mp-ty-sec"><em>吉凶</em><b class="mp-ty-jx ${a(ye)}">${a(Ae)}</b> ${a(e.jixiong&&e.jixiong.text||"")}</div>
        <div class="mp-ty-sec"><em>神将</em>${a(Le)}</div>
        <div class="mp-ty-sec"><em>计神</em>${a(r.branch||"")}（${a(r.god||"")}）　<em>始击</em>${a(p.pos||"")}（${a(p.god||"")}，${a(p.palaceName||"")}宫）</div>
        <div class="mp-ty-sec"><em>主算</em>${a(String(l.zhu||""))}　主大将${a(c.zhuDaName||"")}宫　主参将${a(c.zhuCanName||"")}宫</div>
        <div class="mp-ty-sec"><em>客算</em>${a(String(l.ke||""))}　客大将${a(c.keDaName||"")}宫　客参将${a(c.keCanName||"")}宫</div>
        <div class="mp-ty-sec"><em>格局</em>${m.list&&m.list.length?a(m.list.join("；")):"四将不相犯，没有掩、迫、囚、格、关"}</div>
        <div class="mp-ty-sec"><em>积年</em>${a(String(e.meta.jinian||""))}　残年 ${a(String(e.meta.rest360||""))}　${a(e.year?e.year.jiName:"")}${a(e.year?String(e.year.jiYear):"")}年　${a(e.year?e.year.yuanName:"")}第 ${a(e.year?String(e.year.yuanYear):"")} 年</div>
        <div class="mp-ty-note">算到太乙、八门、文昌、计神、始击、主客算与四将、五种格局；${a(w.join("、"))}未收录，盘上不显示。将落中五时只标数不加宫名。</div>
      </details>
    </section>`},s.wuyunliuqiHTML=function(e){if(!e||!e.zhongyun||!e.year)return"";const n=e.zhongyun,t=e.current||{},p=[];e.special&&e.special.taiYi&&p.push("太乙天符"),e.special&&e.special.tianFu&&!e.special.taiYi&&p.push("天符"),e.special&&e.special.suiHui&&!e.special.taiYi&&p.push("岁会"),e.special&&e.special.tongTianFu&&p.push("同天符"),e.special&&e.special.tongSuiHui&&p.push("同岁会");const r=(c,m)=>(c||[]).map(u=>{const f=m?u.qi:u.name,w=m?!!(t.keQi&&t.keQi.qi===u.qi):!!(t.keYun&&t.keYun.name===u.name),L=m?u.sitian?"司天":u.zaiquan?"在泉":"":u.taiShao||"";return`<div class="mp-wl-step${w?" on":""}"><span class="mp-wl-no">${u.no}</span><span>${a(f||"")}</span><span class="mp-wl-tg">${a(L)}</span><span class="mp-wl-tm">${a(u.startTime||"")}—${a(u.endTime||"")}</span></div>`}).join(""),l=p.map(c=>`<span class="mp-wl-tag on">${a(c)}</span>`).join("");return`<section class="mp-wl" aria-label="五运六气">
      <div class="mp-wl-h">
        <span class="mp-wl-y">${a(e.year.ganzhi)}</span>
        <span class="mp-wl-z">${a(n.name)}</span>
        <span class="mp-wl-m">${a(e.year.startTime||"")} — ${a(e.year.endTime||"")}</span>
      </div>
      ${l?`<div class="mp-wl-sec"><em>格局</em>${l}</div>`:""}
      <div class="mp-wl-sec"><em>司天在泉</em>${a(e.sitian.qi)}司天　${a(e.zaiquan.qi)}在泉</div>
      <div class="mp-wl-sec"><em>此刻</em>${a(t.text||"")}</div>
      <div class="mp-wl-sec"><em>客运五步</em></div>
      <div class="mp-wl-steps">${r(e.keYun,!1)}</div>
      <div class="mp-wl-sec"><em>客气六步</em></div>
      <div class="mp-wl-steps">${r(e.keQi,!0)}</div>
      <div class="mp-wl-note">${a(e.scope?e.scope.note:"")}</div>
    </section>`},s.constitutionHTML=function(e){if(!e)return"";if(e.paper&&Array.isArray(e.questions)){const r=e.questions.map(l=>`<li><span class="mp-cs-no">${l.no}</span><span class="mp-cs-t">${a(l.text)}</span><em>${a(l.name)}</em></li>`).join("");return`<section class="mp-cs-paper" aria-label="中医体质问卷">
        <div class="mp-cs-h"><span><b>中医体质问卷</b><i>${e.scaleCount} 种体质 × ${e.itemsPerScale} 题 · 1 没有 / 5 总是</i></span>
        <span class="mp-cs-count">填完分数再看结果</span></div>
        <ol>${r}</ol>
        <div class="mp-cs-note">${a(e.note||"")}</div>
      </section>`}const n=e.primary||{},t=(e.scales||[]).map(r=>{const l=Math.max(0,Math.min(100,r.converted||0)),c=r.level&&r.level!=="否";return`<div class="mp-cs-row${n.key===r.key?" main":""}">
        <span class="mp-cs-n">${a(r.name)}</span>
        <span class="mp-cs-track"><i class="${c?"on":""}" style="width:${l}%"></i><b class="mp-cs-tick" style="left:40%"></b></span>
        <span class="mp-cs-v">${l}</span>
        <span class="mp-cs-l">${a(r.level||"")}</span>
      </div>`}).join(""),p=(e.care||[]).map(r=>`<li>${a(r)}</li>`).join("");return`<section class="mp-cs" aria-label="中医体质结果">
      <div class="mp-cs-h">
        <span class="mp-cs-main">${a(n.name||"—")}</span>
        <span class="mp-cs-meta"><b>${a(n.oneLine||"")}</b><i>${e.secondary?`兼夹 ${a(e.secondary.name)}（${Math.round(e.secondary.converted)}）`:"无兼夹"}${e.flat?" · 区分度不足":""}</i></span>
        <span class="mp-cs-count">已答 ${e.meta?e.meta.answered:0}/${e.meta?e.meta.total:0} 题</span>
      </div>
      <div class="mp-cs-bars">${t}</div>
      <div class="mp-cs-sec"><em>这体质</em>${a(n.trait||"")}</div>
      <div class="mp-cs-sec"><em>倾向</em>${a(n.tendency||"")}</div>
      <div class="mp-cs-care"><b>调养方向</b><ul>${p}</ul></div>
      <div class="mp-cs-note">${a(e.note||"")}</div>
    </section>`},s.mbtiHTML=function(e){if(!e)return"";if(e.needAnswers&&Array.isArray(e.questions)){const r=e.questions.map(l=>`<li>${a(l.text)}</li>`).join("");return`<section class="mp-mb-paper" aria-label="十六型人格问卷">
        <div class="mp-mb-h">
          <span class="mp-mb-meta"><b>十六型人格问卷</b><i>${e.total} 题 · 每题 1 完全不像 / 5 很像我</i></span>
          <span class="mp-mb-count">填完分数再看结果</span>
        </div>
        <ol>${r}</ol>
        <div class="mp-mb-note">${a(e.note||"")}</div>
      </section>`}const n=(e.dims||[]).map(r=>{const l=Math.round((r.pct||0)*100),c=r.picked===r.left,m=Math.max(2,l),u=c?r.leftSay:r.rightSay;return`<div class="mp-mb-dim">
        <div class="mp-mb-dh"><b class="${c?"on":""}">${a(r.left)}</b><em>${a(r.name)}</em><b class="${c?"":"on"}">${a(r.right)}</b></div>
        <div class="mp-mb-bar ${c?"l":"r"}"><em style="width:${m}%"></em></div>
        <div class="mp-mb-df">取 ${a(r.picked)} · ${a(r.strength)} ${l}%</div>
        <div class="mp-mb-ds">${a(u)}</div>
      </div>`}).join(""),t=e.profile||{},p=(t.stack||[]).map((r,l)=>`<span class="${l===0?"lead":""}"><b>${a(r.code)}</b>${a(r.say)}</span>`).join("");return`<section class="mp-mb" aria-label="十六型人格结果">
      <div class="mp-mb-h">
        <span class="mp-mb-code">${a(e.type||"")}</span>
        <span class="mp-mb-meta"><b>${a(t.title||"")}</b><i>${a(t.keywords||"")}</i></span>
        <span class="mp-mb-count">已答 ${e.answered||0}/${e.total||0} 题</span>
      </div>
      <div class="mp-mb-body">
        <div class="mp-mb-dims">${n}</div>
        <div class="mp-mb-sec"><em>一句</em>${a(t.oneLine||"")}</div>
        <div class="mp-mb-two">
          <div><b>优势</b>${(t.strengths||[]).map(r=>a(r)).join("；")}</div>
          <div><b>留意</b>${(t.blindspots||[]).map(r=>a(r)).join("；")}</div>
        </div>
        ${p?`<div class="mp-mb-sec"><em>认知功能</em>主导 ${a((t.stack[0]||{}).code||"")} → 依次展开</div><div class="mp-mb-fn">${p}</div>`:""}
        <div class="mp-mb-sec"><em>工作</em>${a(t.work||"")}</div>
        <div class="mp-mb-sec"><em>关系</em>${a(t.love||"")}</div>
        <div class="mp-mb-sec"><em>学习</em>${a(t.study||"")}</div>
        <div class="mp-mb-sec"><em>课题</em>${a(t.growth||"")}</div>
      </div>
      <div class="mp-mb-note">${a(e.note||"")}</div>
    </section>`};const Qt=[["巽","离","坤"],["震","中","兑"],["艮","坎","乾"]],pa={坎:"正北",艮:"东北",震:"正东",巽:"东南",离:"正南",坤:"西南",兑:"正西",乾:"西北",中:"中宫"},Rt=["生气","延年","天医","伏位"],la=(e,n)=>`<span class="mp-fs-chip${n?" "+n:""}">${a(e)}</span>`,kt=(e,n,t)=>`<div class="mp-fs-cell${e==="中"?" center":""}"><div class="mp-fs-top"><span class="mp-fs-gua">${a(e)}</span><span class="mp-fs-dir">${a(pa[e]||"")}</span>${n||""}</div>`+(t||"")+"</div>",ot=e=>e.length?`<dl class="mp-fs-facts">${e.map(([n,t])=>`<div class="mp-fs-row"><dt>${a(n)}</dt><dd>${a(t)}</dd></div>`).join("")}</dl>`:"",Dt=(e,n,t,p,r,l)=>`<section class="mp-quick mp-fs" aria-label="风水结果"><div class="mp-quick-h"><b>${a(e)}</b>${n?`<span class="mp-fs-sub">${a(n)}</span>`:""}</div>`+(t.length?`<div class="mp-fs-chips">${t.join("")}</div>`:"")+p+r+l.filter(Boolean).map(c=>`<div class="mp-fs-note">${a(c)}</div>`).join("")+"</section>",zt=(e,n)=>`<div class="mp-fs-grid" role="group" aria-label="${a(n)}">`+Qt.map(t=>t.map(p=>{const r=e.find(m=>m&&m.palace===p);if(!r)return kt(p,"","");const l=Rt.includes(r.star),c=`<span class="mp-fs-star"${r.role?` title="${a(r.role)}"`:""}>${a(r.star)}<em class="${l?"ok":"bad"}">${l?"吉":"凶"}</em></span>`;return kt(p,c,"")}).join("")).join("")+"</div>";function Sn(e,n){const t=n.period,p={};for(const k of e.palaces||[])p[k.palace]=k;const r=`<div class="mp-fs-key">每宫依次为 <b>运</b>／<b>山</b>／<b>向</b> 三星；底色高亮＝当运（${a(t)}运）</div><div class="mp-fs-grid" role="group" aria-label="玄空九宫（运/山/向）">`+Qt.map(k=>k.map(z=>{const Z=p[z];if(!Z)return kt(z,"","");const q=[["运",Z.yun],["山",Z.shan],["向",Z.xiang]].map(([K,T])=>`<span class="${T===t?"on":""}" title="${a(K)}星 ${a(T)}">${a(T)}</span>`).join("");return kt(z,"",`<div class="mp-fs-nums">${q}</div>`)}).join("")).join("")+"</div>",l=e.wangShanWangXiang||{},c=n.jianXiang||{},m=e.timeFlying||null,u=[la(c.active?`兼${c.jian} ${c.offset}° · 替卦`:"正向 · 下卦",c.active?"ok":""),la(`山盘 ${n.shanCenter.star}${n.shanCenter.name} · ${n.shanCenter.fly}`),la(`向盘 ${n.xiangCenter.star}${n.xiangCenter.name} · ${n.xiangCenter.fly}`),la(l.byChart?"盘面：到山到向":"盘面：未到山到向",l.byChart?"ok":""),la(l.byTable===null?"表法：替卦不套":l.byTable?"表法：在列":"表法：未列",l.byTable?"ok":"")],f=(k,z)=>`${z} ${k.star}${k.name}（${k.fly}，${k.basis}${k.mode==="替卦"?`；原运星 ${k.original}${k.replaced?"，已替":"，用替而未替"}`:""}）`,w=m?[["year","年"],["month","月"],["day","日"],["hour","时"]].filter(([k])=>m[k]).map(([k,z])=>`${z}${m[k].centerName}（${m[k].fly}）`).join("　"):"",L=ot([...c.active?[["替卦",`${c.note}${l.byTable===null?" 正向旺山旺向表不适用于替卦。":""}`]]:[],["入中",`${f(n.shanCenter,"山盘")}；${f(n.xiangCenter,"向盘")}`],["当运",`山星${t}落 ${e.dangYun.shan.text}；向星${t}落 ${e.dangYun.xiang.text}`],["合十",`山星：${(e.heshi.shan||[]).join("、")||"无"}；向星：${(e.heshi.xiang||[]).join("、")||"无"}`],["表法",`${l.note||""}${(l.table||[]).length?` 本运所列：${l.table.join("、")}。`:" 本运表法无局。"}`],...w?[["年月日时",`${w}${m.meta&&m.meta.note?`　${m.meta.note}`:""}`]]:[]]);return Dt(c.active?"玄空替卦":"玄空下卦",`${n.periodLabel} · 坐${n.sitting} · 向${n.facing}`,u,r,L,[n.note,e.disclaimer])}function fa(e,n){const t=e.mingGua||{},p=zt([...e.luckyDirections||[],...e.unluckyDirections||[]],"八宅八向（吉凶）"),r=[la(t.compatible||"—"),la(`${n.gender}命 · ${n.guaYear} 年立春界`)],l=[];if(e.yearlyFlying){const c=e.yearlyFlying;l.push(["年紫白",`${c.centerName}入中；${c.palaces.filter(m=>m.palace!=="中").map(m=>`${m.palace}${m.name}`).join("、")}`])}return Dt("八宅命卦",`${t.num}${t.gua}（${t.group}）· ${t.direction}`,r,p,ot(l),[n.note,e.disclaimer])}function en(e,n){const t=e.layout||{},p=zt(e.houseStars||[],"宅卦八向（吉凶）"),r=[la(`${n.houseGua}宅 · ${n.houseGroup}`),la(`坐${n.sitting}`),la(`向${n.facing}`)],l=[["门",t.door],["灶",t.stove],["床",t.bed],["厕",t.toilet]];return e.mingMatch&&l.push(["命宅配",e.mingMatch.text]),Dt("门主灶",`${n.houseGua}宅 · 坐${n.sitting} · 向${n.facing}`,r,p,ot(l),[n.birthNote,e.disclaimer])}s.fengshuiHTML=function(e){if(!e||e.system!=="fengshui")return s.quickHTML(e);const n=e.meta||{};return n.action==="xuankong"?Sn(e,n):n.action==="advise"?en(e,n):fa(e,n)},s.perfHTML=function(e){if(!e)return"";const n=m=>typeof m=="number"&&isFinite(m)?`${Math.max(0,Math.round(m))}ms`:"",t=e.cached===!0?"（已缓存）":e.cached===!1?"（首次加载）":"",p=[];n(e.engineMs)&&p.push(`引擎 ${n(e.engineMs)}${t}`),n(e.computeMs)&&p.push(`排盘 ${n(e.computeMs)}`),n(e.renderMs)&&p.push(`渲染 ${n(e.renderMs)}`);const r=n(e.totalMs);if(!p.length&&!r)return"";const l=r?`首屏 ${r}`:"耗时";return`<div class="mp-perf" title="本机这一次的实测耗时，不含网络与服务端；换机器、首次加载与已缓存会不同">${p.length?`${l}｜${p.join(" · ")}`:l}</div>`},s.zeriHTML=function(e){if(!e||!e.compare||e.compare.mode!=="candidates"||!Array.isArray(e.days))return s.quickHTML(e);const n=e.meta||{},t=e.shenshaRef||{},p=e.compare.best?e.compare.best.date:"",r=Math.max.apply(null,e.days.map(f=>Number(f.score)||0).concat([1])),l=e.days.map(f=>{const w=f.date===p,L=f.excluded||f.verdict==="回避"?"bad":f.verdict==="推荐"?"good":"",k=f.grade||{},z=k.label?`<b>${a(k.label)}</b><em>吉${a(k.ji)} / 凶${a(k.xiong)}　${a(k.decision||"")}</em>`:"—",Z=(f.luckyHours||[]).length?`<em>${a(f.luckyHours.join("、"))}</em>`:"—",q=Math.max(0,(Number(f.score)||0)/r*100),K=q>0?`<span class="mp-zr-scorebar" aria-hidden="true"><i class="${L}" style="width:${q.toFixed(1)}%"></i></span>`:"";return`<tr class="mp-zr-row${w?" top":""}${f.excluded?" off":""}">
        <th scope="row"><b>${a(f.date)}</b>${w?'<i class="mp-zr-best">最优</i>':""}
          <em>${a(f.weekday)}　${a(f.lunar)}</em></th>
        <td><b>${a(f.dayGanZhi)}</b><em>${a(f.zhiXing)}日</em></td>
        <td class="mp-zr-scorecell"><span class="mp-zr-score">${a(f.score)}</span>${K}</td>
        <td class="mp-zr-grade">${z}</td>
        <td><span class="mp-zr-v ${L}">${a(f.verdict)}</span></td>
        <td class="mp-zr-why">${a(f.reasons.join("；")||"无特别加减分")}</td>
        <td class="mp-zr-lucky">${Z}</td>
      </tr>`}).join(""),c=(f,w)=>`<span><em>${a(f)}</em>${w.length?a(w.join("、")):"无"}</span>`,m=e.compare.best?`这一组最优：<b>${a(e.compare.best.date)}</b>（${a(e.compare.best.score)} 分 · ${a(e.compare.best.verdict)}）`+(e.compare.best.ties.length>1?`；同分 ${a(e.compare.best.ties.filter(f=>f!==e.compare.best.date).join("、"))}`:""):"这一组都因冲属相被排除，没有可用的日子",u=e.compare.best?`<button type="button" class="mp-zr-go" data-go-almanac data-go-almanac-date="${a(e.compare.best.date)}"
          title="切到黄历月视图，看该日全貌">看黄历月视图 <span class="mp-zr-go-d">${a(e.compare.best.date)}</span></button>`:"";return`<section class="mp-zr" aria-label="择日候选比较">
      <div class="mp-zr-h"><b>择日 · ${a(n.task||"")}</b>
        <span>候选 ${a(n.days)} 天${n.shengXiao?`　当事人属${a(n.shengXiao)}`:"（未给属相，未做冲煞排除）"}</span></div>
      <div class="mp-zr-lead">${m}</div>
      ${u}
      <table class="mp-zr-t"><thead><tr>
        <th scope="col">日期</th><th scope="col">日干支 / 建除</th><th scope="col">分</th><th scope="col">卷十等第</th><th scope="col">结论</th><th scope="col">理由</th><th scope="col">吉时</th>
      </tr></thead><tbody>${l}</tbody></table>
      <div class="mp-zr-lists">
        ${c("推荐",e.best)}${c("可用",e.usable)}${c("回避",e.avoid)}
      </div>
      <p class="mp-zr-note">${a(e.compare.note||"")}</p>
      ${t.text?`<p class="mp-zr-note">神煞依据：${a(t.text)}（${a(t.edition||"")}）；起法 ${a((t.volumes||[]).join("、"))}。未实现起法：${a((t.unsupported||[]).join("、"))}（不计分）。</p>`:""}
      ${t.juan10?`<p class="mp-zr-note">卷十依据：${a(t.juan10.text)}（${a(t.juan10.corpusLines||"")}）；${a(t.juan10.thresholdsNote||"")}${a(t.juan10.note||"")}</p>`:""}
      <p class="mp-zr-note">${a(n.scope||"")}</p>
      <p class="mp-zr-note">${a(e.disclaimer||"")}</p>
    </section>`},s.xiaoliurenHTML=function(e){if(!e||!(e.scenes||e.timingHint))return s.quickHTML(e);const n=(l,c)=>c?`<span class="mp-al-chip">${a(l)}：${a(c)}</span>`:"",t=(l,c)=>c?`<div class="mp-al-cell"><em>${a(l)}</em><b>${a(c)}</b></div>`:"",p=(e.scenes||[]).map(l=>`<p class="mp-xl-s"><em>${a(l.topic)}</em><b>${a(l.result)}</b>${l.text?`<span>${a(l.text)}</span>`:""}</p>`).join(""),r=e.timingHint?`<div class="mp-al-row"><em>起卦时机</em><b>${a(e.timingHint)}</b></div>`:"";return`<section class="mp-quick" aria-label="小六壬结果">
      <div class="mp-quick-h"><b>小六壬</b>${n("所问",e.question||"")}${n("得",e.result?`${e.result}·${e.luck||""}`:"")}</div>
      ${p||""}
      ${r}
      ${t("时辰",e.hourWeight?`${e.hourWeight.branch}时·${e.hourWeight.lean}`:"报数起课，时辰不参与")}
    </section>`},s.starHTML=function(e){if(!e||!Array.isArray(e.dims))return s.quickHTML(e);const n=r=>`<div class="mp-al-row"><em>${a(r.name)}</em><span class="mp-st-stars">${"★".repeat(r.stars)}${"☆".repeat(5-r.stars)}</span><b class="mp-st-dim">${a(r.text)}</b></div>`,t=(e.luckyHours||[]).length?`<div class="mp-al-row"><em>当日吉时</em><b>${a(e.luckyHours.join("、"))}</b></div>`:"",p=e.week?`<div class="mp-al-row"><em>本周运</em><b>${a(e.week.level)}</b><span>${a(e.week.text)}</span></div>`:"";return`<section class="mp-quick" aria-label="星座运势结果">
      <div class="mp-quick-h"><b>星座 · ${a(e.sign&&e.sign.name||"")}</b></div>
      ${e.dims.map(n).join("")}
      ${t}
      ${p}
    </section>`},s.convertHTML=function(e){if(!e||!e.festival)return s.quickHTML(e);const n=(r,l)=>l?`<div class="mp-al-cell"><em>${a(r)}</em><b>${a(l)}</b></div>`:"",t=(e.holidays||[]).map(r=>`<p class="mp-xl-s"><em>${a(r.name)}</em>${r.custom?`<span>习俗：${a(r.custom)}</span>`:""}</p>`).join(""),p=e.direction==="lunar2solar"?"农历→公历":"公历→农历";return`<section class="mp-quick" aria-label="公农历转换结果">
      <div class="mp-quick-h"><b>公农历转换</b><span class="mp-zr-go-d">${a(p)}</span></div>
      <div class="mp-al-row mp-al-cells">
        ${n("公历",e.solarText||"")}${n("农历",e.lunarText||e.lunarTextStr||"")}
      </div>
      <div class="mp-al-row"><em>今日为</em><b>${a(e.festival)}</b></div>
      ${t||""}
    </section>`},s.quickHTML=function(e){if(!e)return"";const t={almanac:"黄历",zeri:"择日",chenggu:"称骨",xiaoliuren:"小六壬",star:"星座",trend:"人生 K 线",fengshui:"风水",name:"起名",convert:"公农历转换",mbti:"十六型人格"}[e.system]||"速查",p=e.summary||"",r=p?`<pre class="mp-quick-pre">${a(p)}</pre>`:"";return`<section class="mp-quick" aria-label="${a(t)}结果">
      <div class="mp-quick-h"><b>${a(t)}</b></div>
      ${r}
    </section>`},s.summaryCardPNG=function(e,n,t){try{if(typeof document>"u"||!document.createElement)return"";const p=t||{},r=n,l=r&&r.outline||[],c=(r&&r.tables||[]).filter(x=>Array.isArray(x.rows)&&x.rows.length),m=String(e&&e.system||""),u={bazi:"八字",ziwei:"紫微斗数",liuyao:"六爻",meihua:"梅花易数",qimen:"奇门遁甲",daliuren:"大六壬",hepan:"合盘",tarot:"塔罗",almanac:"黄历",zeri:"择日",chenggu:"称骨",xiaoliuren:"小六壬",qian:"福签",guanyin:"观音灵签",star:"星座",trend:"人生K线",fengshui:"风水",name:"起名",taiyi:"太乙",wuyunliuqi:"五运六气",convert:"公农历换算",mbti:"十六型人格",constitution:"中医体质"},f=String(r&&r.systemLabel||""),w=/^[\x20-\x7e]+$/.test(f)?u[m]||f:f||u[m]||m||"命理报告",L=900,k=44,z=L-k*2,Z=24,q="rgb(27,27,27)",K="rgb(63,58,51)",T="rgb(31,111,63)",ne="rgb(111,106,96)",U="rgb(138,131,120)",ee="rgb(229,225,216)",A="rgb(238,235,228)",S=(x,R)=>`${R?"600 ":""}${x}px "PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif`,_=document.createElement("canvas");_.width=L,_.height=4200;const v=_.getContext?_.getContext("2d"):null;if(!v)return"";const Y="，。、；：？！）〕】》」』”’…·%,.;:?!)]}",le="（〔【《「『“‘([{",ye=(x,R)=>{const ie=String(x),ae=[];let se="";const xe=$e=>v.measureText($e).width<=R;for(let $e=0;$e<ie.length;$e+=1){const Ce=ie[$e];if(se&&!xe(se+Ce)){if(Y.includes(Ce)&&se.length>1){const Pe=se.slice(-1);ae.push(se.slice(0,-1)),se=Pe+Ce;continue}if(le.includes(se.slice(-1))&&se.length>1){const Pe=se.slice(-1);ae.push(se.slice(0,-1)),se=Pe+Ce;continue}const _e=Math.max(se.lastIndexOf("　"),se.lastIndexOf(" "));_e>se.length*.5?(ae.push(se.slice(0,_e)),se=se.slice(_e+1)+Ce):(ae.push(se),se=Ce);continue}se+=Ce}se&&ae.push(se);for(let $e=1;$e<ae.length;$e+=1){if(ae[$e].length>2||ae[$e-1].length<2)continue;const Ce=ae[$e-1].slice(-1)+ae[$e];xe(Ce)&&(ae[$e-1]=ae[$e-1].slice(0,-1),ae[$e]=Ce)}return ae.length?ae:[""]},Ae=(x,R)=>{let ie=String(x).replace(/…+$/,"");if(v.measureText(ie+"…").width<=R)return ie+"…";for(;ie.length>1&&v.measureText(ie+"…").width>R;)ie=ie.slice(0,-1);return ie.replace(/[，、；：,;:\s]+$/,"")+"…"},V=(x,R,ie)=>{const ae=ye(x,R),se=ae.slice(0,ie);return ae.length>ie&&(se[ie-1]=Ae(se[ie-1],R)),se},Le=r&&r.envelope||null,$=Le&&Le.verdict||null,P=e&&e.slip||null,H=String($&&$.headline||e&&e.brief&&e.brief.headline||e&&e.factHead&&e.factHead.headline||e&&e.brief&&e.brief.lead||(P&&P.no?`第 ${P.no} 签「${P.title||""}」${P.level?"（"+P.level+"）":""}`:"")).trim(),ke=String(e&&e.brief&&e.brief.lead||$&&$.condition||e&&e.factHead&&e.factHead.note||"").trim(),ve=x=>String(x).replace(/[^\u4e00-\u9fa5A-Za-z0-9]/g,""),C=ve(H),G=x=>{const R=ve(x);return R.length>=6&&C.length>=6&&(C.includes(R)||R.includes(C))},J=ke&&G(ke)||m==="tarot"&&e&&Array.isArray(e.cards)?"":ke;v.fillStyle=q,v.font=S(26,!0);let y=54;v.fillText(`${w} · 盘面`,k,y);const Q=[],we=e&&e.solarTime||null,F=x=>String(x).padStart(2,"0"),fe=e&&e.input||{},Fe=e&&e.meta||{},aa=x=>x&&x.year?`${x.year}-${F(x.month)}-${F(x.day)}`:"",oa=x=>x&&x.year?`${aa(x)}${x.hour===void 0?"":" "+F(x.hour)+":"+F(x.minute||0)}`:"",Ke=fe.datetime?String(fe.datetime).replace("T"," "):typeof fe.solar=="string"?`${fe.solar}${fe.hour===void 0?"":" "+F(fe.hour)+":"+F(fe.minute||0)}`:oa(fe.civil||(fe.solar&&typeof fe.solar=="object"?fe.solar:null))||oa(fe),He=we&&we.civilText||Ke||p.time||Fe.datetime||Fe.date||Fe.solarDate||Fe.startDate||Fe.birth||e&&e.castAt;He&&Q.push(String(He).replace("T"," ")),we&&we.trueSolarText&&we.civilText&&we.trueSolarText!==we.civilText&&Q.push(`真太阳 ${String(we.trueSolarText).slice(11)}`),(we&&/减 1 小时/.test(String(we.note||""))||fe.dst&&fe.dst.applied)&&Q.push("夏令时已校正"),fe.gender&&Q.push(fe.gender==="male"?"男":"女"),fe.address&&Q.push(String(fe.address)),Q.length?(v.fillStyle=ne,v.font=S(13),v.fillText(V(Q.join("　"),z,1)[0],k,y+24),y+=62):y+=34;const Ve=x=>{v.fillStyle=T,v.font=S(16,!0),v.fillText(x,k,y),y+=26};if(H){v.fillStyle=T,v.font=S(15,!0),v.fillText("结论",k,y),y+=26,v.fillStyle=q,v.font=S(22,!0);const x=V(H,z,3);if(x.forEach((R,ie)=>v.fillText(R,k,y+ie*32)),y+=x.length*32,J){v.font=S(14);const R=V(J,z,2);v.fillStyle=ne,v.font=S(14),R.forEach((ie,ae)=>v.fillText(ie,k,y+4+ae*24)),y+=4+R.length*24}y+=20}const va=()=>{Ve("四柱");const x=["year","month","day","hour"],R=["年柱","月柱","日柱","时柱"],ie=z/4,ae=y+6;v.font=S(13),R.forEach((Pe,Ie)=>{v.fillStyle=U,v.fillText(Pe,k+Ie*ie+14,y-4)}),x.forEach((Pe,Ie)=>{const sa=e.pillars[Pe];if(!sa)return;const Je=k+Ie*ie;v.strokeStyle=ee,v.lineWidth=1,v.strokeRect(Je+2,ae,ie-8,150),v.fillStyle=q,v.font=S(30,!0),v.fillText(sa.stem,Je+16,ae+42),v.fillText(sa.branch,Je+16,ae+80),v.fillStyle=U,v.font=S(12.5),v.fillText(sa.stemTenGod||"",Je+68,ae+40),v.fillStyle=K,v.font=S(12.5),v.fillText("藏 "+(sa.hidden||[]).map(Re=>Re.stem).join("·"),Je+16,ae+108),v.fillStyle=U,v.font=S(11.5),v.fillText(sa.nayin||"",Je+16,ae+132)}),y=ae+150+22;const se=e&&e.wuxing||{},xe=["木","火","土","金","水"],$e=xe.map(Pe=>Number(se[Pe])||0),Ce=$e.reduce((Pe,Ie)=>Pe+Ie,0);if(Ce>0){Ve("五行占比");const Pe=Math.max.apply(null,$e)||1,Ie=$e.map(Je=>Math.round(Je/Ce*100)),sa=100-Ie.reduce((Je,Re)=>Je+Re,0);sa&&(Ie[$e.indexOf(Pe)]+=sa),xe.forEach((Je,Re)=>{const ma=$e[Re],Tn=Ie[Re],It=y+Re*24;v.fillStyle=K,v.font=S(13),v.fillText(Je,k,It+10),v.fillStyle=A,v.fillRect(k+24,It,600,11),ma>0&&(v.fillStyle=T,v.fillRect(k+24,It,Math.max(2,600*(ma/Pe)),11)),v.fillStyle=ne,v.font=S(12),v.fillText(`${Tn}%`,k+636,It+10)}),y+=xe.length*24+12}const _e=e.dayun&&e.dayun.list||[];if(_e.length){const Pe=e.dayun.startAge&&e.dayun.startAge.years||0;Ve(`大运 · 起运 ${Pe} 岁`);const Ie=_e.slice(0,8),sa=z/Ie.length;Ie.forEach((Je,Re)=>{const ma=k+Re*sa;v.fillStyle=q,v.font=S(16,!0),v.fillText(Je.ganzhi,ma,y+14),v.fillStyle=ne,v.font=S(11.5),v.fillText(`${Je.startAge} 岁`,ma,y+34)}),y+=64}},Xe=()=>{Ve("十二宫");const x=4,R=8,ie=(z-R*(x-1))/x,ae=100;e.palaces.forEach((xe,$e)=>{const Ce=k+$e%x*(ie+R),_e=y+Math.floor($e/x)*(ae+R);v.strokeStyle=ee,v.lineWidth=1,v.strokeRect(Ce,_e,ie,ae),v.fillStyle=q,v.font=S(13.5,!0),v.fillText(String(xe.palace||""),Ce+8,_e+18),v.fillStyle=U,v.font=S(11.5);const Pe=`${xe.branch||""}${xe.isBody?" · 身":""}`;v.fillText(Pe,Ce+ie-8-v.measureText(Pe).width,_e+18);const Ie=(xe.stars||[]).filter(Re=>Re.type==="主星"),sa=(xe.stars||[]).filter(Re=>Re.type!=="主星");v.fillStyle=K,v.font=S(12.5);const Je=Ie.length?Ie.map(Re=>`${Re.name}${Re.brightness?" "+Re.brightness:""}${Re.mutagen?"·"+Re.mutagen:""}`).join("　"):"（无主星）";ye(Je,ie-16).slice(0,2).forEach((Re,ma)=>v.fillText(Re,Ce+8,_e+38+ma*17)),sa.length&&(v.fillStyle=ne,v.font=S(11),v.fillText(V(sa.map(Re=>Re.name).join("·"),ie-16,1)[0],Ce+8,_e+76)),xe.daxian&&(v.fillStyle=U,v.font=S(10.5),v.fillText(`${xe.daxian.start}–${xe.daxian.end}`,Ce+8,_e+92))});const se=Math.ceil(e.palaces.length/x);y+=se*ae+(se-1)*R+34},Oa=m==="bazi"&&e&&e.pillars||m==="ziwei"&&e&&Array.isArray(e.palaces)&&e.palaces.length||m==="liuyao"&&e&&e.ben||m==="tarot"&&e&&Array.isArray(e.cards)&&e.cards.length,ya=(x,R=z)=>V(x,R,1)[0],st=()=>{const x=(e.cards||[]).filter(Boolean);x.length&&(Ve("牌阵"),x.forEach(R=>{v.fillStyle=q,v.font=S(15,!0),v.fillText(ya(`${R.position}　${R.name}`,z-120),k,y),v.fillStyle=T,v.font=S(13,!0),v.fillText(R.orientation||"",L-k-44,y),y+=21;const ie=[R.astro||R.role,(R.keywords||[]).join("、")].filter(Boolean).join("　");ie&&(v.fillStyle=U,v.font=S(11.5),v.fillText(ya(ie),k,y),y+=17),R.image&&(v.font=S(11),v.fillText(ya(`牌面：${R.image}`),k,y),y+=17),y+=8}),y+=6)},ca=()=>{const x=[e.ben,e.bian].filter(ae=>ae&&Array.isArray(ae.lines)&&ae.lines.length);if(!x.length)return;Ve("卦象");const R=Math.round((z-40)/2),ie=27;x.forEach((ae,se)=>{const xe=k+se*(R+40);v.fillStyle=T,v.font=S(14,!0),v.fillText(`${se?"变卦":"本卦"} ${ae.name||""}`,xe,y),v.fillStyle=U,v.font=S(11),v.fillText(`${ae.palace||""}${ae.palaceElement?"·"+ae.palaceElement:""}`,xe+118,y),ae.lines.slice().reverse().forEach(($e,Ce)=>{const _e=y+24+Ce*ie;v.fillStyle=$e.moving?q:K,$e.yinYang==="阴"?(v.fillRect(xe,_e,25,6),v.fillRect(xe+37,_e,25,6)):v.fillRect(xe,_e,62,6),$e.moving&&(v.strokeStyle=T,v.beginPath(),v.arc(xe+72,_e+3,4,0,6.29),v.stroke());const Pe=$e.position===ae.shi?"世":$e.position===ae.ying?"应":"";Pe&&(v.fillStyle=U,v.font=S(10.5),v.fillText(Pe,xe+84,_e+7)),v.fillStyle=K,v.font=S(11.5),v.fillText(ya(`${$e.ganzhi||""}${$e.element||""}　${$e.liuqin||""}${$e.liushen?"/"+$e.liushen:""}`,R-90),xe+100,_e+7)})}),y+=24+6*ie+14};m==="bazi"&&e&&e.pillars?va():m==="ziwei"&&e&&Array.isArray(e.palaces)&&e.palaces.length?Xe():m==="liuyao"&&e&&e.ben?ca():m==="tarot"&&e&&Array.isArray(e.cards)&&st();const We=l.map(x=>({label:String(x.label||""),text:String(x.text||"")})).filter(x=>x.text.trim()),ta=(We.length?[]:String(e&&e.summary||"").split(`
`).map(x=>x.trim().replace(/^【[^】]*】\s*/,"").replace(/^\d{4}-\d{2}-\d{2}\s*/,"")).filter(x=>x&&!/^(口径|※|⚠|注：|神煞依据|卷十依据|比较口径|起法)/.test(x))).filter(x=>!G(x));if(We.length)Ve("摘要"),We.slice(0,5).forEach(x=>{v.fillStyle=U,v.font=S(13.5,!0),v.fillText(x.label,k,y),v.fillStyle=K,v.font=S(15);const R=V(x.text,z-78,3);R.forEach((ie,ae)=>v.fillText(ie,k+78,y+ae*Z)),y+=R.length*Z+10}),We.length>5&&(v.fillStyle=U,v.font=S(12),v.fillText(`另有 ${We.length-5} 条摘要，见 PDF`,k,y+4),y+=22),y+=8;else if(ta.length){Ve("盘面要点");const x=18,R=[];let ie=0;const ae=m==="liuyao"&&e&&e.ben?ta.filter(xe=>!/^(上爻|五爻|四爻|三爻|二爻|初爻)/.test(xe)&&!/^(本卦|变卦)/.test(xe)&&!/宫·[金木水火土]）$/.test(xe)):m==="tarot"&&e&&Array.isArray(e.cards)?ta.filter(xe=>!/^(过去|现在|未来)[：、（]/.test(xe)&&!/^牌面：/.test(xe)&&!/^你问的是/.test(xe)&&!/抽牌于/.test(xe)&&!(e.question&&ve(xe)===ve(e.question))):ta;for(const xe of ae){if(ie>=x)break;v.font=S(14.5);const $e=V(xe,z,Math.min(2,x-ie));R.push($e),ie+=$e.length}if(ie>=x&&ae.length>R.length){const xe=R[R.length-1];xe[xe.length-1]=Ae(xe[xe.length-1],z)}v.fillStyle=K,v.font=S(14.5);let se=y+10;R.forEach(xe=>{xe.forEach($e=>{v.fillText($e,k,se),se+=22}),se+=6}),y=se+6}const wa=Oa?null:c[0]||null;if(wa){const x=wa.rows.slice(0,8);v.fillStyle=T,v.font=S(16,!0),v.fillText(wa.title,k,y),y+=24,v.fillStyle=U,v.font=S(13),v.fillText(V(wa.columns.join(" · "),z,1)[0],k,y),y+=10,v.strokeStyle=ee,v.beginPath(),v.moveTo(k,y),v.lineTo(L-k,y),v.stroke(),y+=22,v.fillStyle=K,v.font=S(14),x.forEach(R=>{v.fillText(V(R.filter(Boolean).join(" · "),z,1)[0],k,y),y+=32}),wa.rows.length>x.length&&(v.fillStyle=U,v.font=S(12),v.fillText(`另有 ${wa.rows.length-x.length} 行也在这张表里，见 PDF`,k,y-14),y+=12)}const h=Math.min(Math.round(y+78),_.height),E=document.createElement("canvas");E.width=L,E.height=h;const he=E.getContext?E.getContext("2d"):null;return he?(he.fillStyle="rgb(255,255,255)",he.fillRect(0,0,L,h),he.drawImage&&he.drawImage(_,0,0,L,h,0,0,L,h),he.fillStyle=T,he.fillRect(0,0,L,8),he.strokeStyle=ee,he.lineWidth=1,he.beginPath(),he.moveTo(k,h-56),he.lineTo(L-k,h-56),he.stroke(),he.fillStyle=U,he.font=S(12),he.fillText("内容用于传统文化学习与自我探索，不构成医疗、投资、法律或人事决策依据。",k,h-34),he.fillText("dsh-metaphysics · 本机计算，未上传任何数据 · 完整解读见 PDF",k,h-16),E.toDataURL?E.toDataURL("image/png"):""):""}catch(p){return s.summaryCardPNG.lastError=p&&p.message||String(p),typeof console<"u"&&console.warn&&console.warn("[metaphysics] 盘面图生成失败："+s.summaryCardPNG.lastError),""}};const Ft=e=>{const n=/^data:([^;,]*)(;base64)?,([\s\S]*)$/i.exec(String(e||""));if(!n)return null;const t=n[1]||"application/octet-stream";try{const p=n[2]?atob(n[3]):decodeURIComponent(n[3]),r=new Uint8Array(p.length);for(let l=0;l<p.length;l+=1)r[l]=p.charCodeAt(l)&255;return new Blob([r],{type:t})}catch{return null}};s.longImagePNG=async function(e,n){s.longImagePNG.lastError="";const t=p=>(s.longImagePNG.lastError=p&&p.message||String(p||"未知错误"),"");try{if(!e||!e.cloneNode)return t("没有可导出的结果节点");const p=n||{},r=e.getBoundingClientRect?Math.ceil(e.getBoundingClientRect().width):0,l=Math.max(360,Math.min(1400,p.width||r||900)),c=e.cloneNode(!0);c.querySelectorAll(".mp-bar,.mp-askbox,.mp-bridge,.mp-nudge,.exp,.nudge,.no-print,.mp-foldbar,.mp-crash").forEach(T=>T.remove());const m=(()=>{const T=getComputedStyle(document.body).backgroundColor;return T&&T!=="transparent"&&T!=="rgba(0, 0, 0, 0)"?T:getComputedStyle(document.documentElement).getPropertyValue("--bg").trim()||"Canvas"})(),u=document.createElement("div");u.className=document.body.className,u.style.cssText=`position:fixed;left:-100000px;top:0;width:${l}px;background:${m};pointer-events:none;z-index:-1;`,u.appendChild(c),document.body.appendChild(u);const f=Math.max(80,Math.ceil(u.scrollHeight)+2);if(f>32e3)return u.remove(),t(`结果展开后约 ${f}px，超过单张图片上限；先收起几段再导出，或改用「存 PDF」`);const w=c.outerHTML.replace(/<(area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)([^>]*)>/gi,(T,ne,U)=>`<${ne}${U.replace(/\s*\/$/,"")}/>`);u.remove();const L=[...document.querySelectorAll("style")].map(T=>T.textContent||"").join(`
`)+`
*{animation:none!important;transition:none!important;scroll-behavior:auto!important}`;let k="";const z=getComputedStyle(document.documentElement);for(const T of z)T&&T.startsWith("--")&&(k+=`${T}:${z.getPropertyValue(T)};`);const Z=a(`${document.documentElement.className||""} ${document.body.className||""}`.trim()),q=`<svg xmlns="http://www.w3.org/2000/svg" width="${l}" height="${f}"><style>${L}</style><foreignObject width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml" class="${Z}" style="width:${l}px;background:${m};${k}">${w}</div></foreignObject></svg>`;return await new Promise((T,ne)=>{const U=new Image;U.onload=()=>{try{const ee=Math.max(1,Math.min(p.scale||2,32e3/f,8e3/l)),A=document.createElement("canvas");A.width=Math.round(l*ee),A.height=Math.round(f*ee);const S=A.getContext("2d");S.fillStyle=m,S.fillRect(0,0,A.width,A.height),S.drawImage(U,0,0,A.width,A.height);const v=A.width*A.height>8e6?A.toDataURL("image/jpeg",.92):A.toDataURL("image/png");!v||v==="data:,"||v.length<100?ne(new Error(`结果太长（约 ${f}px），超出单张图片上限；可改用「存 PDF」`)):T(v)}catch(ee){ne(ee)}},U.onerror=()=>ne(new Error("结果图渲染失败（SVG 未载入）")),U.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(q)})}catch(p){return t(p)}},s.saveDataURL=async function(e,n){const t={ok:!1,how:"",reason:""};if(!e)return t.reason="没有可保存的内容",t;const p=n||"download.png";let r=Ft(e);if(!r)try{r=await(await fetch(e)).blob()}catch{r=null}let l="";try{r&&typeof URL.createObjectURL=="function"&&(l=URL.createObjectURL(r))}catch{l=""}const c=l||e,m=r&&r.type||"image/png",u=typeof window<"u"&&window.dshDesktop&&window.dshDesktop.fileActions||null;if(u&&typeof u.save=="function")try{const w=await u.save({url:c,name:p,mediaType:m,mode:"saveAs"});if(w&&w.status==="saved")return t.ok=!0,t.how="desktop",t.path=w.path||"",t;if(w&&w.status==="cancelled")return t.how="cancel",t.reason="已取消",t;if(w&&w.status==="requested")return t.ok=!0,t.how="download",t.reason="已交给浏览器下载",t;t.reason=w&&(w.reason||w.message)||"桌面宿主未完成保存"}catch(w){t.reason=w&&w.message||String(w)}if(!(!!u||typeof navigator<"u"&&/Electron/i.test(navigator.userAgent||""))&&r&&typeof window<"u"&&typeof window.showSaveFilePicker=="function")try{const w=(p.split(".").pop()||"png").toLowerCase(),k=await(await window.showSaveFilePicker({suggestedName:p,types:[{description:w.toUpperCase()+" 文件",accept:{[m]:["."+w]}}]})).createWritable();return await k.write(r),await k.close(),t.ok=!0,t.how="picker",t}catch(w){if(w&&w.name==="AbortError")return t.reason="已取消",t.how="cancel",t;t.reason=w&&w.message||String(w),w&&w.name==="SecurityError"&&(t.reason="宿主不允许另存为")}try{const w=document.createElement("a");return w.href=c,w.download=p,w.rel="noopener",document.body.appendChild(w),w.click(),w.remove(),l&&setTimeout(()=>{try{URL.revokeObjectURL(l)}catch{}},3e4),t.ok=!0,t.how="download",t}catch(w){t.reason="浏览器下载不可用："+(w&&w.message||String(w))}try{const w=window.open("","_blank");if(w&&w.document){w.document.title=p;const L=w.document.createElement("p");L.textContent="右键图片 →「图片另存为」即可保存："+p,L.style.cssText="font:14px/1.7 system-ui,sans-serif;margin:12px";const k=w.document.createElement("img");return k.src=e,k.alt=p,k.style.cssText="max-width:100%;display:block;margin:0 12px 12px",w.document.body.style.margin="0",w.document.body.appendChild(L),w.document.body.appendChild(k),t.how="window",t.reason=t.reason||"宿主未提供下载通道",t}}catch{}if(l)try{URL.revokeObjectURL(l)}catch{}return t.reason=t.reason||"宿主拦住了一切保存方式，可以改用「存 PDF」",t},s.compareHTML=function(e){return s._cmpBase=e||null,!e||e.system!=="bazi"?"":`<section class="mp-cmp" aria-label="双盘对比">
    <div class="mp-cmp-hd"><b>双盘对比</b><span>填另一人的生辰，并排看两个八字的差异与互补</span><i>机械口径 · 不下合婚断语</i></div>
    <div class="mp-cmp-form">
      <label>对方生辰 <input type="text" inputmode="numeric" data-cmp-date placeholder="1995-01-01" maxlength="10" autocomplete="off" aria-label="对方出生日期"></label>
      <label>时刻 <input type="text" inputmode="numeric" data-cmp-time placeholder="09:30" maxlength="5" autocomplete="off" aria-label="对方出生时刻"></label>
      <label>性别 <select data-cmp-gender aria-label="对方性别"><option value="male">男</option><option value="female">女</option></select></label>
      <button type="button" class="mp-cmp-go" data-cmp-go>对比</button>
      <span class="mp-cmp-msg" role="status" aria-live="polite"></span>
    </div>
    <div class="mp-cmp-out" data-cmp-out></div>
  </section>`};const Mn={木:"wood",火:"fire",土:"earth",金:"metal",水:"water"},Pa=["木","火","土","金","水"],Ya={木:"火",火:"土",土:"金",金:"水",水:"木"},Sa={木:"土",土:"水",水:"火",火:"金",金:"木"};function Nn(e,n){return!e||!n?"":e===n?"同属"+e:Ya[e]===n?`${e}生${n}`:Ya[n]===e?`${n}生${e}`:Sa[e]===n?`${e}克${n}`:Sa[n]===e?`${n}克${e}`:""}s.compareBodyHTML=function(e,n){if(!e||!n||!e.pillars||!n.pillars)return"";const t=Mn,p=x=>["year","month","day","hour"].map(R=>x.pillars[R]?`${x.pillars[R].stem}${x.pillars[R].branch}`:"—").join("　"),r=x=>x.frame&&x.frame.yongshen||{},l=(x,R,ie,ae)=>{const se=x.dayMaster||{},xe=r(x),$e=xe.favor||[],Ce=xe.avoid||[],_e=(Array.isArray(xe.neutral)?xe.neutral:[]).map(Ie=>typeof Ie=="string"?Ie:Ie&&Ie.element||"").filter(Boolean),Pe=x.input&&x.input.gender==="male"?"乾造":"坤造";return`<div class="cmp-p ${ie}">
      <div class="cmp-p-h"><span class="cmp-badge">${R}</span><b>${a(ae)}</b><em>${a(Pe)}</em></div>
      <div class="cmp-pz">${a(p(x))}</div>
      <div class="cmp-pm"><b class="wx-${t[se.element]||"earth"}">${a((se.stem||"")+(se.element||""))}</b><span>日主</span><i>${a(x.strength&&x.strength.level||"")}</i></div>
      <div class="cmp-ys">
        ${$e.length?`<span class="fav">喜 ${a($e.join(" "))}</span>`:""}
        ${Ce.length?`<span class="avo">忌 ${a(Ce.join(" "))}</span>`:""}
        ${_e.length?`<span class="neu">中 ${a(_e.join(" "))}</span>`:""}
      </div>
    </div>`},c=Pa.map(x=>Number(e.wuxing[x])||0),m=Pa.map(x=>Number(n.wuxing[x])||0),u=c.reduce((x,R)=>x+R,0)||1,f=m.reduce((x,R)=>x+R,0)||1,w=c.map(x=>x/u),L=m.map(x=>x/f),k=Math.max(...w,...L)||1,z=Pa.map((x,R)=>`<div class="cmp-wx-row">
      <b class="wx-${t[x]}">${x}</b>
      <div class="cmp-wx-bars">
        <div class="cmp-wx-bar a"><i style="width:${(w[R]/k*100).toFixed(1)}%;background:var(--wx-${t[x]})"></i></div>
        <div class="cmp-wx-bar b"><i style="width:${(L[R]/k*100).toFixed(1)}%;background:var(--wx-${t[x]})"></i></div>
      </div>
      <span class="cmp-wx-num"><em class="a">${Math.round(w[R]*100)}%</em><em class="b">${Math.round(L[R]*100)}%</em></span>
    </div>`).join(""),Z=w.reduce((x,R,ie)=>x+R*L[ie],0),q=Math.sqrt(w.reduce((x,R)=>x+R*R,0))||1,K=Math.sqrt(L.reduce((x,R)=>x+R*R,0))||1,T=Math.round(Z/(q*K)*100),ne=T>=92?"结构非常接近":T>=78?"结构相近":T>=60?"各有侧重":"分布差异明显",U=e.dayMaster&&e.dayMaster.element||"",ee=n.dayMaster&&n.dayMaster.element||"",A=Nn(U,ee),S=x=>Pa[x.indexOf(Math.max(...x))],_=S(c),v=S(m),Y=r(e).favor||[],le=r(n).favor||[],ye=r(e).avoid||[],Ae=r(n).avoid||[],V=Y.filter(x=>x===v),Le=le.filter(x=>x===_),$=ye.filter(x=>x===v),P=Ae.filter(x=>x===_),H=[];if(H.push(`<div class="cmp-note"><b>日主</b><span>甲 ${a(U)} · 乙 ${a(ee)}${A?`，${a(A)}`:""}；${e.strength&&n.strength?`强弱为 甲${a(e.strength.level)} / 乙${a(n.strength.level)}`:""}</span></div>`),H.push(`<div class="cmp-note"><b>五行</b><span>分布相似度 ${T}%（${ne}）；最旺的一行 甲为${a(_)}、乙为${a(v)}</span></div>`),V.length||Le.length){const x=[];V.length&&x.push(`甲喜${a(V.join(" "))}，恰是乙最旺的一行`),Le.length&&x.push(`乙喜${a(Le.join(" "))}，恰是甲最旺的一行`),H.push(`<div class="cmp-note g"><b>互补</b><span>${x.join("；")}</span></div>`)}if($.length||P.length){const x=[];$.length&&x.push(`甲忌${a($.join(" "))}，而乙这一行最旺`),P.length&&x.push(`乙忌${a(P.join(" "))}，而甲这一行最旺`),H.push(`<div class="cmp-note r"><b>相冲</b><span>${x.join("；")}</span></div>`)}const ke={寅:"木",卯:"木",巳:"火",午:"火",申:"金",酉:"金",亥:"水",子:"水",辰:"土",戌:"土",丑:"土",未:"土"},ve=x=>{const R=String(x.strength&&x.strength.level||"");return R==="身强"||R==="偏强"?"strong":R==="身弱"||R==="偏弱"?"weak":"mid"},C=ve(e),G=ve(n),J=a(e.strength&&e.strength.level||"—"),y=a(n.strength&&n.strength.level||"—"),Q=x=>x.dayMaster&&x.dayMaster.yinYang||"",we=x=>`${a(x.dayMaster&&x.dayMaster.stem+x.dayMaster.element||"—")}<span class="pp-dim"> ${a(Q(x))}</span>`;let F="";U&&ee&&(U===ee?F="日主五行相同：思路与反应方式容易接近，也容易在同一处同时较劲。":Ya[U]===ee?F=`${U}生${ee}：甲的五行生乙，甲容易先付出、带一带乙；也留意别让一个人一直托着另一个人。`:Ya[ee]===U?F=`${ee}生${U}：乙的五行生甲，乙容易先付出、带一带甲；也留意别让一个人一直托着另一个人。`:Sa[U]===ee?F=`${U}克${ee}：甲在这段关系里更容易拿主意、定节奏；乙的感受记得多问一句。`:Sa[ee]===U&&(F=`${ee}克${U}：乙在这段关系里更容易拿主意、定节奏；甲的感受记得多问一句。`));let fe="";J===y?C==="strong"?fe=`两边都是${J}：主见都足，谁都不太服管；把分工和谁拍板先说好，比争对错省力。`:C==="weak"?fe=`两边都是${J}：容易先顾对方、把自己的需要往后放；谁先开口要什么很关键。`:fe=`两边都是${J}：起伏不大，遇事多能商量着来。`:C==="strong"&&G==="strong"?fe="两边都偏强：主见都足，谁都不太服管；把分工和谁拍板先说好，比争对错省力。":C==="weak"&&G==="weak"?fe="两边都偏弱：容易先顾对方、把自己的需要往后放；谁先开口要什么很关键。":C==="strong"&&G==="weak"||C==="weak"&&G==="strong"?fe="一强一弱：强的一方更常扛事、拍板，弱的一方更会顺着走；别让分工滑成一个人说了算。":C==="strong"||G==="strong"?fe="一边偏强、一边在中间：硬的先出面扛，软一点的那边替两个人踩刹车，配合起来稳。":C==="weak"||G==="weak"?fe="一边偏弱、一边在中间：弱的那头需要被顾及，中间那边多接一句就顺。":fe="两边都在中和区间：起伏不大，遇事多能商量着来。";const Fe=ke[e.pillars.month&&e.pillars.month.branch||""]||"",aa=ke[n.pillars.month&&n.pillars.month.branch||""]||"",oa=e.pillars.month&&e.pillars.month.branch||"",Ke=n.pillars.month&&n.pillars.month.branch||"",He=Fe&&aa&&oa&&Ke?Fe===aa?`同生${Fe}旺的季节：起手的气候一样，习惯与节奏容易接近。`:`甲生${Fe}旺之季、乙生${aa}旺之季：各自成势的季节不同，做事节奏与偏好天然不一样，多互相解释一句。`:"",Ma=(()=>{if(!_||!v)return"";if(_===v)return`两边最旺的都是${_}：这一行上容易同频，也容易一起过旺；两个人都缺的那一行要另外补。`;const x=Ya[_]===v?`甲旺的${_}正好生乙旺的${v}，甲的用力容易托到乙身上`:Ya[v]===_?`乙旺的${v}正好生甲旺的${_}，乙的用力容易托到甲身上`:Sa[_]===v?`甲旺的${_}克乙旺的${v}，两边的强项会互相顶，讲清边界更要紧`:Sa[v]===_?`乙旺的${v}克甲旺的${_}，两边的强项会互相顶，讲清边界更要紧`:"";return`甲最旺${_}、乙最旺${v}${x?`：${x}`:"：强项不在同一处，正好互相补位"}。`})(),Ve=Y.filter(x=>le.includes(x)),va=ye.filter(x=>Ae.includes(x)),Xe=x=>x.join("、"),Oa=Y.length||le.length?Ve.length?`两边喜用重叠在${Xe(Ve)}：有共同想补的方向，容易一起往一处使劲。`:`甲的喜用是${Xe(Y)||"—"}，乙的是${Xe(le)||"—"}，没有重叠：各自需要的东西不同，最好明说，别默认对方懂。`:"",ya=ye.length||Ae.length?va.length?`两边都忌${Xe(va)}：这${va.length>1?"几":"一"}行两边都容易过或添堵，少一起往这里加码。`:`甲忌${Xe(ye)||"—"}、乙忌${Xe(Ae)||"—"}，没有重叠：各自要避开的不是同一处，按自己的来就好。`:"",st=e.frame&&e.frame.primary&&e.frame.primary.name||"",ca=n.frame&&n.frame.primary&&n.frame.primary.name||"",We=st.replace(/格$/,""),ta=ca.replace(/格$/,""),wa=We||ta?We&&ta?We===ta?`同属${We}格：做事路数接近，容易彼此看懂，也容易在同一处卡住。`:`甲${We}格、乙${ta}格：处理事情的路数不同，能补上对方不擅长的那一面。`:`一边有明确格局、一边以外格看（${We?`甲${We}格`:`乙${ta}格`}）：路数不必硬类比。`:"",h=T>=92?"两边结构几乎一样：舒服，但也要留神一起偏。":T>=78?"结构相近：多数时候容易同频，差异的那一两行就是互补的地方。":T>=60?"各有侧重：强项不在同一处，正好互相补位，但需要多解释一句。":"分布差异明显：在意和用力的地方差得远，互补空间大，磨合也要多点耐心。",he=`<div class="cmp-ij">
    <div class="cmp-ij-hd"><b>逐项对照解读</b><span>按两盘的实际取值逐项说，给的是可以拿来观察的方向，不是定论</span></div>
    <div class="cmp-ij-head"><span>项目</span><span>甲 · 本盘</span><span>乙 · 对比盘</span></div>
    ${[{k:"日主",a:we(e),b:we(n),say:F},{k:"身强弱",a:J,b:y,say:fe},{k:"月令",a:`${a(oa)}（${a(Fe)}旺）`,b:`${a(Ke)}（${a(aa)}旺）`,say:He},{k:"最旺五行",a:`<b class="wx-${t[_]||""}">${a(_)}</b>`,b:`<b class="wx-${t[v]||""}">${a(v)}</b>`,say:Ma,key:"top"},{k:"喜用",a:a(Xe(Y)||"—"),b:a(Xe(le)||"—"),say:Oa,tone:"g"},{k:"所忌",a:a(Xe(ye)||"—"),b:a(Xe(Ae)||"—"),say:ya,tone:"r"},{k:"格局",a:a(st||"以外格看"),b:a(ca||"以外格看"),say:wa},{k:"五行结构",a:"—",b:"—",say:`分布相似度 ${T}%，${h}`,skipCols:!0,tone:T>=78?"g":""}].filter(x=>x.say||x.k).map(x=>`<div class="cmp-ij-row"><span class="cmp-ij-k">${a(x.k)}</span>${x.skipCols?'<span class="cmp-ij-v a" data-tag="甲">—</span><span class="cmp-ij-v b" data-tag="乙">—</span>':`<span class="cmp-ij-v a" data-tag="甲">${x.a}</span><span class="cmp-ij-v b" data-tag="乙">${x.b}</span>`}${x.say?`<span class="cmp-ij-say${x.tone?" "+x.tone:""}">${a(x.say)}</span>`:""}</div>`).join("")}
  </div>`;return`<div class="cmp-grid">${l(e,"甲","a","本盘")}${l(n,"乙","b","对比盘")}</div>
    <div class="cmp-wx">
      <div class="cmp-wx-h"><b>五行分布对比</b><span><i></i>甲 <i class="b"></i>乙</span></div>
      ${z}
    </div>
    <div class="cmp-notes">${H.join("")}</div>
    ${he}
    <p class="cmp-foot">※ 以上只做两盘五行、喜忌与结构的机械对照，不是合婚结论；五行分量按本盘合计折算百分比，两根条按两人中的最大占比统一标尺。</p>`},typeof document<"u"&&typeof document.addEventListener=="function"&&!s._cmpBound&&(s._cmpBound=!0,document.addEventListener("click",e=>{const n=e.target&&e.target.closest?e.target.closest("[data-cmp-go]"):null;if(!n)return;const t=n.closest(".mp-cmp");if(!t)return;const p=t.querySelector(".mp-cmp-msg"),r=t.querySelector("[data-cmp-out]"),l=T=>{p&&(p.textContent=T||"")},c=s._cmpBase,m=typeof window<"u"&&window.Engine||null;if(!c||c.system!=="bazi"){l("当前结果不是八字，无法对比");return}if(!m||typeof m.compute!="function"){l("引擎尚未就绪，稍后再点一次");return}const u=t.querySelector("[data-cmp-date]"),f=t.querySelector("[data-cmp-time]"),w=t.querySelector("[data-cmp-gender]"),L=u?String(u.value||"").trim():"";let k="";const z=/^(\d{4})[-/.]?(\d{1,2})[-/.]?(\d{1,2})$/.exec(L);if(z){const T=Number(z[1]),ne=Number(z[2]),U=Number(z[3]),ee=new Date(Date.UTC(T,ne-1,U));T>=1900&&T<=2100&&ee.getUTCMonth()===ne-1&&ee.getUTCDate()===U&&(k=`${T}-${String(ne).padStart(2,"0")}-${String(U).padStart(2,"0")}`)}if(!k){l("对方出生日期按 1995-01-01 这样填");return}const Z=f&&/^\d{1,2}:\d{2}/.test(f.value)?f.value:"12:00",q=w&&w.value||"male";l("正在排第二张盘…");let K=null;try{K=m.compute({system:"bazi",datetime:`${k}T${Z}`,gender:q,trueSolar:!0,lateZi:!0})}catch{K=null}if(!K||!K.pillars){l("对方这张盘没排出来，检查日期是否有效");return}r&&(r.innerHTML=s.compareBodyHTML(c,K)),l(`已按 ${k} ${Z} 排出对比盘`)}));const An="https://registry.npmjs.org/dsh-metaphysics/latest";s.signatureHTML=function(e){const n=window&&window.__MP_VER?String(window.__MP_VER).trim():"",t=s.wxQrLive(e);return`<div class="mp-sig">
        <span class="mp-sig-brand">烛微命盘${n?`<i>v${a(n)}</i>`:""}</span>
        <button type="button" class="mp-sig-btn" data-mp-qr="qq" aria-expanded="false">腾讯频道 pd48189034 · 看二维码</button>
        ${t?'<button type="button" class="mp-sig-btn" data-mp-qr="wx" aria-expanded="false">微信群 · 看二维码</button>':`<span class="mp-sig-note">微信群二维码已过期（${ue} 前有效），长期入口是腾讯频道</span>`}
        <button type="button" class="mp-sig-btn" data-mp-chk>检查更新</button>
        <span class="mp-sig-msg" role="status" aria-live="polite"></span>
        <div class="mp-sig-qr" data-qr-for="qq"><img src="${N}" alt="腾讯频道「烛微命盘」二维码，频道号 pd48189034" width="132" height="132" loading="lazy"><span>微信或 QQ 扫一扫，加入频道；也可以在腾讯频道里直接搜 pd48189034。</span></div>
        ${t?`<div class="mp-sig-qr" data-qr-for="wx"><img src="${pe}" alt="微信群「dsh-metaphysics」群二维码，${ue} 前有效" width="240" height="240" loading="lazy"><span>微信扫一扫进群；群码 7 天有效，过期后走腾讯频道。</span></div>`:""}
      </div>`},s.wxQrLive=function(e){let n;if(typeof e=="string"&&/^\d{4}-\d{2}-\d{2}/.test(e))n=e.slice(0,10);else{const t=e instanceof Date?e:new Date(e===void 0?Date.now():e);if(isNaN(t.getTime()))return!0;n=`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`}return n<=ue};const Yn=(e,n)=>{const t=String(e).split(".").map(r=>parseInt(r,10)||0),p=String(n).split(".").map(r=>parseInt(r,10)||0);for(let r=0;r<Math.max(t.length,p.length);r+=1){const l=(t[r]||0)-(p[r]||0);if(l)return l>0?1:-1}return 0};s.checkUpdate=function(e,n){const t=window&&window.__MP_VER?String(window.__MP_VER).trim():"",p=f=>{e&&(e.textContent=f||"")},r=window&&typeof window.fetch=="function"?window.fetch:typeof fetch=="function"?fetch:null;if(!r)return p("");n&&(n.disabled=!0),p("正在查…");let l=null;try{l=new AbortController}catch{l=null}const c=setTimeout(()=>{try{l&&l.abort()}catch{}},8e3),m=f=>{clearTimeout(c),n&&(n.disabled=!1),p(f)};let u;try{u=r(An,l?{cache:"no-store",signal:l.signal}:{cache:"no-store"})}catch{return m("")}u.then(f=>f&&f.ok?f.json():null).then(f=>{const w=f&&f.version?String(f.version):"";return w?t?Yn(w,t)>0?m(`v${w} 可用，重装插件后生效`):m(`已是最新（v${t}）`):m(`最新 v${w}`):m("")}).catch(()=>m(""))},typeof document<"u"&&document&&typeof document.addEventListener=="function"&&!window.__MP_SIG_BOUND&&(window.__MP_SIG_BOUND=!0,document.addEventListener("click",e=>{const n=e.target&&e.target.closest?e.target.closest("[data-mp-qr]"):null;if(n){const p=n.parentElement&&n.parentElement.querySelector(`.mp-sig-qr[data-qr-for="${n.getAttribute("data-mp-qr")}"]`);if(p){const r=!p.classList.contains("on");typeof p.classList.toggle=="function"&&p.classList.toggle("on",r),n.setAttribute("aria-expanded",r?"true":"false")}return}const t=e.target&&e.target.closest?e.target.closest("[data-mp-chk]"):null;if(t){const p=t.parentElement&&t.parentElement.querySelector(".mp-sig-msg");s.checkUpdate(p,t)}}))})(),(function(){const o="mp.view",s=["perf","revision","handle","shadow","trace","caliber"],N=["head","chart","compare","shortId","castAt","solar","body","fullread","interpret","followup","extra","sign"],pe={chart:["bazi","ziwei","hepan","trend","fengshui","name"],ask:["liuyao","meihua","daliuren","qimen","tarot","xiaoliuren"],judge:["wuyunliuqi","taiyi","zeri"],quiz:["mbti","constitution"],lookup:["almanac","chenggu","qian","guanyin","star","convert"]},ue={quiz:["followup"],lookup:["followup"]};function re(ze){const oe=String(ze||""),O=Object.keys(pe);for(let te=0;te<O.length;te++)if(pe[O[te]].indexOf(oe)>=0)return O[te];return"chart"}const ge=()=>{try{return window.localStorage||null}catch{return null}},de=ze=>String(ze??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function Ne(){try{const ze=window.location||{},oe=/(?:^|[?&#])dev=([^&]*)/.exec(String((ze.search||"")+(ze.hash||"")));if(oe)return oe[1]!=="0"&&oe[1]!=="false";const O=ge();return!!(O&&O.getItem(o)==="dev")}catch{return!1}}function Te(ze){const oe=ge();if(oe)try{oe.setItem(o,ze?"dev":"user")}catch{}return!!ze}function Ze(ze){if(!ze||ze.__mpDevBound)return;ze.__mpDevBound=!0;let oe=0,O=0;ze.addEventListener("click",()=>{const te=Date.now();if(oe=te-O>1200?1:oe+1,O=te,oe<5)return;oe=0;const me=Te(!Ne());ze.title=me?"已切到开发者视图（再点五下切回）":"",typeof window.__MPRepaint=="function"&&window.__MPRepaint()})}function De(ze,oe){const O=ze||{},te=oe||{},me=typeof te.mode=="string"?te.mode==="dev":Ne(),qe=ue[re(te.system)]||[],Se=N.filter(ha=>qe.indexOf(ha)<0);me&&Se.push(...s),Se.push("exportBar");const Ye=Se.map(ha=>O[ha]).filter(Boolean).join("");return window.__PP&&typeof window.__PP.softenHTML=="function"?window.__PP.softenHTML(Ye):Ye}function Be(ze){const oe=typeof ze=="string"?ze.replace(/^LY-/,""):"";return oe?'<p class="mp-shortid" title="同一组参数、同一版本算出来是同一个编号；回看或反馈时报它就行">盘号 '+de(oe)+"</p>":""}window.__MPCompose={DEV_SECTIONS:s,USER_SEGS:N,TIER:pe,TIER_SKIP:ue,tierOf:re,devOn:Ne,setDev:Te,bindDevSwitch:Ze,composeResult:De,shortIdHTML:Be,esc:de}})();try{typeof ra=="function"&&typeof ra.async=="function"&&(window.__mpReq=ra)}catch{}function dr(o,s){return window.__MPCompose&&window.__MPCompose.composeResult?window.__MPCompose.composeResult(o,{system:s}):Object.keys(o).map(N=>o[N]).filter(Boolean).join("")}const tn=new Set;function cr(){return!!(window.__MPCompose&&window.__MPCompose.devOn&&window.__MPCompose.devOn())}const ui="dsh-metaphysics/history-v1";function mr(){try{const o=window.localStorage&&window.localStorage.getItem(ui),s=o?JSON.parse(o):[];return Array.isArray(s)?s.filter(N=>N&&typeof N=="object"&&typeof N.kind=="string").slice(0,20):[]}catch{return[]}}function fi(o){try{window.localStorage&&window.localStorage.setItem(ui,JSON.stringify(o.slice(0,20)))}catch{}}const gr=window.__PP&&typeof window.__PP.sameEntry=="function"?window.__PP.sameEntry:()=>!1;function ur(o,s){if(o==="bazi"){const pe=["year","month","day","hour"].map(ue=>s.pillars&&s.pillars[ue]).filter(Boolean).map(ue=>ue.ganzhi).join(" ");return s.hourUnknown||s.pillars&&!s.pillars.hour?`${pe}（时柱暂缺）`:pe}return o==="ziwei"?`${s.soul?s.soul.branch:""}宫 ${s.bureau?s.bureau.name:""} ${s.lunar?s.lunar.year+"年":""}`.trim():o==="liuyao"?s.ben&&s.ben.name?s.ben.name:"":o==="meihua"?s.ben&&s.ben.name?`${s.ben.name} 动${s.moving}`:"":o==="daliuren"?`${s.dayGanZhi||""} ${s.geJu?s.geJu.name:""}`:""}const I=window.__PP,qt=()=>typeof performance<"u"&&performance.now?performance.now():Date.now();let ga=0;const Ut=typeof window.__mpEnsureEngine=="function"?window.__mpEnsureEngine:async()=>window.Engine,fr=`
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
/* 四组各有一个强调色：朱（问）/ 黛（看）/ 金（查）/ 松绿（典）。只用来认卡片与图标，
   不参与断语吉凶。色值写成实值而不是引用宿主品牌色——宿主品牌色是同一个蓝，四组会同色。 */
.mp-groups{--gac-1:#a72c23;--gac-2:#3f5c8a;--gac-3:#8a5a00;--gac-4:#2f6b4f;display:grid;grid-template-columns:repeat(auto-fit,minmax(238px,1fr));gap:12px}
@media (prefers-color-scheme:dark){
  .mp-groups{--gac-1:#e2755f;--gac-2:#8fb3de;--gac-3:#d9a052;--gac-4:#67b98a}
}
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
.mp-tgroup:nth-child(1){--gac:var(--gac-1)}
.mp-tgroup:nth-child(2){--gac:var(--gac-2)}
.mp-tgroup:nth-child(3){--gac:var(--gac-3)}
.mp-tgroup:nth-child(4){--gac:var(--gac-4)}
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
.mp-tool.on:hover{background:var(--gac);border-color:transparent}
.mp-tool.on{border-color:transparent;background:var(--gac);box-shadow:0 8px 18px -12px var(--gac)}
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
`,{useState:D,useEffect:za,useRef:xi}=Bt;function Co(o){return window.__PP.isoDateOk(o)}function xr(o){return window.__PP.normalizeDateText(o)}function br(o){return window.__PP.maskDateText(o)}function On(o){const s=o.value||"",[N,pe]=D(s),ue=xi(s);za(()=>{ue.current=s,pe(s)},[s]);const re=()=>{const ge=N.trim();if(!ge){pe(ue.current),o.onInvalid&&o.onInvalid("");return}const de=xr(ge);if(de){ue.current=de,pe(de),de!==s&&o.onChange(de);return}pe(ue.current),o.onInvalid&&o.onInvalid(ge)};return d("input",{className:"mp-input",type:"text",inputMode:"numeric",autoComplete:"off",placeholder:"年-月-日，如 1990-05-12",value:N,onChange:ge=>{pe(br(ge.target.value))},onBlur:re,onKeyDown:ge=>{ge.key==="Enter"&&(ge.preventDefault(),re())}})}const nn=4,Ka=12,rn=5,Va=27,Hn=45;let on=null;function sn(){if(on)return on;let o=null;try{o=W.compute({system:"mbti"})}catch{o=null}const s=o&&o.questions||[];return s.length?(on={total:o&&o.total||s.length,questions:s,scale:o&&o.scale||{}},on):{total:0,questions:[],scale:{}}}function hr(o){const{answers:s,page:N,onPick:pe,onPage:ue,onSubmit:re,onClear:ge}=o,de=sn(),Ne=Math.max(1,Math.ceil(de.total/nn)),Te=N*nn,Ze=de.questions.slice(Te,Te+nn),De=s.filter(O=>O!=null).length,Be=de.total?Math.round(De/de.total*100):0,ze=N>=Ne-1,oe=De>=Ka;return d("div",{className:"mp-quiz"},d("div",{className:"mp-quiz-top"},d("div",{className:"mp-quiz-bar","aria-hidden":"true"},d("i",{style:{width:Be+"%"}})),d("span",{className:"mp-quiz-count"},`第 ${N+1} / ${Ne} 页 · 已答 ${De} / ${de.total}`)),d("div",{className:"mp-quiz-list"},Ze.map((O,te)=>{const me=Te+te;return d("div",{key:O.id||me,className:"mp-quiz-q"},d("div",{className:"mp-quiz-qt"},d("b",null,String(me+1).padStart(2,"0")),d("span",null,O.text)),d("div",{className:"mp-quiz-opts",role:"radiogroup","aria-label":`第 ${me+1} 题`},[1,2,3,4,5].map(qe=>d("label",{key:qe,className:"mp-quiz-o"+(s[me]===qe?" on":"")},d("input",{type:"radio",name:`mpmbq${me}`,value:String(qe),checked:s[me]===qe,onChange:()=>pe(me,qe)}),d("b",null,String(qe)),d("span",null,de.scale[qe]||"")))))})),d("div",{className:"mp-quiz-nav"},d("button",{className:"mp-quiz-btn",disabled:N<=0,onClick:()=>ue(-1)},"上一页"),ze?null:d("button",{className:"mp-quiz-btn",onClick:()=>ue(1)},"下一页"),d("button",{className:"mp-quiz-btn primary",disabled:!oe,onClick:re},"看结果"),d("button",{className:"mp-quiz-btn",onClick:ge},"清空"),d("span",{className:"mp-quiz-hint"},oe?`已够 ${Ka} 题，可以看结果；答完 ${de.total} 题会更准。`:`答满 ${Ka} 题可先看结果（还差 ${Ka-De} 题）。`)))}function vr(o){const{paper:s,answers:N,page:pe,onPick:ue,onPage:re,onSubmit:ge,onClear:de}=o;if(!s||!Array.isArray(s.questions))return d("div",{className:"mp-quiz"},d("div",{className:"mp-quiz-hint"},"正在加载问卷题面…"));const Ne=s.questions.length,Te=Math.max(1,Math.ceil(Ne/rn)),Ze=pe*rn,De=s.questions.slice(Ze,Ze+rn),Be=N.filter(me=>me!=null).length,ze=Ne?Math.round(Be/Ne*100):0,oe=pe>=Te-1,O=Be>=Va,te=me=>{const qe=(s.scale||[]).filter(Se=>Se&&Se.v===me)[0];return qe?qe.label:String(me)};return d("div",{className:"mp-quiz"},d("div",{className:"mp-quiz-top"},d("div",{className:"mp-quiz-bar","aria-hidden":"true"},d("i",{style:{width:ze+"%"}})),d("span",{className:"mp-quiz-count"},`第 ${pe+1} / ${Te} 页 · 已答 ${Be} / ${Ne}`)),d("div",{className:"mp-quiz-list"},De.map((me,qe)=>{const Se=Ze+qe;return d("div",{key:me.no||Se,className:"mp-quiz-q"},d("div",{className:"mp-quiz-qt"},d("b",null,String(Se+1).padStart(2,"0")),d("span",null,me.text)),d("div",{className:"mp-quiz-opts",role:"radiogroup","aria-label":`第 ${Se+1} 题`},[1,2,3,4,5].map(Ye=>d("label",{key:Ye,className:"mp-quiz-o"+(N[Se]===Ye?" on":"")},d("input",{type:"radio",name:`mpcsq${Se}`,value:String(Ye),checked:N[Se]===Ye,onChange:()=>ue(Se,Ye)}),d("b",null,String(Ye)),d("span",null,te(Ye))))))})),d("div",{className:"mp-quiz-nav"},d("button",{className:"mp-quiz-btn",disabled:pe<=0,onClick:()=>re(-1)},"上一页"),oe?null:d("button",{className:"mp-quiz-btn",onClick:()=>re(1)},"下一页"),d("button",{className:"mp-quiz-btn primary",disabled:!O,onClick:ge},"看结果"),d("button",{className:"mp-quiz-btn",onClick:de},"清空"),d("span",{className:"mp-quiz-hint"},O?`已够 ${Va} 题，可以看结果；答完 ${Ne} 题会更准。`:`答满 ${Va} 题可先看结果（还差 ${Va-Be} 题）。`)))}class yr extends(Bt.Component||Object){constructor(s){super(s),this.state={err:null}}static getDerivedStateFromError(s){return{err:s}}componentDidCatch(s,N){console.error("[metaphysics] 面板渲染异常",s,N)}render(){if(!this.state.err)return this.props.children;const s=this.state.err,N=String(s&&s.stack||"").split(`
`).slice(0,14).join(`
`);return d("div",{className:"mp-wrap"},d("div",{className:"mp-panel"},d("div",{className:"mp-lbl"},"命理面板渲染出错——把下面这段发给我"),d("pre",{style:{whiteSpace:"pre-wrap",fontSize:12,lineHeight:1.5,maxHeight:320,overflow:"auto",margin:"8px 0"}},String(s&&s.message||s)+`

`+N),d("div",{className:"mp-lbl"},"环境：__PP "+typeof I+" · Engine "+typeof window.Engine+" · React "+typeof Bt+" · 版本 "+(typeof I=="object"&&I&&(window.__MP_VER||"?"))+(window.__MP_UNRELEASED?" · 未发版改动 "+window.__MP_UNRELEASED+" 项":""))))}}function wr(o){const s=o&&o.size?o.size:20,N=o&&o.active;return d("svg",{width:s,height:s,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.6,strokeLinecap:"round","aria-hidden":!0,style:{opacity:N?1:.72}},d("circle",{cx:12,cy:12,r:8.2}),d("path",{d:"M12 3.8a4.1 4.1 0 0 1 0 8.2 4.1 4.1 0 0 0 0 8.2"}),d("circle",{cx:12,cy:8,r:1.1,fill:"currentColor",stroke:"none"}),d("circle",{cx:12,cy:16,r:1.1,fill:"currentColor",stroke:"none"}))}const Aa=[{k:"ziwei",label:"紫微",timeLabel:"出生时刻",hint:"紫微斗数需要出生日期、时刻与性别；出生地只影响真太阳时修正。"},{k:"bazi",label:"八字",timeLabel:"出生时刻",hint:"四柱八字按节气与真太阳时定时柱，出生地越准，时柱越稳。"},{k:"liuyao",label:"六爻",timeLabel:"起卦时刻",hint:"六爻不需要出生时间：只用起卦当下的日辰定六神、月建定旺衰，卦由摇出。"},{k:"meihua",label:"梅花",timeLabel:"起卦时刻",hint:"梅花用起卦时刻的年月日时数成卦，也可直接给两个数字起卦；与出生时间无关。"},{k:"daliuren",label:"六壬",timeLabel:"起卦时刻",hint:"大六壬用起卦时刻的日干支、时支与月将起天地盘；同样与出生时间无关。"},{k:"qimen",label:"奇门",timeLabel:"起局时刻",hint:"奇门时家转盘：用起局时刻定节气、三元与局数；换局规则决定符头与节气如何对齐。"},{k:"hepan",label:"合盘",timeLabel:"你的出生时刻",hint:"合盘按「日主 + 夫妻宫 + 五行互补」看两个人的相处与互补，需要双方出生信息。"},{k:"tarot",label:"塔罗",timeLabel:"",hint:"塔罗不看时间，只记录抽牌时刻与你的提问。"},{k:"qian",label:"福签",timeLabel:"",hint:"每日福签按公历日期抽一支，同一天结果一致、不设重摇；签文为插件原创。"},{k:"guanyin",label:"灵签",timeLabel:"",hint:"观音灵签一百支，一事一签、可重摇；签诗按民间通行本录入，白话签意与建议为插件自撰。"},{k:"almanac",label:"黄历",timeLabel:"",hint:"黄历按公历日期查农历、干支、宜忌、时辰吉凶、二十八宿与吉神方位；只做本地计算。"},{k:"convert",label:"农历",timeLabel:"",hint:"公农历互转：公历生日可反查农历；只知道农历生日时，可转成公历再排盘。"},{k:"zeri",label:"择日",timeLabel:"",hint:"择日把区间内每天的建除宜忌与事项适配打分排序，并按属相排除冲煞日。"},{k:"xiaoliuren",label:"小六壬",timeLabel:"起课时刻",hint:"小六壬用农历月/日/时掐指，也可用三个随机数起课。"},{k:"star",label:"星座",timeLabel:"出生时刻（可选）",hint:"星座按真实太阳黄经取宫（与二十四节气同一套算法），不查日期表；换宫那天会标出两种可能。填了出生时刻才出月亮星座与月相，再填出生地才有上升星座。星级由日期哈希生成，是娱乐项。"},{k:"mbti",label:"人格",timeLabel:"",hint:"十六型人格是 24 道自我报告题的 MBTI 风格测算：4 题一页，按 1–5 打分，答满 12 题即可看结果；只作自我参照，不是官方量表。"},{k:"constitution",label:"体质",timeLabel:"",hint:"中医体质是九种体质各 5 题的自评问卷（共 45 题，1 没有 / 5 总是），按转化分判主次体质并给调养方向；不是医学诊断。"},{k:"wuyunliuqi",label:"运气",timeLabel:"",hint:"五运六气按大寒分年：中运、司天在泉、六步。"},{k:"taiyi",label:"太乙",timeLabel:"",hint:"太乙神数按积年推局：太乙落宫、八门、文昌、计神、始击、主客算与四将。"},{k:"trend",label:"人生K线",timeLabel:"出生时刻",hint:"人生 K 线按大运与流年十神给逐年运势分，画成走势图。"},{k:"fengshui",label:"风水",timeLabel:"",hint:"风水看八宅命卦、大游年四吉四凶与流年九宫飞星；也可按坐向看门主灶倾向，或按运与坐向排玄空下卦盘。"},{k:"name",label:"起名",timeLabel:"",hint:"起名按八字喜用匹配字库五行，可评估现有名字或生成候选名。"}];function _o(o){return String(o).padStart(2,"0")}const Rn=["almanac","convert","zeri","xiaoliuren","qian","star","trend","fengshui","name","constitution","wuyunliuqi","taiyi"],bi=[{sys:"liuyao",label:"六爻",tip:"摇一卦：只用起卦当下定六神旺衰，所问之事写下面（必填）"},{sys:"meihua",label:"梅花",tip:"梅花易数：按起卦时刻的年月日时成卦，也可改成两个数字起卦"},{sys:"daliuren",label:"六壬",tip:"大六壬：按起卦时刻的日干支、时支与月将起天地盘"},{sys:"qimen",label:"奇门",tip:"奇门遁甲：时家转盘，默认拆补取局，可换超神接气/置闰"},{sys:"tarot",label:"塔罗",tip:"塔罗：不看时间，点一下就抽牌；牌阵在下面选"},{sys:"xiaoliuren",label:"小六壬",tip:"小六壬：按起课时刻推算，也可切报数起课"}],hi="mp.cast.open",$r=Array.isArray(window.__MPGroups)?window.__MPGroups:[],vi="mp.recent.tabs",yi="mp.first.view",wi=3;function Gt(o){return window.__PP.storeGet(o)}function Zt(o,s){window.__PP.storeSet(o,s)}const $i="mp.verify.v1",kr=12;function pn(){const o=Gt($i);return o&&typeof o=="object"?o:{}}function ki(o){Zt($i,o)}const zi="mp.panel.result.v1",zr=6,jr=6,ji=5e5,qr=16e5;let ln=null,dn=null,cn=null;const Dn={computeHits:0,cacheHits:0};typeof window<"u"&&(window.__MPStats=Dn);function Sr(o){return window.__PP.hash36(o)}function qi(){const o=Gt(zi);return o&&typeof o=="object"&&!Array.isArray(o)?o:{}}function Mr(o){if(!o)return null;const s=qi()[o];return s&&s.result&&s.result.r&&new Date(s.at).getYear()===new Date().getYear()?s:null}function Nr(o,s){if(!(!o||!s))try{if(JSON.stringify(s).length>ji)return;const N=qi();N[o]=s;const pe=ge=>{try{return JSON.stringify(ge).length}catch{return ji}},ue=Object.keys(N).sort((ge,de)=>(N[ge].at||0)-(N[de].at||0));let re=ue.reduce((ge,de)=>ge+pe(N[de]),0);for(;ue.length&&(ue.length>jr||re>qr);){const ge=ue.shift();re-=pe(N[ge]),delete N[ge]}Zt(zi,N)}catch{}}function Ar(o){return window.__PP.dayLabel(o)}function mn(){return window.__PP.nowParts()}const Tr={ziwei:"birth",bazi:"birth",hepan:"birth",liuyao:"cast",meihua:"cast",daliuren:"cast",qimen:"cast",tarot:"none",almanac:"date",zeri:"date",star:"date",convert:"date",trend:"birth",fengshui:"birth",name:"birth",xiaoliuren:"cast",qian:"date",guanyin:"none",mbti:"none",constitution:"none",wuyunliuqi:"date",taiyi:"date"},Si={date:"1990-05-12",time:"14:30"},gn=o=>Tr[o]||"none",ba=window.__MPCore||{},Fa=ba.needAsk||(o=>!1),be={ref:null,seats:[],seatOk:{},chipOn:!0,seatDisposers:[],contribution:"",keys:"",injectType:"",spec:"",errs:[],regs:0,mounted:0},Ta={r:null,q:"",it:null,entry:null};let Xa="";function Mi(){const o=[];return o.push("inputActions "+(be.ref?"已拿到":"未拿到")),o.push("渲染 "+be.mounted+" 次"),o.push("注册 "+be.regs+" 次"),o.push("inject "+(be.injectType||"?")),o.push("槽位 "+(be.spec||"?")),be.contribution&&o.push("贡献 "+be.contribution),be.errs.length&&o.push("错误："+be.errs.join(" / ")),"桥自检："+o.join("；")}function Ni(o){if(be.errs.length>=3)return;const s=o&&o.message?String(o.message):String(o);be.errs.push(s.slice(0,90))}function Lr(o){if(!o)return null;const s=o.inputActions;if(s&&typeof s.setDraft=="function"&&typeof s.submit=="function")return s;const N=o.actions&&o.actions.input;return N&&typeof N.setDraft=="function"&&typeof N.submit=="function"?N:null}function Fn(o,s){const N=Lr(o);return za(()=>{if(be.seats.indexOf(s)<0&&be.seats.push(s),be.keys=o?Object.keys(o).join(","):"",N){be.ref=N;try{window.__MPComposer=N}catch{}}return()=>{be.ref===N&&(be.ref=null)}},[N,s]),N}function Cr(){const o=Ta.r;if(!o)return"";try{const s=W.askPrompt?W.askPrompt(o,{question:Ta.q,interpret:Ta.it}):null;return s&&s.text||String(o.summary||"")}catch{return String(o.summary||"")}}function _r(o){return be.mounted+=1,Fn(o,"input.right")?d("button",{type:"button",className:"mp-chip ok",title:Ta.r?"把上一张盘的摘要和问题发进对话窗":"先在侧栏「烛微命盘」里排一张盘",onClick:()=>{const N=Cr();N&&Ti(N)}},"命理·问"):d("span",{className:"mp-chip warn",title:"命理：已占住输入框槽位，但没拿到 inputActions；把这句话告诉作者"},"命理·未就绪")}function Ai(o){return be.mounted+=1,Fn(o,"composer.dock"),null}function Er(o){return be.mounted+=1,Fn(o,"input.right"),null}function Ti(o){let s=be.ref;if(!s)try{s=window.__MPComposer||null}catch{s=null}return!s||typeof s.setDraft!="function"||typeof s.submit!="function"?!1:(s.setDraft(o),s.submit(),!0)}function Pr(o){const s=o.kind==="ziwei"?I.ziweiHTML(o.r):o.kind==="bazi"?I.baziHTML(o.r,{chenggu:o.chenggu,marriage:o.marriage,life:o.life})+(o.trend?I.trendHTML(o.trend,{brief:!1}):""):o.kind==="meihua"?I.meihuaHTML(o.r):o.kind==="daliuren"?I.daliurenHTML(o.r):o.kind==="qimen"?I.qimenHTML(o.r)+I.qimenFactsHTML(o.r):o.kind==="hepan"?o.r.chart==="ziwei"?I.ziweiHepanHTML(o.r):I.hepanHTML(o.r):o.kind==="tarot"?I.tarotHTML(o.r):o.kind==="qian"?I.qianHTML(o.r):o.kind==="guanyin"?I.guanyinHTML(o.r):o.kind==="liuyao"?I.liuyaoHTML(o.r):o.kind==="almanac"?I.almanacHTML(o.r):o.kind==="zeri"?I.zeriHTML(o.r):o.kind==="trend"?I.trendHTML(o.r):o.kind==="name"?I.nameHTML(o.r):o.kind==="mbti"?I.mbtiHTML(o.r):o.kind==="constitution"?I.constitutionHTML(o.r):o.kind==="wuyunliuqi"?I.wuyunliuqiHTML(o.r):o.kind==="taiyi"?I.taiyiHTML(o.r):o.kind==="fengshui"?I.fengshuiHTML(o.r):o.kind==="xiaoliuren"?I.xiaoliurenHTML(o.r):o.kind==="star"?I.starHTML(o.r):o.kind==="convert"?I.convertHTML(o.r):I.quickHTML(o.r),N=s.startsWith('<section class="mp-br"')?s.indexOf("</section>"):-1,pe=N<0?s:s.slice(N+10),ue=N<0?"":s.slice(0,N+10);return pe+I.plainHTML(o.r)+ue}function Or(o){const s=!!o.open,N=d("button",{type:"button",className:"mp-castrow-h","aria-expanded":s?"true":"false","aria-controls":"mp-castlist",onClick:o.onToggle,title:"展开六个占卜体系的起卦入口：点一个就切过去，并用当前时刻起卦"},d("span",{className:"mp-castrow-t"},"起卦"),d("span",{className:"mp-castrow-l"},s?"六个占卜体系，点一下就起":bi.map(pe=>pe.label).join(" · ")),d("i",{className:"mp-castrow-i","aria-hidden":"true"},s?"▴":"▾"));return s?d("div",{key:"cast",className:"mp-castrow open"},N,d("div",{key:"list",id:"mp-castlist",className:"mp-castlist"},bi.map(pe=>d("button",{key:pe.sys,type:"button",className:"mp-castchip"+(o.tab===pe.sys?" on":""),"data-cast":pe.sys,"aria-pressed":o.tab===pe.sys?"true":"false",title:pe.tip,onClick:()=>o.onCast(pe.sys)},pe.label))),o.hasResult?d("div",{key:"ask",className:"mp-castask"},d("button",{type:"button",className:"mp-castgo",onClick:o.onAsk,title:o.flash==="sent"?"已送进对话窗，回复在对话里":o.flash==="copied"?"对话入口没开，提问已复制到剪贴板：粘进对话窗回车即可":o.flash==="manual"?"对话入口没开，也拿不到剪贴板：改用下面「复制文字结果」":"把这张盘和所问之事发进 DSH 对话窗（与下面的「问进对话」同一个通路）"},o.flash==="sent"?"已送进对话":o.flash==="copied"?"已复制，去粘一下":o.flash==="manual"?"请点下面的「复制文字结果」":o.flash==="failed"?"发送失败，看底部提示":"把这张盘问进对话")):null):d("div",{key:"cast",className:"mp-castrow"},N)}function Hr(){const o=!!be.seatLocked,[s,N]=D(()=>{if(o)return be.conversationSeats===!1?"off":be.chipOn===!1?"quiet":"on";const de=_i();return Ei(de)?Pi(de)?"on":"quiet":"off"}),pe=s!=="off",ue=s==="quiet";return d("label",{className:"mp-chk mp-seat",title:o?"由宿主 profile 配置指定，要改请改 profile":ue?"点一下关掉；现在是安静模式：座位在、输入条上不画按钮，重启生效":pe?"点一下改成安静模式（不画按钮），再点一下关掉；重启生效":"点一下打开：输入条旁多一个「命理·问」；重启生效"},d("input",{type:"checkbox",checked:pe,disabled:o,onChange:()=>{const de=s==="on"?"quiet":s==="quiet"?"off":"on";N(de);try{window.localStorage.setItem("metaphysics.conversationSeats",de)}catch{}}}),pe?ue?" 对话入口：开（不画按钮）":" 对话入口：开":" 对话入口：关")}function Rr(){const[o,s]=D("ziwei"),[N,pe]=D(!1),ue=xi(o);za(()=>{ue.current=o},[o]);const[re,ge]=D("1990-05-12"),[de,Ne]=D("14:30"),[Te,Ze]=D(!1),[De,Be]=D("female"),[ze,oe]=D(""),[O,te]=D("1992-08-15"),[me,qe]=D("10:00"),[Se,Ye]=D("female"),[ha,a]=D(""),[La,Wa]=D("bazi"),[Ca,Ja]=D(!1),[lt,un]=D("1990-01-01"),[St,Ia]=D("12:00"),[Ue,Ge]=D("male"),[dt,fn]=D(""),[Qa,xn]=D("chaibu"),[ct,Mt]=D(!0),[Yt,In]=D(()=>{try{return window.localStorage.getItem("dsh-metaphysics/nudge-off")==="1"}catch{return!1}}),[_a,mt]=D(!0),[gt,Bn]=D("same-day"),[Kt,Vt]=D(!1),[ja,bn]=D(""),[Xt,da]=D(""),[Nt,hn]=D("");za(()=>{if(!Nt)return;const i=setTimeout(()=>hn(""),2600);return()=>clearTimeout(i)},[Nt]);const[At,et]=D(null),[,Oi]=D(0);za(()=>{const i=g=>{if(!g.ctrlKey||!g.shiftKey||String(g.key||"").toLowerCase()!=="d")return;const j=window.__MPCompose;!j||!j.setDev||!j.devOn||(g.preventDefault(),j.setDev(!j.devOn()),Oi(M=>M+1))};return window.addEventListener("keydown",i),()=>window.removeEventListener("keydown",i)},[]);const[ut,ft]=D({}),[xt,Ba]=D(null),[bt,Tt]=D(null),[Lt,Wt]=D([{year:"2019",kind:"career"},{year:"2022",kind:"love"}]),[Ua,Ct]=D(null),[Jt,_t]=D("开业"),[Ga,Et]=D("30"),[at,vn]=D(""),[Za,yn]=D(""),[Ee,tt]=D("solar2lunar"),[ht,nt]=D(""),[Pt,wn]=D(!1),[ua,vt]=D("time"),[it,Ot]=D(""),[yt,$n]=D(""),[qa,rt]=D(""),[Ea,kn]=D(()=>new Array(sn().total).fill(null)),[Un,zn]=D(0),[wt,Gn]=D(null),[Ht,jn]=D(()=>new Array(Hn).fill(null)),[Zn,qn]=D(0),[$t,Qt]=D("60"),[pa,Rt]=D("natal"),[la,kt]=D("9"),[ot,Dt]=D("子"),[zt,Sn]=D("午"),[fa,en]=D("assess"),[Ft,Mn]=D("李"),[Pa,Ya]=D(""),[Sa,Nn]=D("6"),[An,Yn]=D(!1),[e,n]=D(""),[t,p]=D(null),[r,l]=D(!1),[c,m]=D(""),[u,f]=D(""),[w,L]=D(null);za(()=>{const i=document.querySelector(".mp-panel");if(!i)return;const g=!!t&&!r&&o!=="guanyin";i.classList.toggle("mp-locked",g),I&&I.lockParams&&I.lockParams(i,g)},[t,r,o]);const[k,z]=D(()=>mr()),[Z,q]=D(()=>Gt(yi)==="flat"?"flat":"group"),[K,T]=D(()=>{const i=Gt(vi);return Array.isArray(i)?i:[]}),[ne,U]=D({}),[ee,A]=D(null),[S,_]=D(()=>I.profilesLoad()),[v,Y]=D(null),[le,ye]=D(""),[Ae,V]=D(""),[Le,$]=D(""),[P,H]=D(!1),[ke,ve]=D("three"),[C,G]=D(""),[J,y]=D("general");function Q(){return ja.trim()||(t&&(Fa(t.kind)||t.kind==="guanyin")?String(C||"").trim():"")}za(()=>{t&&t.r&&(Ta.r=t.r,Ta.q=Q(),Ta.it=t.it||null);const i=t&&t.it;i&&i.error&&!tn.has(i.errorId||i.error)&&(tn.size>40&&tn.clear(),tn.add(i.errorId||i.error),console.warn("[metaphysics] 解读未生成 "+(i.errorId||""),i.error))},[t,ja,C]);const[we,F]=D(null),[fe,Fe]=D(Gt(hi)===!0),[aa,oa]=D(!1),[Ke,He]=D("time"),[Ma,Ve]=D(""),[va,Xe]=D(""),[Oa,ya]=D(""),[st,ca]=D(""),[We,ta]=D({birth:null,cast:null}),wa=Aa.find(i=>i.k===o)||Aa[0],h=o==="bazi"||o==="ziwei"||o==="hepan"||o==="trend"||o==="fengshui"||o==="name",E=gn(o),he=!(o==="meihua"&&Ke==="number"),x=h||o==="star",R=o!=="tarot"&&o!=="mbti"&&o!=="constitution"&&o!=="guanyin"&&he,ie=R&&(E!=="date"||o==="star"),ae=ie,se=async(i,g,j,M)=>{const b=i||o,ce=j||Ke,Me=b==="bazi"||b==="trend",na=M&&typeof M.hourUnknown=="boolean"?M.hourUnknown:Te,Oe=g||(Me&&na?{date:re,time:"12:00"}:{date:re,time:de}),Ha=M&&M.gender?M.gender:De,xa=M&&typeof M.address=="string"?M.address:ze,ka=M&&typeof M.trueSolar=="boolean"?M.trueSolar:ct,Qe=M&&typeof M.lateZi=="boolean"?M.lateZi:_a,Ra=M&&typeof M.lines=="string"?M.lines:e,Na=M&&typeof M.question=="string"?M.question:C,Qn=qt(),Qi=++ga,jt=()=>Qi!==ga;L(null),$("");try{let pt=0,er=null;H(!0);try{const X=b==="star"&&(xa.trim()||Oe&&Oe.time)?"astro":b;await Ut(X);const ia=window.__MP_LAST_LOAD;pt=ia&&typeof ia.ms=="number"?ia.ms:qt()-Qn,er=ia&&typeof ia.cached=="boolean"?ia.cached:null}catch(X){if(jt())return;V(X&&X.message?X.message:String(X)),p(null);return}finally{jt()||H(!1)}if(jt())return;const ei=`${Oe.date}T${Oe.time}`,B={system:b};if(B.shadow=b!=="mbti"&&b!=="constitution"&&b!=="guanyin",B.trace=b==="liuyao"||b==="bazi"||b==="ziwei"||b==="qimen"||b==="daliuren",b!=="tarot"&&b!=="guanyin"&&(B.datetime=b==="star"?Oe&&Oe.time?`${Oe.date}T${Oe.time}`:Oe.date:ei),b==="almanac"&&(B.monthGrid=!0),b==="star"&&xa.trim())try{const X=W.resolveAddress(xa.trim());X&&typeof X.lon=="number"&&(B.geo={lon:X.lon,lat:X.lat},B.address=xa.trim())}catch(X){console.error("[metaphysics] 星座地址解析失败，按无出生地处理",X)}if(b==="bazi"||b==="ziwei"||b==="hepan"||b==="trend"){if(B.gender=Ha,B.trueSolar=ka,xa.trim()){B.address=xa.trim();try{const X=await W.geocodeAddress(B.address,{online:An});X&&typeof X.lon=="number"&&(B.longitude=X.lon,B.geo=X)}catch(X){console.error("[metaphysics] 地址解析失败，退回内置表",X)}if(jt())return}(b==="bazi"||b==="ziwei")&&(B.cross=Kt),B.lateZi=Qe,Me&&na&&(B.hourUnknown=!0)}if(b==="liuyao"){const X=ba.parseLines(Ra);X.lines?B.lines=X.lines:X.warning&&$(X.warning)}if(b==="qimen"&&(B.juMethod=Qa,B.lateZiHourMode=gt,B.direction=J),b==="bazi"&&(B.verifyPast=6),b==="zeri"){B.startDate=Oe.date,B.task=Jt,B.days=Number(Ga)||30,at&&(B.shengXiao=at);const X=Za.split(/[,，、\s]+/).filter(Boolean);X.length&&(B.candidates=X)}if(b==="xiaoliuren")if(B.mode=ua,ua==="number"){const X=[it,yt,qa].map(ia=>String(ia??"").trim());if(X.some(ia=>ia===""||!Number.isFinite(Number(ia)))){V("报数起课要三个数，1 到 99 随口报就行，比如 7、13、29。"),p(null);return}B.num1=Number(X[0]),B.num2=Number(X[1]),B.num3=Number(X[2])}else{B.date=Oe.date;const X=Number(String(Oe.time).split(":")[0]);B.hour=Number.isFinite(X)?X:12}if(b==="mbti"){delete B.datetime;const X=Ea.slice();for(;X.length&&X[X.length-1]==null;)X.pop();X.length&&(B.answers=X)}if(b==="constitution"&&(delete B.datetime,B.answers=Ht.slice()),b==="trend"&&Me&&na&&(B.hourUnknown=!0),b==="trend"&&(B.toAge=Number($t)||60),b==="fengshui"&&(B.action=pa,pa==="natal"?B.gender=Ha:(B.sitting=ot,B.facing=zt,delete B.datetime,pa==="xuankong"&&(B.period=Number(la)||9))),b==="name"){if(B.action=fa,B.surname=Ft.trim(),!B.surname||fa==="assess"&&!Pa.trim()){V(fa==="assess"?"起名要先填姓和名，一个字也行。":"起名要先填姓。"),p(null);return}fa==="generate"?(B.gender=Ha,B.limit=Number(Sa)||6,B.trueSolar=ka,B.lateZi=Qe):(B.givenName=Pa.trim(),(!Oe.date||!Oe.time)&&delete B.datetime)}if(b==="convert")if(B.system="convert",Ee==="lunar2solar"){const X=/^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(ht).trim());if(!X){V("农历日期要按「年-月-日」填，例如 2026-9-17；闰月单独勾选。"),p(null);return}B.mode="lunar2solar",B.lunarYear=Number(X[1]),B.lunarMonth=Number(X[2]),B.lunarDay=Number(X[3]),B.isLeapMonth=Pt,delete B.datetime}else B.mode="solar2lunar";if(b==="tarot"&&(B.spread=ke),b==="guanyin"){const X=M&&M.draw;X?(X.seed!==void 0&&(B.seed=X.seed),X.except!==void 0&&(B.except=X.except),X.no!==void 0&&(B.no=X.no)):(B.seed=Date.now()+Math.random(),t&&t.kind==="guanyin"&&t.r&&t.r.slip&&(B.except=t.r.slip.no)),Na.trim()&&(B.question=Na.trim())}if(b==="hepan"&&(B.chart=La,B.partner={datetime:`${O}T${me}`,gender:Se,address:ha.trim()||void 0,trueSolar:ka},Ca&&(B.partner2={datetime:`${lt}T${St}`,gender:Ue,address:dt.trim()||void 0,trueSolar:ka})),Fa(b)){if(!Na.trim()){V("请先填写「所问之事」——一句话即可，例如：今年是否适合换工作？"),oa(!0),p(null);return}oa(!1),B.question=Na.trim(),b==="liuyao"&&(B.direction=J)}if(b==="meihua"&&(B.mode=ce,ce==="number")){if(Ma.trim()===""||va.trim()===""){V("数字起卦需要填两个数（第一个数定上卦、第二个数定下卦）。"),p(null);return}if(B.upper=Number(Ma),B.lower=Number(va),!Number.isFinite(B.upper)||!Number.isFinite(B.lower)){V("两个数都要是数字，例如 17 和 29。"),p(null);return}Oa!==""&&(B.changing=Number(Oa))}b==="trend"&&!B.asOf&&ba.todayStamp&&(B.asOf=ba.todayStamp());const ar=Sr(`${zr}|${JSON.stringify(B)}`),En=b==="guanyin"?null:Mr(ar);if(En&&En.result&&En.result.kind===b){if(jt())return;Dn.cacheHits++,p(En.result),l(!1),L({engineMs:pt,computeMs:0,cached:!0,totalMs:qt()-Qn,renderMs:null}),et(null),Tt(null),ft({}),Ct(null),V(""),ca("");return}const So=qt();Dn.computeHits++;const Da=W.compute(B),Mo=qt()-So;let ai=null;try{ai=I.shadowTrack?I.shadowTrack(Da):null}catch{ai=null}let ti=null;if(b==="bazi"&&!na){if(!W.buildChenggu){try{await Ut("chenggu")}catch{}if(jt())return}if(W.buildChenggu)try{ti=W.buildChenggu({year:Number(Oe.date.slice(0,4)),month:Number(Oe.date.slice(5,7)),day:Number(Oe.date.slice(8,10)),hour:Number(Oe.time.slice(0,2)),minute:Number(Oe.time.slice(3,5)),lateZi:Qe})}catch{ti=null}}let ni=null;if(b==="bazi"&&W.buildMarriage)try{ni=W.buildMarriage(Da)}catch{ni=null}let ii=null;if(b==="bazi"&&W.buildFacets)try{ii=W.buildFacets(Da)}catch{ii=null}let ri=null;if(b==="bazi")try{ri=W.compute({system:"trend",datetime:ei,gender:Ha,toAge:100,trueSolar:ka,lateZi:Qe,...ba.todayStamp?{asOf:B.asOf||ba.todayStamp()}:{},...B.dst!==void 0?{dst:B.dst}:{},...B.address?{address:B.address}:{},...typeof B.longitude=="number"?{longitude:B.longitude}:{},...B.geo?{geo:B.geo}:{}})}catch{ri=null}let oi=null;if(W.caliberCompare)try{oi=W.caliberCompare(B)}catch{oi=null}const No=Fa(b)||b==="qimen"?{question:Fa(b)?Na.trim():"",direction:J}:void 0,ea=W.interpret?W.interpret(Da,No):null;if(ea&&Da.cross&&W.crossSection&&(ea.sections=[...ea.sections||[],W.crossSection(Da.cross)]),ea&&b==="bazi"&&W.buildFullRead)try{let X=null;try{X=W.compute({system:"ziwei",datetime:ei,gender:Ha,trueSolar:ka})}catch{X=null}ea.fullRead=W.buildFullRead(Da,{zw:X,editions:"both"}),typeof window<"u"&&window.__MP_DBG&&console.info("[mp-fr]",JSON.stringify({pl:ea.fullRead&&typeof ea.fullRead.platesPlain,len:ea.fullRead&&ea.fullRead.platesPlain?ea.fullRead.platesPlain.length:-1,ed:ea.fullRead&&ea.fullRead.editions,pc:ea.fullRead&&ea.fullRead.plateCount}))}catch{ea.fullRead=null}if(ea&&b==="ziwei"&&W.buildZiweiFullRead)try{ea.fullRead=W.buildZiweiFullRead(Da,{editions:"both"})}catch{ea.fullRead=null}const Ao=gn(b)==="cast"&&(b!=="meihua"||ce==="time"),tr={kind:b,r:Da,it:ea,at:Oe,timed:Ao,trend:ri,caliber:oi,shadowDiff:ai,chenggu:ti,marriage:ni,life:ii,gender:Ha,address:xa,trueSolar:ka,lateZi:Qe};p(tr),l(!1),b!=="guanyin"&&Nr(ar,{result:tr,at:Date.now()});const nr=X=>{typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>X>1?nr(X-1):ir()):setTimeout(ir,0)},ir=()=>{Qi===ga&&L({engineMs:pt,computeMs:Mo,cached:er,totalMs:qt()-Qn,renderMs:null})};if(nr(2),et(null),Tt(null),ft({}),Ct(null),V(""),ca(""),b!=="tarot"&&b!=="guanyin"&&b!=="mbti"&&b!=="constitution"){const X=!!(Me&&na),ia={kind:b,date:Oe.date,time:X?"":Oe.time,hourUnknown:X,gender:Ha,address:xa,trueSolar:ka,lateZi:Qe,lines:b==="liuyao"?Ra:"",question:Fa(b)?Na.trim():"",direction:J,spread:ke,mhMode:ce,upper:Ma,lower:va,changing:Oa,...b==="qimen"?{qimenRule:Qa,qLateZi:gt}:{},...b==="zeri"?{task:Jt,days:Ga,shengXiao:at,zCand:Za}:{},...b==="xiaoliuren"?{xlrMode:ua,num1:it,num2:yt,num3:qa}:{},...b==="trend"?{toAge:$t}:{},...b==="fengshui"?{fsMode:pa,fsPeriod:la,sitting:ot,facing:zt}:{},...b==="name"?{nnMode:fa,surname:Ft,givenName:Pa,limitN:Sa}:{},...b==="convert"?{convMode:Ee,lunarDate:ht,leapMonth:Pt}:{},...b==="hepan"?{hpChart:La,partnerDate:O,partnerTime:me,partnerGender:Se,partnerAddress:ha,thirdOn:Ca,p2Date:lt,p2Time:St,p2Gender:Ue,p2Address:dt}:{},label:ur(b,Da),at:Date.now()};z(To=>{const rr=[ia,...To.filter(Lo=>!gr(Lo,ia))].slice(0,20);return fi(rr),rr}),b!=="tarot"&&b!=="guanyin"&&b!=="mbti"&&b!=="constitution"&&(Ta.entry=ia),Vi(!1)}}catch(pt){if(jt())return;V(pt&&pt.message?pt.message:String(pt)),p(null)}},xe=async i=>{const g=gn(i),j=++ga;if(V(""),i==="mbti"){$(""),H(!0);try{await Ut(i)}catch(b){j===ga&&V(b&&b.message?b.message:String(b))}finally{j===ga&&H(!1)}if(j!==ga)return;s(i),Ea.filter(b=>b!=null).length>=Ka?se(i):p(null);return}if(i==="constitution"){$(""),H(!0);try{if(await Ut(i),j===ga&&!wt){const b=W.compute({system:"constitution"});b&&b.paper&&Gn(b)}}catch(b){j===ga&&V(b&&b.message?b.message:String(b))}finally{j===ga&&H(!1)}if(j!==ga)return;s(i),Ht.filter(b=>b!=null).length>=Va?se(i):p(null);return}if(s(i),i==="guanyin"){p(null);return}if(g==="none"){se(i);return}const M=We[g]||(g==="star"?{date:mn().date,time:""}:g==="cast"||g==="date"?mn():{date:Si.date,time:Si.time});ge(M.date),Ne(M.time),se(i,M)},$e=i=>{Aa.some(g=>g.k===i)&&T(g=>{const j=(g||[]).filter(b=>b&&b.tab&&b.tab!==i),M=[{tab:i,at:Date.now()}].concat(j).slice(0,wi);return Zt(vi,M),M})},Ce=i=>{const g=i==="flat"?"flat":"group";q(g),Zt(yi,g)},_e=i=>{$e(i),xe(i)},Pe=()=>{const i=!fe;Fe(i),Zt(hi,i)},Ie=i=>{_e(i)},sa=i=>{ge(i),E!=="none"&&ta(g=>Object.assign({},g,{[E]:{date:i,time:de}}))},Je=i=>{Ne(i),E!=="none"&&ta(g=>Object.assign({},g,{[E]:{date:re,time:i}}))},Re=()=>{const i=mn();ge(i.date),Ne(i.time),E!=="none"&&ta(g=>Object.assign({},g,{[E]:null})),se(o,i)},ma=()=>{if(o==="mbti"){const i=Ea.filter(g=>g!=null).length;if(i<Ka){$(`先答满 ${Ka} 题再看结果（现答 ${i} 题，还差 ${Ka-i} 题）。`);return}se(o);return}if(o==="constitution"){const i=Ht.filter(g=>g!=null).length;if(i<Va){$(`先答满 ${Va} 题再看结果（现答 ${i} 题，还差 ${Va-i} 题）。`);return}se(o);return}if(E==="cast"&&!We[E]){const i=mn();ge(i.date),Ne(i.time),se(o,i);return}se(o)},Tn=()=>{if(N)return;if(!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion:reduce)").matches)){ma();return}pe(!0),window.setTimeout(()=>{pe(!1),(ue.current==="qian"||ue.current==="guanyin")&&ma()},1050)},It=()=>{const i={date:"1990-05-12",time:"14:30"};s("bazi"),Be("male"),oe("河北石家庄"),ta(g=>Object.assign({},g,{birth:i})),ge(i.date),Ne(i.time),se("bazi",i,null,{gender:"male",address:"河北石家庄"})},Hi=i=>{He(i),se(o,{date:re,time:de},i)},Gr=()=>!!(window.matchMedia&&window.matchMedia("(max-width: 640px)").matches),Kn=()=>we===null?Gr():we,Ln=(i,g,j)=>{if(!g)return;const M=ce=>{i.textContent=ce?"已复制":"复制失败",setTimeout(()=>{i.textContent=j},1400)},b=()=>{try{const ce=document.createElement("textarea");ce.value=g,ce.setAttribute("readonly",""),ce.style.position="fixed",ce.style.opacity="0",document.body.appendChild(ce),ce.select();const Me=!!(document.execCommand&&document.execCommand("copy"));return document.body.removeChild(ce),Me}catch{return!1}};try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(g).then(()=>M(!0),()=>M(b()));return}}catch{}M(b())},Zr=i=>Ln(i,i.getAttribute("data-shadow-copy")||"","复制 ID"),Yr=i=>Ln(i,i.getAttribute("data-handle-copy")||"","复制句柄"),Kr=i=>{const g=i.closest(".mp-trace-layer")||document.getElementById("mp-trace-layer"),j=g&&g.querySelector("[data-trace-md]");Ln(i,j?j.value:"","复制 Markdown")},Vr=()=>{try{return String(location.href).split("#")[0]}catch{return""}},Xr=()=>{if(!t||!t.r)return null;try{return W.askPackages?W.askPackages(t.r,{question:Q(),interpret:t.it,base:Vr()}):null}catch{return null}},Ri=[["full","复制提问","完整提问：盘面摘要 + 阅读层次 + 回答骨架，粘进任何对话窗都能用"],["brief","复制精简","一句话版：体系 + 盘号 + 你的问题，够助手认出是哪张盘"],["structured","复制参数","结构化参数（JSON）：助手可直接照 args 调 compute，不必解析自然语言"],["link","复制深链","深链：把这张盘的参数编进链接，打开即还原同一张盘（换台机器、发给朋友都行）"]],Wr=(i,g)=>{const j=Xr();if(!j){da("还没有可以复制的盘：先排一张。");return}const M=i==="link"?j.link:j[i];if(!M){da(i==="link"?"这张盘没拿到盘号（随机抽牌只复现参数、不复现牌面），深链做不出来；用「复制提问」那一档。":"这一档暂时是空的，换一档试试。");return}Ln(g,M,Ri.find(b=>b[0]===i)[1]),i==="link"&&da("深链已复制：打开就还原这张盘，也可以直接发给别人。链接里是编码不是加密，别公开贴。")},Jr=()=>{const i=document.getElementById("mp-trace-layer");if(!i)return;i.classList.add("open"),i.setAttribute("aria-hidden","false");const g=i.querySelector("[data-trace-close]");g&&g.focus&&g.focus()},Di=()=>{const i=document.getElementById("mp-trace-layer");if(!i)return;i.classList.remove("open"),i.setAttribute("aria-hidden","true");const g=document.querySelector("[data-trace-open]");g&&g.focus&&g.focus()},Qr=i=>{if(i.target&&i.target.closest?i.target.closest("[data-lq-again]"):null){ma();return}const j=i.target&&i.target.closest?i.target.closest("[data-shadow-copy]"):null;if(j){Zr(j);return}const M=i.target&&i.target.closest?i.target.closest("[data-handle-copy]"):null;if(M){Yr(M);return}if(i.target&&i.target.closest?i.target.closest("[data-trace-open]"):null){Jr();return}const ce=i.target&&i.target.closest?i.target.closest("[data-trace-copy]"):null;if(ce){Kr(ce);return}if(i.target&&i.target.closest?i.target.closest("[data-mp-askcopy]"):null){to();return}if(i.target&&i.target.closest?i.target.closest("[data-trace-close]"):null){Di();return}const Oe=i.target&&i.target.closest?i.target.closest("[data-go-almanac]"):null;if(Oe){const Qe=Oe.getAttribute("data-go-almanac-date");Qe&&ge(Qe),s("almanac");return}const Ha=i.target&&i.target.closest?i.target.closest("[data-alm-date]"):null;if(Ha){const Qe=Ha.getAttribute("data-alm-date");Qe&&(ge(Qe),se("almanac",{date:Qe,time:de}));return}const xa=i.target&&i.target.closest?i.target.closest(".mp-it-head"):null;if(xa){const Qe=xa.closest(".mp-it");if(!Qe)return;const Ra=!Qe.classList.contains("folded");Qe.classList.toggle("folded",Ra),xa.setAttribute("aria-expanded",Ra?"false":"true");const Na=xa.querySelector(".mp-it-hint");Na&&(Na.textContent=Ra?"点击展开":"点击收起"),F(Ra);return}const ka=i.target&&i.target.closest?i.target.closest("[data-fold-all]"):null;if(ka){const Qe=ka.getAttribute("data-fold-all")==="1",Ra=ka.closest(".mp-it-secs");Ra&&Ra.querySelectorAll("details.mp-fold").forEach(Na=>{Na.open=Qe})}},Fi=(i,g)=>{if(!t||!(Fa(o)||o==="qimen"))return;const j={question:Fa(o)?(g===void 0?C:g).trim():"",direction:i===void 0?J:i},M=W.interpret?W.interpret(t.r,j):null;let b=t.r;if((o==="liuyao"||o==="qimen")&&b&&b.trace&&W.buildTrace)try{const ce=o==="liuyao"?W.buildTrace(b,{direction:j.direction,gender:b.useGod&&b.useGod.gender||"male",refresh:!0}):W.buildTrace(b,{direction:j.direction});ce&&(b=Object.assign({},b,{trace:ce}))}catch{}p(Object.assign({},t,{r:b,it:M}))},eo=i=>{if(!i||!i.timed||!i.at)return"";const g=/^\d{4}-\d{2}-\d{2}$/.test(String(i.at.date))?i.at.date:"",j=/^\d{2}:\d{2}(:\d{2})?$/.test(String(i.at.time))?String(i.at.time).slice(0,5):"";return!g||!j?"":`<div class="mp-cast">起卦时刻：<b>${g} ${j}</b>　（来自你的本机时间，点「此刻」可重新取当下）</div>`},ao=()=>{try{const i=t&&t.r?W.renderText?W.renderText(t.r):t.r.summary||"":"";if(!i)return;const g=()=>{try{const M=document.createElement("textarea");M.value=i,M.setAttribute("readonly",""),M.style.cssText="position:fixed;left:-9999px;top:0",document.body.appendChild(M),M.select();const b=!!(document.execCommand&&document.execCommand("copy"));return M.remove(),b}catch{return!1}},j=M=>ca(M?"已复制":"复制失败");if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(i).then(()=>j(!0),()=>j(g()));return}j(g())}catch{ca("复制失败")}},to=()=>{if(!t||!t.r||!window.Engine||!window.Engine.buildEventPrompt)return;const i=ba&&ba.kindOfDirection?ba.kindOfDirection(J):"other";let g;try{g=window.Engine.buildEventPrompt(t.r,{question:(C||"").trim(),kind:i,gender:De,timeKnown:!0})}catch{g=null}g&&g.text&&navigator.clipboard.writeText(g.text).then(()=>ca("已复制问事提示"),()=>ca("复制失败"))},Ii=()=>{if(!(!t||!t.r)){if(!ja.trim()){$("先写一句要问的，再点追问");return}try{et(W.followup?W.followup(t.r,ja.trim()):null)}catch(i){et({question:ja.trim(),ok:!1,answer:"追问失败："+(i&&i.message?i.message:i),evidence:[],confidence:"弱"})}}},Bi=()=>{if(!t||!t.r)return"none";try{const i=W.askPrompt?W.askPrompt(t.r,{question:Q(),interpret:t.it}):null,g=i&&i.text?i.text:String(t.r.summary||"");if(Ti(g))return da("已发到对话窗，往下看回复。"),"sent";const j="（"+Mi()+"）";return navigator.clipboard&&navigator.clipboard.writeText?(navigator.clipboard.writeText(g).then(()=>da("对话输入框还没就绪"+j+"，已复制提问；粘进对话窗回车即可。"),()=>da("对话输入框还没就绪"+j+"，复制也没成功；先点「复制文字结果」再贴。")),"copied"):(da("对话输入框还没就绪"+j+"；先点「复制文字结果」再贴进对话窗。"),"manual")}catch(i){return da("发到对话窗失败："+(i&&i.message?i.message:i)),"failed"}},no=()=>{const i=[],g=window.__MP_VER||"未知";i.push("# 命理插件反馈"),i.push(""),i.push("## 我遇到的情况"),i.push(""),i.push("（在这里写一句就好：哪里不对 / 读不懂哪一段 / 算得和别人不一样 / 想加什么。下面这些是自动带的复现信息，不用改。）"),i.push(""),i.push("## 复现信息"),i.push(""),i.push("- 插件版本：v"+g);{const Me=Number(window.__MP_UNRELEASED)||0;Me&&i.push("- 未发版改动："+Me+" 项（版本号未变，说明这份产物比 v"+g+" 新）")}const j=Aa.find(Me=>Me.k===o)?.label||o;if(i.push("- 体系："+j+(j===o?"":"（"+o+"）")),C&&i.push("- 所问之事："+C),J&&J!=="general"){const Me=(Array.isArray(W.DIRECTIONS)?W.DIRECTIONS:[]).find(na=>na.key===J);i.push("- 询问方向："+(Me?Me.label:J))}i.push(""),i.push("### 输入"),i.push(""),i.push("```");const M=gn(o);o!=="tarot"&&o!=="mbti"&&o!=="constitution"&&!(o==="meihua"&&Ke==="number")&&(i.push(`日期：${re}`),M!=="date"&&i.push(`时刻：${Te?"（未知，按三柱排）":de}`),M==="birth"&&(i.push(`性别：${De==="male"?"男":"女"}`),ze&&i.push(`出生地：${ze}`),i.push(`真太阳时：${ct?"开":"关"}　晚子时换日：${_a?"开":"关"}`)),o==="qimen"&&i.push(`奇门取局：${Qa}`),Kt&&i.push("交叉验证：开"));const ce={合盘:()=>{i.push(`对方：${O} ${me} ${Se==="male"?"男":"女"}${ha?" "+ha:""}（${La} 盘）`),Ca&&i.push(`第三方：${lt} ${St} ${Ue==="male"?"男":"女"}${dt?" "+dt:""}`)},择日:()=>{i.push(`事项：${Jt}　起算：${re}　天数：${Ga}${at?"　属相："+at:""}${Za?"　候选日："+Za:""}`)},起名:()=>{i.push(`姓：${Ft||"（未填）"}　名：${Pa||"（未填）"}　模式：${fa}${fa==="generate"?"　候选数："+(Sa||"默认"):""}`)},公农历:()=>{i.push(`模式：${Ee}${ht?"　农历输入："+ht:""}${Pt?"（闰月）":""}`)},小六壬:()=>{i.push(`模式：${ua}${ua==="number"?`　报数：${it}/${yt}/${qa}`:""}`)},风水:()=>{i.push(`动作：${pa}${pa==="natal"?"":`　坐：${ot}　向：${zt}`}${pa==="xuankong"?`　运：${la}`:""}`)}};if(ce[j]&&ce[j](),i.push("```"),i.push(""),Ae&&(i.push("### 报错原文"),i.push(""),i.push("```"),i.push(String(Ae)),i.push("```"),i.push("")),t&&t.r){i.push("### 结果摘要（引擎原文，前 40 行）"),i.push(""),i.push("```");const Me=String(t.r.summary||(W.renderText?W.renderText(t.r):"")||"");i.push(Me.split(`
`).slice(0,40).join(`
`)),i.push("```"),t.r.handle&&(i.push(""),i.push("盘号（可据此复现同一张盘）：`"+t.r.handle+"`"))}else i.push("### 结果摘要"),i.push(""),i.push("（这次没有生成盘面——如果是在排盘过程中出错，上面的「报错原文」就是关键。）");return i.push(""),i.push("## 联系渠道"),i.push(""),i.push("- GitHub issue：https://github.com/xuanfu-web/dsh-metaphysics/issues"),i.push("- 邮件：1129440028@qq.com"),i.push("- 腾讯频道：https://pd.qq.com/s/Nb18ikqqfl"),i.push("  （排盘求助 / 命例交流 / 功能与bug / 术语与依据，贴图贴盘都比邮件方便）"),i.push("- 微信群：dsh-metaphysics"),i.join(`
`)},Ui=()=>{const i=no();try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(i).then(()=>{m("已复制"),f("粘到 issue / 邮件 / 群里即可")}).catch(()=>{m("复制失败"),f("可改用「存 .md」或手动选中")});else{const g=document.createElement("textarea");g.value=i,g.style.cssText="position:fixed;left:-9999px;top:0",document.body.appendChild(g),g.select();const j=document.execCommand&&document.execCommand("copy");g.remove(),m(j?"已复制":"复制失败"),f(j?"粘到 issue / 邮件 / 群里即可":"可改用「存 .md」或手动选中")}}catch{m("复制失败"),f("可改用「存 .md」")}setTimeout(()=>{m(""),f("")},4e3)},io=()=>{try{Ui()}catch{}const i=encodeURIComponent("[反馈] "+(Aa.find(g=>g.k===o)?.label||o)+(Ae?"：报错":"：使用问题"));try{window.open("https://github.com/xuanfu-web/dsh-metaphysics/issues/new?title="+i,"_blank","noopener")}catch{f("浏览器拦了弹窗，请手动打开 GitHub issues")}},ro=()=>{if(!(!t||!t.r))try{const i=W.renderText?W.renderText(t.r):t.r.summary||"",g=new Blob([i],{type:"text/markdown;charset=utf-8"}),j=document.createElement("a");j.href=URL.createObjectURL(g),j.download=`烛微命盘报告-${t.r.system}.md`,document.body.appendChild(j),j.click(),j.remove(),setTimeout(()=>URL.revokeObjectURL(j.href),2e3)}catch(i){console.error("[metaphysics] 导出失败",i)}},oo=async()=>{if(!t||!t.r){$("还没有可导出的结果，先排一次盘");return}if(!I||typeof I.summaryCardPNG!="function"){$("当前宿主缺少盘面图组件，可以改用「存 PDF」");return}$("正在生成盘面图…");let i="";try{i=I.summaryCardPNG(t.r,t.it,{time:t.timed?datetime:""})}catch{i=""}if(!i){const M=I.summaryCardPNG.lastError?"："+I.summaryCardPNG.lastError:"";$("盘面图生成失败"+M+"；可以先点「存 PDF」");return}const g=`烛微命盘盘面-${t.r.system}.png`;let j;try{j=typeof I.saveDataURL=="function"?await I.saveDataURL(i,g):{ok:!1,how:"",reason:"当前版本缺少保存组件"}}catch(M){j={ok:!1,how:"",reason:M&&M.message||String(M)}}if(j.ok){j.how==="desktop"||j.how==="picker"?$(`已保存：${j.path?j.path:g}`):$(`已交给下载：${g}；没看到文件就再点一次，或用「存 PDF」`);return}if(j.how==="window"){$("宿主没有下载通道，已在新窗口打开图片，右键「图片另存为」即可");return}if(j.how==="cancel"){$("已取消保存");return}$("盘面图保存失败："+(j.reason||"未知原因")+"；可以改用「存 PDF」")},so=async()=>{if(!t||!t.r){$("还没有可导出的结果，先排一次盘");return}if(!I||typeof I.longImagePNG!="function"){$("当前宿主缺少长图组件，可以改用「存 PDF」");return}const i=document.querySelector('.mp-card.mp-flat[role="region"]')||document.querySelector(".mp-card.mp-flat");if(!i){$("没找到结果区，先排一次盘");return}$("正在生成长图…");let g="";try{g=await I.longImagePNG(i)}catch{g=""}if(!g){const ce=I.longImagePNG.lastError?"："+I.longImagePNG.lastError:"";$("长图生成失败"+ce+"；可以先点「存 PDF」");return}const j=g.startsWith("data:image/jpeg")?"jpg":"png",M=`烛微命盘结果-${t.r.system}.${j}`;let b;try{b=typeof I.saveDataURL=="function"?await I.saveDataURL(g,M):{ok:!1,how:"",reason:"当前版本缺少保存组件"}}catch(ce){b={ok:!1,how:"",reason:ce&&ce.message||String(ce)}}if(b.ok){b.how==="desktop"||b.how==="picker"?$(`已保存：${b.path?b.path:M}`):$(`已交给下载：${M}；没看到文件就再点一次，或用「存 PDF」`);return}if(b.how==="window"){$("宿主没有下载通道，已在新窗口打开图片，右键「图片另存为」即可");return}if(b.how==="cancel"){$("已取消保存");return}$("长图保存失败："+(b.reason||"未知原因")+"；可以改用「存 PDF」")},po=async()=>{if(!t||!t.r)return;const i=t.at||{},g=Object.assign({},t,{date:i.date||t.date||"",time:i.time||t.time||"",gender:t.gender||De}),j=b=>{try{b.open(g)}catch(ce){$("PDF 预览打开失败："+(ce&&ce.message?ce.message:String(ce)))}};if(await(async()=>{const b=g.it;if(b&&(!b.overview&&b.fullRead&&b.fullRead.overview&&(b.overview=b.fullRead.overview),!b.overview))try{!window.__MP_OVERVIEW&&typeof ra=="function"&&typeof ra.async=="function"&&(cn=cn||ra.async("./client.overview.js").catch(na=>{throw cn=null,na}),await cn);const ce=window.__MP_OVERVIEW;if(!ce||typeof ce.buildOverview!="function"||!g.r)return;let Me=null;if(g.r.system==="bazi"&&window.Engine&&typeof window.Engine.compute=="function")try{Me=window.Engine.compute({system:"ziwei",datetime:[g.date,g.time].filter(Boolean).join("T"),gender:g.gender,trueSolar:g.trueSolar!==!1})}catch{Me=null}b.overview=ce.buildOverview({bazi:g.r,ziwei:Me})}catch{}})(),window.__MP_REPORT&&typeof window.__MP_REPORT.open=="function"){j(window.__MP_REPORT);return}if(typeof ra!="function"||typeof ra.async!="function"){$("当前宿主不支持 PDF 预览；先点「存 .md」或「存盘面图」，或到网页版导出。");return}ln||(ln=ra.async("./client.report.js").then(()=>{if(!window.__MP_REPORT||typeof window.__MP_REPORT.open!="function")throw new Error("报告模块未注册");return window.__MP_REPORT}).catch(b=>{throw ln=null,b})),!dn&&typeof ra.async=="function"&&(dn=ra.async("./client.prose.js").catch(b=>{dn=null,console.warn("[metaphysics] 长文层没取到",b)}),await dn),ln.then(j,b=>{$("PDF 预览加载失败："+(b&&b.message?b.message:String(b))+"；可先存 .md。")})},Cn={fontSize:12,padding:"5px 12px"},Gi=i=>{const g=t&&t.r;if(!g||!g.past||!g.shortId||!W.buildRecord)return;const j=W.buildRecord({shortId:g.shortId,input:g.input,rows:g.past.rows,marks:i,at:new Date().toISOString().slice(0,10)});if(!j.rows.some(b=>b.mark==="yes"||b.mark==="no"))return;const M=pn();M[g.shortId]=j,Object.keys(M).sort((b,ce)=>String(M[ce]&&M[ce].at||"").localeCompare(String(M[b]&&M[b].at||""))).slice(kr).forEach(b=>{delete M[b]}),ki(M),W.recordSummary&&Ba(W.recordSummary(j))};za(()=>{const i=t&&t.r;if(!i||!i.past||!i.shortId||!W.reusable){Ba(null);return}const g=pn()[i.shortId];if(!g){Ba(null);return}if(!W.reusable(g,i.past.rows,i.shortId).ok){Ba(null);return}ft(W.marksFrom?W.marksFrom(g,i.past.rows):{}),Ba(W.recordSummary?W.recordSummary(g):null)},[t]);const lo=()=>{const i=t&&t.r;if(!i||!i.shortId)return;const g=pn();delete g[i.shortId],ki(g),ft({}),Ba(null),Tt(null)},co=()=>{!t||!t.r||!t.r.past||(Tt(W.verifyFit?W.verifyFit(t.r.past.rows,ut):null),Gi(ut))},mo=()=>{try{const i=W.exportCases?W.exportCases(pn(),{at:new Date().toISOString().slice(0,10)}):null;if(!i||!i.cases.length){$("还没有勾过「准 / 不准」的年份，先核对几项再导出");return}const g=JSON.stringify(i,null,2),j=new Blob([g],{type:"application/json;charset=utf-8"}),M=document.createElement("a");M.href=URL.createObjectURL(j),M.download=`烛微核对记录-${i.summary.confirmed}条.json`,document.body.appendChild(M),M.click(),M.remove(),setTimeout(()=>URL.revokeObjectURL(M.href),2e3),$(`已导出 ${i.summary.cases} 张盘 / ${i.summary.confirmed} 条确认事实；贴进 accuracy-cases.json 才进台账`)}catch(i){$("导出失败："+(i&&i.message?i.message:String(i)))}},go=()=>{if(!(!t||t.kind!=="bazi"))try{const i=t.at||{date:re,time:de},[g,j,M]=String(i.date).split("-").map(Number),[,b]=String(i.time).split(":").map(Number),ce=Lt.filter(Me=>Number(Me.year)).map(Me=>({year:Number(Me.year),kind:Me.kind}));Ct(W.rectifyBirth?W.rectifyBirth({base:{year:g,month:j,day:M,minute:Number.isFinite(b)?b:0},gender:t.gender||De,events:ce,lateZi:typeof t.lateZi=="boolean"?t.lateZi:_a,trueSolar:typeof t.trueSolar=="boolean"?t.trueSolar:ct,address:String(t.address||"").trim()||void 0}):{error:"当前客户端未加载生时校正模块"})}catch(i){Ct({error:i&&i.message?i.message:String(i)})}},je=(i,g)=>d("label",{className:"mp-field"},d("span",{className:"mp-lbl"},i),g),Zi=i=>{s(i.kind),i.date&&ge(i.date),i.time&&Ne(i.time),Ze(!!i.hourUnknown),i.gender&&Be(i.gender),oe(i.address||""),typeof i.trueSolar=="boolean"&&Mt(i.trueSolar),typeof i.lateZi=="boolean"&&mt(i.lateZi),n(i.lines||""),G(i.question||""),y(i.direction||"general"),ve(i.spread||{1:"one",3:"three",5:"five"}[i.count]||"three"),He(i.mhMode||"time"),Ve(i.upper||""),Xe(i.lower||""),ya(i.changing||""),i.kind==="qimen"&&(typeof i.qimenRule=="string"&&xn(i.qimenRule),typeof i.qLateZi=="string"&&Bn(i.qLateZi)),i.kind==="zeri"&&(typeof i.task=="string"&&_t(i.task),i.days!=null&&Et(String(i.days)),typeof i.shengXiao=="string"&&vn(i.shengXiao),typeof i.zCand=="string"&&yn(i.zCand)),i.kind==="xiaoliuren"&&(vt(i.xlrMode==="number"?"number":"time"),i.num1!=null&&Ot(String(i.num1)),i.num2!=null&&$n(String(i.num2)),i.num3!=null&&rt(String(i.num3))),i.kind==="trend"&&i.toAge!=null&&Qt(String(i.toAge)),i.kind==="fengshui"&&(typeof i.fsMode=="string"&&Rt(i.fsMode),i.fsPeriod!=null&&kt(String(i.fsPeriod)),typeof i.sitting=="string"&&Dt(i.sitting),typeof i.facing=="string"&&Sn(i.facing)),i.kind==="name"&&(typeof i.nnMode=="string"&&en(i.nnMode),typeof i.surname=="string"&&Mn(i.surname),typeof i.givenName=="string"&&Ya(i.givenName),i.limitN!=null&&Nn(String(i.limitN))),i.kind==="convert"&&(typeof i.convMode=="string"&&tt(i.convMode),typeof i.lunarDate=="string"&&nt(i.lunarDate),typeof i.leapMonth=="boolean"&&wn(i.leapMonth)),i.kind==="hepan"&&(i.hpChart&&Wa(i.hpChart),typeof i.partnerDate=="string"&&te(i.partnerDate),typeof i.partnerTime=="string"&&qe(i.partnerTime),typeof i.partnerGender=="string"&&Ye(i.partnerGender),typeof i.partnerAddress=="string"&&a(i.partnerAddress),typeof i.thirdOn=="boolean"&&Ja(i.thirdOn),typeof i.p2Date=="string"&&un(i.p2Date),typeof i.p2Time=="string"&&Ia(i.p2Time),typeof i.p2Gender=="string"&&Ge(i.p2Gender),typeof i.p2Address=="string"&&fn(i.p2Address)),oa(!1),A(i)},uo=()=>{z([]),fi([])},[$a,_n]=D(()=>{try{return I.casesLoad()}catch{return[]}}),[fo,Yi]=D(!1),[Vn,Ki]=D("all"),[Xn,Vi]=D(!1),xo=()=>{try{_n(I.casesLoad())}catch{}Ki("all"),Yi(!0)},Wn=()=>Yi(!1),bo=i=>i==="all"?$a.length:$a.filter(g=>g.status===i).length,Jn=Vn==="all"?$a:$a.filter(i=>i.status===Vn),ho=()=>{if(!Ta.entry){$("这张盘没有可存的参数，重排一次再存。");return}try{const i=I.casesAdd(Ta.entry);i&&i.ok?(_n(i.list),Vi(!0)):$("卦例没能存进本机（存储被禁用或已满），排盘不受影响。")}catch{$("卦例没能存进本机（存储被禁用或已满），排盘不受影响。")}},Xi=i=>{const g=i?I.casesExportMasked($a):I.casesExport($a);if(!g){$("还没有可导出的卦例");return}try{const j=new Blob([g],{type:"application/x-ndjson;charset=utf-8"}),M=URL.createObjectURL(j),b=document.createElement("a");b.href=M,b.download=i?`metaphysics-cases-masked-${new Date().toISOString().slice(0,10)}.jsonl`:`metaphysics-cases-${new Date().toISOString().slice(0,10)}.jsonl`,document.body.appendChild(b),b.click(),b.remove(),setTimeout(()=>{try{URL.revokeObjectURL(M)}catch{}},1e3),$(i?`已导出 ${$a.length} 条卦例（脱敏：去年份、时刻整点化、去出生地）`:`已导出 ${$a.length} 条卦例（JSONL）`)}catch(j){$("导出失败："+(j&&j.message?j.message:"当前环境不支持下载"))}},vo=i=>{const g=i.entry||{},j=new Date(i.at),M=b=>String(b).padStart(2,"0");return d("div",{key:i.id,className:"mp-case"},d("button",{className:"mp-case-main",onClick:()=>{Zi(Object.assign({},g)),Wn()},title:[g.date,g.hourUnknown?"时辰未知":g.time,g.address].filter(Boolean).join(" ")||"点一下回填这组参数并重排"},d("b",null,I.profKindLabel(g.kind)),d("span",null,g.label||i.question||"—"),d("i",null,`${M(j.getMonth()+1)}-${M(j.getDate())} ${M(j.getHours())}:${M(j.getMinutes())}`)),d("select",{className:"mp-case-sel",value:i.status,title:"标应验状态",onChange:b=>_n(I.casesSetStatus(i.id,b.target.value))},I.CASE_STATUS.map(b=>d("option",{key:b,value:b},I.caseStatusLabel(b)))),d("button",{className:"mp-case-del",title:"删除这条",onClick:()=>_n(I.casesRemove(i.id))},"删"))},yo=["bazi","ziwei","trend"],Wi=i=>{s(i.kind),ge(i.date),i.time&&Ne(i.time),Ze(!!i.hourUnknown),i.gender&&Be(i.gender),oe(i.address||""),Mt(i.trueSolar!==!1),mt(i.lateZi!==!1)},wo=i=>{const g=I.profEvent(i.target);if(!g)return;const j=b=>S.find(ce=>ce.id===b),M=i.currentTarget.querySelector(".mp-prof-name");if(ye(""),g.action==="use"){const b=j(g.id);if(!b)return;if(!I.profUsable(b)){$("这张档案没有出生时刻，先补上时刻再存一次。");return}Xa="",_(I.profilesTouch(b.id)),Wi(b),se(b.kind,{date:b.date,time:b.hourUnknown?"12:00":b.time},void 0,{gender:b.gender||void 0,address:b.address||"",hourUnknown:!!b.hourUnknown,trueSolar:b.trueSolar!==!1,lateZi:b.lateZi!==!1});return}if(g.action==="edit"){const b=j(g.id);if(!b)return;Wi(b),Xa=b.label,Y(b.id);return}if(g.action==="cancel"){Xa="",Y(null);return}if(g.action==="pin"){_(I.profilesPin(g.id));return}if(g.action==="del"){if(le!==g.id){ye(g.id);return}_(I.profilesRemove(g.id)),v===g.id&&(Xa="",Y(null)),$("已从本机删除这张档案卡（不影响已经排出来的盘）。");return}if(g.action==="put"){const b=v,ce=I.profFromForm({kind:o,date:re,time:de,hourUnknown:Te,gender:De,address:ze,trueSolar:ct,lateZi:_a},M?M.value:Xa,v||void 0);if(!ce){$("先填好出生日期（和时刻），再存档案。");return}const Me=I.profilesPut(ce);if(!Me.ok){$("档案没能存进本机（存储被禁用或已满），排盘不受影响。");return}_(Me.list),Xa="",Y(null),M&&(M.value=""),$(`${b?"已更新档案":"已存入我的命盘"}「${Me.item.label}」。`)}},$o=i=>{const g=i.target&&i.target.closest?i.target.closest(".mp-prof-name"):null;g&&(Xa=g.value)},ko=i=>{const g=W.formOf?W.formOf(i):null;if(!g){se("ziwei");return}const j=Aa.some(na=>na.k===g.tab)?g.tab:"ziwei",M={date:g.date||re,time:g.time||de},b=g.lines===void 0?void 0:Array.isArray(g.lines)?g.lines.join(" "):String(g.lines);g.date&&ge(g.date),g.time&&Ne(g.time),g.gender&&Be(g.gender),typeof g.address=="string"&&oe(g.address),typeof g.trueSolar=="boolean"&&Mt(g.trueSolar),typeof g.lateZi=="boolean"&&mt(g.lateZi),b!==void 0&&n(b),g.question&&G(g.question),s(j);let ce=null;if(j==="guanyin"&&g.rest){ce={};for(const na of["no","seed","except"])g.rest[na]!==void 0&&(ce[na]=g.rest[na],delete g.rest[na]);Object.keys(ce).length||(ce=null)}const Me=W.restNote?W.restNote(g):"";da(`已按深链还原：${i.label}${g.question?`｜${g.question}`:""}${Me?`　${Me}`:""}`),se(j,M,void 0,{gender:g.gender,address:g.address,trueSolar:g.trueSolar,lateZi:g.lateZi,lines:b,question:g.question,draw:ce})};za(()=>{let i=!1;const g=ga;return(async()=>{let j=null;try{await Ut(o);const M=typeof location<"u"?String(location.href):"";M&&M.indexOf("mp=")>=0&&window.Engine&&window.Engine.parseAskLink&&(j=window.Engine.parseAskLink(M))}catch{j=null}if(!(i||ga!==g)){if(j&&j.ok)try{ko(j);return}catch{}se("ziwei")}})(),()=>{i=!0}},[]),za(()=>{if(!ee)return;const i=ee.kind;A(null),se(i)},[ee]),za(()=>{const i=g=>{if(g.key!=="Escape")return;const j=document.getElementById("mp-trace-layer");j&&j.classList.contains("open")&&Di()};return document.addEventListener("keydown",i),()=>document.removeEventListener("keydown",i)},[]);const Ji=(K||[]).filter(i=>i&&Aa.some(g=>g.k===i.tab)).slice(0,wi),zo=i=>(Aa.find(g=>g.k===i)||{}).label||i,jo=({k:i,label:g,tip:j,wide:M})=>d("button",{key:i,type:"button",title:j,className:"mp-tool"+(M?" wide":"")+(o===i?" on":""),"data-tab":i,onClick:()=>_e(i)},d("b",null,g),d("span",null,j)),qo=[d("div",{key:"profiles",className:"mp-profwrap",onClick:wo,onInput:$o,dangerouslySetInnerHTML:{__html:I.profilesHTML(S,{editingId:v,armedDel:le,bar:yo.indexOf(o)>=0?I.profilesBarHTML({editingId:v,name:Xa}):""})}}),d("section",{key:"start",className:"mp-start","aria-label":"选择要算的事"},d("div",{className:"mp-start-top"},d("div",{className:"mp-recent",hidden:Ji.length===0},d("span",{className:"mp-recent-lbl"},"最近用过"),d("span",{className:"mp-recent-list"},Ji.map(i=>d("button",{key:i.tab,type:"button",className:"mp-rc",onClick:()=>_e(i.tab)},zo(i.tab),d("i",null,Ar(i.at)))))),d("div",{className:"mp-viewsw",role:"group","aria-label":"首屏视图"},d("button",{type:"button",className:Z==="group"?"on":"","aria-pressed":Z==="group"?"true":"false",onClick:()=>Ce("group")},"分组"),d("button",{type:"button",className:Z==="flat"?"on":"","aria-pressed":Z==="flat"?"true":"false",onClick:()=>Ce("flat")},"平铺"))),Z==="group"?d("div",{className:"mp-groups"},$r.map(i=>{const g=!!ne[i.title],j=Math.max(0,i.items.length-4);return d("section",{key:i.title,className:"mp-tgroup"+(g?" open":"")},d("div",{className:"mp-tgroup-head"},d("h2",null,i.title),d("p",null,i.hint)),d("div",{className:"mp-ttools"},i.items.map(jo),j>0?d("button",{key:"more",type:"button",className:"mp-tmore","aria-expanded":g?"true":"false",onClick:()=>U(M=>Object.assign({},M,{[i.title]:!g}))},g?"收起":`还有 ${j} 个`):null))})):null),d("div",{key:"tabs",className:"mp-tabs"+(Z==="flat"?"":" hide"),role:"tablist","aria-label":"命理体系"},Aa.map(i=>d("button",{key:i.k,role:"tab","aria-selected":o===i.k?"true":"false",tabIndex:o===i.k?0:-1,className:"mp-tab"+(o===i.k?" on":""),onClick:()=>_e(i.k)},i.label))),d("div",{key:"head",className:"mp-panel"},Or({tab:o,open:fe,onToggle:Pe,onCast:Ie,onAsk:()=>hn(Bi()),hasResult:!!t,flash:Nt}),d(Hr),d("div",{className:"mp-row"},R?je(x?"出生日期（公历）":E==="date"?"日期（公历）":"起卦日期（公历）",d(On,{value:re,onChange:sa,onInvalid:()=>$("日期请按「年-月-日」填写，例如 1990-05-12。")})):null,ie?je(o==="star"?"出生时刻（可选）":h?"出生时刻":"起卦时刻",d("input",{className:"mp-input",type:"time",value:de,disabled:Te&&(o==="bazi"||o==="trend"),onChange:i=>Je(i.target.value)})):null,o==="bazi"||o==="trend"?d("label",{className:"mp-chk",title:"不知道出生时辰时勾这里：不排时柱，起运按日估算，结果首行会写明"},d("input",{type:"checkbox",checked:Te,onChange:i=>Ze(i.target.checked)})," 时辰未知"):null,h?je("性别",d("select",{className:"mp-input",value:De,onChange:i=>Be(i.target.value)},d("option",{value:"female"},"女"),d("option",{value:"male"},"男"))):null,x?je(o==="star"?"出生地（可选，用于上升星座）":"出生地（省/市即可）",d("input",{className:"mp-input",placeholder:"如 河北石家庄 / 成都",value:ze,onChange:i=>oe(i.target.value)})):null,o==="bazi"||o==="ziwei"?d("label",{className:"mp-field mp-checks"},d("input",{type:"checkbox",checked:Kt,onChange:i=>Vt(i.target.checked)}),d("span",{className:"mp-lbl"},"八字 × 紫微 交叉验证")):null,o==="hepan"?je("对方出生日期",d(On,{value:O,onChange:te,onInvalid:()=>$("对方出生日期请按「年-月-日」填写，例如 1992-08-15。")})):null,o==="hepan"?je("对方出生时刻",d("input",{className:"mp-input",type:"time",value:me,onChange:i=>qe(i.target.value)})):null,o==="hepan"?je("对方性别",d("select",{className:"mp-input",value:Se,onChange:i=>Ye(i.target.value)},d("option",{value:"female"},"女"),d("option",{value:"male"},"男"))):null,o==="hepan"?je("合盘方式",d("div",{className:"mp-seg"},d("button",{className:La==="bazi"?"on":"",onClick:()=>Wa("bazi")},"八字"),d("button",{className:La==="ziwei"?"on":"",onClick:()=>Wa("ziwei")},"紫微"))):null,o==="hepan"?je("对方出生地（可空）",d("input",{className:"mp-input",placeholder:"如 四川成都",value:ha,onChange:i=>a(i.target.value)})):null,o==="hepan"?d("label",{className:"mp-field mp-checks"},d("input",{type:"checkbox",checked:Ca,onChange:i=>Ja(i.target.checked)}),d("span",{className:"mp-lbl"},"三方合盘（加入第三人）")):null,o==="hepan"&&Ca?je("第三方出生日期",d(On,{value:lt,onChange:un,onInvalid:()=>$("第三方出生日期请按「年-月-日」填写，例如 1990-01-01。")})):null,o==="hepan"&&Ca?je("第三方出生时刻",d("input",{className:"mp-input",type:"time",value:St,onChange:i=>Ia(i.target.value)})):null,o==="hepan"&&Ca?je("第三方性别",d("select",{className:"mp-input",value:Ue,onChange:i=>Ge(i.target.value)},d("option",{value:"female"},"女"),d("option",{value:"male"},"男"))):null,o==="hepan"&&Ca?je("第三方出生地（可空）",d("input",{className:"mp-input",placeholder:"如 广东广州",value:dt,onChange:i=>fn(i.target.value)})):null,o==="qimen"?d("fieldset",{key:"qmr",className:"mp-qmrule"},d("legend",{className:"mp-lbl"},"换局规则"),d("div",{className:"mp-qmopts",role:"radiogroup","aria-label":"奇门换局规则"},[["chaibu","拆补"],["chaoshen","超神接气"],["zhirun","置闰"]].map(([i,g])=>d("label",{key:i,className:"mp-qmopt"},d("input",{type:"radio",name:"qimen_rule",value:i,checked:Qa===i,onChange:()=>xn(i)}),d("span",null,g)))),d("div",{className:"mp-field"},d("span",{className:"mp-lbl"},"晚子时"),d("select",{className:"mp-input",value:gt,onChange:i=>Bn(i.target.value)},d("option",{value:"same-day"},"23:00 后归当日"),d("option",{value:"next-day"},"23:00 后归次日"))),d("details",{className:"mp-qmhelp"},d("summary",null,"三种规则有什么区别？"),d("p",null,"决定符头与节气如何对齐、是否插入闰局；同一个时刻在不同规则下可能得到不同局数。默认「拆补」与工具层一致。"))):null,Fa(o)||o==="qimen"?je(o==="qimen"?"询问方向（定用神）":"询问方向",d("select",{className:"mp-input mp-askonly",value:J,onChange:i=>{y(i.target.value),Fi(i.target.value)}},(W.DIRECTIONS||[]).map(i=>d("option",{key:i.key,value:i.key},i.label)))):null,o==="tarot"?je("牌阵",d("select",{className:"mp-input",value:ke,onChange:i=>ve(i.target.value)},d("option",{value:"one"},"1 张 · 单张指引"),d("option",{value:"three"},"3 张 · 过去现在未来"),d("option",{value:"five"},"5 张 · 五张局势"),d("option",{value:"celtic"},"10 张 · 凯尔特十字"),d("option",{value:"either"},"5 张 · 二选一"),d("option",{value:"relation"},"7 张 · 关系阵"),d("option",{value:"timeflow"},"3 张 · 时间流"))):null,o==="liuyao"?je("六爻（可空）",d("input",{className:"mp-input",placeholder:"空则随机，如 9 7 8 8 7 6",value:e,onChange:i=>n(i.target.value)})):null,o==="meihua"?je("起卦方式",d("div",{className:"mp-seg"},d("button",{className:Ke==="time"?"on":"",onClick:()=>Hi("time")},"时间"),d("button",{className:Ke==="number"?"on":"",onClick:()=>Hi("number")},"数字"))):null,o==="meihua"&&Ke==="number"?je("第一个数",d("input",{className:"mp-input",value:Ma,placeholder:"如 17",onChange:i=>Ve(i.target.value)})):null,o==="meihua"&&Ke==="number"?je("第二个数",d("input",{className:"mp-input",value:va,placeholder:"如 29",onChange:i=>Xe(i.target.value)})):null,o==="meihua"&&Ke==="number"?je("动爻（可空）",d("input",{className:"mp-input",value:Oa,placeholder:"1-6",onChange:i=>ya(i.target.value)})):null,o==="zeri"?je("所办事项",d("select",{className:"mp-input",value:Jt,onChange:i=>_t(i.target.value)},[["常用",["嫁娶","搬家入宅","出行","开业","签订合同","祭祀"]],["婚嫁",["嫁娶","订婚","领证","提亲","收送聘金","满月酒"]],["生活",["搬家","入宅","旅行","访亲友","入学","求医","祭祀"]],["建造",["动土","装修","装修建造","安葬","试车买车"]],["工商",["开业","交易","投资","签订合同","签约","纳财","赴任"]]].map(([i,g])=>d("optgroup",{key:i,label:i},g.map(j=>d("option",{key:`${i}-${j}`,value:j},j)))))):null,o==="convert"?je("转换方向",d("div",{className:"mp-seg"},d("button",{className:Ee==="solar2lunar"?"on":"",onClick:()=>tt("solar2lunar")},"公历 → 农历"),d("button",{className:Ee==="lunar2solar"?"on":"",onClick:()=>tt("lunar2solar")},"农历 → 公历"))):null,o==="convert"&&Ee==="lunar2solar"?je("农历日期",d("input",{className:"mp-input",value:ht,placeholder:"如 2026-9-17",onChange:i=>nt(i.target.value)})):null,o==="convert"&&Ee==="lunar2solar"?d("label",{className:"mp-check"},d("input",{type:"checkbox",checked:Pt,onChange:i=>wn(i.target.checked)})," 闰月"):null,o==="zeri"?je("看多少天",d("input",{className:"mp-input",type:"number",min:1,max:60,value:Ga,onChange:i=>Et(i.target.value)})):null,o==="zeri"?je("候选日（可空，只比这几天）",d("input",{className:"mp-input",placeholder:"如 2026-12-01, 2026-12-08, 2026-12-15",value:Za,onChange:i=>yn(i.target.value)})):null,o==="zeri"?je("当事人属相（可空）",d("select",{className:"mp-input",value:at,onChange:i=>vn(i.target.value)},d("option",{value:""},"不排除"),["鼠","牛","虎","兔","龙","蛇","马","羊","猴","鸡","狗","猪"].map(i=>d("option",{key:i,value:i},i)))):null,o==="xiaoliuren"?je("起课方式",d("div",{className:"mp-seg"},d("button",{className:ua==="time"?"on":"",onClick:()=>vt("time")},"时间"),d("button",{className:ua==="number"?"on":"",onClick:()=>vt("number")},"报数"))):null,o==="xiaoliuren"&&ua==="number"?je("第一个数",d("input",{className:"mp-input",type:"number",min:1,max:99,value:it,onChange:i=>Ot(i.target.value)})):null,o==="xiaoliuren"&&ua==="number"?je("第二个数",d("input",{className:"mp-input",type:"number",min:1,max:99,value:yt,onChange:i=>$n(i.target.value)})):null,o==="xiaoliuren"&&ua==="number"?je("第三个数",d("input",{className:"mp-input",type:"number",min:1,max:99,value:qa,onChange:i=>rt(i.target.value)})):null,o==="mbti"?d("div",{className:"mp-quiz-wrap"},d("div",{className:"mp-lbl"},"十六型人格问卷 · 4 题一页，按 1（完全不像）到 5（很像我）打分"),d(hr,{answers:Ea,page:Un,onPick:(i,g)=>kn(j=>{const M=j.slice();return M[i]=g,M}),onPage:i=>zn(g=>Math.max(0,Math.min(g+i,Math.max(0,Math.ceil(sn().total/nn)-1)))),onSubmit:ma,onClear:()=>{kn(new Array(sn().total).fill(null)),zn(0),p(null)}})):null,o==="constitution"?d("div",{className:"mp-quiz-wrap"},d("div",{className:"mp-lbl"},"中医体质问卷 · 9 种体质各 5 题，共 45 题 · 5 题一页，按 1（没有）到 5（总是）打分"),d(vr,{paper:wt,answers:Ht,page:Zn,onPick:(i,g)=>jn(j=>{const M=j.slice();return M[i]=g,M}),onPage:i=>qn(g=>Math.max(0,Math.min(g+i,Math.max(0,Math.ceil((wt&&wt.questions?wt.questions.length:Hn)/rn)-1)))),onSubmit:ma,onClear:()=>{jn(new Array(Hn).fill(null)),qn(0),p(null)}})):null,o==="trend"?je("算到几岁",d("input",{className:"mp-input",type:"number",min:10,max:100,value:$t,onChange:i=>Qt(i.target.value)})):null,o==="fengshui"?je("看什么",d("div",{className:"mp-seg"},d("button",{className:pa==="natal"?"on":"",onClick:()=>Rt("natal")},"命卦"),d("button",{className:pa==="advise"?"on":"",onClick:()=>Rt("advise")},"门主灶"),d("button",{className:pa==="xuankong"?"on":"",onClick:()=>Rt("xuankong")},"玄空"))):null,o==="fengshui"&&pa!=="natal"?je("坐山（24 山）",d("input",{className:"mp-input",value:ot,placeholder:"如 子 / 乾",onChange:i=>Dt(i.target.value)})):null,o==="fengshui"&&pa!=="natal"?je("朝向（24 山）",d("input",{className:"mp-input",value:zt,placeholder:"如 午 / 巽",onChange:i=>Sn(i.target.value)})):null,o==="fengshui"&&pa==="xuankong"?je("运（1–9）",d("input",{className:"mp-input",type:"number",min:1,max:9,value:la,onChange:i=>kt(i.target.value)})):null,o==="name"?je("看什么",d("div",{className:"mp-seg"},d("button",{className:fa==="assess"?"on":"",onClick:()=>en("assess")},"评名字"),d("button",{className:fa==="generate"?"on":"",onClick:()=>en("generate")},"生成候选"))):null,o==="name"?je("姓",d("input",{className:"mp-input",value:Ft,placeholder:"如 李",onChange:i=>Mn(i.target.value)})):null,o==="name"&&fa==="assess"?je("名字",d("input",{className:"mp-input",value:Pa,placeholder:"如 沐宸",onChange:i=>Ya(i.target.value)})):null,o==="name"&&fa==="generate"?je("候选个数",d("input",{className:"mp-input",type:"number",min:1,max:20,value:Sa,onChange:i=>Nn(i.target.value)})):null),h?d("div",{className:"mp-checks"},d("label",{title:"按出生地经度把钟表时间换算成真太阳时"},d("input",{type:"checkbox",checked:ct,onChange:i=>Mt(i.target.checked)}),"真太阳时"),d("label",{title:"23:00–23:59 出生时：勾选=按次日日柱起时柱；不勾=仍用当日日柱"},d("input",{type:"checkbox",checked:_a,onChange:i=>mt(i.target.checked)}),"晚子时换日"),d("label",{title:"开启后会请求 OpenStreetMap，把区县/村落到更精确的坐标"},d("input",{type:"checkbox",checked:An,onChange:i=>Yn(i.target.checked)}),"联网精确到区县")):null,Fa(o)||o==="guanyin"?d("div",{className:"mp-askblock"},d("span",{className:"mp-lbl"},o==="guanyin"?"所问之事（可留空）":"所问之事（必填）"),d("textarea",{className:"mp-textarea"+(aa?" invalid":""),rows:2,value:C,placeholder:o==="guanyin"?"心里那件事，一句话即可；不写也行。":"用一句话描述所问之事，例如：今年是否适合换工作？",onChange:i=>{G(i.target.value),oa(!1)},onBlur:i=>Fi(void 0,i.target.value)})):null,o==="mbti"||o==="constitution"?null:d("div",{key:"actions",className:"mp-actions"},d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginRight:8},onClick:It,title:"用固定示例盘看完整报告（不改动你已填的数据）"},"看示例"),t&&!r?d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginRight:8},onClick:()=>l(!0),title:"出盘后参数区是只读的：点这里解锁，改完再点排盘更新结果"},"修改参数"):null,d("button",{className:"mp-btn",onClick:ma,title:"时间仍为自动时，点它会取当下再起卦"},o==="tarot"?"抽牌":o==="qian"||o==="guanyin"?"摇签":o==="bazi"||o==="ziwei"?"排盘":o==="hepan"?"合盘":o==="qimen"?"起局":Rn.indexOf(o)>=0?"看结果":"起卦"))),d("div",{key:"hint",className:"mp-hint"},wa.hint),k.length||$a.length?d("div",{key:"hist",className:"mp-hist"},d("div",{className:"mp-hist-h"},d("span",null,k.length?"最近排过":"卦例库"),d("span",{className:"mp-hist-acts"},k.length?d("button",{className:"mp-hist-clear",onClick:uo,title:"只清「最近排过」，卦例库不动"},"清空最近"):null,d("button",{className:"mp-hist-clear mp-hist-more",onClick:xo},$a.length?`卦例库 ${$a.length}`:"卦例库"))),d("div",{className:"mp-hist-list"},k.map((i,g)=>d("button",{key:g,className:"mp-hist-item",title:`${String(i.date||"")} ${i.hourUnknown?"时辰未知":String(i.time||"")}`,onClick:()=>Zi(i)},d("b",null,(Aa.find(j=>j.k===i.kind)||{}).label||i.kind),d("span",null,i.label||"—"),d("i",null,`${String(i.date||"").slice(5)} ${i.hourUnknown?"时辰未知":String(i.time||"")}`))))):null,E==="cast"&&he?d("div",{key:"auto",className:"mp-auto"},We.cast?`起卦时刻用的是你手动填的（${de}）；想跟随当下，把时间改回或清空即可。`:`起卦时刻已自动取本机时间（${de}），每次点起卦都会重新取当下；想固定时刻就在上面改。`):null,Ae?d("div",{key:"err",className:"mp-err",role:"alert"},Ae):null,Le?d("div",{key:"ntc",className:"mp-note",role:"status"},Le):null,P?d("div",{key:"load",className:"mp-note",role:"status"},"正在加载本页需要的引擎…"):null,!t&&!Ae?d("div",{key:"empty",className:"mp-empty"},o==="qian"?d("button",{key:"qoracle",type:"button",className:"mp-qn-oracle"+(N?" shaking":""),title:"点一下，摇一支今日福签",onClick:Tn,dangerouslySetInnerHTML:{__html:I.qianOracleHTML()}}):o==="guanyin"?d("button",{key:"loracle",type:"button",className:"mp-qn-oracle mp-lq-oracle"+(N?" shaking":""),title:"点一下，摇一支观音灵签",onClick:Tn,dangerouslySetInnerHTML:{__html:I.guanyinOracleHTML()}}):null,d("b",null,o==="ziwei"||o==="bazi"?"填好出生信息，点「排盘」":o==="tarot"?"写下想问的事，点「抽牌」":o==="qian"?"轻点签筒，摇出今天的福签":o==="guanyin"?"轻点签筒，摇一支观音灵签":o==="mbti"?"按 1–5 给题目打分，答满 12 题就能看结果":o==="constitution"?"按 1–5 给题目打分，答满 27 题就能看结果":Rn.indexOf(o)>=0?"填好参数，点「看结果」":"写下所问之事，点「起卦」"),o==="ziwei"||o==="bazi"?"出生日期、时刻与性别即可；出生地只影响真太阳时。默认填的是示例生辰，排自己的盘请先改日期与时刻。":o==="qian"?"同一天只此一签，次日自换；想回看前几天，结果里列了最近七日。":o==="guanyin"?"一事一签，同一件事可以重摇；签号与签文只在本机计算。":o==="mbti"?"4 题一页，答案只在本地参与计算，不会上传。":o==="constitution"?"5 题一页，答案只在本地参与计算，不会上传；这是自评问卷，不是医学诊断。":Rn.indexOf(o)>=0?"按上面的选项填好参数即可；全部在本机计算，不上传。":"起卦时刻已自动取当下，也可以手动改。"):null,t?d("div",{key:"card",className:"mp-card mp-flat",role:"region","aria-label":"排盘结果","aria-live":"polite",onClick:Qr,dangerouslySetInnerHTML:{__html:dr({head:I.envHeadHTML(t.it,{folded:Kn()})||I.factHeadHTML(t.r&&t.r.factHead),body:I.envBodyHTML(t.it,{folded:Kn()}),chart:Pr(t),compare:t.r&&t.r.system==="bazi"?I.compareHTML(t.r):"",shortId:window.__MPCompose?window.__MPCompose.shortIdHTML(t.r.shortId):"",castAt:eo(t),solar:I.solarLineHTML(t.r),fullread:I.fullReadHTML?I.fullReadHTML(t.it):"",interpret:I.resultWithInterpret("",t.it,{folded:Kn(),noHead:!0,noBody:!0}),sign:I.signatureHTML(),revision:I.revisionHTML(t.r.revision),handle:I.handleHTML(t.r.handle),shadow:I.shadowHTML(t.r.shadow,t.shadowDiff),trace:I.traceHTML(t.r.trace,t.r.system,t.r.traceText),caliber:I.caliberHTML(t.caliber),perf:I.perfHTML(w)},t.r&&t.r.system)}}):null,t?d("div",{key:"bar",className:"mp-bar"},d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px"},onClick:ao,title:"复制盘面 + 原解析文字；全解请用「存 PDF」"},st||"复制文字结果"),d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginLeft:8},onClick:po,title:"打开 A4 精装预览：封面、盘面、全解、应期、方法页；可打印或另存为 PDF"},"存 PDF"),d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginLeft:8},onClick:ro,title:"导出盘面 + 原解析为 Markdown；全解请用「存 PDF」"},"存 .md"),d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginLeft:8},onClick:oo,title:"生成 PNG：四柱 / 十二宫 + 一句结论 + 五条摘要，适合直接发人；解释留在 PDF 里"},"存盘面图"),d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginLeft:8},onClick:so,title:"把整份结果拍成一张长图：盘面、图形、解读都在；按当前展开状态导出，要全文先点「全部展开」"},"存结果图"),t.kind!=="guanyin"?d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginLeft:8},onClick:ho,disabled:!!Xn,title:Xn?"这张盘已经在本机卦例库里，不用重复存":"把这张盘的参数存进卦例库，日后可回填重排、标应验"},Xn?"已存入卦例库":"存入卦例库"):null):null,t&&t.kind!=="guanyin"&&!Yt?d("p",{key:"nudge",className:"mp-nudge"},"这张盘只在你自己这台设备上算，不上传、不联网。过些天回头想看看它准不准，先「存入卦例库」，之后在卦例库里标应验就行——愿意记就记，不记也能照常用。",d("button",{type:"button",className:"mp-nudge-x",onClick:()=>{try{window.localStorage.setItem("dsh-metaphysics/nudge-off","1")}catch{}In(!0)},title:"以后不再出现这行"},"不再提示")):null,t?d("div",{key:"ask",className:"mp-askbox",style:{flexWrap:"wrap"}},d("input",{className:"mp-input",value:ja,maxLength:120,placeholder:"追问：如 2027 年事业怎么样（回车提交）",onChange:i=>bn(i.target.value),onKeyDown:i=>{i.key==="Enter"&&Ii()}}),d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px"},onClick:Ii},"追问"),d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginLeft:8},onClick:Bi,title:be.ref?"把这张盘的摘要和你的问题一起发进 DSH 对话窗，由对话里的模型接着答":"对话窗没接上：点它会把提问放进剪贴板，粘进对话窗就行"},"问进对话"),be.ref?null:d("div",{key:"bridgediag",className:"mp-note",style:{marginTop:6,fontSize:11,flexBasis:"100%"}},(be.conversationSeats===!1?be.seatLocked?"对话入口被 profile 关掉了（metaphysics 段里 conversationSeats: false）：下面这些按钮只会把提问放进剪贴板。要开就改 profile，重启 dsh。":"对话入口关着：下面这些按钮只会把提问放进剪贴板。把表单顶部「对话入口：关」改成开，重启面板后生效。":"对话窗没接上：下面这些按钮会把提问放进剪贴板，选一条粘进对话窗就行。")+(cr()?"（"+Mi()+"）":"")),Xt?d("div",{key:"chatnote",className:"mp-note",style:{marginTop:6,fontSize:12,flexBasis:"100%"}},Xt):null):null,t?d("div",{key:"bridge",className:"mp-bridge"},d("span",{className:"mp-bridge-lbl"},be.ref?"桥可用；也可以：":"这些会复制到剪贴板："),Ri.map(([i,g,j])=>d("button",{key:i,type:"button",className:"mp-chip","data-bridge-copy":i,title:j,onClick:M=>Wr(i,M.currentTarget)},g))):null,At?d("div",{key:"fx",className:"mp-fx",dangerouslySetInnerHTML:{__html:I.followupHTML(At)}}):null,t&&t.kind==="bazi"&&t.r.past?d("div",{key:"verify",className:"mp-verify"},d("div",{className:"mp-verify-h"},"先核对过去几年：这盘说的事，对得上吗",xt?d("span",{className:"mp-verify-saved"},`已存 ${xt.answered} 项 · ${xt.at}`):null),t.r.past.rows.map(i=>d("div",{key:i.year,className:"mp-verify-row"},d("span",{className:"mp-verify-txt"},`${i.year} ${i.ganzhi} · ${i.theme}`),d("span",{className:"mp-verify-btns"},["yes","no","unsure"].map(g=>d("button",{key:g,className:"mp-chip"+(ut[i.year]===g?" on":""),onClick:()=>{const j=Object.assign({},ut,{[i.year]:g});ft(j),Gi(j)}},g==="yes"?"准":g==="no"?"不准":"不确定"))))),d("div",{className:"mp-verify-foot"},d("button",{className:"mp-btn ghost",style:Cn,onClick:co},"算贴合度"),bt?d("span",{className:"mp-verify-fit"},`命中 ${bt.yes}/${bt.answered}（${bt.level}）：${bt.advice}`):null,xt?d("button",{className:"mp-btn ghost",style:Cn,onClick:lo},"清空已存"):null,xt?d("button",{className:"mp-btn ghost",style:Cn,onClick:mo},"导出核对记录"):null)):null,t&&t.kind==="bazi"?d("div",{key:"rect",className:"mp-rect"},d("div",{className:"mp-verify-h"},"不确定几点出生？填几件过去的事，反推时辰"),Lt.map((i,g)=>d("div",{key:g,className:"mp-rect-row"},d("input",{className:"mp-input",type:"number",min:1900,max:2100,value:i.year,onChange:j=>Wt(Lt.map((M,b)=>b===g?Object.assign({},M,{year:j.target.value}):M))}),d("select",{className:"mp-input",value:i.kind,onChange:j=>Wt(Lt.map((M,b)=>b===g?Object.assign({},M,{kind:j.target.value}):M))},[["career","事业变动"],["wealth","财运"],["love","感情"],["move","搬迁/出行"],["health","健康"],["other","其他"]].map(([j,M])=>d("option",{key:j,value:j},M))))),d("button",{className:"mp-btn ghost",style:Cn,onClick:go},"计算候选时辰"),Ua?Ua.error?d("div",{className:"mp-rect-err"},Ua.error):d("div",{className:"mp-rect-out"},d("div",{className:"mp-verify-fit"},Ua.note),Ua.candidates.slice(0,6).map(i=>d("div",{key:i.hour,className:"mp-rect-cand"+(i===Ua.best?" best":"")},`${i.label} · 时柱 ${i.hourGanzhi} · 日柱 ${i.dayGanzhi} · 命中 ${i.hits}/${i.total}`))):null):null,!t&&!Ae?d("div",{key:"ph",className:"mp-dim",style:{marginTop:24,fontSize:12}},"选择体系后点「排盘」。所有计算在本机完成，不上传任何数据。"):null,d("div",{key:"fb",className:"mp-fb"},d("div",{className:"mp-fb-h"},d("span",{className:"mp-fb-t"},"用得不对、读不懂、或算得跟别家不一样？"),d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"4px 10px"},onClick:Ui,title:"生成一份含输入、版本、环境与结果摘要的报告，粘贴到 issue / 邮件 / 群聊即可"},c||"复制反馈报告"),d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"4px 10px",marginLeft:6},onClick:()=>io(),title:"在浏览器打开 GitHub issue（报告已复制到剪贴板，粘进去即可）"},"开 issue")),d("div",{className:"mp-fb-b"},"有疑问？",d("a",{href:"mailto:1129440028@qq.com?subject="+encodeURIComponent("[反馈] 烛微命盘"),style:{color:"inherit"},title:"点开直接写邮件，不用复制任何东西"},"1129440028@qq.com"),"　·　",d("a",{href:"https://pd.qq.com/s/Nb18ikqqfl",target:"_blank",rel:"noopener noreferrer",style:{color:"inherit"},title:"腾讯频道「烛微命盘」：排盘求助、命例交流、功能与bug、术语与依据"},"交流频道"),u?d("span",{className:"mp-fb-note"},"　"+u):null)),fo?d("div",{key:"cases",className:"mp-cases-layer",role:"dialog","aria-modal":"true","aria-label":"卦例库",onClick:i=>{i.target===i.currentTarget&&Wn()}},d("div",{className:"mp-cases-box"},d("div",{className:"mp-cases-h"},d("b",null,`卦例库 · ${Jn.length}/${$a.length}`),d("button",{className:"mp-cases-x",onClick:Wn,"aria-label":"关闭"},"✕")),d("div",{className:"mp-cases-tabs"},[["all","全部"]].concat(I.CASE_STATUS.map(i=>[i,I.caseStatusLabel(i)])).map(i=>d("button",{key:i[0],className:"mp-chip"+(Vn===i[0]?" on":""),onClick:()=>Ki(i[0])},`${i[1]} ${bo(i[0])}`))),d("div",{className:"mp-cases-list"},Jn.length?Jn.map(i=>vo(i)):d("div",{className:"mp-empty"},"这一栏还空着。看结果时点「存入卦例库」，想要的盘才会记进来；过些天回来标应验。")),d("div",{className:"mp-cases-f"},d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"4px 10px"},onClick:()=>Xi(!1)},"导出 JSONL"),d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"4px 10px",marginLeft:6},onClick:()=>Xi(!0),title:"去掉出生年份（只留月日）、时刻整点化、去掉出生地——发给群里也不露个人信息"},"导出脱敏版"),d("span",{className:"mp-cases-tip"},"只存参数与一句摘要，不存盘面；点条目回填重排。")))):null];return d("div",{className:"mp-wrap"},qo)}function Li(o){try{if(typeof styles<"u"&&styles&&typeof styles.insert=="function")return styles.insert(o)}catch(s){console.error("[metaphysics] styles.insert 不可用，改用 DOM 注入",s)}try{const s=document.createElement("style");return s.setAttribute("data-plugin","@local/metaphysics"),s.textContent=o,document.head.appendChild(s),()=>s.remove()}catch(s){return console.error("[metaphysics] DOM 注入样式也失败",s),()=>{}}}try{window.__MP_INJECT_STYLE=Li}catch{}let Ci=!1;function Dr(){try{const o=document.documentElement;if(!o||!document.body)return;const s=document.createElement("span");s.setAttribute("aria-hidden","true"),s.style.cssText="position:absolute;left:-9999px;top:0;width:0;height:0;pointer-events:none;background:var(--dsw-alias-brand-primary)",document.body.appendChild(s);const N=getComputedStyle(s).backgroundColor;s.remove();const pe=ba&&typeof ba.pickOnColor=="function"?ba.pickOnColor(N):"";pe&&o.style&&o.style.getPropertyValue("--mp-on-brand")!==pe&&o.style.setProperty("--mp-on-brand",pe)}catch{}}function Fr(){try{const o=document.documentElement,s=document.body,N=[o&&o.className,o&&o.getAttribute("data-theme"),o&&o.getAttribute("data-color-mode"),s&&s.className,s&&s.getAttribute("data-theme"),s&&s.getAttribute("data-color-mode")].filter(Boolean).join(" ");if(/(^|[\s_-])(dark|night|dim)([\s_-]|$)/i.test(N))return"dark";if(/(^|[\s_-])(light|day)([\s_-]|$)/i.test(N))return"light";const pe=ue=>{if(!ue)return"";try{return getComputedStyle(ue).backgroundColor||""}catch{return""}};for(const ue of[s,o]){const re=pe(ue),ge=/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/.exec(re);if(!ge||ge[4]!==void 0&&parseFloat(ge[4])<=.4)continue;const de=[ge[1],ge[2],ge[3]].map(Te=>(Te=parseInt(Te,10)/255,Te<=.03928?Te/12.92:Math.pow((Te+.055)/1.055,2.4)));return .2126*de[0]+.7152*de[1]+.0722*de[2]<.45?"dark":"light"}}catch{}try{return window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}catch{return"light"}}function Ir(){try{const o=document.documentElement;if(!o)return;const s=Fr();o.getAttribute("data-mp-theme")!==s&&o.setAttribute("data-mp-theme",s)}catch{}}function Br(){if(Ci)return;Ci=!0;const o=()=>{Ir(),Dr()};o();try{const s=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)");s&&typeof s.addEventListener=="function"&&s.addEventListener("change",o)}catch{}try{if(typeof MutationObserver=="function"){const s=N=>{N&&new MutationObserver(o).observe(N,{attributes:!0,attributeFilter:["class","data-theme","data-color-mode","style"]})};s(document.documentElement),s(document.body)}}catch{}}function _i(o,s){const N=re=>{try{return!!(re&&typeof re=="object"&&"conversationSeats"in re)}catch{return!1}},pe=re=>{try{return re()}catch{return}},ue=[s,pe(()=>o.config),pe(()=>o.options.config),pe(()=>o.plugin.config),pe(()=>o.scope.config)].find(N);if(ue)return be.seatLocked=!0,ue;try{const re=localStorage.getItem("metaphysics.conversationSeats");if(re)return{conversationSeats:re}}catch{}return null}function Ei(o){if(!o||typeof o!="object")return!0;const s=o.conversationSeats;if(s==null)return!0;if(s===!1||s===0)return!1;const N=String(s).trim().toLowerCase();return!(N==="false"||N==="0"||N==="off"||N==="no"||N==="none"||N==="hidden")}function Pi(o){const s=o&&typeof o=="object"?o.conversationSeats:void 0;if(s==null)return!0;const N=String(s).trim().toLowerCase();return!(N==="quiet"||N==="silent"||N==="nobutton"||N==="no-button"||N==="buttonless")}function Ur(o,s){try{const O=Li(fr+(I&&I.CSS?I.CSS:""));typeof o.effect=="function"&&typeof O=="function"&&o.effect(()=>O)}catch(O){console.error("[metaphysics] 样式注入失败",O)}try{Br()}catch(O){console.error("[metaphysics] 字色同步失败",O)}let N=null;try{N=o&&o.slots||(o&&typeof o.get=="function"?o.get("slots"):null)}catch(O){console.error("[metaphysics] 取 slots 服务失败",O)}if(!N||typeof N.register!="function"){console.error("[metaphysics] slots 服务不可用，面板未注册");return}try{be.injectType=typeof N.inject;const O=typeof N.spec=="function"?N.spec("conversation.input.right"):null;be.spec=O?O.kind+"/"+O.scope:"未声明"}catch(O){be.spec="取声明失败",Ni(O)}const pe=O=>{if(typeof O=="function")return O;if(O&&typeof O=="object"){for(const te of["dispose","off","cancel","unregister"])if(typeof O[te]=="function")return()=>{try{O[te]()}catch{}}}return()=>{}},ue=(O,te)=>{try{const me=N.register(O,te);return be.regs+=1,be.seatOk[O.name]=!0,pe(me)}catch(me){return Ni(me),()=>{}}},re=(O,te)=>{const me=()=>{const qe=te();return be.contribution=(be.contribution?be.contribution+",":"")+(O+(typeof qe=="function"?" 已挂上":" 未挂上")),qe};try{typeof N.inject=="function"?N.inject(O,me):me()}catch(qe){console.error("[metaphysics] 等待槽位失败："+O,qe);try{me()}catch(Se){console.error("[metaphysics] 直接注册也失败："+O,Se)}}};re("sidebar.panellist",()=>ue({name:"sidebar.panellist",id:"metaphysics",order:20,label:()=>"烛微命盘 v"+(window.__MP_VER||"")},wr)),re("main",()=>ue({name:"main",key:"metaphysics"},O=>d(yr,null,d(Rr,O))));const ge=(O,te)=>{const me=()=>{try{const Se=N.inject(O,te);return be.contribution=(be.contribution?be.contribution+",":"")+(O.replace("conversation.","")+(typeof Se=="function"?" 已挂上":" 未挂上")),Se}catch(Se){console.error("[metaphysics] 槽位注册失败："+O,Se);try{return te()}catch(Ye){console.error("[metaphysics] 直接注册也失败："+O,Ye);return}}};let qe;try{typeof o.effect=="function"?qe=o.effect(me,"metaphysics: "+O):qe=me()}catch(Se){console.error("[metaphysics] effect 包裹失败："+O,Se),qe=me()}typeof qe=="function"&&be.seatDisposers.push(qe)},de=_i(o,s),Ne=Ei(de);be.conversationSeats=Ne,be.chipOn=Pi(de);const Te=()=>be.chipOn===!1?Er:_r;if(!Ne)return;ge("conversation.input.right",()=>ue({name:"conversation.input.right",id:"metaphysics-ask",order:40},Te())),ge("conversation.composer.dock",()=>ue({name:"conversation.composer.dock",id:"metaphysics-dock",order:60},Ai));let Ze=!1;const De=()=>{be.ref||Ze||(Ze=!0,be.seatOk["conversation.input.right"]||ue({name:"conversation.input.right",id:"metaphysics-ask",order:40},Te()),be.seatOk["conversation.composer.dock"]||ue({name:"conversation.composer.dock",id:"metaphysics-dock",order:60},Ai))};let Be=20;const ze=()=>!!(be.seatOk["conversation.input.right"]&&be.seatOk["conversation.composer.dock"]),oe=()=>{be.ref||Be<=0||ze()||(Be-=1,De(),!ze()&&setTimeout(oe,700))};try{setTimeout(oe,700)}catch{}try{document.addEventListener("pointerdown",()=>{Ze=!1,De()},{once:!0,capture:!0})}catch{}}return{inject:["slots"],apply(o,s){try{Ur(o,s)}catch(N){console.error("[metaphysics] apply 异常",N)}}}}});
