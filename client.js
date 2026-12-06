window.__ModuleLoader__.load({id:"dsh-metaphysics",version:"0.90.2",factory(at){const Oa=(function(){try{return at("react")}catch{return globalThis.React}})();if(!Oa)return{inject:[],apply(){}};const d=Oa.createElement,Vn={bazi:"client.chart.js",ziwei:"client.chart.js",hepan:"client.chart.js",trend:"client.chart.js",name:"client.name.js",fengshui:"client.fengshui.js",liuyao:"client.liuyao.js",meihua:"client.liuyao.js",qimen:"client.qimen.js",daliuren:"client.daliuren.js",tarot:"client.tarot.js",almanac:"client.almanac.js",convert:"client.convert.js",zeri:"client.zeri.js",chenggu:"client.chenggu.js",xiaoliuren:"client.xiaoliuren.js",qian:"client.qian.js",guanyin:"client.guanyin.js",star:"client.star.js",mbti:"client.mbti.js",constitution:"client.constitution.js",wuyunliuqi:"client.wuyunliuqi.js",taiyi:"client.taiyi.js"},Wn={"client.chart.js":["core","interpret"],"client.report.js":["core"],"client.prose.js":["core"],"client.overview.js":["core"],"client.name.js":["core"],"client.fengshui.js":["core"],"client.liuyao.js":["core","interpret"],"client.qimen.js":["core","interpret"],"client.daliuren.js":["core","interpret"],"client.tarot.js":["core","interpret"],"client.almanac.js":["core"],"client.convert.js":["core"],"client.zeri.js":["core"],"client.chenggu.js":["core"],"client.xiaoliuren.js":["core"],"client.qian.js":["core"],"client.guanyin.js":["core"],"client.star.js":["core"],"client.mbti.js":["core"],"client.constitution.js":["core"],"client.wuyunliuqi.js":["core"],"client.taiyi.js":["core"]},Yi={core:"client.shared.js",interpret:"client.shared-interpret.js"},Jn=[{key:"general",label:"综合",dim:null,focus:""},{key:"wealth",label:"财运",dim:"work",focus:"钱财进出的落点主要看「工作与职业选择」与「事业发展」这两条。"},{key:"career",label:"事业",dim:"career",focus:"事业发展这条与你的问题最直接。"},{key:"love",label:"感情",dim:"love",focus:"感情这条与你的问题最直接。"},{key:"health",label:"健康",dim:"health",focus:"健康这条与你的问题最直接；下面只作提醒，不作任何诊断。"},{key:"study",label:"学业",dim:"career",focus:"学业与考试更贴近「事业发展」这条，讲的是长期积累与阶段进展。"},{key:"travel",label:"出行",dim:"overall",focus:"出行与迁动更贴近「整体运势」这条，看的是当下这一段的大环境。"}];window.__MP_VER="0.90.2",window.__MPGroups=[{title:"问一件事",hint:"心里有一件具体的事，起一卦再决定",items:[{k:"liuyao",label:"六爻",tip:"问一件具体事，最接地气"},{k:"tarot",label:"塔罗",tip:"抽牌看选择"},{k:"meihua",label:"梅花",tip:"见闻起卦"},{k:"xiaoliuren",label:"小六壬",tip:"掐指一算"},{k:"qian",label:"福签",tip:"今天抽一支"},{k:"guanyin",label:"灵签",tip:"一事一签，可重摇"}]},{title:"看一个人",hint:"看自己或身边人的性情与格局",items:[{k:"bazi",label:"八字",tip:"看这人一辈子的大盘"},{k:"ziwei",label:"紫微",tip:"分宫细看哪方面顺哪方面堵"},{k:"hepan",label:"合盘",tip:"两人合不合"},{k:"mbti",label:"人格",tip:"16 型问卷"},{k:"constitution",label:"体质",tip:"九种体质"},{k:"trend",label:"人生K",tip:"一生走势",wide:!0}]},{title:"查日子",hint:"挑时间、换农历，看一年的气与方位",items:[{k:"almanac",label:"黄历",tip:"今日宜忌"},{k:"zeri",label:"择日",tip:"挑好日子"},{k:"convert",label:"农历",tip:"公历农历"},{k:"wuyunliuqi",label:"运气",tip:"一年大势"},{k:"fengshui",label:"风水",tip:"房屋朝向"},{k:"name",label:"起名",tip:"八字选字"}]},{title:"古籍考据",hint:"古法三式与整年气运：偏研究向，日常咨询少用",items:[{k:"qimen",label:"奇门",tip:"看方位时机"},{k:"daliuren",label:"六壬",tip:"占事断来意"},{k:"taiyi",label:"太乙",tip:"积年推局"}]}],window.__MP_UNRELEASED=0;const W={};W.DIRECTIONS=Jn,W.compute=()=>{throw new Error("命理引擎尚未加载")};const Qn=Object.create(null),Sn=Object.create(null);function Xi(s){return Vn[s]||Vn.bazi||"client.chart.js"}const ei=()=>typeof performance<"u"&&performance.now?performance.now():Date.now(),ti={},Za=Object.create(null);function ai(s){if(ti[s])return Promise.resolve();if(!Za[s]){const o=Yi[s];Za[s]=at.async(`./${o}`).then(()=>{const S=globalThis.__MP_SHARED_READY__;if(!S||S[s]!==!0)throw new Error(`命理引擎共享分块 ${o} 未注册`);ti[s]=!0}).catch(S=>{throw Za[s]=null,S})}return Za[s]}async function Vi(s){const o=Wn&&Wn[s]||["core"];await ai("core"),o.includes("interpret")&&await ai("interpret")}async function Wi(s){const o=Xi(s);let S=Qn[o];const ee=!!S,Q=ei();if(!S){if(!at||typeof at.async!="function")throw new Error("当前宿主不支持客户端分块加载（require.async 缺失），请升级 DeepSeek Harness");await Vi(o);let ie=Sn[o];ie||(ie=at.async(`./${o}`).then(se=>{const oe=se&&(se.Engine||se.default);if(!oe||typeof oe.compute!="function")throw new Error(`命理引擎分块 ${o} 未返回 Engine`);return Qn[o]=oe,oe}),Sn[o]=ie,ie.catch(()=>{}).then(()=>{delete Sn[o]})),S=await ie}for(const ie of Object.keys(S))S[ie]!==void 0&&(W[ie]=S[ie]);return Array.isArray(W.DIRECTIONS)||(W.DIRECTIONS=Jn),window.Engine=W,window.__MP_ENGINE_READY__=!0,window.__MP_LAST_LOAD={tab:s,chunk:o,cached:ee,ms:Math.round((ei()-Q)*10)/10},W}window.__mpEnsureEngine=Wi,window.Engine=W,(function(){const s={liuyao:!0,meihua:!0,daliuren:!0,tarot:!0},o=B=>!!s[B],S={general:"other",wealth:"business",career:"career",love:"love",health:"other",study:"career",travel:"action"},ee=B=>S[B]||"other",Q="#ffffff",ie="#1c1a15";function se(B){const G=String(B??"").match(/rgba?\(([^)]+)\)/i);if(!G)return null;const Z=G[1].split(/[,\s/]+/).filter(Boolean).map(Number);return Z.length<3||Z.slice(0,3).some(ne=>!Number.isFinite(ne))||Z.length>3&&Number.isFinite(Z[3])&&Z[3]<.95?null:[Z[0],Z[1],Z[2]]}function oe(B){const G=String(B||"").replace("#",""),Z=G.length===3?G.split("").map(ne=>ne+ne).join(""):G;return/^[0-9a-f]{6}$/i.test(Z)?[0,2,4].map(ne=>parseInt(Z.slice(ne,ne+2),16)):null}function qe(B){const G=Z=>{const ne=Z/255;return ne<=.03928?ne/12.92:Math.pow((ne+.055)/1.055,2.4)};return .2126*G(B[0])+.7152*G(B[1])+.0722*G(B[2])}function Ae(B,G){const Z=qe(B),ne=qe(G),Le=Math.max(Z,ne),_e=Math.min(Z,ne);return(Le+.05)/(_e+.05)}function Ye(B){const G=typeof B=="string"?se(B):B;return G?Ae(G,oe(Q))>=Ae(G,oe(ie))?Q:ie:""}function Oe(B){const G=String(B??"").trim();if(!G)return{lines:null,warning:""};const Z=G.split(/[^0-9]+/).filter(Boolean).map(Number),ne=Z.filter(Le=>![6,7,8,9].includes(Le));return Z.length===6&&ne.length===0?{lines:Z,warning:""}:{lines:null,warning:Z.length!==6?`爻值需要正好 6 个数字（当前 ${Z.length} 个），本次按随机摇卦。`:`爻值只能是 6/7/8/9（收到 ${ne.join("/")}），本次按随机摇卦。`}}function Ie(B){const G=String(B??"").trim();if(!G)return null;const Z=Number(G);return Number.isFinite(Z)?Z:null}function P(B){const G=B instanceof Date?B:new Date,Z=ne=>String(ne).padStart(2,"0");return`${G.getFullYear()}-${Z(G.getMonth()+1)}-${Z(G.getDate())}`}window.__MPCore={NEED_ASK:s,needAsk:o,parseLines:Oe,toNumber:Ie,parseRGB:se,hexToRGB:oe,luminance:qe,contrastRatio:Ae,pickOnColor:Ye,ON_DARK:Q,ON_LIGHT:ie,kindOfDirection:ee,todayStamp:P}})(),(function(){const s=`
.pp,.mp-it,.mp-al,.mp-cg,.mp-cl,.mp-cli,.mp-kline,.mp-mb,.mp-mb-paper,.mp-nm,.mp-quick,.mp-cdiff,.mp-shadow,.mp-trace-card,.mp-trace-layer,.mp-prof,.mp-ty,.mp-wl,.mp-env,.mp-env-head{--ink:#1b1b1b;--ink2:#3f3a33;--muted:#6f6a60;--label:#696356;--faint:#726b5c;
  --line:#c8c1b2;--dimline:#b9b2a4;--hair:#e9e2d3;

  --bg:#f4f2ec;--card:#fdfdfb;--band:#f7f5ef;--hover:#eeece5;--hover2:#e6e4dc;
  --tri:#eef0ea;--soul:#f7ece9;--sel:#f5efe9;--link:#f0efe9;
  --red:#a02c26;--red-rgb:160,44,38;--env-good:#2f6b4f;--env-warn:#7d5410;--env-alt:#3a5570;--lu:#3d5a52;--lu-rgb:61,90,82;
  --quan:#6e5a2e;--quan-rgb:110,90,46;--ke:#3a5568;--ke-rgb:58,85,104;--ji:#a02c26;
  --br-good:#4c7a5c;--br-bad:#9c5b56;--on-accent:#fff;--gold:#a72c23;--panel2:#f8f3e9;--dim:#6f6a60;--good:#1f6f3f;--warn:#8a5a00;--cg-on:#14130f;--wx-metal:#8a6b1f;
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
  .pp,.mp-it,.mp-al,.mp-cg,.mp-cl,.mp-cli,.mp-kline,.mp-mb,.mp-mb-paper,.mp-nm,.mp-quick,.mp-cdiff,.mp-shadow,.mp-trace-card,.mp-trace-layer,.mp-prof,.mp-ty,.mp-wl,.mp-env,.mp-env-head{--ink:#eae5d9;--ink2:#d5cfc2;--muted:#aca598;--label:#a49c8e;--faint:#928b7e;
    --line:#514a3e;--dimline:#5f5849;--hair:#2f2b23;

    --bg:#131311;--card:#1f1f1c;--band:#26261f;--hover:#2c2c26;--hover2:#35352c;
    --tri:#2a2e28;--soul:#332521;--sel:#322d27;--link:#2c2b25;
    --red:#e08a7a;--red-rgb:224,138,122;--env-good:#6dc79a;--env-warn:#e0a860;--env-alt:#9aa2ea;--lu:#8fb8a8;--lu-rgb:143,184,168;
    --quan:#c9a96a;--quan-rgb:201,169,106;--ke:#8aadc0;--ke-rgb:138,173,192;--ji:#e08a7a;
    --br-good:#79c79a;--br-bad:#e09a8c;--on-accent:#14130f;--gold:#e2755f;--panel2:#221f18;--dim:#9b9488;--good:#67b98a;--warn:#d9a052;--wx-metal:#dcb273;
    --tg-bi:#93b7cf;--tg-shi:#8fbb9d;--tg-cai:#d3ae62;--tg-guan:#d98d84;--tg-yin:#b4a4d0;
    --ink3:#a9a193;
    --dur:150ms;--dur-fast:100ms;--ease:cubic-bezier(.32,.72,.24,1);
    --r-sm:6px;--r-md:10px;--r-lg:14px;
    --glow:0 0 0 1px rgba(var(--lu-rgb),.3),0 0 14px rgba(var(--lu-rgb),.16);
    --shadow:0 1px 2px rgba(0,0,0,.5),0 18px 40px -30px rgba(0,0,0,.9)}
}

[data-mp-theme="light"] :is(.pp,.mp-it,.mp-al,.mp-cg,.mp-cl,.mp-cli,.mp-kline,.mp-mb,.mp-mb-paper,.mp-nm,.mp-quick,.mp-cdiff,.mp-shadow,.mp-trace-card,.mp-trace-layer,.mp-prof,.mp-ty,.mp-wl,.mp-env,.mp-env-head){
  --ink:#1b1b1b;--ink2:#3f3a33;--muted:#6f6a60;--label:#696356;--faint:#726b5c;
  --line:#c8c1b2;--dimline:#b9b2a4;--hair:#e9e2d3;
  --bg:#f4f2ec;--card:#fdfdfb;--band:#f7f5ef;--hover:#eeece5;--hover2:#e6e4dc;
  --tri:#eef0ea;--soul:#f7ece9;--sel:#f5efe9;--link:#f0efe9;
  --red:#a02c26;--red-rgb:160,44,38;--env-good:#2f6b4f;--env-warn:#7d5410;--env-alt:#3a5570;--lu:#3d5a52;--lu-rgb:61,90,82;
  --quan:#6e5a2e;--quan-rgb:110,90,46;--ke:#3a5568;--ke-rgb:58,85,104;--ji:#a02c26;
  --br-good:#4c7a5c;--br-bad:#9c5b56;--on-accent:#fff;--gold:#a72c23;--panel2:#f8f3e9;--dim:#6f6a60;--good:#1f6f3f;--warn:#8a5a00;--cg-on:#14130f;--wx-metal:#8a6b1f;
  --tg-bi:#4e5d6b;--tg-shi:#55685c;--tg-cai:#6e5a2e;--tg-guan:#8a4a42;--tg-yin:#5d5570;
  --ink3:#726b5c;--shadow:0 1px 2px rgba(35,28,18,.05),0 18px 40px -30px rgba(35,28,18,.42);
  --glow:0 0 0 1px rgba(var(--lu-rgb),.25),0 0 12px rgba(var(--lu-rgb),.12)}
[data-mp-theme="dark"] :is(.pp,.mp-it,.mp-al,.mp-cg,.mp-cl,.mp-cli,.mp-kline,.mp-mb,.mp-mb-paper,.mp-nm,.mp-quick,.mp-cdiff,.mp-shadow,.mp-trace-card,.mp-trace-layer,.mp-prof,.mp-ty,.mp-wl,.mp-env,.mp-env-head){
  --ink:#eae5d9;--ink2:#d5cfc2;--muted:#aca598;--label:#a49c8e;--faint:#928b7e;
  --line:#514a3e;--dimline:#5f5849;--hair:#2f2b23;
  --bg:#131311;--card:#1f1f1c;--band:#26261f;--hover:#2c2c26;--hover2:#35352c;
  --tri:#2a2e28;--soul:#332521;--sel:#322d27;--link:#2c2b25;
  --red:#e08a7a;--red-rgb:224,138,122;--env-good:#6dc79a;--env-warn:#e0a860;--env-alt:#9aa2ea;--lu:#8fb8a8;--lu-rgb:143,184,168;
  --quan:#c9a96a;--quan-rgb:201,169,106;--ke:#8aadc0;--ke-rgb:138,173,192;--ji:#e08a7a;
  --br-good:#79c79a;--br-bad:#e09a8c;--on-accent:#14130f;--gold:#e2755f;--panel2:#221f18;--dim:#9b9488;--good:#67b98a;--warn:#d9a052;--wx-metal:#dcb273;
  --tg-bi:#93b7cf;--tg-shi:#8fbb9d;--tg-cai:#d3ae62;--tg-guan:#d98d84;--tg-yin:#b4a4d0;
  --ink3:#a9a193;--shadow:0 1px 2px rgba(0,0,0,.5),0 18px 40px -30px rgba(0,0,0,.9);
  --glow:0 0 0 1px rgba(var(--lu-rgb),.3),0 0 14px rgba(var(--lu-rgb),.16)}
.pp *{box-sizing:border-box}
.pp-grid{display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(4,minmax(150px,auto));gap:0;border:1px solid var(--line)}
.pp-cell{border-right:1px solid var(--line);border-bottom:1px solid var(--line);padding:7px 8px;display:flex;flex-direction:column;position:relative;min-height:150px;background:var(--bg);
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
.wx-wood{color:var(--lu)}.wx-fire{color:var(--red)}.wx-earth{color:var(--quan)}.wx-metal{color:var(--wx-metal)}.wx-water{color:var(--ke)}
.bz-zhuri{color:var(--red);font-weight:700}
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

.mp-hy-wrap{display:flex;gap:22px;flex-wrap:wrap;align-items:flex-start}
.mp-hy-box{border:1px solid var(--line);border-radius:10px;background:var(--card);padding:12px 16px 14px;min-width:250px}
.mp-hy-h{display:flex;align-items:baseline;gap:8px;margin-bottom:10px;font-family:system-ui,sans-serif}
.mp-hy-h b{color:var(--red);font-size:14px}
.mp-hy-h span{color:var(--muted);font-size:12px}
.mp-hy{display:flex;flex-direction:column;gap:6px}
.mp-hy-row{display:grid;grid-template-columns:18px 30px 128px 60px 54px 40px;gap:8px;align-items:center;font-size:13px;font-family:system-ui,sans-serif;padding:1px 0}
.mp-hy-sy{color:var(--red);font-size:12px;font-weight:700}
.mp-hy-nm{color:var(--muted);font-size:12px}
.mp-hy-gz{letter-spacing:.04em}
.mp-hy-lq{color:var(--ink2)}
.mp-hy-ls{color:var(--muted);font-size:12px}
.mp-hy-dn{color:var(--red);font-size:12px;font-family:system-ui,sans-serif}
.mp-hy-void{color:var(--faint)}
.mp-hy-row.hy-plain{grid-template-columns:34px 112px;gap:9px;padding:0}
.mp-mh-mini{display:flex;flex-direction:column;gap:4px}

.mp-mh{padding:16px}
.mp-mh-head{font-size:13px;color:var(--muted);margin-bottom:12px}
.mp-mh-main{display:flex;gap:18px;flex-wrap:wrap;align-items:flex-start}
.mp-hexbox{border:1px solid var(--line);border-radius:10px;background:var(--card);padding:12px 15px 13px}
.mp-hexbox.hb-mini{min-width:118px}
.mp-hexbox .hb-h{display:flex;justify-content:space-between;gap:10px;font-size:12px;letter-spacing:.14em;color:var(--muted);font-family:system-ui,sans-serif;margin-bottom:5px}
.mp-hexbox .hb-n{font-size:17px;font-weight:700;color:var(--red);margin-bottom:8px;letter-spacing:.04em}
.mp-hexbox.hb-mini .n{font-size:15px;margin-bottom:6px}
.mp-hexbox .hb-s{font-size:12px;color:var(--muted);margin-top:8px;font-family:system-ui,sans-serif}
.mp-trib{display:flex;flex-direction:column;gap:4px}
.mp-trib+.mp-trib{margin-top:8px;padding-top:8px;border-top:1px dotted var(--line)}
.mp-trib-h{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted);font-family:system-ui,sans-serif;margin-bottom:3px}
.mp-tritag{font-size:12px;padding:0 4px;border:1px solid var(--line);color:var(--muted);font-family:system-ui,sans-serif}
.mp-tritag.tritag-ti{color:var(--red);border-color:rgba(var(--red-rgb),.45);font-weight:700}
.mp-tritag.tritag-yong{color:var(--ke);border-color:rgba(var(--ke-rgb),.45)}
.mp-mh-rel{margin-top:12px;font-size:13.5px;font-family:system-ui,sans-serif;line-height:1.8}
.mp-mh-rel b{color:var(--muted);font-weight:400;margin-right:8px}
.mp-mh-rel .mh-lv{font-weight:700}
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
.mp-it-dtext{font-size:13px;line-height:1.9;text-align:justify}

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
.mp-it-stext{font-size:13px;line-height:1.9;color:var(--ink2);text-align:justify}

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
.mp-al-cell b{font-size:12.5px;color:var(--ink);font-weight:600;line-height:1.45;display:block}
.mp-al-row{margin:9px 0}
.mp-al-hours{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px}
.mp-al-hour{display:flex;align-items:baseline;gap:3px;border:1px solid var(--hair);border-radius:5px;padding:3px 6px;font-size:11px;color:var(--ink2);background:var(--band)}
.mp-al-hour i{font-style:normal;font-weight:600;color:var(--ink)}
.mp-al-hour em{font-style:normal;color:var(--muted)}
.mp-al-hour b{font-weight:500}
.mp-al-hour u{text-decoration:none;margin-left:auto;font-size:10.5px}
.mp-al-hour.good{border-color:var(--lu);color:var(--lu)}
.mp-al-hour.good i{color:var(--lu)}
.mp-al-hour.bad{border-color:var(--hair)}
.mp-al-hour.bad u{color:var(--ji)}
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

  .mp-hy-box{padding:10px 10px 12px}
  .mp-hy-row{grid-template-columns:12px 30px minmax(56px,1fr) 42px 38px 28px;gap:4px;font-size:11.5px}
  .mp-hy-row.hy-plain{grid-template-columns:28px minmax(56px,1fr);gap:6px}
}

@container (max-width:430px){
  .pp-cell{padding:2px 1px 3px}
  .pp-st.main{font-size:11px}
  .pp-st.good,.pp-st.bad,.pp-st.aux{font-size:10px}
  .pp-foot .ft-pn{font-size:10px}
  .pp-center .ct-t1{font-size:11px}
  .pp-center .ct-t2,.pp-center .ct-t4{font-size:10px}
  .mp-dl-sc-c{min-width:80px}

  .mp-hy-box{padding:10px 10px 12px}
  .mp-hy-row{grid-template-columns:12px 30px minmax(56px,1fr) 42px 38px 28px;gap:4px;font-size:11.5px}
  .mp-hy-row.hy-plain{grid-template-columns:28px minmax(56px,1fr);gap:6px}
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
.mp-it-dtext{font-size:13.5px;line-height:1.95;color:var(--ink2)}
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
`,o=window.__PP=window.__PP||{};o.CSS=s;const S="data:image/webp;base64,UklGRloFAABXRUJQVlA4TE0FAAAvj8AjAA8w//M///MfeLDs/p/bRlKpKQx7wi5Hm3O55RfY3smJNUEYHucdoq+b3YFwqTECxI287k3PsMe8bItozoFovsAakilA3ihRmKC/4FL9AFaRPekBIvoPwXHbSFIZEOCemT086fYf8MUpmUDIY8jVeg0FRwMe09zva3GaZZIkqwCXkSWZ1jibAx1WCdHXcpllUB4bAozPsd3KpVxhDZcYZCITLBbiVKYIlKMdLSvcwbnNpTvwtCC8Z6KsZeouuOIKLlpqDkE8TFyhceiHaaAwd3zi/tDjLapOSN4PmOdrvOWH9wIlK3aj8jjjumW2xMj4ga9FiWAwSOWNhh9oMcdr3cFI3miPo/ZouWwxH9PC9988GSiE5mNmDhD+i1fCrpJk5sDDxPBfrUOqysxKnbuQUmqsNPR8LMjMXHwgyqOTVCqYmYsKd/hcJE5o3IGnZIKEl6J8zeLA0WB8Lrdye6xX0HCJNc6AOKlLKfsMOIy47/t+GIYhcZZYZ6mFfZZkgtZyNABA/Ox4eQGsCwCw8H6/nALZuM1Bq0/WXO6e+Jn42RaA/l+eT9QOm03nmt8vARl2R8OYKlSbTsfvzy1Dy27zxBPizSUgdZ7nMe3+8SdcPiOBoyXW+n9n+xl4D5trvoaTIAhHEcXwejjvNA2H5GHSwwdPCI237uENlecU4xNVD5z7fnkYpgjotwTgccvcqbnEyAohfHMq7iFQdXyi4uAb3ve1CFWQFjEieOBzfuArYzQe46oV4ke+licqyE18wjlsek9gAQBSFRFFO7BNp6MbxoxYZeJaizoIf7nEJbYAAD3D/mzPwQFReoxVWaFAIA9c11zG5plLklB5djiMJVlAIDQnaqClrj+BhRU54sLS6WhLMMI4tqf11dq3fmjEcdsJfvbHLZcFxxPiA+fFG7Uin8Q7cK47fvkeMAXGURxXNdSmtmEcE/4h8ITcOt971mpmkx34HwUAo1Bqtp/twXu8IQhpTHHVMOXfamo0U/G9utGFaf4BPAE4Wt0F1GyGHTjQ0bX9XUiKY1DTfRjjGFWz+TJPAFWYBgCMH7RMmPd63NfOQ48lmaTIutwzjzDru5M3huby5KtPCAELVF5g98m+8R56diPD94liqumOr83JkeHwBnmViSeENqdLqlzRhPCXf6BZa2B2BvR4b9GQjaM4Ahhn5w3j8TBmVnzQjMLEJ723IHx/iSx7Q/0WsaEh/BdPa+6NCF5LlLWAIsSf7PUNvy76i7eW8l6WFopAXsUZPygPT2UajMY3CJUd5WFZSwsi0Ce7Q3sfAOLduvKsQBwBj/fOAdG/8vIgHY8RXzWxaWPFX/5yCcjjo3dXq2KN2RkmuC4gSnmyRKDyXBE89LgWpfAbTzAbmkbGBH8SEB+YplD3871qPHW38kjLVaGgJo0ncymuKJm6JMlrPL0NkQZGS/Oulv+zmgduAQXsrU3RLzGdZnJw4wahsrbJga1rkLVxnvgAFxcXuK8UYWdvf7ndAqsVsMe+ubkWkIMBgVA1t9u01iVZa27Ai1quoLCztyS2wFqj+CfO9vYm1QupAyVHEUXE/aFFKFfJ4ZCYvZEbgfx9inYP2NoAgMZm7y8vsmCg4hjU2P4Hp9Ms6Fp3ejPKrA5qBH/AZVgfW2AB+Xoa5Ihgz+Hc6KbuUEaoeJi4tkEzFFw8oKyZLxZYyEGY5oijnaxwl88XmMpu2B0iZpVMZCJKYxAORnWQtf2xBbDSusDsbG/OAJ7w9dG7r6eFytUfAJcRrvnaebmbujcYXQU8pnHo69deHaQBRRTZ5+1Y4ni1XK1Vvj/DF6YAAA==",ee="data:image/webp;base64,UklGRoAGAABXRUJQVlA4THQGAAAv48A4AA8w//M///MfeLDk/n8bWQ4dS45k7fRWtN67gMs5NgevDMw9LIcDzF7/CQQ4QYC2Dg30VdqlhuTYfQS3ioBrK2ESGyD4W1ChVJO8jOj/BGBV/n89xtjtMsUY68FBjDGmfE++zz3As+AsOGPsERxqQvl+7yLvupHbi3Hkh72PgrNzHLDBYh6Av80RV1oGqAOA1J5LjnQXllKpAlQT2VnsdoPF/Ir1M5SWFn1dDXvXwXVnOH5SKADACYB/Hw5LsHiJEUf0qIaaA8j8p8fiizIiQAQuDxzgmf8EVCNyHrDBYh6AGRSAB/zRA3gtAA8LlBfBYO9k4JnnnfnESDuHMcawmDPGbqdUcLZShR9aroKz7RLfd0YWbqi58q4zU3S+x4nXle/tPDmx6owUAHm86gC80ItEAMhhH2UXlgIgj1ejfNl5OcgN4J2BhThgoER5B8BiqEe6kW5Bjf4iBsiuhYU4YkCiQmQxRKtygKvGZV7mXoYKlKBNlRZHiMMc/j0vA49MdFggn5+pUo3Lg8y9DBXwJ7Qp6dRi10RrclAytDzzvYUo3sY+gUHmZajEYaQb6SCKZI65BJRDK/PgLH5OJdprtMiDRLU7RWtyUNKR6yCea1G8PVACQGnstTx8wnA9wL+PZ/n9z3E94BoA3cOW6hSB/ndD9xhVAYAHFGIOSlSTZBpKg97eRg5GFg71J2xVDtyMSLrHye8CfhicxZOFGuFjVxp7tw3IvOvQ15Dhk7ZmpJrUtsjLgfyucQPSvHxmMZwmks4g0z257UvXIc20OKCvLycv5x2nVoyG1r24Sy22RakanjXOIrXVRNe6TIsjRJHIA8+06yAOZsHjks3EEKUWoiijO2chbDWxYjS0KUwP0490AIwI1fYw0rXJOYy4iCFyqOah2o6tONEZ5H7KWSOO6OdlczojDhfUIp9jH1KLYcbkV3w0k4MSFbjSMtc9WA90Rr7w4rdlX896rnvFHiOeefFSL5PsdhFKCpIamZdPnL0OvN/K18KzvBxO0Vz+9Q3mR7vGZb4H+pHOuEzLYGRYsmG36/zMLwP8+3gCnjbs6494H6CA0bHJDfvK65jNQW7XcOUj/vqXXgdM2hlZaBmWff/bK8hXls1WrzAWMJcDN7sAtMj9QNH7rcv/DVuhjXhkkPl+pDMu06gN6kW/WQeMYcl8xjCbA9WAVDUu9wPwpdfxfiuplOSHNuIdJUr3me+Br9yiM1xpWbi+XsbPMCB6EeG/6IyM/NiakWpcB5CfaJ2FtNUCNWVcB3nYXBJNtdGxmliRg5wKPLtLLfqRrnUwkspdmKHF45SJitfFxdyldqqNqNxFq3JQArhMS9KiKFXDs8YpL44V6jFymeZXWhSJPPBMR4fNRbwNuKyRVIqiVA3fNY68sBVacKwaDW2SaaG0LErsXXbnMi8PVV+PdCNXWhZJpEfMZQxt+sMmpVIWJVq3a1zupa2GdmTFSAUo3XcG9PYworQoNOpPA2qcrUDlGP07pRKnkRWjXeAd5NGIAFkkynMYGSAPn7gVOXATPTyRBzxO0ft4muIAOtNnGuRQcwCd6QF5uJz8TGty4HoXUkCS/zlKFW52jXzt/in3wwkclOyKBJBXXhSJDDzTPNP93vX1ZZUj8oXucz+yaqQapwLID+SBRAWQl1SineGhfE8OlCgP5WXxOuo1vrqAfE9+TjmxIgclA5LOpLaCrVTgqnGkRV5uDyMdJZ0RjwY1l4Er7ZQWL18X845L9NjbA9LOpNbAVipwdedIi7zcRqtOKC0tROF3gau7VGmQF2EOf4Qo3DZwpUfcPHlc405abAu/C1w1KWmQ30XEGHsdZx5jyvfWYP82yGXaKS2Lsq/BoSY6g30y5/V19BwKzj4gLwG3axz9W1I5nCIHbHDmGTLXPSWySJTmSoNKeZj1fIm+pPz+CdcqXFNzQ/egUp1G2O0GZ54yvfLiZSILl+lUafHSof5UeADwdLoB8H4LCj8HcJqBZ3Sv4HfhmsKf8IBTqTBHXGlZuG2RKJ/CYK9l+HQ47wQF5H6Xl7vgf9ik9sFROZymlEfmxcu3t4XLdNqZnnRfr/H6ghfRrnDZ3Ug5AWxw5qk2RbUNQHujAnIvUc0yIhgRgJorj8zLYNbZzEuxpBpjjDGceUL51FagcmiBFjCSStRzxKMBvT3UgIkKNkITxyV6BIyxW+VTW4HKGVSOrfn/PA==",Q="2026-12-09",ie=e=>String(e).padStart(2,"0");function se(e){const n=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(e||""));if(!n)return!1;const i=Number(n[1]),l=Number(n[2]),r=Number(n[3]);if(l<1||l>12||r<1)return!1;const m=[31,i%4===0&&i%100!==0||i%400===0?29:28,31,30,31,30,31,31,30,31,30,31];return r<=m[l-1]}function oe(e){const n=/^(\d{4})\s*[年./-]\s*(\d{1,2})\s*[月./-]\s*(\d{1,2})\s*日?$/.exec(String(e||"").trim());if(!n)return"";const i=`${n[1]}-${ie(n[2])}-${ie(n[3])}`;return se(i)?i:""}function qe(e){const n=String(e||"").trim();if(/^\d{0,4}(-\d{0,2}){0,2}$/.test(n))return n;if(/[年月日/.]/.test(n)){const l=oe(n);if(l)return l}const i=n.replace(/\D/g,"").slice(0,8);return i.length<=4?i:i.length<=6?`${i.slice(0,4)}-${i.slice(4)}`:`${i.slice(0,4)}-${i.slice(4,6)}-${i.slice(6)}`}function Ae(e){try{return JSON.parse(window.localStorage.getItem(e)||"null")}catch{return null}}function Ye(e,n){try{window.localStorage.setItem(e,JSON.stringify(n))}catch{}}function Oe(e){let n=2166136261;for(let i=0;i<e.length;i+=1)n^=e.charCodeAt(i),n=Math.imul(n,16777619)>>>0;return(n>>>0).toString(36)}function Ie(e){const n=new Date(e);if(Number.isNaN(n.getTime()))return"";const i=r=>new Date(r.getFullYear(),r.getMonth(),r.getDate()).getTime(),l=Math.round((i(new Date)-i(n))/864e5);return l<=0?"今天":l===1?"昨天":`${ie(n.getMonth()+1)}-${ie(n.getDate())}`}function P(){const e=new Date;return{date:`${e.getFullYear()}-${ie(e.getMonth()+1)}-${ie(e.getDate())}`,time:`${ie(e.getHours())}:${ie(e.getMinutes())}`}}o.isoDateOk=se,o.normalizeDateText=oe,o.maskDateText=qe,o.storeGet=Ae,o.storeSet=Ye,o.hash36=Oe,o.dayLabel=Ie,o.nowParts=P;const B=".mp-askfree,.mp-askbox,.mp-askblock,.mp-askonly,.mp-seat";o.ASK_FREE=B,o.lockParams=function(e,n){if(!e||!e.querySelectorAll)return 0;let i=0;return e.querySelectorAll("input, select, textarea").forEach(l=>{if(l.closest(B)){l.disabled=!1,l.readOnly=!1;return}l.tagName==="SELECT"||l.type==="checkbox"||l.type==="radio"||l.type==="button"?l.disabled=!!n:l.readOnly=!!n,i++}),i};const G={主星:"main",吉星:"good",煞星:"bad",辅星:"aux",杂曜:"minor"},Z={禄:"lu",权:"quan",科:"ke",忌:"ji"},ne=new Set(["三台","八座","恩光","天贵"]),Le={庙:"good",旺:"good",得:"mid",利:"mid",平:"mid",不:"bad",陷:"bad"},_e={巳:[1,1],午:[1,2],未:[1,3],申:[1,4],辰:[2,1],酉:[2,4],卯:[3,1],戌:[3,4],寅:[4,1],丑:[4,2],子:[4,3],亥:[4,4]},Xe={乾:[1,1,1],兑:[1,1,0],离:[1,0,1],震:[1,0,0],巽:[0,1,1],坎:[0,1,0],艮:[0,0,1],坤:[0,0,0]},It=["初爻","二爻","三爻","四爻","五爻","上爻"],t=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"),jt=(e,n,i)=>{const h=Math.round(43),v=e?`<rect x="0" y="${2.5}" width="104" height="7" rx="${1.6}" fill="currentColor"/>`:`<rect x="0" y="${2.5}" width="${h}" height="7" rx="${1.6}" fill="currentColor"/><rect x="${h+18}" y="${2.5}" width="${104-h-18}" height="7" rx="${1.6}" fill="currentColor"/>`;return`<svg class="mp-hex${n?" hex-on":""}${i?" "+i:""}" viewBox="0 0 104 12" preserveAspectRatio="none" aria-hidden="true" focusable="false">${v}</svg>`},Ra={木:"M6 1.6V10.8M6 5.2 2.6 2.2M6 7.4 9.4 4.4",火:"M6 1.4C7.6 3.6 9.2 5.4 9.2 7.6A3.2 3.2 0 0 1 2.8 7.6C2.8 5.4 4.4 3.6 6 1.4Z",土:"M1.6 9.6h8.8M6 2.4v7.2M3.4 5.6h5.2",金:"M6 1.2 10.6 6 6 10.8 1.4 6Z",水:"M1.4 7.2C2.9 4.2 4.5 10.2 6 7.2 7.5 4.2 9.1 10.2 10.6 7.2"},mt=e=>{const n=Ra[e];return n?`<svg class="mp-wxi" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="${n}" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`:""},Da=e=>`<svg class="mp-trig" viewBox="0 0 14 10" aria-hidden="true" focusable="false">${(Xe[e]||[0,0,0]).slice().reverse().map((l,r)=>{const c=r*4;return l?`<rect x="0" y="${c}" width="14" height="2" rx="0.6" fill="currentColor"/>`:`<rect x="0" y="${c}" width="5.6" height="2" rx="0.6" fill="currentColor"/><rect x="8.4" y="${c}" width="5.6" height="2" rx="0.6" fill="currentColor"/>`}).join("")}</svg>`;o._hexBar=jt,o._wxIcon=mt,o._triGlyph=Da;function ha(e,n,i){return!e||!e.length?"":e.map(l=>{const r=G[l.type]||"aux",c=l.mutagen?`<i class="pp-m ${Z[l.mutagen]}">${l.mutagen}</i>`:"",m=n&&n[l.name],p=m?`<i class="pp-m view ${Z[m]}">${m}</i>`:"",u=l.brightness?`<em class="pp-b ${Le[l.brightness]||"mid"}">${l.brightness}</em>`:"",h=l.inTemple?'<em class="pp-b good">庙</em>':"",v=i&&i[l.name]?ba(i[l.name],l.name):"",k=ne.has(l.name)?" st-sbg":"";return`<span class="pp-st ${r}${k}">${v}${l.name}${u}${h}${c}${p}</span>`}).join("")}function sn(e){const n=[];for(let i=0;i<6;i++)n.push(e+i*12);return n.join(",")}const bt=["命宫","兄弟","夫妻","子女","财帛","疾厄","迁移","交友","官禄","田宅","福德","父母"],Je=["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"],De=e=>(e%12+12)%12,on=(e,n)=>e!==n&&[De(n+4),De(n+8),De(n+6)].includes(e);function Qt(e,n,i,l,r,c,m,p){const u=_e[e.branch]||[1,1],h=Je.indexOf(e.branch),v=["pp-cell"];h===n?v.push("pp-soul"):on(h,n)&&v.push("pp-tri"),e.isBody&&v.push("pp-shen"),p&&e.branch===p&&v.push("pp-laiyin"),u[0]===4&&v.push("pp-lastrow"),u[1]===4&&v.push("pp-lastcol");const k=e.shensha||{},w=bt[De(n-h)];let M="";if(h===n&&l){const L=R=>(G[R.type]||"")==="main";if(!(e.stars||[]).some(L)){const R=l.find(K=>Je.indexOf(K.branch)===De(h+6)),pe=R?(R.stars||[]).filter(L):[];pe.length&&(M=`<div class="pp-borrow" title="命宫无主星，借对宫（迁移宫）主星">借 ${pe.map(K=>K.name).join(" ")}</div>`)}}return`<div class="${v.join(" ")}" data-pi="${h}" data-view="${i}" role="button" tabindex="0" aria-expanded="false" style="grid-row:${u[0]};grid-column:${u[1]}">
      <div class="pp-stars">${ha(e.stars,r,xa(e))}</div>
      ${M}
      <div class="pp-ages">${sn(e.xiaoxian.age)}</div>
      ${rn(e,c)}
      ${ea(e,m)}
      <div class="pp-foot">
        <div class="ft-l">
          <span class="ft-dx"><span class="pp-ss-txt">${k.boshi}</span> ${e.daxian.start}-${e.daxian.end}</span>
          <span class="pp-ss-txt">${k.jiangqian}</span>
          <span class="pp-ss-txt">${k.suiqi}</span>
        </div>
        <div class="ft-r">
          <span class="pp-ss-txt">${k.changsheng}</span>
          <span>${e.ganzhi}</span>
          <span class="ft-pn">${w}</span>
        </div>
      </div>
    </div>`}function ba(e,n){return`<span class="pp-zha ${Z[e]}" title="自化${t(e)}：${t(n)}·宫干化回本宫"><svg class="z-a" viewBox="0 0 22 9" role="img" aria-label="自化${t(e)}">
        <path class="z-shaft" d="M1 7C6.6 7 11.4 5.6 17.2 3.2"/>
        <path class="z-head" d="M20.2 2 17.8 4.9 16.6 1.9Z"/>
      </svg></span>`}o._zhaMark=ba;function xa(e){const n={};for(const i of e.selfHua||[])!i||!i.star||!Z[i.type]||n[i.star]||(n[i.star]=i.type);return n}function rn(e,n){const i=n&&n[e.branch]||[];if(!i.length)return"";const l=i.map(r=>`<i class="${Z[r.type]||""}" title="${t(r.star)}化${t(r.type)}">${t(r.type)}<em>→${t(r.palace||"未上盘")}</em></i>`).join("");return`<div class="pp-fx">${t(e.ganzhi)}宫干 ${l}</div>`}function ea(e,n){const i=n&&n[e.branch]||null;return i?`<div class="pp-hs">${Object.entries(i).map(([r,c])=>`<i>${t(r)}<em>${t(c)}</em></i>`).join("")}</div>`:""}function Bt(e){try{const n=window.Engine||window.__PP&&window.__PP.Engine;if(!n||!n.buildBazi||!e.input)return"";const i=n.buildBazi({year:e.input.year,month:e.input.month,day:e.input.day,hour:e.input.hour,minute:e.input.minute,gender:e.input.gender,trueSolar:!1});return["year","month","day","hour"].map(l=>i.pillars[l].ganzhi).join(" ")}catch{return""}}function Tn(e){try{const n=window.Engine||window.__PP&&window.__PP.Engine;return!n||!n.buildBazi||!e.input?null:n.buildBazi({year:e.input.year,month:e.input.month,day:e.input.day,hour:e.input.hour,minute:e.input.minute,gender:e.input.gender,trueSolar:!1}).pillars.day.stem}catch{return null}}o.ziweiHTML=function(e){const n=Je.indexOf(e.soul.branch),i=e.liunian&&e.liunian[0]||null,l=i?i.age:1,r=e.palaces.find(z=>l>=z.daxian.start&&l<=z.daxian.end)||e.palaces[0],c=Je.indexOf(r.branch),m=i?Je.indexOf(i.lifePalace.branch):n,p=z=>{const A={};for(const C of z||[])C&&C.star&&(A[C.star]=C.type);return A},u=(e.daxianList||[]).find(z=>z.branch===r.branch)||null,h={da:p(u&&u.mutagenHits),ln:p(i&&i.mutagenHits)},v={};for(const z of e.daxianList||[])v[z.branch]=z.mutagenHits||[];const k=(()=>{const z=Tn(e);if(!z)return null;const A=(e.daxianList||[]).find(be=>be.stem===z);if(!A)return null;const C={};for(const be of e.palaces)for(const ue of be.stars||[])ue.name in C||(C[ue.name]=be.branch);return{stem:z,items:(A.mutagenHits||[]).map(be=>({type:be.type,star:be.star,branch:C[be.star]||null,palace:C[be.star]?(e.palaces.find(ue=>ue.branch===C[be.star])||{}).palace:null}))}})();let w=null;if(i){w={};for(const[z,A]of Object.entries(i))/^(流|年解)/.test(z)&&typeof A=="string"&&Je.includes(A)&&(w[A]=w[A]||{},w[A][z]=A)}const M={da:u&&u.yunStars?(()=>{const z={};for(const[A,C]of Object.entries(u.yunStars))(z[C]=z[C]||{})[A]=C;if(u.yunSuiqi)for(const[A,C]of Object.entries(u.yunSuiqi))(z[C]=z[C]||{})[A]=C;if(u.yunJiangqian)for(const[A,C]of Object.entries(u.yunJiangqian))(z[C]=z[C]||{})[A]=C;return z})():null,ln:w};if(e.liunian&&e.liunian.length){const z=e.liunian.find(A=>A.ganzhi===(e._lnSel||e.liunian[0].ganzhi))||e.liunian[0];if(z.lnSuiqi)for(const[A,C]of Object.entries(z.lnSuiqi))(w[C]=w[C]||{})[A]=C;if(z.lnJiangqian)for(const[A,C]of Object.entries(z.lnJiangqian))(w[C]=w[C]||{})[A]=C}const L=(z,A)=>e.palaces.map(C=>Qt(C,z,A,e.palaces,h[A]||null,v,M[A]||null,e.laiyin&&e.laiyin.branch)).join(""),R=(z,A)=>`<div class="pp-center">
        ${A==="da"?`<div class="ct-t1">大限 ${r.ganzhi}　${r.daxian.start}-${r.daxian.end}岁</div>`:A==="ln"&&i?`<div class="ct-t1">流年 ${i.ganzhi}　${i.age}岁</div>`:`<div class="ct-t1">${e.daxian.rule.slice(0,2)}　${e.bureau.name}</div>`}
        <div class="ct-t2">公历 ${e.input.year}-${String(e.input.month).padStart(2,"0")}-${String(e.input.day).padStart(2,"0")} ${String(e.input.hour).padStart(2,"0")}:${String(e.input.minute).padStart(2,"0")}</div>
        <div class="ct-t2">农历 ${e.lunar.year}年${e.lunar.isLeap?`闰${e.lunar.monthRaw||e.lunar.month}`:e.lunar.month}月${e.lunar.day}日${e.hourBranch}时${e.lunar.isLeap&&e.lunar.monthRaw&&e.lunar.month!==e.lunar.monthRaw?`（按${e.lunar.month}月起盘）`:""}</div>
        ${Bt(e)?`<div class="ct-t3">${Bt(e)}</div>`:""}
        ${e.nonJieqi?`<div class="ct-t3 ct-t3nj" title="${t(e.nonJieqi.note)}">${e.nonJieqi.year} ${e.nonJieqi.month} ${e.nonJieqi.day} ${e.nonJieqi.hour}<em class="nj-tag">非节气</em></div>`:""}
        <div class="ct-t4">命主 ${e.lifeMaster}${e.lifeMasterNote?`<span class="pp-dim" title="${t(e.lifeMasterNote)}">＊</span>`:""}　身主 ${e.bodyMaster}${e.bodyMasterNote?`<span class="pp-dim" title="${t(e.bodyMasterNote)}">＊</span>`:""}</div>
        <div class="ct-t4">命宫 ${e.soul.branch}　身宫 ${e.body.branch}　五行局 ${e.bureau.name}</div>
        <div class="ct-t4">子年斗君 ${e.doujun?e.doujun.zinian:"—"}　流年斗君 ${i&&i.doujun?i.doujun:"—"}</div>
        <div class="ct-t4">紫微 ${e.ziwei}　天府 ${e.tianfu}　${A==="da"?"大限命宫 "+Je[c]:A==="ln"?"流年命宫 "+Je[m]:"本命命宫 "+e.soul.branch}</div>
        ${A==="da"||A==="ln"?`<div class="ct-t4 pp-viewhua">${A==="da"?"大限":"流年"}四化　${(A==="da"?h.da:h.ln)&&Object.keys(A==="da"?h.da:h.ln).length?Object.entries(A==="da"?h.da:h.ln).map(([be,ue])=>`${be}化${ue}`).join("　"):'<span class="pp-dim">未飞四化</span>'}</div>`:""}
        <div class="pp-legend"><span class="pp-m lu">禄</span><span class="pp-m quan">权</span><span class="pp-m ke">科</span><span class="pp-m ji">忌</span><span>实心=生年四化　空心=大限/流年四化　箭头=自化　红框=命宫　浅底=三方四正</span></div>
      </div>`,pe=z=>{const A=z==="da"?`大限 ${r.ganzhi}`:z==="ln"&&i?`流年 ${i.ganzhi}`:"本命",C=(Bt(e)||"").split(" ")[0]||"";return`<div class="pp-cal"><b class="cal-sc"></b><span class="cal-sep">·</span><span>${A}</span>${C?`<span class="cal-sep">·</span><span>${e.input.year} ${C}</span>`:""}</div>`},K=(z,A,C)=>`<div class="pp-body ${z}" data-view="${C}" data-soul="${A}">${pe(C)}<div class="pp-grid">${L(A,C)}${R(A,C)}</div><div class="pp-detail"></div></div>`,U=e.changqu,X=U?`<div class="pp-chips">
      <span class="pp-chip">昌 ${U.wenchang.branch}（${U.wenchang.palace}）</span>
      <span class="pp-chip">曲 ${U.wenqu.branch}（${U.wenqu.palace}）</span>
      <span class="pp-chip">${U.relation}</span>
      <span class="pp-chip">入命三方 ${U.inSoulSanfang?"是":"否"}</span>
      <span class="pp-chip ${U.absorb.label==="杂"?"warn":"ok"}">吸收·${U.absorb.label}</span>
    </div>`:"",te=(e.patterns||[]).length?`<div class="pp-chips">${e.patterns.map(z=>{const A=z.status==="broken"&&Array.isArray(z.breaks)&&z.breaks.length,C=`${z.evidence||""}${A?`；破格：${z.breaks.join("；")}`:""}`;return`<span class="pp-chip ${A?"broken":z.tone==="good"?"ok":z.tone==="bad"?"warn":""}" title="${t(C)}">${z.name}${A?"（破格）":""}</span>`}).join("")}</div>`:"",D=(e.daxianList||[]).length?`<div class="pp-chips">${e.daxianList.slice(0,8).map(z=>`<span class="pp-chip" title="${t(`${z.ganzhi} 宫干四化：`+z.mutagenHits.map(A=>`${A.star}化${A.type}→${A.palace||"未上盘"}`).join("、"))}">${z.branch} ${z.ages[0]}-${z.ages[1]}</span>`).join("")}</div>`:"",O=i&&i.mutagenHits&&i.mutagenHits.length?`<div class="pp-chips">${i.mutagenHits.map(z=>`<span class="pp-chip ${z.type==="忌"?"warn":z.type==="禄"?"ok":""}">${z.star}化${z.type}→${z.palace||"未上盘"}</span>`).join("")}</div>`:"",ae=e.zuoyao,y=ae?ae.placed&&ae.placed.length?`<div class="pp-sec"><div class="pp-sec-h">杂曜全表 · 已排 ${ae.placed.length} 颗（${ae.starTotal} 颗盘）</div>
        <div class="pp-chips">${ae.placed.map(z=>`<span class="pp-chip${z.inTemple?" ok":""}" title="${t(z.meaning||"")}">${t(z.name)} ${t(z.branch)}（${t(z.palace)}）${z.inTemple?"·庙":""}</span>`).join("")}</div>
        <details class="pp-zy"><summary>逐颗安星诀（${ae.placed.length} 条 · 出多处近代通行辑本并核，属通行说，不是《全书》原文）</summary><div class="pp-zy-v">${t(ae.verses).replace(/\n/g,"<br>")}</div></div></details>
        ${ae.skipped&&ae.skipped.length?`<div class="pp-zy-s">${ae.skipped.map(z=>t(z)).join("")}</div>`:""}</div>`:`<div class="pp-sec"><div class="pp-sec-h">杂曜 · 本盘 ${ae.starTotal} 颗（通行简盘）</div>
        <div class="pp-zy-s">开「杂曜全表」追加十二颗：解神·天巫·天月·阴煞（生月）／天官·天福·天厨（生年干）／蜚廉·天德·年解（生年支）／天才（命宫＋生年支）·天寿（身宫＋生年支）。${ae.skipped&&ae.skipped.length?`不另立：${ae.skipped.map(z=>t(z)).join("")}`:""}</div></div>`:"",He=e.flyChains?(()=>{const z=["禄","权","科","忌"].map(A=>{const C=e.flyChains[A];if(!C||!C.steps.length)return"";const be=C.path.map(Ne=>String(Ne).replace(/宫$/,"")).join("→"),ue=C.steps.map(Ne=>`${Ne.from}（${Ne.fromStem}）化${A}${Ne.star}→${Ne.to}`).join("；");return`<span class="pp-chip ${A==="忌"?"warn":A==="禄"?"ok":""}" title="${t(ue)}">飞${A} ${t(be)}${C.closed?"↺":""}</span>`}).join("");return z?`<div class="pp-chips">${z}</div>`:""})():"",Te=e.flyComposite&&Array.isArray(e.flyComposite.labels)&&e.flyComposite.labels.length?`<div class="pp-chips">${e.flyComposite.labels.map(z=>{const A=/忌/.test(z)?"warn":/自化/.test(z)?"":"ok",C=de=>String(de).replace(/^.*?会/,"").replace(/^禄忌同宫/,"").replace(/自化$/,""),be=(e.flyComposite.targets||[]).find(de=>de.palace===C(z)),ue=be?be.incoming.map(de=>`${de.from}化${de.type}${de.star}`).join("、"):e.flyComposite.note;return`<span class="pp-chip ${A}" title="${t(ue)}">三方四正 ${t(z)}</span>`}).join("")}</div>`:"",Se=e.flow,Me=Se?(()=>{const z=ue=>(ue.mutagenHits||[]).length?ue.mutagenHits.map(de=>`<i>${de.star}化${de.type}<em>→${de.palace||"未上盘"}</em></i>`).join(""):'<i class="dim">宫干无四化</i>',A=(ue,de,Ne,f)=>`<div class="flow-row" data-t="${ue}"><b>${de}</b><span class="flow-p"><span class="flow-k">${Ne.ganzhi||"—"}　落${Ne.palace||"未上盘"}（${Ne.branch}）</span>${f?`<em class="flow-same">${f}</em>`:""}</span><span class="flow-m">${z(Ne)}</span></div>`,be=Se.day.branch===Se.month.branch?"（日数走满一圈，故同宫）":"";return`<div class="pp-flow">
        <div class="flow-row"><b>基准</b><span class="flow-p">${Se.asOf.solar}</span><span class="flow-m">农历 ${Se.asOf.lunar}　流年 ${Se.asOf.yearGanzhi}（斗君 ${Se.year.doujun}）</span></div>
        ${A("month",`流月 ${Se.month.index} 月`,Se.month)}
        ${A("day",`流日 ${Se.day.index} 日`,Se.day,be)}
        ${A("hour",`流时 ${Je[Se.hour.hourIndex]}时`,Se.hour)}
      </div>`})():"";return o._zw=e,o.briefHTML(e)+`<div class="pp">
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
      ${Se?'<input type="checkbox" id="ppm-t-month" class="pp-r"><input type="checkbox" id="ppm-t-day" class="pp-r"><input type="checkbox" id="ppm-t-hour" class="pp-r">':""}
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
      ${Se?`<div class="pp-modes pp-time">
        <label for="ppm-t-month">＋流月</label><label for="ppm-t-day">＋流日</label><label for="ppm-t-hour">＋流时</label>
        <span class="pp-soon">要落到这个月这几天，再往下一层</span>
      </div>`:""}
      <div class="pp-modes pp-schools">
        <label for="ppm-sc-sihe">四化</label><label for="ppm-sc-feixing">飞星</label><label for="ppm-sc-sanhe">三合</label>
      </div>
      ${K("ben",n,"ben")}
      ${K("da",c,"da")}
      ${K("ln",m,"ln")}
      ${(()=>{if(!k)return"";const z={禄:"rl",权:"rq",科:"rk",忌:"rj"},A=k.items.map(C=>`<i><em class="${z[C.type]||""}">${C.type}</em>${t(C.star)}<em>${t(C.branch||"?")}${C.palace?`·${t(C.palace)}`:""}</em></i>`).join("");return`<div class="pp-rigan"><b>日干${t(k.stem)}四化</b>${A}</div>`})()}      ${(()=>{if(!k)return"";const z={禄:"rl",权:"rq",科:"rk",忌:"rj"},A=k.items.map(C=>`<i><em class="${z[C.type]||""}">${C.type}</em>${t(C.star)}<em>${t(C.branch||"?")}${C.palace?`·${t(C.palace)}`:""}</em></i>`).join("");return`<div class="pp-rigan"><b>日干${t(k.stem)}四化</b>${A}</div>`})()}
      <div class="pp-zhlegend">自化图示　<span class="z-lu">${o._zhaMark("禄","本宫")}禄</span><span class="z-quan">${o._zhaMark("权","本宫")}权</span><span class="z-ke">${o._zhaMark("科","本宫")}科</span><span class="z-ji">${o._zhaMark("忌","本宫")}忌</span></div>
      <div class="pp-flywrap">${He}${Te}</div>
      ${Me}
    </div>${X}${te}${D}${O}${y}`};function va(e){return e.length?e.map(n=>{const i=G[n.type]||"aux",l=n.brightness?`<em class="dt-br ${Le[n.brightness]||"mid"}">${n.brightness}</em>`:"",r=n.inTemple?'<em class="dt-br good">庙</em>':"",c=n.mutagen?`<i class="pp-m ${Z[n.mutagen]}">${n.mutagen}</i>`:"";return`<span class="dt-st ${i}">${n.name}${l}${r}${c}</span>`}).join(""):'<span class="dt-empty">无</span>'}function Ut(e,n){const i=o._zw;if(!i)return"";const l=D=>i.palaces.find(O=>Je.indexOf(O.branch)===D),r=l(e)||i.palaces.find(D=>Je.indexOf(D.branch)===e);if(!r)return"";const c=Je.indexOf(r.branch),m=bt[De(n-c)],p=r.shensha||{},u=r.stars.filter(D=>D.type==="主星"),h=r.stars.filter(D=>D.type==="吉星"||D.type==="辅星"),v=r.stars.filter(D=>D.type==="煞星"),k=r.stars.filter(D=>!["主星","吉星","辅星","煞星"].includes(D.type)),w=(r.selfHua||[]).length?r.selfHua.map(D=>`<span class="dt-self">${ba(D.type,D.star||"本宫")}${t(D.star||"")}</span>`).join(""):'<span class="dt-empty">无</span>',M=[De(c+4),De(c+8),De(c+6)].map(D=>{const O=l(D),ae=bt[De(n-D)],y=O?O.stars.filter(Te=>Te.type==="主星").map(Te=>Te.name).join("、"):"",He=D===De(c+6)?"对宫":"三合";return`<span class="dt-st">${ae}[${Je[D]}]<b>${y||"无主星"}</b><em>${He}</em></span>`}).join(""),L=l(De(c+6)),R=L?L.stars.filter(D=>D.type==="主星"):[],pe=u.length?va(u):`<span class="dt-empty">无主星</span><span class="dt-tri">　借对宫 <b>${R.length?R.map(D=>D.name).join("、"):"亦无主星"}</b></span>`,K=(D,O)=>`<div class="dt-dr"><span class="dt-k">${D}</span><div class="dt-v">${O}</div></div>`,U=bt.length,X=De(n-c),te=bt.map((D,O)=>{const ae=De(c+(O-X+U)%U);return`<span class="dt-st">${bt[O]}[${Je[ae]}]</span>`}).join("");return`<div class="dt-dh">
        <b>${m}</b><span>${r.branch}宫 · ${r.ganzhi}</span>
        <span>大限 ${r.daxian.start}-${r.daxian.end}</span>
        <span>小限起 ${r.xiaoxian.age} 岁</span>
        ${r.isBody?"<span>· 身宫</span>":""}
        <span class="dt-x" data-pp-close="1">收起</span>
      </div>
      ${K("主星",pe)}
      ${K("吉辅",va(h))}
      ${v.length?K("煞星",va(v)):""}
      ${k.length?K("杂曜",va(k)):""}
      ${K("宫干四化",w)}
      ${K("十二神",`<span class="dt-tri">长生 ${p.changsheng||"—"}　博士 ${p.boshi||"—"}　将前 ${p.jiangqian||"—"}　岁前 ${p.suiqi||"—"}</span>`)}
      ${K("三方四正",`<span class="dt-tri">${M}</span>`)}
      ${K("太极转换",`<span class="dt-tri dt-taiji">以${m}[${r.branch}]立太极${te}</span>`)}
      <div class="hint">三方四正在盘上已同步标出（浅红描边）。再点一次本宫可收起。</div>`}function Gt(e){e.querySelectorAll(".pp-cell.pp-sel,.pp-cell.pp-link").forEach(n=>{n.classList.remove("pp-sel"),n.classList.remove("pp-link")}),e.querySelectorAll('.pp-cell[aria-expanded="true"]').forEach(n=>n.setAttribute("aria-expanded","false"))}const pn={};function ln(e,n){ta(e);const i=e.querySelector(".pp-grid");if(!i)return;const l=[n,(n+6)%12,(n+4)%12,(n+8)%12],r=u=>{const h=e.querySelector('.pp-cell[data-pi="'+u+'"]');if(!h)return null;const v=Number(h.style.gridRow),k=Number(h.style.gridColumn),w=Math.min(75,Math.max(25,(v-.5)*25));return k===1?[25,w]:[75,w]},c=l.map(r);if(c.some(u=>!u))return;const m=document.createElementNS("http://www.w3.org/2000/svg","svg");m.setAttribute("class","pp-sf"),m.setAttribute("viewBox","0 0 100 100"),m.setAttribute("preserveAspectRatio","none");const p=(u,h,v,k)=>{const w=document.createElementNS("http://www.w3.org/2000/svg","line");w.setAttribute("x1",u),w.setAttribute("y1",h),w.setAttribute("x2",v),w.setAttribute("y2",k),m.appendChild(w)};p(c[0][0],c[0][1],c[1][0],c[1][1]),p(c[1][0],c[1][1],c[2][0],c[2][1]),p(c[2][0],c[2][1],c[3][0],c[3][1]),p(c[3][0],c[3][1],c[0][0],c[0][1]);for(let u=0;u<4;u++){const h=document.createElementNS("http://www.w3.org/2000/svg","circle");h.setAttribute("cx",c[u][0]),h.setAttribute("cy",c[u][1]),h.setAttribute("r",u===0?.9:.7),u===0&&h.setAttribute("style","fill:var(--red);opacity:.85"),m.appendChild(h)}i.style.position="relative",i.appendChild(m)}function ta(e){const n=e.querySelector("svg.pp-sf");n&&n.remove()}const ya=["ppm-d-ss","ppm-d-sbg","ppm-d-zha","ppm-d-ages","ppm-d-sizhu","ppm-d-rigan","ppm-d-njq","ppm-d-tjz","ppm-d-small","ppm-d-shen","ppm-d-hua","ppm-d-sf","ppm-d-laiyin","ppm-d-zha-bold","ppm-d-bad-ink","ppm-d-bold","ppm-d-hs"],Ct={simple:["ppm-d-hua","ppm-d-shen"],std:["ppm-d-ss","ppm-d-sbg","ppm-d-zha","ppm-d-ages","ppm-d-sizhu","ppm-d-small","ppm-d-shen","ppm-d-hua","ppm-d-sf","ppm-d-laiyin"],expert:ya.slice()};function dn(e,n){const i=Ct[e];if(!i||typeof document>"u")return!1;const l=n&&n.querySelector?n:document;return ya.forEach(r=>{const c=l.querySelector("#"+r);c&&(c.checked=i.indexOf(r)>=0)}),l.querySelectorAll("[data-pp-preset]").forEach(r=>{r.classList.toggle("on",r.getAttribute("data-pp-preset")===e)}),!0}o.DISP_PRESETS=Ct,o.DISP_ALL=ya,o.applyDispPreset=dn;function aa(){if(aa.done||typeof document>"u"||!document.addEventListener)return;aa.done=!0;const e=n=>{const i=n.closest(".pp-body");if(!i)return;const l=i.querySelector(".pp-detail");if(!l)return;if(n.classList.contains("pp-sel")){Gt(i),ta(i),l.classList.remove("open"),l.innerHTML="";return}Gt(i);const r=Number(n.dataset.pi),c=Number(i.dataset.soul);ln(i,r),i.querySelectorAll(".pp-cell").forEach(p=>{const u=Number(p.dataset.pi);(u===De(r+4)||u===De(r+8)||u===De(r+6))&&p.classList.add("pp-link")}),n.classList.add("pp-sel"),n.setAttribute("aria-expanded","true"),l.innerHTML=Ut(r,c),l.classList.add("open")};document.addEventListener("click",n=>{const i=n.target,l=i&&i.closest?i.closest("[data-pp-preset]"):null;if(l){dn(l.getAttribute("data-pp-preset"),l.closest(".pp"));return}if(i&&i.closest&&i.closest("[data-pp-close]")){const c=i.closest(".pp-body");if(c){Gt(c),ta(c);const m=c.querySelector(".pp-detail");m&&(m.classList.remove("open"),m.innerHTML="");return}}const r=i&&i.closest?i.closest(".pp-cell[data-pi]"):null;r&&e(r)}),document.addEventListener("keydown",n=>{if(n.key!=="Enter"&&n.key!==" ")return;const i=n.target&&n.target.closest?n.target.closest(".pp-cell[data-pi]"):null;i&&(n.preventDefault(),e(i))}),document.addEventListener("change",n=>{const i=n.target;if(!i||!i.id||ya.indexOf(i.id)<0)return;const l=i.closest?i.closest(".pp"):null;l&&l.querySelectorAll("[data-pp-preset]").forEach(r=>r.classList.remove("on"))})}o.bindZiwei=aa,o._palaceDetailHTML=Ut,aa();function ut(e,n){const i=n||{},l=e.slice().sort((r,c)=>c.position-r.position);return i.plain?l.map(r=>`<div class="mp-hy-row hy-plain">
        <span class="mp-hy-nm">${r.name||It[r.position-1]}</span>
        ${jt(r.yinYang==="阳",r.moving)}
      </div>`).join(""):l.map(r=>{const c=r.yinYang==="阳",m=i.shiYing?r.position===i.shi?'<span class="mp-hy-sy">世</span>':r.position===i.ying?'<span class="mp-hy-sy">应</span>':"<span></span>":"<span></span>",p=r.moving?`<i class="mp-hy-mv" title="动爻">${c?"○":"×"}</i>`:'<i class="mp-hy-mv"></i>';return`<div class="mp-hy-row">
        ${m}
        <span class="mp-hy-nm">${r.name||It[r.position-1]}</span>
        <span class="mp-hy-ln">${jt(c,r.moving)}${p}</span>
        <span class="mp-hy-gz">${t(r.ganzhi||"")}</span>
        <span class="mp-hy-lq">${t(r.liuqin||"")}</span>
        <span class="mp-hy-ls">${t(r.liushen||"")}</span>
      </div>`}).join("")}o.liuyaoHTML=function(e){const n=(U,X,te,D)=>`<div class="mp-hy-box">
      <div class="mp-hy-h"><b>${U}</b><span>${X}</span></div>
      <div class="mp-hy">${ut(D,{shiYing:!0,shi:te.shi,ying:te.ying})}</div>
    </div>`,i=n(`本卦 ${e.ben.name}`,`${e.ben.palace} · ${e.ben.palaceElement}`,e.ben,e.ben.lines),l=e.bian?n(`变卦 ${e.bian.name}`,`${e.bian.palace} · ${e.bian.palaceElement}`,e.bian,e.bian.lines):`<div class="mp-hy-box"><div class="mp-hy-h"><b>六爻安静</b><span>无动爻，不取变卦</span></div>
          <div class="pp-dim" style="font-size:12px;line-height:1.9">断卦以本卦卦辞与世应生克为主。</div></div>`,r=e.body&&Array.isArray(e.body.labels)?e.body.labels:[],c=r.length?`<div class="pp-chips">${r.map(U=>`<span class="pp-chip ${/伏吟/.test(U)||/反吟/.test(U)||/化退神/.test(U)?"warn":/六冲|散/.test(U)?"":"ok"}">${t(U)}</span>`).join("")}</div>`:'<div class="pp-chips"><span class="pp-chip">卦体无六冲、六合、伏吟、反吟</span></div>',m=e.useGod&&e.useGod.liuqin?e.useGod:null,p=m?`<div class="pp-chips">${m.labels.map(U=>`<span class="pp-chip ${/空亡|退神|受克|泄气|不上卦/.test(U)?"warn":/持世|化进|六合|得飞神生/.test(U)?"ok":""}">${t(U)}</span>`).join("")}</div>`:'<div class="pp-chips"><span class="pp-chip">用神未取（未指明所问之事）</span></div>',u=e.useGodStrength&&Array.isArray(e.useGodStrength.labels)?e.useGodStrength:null,h=u&&u.labels.length?`<div class="pp-chips">${u.labels.map(U=>`<span class="pp-chip ${/死|囚|月破|受日辰克|泄|耗/.test(U)?"warn":/旺|相|得日辰生|比和/.test(U)?"ok":""}">${t(U)}</span>`).join("")}</div>`:"",v=e.fushenAccess&&Array.isArray(e.fushenAccess.labels)?e.fushenAccess:null,k=v&&v.labels.length?`<div class="pp-chips">${v.labels.map(U=>`<span class="pp-chip ${/可出/.test(U)?"ok":/受压难出|有助有压/.test(U)?"warn":""}">伏神${t(U)}</span>`).join("")}</div>`:"",w=e.yingqi&&Array.isArray(e.yingqi.labels)?e.yingqi:null,M=w&&w.labels.length?`<div class="pp-chips">${w.labels.map(U=>`<span class="pp-chip ${/应期偏速/.test(U)?"ok":/应期待解/.test(U)?"warn":""}" title="只列地支，不出日期">${t(U)}</span>`).join("")}</div>`:"",L=e.jinTuiPower&&Array.isArray(e.jinTuiPower.labels)?e.jinTuiPower:null,R=L&&L.labels.length?`<div class="pp-chips">${L.labels.map(U=>`<span class="pp-chip ${/后劲足|退得缓/.test(U)?"ok":/有限|进得虚|退得实|月破|未定/.test(U)?"warn":""}">${t(U)}</span>`).join("")}</div>`:"",pe=e.hexStrength&&Array.isArray(e.hexStrength.labels)?e.hexStrength:null,K=pe&&pe.labels.length?`<div class="pp-chips">${pe.labels.map(U=>`<span class="pp-chip ${/死|囚|月破|冲空/.test(U)?"warn":/旺|相/.test(U)?"ok":""}">${t(U)}</span>`).join("")}</div>`:"";return o.briefHTML(e)+`<div class="pp" style="padding:14px">
      <div class="mp-mh-head">起卦 ${e.cast.notation.join("、")}（自下而上）　日辰 ${e.dayGanZhi.name}</div>
      <div class="mp-hy-wrap">${i}${l}</div>
      ${c}
      ${p}
      ${h}
      ${k}
      ${M}
      ${R}
      ${K}
    </div>`},o.meihuaHTML=function(e){const n=(M,L,R,pe,K)=>{const X=[...Xe[pe]||[0,0,0],...Xe[R]||[0,0,0]].slice().reverse().map(te=>jt(!!te,!1,"sm")).join("");return`<div class="mp-hexbox hb-mini">
        <div class="hb-h">${M}</div>
        <div class="hb-n">${L}</div>
        <div class="mp-mh-mini">${X}</div>
        <div class="hb-s">${K||`上${R} 下${pe}`}</div>
      </div>`},i=e.lines.slice().sort((M,L)=>L.position-M.position),l=i.slice(0,3),r=i.slice(3),c=e.moving>=4,m=(M,L,R,pe)=>`<div class="mp-trib">
      <div class="mp-trib-h">${M} ${Da(L)}${L}${Ln(L)}<span class="mp-tritag ${pe?"tritag-ti":"tritag-yong"}">${pe?"体":"用"}</span></div>
      <div class="mp-hy" style="gap:5px">${ut(R,{plain:!0})}</div>
    </div>`,p=`<div class="mp-hexbox">
      <div class="hb-h"><span>本卦</span><span>动 ${e.movingName}</span></div>
      <div class="hb-n">${e.ben.name}</div>
      ${m("上卦",e.ben.upper,l,!c)}
      ${m("下卦",e.ben.lower,r,c)}
      <div class="hb-s">${e.source}</div>
    </div>`,u=e.bodyUse.level,h=u.includes("凶")?"bad":u.includes("吉")?"good":"flat",v=`<div class="mp-mh-rel">
      <div><b>体</b>${e.bodyUse.body.trigram}（${e.bodyUse.body.element}）　<b>用</b>${e.bodyUse.use.trigram}（${e.bodyUse.use.element}）</div>
      <div><span class="mh-lv ${h}">${u}</span>　${e.bodyUse.relation}</div>
    </div>`,k=wa(e.cuo.name)||["",""],w=wa(e.zong.name)||["",""];return o.briefHTML(e)+`<div class="pp mp-mh">
      <div class="mp-mh-main">
        ${p}
        ${n("互卦",e.hu.name,e.hu.upper,e.hu.lower,"中藏之象")}
        ${n("变卦",e.bian.name,e.bian.upper,e.bian.lower,`动 ${e.movingName} 后`)}
        ${n("错卦",e.cuo.name,k[0],k[1],"六爻全变")}
        ${n("综卦",e.zong.name,w[0],w[1],"整卦倒转")}
      </div>
      ${v}
    </div>`};const cn={乾为天:["乾","乾"],天风姤:["乾","巽"],天山遁:["乾","艮"],天地否:["乾","坤"],风地观:["巽","坤"],山地剥:["艮","坤"],火地晋:["离","坤"],火天大有:["离","乾"],坎为水:["坎","坎"],水泽节:["坎","兑"],水雷屯:["坎","震"],水火既济:["坎","离"],泽火革:["兑","离"],雷火丰:["震","离"],地火明夷:["坤","离"],地水师:["坤","坎"],艮为山:["艮","艮"],山火贲:["艮","离"],山天大畜:["艮","乾"],山泽损:["艮","兑"],火泽睽:["离","兑"],天泽履:["乾","兑"],风泽中孚:["巽","兑"],风山渐:["巽","艮"],震为雷:["震","震"],雷地豫:["震","坤"],雷水解:["震","坎"],雷风恒:["震","巽"],地风升:["坤","巽"],水风井:["坎","巽"],泽风大过:["兑","巽"],泽雷随:["兑","震"],巽为风:["巽","巽"],风天小畜:["巽","乾"],风火家人:["巽","离"],风雷益:["巽","震"],天雷无妄:["乾","震"],火雷噬嗑:["离","震"],山雷颐:["艮","震"],山风蛊:["艮","巽"],离为火:["离","离"],火山旅:["离","艮"],火风鼎:["离","巽"],火水未济:["离","坎"],山水蒙:["艮","坎"],风水涣:["巽","坎"],天水讼:["乾","坎"],天火同人:["乾","离"],坤为地:["坤","坤"],地雷复:["坤","震"],地泽临:["坤","兑"],地天泰:["坤","乾"],雷天大壮:["震","乾"],泽天夬:["兑","乾"],水天需:["坎","乾"],水地比:["坎","坤"],兑为泽:["兑","兑"],泽水困:["兑","坎"],泽地萃:["兑","坤"],泽山咸:["兑","艮"],水山蹇:["坎","艮"],地山谦:["坤","艮"],雷山小过:["震","艮"],雷泽归妹:["震","兑"]},na={乾:"金",兑:"金",离:"火",震:"木",巽:"木",坎:"水",艮:"土",坤:"土"},Ln=e=>na[e]?` ${na[e]}`:"",wa=e=>cn[e]||null;o.daliurenHTML=function(e){const n=e.sanChuan,i=(p,u)=>`<div class="mp-dl-sc-c">
      <div class="mp-dl-sc-k">${u}</div>
      <div class="mp-dl-sc-z">${p.zhi}</div>
      <div class="mp-dl-sc-j">${p.jiangFull||p.jiang}</div>
      <div class="mp-dl-sc-l">${p.liuQin}${p.xunKong?" · 空":""}</div>
    </div>`,l=`<div class="mp-dl-sc-c ge">
      <div class="mp-dl-sc-k">格局</div>
      <div class="mp-dl-sc-gn">${e.geJu.name}</div>
      <div class="mp-dl-sc-l">${e.geJu.detail}</div>
    </div>`,r=e.siKe.slice().map(p=>`<div class="mp-dl-sk-c">
      <div class="mp-dl-sk-k">${["一课","二课","三课","四课"][p.position-1]||p.position+"课"}</div>
      <div class="mp-dl-sk-s">${p.shang}</div>
      <div class="mp-dl-sk-x">${p.xia}</div>
      <div class="mp-dl-sk-r">${p.relation} · ${p.jiangFull||p.jiang}</div>
    </div>`).join(""),c=e.pan.map(p=>{const u=_e[p.di]||[1,1];return`<div class="mp-dl-pc" style="grid-row:${u[0]};grid-column:${u[1]}">
        <div class="tz">${p.tian}</div>
        <div class="dz">地盘 ${p.di}</div>
        <div class="jz">${p.jiangFull}</div>
      </div>`}).join(""),m=`<div class="mp-dl-c">
      <div class="dl-t1">${e.dayGanZhi}日　${e.hourZhi}时</div>
      <div class="dl-t2">${e.dayNight}贵 · 月将 ${e.yueJiang.name}${e.yueJiang.zhi} · 贵人${e.guiren.reverse?"逆":"顺"}行</div>
      <div class="dl-t3">${n.chu.zhi} → ${n.zhong.zhi} → ${n.mo.zhi}</div>
      <div class="dl-t2">节气 ${e.jieqi.name}${e.jieqi.time?" "+e.jieqi.time:""}</div>
    </div>`;return o.briefHTML(e)+`<div class="pp mp-dl">
      <div class="mp-dl-head">日 ${e.dayGanZhi}　时 ${e.hourZhi}（${e.dayNight}贵）　月将 ${e.yueJiang.name}${e.yueJiang.zhi}　节气 ${e.jieqi.name}　贵人${e.guiren.reverse?"逆":"顺"}行</div>
      <div class="mp-dl-sc">${i(n.chu,"初传")}${i(n.zhong,"中传")}${i(n.mo,"末传")}${l}</div>
      <div class="mp-dl-sk">${r}</div>
      <div class="mp-dl-pan2">${c}${m}</div>
      ${(e.shensha||[]).length?`<div class="mp-dl-ss"><b>神煞</b>${e.shensha.map(p=>`<span title="${t(p.note||"")}">${p.name}<i>${p.branch}</i></span>`).join("")}</div>`:""}
      <div class="mp-dl-legend"><span>大字＝天盘支</span><span>小字＝地盘（固定十二支）</span><span>右下＝天将</span></div>
    </div>`},o.tarotHTML=function(e){const n=e.cards.map(r=>`
      <div class="mp-tt-card ${r.upright?"tt-up":"tt-rev"}">
        <div class="mp-tt-pos" title="${t(r.positionHint||"")}">${r.position}</div>
        <div class="mp-tt-name">${r.name}${r.number?`<span class="mp-tt-no">${r.number}</span>`:""}</div>
        ${r.en?`<div class="mp-tt-en">${r.en}</div>`:""}
        <div class="mp-tt-ori">${r.orientation}</div>
        ${r.image?`<div class="mp-tt-img">牌面：${r.image}</div>`:""}
        ${r.core?`<div class="mp-tt-core">${r.core}</div>`:""}
        <div class="mp-tt-kw">${r.keywords.map(c=>`<span>${c}</span>`).join("")}</div>
        <div class="mp-tt-el">${r.arcana} · ${r.element}${r.suit?" · "+r.suit+(r.rankCn?r.rankCn:""):""}${r.domain?" · "+r.domain:""}${r.astro?` · ${r.astro}`:r.role?` · ${r.role}`:""}</div>
      </div>`).join(""),i=e.question?t(e.question):'<span class="pp-dim">（未填写，可在上方输入后重抽）</span>',l=(e.reading||[]).map(r=>`<p>${t(r)}</p>`).join("");return o.briefHTML(e)+`<div class="pp mp-tt">
      <div class="mp-tt-q"><b>所问</b>${i}</div>
      <div class="mp-tt-head">${e.spread}${e.castAt?`　·　抽牌于 ${e.castAt}`:""}</div>
      <div class="mp-tt-grid">${n}</div>
      <div class="mp-tt-read"><div class="mp-tt-rt">牌面解读</div>${l}</div>
      <div class="mp-tt-note"><div class="mp-tt-rt">你的记录</div>
        <textarea class="mp-tt-ta" rows="4" placeholder="写下判断或对照后的想法……（仅本页可见，不保存）"></textarea>
      </div>
      ${e.systemNote?`<div class="mp-tt-tip">${e.systemNote}</div>`:""}
      <div class="mp-tt-tip">塔罗用于自我觉察与娱乐，不作确定性预言。</div>
    </div>`},o.QIAN_CUP_SVG='<svg viewBox="0 0 96 124" role="presentation" focusable="false"><ellipse class="qn-shadow" cx="48" cy="118" rx="29" ry="5"/><rect class="qn-stick" x="33" y="8" width="7" height="50" rx="3" transform="rotate(-8 36 33)"/><rect class="qn-stick hot" x="43" y="2" width="7" height="58" rx="3" transform="rotate(2 46 31)"/><rect class="qn-stick" x="55" y="10" width="7" height="48" rx="3" transform="rotate(11 58 34)"/><path class="qn-body" d="M20 42h56l-5 64a4 4 0 0 1-4 4H29a4 4 0 0 1-4-4Z"/><ellipse class="qn-rim" cx="48" cy="42" rx="28" ry="8"/><text class="qn-zi" x="48" y="84" text-anchor="middle">签</text></svg>',o.qianOracleHTML=function(){return`<span class="mp-qn-o-cup" aria-hidden="true">${o.QIAN_CUP_SVG}</span><span class="mp-qn-o-tx"><b>轻点一下</b><i>摇一摇 · 抽今日福签</i></span>`},o.qianHTML=function(e){if(!e||e.system!=="qian"||!e.slip)return o.quickHTML(e);const n=e.slip,i={上上:"ss",上:"s",中:"z",平:"p"}[n.level]||"p",l=String(n.no).padStart(2,"0"),r=(e.history||[]).map((c,m)=>`<li class="mp-qn-h-row lv-${{上上:"ss",上:"s",中:"z",平:"p"}[c.level]||"p"}${m===0?" on":""}" title="${t(c.date)} ${t(c.weekday)} · ${t(c.level)} · ${t(c.title)}">
        <span class="mp-qn-h-d"><i class="mp-qn-h-l" aria-hidden="true"></i>${t(c.date.slice(5))}</span>
        <span class="mp-qn-h-t">${t(c.title)}</span>
      </li>`).join("");return o.briefHTML(e)+`<div class="pp mp-qn mp-qn-lv-${i}" aria-label="今日福签">
      <div class="mp-qn-stage">
        <div class="mp-qn-cup" aria-hidden="true">
          ${o.QIAN_CUP_SVG}
        </div>
        <div class="mp-qn-card">
          <div class="mp-qn-top">
            <span class="mp-qn-kicker">第 ${l} 签 · 共 ${t(n.total)} 支 · ${t(n.level)}</span>
            <span class="mp-qn-seal" aria-hidden="true">${t(n.level)}</span>
          </div>
          <h2 class="mp-qn-title">${t(n.title)}</h2>
          <p class="mp-qn-verse"><span>${t(n.verse[0])}</span><span>${t(n.verse[1])}</span></p>
          <div class="mp-qn-blk"><b>签意</b><p>${t(n.meaning)}</p></div>
          <div class="mp-qn-blk"><b>今日可为</b><p>${t(n.advice)}</p></div>
          <div class="mp-qn-chips">${(n.chips||[]).map(c=>`<span>${t(c)}</span>`).join("")}</div>
        </div>
      </div>
      <p class="mp-qn-aside">${t(e.aside)}</p>
      <div class="mp-qn-meta">
        <span>${t(e.meta.date)}</span><span>${t(e.meta.weekday)}</span>
        <span>${t(e.meta.lunar)}</span><span>${t(e.meta.ganzhi)}</span>
      </div>
      <div class="mp-qn-hist">
        <div class="mp-qn-histh"><b>近七日</b><span>一日一签 · 不重摇</span></div>
        <ol>${r}</ol>
      </div>
      <p class="mp-qn-tip">${t(e.rules)}　${t(e.disclaimer)}</p>
    </div>`},o.guanyinOracleHTML=function(){return`<span class="mp-qn-o-cup" aria-hidden="true">${o.QIAN_CUP_SVG}</span><span class="mp-qn-o-tx"><b>轻点一下</b><i>摇一摇 · 抽一支灵签</i></span>`},o.guanyinHTML=function(e){if(!e||e.system!=="guanyin"||!e.slip)return o.quickHTML(e);const n=e.slip,i={上:"s",中:"z",下:"x"}[n.level]||"z",l=String(n.no).padStart(2,"0"),r=String(e.meta&&e.meta.question||"").trim(),c=(n.poem||[]).map(m=>`<span>${t(m)}</span>`).join("");return o.briefHTML(e)+`<div class="pp mp-qn mp-lq mp-lq-lv-${i}" aria-label="观音灵签">
      <div class="mp-qn-stage">
        <div class="mp-qn-cup" aria-hidden="true">
          ${o.QIAN_CUP_SVG}
        </div>
        <div class="mp-qn-card">
          <div class="mp-qn-top">
            <span class="mp-qn-kicker">第 ${l} 签 · 共 ${t(n.total)} 支 · ${t(n.level)}签 · ${t(n.palace)}</span>
            <span class="mp-qn-seal" aria-hidden="true">${t(n.level)}</span>
          </div>
          <h2 class="mp-qn-title">${t(n.title)}</h2>
          <p class="mp-qn-verse mp-lq-verse">${c}</p>
          ${n.omen?`<p class="mp-lq-omen">${t(n.omen)}</p>`:""}
          <div class="mp-qn-blk"><b>签意</b><p>${t(n.meaning)}</p></div>
          <div class="mp-qn-blk"><b>可为</b><p>${t(n.advice)}</p></div>
          <div class="mp-qn-chips">${(n.chips||[]).map(m=>`<span>${t(m)}</span>`).join("")}</div>
        </div>
      </div>
      ${e.aside?`<p class="mp-qn-aside">${t(e.aside)}</p>`:""}
      ${r?`<p class="mp-lq-ask"><b>所问</b>${t(r)}</p>`:""}
      <div class="mp-qn-meta">
        <span>${t(n.level)}签</span><span>${t(n.palace)}</span>
        <span>第 ${n.no} / ${t(n.total)} 签</span><span>${t(e.meta&&e.meta.method||"摇签")}</span>
      </div>
      <button type="button" class="mp-qn-again" data-lq-again>再摇一签</button>
      <p class="mp-qn-tip">${t(e.rules)}　${t(e.disclaimer)}</p>
    </div>`};const $a=e=>{if(!e||!Array.isArray(e.pairs)||!e.pairs.length)return"";const i='<tr><th scope="col">一对</th><th scope="col">契合度</th>'+(e.pairs[0].dimensions||[]).map(m=>`<th scope="col">${t(m.label)}</th>`).join("")+"</tr>",l=e.pairs.map(m=>`<tr><th scope="row">${t(m.a)} × ${t(m.b)}</th><td>${m.total==null?"—":`${t(m.total)}/100`}<span class="mp-hp-lv">${t(m.level||"")}</span></td>`+(m.dimensions||[]).map(p=>`<td>${p.score>=0?"+":""}${t(p.score)}</td>`).join("")+"</tr>").join(""),r=e.spread>=3&&e.best?`最顺：<b>${t(e.best.a)} × ${t(e.best.b)}</b>（${t(e.best.total)}/100）`+(e.hardest?`；最需磨合：<b>${t(e.hardest.a)} × ${t(e.hardest.b)}</b>（${t(e.hardest.total)}/100）`:""):`三对分数接近（相差 ${t(e.spread)} 分），不排名`,c=e.focus&&e.focus.spread>=3?`<p>差异最大的一维：<b>${t(e.focus.label)}</b>（三对相差 ${t(e.focus.spread)} 分）</p>`:"";return`<div class="mp-hp-triple">
      <div class="mp-hp-ith">三方合盘 · 三对并列</div>
      <table><thead>${i}</thead><tbody>${l}</tbody></table>
      <p>${r}</p>${c}
      <p>${t(e.note||"")}</p>
    </div>`};o.hepanHTML=function(e){const n=(l,r)=>`<div class="mp-hp-side">
      <div class="mp-hp-who">${r}</div>
      <div class="mp-hp-gz">${l.pillars.join(" ")}</div>
      <div class="mp-hp-kv"><span>日主</span><b>${l.dayMaster}</b></div>
      <div class="mp-hp-kv"><span>日支</span><b>${l.dayBranch}</b></div>
      <div class="mp-hp-kv"><span>强弱</span><b>${l.strength||"—"}</b></div>
      <div class="mp-hp-kv"><span>喜用</span><b>${l.favor||"—"}</b></div>
    </div>`,i=e.dimensions.map(l=>`<div class="mp-hp-dim">
      <div class="mp-hp-dimh"><span>${l.label}</span><b class="${l.score>=10?"good":l.score<0?"bad":""}">${l.score>=0?"+":""}${l.score}</b></div>
      <div class="mp-hp-dimt">${l.text}</div>
    </div>`).join("");return o.briefHTML(e)+`<div class="pp mp-hp">
      <div class="mp-hp-head"><b>${e.score.level}</b><span>${e.score.total}/100</span></div>
      <div class="mp-hp-sides">${n(e.a,"你")}${n(e.b,"对方")}</div>
      <div class="mp-hp-dims">${i}</div>
      ${$a(e.triple)}
      <div class="mp-hp-notes">${e.notes.map(l=>`<p>${l}</p>`).join("")}</div>
    </div>`},o.qimenFactsHTML=function(e){if(!e||!e.palaces)return"";const n=(r,c)=>`<div class="relation__row"><dt>${t(r)}</dt><dd>${t(c)}</dd></div>`,i=r=>r&&["旺","相","休","囚","死"].filter(m=>Array.isArray(r[m])&&r[m].length).map(m=>`${m} ${r[m].join("、")}`).join("；")||"—";return`<dl class="relation mp-qm-facts" aria-label="奇门盘面事实">${[["局数",`${e.ju}${e.yuan?`（${e.yuan}）`:""}`],["节气",`${e.jieqi||"—"}${e.jieqiTime?`（${e.jieqiTime}）`:""}`],["四柱",`${e.siZhu?`${e.siZhu.year} ${e.siZhu.month} ${e.siZhu.day} ${e.siZhu.time}`:"—"}`],["值符",e.zhiFu?`${e.zhiFu.star} · ${e.zhiFu.gong}宫`:"—"],["值使",e.zhiShi?`${e.zhiShi.gate} · ${e.zhiShi.gong}宫`:"—"],["旬首",e.xunshou||"—"],["空亡",(e.kongWang||[]).join("")||"—"],["驿马",e.ma&&e.ma.zhi?`${e.ma.zhi}${e.ma.gong?`（${e.ma.gong}宫）`:""}`:"—"],["换局规则",e.juMethodNote||e.juMethod||"—"],["晚子时",e.lateZiHourMode==="next-day"?"23:00 后归次日":"23:00 后仍归当日"],["击刑",e.conditions&&e.conditions.jiXing&&e.conditions.jiXing.length?e.conditions.jiXing.map(r=>`${r.palace}宫${r.stem}`).join("、"):"本盘无"],["三奇入墓",e.conditions&&e.conditions.ruMu&&e.conditions.ruMu.length?e.conditions.ruMu.map(r=>`${r.palace}宫${r.stem}`).join("、"):"本盘无"],["六仪入墓",e.conditions&&e.conditions.liuYiRuMu&&e.conditions.liuYiRuMu.length?e.conditions.liuYiRuMu.map(r=>`${r.palace}宫${r.stem}`).join("、"):"本盘无"],["十干克应",[...e.palaces||[],e.centerPalace].filter(c=>c&&c.ganYing).map(c=>`${c.palace}宫 ${c.ganYing.tian}加${c.ganYing.di}「${c.ganYing.name}」`).join("；")||"—"],["月令",e.month&&e.month.branch?`${e.month.branch}（${e.month.element}）`:"—"],["门旺衰",i(e.states&&e.states.gate)],["星旺衰",i(e.states&&e.states.star)],["干旺衰",i(e.states&&e.states.stem)],["干宫生克",(()=>{const r=["干克宫","宫克干","干生宫","宫生干","比和"],c={};for(const m of e.palaces||[]){const p=m.stemRelation||null;!p||p.type==="unknown"||!m.tianPan||(c[p.type]=c[p.type]||[]).push(m.tianPan)}return r.filter(m=>c[m]).map(m=>m+" "+c[m].join("、")).join("；")||"—"})()]].map(([r,c])=>n(r,c)).join("")}</dl>`};const ia=[["4","9","2"],["3","5","7"],["8","1","6"]];o.qimenHTML=function(e){const n={};for(const l of e.palaces)n[l.palace]=l;const i=l=>{if(l==="5")return`<div class="pp-qm-cell center">
          <div class="pp-qm-ju">${e.ju}</div>
          <div class="pp-qm-kv">${e.siZhu.year} ${e.siZhu.month}</div>
          <div class="pp-qm-kv">${e.siZhu.day} ${e.siZhu.time}</div>
          <div class="pp-qm-kv dim">${e.jieqi} ${e.yuan}</div>
        </div>`;const r=n[l]||{};return`<div class="pp-qm-cell">
        <div class="pp-qm-top"><span class="god">${r.god||""}</span><span class="mk">${r.kong?"空":""}${r.ma?"马":""}</span></div>
        <div class="pp-qm-mid"><span class="tp">${r.tianPan||""}</span><span class="star">${r.star||""}</span></div>
        <div class="pp-qm-mid"><span class="dp">${r.diPan||""}</span><span class="gate">${r.gate||""}</span></div>
        <div class="pp-qm-bot"><span>${r.anGan||""}</span><span class="no">${l}</span></div>
        <div class="pp-qm-bot"><span class="dim">${r.stemRelation&&r.stemRelation.type!=="unknown"?r.stemRelation.type:""}</span><span class="dim">${r.stemState||""}</span></div>
        <div class="pp-qm-bot"><span class="dim">${r.ganYing?t(`${r.ganYing.tian}加${r.ganYing.di} ${r.ganYing.name}`):""}</span></div>
      </div>`};return o.briefHTML(e)+`<div class="pp mp-qm">
      <div class="mp-qm-head">
        <b>${e.ju}</b>
        <span>${e.siZhu.year} ${e.siZhu.month} ${e.siZhu.day} ${e.siZhu.time}</span>
        <span>节气 ${e.jieqi}（${e.jieqiTime}）</span>
        <span>值符 ${e.zhiFu.star}（${e.zhiFu.gong}宫）　值使 ${e.zhiShi.gate}（${e.zhiShi.gong}宫）</span>
        <span>旬首 ${e.xunshou}　空亡 ${e.kongWang.join("")||"—"}　驿马 ${e.ma.zhi||"—"}</span>
      </div>
      <div class="mp-qm-grid">${ia.map(l=>l.map(i).join("")).join("")}</div>
      <div class="mp-qm-legend">上＝九星　中＝天盘干／八门　下＝地盘干／宫号　角落＝八神</div>
      <div class="mp-qm-rules">${e.rules.map(l=>`<p>${l}</p>`).join("")}</div>
    </div>`},o.ziweiHepanHTML=function(e){const n=(r,c)=>`<div class="mp-hp-side">
      <div class="mp-hp-who">${c}</div>
      <div class="mp-hp-gz">命宫 ${r.soul.branch}　夫妻 ${r.soul.branch,""}${r.spouseStars.length,""}</div>
      <div class="mp-hp-kv"><span>命宫主星</span><b>${r.soulStars.join("、")||"无正曜"}</b></div>
      <div class="mp-hp-kv"><span>夫妻宫主星</span><b>${r.spouseStars.join("、")||"无正曜"}</b></div>
      <div class="mp-hp-kv"><span>五行局</span><b>${r.bureau}</b></div>
      <div class="mp-hp-kv"><span>身宫</span><b>${r.body.branch}（${r.body.lands||"—"}）</b></div>
      <div class="mp-hp-kv"><span>生年四化</span><b>${r.natalSihua.join("、")}</b></div>
    </div>`,i=e.dimensions.map(r=>`<div class="mp-hp-dim">
      <div class="mp-hp-dimh"><span>${r.label}</span><b class="${r.score>=10?"good":r.score<0?"bad":""}">${r.score>=0?"+":""}${r.score}</b></div>
      <div class="mp-hp-dimt">${r.text}</div>
    </div>`).join(""),l=r=>(e.interactions||[]).filter(c=>c.who===r).map(c=>`<li><b class="m-${c.mutagen}">${c.mutagen}</b>${c.star}：本命${c.ownPalace} → 对方${c.landingPalace||"盘外"}${c.strong?"<i>（强）</i>":""}</li>`).join("");return o.briefHTML(e)+`<div class="pp mp-hp">
      <div class="mp-hp-head"><b>${e.score.level}</b><span>${e.score.total}/100　紫微合盘</span></div>
      <div class="mp-hp-sides">${n(e.a,"你")}${n(e.b,"对方")}</div>
      <div class="mp-hp-dims">${i}</div>
      <div class="mp-hp-inter">
        <div><div class="mp-hp-ith">你的四化 落在对方</div><ul>${l("你")||"<li>无</li>"}</ul></div>
        <div><div class="mp-hp-ith">对方的四化 落在你</div><ul>${l("对方")||"<li>无</li>"}</ul></div>
      </div>
      ${$a(e.triple)}
      <div class="mp-hp-notes">${e.notes.map(r=>`<p>${r}</p>`).join("")}</div>
    </div>`},o.curveHTML=function(e){const n=e&&e.dayun&&Array.isArray(e.dayun.list)?e.dayun.list:[],i=e&&Array.isArray(e.liunian)?e.liunian:[];if(n.length<2)return"";const l=F=>typeof F=="number"&&isFinite(F)?F:0,r=F=>F.luck?l(F.luck.score):0,c=4.2,m=-2.2,p=l(e.dayun.startAge&&e.dayun.startAge.years),u=n.length?n[n.length-1].startAge+10:p+80,h=i.map(F=>l(F.age)).filter(F=>F>0),v=Math.min(p,...h.length?h:[p]),k=Math.max(u,...h.length?h:[u]),w=Math.max(1,k-v),M=640,L=190,R={t:14,r:16,b:26,l:30},pe=M-R.l-R.r,K=L-R.t-R.b,U=F=>R.l+(F-v)/w*pe,X=F=>R.t+K-(Math.max(m,Math.min(c,F))-m)/(c-m)*K,D=[{from:1.2,to:c,cls:"b-good"},{from:.55,to:1.2,cls:"b-good"},{from:-.8,to:.55,cls:"b-flat"},{from:-1.45,to:-.8,cls:"b-bad"},{from:m,to:-1.45,cls:"b-bad"}].map(F=>`<rect class="cv-band ${F.cls}" x="${R.l}" y="${X(F.to).toFixed(1)}" width="${pe}" height="${(X(F.from)-X(F.to)).toFixed(1)}"/>`).join(""),O=10/w*pe,ae=[];n.forEach((F,fe)=>{const Ve=l(F.startAge),nt=r(F),vt=Math.max(R.l,U(Ve)),Mt=Math.min(R.l+pe,U(Ve+10));ae.push(`${vt.toFixed(1)},${X(nt).toFixed(1)}`),ae.push(`${Mt.toFixed(1)},${X(nt).toFixed(1)}`)});const y=ae.length?`<polyline class="cv-dy" points="${ae.join(" ")}"/>`:"",He=ae.length?`<polygon class="cv-dyfill" points="${R.l},${(R.t+K).toFixed(1)} ${ae.join(" ")} ${(R.l+pe).toFixed(1)},${(R.t+K).toFixed(1)}"/>`:"",Te=i.filter(F=>F.luck&&typeof F.luck.score=="number").map(F=>({x:U(l(F.age)),y:X(l(F.luck.score)),y0:l(F.year),gz:F.ganzhi,tier:F.luck.tier,v:l(F.luck.score),age:l(F.age)})),Se=Te.length>1?`<polyline class="cv-ln" points="${Te.map(F=>`${F.x.toFixed(1)},${F.y.toFixed(1)}`).join(" ")}"/>`:"",Me={大吉:"var(--lu)",吉:"var(--lu)",平:"var(--muted)",忌:"var(--red)",大忌:"var(--red)"},z=Te.length?Math.min(...Te.map(F=>F.y0)):null,A=Te.map(F=>`<circle class="cv-dot${F.y0===z?" now":""}" cx="${F.x.toFixed(1)}" cy="${F.y.toFixed(1)}" fill="${Me[F.tier]||"var(--muted)"}"><title>${t(`${F.y0}年（${F.age}岁）${F.gz}　${F.tier} ${F.v}`)}</title></circle>`).join(""),C=`<line class="cv-ax zero" x1="${R.l}" y1="${X(0).toFixed(1)}" x2="${R.l+pe}" y2="${X(0).toFixed(1)}"/><line class="cv-ax" x1="${R.l}" y1="${R.t}" x2="${R.l}" y2="${R.t+K}"/>`,be=w>60?10:5,ue=[];for(let F=Math.ceil(v/be)*be;F<=k;F+=be)ue.push(`<text class="cv-lbl age" x="${U(F).toFixed(1)}" y="${(R.t+K+13).toFixed(1)}" text-anchor="middle">${F}岁</text>`);const de=`<text class="cv-lbl" x="${(R.l-5).toFixed(1)}" y="${(X(2.4)+3).toFixed(1)}" text-anchor="end">吉</text><text class="cv-lbl" x="${(R.l-5).toFixed(1)}" y="${(X(0)+3).toFixed(1)}" text-anchor="end">平</text><text class="cv-lbl" x="${(R.l-5).toFixed(1)}" y="${(X(-1.8)+3).toFixed(1)}" text-anchor="end">忌</text>`,Ne=n.slice().sort((F,fe)=>r(fe)-r(F)),f=Ne[0],V=Ne[Ne.length-1],Y=f&&r(f)>.55?`<text class="cv-lbl" x="${U(l(f.startAge)+5).toFixed(1)}" y="${(X(r(f))-5).toFixed(1)}" text-anchor="middle">▲${f.startAge}岁 ${f.luck.tier}</text>`:"",j=V&&r(V)<-.8?`<text class="cv-lbl" x="${U(l(V.startAge)+5).toFixed(1)}" y="${(X(r(V))+11).toFixed(1)}" text-anchor="middle">▼${V.startAge}岁 ${V.luck.tier}</text>`:"",ye=`<div class="cv-legend">
      <span><i style="background:var(--quan)"></i>大运（阶梯，一步十年）</span>
      <span><i style="background:var(--ke)"></i>流年（逐年折线）</span>
      <span>绿带＝吉　灰带＝平　红带＝忌</span>
    </div>`,we=`<div class="cv-tip">曲线只呈现引擎已给出的行运评分（${m} ~ ${c}），不预测具体事件；档位与依据见下方「大运 / 流年」各节。悬停看逐年详情。</div>`;return`<div class="mp-curve">
      <div class="mp-curve-h"><b>人生运势曲线</b><span>${v}–${k} 岁　${e.dayun.rule}，${p} 岁起运${e.dayun.jiao&&e.dayun.jiao.at?`，交运 ${e.dayun.jiao.at}`:""}</span></div>
      <svg viewBox="0 0 ${M} ${L}" role="img" aria-label="人生运势曲线：${v} 到 ${k} 岁的大运与流年评分走势">
        ${D}${C}${He}${y}${Se}${A}${ue.join("")}${de}${Y}${j}
      </svg>
      ${ye}${we}
    </div>`},o.trendChart=function(e){const n=e&&Array.isArray(e.points)?e.points:[];if(n.length<2)return"";const i=e&&Array.isArray(e.segments)?e.segments:[],l=f=>typeof f=="number"&&isFinite(f)?f:0,r=720,c=322,m={t:34,r:46,b:66,l:36},p=r-m.l-m.r,u=c-m.t-m.b,h=n.length,v=p/h,k=f=>m.l+(f+.5)*v,w=f=>m.t+u-Math.max(0,Math.min(100,f))/100*u,M=Math.max(1.1,Math.min(10,v*.62)),L=f=>l(f.score),R=m.t+u,pe=R+20,K=22,X=`klclip${(()=>{let f=2166136261;const V=Y=>{const j=String(Y??"");for(let ye=0;ye<j.length;ye++)f^=j.charCodeAt(ye),f=Math.imul(f,16777619)};V(h),V(n[0]&&n[0].age),V(n[h-1]&&n[h-1].age);for(const Y of n)V(Y&&Y.score);return(f>>>0).toString(36)})()}`,te=i.map((f,V)=>{const Y=Math.max(0,f.startAge-1),j=Math.min(h-1,f.endAge-1);if(j<Y)return"";const ye=m.l+Y*v,we=Math.max(.6,(j-Y+1)*v),fe=V%2===1?`<rect class="kl-band" x="${ye.toFixed(1)}" y="${m.t}" width="${we.toFixed(1)}" height="${u}"/><rect class="kl-stripband" x="${ye.toFixed(1)}" y="${pe}" width="${we.toFixed(1)}" height="${K}"/>`:"",Ve=V===0?"":`<line class="kl-segline" x1="${ye.toFixed(1)}" y1="${m.t}" x2="${ye.toFixed(1)}" y2="${R}"/>`,nt=Math.min(Math.max(m.l+(Y+j+1)/2*v,m.l+22),m.l+p-22);return fe+Ve+`<text class="kl-seg" x="${nt.toFixed(1)}" y="${(pe+15).toFixed(1)}" text-anchor="middle">${t(f.ganZhi)}</text>`}).join(""),D=[0,25,50,75,100].map(f=>`<line class="kl-grid${f===50?" mid":""}" x1="${m.l}" y1="${w(f).toFixed(1)}" x2="${m.l+p}" y2="${w(f).toFixed(1)}"/><text class="kl-lbl" x="${m.l-6}" y="${(w(f)+3).toFixed(1)}" text-anchor="end">${f}</text>`).join(""),O=n.map((f,V)=>{const Y=f.kline||{},j=l(Y.open),ye=l(Y.close),we=Math.min(100,l(Y.high)),F=Math.max(0,l(Y.low)),fe=ye>=j,Ve=w(j),nt=w(ye),vt=Math.min(Ve,nt),Mt=Math.max(.8,Math.abs(Ve-nt)),yt=k(V),ua=`${f.age}岁（${f.year}年 ${f.ganZhi}）${ye}分${f.dayunGanZhi?` · ${f.dayunGanZhi}运`:""}`;return`<g class="kl-c${fe?" up":" down"}"><title>${t(ua)}</title><line x1="${yt.toFixed(2)}" y1="${w(we).toFixed(1)}" x2="${yt.toFixed(2)}" y2="${w(F).toFixed(1)}"/><rect x="${(yt-M/2).toFixed(2)}" y="${vt.toFixed(1)}" width="${M.toFixed(2)}" height="${Mt.toFixed(1)}" rx="0.7"/></g>`}).join(""),ae=f=>{const V=[];for(let Y=0;Y<h;Y++){if(Y+1<f)continue;let j=0;for(let ye=Y+1-f;ye<=Y;ye++)j+=L(n[ye]);V.push({i:Y,v:j/f})}return V},y=f=>ae(f).map((V,Y)=>`${Y?"L":"M"}${k(V.i).toFixed(1)} ${w(V.v).toFixed(1)}`).join(" "),He=(f,V)=>{const Y=ae(f);if(!Y.length)return"";const j=Y[Y.length-1];return{cls:V,y:w(j.v),text:`<text class="kl-ma-lbl ${V}" x="${m.l+p+5}" y="${w(j.v).toFixed(1)}" text-anchor="start">${j.v.toFixed(0)}</text>`}},Te=He(10,"m10"),Se=He(5,"m5"),Me=(()=>{if(!Se||!Te)return`${Te?Te.text:""}${Se?Se.text:""}`;let f=Se.y,V=Te.y;if(Math.abs(f-V)<10){const Y=Math.min(f,V),j=Math.max(f,V);f=Y-6,V=j+6}return`<text class="kl-ma-lbl m10" x="${m.l+p+5}" y="${V.toFixed(1)}" text-anchor="start">${ae(10).slice(-1)[0].v.toFixed(0)}</text><text class="kl-ma-lbl m5" x="${m.l+p+5}" y="${f.toFixed(1)}" text-anchor="start">${ae(5).slice(-1)[0].v.toFixed(0)}</text>`})();let z=n[0],A=n[0];for(const f of n)L(f)>L(z)&&(z=f),L(f)<L(A)&&(A=f);const C=(f,V,Y)=>{const j=n.indexOf(f),ye=k(j),we=w(L(f)),F=Math.min(Math.max(ye,m.l+26),m.l+p-26),fe=V==="hi"?we-8<m.t+6?14:Y:we+12>m.t+u-2?-8:Y;return`<g class="kl-mark ${V}"><circle cx="${ye.toFixed(1)}" cy="${we.toFixed(1)}" r="2"/><circle class="ring" cx="${ye.toFixed(1)}" cy="${we.toFixed(1)}" r="4.6"/><text x="${F.toFixed(1)}" y="${(we+fe).toFixed(1)}" text-anchor="middle">${f.age}岁 ${L(f)}</text></g>`},be=h>60?10:5,ue=n.filter(f=>f.age%be===0).map(f=>`<text class="kl-lbl age" x="${k(n.indexOf(f)).toFixed(1)}" y="${(R+14).toFixed(1)}" text-anchor="middle">${f.age}</text>`).join(""),de=`<text class="kl-lbl axis" x="${m.l}" y="${(c-6).toFixed(1)}">年龄（岁）</text><text class="kl-lbl axis" x="${m.l+p}" y="${(c-6).toFixed(1)}" text-anchor="end">每岁一分 · 满分 100</text>`;return`<div class="mp-kline-fig">
      <svg viewBox="0 0 ${r} ${c}" role="img" aria-label="人生K线：1 到 ${h} 岁的逐年评分蜡烛图">
        <defs><clipPath id="${X}"><rect x="${m.l}" y="${m.t}" width="${p}" height="${u}"/></clipPath></defs>
        ${te}${D}
        <g clip-path="url(#${X})">
          ${O}
          <path class="kl-ma m10" d="${y(10)}"/><path class="kl-ma m5" d="${y(5)}"/>
        </g>
        ${Me}
        ${C(z,"hi",-8)}${C(A,"lo",12)}
        ${ue}${de}
      </svg><div class="kl-legend"><span><i class="up"></i>阳线：比上一岁高</span><span><i class="down"></i>阴线：比上一岁低</span><span><i class="m5"></i>5 年均线</span><span><i class="m10"></i>10 年均线</span><span>虚线＝大运交界</span></div></div>`},o.trendHTML=function(e,n){if(!e)return"";const i=!(n&&n.brief===!1),l=o.trendChart(e);if(!l)return o.quickHTML(e);const r=Array.isArray(e.segments)?e.segments:[],c=e.highlights&&typeof e.highlights=="object"?e.highlights:{},m=e.meta||{},p=m.strength||{},u=r.map(D=>`<span class="kl-chip">${t(D.ganZhi)}<em>${D.startAge}–${D.endAge}</em></span>`).join(""),h=(Array.isArray(c.best)?c.best:[]).map(D=>`<div class="kl-hl hi">${t(D)}</div>`).join(""),v=(Array.isArray(c.worst)?c.worst:[]).map(D=>`<div class="kl-hl lo">${t(D)}</div>`).join(""),k=m.boundaryNote?`<div class="mp-kline-note">${t(m.boundaryNote)}</div>`:c.suppressed?`<div class="mp-kline-note">${t(c.suppressed)}</div>`:"",w=Array.isArray(e.points)?e.points:[],M=D=>typeof D.score=="number"&&isFinite(D.score)?D.score:0,L=w.map(M),R=L.length?L.reduce((D,O)=>D+O,0)/L.length:0,pe=L.length?Math.max(...L)-Math.min(...L):0,K=r.map(D=>{const O=w.filter(ae=>ae.age>=D.startAge&&ae.age<=D.endAge).map(M);return{ganZhi:D.ganZhi,v:O.length?O.reduce((ae,y)=>ae+y,0)/O.length:0}}).filter(D=>D.v>0).sort((D,O)=>O.v-D.v),U=!!(p.boundary||c.suppressed),X=[`<span><em>全段均值</em><b>${R.toFixed(0)}</b></span>`];!U&&K.length&&(X.push(`<span><em>最好大运</em><b class="hi">${t(K[0].ganZhi)} ${K[0].v.toFixed(0)}</b></span>`),X.push(`<span><em>最差大运</em><b class="lo">${t(K[K.length-1].ganZhi)} ${K[K.length-1].v.toFixed(0)}</b></span>`)),X.push(`<span><em>波动幅度</em><b>${pe.toFixed(0)}</b></span>`);const te=`<div class="kl-stats">${X.join("")}</div>`;return(i?o.briefHTML(e):"")+`<section class="mp-kline" aria-label="人生K线结果">
      <div class="mp-kline-h"><h2 class="mp-kline-title">人生 K 线</h2><span>${t(m.birth||"")}　日主 ${t(m.dayMaster||"")}　${t(p.level||"")}${p.score?`（${p.score}）`:""}</span></div>
      ${l}
      ${te}
      ${u?`<div class="kl-segs">${u}</div>`:""}
      ${h||v?`<div class="kl-hls">${h}${v}</div>`:""}
      ${k}
      <div class="mp-kline-tip">逐岁分数由大运与流年十神按固定表确定性计分（1–100），只表五行力量的顺逆，不预测具体事件；旺衰落在换档阈值附近时，不出高低年份结论。</div>
    </section>`},o.chengguHTML=function(e){if(!e)return"";const n=e.weights||{},i=e.song||{},l=["year","month","day","hour"].map(p=>{const u=n[p]||{label:"",qian:0},h=String(u.label||"").split(" ")[0]||"",v=String(u.label||"").split(" ")[1]||"";return`<div class="cg-cell"><em>${t(h)}</em><b>${t(v)}</b></div>`}).join(""),r=String(i.text||""),c=r?r.replace(/[。]$/,"").split("；").map((p,u)=>`<span>${t(p)}${u===0?"；":"。"}</span>`).join(""):"",m=e.verdict&&e.verdict.band?e.verdict.band:"";return`<section class="mp-cg" aria-label="称骨结果">
      <div class="mp-cg-h"><b>称骨</b><span>${t(e.lunar&&e.lunar.text?e.lunar.text:"")}</span></div>
      <div class="mp-cg-w">${l}</div>
      <div class="mp-cg-tot"><em>骨重合计</em><b>${t(e.total&&e.total.label?e.total.label:"")}</b>${m?`<i>${t(m)}</i>`:""}</div>
      <div class="mp-cg-song"><div class="mp-cg-song-h">称骨歌 · ${t(e.total&&e.total.label?e.total.label:"")}</div>
        <div class="mp-cg-verse">${c||'<span class="mp-cg-miss">该骨重未见通行本歌诀</span>'}</div>
        <div class="mp-cg-plain"><em>释义</em>${t(i.plain||"")}</div></div>
      ${e.verdict&&e.verdict.text?`<div class="mp-cg-band"><em>分档</em>${t(e.verdict.text)}</div>`:""}
      <div class="mp-cg-note">骨重与歌诀为通行本口径（各版本歌诀有异文，断句标点已统一）；男女同表，本盘只收一套歌诀，旧本另有女命歌诀此处不另出；释义为白话自撰，只作字面直解，属民俗娱乐参考，不构成命运断言。</div>
    </section>`},o.nameHTML=function(e){if(!e)return"";const n={木:"wood",火:"fire",土:"earth",金:"metal",水:"water"},i=h=>h==="未收录"?'<span class="mp-nm-el">未收录</span>':`<span class="mp-nm-el wx-${n[h]||"earth"}">${t(h)}</span>`,l=(h,v)=>`<div class="mp-nm-h"><b>${t(h)}</b>${v?`<i>${t(v)}</i>`:""}</div>`;if(e.action==="generate"){const h=e.bazi&&e.bazi.favorable?e.bazi.favorable.join("、"):"",v=(e.candidates||[]).map(k=>{const w=k.wuge&&k.wuge.available?(()=>{const L=k.wuge.rows.filter(K=>K.level==="吉").length,R=k.wuge.rows.filter(K=>K.level==="凶").length;return`<span class="mp-nm-fit${R===0&&L>=4?" ok":R>=2?" no":""}" title="${t(k.wuge.summary)}">五格 ${L}/5 吉</span>`})():"",M=k.phonetics&&k.phonetics.available?`<span class="mp-nm-fit${k.phonetics.level==="拗口"?" no":k.phonetics.level==="顺口"?" ok":""}" title="${t((k.phonetics.issues||[]).map(L=>L.text).join("；"))}">${t(k.phonetics.level)}</span>`:"";return`<div class="mp-nm-c"><b>${t(k.name)}</b><span class="mp-nm-els">${k.chars.map(L=>i(L.element)).join("")}${w}${M}</span><em>${t(k.chars.map(L=>L.char+"·"+L.meaning).join("　"))}</em></div>`}).join("");return`<section class="mp-nm" aria-label="候选名">
        ${l("候选名",`姓 ${e.surname}（${e.gender}）${h?`　喜用 ${h}`:""}`)}
        <div class="mp-nm-cand">${v}</div>
        <div class="mp-nm-note">${(e.notes||[]).map(k=>"※ "+t(k)).join("<br>")}</div>
      </section>`}const r=(e.chars||[]).map(h=>{const v=h.favorable===!0?'<span class="mp-nm-fit ok">合喜用</span>':h.favorable===!1?'<span class="mp-nm-fit no">不合喜用</span>':'<span class="mp-nm-fit">不判</span>',k=h.source==="user"?"用户指定":h.source==="lib"?"字库":"未收录",w=h.suggest&&h.suggest.length?`<div class="mp-nm-sug"><b>可换</b>${h.suggest.map(M=>`<span class="wx-${n[M.element]||"earth"}">${t(M.char)}（${t(M.element)}）</span>`).join("")}</div>`:"";return`<div class="mp-nm-row"><div class="mp-nm-ch">${t(h.char)}</div>
        <div class="mp-nm-b"><div class="mp-nm-t">${i(h.element)}<span>${t(k)}</span>${v}</div>
        <div class="mp-nm-m">${t(h.meaning)}</div>${w}</div></div>`}).join(""),c=e.bazi?`<div class="mp-nm-m">八字：${t(e.bazi.dayMaster&&e.bazi.dayMaster.stem?`${e.bazi.dayMaster.stem}（${e.bazi.dayMaster.element}）`:String(e.bazi.dayMaster||""))}　${t(e.bazi.strength?`${e.bazi.strength.level}（${e.bazi.strength.score}）`:"")}　喜用 ${t((e.bazi.favorable||[]).join("、"))}</div>
         <div class="mp-nm-m">${t(e.bazi.basis||"")}</div>`:"",m=h=>h==="吉"?"is-ok":h==="半吉"?"is-half":"is-bad",p=e.wuge&&e.wuge.available?`<div class="mp-nm-wu">
          <div class="mp-nm-wu-h"><b>五格</b><i>康熙笔画 · 通行本 81 数理</i></div>
          <div class="mp-nm-wu-rows">${e.wuge.rows.map(h=>`<div class="mp-nm-wu-c ${m(h.level)}"><em>${t(h.key)}</em><b>${h.strokes}</b><i>${t(`${h.level} · ${h.name}`)}</i></div>`).join("")}</div>
          <div class="mp-nm-m">笔画：${e.wuge.strokes.map(h=>`${t(h.char)}${h.strokes}${h.source==="user"?"（指定）":""}`).join(" ＋ ")}</div>
          <div class="mp-nm-m">三才：${t(e.wuge.sancai.text)}</div>
        </div>`:`<div class="mp-nm-wu"><div class="mp-nm-wu-h"><b>五格</b><i>这一版算不了</i></div><div class="mp-nm-m">${t(e.wuge?e.wuge.reason:"未算")}</div></div>`,u=e.phonetics&&e.phonetics.available?`<div class="mp-nm-ph"><b>音韵</b><span class="mp-nm-ph-lv${e.phonetics.level==="顺口"?" ok":e.phonetics.level==="拗口"?" bad":" warn"}">${t(e.phonetics.level)}</span><em>${t(e.phonetics.chars.map(h=>`${h.py}${h.tone}`).join(" "))}　声调 ${t(e.phonetics.tonePattern)}${(e.phonetics.alt||[]).length?`　又读 ${t(e.phonetics.alt.map(h=>`${h.char} ${h.py}${h.tone}`).join("、"))}`:""}</em>${(e.phonetics.issues||[]).map(h=>`<span class="mp-nm-ph-i">${t(h.text)}</span>`).join("")}</div>`:`<div class="mp-nm-ph"><b>音韵</b><em>${t(e.phonetics?e.phonetics.reason:"未算")}</em></div>`;return`<section class="mp-nm" aria-label="名字评估">
      ${l(e.fullName||"",`字库 ${e.stats&&e.stats.libSize?e.stats.libSize:""} 字${e.stats&&e.stats.unknown?`　未收录 ${e.stats.unknown}`:""}`)}
      ${r}
      ${c}
      ${p}
      ${u}
      <div class="mp-nm-verd">${t(e.verdict||"")}</div>
      <div class="mp-nm-note">${(e.notes||[]).map(h=>"※ "+t(h)).join("<br>")}</div>
    </section>`},o.briefHTML=function(e){return e?e.brief?o.summaryHTML(e.brief):o.factHeadHTML(e.factHead):""},o.oneLineHTML=function(e,n){if(!e||!e.strength||!e.strength.level)return"";const i=n||{},l=i.life||null,r=i.marriage||null,c=e.dayMaster||{},m=e.pillars&&e.pillars.month&&e.pillars.month.branch||"",p=`${c.stem||""}${c.element||""}${e.strength.level}${m?`，生${m}月`:""}`,u=[],h=l&&l.career&&l.career.type&&l.career.type.label;if(h&&u.push(`事业偏${String(h).split("、")[0]}`),l&&l.wealth&&l.wealth.tier){const M=String(l.wealth.tier).split("（")[0];u.push(M==="平"?"财平":`财是${M}`)}const v=r&&r.types&&r.types[0];v&&v.label&&u.push(`婚缘${String(v.label).replace(/型$/,"")}`);const k=r&&r.windows?r.windows.filter(M=>!M.past)[0]:null;return k&&u.push(`最可能动在 ${k.year} 年（${k.age}岁）`),`<section aria-label="一眼看" style="margin:10px 0 0;padding:9px 12px;border-left:3px solid var(--gold)"><p style="margin:0;line-height:1.65">${u.length?`<h2 class="mp-yiyan-h">一眼看</h2>　${t(p)}：${t(u.join("；"))}。`:`${t(p)}。`}</p></section>`},o.summaryHTML=function(e){if(!e||!e.lead)return"";const n=(e.sections||[]).map(r=>`<div class="mp-br-sec"><b>${t(r.h)}</b><p>${t(r.t)}</p></div>`).join(""),i=e.advice&&e.advice.length?`<div class="mp-br-adv"><b>可以试着做的</b><ul>${e.advice.map(r=>`<li>${t(r)}</li>`).join("")}</ul></div>`:"",l=e.chips&&e.chips.length?`<div class="mp-br-chips">${e.chips.map(r=>`<span>${t(r)}</span>`).join("")}</div>`:"";return`<section class="mp-br" aria-label="先说结论">
      <div class="mp-br-h"><b>${t(e.title||"先看这一张")}</b>${l}</div>
      <p class="mp-br-lead">${t(e.lead)}</p>
      ${n}
      ${i}
      ${e.caveat?`<p class="mp-br-cav">※ ${t(e.caveat)}</p>`:""}
      ${e.footer?`<p class="mp-br-foot">${t(e.footer)}</p>`:""}
    </section>`},o.factHeadHTML=function(e){if(!e||!e.headline)return"";const n=(e.facts||[]).map(i=>`<div class="mp-br-sec"><b>${t(i.k)}</b><p>${t(i.v)}</p></div>`).join("");return`<section class="mp-br mp-fh" aria-label="先说结论">
      <div class="mp-br-h"><b>${t(e.kicker||"一览")}</b></div>
      <p class="mp-br-lead">${t(e.headline)}</p>
      ${n}
      ${e.note?`<p class="mp-br-cav">※ ${t(e.note)}</p>`:""}
    </section>`},o.baziHTML=function(e,n){const i=[["year","年柱"],["month","月柱"],["day","日柱"],["hour","时柱"]].filter(([x])=>e.pillars[x]),l={year:"年",month:"月",day:"日",hour:"时"},r={木:"wood",火:"fire",土:"earth",金:"metal",水:"water"},c={比肩:"tg-bi",劫财:"tg-bi",食神:"tg-shi",伤官:"tg-shi",偏财:"tg-cai",正财:"tg-cai",七杀:"tg-guan",正官:"tg-guan",偏印:"tg-yin",正印:"tg-yin"},m=x=>`<span class="tg ${c[x]||""}">${x}</span>`,p=x=>`<span class="wx-${r[x]||"earth"}">${mt(x)}${x}</span>`,u=x=>`<span class="ss-s ${x.luck||"neutral"}" title="${t(`${x.cat} · ${x.via}查${x.target} ｜ ${x.rule}`)}">${x.name}</span>`,h=(x,E)=>`<tr><td class="bz-lbl">${x}</td>${i.map(([ke])=>`<td data-c="${l[ke]}">${E(e.pillars[ke],ke)}</td>`).join("")}</tr>`,v=`<thead><tr><th scope="col" aria-label="项目"></th>${i.map(([x,E])=>`<th scope="col"${x==="day"?' class="bz-hdr-day"':""}>${E}</th>`).join("")}</tr></thead>`,k={寅:"木",卯:"木",巳:"火",午:"火",申:"金",酉:"金",亥:"水",子:"水",辰:"土",戌:"土",丑:"土",未:"土"},w={木:"火",火:"土",土:"金",金:"水",水:"木"},M={木:"土",土:"水",水:"火",火:"金",金:"木"},L=k[e.pillars.month.branch]||"土",R=["木","火","土","金","水"],pe=x=>x===L?"旺":w[L]===x?"相":w[x]===L?"休":M[x]===L?"囚":"死",K=`<tr><td class="bz-lbl">五行</td><td class="bz-wxs" colspan="${i.length}">${["旺","相","休","囚","死"].map(x=>{const E=R.find(ke=>pe(ke)===x)||L;return`<i><b class="wx-${r[E]}">${E}</b><em>${x}</em></i>`}).join("")}</td></tr>`,U=[h("十神",(x,E)=>E==="day"?`<span class="bz-zhuri">${e.input.gender==="male"?"元男":"元女"}</span>`:x.stemTenGod?m(x.stemTenGod):'<span class="pp-dim">—</span>'),h("天干",x=>`<span class="bz-big ${"wx-"+r[x.stemElement]}">${x.stem}</span>`),h("地支",x=>`<span class="bz-big ${"wx-"+r[x.branchElement]}">${x.branch}</span>`),h("藏干",x=>x.hidden.map(E=>`<i class="bz-cg wx-${r[E.element]}">${E.stem}·${E.element}</i>`).join("")),h("支神",x=>x.hidden.map(E=>m(E.tenGod)).join("<br>")),h("纳音",x=>x.nayin),h("空亡",x=>`<span class="pp-dim">${x.kongwang.join("")}</span>`),h("地势",x=>x.dishi),h("自坐",x=>x.zizuo),h("神煞",x=>x.shenshaDetail&&x.shenshaDetail.length?`<span class="pp-ss">${x.shenshaDetail.map(u).join("")}</span>`:'<span class="pp-dim">—</span>'),K].join(""),X=Object.entries(e.wuxing).map(([x,E])=>`<span class="pp-chip wx-${r[x]}">${mt(x)}${x} ${E}</span>`).join(""),te=e.frame||{},D=x=>x==="大吉"||x==="吉"?"ok":x==="大忌"||x==="忌"?"warn":"",O=(x,E)=>E?`<div class="pp-sec"><div class="pp-sec-h">${x}</div>${E}</div>`:"",ae=te.patternScore,y=ae?`<div class="pp-tl pp-dim" title="${t(ae.detail||"")}">成格分 ${ae.grade?`${t(ae.grade)}　${ae.score}/100`:"外格不评分"}　${t(ae.verdict||"")}</div>`:"",He=te.geju&&te.geju.length?`
      <div class="pp-tl">${te.primary?`主格 <b>${t(te.primary.name)}</b>　${t(te.primary.evidence)}`:""}</div>
      <div class="pp-chips">${te.geju.map(x=>{const E=x.status==="破格",ke=x.status==="待定"||x.status==="假从",xe=`${x.evidence||""}${Array.isArray(x.breaks)&&x.breaks.length?`；破：${x.breaks.join("；")}`:""}`;return`<span class="pp-chip ${E?"broken":ke?"warn":""}" title="${t(xe)}">${t(x.name)}<i class="pp-drel">${t(x.kind)}${x.status?`·${t(x.status)}`:""}</i></span>`}).join("")}</div>${y}`:"",Te=(()=>{const x=Array.isArray(te.yongshen&&te.yongshen.neutral)?te.yongshen.neutral:[],E=new Set(te.yongshen&&te.yongshen.neutralTenGods||[]);return`${(te.yongshen&&te.yongshen.avoidTenGods||[]).filter(xe=>!E.has(xe)).map(xe=>`<span class="pp-chip warn">${t(xe)}</span>`).join("")}${[...E].map(xe=>`<span class="pp-chip neu" title="局中分量近零，按中性偏忌看">${t(xe)}</span>`).join("")}${x.length?`<span class="pp-chip neu" title="忌神中全局不足 0.5 分的那几行；仍在忌里参与行运评分">中性偏忌 ${x.map(xe=>`${t(xe.element)} ${t(xe.weight)} 分`).join("、")}</span>`:""}`})(),Se=te.yongshen?`
      <div class="pp-tl">喜 ${te.yongshen.favor.map(p).join("")}　忌 ${te.yongshen.avoid.map(p).join("")}　<span class="pp-dim">${t(te.yongshen.method)}</span></div>
      <div class="pp-chips">${te.yongshen.favorTenGods.map(x=>`<span class="pp-chip ok">${t(x)}</span>`).join("")}${Te}</div>
      ${(te.yongshen.disputed||[]).length?`<div class="pp-tl pp-dim">有争议：${te.yongshen.disputed.map(x=>`${t(x.element)}（扶抑为${t(x.favorRole)}·${t(x.favorVerb)}，${t(x.climate)}盘调候忌${t(x.element)}）`).join("、")}　保留在喜用，不列入忌</div>`:""}
      ${te.yongshen.combination?`<div class="pp-tl">组合取舍（官杀该制还是该化）</div><div class="pp-chips">${te.yongshen.combination.rows.map(x=>`<span class="pp-chip ${/忌|慎用|耗身/.test(x.action)?"warn":/^(用|可化|可用)/.test(x.action)?"ok":"neu"}" title="${t(x.note)}">${t(x.role)} ${t(x.action)}</span>`).join("")}</div>`:""}
      <div class="pp-tl pp-dim">${t(te.yongshen.detail)}</div>`:"",Me=e.climate||te.yongshen&&te.yongshen.climate||null,z=Me?(()=>{const x=Math.max(2,Math.min(98,Math.round(((Number(Me.temp)||0)+3)/6*100))),E=Me.need?`<em>调候取</em><b>${t(Me.need.stem+Me.need.element)}</b>`:"<em>气候平和</em>",ke=!!(te.yongshen&&Array.isArray(te.yongshen.disputed))&&te.yongshen.disputed.some(lt=>lt.element===Me.avoidElement),xe=Me.need?`<em>忌</em><b>${t(Me.avoidElement)}</b>${ke?'<span class="pp-dim">（有争议）</span>':""}`:"",Qe=(Me.evidence||[]).length?`<em>依据</em><span>${t(Me.evidence.join("、"))}</span>`:"",Be=Me.priority==="调候优先"?'<span class="mp-cli-p">调候优先</span>':'<span class="mp-cli-p">扶抑为主</span>',Ue=e.frame&&e.frame.yongshen&&e.frame.yongshen.qt,wt=Ue?`<div class="mp-qt">
          <div class="mp-qt-h"><b>穷通宝鉴</b><span>${t(Ue.label)}</span></div>
          <div class="mp-qt-y"><em>用神</em>${Ue.yong.map((lt,gt)=>`<b class="${gt===0?"first":""}">${t(lt)}</b>`).join("")}<em>首取 ${t(Ue.primary)}</em></div>
          <div class="mp-qt-q" title="${t(Ue.quote)}">「${t(Ue.quote)}」<span>第 ${Ue.chapter} 章${Ue.truncated?" · 首段更长，摘句下略":""}${Ue.note?" · "+t(Ue.note):""}</span></div>
        </div>`:"";return`<section class="mp-cli" aria-label="寒暖燥湿">
        <div class="mp-cli-h"><b>寒暖燥湿</b><span class="mp-cli-k">${t(Me.label||"")}</span>${Be}</div>
        <div class="mp-cli-bar" title="寒 ← → 热"><i style="left:${x}%"></i></div>
        <div class="mp-cli-axis"><span>寒</span><span>平</span><span>热</span></div>
        <div class="mp-cli-row">${E}${xe}${Qe}</div>
        <div class="mp-cli-narr">${t(Me.narration||"")}</div>
        ${wt}
      </section>`})():"",A=te.godStats?`<div class="pp-chips">${Object.entries(te.godStats.groups).map(([x,E])=>`<span class="pp-chip">${x} ${E}</span>`).join("")}</div>`:"",C=e.dayun.list.map(x=>{const E=x.luck||null;return`<span class="pp-chip ${E?D(E.tier):""}" title="${t(`${x.fromDate?`${x.fromDate} 交运；`:""}${E?`${E.tier} ${E.score}｜${(E.reasons||[]).join("；")}`:""}`)}">${x.startAge} ${x.ganzhi}${x.relations&&x.relations.length?` <i class="pp-drel">${x.relations.join("")}</i>`:""}${E?` ${E.tier}`:""}</span>`}).join(""),be=e.liunian&&e.liunian.length?`<div class="pp-chips">${e.liunian.slice(0,8).map(x=>{const E=x.luck||null,ke=x.suiyun&&Array.isArray(x.suiyun.signals)?x.suiyun.signals:[],xe=ke.length?`｜${ke.map(Qe=>Qe.detail).join("；")}`:"";return`<span class="pp-chip ${E?D(E.tier):""}" title="${t(E?`${E.tier} ${E.score}｜${(E.reasons||[]).join("；")}${xe}`:xe.replace(/^｜/,""))}">${x.year} ${x.ganzhi}${E?` ${E.tier}`:""}</span>`}).join("")}</div>`:"",ue=(e.liunian||[]).filter(x=>x.suiyun&&Array.isArray(x.suiyun.signals)&&x.suiyun.signals.length),de=e.suiyunClassic,Ne=de?`<div class="pp-dim pp-sy-src" title="${t(de.plain||"")}">《${t(de.bookName||"")}·${t(de.chapter||"")}》「${t(de.quote||"")}」</div>`:"",f=ue.length?`<div class="pp-tl pp-dim">岁运提示（只标干支变动，不判吉凶）</div><div class="pp-chips">${ue.map(x=>`<span class="pp-chip" title="${t(`${x.suiyun.signals.map(E=>E.detail).join("；")}｜${x.suiyun.note||""}`)}">${x.year} ${t(x.suiyun.signals.map(E=>`${E.type}${(E.type.startsWith("流年")||E.type.startsWith("大运"))&&E.target?`·${E.target}`:""}`).join("/"))}</span>`).join("")}</div>${Ne}`:"",V=e.strength&&e.strength.boundary&&e.strength.boundary.near&&e.strength.boundary.nearest?`<span class="pp-chip warn" title="${t(e.strength.boundary.plain||"")}">临界·离${t(e.strength.boundary.nearest.to)} ${e.strength.boundary.nearest.gap} 分</span>`:"",Y=e.strength?`<div class="pp-str">日主强弱：<b>${e.strength.level}</b>${e.strength.score}${V}　<span class="pp-dim">${e.strength.detail}</span></div>`:"",j=e.strength&&e.strength.branchStructure,ye=j?(()=>{const x=j.branches.map(Be=>`${t(Be.label)}${t(Be.branch)}<i class="pp-drel">·${t(Be.camp)}</i>${j.placeholderHour&&Be.key==="hour"?'<span class="pp-dim">占位</span>':""}`).join(" "),E=j.odd&&j.odd.length?`<span class="pp-st-odd">异类 ${j.odd.map(Be=>`${t(Be.label)}${t(Be.branch)}（${Be.weight}分）`).join("、")}</span>`:'<span class="pp-st-odd">无异类</span>',ke=j.congProb!=null?`　从格 ${t(j.congRange)}`:"　不套从格概率",xe=j.balance||{},Qe=xe.branch?`　支 ${xe.branch.A}:${xe.branch.B}　合干 ${xe.total?`${xe.total.A}:${xe.total.B}`:"—"}`:"";return`<div class="pp-struct" title="${t(`${j.method}；${j.note}`)}"><span class="pp-st-code">${t(j.code)}</span>${x}　${E}${ke}${Qe}<span class="pp-dim">　静态结构，只作标注，不改上面的旺衰评分</span></div>`})():"",we=e.relations&&Array.isArray(e.relations.anhe)?e.relations.anhe:[],F=we.length?`<div class="pp-anhe" title="${t(e.relations.anheNote||"")}"><b>暗合</b>${we.map(x=>t(x)).join("　")}<span class="pp-dim">　另列，不并入上面的合冲刑害；${we.length===1?"只一对，按口径可忽略":`共 ${we.length} 对`}</span></div>`:"",fe=e.shensha&&e.shensha.groups||[],Ve=fe.length?`
      <div class="pp-ssx">
        <div class="ssx-h"><b>神煞全览</b><span>共 ${e.shensha.count} 见 · ${fe.length} 类 · 悬停看查法</span></div>
        ${fe.map(x=>`<div class="pp-ssg"><span class="ssg-gt">${x.cat}</span><span class="ssg-gi">${x.items.map(E=>`<span class="pp-ssi ${E.luck||"neutral"}" title="${t(`${E.via}查${E.target} ｜ ${E.rule}`)}">${E.name}<em>${E.pillars.map(ke=>l[ke]||"").join("")}</em></span>`).join("")}</span></div>`).join("")}
        <div class="ssx-h" style="border-top:none;padding-top:4px;margin-top:4px">神煞只作参考，吉凶仍须看格局、旺衰与行运。</div>
      </div>`:"",nt=n&&n.marriage,vt=nt?(()=>{const x=nt,E=(x.windows||[]).map(ke=>`<span class="mp-mar-y${ke.past?" past":""}" title="${t(`${ke.ganzhi}年 · ${ke.dayun?ke.dayun+"运 · ":""}${(ke.reasons||[]).join("；")}`)}">${ke.year}<em>${ke.age}岁·${ke.kind}</em></span>`).join("");return`<section class="mp-mar" aria-label="婚姻">
        <div class="mp-mar-h"><b>婚姻</b><i class="mp-mar-tag">${t(x.type&&x.type.label||"")}</i></div>
        <div class="mp-mar-yrs">${E||'<span class="pp-dim">20–45 岁未见明显动婚年份</span>'}</div>
        <ol class="mp-mar-lines">${(x.lines||[]).map(ke=>`<li>${t(ke)}</li>`).join("")}</ol>
        <details class="mp-mar-b"><summary>依据与口径</summary><div>${t(x.basis||"")}</div></details>
      </section>`})():"",Mt=n&&n.life,yt=Mt?(()=>{const x=Mt,E=[["career","事业",x.career],["wealth","财运",x.wealth],["study","学业",x.study],["health","健康",x.health],["children","子女",x.children],["kin","六亲",x.kin]].filter(xe=>xe[2]&&Array.isArray(xe[2].lines)&&xe[2].lines.length);if(!E.length)return"";const ke=(xe,Qe,Be)=>`<div class="mp-life-f" data-face="${xe}"><b>${t(Qe)}</b>${Be.lines.map(Ue=>`<p>${t(Ue)}</p>`).join("")}</div>`;return`<section class="mp-life" aria-label="人生六面">
        <div class="mp-life-h"><b>人生六面</b><i class="mp-life-tag">事业 · 财运 · 学业 · 健康 · 子女 · 六亲</i></div>
        <div class="mp-life-grid">${E.map(([xe,Qe,Be])=>ke(xe,Qe,Be)).join("")}</div>
        <details class="mp-life-b"><summary>口径</summary><div>六面共用同一套原料（十神权重、用神喜忌、大运流年），各自口径见每段末尾说明。属规则化读法，不是对具体事件的断言。</div></details>
      </section>`})():"",ua=n&&n.chenggu,ft=ua?(()=>{const x=ua,E=["year","month","day","hour"].map(xe=>{const Qe=x.weights&&x.weights[xe]||{label:""};return`<span class="mp-bzcg-w">${t(String(Qe.label).split(" ")[0])} <b>${t(String(Qe.label).split(" ")[1]||"")}</b></span>`}).join(""),ke={上上:"band-top",中上:"band-good",中平:"band-mid",中下:"band-weak",下下:"band-low"}[x.verdict&&x.verdict.band]||"band-mid";return`<section class="mp-bzcg open" aria-label="袁天罡称骨">
        <div class="mp-bzcg-h"><b>袁天罡称骨</b><i class="mp-bzcg-tag">民俗参考</i></div>
        <div class="mp-bzcg-hero"><b>${t(x.total&&x.total.label||"")}</b><span class="mp-bzcg-bandchip ${ke}">${t(x.verdict&&x.verdict.band||"")}</span></div>
        <div class="mp-bzcg-lunar">${t(x.lunar&&x.lunar.text||"")}</div>
        <div class="mp-bzcg-ws">${E}</div>
        ${x.song&&x.song.text?`<div class="mp-bzcg-song">「${t(x.song.text)}」</div>`:""}
        ${x.song&&x.song.plain?`<div class="mp-bzcg-plain"><em>释义</em>${t(x.song.plain)}</div>`:""}
        ${x.verdict&&x.verdict.text?`<div class="mp-bzcg-band">${t(x.verdict.text)}</div>`:""}
        <div class="mp-bzcg-note">称骨为通行本口径的民俗参考，与上方四柱旺衰是两套独立口径，互不推导。</div>
      </section>`})():"";return o.briefHTML(e)+o.oneLineHTML(e,n)+`<div class="pp" style="padding:12px">
      <table class="pp-bz">${v}<tbody>${U}</tbody></table>
      <div class="mp-bzcg-note">行名（十神 / 藏干 / 纳音 / 空亡 / 地势 / 自坐 / 神煞）是命理术语，白话对照见解读区「名词解释」。</div>
      ${e.hourUnknown?'<div class="pp-warn" role="note">时柱暂缺：只排年/月/日三柱，起运与交运按日估算。时柱按正午暂算，涉及时柱的结论仅供参考。</div>':""}
      <div class="pp-rel"><div><b>天干</b>${e.relations&&e.relations.stems.length?e.relations.stems.join(" · "):"—"}</div>
      <div><b>地支</b>${e.relations&&e.relations.branches.length?e.relations.branches.join(" · "):"—"}</div></div>
      ${Y}
      ${ye}
      ${F}
      ${O("格局",He)}
      ${O("用神",Se)}
      ${vt}
      ${yt}
      ${z}
      ${Array.isArray(e.classics)&&e.classics.length?`<section class="mp-cl" aria-label="古籍原文">
        <div class="mp-cl-h"><b>古籍原文</b><span>照录通行本，释义为白话自撰</span></div>
        ${e.classics.map(x=>`<div class="mp-cl-e">
          <div class="mp-cl-t"><b>${t(({ziping:"子平真诠",ditian:"滴天髓",sanming:"三命通会"}[x.book]||x.book)+"·"+x.chapter)}</b></div>
          <div class="mp-cl-q">「${t(x.quote)}」</div>
          <div class="mp-cl-p">${t(x.plain)}</div>
        </div>`).join("")}
      </section>`:""}
      ${O("五行与十神",`<div class="pp-chips">${X}</div>${A}`)}
      ${O("大运",`${o.curveHTML(e)}<div class="pp-chips">${C}</div>`)}
      ${be?O("流年",be+f):""}
      ${e.palaces?O("胎命身",`<div class="pp-chips">
        <span class="pp-chip" title="${t(e.palaces.taiyuan.note)}">胎元 ${t(e.palaces.taiyuan.ganzhi)}</span>
        ${e.palaces.taixi?`<span class="pp-chip" title="${t(e.palaces.taixi.note)}">胎息 ${t(e.palaces.taixi.ganzhi)}</span>`:""}
        ${e.palaces.minggong?`<span class="pp-chip" title="${t(e.palaces.minggong.note)}">命宫 ${t(e.palaces.minggong.ganzhi)}</span>`:""}
        ${e.palaces.shengong?`<span class="pp-chip" title="${t(e.palaces.shengong.note)}">身宫 ${t(e.palaces.shengong.ganzhi)}</span>`:""}
        ${!e.palaces.minggong||!e.palaces.shengong?'<span class="pp-chip" title="命宫与身宫由生月与生时支合数定宫；时柱暂缺，这两宫不排">命宫·身宫 时柱暂缺不排</span>':""}
      </div>`):""}
      ${Ve}
      ${ft}
      <div style="margin-top:8px;font-size:12px;color:var(--muted)">上一节 ${e.jieqi.previous.name} ${e.jieqi.previous.time}　下一节 ${e.jieqi.next.name} ${e.jieqi.next.time}　${e.dayun.rule}，${e.dayun.startAge.years}岁起运${e.dayun.jiao&&e.dayun.jiao.at?`（交运 ${e.dayun.jiao.at}，${e.dayun.jiao.frame}）`:""}${e.dayun.startAgeExact&&Number.isInteger(e.dayun.startAgeExact.years)?`　精确 ${e.dayun.startAgeExact.years}年${e.dayun.startAgeExact.months}月${e.dayun.startAgeExact.days}天${e.dayun.startAgeExact.hours}时（截断到日时；上面是四舍五入到月）`:""}</div>
    </div>`};const Fa={natal:"命盘解析",divination:"卦象解析",card:"牌阵解析"},ka={同向:"good",有张力:"watch",互补:"alt"},Ia=e=>`<div class="mp-cross">${e.map(n=>{const i=ka[n.stance]||"plain";return`<div class="mp-cross-row">
      <div class="mp-cross-h"><span class="mp-cross-l">${t(n.label)}</span><span class="mp-cross-tag t-${i}">${t(n.stance||"—")}</span></div>
      <div class="mp-cross-b">
        <div class="mp-cross-cell"><b>八字</b><span>${t(n.bazi||"—")}</span></div>
        <div class="mp-cross-cell"><b>紫微</b><span>${t(n.ziwei||"—")}</span></div>
      </div>
      ${n.note?`<div class="mp-cross-note">${t(n.note)}</div>`:""}
    </div>`}).join("")}</div>`,Et={positive:["偏顺","good"],negative:["偏卡","watch"],mixed:["两头都有","alt"],undetermined:["暂难定向","plain"]},za={high:"高",medium:"中",low:"低"},Ba={木:"木",火:"火",土:"土",金:"金",水:"水"};o.envRatio=function(){try{if(typeof location<"u"&&location.search){const e=/[?&]env=(\d{1,3})/.exec(location.search);if(e)return Math.max(0,Math.min(100,Number(e[1])))}if(typeof localStorage<"u"){const e=localStorage.getItem("mp-env-ratio");if(e!==null&&e!=="")return Math.max(0,Math.min(100,Number(e)))}}catch{}return 100},o.envFor=function(e,n){const i=e&&e.envelope;if(!i||n&&n.envelope===!1)return null;const l=o.envRatio();if(l>=100)return i;if(l<=0)return null;const r=typeof window<"u"&&(window.Engine||window.__PP&&window.__PP.Engine)||null;return r&&typeof r.pickVariant=="function"?r.pickVariant(i.meta&&i.meta.chart_id,l)==="envelope"?i:null:i},o.envelopeHeadHTML=function(e){if(!e||!e.verdict||!e.verdict.headline)return"";const n=e.verdict,[i,l]=Et[n.direction]||Et.undetermined,r=(e.evidence||[]).length,c=(e.factors||[]).length,m=(e.conflicts||[]).length,p=`按 ${r} 条盘面事实、${c} 条关键因素推出来的${m?`；其中 ${m} 处各家有分歧，已在文末标明`:""}。把握说的是这套规则推得有多一致，不是这件事实际发生的概率。`;return`<div class="mp-env-head">
      <h2 class="mp-env-kicker">结论</h2>
      <div class="mp-env-hl">${t(n.headline)}</div>
      <div class="mp-env-row">
        <span class="mp-env-dir t-${l}">${t(i)}</span>
        <details class="mp-env-confq">
          <summary class="mp-env-conf">把握 ${t(za[n.confidence]||"中")}</summary>
          <div class="mp-env-confq-body">${t(p)}</div>
        </details>
        ${e.degraded?'<span class="mp-env-deg">已简化</span>':""}
      </div>
      ${n.condition?`<div class="mp-env-cond">${t(n.condition)}</div>`:""}
    </div>`},o.envelopeHTML=function(e){if(!e||!Array.isArray(e.factors)||!e.factors.length)return"";const n=new Map((e.evidence||[]).map(p=>[p.id,p])),i=e.factors.map((p,u)=>{const h=(p.evidence_refs||[]).map(w=>n.get(w)).filter(Boolean),v=h.length?`<details class="mp-env-why"><summary>为什么</summary><div class="mp-env-why-body">${h.map(w=>`<div class="mp-env-ev"><b>${t(w.label)}</b><span>${t(w.detail)}</span></div>`).join("")}</div></details>`:"",k=p.duplicate_count?`<span class="mp-env-dup">另有 ${p.duplicate_count} 处同义表述已并入</span>`:"";return`<div class="mp-env-f-row">
        <div class="mp-env-f-no">${u+1}</div>
        <div class="mp-env-f-main">
          <div class="mp-env-f-top"><b>${t(p.name)}</b><span class="mp-env-f-state">${t(p.state)}</span>${k}</div>
          <div class="mp-env-f-impact">${t(p.impact)}</div>
          ${v}
        </div>
      </div>`}).join(""),l=(e.timeline||[]).length?`<div class="mp-env-tl">${e.timeline.map(p=>`<div class="mp-env-tl-row"><span class="mp-env-tl-w">${t(p.window)}</span>${p.pace?`<span class="mp-env-tl-p">${t(p.pace)}</span>`:""}${p.note?`<span class="mp-env-tl-n">${t(p.note)}</span>`:""}</div>`).join("")}</div>`:"",r=(e.advice||[]).length?`<div class="mp-env-adv"><h3 class="mp-env-adv-h">怎么做</h3><ol>${e.advice.map(p=>`<li>${t(p)}</li>`).join("")}</ol></div>`:"",c=e.risk?`<div class="mp-env-risk"><h3 class="mp-env-risk-h">留意</h3>${t(e.risk)}</div>`:"",m=(e.conflicts||[]).length?`<details class="mp-env-cf"><summary>流派说明（${e.conflicts.length} 条）</summary><div class="mp-env-cf-body">${e.conflicts.map(p=>`<div class="mp-env-cf-item"><b>${t(p.topic)}</b>${(p.views||[]).map(u=>`<div class="mp-env-cf-view"><span>${t(u.school)}</span>${t(u.stance)}</div>`).join("")}${p.note?`<em>${t(p.note)}</em>`:""}</div>`).join("")}</div></details>`:"";return`<div class="mp-env">
      <h2 class="mp-env-sec-h">关键几点</h2>
      <div class="mp-env-f">${i}</div>
      ${l}${r}${c}${m}
    </div>`},o.interpretHTML=function(e,n){if(!e||!(e.dimensions&&e.dimensions.length||e.sections&&e.sections.length)&&!e.error&&!e.answer)return"";const l=!!(n&&n.folded),r=(e.dimensions||[]).map((f,V)=>`<div class="mp-it-dim${f.focused?" focus":""}">
      <div class="mp-it-dh"><span class="mp-it-dno">${V+1}</span><span class="mp-it-dlabel">${t(f.label)}</span>${f.focused?'<span class="mp-it-focus">最贴近你的问题</span>':""}${f.confidence?`<span class="mp-it-conf c-${t(f.confidence)}" title="这一维推演的稳定程度，不是这件事发生的概率">把握 ${t(f.confidence)}</span>`:""}</div>
      ${f.plain?`<div class="mp-it-dplain">${t(f.plain)}</div>`:""}
      <div class="mp-it-dtext">${t(f.text)}</div>
      ${f.evidence&&f.evidence.length?`<details class="mp-it-ev"><summary>依据 · ${t(f.evidence.length)} 条盘面事实</summary><div class="mp-it-ev-body">${f.evidence.map(Y=>`<span class="mp-it-ev-item">${t(Y)}</span>`).join("")}<span class="mp-it-ev-tech">技法：${t(e.technique||e.systemLabel||"")}</span></div></details>`:""}
      ${f.knowledge&&f.knowledge.length?`<div class="mp-it-knowref"><a href="#mp-sec-know">依据与出处 ${f.knowledge.length} 条 →</a>${f.knowledge.some(Y=>Y.status!=="settled")?'<span class="know-flag">本维有异说或待核实</span>':""}</div>`:""}
      ${f.advice?`<div class="mp-it-adv"><b>建议</b>${t(f.advice)}</div>`:""}
    </div>`).join(""),c=e.outline&&e.outline.length?`<div class="mp-outline"><h3 class="mp-outline-h">一页读懂</h3>${e.outline.map(f=>`<div class="mp-outline-row"><b>${t(f.label)}</b><span>${t(f.text)}</span></div>`).join("")}</div>`:"",m=e.sections||[],p=m.filter(f=>f.kind!=="method"),u=m.filter(f=>f.kind==="method"),h=m.length?`<nav class="mp-toc" aria-label="报告目录">${p.map(f=>`<a href="#mp-sec-${t(f.key)}">${t(f.label)}</a>`).join("")}${u.length?'<a href="#mp-sec-method">方法与出处</a>':""}</nav>`:"",v=e.tables&&e.tables.length?`<div class="mp-tables">${e.tables.filter(f=>Array.isArray(f.rows)&&f.rows.length).map(f=>`<div class="mp-table-wrap">
          <div class="mp-table-h">${t(f.title)}</div>
          <div class="mp-table-scroll"><table class="mp-table">
            <thead><tr>${f.columns.map(V=>`<th scope="col">${t(V)}</th>`).join("")}</tr></thead>
            <tbody>${f.rows.map(V=>`<tr>${V.map((Y,j)=>`<td data-label="${t(f.columns[j]||"")}">${t(Y)}</td>`).join("")}</tr>`).join("")}</tbody>
          </table></div>
        </div>`).join("")}</div>`:"",k=f=>String(f||"").split(`
`).map(V=>`<div class="mp-it-p">${t(V).replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>")}</div>`).join(""),w=(e.dimensions||[]).reduce((f,V)=>f.concat((V.knowledge||[]).map(Y=>({...Y,dimLabel:V.label}))),[]),M=Array.isArray(e.facts)?e.facts:[],L={};for(let f=0;f<M.length;f+=1)L[M[f].id]=f+1;const R=f=>{const V=Array.isArray(f.refs)?f.refs.filter(j=>L[j]):[];return V.length?`<div class="mp-it-refs"><a href="#mp-facts">${V.map(j=>L[j]).sort((j,ye)=>j-ye).map(j=>`[${j}]`).join("")}</a> 盘面事实</div>`:""},pe=M.length?`<details class="mp-it-sec mp-it-facts" id="mp-facts">
        <summary><span class="mp-it-sh">盘面事实</span><span class="mp-it-mnum">${M.length} 条 · 正文里的 [n] 指这里</span></summary>
        <div class="mp-it-sub">${M.map((f,V)=>`<div class="fact-row"><em class="fact-no">[${V+1}]</em>${f.group===f.label?"":`<em class="fact-g">${t(f.group)}</em>`}<b>${t(f.label)}</b><span>${t(f.value)}</span></div>`).join("")}</div>
      </details>`:"",K=f=>`<div class="mp-it-sec${f.tone?` tone-${t(f.tone)}`:""}" id="mp-sec-${t(f.key)}">
        <h3 class="mp-it-sh">${t(f.label)}${R(f)}</h3>
        <div class="mp-it-stext">${Array.isArray(f.items)&&f.items.length?Ia(f.items):k(f.text)}</div>
      </div>`,U=u.length||w.length?`<details class="mp-it-sec mp-it-method" id="mp-sec-method">
        <summary><span class="mp-it-sh">方法与出处</span><span class="mp-it-mnum">${u.length?`${u.length} 段`:""}${u.length&&w.length?" · ":""}${w.length?`依据 ${w.length} 条`:""} · 怎么算的、哪里没算、口径分歧</span></summary>
        ${w.length?`<div class="mp-it-sub" id="mp-sec-know"><div class="mp-it-sh">依据与出处</div>${w.map(f=>`<div class="know-row"><span class="know-status ${t(f.status)}">${t(f.statusLabel)}</span><span class="know-body"><em class="know-dim">${t(f.dimLabel)}</em><b>${t(f.gist)}</b>${t(f.detail)}${f.source?`<i>出处：${t(f.source)}</i>`:""}${f.note?`<em>注：${t(f.note)}</em>`:""}</span></div>`).join("")}${e.knowledgeNote?`<div class="know-disc">${t(e.knowledgeNote)}</div>`:""}</div>`:""}
        ${u.map(f=>`<div class="mp-it-sub"><div class="mp-it-sh">${t(f.label)}</div><div class="mp-it-stext">${Array.isArray(f.items)&&f.items.length?Ia(f.items):k(f.text)}</div></div>`).join("")}
      </details>`:"",X=m.length||w.length||M.length?`<div class="mp-it-secs">${p.map(K).join("")}${pe}${U}</div>`:"",te=[e.systemLabel,Fa[e.moduleType]||e.moduleType].filter(Boolean),D=e.ask,O=D&&D.question?t(D.question):"",ae=D&&(O||D.direction&&D.direction!=="general")?`<div class="mp-it-ask">${O?`<span class="ask-q">问题：${O}</span><span class="ask-sep">｜</span>`:""}<span class="ask-d">询问方向：${t(D.directionLabel||"综合")}</span></div>`:"",y=e.answer?`<div class="mp-it-ans"><b>${O?"先答所问":"先看结论"}</b>${t(e.answer)}</div>`:"",He=e.plain?`<div class="mp-it-plain"><b>说人话</b>${t(e.plain)}</div>`:"",Te=e.followups&&e.followups.length?`<div class="mp-it-fu"><b>还可以这样追问</b><ul>${e.followups.map(f=>`<li>${t(f)}</li>`).join("")}</ul></div>`:"",Se=e.glossary&&e.glossary.length?`<details class="mp-it-gloss"><summary>名词解释（${e.glossary.length} 条）</summary>${e.glossary.map(f=>`<div><span>${t(f.term)}</span>${t(f.plain)}</div>`).join("")}</details>`:"",Me=e.limits&&e.limits.length?`<details class="mp-it-limits"><summary>本插件不回答什么（${e.limits.length} 条）</summary>${e.limits.map(f=>`<div><b>${t(f.title)}</b>${t(f.text)}</div>`).join("")}</details>`:"",A=e.system&&/^(liuyao|meihua|daliuren|qimen|tarot|xiaoliuren)$/.test(e.system)?`<div class="mp-askcopy-row"><button type="button" class="mp-askcopy" data-mp-askcopy="${t(e.system)}">复制问事提示</button><span class="mp-askcopy-hint">把这张盘和你的问题打包成一段提示，粘到任何对话里都能用</span></div>`:"",C=e.guide?`<details class="mp-guide">
      <summary><b>${t(e.guide.title)}</b><span class="mp-guide-sub">数 / 象 / 辞</span></summary>
      <div class="mp-guide-body">
        <p class="mp-guide-lead">${t(e.guide.lead)}</p>
        <ol class="mp-guide-layers">${(e.guide.layers||[]).map(f=>`<li><b>${t(f.name)}<i>${t(f.sub)}</i></b><span>${t(f.text)}</span><em>${t(f.hint)}</em></li>`).join("")}</ol>
        <div class="mp-guide-check"><b>${t(e.guide.check.title)}</b><ol>${(e.guide.check.items||[]).map(f=>`<li>${t(f)}</li>`).join("")}</ol><p>${t(e.guide.check.tail)}</p></div>
        <div class="mp-guide-parts"><b>${t(e.guide.parts.title)}</b><ul>${(e.guide.parts.rows||[]).map(f=>`<li><span>${t(f[0])}</span>${t(f[1])}</li>`).join("")}</ul><p>${t(e.guide.parts.tail)}</p></div>
        <p class="mp-guide-close">${t(e.guide.closing)}</p>
      </div></details>`:"",be=n&&n.noBody?"":o.envelopeHTML(o.envFor(e,n)),ue=e.fullRead&&window.__MP_FULL?window.__MP_FULL.html(e.fullRead):"",de=`${c}${h}<div class="mp-it-body">${r}</div>${X}${v}${C}${Te}${Se}`,Ne=ue?`${ue}<details class="mp-fr-fold"><summary>分维解析、盘面事实与报告目录（原有内容，点开看）</summary>${de}</details>`:de;return`<div class="mp-it${l?" folded":""}">
      <button type="button" class="mp-it-head" aria-expanded="${l?"false":"true"}">
        <span class="mp-it-arrow" aria-hidden="true">▾</span>
        <span class="mp-it-title">解析与详解</span>${te.map(f=>`<span class="mp-it-tag">${t(f)}</span>`).join("")}
        <span class="mp-it-hint">${l?"点击展开":"点击收起"}</span>
      </button>
      <div class="mp-it-wrap">
        ${be}
        ${A}
        ${ae}
        ${y}
        ${He}
        ${e.lead&&!ue?`<div class="mp-it-lead">${t(e.lead)}</div>`:""}
        ${e.error?`<div class="mp-it-err">这段解读这次没生出来，盘面数据本身是好的${e.errorId?`（编号 ${t(e.errorId)}，反馈时报它）`:""}${window.__MPCompose&&window.__MPCompose.devOn&&window.__MPCompose.devOn()?`<details class="mp-it-errd"><summary>失败原因（只在开发者视图显示）</summary><code>${t(e.error)}</code></details>`:""}</div>`:""}
        ${Ne}
        ${Me}
        <div class="mp-it-dis">${t(e.disclaimer)}</div>
      </div>
    </div>`},o.followupHTML=function(e){if(!e)return"";const n=e.evidence&&e.evidence.length?`<div class="mp-fu-ev">依据：${e.evidence.map(i=>t(i)).join("；")}　置信度：${t(e.confidence||"弱")}</div>`:"";return`<div class="mp-fu${e.ok?"":" miss"}">
      <div class="mp-fu-h">追问 · ${t(e.question)}</div>
      <div class="mp-fu-a">${t(e.answer)}</div>
      ${n}
    </div>`},o.solarLineHTML=function(e){if(!e)return"";const n=e.solarTime||{},i=typeof n.offsetMinutes=="number"?n.offsetMinutes:typeof e.offsetMinutes=="number"?e.offsetMinutes:null;if(i==null||!i)return"";const l=String(n.trueSolarText||e.trueSolarText||"");if(/时辰未知/.test(l))return"";const r=i>0?"+":"−",c=(Math.round(Math.abs(i)*10)/10).toFixed(1),m=/(\d{1,2}:\d{2})/.exec(l),p=String(n.note||""),u=/夏令时/.test(p)?'<b class="mp-solar-dst">已扣夏令时 1 小时</b>':"",h=p?`<details class="mp-solar-why"><summary>怎么算的</summary><div>${t(p)}</div></details>`:"";return`<p class="mp-solar">真太阳时修正 <b>${r}${c} 分</b>${m?`，时柱按 <b>${t(m[1])}</b> 起`:""}${u}${h}<span>（勾掉「真太阳时」就按钟表时间排）</span></p>`},o.envHeadHTML=function(e,n){const i=o.envFor(e,n),l=i?o.envelopeHeadHTML(i):"";return l||o.factHeadHTML(e&&e.factHead)},o.envBodyHTML=function(e,n){return o.envelopeHTML(o.envFor(e,n))},o.resultWithInterpret=function(e,n,i){const l=i&&i.noHead?"":o.envHeadHTML(n,i),r=o.interpretHTML(n,i);return l+(e||"")+r},o.caliberHTML=function(e){const n=e&&Array.isArray(e.switches)?e.switches.filter(u=>u&&u.key):[];if(!n.length)return"";const i=n.filter(u=>!u.error&&u.total>0),l=i.length?`${n.length} 组开关中 ${i.length} 组影响此盘：${i.map(u=>u.short||u.title).join("、")}。`:`本盘对 ${n.length} 组开关都不敏感：换成另一档也不变。`,r=u=>{if(u.error)return`<div class="mp-cdiff-same">未能对照：${t(u.error)}</div>`;if(!u.total)return'<div class="mp-cdiff-same">无变化 · 此盘不受这一开关影响</div>';const h=Array.isArray(u.roots)?u.roots:[];return h.length?`<div class="mp-cdiff-roots">${h.map(v=>`<div class="mp-cdiff-root"><span class="mp-cdiff-k">${t(v.label)}</span><span class="mp-cdiff-from">${t(v.from)}</span><span class="mp-cdiff-arrow" aria-hidden="true">→</span><span class="mp-cdiff-to">${t(v.to)}</span></div>`).join("")}</div>`:`<div class="mp-cdiff-same">无单一根因；逐字段差异 ${Number(u.total)||0} 处</div>`},c=u=>{const h=(Array.isArray(u.views)?u.views:[]).filter(v=>v&&v.changed);return u.error||!u.total||!h.length?"":`<table class="mp-cview"><thead><tr><th scope="col">项</th><th scope="col">${t(u.currentLabel)}</th><th scope="col">${t(u.altLabel)}</th></tr></thead><tbody>`+h.map(v=>`<tr><th scope="row">${t(v.label)}</th><td>${t(v.current)}</td><td>${t(v.alt)}</td></tr>`).join("")+"</tbody></table>"},m=u=>{const h=Array.isArray(u.categories)?u.categories:[];if(u.error||!u.total||!h.length)return"";const v=h.slice(0,6);return`<div class="mp-cdiff-cats">${v.map(k=>`<span class="mp-cdiff-cat">${t(k.name)} ${Number(k.count)||0} 处</span>`).join("")}`+(h.length>v.length?`<span class="mp-cdiff-cat">另 ${h.length-v.length} 类</span>`:"")+"</div>"},p=n.map(u=>`<div class="mp-cdiff-row"><div class="mp-cdiff-h"><b>${t(u.title)}</b><span class="mp-cdiff-count${u.total>0?" on":""}">${u.error?"未能对照":u.total?`${Number(u.total)||0} 处`:"无变化"}</span></div><div class="mp-cdiff-ab"><span class="mp-cdiff-pill now">当前 · ${t(u.currentLabel)}</span><span class="mp-cdiff-arrow" aria-hidden="true">→</span><span class="mp-cdiff-pill alt">换成 · ${t(u.altLabel)}</span></div>${r(u)}${c(u)}${m(u)}</div>`).join("");return`<details class="mp-cdiff" aria-label="口径对照">
      <summary><span class="mp-cdiff-title">口径对照</span><span class="mp-cdiff-lead">${t(l)}</span><span class="mp-cdiff-more">展开逐字差异</span></summary>
      <div class="mp-cdiff-body">${p}
        <div class="mp-cdiff-note">同一组输入、只换一个开关；只列变化字段与根因，不判哪套口径更准，也不改上方盘面。</div>
      </div>
    </details>`},o.handleHTML=function(e){return typeof e!="string"||!e?"":`<section class="mp-handle" aria-label="排盘句柄">
      <span class="mp-handle-title">排盘句柄</span>
      <code class="mp-handle-code" title="${t(e)}">${t(e)}</code>
      <button type="button" class="mp-handle-copy" data-handle-copy="${t(e)}" aria-label="复制排盘句柄">复制句柄</button>
      <span class="mp-handle-hint">追问同一张盘时把它连同增量参数（年份、方向、所问之事）一并交给助手，不必重报出生信息。句柄是编码不是加密，含出生时间与出生地，别公开贴出。</span>
    </section>`},o.revisionHTML=function(e){if(!e||typeof e!="object")return"";const n=Array.isArray(e.applied)?e.applied:[],i=Array.isArray(e.ignored)?e.ignored:[];if(!n.length&&!i.length)return"";const l=n.map(r=>{const c=r.fromDisplay==null?"（未设）":r.fromDisplay;return`<li><span class="k">${t(r.label||r.key)}</span><span class="v"><span class="old">${t(c)}</span> → <span class="new">${t(r.display)}</span></span></li>`}).join("");return`<section class="mp-revise" aria-label="一句话改参">
      <div class="mp-revise-head"><span class="mp-revise-title">一句话改参</span><span class="mp-revise-text">「${t(e.text||"")}」</span></div>
      ${l?`<ul class="mp-revise-list">${l}</ul>`:'<p class="mp-revise-ignored">没有识别到可改的参数，仍按原参数排盘。</p>'}
      ${i.length?`<p class="mp-revise-ignored">未处理：${t(i.join("；"))}</p>`:""}
    </section>`},o.shadowHTML=function(e,n){if(!e||!e.id)return"";const i=[];e.version&&i.push(`版本 <b>${t(e.version)}</b>`),e.baseId&&i.push(`基础指纹 <b>${t(e.baseId)}</b>`),i.push("同参数同 ID");const l=[];e.reproducible===!1&&l.push(`不可复算：${t(e.reason||"参数不足")}`);const r=e.reproducible===!0&&e.asOfPinned===!1&&(e.system==="bazi"||e.system==="ziwei")?'<div class="mp-shadow-hint">未固定 asOf：流年 / 流月随「此刻」变化；要逐字比对请在输入里固定 asOf。</div>':"",c=n&&n.sameId!==!1&&(n.versionChanged||Number(n.total)>0);let m="";if(c){const p=Number(n.total)||0,u=t(n.fromVersion||"—"),h=t(n.toVersion||e.version||"—"),v=Array.isArray(n.roots)?n.roots:[],k=v.slice(0,8),w=k.length?`<div class="mp-cdiff-roots">${k.map(R=>`<div class="mp-cdiff-root"><span class="mp-cdiff-k">${t(R.label)}</span><span class="mp-cdiff-from">${t(R.from)}</span><span class="mp-cdiff-arrow" aria-hidden="true">→</span><span class="mp-cdiff-to">${t(R.to)}</span></div>`).join("")}`+(v.length>k.length?`<div class="same">另 ${v.length-k.length} 处根因</div>`:"")+"</div>":`<div class="same">${p?"无单一根因；逐字段变化 "+p+" 处":"字段 0 处变化：同一张盘跨版本逐字一致"}</div>`,M=Array.isArray(n.categories)?n.categories:[],L=M.length?`<div class="mp-cdiff-cats">${M.slice(0,6).map(R=>`<span class="mp-cdiff-cat">${t(R.name)} ${Number(R.count)||0} 处</span>`).join("")}`+(M.length>6?`<span class="mp-cdiff-cat">另 ${M.length-6} 类</span>`:"")+"</div>":"";m=`<details class="mp-shadow-diff"${p>0?" open":""}>
        <summary><b>与上次同盘比对</b><span class="tag">${u} → ${h} · ${p?`${p} 处变化`:"0 处变化"}</span></summary>
        ${w}${L}
        <div class="note">同一 baseId（同一组归一化参数）的两次结果；只比盘面字段，不含摘要、解析与古籍等文本层。</div>
      </details>`}return`<section class="mp-shadow" aria-label="影子盘">
      <div class="mp-shadow-head"><span class="mp-shadow-title">影子盘</span><code class="mp-shadow-id">${t(e.id)}</code>
        <button type="button" class="mp-shadow-copy" data-shadow-copy="${t(e.id)}" aria-label="复制影子盘 ID">复制 ID</button></div>
      <div class="mp-shadow-meta">${i.join('<span aria-hidden="true">·</span>')}</div>
      ${l.map(p=>`<div class="mp-shadow-warn">⚠ ${p}</div>`).join("")}
      ${r}
      ${m}
    </section>`},o.shadowTrack=function(e){const n=window.Engine||window.__PP&&window.__PP.Engine;if(!n||!n.shadowSnapshot||!n.shadowDiff)return null;let i=null;try{i=n.shadowSnapshot(e)}catch{return null}if(!i||!i.shadow||!i.shadow.baseId)return null;const l="mp-shadow-v1";let r={};try{const p=window.localStorage?window.localStorage.getItem(l):null,u=p?JSON.parse(p):{};u&&typeof u=="object"&&!Array.isArray(u)&&(r=u)}catch{r={}}const c=r[i.shadow.baseId];let m=null;if(c)try{m=n.shadowDiff(c,i)}catch{m=null}i.at=Date.now(),r[i.shadow.baseId]=i;try{const p=Object.keys(r);if(p.length>24){p.sort((u,h)=>(Number(r[u]&&r[u].at)||0)-(Number(r[h]&&r[h].at)||0));for(const u of p.slice(0,p.length-24))delete r[u]}window.localStorage&&window.localStorage.setItem(l,JSON.stringify(r))}catch{}return m};const Sa="dsh-metaphysics/profiles-v1",_t=24,ja=16,Zt=40,mn=60,Pt=["bazi","ziwei","liuyao","tarot","meihua","daliuren","hepan","qimen","almanac","zeri","chenggu","xiaoliuren","star","mbti","trend","fengshui","name","convert"];o.PROF_KEY=Sa,o.PROF_MAX=_t,o.PROF_KINDS=Pt;const un={bazi:"八字",ziwei:"紫微",liuyao:"六爻",tarot:"塔罗",meihua:"梅花",daliuren:"六壬",hepan:"合盘",qimen:"奇门",almanac:"黄历",zeri:"择日",chenggu:"称骨",xiaoliuren:"小六壬",star:"星座",mbti:"人格",trend:"人生K线",fengshui:"风水",name:"起名",convert:"农历"};o.profKindLabel=e=>un[e]||String(e||"");const Ce=e=>typeof e=="string";function Kt(e){if(!e||typeof e!="object"||Array.isArray(e)||!Ce(e.id)||!e.id||e.id.length>40||!Ce(e.kind)||Pt.indexOf(e.kind)<0)return null;const n=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(e.date||""));if(!n)return null;const i=Number(n[1]),l=Number(n[2]),r=Number(n[3]);if(l<1||l>12||r<1||r>new Date(i,l,0).getDate())return null;const c=Ce(e.time)&&/^([01]?\d|2[0-3]):[0-5]\d$/.test(e.time)?e.time:"";return{id:e.id,kind:e.kind,label:Ce(e.label)?e.label.slice(0,ja):"",date:e.date,time:e.hourUnknown===!0?"":c,hourUnknown:e.hourUnknown===!0,trueSolar:e.trueSolar!==!1,lateZi:e.lateZi!==!1,gender:e.gender==="male"||e.gender==="female"?e.gender:"",address:Ce(e.address)?e.address.slice(0,Zt):"",note:Ce(e.note)?e.note.slice(0,mn):"",pinned:e.pinned===!0,createdAt:Number(e.createdAt)||0,lastUsedAt:Number(e.lastUsedAt)||0,uses:Number(e.uses)||0}}function sa(){try{const e=window.localStorage?window.localStorage.getItem(Sa):null,n=e?JSON.parse(e):[];return Array.isArray(n)?n:[]}catch{return[]}}function Yt(e){return e.slice().sort((n,i)=>(i.pinned?1:0)-(n.pinned?1:0)||(i.lastUsedAt||i.createdAt||0)-(n.lastUsedAt||n.createdAt||0)||(i.createdAt||0)-(n.createdAt||0))}o.profilesLoad=function(){const e=[],n=Object.create(null);for(const i of sa()){const l=Kt(i);l&&!n[l.id]&&(n[l.id]=1,e.push(l))}return Yt(e)},o.profilesSave=function(e){const n=Yt(Array.isArray(e)?e.slice(0,_t):[]);try{return window.localStorage?(window.localStorage.setItem(Sa,JSON.stringify(n)),!0):!1}catch{return!1}};let qa=0;o.profilesNewId=function(){const e=Object.create(null);for(const i of o.profilesLoad())e[i.id]=1;let n;do n=`p${Date.now().toString(36)}${(qa++).toString(36)}`;while(e[n]);return n},o.profilesPut=function(e){const n=Kt(Object.assign({id:o.profilesNewId(),createdAt:Date.now(),lastUsedAt:Date.now()},e));if(!n)return{ok:!1,list:o.profilesLoad()};const i=o.profilesLoad(),l=i.findIndex(r=>r.id===n.id);if(l>=0){const r=i[l];n.createdAt=r.createdAt||n.createdAt,n.lastUsedAt=r.lastUsedAt,n.uses=r.uses,n.pinned=r.pinned,i.splice(l,1,n)}else i.push(n);if(i.length>_t){const r=i.slice().sort((p,u)=>(p.lastUsedAt||p.createdAt)-(u.lastUsedAt||u.createdAt)),c=r.find(p=>p.id!==n.id)||r[0],m=i.indexOf(c);m>=0&&i.splice(m,1)}return o.profilesSave(i)?{ok:!0,list:Yt(i),item:n}:{ok:!1,list:o.profilesLoad()}},o.profilesRemove=function(e){const n=o.profilesLoad().filter(i=>i.id!==e);return o.profilesSave(n)?n:o.profilesLoad()},o.profilesPin=function(e){const n=o.profilesLoad().map(i=>i.id===e?Object.assign({},i,{pinned:!i.pinned}):i);return o.profilesSave(n)?Yt(n):o.profilesLoad()},o.profilesTouch=function(e){let n=!1;const i=o.profilesLoad().map(l=>l.id!==e?l:(n=!0,Object.assign({},l,{lastUsedAt:Date.now(),uses:(l.uses||0)+1})));return n?o.profilesSave(i)?Yt(i):o.profilesLoad():i};const fn=864e5;function rt(e){const n=Number(e)||0;if(!n)return"未排过";const i=Math.floor((Date.now()-n)/fn);if(i<=0)return"今天排过";if(i===1)return"昨天排过";if(i<30)return`${i} 天前排过`;const l=new Date(n);return`${l.getFullYear()}-${String(l.getMonth()+1).padStart(2,"0")}-${String(l.getDate()).padStart(2,"0")} 排过`}o.profilesAgo=rt;const oa="dsh-metaphysics/cases-v1",Xt=480,Ma=["pending","hit","miss","void"],ra={pending:"待验",hit:"应验",miss:"未应",void:"作废"},gn=120;o.CASE_KEY=oa,o.CASE_MAX=Xt,o.CASE_STATUS=Ma,o.caseStatusLabel=e=>ra[e]||ra.pending;function xt(e){if(!e||typeof e!="object"||Array.isArray(e)||!Ce(e.id)||!e.id||e.id.length>64)return null;const n=e.entry;if(!n||typeof n!="object"||Array.isArray(n)||!Ce(n.kind)||Pt.indexOf(n.kind)<0||!Ce(n.date)&&!Ce(n.time)&&!Ce(n.question))return null;const i=Number(e.at||n.at)||0;return i?{id:e.id,at:i,status:Ma.indexOf(e.status)>=0?e.status:"pending",note:Ce(e.note)?e.note.slice(0,gn):"",question:Ce(n.question)?n.question.slice(0,80):"",entry:n}:null}function Vt(){try{const e=window.localStorage?window.localStorage.getItem(oa):null,n=e?JSON.parse(e):[];return Array.isArray(n)?n:[]}catch{return[]}}function qt(e){if(!window.localStorage)return!1;try{return window.localStorage.setItem(oa,JSON.stringify(e.slice(0,Xt))),!0}catch{return!1}}o.casesSave=qt,o.casesLoad=function(){return Vt().map(xt).filter(Boolean).sort((e,n)=>n.at-e.at||(e.id<n.id?1:-1))},o.casesNewId=function(){const e={};Vt().forEach(i=>{i&&i.id&&(e[i.id]=1)});let n="";for(let i=0;i<8&&(n="c"+Date.now().toString(36)+Math.floor(Math.random()*1296).toString(36),!!e[n]);i+=1);return n},o.casesAdd=function(e,n){const i=n||{};if(!e||typeof e!="object"||Array.isArray(e))return{ok:!1,list:o.casesLoad()};const l=o.casesLoad(),r=Number(e.at)||Date.now();if(l.some(u=>u.at>r-6e4&&u.entry.kind===e.kind&&u.entry.date===e.date&&u.entry.time===e.time&&(u.entry.question||"")===(e.question||"")&&(u.entry.lines||"")===(e.lines||"")))return{ok:!0,dup:!0,list:o.casesLoad()};const m=xt({id:o.casesNewId(),at:r,status:i.status||"pending",note:i.note||"",entry:e});if(!m)return{ok:!1,list:o.casesLoad()};const p=[m].concat(l.filter(u=>u.id!==m.id)).slice(0,Xt);return qt(p)?{ok:!0,item:m,list:p}:{ok:!1,list:o.casesLoad()}},o.casesSetStatus=function(e,n){if(Ma.indexOf(n)<0)return o.casesLoad();const i=Vt().map(xt).filter(Boolean).map(l=>l.id===e?Object.assign({},l,{status:n}):l);return qt(i)?i:o.casesLoad()},o.casesRemove=function(e){const n=Vt().map(xt).filter(Boolean).filter(i=>i.id!==e);return qt(n)?n:o.casesLoad()},o.casesExport=function(e){return(Array.isArray(e)?e:o.casesLoad()).map(i=>JSON.stringify({id:i.id,at:i.at,atISO:new Date(i.at).toISOString(),kind:i.entry.kind,label:Ce(i.entry.label)?i.entry.label:"",question:i.question,status:i.status,note:i.note,params:i.entry})).join(`
`)};const hn=/^(\d{4})-(\d{2})-(\d{2})$/,Cn=/^(\d{1,2}):(\d{2})(:\d{2})?$/;function bn(e){const n=Ce(e)&&hn.exec(e.trim());return n?n[2]+"-"+n[3]:""}function pa(e){const n=Ce(e)&&Cn.exec(e.trim());return n?n[1]+":00":""}o.casesExportMasked=function(e){return(Array.isArray(e)?e:o.casesLoad()).map(i=>{const l=i.entry||{},r={};return Object.keys(l).forEach(c=>{if(c!=="address"){if(c==="date"){const m=bn(l[c]);m&&(r.date=m);return}if(c==="time"){const m=pa(l[c]);m&&(r.time=m);return}c!=="question"&&(r[c]=l[c])}}),JSON.stringify({id:i.id,kind:l.kind||"",label:Ce(l.label)?l.label:"",status:i.status,note:"",params:r})}).join(`
`)},o.casesMigrate=function(e){const n=Array.isArray(e)?e:[];if(!n.length)return{added:0,list:o.casesLoad()};const i=Vt().map(xt).filter(Boolean),l={};i.forEach(c=>{l[c.id]=1});let r=0;for(let c=0;c<n.length;c+=1){const m=n[c];if(!m||typeof m!="object"||!Ce(m.kind))continue;const p=Number(m.at)||0,u=`h-${p||"0"}-${c}-${m.kind}`;if(l[u])continue;const h=xt({id:u,at:p||Date.now(),status:"pending",entry:m});h&&(l[u]=1,i.push(h),r+=1)}return r&&qt(i.sort((c,m)=>m.at-c.at)),{added:r,list:o.casesLoad()}};const En={male:"♂",female:"♀"};o.profilesHTML=function(e,n){const i=n||{},l=(Array.isArray(e)?e:[]).map(c=>{const m=Kt(c);if(!m)return"";const p=[m.date,m.hourUnknown?"时辰未知":m.time,m.address].filter(Boolean).join(" "),u=i.editingId&&m.id===i.editingId,h=i.armedDel&&m.id===i.armedDel;return`<div class="mp-prof-card${m.pinned?" pinned":""}${u?" editing":""}" data-id="${t(m.id)}">
        <button type="button" class="mp-prof-use" data-mp-prof="use" data-id="${t(m.id)}"
          title="${t(`用「${m.label||m.kind}」的出生信息直接排盘`)}">
          <span class="mp-prof-nm">${t(m.label||"未命名")}${m.gender?`<i class="sx">${En[m.gender]||""}</i>`:""}</span>
          <span class="mp-prof-sys">${t(o.profKindLabel?o.profKindLabel(m.kind):m.kind)}</span>
          <span class="mp-prof-bd">${t(p)}</span>
          <span class="mp-prof-at">${t(rt(m.lastUsedAt||m.createdAt))}${m.uses?` · ${m.uses} 次`:""}${m.pinned?" · 置顶":""}</span>
        </button>
        <span class="mp-prof-ops">
          <button type="button" data-mp-prof="pin" data-id="${t(m.id)}" class="${m.pinned?"on":""}"
            aria-pressed="${m.pinned?"true":"false"}" title="置顶这张档案">${m.pinned?"已置顶":"置顶"}</button>
          <button type="button" data-mp-prof="edit" data-id="${t(m.id)}" title="把这张档案读回输入框，改完再存">改名</button>
          <button type="button" data-mp-prof="del" data-id="${t(m.id)}" class="${h?"on":""}"
            title="${h?"再点一次就从本机删除这张档案":"从本机删除这张档案（点两次确认）"}">${h?"确认删除":"删除"}</button>
        </span>
      </div>`}).join(""),r=l?`<div class="mp-prof-list">${l}</div>`:'<p class="mp-prof-empty">还没有存过命盘。填好出生信息，给这张盘起个称呼，点「存为我的命盘」——下次进来一点就出盘，不必重报。</p>';return`<section class="mp-prof" aria-label="我的命盘">
      <div class="mp-prof-h"><b>我的命盘</b><span class="mp-prof-sub">只存本机 · 不上传${e&&e.length?` · ${e.length}/${_t}`:""}</span></div>
      ${r}
      ${i.bar||""}
    </section>`},o.profilesBarHTML=function(e){const n=e||{};return`<div class="mp-prof-bar">
        <input class="mp-prof-name" type="text" maxlength="${ja}" placeholder="称呼，如「我」「妈妈」" aria-label="档案称呼" value="${t(n.name||"")}">
        <button type="button" data-mp-prof="put"${n.canAdd===!1?" disabled":""}>${t(n.editingId?"更新这张档案":"存为我的命盘")}</button>
        ${n.editingId?'<button type="button" class="ghost" data-mp-prof="cancel">取消改名</button>':""}
        <span class="mp-prof-tip">${t(n.tip||(n.editingId?"改完出生信息或称呼，点「更新这张档案」覆盖原档。":"存的是出生时间与出生地这些输入，不是结果。"))}</span>
      </div>`},o.profEvent=function(e){let n=e&&e.closest?e.closest("[data-mp-prof]"):null;if(!n)return null;const i=n.getAttribute("data-mp-prof");return n.tagName==="BUTTON"&&n.disabled?null:{action:i,id:n.getAttribute("data-id")||"",name:n}};const Na=["bazi","trend"],xn=["bazi","ziwei","liuyao","meihua","daliuren","qimen","hepan","chenggu","trend","fengshui","name","xiaoliuren"];o.profUsable=function(e){return!e||typeof e!="object"?!1:e.hourUnknown===!0||e.time?!0:xn.indexOf(String(e.kind||""))<0},o.profFromForm=function(e,n,i){const l=e||{},r=l.hourUnknown===!0&&Na.indexOf(String(l.kind||""))>=0;return!r&&!/^([01]?\d|2[0-3]):[0-5]\d$/.test(String(l.time||"").trim())?null:Kt(Object.assign({id:i||o.profilesNewId(),kind:String(l.kind||""),label:String(n||"").trim().slice(0,ja)||(o.profKindLabel?o.profKindLabel(l.kind):String(l.kind||"")),date:String(l.date||""),time:String(l.time||""),hourUnknown:r,gender:String(l.gender||""),address:String(l.address||""),trueSolar:l.trueSolar!==!1,lateZi:l.lateZi!==!1,pinned:!1,createdAt:Date.now(),lastUsedAt:0,uses:0}))},o.traceHTML=function(e,n,i){if(!Array.isArray(e)||!e.length)return"";const l={liuyao:"六爻",bazi:"八字",ziwei:"紫微",qimen:"奇门",daliuren:"大六壬"}[n]||"命盘",r=e.map(u=>u&&u.field).filter(Boolean).join(" → "),c=typeof i=="string"?i:"",m=(u,h)=>{const v=String(u??"");return v.length>h?`${v.slice(0,h)}…`:v},p=e.map((u,h)=>{const v=Array.isArray(u.inputs)?u.inputs:[];return`<details class="mp-trace-step"${h===0?" open":""}>
        <summary><span class="mp-trace-no">${h+1}</span><span class="mp-trace-field">${t(u.field)}</span><span class="mp-trace-res">${t(m(u.result,44))}</span></summary>
        <div class="mp-trace-detail">
          <div class="mp-trace-rule"><b>规则</b>${t(u.rule)}</div>
          ${v.length?`<dl class="mp-trace-inputs">${v.map(k=>`<dt>${t(k.label)}</dt><dd>${t(k.value)}</dd>`).join("")}</dl>`:""}
          <div class="mp-trace-result"><b>结果</b>${t(u.result)}</div>
          ${u.source?`<div class="mp-trace-src"><b>出处</b>${t(u.source)}</div>`:""}
        </div>
      </details>`}).join("");return`<button type="button" class="mp-trace-card" data-trace-open aria-haspopup="dialog" aria-controls="mp-trace-layer">
        <span class="mp-trace-title">推导链</span><span class="mp-trace-flow">${t(r)}</span><span class="mp-trace-count">${e.length} 层 · 查看</span>
      </button>
      <div class="mp-trace-layer" id="mp-trace-layer" data-trace-layer aria-hidden="true">
        <div class="mp-trace-back" data-trace-close></div>
        <aside class="mp-trace-drawer" role="dialog" aria-modal="true" aria-labelledby="mp-trace-title">
          <div class="mp-trace-head">
            <div><b id="mp-trace-title">推导链 · ${t(l)}</b><span>${e.length} 层 · 每层给出规则、输入、结果与出处；只读，不重算</span></div>
            ${c?'<button type="button" class="mp-trace-copy" data-trace-copy aria-label="复制整条推导链的 Markdown">复制 Markdown</button>':""}
            <button type="button" class="mp-trace-close" data-trace-close aria-label="关闭推导链">✕</button>
          </div>
          <div class="mp-trace-body">${p}</div>
          ${c?`<textarea class="mp-trace-md" data-trace-md readonly hidden>${t(c)}</textarea>`:""}
        </aside>
      </div>`},o.almanacHTML=function(e){if(!e||!e.meta)return o.quickHTML(e);const n=e.ganzhi||{},i=e.dayGod||null,l=(M,L)=>(M||[]).map(R=>`<span class="mp-al-chip${L?` ${L}`:""}">${t(R)}</span>`).join(""),r=(M,L)=>L?`<div class="mp-al-cell"><em>${t(M)}</em><b>${t(L)}</b></div>`:"",c=e.xiu?`${e.xiu.name}宿（${e.xiu.luck}·${e.xiu.zheng}·${e.xiu.animal}）`:"",m=e.nayin&&e.nayin.day?e.nayin.day.name:"",p=e.chong?`${e.chong.text}${e.chong.sha?` ${e.chong.sha}`:""}`:"",u=(e.hours||[]).map(M=>`<span class="mp-al-hour ${M.luck==="吉"?"good":"bad"}"><i>${t(M.zhi)}</i><em>${t((M.ganZhi||"").slice(0,1))}</em><b>${t(M.shen||"")}</b><u>${t(M.luck||"")}</u></span>`).join(""),h=e.positions||{},v=(M,L)=>L?`<span class="mp-al-chip">${t(M)}·${t(typeof L=="string"?L:L.dir||"")}</span>`:"",k=e.lucky||{},w=i?`<span class="mp-al-badge ${i.luck==="吉"?"good":"bad"}">${t(i.name)}·${t(i.type)}·${t(i.luck)}</span>`:"";return`<section class="mp-al" aria-label="黄历">
      <div class="mp-al-h"><b>${t(e.meta.date||"")}</b><i>${t(e.meta.weekday||"")}　${t((e.lunar||{}).text||"")}</i></div>
      <div class="mp-al-gz">${t(n.year||"")}年　${t(n.month||"")}月　${t(n.day||"")}日　属${t(n.shengXiao||"")}　建除 ${t(e.zhiXing||"")}日　${w}</div>
      <div class="mp-al-yiji">
        <div class="mp-al-col"><em>宜</em><div class="mp-al-chips">${l(e.yi)}</div></div>
        <div class="mp-al-col"><em>忌</em><div class="mp-al-chips">${l(e.ji)}</div></div>
      </div>
      <div class="mp-al-grid">${r("二十八宿",c)}${r("日柱纳音",m)}${r("胎神",e.taiShen)}${r("冲煞",p)}</div>
      <div class="mp-al-row"><em>吉神方位</em><div class="mp-al-chips">${v("喜神",h.xiShen)}${v("财神",h.caiShen)}${v("福神",h.fuShen)}${v("阳贵",h.yangGui)}${v("阴贵",h.yinGui)}</div></div>
      <div class="mp-al-row"><em>时刻吉凶</em><div class="mp-al-hours">${u}</div></div>
      <div class="mp-al-row"><em>吉配生肖</em><div class="mp-al-chips">${k.liuhe?`<span class="mp-al-chip">六合·${t(k.liuhe)}</span>`:""}${l(k.sanhe||[])}</div></div>
      ${e.dailyHexagram?`<div class="mp-al-hex">每日一卦：<b>${t(e.dailyHexagram.name)}</b>　${t(e.dailyHexagram.meaning||"")}</div>`:""}
      <div class="mp-al-note">${t(e.meta&&e.meta.scope||"")}</div>
    </section>`};const _n=" liuyao tarot meihua daliuren qimen xiaoliuren ",vn=" almanac zeri convert star wuyunliuqi ",la={cast:"先看卦名或牌名——事情此刻的样子；再看动爻、正逆位，变化在那里。",person:"先找「你」那一格（日主、命宫或主质）；再看被强调的字或星。",day:"先看今天值什么，再看宜忌那几栏。"};o.plainHTML=function(e){if(!e||e.system==="taiyi"||e.system==="qian"||e.system==="guanyin")return"";const n=e.brief&&e.brief.lead||"";if(!n)return"";const i=" "+String(e.system||"")+" ",l=_n.indexOf(i)>=0?la.cast:vn.indexOf(i)>=0?la.day:la.person;return'<div class="mp-pl"><p class="mp-pl-lead">'+t(n)+'</p><p class="mp-pl-how">'+t(l)+"</p></div>"},o.taiyiHTML=function(e){if(!e||!e.taiyi||!e.meta)return"";const n=e.taiyi,i=e.wenchang||{},l=e.shiji||{},r=e.jishen||{},c=e.suan||{},m=e.jiang||{},p=e.geju||{},h=[[9,"巽"],[2,"离"],[7,"坤"],[4,"震"],[5,"中"],[6,"兑"],[3,"艮"],[8,"坎"],[1,"乾"]].map(V=>{const Y=V[0],j=V[1],ye=n.palace===Y,we=i.num===Y,F=l.palace===Y,fe=(ye?'<i class="mp-ty-mark">太乙</i>':"")+(F?'<i class="mp-ty-mark s">始击</i>':"")+(we?'<i class="mp-ty-mark w">文昌</i>':"");return`<div class="mp-ty-cell${ye?" on":""}${j==="中"?" mid":""}"><b>${t(j)}</b><em>${Y}</em>${fe}</div>`}).join(""),v=e.scope&&e.scope.notCovered||[],k=e.month||{},w=e.day||{},M=e.hour||{},L=k.taiyi&&k.taiyi.palaceName||"",R=String(k.taiyi&&k.taiyi.unitInPalace||""),pe=k.mu?k.mu.pos+"（"+k.mu.god+"）":"",K=k.jishen&&k.jishen.branch||"",U=w.taiyi&&w.taiyi.palaceName||"",X=String(w.taiyi&&w.taiyi.unitInPalace||""),te=w.mu?w.mu.pos+"（"+w.mu.god+"）":"",D=w.jishen&&w.jishen.branch||"",O=M.taiyi&&M.taiyi.palaceName||"",ae=String(M.taiyi&&M.taiyi.unitInPalace||""),y=M.jishen&&M.jishen.branch||"",He=e.jixiong||{},Te=e.verdict||{},Se=Te.grade||He.grade||"xiong",Me=Te.label||He.label||"凶",z=e.shenjiang||{},A=z.rows?`${z.stem}日、${z.day?"昼贵":"夜贵"}起${z.startBranch}${z.dir>0?"顺":"逆"}行；吉神下：${(z.goods||[]).join("、")||"无"}；凶神下：${(z.bads||[]).join("、")||"无"}`:"未排",C=He.grade||"xiong",be=He.label||"凶",ue=e.gate&&e.gate.gate||"",de={掩:"客方的目和太乙挤在同一格",击:"始击挨在太乙左右",格:"太乙和始击隔一格正面对上",对:"文昌从对面顶过来",提:"客大将和文昌挤在一格",迫:"有将贴得太近，就在太乙前后一格",囚:"有将被关在太乙那一格里",关:"主客两边的人撞在一处"},Ne=(p.list||[]).map(V=>{const Y=String(V).charAt(0);return de[Y]?Y+"——"+de[Y]:String(V)}),f=C==="xiong"?`太乙站在${n.palaceName}宫（${n.dir}），值${ue}门，判凶：主客两边有几样撞到了一起。`:C==="daji"?`太乙站在${n.palaceName}宫（${n.dir}），值${ue}门，判大吉：位置和数都顺，门也在吉道上。`:C==="buhe"?`太乙站在${n.palaceName}宫（${n.dir}），值${ue}门，判不和：位置不冲突，但数上不合。`:`太乙站在${n.palaceName}宫（${n.dir}），值${ue}门，判吉：位置不冲突。`;return`<section class="mp-ty" aria-label="太乙神数">
      <div class="mp-ty-h">
        <span class="mp-ty-y">${t(String(e.meta.year))} 年</span>
        <span class="mp-ty-j">${t(e.meta.dunText||"")}${t(String(e.meta.ju))}局</span>
        <span class="mp-ty-m">太乙临 ${t(n.palaceName||"")} 宫</span>
        <span class="mp-ty-m">${t(ue)}</span>
      </div>
      <div class="mp-ty-g">${h}</div>
      <div class="mp-ty-plain">
        <p class="mp-ty-lead">${t(f)}</p>
        <p>先看太乙落在哪一格——那是「主」这一年的位置，整张盘围着它转。</p>
        <p>${t(ue)}门一值三十年，管的是这三十年的大环境，不是今年单一年的事。</p>
        <p>判${t(be)}，是因为${t(Ne.length?Ne.join("；"):"八种位置关系一个都没犯")}。</p>
        <p class="mp-ty-close">这一层只摆位置和数，不回答事情成不成；想看每一步怎么来的，展开下面的细目。</p>
      </div>
      <details class="mp-ty-det">
        <summary>细目（想核对推导再展开）</summary>
        <div class="mp-ty-sec"><em>太乙</em>第 ${t(String(n.palace||""))} 宫（${t(n.dir||"")}），三年里的第 ${t(String(n.yearInPalace||""))} 年，${t(n.li||"")}</div>
        <div class="mp-ty-sec"><em>八门</em>${t(ue)}　八门三十年一转，1954 年从休门起</div>
        <div class="mp-ty-sec"><em>文昌</em>${t(i.pos||"")}（${t(i.god||"")}，${t(i.palaceName||"")}宫）　十八年一周</div>
        <div class="mp-ty-sec"><em>定目</em>${t(e.dingmu&&e.dingmu.pos||"")}（${t(e.dingmu&&e.dingmu.god||"")}）　<em>三基</em>君${t(e.sanji&&e.sanji.jun||"")} 臣${t(e.sanji&&e.sanji.chen||"")} 民${t(e.sanji&&e.sanji.min||"")}</div>
        <div class="mp-ty-sec"><em>五福</em>${t(e.wufu&&e.wufu.palaceName||"")}宫　<em>大游</em>${t(e.dayou&&e.dayou.palaceName||"")}宫　<em>十精</em>天乙${t(e.shijing&&e.shijing.tianyi||"")} 地乙${t(e.shijing&&e.shijing.diyi||"")} 直符${t(e.shijing&&e.shijing.zhifu||"")}</div>
        <div class="mp-ty-sec"><em>数和</em>主算 ${t(e.heshu&&e.heshu.zhu&&e.heshu.zhu.text||"")}　客算 ${t(e.heshu&&e.heshu.ke&&e.heshu.ke.text||"")}</div>
        <div class="mp-ty-sec"><em>月计</em>太乙在 ${t(L)} 宫（第 ${t(R)} 月）　天目 ${t(pe)}　计神 ${t(K)}</div>
        <div class="mp-ty-sec"><em>日计</em>太乙在 ${t(U)} 宫（第 ${t(X)} 日）　天目 ${t(te)}　计神 ${t(D)}</div>
        <div class="mp-ty-sec"><em>时计</em>太乙在 ${t(O)} 宫（第 ${t(ae)} 时）　计神 ${t(y)}</div>
        <div class="mp-ty-sec"><em>吉凶</em><b class="mp-ty-jx ${t(Se)}">${t(Me)}</b> ${t(e.jixiong&&e.jixiong.text||"")}</div>
        <div class="mp-ty-sec"><em>神将</em>${t(A)}</div>
        <div class="mp-ty-sec"><em>计神</em>${t(r.branch||"")}（${t(r.god||"")}）　<em>始击</em>${t(l.pos||"")}（${t(l.god||"")}，${t(l.palaceName||"")}宫）</div>
        <div class="mp-ty-sec"><em>主算</em>${t(String(c.zhu||""))}　主大将${t(m.zhuDaName||"")}宫　主参将${t(m.zhuCanName||"")}宫</div>
        <div class="mp-ty-sec"><em>客算</em>${t(String(c.ke||""))}　客大将${t(m.keDaName||"")}宫　客参将${t(m.keCanName||"")}宫</div>
        <div class="mp-ty-sec"><em>格局</em>${p.list&&p.list.length?t(p.list.join("；")):"四将不相犯，没有掩、迫、囚、格、关"}</div>
        <div class="mp-ty-sec"><em>积年</em>${t(String(e.meta.jinian||""))}　残年 ${t(String(e.meta.rest360||""))}　${t(e.year?e.year.jiName:"")}${t(e.year?String(e.year.jiYear):"")}年　${t(e.year?e.year.yuanName:"")}第 ${t(e.year?String(e.year.yuanYear):"")} 年</div>
        <div class="mp-ty-note">算到太乙、八门、文昌、计神、始击、主客算与四将、五种格局；${t(v.join("、"))}未收录，盘上不显示。将落中五时只标数不加宫名。</div>
      </details>
    </section>`},o.wuyunliuqiHTML=function(e){if(!e||!e.zhongyun||!e.year)return"";const n=e.zhongyun,i=e.current||{},l=[];e.special&&e.special.taiYi&&l.push("太乙天符"),e.special&&e.special.tianFu&&!e.special.taiYi&&l.push("天符"),e.special&&e.special.suiHui&&!e.special.taiYi&&l.push("岁会"),e.special&&e.special.tongTianFu&&l.push("同天符"),e.special&&e.special.tongSuiHui&&l.push("同岁会");const r=(m,p)=>(m||[]).map(u=>{const h=p?u.qi:u.name,v=p?!!(i.keQi&&i.keQi.qi===u.qi):!!(i.keYun&&i.keYun.name===u.name),k=p?u.sitian?"司天":u.zaiquan?"在泉":"":u.taiShao||"";return`<div class="mp-wl-step${v?" on":""}"><span class="mp-wl-no">${u.no}</span><span>${t(h||"")}</span><span class="mp-wl-tg">${t(k)}</span><span class="mp-wl-tm">${t(u.startTime||"")}—${t(u.endTime||"")}</span></div>`}).join(""),c=l.map(m=>`<span class="mp-wl-tag on">${t(m)}</span>`).join("");return`<section class="mp-wl" aria-label="五运六气">
      <div class="mp-wl-h">
        <span class="mp-wl-y">${t(e.year.ganzhi)}</span>
        <span class="mp-wl-z">${t(n.name)}</span>
        <span class="mp-wl-m">${t(e.year.startTime||"")} — ${t(e.year.endTime||"")}</span>
      </div>
      ${c?`<div class="mp-wl-sec"><em>格局</em>${c}</div>`:""}
      <div class="mp-wl-sec"><em>司天在泉</em>${t(e.sitian.qi)}司天　${t(e.zaiquan.qi)}在泉</div>
      <div class="mp-wl-sec"><em>此刻</em>${t(i.text||"")}</div>
      <div class="mp-wl-sec"><em>客运五步</em></div>
      <div class="mp-wl-steps">${r(e.keYun,!1)}</div>
      <div class="mp-wl-sec"><em>客气六步</em></div>
      <div class="mp-wl-steps">${r(e.keQi,!0)}</div>
      <div class="mp-wl-note">${t(e.scope?e.scope.note:"")}</div>
    </section>`},o.constitutionHTML=function(e){if(!e)return"";if(e.paper&&Array.isArray(e.questions)){const r=e.questions.map(c=>`<li><span class="mp-cs-no">${c.no}</span><span class="mp-cs-t">${t(c.text)}</span><em>${t(c.name)}</em></li>`).join("");return`<section class="mp-cs-paper" aria-label="中医体质问卷">
        <div class="mp-cs-h"><span><b>中医体质问卷</b><i>${e.scaleCount} 种体质 × ${e.itemsPerScale} 题 · 1 没有 / 5 总是</i></span>
        <span class="mp-cs-count">填完分数再看结果</span></div>
        <ol>${r}</ol>
        <div class="mp-cs-note">${t(e.note||"")}</div>
      </section>`}const n=e.primary||{},i=(e.scales||[]).map(r=>{const c=Math.max(0,Math.min(100,r.converted||0)),m=r.level&&r.level!=="否";return`<div class="mp-cs-row${n.key===r.key?" main":""}">
        <span class="mp-cs-n">${t(r.name)}</span>
        <span class="mp-cs-track"><i class="${m?"on":""}" style="width:${c}%"></i><b class="mp-cs-tick" style="left:40%"></b></span>
        <span class="mp-cs-v">${c}</span>
        <span class="mp-cs-l">${t(r.level||"")}</span>
      </div>`}).join(""),l=(e.care||[]).map(r=>`<li>${t(r)}</li>`).join("");return`<section class="mp-cs" aria-label="中医体质结果">
      <div class="mp-cs-h">
        <span class="mp-cs-main">${t(n.name||"—")}</span>
        <span class="mp-cs-meta"><b>${t(n.oneLine||"")}</b><i>${e.secondary?`兼夹 ${t(e.secondary.name)}（${Math.round(e.secondary.converted)}）`:"无兼夹"}${e.flat?" · 区分度不足":""}</i></span>
        <span class="mp-cs-count">已答 ${e.meta?e.meta.answered:0}/${e.meta?e.meta.total:0} 题</span>
      </div>
      <div class="mp-cs-bars">${i}</div>
      <div class="mp-cs-sec"><em>这体质</em>${t(n.trait||"")}</div>
      <div class="mp-cs-sec"><em>倾向</em>${t(n.tendency||"")}</div>
      <div class="mp-cs-care"><b>调养方向</b><ul>${l}</ul></div>
      <div class="mp-cs-note">${t(e.note||"")}</div>
    </section>`},o.mbtiHTML=function(e){if(!e)return"";if(e.needAnswers&&Array.isArray(e.questions)){const r=e.questions.map(c=>`<li>${t(c.text)}</li>`).join("");return`<section class="mp-mb-paper" aria-label="十六型人格问卷">
        <div class="mp-mb-h">
          <span class="mp-mb-meta"><b>十六型人格问卷</b><i>${e.total} 题 · 每题 1 完全不像 / 5 很像我</i></span>
          <span class="mp-mb-count">填完分数再看结果</span>
        </div>
        <ol>${r}</ol>
        <div class="mp-mb-note">${t(e.note||"")}</div>
      </section>`}const n=(e.dims||[]).map(r=>{const c=Math.round((r.pct||0)*100),m=r.picked===r.left,p=Math.max(2,c),u=m?r.leftSay:r.rightSay;return`<div class="mp-mb-dim">
        <div class="mp-mb-dh"><b class="${m?"on":""}">${t(r.left)}</b><em>${t(r.name)}</em><b class="${m?"":"on"}">${t(r.right)}</b></div>
        <div class="mp-mb-bar ${m?"l":"r"}"><em style="width:${p}%"></em></div>
        <div class="mp-mb-df">取 ${t(r.picked)} · ${t(r.strength)} ${c}%</div>
        <div class="mp-mb-ds">${t(u)}</div>
      </div>`}).join(""),i=e.profile||{},l=(i.stack||[]).map((r,c)=>`<span class="${c===0?"lead":""}"><b>${t(r.code)}</b>${t(r.say)}</span>`).join("");return`<section class="mp-mb" aria-label="十六型人格结果">
      <div class="mp-mb-h">
        <span class="mp-mb-code">${t(e.type||"")}</span>
        <span class="mp-mb-meta"><b>${t(i.title||"")}</b><i>${t(i.keywords||"")}</i></span>
        <span class="mp-mb-count">已答 ${e.answered||0}/${e.total||0} 题</span>
      </div>
      <div class="mp-mb-body">
        <div class="mp-mb-dims">${n}</div>
        <div class="mp-mb-sec"><em>一句</em>${t(i.oneLine||"")}</div>
        <div class="mp-mb-two">
          <div><b>优势</b>${(i.strengths||[]).map(r=>t(r)).join("；")}</div>
          <div><b>留意</b>${(i.blindspots||[]).map(r=>t(r)).join("；")}</div>
        </div>
        ${l?`<div class="mp-mb-sec"><em>认知功能</em>主导 ${t((i.stack[0]||{}).code||"")} → 依次展开</div><div class="mp-mb-fn">${l}</div>`:""}
        <div class="mp-mb-sec"><em>工作</em>${t(i.work||"")}</div>
        <div class="mp-mb-sec"><em>关系</em>${t(i.love||"")}</div>
        <div class="mp-mb-sec"><em>学习</em>${t(i.study||"")}</div>
        <div class="mp-mb-sec"><em>课题</em>${t(i.growth||"")}</div>
      </div>
      <div class="mp-mb-note">${t(e.note||"")}</div>
    </section>`};const Ua=[["巽","离","坤"],["震","中","兑"],["艮","坎","乾"]],it={坎:"正北",艮:"东北",震:"正东",巽:"东南",离:"正南",坤:"西南",兑:"正西",乾:"西北",中:"中宫"},Aa=["生气","延年","天医","伏位"],st=(e,n)=>`<span class="mp-fs-chip${n?" "+n:""}">${t(e)}</span>`,da=(e,n,i)=>`<div class="mp-fs-cell${e==="中"?" center":""}"><div class="mp-fs-top"><span class="mp-fs-gua">${t(e)}</span><span class="mp-fs-dir">${t(it[e]||"")}</span>${n||""}</div>`+(i||"")+"</div>",Wt=e=>e.length?`<dl class="mp-fs-facts">${e.map(([n,i])=>`<div class="mp-fs-row"><dt>${t(n)}</dt><dd>${t(i)}</dd></div>`).join("")}</dl>`:"",Ta=(e,n,i,l,r,c)=>`<section class="mp-quick mp-fs" aria-label="风水结果"><div class="mp-quick-h"><b>${t(e)}</b>${n?`<span class="mp-fs-sub">${t(n)}</span>`:""}</div>`+(i.length?`<div class="mp-fs-chips">${i.join("")}</div>`:"")+l+r+c.filter(Boolean).map(m=>`<div class="mp-fs-note">${t(m)}</div>`).join("")+"</section>",ca=(e,n)=>`<div class="mp-fs-grid" role="group" aria-label="${t(n)}">`+Ua.map(i=>i.map(l=>{const r=e.find(p=>p&&p.palace===l);if(!r)return da(l,"","");const c=Aa.includes(r.star),m=`<span class="mp-fs-star"${r.role?` title="${t(r.role)}"`:""}>${t(r.star)}<em class="${c?"ok":"bad"}">${c?"吉":"凶"}</em></span>`;return da(l,m,"")}).join("")).join("")+"</div>";function yn(e,n){const i=n.period,l={};for(const w of e.palaces||[])l[w.palace]=w;const r=`<div class="mp-fs-key">每宫依次为 <b>运</b>／<b>山</b>／<b>向</b> 三星；底色高亮＝当运（${t(i)}运）</div><div class="mp-fs-grid" role="group" aria-label="玄空九宫（运/山/向）">`+Ua.map(w=>w.map(M=>{const L=l[M];if(!L)return da(M,"","");const R=[["运",L.yun],["山",L.shan],["向",L.xiang]].map(([pe,K])=>`<span class="${K===i?"on":""}" title="${t(pe)}星 ${t(K)}">${t(K)}</span>`).join("");return da(M,"",`<div class="mp-fs-nums">${R}</div>`)}).join("")).join("")+"</div>",c=e.wangShanWangXiang||{},m=n.jianXiang||{},p=e.timeFlying||null,u=[st(m.active?`兼${m.jian} ${m.offset}° · 替卦`:"正向 · 下卦",m.active?"ok":""),st(`山盘 ${n.shanCenter.star}${n.shanCenter.name} · ${n.shanCenter.fly}`),st(`向盘 ${n.xiangCenter.star}${n.xiangCenter.name} · ${n.xiangCenter.fly}`),st(c.byChart?"盘面：到山到向":"盘面：未到山到向",c.byChart?"ok":""),st(c.byTable===null?"表法：替卦不套":c.byTable?"表法：在列":"表法：未列",c.byTable?"ok":"")],h=(w,M)=>`${M} ${w.star}${w.name}（${w.fly}，${w.basis}${w.mode==="替卦"?`；原运星 ${w.original}${w.replaced?"，已替":"，用替而未替"}`:""}）`,v=p?[["year","年"],["month","月"],["day","日"],["hour","时"]].filter(([w])=>p[w]).map(([w,M])=>`${M}${p[w].centerName}（${p[w].fly}）`).join("　"):"",k=Wt([...m.active?[["替卦",`${m.note}${c.byTable===null?" 正向旺山旺向表不适用于替卦。":""}`]]:[],["入中",`${h(n.shanCenter,"山盘")}；${h(n.xiangCenter,"向盘")}`],["当运",`山星${i}落 ${e.dangYun.shan.text}；向星${i}落 ${e.dangYun.xiang.text}`],["合十",`山星：${(e.heshi.shan||[]).join("、")||"无"}；向星：${(e.heshi.xiang||[]).join("、")||"无"}`],["表法",`${c.note||""}${(c.table||[]).length?` 本运所列：${c.table.join("、")}。`:" 本运表法无局。"}`],...v?[["年月日时",`${v}${p.meta&&p.meta.note?`　${p.meta.note}`:""}`]]:[]]);return Ta(m.active?"玄空替卦":"玄空下卦",`${n.periodLabel} · 坐${n.sitting} · 向${n.facing}`,u,r,k,[n.note,e.disclaimer])}function pt(e,n){const i=e.mingGua||{},l=ca([...e.luckyDirections||[],...e.unluckyDirections||[]],"八宅八向（吉凶）"),r=[st(i.compatible||"—"),st(`${n.gender}命 · ${n.guaYear} 年立春界`)],c=[];if(e.yearlyFlying){const m=e.yearlyFlying;c.push(["年紫白",`${m.centerName}入中；${m.palaces.filter(p=>p.palace!=="中").map(p=>`${p.palace}${p.name}`).join("、")}`])}return Ta("八宅命卦",`${i.num}${i.gua}（${i.group}）· ${i.direction}`,r,l,Wt(c),[n.note,e.disclaimer])}function Ga(e,n){const i=e.layout||{},l=ca(e.houseStars||[],"宅卦八向（吉凶）"),r=[st(`${n.houseGua}宅 · ${n.houseGroup}`),st(`坐${n.sitting}`),st(`向${n.facing}`)],c=[["门",i.door],["灶",i.stove],["床",i.bed],["厕",i.toilet]];return e.mingMatch&&c.push(["命宅配",e.mingMatch.text]),Ta("门主灶",`${n.houseGua}宅 · 坐${n.sitting} · 向${n.facing}`,r,l,Wt(c),[n.birthNote,e.disclaimer])}o.fengshuiHTML=function(e){if(!e||e.system!=="fengshui")return o.quickHTML(e);const n=e.meta||{};return n.action==="xuankong"?yn(e,n):n.action==="advise"?Ga(e,n):pt(e,n)},o.perfHTML=function(e){if(!e)return"";const n=p=>typeof p=="number"&&isFinite(p)?`${Math.max(0,Math.round(p))}ms`:"",i=e.cached===!0?"（已缓存）":e.cached===!1?"（首次加载）":"",l=[];n(e.engineMs)&&l.push(`引擎 ${n(e.engineMs)}${i}`),n(e.computeMs)&&l.push(`排盘 ${n(e.computeMs)}`),n(e.renderMs)&&l.push(`渲染 ${n(e.renderMs)}`);const r=n(e.totalMs);if(!l.length&&!r)return"";const c=r?`首屏 ${r}`:"耗时";return`<div class="mp-perf" title="本机这一次的实测耗时，不含网络与服务端；换机器、首次加载与已缓存会不同">${l.length?`${c}｜${l.join(" · ")}`:c}</div>`},o.zeriHTML=function(e){if(!e||!e.compare||e.compare.mode!=="candidates"||!Array.isArray(e.days))return o.quickHTML(e);const n=e.meta||{},i=e.shenshaRef||{},l=e.compare.best?e.compare.best.date:"",r=e.days.map(p=>{const u=p.date===l,h=p.excluded||p.verdict==="回避"?"bad":p.verdict==="推荐"?"good":"",v=p.grade||{},k=v.label?`<b>${t(v.label)}</b><em>吉${t(v.ji)} / 凶${t(v.xiong)}　${t(v.decision||"")}</em>`:"—";return`<tr class="mp-zr-row${u?" top":""}${p.excluded?" off":""}">
        <th scope="row"><b>${t(p.date)}</b>${u?'<i class="mp-zr-best">最优</i>':""}
          <em>${t(p.weekday)}　${t(p.lunar)}</em></th>
        <td><b>${t(p.dayGanZhi)}</b><em>${t(p.zhiXing)}日</em></td>
        <td class="mp-zr-score">${t(p.score)}</td>
        <td class="mp-zr-grade">${k}</td>
        <td><span class="mp-zr-v ${h}">${t(p.verdict)}</span></td>
        <td class="mp-zr-why">${t(p.reasons.join("；")||"无特别加减分")}</td>
      </tr>`}).join(""),c=(p,u)=>`<span><em>${t(p)}</em>${u.length?t(u.join("、")):"无"}</span>`,m=e.compare.best?`这一组最优：<b>${t(e.compare.best.date)}</b>（${t(e.compare.best.score)} 分 · ${t(e.compare.best.verdict)}）`+(e.compare.best.ties.length>1?`；同分 ${t(e.compare.best.ties.filter(p=>p!==e.compare.best.date).join("、"))}`:""):"这一组都因冲属相被排除，没有可用的日子";return`<section class="mp-zr" aria-label="择日候选比较">
      <div class="mp-zr-h"><b>择日 · ${t(n.task||"")}</b>
        <span>候选 ${t(n.days)} 天${n.shengXiao?`　当事人属${t(n.shengXiao)}`:"（未给属相，未做冲煞排除）"}</span></div>
      <div class="mp-zr-lead">${m}</div>
      <table class="mp-zr-t"><thead><tr>
        <th scope="col">日期</th><th scope="col">日干支 / 建除</th><th scope="col">分</th><th scope="col">卷十等第</th><th scope="col">结论</th><th scope="col">理由</th>
      </tr></thead><tbody>${r}</tbody></table>
      <div class="mp-zr-lists">
        ${c("推荐",e.best)}${c("可用",e.usable)}${c("回避",e.avoid)}
      </div>
      <p class="mp-zr-note">${t(e.compare.note||"")}</p>
      ${i.text?`<p class="mp-zr-note">神煞依据：${t(i.text)}（${t(i.edition||"")}）；起法 ${t((i.volumes||[]).join("、"))}。未实现起法：${t((i.unsupported||[]).join("、"))}（不计分）。</p>`:""}
      ${i.juan10?`<p class="mp-zr-note">卷十依据：${t(i.juan10.text)}（${t(i.juan10.corpusLines||"")}）；${t(i.juan10.thresholdsNote||"")}${t(i.juan10.note||"")}</p>`:""}
      <p class="mp-zr-note">${t(n.scope||"")}</p>
      <p class="mp-zr-note">${t(e.disclaimer||"")}</p>
    </section>`},o.quickHTML=function(e){if(!e)return"";const i={almanac:"黄历",zeri:"择日",chenggu:"称骨",xiaoliuren:"小六壬",star:"星座",trend:"人生 K 线",fengshui:"风水",name:"起名",convert:"公农历转换",mbti:"十六型人格"}[e.system]||"速查",l=e.summary||"",r=l?`<pre class="mp-quick-pre">${t(l)}</pre>`:"";return`<section class="mp-quick" aria-label="${t(i)}结果">
      <div class="mp-quick-h"><b>${t(i)}</b></div>
      ${r}
    </section>`},o.summaryCardPNG=function(e,n,i){try{if(typeof document>"u"||!document.createElement)return"";const l=i||{},r=n,c=r&&r.outline||[],m=(r&&r.tables||[]).filter(H=>Array.isArray(H.rows)&&H.rows.length),p=String(e&&e.system||""),u={bazi:"八字",ziwei:"紫微斗数",liuyao:"六爻",meihua:"梅花易数",qimen:"奇门遁甲",daliuren:"大六壬",hepan:"合盘",tarot:"塔罗",almanac:"黄历",zeri:"择日",chenggu:"称骨",xiaoliuren:"小六壬",qian:"福签",guanyin:"观音灵签",star:"星座",trend:"人生K线",fengshui:"风水",name:"起名",taiyi:"太乙",wuyunliuqi:"五运六气",convert:"公农历换算",mbti:"十六型人格",constitution:"中医体质"},h=String(r&&r.systemLabel||""),v=/^[\x20-\x7e]+$/.test(h)?u[p]||h:h||u[p]||p||"命理报告",k=900,w=44,M=k-w*2,L=24,R="rgb(27,27,27)",pe="rgb(63,58,51)",K="rgb(31,111,63)",U="rgb(111,106,96)",X="rgb(138,131,120)",te="rgb(229,225,216)",D="rgb(238,235,228)",O=(H,re)=>`${re?"600 ":""}${H}px "PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif`,ae=document.createElement("canvas");ae.width=k,ae.height=4200;const y=ae.getContext?ae.getContext("2d"):null;if(!y)return"";const He="，。、；：？！）〕】》」』”’…·%,.;:?!)]}",Te="（〔【《「『“‘([{",Se=(H,re)=>{const ce=String(H),J=[];let ve="";const ge=he=>y.measureText(he).width<=re;for(let he=0;he<ce.length;he+=1){const Re=ce[he];if(ve&&!ge(ve+Re)){if(He.includes(Re)&&ve.length>1){const Pe=ve.slice(-1);J.push(ve.slice(0,-1)),ve=Pe+Re;continue}if(Te.includes(ve.slice(-1))&&ve.length>1){const Pe=ve.slice(-1);J.push(ve.slice(0,-1)),ve=Pe+Re;continue}const ze=Math.max(ve.lastIndexOf("　"),ve.lastIndexOf(" "));ze>ve.length*.5?(J.push(ve.slice(0,ze)),ve=ve.slice(ze+1)+Re):(J.push(ve),ve=Re);continue}ve+=Re}ve&&J.push(ve);for(let he=1;he<J.length;he+=1){if(J[he].length>2||J[he-1].length<2)continue;const Re=J[he-1].slice(-1)+J[he];ge(Re)&&(J[he-1]=J[he-1].slice(0,-1),J[he]=Re)}return J.length?J:[""]},Me=(H,re)=>{let ce=String(H).replace(/…+$/,"");if(y.measureText(ce+"…").width<=re)return ce+"…";for(;ce.length>1&&y.measureText(ce+"…").width>re;)ce=ce.slice(0,-1);return ce.replace(/[，、；：,;:\s]+$/,"")+"…"},z=(H,re,ce)=>{const J=Se(H,re),ve=J.slice(0,ce);return J.length>ce&&(ve[ce-1]=Me(ve[ce-1],re)),ve},A=r&&r.envelope||null,C=A&&A.verdict||null,be=e&&e.slip||null,ue=String(C&&C.headline||e&&e.brief&&e.brief.headline||e&&e.factHead&&e.factHead.headline||e&&e.brief&&e.brief.lead||(be&&be.no?`第 ${be.no} 签「${be.title||""}」${be.level?"（"+be.level+"）":""}`:"")).trim(),de=String(e&&e.brief&&e.brief.lead||C&&C.condition||e&&e.factHead&&e.factHead.note||"").trim(),Ne=H=>String(H).replace(/[^\u4e00-\u9fa5A-Za-z0-9]/g,""),f=Ne(ue),V=H=>{const re=Ne(H);return re.length>=6&&f.length>=6&&(f.includes(re)||re.includes(f))},Y=de&&V(de)||p==="tarot"&&e&&Array.isArray(e.cards)?"":de;y.fillStyle=R,y.font=O(26,!0);let j=54;y.fillText(`${v} · 盘面`,w,j);const ye=[],we=e&&e.solarTime||null,F=H=>String(H).padStart(2,"0"),fe=e&&e.input||{},Ve=e&&e.meta||{},nt=H=>H&&H.year?`${H.year}-${F(H.month)}-${F(H.day)}`:"",vt=H=>H&&H.year?`${nt(H)}${H.hour===void 0?"":" "+F(H.hour)+":"+F(H.minute||0)}`:"",Mt=fe.datetime?String(fe.datetime).replace("T"," "):typeof fe.solar=="string"?`${fe.solar}${fe.hour===void 0?"":" "+F(fe.hour)+":"+F(fe.minute||0)}`:vt(fe.civil||(fe.solar&&typeof fe.solar=="object"?fe.solar:null))||vt(fe),yt=we&&we.civilText||Mt||l.time||Ve.datetime||Ve.date||Ve.solarDate||Ve.startDate||Ve.birth||e&&e.castAt;yt&&ye.push(String(yt).replace("T"," ")),we&&we.trueSolarText&&we.civilText&&we.trueSolarText!==we.civilText&&ye.push(`真太阳 ${String(we.trueSolarText).slice(11)}`),(we&&/减 1 小时/.test(String(we.note||""))||fe.dst&&fe.dst.applied)&&ye.push("夏令时已校正"),fe.gender&&ye.push(fe.gender==="male"?"男":"女"),fe.address&&ye.push(String(fe.address)),ye.length?(y.fillStyle=U,y.font=O(13),y.fillText(z(ye.join("　"),M,1)[0],w,j+24),j+=62):j+=34;const ft=H=>{y.fillStyle=K,y.font=O(16,!0),y.fillText(H,w,j),j+=26};if(ue){y.fillStyle=K,y.font=O(15,!0),y.fillText("结论",w,j),j+=26,y.fillStyle=R,y.font=O(22,!0);const H=z(ue,M,3);if(H.forEach((re,ce)=>y.fillText(re,w,j+ce*32)),j+=H.length*32,Y){y.font=O(14);const re=z(Y,M,2);y.fillStyle=U,y.font=O(14),re.forEach((ce,J)=>y.fillText(ce,w,j+4+J*24)),j+=4+re.length*24}j+=20}const x=()=>{ft("四柱");const H=["year","month","day","hour"],re=["年柱","月柱","日柱","时柱"],ce=M/4,J=j+6;y.font=O(13),re.forEach((Pe,et)=>{y.fillStyle=X,y.fillText(Pe,w+et*ce+14,j-4)}),H.forEach((Pe,et)=>{const tt=e.pillars[Pe];if(!tt)return;const Fe=w+et*ce;y.strokeStyle=te,y.lineWidth=1,y.strokeRect(Fe+2,J,ce-8,150),y.fillStyle=R,y.font=O(30,!0),y.fillText(tt.stem,Fe+16,J+42),y.fillText(tt.branch,Fe+16,J+80),y.fillStyle=X,y.font=O(12.5),y.fillText(tt.stemTenGod||"",Fe+68,J+40),y.fillStyle=pe,y.font=O(12.5),y.fillText("藏 "+(tt.hidden||[]).map(Ee=>Ee.stem).join("·"),Fe+16,J+108),y.fillStyle=X,y.font=O(11.5),y.fillText(tt.nayin||"",Fe+16,J+132)}),j=J+150+22;const ve=e&&e.wuxing||{},ge=["木","火","土","金","水"],he=ge.map(Pe=>Number(ve[Pe])||0),Re=he.reduce((Pe,et)=>Pe+et,0);if(Re>0){ft("五行占比");const Pe=Math.max.apply(null,he)||1,et=he.map(Fe=>Math.round(Fe/Re*100)),tt=100-et.reduce((Fe,Ee)=>Fe+Ee,0);tt&&(et[he.indexOf(Pe)]+=tt),ge.forEach((Fe,Ee)=>{const Ot=he[Ee],Pn=et[Ee],Ca=j+Ee*24;y.fillStyle=pe,y.font=O(13),y.fillText(Fe,w,Ca+10),y.fillStyle=D,y.fillRect(w+24,Ca,600,11),Ot>0&&(y.fillStyle=K,y.fillRect(w+24,Ca,Math.max(2,600*(Ot/Pe)),11)),y.fillStyle=U,y.font=O(12),y.fillText(`${Pn}%`,w+636,Ca+10)}),j+=ge.length*24+12}const ze=e.dayun&&e.dayun.list||[];if(ze.length){const Pe=e.dayun.startAge&&e.dayun.startAge.years||0;ft(`大运 · 起运 ${Pe} 岁`);const et=ze.slice(0,8),tt=M/et.length;et.forEach((Fe,Ee)=>{const Ot=w+Ee*tt;y.fillStyle=R,y.font=O(16,!0),y.fillText(Fe.ganzhi,Ot,j+14),y.fillStyle=U,y.font=O(11.5),y.fillText(`${Fe.startAge} 岁`,Ot,j+34)}),j+=64}},E=()=>{ft("十二宫");const H=4,re=8,ce=(M-re*(H-1))/H,J=100;e.palaces.forEach((ge,he)=>{const Re=w+he%H*(ce+re),ze=j+Math.floor(he/H)*(J+re);y.strokeStyle=te,y.lineWidth=1,y.strokeRect(Re,ze,ce,J),y.fillStyle=R,y.font=O(13.5,!0),y.fillText(String(ge.palace||""),Re+8,ze+18),y.fillStyle=X,y.font=O(11.5);const Pe=`${ge.branch||""}${ge.isBody?" · 身":""}`;y.fillText(Pe,Re+ce-8-y.measureText(Pe).width,ze+18);const et=(ge.stars||[]).filter(Ee=>Ee.type==="主星"),tt=(ge.stars||[]).filter(Ee=>Ee.type!=="主星");y.fillStyle=pe,y.font=O(12.5);const Fe=et.length?et.map(Ee=>`${Ee.name}${Ee.brightness?" "+Ee.brightness:""}${Ee.mutagen?"·"+Ee.mutagen:""}`).join("　"):"（无主星）";Se(Fe,ce-16).slice(0,2).forEach((Ee,Ot)=>y.fillText(Ee,Re+8,ze+38+Ot*17)),tt.length&&(y.fillStyle=U,y.font=O(11),y.fillText(z(tt.map(Ee=>Ee.name).join("·"),ce-16,1)[0],Re+8,ze+76)),ge.daxian&&(y.fillStyle=X,y.font=O(10.5),y.fillText(`${ge.daxian.start}–${ge.daxian.end}`,Re+8,ze+92))});const ve=Math.ceil(e.palaces.length/H);j+=ve*J+(ve-1)*re+34},ke=p==="bazi"&&e&&e.pillars||p==="ziwei"&&e&&Array.isArray(e.palaces)&&e.palaces.length||p==="liuyao"&&e&&e.ben||p==="tarot"&&e&&Array.isArray(e.cards)&&e.cards.length,xe=(H,re=M)=>z(H,re,1)[0],Qe=()=>{const H=(e.cards||[]).filter(Boolean);H.length&&(ft("牌阵"),H.forEach(re=>{y.fillStyle=R,y.font=O(15,!0),y.fillText(xe(`${re.position}　${re.name}`,M-120),w,j),y.fillStyle=K,y.font=O(13,!0),y.fillText(re.orientation||"",k-w-44,j),j+=21;const ce=[re.astro||re.role,(re.keywords||[]).join("、")].filter(Boolean).join("　");ce&&(y.fillStyle=X,y.font=O(11.5),y.fillText(xe(ce),w,j),j+=17),re.image&&(y.font=O(11),y.fillText(xe(`牌面：${re.image}`),w,j),j+=17),j+=8}),j+=6)},Be=()=>{const H=[e.ben,e.bian].filter(J=>J&&Array.isArray(J.lines)&&J.lines.length);if(!H.length)return;ft("卦象");const re=Math.round((M-40)/2),ce=27;H.forEach((J,ve)=>{const ge=w+ve*(re+40);y.fillStyle=K,y.font=O(14,!0),y.fillText(`${ve?"变卦":"本卦"} ${J.name||""}`,ge,j),y.fillStyle=X,y.font=O(11),y.fillText(`${J.palace||""}${J.palaceElement?"·"+J.palaceElement:""}`,ge+118,j),J.lines.slice().reverse().forEach((he,Re)=>{const ze=j+24+Re*ce;y.fillStyle=he.moving?R:pe,he.yinYang==="阴"?(y.fillRect(ge,ze,25,6),y.fillRect(ge+37,ze,25,6)):y.fillRect(ge,ze,62,6),he.moving&&(y.strokeStyle=K,y.beginPath(),y.arc(ge+72,ze+3,4,0,6.29),y.stroke());const Pe=he.position===J.shi?"世":he.position===J.ying?"应":"";Pe&&(y.fillStyle=X,y.font=O(10.5),y.fillText(Pe,ge+84,ze+7)),y.fillStyle=pe,y.font=O(11.5),y.fillText(xe(`${he.ganzhi||""}${he.element||""}　${he.liuqin||""}${he.liushen?"/"+he.liushen:""}`,re-90),ge+100,ze+7)})}),j+=24+6*ce+14};p==="bazi"&&e&&e.pillars?x():p==="ziwei"&&e&&Array.isArray(e.palaces)&&e.palaces.length?E():p==="liuyao"&&e&&e.ben?Be():p==="tarot"&&e&&Array.isArray(e.cards)&&Qe();const Ue=c.map(H=>({label:String(H.label||""),text:String(H.text||"")})).filter(H=>H.text.trim()),wt=(Ue.length?[]:String(e&&e.summary||"").split(`
`).map(H=>H.trim().replace(/^【[^】]*】\s*/,"").replace(/^\d{4}-\d{2}-\d{2}\s*/,"")).filter(H=>H&&!/^(口径|※|⚠|注：|神煞依据|卷十依据|比较口径|起法)/.test(H))).filter(H=>!V(H));if(Ue.length)ft("摘要"),Ue.slice(0,5).forEach(H=>{y.fillStyle=X,y.font=O(13.5,!0),y.fillText(H.label,w,j),y.fillStyle=pe,y.font=O(15);const re=z(H.text,M-78,3);re.forEach((ce,J)=>y.fillText(ce,w+78,j+J*L)),j+=re.length*L+10}),Ue.length>5&&(y.fillStyle=X,y.font=O(12),y.fillText(`另有 ${Ue.length-5} 条摘要，见 PDF`,w,j+4),j+=22),j+=8;else if(wt.length){ft("盘面要点");const H=18,re=[];let ce=0;const J=p==="liuyao"&&e&&e.ben?wt.filter(ge=>!/^(上爻|五爻|四爻|三爻|二爻|初爻)/.test(ge)&&!/^(本卦|变卦)/.test(ge)&&!/宫·[金木水火土]）$/.test(ge)):p==="tarot"&&e&&Array.isArray(e.cards)?wt.filter(ge=>!/^(过去|现在|未来)[：、（]/.test(ge)&&!/^牌面：/.test(ge)&&!/^你问的是/.test(ge)&&!/抽牌于/.test(ge)&&!(e.question&&Ne(ge)===Ne(e.question))):wt;for(const ge of J){if(ce>=H)break;y.font=O(14.5);const he=z(ge,M,Math.min(2,H-ce));re.push(he),ce+=he.length}if(ce>=H&&J.length>re.length){const ge=re[re.length-1];ge[ge.length-1]=Me(ge[ge.length-1],M)}y.fillStyle=pe,y.font=O(14.5);let ve=j+10;re.forEach(ge=>{ge.forEach(he=>{y.fillText(he,w,ve),ve+=22}),ve+=6}),j=ve+6}const lt=ke?null:m[0]||null;if(lt){const H=lt.rows.slice(0,8);y.fillStyle=K,y.font=O(16,!0),y.fillText(lt.title,w,j),j+=24,y.fillStyle=X,y.font=O(13),y.fillText(z(lt.columns.join(" · "),M,1)[0],w,j),j+=10,y.strokeStyle=te,y.beginPath(),y.moveTo(w,j),y.lineTo(k-w,j),y.stroke(),j+=22,y.fillStyle=pe,y.font=O(14),H.forEach(re=>{y.fillText(z(re.filter(Boolean).join(" · "),M,1)[0],w,j),j+=32}),lt.rows.length>H.length&&(y.fillStyle=X,y.font=O(12),y.fillText(`另有 ${lt.rows.length-H.length} 行也在这张表里，见 PDF`,w,j-14),j+=12)}const gt=Math.min(Math.round(j+78),ae.height),dt=document.createElement("canvas");dt.width=k,dt.height=gt;const Ge=dt.getContext?dt.getContext("2d"):null;return Ge?(Ge.fillStyle="rgb(255,255,255)",Ge.fillRect(0,0,k,gt),Ge.drawImage&&Ge.drawImage(ae,0,0,k,gt,0,0,k,gt),Ge.fillStyle=K,Ge.fillRect(0,0,k,8),Ge.strokeStyle=te,Ge.lineWidth=1,Ge.beginPath(),Ge.moveTo(w,gt-56),Ge.lineTo(k-w,gt-56),Ge.stroke(),Ge.fillStyle=X,Ge.font=O(12),Ge.fillText("内容用于传统文化学习与自我探索，不构成医疗、投资、法律或人事决策依据。",w,gt-34),Ge.fillText("dsh-metaphysics · 本机计算，未上传任何数据 · 完整解读见 PDF",w,gt-16),dt.toDataURL?dt.toDataURL("image/png"):""):""}catch(l){return o.summaryCardPNG.lastError=l&&l.message||String(l),typeof console<"u"&&console.warn&&console.warn("[metaphysics] 盘面图生成失败："+o.summaryCardPNG.lastError),""}};const La=e=>{const n=/^data:([^;,]*)(;base64)?,([\s\S]*)$/i.exec(String(e||""));if(!n)return null;const i=n[1]||"application/octet-stream";try{const l=n[2]?atob(n[3]):decodeURIComponent(n[3]),r=new Uint8Array(l.length);for(let c=0;c<l.length;c+=1)r[c]=l.charCodeAt(c)&255;return new Blob([r],{type:i})}catch{return null}};o.saveDataURL=async function(e,n){const i={ok:!1,how:"",reason:""};if(!e)return i.reason="没有可保存的内容",i;const l=n||"download.png";let r=La(e);if(!r)try{r=await(await fetch(e)).blob()}catch{r=null}let c="";try{r&&typeof URL.createObjectURL=="function"&&(c=URL.createObjectURL(r))}catch{c=""}const m=c||e,p=r&&r.type||"image/png",u=typeof window<"u"&&window.dshDesktop&&window.dshDesktop.fileActions||null;if(u&&typeof u.save=="function")try{const v=await u.save({url:m,name:l,mediaType:p,mode:"saveAs"});if(v&&v.status==="saved")return i.ok=!0,i.how="desktop",i.path=v.path||"",i;if(v&&v.status==="cancelled")return i.how="cancel",i.reason="已取消",i;if(v&&v.status==="requested")return i.ok=!0,i.how="download",i.reason="已交给浏览器下载",i;i.reason=v&&(v.reason||v.message)||"桌面宿主未完成保存"}catch(v){i.reason=v&&v.message||String(v)}if(!(!!u||typeof navigator<"u"&&/Electron/i.test(navigator.userAgent||""))&&r&&typeof window<"u"&&typeof window.showSaveFilePicker=="function")try{const v=(l.split(".").pop()||"png").toLowerCase(),w=await(await window.showSaveFilePicker({suggestedName:l,types:[{description:v.toUpperCase()+" 文件",accept:{[p]:["."+v]}}]})).createWritable();return await w.write(r),await w.close(),i.ok=!0,i.how="picker",i}catch(v){if(v&&v.name==="AbortError")return i.reason="已取消",i.how="cancel",i;i.reason=v&&v.message||String(v),v&&v.name==="SecurityError"&&(i.reason="宿主不允许另存为")}try{const v=document.createElement("a");return v.href=m,v.download=l,v.rel="noopener",document.body.appendChild(v),v.click(),v.remove(),c&&setTimeout(()=>{try{URL.revokeObjectURL(c)}catch{}},3e4),i.ok=!0,i.how="download",i}catch(v){i.reason="浏览器下载不可用："+(v&&v.message||String(v))}try{const v=window.open("","_blank");if(v&&v.document){v.document.title=l;const k=v.document.createElement("p");k.textContent="右键图片 →「图片另存为」即可保存："+l,k.style.cssText="font:14px/1.7 system-ui,sans-serif;margin:12px";const w=v.document.createElement("img");return w.src=e,w.alt=l,w.style.cssText="max-width:100%;display:block;margin:0 12px 12px",v.document.body.style.margin="0",v.document.body.appendChild(k),v.document.body.appendChild(w),i.how="window",i.reason=i.reason||"宿主未提供下载通道",i}}catch{}if(c)try{URL.revokeObjectURL(c)}catch{}return i.reason=i.reason||"宿主拦住了一切保存方式，可以改用「存 PDF」",i};const wn="https://registry.npmjs.org/dsh-metaphysics/latest";o.signatureHTML=function(e){const n=window&&window.__MP_VER?String(window.__MP_VER).trim():"",i=o.wxQrLive(e);return`<div class="mp-sig">
        <span class="mp-sig-brand">烛微命盘${n?`<i>v${t(n)}</i>`:""}</span>
        <button type="button" class="mp-sig-btn" data-mp-qr="qq" aria-expanded="false">腾讯频道 pd48189034 · 看二维码</button>
        ${i?'<button type="button" class="mp-sig-btn" data-mp-qr="wx" aria-expanded="false">微信群 · 看二维码</button>':`<span class="mp-sig-note">微信群二维码已过期（${Q} 前有效），长期入口是腾讯频道</span>`}
        <button type="button" class="mp-sig-btn" data-mp-chk>检查更新</button>
        <span class="mp-sig-msg" role="status" aria-live="polite"></span>
        <div class="mp-sig-qr" data-qr-for="qq"><img src="${S}" alt="腾讯频道「烛微命盘」二维码，频道号 pd48189034" width="132" height="132" loading="lazy"><span>微信或 QQ 扫一扫，加入频道；也可以在腾讯频道里直接搜 pd48189034。</span></div>
        ${i?`<div class="mp-sig-qr" data-qr-for="wx"><img src="${ee}" alt="微信群「dsh-metaphysics」群二维码，${Q} 前有效" width="240" height="240" loading="lazy"><span>微信扫一扫进群；群码 7 天有效，过期后走腾讯频道。</span></div>`:""}
      </div>`},o.wxQrLive=function(e){let n;if(typeof e=="string"&&/^\d{4}-\d{2}-\d{2}/.test(e))n=e.slice(0,10);else{const i=e instanceof Date?e:new Date(e===void 0?Date.now():e);if(isNaN(i.getTime()))return!0;n=`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`}return n<=Q};const ma=(e,n)=>{const i=String(e).split(".").map(r=>parseInt(r,10)||0),l=String(n).split(".").map(r=>parseInt(r,10)||0);for(let r=0;r<Math.max(i.length,l.length);r+=1){const c=(i[r]||0)-(l[r]||0);if(c)return c>0?1:-1}return 0};o.checkUpdate=function(e,n){const i=window&&window.__MP_VER?String(window.__MP_VER).trim():"",l=h=>{e&&(e.textContent=h||"")},r=window&&typeof window.fetch=="function"?window.fetch:typeof fetch=="function"?fetch:null;if(!r)return l("");n&&(n.disabled=!0),l("正在查…");let c=null;try{c=new AbortController}catch{c=null}const m=setTimeout(()=>{try{c&&c.abort()}catch{}},8e3),p=h=>{clearTimeout(m),n&&(n.disabled=!1),l(h)};let u;try{u=r(wn,c?{cache:"no-store",signal:c.signal}:{cache:"no-store"})}catch{return p("")}u.then(h=>h&&h.ok?h.json():null).then(h=>{const v=h&&h.version?String(h.version):"";return v?i?ma(v,i)>0?p(`v${v} 可用，重装插件后生效`):p(`已是最新（v${i}）`):p(`最新 v${v}`):p("")}).catch(()=>p(""))},typeof document<"u"&&document&&typeof document.addEventListener=="function"&&!window.__MP_SIG_BOUND&&(window.__MP_SIG_BOUND=!0,document.addEventListener("click",e=>{const n=e.target&&e.target.closest?e.target.closest("[data-mp-qr]"):null;if(n){const l=n.parentElement&&n.parentElement.querySelector(`.mp-sig-qr[data-qr-for="${n.getAttribute("data-mp-qr")}"]`);if(l){const r=!l.classList.contains("on");typeof l.classList.toggle=="function"&&l.classList.toggle("on",r),n.setAttribute("aria-expanded",r?"true":"false")}return}const i=e.target&&e.target.closest?e.target.closest("[data-mp-chk]"):null;if(i){const l=i.parentElement&&i.parentElement.querySelector(".mp-sig-msg");o.checkUpdate(l,i)}}))})(),(function(){const s="mp.view",o=["perf","revision","handle","shadow","trace","caliber"],S=["head","chart","shortId","castAt","solar","body","interpret","followup","extra","sign"],ee={chart:["bazi","ziwei","hepan","trend","fengshui","name"],ask:["liuyao","meihua","daliuren","qimen","tarot","xiaoliuren"],judge:["wuyunliuqi","taiyi","zeri"],quiz:["mbti","constitution"],lookup:["almanac","chenggu","qian","guanyin","star","convert"]},Q={quiz:["followup"],lookup:["followup"]};function ie(P){const B=String(P||""),G=Object.keys(ee);for(let Z=0;Z<G.length;Z++)if(ee[G[Z]].indexOf(B)>=0)return G[Z];return"chart"}const se=()=>{try{return window.localStorage||null}catch{return null}},oe=P=>String(P??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function qe(){try{const P=window.location||{},B=/(?:^|[?&#])dev=([^&]*)/.exec(String((P.search||"")+(P.hash||"")));if(B)return B[1]!=="0"&&B[1]!=="false";const G=se();return!!(G&&G.getItem(s)==="dev")}catch{return!1}}function Ae(P){const B=se();if(B)try{B.setItem(s,P?"dev":"user")}catch{}return!!P}function Ye(P){if(!P||P.__mpDevBound)return;P.__mpDevBound=!0;let B=0,G=0;P.addEventListener("click",()=>{const Z=Date.now();if(B=Z-G>1200?1:B+1,G=Z,B<5)return;B=0;const ne=Ae(!qe());P.title=ne?"已切到开发者视图（再点五下切回）":"",typeof window.__MPRepaint=="function"&&window.__MPRepaint()})}function Oe(P,B){const G=P||{},Z=B||{},ne=typeof Z.mode=="string"?Z.mode==="dev":qe(),Le=Q[ie(Z.system)]||[],_e=S.filter(Xe=>Le.indexOf(Xe)<0);return ne&&_e.push(...o),_e.push("exportBar"),_e.map(Xe=>G[Xe]).filter(Boolean).join("")}function Ie(P){const B=typeof P=="string"?P.replace(/^LY-/,""):"";return B?'<p class="mp-shortid" title="同一组参数、同一版本算出来是同一个编号；回看或反馈时报它就行">盘号 '+oe(B)+"</p>":""}window.__MPCompose={DEV_SECTIONS:o,USER_SEGS:S,TIER:ee,TIER_SKIP:Q,tierOf:ie,devOn:qe,setDev:Ae,bindDevSwitch:Ye,composeResult:Oe,shortIdHTML:Ie,esc:oe}})();try{typeof at=="function"&&typeof at.async=="function"&&(window.__mpReq=at)}catch{}function Ji(s,o){return window.__MPCompose&&window.__MPCompose.composeResult?window.__MPCompose.composeResult(s,{system:o}):Object.keys(s).map(S=>s[S]).filter(Boolean).join("")}const Ka=new Set;function Qi(){return!!(window.__MPCompose&&window.__MPCompose.devOn&&window.__MPCompose.devOn())}const ni="dsh-metaphysics/history-v1";function es(){try{const s=window.localStorage&&window.localStorage.getItem(ni),o=s?JSON.parse(s):[];return Array.isArray(o)?o.filter(S=>S&&typeof S=="object"&&typeof S.kind=="string").slice(0,20):[]}catch{return[]}}function ii(s){try{window.localStorage&&window.localStorage.setItem(ni,JSON.stringify(s.slice(0,20)))}catch{}}const ts=(s,o)=>s.kind===o.kind&&s.date===o.date&&s.time===o.time&&s.gender===o.gender&&!!s.hourUnknown==!!o.hourUnknown&&s.trueSolar!==!1==(o.trueSolar!==!1)&&s.lateZi!==!1==(o.lateZi!==!1)&&s.address===o.address&&s.lines===o.lines&&s.question===o.question&&s.mhMode===o.mhMode&&s.upper===o.upper&&s.lower===o.lower&&s.direction===o.direction&&s.spread===o.spread&&s.changing===o.changing&&(s.kind!=="qimen"||s.qimenRule===o.qimenRule&&s.qLateZi===o.qLateZi)&&(s.kind!=="zeri"||s.task===o.task&&s.days===o.days&&s.shengXiao===o.shengXiao&&s.zCand===o.zCand)&&(s.kind!=="xiaoliuren"||s.xlrMode===o.xlrMode&&s.num1===o.num1&&s.num2===o.num2&&s.num3===o.num3)&&(s.kind!=="trend"||s.toAge===o.toAge)&&(s.kind!=="fengshui"||s.fsMode===o.fsMode&&s.fsPeriod===o.fsPeriod&&s.sitting===o.sitting&&s.facing===o.facing)&&(s.kind!=="name"||s.nnMode===o.nnMode&&s.surname===o.surname&&s.givenName===o.givenName&&s.limitN===o.limitN)&&(s.kind!=="convert"||s.convMode===o.convMode&&s.lunarDate===o.lunarDate&&!!s.leapMonth==!!o.leapMonth)&&(s.kind!=="hepan"||s.hpChart===o.hpChart&&s.partnerDate===o.partnerDate&&s.partnerTime===o.partnerTime&&s.partnerGender===o.partnerGender&&s.partnerAddress===o.partnerAddress&&!!s.thirdOn==!!o.thirdOn&&s.p2Date===o.p2Date&&s.p2Time===o.p2Time&&s.p2Gender===o.p2Gender&&s.p2Address===o.p2Address);function as(s,o){if(s==="bazi"){const ee=["year","month","day","hour"].map(Q=>o.pillars&&o.pillars[Q]).filter(Boolean).map(Q=>Q.ganzhi).join(" ");return o.hourUnknown||o.pillars&&!o.pillars.hour?`${ee}（时柱暂缺）`:ee}return s==="ziwei"?`${o.soul?o.soul.branch:""}宫 ${o.bureau?o.bureau.name:""} ${o.lunar?o.lunar.year+"年":""}`.trim():s==="liuyao"?o.ben&&o.ben.name?o.ben.name:"":s==="meihua"?o.ben&&o.ben.name?`${o.ben.name} 动${o.moving}`:"":s==="daliuren"?`${o.dayGanZhi||""} ${o.geJu?o.geJu.name:""}`:""}const _=window.__PP,ga=()=>typeof performance<"u"&&performance.now?performance.now():Date.now();let ot=0;const Ha=typeof window.__mpEnsureEngine=="function"?window.__mpEnsureEngine:async()=>window.Engine,ns=`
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
.mp-groups{display:grid;grid-template-columns:repeat(auto-fit,minmax(228px,1fr));gap:10px}
.mp-tgroup{padding:12px 12px 10px;border:1px solid var(--dsw-alias-border-l1,#ded7c7);border-radius:14px;
  background:var(--dsw-alias-bg-layer-2,#f7f3ea);
  box-shadow:0 1px 2px color-mix(in srgb,var(--dsw-alias-label-primary) 5%,transparent)}
.mp-tgroup-head h2{display:flex;align-items:center;gap:7px;margin:0;font-size:14px;font-weight:600;color:var(--dsw-alias-label-primary);letter-spacing:.06em}
.mp-tgroup-head h2::before{content:"";flex:none;width:7px;height:7px;border-radius:2px;background:var(--dsw-alias-brand-primary)}
.mp-tgroup-head p{margin:3px 0 9px;font-size:11.5px;line-height:1.55;color:var(--dsw-alias-label-secondary)}
.mp-ttools{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;grid-auto-rows:1fr}
.mp-tool{display:flex;flex-direction:column;gap:1px;padding:7px 9px;text-align:left;border:1px solid var(--dsw-alias-border-l1);border-radius:9px;
  background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 72%,transparent);color:var(--dsw-alias-label-primary);font-family:inherit;cursor:pointer;
  transition:border-color .14s,background .14s,box-shadow .14s}
.mp-tool b{font-size:13px;font-weight:600;letter-spacing:.02em}
.mp-tool span{font-size:11px;line-height:1.4;color:var(--dsw-alias-label-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
/* 触屏点完按钮会保留 :hover，浅色底一旦盖住选中态的实心品牌底，白字就落在白底上 = 整块空白卡。
   所以 hover 只作用于未选中的；选中态另外钉一遍，避免以后规则顺序一变又复活。 */
.mp-tool:not(.on):hover{border-color:var(--dsw-alias-brand-primary);background:var(--dsw-alias-bg-layer-1)}
.mp-tool.on:hover{background:var(--dsw-alias-brand-primary);border-color:transparent}
.mp-tool.on{border-color:transparent;background:var(--dsw-alias-brand-primary);box-shadow:0 8px 18px -12px var(--dsw-alias-brand-primary)}
.mp-tool.on b,.mp-tool.on span{color:var(--mp-on-brand,#fff)}
.mp-tmore{display:flex;grid-column:1/-1;align-items:center;justify-content:center;gap:6px;padding:7px;border:1px dashed var(--dsw-alias-border-l1);border-radius:9px;
  background:transparent;color:var(--dsw-alias-label-secondary);font-family:inherit;font-size:12px;cursor:pointer}
.mp-tmore:hover{color:var(--dsw-alias-brand-primary);border-color:var(--dsw-alias-brand-primary)}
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
/* 验前事 / 生时校正 */
.mp-verify,.mp-rect{margin-top:12px;padding:12px;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-bg-layer-2)}
.mp-verify-h{font-size:12px;font-weight:700;letter-spacing:.08em;color:var(--dsw-alias-label-secondary);margin-bottom:8px}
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
`,{useState:N,useEffect:Tt,useRef:si}=Oa;function bo(s){return window.__PP.isoDateOk(s)}function is(s){return window.__PP.normalizeDateText(s)}function ss(s){return window.__PP.maskDateText(s)}function jn(s){const o=s.value||"",[S,ee]=N(o),Q=si(o);Tt(()=>{Q.current=o,ee(o)},[o]);const ie=()=>{const se=S.trim();if(!se){ee(Q.current),s.onInvalid&&s.onInvalid("");return}const oe=is(se);if(oe){Q.current=oe,ee(oe),oe!==o&&s.onChange(oe);return}ee(Q.current),s.onInvalid&&s.onInvalid(se)};return d("input",{className:"mp-input",type:"text",inputMode:"numeric",autoComplete:"off",placeholder:"年-月-日，如 1990-05-12",value:S,onChange:se=>{ee(ss(se.target.value))},onBlur:ie,onKeyDown:se=>{se.key==="Enter"&&(se.preventDefault(),ie())}})}const Ya=4,Rt=12,Xa=5,Dt=27,qn=45;let Va=null;function Wa(){if(Va)return Va;let s=null;try{s=W.compute({system:"mbti"})}catch{s=null}const o=s&&s.questions||[];return o.length?(Va={total:s&&s.total||o.length,questions:o,scale:s&&s.scale||{}},Va):{total:0,questions:[],scale:{}}}function os(s){const{answers:o,page:S,onPick:ee,onPage:Q,onSubmit:ie,onClear:se}=s,oe=Wa(),qe=Math.max(1,Math.ceil(oe.total/Ya)),Ae=S*Ya,Ye=oe.questions.slice(Ae,Ae+Ya),Oe=o.filter(G=>G!=null).length,Ie=oe.total?Math.round(Oe/oe.total*100):0,P=S>=qe-1,B=Oe>=Rt;return d("div",{className:"mp-quiz"},d("div",{className:"mp-quiz-top"},d("div",{className:"mp-quiz-bar","aria-hidden":"true"},d("i",{style:{width:Ie+"%"}})),d("span",{className:"mp-quiz-count"},`第 ${S+1} / ${qe} 页 · 已答 ${Oe} / ${oe.total}`)),d("div",{className:"mp-quiz-list"},Ye.map((G,Z)=>{const ne=Ae+Z;return d("div",{key:G.id||ne,className:"mp-quiz-q"},d("div",{className:"mp-quiz-qt"},d("b",null,String(ne+1).padStart(2,"0")),d("span",null,G.text)),d("div",{className:"mp-quiz-opts",role:"radiogroup","aria-label":`第 ${ne+1} 题`},[1,2,3,4,5].map(Le=>d("label",{key:Le,className:"mp-quiz-o"+(o[ne]===Le?" on":"")},d("input",{type:"radio",name:`mpmbq${ne}`,value:String(Le),checked:o[ne]===Le,onChange:()=>ee(ne,Le)}),d("b",null,String(Le)),d("span",null,oe.scale[Le]||"")))))})),d("div",{className:"mp-quiz-nav"},d("button",{className:"mp-quiz-btn",disabled:S<=0,onClick:()=>Q(-1)},"上一页"),P?null:d("button",{className:"mp-quiz-btn",onClick:()=>Q(1)},"下一页"),d("button",{className:"mp-quiz-btn primary",disabled:!B,onClick:ie},"看结果"),d("button",{className:"mp-quiz-btn",onClick:se},"清空"),d("span",{className:"mp-quiz-hint"},B?`已够 ${Rt} 题，可以看结果；答完 ${oe.total} 题会更准。`:`答满 ${Rt} 题可先看结果（还差 ${Rt-Oe} 题）。`)))}function rs(s){const{paper:o,answers:S,page:ee,onPick:Q,onPage:ie,onSubmit:se,onClear:oe}=s;if(!o||!Array.isArray(o.questions))return d("div",{className:"mp-quiz"},d("div",{className:"mp-quiz-hint"},"正在加载问卷题面…"));const qe=o.questions.length,Ae=Math.max(1,Math.ceil(qe/Xa)),Ye=ee*Xa,Oe=o.questions.slice(Ye,Ye+Xa),Ie=S.filter(ne=>ne!=null).length,P=qe?Math.round(Ie/qe*100):0,B=ee>=Ae-1,G=Ie>=Dt,Z=ne=>{const Le=(o.scale||[]).filter(_e=>_e&&_e.v===ne)[0];return Le?Le.label:String(ne)};return d("div",{className:"mp-quiz"},d("div",{className:"mp-quiz-top"},d("div",{className:"mp-quiz-bar","aria-hidden":"true"},d("i",{style:{width:P+"%"}})),d("span",{className:"mp-quiz-count"},`第 ${ee+1} / ${Ae} 页 · 已答 ${Ie} / ${qe}`)),d("div",{className:"mp-quiz-list"},Oe.map((ne,Le)=>{const _e=Ye+Le;return d("div",{key:ne.no||_e,className:"mp-quiz-q"},d("div",{className:"mp-quiz-qt"},d("b",null,String(_e+1).padStart(2,"0")),d("span",null,ne.text)),d("div",{className:"mp-quiz-opts",role:"radiogroup","aria-label":`第 ${_e+1} 题`},[1,2,3,4,5].map(Xe=>d("label",{key:Xe,className:"mp-quiz-o"+(S[_e]===Xe?" on":"")},d("input",{type:"radio",name:`mpcsq${_e}`,value:String(Xe),checked:S[_e]===Xe,onChange:()=>Q(_e,Xe)}),d("b",null,String(Xe)),d("span",null,Z(Xe))))))})),d("div",{className:"mp-quiz-nav"},d("button",{className:"mp-quiz-btn",disabled:ee<=0,onClick:()=>ie(-1)},"上一页"),B?null:d("button",{className:"mp-quiz-btn",onClick:()=>ie(1)},"下一页"),d("button",{className:"mp-quiz-btn primary",disabled:!G,onClick:se},"看结果"),d("button",{className:"mp-quiz-btn",onClick:oe},"清空"),d("span",{className:"mp-quiz-hint"},G?`已够 ${Dt} 题，可以看结果；答完 ${qe} 题会更准。`:`答满 ${Dt} 题可先看结果（还差 ${Dt-Ie} 题）。`)))}class ps extends(Oa.Component||Object){constructor(o){super(o),this.state={err:null}}static getDerivedStateFromError(o){return{err:o}}componentDidCatch(o,S){console.error("[metaphysics] 面板渲染异常",o,S)}render(){if(!this.state.err)return this.props.children;const o=this.state.err,S=String(o&&o.stack||"").split(`
`).slice(0,14).join(`
`);return d("div",{className:"mp-wrap"},d("div",{className:"mp-panel"},d("div",{className:"mp-lbl"},"命理面板渲染出错——把下面这段发给我"),d("pre",{style:{whiteSpace:"pre-wrap",fontSize:12,lineHeight:1.5,maxHeight:320,overflow:"auto",margin:"8px 0"}},String(o&&o.message||o)+`

`+S),d("div",{className:"mp-lbl"},"环境：__PP "+typeof _+" · Engine "+typeof window.Engine+" · React "+typeof Oa+" · 版本 "+(typeof _=="object"&&_&&(window.__MP_VER||"?"))+(window.__MP_UNRELEASED?" · 未发版改动 "+window.__MP_UNRELEASED+" 项":""))))}}function ls(s){const o=s&&s.size?s.size:20,S=s&&s.active;return d("svg",{width:o,height:o,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.6,strokeLinecap:"round","aria-hidden":!0,style:{opacity:S?1:.72}},d("circle",{cx:12,cy:12,r:8.2}),d("path",{d:"M12 3.8a4.1 4.1 0 0 1 0 8.2 4.1 4.1 0 0 0 0 8.2"}),d("circle",{cx:12,cy:8,r:1.1,fill:"currentColor",stroke:"none"}),d("circle",{cx:12,cy:16,r:1.1,fill:"currentColor",stroke:"none"}))}const zt=[{k:"ziwei",label:"紫微",timeLabel:"出生时刻",hint:"紫微斗数需要出生日期、时刻与性别；出生地只影响真太阳时修正。"},{k:"bazi",label:"八字",timeLabel:"出生时刻",hint:"四柱八字按节气与真太阳时定时柱，出生地越准，时柱越稳。"},{k:"liuyao",label:"六爻",timeLabel:"起卦时刻",hint:"六爻不需要出生时间：只用起卦当下的日辰定六神、月建定旺衰，卦由摇出。"},{k:"meihua",label:"梅花",timeLabel:"起卦时刻",hint:"梅花用起卦时刻的年月日时数成卦，也可直接给两个数字起卦；与出生时间无关。"},{k:"daliuren",label:"六壬",timeLabel:"起卦时刻",hint:"大六壬用起卦时刻的日干支、时支与月将起天地盘；同样与出生时间无关。"},{k:"qimen",label:"奇门",timeLabel:"起局时刻",hint:"奇门时家转盘：用起局时刻定节气、三元与局数；换局规则决定符头与节气如何对齐。"},{k:"hepan",label:"合盘",timeLabel:"你的出生时刻",hint:"合盘按「日主 + 夫妻宫 + 五行互补」看两个人的相处与互补，需要双方出生信息。"},{k:"tarot",label:"塔罗",timeLabel:"",hint:"塔罗不看时间，只记录抽牌时刻与你的提问。"},{k:"qian",label:"福签",timeLabel:"",hint:"每日福签按公历日期抽一支，同一天结果一致、不设重摇；签文为插件原创。"},{k:"guanyin",label:"灵签",timeLabel:"",hint:"观音灵签一百支，一事一签、可重摇；签诗按民间通行本录入，白话签意与建议为插件自撰。"},{k:"almanac",label:"黄历",timeLabel:"",hint:"黄历按公历日期查农历、干支、宜忌、时辰吉凶、二十八宿与吉神方位；只做本地计算。"},{k:"convert",label:"农历",timeLabel:"",hint:"公农历互转：公历生日可反查农历；只知道农历生日时，可转成公历再排盘。"},{k:"zeri",label:"择日",timeLabel:"",hint:"择日把区间内每天的建除宜忌与事项适配打分排序，并按属相排除冲煞日。"},{k:"xiaoliuren",label:"小六壬",timeLabel:"起课时刻",hint:"小六壬用农历月/日/时掐指，也可用三个随机数起课。"},{k:"star",label:"星座",timeLabel:"",hint:"星座按公历日期给出太阳星座与四维星级；同日同星座结果固定。"},{k:"mbti",label:"人格",timeLabel:"",hint:"十六型人格是 24 道自我报告题的 MBTI 风格测算：4 题一页，按 1–5 打分，答满 12 题即可看结果；只作自我参照，不是官方量表。"},{k:"constitution",label:"体质",timeLabel:"",hint:"中医体质是九种体质各 5 题的自评问卷（共 45 题，1 没有 / 5 总是），按转化分判主次体质并给调养方向；不是医学诊断。"},{k:"wuyunliuqi",label:"运气",timeLabel:"",hint:"五运六气按大寒分年：中运、司天在泉、六步。"},{k:"taiyi",label:"太乙",timeLabel:"",hint:"太乙神数按积年推局：太乙落宫、八门、文昌、计神、始击、主客算与四将。"},{k:"trend",label:"人生K线",timeLabel:"出生时刻",hint:"人生 K 线按大运与流年十神给逐年运势分，画成走势图。"},{k:"fengshui",label:"风水",timeLabel:"",hint:"风水看八宅命卦、大游年四吉四凶与流年九宫飞星；也可按坐向看门主灶倾向，或按运与坐向排玄空下卦盘。"},{k:"name",label:"起名",timeLabel:"",hint:"起名按八字喜用匹配字库五行，可评估现有名字或生成候选名。"}];function xo(s){return String(s).padStart(2,"0")}const Mn=["almanac","convert","zeri","xiaoliuren","qian","star","trend","fengshui","name","constitution","wuyunliuqi","taiyi"],oi=[{sys:"liuyao",label:"六爻",tip:"摇一卦：只用起卦当下定六神旺衰，所问之事写下面（必填）"},{sys:"meihua",label:"梅花",tip:"梅花易数：按起卦时刻的年月日时成卦，也可改成两个数字起卦"},{sys:"daliuren",label:"六壬",tip:"大六壬：按起卦时刻的日干支、时支与月将起天地盘"},{sys:"qimen",label:"奇门",tip:"奇门遁甲：时家转盘，默认拆补取局，可换超神接气/置闰"},{sys:"tarot",label:"塔罗",tip:"塔罗：不看时间，点一下就抽牌；牌阵在下面选"},{sys:"xiaoliuren",label:"小六壬",tip:"小六壬：按起课时刻推算，也可切报数起课"}],ri="mp.cast.open",ds=Array.isArray(window.__MPGroups)?window.__MPGroups:[],pi="mp.recent.tabs",li="mp.first.view",di=3;function Ja(s){return window.__PP.storeGet(s)}function Qa(s,o){window.__PP.storeSet(s,o)}const ci="mp.panel.result.v1",cs=6,ms=6,mi=5e5,us=16e5;let en=null,tn=null,an=null;const Nn={computeHits:0,cacheHits:0};typeof window<"u"&&(window.__MPStats=Nn);function fs(s){return window.__PP.hash36(s)}function ui(){const s=Ja(ci);return s&&typeof s=="object"&&!Array.isArray(s)?s:{}}function gs(s){if(!s)return null;const o=ui()[s];return o&&o.result&&o.result.r&&new Date(o.at).getYear()===new Date().getYear()?o:null}function hs(s,o){if(!(!s||!o))try{if(JSON.stringify(o).length>mi)return;const S=ui();S[s]=o;const ee=se=>{try{return JSON.stringify(se).length}catch{return mi}},Q=Object.keys(S).sort((se,oe)=>(S[se].at||0)-(S[oe].at||0));let ie=Q.reduce((se,oe)=>se+ee(S[oe]),0);for(;Q.length&&(Q.length>ms||ie>us);){const se=Q.shift();ie-=ee(S[se]),delete S[se]}Qa(ci,S)}catch{}}function bs(s){return window.__PP.dayLabel(s)}function An(){return window.__PP.nowParts()}const xs={ziwei:"birth",bazi:"birth",hepan:"birth",liuyao:"cast",meihua:"cast",daliuren:"cast",qimen:"cast",tarot:"none",almanac:"date",zeri:"date",star:"date",convert:"date",trend:"birth",fengshui:"birth",name:"birth",xiaoliuren:"cast",qian:"date",guanyin:"none",mbti:"none",constitution:"none",wuyunliuqi:"date",taiyi:"date"},fi={date:"1990-05-12",time:"14:30"},nn=s=>xs[s]||"none",ct=window.__MPCore||{},Lt=ct.needAsk||(s=>!1),me={ref:null,seats:[],seatOk:{},seatDisposers:[],contribution:"",keys:"",injectType:"",spec:"",errs:[],regs:0,mounted:0},St={r:null,q:"",it:null,entry:null};let Ft="";function gi(){const s=[];return s.push("inputActions "+(me.ref?"已拿到":"未拿到")),s.push("渲染 "+me.mounted+" 次"),s.push("注册 "+me.regs+" 次"),s.push("inject "+(me.injectType||"?")),s.push("槽位 "+(me.spec||"?")),me.contribution&&s.push("贡献 "+me.contribution),me.errs.length&&s.push("错误："+me.errs.join(" / ")),"桥自检："+s.join("；")}function hi(s){if(me.errs.length>=3)return;const o=s&&s.message?String(s.message):String(s);me.errs.push(o.slice(0,90))}function vs(s){if(!s)return null;const o=s.inputActions;if(o&&typeof o.setDraft=="function"&&typeof o.submit=="function")return o;const S=s.actions&&s.actions.input;return S&&typeof S.setDraft=="function"&&typeof S.submit=="function"?S:null}function bi(s,o){const S=vs(s);return Tt(()=>{if(me.seats.indexOf(o)<0&&me.seats.push(o),me.keys=s?Object.keys(s).join(","):"",S){me.ref=S;try{window.__MPComposer=S}catch{}}return()=>{me.ref===S&&(me.ref=null)}},[S,o]),S}function ys(){const s=St.r;if(!s)return"";try{const o=W.askPrompt?W.askPrompt(s,{question:St.q,interpret:St.it}):null;return o&&o.text||String(s.summary||"")}catch{return String(s.summary||"")}}function xi(s){return me.mounted+=1,bi(s,"input.right")?d("button",{type:"button",className:"mp-chip ok",title:St.r?"把上一张盘的摘要和问题发进对话窗":"先在侧栏「烛微命盘」里排一张盘",onClick:()=>{const S=ys();S&&yi(S)}},"命理·问"):d("span",{className:"mp-chip warn",title:"命理：已占住输入框槽位，但没拿到 inputActions；把这句话告诉作者"},"命理·未就绪")}function vi(s){return me.mounted+=1,bi(s,"composer.dock"),null}function yi(s){let o=me.ref;if(!o)try{o=window.__MPComposer||null}catch{o=null}return!o||typeof o.setDraft!="function"||typeof o.submit!="function"?!1:(o.setDraft(s),o.submit(),!0)}function ws(s){const o=s.kind==="ziwei"?_.ziweiHTML(s.r):s.kind==="bazi"?_.baziHTML(s.r,{chenggu:s.chenggu,marriage:s.marriage,life:s.life})+(s.trend?_.trendHTML(s.trend,{brief:!1}):""):s.kind==="meihua"?_.meihuaHTML(s.r):s.kind==="daliuren"?_.daliurenHTML(s.r):s.kind==="qimen"?_.qimenHTML(s.r)+_.qimenFactsHTML(s.r):s.kind==="hepan"?s.r.chart==="ziwei"?_.ziweiHepanHTML(s.r):_.hepanHTML(s.r):s.kind==="tarot"?_.tarotHTML(s.r):s.kind==="qian"?_.qianHTML(s.r):s.kind==="guanyin"?_.guanyinHTML(s.r):s.kind==="liuyao"?_.liuyaoHTML(s.r):s.kind==="almanac"?_.almanacHTML(s.r):s.kind==="zeri"?_.zeriHTML(s.r):s.kind==="trend"?_.trendHTML(s.r):s.kind==="name"?_.nameHTML(s.r):s.kind==="mbti"?_.mbtiHTML(s.r):s.kind==="constitution"?_.constitutionHTML(s.r):s.kind==="wuyunliuqi"?_.wuyunliuqiHTML(s.r):s.kind==="taiyi"?_.taiyiHTML(s.r):s.kind==="fengshui"?_.fengshuiHTML(s.r):_.quickHTML(s.r),S=o.startsWith('<section class="mp-br"')?o.indexOf("</section>"):-1,ee=S<0?o:o.slice(S+10),Q=S<0?"":o.slice(0,S+10);return ee+_.plainHTML(s.r)+Q}function $s(s){const o=!!s.open,S=d("button",{type:"button",className:"mp-castrow-h","aria-expanded":o?"true":"false","aria-controls":"mp-castlist",onClick:s.onToggle,title:"展开六个占卜体系的起卦入口：点一个就切过去，并用当前时刻起卦"},d("span",{className:"mp-castrow-t"},"起卦"),d("span",{className:"mp-castrow-l"},o?"六个占卜体系，点一下就起":oi.map(ee=>ee.label).join(" · ")),d("i",{className:"mp-castrow-i","aria-hidden":"true"},o?"▴":"▾"));return o?d("div",{key:"cast",className:"mp-castrow open"},S,d("div",{key:"list",id:"mp-castlist",className:"mp-castlist"},oi.map(ee=>d("button",{key:ee.sys,type:"button",className:"mp-castchip"+(s.tab===ee.sys?" on":""),"data-cast":ee.sys,"aria-pressed":s.tab===ee.sys?"true":"false",title:ee.tip,onClick:()=>s.onCast(ee.sys)},ee.label))),s.hasResult?d("div",{key:"ask",className:"mp-castask"},d("button",{type:"button",className:"mp-castgo",onClick:s.onAsk,title:"把这张盘和所问之事发进 DSH 对话窗（与下面的「问进对话」同一个通路）"},"把这张盘问进对话")):null):d("div",{key:"cast",className:"mp-castrow"},S)}function ks(){const s=!!me.seatLocked,[o,S]=N(()=>s?me.conversationSeats!==!1:ki($i()));return d("label",{className:"mp-chk mp-seat",title:s?"由宿主 profile 配置指定，要改请改 profile":"关「命理·问」，重启生效"},d("input",{type:"checkbox",checked:o,disabled:s,onChange:()=>{S(!o);try{window.localStorage.setItem("metaphysics.conversationSeats",o?"off":"on")}catch{}}}),o?" 对话入口：开":" 对话入口：关")}function zs(){const[s,o]=N("ziwei"),[S,ee]=N(!1),Q=si(s);Tt(()=>{Q.current=s},[s]);const[ie,se]=N("1990-05-12"),[oe,qe]=N("14:30"),[Ae,Ye]=N(!1),[Oe,Ie]=N("female"),[P,B]=N(""),[G,Z]=N("1992-08-15"),[ne,Le]=N("10:00"),[_e,Xe]=N("female"),[It,t]=N(""),[jt,Ra]=N("bazi"),[mt,Da]=N(!1),[ha,sn]=N("1990-01-01"),[bt,Je]=N("12:00"),[De,on]=N("male"),[Qt,ba]=N(""),[xa,rn]=N("chaibu"),[ea,Bt]=N(!0),[Tn,va]=N(()=>{try{return window.localStorage.getItem("dsh-metaphysics/nudge-off")==="1"}catch{return!1}}),[Ut,Gt]=N(!0),[pn,ln]=N("same-day"),[ta,ya]=N(!1),[Ct,dn]=N(""),[aa,ut]=N(""),[cn,na]=N(null),[,Ln]=N(0);Tt(()=>{const a=g=>{if(!g.ctrlKey||!g.shiftKey||String(g.key||"").toLowerCase()!=="d")return;const $=window.__MPCompose;!$||!$.setDev||!$.devOn||(g.preventDefault(),$.setDev(!$.devOn()),Ln(q=>q+1))};return window.addEventListener("keydown",a),()=>window.removeEventListener("keydown",a)},[]);const[wa,$a]=N({}),[ia,Fa]=N(null),[ka,Ia]=N([{year:"2019",kind:"career"},{year:"2022",kind:"love"}]),[Et,za]=N(null),[Ba,Sa]=N("开业"),[_t,ja]=N("30"),[Zt,mn]=N(""),[Pt,un]=N(""),[Ce,Kt]=N("solar2lunar"),[sa,Yt]=N(""),[qa,fn]=N(!1),[rt,oa]=N("time"),[Xt,Ma]=N(""),[ra,gn]=N(""),[xt,Vt]=N(""),[qt,hn]=N(()=>new Array(Wa().total).fill(null)),[Cn,bn]=N(0),[pa,En]=N(null),[Na,xn]=N(()=>new Array(qn).fill(null)),[_n,vn]=N(0),[la,Ua]=N("60"),[it,Aa]=N("natal"),[st,da]=N("9"),[Wt,Ta]=N("子"),[ca,yn]=N("午"),[pt,Ga]=N("assess"),[La,wn]=N("李"),[ma,e]=N(""),[n,i]=N("6"),[l,r]=N(!1),[c,m]=N(""),[p,u]=N(null),[h,v]=N(!1),[k,w]=N(""),[M,L]=N(""),[R,pe]=N(null);Tt(()=>{const a=document.querySelector(".mp-panel");if(!a)return;const g=!!p&&!h&&s!=="guanyin";a.classList.toggle("mp-locked",g),_&&_.lockParams&&_.lockParams(a,g)},[p,h,s]);const[K,U]=N(()=>es()),[X,te]=N(()=>Ja(li)==="flat"?"flat":"group"),[D,O]=N(()=>{const a=Ja(pi);return Array.isArray(a)?a:[]}),[ae,y]=N({}),[He,Te]=N(null),[Se,Me]=N(()=>_.profilesLoad()),[z,A]=N(null),[C,be]=N(""),[ue,de]=N(""),[Ne,f]=N(""),[V,Y]=N(!1),[j,ye]=N("three"),[we,F]=N(""),[fe,Ve]=N("general");function nt(){return Ct.trim()||(p&&(Lt(p.kind)||p.kind==="guanyin")?String(we||"").trim():"")}Tt(()=>{p&&p.r&&(St.r=p.r,St.q=nt(),St.it=p.it||null);const a=p&&p.it;a&&a.error&&!Ka.has(a.errorId||a.error)&&(Ka.size>40&&Ka.clear(),Ka.add(a.errorId||a.error),console.warn("[metaphysics] 解读未生成 "+(a.errorId||""),a.error))},[p,Ct,we]);const[vt,Mt]=N(null),[yt,ua]=N(Ja(ri)===!0),[ft,x]=N(!1),[E,ke]=N("time"),[xe,Qe]=N(""),[Be,Ue]=N(""),[wt,lt]=N(""),[gt,dt]=N(""),[Ge,H]=N({birth:null,cast:null}),re=zt.find(a=>a.k===s)||zt[0],ce=s==="bazi"||s==="ziwei"||s==="hepan"||s==="trend"||s==="fengshui"||s==="name",J=nn(s),ve=!(s==="meihua"&&E==="number"),ge=s!=="tarot"&&s!=="mbti"&&s!=="constitution"&&s!=="guanyin"&&ve,he=ge&&J!=="date",Re=he,ze=async(a,g,$,q)=>{const b=a||s,le=$||E,je=b==="bazi"||b==="trend",We=q&&typeof q.hourUnknown=="boolean"?q.hourUnknown:Ae,Ze=g||(je&&We?{date:ie,time:"12:00"}:{date:ie,time:oe}),$t=q&&q.gender?q.gender:Oe,Ht=q&&typeof q.address=="string"?q.address:P,kt=q&&typeof q.trueSolar=="boolean"?q.trueSolar:ea,_a=q&&typeof q.lateZi=="boolean"?q.lateZi:Ut,Di=q&&typeof q.lines=="string"?q.lines:c,Pa=q&&typeof q.question=="string"?q.question:we,In=ga(),Fi=++ot,fa=()=>Fi!==ot;pe(null),f("");try{let Jt=0,Ii=null;Y(!0);try{await Ha(b);const I=window.__MP_LAST_LOAD;Jt=I&&typeof I.ms=="number"?I.ms:ga()-In,Ii=I&&typeof I.cached=="boolean"?I.cached:null}catch(I){if(fa())return;de(I&&I.message?I.message:String(I)),u(null);return}finally{fa()||Y(!1)}if(fa())return;const Bn=`${Ze.date}T${Ze.time}`,T={system:b};if(T.shadow=b!=="mbti"&&b!=="constitution"&&b!=="guanyin",T.trace=b==="liuyao"||b==="bazi"||b==="ziwei"||b==="qimen"||b==="daliuren",b!=="tarot"&&b!=="guanyin"&&(T.datetime=Bn),b==="bazi"||b==="ziwei"||b==="hepan"||b==="trend"){if(T.gender=$t,T.trueSolar=kt,Ht.trim()){T.address=Ht.trim();try{const I=await W.geocodeAddress(T.address,{online:l});I&&typeof I.lon=="number"&&(T.longitude=I.lon,T.geo=I)}catch(I){console.error("[metaphysics] 地址解析失败，退回内置表",I)}if(fa())return}(b==="bazi"||b==="ziwei")&&(T.cross=ta),T.lateZi=_a,je&&We&&(T.hourUnknown=!0)}if(b==="liuyao"){const I=ct.parseLines(Di);I.lines?T.lines=I.lines:I.warning&&f(I.warning)}if(b==="qimen"&&(T.juMethod=xa,T.lateZiHourMode=pn,T.direction=fe),b==="bazi"&&(T.verifyPast=6),b==="zeri"){T.startDate=Ze.date,T.task=Ba,T.days=Number(_t)||30,Zt&&(T.shengXiao=Zt);const I=Pt.split(/[,，、\s]+/).filter(Boolean);I.length&&(T.candidates=I)}if(b==="xiaoliuren")if(T.mode=rt,rt==="number"){const I=[Xt,ra,xt].map(At=>String(At??"").trim());if(I.some(At=>At===""||!Number.isFinite(Number(At)))){de("报数起课要三个数，1 到 99 随口报就行，比如 7、13、29。"),u(null);return}T.num1=Number(I[0]),T.num2=Number(I[1]),T.num3=Number(I[2])}else{T.date=Ze.date;const I=Number(String(Ze.time).split(":")[0]);T.hour=Number.isFinite(I)?I:12}if(b==="mbti"){delete T.datetime;const I=qt.slice();for(;I.length&&I[I.length-1]==null;)I.pop();I.length&&(T.answers=I)}if(b==="constitution"&&(delete T.datetime,T.answers=Na.slice()),b==="trend"&&je&&We&&(T.hourUnknown=!0),b==="trend"&&(T.toAge=Number(la)||60),b==="fengshui"&&(T.action=it,it==="natal"?T.gender=$t:(T.sitting=Wt,T.facing=ca,delete T.datetime,it==="xuankong"&&(T.period=Number(st)||9))),b==="name"){if(T.action=pt,T.surname=La.trim(),!T.surname||pt==="assess"&&!ma.trim()){de(pt==="assess"?"起名要先填姓和名，一个字也行。":"起名要先填姓。"),u(null);return}pt==="generate"?(T.gender=$t,T.limit=Number(n)||6,T.trueSolar=kt,T.lateZi=_a):(T.givenName=ma.trim(),(!Ze.date||!Ze.time)&&delete T.datetime)}if(b==="convert")if(T.system="convert",Ce==="lunar2solar"){const I=/^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(sa).trim());if(!I){de("农历日期要按「年-月-日」填，例如 2026-9-17；闰月单独勾选。"),u(null);return}T.mode="lunar2solar",T.lunarYear=Number(I[1]),T.lunarMonth=Number(I[2]),T.lunarDay=Number(I[3]),T.isLeapMonth=qa,delete T.datetime}else T.mode="solar2lunar";if(b==="tarot"&&(T.spread=j),b==="guanyin"){const I=q&&q.draw;I?(I.seed!==void 0&&(T.seed=I.seed),I.except!==void 0&&(T.except=I.except),I.no!==void 0&&(T.no=I.no)):(T.seed=Date.now()+Math.random(),p&&p.kind==="guanyin"&&p.r&&p.r.slip&&(T.except=p.r.slip.no)),Pa.trim()&&(T.question=Pa.trim())}if(b==="hepan"&&(T.chart=jt,T.partner={datetime:`${G}T${ne}`,gender:_e,address:It.trim()||void 0,trueSolar:kt},mt&&(T.partner2={datetime:`${ha}T${bt}`,gender:De,address:Qt.trim()||void 0,trueSolar:kt})),Lt(b)){if(!Pa.trim()){de("请先填写「所问之事」——一句话即可，例如：今年是否适合换工作？"),x(!0),u(null);return}x(!1),T.question=Pa.trim(),b==="liuyao"&&(T.direction=fe)}if(b==="meihua"&&(T.mode=le,le==="number")){if(xe.trim()===""||Be.trim()===""){de("数字起卦需要填两个数（第一个数定上卦、第二个数定下卦）。"),u(null);return}if(T.upper=Number(xe),T.lower=Number(Be),!Number.isFinite(T.upper)||!Number.isFinite(T.lower)){de("两个数都要是数字，例如 17 和 29。"),u(null);return}wt!==""&&(T.changing=Number(wt))}b==="trend"&&!T.asOf&&ct.todayStamp&&(T.asOf=ct.todayStamp());const Bi=fs(`${cs}|${JSON.stringify(T)}`),zn=b==="guanyin"?null:gs(Bi);if(zn&&zn.result&&zn.result.kind===b){if(fa())return;Nn.cacheHits++,u(zn.result),v(!1),pe({engineMs:Jt,computeMs:0,cached:!0,totalMs:ga()-In,renderMs:null}),na(null),Fa(null),$a({}),za(null),de(""),dt("");return}const co=ga();Nn.computeHits++;const Nt=W.compute(T),mo=ga()-co;let Un=null;try{Un=_.shadowTrack?_.shadowTrack(Nt):null}catch{Un=null}let Gn=null;if(b==="bazi"&&!We){if(!W.buildChenggu){try{await Ha("chenggu")}catch{}if(fa())return}if(W.buildChenggu)try{Gn=W.buildChenggu({year:Number(Ze.date.slice(0,4)),month:Number(Ze.date.slice(5,7)),day:Number(Ze.date.slice(8,10)),hour:Number(Ze.time.slice(0,2)),minute:Number(Ze.time.slice(3,5)),lateZi:_a})}catch{Gn=null}}let Zn=null;if(b==="bazi"&&W.buildMarriage)try{Zn=W.buildMarriage(Nt)}catch{Zn=null}let Kn=null;if(b==="bazi"&&W.buildFacets)try{Kn=W.buildFacets(Nt)}catch{Kn=null}let Yn=null;if(b==="bazi")try{Yn=W.compute({system:"trend",datetime:Bn,gender:$t,toAge:100,trueSolar:kt,lateZi:_a,...ct.todayStamp?{asOf:T.asOf||ct.todayStamp()}:{},...T.dst!==void 0?{dst:T.dst}:{},...T.address?{address:T.address}:{},...typeof T.longitude=="number"?{longitude:T.longitude}:{},...T.geo?{geo:T.geo}:{}})}catch{Yn=null}let Xn=null;if(W.caliberCompare)try{Xn=W.caliberCompare(T)}catch{Xn=null}const uo=Lt(b)||b==="qimen"?{question:Lt(b)?Pa.trim():"",direction:fe}:void 0,Ke=W.interpret?W.interpret(Nt,uo):null;if(Ke&&Nt.cross&&W.crossSection&&(Ke.sections=[...Ke.sections||[],W.crossSection(Nt.cross)]),Ke&&b==="bazi"&&W.buildFullRead)try{let I=null;try{I=W.compute({system:"ziwei",datetime:Bn,gender:$t,trueSolar:kt})}catch{I=null}Ke.fullRead=W.buildFullRead(Nt,{zw:I,editions:"both"}),typeof window<"u"&&window.__MP_DBG&&console.info("[mp-fr]",JSON.stringify({pl:Ke.fullRead&&typeof Ke.fullRead.platesPlain,len:Ke.fullRead&&Ke.fullRead.platesPlain?Ke.fullRead.platesPlain.length:-1,ed:Ke.fullRead&&Ke.fullRead.editions,pc:Ke.fullRead&&Ke.fullRead.plateCount}))}catch{Ke.fullRead=null}if(Ke&&b==="ziwei"&&W.buildZiweiFullRead)try{Ke.fullRead=W.buildZiweiFullRead(Nt,{editions:"both"})}catch{Ke.fullRead=null}const fo=nn(b)==="cast"&&(b!=="meihua"||le==="time"),Ui={kind:b,r:Nt,it:Ke,at:Ze,timed:fo,trend:Yn,caliber:Xn,shadowDiff:Un,chenggu:Gn,marriage:Zn,life:Kn,gender:$t,address:Ht,trueSolar:kt,lateZi:_a};u(Ui),v(!1),b!=="guanyin"&&hs(Bi,{result:Ui,at:Date.now()});const Gi=I=>{typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>I>1?Gi(I-1):Zi()):setTimeout(Zi,0)},Zi=()=>{Fi===ot&&pe({engineMs:Jt,computeMs:mo,cached:Ii,totalMs:ga()-In,renderMs:null})};if(Gi(2),na(null),Fa(null),$a({}),za(null),de(""),dt(""),b!=="tarot"&&b!=="guanyin"&&b!=="mbti"&&b!=="constitution"){const I=!!(je&&We),At={kind:b,date:Ze.date,time:I?"":Ze.time,hourUnknown:I,gender:$t,address:Ht,trueSolar:kt,lateZi:_a,lines:b==="liuyao"?Di:"",question:Lt(b)?Pa.trim():"",direction:fe,spread:j,mhMode:le,upper:xe,lower:Be,changing:wt,...b==="qimen"?{qimenRule:xa,qLateZi:pn}:{},...b==="zeri"?{task:Ba,days:_t,shengXiao:Zt,zCand:Pt}:{},...b==="xiaoliuren"?{xlrMode:rt,num1:Xt,num2:ra,num3:xt}:{},...b==="trend"?{toAge:la}:{},...b==="fengshui"?{fsMode:it,fsPeriod:st,sitting:Wt,facing:ca}:{},...b==="name"?{nnMode:pt,surname:La,givenName:ma,limitN:n}:{},...b==="convert"?{convMode:Ce,lunarDate:sa,leapMonth:qa}:{},...b==="hepan"?{hpChart:jt,partnerDate:G,partnerTime:ne,partnerGender:_e,partnerAddress:It,thirdOn:mt,p2Date:ha,p2Time:bt,p2Gender:De,p2Address:Qt}:{},label:as(b,Nt),at:Date.now()};U(go=>{const Ki=[At,...go.filter(ho=>!ts(ho,At))].slice(0,20);return ii(Ki),Ki}),b!=="tarot"&&b!=="guanyin"&&b!=="mbti"&&b!=="constitution"&&(St.entry=At),Pi(!1)}}catch(Jt){if(fa())return;de(Jt&&Jt.message?Jt.message:String(Jt)),u(null)}},Pe=async a=>{const g=nn(a),$=++ot;if(de(""),a==="mbti"){f(""),Y(!0);try{await Ha(a)}catch(b){$===ot&&de(b&&b.message?b.message:String(b))}finally{$===ot&&Y(!1)}if($!==ot)return;o(a),qt.filter(b=>b!=null).length>=Rt?ze(a):u(null);return}if(a==="constitution"){f(""),Y(!0);try{if(await Ha(a),$===ot&&!pa){const b=W.compute({system:"constitution"});b&&b.paper&&En(b)}}catch(b){$===ot&&de(b&&b.message?b.message:String(b))}finally{$===ot&&Y(!1)}if($!==ot)return;o(a),Na.filter(b=>b!=null).length>=Dt?ze(a):u(null);return}if(o(a),a==="guanyin"){u(null);return}if(g==="none"){ze(a);return}const q=Ge[g]||(g==="cast"||g==="date"?An():{date:fi.date,time:fi.time});se(q.date),qe(q.time),ze(a,q)},et=a=>{zt.some(g=>g.k===a)&&O(g=>{const $=(g||[]).filter(b=>b&&b.tab&&b.tab!==a),q=[{tab:a,at:Date.now()}].concat($).slice(0,di);return Qa(pi,q),q})},tt=a=>{const g=a==="flat"?"flat":"group";te(g),Qa(li,g)},Fe=a=>{et(a),Pe(a)},Ee=()=>{const a=!yt;ua(a),Qa(ri,a)},Ot=a=>{Fe(a)},Pn=a=>{se(a),J!=="none"&&H(g=>Object.assign({},g,{[J]:{date:a,time:oe}}))},Ca=a=>{qe(a),J!=="none"&&H(g=>Object.assign({},g,{[J]:{date:ie,time:a}}))},vo=()=>{const a=An();se(a.date),qe(a.time),J!=="none"&&H(g=>Object.assign({},g,{[J]:null})),ze(s,a)},Ea=()=>{if(s==="mbti"){const a=qt.filter(g=>g!=null).length;if(a<Rt){f(`先答满 ${Rt} 题再看结果（现答 ${a} 题，还差 ${Rt-a} 题）。`);return}ze(s);return}if(s==="constitution"){const a=Na.filter(g=>g!=null).length;if(a<Dt){f(`先答满 ${Dt} 题再看结果（现答 ${a} 题，还差 ${Dt-a} 题）。`);return}ze(s);return}if(J==="cast"&&!Ge[J]){const a=An();se(a.date),qe(a.time),ze(s,a);return}ze(s)},zi=()=>{if(S)return;if(!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion:reduce)").matches)){Ea();return}ee(!0),window.setTimeout(()=>{ee(!1),(Q.current==="qian"||Q.current==="guanyin")&&Ea()},1050)},Ts=()=>{const a={date:"1990-05-12",time:"14:30"};o("bazi"),Ie("male"),B("河北石家庄"),H(g=>Object.assign({},g,{birth:a})),se(a.date),qe(a.time),ze("bazi",a,null,{gender:"male",address:"河北石家庄"})},Si=a=>{ke(a),ze(s,{date:ie,time:oe},a)},Ls=()=>!!(window.matchMedia&&window.matchMedia("(max-width: 640px)").matches),On=()=>vt===null?Ls():vt,$n=(a,g,$)=>{if(!g)return;const q=le=>{a.textContent=le?"已复制":"复制失败",setTimeout(()=>{a.textContent=$},1400)},b=()=>{try{const le=document.createElement("textarea");le.value=g,le.setAttribute("readonly",""),le.style.position="fixed",le.style.opacity="0",document.body.appendChild(le),le.select();const je=!!(document.execCommand&&document.execCommand("copy"));return document.body.removeChild(le),je}catch{return!1}};try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(g).then(()=>q(!0),()=>q(b()));return}}catch{}q(b())},Cs=a=>$n(a,a.getAttribute("data-shadow-copy")||"","复制 ID"),Es=a=>$n(a,a.getAttribute("data-handle-copy")||"","复制句柄"),_s=a=>{const g=a.closest(".mp-trace-layer")||document.getElementById("mp-trace-layer"),$=g&&g.querySelector("[data-trace-md]");$n(a,$?$.value:"","复制 Markdown")},Ps=()=>{try{return String(location.href).split("#")[0]}catch{return""}},Os=()=>{if(!p||!p.r)return null;try{return W.askPackages?W.askPackages(p.r,{question:nt(),interpret:p.it,base:Ps()}):null}catch{return null}},ji=[["full","复制提问","完整提问：盘面摘要 + 阅读层次 + 回答骨架，粘进任何对话窗都能用"],["brief","复制精简","一句话版：体系 + 盘号 + 你的问题，够助手认出是哪张盘"],["structured","复制参数","结构化参数（JSON）：助手可直接照 args 调 compute，不必解析自然语言"],["link","复制深链","深链：把这张盘的参数编进链接，打开即还原同一张盘（换台机器、发给朋友都行）"]],Hs=(a,g)=>{const $=Os();if(!$){ut("还没有可以复制的盘：先排一张。");return}const q=a==="link"?$.link:$[a];if(!q){ut(a==="link"?"这张盘没拿到盘号（随机抽牌只复现参数、不复现牌面），深链做不出来；用「复制提问」那一档。":"这一档暂时是空的，换一档试试。");return}$n(g,q,ji.find(b=>b[0]===a)[1]),a==="link"&&ut("深链已复制：打开就还原这张盘，也可以直接发给别人。链接里是编码不是加密，别公开贴。")},Rs=()=>{const a=document.getElementById("mp-trace-layer");if(!a)return;a.classList.add("open"),a.setAttribute("aria-hidden","false");const g=a.querySelector("[data-trace-close]");g&&g.focus&&g.focus()},qi=()=>{const a=document.getElementById("mp-trace-layer");if(!a)return;a.classList.remove("open"),a.setAttribute("aria-hidden","true");const g=document.querySelector("[data-trace-open]");g&&g.focus&&g.focus()},Ds=a=>{if(a.target&&a.target.closest?a.target.closest("[data-lq-again]"):null){Ea();return}const $=a.target&&a.target.closest?a.target.closest("[data-shadow-copy]"):null;if($){Cs($);return}const q=a.target&&a.target.closest?a.target.closest("[data-handle-copy]"):null;if(q){Es(q);return}if(a.target&&a.target.closest?a.target.closest("[data-trace-open]"):null){Rs();return}const le=a.target&&a.target.closest?a.target.closest("[data-trace-copy]"):null;if(le){_s(le);return}if(a.target&&a.target.closest?a.target.closest("[data-mp-askcopy]"):null){Bs();return}if(a.target&&a.target.closest?a.target.closest("[data-trace-close]"):null){qi();return}const Ze=a.target&&a.target.closest?a.target.closest(".mp-it-head"):null;if(!Ze)return;const $t=Ze.closest(".mp-it");if(!$t)return;const Ht=!$t.classList.contains("folded");$t.classList.toggle("folded",Ht),Ze.setAttribute("aria-expanded",Ht?"false":"true");const kt=Ze.querySelector(".mp-it-hint");kt&&(kt.textContent=Ht?"点击展开":"点击收起"),Mt(Ht)},Mi=(a,g)=>{if(!p||!(Lt(s)||s==="qimen"))return;const $={question:Lt(s)?(g===void 0?we:g).trim():"",direction:a===void 0?fe:a},q=W.interpret?W.interpret(p.r,$):null;let b=p.r;if((s==="liuyao"||s==="qimen")&&b&&b.trace&&W.buildTrace)try{const le=s==="liuyao"?W.buildTrace(b,{direction:$.direction,gender:b.useGod&&b.useGod.gender||"male",refresh:!0}):W.buildTrace(b,{direction:$.direction});le&&(b=Object.assign({},b,{trace:le}))}catch{}u(Object.assign({},p,{r:b,it:q}))},Fs=a=>{if(!a||!a.timed||!a.at)return"";const g=/^\d{4}-\d{2}-\d{2}$/.test(String(a.at.date))?a.at.date:"",$=/^\d{2}:\d{2}(:\d{2})?$/.test(String(a.at.time))?String(a.at.time).slice(0,5):"";return!g||!$?"":`<div class="mp-cast">起卦时刻：<b>${g} ${$}</b>　（来自你的本机时间，点「此刻」可重新取当下）</div>`},Is=()=>{try{const a=p&&p.r?W.renderText?W.renderText(p.r):p.r.summary||"":"";if(!a)return;const g=()=>{try{const q=document.createElement("textarea");q.value=a,q.setAttribute("readonly",""),q.style.cssText="position:fixed;left:-9999px;top:0",document.body.appendChild(q),q.select();const b=!!(document.execCommand&&document.execCommand("copy"));return q.remove(),b}catch{return!1}},$=q=>dt(q?"已复制":"复制失败");if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(a).then(()=>$(!0),()=>$(g()));return}$(g())}catch{dt("复制失败")}},Bs=()=>{if(!p||!p.r||!window.Engine||!window.Engine.buildEventPrompt)return;const a=ct&&ct.kindOfDirection?ct.kindOfDirection(fe):"other";let g;try{g=window.Engine.buildEventPrompt(p.r,{question:(we||"").trim(),kind:a,gender:Oe,timeKnown:!0})}catch{g=null}g&&g.text&&navigator.clipboard.writeText(g.text).then(()=>dt("已复制问事提示"),()=>dt("复制失败"))},Ni=()=>{if(!(!p||!p.r)){if(!Ct.trim()){f("先写一句要问的，再点追问");return}try{na(W.followup?W.followup(p.r,Ct.trim()):null)}catch(a){na({question:Ct.trim(),ok:!1,answer:"追问失败："+(a&&a.message?a.message:a),evidence:[],confidence:"弱"})}}},Ai=()=>{if(!(!p||!p.r))try{const a=W.askPrompt?W.askPrompt(p.r,{question:nt(),interpret:p.it}):null,g=a&&a.text?a.text:String(p.r.summary||"");if(yi(g)){ut("已发到对话窗，往下看回复。");return}const $="（"+gi()+"）";navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(g).then(()=>ut("对话输入框还没就绪"+$+"，已复制提问；粘进对话窗回车即可。"),()=>ut("对话输入框还没就绪"+$+"，复制也没成功；先点「复制文字结果」再贴。")):ut("对话输入框还没就绪"+$+"；先点「复制文字结果」再贴进对话窗。")}catch(a){ut("发到对话窗失败："+(a&&a.message?a.message:a))}},Us=()=>{const a=[],g=window.__MP_VER||"未知";a.push("# 命理插件反馈"),a.push(""),a.push("## 我遇到的情况"),a.push(""),a.push("（在这里写一句就好：哪里不对 / 读不懂哪一段 / 算得和别人不一样 / 想加什么。下面这些是自动带的复现信息，不用改。）"),a.push(""),a.push("## 复现信息"),a.push(""),a.push("- 插件版本：v"+g);{const je=Number(window.__MP_UNRELEASED)||0;je&&a.push("- 未发版改动："+je+" 项（版本号未变，说明这份产物比 v"+g+" 新）")}const $=zt.find(je=>je.k===s)?.label||s;if(a.push("- 体系："+$+($===s?"":"（"+s+"）")),we&&a.push("- 所问之事："+we),fe&&fe!=="general"){const je=(Array.isArray(W.DIRECTIONS)?W.DIRECTIONS:[]).find(We=>We.key===fe);a.push("- 询问方向："+(je?je.label:fe))}a.push(""),a.push("### 输入"),a.push(""),a.push("```");const q=nn(s);s!=="tarot"&&s!=="mbti"&&s!=="constitution"&&!(s==="meihua"&&E==="number")&&(a.push(`日期：${ie}`),q!=="date"&&a.push(`时刻：${Ae?"（未知，按三柱排）":oe}`),q==="birth"&&(a.push(`性别：${Oe==="male"?"男":"女"}`),P&&a.push(`出生地：${P}`),a.push(`真太阳时：${ea?"开":"关"}　晚子时换日：${Ut?"开":"关"}`)),s==="qimen"&&a.push(`奇门取局：${xa}`),ta&&a.push("交叉验证：开"));const le={合盘:()=>{a.push(`对方：${G} ${ne} ${_e==="male"?"男":"女"}${It?" "+It:""}（${jt} 盘）`),mt&&a.push(`第三方：${ha} ${bt} ${De==="male"?"男":"女"}${Qt?" "+Qt:""}`)},择日:()=>{a.push(`事项：${Ba}　起算：${ie}　天数：${_t}${Zt?"　属相："+Zt:""}${Pt?"　候选日："+Pt:""}`)},起名:()=>{a.push(`姓：${La||"（未填）"}　名：${ma||"（未填）"}　模式：${pt}${pt==="generate"?"　候选数："+(n||"默认"):""}`)},公农历:()=>{a.push(`模式：${Ce}${sa?"　农历输入："+sa:""}${qa?"（闰月）":""}`)},小六壬:()=>{a.push(`模式：${rt}${rt==="number"?`　报数：${Xt}/${ra}/${xt}`:""}`)},风水:()=>{a.push(`动作：${it}${it==="natal"?"":`　坐：${Wt}　向：${ca}`}${it==="xuankong"?`　运：${st}`:""}`)}};if(le[$]&&le[$](),a.push("```"),a.push(""),ue&&(a.push("### 报错原文"),a.push(""),a.push("```"),a.push(String(ue)),a.push("```"),a.push("")),p&&p.r){a.push("### 结果摘要（引擎原文，前 40 行）"),a.push(""),a.push("```");const je=String(p.r.summary||(W.renderText?W.renderText(p.r):"")||"");a.push(je.split(`
`).slice(0,40).join(`
`)),a.push("```"),p.r.handle&&(a.push(""),a.push("盘号（可据此复现同一张盘）：`"+p.r.handle+"`"))}else a.push("### 结果摘要"),a.push(""),a.push("（这次没有生成盘面——如果是在排盘过程中出错，上面的「报错原文」就是关键。）");return a.push(""),a.push("## 联系渠道"),a.push(""),a.push("- GitHub issue：https://github.com/xuanfu-web/dsh-metaphysics/issues"),a.push("- 邮件：1129440028@qq.com"),a.push("- 腾讯频道：https://pd.qq.com/s/Nb18ikqqfl"),a.push("  （排盘求助 / 命例交流 / 功能与bug / 术语与依据，贴图贴盘都比邮件方便）"),a.push("- 微信群：dsh-metaphysics"),a.join(`
`)},Ti=()=>{const a=Us();try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(a).then(()=>{w("已复制"),L("粘到 issue / 邮件 / 群里即可")}).catch(()=>{w("复制失败"),L("可改用「存 .md」或手动选中")});else{const g=document.createElement("textarea");g.value=a,g.style.cssText="position:fixed;left:-9999px;top:0",document.body.appendChild(g),g.select();const $=document.execCommand&&document.execCommand("copy");g.remove(),w($?"已复制":"复制失败"),L($?"粘到 issue / 邮件 / 群里即可":"可改用「存 .md」或手动选中")}}catch{w("复制失败"),L("可改用「存 .md」")}setTimeout(()=>{w(""),L("")},4e3)},Gs=()=>{try{Ti()}catch{}const a=encodeURIComponent("[反馈] "+(zt.find(g=>g.k===s)?.label||s)+(ue?"：报错":"：使用问题"));try{window.open("https://github.com/xuanfu-web/dsh-metaphysics/issues/new?title="+a,"_blank","noopener")}catch{L("浏览器拦了弹窗，请手动打开 GitHub issues")}},Zs=()=>{if(!(!p||!p.r))try{const a=W.renderText?W.renderText(p.r):p.r.summary||"",g=new Blob([a],{type:"text/markdown;charset=utf-8"}),$=document.createElement("a");$.href=URL.createObjectURL(g),$.download=`烛微命盘报告-${p.r.system}.md`,document.body.appendChild($),$.click(),$.remove(),setTimeout(()=>URL.revokeObjectURL($.href),2e3)}catch(a){console.error("[metaphysics] 导出失败",a)}},Ks=async()=>{if(!p||!p.r){f("还没有可导出的结果，先排一次盘");return}if(!_||typeof _.summaryCardPNG!="function"){f("当前宿主缺少盘面图组件，可以改用「存 PDF」");return}f("正在生成盘面图…");let a="";try{a=_.summaryCardPNG(p.r,p.it,{time:p.timed?datetime:""})}catch{a=""}if(!a){const q=_.summaryCardPNG.lastError?"："+_.summaryCardPNG.lastError:"";f("盘面图生成失败"+q+"；可以先点「存 PDF」");return}const g=`烛微命盘盘面-${p.r.system}.png`;let $;try{$=typeof _.saveDataURL=="function"?await _.saveDataURL(a,g):{ok:!1,how:"",reason:"当前版本缺少保存组件"}}catch(q){$={ok:!1,how:"",reason:q&&q.message||String(q)}}if($.ok){$.how==="desktop"||$.how==="picker"?f(`已保存：${$.path?$.path:g}`):f(`已交给下载：${g}；没看到文件就再点一次，或用「存 PDF」`);return}if($.how==="window"){f("宿主没有下载通道，已在新窗口打开图片，右键「图片另存为」即可");return}if($.how==="cancel"){f("已取消保存");return}f("盘面图保存失败："+($.reason||"未知原因")+"；可以改用「存 PDF」")},Ys=async()=>{if(!p||!p.r)return;const a=p.at||{},g=Object.assign({},p,{date:a.date||p.date||"",time:a.time||p.time||"",gender:p.gender||Oe}),$=b=>{try{b.open(g)}catch(le){f("PDF 预览打开失败："+(le&&le.message?le.message:String(le)))}};if(await(async()=>{const b=g.it;if(b&&(!b.overview&&b.fullRead&&b.fullRead.overview&&(b.overview=b.fullRead.overview),!b.overview))try{!window.__MP_OVERVIEW&&typeof at=="function"&&typeof at.async=="function"&&(an=an||at.async("./client.overview.js").catch(We=>{throw an=null,We}),await an);const le=window.__MP_OVERVIEW;if(!le||typeof le.buildOverview!="function"||!g.r)return;let je=null;if(g.r.system==="bazi"&&window.Engine&&typeof window.Engine.compute=="function")try{je=window.Engine.compute({system:"ziwei",datetime:[g.date,g.time].filter(Boolean).join("T"),gender:g.gender,trueSolar:g.trueSolar!==!1})}catch{je=null}b.overview=le.buildOverview({bazi:g.r,ziwei:je})}catch{}})(),window.__MP_REPORT&&typeof window.__MP_REPORT.open=="function"){$(window.__MP_REPORT);return}if(typeof at!="function"||typeof at.async!="function"){f("当前宿主不支持 PDF 预览；先点「存 .md」或「存盘面图」，或到网页版导出。");return}en||(en=at.async("./client.report.js").then(()=>{if(!window.__MP_REPORT||typeof window.__MP_REPORT.open!="function")throw new Error("报告模块未注册");return window.__MP_REPORT}).catch(b=>{throw en=null,b})),!tn&&typeof at.async=="function"&&(tn=at.async("./client.prose.js").catch(b=>{tn=null,console.warn("[metaphysics] 长文层没取到",b)}),await tn),en.then($,b=>{f("PDF 预览加载失败："+(b&&b.message?b.message:String(b))+"；可先存 .md。")})},Li={fontSize:12,padding:"5px 12px"},Xs=()=>{!p||!p.r||!p.r.past||Fa(W.verifyFit?W.verifyFit(p.r.past.rows,wa):null)},Vs=()=>{if(!(!p||p.kind!=="bazi"))try{const a=p.at||{date:ie,time:oe},[g,$,q]=String(a.date).split("-").map(Number),[,b]=String(a.time).split(":").map(Number),le=ka.filter(je=>Number(je.year)).map(je=>({year:Number(je.year),kind:je.kind}));za(W.rectifyBirth?W.rectifyBirth({base:{year:g,month:$,day:q,minute:Number.isFinite(b)?b:0},gender:p.gender||Oe,events:le,lateZi:typeof p.lateZi=="boolean"?p.lateZi:Ut,trueSolar:typeof p.trueSolar=="boolean"?p.trueSolar:ea,address:String(p.address||"").trim()||void 0}):{error:"当前客户端未加载生时校正模块"})}catch(a){za({error:a&&a.message?a.message:String(a)})}},$e=(a,g)=>d("label",{className:"mp-field"},d("span",{className:"mp-lbl"},a),g),Ci=a=>{o(a.kind),a.date&&se(a.date),a.time&&qe(a.time),Ye(!!a.hourUnknown),a.gender&&Ie(a.gender),B(a.address||""),typeof a.trueSolar=="boolean"&&Bt(a.trueSolar),typeof a.lateZi=="boolean"&&Gt(a.lateZi),m(a.lines||""),F(a.question||""),Ve(a.direction||"general"),ye(a.spread||{1:"one",3:"three",5:"five"}[a.count]||"three"),ke(a.mhMode||"time"),Qe(a.upper||""),Ue(a.lower||""),lt(a.changing||""),a.kind==="qimen"&&(typeof a.qimenRule=="string"&&rn(a.qimenRule),typeof a.qLateZi=="string"&&ln(a.qLateZi)),a.kind==="zeri"&&(typeof a.task=="string"&&Sa(a.task),a.days!=null&&ja(String(a.days)),typeof a.shengXiao=="string"&&mn(a.shengXiao),typeof a.zCand=="string"&&un(a.zCand)),a.kind==="xiaoliuren"&&(oa(a.xlrMode==="number"?"number":"time"),a.num1!=null&&Ma(String(a.num1)),a.num2!=null&&gn(String(a.num2)),a.num3!=null&&Vt(String(a.num3))),a.kind==="trend"&&a.toAge!=null&&Ua(String(a.toAge)),a.kind==="fengshui"&&(typeof a.fsMode=="string"&&Aa(a.fsMode),a.fsPeriod!=null&&da(String(a.fsPeriod)),typeof a.sitting=="string"&&Ta(a.sitting),typeof a.facing=="string"&&yn(a.facing)),a.kind==="name"&&(typeof a.nnMode=="string"&&Ga(a.nnMode),typeof a.surname=="string"&&wn(a.surname),typeof a.givenName=="string"&&e(a.givenName),a.limitN!=null&&i(String(a.limitN))),a.kind==="convert"&&(typeof a.convMode=="string"&&Kt(a.convMode),typeof a.lunarDate=="string"&&Yt(a.lunarDate),typeof a.leapMonth=="boolean"&&fn(a.leapMonth)),a.kind==="hepan"&&(a.hpChart&&Ra(a.hpChart),typeof a.partnerDate=="string"&&Z(a.partnerDate),typeof a.partnerTime=="string"&&Le(a.partnerTime),typeof a.partnerGender=="string"&&Xe(a.partnerGender),typeof a.partnerAddress=="string"&&t(a.partnerAddress),typeof a.thirdOn=="boolean"&&Da(a.thirdOn),typeof a.p2Date=="string"&&sn(a.p2Date),typeof a.p2Time=="string"&&Je(a.p2Time),typeof a.p2Gender=="string"&&on(a.p2Gender),typeof a.p2Address=="string"&&ba(a.p2Address)),x(!1),Te(a)},Ws=()=>{U([]),ii([])},[ht,kn]=N(()=>{try{return _.casesLoad()}catch{return[]}}),[Js,Ei]=N(!1),[Hn,_i]=N("all"),[Rn,Pi]=N(!1),Qs=()=>{try{kn(_.casesLoad())}catch{}_i("all"),Ei(!0)},Dn=()=>Ei(!1),eo=a=>a==="all"?ht.length:ht.filter(g=>g.status===a).length,Fn=Hn==="all"?ht:ht.filter(a=>a.status===Hn),to=()=>{if(!St.entry){f("这张盘没有可存的参数，重排一次再存。");return}try{const a=_.casesAdd(St.entry);a&&a.ok?(kn(a.list),Pi(!0)):f("卦例没能存进本机（存储被禁用或已满），排盘不受影响。")}catch{f("卦例没能存进本机（存储被禁用或已满），排盘不受影响。")}},Oi=a=>{const g=a?_.casesExportMasked(ht):_.casesExport(ht);if(!g){f("还没有可导出的卦例");return}try{const $=new Blob([g],{type:"application/x-ndjson;charset=utf-8"}),q=URL.createObjectURL($),b=document.createElement("a");b.href=q,b.download=a?`metaphysics-cases-masked-${new Date().toISOString().slice(0,10)}.jsonl`:`metaphysics-cases-${new Date().toISOString().slice(0,10)}.jsonl`,document.body.appendChild(b),b.click(),b.remove(),setTimeout(()=>{try{URL.revokeObjectURL(q)}catch{}},1e3),f(a?`已导出 ${ht.length} 条卦例（脱敏：去年份、时刻整点化、去出生地）`:`已导出 ${ht.length} 条卦例（JSONL）`)}catch($){f("导出失败："+($&&$.message?$.message:"当前环境不支持下载"))}},ao=a=>{const g=a.entry||{},$=new Date(a.at),q=b=>String(b).padStart(2,"0");return d("div",{key:a.id,className:"mp-case"},d("button",{className:"mp-case-main",onClick:()=>{Ci(Object.assign({},g)),Dn()},title:[g.date,g.hourUnknown?"时辰未知":g.time,g.address].filter(Boolean).join(" ")||"点一下回填这组参数并重排"},d("b",null,_.profKindLabel(g.kind)),d("span",null,g.label||a.question||"—"),d("i",null,`${q($.getMonth()+1)}-${q($.getDate())} ${q($.getHours())}:${q($.getMinutes())}`)),d("select",{className:"mp-case-sel",value:a.status,title:"标应验状态",onChange:b=>kn(_.casesSetStatus(a.id,b.target.value))},_.CASE_STATUS.map(b=>d("option",{key:b,value:b},_.caseStatusLabel(b)))),d("button",{className:"mp-case-del",title:"删除这条",onClick:()=>kn(_.casesRemove(a.id))},"删"))},no=["bazi","ziwei","trend"],Hi=a=>{o(a.kind),se(a.date),a.time&&qe(a.time),Ye(!!a.hourUnknown),a.gender&&Ie(a.gender),B(a.address||""),Bt(a.trueSolar!==!1),Gt(a.lateZi!==!1)},io=a=>{const g=_.profEvent(a.target);if(!g)return;const $=b=>Se.find(le=>le.id===b),q=a.currentTarget.querySelector(".mp-prof-name");if(be(""),g.action==="use"){const b=$(g.id);if(!b)return;if(!_.profUsable(b)){f("这张档案没有出生时刻，先补上时刻再存一次。");return}Ft="",Me(_.profilesTouch(b.id)),Hi(b),ze(b.kind,{date:b.date,time:b.hourUnknown?"12:00":b.time},void 0,{gender:b.gender||void 0,address:b.address||"",hourUnknown:!!b.hourUnknown,trueSolar:b.trueSolar!==!1,lateZi:b.lateZi!==!1});return}if(g.action==="edit"){const b=$(g.id);if(!b)return;Hi(b),Ft=b.label,A(b.id);return}if(g.action==="cancel"){Ft="",A(null);return}if(g.action==="pin"){Me(_.profilesPin(g.id));return}if(g.action==="del"){if(C!==g.id){be(g.id);return}Me(_.profilesRemove(g.id)),z===g.id&&(Ft="",A(null)),f("已从本机删除这张档案卡（不影响已经排出来的盘）。");return}if(g.action==="put"){const b=z,le=_.profFromForm({kind:s,date:ie,time:oe,hourUnknown:Ae,gender:Oe,address:P,trueSolar:ea,lateZi:Ut},q?q.value:Ft,z||void 0);if(!le){f("先填好出生日期（和时刻），再存档案。");return}const je=_.profilesPut(le);if(!je.ok){f("档案没能存进本机（存储被禁用或已满），排盘不受影响。");return}Me(je.list),Ft="",A(null),q&&(q.value=""),f(`${b?"已更新档案":"已存入我的命盘"}「${je.item.label}」。`)}},so=a=>{const g=a.target&&a.target.closest?a.target.closest(".mp-prof-name"):null;g&&(Ft=g.value)},oo=a=>{const g=W.formOf?W.formOf(a):null;if(!g){ze("ziwei");return}const $=zt.some(We=>We.k===g.tab)?g.tab:"ziwei",q={date:g.date||ie,time:g.time||oe},b=g.lines===void 0?void 0:Array.isArray(g.lines)?g.lines.join(" "):String(g.lines);g.date&&se(g.date),g.time&&qe(g.time),g.gender&&Ie(g.gender),typeof g.address=="string"&&B(g.address),typeof g.trueSolar=="boolean"&&Bt(g.trueSolar),typeof g.lateZi=="boolean"&&Gt(g.lateZi),b!==void 0&&m(b),g.question&&F(g.question),o($);let le=null;if($==="guanyin"&&g.rest){le={};for(const We of["no","seed","except"])g.rest[We]!==void 0&&(le[We]=g.rest[We],delete g.rest[We]);Object.keys(le).length||(le=null)}const je=W.restNote?W.restNote(g):"";ut(`已按深链还原：${a.label}${g.question?`｜${g.question}`:""}${je?`　${je}`:""}`),ze($,q,void 0,{gender:g.gender,address:g.address,trueSolar:g.trueSolar,lateZi:g.lateZi,lines:b,question:g.question,draw:le})};Tt(()=>{let a=!1;const g=ot;return(async()=>{let $=null;try{await Ha(s);const q=typeof location<"u"?String(location.href):"";q&&q.indexOf("mp=")>=0&&window.Engine&&window.Engine.parseAskLink&&($=window.Engine.parseAskLink(q))}catch{$=null}if(!(a||ot!==g)){if($&&$.ok)try{oo($);return}catch{}ze("ziwei")}})(),()=>{a=!0}},[]),Tt(()=>{if(!He)return;const a=He.kind;Te(null),ze(a)},[He]),Tt(()=>{const a=g=>{if(g.key!=="Escape")return;const $=document.getElementById("mp-trace-layer");$&&$.classList.contains("open")&&qi()};return document.addEventListener("keydown",a),()=>document.removeEventListener("keydown",a)},[]);const Ri=(D||[]).filter(a=>a&&zt.some(g=>g.k===a.tab)).slice(0,di),ro=a=>(zt.find(g=>g.k===a)||{}).label||a,po=({k:a,label:g,tip:$,wide:q})=>d("button",{key:a,type:"button",title:$,className:"mp-tool"+(q?" wide":"")+(s===a?" on":""),"data-tab":a,onClick:()=>Fe(a)},d("b",null,g),d("span",null,$)),lo=[d("div",{key:"profiles",className:"mp-profwrap",onClick:io,onInput:so,dangerouslySetInnerHTML:{__html:_.profilesHTML(Se,{editingId:z,armedDel:C,bar:no.indexOf(s)>=0?_.profilesBarHTML({editingId:z,name:Ft}):""})}}),d("section",{key:"start",className:"mp-start","aria-label":"选择要算的事"},d("div",{className:"mp-start-top"},d("div",{className:"mp-recent",hidden:Ri.length===0},d("span",{className:"mp-recent-lbl"},"最近用过"),d("span",{className:"mp-recent-list"},Ri.map(a=>d("button",{key:a.tab,type:"button",className:"mp-rc",onClick:()=>Fe(a.tab)},ro(a.tab),d("i",null,bs(a.at)))))),d("div",{className:"mp-viewsw",role:"group","aria-label":"首屏视图"},d("button",{type:"button",className:X==="group"?"on":"","aria-pressed":X==="group"?"true":"false",onClick:()=>tt("group")},"分组"),d("button",{type:"button",className:X==="flat"?"on":"","aria-pressed":X==="flat"?"true":"false",onClick:()=>tt("flat")},"平铺"))),X==="group"?d("div",{className:"mp-groups"},ds.map(a=>{const g=!!ae[a.title],$=Math.max(0,a.items.length-4);return d("section",{key:a.title,className:"mp-tgroup"+(g?" open":"")},d("div",{className:"mp-tgroup-head"},d("h2",null,a.title),d("p",null,a.hint)),d("div",{className:"mp-ttools"},a.items.map(po),$>0?d("button",{key:"more",type:"button",className:"mp-tmore","aria-expanded":g?"true":"false",onClick:()=>y(q=>Object.assign({},q,{[a.title]:!g}))},g?"收起":`还有 ${$} 个`):null))})):null),d("div",{key:"tabs",className:"mp-tabs"+(X==="flat"?"":" hide"),role:"tablist","aria-label":"命理体系"},zt.map(a=>d("button",{key:a.k,role:"tab","aria-selected":s===a.k?"true":"false",tabIndex:s===a.k?0:-1,className:"mp-tab"+(s===a.k?" on":""),onClick:()=>Fe(a.k)},a.label))),d("div",{key:"head",className:"mp-panel"},$s({tab:s,open:yt,onToggle:Ee,onCast:Ot,onAsk:Ai,hasResult:!!p}),d(ks),d("div",{className:"mp-row"},ge?$e(ce?"出生日期（公历）":J==="date"?"日期（公历）":"起卦日期（公历）",d(jn,{value:ie,onChange:Pn,onInvalid:()=>f("日期请按「年-月-日」填写，例如 1990-05-12。")})):null,he?$e(ce?"出生时刻":"起卦时刻",d("input",{className:"mp-input",type:"time",value:oe,disabled:Ae&&(s==="bazi"||s==="trend"),onChange:a=>Ca(a.target.value)})):null,s==="bazi"||s==="trend"?d("label",{className:"mp-chk",title:"不知道出生时辰时勾这里：不排时柱，起运按日估算，结果首行会写明"},d("input",{type:"checkbox",checked:Ae,onChange:a=>Ye(a.target.checked)})," 时辰未知"):null,ce?$e("性别",d("select",{className:"mp-input",value:Oe,onChange:a=>Ie(a.target.value)},d("option",{value:"female"},"女"),d("option",{value:"male"},"男"))):null,ce?$e("出生地（省/市即可）",d("input",{className:"mp-input",placeholder:"如 河北石家庄 / 成都",value:P,onChange:a=>B(a.target.value)})):null,s==="bazi"||s==="ziwei"?d("label",{className:"mp-field mp-checks"},d("input",{type:"checkbox",checked:ta,onChange:a=>ya(a.target.checked)}),d("span",{className:"mp-lbl"},"八字 × 紫微 交叉验证")):null,s==="hepan"?$e("对方出生日期",d(jn,{value:G,onChange:Z,onInvalid:()=>f("对方出生日期请按「年-月-日」填写，例如 1992-08-15。")})):null,s==="hepan"?$e("对方出生时刻",d("input",{className:"mp-input",type:"time",value:ne,onChange:a=>Le(a.target.value)})):null,s==="hepan"?$e("对方性别",d("select",{className:"mp-input",value:_e,onChange:a=>Xe(a.target.value)},d("option",{value:"female"},"女"),d("option",{value:"male"},"男"))):null,s==="hepan"?$e("合盘方式",d("div",{className:"mp-seg"},d("button",{className:jt==="bazi"?"on":"",onClick:()=>Ra("bazi")},"八字"),d("button",{className:jt==="ziwei"?"on":"",onClick:()=>Ra("ziwei")},"紫微"))):null,s==="hepan"?$e("对方出生地（可空）",d("input",{className:"mp-input",placeholder:"如 四川成都",value:It,onChange:a=>t(a.target.value)})):null,s==="hepan"?d("label",{className:"mp-field mp-checks"},d("input",{type:"checkbox",checked:mt,onChange:a=>Da(a.target.checked)}),d("span",{className:"mp-lbl"},"三方合盘（加入第三人）")):null,s==="hepan"&&mt?$e("第三方出生日期",d(jn,{value:ha,onChange:sn,onInvalid:()=>f("第三方出生日期请按「年-月-日」填写，例如 1990-01-01。")})):null,s==="hepan"&&mt?$e("第三方出生时刻",d("input",{className:"mp-input",type:"time",value:bt,onChange:a=>Je(a.target.value)})):null,s==="hepan"&&mt?$e("第三方性别",d("select",{className:"mp-input",value:De,onChange:a=>on(a.target.value)},d("option",{value:"female"},"女"),d("option",{value:"male"},"男"))):null,s==="hepan"&&mt?$e("第三方出生地（可空）",d("input",{className:"mp-input",placeholder:"如 广东广州",value:Qt,onChange:a=>ba(a.target.value)})):null,s==="qimen"?d("fieldset",{key:"qmr",className:"mp-qmrule"},d("legend",{className:"mp-lbl"},"换局规则"),d("div",{className:"mp-qmopts",role:"radiogroup","aria-label":"奇门换局规则"},[["chaibu","拆补"],["chaoshen","超神接气"],["zhirun","置闰"]].map(([a,g])=>d("label",{key:a,className:"mp-qmopt"},d("input",{type:"radio",name:"qimen_rule",value:a,checked:xa===a,onChange:()=>rn(a)}),d("span",null,g)))),d("div",{className:"mp-field"},d("span",{className:"mp-lbl"},"晚子时"),d("select",{className:"mp-input",value:pn,onChange:a=>ln(a.target.value)},d("option",{value:"same-day"},"23:00 后归当日"),d("option",{value:"next-day"},"23:00 后归次日"))),d("details",{className:"mp-qmhelp"},d("summary",null,"三种规则有什么区别？"),d("p",null,"决定符头与节气如何对齐、是否插入闰局；同一个时刻在不同规则下可能得到不同局数。默认「拆补」与工具层一致。"))):null,Lt(s)||s==="qimen"?$e(s==="qimen"?"询问方向（定用神）":"询问方向",d("select",{className:"mp-input mp-askonly",value:fe,onChange:a=>{Ve(a.target.value),Mi(a.target.value)}},(W.DIRECTIONS||[]).map(a=>d("option",{key:a.key,value:a.key},a.label)))):null,s==="tarot"?$e("牌阵",d("select",{className:"mp-input",value:j,onChange:a=>ye(a.target.value)},d("option",{value:"one"},"1 张 · 单张指引"),d("option",{value:"three"},"3 张 · 过去现在未来"),d("option",{value:"five"},"5 张 · 五张局势"),d("option",{value:"celtic"},"10 张 · 凯尔特十字"),d("option",{value:"either"},"5 张 · 二选一"),d("option",{value:"relation"},"7 张 · 关系阵"),d("option",{value:"timeflow"},"3 张 · 时间流"))):null,s==="liuyao"?$e("六爻（可空）",d("input",{className:"mp-input",placeholder:"空则随机，如 9 7 8 8 7 6",value:c,onChange:a=>m(a.target.value)})):null,s==="meihua"?$e("起卦方式",d("div",{className:"mp-seg"},d("button",{className:E==="time"?"on":"",onClick:()=>Si("time")},"时间"),d("button",{className:E==="number"?"on":"",onClick:()=>Si("number")},"数字"))):null,s==="meihua"&&E==="number"?$e("第一个数",d("input",{className:"mp-input",value:xe,placeholder:"如 17",onChange:a=>Qe(a.target.value)})):null,s==="meihua"&&E==="number"?$e("第二个数",d("input",{className:"mp-input",value:Be,placeholder:"如 29",onChange:a=>Ue(a.target.value)})):null,s==="meihua"&&E==="number"?$e("动爻（可空）",d("input",{className:"mp-input",value:wt,placeholder:"1-6",onChange:a=>lt(a.target.value)})):null,s==="zeri"?$e("所办事项",d("select",{className:"mp-input",value:Ba,onChange:a=>Sa(a.target.value)},[["常用",["嫁娶","搬家入宅","出行","开业","签订合同","祭祀"]],["婚嫁",["嫁娶","订婚","领证","提亲","收送聘金","满月酒"]],["生活",["搬家","入宅","旅行","访亲友","入学","求医","祭祀"]],["建造",["动土","装修","装修建造","安葬","试车买车"]],["工商",["开业","交易","投资","签订合同","签约","纳财","赴任"]]].map(([a,g])=>d("optgroup",{key:a,label:a},g.map($=>d("option",{key:`${a}-${$}`,value:$},$)))))):null,s==="convert"?$e("转换方向",d("div",{className:"mp-seg"},d("button",{className:Ce==="solar2lunar"?"on":"",onClick:()=>Kt("solar2lunar")},"公历 → 农历"),d("button",{className:Ce==="lunar2solar"?"on":"",onClick:()=>Kt("lunar2solar")},"农历 → 公历"))):null,s==="convert"&&Ce==="lunar2solar"?$e("农历日期",d("input",{className:"mp-input",value:sa,placeholder:"如 2026-9-17",onChange:a=>Yt(a.target.value)})):null,s==="convert"&&Ce==="lunar2solar"?d("label",{className:"mp-check"},d("input",{type:"checkbox",checked:qa,onChange:a=>fn(a.target.checked)})," 闰月"):null,s==="zeri"?$e("看多少天",d("input",{className:"mp-input",type:"number",min:1,max:60,value:_t,onChange:a=>ja(a.target.value)})):null,s==="zeri"?$e("候选日（可空，只比这几天）",d("input",{className:"mp-input",placeholder:"如 2026-12-01, 2026-12-08, 2026-12-15",value:Pt,onChange:a=>un(a.target.value)})):null,s==="zeri"?$e("当事人属相（可空）",d("select",{className:"mp-input",value:Zt,onChange:a=>mn(a.target.value)},d("option",{value:""},"不排除"),["鼠","牛","虎","兔","龙","蛇","马","羊","猴","鸡","狗","猪"].map(a=>d("option",{key:a,value:a},a)))):null,s==="xiaoliuren"?$e("起课方式",d("div",{className:"mp-seg"},d("button",{className:rt==="time"?"on":"",onClick:()=>oa("time")},"时间"),d("button",{className:rt==="number"?"on":"",onClick:()=>oa("number")},"报数"))):null,s==="xiaoliuren"&&rt==="number"?$e("第一个数",d("input",{className:"mp-input",type:"number",min:1,max:99,value:Xt,onChange:a=>Ma(a.target.value)})):null,s==="xiaoliuren"&&rt==="number"?$e("第二个数",d("input",{className:"mp-input",type:"number",min:1,max:99,value:ra,onChange:a=>gn(a.target.value)})):null,s==="xiaoliuren"&&rt==="number"?$e("第三个数",d("input",{className:"mp-input",type:"number",min:1,max:99,value:xt,onChange:a=>Vt(a.target.value)})):null,s==="mbti"?d("div",{className:"mp-quiz-wrap"},d("div",{className:"mp-lbl"},"十六型人格问卷 · 4 题一页，按 1（完全不像）到 5（很像我）打分"),d(os,{answers:qt,page:Cn,onPick:(a,g)=>hn($=>{const q=$.slice();return q[a]=g,q}),onPage:a=>bn(g=>Math.max(0,Math.min(g+a,Math.max(0,Math.ceil(Wa().total/Ya)-1)))),onSubmit:Ea,onClear:()=>{hn(new Array(Wa().total).fill(null)),bn(0),u(null)}})):null,s==="constitution"?d("div",{className:"mp-quiz-wrap"},d("div",{className:"mp-lbl"},"中医体质问卷 · 9 种体质各 5 题，共 45 题 · 5 题一页，按 1（没有）到 5（总是）打分"),d(rs,{paper:pa,answers:Na,page:_n,onPick:(a,g)=>xn($=>{const q=$.slice();return q[a]=g,q}),onPage:a=>vn(g=>Math.max(0,Math.min(g+a,Math.max(0,Math.ceil((pa&&pa.questions?pa.questions.length:qn)/Xa)-1)))),onSubmit:Ea,onClear:()=>{xn(new Array(qn).fill(null)),vn(0),u(null)}})):null,s==="trend"?$e("算到几岁",d("input",{className:"mp-input",type:"number",min:10,max:100,value:la,onChange:a=>Ua(a.target.value)})):null,s==="fengshui"?$e("看什么",d("div",{className:"mp-seg"},d("button",{className:it==="natal"?"on":"",onClick:()=>Aa("natal")},"命卦"),d("button",{className:it==="advise"?"on":"",onClick:()=>Aa("advise")},"门主灶"),d("button",{className:it==="xuankong"?"on":"",onClick:()=>Aa("xuankong")},"玄空"))):null,s==="fengshui"&&it!=="natal"?$e("坐山（24 山）",d("input",{className:"mp-input",value:Wt,placeholder:"如 子 / 乾",onChange:a=>Ta(a.target.value)})):null,s==="fengshui"&&it!=="natal"?$e("朝向（24 山）",d("input",{className:"mp-input",value:ca,placeholder:"如 午 / 巽",onChange:a=>yn(a.target.value)})):null,s==="fengshui"&&it==="xuankong"?$e("运（1–9）",d("input",{className:"mp-input",type:"number",min:1,max:9,value:st,onChange:a=>da(a.target.value)})):null,s==="name"?$e("看什么",d("div",{className:"mp-seg"},d("button",{className:pt==="assess"?"on":"",onClick:()=>Ga("assess")},"评名字"),d("button",{className:pt==="generate"?"on":"",onClick:()=>Ga("generate")},"生成候选"))):null,s==="name"?$e("姓",d("input",{className:"mp-input",value:La,placeholder:"如 李",onChange:a=>wn(a.target.value)})):null,s==="name"&&pt==="assess"?$e("名字",d("input",{className:"mp-input",value:ma,placeholder:"如 沐宸",onChange:a=>e(a.target.value)})):null,s==="name"&&pt==="generate"?$e("候选个数",d("input",{className:"mp-input",type:"number",min:1,max:20,value:n,onChange:a=>i(a.target.value)})):null),ce?d("div",{className:"mp-checks"},d("label",{title:"按出生地经度把钟表时间换算成真太阳时"},d("input",{type:"checkbox",checked:ea,onChange:a=>Bt(a.target.checked)}),"真太阳时"),d("label",{title:"23:00–23:59 出生时：勾选=按次日日柱起时柱；不勾=仍用当日日柱"},d("input",{type:"checkbox",checked:Ut,onChange:a=>Gt(a.target.checked)}),"晚子时换日"),d("label",{title:"开启后会请求 OpenStreetMap，把区县/村落到更精确的坐标"},d("input",{type:"checkbox",checked:l,onChange:a=>r(a.target.checked)}),"联网精确到区县")):null,Lt(s)||s==="guanyin"?d("div",{className:"mp-askblock"},d("span",{className:"mp-lbl"},s==="guanyin"?"所问之事（可留空）":"所问之事（必填）"),d("textarea",{className:"mp-textarea"+(ft?" invalid":""),rows:2,value:we,placeholder:s==="guanyin"?"心里那件事，一句话即可；不写也行。":"用一句话描述所问之事，例如：今年是否适合换工作？",onChange:a=>{F(a.target.value),x(!1)},onBlur:a=>Mi(void 0,a.target.value)})):null,s==="mbti"||s==="constitution"?null:d("div",{key:"actions",className:"mp-actions"},d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginRight:8},onClick:Ts,title:"用固定示例盘看完整报告（不改动你已填的数据）"},"看示例"),p&&!h?d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginRight:8},onClick:()=>v(!0),title:"出盘后参数区是只读的：点这里解锁，改完再点排盘更新结果"},"修改参数"):null,d("button",{className:"mp-btn",onClick:Ea,title:"时间仍为自动时，点它会取当下再起卦"},s==="tarot"?"抽牌":s==="qian"||s==="guanyin"?"摇签":s==="bazi"||s==="ziwei"?"排盘":s==="hepan"?"合盘":s==="qimen"?"起局":Mn.indexOf(s)>=0?"看结果":"起卦"))),d("div",{key:"hint",className:"mp-hint"},re.hint),K.length||ht.length?d("div",{key:"hist",className:"mp-hist"},d("div",{className:"mp-hist-h"},d("span",null,K.length?"最近排过":"卦例库"),d("span",{className:"mp-hist-acts"},K.length?d("button",{className:"mp-hist-clear",onClick:Ws,title:"只清「最近排过」，卦例库不动"},"清空最近"):null,d("button",{className:"mp-hist-clear mp-hist-more",onClick:Qs},ht.length?`卦例库 ${ht.length}`:"卦例库"))),d("div",{className:"mp-hist-list"},K.map((a,g)=>d("button",{key:g,className:"mp-hist-item",title:`${String(a.date||"")} ${a.hourUnknown?"时辰未知":String(a.time||"")}`,onClick:()=>Ci(a)},d("b",null,(zt.find($=>$.k===a.kind)||{}).label||a.kind),d("span",null,a.label||"—"),d("i",null,`${String(a.date||"").slice(5)} ${a.hourUnknown?"时辰未知":String(a.time||"")}`))))):null,J==="cast"&&ve?d("div",{key:"auto",className:"mp-auto"},Ge.cast?`起卦时刻用的是你手动填的（${oe}）；想跟随当下，把时间改回或清空即可。`:`起卦时刻已自动取本机时间（${oe}），每次点起卦都会重新取当下；想固定时刻就在上面改。`):null,ue?d("div",{key:"err",className:"mp-err",role:"alert"},ue):null,Ne?d("div",{key:"ntc",className:"mp-note",role:"status"},Ne):null,V?d("div",{key:"load",className:"mp-note",role:"status"},"正在加载本页需要的引擎…"):null,!p&&!ue?d("div",{key:"empty",className:"mp-empty"},s==="qian"?d("button",{key:"qoracle",type:"button",className:"mp-qn-oracle"+(S?" shaking":""),title:"点一下，摇一支今日福签",onClick:zi,dangerouslySetInnerHTML:{__html:_.qianOracleHTML()}}):s==="guanyin"?d("button",{key:"loracle",type:"button",className:"mp-qn-oracle mp-lq-oracle"+(S?" shaking":""),title:"点一下，摇一支观音灵签",onClick:zi,dangerouslySetInnerHTML:{__html:_.guanyinOracleHTML()}}):null,d("b",null,s==="ziwei"||s==="bazi"?"填好出生信息，点「排盘」":s==="tarot"?"写下想问的事，点「抽牌」":s==="qian"?"轻点签筒，摇出今天的福签":s==="guanyin"?"轻点签筒，摇一支观音灵签":s==="mbti"?"按 1–5 给题目打分，答满 12 题就能看结果":s==="constitution"?"按 1–5 给题目打分，答满 27 题就能看结果":Mn.indexOf(s)>=0?"填好参数，点「看结果」":"写下所问之事，点「起卦」"),s==="ziwei"||s==="bazi"?"出生日期、时刻与性别即可；出生地只影响真太阳时。默认填的是示例生辰，排自己的盘请先改日期与时刻。":s==="qian"?"同一天只此一签，次日自换；想回看前几天，结果里列了最近七日。":s==="guanyin"?"一事一签，同一件事可以重摇；签号与签文只在本机计算。":s==="mbti"?"4 题一页，答案只在本地参与计算，不会上传。":s==="constitution"?"5 题一页，答案只在本地参与计算，不会上传；这是自评问卷，不是医学诊断。":Mn.indexOf(s)>=0?"按上面的选项填好参数即可；全部在本机计算，不上传。":"起卦时刻已自动取当下，也可以手动改。"):null,p?d("div",{key:"card",className:"mp-card mp-flat",role:"region","aria-label":"排盘结果","aria-live":"polite",onClick:Ds,dangerouslySetInnerHTML:{__html:Ji({head:_.envHeadHTML(p.it,{folded:On()})||_.factHeadHTML(p.r&&p.r.factHead),body:_.envBodyHTML(p.it,{folded:On()}),chart:ws(p),shortId:window.__MPCompose?window.__MPCompose.shortIdHTML(p.r.shortId):"",castAt:Fs(p),solar:_.solarLineHTML(p.r),interpret:_.resultWithInterpret("",p.it,{folded:On(),noHead:!0,noBody:!0}),sign:_.signatureHTML(),revision:_.revisionHTML(p.r.revision),handle:_.handleHTML(p.r.handle),shadow:_.shadowHTML(p.r.shadow,p.shadowDiff),trace:_.traceHTML(p.r.trace,p.r.system,p.r.traceText),caliber:_.caliberHTML(p.caliber),perf:_.perfHTML(R)},p.r&&p.r.system)}}):null,p?d("div",{key:"bar",className:"mp-bar"},d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px"},onClick:Is,title:"复制盘面 + 原解析文字；全解请用「存 PDF」"},gt||"复制文字结果"),d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginLeft:8},onClick:Ys,title:"打开 A4 精装预览：封面、盘面、全解、应期、方法页；可打印或另存为 PDF"},"存 PDF"),d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginLeft:8},onClick:Zs,title:"导出盘面 + 原解析为 Markdown；全解请用「存 PDF」"},"存 .md"),d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginLeft:8},onClick:Ks,title:"生成 PNG：四柱 / 十二宫 + 一句结论 + 五条摘要，适合直接发人；解释留在 PDF 里"},"存盘面图"),p.kind!=="guanyin"?d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginLeft:8},onClick:to,disabled:!!Rn,title:Rn?"这张盘已经在本机卦例库里，不用重复存":"把这张盘的参数存进卦例库，日后可回填重排、标应验"},Rn?"已存入卦例库":"存入卦例库"):null):null,p&&p.kind!=="guanyin"&&!Tn?d("p",{key:"nudge",className:"mp-nudge"},"这张盘只在你自己这台设备上算，不上传、不联网。过些天回头想看看它准不准，先「存入卦例库」，之后在卦例库里标应验就行——愿意记就记，不记也能照常用。",d("button",{type:"button",className:"mp-nudge-x",onClick:()=>{try{window.localStorage.setItem("dsh-metaphysics/nudge-off","1")}catch{}va(!0)},title:"以后不再出现这行"},"不再提示")):null,p?d("div",{key:"ask",className:"mp-askbox",style:{flexWrap:"wrap"}},d("input",{className:"mp-input",value:Ct,maxLength:120,placeholder:"追问：如 2027 年事业怎么样（回车提交）",onChange:a=>dn(a.target.value),onKeyDown:a=>{a.key==="Enter"&&Ni()}}),d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px"},onClick:Ni},"追问"),d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginLeft:8},onClick:Ai,title:me.ref?"把这张盘的摘要和你的问题一起发进 DSH 对话窗，由对话里的模型接着答":"对话窗没接上：点它会把提问放进剪贴板，粘进对话窗就行"},"问进对话"),me.ref?null:d("div",{key:"bridgediag",className:"mp-note",style:{marginTop:6,fontSize:11,flexBasis:"100%"}},(me.conversationSeats===!1?me.seatLocked?"对话入口被 profile 关掉了（metaphysics 段里 conversationSeats: false）：下面这些按钮只会把提问放进剪贴板。要开就改 profile，重启 dsh。":"对话入口关着：下面这些按钮只会把提问放进剪贴板。把表单顶部「对话入口：关」改成开，重启面板后生效。":"对话窗没接上：下面这些按钮会把提问放进剪贴板，选一条粘进对话窗就行。")+(Qi()?"（"+gi()+"）":"")),aa?d("div",{key:"chatnote",className:"mp-note",style:{marginTop:6,fontSize:12,flexBasis:"100%"}},aa):null):null,p?d("div",{key:"bridge",className:"mp-bridge"},d("span",{className:"mp-bridge-lbl"},me.ref?"桥可用；也可以：":"这些会复制到剪贴板："),ji.map(([a,g,$])=>d("button",{key:a,type:"button",className:"mp-chip","data-bridge-copy":a,title:$,onClick:q=>Hs(a,q.currentTarget)},g))):null,cn?d("div",{key:"fx",className:"mp-fx",dangerouslySetInnerHTML:{__html:_.followupHTML(cn)}}):null,p&&p.kind==="bazi"&&p.r.past?d("div",{key:"verify",className:"mp-verify"},d("div",{className:"mp-verify-h"},"先核对过去几年：这盘说的事，对得上吗"),p.r.past.rows.map(a=>d("div",{key:a.year,className:"mp-verify-row"},d("span",{className:"mp-verify-txt"},`${a.year} ${a.ganzhi} · ${a.theme}`),d("span",{className:"mp-verify-btns"},["yes","no","unsure"].map(g=>d("button",{key:g,className:"mp-chip"+(wa[a.year]===g?" on":""),onClick:()=>$a(Object.assign({},wa,{[a.year]:g}))},g==="yes"?"准":g==="no"?"不准":"不确定"))))),d("div",{className:"mp-verify-foot"},d("button",{className:"mp-btn ghost",style:Li,onClick:Xs},"算贴合度"),ia?d("span",{className:"mp-verify-fit"},`命中 ${ia.yes}/${ia.answered}（${ia.level}）：${ia.advice}`):null)):null,p&&p.kind==="bazi"?d("div",{key:"rect",className:"mp-rect"},d("div",{className:"mp-verify-h"},"不确定几点出生？填几件过去的事，反推时辰"),ka.map((a,g)=>d("div",{key:g,className:"mp-rect-row"},d("input",{className:"mp-input",type:"number",min:1900,max:2100,value:a.year,onChange:$=>Ia(ka.map((q,b)=>b===g?Object.assign({},q,{year:$.target.value}):q))}),d("select",{className:"mp-input",value:a.kind,onChange:$=>Ia(ka.map((q,b)=>b===g?Object.assign({},q,{kind:$.target.value}):q))},[["career","事业变动"],["wealth","财运"],["love","感情"],["move","搬迁/出行"],["health","健康"],["other","其他"]].map(([$,q])=>d("option",{key:$,value:$},q))))),d("button",{className:"mp-btn ghost",style:Li,onClick:Vs},"计算候选时辰"),Et?Et.error?d("div",{className:"mp-rect-err"},Et.error):d("div",{className:"mp-rect-out"},d("div",{className:"mp-verify-fit"},Et.note),Et.candidates.slice(0,6).map(a=>d("div",{key:a.hour,className:"mp-rect-cand"+(a===Et.best?" best":"")},`${a.label} · 时柱 ${a.hourGanzhi} · 日柱 ${a.dayGanzhi} · 命中 ${a.hits}/${a.total}`))):null):null,!p&&!ue?d("div",{key:"ph",className:"mp-dim",style:{marginTop:24,fontSize:12}},"选择体系后点「排盘」。所有计算在本机完成，不上传任何数据。"):null,d("div",{key:"fb",className:"mp-fb"},d("div",{className:"mp-fb-h"},d("span",{className:"mp-fb-t"},"用得不对、读不懂、或算得跟别家不一样？"),d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"4px 10px"},onClick:Ti,title:"生成一份含输入、版本、环境与结果摘要的报告，粘贴到 issue / 邮件 / 群聊即可"},k||"复制反馈报告"),d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"4px 10px",marginLeft:6},onClick:()=>Gs(),title:"在浏览器打开 GitHub issue（报告已复制到剪贴板，粘进去即可）"},"开 issue")),d("div",{className:"mp-fb-b"},"有疑问？",d("a",{href:"mailto:1129440028@qq.com?subject="+encodeURIComponent("[反馈] 烛微命盘"),style:{color:"inherit"},title:"点开直接写邮件，不用复制任何东西"},"1129440028@qq.com"),"　·　",d("a",{href:"https://pd.qq.com/s/Nb18ikqqfl",target:"_blank",rel:"noopener noreferrer",style:{color:"inherit"},title:"腾讯频道「烛微命盘」：排盘求助、命例交流、功能与bug、术语与依据"},"交流频道"),M?d("span",{className:"mp-fb-note"},"　"+M):null)),Js?d("div",{key:"cases",className:"mp-cases-layer",role:"dialog","aria-modal":"true","aria-label":"卦例库",onClick:a=>{a.target===a.currentTarget&&Dn()}},d("div",{className:"mp-cases-box"},d("div",{className:"mp-cases-h"},d("b",null,`卦例库 · ${Fn.length}/${ht.length}`),d("button",{className:"mp-cases-x",onClick:Dn,"aria-label":"关闭"},"✕")),d("div",{className:"mp-cases-tabs"},[["all","全部"]].concat(_.CASE_STATUS.map(a=>[a,_.caseStatusLabel(a)])).map(a=>d("button",{key:a[0],className:"mp-chip"+(Hn===a[0]?" on":""),onClick:()=>_i(a[0])},`${a[1]} ${eo(a[0])}`))),d("div",{className:"mp-cases-list"},Fn.length?Fn.map(a=>ao(a)):d("div",{className:"mp-empty"},"这一栏还空着。看结果时点「存入卦例库」，想要的盘才会记进来；过些天回来标应验。")),d("div",{className:"mp-cases-f"},d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"4px 10px"},onClick:()=>Oi(!1)},"导出 JSONL"),d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"4px 10px",marginLeft:6},onClick:()=>Oi(!0),title:"去掉出生年份（只留月日）、时刻整点化、去掉出生地——发给群里也不露个人信息"},"导出脱敏版"),d("span",{className:"mp-cases-tip"},"只存参数与一句摘要，不存盘面；点条目回填重排。")))):null];return d("div",{className:"mp-wrap"},lo)}function Ss(s){try{if(typeof styles<"u"&&styles&&typeof styles.insert=="function")return styles.insert(s)}catch(o){console.error("[metaphysics] styles.insert 不可用，改用 DOM 注入",o)}try{const o=document.createElement("style");return o.setAttribute("data-plugin","@local/metaphysics"),o.textContent=s,document.head.appendChild(o),()=>o.remove()}catch(o){return console.error("[metaphysics] DOM 注入样式也失败",o),()=>{}}}let wi=!1;function js(){try{const s=document.documentElement;if(!s||!document.body)return;const o=document.createElement("span");o.setAttribute("aria-hidden","true"),o.style.cssText="position:absolute;left:-9999px;top:0;width:0;height:0;pointer-events:none;background:var(--dsw-alias-brand-primary)",document.body.appendChild(o);const S=getComputedStyle(o).backgroundColor;o.remove();const ee=ct&&typeof ct.pickOnColor=="function"?ct.pickOnColor(S):"";ee&&s.style&&s.style.getPropertyValue("--mp-on-brand")!==ee&&s.style.setProperty("--mp-on-brand",ee)}catch{}}function qs(){try{const s=document.documentElement,o=document.body,S=[s&&s.className,s&&s.getAttribute("data-theme"),s&&s.getAttribute("data-color-mode"),o&&o.className,o&&o.getAttribute("data-theme"),o&&o.getAttribute("data-color-mode")].filter(Boolean).join(" ");if(/(^|[\s_-])(dark|night|dim)([\s_-]|$)/i.test(S))return"dark";if(/(^|[\s_-])(light|day)([\s_-]|$)/i.test(S))return"light";const ee=Q=>{if(!Q)return"";try{return getComputedStyle(Q).backgroundColor||""}catch{return""}};for(const Q of[o,s]){const ie=ee(Q),se=/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/.exec(ie);if(!se||se[4]!==void 0&&parseFloat(se[4])<=.4)continue;const oe=[se[1],se[2],se[3]].map(Ae=>(Ae=parseInt(Ae,10)/255,Ae<=.03928?Ae/12.92:Math.pow((Ae+.055)/1.055,2.4)));return .2126*oe[0]+.7152*oe[1]+.0722*oe[2]<.45?"dark":"light"}}catch{}try{return window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}catch{return"light"}}function Ms(){try{const s=document.documentElement;if(!s)return;const o=qs();s.getAttribute("data-mp-theme")!==o&&s.setAttribute("data-mp-theme",o)}catch{}}function Ns(){if(wi)return;wi=!0;const s=()=>{Ms(),js()};s();try{const o=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)");o&&typeof o.addEventListener=="function"&&o.addEventListener("change",s)}catch{}try{if(typeof MutationObserver=="function"){const o=S=>{S&&new MutationObserver(s).observe(S,{attributes:!0,attributeFilter:["class","data-theme","data-color-mode","style"]})};o(document.documentElement),o(document.body)}}catch{}}function $i(s,o){const S=Q=>{try{return!!(Q&&typeof Q=="object"&&"conversationSeats"in Q)}catch{return!1}},ee=[o,s&&s.config,s&&s.options&&s.options.config,s&&s.plugin&&s.plugin.config,s&&s.scope&&s.scope.config].find(S);if(ee)return me.seatLocked=!0,ee;try{const Q=localStorage.getItem("metaphysics.conversationSeats");if(Q)return{conversationSeats:Q}}catch{}return null}function ki(s){if(!s||typeof s!="object")return!0;const o=s.conversationSeats;if(o==null)return!0;if(o===!1||o===0)return!1;const S=String(o).trim().toLowerCase();return!(S==="false"||S==="0"||S==="off"||S==="no"||S==="none"||S==="hidden")}function As(s,o){try{const P=Ss(ns+(_&&_.CSS?_.CSS:""));typeof s.effect=="function"&&typeof P=="function"&&s.effect(()=>P)}catch(P){console.error("[metaphysics] 样式注入失败",P)}try{Ns()}catch(P){console.error("[metaphysics] 字色同步失败",P)}let S=null;try{S=s&&s.slots||(s&&typeof s.get=="function"?s.get("slots"):null)}catch(P){console.error("[metaphysics] 取 slots 服务失败",P)}if(!S||typeof S.register!="function"){console.error("[metaphysics] slots 服务不可用，面板未注册");return}try{me.injectType=typeof S.inject;const P=typeof S.spec=="function"?S.spec("conversation.input.right"):null;me.spec=P?P.kind+"/"+P.scope:"未声明"}catch(P){me.spec="取声明失败",hi(P)}const ee=P=>{if(typeof P=="function")return P;if(P&&typeof P=="object"){for(const B of["dispose","off","cancel","unregister"])if(typeof P[B]=="function")return()=>{try{P[B]()}catch{}}}return()=>{}},Q=(P,B)=>{try{const G=S.register(P,B);return me.regs+=1,me.seatOk[P.name]=!0,ee(G)}catch(G){return hi(G),()=>{}}},ie=(P,B)=>{const G=()=>{const Z=B();return me.contribution=(me.contribution?me.contribution+",":"")+(P+(typeof Z=="function"?" 已挂上":" 未挂上")),Z};try{typeof S.inject=="function"?S.inject(P,G):G()}catch(Z){console.error("[metaphysics] 等待槽位失败："+P,Z);try{G()}catch(ne){console.error("[metaphysics] 直接注册也失败："+P,ne)}}};ie("sidebar.panellist",()=>Q({name:"sidebar.panellist",id:"metaphysics",order:20,label:()=>"烛微命盘 v"+(window.__MP_VER||"")},ls)),ie("main",()=>Q({name:"main",key:"metaphysics"},P=>d(ps,null,d(zs,P))));const se=(P,B)=>{const G=()=>{try{const ne=S.inject(P,B);return me.contribution=(me.contribution?me.contribution+",":"")+(P.replace("conversation.","")+(typeof ne=="function"?" 已挂上":" 未挂上")),ne}catch(ne){console.error("[metaphysics] 槽位注册失败："+P,ne);try{return B()}catch(Le){console.error("[metaphysics] 直接注册也失败："+P,Le);return}}};let Z;try{typeof s.effect=="function"?Z=s.effect(G,"metaphysics: "+P):Z=G()}catch(ne){console.error("[metaphysics] effect 包裹失败："+P,ne),Z=G()}typeof Z=="function"&&me.seatDisposers.push(Z)},oe=ki($i(s,o));if(me.conversationSeats=oe,!oe)return;se("conversation.input.right",()=>Q({name:"conversation.input.right",id:"metaphysics-ask",order:40},xi)),se("conversation.composer.dock",()=>Q({name:"conversation.composer.dock",id:"metaphysics-dock",order:60},vi));let qe=!1;const Ae=()=>{me.ref||qe||(qe=!0,me.seatOk["conversation.input.right"]||Q({name:"conversation.input.right",id:"metaphysics-ask",order:40},xi),me.seatOk["conversation.composer.dock"]||Q({name:"conversation.composer.dock",id:"metaphysics-dock",order:60},vi))};let Ye=20;const Oe=()=>!!(me.seatOk["conversation.input.right"]&&me.seatOk["conversation.composer.dock"]),Ie=()=>{me.ref||Ye<=0||Oe()||(Ye-=1,Ae(),!Oe()&&setTimeout(Ie,700))};try{setTimeout(Ie,700)}catch{}try{document.addEventListener("pointerdown",()=>{qe=!1,Ae()},{once:!0,capture:!0})}catch{}}return{inject:["slots"],apply(s,o){try{As(s,o)}catch(S){console.error("[metaphysics] apply 异常",S)}}}}});
