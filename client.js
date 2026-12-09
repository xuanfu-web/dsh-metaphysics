window.__ModuleLoader__.load({id:"dsh-metaphysics",version:"0.90.4",factory(nt){const Ca=(function(){try{return nt("react")}catch{return globalThis.React}})();if(!Ca)return{inject:[],apply(){}};const l=Ca.createElement,Wn={bazi:"client.chart.js",ziwei:"client.chart.js",hepan:"client.chart.js",trend:"client.chart.js",name:"client.name.js",fengshui:"client.fengshui.js",liuyao:"client.liuyao.js",meihua:"client.liuyao.js",qimen:"client.qimen.js",daliuren:"client.daliuren.js",tarot:"client.tarot.js",almanac:"client.almanac.js",convert:"client.convert.js",zeri:"client.zeri.js",chenggu:"client.chenggu.js",xiaoliuren:"client.xiaoliuren.js",qian:"client.qian.js",guanyin:"client.guanyin.js",star:"client.star.js",mbti:"client.mbti.js",constitution:"client.constitution.js",wuyunliuqi:"client.wuyunliuqi.js",taiyi:"client.taiyi.js"},Jn={"client.chart.js":["core","interpret"],"client.report.js":["core"],"client.prose.js":["core"],"client.overview.js":["core","interpret"],"client.name.js":["core"],"client.fengshui.js":["core"],"client.liuyao.js":["core","interpret"],"client.qimen.js":["core","interpret"],"client.daliuren.js":["core","interpret"],"client.tarot.js":["core","interpret"],"client.almanac.js":["core"],"client.convert.js":["core"],"client.zeri.js":["core"],"client.chenggu.js":["core"],"client.xiaoliuren.js":["core"],"client.qian.js":["core"],"client.guanyin.js":["core"],"client.star.js":["core"],"client.mbti.js":["core"],"client.constitution.js":["core"],"client.wuyunliuqi.js":["core"],"client.taiyi.js":["core"]},Yi={core:"client.shared.js",interpret:"client.shared-interpret.js"},Qn=[{key:"general",label:"综合",dim:null,focus:""},{key:"wealth",label:"财运",dim:"work",focus:"钱财进出的落点主要看「工作与职业选择」与「事业发展」这两条。"},{key:"career",label:"事业",dim:"career",focus:"事业发展这条与你的问题最直接。"},{key:"love",label:"感情",dim:"love",focus:"感情这条与你的问题最直接。"},{key:"health",label:"健康",dim:"health",focus:"健康这条与你的问题最直接；下面只作提醒，不作任何诊断。"},{key:"study",label:"学业",dim:"career",focus:"学业与考试更贴近「事业发展」这条，讲的是长期积累与阶段进展。"},{key:"travel",label:"出行",dim:"overall",focus:"出行与迁动更贴近「整体运势」这条，看的是当下这一段的大环境。"}];window.__MP_VER="0.90.4",window.__MPGroups=[{title:"问一件事",hint:"心里有一件具体的事，起一卦再决定",items:[{k:"liuyao",label:"六爻",tip:"问一件具体事，最接地气"},{k:"tarot",label:"塔罗",tip:"抽牌看选择"},{k:"meihua",label:"梅花",tip:"见闻起卦"},{k:"xiaoliuren",label:"小六壬",tip:"掐指一算"},{k:"qian",label:"福签",tip:"今天抽一支"},{k:"guanyin",label:"灵签",tip:"一事一签，可重摇"}]},{title:"看一个人",hint:"看自己或身边人的性情与格局",items:[{k:"bazi",label:"八字",tip:"看这人一辈子的大盘"},{k:"ziwei",label:"紫微",tip:"分宫细看哪方面顺哪方面堵"},{k:"hepan",label:"合盘",tip:"两人合不合"},{k:"mbti",label:"人格",tip:"16 型问卷"},{k:"constitution",label:"体质",tip:"九种体质"},{k:"trend",label:"人生K",tip:"一生走势",wide:!0}]},{title:"查日子",hint:"挑时间、换农历，看一年的气与方位",items:[{k:"almanac",label:"黄历",tip:"今日宜忌"},{k:"zeri",label:"择日",tip:"挑好日子"},{k:"convert",label:"农历",tip:"公历农历"},{k:"wuyunliuqi",label:"运气",tip:"一年大势"},{k:"fengshui",label:"风水",tip:"房屋朝向"},{k:"name",label:"起名",tip:"八字选字"}]},{title:"古籍考据",hint:"古法三式与整年气运：偏研究向，日常咨询少用",items:[{k:"qimen",label:"奇门",tip:"看方位时机"},{k:"daliuren",label:"六壬",tip:"占事断来意"},{k:"taiyi",label:"太乙",tip:"积年推局"}]}],window.__MP_UNRELEASED=0;const V={};V.DIRECTIONS=Qn,V.compute=()=>{throw new Error("命理引擎尚未加载")};const ei=Object.create(null),jn=Object.create(null);function Xi(s){return Wn[s]||Wn.bazi||"client.chart.js"}const ti=()=>typeof performance<"u"&&performance.now?performance.now():Date.now(),ai={},Ga=Object.create(null);function ni(s){if(ai[s])return Promise.resolve();if(!Ga[s]){const o=Yi[s];Ga[s]=nt.async(`./${o}`).then(()=>{const k=globalThis.__MP_SHARED_READY__;if(!k||k[s]!==!0)throw new Error(`命理引擎共享分块 ${o} 未注册`);ai[s]=!0}).catch(k=>{throw Ga[s]=null,k})}return Ga[s]}async function Vi(s){const o=Jn&&Jn[s]||["core"];await ni("core"),o.includes("interpret")&&await ni("interpret")}async function Wi(s){const o=Xi(s);let k=ei[o];const W=!!k,ie=ti();if(!k){if(!nt||typeof nt.async!="function")throw new Error("当前宿主不支持客户端分块加载（require.async 缺失），请升级 DeepSeek Harness");await Vi(o);let K=jn[o];K||(K=nt.async(`./${o}`).then(se=>{const Q=se&&(se.Engine||se.default);if(!Q||typeof Q.compute!="function")throw new Error(`命理引擎分块 ${o} 未返回 Engine`);return ei[o]=Q,Q}),jn[o]=K,K.catch(()=>{}).then(()=>{delete jn[o]})),k=await K}for(const K of Object.keys(k))k[K]!==void 0&&(V[K]=k[K]);return Array.isArray(V.DIRECTIONS)||(V.DIRECTIONS=Qn),window.Engine=V,window.__MP_ENGINE_READY__=!0,window.__MP_LAST_LOAD={tab:s,chunk:o,cached:W,ms:Math.round((ti()-ie)*10)/10},V}window.__mpEnsureEngine=Wi,window.Engine=V,(function(){const s={liuyao:!0,meihua:!0,daliuren:!0,tarot:!0},o=Y=>!!s[Y],k={general:"other",wealth:"business",career:"career",love:"love",health:"other",study:"career",travel:"action"},W=Y=>k[Y]||"other",ie="#ffffff",K="#1c1a15";function se(Y){const M=String(Y??"").match(/rgba?\(([^)]+)\)/i);if(!M)return null;const G=M[1].split(/[,\s/]+/).filter(Boolean).map(Number);return G.length<3||G.slice(0,3).some(ee=>!Number.isFinite(ee))||G.length>3&&Number.isFinite(G[3])&&G[3]<.95?null:[G[0],G[1],G[2]]}function Q(Y){const M=String(Y||"").replace("#",""),G=M.length===3?M.split("").map(ee=>ee+ee).join(""):M;return/^[0-9a-f]{6}$/i.test(G)?[0,2,4].map(ee=>parseInt(G.slice(ee,ee+2),16)):null}function Me(Y){const M=G=>{const ee=G/255;return ee<=.03928?ee/12.92:Math.pow((ee+.055)/1.055,2.4)};return .2126*M(Y[0])+.7152*M(Y[1])+.0722*M(Y[2])}function Ae(Y,M){const G=Me(Y),ee=Me(M),ke=Math.max(G,ee),qe=Math.min(G,ee);return(ke+.05)/(qe+.05)}function Xe(Y){const M=typeof Y=="string"?se(Y):Y;return M?Ae(M,Q(ie))>=Ae(M,Q(K))?ie:K:""}function Re(Y){const M=String(Y??"").trim();if(!M)return{lines:null,warning:""};const G=M.split(/[^0-9]+/).filter(Boolean).map(Number),ee=G.filter(ke=>![6,7,8,9].includes(ke));return G.length===6&&ee.length===0?{lines:G,warning:""}:{lines:null,warning:G.length!==6?`爻值需要正好 6 个数字（当前 ${G.length} 个），本次按随机摇卦。`:`爻值只能是 6/7/8/9（收到 ${ee.join("/")}），本次按随机摇卦。`}}function Be(Y){const M=String(Y??"").trim();if(!M)return null;const G=Number(M);return Number.isFinite(G)?G:null}function ve(Y){const M=Y instanceof Date?Y:new Date,G=ee=>String(ee).padStart(2,"0");return`${M.getFullYear()}-${G(M.getMonth()+1)}-${G(M.getDate())}`}window.__MPCore={NEED_ASK:s,needAsk:o,parseLines:Re,toNumber:Be,parseRGB:se,hexToRGB:Q,luminance:Me,contrastRatio:Ae,pickOnColor:Xe,ON_DARK:ie,ON_LIGHT:K,kindOfDirection:W,todayStamp:ve}})(),(function(){const s=`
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
`,o=window.__PP=window.__PP||{};o.CSS=s;const k="data:image/webp;base64,UklGRloFAABXRUJQVlA4TE0FAAAvj8AjAA8w//M///MfeLDs/p/bRlKpKQx7wi5Hm3O55RfY3smJNUEYHucdoq+b3YFwqTECxI287k3PsMe8bItozoFovsAakilA3ihRmKC/4FL9AFaRPekBIvoPwXHbSFIZEOCemT086fYf8MUpmUDIY8jVeg0FRwMe09zva3GaZZIkqwCXkSWZ1jibAx1WCdHXcpllUB4bAozPsd3KpVxhDZcYZCITLBbiVKYIlKMdLSvcwbnNpTvwtCC8Z6KsZeouuOIKLlpqDkE8TFyhceiHaaAwd3zi/tDjLapOSN4PmOdrvOWH9wIlK3aj8jjjumW2xMj4ga9FiWAwSOWNhh9oMcdr3cFI3miPo/ZouWwxH9PC9988GSiE5mNmDhD+i1fCrpJk5sDDxPBfrUOqysxKnbuQUmqsNPR8LMjMXHwgyqOTVCqYmYsKd/hcJE5o3IGnZIKEl6J8zeLA0WB8Lrdye6xX0HCJNc6AOKlLKfsMOIy47/t+GIYhcZZYZ6mFfZZkgtZyNABA/Ox4eQGsCwCw8H6/nALZuM1Bq0/WXO6e+Jn42RaA/l+eT9QOm03nmt8vARl2R8OYKlSbTsfvzy1Dy27zxBPizSUgdZ7nMe3+8SdcPiOBoyXW+n9n+xl4D5trvoaTIAhHEcXwejjvNA2H5GHSwwdPCI237uENlecU4xNVD5z7fnkYpgjotwTgccvcqbnEyAohfHMq7iFQdXyi4uAb3ve1CFWQFjEieOBzfuArYzQe46oV4ke+licqyE18wjlsek9gAQBSFRFFO7BNp6MbxoxYZeJaizoIf7nEJbYAAD3D/mzPwQFReoxVWaFAIA9c11zG5plLklB5djiMJVlAIDQnaqClrj+BhRU54sLS6WhLMMI4tqf11dq3fmjEcdsJfvbHLZcFxxPiA+fFG7Uin8Q7cK47fvkeMAXGURxXNdSmtmEcE/4h8ITcOt971mpmkx34HwUAo1Bqtp/twXu8IQhpTHHVMOXfamo0U/G9utGFaf4BPAE4Wt0F1GyGHTjQ0bX9XUiKY1DTfRjjGFWz+TJPAFWYBgCMH7RMmPd63NfOQ48lmaTIutwzjzDru5M3huby5KtPCAELVF5g98m+8R56diPD94liqumOr83JkeHwBnmViSeENqdLqlzRhPCXf6BZa2B2BvR4b9GQjaM4Ahhn5w3j8TBmVnzQjMLEJ723IHx/iSx7Q/0WsaEh/BdPa+6NCF5LlLWAIsSf7PUNvy76i7eW8l6WFopAXsUZPygPT2UajMY3CJUd5WFZSwsi0Ce7Q3sfAOLduvKsQBwBj/fOAdG/8vIgHY8RXzWxaWPFX/5yCcjjo3dXq2KN2RkmuC4gSnmyRKDyXBE89LgWpfAbTzAbmkbGBH8SEB+YplD3871qPHW38kjLVaGgJo0ncymuKJm6JMlrPL0NkQZGS/Oulv+zmgduAQXsrU3RLzGdZnJw4wahsrbJga1rkLVxnvgAFxcXuK8UYWdvf7ndAqsVsMe+ubkWkIMBgVA1t9u01iVZa27Ai1quoLCztyS2wFqj+CfO9vYm1QupAyVHEUXE/aFFKFfJ4ZCYvZEbgfx9inYP2NoAgMZm7y8vsmCg4hjU2P4Hp9Ms6Fp3ejPKrA5qBH/AZVgfW2AB+Xoa5Ihgz+Hc6KbuUEaoeJi4tkEzFFw8oKyZLxZYyEGY5oijnaxwl88XmMpu2B0iZpVMZCJKYxAORnWQtf2xBbDSusDsbG/OAJ7w9dG7r6eFytUfAJcRrvnaebmbujcYXQU8pnHo69deHaQBRRTZ5+1Y4ni1XK1Vvj/DF6YAAA==",W="data:image/webp;base64,UklGRoAGAABXRUJQVlA4THQGAAAv48A4AA8w//M///MfeLDk/n8bWQ4dS45k7fRWtN67gMs5NgevDMw9LIcDzF7/CQQ4QYC2Dg30VdqlhuTYfQS3ioBrK2ESGyD4W1ChVJO8jOj/BGBV/n89xtjtMsUY68FBjDGmfE++zz3As+AsOGPsERxqQvl+7yLvupHbi3Hkh72PgrNzHLDBYh6Av80RV1oGqAOA1J5LjnQXllKpAlQT2VnsdoPF/Ir1M5SWFn1dDXvXwXVnOH5SKADACYB/Hw5LsHiJEUf0qIaaA8j8p8fiizIiQAQuDxzgmf8EVCNyHrDBYh6AGRSAB/zRA3gtAA8LlBfBYO9k4JnnnfnESDuHMcawmDPGbqdUcLZShR9aroKz7RLfd0YWbqi58q4zU3S+x4nXle/tPDmx6owUAHm86gC80ItEAMhhH2UXlgIgj1ejfNl5OcgN4J2BhThgoER5B8BiqEe6kW5Bjf4iBsiuhYU4YkCiQmQxRKtygKvGZV7mXoYKlKBNlRZHiMMc/j0vA49MdFggn5+pUo3Lg8y9DBXwJ7Qp6dRi10RrclAytDzzvYUo3sY+gUHmZajEYaQb6SCKZI65BJRDK/PgLH5OJdprtMiDRLU7RWtyUNKR6yCea1G8PVACQGnstTx8wnA9wL+PZ/n9z3E94BoA3cOW6hSB/ndD9xhVAYAHFGIOSlSTZBpKg97eRg5GFg71J2xVDtyMSLrHye8CfhicxZOFGuFjVxp7tw3IvOvQ15Dhk7ZmpJrUtsjLgfyucQPSvHxmMZwmks4g0z257UvXIc20OKCvLycv5x2nVoyG1r24Sy22RakanjXOIrXVRNe6TIsjRJHIA8+06yAOZsHjks3EEKUWoiijO2chbDWxYjS0KUwP0490AIwI1fYw0rXJOYy4iCFyqOah2o6tONEZ5H7KWSOO6OdlczojDhfUIp9jH1KLYcbkV3w0k4MSFbjSMtc9WA90Rr7w4rdlX896rnvFHiOeefFSL5PsdhFKCpIamZdPnL0OvN/K18KzvBxO0Vz+9Q3mR7vGZb4H+pHOuEzLYGRYsmG36/zMLwP8+3gCnjbs6494H6CA0bHJDfvK65jNQW7XcOUj/vqXXgdM2hlZaBmWff/bK8hXls1WrzAWMJcDN7sAtMj9QNH7rcv/DVuhjXhkkPl+pDMu06gN6kW/WQeMYcl8xjCbA9WAVDUu9wPwpdfxfiuplOSHNuIdJUr3me+Br9yiM1xpWbi+XsbPMCB6EeG/6IyM/NiakWpcB5CfaJ2FtNUCNWVcB3nYXBJNtdGxmliRg5wKPLtLLfqRrnUwkspdmKHF45SJitfFxdyldqqNqNxFq3JQArhMS9KiKFXDs8YpL44V6jFymeZXWhSJPPBMR4fNRbwNuKyRVIqiVA3fNY68sBVacKwaDW2SaaG0LErsXXbnMi8PVV+PdCNXWhZJpEfMZQxt+sMmpVIWJVq3a1zupa2GdmTFSAUo3XcG9PYworQoNOpPA2qcrUDlGP07pRKnkRWjXeAd5NGIAFkkynMYGSAPn7gVOXATPTyRBzxO0ft4muIAOtNnGuRQcwCd6QF5uJz8TGty4HoXUkCS/zlKFW52jXzt/in3wwkclOyKBJBXXhSJDDzTPNP93vX1ZZUj8oXucz+yaqQapwLID+SBRAWQl1SineGhfE8OlCgP5WXxOuo1vrqAfE9+TjmxIgclA5LOpLaCrVTgqnGkRV5uDyMdJZ0RjwY1l4Er7ZQWL18X845L9NjbA9LOpNbAVipwdedIi7zcRqtOKC0tROF3gau7VGmQF2EOf4Qo3DZwpUfcPHlc405abAu/C1w1KWmQ30XEGHsdZx5jyvfWYP82yGXaKS2Lsq/BoSY6g30y5/V19BwKzj4gLwG3axz9W1I5nCIHbHDmGTLXPSWySJTmSoNKeZj1fIm+pPz+CdcqXFNzQ/egUp1G2O0GZ54yvfLiZSILl+lUafHSof5UeADwdLoB8H4LCj8HcJqBZ3Sv4HfhmsKf8IBTqTBHXGlZuG2RKJ/CYK9l+HQ47wQF5H6Xl7vgf9ik9sFROZymlEfmxcu3t4XLdNqZnnRfr/H6ghfRrnDZ3Ug5AWxw5qk2RbUNQHujAnIvUc0yIhgRgJorj8zLYNbZzEuxpBpjjDGceUL51FagcmiBFjCSStRzxKMBvT3UgIkKNkITxyV6BIyxW+VTW4HKGVSOrfn/PA==",ie="2026-12-09",K=e=>String(e).padStart(2,"0");function se(e){const n=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(e||""));if(!n)return!1;const i=Number(n[1]),p=Number(n[2]),r=Number(n[3]);if(p<1||p>12||r<1)return!1;const u=[31,i%4===0&&i%100!==0||i%400===0?29:28,31,30,31,30,31,31,30,31,30,31];return r<=u[p-1]}function Q(e){const n=/^(\d{4})\s*[年./-]\s*(\d{1,2})\s*[月./-]\s*(\d{1,2})\s*日?$/.exec(String(e||"").trim());if(!n)return"";const i=`${n[1]}-${K(n[2])}-${K(n[3])}`;return se(i)?i:""}function Me(e){const n=String(e||"").trim();if(/^\d{0,4}(-\d{0,2}){0,2}$/.test(n))return n;if(/[年月日/.]/.test(n)){const p=Q(n);if(p)return p}const i=n.replace(/\D/g,"").slice(0,8);return i.length<=4?i:i.length<=6?`${i.slice(0,4)}-${i.slice(4)}`:`${i.slice(0,4)}-${i.slice(4,6)}-${i.slice(6)}`}function Ae(e){try{return JSON.parse(window.localStorage.getItem(e)||"null")}catch{return null}}function Xe(e,n){try{window.localStorage.setItem(e,JSON.stringify(n))}catch{}}function Re(e){let n=2166136261;for(let i=0;i<e.length;i+=1)n^=e.charCodeAt(i),n=Math.imul(n,16777619)>>>0;return(n>>>0).toString(36)}function Be(e){const n=new Date(e);if(Number.isNaN(n.getTime()))return"";const i=r=>new Date(r.getFullYear(),r.getMonth(),r.getDate()).getTime(),p=Math.round((i(new Date)-i(n))/864e5);return p<=0?"今天":p===1?"昨天":`${K(n.getMonth()+1)}-${K(n.getDate())}`}function ve(){const e=new Date;return{date:`${e.getFullYear()}-${K(e.getMonth()+1)}-${K(e.getDate())}`,time:`${K(e.getHours())}:${K(e.getMinutes())}`}}o.isoDateOk=se,o.normalizeDateText=Q,o.maskDateText=Me,o.storeGet=Ae,o.storeSet=Xe,o.hash36=Re,o.dayLabel=Be,o.nowParts=ve;const Y=".mp-askfree,.mp-askbox,.mp-askblock,.mp-askonly,.mp-seat";o.ASK_FREE=Y,o.lockParams=function(e,n){if(!e||!e.querySelectorAll)return 0;let i=0;return e.querySelectorAll("input, select, textarea").forEach(p=>{if(p.closest(Y)){p.disabled=!1,p.readOnly=!1;return}p.tagName==="SELECT"||p.type==="checkbox"||p.type==="radio"||p.type==="button"?p.disabled=!!n:p.readOnly=!!n,i++}),i};const M={主星:"main",吉星:"good",煞星:"bad",辅星:"aux",杂曜:"minor"},G={禄:"lu",权:"quan",科:"ke",忌:"ji"},ee=new Set(["三台","八座","恩光","天贵"]),ke={庙:"good",旺:"good",得:"mid",利:"mid",平:"mid",不:"bad",陷:"bad"},qe={巳:[1,1],午:[1,2],未:[1,3],申:[1,4],辰:[2,1],酉:[2,4],卯:[3,1],戌:[3,4],寅:[4,1],丑:[4,2],子:[4,3],亥:[4,4]},Ke={乾:[1,1,1],兑:[1,1,0],离:[1,0,1],震:[1,0,0],巽:[0,1,1],坎:[0,1,0],艮:[0,0,1],坤:[0,0,0]},Bt=["初爻","二爻","三爻","四爻","五爻","上爻"],t=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"),jt=(e,n,i)=>{const d=Math.round(43),x=e?`<rect x="0" y="${2.5}" width="104" height="7" rx="${1.6}" fill="currentColor"/>`:`<rect x="0" y="${2.5}" width="${d}" height="7" rx="${1.6}" fill="currentColor"/><rect x="${d+18}" y="${2.5}" width="${104-d-18}" height="7" rx="${1.6}" fill="currentColor"/>`;return`<svg class="mp-hex${n?" hex-on":""}${i?" "+i:""}" viewBox="0 0 104 12" preserveAspectRatio="none" aria-hidden="true" focusable="false">${x}</svg>`},_a={木:"M6 1.6V10.8M6 5.2 2.6 2.2M6 7.4 9.4 4.4",火:"M6 1.4C7.6 3.6 9.2 5.4 9.2 7.6A3.2 3.2 0 0 1 2.8 7.6C2.8 5.4 4.4 3.6 6 1.4Z",土:"M1.6 9.6h8.8M6 2.4v7.2M3.4 5.6h5.2",金:"M6 1.2 10.6 6 6 10.8 1.4 6Z",水:"M1.4 7.2C2.9 4.2 4.5 10.2 6 7.2 7.5 4.2 9.1 10.2 10.6 7.2"},mt=e=>{const n=_a[e];return n?`<svg class="mp-wxi" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="${n}" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`:""},Pa=e=>`<svg class="mp-trig" viewBox="0 0 14 10" aria-hidden="true" focusable="false">${(Ke[e]||[0,0,0]).slice().reverse().map((p,r)=>{const c=r*4;return p?`<rect x="0" y="${c}" width="14" height="2" rx="0.6" fill="currentColor"/>`:`<rect x="0" y="${c}" width="5.6" height="2" rx="0.6" fill="currentColor"/><rect x="8.4" y="${c}" width="5.6" height="2" rx="0.6" fill="currentColor"/>`}).join("")}</svg>`;o._hexBar=jt,o._wxIcon=mt,o._triGlyph=Pa;function ga(e,n,i){return!e||!e.length?"":e.map(p=>{const r=M[p.type]||"aux",c=p.mutagen?`<i class="pp-m ${G[p.mutagen]}">${p.mutagen}</i>`:"",u=n&&n[p.name],m=u?`<i class="pp-m view ${G[u]}">${u}</i>`:"",f=p.brightness?`<em class="pp-b ${ke[p.brightness]||"mid"}">${p.brightness}</em>`:"",d=p.inTemple?'<em class="pp-b good">庙</em>':"",x=i&&i[p.name]?ha(i[p.name],p.name):"",z=ee.has(p.name)?" st-sbg":"";return`<span class="pp-st ${r}${z}">${x}${p.name}${f}${d}${c}${m}</span>`}).join("")}function nn(e){const n=[];for(let i=0;i<6;i++)n.push(e+i*12);return n.join(",")}const bt=["命宫","兄弟","夫妻","子女","财帛","疾厄","迁移","交友","官禄","田宅","福德","父母"],tt=["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"],Ie=e=>(e%12+12)%12,sn=(e,n)=>e!==n&&[Ie(n+4),Ie(n+8),Ie(n+6)].includes(e);function Wt(e,n,i,p,r,c,u,m){const f=qe[e.branch]||[1,1],d=tt.indexOf(e.branch),x=["pp-cell"];d===n?x.push("pp-soul"):sn(d,n)&&x.push("pp-tri"),e.isBody&&x.push("pp-shen"),m&&e.branch===m&&x.push("pp-laiyin"),f[0]===4&&x.push("pp-lastrow"),f[1]===4&&x.push("pp-lastcol");const z=e.shensha||{},w=bt[Ie(n-d)];let A="";if(d===n&&p){const _=D=>(M[D.type]||"")==="main";if(!(e.stars||[]).some(_)){const D=p.find(X=>tt.indexOf(X.branch)===Ie(d+6)),pe=D?(D.stars||[]).filter(_):[];pe.length&&(A=`<div class="pp-borrow" title="命宫无主星，借对宫（迁移宫）主星">借 ${pe.map(X=>X.name).join(" ")}</div>`)}}return`<div class="${x.join(" ")}" data-pi="${d}" data-view="${i}" role="button" tabindex="0" aria-expanded="false" style="grid-row:${f[0]};grid-column:${f[1]}">
      <div class="pp-stars">${ga(e.stars,r,ba(e))}</div>
      ${A}
      <div class="pp-ages">${nn(e.xiaoxian.age)}</div>
      ${on(e,c)}
      ${Jt(e,u)}
      <div class="pp-foot">
        <div class="ft-l">
          <span class="ft-dx"><span class="pp-ss-txt">${z.boshi}</span> ${e.daxian.start}-${e.daxian.end}</span>
          <span class="pp-ss-txt">${z.jiangqian}</span>
          <span class="pp-ss-txt">${z.suiqi}</span>
        </div>
        <div class="ft-r">
          <span class="pp-ss-txt">${z.changsheng}</span>
          <span>${e.ganzhi}</span>
          <span class="ft-pn">${w}</span>
        </div>
      </div>
    </div>`}function ha(e,n){return`<span class="pp-zha ${G[e]}" title="自化${t(e)}：${t(n)}·宫干化回本宫"><svg class="z-a" viewBox="0 0 22 9" role="img" aria-label="自化${t(e)}">
        <path class="z-shaft" d="M1 7C6.6 7 11.4 5.6 17.2 3.2"/>
        <path class="z-head" d="M20.2 2 17.8 4.9 16.6 1.9Z"/>
      </svg></span>`}o._zhaMark=ha;function ba(e){const n={};for(const i of e.selfHua||[])!i||!i.star||!G[i.type]||n[i.star]||(n[i.star]=i.type);return n}function on(e,n){const i=n&&n[e.branch]||[];if(!i.length)return"";const p=i.map(r=>`<i class="${G[r.type]||""}" title="${t(r.star)}化${t(r.type)}">${t(r.type)}<em>→${t(r.palace||"未上盘")}</em></i>`).join("");return`<div class="pp-fx">${t(e.ganzhi)}宫干 ${p}</div>`}function Jt(e,n){const i=n&&n[e.branch]||null;return i?`<div class="pp-hs">${Object.entries(i).map(([r,c])=>`<i>${t(r)}<em>${t(c)}</em></i>`).join("")}</div>`:""}function Ut(e){try{const n=window.Engine||window.__PP&&window.__PP.Engine;if(!n||!n.buildBazi||!e.input)return"";const i=n.buildBazi({year:e.input.year,month:e.input.month,day:e.input.day,hour:e.input.hour,minute:e.input.minute,gender:e.input.gender,trueSolar:!1});return["year","month","day","hour"].map(p=>i.pillars[p].ganzhi).join(" ")}catch{return""}}function En(e){try{const n=window.Engine||window.__PP&&window.__PP.Engine;return!n||!n.buildBazi||!e.input?null:n.buildBazi({year:e.input.year,month:e.input.month,day:e.input.day,hour:e.input.hour,minute:e.input.minute,gender:e.input.gender,trueSolar:!1}).pillars.day.stem}catch{return null}}o.ziweiHTML=function(e){const n=tt.indexOf(e.soul.branch),i=e.liunian&&e.liunian[0]||null,p=i?i.age:1,r=e.palaces.find(S=>p>=S.daxian.start&&p<=S.daxian.end)||e.palaces[0],c=tt.indexOf(r.branch),u=i?tt.indexOf(i.lifePalace.branch):n,m=S=>{const C={};for(const L of S||[])L&&L.star&&(C[L.star]=L.type);return C},f=(e.daxianList||[]).find(S=>S.branch===r.branch)||null,d={da:m(f&&f.mutagenHits),ln:m(i&&i.mutagenHits)},x={};for(const S of e.daxianList||[])x[S.branch]=S.mutagenHits||[];const z=(()=>{const S=En(e);if(!S)return null;const C=(e.daxianList||[]).find(fe=>fe.stem===S);if(!C)return null;const L={};for(const fe of e.palaces)for(const xe of fe.stars||[])xe.name in L||(L[xe.name]=fe.branch);return{stem:S,items:(C.mutagenHits||[]).map(fe=>({type:fe.type,star:fe.star,branch:L[fe.star]||null,palace:L[fe.star]?(e.palaces.find(xe=>xe.branch===L[fe.star])||{}).palace:null}))}})();let w=null;if(i){w={};for(const[S,C]of Object.entries(i))/^(流|年解)/.test(S)&&typeof C=="string"&&tt.includes(C)&&(w[C]=w[C]||{},w[C][S]=C)}const A={da:f&&f.yunStars?(()=>{const S={};for(const[C,L]of Object.entries(f.yunStars))(S[L]=S[L]||{})[C]=L;if(f.yunSuiqi)for(const[C,L]of Object.entries(f.yunSuiqi))(S[L]=S[L]||{})[C]=L;if(f.yunJiangqian)for(const[C,L]of Object.entries(f.yunJiangqian))(S[L]=S[L]||{})[C]=L;return S})():null,ln:w};if(e.liunian&&e.liunian.length){const S=e.liunian.find(C=>C.ganzhi===(e._lnSel||e.liunian[0].ganzhi))||e.liunian[0];if(S.lnSuiqi)for(const[C,L]of Object.entries(S.lnSuiqi))(w[L]=w[L]||{})[C]=L;if(S.lnJiangqian)for(const[C,L]of Object.entries(S.lnJiangqian))(w[L]=w[L]||{})[C]=L}const _=(S,C)=>e.palaces.map(L=>Wt(L,S,C,e.palaces,d[C]||null,x,A[C]||null,e.laiyin&&e.laiyin.branch)).join(""),D=(S,C)=>`<div class="pp-center">
        ${C==="da"?`<div class="ct-t1">大限 ${r.ganzhi}　${r.daxian.start}–${r.daxian.end} 虚岁</div>`:C==="ln"&&i?`<div class="ct-t1">流年 ${i.ganzhi}　虚岁 ${i.age}</div>`:`<div class="ct-t1">${e.daxian.rule.slice(0,2)}　${e.bureau.name}</div>`}
        <div class="ct-t2">公历 ${e.input.year}-${String(e.input.month).padStart(2,"0")}-${String(e.input.day).padStart(2,"0")} ${String(e.input.hour).padStart(2,"0")}:${String(e.input.minute).padStart(2,"0")}</div>
        <div class="ct-t2">农历 ${e.lunar.year}年${e.lunar.isLeap?`闰${e.lunar.monthRaw||e.lunar.month}`:e.lunar.month}月${e.lunar.day}日${e.hourBranch}时${e.lunar.isLeap&&e.lunar.monthRaw&&e.lunar.month!==e.lunar.monthRaw?`（按${e.lunar.month}月起盘）`:""}</div>
        ${Ut(e)?`<div class="ct-t3">${Ut(e)}</div>`:""}
        ${e.nonJieqi?`<div class="ct-t3 ct-t3nj" title="${t(e.nonJieqi.note)}">${e.nonJieqi.year} ${e.nonJieqi.month} ${e.nonJieqi.day} ${e.nonJieqi.hour}<em class="nj-tag">非节气</em></div>`:""}
        <div class="ct-t4">命主 ${e.lifeMaster}${e.lifeMasterNote?`<span class="pp-dim" title="${t(e.lifeMasterNote)}">＊</span>`:""}　身主 ${e.bodyMaster}${e.bodyMasterNote?`<span class="pp-dim" title="${t(e.bodyMasterNote)}">＊</span>`:""}</div>
        <div class="ct-t4">命宫 ${e.soul.branch}　身宫 ${e.body.branch}　五行局 ${e.bureau.name}</div>
        <div class="ct-t4">子年斗君 ${e.doujun?e.doujun.zinian:"—"}　流年斗君 ${i&&i.doujun?i.doujun:"—"}</div>
        <div class="ct-t4">紫微 ${e.ziwei}　天府 ${e.tianfu}　${C==="da"?"大限命宫 "+tt[c]:C==="ln"?"流年命宫 "+tt[u]:"本命命宫 "+e.soul.branch}</div>
        ${C==="da"||C==="ln"?`<div class="ct-t4 pp-viewhua">${C==="da"?"大限":"流年"}四化　${(C==="da"?d.da:d.ln)&&Object.keys(C==="da"?d.da:d.ln).length?Object.entries(C==="da"?d.da:d.ln).map(([fe,xe])=>`${fe}化${xe}`).join("　"):'<span class="pp-dim">未飞四化</span>'}</div>`:""}
        <div class="pp-legend"><span class="pp-m lu">禄</span><span class="pp-m quan">权</span><span class="pp-m ke">科</span><span class="pp-m ji">忌</span><span>实心=生年四化　空心=大限/流年四化　箭头=自化　红框=命宫　浅底=三方四正</span></div>
      </div>`,pe=S=>{const C=S==="da"?`大限 ${r.ganzhi}`:S==="ln"&&i?`流年 ${i.ganzhi}`:"本命",L=(Ut(e)||"").split(" ")[0]||"";return`<div class="pp-cal"><b class="cal-sc"></b><span class="cal-sep">·</span><span>${C}</span>${L?`<span class="cal-sep">·</span><span>${e.input.year} ${L}</span>`:""}</div>`},X=(S,C,L)=>`<div class="pp-body ${S}" data-view="${L}" data-soul="${C}">${pe(L)}<div class="pp-grid">${_(C,L)}${D(C,L)}</div><div class="pp-detail"></div></div>`,U=e.changqu,J=U?`<div class="pp-chips">
      <span class="pp-chip">昌 ${U.wenchang.branch}（${U.wenchang.palace}）</span>
      <span class="pp-chip">曲 ${U.wenqu.branch}（${U.wenqu.palace}）</span>
      <span class="pp-chip">${U.relation}</span>
      <span class="pp-chip">入命三方 ${U.inSoulSanfang?"是":"否"}</span>
      <span class="pp-chip ${U.absorb.label==="杂"?"warn":"ok"}">吸收·${U.absorb.label}</span>
    </div>`:"",ae=(e.patterns||[]).length?`<div class="pp-chips">${e.patterns.map(S=>{const C=S.status==="broken"&&Array.isArray(S.breaks)&&S.breaks.length,L=`${S.evidence||""}${C?`；破格：${S.breaks.join("；")}`:""}`;return`<span class="pp-chip ${C?"broken":S.tone==="good"?"ok":S.tone==="bad"?"warn":""}" title="${t(L)}">${S.name}${C?"（破格）":""}</span>`}).join("")}</div>`:"",P=(e.daxianList||[]).length?`<div class="pp-chips">${e.daxianList.slice(0,8).map(S=>`<span class="pp-chip" title="${t(`${S.ganzhi} 宫干四化：`+S.mutagenHits.map(C=>`${C.star}化${C.type}→${C.palace||"未上盘"}`).join("、"))}">${S.branch} ${S.ages[0]}-${S.ages[1]}</span>`).join("")}</div>`:"",R=i&&i.mutagenHits&&i.mutagenHits.length?`<div class="pp-chips">${i.mutagenHits.map(S=>`<span class="pp-chip ${S.type==="忌"?"warn":S.type==="禄"?"ok":""}">${S.star}化${S.type}→${S.palace||"未上盘"}</span>`).join("")}</div>`:"",ne=e.zuoyao,y=ne?ne.placed&&ne.placed.length?`<div class="pp-sec"><div class="pp-sec-h">杂曜全表 · 已排 ${ne.placed.length} 颗（${ne.starTotal} 颗盘）</div>
        <div class="pp-chips">${ne.placed.map(S=>`<span class="pp-chip${S.inTemple?" ok":""}" title="${t(S.meaning||"")}">${t(S.name)} ${t(S.branch)}（${t(S.palace)}）${S.inTemple?"·庙":""}</span>`).join("")}</div>
        <details class="pp-zy"><summary>逐颗安星诀（${ne.placed.length} 条 · 出多处近代通行辑本并核，属通行说，不是《全书》原文）</summary><div class="pp-zy-v">${t(ne.verses).replace(/\n/g,"<br>")}</div></div></details>
        ${ne.skipped&&ne.skipped.length?`<div class="pp-zy-s">${ne.skipped.map(S=>t(S)).join("")}</div>`:""}</div>`:`<div class="pp-sec"><div class="pp-sec-h">杂曜 · 本盘 ${ne.starTotal} 颗（通行简盘）</div>
        <div class="pp-zy-s">开「杂曜全表」追加十二颗：解神·天巫·天月·阴煞（生月）／天官·天福·天厨（生年干）／蜚廉·天德·年解（生年支）／天才（命宫＋生年支）·天寿（身宫＋生年支）。${ne.skipped&&ne.skipped.length?`不另立：${ne.skipped.map(S=>t(S)).join("")}`:""}</div></div>`:"",Ue=e.flyChains?(()=>{const S=["禄","权","科","忌"].map(C=>{const L=e.flyChains[C];if(!L||!L.steps.length)return"";const fe=L.path.map($e=>String($e).replace(/宫$/,"")).join("→"),xe=L.steps.map($e=>`${$e.from}（${$e.fromStem}）化${C}${$e.star}→${$e.to}`).join("；");return`<span class="pp-chip ${C==="忌"?"warn":C==="禄"?"ok":""}" title="${t(xe)}">飞${C} ${t(fe)}${L.closed?"↺":""}</span>`}).join("");return S?`<div class="pp-chips">${S}</div>`:""})():"",Ce=e.flyComposite&&Array.isArray(e.flyComposite.labels)&&e.flyComposite.labels.length?`<div class="pp-chips">${e.flyComposite.labels.map(S=>{const C=/忌/.test(S)?"warn":/自化/.test(S)?"":"ok",L=we=>String(we).replace(/^.*?会/,"").replace(/^禄忌同宫/,"").replace(/自化$/,""),fe=(e.flyComposite.targets||[]).find(we=>we.palace===L(S)),xe=fe?fe.incoming.map(we=>`${we.from}化${we.type}${we.star}`).join("、"):e.flyComposite.note;return`<span class="pp-chip ${C}" title="${t(xe)}">三方四正 ${t(S)}</span>`}).join("")}</div>`:"",ze=e.flow,Te=ze?(()=>{const S=xe=>(xe.mutagenHits||[]).length?xe.mutagenHits.map(we=>`<i>${we.star}化${we.type}<em>→${we.palace||"未上盘"}</em></i>`).join(""):'<i class="dim">宫干无四化</i>',C=(xe,we,$e,h)=>`<div class="flow-row" data-t="${xe}"><b>${we}</b><span class="flow-p"><span class="flow-k">${$e.ganzhi||"—"}　落${$e.palace||"未上盘"}（${$e.branch}）</span>${h?`<em class="flow-same">${h}</em>`:""}</span><span class="flow-m">${S($e)}</span></div>`,fe=ze.day.branch===ze.month.branch?"（日数走满一圈，故同宫）":"";return`<div class="pp-flow">
        <div class="flow-row"><b>基准</b><span class="flow-p">${ze.asOf.solar}</span><span class="flow-m">农历 ${ze.asOf.lunar}　流年 ${ze.asOf.yearGanzhi}（斗君 ${ze.year.doujun}）</span></div>
        ${C("month",`流月 ${ze.month.index} 月`,ze.month)}
        ${C("day",`流日 ${ze.day.index} 日`,ze.day,fe)}
        ${C("hour",`流时 ${tt[ze.hour.hourIndex]}时`,ze.hour)}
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
      ${ze?'<input type="checkbox" id="ppm-t-month" class="pp-r"><input type="checkbox" id="ppm-t-day" class="pp-r"><input type="checkbox" id="ppm-t-hour" class="pp-r">':""}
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
      ${ze?`<div class="pp-modes pp-time">
        <label for="ppm-t-month">＋流月</label><label for="ppm-t-day">＋流日</label><label for="ppm-t-hour">＋流时</label>
        <span class="pp-soon">要落到这个月这几天，再往下一层</span>
      </div>`:""}
      <div class="pp-modes pp-schools">
        <label for="ppm-sc-sihe">四化</label><label for="ppm-sc-feixing">飞星</label><label for="ppm-sc-sanhe">三合</label>
      </div>
      ${X("ben",n,"ben")}
      ${X("da",c,"da")}
      ${X("ln",u,"ln")}
      ${(()=>{if(!z)return"";const S={禄:"rl",权:"rq",科:"rk",忌:"rj"},C=z.items.map(L=>`<i><em class="${S[L.type]||""}">${L.type}</em>${t(L.star)}<em>${t(L.branch||"?")}${L.palace?`·${t(L.palace)}`:""}</em></i>`).join("");return`<div class="pp-rigan"><b>日干${t(z.stem)}四化</b>${C}</div>`})()}      ${(()=>{if(!z)return"";const S={禄:"rl",权:"rq",科:"rk",忌:"rj"},C=z.items.map(L=>`<i><em class="${S[L.type]||""}">${L.type}</em>${t(L.star)}<em>${t(L.branch||"?")}${L.palace?`·${t(L.palace)}`:""}</em></i>`).join("");return`<div class="pp-rigan"><b>日干${t(z.stem)}四化</b>${C}</div>`})()}
      <div class="pp-zhlegend">自化图示　<span class="z-lu">${o._zhaMark("禄","本宫")}禄</span><span class="z-quan">${o._zhaMark("权","本宫")}权</span><span class="z-ke">${o._zhaMark("科","本宫")}科</span><span class="z-ji">${o._zhaMark("忌","本宫")}忌</span></div>
      <div class="pp-flywrap">${Ue}${Ce}</div>
      ${Te}
    </div>${J}${ae}${P}${R}${y}`};function xa(e){return e.length?e.map(n=>{const i=M[n.type]||"aux",p=n.brightness?`<em class="dt-br ${ke[n.brightness]||"mid"}">${n.brightness}</em>`:"",r=n.inTemple?'<em class="dt-br good">庙</em>':"",c=n.mutagen?`<i class="pp-m ${G[n.mutagen]}">${n.mutagen}</i>`:"";return`<span class="dt-st ${i}">${n.name}${p}${r}${c}</span>`}).join(""):'<span class="dt-empty">无</span>'}function Gt(e,n){const i=o._zw;if(!i)return"";const p=P=>i.palaces.find(R=>tt.indexOf(R.branch)===P),r=p(e)||i.palaces.find(P=>tt.indexOf(P.branch)===e);if(!r)return"";const c=tt.indexOf(r.branch),u=bt[Ie(n-c)],m=r.shensha||{},f=r.stars.filter(P=>P.type==="主星"),d=r.stars.filter(P=>P.type==="吉星"||P.type==="辅星"),x=r.stars.filter(P=>P.type==="煞星"),z=r.stars.filter(P=>!["主星","吉星","辅星","煞星"].includes(P.type)),w=(r.selfHua||[]).length?r.selfHua.map(P=>`<span class="dt-self">${ha(P.type,P.star||"本宫")}${t(P.star||"")}</span>`).join(""):'<span class="dt-empty">无</span>',A=[Ie(c+4),Ie(c+8),Ie(c+6)].map(P=>{const R=p(P),ne=bt[Ie(n-P)],y=R?R.stars.filter(Ce=>Ce.type==="主星").map(Ce=>Ce.name).join("、"):"",Ue=P===Ie(c+6)?"对宫":"三合";return`<span class="dt-st">${ne}[${tt[P]}]<b>${y||"无主星"}</b><em>${Ue}</em></span>`}).join(""),_=p(Ie(c+6)),D=_?_.stars.filter(P=>P.type==="主星"):[],pe=f.length?xa(f):`<span class="dt-empty">无主星</span><span class="dt-tri">　借对宫 <b>${D.length?D.map(P=>P.name).join("、"):"亦无主星"}</b></span>`,X=(P,R)=>`<div class="dt-dr"><span class="dt-k">${P}</span><div class="dt-v">${R}</div></div>`,U=bt.length,J=Ie(n-c),ae=bt.map((P,R)=>{const ne=Ie(c+(R-J+U)%U);return`<span class="dt-st">${bt[R]}[${tt[ne]}]</span>`}).join("");return`<div class="dt-dh">
        <b>${u}</b><span>${r.branch}宫 · ${r.ganzhi}</span>
        <span>大限 ${r.daxian.start}–${r.daxian.end} 虚岁</span>
        <span>小限起 ${r.xiaoxian.age} 岁（虚岁）</span>
        ${r.isBody?"<span>· 身宫</span>":""}
        <span class="dt-x" data-pp-close="1">收起</span>
      </div>
      ${X("主星",pe)}
      ${X("吉辅",xa(d))}
      ${x.length?X("煞星",xa(x)):""}
      ${z.length?X("杂曜",xa(z)):""}
      ${X("宫干四化",w)}
      ${X("十二神",`<span class="dt-tri">长生 ${m.changsheng||"—"}　博士 ${m.boshi||"—"}　将前 ${m.jiangqian||"—"}　岁前 ${m.suiqi||"—"}</span>`)}
      ${X("三方四正",`<span class="dt-tri">${A}</span>`)}
      ${X("太极转换",`<span class="dt-tri dt-taiji">以${u}[${r.branch}]立太极${ae}</span>`)}
      <div class="hint">三方四正在盘上已同步标出（浅红描边）。再点一次本宫可收起。</div>`}function Zt(e){e.querySelectorAll(".pp-cell.pp-sel,.pp-cell.pp-link").forEach(n=>{n.classList.remove("pp-sel"),n.classList.remove("pp-link")}),e.querySelectorAll('.pp-cell[aria-expanded="true"]').forEach(n=>n.setAttribute("aria-expanded","false"))}const rn={};function pn(e,n){Qt(e);const i=e.querySelector(".pp-grid");if(!i)return;const p=[n,(n+6)%12,(n+4)%12,(n+8)%12],r=f=>{const d=e.querySelector('.pp-cell[data-pi="'+f+'"]');if(!d)return null;const x=Number(d.style.gridRow),z=Number(d.style.gridColumn),w=Math.min(75,Math.max(25,(x-.5)*25));return z===1?[25,w]:[75,w]},c=p.map(r);if(c.some(f=>!f))return;const u=document.createElementNS("http://www.w3.org/2000/svg","svg");u.setAttribute("class","pp-sf"),u.setAttribute("viewBox","0 0 100 100"),u.setAttribute("preserveAspectRatio","none");const m=(f,d,x,z)=>{const w=document.createElementNS("http://www.w3.org/2000/svg","line");w.setAttribute("x1",f),w.setAttribute("y1",d),w.setAttribute("x2",x),w.setAttribute("y2",z),u.appendChild(w)};m(c[0][0],c[0][1],c[1][0],c[1][1]),m(c[1][0],c[1][1],c[2][0],c[2][1]),m(c[2][0],c[2][1],c[3][0],c[3][1]),m(c[3][0],c[3][1],c[0][0],c[0][1]);for(let f=0;f<4;f++){const d=document.createElementNS("http://www.w3.org/2000/svg","circle");d.setAttribute("cx",c[f][0]),d.setAttribute("cy",c[f][1]),d.setAttribute("r",f===0?.9:.7),f===0&&d.setAttribute("style","fill:var(--red);opacity:.85"),u.appendChild(d)}i.style.position="relative",i.appendChild(u)}function Qt(e){const n=e.querySelector("svg.pp-sf");n&&n.remove()}const va=["ppm-d-ss","ppm-d-sbg","ppm-d-zha","ppm-d-ages","ppm-d-sizhu","ppm-d-rigan","ppm-d-njq","ppm-d-tjz","ppm-d-small","ppm-d-shen","ppm-d-hua","ppm-d-sf","ppm-d-laiyin","ppm-d-zha-bold","ppm-d-bad-ink","ppm-d-bold","ppm-d-hs"],Ct={simple:["ppm-d-hua","ppm-d-shen"],std:["ppm-d-ss","ppm-d-sbg","ppm-d-zha","ppm-d-ages","ppm-d-sizhu","ppm-d-small","ppm-d-shen","ppm-d-hua","ppm-d-sf","ppm-d-laiyin"],expert:va.slice()};function ln(e,n){const i=Ct[e];if(!i||typeof document>"u")return!1;const p=n&&n.querySelector?n:document;return va.forEach(r=>{const c=p.querySelector("#"+r);c&&(c.checked=i.indexOf(r)>=0)}),p.querySelectorAll("[data-pp-preset]").forEach(r=>{r.classList.toggle("on",r.getAttribute("data-pp-preset")===e)}),!0}o.DISP_PRESETS=Ct,o.DISP_ALL=va,o.applyDispPreset=ln;function ea(){if(ea.done||typeof document>"u"||!document.addEventListener)return;ea.done=!0;const e=n=>{const i=n.closest(".pp-body");if(!i)return;const p=i.querySelector(".pp-detail");if(!p)return;if(n.classList.contains("pp-sel")){Zt(i),Qt(i),p.classList.remove("open"),p.innerHTML="";return}Zt(i);const r=Number(n.dataset.pi),c=Number(i.dataset.soul);pn(i,r),i.querySelectorAll(".pp-cell").forEach(m=>{const f=Number(m.dataset.pi);(f===Ie(r+4)||f===Ie(r+8)||f===Ie(r+6))&&m.classList.add("pp-link")}),n.classList.add("pp-sel"),n.setAttribute("aria-expanded","true"),p.innerHTML=Gt(r,c),p.classList.add("open")};document.addEventListener("click",n=>{const i=n.target,p=i&&i.closest?i.closest("[data-pp-preset]"):null;if(p){ln(p.getAttribute("data-pp-preset"),p.closest(".pp"));return}if(i&&i.closest&&i.closest("[data-pp-close]")){const c=i.closest(".pp-body");if(c){Zt(c),Qt(c);const u=c.querySelector(".pp-detail");u&&(u.classList.remove("open"),u.innerHTML="");return}}const r=i&&i.closest?i.closest(".pp-cell[data-pi]"):null;r&&e(r)}),document.addEventListener("keydown",n=>{if(n.key!=="Enter"&&n.key!==" ")return;const i=n.target&&n.target.closest?n.target.closest(".pp-cell[data-pi]"):null;i&&(n.preventDefault(),e(i))}),document.addEventListener("change",n=>{const i=n.target;if(!i||!i.id||va.indexOf(i.id)<0)return;const p=i.closest?i.closest(".pp"):null;p&&p.querySelectorAll("[data-pp-preset]").forEach(r=>r.classList.remove("on"))})}o.bindZiwei=ea,o._palaceDetailHTML=Gt,ea();function ut(e,n){const i=n||{},p=e.slice().sort((r,c)=>c.position-r.position);return i.plain?p.map(r=>`<div class="mp-hy-row hy-plain">
        <span class="mp-hy-nm">${r.name||Bt[r.position-1]}</span>
        ${jt(r.yinYang==="阳",r.moving)}
      </div>`).join(""):p.map(r=>{const c=r.yinYang==="阳",u=i.shiYing?r.position===i.shi?'<span class="mp-hy-sy">世</span>':r.position===i.ying?'<span class="mp-hy-sy">应</span>':"<span></span>":"<span></span>",m=r.moving?`<i class="mp-hy-mv" title="动爻">${c?"○":"×"}</i>`:'<i class="mp-hy-mv"></i>';return`<div class="mp-hy-row">
        ${u}
        <span class="mp-hy-nm">${r.name||Bt[r.position-1]}</span>
        <span class="mp-hy-ln">${jt(c,r.moving)}${m}</span>
        <span class="mp-hy-gz">${t(r.ganzhi||"")}</span>
        <span class="mp-hy-lq">${t(r.liuqin||"")}</span>
        <span class="mp-hy-ls">${t(r.liushen||"")}</span>
      </div>`}).join("")}o.liuyaoHTML=function(e){const n=(U,J,ae,P)=>`<div class="mp-hy-box">
      <div class="mp-hy-h"><b>${U}</b><span>${J}</span></div>
      <div class="mp-hy">${ut(P,{shiYing:!0,shi:ae.shi,ying:ae.ying})}</div>
    </div>`,i=n(`本卦 ${e.ben.name}`,`${e.ben.palace} · ${e.ben.palaceElement}`,e.ben,e.ben.lines),p=e.bian?n(`变卦 ${e.bian.name}`,`${e.bian.palace} · ${e.bian.palaceElement}`,e.bian,e.bian.lines):`<div class="mp-hy-box"><div class="mp-hy-h"><b>六爻安静</b><span>无动爻，不取变卦</span></div>
          <div class="pp-dim" style="font-size:12px;line-height:1.9">断卦以本卦卦辞与世应生克为主。</div></div>`,r=e.body&&Array.isArray(e.body.labels)?e.body.labels:[],c=r.length?`<div class="pp-chips">${r.map(U=>`<span class="pp-chip ${/伏吟/.test(U)||/反吟/.test(U)||/化退神/.test(U)?"warn":/六冲|散/.test(U)?"":"ok"}">${t(U)}</span>`).join("")}</div>`:'<div class="pp-chips"><span class="pp-chip">卦体无六冲、六合、伏吟、反吟</span></div>',u=e.useGod&&e.useGod.liuqin?e.useGod:null,m=u?`<div class="pp-chips">${u.labels.map(U=>`<span class="pp-chip ${/空亡|退神|受克|泄气|不上卦/.test(U)?"warn":/持世|化进|六合|得飞神生/.test(U)?"ok":""}">${t(U)}</span>`).join("")}</div>`:'<div class="pp-chips"><span class="pp-chip">用神未取（未指明所问之事）</span></div>',f=e.useGodStrength&&Array.isArray(e.useGodStrength.labels)?e.useGodStrength:null,d=f&&f.labels.length?`<div class="pp-chips">${f.labels.map(U=>`<span class="pp-chip ${/死|囚|月破|受日辰克|泄|耗/.test(U)?"warn":/旺|相|得日辰生|比和/.test(U)?"ok":""}">${t(U)}</span>`).join("")}</div>`:"",x=e.fushenAccess&&Array.isArray(e.fushenAccess.labels)?e.fushenAccess:null,z=x&&x.labels.length?`<div class="pp-chips">${x.labels.map(U=>`<span class="pp-chip ${/可出/.test(U)?"ok":/受压难出|有助有压/.test(U)?"warn":""}">伏神${t(U)}</span>`).join("")}</div>`:"",w=e.yingqi&&Array.isArray(e.yingqi.labels)?e.yingqi:null,A=w&&w.labels.length?`<div class="pp-chips">${w.labels.map(U=>`<span class="pp-chip ${/应期偏速/.test(U)?"ok":/应期待解/.test(U)?"warn":""}" title="只列地支，不出日期">${t(U)}</span>`).join("")}</div>`:"",_=e.jinTuiPower&&Array.isArray(e.jinTuiPower.labels)?e.jinTuiPower:null,D=_&&_.labels.length?`<div class="pp-chips">${_.labels.map(U=>`<span class="pp-chip ${/后劲足|退得缓/.test(U)?"ok":/有限|进得虚|退得实|月破|未定/.test(U)?"warn":""}">${t(U)}</span>`).join("")}</div>`:"",pe=e.hexStrength&&Array.isArray(e.hexStrength.labels)?e.hexStrength:null,X=pe&&pe.labels.length?`<div class="pp-chips">${pe.labels.map(U=>`<span class="pp-chip ${/死|囚|月破|冲空/.test(U)?"warn":/旺|相/.test(U)?"ok":""}">${t(U)}</span>`).join("")}</div>`:"";return o.briefHTML(e)+`<div class="pp" style="padding:14px">
      <div class="mp-mh-head">起卦 ${e.cast.notation.join("、")}（自下而上）　日辰 ${e.dayGanZhi.name}</div>
      <div class="mp-hy-wrap">${i}${p}</div>
      ${c}
      ${m}
      ${d}
      ${z}
      ${A}
      ${D}
      ${X}
    </div>`},o.meihuaHTML=function(e){const n=(A,_,D,pe,X)=>{const J=[...Ke[pe]||[0,0,0],...Ke[D]||[0,0,0]].slice().reverse().map(ae=>jt(!!ae,!1,"sm")).join("");return`<div class="mp-hexbox hb-mini">
        <div class="hb-h">${A}</div>
        <div class="hb-n">${_}</div>
        <div class="mp-mh-mini">${J}</div>
        <div class="hb-s">${X||`上${D} 下${pe}`}</div>
      </div>`},i=e.lines.slice().sort((A,_)=>_.position-A.position),p=i.slice(0,3),r=i.slice(3),c=e.moving>=4,u=(A,_,D,pe)=>`<div class="mp-trib">
      <div class="mp-trib-h">${A} ${Pa(_)}${_}${dn(_)}<span class="mp-tritag ${pe?"tritag-ti":"tritag-yong"}">${pe?"体":"用"}</span></div>
      <div class="mp-hy" style="gap:5px">${ut(D,{plain:!0})}</div>
    </div>`,m=`<div class="mp-hexbox">
      <div class="hb-h"><span>本卦</span><span>动 ${e.movingName}</span></div>
      <div class="hb-n">${e.ben.name}</div>
      ${u("上卦",e.ben.upper,p,!c)}
      ${u("下卦",e.ben.lower,r,c)}
      <div class="hb-s">${e.source}</div>
    </div>`,f=e.bodyUse.level,d=f.includes("凶")?"bad":f.includes("吉")?"good":"flat",x=`<div class="mp-mh-rel">
      <div><b>体</b>${e.bodyUse.body.trigram}（${e.bodyUse.body.element}）　<b>用</b>${e.bodyUse.use.trigram}（${e.bodyUse.use.element}）</div>
      <div><span class="mh-lv ${d}">${f}</span>　${e.bodyUse.relation}</div>
    </div>`,z=ta(e.cuo.name)||["",""],w=ta(e.zong.name)||["",""];return o.briefHTML(e)+`<div class="pp mp-mh">
      <div class="mp-mh-main">
        ${m}
        ${n("互卦",e.hu.name,e.hu.upper,e.hu.lower,"中藏之象")}
        ${n("变卦",e.bian.name,e.bian.upper,e.bian.lower,`动 ${e.movingName} 后`)}
        ${n("错卦",e.cuo.name,z[0],z[1],"六爻全变")}
        ${n("综卦",e.zong.name,w[0],w[1],"整卦倒转")}
      </div>
      ${x}
    </div>`};const Oa={乾为天:["乾","乾"],天风姤:["乾","巽"],天山遁:["乾","艮"],天地否:["乾","坤"],风地观:["巽","坤"],山地剥:["艮","坤"],火地晋:["离","坤"],火天大有:["离","乾"],坎为水:["坎","坎"],水泽节:["坎","兑"],水雷屯:["坎","震"],水火既济:["坎","离"],泽火革:["兑","离"],雷火丰:["震","离"],地火明夷:["坤","离"],地水师:["坤","坎"],艮为山:["艮","艮"],山火贲:["艮","离"],山天大畜:["艮","乾"],山泽损:["艮","兑"],火泽睽:["离","兑"],天泽履:["乾","兑"],风泽中孚:["巽","兑"],风山渐:["巽","艮"],震为雷:["震","震"],雷地豫:["震","坤"],雷水解:["震","坎"],雷风恒:["震","巽"],地风升:["坤","巽"],水风井:["坎","巽"],泽风大过:["兑","巽"],泽雷随:["兑","震"],巽为风:["巽","巽"],风天小畜:["巽","乾"],风火家人:["巽","离"],风雷益:["巽","震"],天雷无妄:["乾","震"],火雷噬嗑:["离","震"],山雷颐:["艮","震"],山风蛊:["艮","巽"],离为火:["离","离"],火山旅:["离","艮"],火风鼎:["离","巽"],火水未济:["离","坎"],山水蒙:["艮","坎"],风水涣:["巽","坎"],天水讼:["乾","坎"],天火同人:["乾","离"],坤为地:["坤","坤"],地雷复:["坤","震"],地泽临:["坤","兑"],地天泰:["坤","乾"],雷天大壮:["震","乾"],泽天夬:["兑","乾"],水天需:["坎","乾"],水地比:["坎","坤"],兑为泽:["兑","兑"],泽水困:["兑","坎"],泽地萃:["兑","坤"],泽山咸:["兑","艮"],水山蹇:["坎","艮"],地山谦:["坤","艮"],雷山小过:["震","艮"],雷泽归妹:["震","兑"]},Ha={乾:"金",兑:"金",离:"火",震:"木",巽:"木",坎:"水",艮:"土",坤:"土"},dn=e=>Ha[e]?` ${Ha[e]}`:"",ta=e=>Oa[e]||null;o.daliurenHTML=function(e){const n=e.sanChuan,i=(m,f)=>`<div class="mp-dl-sc-c">
      <div class="mp-dl-sc-k">${f}</div>
      <div class="mp-dl-sc-z">${m.zhi}</div>
      <div class="mp-dl-sc-j">${m.jiangFull||m.jiang}</div>
      <div class="mp-dl-sc-l">${m.liuQin}${m.xunKong?" · 空":""}</div>
    </div>`,p=`<div class="mp-dl-sc-c ge">
      <div class="mp-dl-sc-k">格局</div>
      <div class="mp-dl-sc-gn">${e.geJu.name}</div>
      <div class="mp-dl-sc-l">${e.geJu.detail}</div>
    </div>`,r=e.siKe.slice().map(m=>`<div class="mp-dl-sk-c">
      <div class="mp-dl-sk-k">${["一课","二课","三课","四课"][m.position-1]||m.position+"课"}</div>
      <div class="mp-dl-sk-s">${m.shang}</div>
      <div class="mp-dl-sk-x">${m.xia}</div>
      <div class="mp-dl-sk-r">${m.relation} · ${m.jiangFull||m.jiang}</div>
    </div>`).join(""),c=e.pan.map(m=>{const f=qe[m.di]||[1,1];return`<div class="mp-dl-pc" style="grid-row:${f[0]};grid-column:${f[1]}">
        <div class="tz">${m.tian}</div>
        <div class="dz">地盘 ${m.di}</div>
        <div class="jz">${m.jiangFull}</div>
      </div>`}).join(""),u=`<div class="mp-dl-c">
      <div class="dl-t1">${e.dayGanZhi}日　${e.hourZhi}时</div>
      <div class="dl-t2">${e.dayNight}贵 · 月将 ${e.yueJiang.name}${e.yueJiang.zhi} · 贵人${e.guiren.reverse?"逆":"顺"}行</div>
      <div class="dl-t3">${n.chu.zhi} → ${n.zhong.zhi} → ${n.mo.zhi}</div>
      <div class="dl-t2">节气 ${e.jieqi.name}${e.jieqi.time?" "+e.jieqi.time:""}</div>
    </div>`;return o.briefHTML(e)+`<div class="pp mp-dl">
      <div class="mp-dl-head">日 ${e.dayGanZhi}　时 ${e.hourZhi}（${e.dayNight}贵）　月将 ${e.yueJiang.name}${e.yueJiang.zhi}　节气 ${e.jieqi.name}　贵人${e.guiren.reverse?"逆":"顺"}行</div>
      <div class="mp-dl-sc">${i(n.chu,"初传")}${i(n.zhong,"中传")}${i(n.mo,"末传")}${p}</div>
      <div class="mp-dl-sk">${r}</div>
      <div class="mp-dl-pan2">${c}${u}</div>
      ${(e.shensha||[]).length?`<div class="mp-dl-ss"><b>神煞</b>${e.shensha.map(m=>`<span title="${t(m.note||"")}">${m.name}<i>${m.branch}</i></span>`).join("")}</div>`:""}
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
      </div>`).join(""),i=e.question?t(e.question):'<span class="pp-dim">（未填写，可在上方输入后重抽）</span>',p=(e.reading||[]).map(r=>`<p>${t(r)}</p>`).join("");return o.briefHTML(e)+`<div class="pp mp-tt">
      <div class="mp-tt-q"><b>所问</b>${i}</div>
      <div class="mp-tt-head">${e.spread}${e.castAt?`　·　抽牌于 ${e.castAt}`:""}</div>
      <div class="mp-tt-grid">${n}</div>
      <div class="mp-tt-read"><div class="mp-tt-rt">牌面解读</div>${p}</div>
      <div class="mp-tt-note"><div class="mp-tt-rt">你的记录</div>
        <textarea class="mp-tt-ta" rows="4" placeholder="写下判断或对照后的想法……（仅本页可见，不保存）"></textarea>
      </div>
      ${e.systemNote?`<div class="mp-tt-tip">${e.systemNote}</div>`:""}
      <div class="mp-tt-tip">塔罗用于自我觉察与娱乐，不作确定性预言。</div>
    </div>`},o.QIAN_CUP_SVG='<svg viewBox="0 0 96 124" role="presentation" focusable="false"><ellipse class="qn-shadow" cx="48" cy="118" rx="29" ry="5"/><rect class="qn-stick" x="33" y="8" width="7" height="50" rx="3" transform="rotate(-8 36 33)"/><rect class="qn-stick hot" x="43" y="2" width="7" height="58" rx="3" transform="rotate(2 46 31)"/><rect class="qn-stick" x="55" y="10" width="7" height="48" rx="3" transform="rotate(11 58 34)"/><path class="qn-body" d="M20 42h56l-5 64a4 4 0 0 1-4 4H29a4 4 0 0 1-4-4Z"/><ellipse class="qn-rim" cx="48" cy="42" rx="28" ry="8"/><text class="qn-zi" x="48" y="84" text-anchor="middle">签</text></svg>',o.qianOracleHTML=function(){return`<span class="mp-qn-o-cup" aria-hidden="true">${o.QIAN_CUP_SVG}</span><span class="mp-qn-o-tx"><b>轻点一下</b><i>摇一摇 · 抽今日福签</i></span>`},o.qianHTML=function(e){if(!e||e.system!=="qian"||!e.slip)return o.quickHTML(e);const n=e.slip,i={上上:"ss",上:"s",中:"z",平:"p"}[n.level]||"p",p=String(n.no).padStart(2,"0"),r=(e.history||[]).map((c,u)=>`<li class="mp-qn-h-row lv-${{上上:"ss",上:"s",中:"z",平:"p"}[c.level]||"p"}${u===0?" on":""}" title="${t(c.date)} ${t(c.weekday)} · ${t(c.level)} · ${t(c.title)}">
        <span class="mp-qn-h-d"><i class="mp-qn-h-l" aria-hidden="true"></i>${t(c.date.slice(5))}</span>
        <span class="mp-qn-h-t">${t(c.title)}</span>
      </li>`).join("");return o.briefHTML(e)+`<div class="pp mp-qn mp-qn-lv-${i}" aria-label="今日福签">
      <div class="mp-qn-stage">
        <div class="mp-qn-cup" aria-hidden="true">
          ${o.QIAN_CUP_SVG}
        </div>
        <div class="mp-qn-card">
          <div class="mp-qn-top">
            <span class="mp-qn-kicker">第 ${p} 签 · 共 ${t(n.total)} 支 · ${t(n.level)}</span>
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
    </div>`},o.guanyinOracleHTML=function(){return`<span class="mp-qn-o-cup" aria-hidden="true">${o.QIAN_CUP_SVG}</span><span class="mp-qn-o-tx"><b>轻点一下</b><i>摇一摇 · 抽一支灵签</i></span>`},o.guanyinHTML=function(e){if(!e||e.system!=="guanyin"||!e.slip)return o.quickHTML(e);const n=e.slip,i={上:"s",中:"z",下:"x"}[n.level]||"z",p=String(n.no).padStart(2,"0"),r=String(e.meta&&e.meta.question||"").trim(),c=(n.poem||[]).map(u=>`<span>${t(u)}</span>`).join("");return o.briefHTML(e)+`<div class="pp mp-qn mp-lq mp-lq-lv-${i}" aria-label="观音灵签">
      <div class="mp-qn-stage">
        <div class="mp-qn-cup" aria-hidden="true">
          ${o.QIAN_CUP_SVG}
        </div>
        <div class="mp-qn-card">
          <div class="mp-qn-top">
            <span class="mp-qn-kicker">第 ${p} 签 · 共 ${t(n.total)} 支 · ${t(n.level)}签 · ${t(n.palace)}</span>
            <span class="mp-qn-seal" aria-hidden="true">${t(n.level)}</span>
          </div>
          <h2 class="mp-qn-title">${t(n.title)}</h2>
          <p class="mp-qn-verse mp-lq-verse">${c}</p>
          ${n.omen?`<p class="mp-lq-omen">${t(n.omen)}</p>`:""}
          <div class="mp-qn-blk"><b>签意</b><p>${t(n.meaning)}</p></div>
          <div class="mp-qn-blk"><b>可为</b><p>${t(n.advice)}</p></div>
          <div class="mp-qn-chips">${(n.chips||[]).map(u=>`<span>${t(u)}</span>`).join("")}</div>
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
    </div>`};const cn=e=>{if(!e||!Array.isArray(e.pairs)||!e.pairs.length)return"";const i='<tr><th scope="col">一对</th><th scope="col">契合度</th>'+(e.pairs[0].dimensions||[]).map(u=>`<th scope="col">${t(u.label)}</th>`).join("")+"</tr>",p=e.pairs.map(u=>`<tr><th scope="row">${t(u.a)} × ${t(u.b)}</th><td>${u.total==null?"—":`${t(u.total)}/100`}<span class="mp-hp-lv">${t(u.level||"")}</span></td>`+(u.dimensions||[]).map(m=>`<td>${m.score>=0?"+":""}${t(m.score)}</td>`).join("")+"</tr>").join(""),r=e.spread>=3&&e.best?`最顺：<b>${t(e.best.a)} × ${t(e.best.b)}</b>（${t(e.best.total)}/100）`+(e.hardest?`；最需磨合：<b>${t(e.hardest.a)} × ${t(e.hardest.b)}</b>（${t(e.hardest.total)}/100）`:""):`三对分数接近（相差 ${t(e.spread)} 分），不排名`,c=e.focus&&e.focus.spread>=3?`<p>差异最大的一维：<b>${t(e.focus.label)}</b>（三对相差 ${t(e.focus.spread)} 分）</p>`:"";return`<div class="mp-hp-triple">
      <div class="mp-hp-ith">三方合盘 · 三对并列</div>
      <table><thead>${i}</thead><tbody>${p}</tbody></table>
      <p>${r}</p>${c}
      <p>${t(e.note||"")}</p>
    </div>`};o.hepanHTML=function(e){const n=(p,r)=>`<div class="mp-hp-side">
      <div class="mp-hp-who">${r}</div>
      <div class="mp-hp-gz">${p.pillars.join(" ")}</div>
      <div class="mp-hp-kv"><span>日主</span><b>${p.dayMaster}</b></div>
      <div class="mp-hp-kv"><span>日支</span><b>${p.dayBranch}</b></div>
      <div class="mp-hp-kv"><span>强弱</span><b>${p.strength||"—"}</b></div>
      <div class="mp-hp-kv"><span>喜用</span><b>${p.favor||"—"}</b></div>
    </div>`,i=e.dimensions.map(p=>`<div class="mp-hp-dim">
      <div class="mp-hp-dimh"><span>${p.label}</span><b class="${p.score>=10?"good":p.score<0?"bad":""}">${p.score>=0?"+":""}${p.score}</b></div>
      <div class="mp-hp-dimt">${p.text}</div>
    </div>`).join("");return o.briefHTML(e)+`<div class="pp mp-hp">
      <div class="mp-hp-head"><b>${e.score.level}</b><span>${e.score.total}/100</span></div>
      <div class="mp-hp-sides">${n(e.a,"你")}${n(e.b,"对方")}</div>
      <div class="mp-hp-dims">${i}</div>
      ${cn(e.triple)}
      <div class="mp-hp-notes">${e.notes.map(p=>`<p>${p}</p>`).join("")}</div>
    </div>`},o.qimenFactsHTML=function(e){if(!e||!e.palaces)return"";const n=(r,c)=>`<div class="relation__row"><dt>${t(r)}</dt><dd>${t(c)}</dd></div>`,i=r=>r&&["旺","相","休","囚","死"].filter(u=>Array.isArray(r[u])&&r[u].length).map(u=>`${u} ${r[u].join("、")}`).join("；")||"—";return`<dl class="relation mp-qm-facts" aria-label="奇门盘面事实">${[["局数",`${e.ju}${e.yuan?`（${e.yuan}）`:""}`],["节气",`${e.jieqi||"—"}${e.jieqiTime?`（${e.jieqiTime}）`:""}`],["四柱",`${e.siZhu?`${e.siZhu.year} ${e.siZhu.month} ${e.siZhu.day} ${e.siZhu.time}`:"—"}`],["值符",e.zhiFu?`${e.zhiFu.star} · ${e.zhiFu.gong}宫`:"—"],["值使",e.zhiShi?`${e.zhiShi.gate} · ${e.zhiShi.gong}宫`:"—"],["旬首",e.xunshou||"—"],["空亡",(e.kongWang||[]).join("")||"—"],["驿马",e.ma&&e.ma.zhi?`${e.ma.zhi}${e.ma.gong?`（${e.ma.gong}宫）`:""}`:"—"],["换局规则",e.juMethodNote||e.juMethod||"—"],["晚子时",e.lateZiHourMode==="next-day"?"23:00 后归次日":"23:00 后仍归当日"],["击刑",e.conditions&&e.conditions.jiXing&&e.conditions.jiXing.length?e.conditions.jiXing.map(r=>`${r.palace}宫${r.stem}`).join("、"):"本盘无"],["三奇入墓",e.conditions&&e.conditions.ruMu&&e.conditions.ruMu.length?e.conditions.ruMu.map(r=>`${r.palace}宫${r.stem}`).join("、"):"本盘无"],["六仪入墓",e.conditions&&e.conditions.liuYiRuMu&&e.conditions.liuYiRuMu.length?e.conditions.liuYiRuMu.map(r=>`${r.palace}宫${r.stem}`).join("、"):"本盘无"],["十干克应",[...e.palaces||[],e.centerPalace].filter(c=>c&&c.ganYing).map(c=>`${c.palace}宫 ${c.ganYing.tian}加${c.ganYing.di}「${c.ganYing.name}」`).join("；")||"—"],["月令",e.month&&e.month.branch?`${e.month.branch}（${e.month.element}）`:"—"],["门旺衰",i(e.states&&e.states.gate)],["星旺衰",i(e.states&&e.states.star)],["干旺衰",i(e.states&&e.states.stem)],["干宫生克",(()=>{const r=["干克宫","宫克干","干生宫","宫生干","比和"],c={};for(const u of e.palaces||[]){const m=u.stemRelation||null;!m||m.type==="unknown"||!u.tianPan||(c[m.type]=c[m.type]||[]).push(u.tianPan)}return r.filter(u=>c[u]).map(u=>u+" "+c[u].join("、")).join("；")||"—"})()]].map(([r,c])=>n(r,c)).join("")}</dl>`};const Ra=[["4","9","2"],["3","5","7"],["8","1","6"]];o.qimenHTML=function(e){const n={};for(const p of e.palaces)n[p.palace]=p;const i=p=>{if(p==="5")return`<div class="pp-qm-cell center">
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
        <div class="pp-qm-bot"><span class="dim">${r.ganYing?t(`${r.ganYing.tian}加${r.ganYing.di} ${r.ganYing.name}`):""}</span></div>
      </div>`};return o.briefHTML(e)+`<div class="pp mp-qm">
      <div class="mp-qm-head">
        <b>${e.ju}</b>
        <span>${e.siZhu.year} ${e.siZhu.month} ${e.siZhu.day} ${e.siZhu.time}</span>
        <span>节气 ${e.jieqi}（${e.jieqiTime}）</span>
        <span>值符 ${e.zhiFu.star}（${e.zhiFu.gong}宫）　值使 ${e.zhiShi.gate}（${e.zhiShi.gong}宫）</span>
        <span>旬首 ${e.xunshou}　空亡 ${e.kongWang.join("")||"—"}　驿马 ${e.ma.zhi||"—"}</span>
      </div>
      <div class="mp-qm-grid">${Ra.map(p=>p.map(i).join("")).join("")}</div>
      <div class="mp-qm-legend">上＝九星　中＝天盘干／八门　下＝地盘干／宫号　角落＝八神</div>
      <div class="mp-qm-rules">${e.rules.map(p=>`<p>${p}</p>`).join("")}</div>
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
    </div>`).join(""),p=r=>(e.interactions||[]).filter(c=>c.who===r).map(c=>`<li><b class="m-${c.mutagen}">${c.mutagen}</b>${c.star}：本命${c.ownPalace} → 对方${c.landingPalace||"盘外"}${c.strong?"<i>（强）</i>":""}</li>`).join("");return o.briefHTML(e)+`<div class="pp mp-hp">
      <div class="mp-hp-head"><b>${e.score.level}</b><span>${e.score.total}/100　紫微合盘</span></div>
      <div class="mp-hp-sides">${n(e.a,"你")}${n(e.b,"对方")}</div>
      <div class="mp-hp-dims">${i}</div>
      <div class="mp-hp-inter">
        <div><div class="mp-hp-ith">你的四化 落在对方</div><ul>${p("你")||"<li>无</li>"}</ul></div>
        <div><div class="mp-hp-ith">对方的四化 落在你</div><ul>${p("对方")||"<li>无</li>"}</ul></div>
      </div>
      ${cn(e.triple)}
      <div class="mp-hp-notes">${e.notes.map(r=>`<p>${r}</p>`).join("")}</div>
    </div>`},o.curveHTML=function(e){const n=e&&e.dayun&&Array.isArray(e.dayun.list)?e.dayun.list:[],i=e&&Array.isArray(e.liunian)?e.liunian:[];if(n.length<2)return"";const p=I=>typeof I=="number"&&isFinite(I)?I:0,r=I=>I.luck?p(I.luck.score):0,c=4.2,u=-2.2,m=p(e.dayun.startAge&&e.dayun.startAge.years),f=n.length?n[n.length-1].startAge+10:m+80,d=i.map(I=>p(I.age)).filter(I=>I>0),x=Math.min(m,...d.length?d:[m]),z=Math.max(f,...d.length?d:[f]),w=Math.max(1,z-x),A=640,_=190,D={t:14,r:16,b:26,l:30},pe=A-D.l-D.r,X=_-D.t-D.b,U=I=>D.l+(I-x)/w*pe,J=I=>D.t+X-(Math.max(u,Math.min(c,I))-u)/(c-u)*X,P=[{from:1.2,to:c,cls:"b-good"},{from:.55,to:1.2,cls:"b-good"},{from:-.8,to:.55,cls:"b-flat"},{from:-1.45,to:-.8,cls:"b-bad"},{from:u,to:-1.45,cls:"b-bad"}].map(I=>`<rect class="cv-band ${I.cls}" x="${D.l}" y="${J(I.to).toFixed(1)}" width="${pe}" height="${(J(I.from)-J(I.to)).toFixed(1)}"/>`).join(""),R=10/w*pe,ne=[];n.forEach((I,he)=>{const Ve=p(I.startAge),He=r(I),vt=Math.max(D.l,U(Ve)),ft=Math.min(D.l+pe,U(Ve+10));ne.push(`${vt.toFixed(1)},${J(He).toFixed(1)}`),ne.push(`${ft.toFixed(1)},${J(He).toFixed(1)}`)});const y=ne.length?`<polyline class="cv-dy" points="${ne.join(" ")}"/>`:"",Ue=ne.length?`<polygon class="cv-dyfill" points="${D.l},${(D.t+X).toFixed(1)} ${ne.join(" ")} ${(D.l+pe).toFixed(1)},${(D.t+X).toFixed(1)}"/>`:"",Ce=i.filter(I=>I.luck&&typeof I.luck.score=="number").map(I=>({x:U(p(I.age)),y:J(p(I.luck.score)),y0:p(I.year),gz:I.ganzhi,tier:I.luck.tier,v:p(I.luck.score),age:p(I.age)})),ze=Ce.length>1?`<polyline class="cv-ln" points="${Ce.map(I=>`${I.x.toFixed(1)},${I.y.toFixed(1)}`).join(" ")}"/>`:"",Te={大吉:"var(--lu)",吉:"var(--lu)",平:"var(--muted)",忌:"var(--red)",大忌:"var(--red)"},S=Ce.length?Math.min(...Ce.map(I=>I.y0)):null,C=Ce.map(I=>`<circle class="cv-dot${I.y0===S?" now":""}" cx="${I.x.toFixed(1)}" cy="${I.y.toFixed(1)}" fill="${Te[I.tier]||"var(--muted)"}"><title>${t(`${I.y0}年（${I.age}岁）${I.gz}　${I.tier} ${I.v}`)}</title></circle>`).join(""),L=`<line class="cv-ax zero" x1="${D.l}" y1="${J(0).toFixed(1)}" x2="${D.l+pe}" y2="${J(0).toFixed(1)}"/><line class="cv-ax" x1="${D.l}" y1="${D.t}" x2="${D.l}" y2="${D.t+X}"/>`,fe=w>60?10:5,xe=[];for(let I=Math.ceil(x/fe)*fe;I<=z;I+=fe)xe.push(`<text class="cv-lbl age" x="${U(I).toFixed(1)}" y="${(D.t+X+13).toFixed(1)}" text-anchor="middle">${I}岁</text>`);const we=`<text class="cv-lbl" x="${(D.l-5).toFixed(1)}" y="${(J(2.4)+3).toFixed(1)}" text-anchor="end">吉</text><text class="cv-lbl" x="${(D.l-5).toFixed(1)}" y="${(J(0)+3).toFixed(1)}" text-anchor="end">平</text><text class="cv-lbl" x="${(D.l-5).toFixed(1)}" y="${(J(-1.8)+3).toFixed(1)}" text-anchor="end">忌</text>`,$e=n.slice().sort((I,he)=>r(he)-r(I)),h=$e[0],Z=$e[$e.length-1],T=h&&r(h)>.55?`<text class="cv-lbl" x="${U(p(h.startAge)+5).toFixed(1)}" y="${(J(r(h))-5).toFixed(1)}" text-anchor="middle">▲${h.startAge}岁 ${h.luck.tier}</text>`:"",j=Z&&r(Z)<-.8?`<text class="cv-lbl" x="${U(p(Z.startAge)+5).toFixed(1)}" y="${(J(r(Z))+11).toFixed(1)}" text-anchor="middle">▼${Z.startAge}岁 ${Z.luck.tier}</text>`:"",ge=`<div class="cv-legend">
      <span><i style="background:var(--quan)"></i>大运（阶梯，一步十年）</span>
      <span><i style="background:var(--ke)"></i>流年（逐年折线）</span>
      <span>绿带＝吉　灰带＝平　红带＝忌</span>
    </div>`,Se=`<div class="cv-tip">曲线只呈现引擎已给出的行运评分（${u} ~ ${c}），不预测具体事件；档位与依据见下方「大运 / 流年」各节。悬停看逐年详情。</div>`;return`<div class="mp-curve">
      <div class="mp-curve-h"><b>人生运势曲线</b><span>${x}–${z} 岁（虚岁）　${e.dayun.rule}，${m} 岁起运${e.dayun.jiao&&e.dayun.jiao.at?`，交运 ${e.dayun.jiao.at}`:""}</span></div>
      <svg viewBox="0 0 ${A} ${_}" role="img" aria-label="人生运势曲线：${x} 到 ${z} 岁的大运与流年评分走势">
        ${P}${L}${Ue}${y}${ze}${C}${xe.join("")}${we}${T}${j}
      </svg>
      ${ge}${Se}
    </div>`},o.trendChart=function(e){const n=e&&Array.isArray(e.points)?e.points:[];if(n.length<2)return"";const i=e&&Array.isArray(e.segments)?e.segments:[],p=h=>typeof h=="number"&&isFinite(h)?h:0,r=720,c=322,u={t:34,r:46,b:66,l:36},m=r-u.l-u.r,f=c-u.t-u.b,d=n.length,x=m/d,z=h=>u.l+(h+.5)*x,w=h=>u.t+f-Math.max(0,Math.min(100,h))/100*f,A=Math.max(1.1,Math.min(10,x*.62)),_=h=>p(h.score),D=u.t+f,pe=D+20,X=22,J=`klclip${(()=>{let h=2166136261;const Z=T=>{const j=String(T??"");for(let ge=0;ge<j.length;ge++)h^=j.charCodeAt(ge),h=Math.imul(h,16777619)};Z(d),Z(n[0]&&n[0].age),Z(n[d-1]&&n[d-1].age);for(const T of n)Z(T&&T.score);return(h>>>0).toString(36)})()}`,ae=i.map((h,Z)=>{const T=Math.max(0,h.startAge-1),j=Math.min(d-1,h.endAge-1);if(j<T)return"";const ge=u.l+T*x,Se=Math.max(.6,(j-T+1)*x),he=Z%2===1?`<rect class="kl-band" x="${ge.toFixed(1)}" y="${u.t}" width="${Se.toFixed(1)}" height="${f}"/><rect class="kl-stripband" x="${ge.toFixed(1)}" y="${pe}" width="${Se.toFixed(1)}" height="${X}"/>`:"",Ve=Z===0?"":`<line class="kl-segline" x1="${ge.toFixed(1)}" y1="${u.t}" x2="${ge.toFixed(1)}" y2="${D}"/>`,He=Math.min(Math.max(u.l+(T+j+1)/2*x,u.l+22),u.l+m-22);return he+Ve+`<text class="kl-seg" x="${He.toFixed(1)}" y="${(pe+15).toFixed(1)}" text-anchor="middle">${t(h.ganZhi)}</text>`}).join(""),P=[0,25,50,75,100].map(h=>`<line class="kl-grid${h===50?" mid":""}" x1="${u.l}" y1="${w(h).toFixed(1)}" x2="${u.l+m}" y2="${w(h).toFixed(1)}"/><text class="kl-lbl" x="${u.l-6}" y="${(w(h)+3).toFixed(1)}" text-anchor="end">${h}</text>`).join(""),R=n.map((h,Z)=>{const T=h.kline||{},j=p(T.open),ge=p(T.close),Se=Math.min(100,p(T.high)),I=Math.max(0,p(T.low)),he=ge>=j,Ve=w(j),He=w(ge),vt=Math.min(Ve,He),ft=Math.max(.8,Math.abs(Ve-He)),yt=z(Z),ma=`${h.age}岁（${h.year}年 ${h.ganZhi}）${ge}分${h.dayunGanZhi?` · ${h.dayunGanZhi}运`:""}`;return`<g class="kl-c${he?" up":" down"}"><title>${t(ma)}</title><line x1="${yt.toFixed(2)}" y1="${w(Se).toFixed(1)}" x2="${yt.toFixed(2)}" y2="${w(I).toFixed(1)}"/><rect x="${(yt-A/2).toFixed(2)}" y="${vt.toFixed(1)}" width="${A.toFixed(2)}" height="${ft.toFixed(1)}" rx="0.7"/></g>`}).join(""),ne=h=>{const Z=[];for(let T=0;T<d;T++){if(T+1<h)continue;let j=0;for(let ge=T+1-h;ge<=T;ge++)j+=_(n[ge]);Z.push({i:T,v:j/h})}return Z},y=h=>ne(h).map((Z,T)=>`${T?"L":"M"}${z(Z.i).toFixed(1)} ${w(Z.v).toFixed(1)}`).join(" "),Ue=(h,Z)=>{const T=ne(h);if(!T.length)return"";const j=T[T.length-1];return{cls:Z,y:w(j.v),text:`<text class="kl-ma-lbl ${Z}" x="${u.l+m+5}" y="${w(j.v).toFixed(1)}" text-anchor="start">${j.v.toFixed(0)}</text>`}},Ce=Ue(10,"m10"),ze=Ue(5,"m5"),Te=(()=>{if(!ze||!Ce)return`${Ce?Ce.text:""}${ze?ze.text:""}`;let h=ze.y,Z=Ce.y;if(Math.abs(h-Z)<10){const T=Math.min(h,Z),j=Math.max(h,Z);h=T-6,Z=j+6}return`<text class="kl-ma-lbl m10" x="${u.l+m+5}" y="${Z.toFixed(1)}" text-anchor="start">${ne(10).slice(-1)[0].v.toFixed(0)}</text><text class="kl-ma-lbl m5" x="${u.l+m+5}" y="${h.toFixed(1)}" text-anchor="start">${ne(5).slice(-1)[0].v.toFixed(0)}</text>`})();let S=n[0],C=n[0];for(const h of n)_(h)>_(S)&&(S=h),_(h)<_(C)&&(C=h);const L=(h,Z,T)=>{const j=n.indexOf(h),ge=z(j),Se=w(_(h)),I=Math.min(Math.max(ge,u.l+26),u.l+m-26),he=Z==="hi"?Se-8<u.t+6?14:T:Se+12>u.t+f-2?-8:T;return`<g class="kl-mark ${Z}"><circle cx="${ge.toFixed(1)}" cy="${Se.toFixed(1)}" r="2"/><circle class="ring" cx="${ge.toFixed(1)}" cy="${Se.toFixed(1)}" r="4.6"/><text x="${I.toFixed(1)}" y="${(Se+he).toFixed(1)}" text-anchor="middle">${h.age}岁 ${_(h)}</text></g>`},fe=d>60?10:5,xe=n.filter(h=>h.age%fe===0).map(h=>`<text class="kl-lbl age" x="${z(n.indexOf(h)).toFixed(1)}" y="${(D+14).toFixed(1)}" text-anchor="middle">${h.age}</text>`).join(""),we=`<text class="kl-lbl axis" x="${u.l}" y="${(c-6).toFixed(1)}">年龄（虚岁）</text><text class="kl-lbl axis" x="${u.l+m}" y="${(c-6).toFixed(1)}" text-anchor="end">每岁一分 · 满分 100</text>`;return`<div class="mp-kline-fig">
      <svg viewBox="0 0 ${r} ${c}" role="img" aria-label="人生K线：1 到 ${d} 岁的逐年评分蜡烛图">
        <defs><clipPath id="${J}"><rect x="${u.l}" y="${u.t}" width="${m}" height="${f}"/></clipPath></defs>
        ${ae}${P}
        <g clip-path="url(#${J})">
          ${R}
          <path class="kl-ma m10" d="${y(10)}"/><path class="kl-ma m5" d="${y(5)}"/>
        </g>
        ${Te}
        ${L(S,"hi",-8)}${L(C,"lo",12)}
        ${xe}${we}
      </svg><div class="kl-legend"><span><i class="up"></i>阳线：比上一岁高</span><span><i class="down"></i>阴线：比上一岁低</span><span><i class="m5"></i>5 年均线</span><span><i class="m10"></i>10 年均线</span><span>虚线＝大运交界</span></div></div>`},o.trendHTML=function(e,n){if(!e)return"";const i=!(n&&n.brief===!1),p=o.trendChart(e);if(!p)return o.quickHTML(e);const r=Array.isArray(e.segments)?e.segments:[],c=e.highlights&&typeof e.highlights=="object"?e.highlights:{},u=e.meta||{},m=u.strength||{},f=r.map(P=>`<span class="kl-chip">${t(P.ganZhi)}<em>${P.startAge}–${P.endAge}</em></span>`).join(""),d=(Array.isArray(c.best)?c.best:[]).map(P=>`<div class="kl-hl hi">${t(P)}</div>`).join(""),x=(Array.isArray(c.worst)?c.worst:[]).map(P=>`<div class="kl-hl lo">${t(P)}</div>`).join(""),z=u.boundaryNote?`<div class="mp-kline-note">${t(u.boundaryNote)}</div>`:c.suppressed?`<div class="mp-kline-note">${t(c.suppressed)}</div>`:"",w=Array.isArray(e.points)?e.points:[],A=P=>typeof P.score=="number"&&isFinite(P.score)?P.score:0,_=w.map(A),D=_.length?_.reduce((P,R)=>P+R,0)/_.length:0,pe=_.length?Math.max(..._)-Math.min(..._):0,X=r.map(P=>{const R=w.filter(ne=>ne.age>=P.startAge&&ne.age<=P.endAge).map(A);return{ganZhi:P.ganZhi,v:R.length?R.reduce((ne,y)=>ne+y,0)/R.length:0}}).filter(P=>P.v>0).sort((P,R)=>R.v-P.v),U=!!(m.boundary||c.suppressed),J=[`<span><em>全段均值</em><b>${D.toFixed(0)}</b></span>`];!U&&X.length&&(J.push(`<span><em>最好大运</em><b class="hi">${t(X[0].ganZhi)} ${X[0].v.toFixed(0)}</b></span>`),J.push(`<span><em>最差大运</em><b class="lo">${t(X[X.length-1].ganZhi)} ${X[X.length-1].v.toFixed(0)}</b></span>`)),J.push(`<span><em>波动幅度</em><b>${pe.toFixed(0)}</b></span>`);const ae=`<div class="kl-stats">${J.join("")}</div>`;return(i?o.briefHTML(e):"")+`<section class="mp-kline" aria-label="人生K线结果">
      <div class="mp-kline-h"><h2 class="mp-kline-title">人生 K 线</h2><span>${t(u.birth||"")}　日主 ${t(u.dayMaster||"")}　${t(m.level||"")}${m.score?`（${m.score}）`:""}</span></div>
      ${p}
      ${ae}
      ${f?`<div class="kl-segs">${f}</div>`:""}
      ${d||x?`<div class="kl-hls">${d}${x}</div>`:""}
      ${z}
      <div class="mp-kline-tip">逐岁分数由大运与流年十神按固定表确定性计分（1–100），只表五行力量的顺逆，不预测具体事件；横轴岁数为虚岁（出生当年计 1 岁），与全解流年表的周岁列相差 1 岁属正常；旺衰落在换档阈值附近时，不出高低年份结论。</div>
    </section>`},o.chengguHTML=function(e){if(!e)return"";const n=e.weights||{},i=e.song||{},p=["year","month","day","hour"].map(m=>{const f=n[m]||{label:"",qian:0},d=String(f.label||"").split(" ")[0]||"",x=String(f.label||"").split(" ")[1]||"";return`<div class="cg-cell"><em>${t(d)}</em><b>${t(x)}</b></div>`}).join(""),r=String(i.text||""),c=r?r.replace(/[。]$/,"").split("；").map((m,f)=>`<span>${t(m)}${f===0?"；":"。"}</span>`).join(""):"",u=e.verdict&&e.verdict.band?e.verdict.band:"";return`<section class="mp-cg" aria-label="称骨结果">
      <div class="mp-cg-h"><b>称骨</b><span>${t(e.lunar&&e.lunar.text?e.lunar.text:"")}</span></div>
      <div class="mp-cg-w">${p}</div>
      <div class="mp-cg-tot"><em>骨重合计</em><b>${t(e.total&&e.total.label?e.total.label:"")}</b>${u?`<i>${t(u)}</i>`:""}</div>
      <div class="mp-cg-song"><div class="mp-cg-song-h">称骨歌 · ${t(e.total&&e.total.label?e.total.label:"")}</div>
        <div class="mp-cg-verse">${c||'<span class="mp-cg-miss">该骨重未见通行本歌诀</span>'}</div>
        <div class="mp-cg-plain"><em>释义</em>${t(i.plain||"")}</div></div>
      ${e.verdict&&e.verdict.text?`<div class="mp-cg-band"><em>分档</em>${t(e.verdict.text)}</div>`:""}
      <div class="mp-cg-note">骨重与歌诀为通行本口径（各版本歌诀有异文，断句标点已统一）；男女同表，本盘只收一套歌诀，旧本另有女命歌诀此处不另出；释义为白话自撰，只作字面直解，属民俗娱乐参考，不构成命运断言。</div>
    </section>`},o.nameHTML=function(e){if(!e)return"";const n={木:"wood",火:"fire",土:"earth",金:"metal",水:"water"},i=d=>d==="未收录"?'<span class="mp-nm-el">未收录</span>':`<span class="mp-nm-el wx-${n[d]||"earth"}">${t(d)}</span>`,p=(d,x)=>`<div class="mp-nm-h"><b>${t(d)}</b>${x?`<i>${t(x)}</i>`:""}</div>`;if(e.action==="generate"){const d=e.bazi&&e.bazi.favorable?e.bazi.favorable.join("、"):"",x=(e.candidates||[]).map(z=>{const w=z.wuge&&z.wuge.available?(()=>{const _=z.wuge.rows.filter(X=>X.level==="吉").length,D=z.wuge.rows.filter(X=>X.level==="凶").length;return`<span class="mp-nm-fit${D===0&&_>=4?" ok":D>=2?" no":""}" title="${t(z.wuge.summary)}">五格 ${_}/5 吉</span>`})():"",A=z.phonetics&&z.phonetics.available?`<span class="mp-nm-fit${z.phonetics.level==="拗口"?" no":z.phonetics.level==="顺口"?" ok":""}" title="${t((z.phonetics.issues||[]).map(_=>_.text).join("；"))}">${t(z.phonetics.level)}</span>`:"";return`<div class="mp-nm-c"><b>${t(z.name)}</b><span class="mp-nm-els">${z.chars.map(_=>i(_.element)).join("")}${w}${A}</span><em>${t(z.chars.map(_=>_.char+"·"+_.meaning).join("　"))}</em></div>`}).join("");return`<section class="mp-nm" aria-label="候选名">
        ${p("候选名",`姓 ${e.surname}（${e.gender}）${d?`　喜用 ${d}`:""}`)}
        <div class="mp-nm-cand">${x}</div>
        <div class="mp-nm-note">${(e.notes||[]).map(z=>"※ "+t(z)).join("<br>")}</div>
      </section>`}const r=(e.chars||[]).map(d=>{const x=d.favorable===!0?'<span class="mp-nm-fit ok">合喜用</span>':d.favorable===!1?'<span class="mp-nm-fit no">不合喜用</span>':'<span class="mp-nm-fit">不判</span>',z=d.source==="user"?"用户指定":d.source==="lib"?"字库":"未收录",w=d.suggest&&d.suggest.length?`<div class="mp-nm-sug"><b>可换</b>${d.suggest.map(A=>`<span class="wx-${n[A.element]||"earth"}">${t(A.char)}（${t(A.element)}）</span>`).join("")}</div>`:"";return`<div class="mp-nm-row"><div class="mp-nm-ch">${t(d.char)}</div>
        <div class="mp-nm-b"><div class="mp-nm-t">${i(d.element)}<span>${t(z)}</span>${x}</div>
        <div class="mp-nm-m">${t(d.meaning)}</div>${w}</div></div>`}).join(""),c=e.bazi?`<div class="mp-nm-m">八字：${t(e.bazi.dayMaster&&e.bazi.dayMaster.stem?`${e.bazi.dayMaster.stem}（${e.bazi.dayMaster.element}）`:String(e.bazi.dayMaster||""))}　${t(e.bazi.strength?`${e.bazi.strength.level}（${e.bazi.strength.score}）`:"")}　喜用 ${t((e.bazi.favorable||[]).join("、"))}</div>
         <div class="mp-nm-m">${t(e.bazi.basis||"")}</div>`:"",u=d=>d==="吉"?"is-ok":d==="半吉"?"is-half":"is-bad",m=e.wuge&&e.wuge.available?`<div class="mp-nm-wu">
          <div class="mp-nm-wu-h"><b>五格</b><i>康熙笔画 · 通行本 81 数理</i></div>
          <div class="mp-nm-wu-rows">${e.wuge.rows.map(d=>`<div class="mp-nm-wu-c ${u(d.level)}"><em>${t(d.key)}</em><b>${d.strokes}</b><i>${t(`${d.level} · ${d.name}`)}</i></div>`).join("")}</div>
          <div class="mp-nm-m">笔画：${e.wuge.strokes.map(d=>`${t(d.char)}${d.strokes}${d.source==="user"?"（指定）":""}`).join(" ＋ ")}</div>
          <div class="mp-nm-m">三才：${t(e.wuge.sancai.text)}</div>
        </div>`:`<div class="mp-nm-wu"><div class="mp-nm-wu-h"><b>五格</b><i>这一版算不了</i></div><div class="mp-nm-m">${t(e.wuge?e.wuge.reason:"未算")}</div></div>`,f=e.phonetics&&e.phonetics.available?`<div class="mp-nm-ph"><b>音韵</b><span class="mp-nm-ph-lv${e.phonetics.level==="顺口"?" ok":e.phonetics.level==="拗口"?" bad":" warn"}">${t(e.phonetics.level)}</span><em>${t(e.phonetics.chars.map(d=>`${d.py}${d.tone}`).join(" "))}　声调 ${t(e.phonetics.tonePattern)}${(e.phonetics.alt||[]).length?`　又读 ${t(e.phonetics.alt.map(d=>`${d.char} ${d.py}${d.tone}`).join("、"))}`:""}</em>${(e.phonetics.issues||[]).map(d=>`<span class="mp-nm-ph-i">${t(d.text)}</span>`).join("")}</div>`:`<div class="mp-nm-ph"><b>音韵</b><em>${t(e.phonetics?e.phonetics.reason:"未算")}</em></div>`;return`<section class="mp-nm" aria-label="名字评估">
      ${p(e.fullName||"",`字库 ${e.stats&&e.stats.libSize?e.stats.libSize:""} 字${e.stats&&e.stats.unknown?`　未收录 ${e.stats.unknown}`:""}`)}
      ${r}
      ${c}
      ${m}
      ${f}
      <div class="mp-nm-verd">${t(e.verdict||"")}</div>
      <div class="mp-nm-note">${(e.notes||[]).map(d=>"※ "+t(d)).join("<br>")}</div>
    </section>`},o.briefHTML=function(e){return e?e.brief?o.summaryHTML(e.brief):o.factHeadHTML(e.factHead):""},o.oneLineHTML=function(e,n){if(!e||!e.strength||!e.strength.level)return"";const i=n||{},p=i.life||null,r=i.marriage||null,c=e.dayMaster||{},u=e.pillars&&e.pillars.month&&e.pillars.month.branch||"",m=`${c.stem||""}${c.element||""}${e.strength.level}${u?`，生${u}月`:""}`,f=[],d=p&&p.career&&p.career.type&&p.career.type.label;if(d&&f.push(`事业偏${String(d).split("、")[0]}`),p&&p.wealth&&p.wealth.tier){const A=String(p.wealth.tier).split("（")[0];f.push(A==="平"?"财平":`财是${A}`)}const x=r&&r.types&&r.types[0];x&&x.label&&f.push(`婚缘${String(x.label).replace(/型$/,"")}`);const z=r&&r.windows?r.windows.filter(A=>!A.past)[0]:null;return z&&f.push(`最可能动在 ${z.year} 年（周岁 ${z.age}）`),`<section aria-label="一眼看" style="margin:10px 0 0;padding:9px 12px;border-left:3px solid var(--gold)"><p style="margin:0;line-height:1.65">${f.length?`<h2 class="mp-yiyan-h">一眼看</h2>　${t(m)}：${t(f.join("；"))}。`:`${t(m)}。`}</p></section>`},o.summaryHTML=function(e){if(!e||!e.lead)return"";const n=(e.sections||[]).map(r=>`<div class="mp-br-sec"><b>${t(r.h)}</b><p>${t(r.t)}</p></div>`).join(""),i=e.advice&&e.advice.length?`<div class="mp-br-adv"><b>可以试着做的</b><ul>${e.advice.map(r=>`<li>${t(r)}</li>`).join("")}</ul></div>`:"",p=e.chips&&e.chips.length?`<div class="mp-br-chips">${e.chips.map(r=>`<span>${t(r)}</span>`).join("")}</div>`:"";return`<section class="mp-br" aria-label="先说结论">
      <div class="mp-br-h"><b>${t(e.title||"先看这一张")}</b>${p}</div>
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
    </section>`},o.baziHTML=function(e,n){const i=[["year","年柱"],["month","月柱"],["day","日柱"],["hour","时柱"]].filter(([v])=>e.pillars[v]),p={year:"年",month:"月",day:"日",hour:"时"},r={木:"wood",火:"fire",土:"earth",金:"metal",水:"water"},c={比肩:"tg-bi",劫财:"tg-bi",食神:"tg-shi",伤官:"tg-shi",偏财:"tg-cai",正财:"tg-cai",七杀:"tg-guan",正官:"tg-guan",偏印:"tg-yin",正印:"tg-yin"},u=v=>`<span class="tg ${c[v]||""}">${v}</span>`,m=v=>`<span class="wx-${r[v]||"earth"}">${mt(v)}${v}</span>`,f=v=>`<span class="ss-s ${v.luck||"neutral"}" title="${t(`${v.cat} · ${v.via}查${v.target} ｜ ${v.rule}`)}">${v.name}</span>`,d=(v,F)=>`<tr><td class="bz-lbl">${v}</td>${i.map(([Le])=>`<td data-c="${p[Le]}">${F(e.pillars[Le],Le)}</td>`).join("")}</tr>`,x=`<thead><tr><th scope="col" aria-label="项目"></th>${i.map(([v,F])=>`<th scope="col"${v==="day"?' class="bz-hdr-day"':""}>${F}</th>`).join("")}</tr></thead>`,z={寅:"木",卯:"木",巳:"火",午:"火",申:"金",酉:"金",亥:"水",子:"水",辰:"土",戌:"土",丑:"土",未:"土"},w={木:"火",火:"土",土:"金",金:"水",水:"木"},A={木:"土",土:"水",水:"火",火:"金",金:"木"},_=z[e.pillars.month.branch]||"土",D=["木","火","土","金","水"],pe=v=>v===_?"旺":w[_]===v?"相":w[v]===_?"休":A[v]===_?"囚":"死",X=`<tr><td class="bz-lbl">五行</td><td class="bz-wxs" colspan="${i.length}">${["旺","相","休","囚","死"].map(v=>{const F=D.find(Le=>pe(Le)===v)||_;return`<i><b class="wx-${r[F]}">${F}</b><em>${v}</em></i>`}).join("")}</td></tr>`,U=[d("十神",(v,F)=>F==="day"?`<span class="bz-zhuri">${e.input.gender==="male"?"元男":"元女"}</span>`:v.stemTenGod?u(v.stemTenGod):'<span class="pp-dim">—</span>'),d("天干",v=>`<span class="bz-big ${"wx-"+r[v.stemElement]}">${v.stem}</span>`),d("地支",v=>`<span class="bz-big ${"wx-"+r[v.branchElement]}">${v.branch}</span>`),d("藏干",v=>v.hidden.map(F=>`<i class="bz-cg wx-${r[F.element]}">${F.stem}·${F.element}</i>`).join("")),d("支神",v=>v.hidden.map(F=>u(F.tenGod)).join("<br>")),d("纳音",v=>v.nayin),d("空亡",v=>`<span class="pp-dim">${v.kongwang.join("")}</span>`),d("地势",v=>v.dishi),d("自坐",v=>v.zizuo),d("神煞",v=>v.shenshaDetail&&v.shenshaDetail.length?`<span class="pp-ss">${v.shenshaDetail.map(f).join("")}</span>`:'<span class="pp-dim">—</span>'),X].join(""),J=Object.entries(e.wuxing).map(([v,F])=>`<span class="pp-chip wx-${r[v]}">${mt(v)}${v} ${F}</span>`).join(""),ae=e.frame||{},P=v=>v==="大吉"||v==="吉"?"ok":v==="大忌"||v==="忌"?"warn":"",R=(v,F)=>F?`<div class="pp-sec"><div class="pp-sec-h">${v}</div>${F}</div>`:"",ne=ae.patternScore,y=ne?`<div class="pp-tl pp-dim" title="${t(ne.detail||"")}">成格分 ${ne.grade?`${t(ne.grade)}　${ne.score}/100`:"外格不评分"}　${t(ne.verdict||"")}</div>`:"",Ue=ae.geju&&ae.geju.length?`
      <div class="pp-tl">${ae.primary?`主格 <b>${t(ae.primary.name)}</b>　${t(ae.primary.evidence)}`:""}</div>
      <div class="pp-chips">${ae.geju.map(v=>{const F=v.status==="破格",Le=v.status==="待定"||v.status==="假从",te=`${v.evidence||""}${Array.isArray(v.breaks)&&v.breaks.length?`；破：${v.breaks.join("；")}`:""}`;return`<span class="pp-chip ${F?"broken":Le?"warn":""}" title="${t(te)}">${t(v.name)}<i class="pp-drel">${t(v.kind)}${v.status?`·${t(v.status)}`:""}</i></span>`}).join("")}</div>${y}`:"",Ce=(()=>{const v=Array.isArray(ae.yongshen&&ae.yongshen.neutral)?ae.yongshen.neutral:[],F=new Set(ae.yongshen&&ae.yongshen.neutralTenGods||[]);return`${(ae.yongshen&&ae.yongshen.avoidTenGods||[]).filter(te=>!F.has(te)).map(te=>`<span class="pp-chip warn">${t(te)}</span>`).join("")}${[...F].map(te=>`<span class="pp-chip neu" title="局中分量近零，按中性偏忌看">${t(te)}</span>`).join("")}${v.length?`<span class="pp-chip neu" title="忌神中全局不足 0.5 分的那几行；仍在忌里参与行运评分">中性偏忌 ${v.map(te=>`${t(te.element)} ${t(te.weight)} 分`).join("、")}</span>`:""}`})(),ze=ae.yongshen?`
      <div class="pp-tl">喜 ${ae.yongshen.favor.map(m).join("")}　忌 ${ae.yongshen.avoid.map(m).join("")}　<span class="pp-dim">${t(ae.yongshen.method)}</span></div>
      <div class="pp-chips">${ae.yongshen.favorTenGods.map(v=>`<span class="pp-chip ok">${t(v)}</span>`).join("")}${Ce}</div>
      ${(ae.yongshen.disputed||[]).length?`<div class="pp-tl pp-dim">有争议：${ae.yongshen.disputed.map(v=>`${t(v.element)}（扶抑为${t(v.favorRole)}·${t(v.favorVerb)}，${t(v.climate)}盘调候忌${t(v.element)}）`).join("、")}　保留在喜用，不列入忌</div>`:""}
      ${ae.yongshen.combination?`<div class="pp-tl">组合取舍（官杀该制还是该化）</div><div class="pp-chips">${ae.yongshen.combination.rows.map(v=>`<span class="pp-chip ${/忌|慎用|耗身/.test(v.action)?"warn":/^(用|可化|可用)/.test(v.action)?"ok":"neu"}" title="${t(v.note)}">${t(v.role)} ${t(v.action)}</span>`).join("")}</div>`:""}
      <div class="pp-tl pp-dim">${t(ae.yongshen.detail)}</div>`:"",Te=e.climate||ae.yongshen&&ae.yongshen.climate||null,S=Te?(()=>{const v=Math.max(2,Math.min(98,Math.round(((Number(Te.temp)||0)+3)/6*100))),F=Te.need?`<em>调候取</em><b>${t(Te.need.stem+Te.need.element)}</b>`:"<em>气候平和</em>",Le=!!(ae.yongshen&&Array.isArray(ae.yongshen.disputed))&&ae.yongshen.disputed.some(dt=>dt.element===Te.avoidElement),te=Te.need?`<em>忌</em><b>${t(Te.avoidElement)}</b>${Le?'<span class="pp-dim">（有争议）</span>':""}`:"",at=(Te.evidence||[]).length?`<em>依据</em><span>${t(Te.evidence.join("、"))}</span>`:"",Ge=Te.priority==="调候优先"?'<span class="mp-cli-p">调候优先</span>':'<span class="mp-cli-p">扶抑为主</span>',Ze=e.frame&&e.frame.yongshen&&e.frame.yongshen.qt,wt=Ze?`<div class="mp-qt">
          <div class="mp-qt-h"><b>穷通宝鉴</b><span>${t(Ze.label)}</span></div>
          <div class="mp-qt-y"><em>用神</em>${Ze.yong.map((dt,st)=>`<b class="${st===0?"first":""}">${t(dt)}</b>`).join("")}<em>首取 ${t(Ze.primary)}</em></div>
          <div class="mp-qt-q" title="${t(Ze.quote)}">「${t(Ze.quote)}」<span>第 ${Ze.chapter} 章${Ze.truncated?" · 首段更长，摘句下略":""}${Ze.note?" · "+t(Ze.note):""}</span></div>
        </div>`:"";return`<section class="mp-cli" aria-label="寒暖燥湿">
        <div class="mp-cli-h"><b>寒暖燥湿</b><span class="mp-cli-k">${t(Te.label||"")}</span>${Ge}</div>
        <div class="mp-cli-bar" title="寒 ← → 热"><i style="left:${v}%"></i></div>
        <div class="mp-cli-axis"><span>寒</span><span>平</span><span>热</span></div>
        <div class="mp-cli-row">${F}${te}${at}</div>
        <div class="mp-cli-narr">${t(Te.narration||"")}</div>
        ${wt}
      </section>`})():"",C=ae.godStats?`<div class="pp-chips">${Object.entries(ae.godStats.groups).map(([v,F])=>`<span class="pp-chip">${v} ${F}</span>`).join("")}</div>`:"",L=e.dayun.list.map(v=>{const F=v.luck||null;return`<span class="pp-chip ${F?P(F.tier):""}" title="${t(`${v.fromDate?`${v.fromDate} 交运；`:""}${F?`${F.tier} ${F.score}｜${(F.reasons||[]).join("；")}`:""}`)}">${v.startAge} ${v.ganzhi}${v.relations&&v.relations.length?` <i class="pp-drel">${v.relations.join("")}</i>`:""}${F?` ${F.tier}`:""}</span>`}).join(""),fe=e.liunian&&e.liunian.length?`<div class="pp-chips">${e.liunian.slice(0,8).map(v=>{const F=v.luck||null,Le=v.suiyun&&Array.isArray(v.suiyun.signals)?v.suiyun.signals:[],te=Le.length?`｜${Le.map(at=>at.detail).join("；")}`:"";return`<span class="pp-chip ${F?P(F.tier):""}" title="${t(F?`${F.tier} ${F.score}｜${(F.reasons||[]).join("；")}${te}`:te.replace(/^｜/,""))}">${v.year} ${v.ganzhi}${F?` ${F.tier}`:""}</span>`}).join("")}</div>`:"",xe=(e.liunian||[]).filter(v=>v.suiyun&&Array.isArray(v.suiyun.signals)&&v.suiyun.signals.length),we=e.suiyunClassic,$e=we?`<div class="pp-dim pp-sy-src" title="${t(we.plain||"")}">《${t(we.bookName||"")}·${t(we.chapter||"")}》「${t(we.quote||"")}」</div>`:"",h=xe.length?`<div class="pp-tl pp-dim">岁运提示（只标干支变动，不判吉凶）</div><div class="pp-chips">${xe.map(v=>`<span class="pp-chip" title="${t(`${v.suiyun.signals.map(F=>F.detail).join("；")}｜${v.suiyun.note||""}`)}">${v.year} ${t(v.suiyun.signals.map(F=>`${F.type}${(F.type.startsWith("流年")||F.type.startsWith("大运"))&&F.target?`·${F.target}`:""}`).join("/"))}</span>`).join("")}</div>${$e}`:"",Z=e.strength&&e.strength.boundary&&e.strength.boundary.near&&e.strength.boundary.nearest?`<span class="pp-chip warn" title="${t(e.strength.boundary.plain||"")}">临界·离${t(e.strength.boundary.nearest.to)} ${e.strength.boundary.nearest.gap} 分</span>`:"",T=e.strength?`<div class="pp-str">日主强弱：<b>${e.strength.level}</b>${e.strength.score}${Z}　<span class="pp-dim">${e.strength.detail}</span></div>`:"",j=e.strength&&e.strength.branchStructure,ge=j?(()=>{const v=j.branches.map(Ge=>`${t(Ge.label)}${t(Ge.branch)}<i class="pp-drel">·${t(Ge.camp)}</i>${j.placeholderHour&&Ge.key==="hour"?'<span class="pp-dim">占位</span>':""}`).join(" "),F=j.odd&&j.odd.length?`<span class="pp-st-odd">异类 ${j.odd.map(Ge=>`${t(Ge.label)}${t(Ge.branch)}（${Ge.weight}分）`).join("、")}</span>`:'<span class="pp-st-odd">无异类</span>',Le=j.congProb!=null?`　从格 ${t(j.congRange)}`:"　不套从格概率",te=j.balance||{},at=te.branch?`　支 ${te.branch.A}:${te.branch.B}　合干 ${te.total?`${te.total.A}:${te.total.B}`:"—"}`:"";return`<div class="pp-struct" title="${t(`${j.method}；${j.note}`)}"><span class="pp-st-code">${t(j.code)}</span>${v}　${F}${Le}${at}<span class="pp-dim">　静态结构，只作标注，不改上面的旺衰评分</span></div>`})():"",Se=e.relations&&Array.isArray(e.relations.anhe)?e.relations.anhe:[],I=Se.length?`<div class="pp-anhe" title="${t(e.relations.anheNote||"")}"><b>暗合</b>${Se.map(v=>t(v)).join("　")}<span class="pp-dim">　另列，不并入上面的合冲刑害；${Se.length===1?"只一对，按口径可忽略":`共 ${Se.length} 对`}</span></div>`:"",he=e.shensha&&e.shensha.groups||[],Ve=he.length?`
      <div class="pp-ssx">
        <div class="ssx-h"><b>神煞全览</b><span>共 ${e.shensha.count} 见 · ${he.length} 类 · 悬停看查法</span></div>
        ${he.map(v=>`<div class="pp-ssg"><span class="ssg-gt">${v.cat}</span><span class="ssg-gi">${v.items.map(F=>`<span class="pp-ssi ${F.luck||"neutral"}" title="${t(`${F.via}查${F.target} ｜ ${F.rule}`)}">${F.name}<em>${F.pillars.map(Le=>p[Le]||"").join("")}</em></span>`).join("")}</span></div>`).join("")}
        <div class="ssx-h" style="border-top:none;padding-top:4px;margin-top:4px">神煞只作参考，吉凶仍须看格局、旺衰与行运。</div>
      </div>`:"",He=n&&n.marriage,vt=He?(()=>{const v=He,F=(v.windows||[]).map(te=>`<span class="mp-mar-y${te.past?" past":""}" title="${t(`${te.ganzhi}年 · ${te.dayun?te.dayun+"运 · ":""}${(te.reasons||[]).join("；")}`)}">${te.year}<em>${te.verdictText?`${te.verdictText}·`:""}周岁 ${te.age}</em></span>`).join("");return`<section class="mp-mar" aria-label="婚姻">
        <div class="mp-mar-h"><b>婚姻</b><i class="mp-mar-tag">${t(v.type&&v.type.label||"")}</i></div>
        <div class="mp-mar-yrs">${F||'<span class="pp-dim">20–45 岁未见明显动婚年份</span>'}</div>
        ${F?'<div class="mp-mar-key">成＝明确落定（定关系 / 见家长 / 结婚）；散＝断裂或异地；动＝只被引动，方向未定</div>':""}
        <ol class="mp-mar-lines">${(v.lines||[]).map(te=>`<li>${t(te)}</li>`).join("")}</ol>
        <details class="mp-mar-b"><summary>依据与口径</summary><div>${t(v.basis||"")}</div></details>
      </section>`})():"",ft=n&&n.life,yt=ft?(()=>{const v=ft,F=[["career","事业",v.career],["wealth","财运",v.wealth],["study","学业",v.study],["health","健康",v.health],["children","子女",v.children],["kin","六亲",v.kin]].filter(te=>te[2]&&Array.isArray(te[2].lines)&&te[2].lines.length);if(!F.length)return"";const Le=(te,at,Ge)=>`<div class="mp-life-f" data-face="${te}"><b>${t(at)}</b>${Ge.lines.map(Ze=>`<p>${t(Ze)}</p>`).join("")}</div>`;return`<section class="mp-life" aria-label="人生六面">
        <div class="mp-life-h"><b>人生六面</b><i class="mp-life-tag">事业 · 财运 · 学业 · 健康 · 子女 · 六亲</i></div>
        <div class="mp-life-grid">${F.map(([te,at,Ge])=>Le(te,at,Ge)).join("")}</div>
        <details class="mp-life-b"><summary>口径</summary><div>六面共用同一套原料（十神权重、用神喜忌、大运流年），各自口径见每段末尾说明。属规则化读法，不是对具体事件的断言。</div></details>
      </section>`})():"",ma=n&&n.chenggu,lt=ma?(()=>{const v=ma,F=["year","month","day","hour"].map(te=>{const at=v.weights&&v.weights[te]||{label:""};return`<span class="mp-bzcg-w">${t(String(at.label).split(" ")[0])} <b>${t(String(at.label).split(" ")[1]||"")}</b></span>`}).join(""),Le={上上:"band-top",中上:"band-good",中平:"band-mid",中下:"band-weak",下下:"band-low"}[v.verdict&&v.verdict.band]||"band-mid";return`<section class="mp-bzcg open" aria-label="袁天罡称骨">
        <div class="mp-bzcg-h"><b>袁天罡称骨</b><i class="mp-bzcg-tag">民俗参考</i></div>
        <div class="mp-bzcg-hero"><b>${t(v.total&&v.total.label||"")}</b><span class="mp-bzcg-bandchip ${Le}">${t(v.verdict&&v.verdict.band||"")}</span></div>
        <div class="mp-bzcg-lunar">${t(v.lunar&&v.lunar.text||"")}</div>
        <div class="mp-bzcg-ws">${F}</div>
        ${v.song&&v.song.text?`<div class="mp-bzcg-song">「${t(v.song.text)}」</div>`:""}
        ${v.song&&v.song.plain?`<div class="mp-bzcg-plain"><em>释义</em>${t(v.song.plain)}</div>`:""}
        ${v.verdict&&v.verdict.text?`<div class="mp-bzcg-band">${t(v.verdict.text)}</div>`:""}
        <div class="mp-bzcg-note">称骨为通行本口径的民俗参考，与上方四柱旺衰是两套独立口径，互不推导。</div>
      </section>`})():"";return o.briefHTML(e)+o.oneLineHTML(e,n)+`<div class="pp" style="padding:12px">
      <table class="pp-bz">${x}<tbody>${U}</tbody></table>
      <div class="mp-bzcg-note">行名（十神 / 藏干 / 纳音 / 空亡 / 地势 / 自坐 / 神煞）是命理术语，白话对照见解读区「名词解释」。</div>
      ${e.hourUnknown?'<div class="pp-warn" role="note">时柱暂缺：只排年/月/日三柱，起运与交运按日估算。时柱按正午暂算，涉及时柱的结论仅供参考。</div>':""}
      <div class="pp-rel"><div><b>天干</b>${e.relations&&e.relations.stems.length?e.relations.stems.join(" · "):"—"}</div>
      <div><b>地支</b>${e.relations&&e.relations.branches.length?e.relations.branches.join(" · "):"—"}</div></div>
      ${T}
      ${ge}
      ${I}
      ${R("格局",Ue)}
      ${R("用神",ze)}
      ${vt}
      ${yt}
      ${S}
      ${Array.isArray(e.classics)&&e.classics.length?`<section class="mp-cl" aria-label="古籍原文">
        <div class="mp-cl-h"><b>古籍原文</b><span>照录通行本，释义为白话自撰</span></div>
        ${e.classics.map(v=>`<div class="mp-cl-e">
          <div class="mp-cl-t"><b>${t(({ziping:"子平真诠",ditian:"滴天髓",sanming:"三命通会"}[v.book]||v.book)+"·"+v.chapter)}</b></div>
          <div class="mp-cl-q">「${t(v.quote)}」</div>
          <div class="mp-cl-p">${t(v.plain)}</div>
        </div>`).join("")}
      </section>`:""}
      ${R("五行与十神",`<div class="pp-chips">${J}</div>${C}`)}
      ${R("大运",`${o.curveHTML(e)}<div class="pp-chips">${L}</div>`)}
      ${fe?R("流年",fe+h):""}
      ${e.palaces?R("胎命身",`<div class="pp-chips">
        <span class="pp-chip" title="${t(e.palaces.taiyuan.note)}">胎元 ${t(e.palaces.taiyuan.ganzhi)}</span>
        ${e.palaces.taixi?`<span class="pp-chip" title="${t(e.palaces.taixi.note)}">胎息 ${t(e.palaces.taixi.ganzhi)}</span>`:""}
        ${e.palaces.minggong?`<span class="pp-chip" title="${t(e.palaces.minggong.note)}">命宫 ${t(e.palaces.minggong.ganzhi)}</span>`:""}
        ${e.palaces.shengong?`<span class="pp-chip" title="${t(e.palaces.shengong.note)}">身宫 ${t(e.palaces.shengong.ganzhi)}</span>`:""}
        ${!e.palaces.minggong||!e.palaces.shengong?'<span class="pp-chip" title="命宫与身宫由生月与生时支合数定宫；时柱暂缺，这两宫不排">命宫·身宫 时柱暂缺不排</span>':""}
      </div>`):""}
      ${Ve}
      ${lt}
      <div style="margin-top:8px;font-size:12px;color:var(--muted)">上一节 ${e.jieqi.previous.name} ${e.jieqi.previous.time}　下一节 ${e.jieqi.next.name} ${e.jieqi.next.time}　${e.dayun.rule}，${e.dayun.startAge.years}岁起运${e.dayun.jiao&&e.dayun.jiao.at?`（交运 ${e.dayun.jiao.at}，${e.dayun.jiao.frame}）`:""}${e.dayun.startAgeExact&&Number.isInteger(e.dayun.startAgeExact.years)?`　精确 ${e.dayun.startAgeExact.years}年${e.dayun.startAgeExact.months}月${e.dayun.startAgeExact.days}天${e.dayun.startAgeExact.hours}时（截断到日时；上面是四舍五入到月）`:""}</div>
    </div>`};const Da={natal:"命盘解析",divination:"卦象解析",card:"牌阵解析"},aa={同向:"good",有张力:"watch",互补:"alt"},ya=e=>`<div class="mp-cross">${e.map(n=>{const i=aa[n.stance]||"plain";return`<div class="mp-cross-row">
      <div class="mp-cross-h"><span class="mp-cross-l">${t(n.label)}</span><span class="mp-cross-tag t-${i}">${t(n.stance||"—")}</span></div>
      <div class="mp-cross-b">
        <div class="mp-cross-cell"><b>八字</b><span>${t(n.bazi||"—")}</span></div>
        <div class="mp-cross-cell"><b>紫微</b><span>${t(n.ziwei||"—")}</span></div>
      </div>
      ${n.note?`<div class="mp-cross-note">${t(n.note)}</div>`:""}
    </div>`}).join("")}</div>`,na={positive:["偏顺","good"],negative:["偏卡","watch"],mixed:["两头都有","alt"],undetermined:["暂难定向","plain"]},mn={high:"高",medium:"中",low:"低"},ia={木:"木",火:"火",土:"土",金:"金",水:"水"};o.envRatio=function(){try{if(typeof location<"u"&&location.search){const e=/[?&]env=(\d{1,3})/.exec(location.search);if(e)return Math.max(0,Math.min(100,Number(e[1])))}if(typeof localStorage<"u"){const e=localStorage.getItem("mp-env-ratio");if(e!==null&&e!=="")return Math.max(0,Math.min(100,Number(e)))}}catch{}return 100},o.envFor=function(e,n){const i=e&&e.envelope;if(!i||n&&n.envelope===!1)return null;const p=o.envRatio();if(p>=100)return i;if(p<=0)return null;const r=typeof window<"u"&&(window.Engine||window.__PP&&window.__PP.Engine)||null;return r&&typeof r.pickVariant=="function"?r.pickVariant(i.meta&&i.meta.chart_id,p)==="envelope"?i:null:i},o.envelopeHeadHTML=function(e){if(!e||!e.verdict||!e.verdict.headline)return"";const n=e.verdict,[i,p]=na[n.direction]||na.undetermined,r=(e.evidence||[]).length,c=(e.factors||[]).length,u=(e.conflicts||[]).length,m=`按 ${r} 条盘面事实、${c} 条关键因素推出来的${u?`；其中 ${u} 处各家有分歧，已在文末标明`:""}。把握说的是这套规则推得有多一致，不是这件事实际发生的概率。`;return`<div class="mp-env-head">
      <h2 class="mp-env-kicker">结论</h2>
      <div class="mp-env-hl">${t(n.headline)}</div>
      <div class="mp-env-row">
        <span class="mp-env-dir t-${p}">${t(i)}</span>
        <details class="mp-env-confq">
          <summary class="mp-env-conf">把握 ${t(mn[n.confidence]||"中")}</summary>
          <div class="mp-env-confq-body">${t(m)}</div>
        </details>
        ${e.degraded?'<span class="mp-env-deg">已简化</span>':""}
      </div>
      ${n.condition?`<div class="mp-env-cond">${t(n.condition)}</div>`:""}
    </div>`},o.envelopeHTML=function(e){if(!e||!Array.isArray(e.factors)||!e.factors.length)return"";const n=new Map((e.evidence||[]).map(m=>[m.id,m])),i=e.factors.map((m,f)=>{const d=(m.evidence_refs||[]).map(w=>n.get(w)).filter(Boolean),x=d.length?`<details class="mp-env-why"><summary>为什么</summary><div class="mp-env-why-body">${d.map(w=>`<div class="mp-env-ev"><b>${t(w.label)}</b><span>${t(w.detail)}</span></div>`).join("")}</div></details>`:"",z=m.duplicate_count?`<span class="mp-env-dup">另有 ${m.duplicate_count} 处同义表述已并入</span>`:"";return`<div class="mp-env-f-row">
        <div class="mp-env-f-no">${f+1}</div>
        <div class="mp-env-f-main">
          <div class="mp-env-f-top"><b>${t(m.name)}</b><span class="mp-env-f-state">${t(m.state)}</span>${z}</div>
          <div class="mp-env-f-impact">${t(m.impact)}</div>
          ${x}
        </div>
      </div>`}).join(""),p=(e.timeline||[]).length?`<div class="mp-env-tl">${e.timeline.map(m=>`<div class="mp-env-tl-row"><span class="mp-env-tl-w">${t(m.window)}</span>${m.pace?`<span class="mp-env-tl-p">${t(m.pace)}</span>`:""}${m.note?`<span class="mp-env-tl-n">${t(m.note)}</span>`:""}</div>`).join("")}</div>`:"",r=(e.advice||[]).length?`<div class="mp-env-adv"><h3 class="mp-env-adv-h">怎么做</h3><ol>${e.advice.map(m=>`<li>${t(m)}</li>`).join("")}</ol></div>`:"",c=e.risk?`<div class="mp-env-risk"><h3 class="mp-env-risk-h">留意</h3>${t(e.risk)}</div>`:"",u=(e.conflicts||[]).length?`<details class="mp-env-cf"><summary>流派说明（${e.conflicts.length} 条）</summary><div class="mp-env-cf-body">${e.conflicts.map(m=>`<div class="mp-env-cf-item"><b>${t(m.topic)}</b>${(m.views||[]).map(f=>`<div class="mp-env-cf-view"><span>${t(f.school)}</span>${t(f.stance)}</div>`).join("")}${m.note?`<em>${t(m.note)}</em>`:""}</div>`).join("")}</div></details>`:"";return`<div class="mp-env">
      <h2 class="mp-env-sec-h">关键几点</h2>
      <div class="mp-env-f">${i}</div>
      ${p}${r}${c}${u}
    </div>`},o.interpretHTML=function(e,n){if(!e||!(e.dimensions&&e.dimensions.length||e.sections&&e.sections.length)&&!e.error&&!e.answer)return"";const p=!!(n&&n.folded),r=(e.dimensions||[]).map((h,Z)=>`<div class="mp-it-dim${h.focused?" focus":""}">
      <div class="mp-it-dh"><span class="mp-it-dno">${Z+1}</span><span class="mp-it-dlabel">${t(h.label)}</span>${h.focused?'<span class="mp-it-focus">最贴近你的问题</span>':""}${h.confidence?`<span class="mp-it-conf c-${t(h.confidence)}" title="这一维推演的稳定程度，不是这件事发生的概率">把握 ${t(h.confidence)}</span>`:""}</div>
      ${h.plain?`<div class="mp-it-dplain">${t(h.plain)}</div>`:""}
      <div class="mp-it-dtext">${t(h.text)}</div>
      ${h.evidence&&h.evidence.length?`<details class="mp-it-ev"><summary>依据 · ${t(h.evidence.length)} 条盘面事实</summary><div class="mp-it-ev-body">${h.evidence.map(T=>`<span class="mp-it-ev-item">${t(T)}</span>`).join("")}<span class="mp-it-ev-tech">技法：${t(e.technique||e.systemLabel||"")}</span></div></details>`:""}
      ${h.knowledge&&h.knowledge.length?`<div class="mp-it-knowref"><a href="#mp-sec-know">依据与出处 ${h.knowledge.length} 条 →</a>${h.knowledge.some(T=>T.status!=="settled")?'<span class="know-flag">本维有异说或待核实</span>':""}</div>`:""}
      ${h.advice?`<div class="mp-it-adv"><b>建议</b>${t(h.advice)}</div>`:""}
    </div>`).join(""),c=e.outline&&e.outline.length?`<div class="mp-outline"><h3 class="mp-outline-h">一页读懂</h3>${e.outline.map(h=>`<div class="mp-outline-row"><b>${t(h.label)}</b><span>${t(h.text)}</span></div>`).join("")}</div>`:"",u=e.sections||[],m=u.filter(h=>h.kind!=="method"),f=u.filter(h=>h.kind==="method"),d=u.length?`<nav class="mp-toc" aria-label="报告目录">${m.map(h=>`<a href="#mp-sec-${t(h.key)}">${t(h.label)}</a>`).join("")}${f.length?'<a href="#mp-sec-method">方法与出处</a>':""}</nav>`:"",x=e.tables&&e.tables.length?`<div class="mp-tables">${e.tables.filter(h=>Array.isArray(h.rows)&&h.rows.length).map(h=>`<div class="mp-table-wrap">
          <div class="mp-table-h">${t(h.title)}</div>
          <div class="mp-table-scroll"><table class="mp-table">
            <thead><tr>${h.columns.map(Z=>`<th scope="col">${t(Z)}</th>`).join("")}</tr></thead>
            <tbody>${h.rows.map(Z=>`<tr>${Z.map((T,j)=>`<td data-label="${t(h.columns[j]||"")}">${t(T)}</td>`).join("")}</tr>`).join("")}</tbody>
          </table></div>
        </div>`).join("")}</div>`:"",z=h=>String(h||"").split(`
`).map(Z=>`<div class="mp-it-p">${t(Z).replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>")}</div>`).join(""),w=(e.dimensions||[]).reduce((h,Z)=>h.concat((Z.knowledge||[]).map(T=>({...T,dimLabel:Z.label}))),[]),A=Array.isArray(e.facts)?e.facts:[],_={};for(let h=0;h<A.length;h+=1)_[A[h].id]=h+1;const D=h=>{const Z=Array.isArray(h.refs)?h.refs.filter(j=>_[j]):[];return Z.length?`<div class="mp-it-refs"><a href="#mp-facts">${Z.map(j=>_[j]).sort((j,ge)=>j-ge).map(j=>`[${j}]`).join("")}</a> 盘面事实</div>`:""},pe=A.length?`<details class="mp-it-sec mp-it-facts" id="mp-facts">
        <summary><span class="mp-it-sh">盘面事实</span><span class="mp-it-mnum">${A.length} 条 · 正文里的 [n] 指这里</span></summary>
        <div class="mp-it-sub">${A.map((h,Z)=>`<div class="fact-row"><em class="fact-no">[${Z+1}]</em>${h.group===h.label?"":`<em class="fact-g">${t(h.group)}</em>`}<b>${t(h.label)}</b><span>${t(h.value)}</span></div>`).join("")}</div>
      </details>`:"",X=h=>`<div class="mp-it-sec${h.tone?` tone-${t(h.tone)}`:""}" id="mp-sec-${t(h.key)}">
        <h3 class="mp-it-sh">${t(h.label)}${D(h)}</h3>
        <div class="mp-it-stext">${Array.isArray(h.items)&&h.items.length?ya(h.items):z(h.text)}</div>
      </div>`,U=f.length||w.length?`<details class="mp-it-sec mp-it-method" id="mp-sec-method">
        <summary><span class="mp-it-sh">方法与出处</span><span class="mp-it-mnum">${f.length?`${f.length} 段`:""}${f.length&&w.length?" · ":""}${w.length?`依据 ${w.length} 条`:""} · 怎么算的、哪里没算、口径分歧</span></summary>
        ${w.length?`<div class="mp-it-sub" id="mp-sec-know"><div class="mp-it-sh">依据与出处</div>${w.map(h=>`<div class="know-row"><span class="know-status ${t(h.status)}">${t(h.statusLabel)}</span><span class="know-body"><em class="know-dim">${t(h.dimLabel)}</em><b>${t(h.gist)}</b>${t(h.detail)}${h.source?`<i>出处：${t(h.source)}</i>`:""}${h.note?`<em>注：${t(h.note)}</em>`:""}</span></div>`).join("")}${e.knowledgeNote?`<div class="know-disc">${t(e.knowledgeNote)}</div>`:""}</div>`:""}
        ${f.map(h=>`<div class="mp-it-sub"><div class="mp-it-sh">${t(h.label)}</div><div class="mp-it-stext">${Array.isArray(h.items)&&h.items.length?ya(h.items):z(h.text)}</div></div>`).join("")}
      </details>`:"",J=u.length||w.length||A.length?`<div class="mp-it-secs">${m.map(X).join("")}${pe}${U}</div>`:"",ae=[e.systemLabel,Da[e.moduleType]||e.moduleType].filter(Boolean),P=e.ask,R=P&&P.question?t(P.question):"",ne=P&&(R||P.direction&&P.direction!=="general")?`<div class="mp-it-ask">${R?`<span class="ask-q">问题：${R}</span><span class="ask-sep">｜</span>`:""}<span class="ask-d">询问方向：${t(P.directionLabel||"综合")}</span></div>`:"",y=e.answer?`<div class="mp-it-ans"><b>${R?"先答所问":"先看结论"}</b>${t(e.answer)}</div>`:"",Ue=e.plain?`<div class="mp-it-plain"><b>说人话</b>${t(e.plain)}</div>`:"",Ce=e.followups&&e.followups.length?`<div class="mp-it-fu"><b>还可以这样追问</b><ul>${e.followups.map(h=>`<li>${t(h)}</li>`).join("")}</ul></div>`:"",ze=e.glossary&&e.glossary.length?`<details class="mp-it-gloss"><summary>名词解释（${e.glossary.length} 条）</summary>${e.glossary.map(h=>`<div><span>${t(h.term)}</span>${t(h.plain)}</div>`).join("")}</details>`:"",Te=e.limits&&e.limits.length?`<details class="mp-it-limits"><summary>本插件不回答什么（${e.limits.length} 条）</summary>${e.limits.map(h=>`<div><b>${t(h.title)}</b>${t(h.text)}</div>`).join("")}</details>`:"",C=e.system&&/^(liuyao|meihua|daliuren|qimen|tarot|xiaoliuren)$/.test(e.system)?`<div class="mp-askcopy-row"><button type="button" class="mp-askcopy" data-mp-askcopy="${t(e.system)}">复制问事提示</button><span class="mp-askcopy-hint">把这张盘和你的问题打包成一段提示，粘到任何对话里都能用</span></div>`:"",L=e.guide?`<details class="mp-guide">
      <summary><b>${t(e.guide.title)}</b><span class="mp-guide-sub">数 / 象 / 辞</span></summary>
      <div class="mp-guide-body">
        <p class="mp-guide-lead">${t(e.guide.lead)}</p>
        <ol class="mp-guide-layers">${(e.guide.layers||[]).map(h=>`<li><b>${t(h.name)}<i>${t(h.sub)}</i></b><span>${t(h.text)}</span><em>${t(h.hint)}</em></li>`).join("")}</ol>
        <div class="mp-guide-check"><b>${t(e.guide.check.title)}</b><ol>${(e.guide.check.items||[]).map(h=>`<li>${t(h)}</li>`).join("")}</ol><p>${t(e.guide.check.tail)}</p></div>
        <div class="mp-guide-parts"><b>${t(e.guide.parts.title)}</b><ul>${(e.guide.parts.rows||[]).map(h=>`<li><span>${t(h[0])}</span>${t(h[1])}</li>`).join("")}</ul><p>${t(e.guide.parts.tail)}</p></div>
        <p class="mp-guide-close">${t(e.guide.closing)}</p>
      </div></details>`:"",fe=n&&n.noBody?"":o.envelopeHTML(o.envFor(e,n)),xe=e.fullRead&&window.__MP_FULL?window.__MP_FULL.html(e.fullRead):"",we=`${c}${d}<div class="mp-it-body">${r}</div>${J}${x}${L}${Ce}${ze}`,$e=xe?`${xe}<details class="mp-fr-fold"><summary>分维解析、盘面事实与报告目录（原有内容，点开看）</summary>${we}</details>`:we;return`<div class="mp-it${p?" folded":""}">
      <button type="button" class="mp-it-head" aria-expanded="${p?"false":"true"}">
        <span class="mp-it-arrow" aria-hidden="true">▾</span>
        <span class="mp-it-title">解析与详解</span>${ae.map(h=>`<span class="mp-it-tag">${t(h)}</span>`).join("")}
        <span class="mp-it-hint">${p?"点击展开":"点击收起"}</span>
      </button>
      <div class="mp-it-wrap">
        ${fe}
        ${C}
        ${ne}
        ${y}
        ${Ue}
        ${e.lead&&!xe?`<div class="mp-it-lead">${t(e.lead)}</div>`:""}
        ${e.error?`<div class="mp-it-err">这段解读这次没生出来，盘面数据本身是好的${e.errorId?`（编号 ${t(e.errorId)}，反馈时报它）`:""}${window.__MPCompose&&window.__MPCompose.devOn&&window.__MPCompose.devOn()?`<details class="mp-it-errd"><summary>失败原因（只在开发者视图显示）</summary><code>${t(e.error)}</code></details>`:""}</div>`:""}
        ${$e}
        ${Te}
        <div class="mp-it-dis">${t(e.disclaimer)}</div>
      </div>
    </div>`},o.followupHTML=function(e){if(!e)return"";const n=e.evidence&&e.evidence.length?`<div class="mp-fu-ev">依据：${e.evidence.map(i=>t(i)).join("；")}　置信度：${t(e.confidence||"弱")}</div>`:"";return`<div class="mp-fu${e.ok?"":" miss"}">
      <div class="mp-fu-h">追问 · ${t(e.question)}</div>
      <div class="mp-fu-a">${t(e.answer)}</div>
      ${n}
    </div>`},o.solarLineHTML=function(e){if(!e)return"";const n=e.solarTime||{},i=typeof n.offsetMinutes=="number"?n.offsetMinutes:typeof e.offsetMinutes=="number"?e.offsetMinutes:null;if(i==null||!i)return"";const p=String(n.trueSolarText||e.trueSolarText||"");if(/时辰未知/.test(p))return"";const r=i>0?"+":"−",c=(Math.round(Math.abs(i)*10)/10).toFixed(1),u=/(\d{1,2}:\d{2})/.exec(p),m=String(n.note||""),f=/夏令时/.test(m)?'<b class="mp-solar-dst">已扣夏令时 1 小时</b>':"",d=m?`<details class="mp-solar-why"><summary>怎么算的</summary><div>${t(m)}</div></details>`:"";return`<p class="mp-solar">真太阳时修正 <b>${r}${c} 分</b>${u?`，时柱按 <b>${t(u[1])}</b> 起`:""}${f}${d}<span>（勾掉「真太阳时」就按钟表时间排）</span></p>`},o.envHeadHTML=function(e,n){const i=o.envFor(e,n),p=i?o.envelopeHeadHTML(i):"";return p||o.factHeadHTML(e&&e.factHead)},o.envBodyHTML=function(e,n){return o.envelopeHTML(o.envFor(e,n))},o.resultWithInterpret=function(e,n,i){const p=i&&i.noHead?"":o.envHeadHTML(n,i),r=o.interpretHTML(n,i);return p+(e||"")+r},o.caliberHTML=function(e){const n=e&&Array.isArray(e.switches)?e.switches.filter(f=>f&&f.key):[];if(!n.length)return"";const i=n.filter(f=>!f.error&&f.total>0),p=i.length?`${n.length} 组开关中 ${i.length} 组影响此盘：${i.map(f=>f.short||f.title).join("、")}。`:`本盘对 ${n.length} 组开关都不敏感：换成另一档也不变。`,r=f=>{if(f.error)return`<div class="mp-cdiff-same">未能对照：${t(f.error)}</div>`;if(!f.total)return'<div class="mp-cdiff-same">无变化 · 此盘不受这一开关影响</div>';const d=Array.isArray(f.roots)?f.roots:[];return d.length?`<div class="mp-cdiff-roots">${d.map(x=>`<div class="mp-cdiff-root"><span class="mp-cdiff-k">${t(x.label)}</span><span class="mp-cdiff-from">${t(x.from)}</span><span class="mp-cdiff-arrow" aria-hidden="true">→</span><span class="mp-cdiff-to">${t(x.to)}</span></div>`).join("")}</div>`:`<div class="mp-cdiff-same">无单一根因；逐字段差异 ${Number(f.total)||0} 处</div>`},c=f=>{const d=(Array.isArray(f.views)?f.views:[]).filter(x=>x&&x.changed);return f.error||!f.total||!d.length?"":`<table class="mp-cview"><thead><tr><th scope="col">项</th><th scope="col">${t(f.currentLabel)}</th><th scope="col">${t(f.altLabel)}</th></tr></thead><tbody>`+d.map(x=>`<tr><th scope="row">${t(x.label)}</th><td>${t(x.current)}</td><td>${t(x.alt)}</td></tr>`).join("")+"</tbody></table>"},u=f=>{const d=Array.isArray(f.categories)?f.categories:[];if(f.error||!f.total||!d.length)return"";const x=d.slice(0,6);return`<div class="mp-cdiff-cats">${x.map(z=>`<span class="mp-cdiff-cat">${t(z.name)} ${Number(z.count)||0} 处</span>`).join("")}`+(d.length>x.length?`<span class="mp-cdiff-cat">另 ${d.length-x.length} 类</span>`:"")+"</div>"},m=n.map(f=>`<div class="mp-cdiff-row"><div class="mp-cdiff-h"><b>${t(f.title)}</b><span class="mp-cdiff-count${f.total>0?" on":""}">${f.error?"未能对照":f.total?`${Number(f.total)||0} 处`:"无变化"}</span></div><div class="mp-cdiff-ab"><span class="mp-cdiff-pill now">当前 · ${t(f.currentLabel)}</span><span class="mp-cdiff-arrow" aria-hidden="true">→</span><span class="mp-cdiff-pill alt">换成 · ${t(f.altLabel)}</span></div>${r(f)}${c(f)}${u(f)}</div>`).join("");return`<details class="mp-cdiff" aria-label="口径对照">
      <summary><span class="mp-cdiff-title">口径对照</span><span class="mp-cdiff-lead">${t(p)}</span><span class="mp-cdiff-more">展开逐字差异</span></summary>
      <div class="mp-cdiff-body">${m}
        <div class="mp-cdiff-note">同一组输入、只换一个开关；只列变化字段与根因，不判哪套口径更准，也不改上方盘面。</div>
      </div>
    </details>`},o.handleHTML=function(e){return typeof e!="string"||!e?"":`<section class="mp-handle" aria-label="排盘句柄">
      <span class="mp-handle-title">排盘句柄</span>
      <code class="mp-handle-code" title="${t(e)}">${t(e)}</code>
      <button type="button" class="mp-handle-copy" data-handle-copy="${t(e)}" aria-label="复制排盘句柄">复制句柄</button>
      <span class="mp-handle-hint">追问同一张盘时把它连同增量参数（年份、方向、所问之事）一并交给助手，不必重报出生信息。句柄是编码不是加密，含出生时间与出生地，别公开贴出。</span>
    </section>`},o.revisionHTML=function(e){if(!e||typeof e!="object")return"";const n=Array.isArray(e.applied)?e.applied:[],i=Array.isArray(e.ignored)?e.ignored:[];if(!n.length&&!i.length)return"";const p=n.map(r=>{const c=r.fromDisplay==null?"（未设）":r.fromDisplay;return`<li><span class="k">${t(r.label||r.key)}</span><span class="v"><span class="old">${t(c)}</span> → <span class="new">${t(r.display)}</span></span></li>`}).join("");return`<section class="mp-revise" aria-label="一句话改参">
      <div class="mp-revise-head"><span class="mp-revise-title">一句话改参</span><span class="mp-revise-text">「${t(e.text||"")}」</span></div>
      ${p?`<ul class="mp-revise-list">${p}</ul>`:'<p class="mp-revise-ignored">没有识别到可改的参数，仍按原参数排盘。</p>'}
      ${i.length?`<p class="mp-revise-ignored">未处理：${t(i.join("；"))}</p>`:""}
    </section>`},o.shadowHTML=function(e,n){if(!e||!e.id)return"";const i=[];e.version&&i.push(`版本 <b>${t(e.version)}</b>`),e.baseId&&i.push(`基础指纹 <b>${t(e.baseId)}</b>`),i.push("同参数同 ID");const p=[];e.reproducible===!1&&p.push(`不可复算：${t(e.reason||"参数不足")}`);const r=e.reproducible===!0&&e.asOfPinned===!1&&(e.system==="bazi"||e.system==="ziwei")?'<div class="mp-shadow-hint">未固定 asOf：流年 / 流月随「此刻」变化；要逐字比对请在输入里固定 asOf。</div>':"",c=n&&n.sameId!==!1&&(n.versionChanged||Number(n.total)>0);let u="";if(c){const m=Number(n.total)||0,f=t(n.fromVersion||"—"),d=t(n.toVersion||e.version||"—"),x=Array.isArray(n.roots)?n.roots:[],z=x.slice(0,8),w=z.length?`<div class="mp-cdiff-roots">${z.map(D=>`<div class="mp-cdiff-root"><span class="mp-cdiff-k">${t(D.label)}</span><span class="mp-cdiff-from">${t(D.from)}</span><span class="mp-cdiff-arrow" aria-hidden="true">→</span><span class="mp-cdiff-to">${t(D.to)}</span></div>`).join("")}`+(x.length>z.length?`<div class="same">另 ${x.length-z.length} 处根因</div>`:"")+"</div>":`<div class="same">${m?"无单一根因；逐字段变化 "+m+" 处":"字段 0 处变化：同一张盘跨版本逐字一致"}</div>`,A=Array.isArray(n.categories)?n.categories:[],_=A.length?`<div class="mp-cdiff-cats">${A.slice(0,6).map(D=>`<span class="mp-cdiff-cat">${t(D.name)} ${Number(D.count)||0} 处</span>`).join("")}`+(A.length>6?`<span class="mp-cdiff-cat">另 ${A.length-6} 类</span>`:"")+"</div>":"";u=`<details class="mp-shadow-diff"${m>0?" open":""}>
        <summary><b>与上次同盘比对</b><span class="tag">${f} → ${d} · ${m?`${m} 处变化`:"0 处变化"}</span></summary>
        ${w}${_}
        <div class="note">同一 baseId（同一组归一化参数）的两次结果；只比盘面字段，不含摘要、解析与古籍等文本层。</div>
      </details>`}return`<section class="mp-shadow" aria-label="影子盘">
      <div class="mp-shadow-head"><span class="mp-shadow-title">影子盘</span><code class="mp-shadow-id">${t(e.id)}</code>
        <button type="button" class="mp-shadow-copy" data-shadow-copy="${t(e.id)}" aria-label="复制影子盘 ID">复制 ID</button></div>
      <div class="mp-shadow-meta">${i.join('<span aria-hidden="true">·</span>')}</div>
      ${p.map(m=>`<div class="mp-shadow-warn">⚠ ${m}</div>`).join("")}
      ${r}
      ${u}
    </section>`},o.shadowTrack=function(e){const n=window.Engine||window.__PP&&window.__PP.Engine;if(!n||!n.shadowSnapshot||!n.shadowDiff)return null;let i=null;try{i=n.shadowSnapshot(e)}catch{return null}if(!i||!i.shadow||!i.shadow.baseId)return null;const p="mp-shadow-v1";let r={};try{const m=window.localStorage?window.localStorage.getItem(p):null,f=m?JSON.parse(m):{};f&&typeof f=="object"&&!Array.isArray(f)&&(r=f)}catch{r={}}const c=r[i.shadow.baseId];let u=null;if(c)try{u=n.shadowDiff(c,i)}catch{u=null}i.at=Date.now(),r[i.shadow.baseId]=i;try{const m=Object.keys(r);if(m.length>24){m.sort((f,d)=>(Number(r[f]&&r[f].at)||0)-(Number(r[d]&&r[d].at)||0));for(const f of m.slice(0,m.length-24))delete r[f]}window.localStorage&&window.localStorage.setItem(p,JSON.stringify(r))}catch{}return u};const Kt="dsh-metaphysics/profiles-v1",Et=24,wa=16,$a=40,un=60,Mt=["bazi","ziwei","liuyao","tarot","meihua","daliuren","hepan","qimen","almanac","zeri","chenggu","xiaoliuren","star","mbti","trend","fengshui","name","convert"];o.PROF_KEY=Kt,o.PROF_MAX=Et,o.PROF_KINDS=Mt;const fn={bazi:"八字",ziwei:"紫微",liuyao:"六爻",tarot:"塔罗",meihua:"梅花",daliuren:"六壬",hepan:"合盘",qimen:"奇门",almanac:"黄历",zeri:"择日",chenggu:"称骨",xiaoliuren:"小六壬",star:"星座",mbti:"人格",trend:"人生K线",fengshui:"风水",name:"起名",convert:"农历"};o.profKindLabel=e=>fn[e]||String(e||"");const Pe=e=>typeof e=="string";function sa(e){if(!e||typeof e!="object"||Array.isArray(e)||!Pe(e.id)||!e.id||e.id.length>40||!Pe(e.kind)||Mt.indexOf(e.kind)<0)return null;const n=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(e.date||""));if(!n)return null;const i=Number(n[1]),p=Number(n[2]),r=Number(n[3]);if(p<1||p>12||r<1||r>new Date(i,p,0).getDate())return null;const c=Pe(e.time)&&/^([01]?\d|2[0-3]):[0-5]\d$/.test(e.time)?e.time:"";return{id:e.id,kind:e.kind,label:Pe(e.label)?e.label.slice(0,wa):"",date:e.date,time:e.hourUnknown===!0?"":c,hourUnknown:e.hourUnknown===!0,trueSolar:e.trueSolar!==!1,lateZi:e.lateZi!==!1,gender:e.gender==="male"||e.gender==="female"?e.gender:"",address:Pe(e.address)?e.address.slice(0,$a):"",note:Pe(e.note)?e.note.slice(0,un):"",pinned:e.pinned===!0,createdAt:Number(e.createdAt)||0,lastUsedAt:Number(e.lastUsedAt)||0,uses:Number(e.uses)||0}}function _t(){try{const e=window.localStorage?window.localStorage.getItem(Kt):null,n=e?JSON.parse(e):[];return Array.isArray(n)?n:[]}catch{return[]}}function Pt(e){return e.slice().sort((n,i)=>(i.pinned?1:0)-(n.pinned?1:0)||(i.lastUsedAt||i.createdAt||0)-(n.lastUsedAt||n.createdAt||0)||(i.createdAt||0)-(n.createdAt||0))}o.profilesLoad=function(){const e=[],n=Object.create(null);for(const i of _t()){const p=sa(i);p&&!n[p.id]&&(n[p.id]=1,e.push(p))}return Pt(e)},o.profilesSave=function(e){const n=Pt(Array.isArray(e)?e.slice(0,Et):[]);try{return window.localStorage?(window.localStorage.setItem(Kt,JSON.stringify(n)),!0):!1}catch{return!1}};let oa=0;o.profilesNewId=function(){const e=Object.create(null);for(const i of o.profilesLoad())e[i.id]=1;let n;do n=`p${Date.now().toString(36)}${(oa++).toString(36)}`;while(e[n]);return n},o.profilesPut=function(e){const n=sa(Object.assign({id:o.profilesNewId(),createdAt:Date.now(),lastUsedAt:Date.now()},e));if(!n)return{ok:!1,list:o.profilesLoad()};const i=o.profilesLoad(),p=i.findIndex(r=>r.id===n.id);if(p>=0){const r=i[p];n.createdAt=r.createdAt||n.createdAt,n.lastUsedAt=r.lastUsedAt,n.uses=r.uses,n.pinned=r.pinned,i.splice(p,1,n)}else i.push(n);if(i.length>Et){const r=i.slice().sort((m,f)=>(m.lastUsedAt||m.createdAt)-(f.lastUsedAt||f.createdAt)),c=r.find(m=>m.id!==n.id)||r[0],u=i.indexOf(c);u>=0&&i.splice(u,1)}return o.profilesSave(i)?{ok:!0,list:Pt(i),item:n}:{ok:!1,list:o.profilesLoad()}},o.profilesRemove=function(e){const n=o.profilesLoad().filter(i=>i.id!==e);return o.profilesSave(n)?n:o.profilesLoad()},o.profilesPin=function(e){const n=o.profilesLoad().map(i=>i.id===e?Object.assign({},i,{pinned:!i.pinned}):i);return o.profilesSave(n)?Pt(n):o.profilesLoad()},o.profilesTouch=function(e){let n=!1;const i=o.profilesLoad().map(p=>p.id!==e?p:(n=!0,Object.assign({},p,{lastUsedAt:Date.now(),uses:(p.uses||0)+1})));return n?o.profilesSave(i)?Pt(i):o.profilesLoad():i};const gn=864e5;function ra(e){const n=Number(e)||0;if(!n)return"未排过";const i=Math.floor((Date.now()-n)/gn);if(i<=0)return"今天排过";if(i===1)return"昨天排过";if(i<30)return`${i} 天前排过`;const p=new Date(n);return`${p.getFullYear()}-${String(p.getMonth()+1).padStart(2,"0")}-${String(p.getDate()).padStart(2,"0")} 排过`}o.profilesAgo=ra;const ka="dsh-metaphysics/cases-v1",ot=480,pa=["pending","hit","miss","void"],la={pending:"待验",hit:"应验",miss:"未应",void:"作废"},hn=120;o.CASE_KEY=ka,o.CASE_MAX=ot,o.CASE_STATUS=pa,o.caseStatusLabel=e=>la[e]||la.pending;function xt(e){if(!e||typeof e!="object"||Array.isArray(e)||!Pe(e.id)||!e.id||e.id.length>64)return null;const n=e.entry;if(!n||typeof n!="object"||Array.isArray(n)||!Pe(n.kind)||Mt.indexOf(n.kind)<0||!Pe(n.date)&&!Pe(n.time)&&!Pe(n.question))return null;const i=Number(e.at||n.at)||0;return i?{id:e.id,at:i,status:pa.indexOf(e.status)>=0?e.status:"pending",note:Pe(e.note)?e.note.slice(0,hn):"",question:Pe(n.question)?n.question.slice(0,80):"",entry:n}:null}function Yt(){try{const e=window.localStorage?window.localStorage.getItem(ka):null,n=e?JSON.parse(e):[];return Array.isArray(n)?n:[]}catch{return[]}}function Nt(e){if(!window.localStorage)return!1;try{return window.localStorage.setItem(ka,JSON.stringify(e.slice(0,ot))),!0}catch{return!1}}o.casesSave=Nt,o.casesLoad=function(){return Yt().map(xt).filter(Boolean).sort((e,n)=>n.at-e.at||(e.id<n.id?1:-1))},o.casesNewId=function(){const e={};Yt().forEach(i=>{i&&i.id&&(e[i.id]=1)});let n="";for(let i=0;i<8&&(n="c"+Date.now().toString(36)+Math.floor(Math.random()*1296).toString(36),!!e[n]);i+=1);return n},o.casesAdd=function(e,n){const i=n||{};if(!e||typeof e!="object"||Array.isArray(e))return{ok:!1,list:o.casesLoad()};const p=o.casesLoad(),r=Number(e.at)||Date.now();if(p.some(f=>f.at>r-6e4&&f.entry.kind===e.kind&&f.entry.date===e.date&&f.entry.time===e.time&&(f.entry.question||"")===(e.question||"")&&(f.entry.lines||"")===(e.lines||"")))return{ok:!0,dup:!0,list:o.casesLoad()};const u=xt({id:o.casesNewId(),at:r,status:i.status||"pending",note:i.note||"",entry:e});if(!u)return{ok:!1,list:o.casesLoad()};const m=[u].concat(p.filter(f=>f.id!==u.id)).slice(0,ot);return Nt(m)?{ok:!0,item:u,list:m}:{ok:!1,list:o.casesLoad()}},o.casesSetStatus=function(e,n){if(pa.indexOf(n)<0)return o.casesLoad();const i=Yt().map(xt).filter(Boolean).map(p=>p.id===e?Object.assign({},p,{status:n}):p);return Nt(i)?i:o.casesLoad()},o.casesRemove=function(e){const n=Yt().map(xt).filter(Boolean).filter(i=>i.id!==e);return Nt(n)?n:o.casesLoad()},o.casesExport=function(e){return(Array.isArray(e)?e:o.casesLoad()).map(i=>JSON.stringify({id:i.id,at:i.at,atISO:new Date(i.at).toISOString(),kind:i.entry.kind,label:Pe(i.entry.label)?i.entry.label:"",question:i.question,status:i.status,note:i.note,params:i.entry})).join(`
`)};const bn=/^(\d{4})-(\d{2})-(\d{2})$/,za=/^(\d{1,2}):(\d{2})(:\d{2})?$/;function xn(e){const n=Pe(e)&&bn.exec(e.trim());return n?n[2]+"-"+n[3]:""}function _n(e){const n=Pe(e)&&za.exec(e.trim());return n?n[1]+":00":""}o.casesExportMasked=function(e){return(Array.isArray(e)?e:o.casesLoad()).map(i=>{const p=i.entry||{},r={};return Object.keys(p).forEach(c=>{if(c!=="address"){if(c==="date"){const u=xn(p[c]);u&&(r.date=u);return}if(c==="time"){const u=_n(p[c]);u&&(r.time=u);return}c!=="question"&&(r[c]=p[c])}}),JSON.stringify({id:i.id,kind:p.kind||"",label:Pe(p.label)?p.label:"",status:i.status,note:"",params:r})}).join(`
`)},o.casesMigrate=function(e){const n=Array.isArray(e)?e:[];if(!n.length)return{added:0,list:o.casesLoad()};const i=Yt().map(xt).filter(Boolean),p={};i.forEach(c=>{p[c.id]=1});let r=0;for(let c=0;c<n.length;c+=1){const u=n[c];if(!u||typeof u!="object"||!Pe(u.kind))continue;const m=Number(u.at)||0,f=`h-${m||"0"}-${c}-${u.kind}`;if(p[f])continue;const d=xt({id:f,at:m||Date.now(),status:"pending",entry:u});d&&(p[f]=1,i.push(d),r+=1)}return r&&Nt(i.sort((c,u)=>u.at-c.at)),{added:r,list:o.casesLoad()}};const vn={male:"♂",female:"♀"};o.profilesHTML=function(e,n){const i=n||{},p=(Array.isArray(e)?e:[]).map(c=>{const u=sa(c);if(!u)return"";const m=[u.date,u.hourUnknown?"时辰未知":u.time,u.address].filter(Boolean).join(" "),f=i.editingId&&u.id===i.editingId,d=i.armedDel&&u.id===i.armedDel;return`<div class="mp-prof-card${u.pinned?" pinned":""}${f?" editing":""}" data-id="${t(u.id)}">
        <button type="button" class="mp-prof-use" data-mp-prof="use" data-id="${t(u.id)}"
          title="${t(`用「${u.label||u.kind}」的出生信息直接排盘`)}">
          <span class="mp-prof-nm">${t(u.label||"未命名")}${u.gender?`<i class="sx">${vn[u.gender]||""}</i>`:""}</span>
          <span class="mp-prof-sys">${t(o.profKindLabel?o.profKindLabel(u.kind):u.kind)}</span>
          <span class="mp-prof-bd">${t(m)}</span>
          <span class="mp-prof-at">${t(ra(u.lastUsedAt||u.createdAt))}${u.uses?` · ${u.uses} 次`:""}${u.pinned?" · 置顶":""}</span>
        </button>
        <span class="mp-prof-ops">
          <button type="button" data-mp-prof="pin" data-id="${t(u.id)}" class="${u.pinned?"on":""}"
            aria-pressed="${u.pinned?"true":"false"}" title="置顶这张档案">${u.pinned?"已置顶":"置顶"}</button>
          <button type="button" data-mp-prof="edit" data-id="${t(u.id)}" title="把这张档案读回输入框，改完再存">改名</button>
          <button type="button" data-mp-prof="del" data-id="${t(u.id)}" class="${d?"on":""}"
            title="${d?"再点一次就从本机删除这张档案":"从本机删除这张档案（点两次确认）"}">${d?"确认删除":"删除"}</button>
        </span>
      </div>`}).join(""),r=p?`<div class="mp-prof-list">${p}</div>`:'<p class="mp-prof-empty">还没有存过命盘。填好出生信息，给这张盘起个称呼，点「存为我的命盘」——下次进来一点就出盘，不必重报。</p>';return`<section class="mp-prof" aria-label="我的命盘">
      <div class="mp-prof-h"><b>我的命盘</b><span class="mp-prof-sub">只存本机 · 不上传${e&&e.length?` · ${e.length}/${Et}`:""}</span></div>
      ${r}
      ${i.bar||""}
    </section>`},o.profilesBarHTML=function(e){const n=e||{};return`<div class="mp-prof-bar">
        <input class="mp-prof-name" type="text" maxlength="${wa}" placeholder="称呼，如「我」「妈妈」" aria-label="档案称呼" value="${t(n.name||"")}">
        <button type="button" data-mp-prof="put"${n.canAdd===!1?" disabled":""}>${t(n.editingId?"更新这张档案":"存为我的命盘")}</button>
        ${n.editingId?'<button type="button" class="ghost" data-mp-prof="cancel">取消改名</button>':""}
        <span class="mp-prof-tip">${t(n.tip||(n.editingId?"改完出生信息或称呼，点「更新这张档案」覆盖原档。":"存的是出生时间与出生地这些输入，不是结果。"))}</span>
      </div>`},o.profEvent=function(e){let n=e&&e.closest?e.closest("[data-mp-prof]"):null;if(!n)return null;const i=n.getAttribute("data-mp-prof");return n.tagName==="BUTTON"&&n.disabled?null:{action:i,id:n.getAttribute("data-id")||"",name:n}};const da=["bazi","trend"],Pn=["bazi","ziwei","liuyao","meihua","daliuren","qimen","hepan","chenggu","trend","fengshui","name","xiaoliuren"];o.profUsable=function(e){return!e||typeof e!="object"?!1:e.hourUnknown===!0||e.time?!0:Pn.indexOf(String(e.kind||""))<0},o.profFromForm=function(e,n,i){const p=e||{},r=p.hourUnknown===!0&&da.indexOf(String(p.kind||""))>=0;return!r&&!/^([01]?\d|2[0-3]):[0-5]\d$/.test(String(p.time||"").trim())?null:sa(Object.assign({id:i||o.profilesNewId(),kind:String(p.kind||""),label:String(n||"").trim().slice(0,wa)||(o.profKindLabel?o.profKindLabel(p.kind):String(p.kind||"")),date:String(p.date||""),time:String(p.time||""),hourUnknown:r,gender:String(p.gender||""),address:String(p.address||""),trueSolar:p.trueSolar!==!1,lateZi:p.lateZi!==!1,pinned:!1,createdAt:Date.now(),lastUsedAt:0,uses:0}))},o.traceHTML=function(e,n,i){if(!Array.isArray(e)||!e.length)return"";const p={liuyao:"六爻",bazi:"八字",ziwei:"紫微",qimen:"奇门",daliuren:"大六壬"}[n]||"命盘",r=e.map(f=>f&&f.field).filter(Boolean).join(" → "),c=typeof i=="string"?i:"",u=(f,d)=>{const x=String(f??"");return x.length>d?`${x.slice(0,d)}…`:x},m=e.map((f,d)=>{const x=Array.isArray(f.inputs)?f.inputs:[];return`<details class="mp-trace-step"${d===0?" open":""}>
        <summary><span class="mp-trace-no">${d+1}</span><span class="mp-trace-field">${t(f.field)}</span><span class="mp-trace-res">${t(u(f.result,44))}</span></summary>
        <div class="mp-trace-detail">
          <div class="mp-trace-rule"><b>规则</b>${t(f.rule)}</div>
          ${x.length?`<dl class="mp-trace-inputs">${x.map(z=>`<dt>${t(z.label)}</dt><dd>${t(z.value)}</dd>`).join("")}</dl>`:""}
          <div class="mp-trace-result"><b>结果</b>${t(f.result)}</div>
          ${f.source?`<div class="mp-trace-src"><b>出处</b>${t(f.source)}</div>`:""}
        </div>
      </details>`}).join("");return`<button type="button" class="mp-trace-card" data-trace-open aria-haspopup="dialog" aria-controls="mp-trace-layer">
        <span class="mp-trace-title">推导链</span><span class="mp-trace-flow">${t(r)}</span><span class="mp-trace-count">${e.length} 层 · 查看</span>
      </button>
      <div class="mp-trace-layer" id="mp-trace-layer" data-trace-layer aria-hidden="true">
        <div class="mp-trace-back" data-trace-close></div>
        <aside class="mp-trace-drawer" role="dialog" aria-modal="true" aria-labelledby="mp-trace-title">
          <div class="mp-trace-head">
            <div><b id="mp-trace-title">推导链 · ${t(p)}</b><span>${e.length} 层 · 每层给出规则、输入、结果与出处；只读，不重算</span></div>
            ${c?'<button type="button" class="mp-trace-copy" data-trace-copy aria-label="复制整条推导链的 Markdown">复制 Markdown</button>':""}
            <button type="button" class="mp-trace-close" data-trace-close aria-label="关闭推导链">✕</button>
          </div>
          <div class="mp-trace-body">${m}</div>
          ${c?`<textarea class="mp-trace-md" data-trace-md readonly hidden>${t(c)}</textarea>`:""}
        </aside>
      </div>`},o.almanacHTML=function(e){if(!e||!e.meta)return o.quickHTML(e);const n=e.ganzhi||{},i=e.dayGod||null,p=(A,_)=>(A||[]).map(D=>`<span class="mp-al-chip${_?` ${_}`:""}">${t(D)}</span>`).join(""),r=(A,_)=>_?`<div class="mp-al-cell"><em>${t(A)}</em><b>${t(_)}</b></div>`:"",c=e.xiu?`${e.xiu.name}宿（${e.xiu.luck}·${e.xiu.zheng}·${e.xiu.animal}）`:"",u=e.nayin&&e.nayin.day?e.nayin.day.name:"",m=e.chong?`${e.chong.text}${e.chong.sha?` ${e.chong.sha}`:""}`:"",f=(e.hours||[]).map(A=>`<span class="mp-al-hour ${A.luck==="吉"?"good":"bad"}"><i>${t(A.zhi)}</i><em>${t((A.ganZhi||"").slice(0,1))}</em><b>${t(A.shen||"")}</b><u>${t(A.luck||"")}</u></span>`).join(""),d=e.positions||{},x=(A,_)=>_?`<span class="mp-al-chip">${t(A)}·${t(typeof _=="string"?_:_.dir||"")}</span>`:"",z=e.lucky||{},w=i?`<span class="mp-al-badge ${i.luck==="吉"?"good":"bad"}">${t(i.name)}·${t(i.type)}·${t(i.luck)}</span>`:"";return`<section class="mp-al" aria-label="黄历">
      <div class="mp-al-h"><b>${t(e.meta.date||"")}</b><i>${t(e.meta.weekday||"")}　${t((e.lunar||{}).text||"")}</i></div>
      <div class="mp-al-gz">${t(n.year||"")}年　${t(n.month||"")}月　${t(n.day||"")}日　属${t(n.shengXiao||"")}　建除 ${t(e.zhiXing||"")}日　${w}</div>
      <div class="mp-al-yiji">
        <div class="mp-al-col"><em>宜</em><div class="mp-al-chips">${p(e.yi)}</div></div>
        <div class="mp-al-col"><em>忌</em><div class="mp-al-chips">${p(e.ji)}</div></div>
      </div>
      <div class="mp-al-grid">${r("二十八宿",c)}${r("日柱纳音",u)}${r("胎神",e.taiShen)}${r("冲煞",m)}</div>
      <div class="mp-al-row"><em>吉神方位</em><div class="mp-al-chips">${x("喜神",d.xiShen)}${x("财神",d.caiShen)}${x("福神",d.fuShen)}${x("阳贵",d.yangGui)}${x("阴贵",d.yinGui)}</div></div>
      <div class="mp-al-row"><em>时刻吉凶</em><div class="mp-al-hours">${f}</div></div>
      <div class="mp-al-row"><em>吉配生肖</em><div class="mp-al-chips">${z.liuhe?`<span class="mp-al-chip">六合·${t(z.liuhe)}</span>`:""}${p(z.sanhe||[])}</div></div>
      ${e.dailyHexagram?`<div class="mp-al-hex">每日一卦：<b>${t(e.dailyHexagram.name)}</b>　${t(e.dailyHexagram.meaning||"")}</div>`:""}
      <div class="mp-al-note">${t(e.meta&&e.meta.scope||"")}</div>
    </section>`};const Sa=" liuyao tarot meihua daliuren qimen xiaoliuren ",yn=" almanac zeri convert star wuyunliuqi ",Fa={cast:"先看卦名或牌名——事情此刻的样子；再看动爻、正逆位，变化在那里。",person:"先找「你」那一格（日主、命宫或主质）；再看被强调的字或星。",day:"先看今天值什么，再看宜忌那几栏。"};o.plainHTML=function(e){if(!e||e.system==="taiyi"||e.system==="qian"||e.system==="guanyin")return"";const n=e.brief&&e.brief.lead||"";if(!n)return"";const i=" "+String(e.system||"")+" ",p=Sa.indexOf(i)>=0?Fa.cast:yn.indexOf(i)>=0?Fa.day:Fa.person;return'<div class="mp-pl"><p class="mp-pl-lead">'+t(n)+'</p><p class="mp-pl-how">'+t(p)+"</p></div>"},o.taiyiHTML=function(e){if(!e||!e.taiyi||!e.meta)return"";const n=e.taiyi,i=e.wenchang||{},p=e.shiji||{},r=e.jishen||{},c=e.suan||{},u=e.jiang||{},m=e.geju||{},d=[[9,"巽"],[2,"离"],[7,"坤"],[4,"震"],[5,"中"],[6,"兑"],[3,"艮"],[8,"坎"],[1,"乾"]].map(Z=>{const T=Z[0],j=Z[1],ge=n.palace===T,Se=i.num===T,I=p.palace===T,he=(ge?'<i class="mp-ty-mark">太乙</i>':"")+(I?'<i class="mp-ty-mark s">始击</i>':"")+(Se?'<i class="mp-ty-mark w">文昌</i>':"");return`<div class="mp-ty-cell${ge?" on":""}${j==="中"?" mid":""}"><b>${t(j)}</b><em>${T}</em>${he}</div>`}).join(""),x=e.scope&&e.scope.notCovered||[],z=e.month||{},w=e.day||{},A=e.hour||{},_=z.taiyi&&z.taiyi.palaceName||"",D=String(z.taiyi&&z.taiyi.unitInPalace||""),pe=z.mu?z.mu.pos+"（"+z.mu.god+"）":"",X=z.jishen&&z.jishen.branch||"",U=w.taiyi&&w.taiyi.palaceName||"",J=String(w.taiyi&&w.taiyi.unitInPalace||""),ae=w.mu?w.mu.pos+"（"+w.mu.god+"）":"",P=w.jishen&&w.jishen.branch||"",R=A.taiyi&&A.taiyi.palaceName||"",ne=String(A.taiyi&&A.taiyi.unitInPalace||""),y=A.jishen&&A.jishen.branch||"",Ue=e.jixiong||{},Ce=e.verdict||{},ze=Ce.grade||Ue.grade||"xiong",Te=Ce.label||Ue.label||"凶",S=e.shenjiang||{},C=S.rows?`${S.stem}日、${S.day?"昼贵":"夜贵"}起${S.startBranch}${S.dir>0?"顺":"逆"}行；吉神下：${(S.goods||[]).join("、")||"无"}；凶神下：${(S.bads||[]).join("、")||"无"}`:"未排",L=Ue.grade||"xiong",fe=Ue.label||"凶",xe=e.gate&&e.gate.gate||"",we={掩:"客方的目和太乙挤在同一格",击:"始击挨在太乙左右",格:"太乙和始击隔一格正面对上",对:"文昌从对面顶过来",提:"客大将和文昌挤在一格",迫:"有将贴得太近，就在太乙前后一格",囚:"有将被关在太乙那一格里",关:"主客两边的人撞在一处"},$e=(m.list||[]).map(Z=>{const T=String(Z).charAt(0);return we[T]?T+"——"+we[T]:String(Z)}),h=L==="xiong"?`太乙站在${n.palaceName}宫（${n.dir}），值${xe}门，判凶：主客两边有几样撞到了一起。`:L==="daji"?`太乙站在${n.palaceName}宫（${n.dir}），值${xe}门，判大吉：位置和数都顺，门也在吉道上。`:L==="buhe"?`太乙站在${n.palaceName}宫（${n.dir}），值${xe}门，判不和：位置不冲突，但数上不合。`:`太乙站在${n.palaceName}宫（${n.dir}），值${xe}门，判吉：位置不冲突。`;return`<section class="mp-ty" aria-label="太乙神数">
      <div class="mp-ty-h">
        <span class="mp-ty-y">${t(String(e.meta.year))} 年</span>
        <span class="mp-ty-j">${t(e.meta.dunText||"")}${t(String(e.meta.ju))}局</span>
        <span class="mp-ty-m">太乙临 ${t(n.palaceName||"")} 宫</span>
        <span class="mp-ty-m">${t(xe)}</span>
      </div>
      <div class="mp-ty-g">${d}</div>
      <div class="mp-ty-plain">
        <p class="mp-ty-lead">${t(h)}</p>
        <p>先看太乙落在哪一格——那是「主」这一年的位置，整张盘围着它转。</p>
        <p>${t(xe)}门一值三十年，管的是这三十年的大环境，不是今年单一年的事。</p>
        <p>判${t(fe)}，是因为${t($e.length?$e.join("；"):"八种位置关系一个都没犯")}。</p>
        <p class="mp-ty-close">这一层只摆位置和数，不回答事情成不成；想看每一步怎么来的，展开下面的细目。</p>
      </div>
      <details class="mp-ty-det">
        <summary>细目（想核对推导再展开）</summary>
        <div class="mp-ty-sec"><em>太乙</em>第 ${t(String(n.palace||""))} 宫（${t(n.dir||"")}），三年里的第 ${t(String(n.yearInPalace||""))} 年，${t(n.li||"")}</div>
        <div class="mp-ty-sec"><em>八门</em>${t(xe)}　八门三十年一转，1954 年从休门起</div>
        <div class="mp-ty-sec"><em>文昌</em>${t(i.pos||"")}（${t(i.god||"")}，${t(i.palaceName||"")}宫）　十八年一周</div>
        <div class="mp-ty-sec"><em>定目</em>${t(e.dingmu&&e.dingmu.pos||"")}（${t(e.dingmu&&e.dingmu.god||"")}）　<em>三基</em>君${t(e.sanji&&e.sanji.jun||"")} 臣${t(e.sanji&&e.sanji.chen||"")} 民${t(e.sanji&&e.sanji.min||"")}</div>
        <div class="mp-ty-sec"><em>五福</em>${t(e.wufu&&e.wufu.palaceName||"")}宫　<em>大游</em>${t(e.dayou&&e.dayou.palaceName||"")}宫　<em>十精</em>天乙${t(e.shijing&&e.shijing.tianyi||"")} 地乙${t(e.shijing&&e.shijing.diyi||"")} 直符${t(e.shijing&&e.shijing.zhifu||"")}</div>
        <div class="mp-ty-sec"><em>数和</em>主算 ${t(e.heshu&&e.heshu.zhu&&e.heshu.zhu.text||"")}　客算 ${t(e.heshu&&e.heshu.ke&&e.heshu.ke.text||"")}</div>
        <div class="mp-ty-sec"><em>月计</em>太乙在 ${t(_)} 宫（第 ${t(D)} 月）　天目 ${t(pe)}　计神 ${t(X)}</div>
        <div class="mp-ty-sec"><em>日计</em>太乙在 ${t(U)} 宫（第 ${t(J)} 日）　天目 ${t(ae)}　计神 ${t(P)}</div>
        <div class="mp-ty-sec"><em>时计</em>太乙在 ${t(R)} 宫（第 ${t(ne)} 时）　计神 ${t(y)}</div>
        <div class="mp-ty-sec"><em>吉凶</em><b class="mp-ty-jx ${t(ze)}">${t(Te)}</b> ${t(e.jixiong&&e.jixiong.text||"")}</div>
        <div class="mp-ty-sec"><em>神将</em>${t(C)}</div>
        <div class="mp-ty-sec"><em>计神</em>${t(r.branch||"")}（${t(r.god||"")}）　<em>始击</em>${t(p.pos||"")}（${t(p.god||"")}，${t(p.palaceName||"")}宫）</div>
        <div class="mp-ty-sec"><em>主算</em>${t(String(c.zhu||""))}　主大将${t(u.zhuDaName||"")}宫　主参将${t(u.zhuCanName||"")}宫</div>
        <div class="mp-ty-sec"><em>客算</em>${t(String(c.ke||""))}　客大将${t(u.keDaName||"")}宫　客参将${t(u.keCanName||"")}宫</div>
        <div class="mp-ty-sec"><em>格局</em>${m.list&&m.list.length?t(m.list.join("；")):"四将不相犯，没有掩、迫、囚、格、关"}</div>
        <div class="mp-ty-sec"><em>积年</em>${t(String(e.meta.jinian||""))}　残年 ${t(String(e.meta.rest360||""))}　${t(e.year?e.year.jiName:"")}${t(e.year?String(e.year.jiYear):"")}年　${t(e.year?e.year.yuanName:"")}第 ${t(e.year?String(e.year.yuanYear):"")} 年</div>
        <div class="mp-ty-note">算到太乙、八门、文昌、计神、始击、主客算与四将、五种格局；${t(x.join("、"))}未收录，盘上不显示。将落中五时只标数不加宫名。</div>
      </details>
    </section>`},o.wuyunliuqiHTML=function(e){if(!e||!e.zhongyun||!e.year)return"";const n=e.zhongyun,i=e.current||{},p=[];e.special&&e.special.taiYi&&p.push("太乙天符"),e.special&&e.special.tianFu&&!e.special.taiYi&&p.push("天符"),e.special&&e.special.suiHui&&!e.special.taiYi&&p.push("岁会"),e.special&&e.special.tongTianFu&&p.push("同天符"),e.special&&e.special.tongSuiHui&&p.push("同岁会");const r=(u,m)=>(u||[]).map(f=>{const d=m?f.qi:f.name,x=m?!!(i.keQi&&i.keQi.qi===f.qi):!!(i.keYun&&i.keYun.name===f.name),z=m?f.sitian?"司天":f.zaiquan?"在泉":"":f.taiShao||"";return`<div class="mp-wl-step${x?" on":""}"><span class="mp-wl-no">${f.no}</span><span>${t(d||"")}</span><span class="mp-wl-tg">${t(z)}</span><span class="mp-wl-tm">${t(f.startTime||"")}—${t(f.endTime||"")}</span></div>`}).join(""),c=p.map(u=>`<span class="mp-wl-tag on">${t(u)}</span>`).join("");return`<section class="mp-wl" aria-label="五运六气">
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
      </section>`}const n=e.primary||{},i=(e.scales||[]).map(r=>{const c=Math.max(0,Math.min(100,r.converted||0)),u=r.level&&r.level!=="否";return`<div class="mp-cs-row${n.key===r.key?" main":""}">
        <span class="mp-cs-n">${t(r.name)}</span>
        <span class="mp-cs-track"><i class="${u?"on":""}" style="width:${c}%"></i><b class="mp-cs-tick" style="left:40%"></b></span>
        <span class="mp-cs-v">${c}</span>
        <span class="mp-cs-l">${t(r.level||"")}</span>
      </div>`}).join(""),p=(e.care||[]).map(r=>`<li>${t(r)}</li>`).join("");return`<section class="mp-cs" aria-label="中医体质结果">
      <div class="mp-cs-h">
        <span class="mp-cs-main">${t(n.name||"—")}</span>
        <span class="mp-cs-meta"><b>${t(n.oneLine||"")}</b><i>${e.secondary?`兼夹 ${t(e.secondary.name)}（${Math.round(e.secondary.converted)}）`:"无兼夹"}${e.flat?" · 区分度不足":""}</i></span>
        <span class="mp-cs-count">已答 ${e.meta?e.meta.answered:0}/${e.meta?e.meta.total:0} 题</span>
      </div>
      <div class="mp-cs-bars">${i}</div>
      <div class="mp-cs-sec"><em>这体质</em>${t(n.trait||"")}</div>
      <div class="mp-cs-sec"><em>倾向</em>${t(n.tendency||"")}</div>
      <div class="mp-cs-care"><b>调养方向</b><ul>${p}</ul></div>
      <div class="mp-cs-note">${t(e.note||"")}</div>
    </section>`},o.mbtiHTML=function(e){if(!e)return"";if(e.needAnswers&&Array.isArray(e.questions)){const r=e.questions.map(c=>`<li>${t(c.text)}</li>`).join("");return`<section class="mp-mb-paper" aria-label="十六型人格问卷">
        <div class="mp-mb-h">
          <span class="mp-mb-meta"><b>十六型人格问卷</b><i>${e.total} 题 · 每题 1 完全不像 / 5 很像我</i></span>
          <span class="mp-mb-count">填完分数再看结果</span>
        </div>
        <ol>${r}</ol>
        <div class="mp-mb-note">${t(e.note||"")}</div>
      </section>`}const n=(e.dims||[]).map(r=>{const c=Math.round((r.pct||0)*100),u=r.picked===r.left,m=Math.max(2,c),f=u?r.leftSay:r.rightSay;return`<div class="mp-mb-dim">
        <div class="mp-mb-dh"><b class="${u?"on":""}">${t(r.left)}</b><em>${t(r.name)}</em><b class="${u?"":"on"}">${t(r.right)}</b></div>
        <div class="mp-mb-bar ${u?"l":"r"}"><em style="width:${m}%"></em></div>
        <div class="mp-mb-df">取 ${t(r.picked)} · ${t(r.strength)} ${c}%</div>
        <div class="mp-mb-ds">${t(f)}</div>
      </div>`}).join(""),i=e.profile||{},p=(i.stack||[]).map((r,c)=>`<span class="${c===0?"lead":""}"><b>${t(r.code)}</b>${t(r.say)}</span>`).join("");return`<section class="mp-mb" aria-label="十六型人格结果">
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
        ${p?`<div class="mp-mb-sec"><em>认知功能</em>主导 ${t((i.stack[0]||{}).code||"")} → 依次展开</div><div class="mp-mb-fn">${p}</div>`:""}
        <div class="mp-mb-sec"><em>工作</em>${t(i.work||"")}</div>
        <div class="mp-mb-sec"><em>关系</em>${t(i.love||"")}</div>
        <div class="mp-mb-sec"><em>学习</em>${t(i.study||"")}</div>
        <div class="mp-mb-sec"><em>课题</em>${t(i.growth||"")}</div>
      </div>
      <div class="mp-mb-note">${t(e.note||"")}</div>
    </section>`};const Ia=[["巽","离","坤"],["震","中","兑"],["艮","坎","乾"]],Ba={坎:"正北",艮:"东北",震:"正东",巽:"东南",离:"正南",坤:"西南",兑:"正西",乾:"西北",中:"中宫"},wn=["生气","延年","天医","伏位"],Oe=(e,n)=>`<span class="mp-fs-chip${n?" "+n:""}">${t(e)}</span>`,Ot=(e,n,i)=>`<div class="mp-fs-cell${e==="中"?" center":""}"><div class="mp-fs-top"><span class="mp-fs-gua">${t(e)}</span><span class="mp-fs-dir">${t(Ba[e]||"")}</span>${n||""}</div>`+(i||"")+"</div>",Xt=e=>e.length?`<dl class="mp-fs-facts">${e.map(([n,i])=>`<div class="mp-fs-row"><dt>${t(n)}</dt><dd>${t(i)}</dd></div>`).join("")}</dl>`:"",qa=(e,n,i,p,r,c)=>`<section class="mp-quick mp-fs" aria-label="风水结果"><div class="mp-quick-h"><b>${t(e)}</b>${n?`<span class="mp-fs-sub">${t(n)}</span>`:""}</div>`+(i.length?`<div class="mp-fs-chips">${i.join("")}</div>`:"")+p+r+c.filter(Boolean).map(u=>`<div class="mp-fs-note">${t(u)}</div>`).join("")+"</section>",ca=(e,n)=>`<div class="mp-fs-grid" role="group" aria-label="${t(n)}">`+Ia.map(i=>i.map(p=>{const r=e.find(m=>m&&m.palace===p);if(!r)return Ot(p,"","");const c=wn.includes(r.star),u=`<span class="mp-fs-star"${r.role?` title="${t(r.role)}"`:""}>${t(r.star)}<em class="${c?"ok":"bad"}">${c?"吉":"凶"}</em></span>`;return Ot(p,u,"")}).join("")).join("")+"</div>";function $n(e,n){const i=n.period,p={};for(const w of e.palaces||[])p[w.palace]=w;const r=`<div class="mp-fs-key">每宫依次为 <b>运</b>／<b>山</b>／<b>向</b> 三星；底色高亮＝当运（${t(i)}运）</div><div class="mp-fs-grid" role="group" aria-label="玄空九宫（运/山/向）">`+Ia.map(w=>w.map(A=>{const _=p[A];if(!_)return Ot(A,"","");const D=[["运",_.yun],["山",_.shan],["向",_.xiang]].map(([pe,X])=>`<span class="${X===i?"on":""}" title="${t(pe)}星 ${t(X)}">${t(X)}</span>`).join("");return Ot(A,"",`<div class="mp-fs-nums">${D}</div>`)}).join("")).join("")+"</div>",c=e.wangShanWangXiang||{},u=n.jianXiang||{},m=e.timeFlying||null,f=[Oe(u.active?`兼${u.jian} ${u.offset}° · 替卦`:"正向 · 下卦",u.active?"ok":""),Oe(`山盘 ${n.shanCenter.star}${n.shanCenter.name} · ${n.shanCenter.fly}`),Oe(`向盘 ${n.xiangCenter.star}${n.xiangCenter.name} · ${n.xiangCenter.fly}`),Oe(c.byChart?"盘面：到山到向":"盘面：未到山到向",c.byChart?"ok":""),Oe(c.byTable===null?"表法：替卦不套":c.byTable?"表法：在列":"表法：未列",c.byTable?"ok":"")],d=(w,A)=>`${A} ${w.star}${w.name}（${w.fly}，${w.basis}${w.mode==="替卦"?`；原运星 ${w.original}${w.replaced?"，已替":"，用替而未替"}`:""}）`,x=m?[["year","年"],["month","月"],["day","日"],["hour","时"]].filter(([w])=>m[w]).map(([w,A])=>`${A}${m[w].centerName}（${m[w].fly}）`).join("　"):"",z=Xt([...u.active?[["替卦",`${u.note}${c.byTable===null?" 正向旺山旺向表不适用于替卦。":""}`]]:[],["入中",`${d(n.shanCenter,"山盘")}；${d(n.xiangCenter,"向盘")}`],["当运",`山星${i}落 ${e.dangYun.shan.text}；向星${i}落 ${e.dangYun.xiang.text}`],["合十",`山星：${(e.heshi.shan||[]).join("、")||"无"}；向星：${(e.heshi.xiang||[]).join("、")||"无"}`],["表法",`${c.note||""}${(c.table||[]).length?` 本运所列：${c.table.join("、")}。`:" 本运表法无局。"}`],...x?[["年月日时",`${x}${m.meta&&m.meta.note?`　${m.meta.note}`:""}`]]:[]]);return qa(u.active?"玄空替卦":"玄空下卦",`${n.periodLabel} · 坐${n.sitting} · 向${n.facing}`,f,r,z,[n.note,e.disclaimer])}function ja(e,n){const i=e.mingGua||{},p=ca([...e.luckyDirections||[],...e.unluckyDirections||[]],"八宅八向（吉凶）"),r=[Oe(i.compatible||"—"),Oe(`${n.gender}命 · ${n.guaYear} 年立春界`)],c=[];if(e.yearlyFlying){const u=e.yearlyFlying;c.push(["年紫白",`${u.centerName}入中；${u.palaces.filter(m=>m.palace!=="中").map(m=>`${m.palace}${m.name}`).join("、")}`])}return qa("八宅命卦",`${i.num}${i.gua}（${i.group}）· ${i.direction}`,r,p,Xt(c),[n.note,e.disclaimer])}function kn(e,n){const i=e.layout||{},p=ca(e.houseStars||[],"宅卦八向（吉凶）"),r=[Oe(`${n.houseGua}宅 · ${n.houseGroup}`),Oe(`坐${n.sitting}`),Oe(`向${n.facing}`)],c=[["门",i.door],["灶",i.stove],["床",i.bed],["厕",i.toilet]];return e.mingMatch&&c.push(["命宅配",e.mingMatch.text]),qa("门主灶",`${n.houseGua}宅 · 坐${n.sitting} · 向${n.facing}`,r,p,Xt(c),[n.birthNote,e.disclaimer])}o.fengshuiHTML=function(e){if(!e||e.system!=="fengshui")return o.quickHTML(e);const n=e.meta||{};return n.action==="xuankong"?$n(e,n):n.action==="advise"?kn(e,n):ja(e,n)},o.perfHTML=function(e){if(!e)return"";const n=m=>typeof m=="number"&&isFinite(m)?`${Math.max(0,Math.round(m))}ms`:"",i=e.cached===!0?"（已缓存）":e.cached===!1?"（首次加载）":"",p=[];n(e.engineMs)&&p.push(`引擎 ${n(e.engineMs)}${i}`),n(e.computeMs)&&p.push(`排盘 ${n(e.computeMs)}`),n(e.renderMs)&&p.push(`渲染 ${n(e.renderMs)}`);const r=n(e.totalMs);if(!p.length&&!r)return"";const c=r?`首屏 ${r}`:"耗时";return`<div class="mp-perf" title="本机这一次的实测耗时，不含网络与服务端；换机器、首次加载与已缓存会不同">${p.length?`${c}｜${p.join(" · ")}`:c}</div>`},o.zeriHTML=function(e){if(!e||!e.compare||e.compare.mode!=="candidates"||!Array.isArray(e.days))return o.quickHTML(e);const n=e.meta||{},i=e.shenshaRef||{},p=e.compare.best?e.compare.best.date:"",r=e.days.map(m=>{const f=m.date===p,d=m.excluded||m.verdict==="回避"?"bad":m.verdict==="推荐"?"good":"",x=m.grade||{},z=x.label?`<b>${t(x.label)}</b><em>吉${t(x.ji)} / 凶${t(x.xiong)}　${t(x.decision||"")}</em>`:"—";return`<tr class="mp-zr-row${f?" top":""}${m.excluded?" off":""}">
        <th scope="row"><b>${t(m.date)}</b>${f?'<i class="mp-zr-best">最优</i>':""}
          <em>${t(m.weekday)}　${t(m.lunar)}</em></th>
        <td><b>${t(m.dayGanZhi)}</b><em>${t(m.zhiXing)}日</em></td>
        <td class="mp-zr-score">${t(m.score)}</td>
        <td class="mp-zr-grade">${z}</td>
        <td><span class="mp-zr-v ${d}">${t(m.verdict)}</span></td>
        <td class="mp-zr-why">${t(m.reasons.join("；")||"无特别加减分")}</td>
      </tr>`}).join(""),c=(m,f)=>`<span><em>${t(m)}</em>${f.length?t(f.join("、")):"无"}</span>`,u=e.compare.best?`这一组最优：<b>${t(e.compare.best.date)}</b>（${t(e.compare.best.score)} 分 · ${t(e.compare.best.verdict)}）`+(e.compare.best.ties.length>1?`；同分 ${t(e.compare.best.ties.filter(m=>m!==e.compare.best.date).join("、"))}`:""):"这一组都因冲属相被排除，没有可用的日子";return`<section class="mp-zr" aria-label="择日候选比较">
      <div class="mp-zr-h"><b>择日 · ${t(n.task||"")}</b>
        <span>候选 ${t(n.days)} 天${n.shengXiao?`　当事人属${t(n.shengXiao)}`:"（未给属相，未做冲煞排除）"}</span></div>
      <div class="mp-zr-lead">${u}</div>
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
    </section>`},o.quickHTML=function(e){if(!e)return"";const i={almanac:"黄历",zeri:"择日",chenggu:"称骨",xiaoliuren:"小六壬",star:"星座",trend:"人生 K 线",fengshui:"风水",name:"起名",convert:"公农历转换",mbti:"十六型人格"}[e.system]||"速查",p=e.summary||"",r=p?`<pre class="mp-quick-pre">${t(p)}</pre>`:"";return`<section class="mp-quick" aria-label="${t(i)}结果">
      <div class="mp-quick-h"><b>${t(i)}</b></div>
      ${r}
    </section>`},o.summaryCardPNG=function(e,n,i){try{if(typeof document>"u"||!document.createElement)return"";const p=i||{},r=n,c=r&&r.outline||[],u=(r&&r.tables||[]).filter(O=>Array.isArray(O.rows)&&O.rows.length),m=String(e&&e.system||""),f={bazi:"八字",ziwei:"紫微斗数",liuyao:"六爻",meihua:"梅花易数",qimen:"奇门遁甲",daliuren:"大六壬",hepan:"合盘",tarot:"塔罗",almanac:"黄历",zeri:"择日",chenggu:"称骨",xiaoliuren:"小六壬",qian:"福签",guanyin:"观音灵签",star:"星座",trend:"人生K线",fengshui:"风水",name:"起名",taiyi:"太乙",wuyunliuqi:"五运六气",convert:"公农历换算",mbti:"十六型人格",constitution:"中医体质"},d=String(r&&r.systemLabel||""),x=/^[\x20-\x7e]+$/.test(d)?f[m]||d:d||f[m]||m||"命理报告",z=900,w=44,A=z-w*2,_=24,D="rgb(27,27,27)",pe="rgb(63,58,51)",X="rgb(31,111,63)",U="rgb(111,106,96)",J="rgb(138,131,120)",ae="rgb(229,225,216)",P="rgb(238,235,228)",R=(O,re)=>`${re?"600 ":""}${O}px "PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif`,ne=document.createElement("canvas");ne.width=z,ne.height=4200;const y=ne.getContext?ne.getContext("2d"):null;if(!y)return"";const Ue="，。、；：？！）〕】》」』”’…·%,.;:?!)]}",Ce="（〔【《「『“‘([{",ze=(O,re)=>{const me=String(O),de=[];let ue="";const oe=be=>y.measureText(be).width<=re;for(let be=0;be<me.length;be+=1){const _e=me[be];if(ue&&!oe(ue+_e)){if(Ue.includes(_e)&&ue.length>1){const Fe=ue.slice(-1);de.push(ue.slice(0,-1)),ue=Fe+_e;continue}if(Ce.includes(ue.slice(-1))&&ue.length>1){const Fe=ue.slice(-1);de.push(ue.slice(0,-1)),ue=Fe+_e;continue}const De=Math.max(ue.lastIndexOf("　"),ue.lastIndexOf(" "));De>ue.length*.5?(de.push(ue.slice(0,De)),ue=ue.slice(De+1)+_e):(de.push(ue),ue=_e);continue}ue+=_e}ue&&de.push(ue);for(let be=1;be<de.length;be+=1){if(de[be].length>2||de[be-1].length<2)continue;const _e=de[be-1].slice(-1)+de[be];oe(_e)&&(de[be-1]=de[be-1].slice(0,-1),de[be]=_e)}return de.length?de:[""]},Te=(O,re)=>{let me=String(O).replace(/…+$/,"");if(y.measureText(me+"…").width<=re)return me+"…";for(;me.length>1&&y.measureText(me+"…").width>re;)me=me.slice(0,-1);return me.replace(/[，、；：,;:\s]+$/,"")+"…"},S=(O,re,me)=>{const de=ze(O,re),ue=de.slice(0,me);return de.length>me&&(ue[me-1]=Te(ue[me-1],re)),ue},C=r&&r.envelope||null,L=C&&C.verdict||null,fe=e&&e.slip||null,xe=String(L&&L.headline||e&&e.brief&&e.brief.headline||e&&e.factHead&&e.factHead.headline||e&&e.brief&&e.brief.lead||(fe&&fe.no?`第 ${fe.no} 签「${fe.title||""}」${fe.level?"（"+fe.level+"）":""}`:"")).trim(),we=String(e&&e.brief&&e.brief.lead||L&&L.condition||e&&e.factHead&&e.factHead.note||"").trim(),$e=O=>String(O).replace(/[^\u4e00-\u9fa5A-Za-z0-9]/g,""),h=$e(xe),Z=O=>{const re=$e(O);return re.length>=6&&h.length>=6&&(h.includes(re)||re.includes(h))},T=we&&Z(we)||m==="tarot"&&e&&Array.isArray(e.cards)?"":we;y.fillStyle=D,y.font=R(26,!0);let j=54;y.fillText(`${x} · 盘面`,w,j);const ge=[],Se=e&&e.solarTime||null,I=O=>String(O).padStart(2,"0"),he=e&&e.input||{},Ve=e&&e.meta||{},He=O=>O&&O.year?`${O.year}-${I(O.month)}-${I(O.day)}`:"",vt=O=>O&&O.year?`${He(O)}${O.hour===void 0?"":" "+I(O.hour)+":"+I(O.minute||0)}`:"",ft=he.datetime?String(he.datetime).replace("T"," "):typeof he.solar=="string"?`${he.solar}${he.hour===void 0?"":" "+I(he.hour)+":"+I(he.minute||0)}`:vt(he.civil||(he.solar&&typeof he.solar=="object"?he.solar:null))||vt(he),yt=Se&&Se.civilText||ft||p.time||Ve.datetime||Ve.date||Ve.solarDate||Ve.startDate||Ve.birth||e&&e.castAt;yt&&ge.push(String(yt).replace("T"," ")),Se&&Se.trueSolarText&&Se.civilText&&Se.trueSolarText!==Se.civilText&&ge.push(`真太阳 ${String(Se.trueSolarText).slice(11)}`),(Se&&/减 1 小时/.test(String(Se.note||""))||he.dst&&he.dst.applied)&&ge.push("夏令时已校正"),he.gender&&ge.push(he.gender==="male"?"男":"女"),he.address&&ge.push(String(he.address)),ge.length?(y.fillStyle=U,y.font=R(13),y.fillText(S(ge.join("　"),A,1)[0],w,j+24),j+=62):j+=34;const lt=O=>{y.fillStyle=X,y.font=R(16,!0),y.fillText(O,w,j),j+=26};if(xe){y.fillStyle=X,y.font=R(15,!0),y.fillText("结论",w,j),j+=26,y.fillStyle=D,y.font=R(22,!0);const O=S(xe,A,3);if(O.forEach((re,me)=>y.fillText(re,w,j+me*32)),j+=O.length*32,T){y.font=R(14);const re=S(T,A,2);y.fillStyle=U,y.font=R(14),re.forEach((me,de)=>y.fillText(me,w,j+4+de*24)),j+=4+re.length*24}j+=20}const v=()=>{lt("四柱");const O=["year","month","day","hour"],re=["年柱","月柱","日柱","时柱"],me=A/4,de=j+6;y.font=R(13),re.forEach((Fe,Ne)=>{y.fillStyle=J,y.fillText(Fe,w+Ne*me+14,j-4)}),O.forEach((Fe,Ne)=>{const it=e.pillars[Fe];if(!it)return;const Je=w+Ne*me;y.strokeStyle=ae,y.lineWidth=1,y.strokeRect(Je+2,de,me-8,150),y.fillStyle=D,y.font=R(30,!0),y.fillText(it.stem,Je+16,de+42),y.fillText(it.branch,Je+16,de+80),y.fillStyle=J,y.font=R(12.5),y.fillText(it.stemTenGod||"",Je+68,de+40),y.fillStyle=pe,y.font=R(12.5),y.fillText("藏 "+(it.hidden||[]).map(Ee=>Ee.stem).join("·"),Je+16,de+108),y.fillStyle=J,y.font=R(11.5),y.fillText(it.nayin||"",Je+16,de+132)}),j=de+150+22;const ue=e&&e.wuxing||{},oe=["木","火","土","金","水"],be=oe.map(Fe=>Number(ue[Fe])||0),_e=be.reduce((Fe,Ne)=>Fe+Ne,0);if(_e>0){lt("五行占比");const Fe=Math.max.apply(null,be)||1,Ne=be.map(Je=>Math.round(Je/_e*100)),it=100-Ne.reduce((Je,Ee)=>Je+Ee,0);it&&(Ne[be.indexOf(Fe)]+=it),oe.forEach((Je,Ee)=>{const gt=be[Ee],On=Ne[Ee],Na=j+Ee*24;y.fillStyle=pe,y.font=R(13),y.fillText(Je,w,Na+10),y.fillStyle=P,y.fillRect(w+24,Na,600,11),gt>0&&(y.fillStyle=X,y.fillRect(w+24,Na,Math.max(2,600*(gt/Fe)),11)),y.fillStyle=U,y.font=R(12),y.fillText(`${On}%`,w+636,Na+10)}),j+=oe.length*24+12}const De=e.dayun&&e.dayun.list||[];if(De.length){const Fe=e.dayun.startAge&&e.dayun.startAge.years||0;lt(`大运 · 起运 ${Fe} 岁`);const Ne=De.slice(0,8),it=A/Ne.length;Ne.forEach((Je,Ee)=>{const gt=w+Ee*it;y.fillStyle=D,y.font=R(16,!0),y.fillText(Je.ganzhi,gt,j+14),y.fillStyle=U,y.font=R(11.5),y.fillText(`${Je.startAge} 岁`,gt,j+34)}),j+=64}},F=()=>{lt("十二宫");const O=4,re=8,me=(A-re*(O-1))/O,de=100;e.palaces.forEach((oe,be)=>{const _e=w+be%O*(me+re),De=j+Math.floor(be/O)*(de+re);y.strokeStyle=ae,y.lineWidth=1,y.strokeRect(_e,De,me,de),y.fillStyle=D,y.font=R(13.5,!0),y.fillText(String(oe.palace||""),_e+8,De+18),y.fillStyle=J,y.font=R(11.5);const Fe=`${oe.branch||""}${oe.isBody?" · 身":""}`;y.fillText(Fe,_e+me-8-y.measureText(Fe).width,De+18);const Ne=(oe.stars||[]).filter(Ee=>Ee.type==="主星"),it=(oe.stars||[]).filter(Ee=>Ee.type!=="主星");y.fillStyle=pe,y.font=R(12.5);const Je=Ne.length?Ne.map(Ee=>`${Ee.name}${Ee.brightness?" "+Ee.brightness:""}${Ee.mutagen?"·"+Ee.mutagen:""}`).join("　"):"（无主星）";ze(Je,me-16).slice(0,2).forEach((Ee,gt)=>y.fillText(Ee,_e+8,De+38+gt*17)),it.length&&(y.fillStyle=U,y.font=R(11),y.fillText(S(it.map(Ee=>Ee.name).join("·"),me-16,1)[0],_e+8,De+76)),oe.daxian&&(y.fillStyle=J,y.font=R(10.5),y.fillText(`${oe.daxian.start}–${oe.daxian.end}`,_e+8,De+92))});const ue=Math.ceil(e.palaces.length/O);j+=ue*de+(ue-1)*re+34},Le=m==="bazi"&&e&&e.pillars||m==="ziwei"&&e&&Array.isArray(e.palaces)&&e.palaces.length||m==="liuyao"&&e&&e.ben||m==="tarot"&&e&&Array.isArray(e.cards)&&e.cards.length,te=(O,re=A)=>S(O,re,1)[0],at=()=>{const O=(e.cards||[]).filter(Boolean);O.length&&(lt("牌阵"),O.forEach(re=>{y.fillStyle=D,y.font=R(15,!0),y.fillText(te(`${re.position}　${re.name}`,A-120),w,j),y.fillStyle=X,y.font=R(13,!0),y.fillText(re.orientation||"",z-w-44,j),j+=21;const me=[re.astro||re.role,(re.keywords||[]).join("、")].filter(Boolean).join("　");me&&(y.fillStyle=J,y.font=R(11.5),y.fillText(te(me),w,j),j+=17),re.image&&(y.font=R(11),y.fillText(te(`牌面：${re.image}`),w,j),j+=17),j+=8}),j+=6)},Ge=()=>{const O=[e.ben,e.bian].filter(de=>de&&Array.isArray(de.lines)&&de.lines.length);if(!O.length)return;lt("卦象");const re=Math.round((A-40)/2),me=27;O.forEach((de,ue)=>{const oe=w+ue*(re+40);y.fillStyle=X,y.font=R(14,!0),y.fillText(`${ue?"变卦":"本卦"} ${de.name||""}`,oe,j),y.fillStyle=J,y.font=R(11),y.fillText(`${de.palace||""}${de.palaceElement?"·"+de.palaceElement:""}`,oe+118,j),de.lines.slice().reverse().forEach((be,_e)=>{const De=j+24+_e*me;y.fillStyle=be.moving?D:pe,be.yinYang==="阴"?(y.fillRect(oe,De,25,6),y.fillRect(oe+37,De,25,6)):y.fillRect(oe,De,62,6),be.moving&&(y.strokeStyle=X,y.beginPath(),y.arc(oe+72,De+3,4,0,6.29),y.stroke());const Fe=be.position===de.shi?"世":be.position===de.ying?"应":"";Fe&&(y.fillStyle=J,y.font=R(10.5),y.fillText(Fe,oe+84,De+7)),y.fillStyle=pe,y.font=R(11.5),y.fillText(te(`${be.ganzhi||""}${be.element||""}　${be.liuqin||""}${be.liushen?"/"+be.liushen:""}`,re-90),oe+100,De+7)})}),j+=24+6*me+14};m==="bazi"&&e&&e.pillars?v():m==="ziwei"&&e&&Array.isArray(e.palaces)&&e.palaces.length?F():m==="liuyao"&&e&&e.ben?Ge():m==="tarot"&&e&&Array.isArray(e.cards)&&at();const Ze=c.map(O=>({label:String(O.label||""),text:String(O.text||"")})).filter(O=>O.text.trim()),wt=(Ze.length?[]:String(e&&e.summary||"").split(`
`).map(O=>O.trim().replace(/^【[^】]*】\s*/,"").replace(/^\d{4}-\d{2}-\d{2}\s*/,"")).filter(O=>O&&!/^(口径|※|⚠|注：|神煞依据|卷十依据|比较口径|起法)/.test(O))).filter(O=>!Z(O));if(Ze.length)lt("摘要"),Ze.slice(0,5).forEach(O=>{y.fillStyle=J,y.font=R(13.5,!0),y.fillText(O.label,w,j),y.fillStyle=pe,y.font=R(15);const re=S(O.text,A-78,3);re.forEach((me,de)=>y.fillText(me,w+78,j+de*_)),j+=re.length*_+10}),Ze.length>5&&(y.fillStyle=J,y.font=R(12),y.fillText(`另有 ${Ze.length-5} 条摘要，见 PDF`,w,j+4),j+=22),j+=8;else if(wt.length){lt("盘面要点");const O=18,re=[];let me=0;const de=m==="liuyao"&&e&&e.ben?wt.filter(oe=>!/^(上爻|五爻|四爻|三爻|二爻|初爻)/.test(oe)&&!/^(本卦|变卦)/.test(oe)&&!/宫·[金木水火土]）$/.test(oe)):m==="tarot"&&e&&Array.isArray(e.cards)?wt.filter(oe=>!/^(过去|现在|未来)[：、（]/.test(oe)&&!/^牌面：/.test(oe)&&!/^你问的是/.test(oe)&&!/抽牌于/.test(oe)&&!(e.question&&$e(oe)===$e(e.question))):wt;for(const oe of de){if(me>=O)break;y.font=R(14.5);const be=S(oe,A,Math.min(2,O-me));re.push(be),me+=be.length}if(me>=O&&de.length>re.length){const oe=re[re.length-1];oe[oe.length-1]=Te(oe[oe.length-1],A)}y.fillStyle=pe,y.font=R(14.5);let ue=j+10;re.forEach(oe=>{oe.forEach(be=>{y.fillText(be,w,ue),ue+=22}),ue+=6}),j=ue+6}const dt=Le?null:u[0]||null;if(dt){const O=dt.rows.slice(0,8);y.fillStyle=X,y.font=R(16,!0),y.fillText(dt.title,w,j),j+=24,y.fillStyle=J,y.font=R(13),y.fillText(S(dt.columns.join(" · "),A,1)[0],w,j),j+=10,y.strokeStyle=ae,y.beginPath(),y.moveTo(w,j),y.lineTo(z-w,j),y.stroke(),j+=22,y.fillStyle=pe,y.font=R(14),O.forEach(re=>{y.fillText(S(re.filter(Boolean).join(" · "),A,1)[0],w,j),j+=32}),dt.rows.length>O.length&&(y.fillStyle=J,y.font=R(12),y.fillText(`另有 ${dt.rows.length-O.length} 行也在这张表里，见 PDF`,w,j-14),j+=12)}const st=Math.min(Math.round(j+78),ne.height),Ht=document.createElement("canvas");Ht.width=z,Ht.height=st;const We=Ht.getContext?Ht.getContext("2d"):null;return We?(We.fillStyle="rgb(255,255,255)",We.fillRect(0,0,z,st),We.drawImage&&We.drawImage(ne,0,0,z,st,0,0,z,st),We.fillStyle=X,We.fillRect(0,0,z,8),We.strokeStyle=ae,We.lineWidth=1,We.beginPath(),We.moveTo(w,st-56),We.lineTo(z-w,st-56),We.stroke(),We.fillStyle=J,We.font=R(12),We.fillText("内容用于传统文化学习与自我探索，不构成医疗、投资、法律或人事决策依据。",w,st-34),We.fillText("dsh-metaphysics · 本机计算，未上传任何数据 · 完整解读见 PDF",w,st-16),Ht.toDataURL?Ht.toDataURL("image/png"):""):""}catch(p){return o.summaryCardPNG.lastError=p&&p.message||String(p),typeof console<"u"&&console.warn&&console.warn("[metaphysics] 盘面图生成失败："+o.summaryCardPNG.lastError),""}};const pt=e=>{const n=/^data:([^;,]*)(;base64)?,([\s\S]*)$/i.exec(String(e||""));if(!n)return null;const i=n[1]||"application/octet-stream";try{const p=n[2]?atob(n[3]):decodeURIComponent(n[3]),r=new Uint8Array(p.length);for(let c=0;c<p.length;c+=1)r[c]=p.charCodeAt(c)&255;return new Blob([r],{type:i})}catch{return null}};o.saveDataURL=async function(e,n){const i={ok:!1,how:"",reason:""};if(!e)return i.reason="没有可保存的内容",i;const p=n||"download.png";let r=pt(e);if(!r)try{r=await(await fetch(e)).blob()}catch{r=null}let c="";try{r&&typeof URL.createObjectURL=="function"&&(c=URL.createObjectURL(r))}catch{c=""}const u=c||e,m=r&&r.type||"image/png",f=typeof window<"u"&&window.dshDesktop&&window.dshDesktop.fileActions||null;if(f&&typeof f.save=="function")try{const x=await f.save({url:u,name:p,mediaType:m,mode:"saveAs"});if(x&&x.status==="saved")return i.ok=!0,i.how="desktop",i.path=x.path||"",i;if(x&&x.status==="cancelled")return i.how="cancel",i.reason="已取消",i;if(x&&x.status==="requested")return i.ok=!0,i.how="download",i.reason="已交给浏览器下载",i;i.reason=x&&(x.reason||x.message)||"桌面宿主未完成保存"}catch(x){i.reason=x&&x.message||String(x)}if(!(!!f||typeof navigator<"u"&&/Electron/i.test(navigator.userAgent||""))&&r&&typeof window<"u"&&typeof window.showSaveFilePicker=="function")try{const x=(p.split(".").pop()||"png").toLowerCase(),w=await(await window.showSaveFilePicker({suggestedName:p,types:[{description:x.toUpperCase()+" 文件",accept:{[m]:["."+x]}}]})).createWritable();return await w.write(r),await w.close(),i.ok=!0,i.how="picker",i}catch(x){if(x&&x.name==="AbortError")return i.reason="已取消",i.how="cancel",i;i.reason=x&&x.message||String(x),x&&x.name==="SecurityError"&&(i.reason="宿主不允许另存为")}try{const x=document.createElement("a");return x.href=u,x.download=p,x.rel="noopener",document.body.appendChild(x),x.click(),x.remove(),c&&setTimeout(()=>{try{URL.revokeObjectURL(c)}catch{}},3e4),i.ok=!0,i.how="download",i}catch(x){i.reason="浏览器下载不可用："+(x&&x.message||String(x))}try{const x=window.open("","_blank");if(x&&x.document){x.document.title=p;const z=x.document.createElement("p");z.textContent="右键图片 →「图片另存为」即可保存："+p,z.style.cssText="font:14px/1.7 system-ui,sans-serif;margin:12px";const w=x.document.createElement("img");return w.src=e,w.alt=p,w.style.cssText="max-width:100%;display:block;margin:0 12px 12px",x.document.body.style.margin="0",x.document.body.appendChild(z),x.document.body.appendChild(w),i.how="window",i.reason=i.reason||"宿主未提供下载通道",i}}catch{}if(c)try{URL.revokeObjectURL(c)}catch{}return i.reason=i.reason||"宿主拦住了一切保存方式，可以改用「存 PDF」",i};const Ua="https://registry.npmjs.org/dsh-metaphysics/latest";o.signatureHTML=function(e){const n=window&&window.__MP_VER?String(window.__MP_VER).trim():"",i=o.wxQrLive(e);return`<div class="mp-sig">
        <span class="mp-sig-brand">烛微命盘${n?`<i>v${t(n)}</i>`:""}</span>
        <button type="button" class="mp-sig-btn" data-mp-qr="qq" aria-expanded="false">腾讯频道 pd48189034 · 看二维码</button>
        ${i?'<button type="button" class="mp-sig-btn" data-mp-qr="wx" aria-expanded="false">微信群 · 看二维码</button>':`<span class="mp-sig-note">微信群二维码已过期（${ie} 前有效），长期入口是腾讯频道</span>`}
        <button type="button" class="mp-sig-btn" data-mp-chk>检查更新</button>
        <span class="mp-sig-msg" role="status" aria-live="polite"></span>
        <div class="mp-sig-qr" data-qr-for="qq"><img src="${k}" alt="腾讯频道「烛微命盘」二维码，频道号 pd48189034" width="132" height="132" loading="lazy"><span>微信或 QQ 扫一扫，加入频道；也可以在腾讯频道里直接搜 pd48189034。</span></div>
        ${i?`<div class="mp-sig-qr" data-qr-for="wx"><img src="${W}" alt="微信群「dsh-metaphysics」群二维码，${ie} 前有效" width="240" height="240" loading="lazy"><span>微信扫一扫进群；群码 7 天有效，过期后走腾讯频道。</span></div>`:""}
      </div>`},o.wxQrLive=function(e){let n;if(typeof e=="string"&&/^\d{4}-\d{2}-\d{2}/.test(e))n=e.slice(0,10);else{const i=e instanceof Date?e:new Date(e===void 0?Date.now():e);if(isNaN(i.getTime()))return!0;n=`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`}return n<=ie};const Ma=(e,n)=>{const i=String(e).split(".").map(r=>parseInt(r,10)||0),p=String(n).split(".").map(r=>parseInt(r,10)||0);for(let r=0;r<Math.max(i.length,p.length);r+=1){const c=(i[r]||0)-(p[r]||0);if(c)return c>0?1:-1}return 0};o.checkUpdate=function(e,n){const i=window&&window.__MP_VER?String(window.__MP_VER).trim():"",p=d=>{e&&(e.textContent=d||"")},r=window&&typeof window.fetch=="function"?window.fetch:typeof fetch=="function"?fetch:null;if(!r)return p("");n&&(n.disabled=!0),p("正在查…");let c=null;try{c=new AbortController}catch{c=null}const u=setTimeout(()=>{try{c&&c.abort()}catch{}},8e3),m=d=>{clearTimeout(u),n&&(n.disabled=!1),p(d)};let f;try{f=r(Ua,c?{cache:"no-store",signal:c.signal}:{cache:"no-store"})}catch{return m("")}f.then(d=>d&&d.ok?d.json():null).then(d=>{const x=d&&d.version?String(d.version):"";return x?i?Ma(x,i)>0?m(`v${x} 可用，重装插件后生效`):m(`已是最新（v${i}）`):m(`最新 v${x}`):m("")}).catch(()=>m(""))},typeof document<"u"&&document&&typeof document.addEventListener=="function"&&!window.__MP_SIG_BOUND&&(window.__MP_SIG_BOUND=!0,document.addEventListener("click",e=>{const n=e.target&&e.target.closest?e.target.closest("[data-mp-qr]"):null;if(n){const p=n.parentElement&&n.parentElement.querySelector(`.mp-sig-qr[data-qr-for="${n.getAttribute("data-mp-qr")}"]`);if(p){const r=!p.classList.contains("on");typeof p.classList.toggle=="function"&&p.classList.toggle("on",r),n.setAttribute("aria-expanded",r?"true":"false")}return}const i=e.target&&e.target.closest?e.target.closest("[data-mp-chk]"):null;if(i){const p=i.parentElement&&i.parentElement.querySelector(".mp-sig-msg");o.checkUpdate(p,i)}}))})(),(function(){const s="mp.view",o=["perf","revision","handle","shadow","trace","caliber"],k=["head","chart","shortId","castAt","solar","body","interpret","followup","extra","sign"],W={chart:["bazi","ziwei","hepan","trend","fengshui","name"],ask:["liuyao","meihua","daliuren","qimen","tarot","xiaoliuren"],judge:["wuyunliuqi","taiyi","zeri"],quiz:["mbti","constitution"],lookup:["almanac","chenggu","qian","guanyin","star","convert"]},ie={quiz:["followup"],lookup:["followup"]};function K(ve){const Y=String(ve||""),M=Object.keys(W);for(let G=0;G<M.length;G++)if(W[M[G]].indexOf(Y)>=0)return M[G];return"chart"}const se=()=>{try{return window.localStorage||null}catch{return null}},Q=ve=>String(ve??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function Me(){try{const ve=window.location||{},Y=/(?:^|[?&#])dev=([^&]*)/.exec(String((ve.search||"")+(ve.hash||"")));if(Y)return Y[1]!=="0"&&Y[1]!=="false";const M=se();return!!(M&&M.getItem(s)==="dev")}catch{return!1}}function Ae(ve){const Y=se();if(Y)try{Y.setItem(s,ve?"dev":"user")}catch{}return!!ve}function Xe(ve){if(!ve||ve.__mpDevBound)return;ve.__mpDevBound=!0;let Y=0,M=0;ve.addEventListener("click",()=>{const G=Date.now();if(Y=G-M>1200?1:Y+1,M=G,Y<5)return;Y=0;const ee=Ae(!Me());ve.title=ee?"已切到开发者视图（再点五下切回）":"",typeof window.__MPRepaint=="function"&&window.__MPRepaint()})}function Re(ve,Y){const M=ve||{},G=Y||{},ee=typeof G.mode=="string"?G.mode==="dev":Me(),ke=ie[K(G.system)]||[],qe=k.filter(Ke=>ke.indexOf(Ke)<0);return ee&&qe.push(...o),qe.push("exportBar"),qe.map(Ke=>M[Ke]).filter(Boolean).join("")}function Be(ve){const Y=typeof ve=="string"?ve.replace(/^LY-/,""):"";return Y?'<p class="mp-shortid" title="同一组参数、同一版本算出来是同一个编号；回看或反馈时报它就行">盘号 '+Q(Y)+"</p>":""}window.__MPCompose={DEV_SECTIONS:o,USER_SEGS:k,TIER:W,TIER_SKIP:ie,tierOf:K,devOn:Me,setDev:Ae,bindDevSwitch:Xe,composeResult:Re,shortIdHTML:Be,esc:Q}})();try{typeof nt=="function"&&typeof nt.async=="function"&&(window.__mpReq=nt)}catch{}function Ji(s,o){return window.__MPCompose&&window.__MPCompose.composeResult?window.__MPCompose.composeResult(s,{system:o}):Object.keys(s).map(k=>s[k]).filter(Boolean).join("")}const Za=new Set;function Qi(){return!!(window.__MPCompose&&window.__MPCompose.devOn&&window.__MPCompose.devOn())}const ii="dsh-metaphysics/history-v1";function es(){try{const s=window.localStorage&&window.localStorage.getItem(ii),o=s?JSON.parse(s):[];return Array.isArray(o)?o.filter(k=>k&&typeof k=="object"&&typeof k.kind=="string").slice(0,20):[]}catch{return[]}}function si(s){try{window.localStorage&&window.localStorage.setItem(ii,JSON.stringify(s.slice(0,20)))}catch{}}const ts=(s,o)=>s.kind===o.kind&&s.date===o.date&&s.time===o.time&&s.gender===o.gender&&!!s.hourUnknown==!!o.hourUnknown&&s.trueSolar!==!1==(o.trueSolar!==!1)&&s.lateZi!==!1==(o.lateZi!==!1)&&s.address===o.address&&s.lines===o.lines&&s.question===o.question&&s.mhMode===o.mhMode&&s.upper===o.upper&&s.lower===o.lower&&s.direction===o.direction&&s.spread===o.spread&&s.changing===o.changing&&(s.kind!=="qimen"||s.qimenRule===o.qimenRule&&s.qLateZi===o.qLateZi)&&(s.kind!=="zeri"||s.task===o.task&&s.days===o.days&&s.shengXiao===o.shengXiao&&s.zCand===o.zCand)&&(s.kind!=="xiaoliuren"||s.xlrMode===o.xlrMode&&s.num1===o.num1&&s.num2===o.num2&&s.num3===o.num3)&&(s.kind!=="trend"||s.toAge===o.toAge)&&(s.kind!=="fengshui"||s.fsMode===o.fsMode&&s.fsPeriod===o.fsPeriod&&s.sitting===o.sitting&&s.facing===o.facing)&&(s.kind!=="name"||s.nnMode===o.nnMode&&s.surname===o.surname&&s.givenName===o.givenName&&s.limitN===o.limitN)&&(s.kind!=="convert"||s.convMode===o.convMode&&s.lunarDate===o.lunarDate&&!!s.leapMonth==!!o.leapMonth)&&(s.kind!=="hepan"||s.hpChart===o.hpChart&&s.partnerDate===o.partnerDate&&s.partnerTime===o.partnerTime&&s.partnerGender===o.partnerGender&&s.partnerAddress===o.partnerAddress&&!!s.thirdOn==!!o.thirdOn&&s.p2Date===o.p2Date&&s.p2Time===o.p2Time&&s.p2Gender===o.p2Gender&&s.p2Address===o.p2Address);function as(s,o){if(s==="bazi"){const W=["year","month","day","hour"].map(ie=>o.pillars&&o.pillars[ie]).filter(Boolean).map(ie=>ie.ganzhi).join(" ");return o.hourUnknown||o.pillars&&!o.pillars.hour?`${W}（时柱暂缺）`:W}return s==="ziwei"?`${o.soul?o.soul.branch:""}宫 ${o.bureau?o.bureau.name:""} ${o.lunar?o.lunar.year+"年":""}`.trim():s==="liuyao"?o.ben&&o.ben.name?o.ben.name:"":s==="meihua"?o.ben&&o.ben.name?`${o.ben.name} 动${o.moving}`:"":s==="daliuren"?`${o.dayGanZhi||""} ${o.geJu?o.geJu.name:""}`:""}const H=window.__PP,fa=()=>typeof performance<"u"&&performance.now?performance.now():Date.now();let rt=0;const Ea=typeof window.__mpEnsureEngine=="function"?window.__mpEnsureEngine:async()=>window.Engine,ns=`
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
`,{useState:N,useEffect:zt,useRef:oi}=Ca;function wo(s){return window.__PP.isoDateOk(s)}function is(s){return window.__PP.normalizeDateText(s)}function ss(s){return window.__PP.maskDateText(s)}function Mn(s){const o=s.value||"",[k,W]=N(o),ie=oi(o);zt(()=>{ie.current=o,W(o)},[o]);const K=()=>{const se=k.trim();if(!se){W(ie.current),s.onInvalid&&s.onInvalid("");return}const Q=is(se);if(Q){ie.current=Q,W(Q),Q!==o&&s.onChange(Q);return}W(ie.current),s.onInvalid&&s.onInvalid(se)};return l("input",{className:"mp-input",type:"text",inputMode:"numeric",autoComplete:"off",placeholder:"年-月-日，如 1990-05-12",value:k,onChange:se=>{W(ss(se.target.value))},onBlur:K,onKeyDown:se=>{se.key==="Enter"&&(se.preventDefault(),K())}})}const Ka=4,Dt=12,Ya=5,Ft=27,Nn=45;let Xa=null;function Va(){if(Xa)return Xa;let s=null;try{s=V.compute({system:"mbti"})}catch{s=null}const o=s&&s.questions||[];return o.length?(Xa={total:s&&s.total||o.length,questions:o,scale:s&&s.scale||{}},Xa):{total:0,questions:[],scale:{}}}function os(s){const{answers:o,page:k,onPick:W,onPage:ie,onSubmit:K,onClear:se}=s,Q=Va(),Me=Math.max(1,Math.ceil(Q.total/Ka)),Ae=k*Ka,Xe=Q.questions.slice(Ae,Ae+Ka),Re=o.filter(M=>M!=null).length,Be=Q.total?Math.round(Re/Q.total*100):0,ve=k>=Me-1,Y=Re>=Dt;return l("div",{className:"mp-quiz"},l("div",{className:"mp-quiz-top"},l("div",{className:"mp-quiz-bar","aria-hidden":"true"},l("i",{style:{width:Be+"%"}})),l("span",{className:"mp-quiz-count"},`第 ${k+1} / ${Me} 页 · 已答 ${Re} / ${Q.total}`)),l("div",{className:"mp-quiz-list"},Xe.map((M,G)=>{const ee=Ae+G;return l("div",{key:M.id||ee,className:"mp-quiz-q"},l("div",{className:"mp-quiz-qt"},l("b",null,String(ee+1).padStart(2,"0")),l("span",null,M.text)),l("div",{className:"mp-quiz-opts",role:"radiogroup","aria-label":`第 ${ee+1} 题`},[1,2,3,4,5].map(ke=>l("label",{key:ke,className:"mp-quiz-o"+(o[ee]===ke?" on":"")},l("input",{type:"radio",name:`mpmbq${ee}`,value:String(ke),checked:o[ee]===ke,onChange:()=>W(ee,ke)}),l("b",null,String(ke)),l("span",null,Q.scale[ke]||"")))))})),l("div",{className:"mp-quiz-nav"},l("button",{className:"mp-quiz-btn",disabled:k<=0,onClick:()=>ie(-1)},"上一页"),ve?null:l("button",{className:"mp-quiz-btn",onClick:()=>ie(1)},"下一页"),l("button",{className:"mp-quiz-btn primary",disabled:!Y,onClick:K},"看结果"),l("button",{className:"mp-quiz-btn",onClick:se},"清空"),l("span",{className:"mp-quiz-hint"},Y?`已够 ${Dt} 题，可以看结果；答完 ${Q.total} 题会更准。`:`答满 ${Dt} 题可先看结果（还差 ${Dt-Re} 题）。`)))}function rs(s){const{paper:o,answers:k,page:W,onPick:ie,onPage:K,onSubmit:se,onClear:Q}=s;if(!o||!Array.isArray(o.questions))return l("div",{className:"mp-quiz"},l("div",{className:"mp-quiz-hint"},"正在加载问卷题面…"));const Me=o.questions.length,Ae=Math.max(1,Math.ceil(Me/Ya)),Xe=W*Ya,Re=o.questions.slice(Xe,Xe+Ya),Be=k.filter(ee=>ee!=null).length,ve=Me?Math.round(Be/Me*100):0,Y=W>=Ae-1,M=Be>=Ft,G=ee=>{const ke=(o.scale||[]).filter(qe=>qe&&qe.v===ee)[0];return ke?ke.label:String(ee)};return l("div",{className:"mp-quiz"},l("div",{className:"mp-quiz-top"},l("div",{className:"mp-quiz-bar","aria-hidden":"true"},l("i",{style:{width:ve+"%"}})),l("span",{className:"mp-quiz-count"},`第 ${W+1} / ${Ae} 页 · 已答 ${Be} / ${Me}`)),l("div",{className:"mp-quiz-list"},Re.map((ee,ke)=>{const qe=Xe+ke;return l("div",{key:ee.no||qe,className:"mp-quiz-q"},l("div",{className:"mp-quiz-qt"},l("b",null,String(qe+1).padStart(2,"0")),l("span",null,ee.text)),l("div",{className:"mp-quiz-opts",role:"radiogroup","aria-label":`第 ${qe+1} 题`},[1,2,3,4,5].map(Ke=>l("label",{key:Ke,className:"mp-quiz-o"+(k[qe]===Ke?" on":"")},l("input",{type:"radio",name:`mpcsq${qe}`,value:String(Ke),checked:k[qe]===Ke,onChange:()=>ie(qe,Ke)}),l("b",null,String(Ke)),l("span",null,G(Ke))))))})),l("div",{className:"mp-quiz-nav"},l("button",{className:"mp-quiz-btn",disabled:W<=0,onClick:()=>K(-1)},"上一页"),Y?null:l("button",{className:"mp-quiz-btn",onClick:()=>K(1)},"下一页"),l("button",{className:"mp-quiz-btn primary",disabled:!M,onClick:se},"看结果"),l("button",{className:"mp-quiz-btn",onClick:Q},"清空"),l("span",{className:"mp-quiz-hint"},M?`已够 ${Ft} 题，可以看结果；答完 ${Me} 题会更准。`:`答满 ${Ft} 题可先看结果（还差 ${Ft-Be} 题）。`)))}class ps extends(Ca.Component||Object){constructor(o){super(o),this.state={err:null}}static getDerivedStateFromError(o){return{err:o}}componentDidCatch(o,k){console.error("[metaphysics] 面板渲染异常",o,k)}render(){if(!this.state.err)return this.props.children;const o=this.state.err,k=String(o&&o.stack||"").split(`
`).slice(0,14).join(`
`);return l("div",{className:"mp-wrap"},l("div",{className:"mp-panel"},l("div",{className:"mp-lbl"},"命理面板渲染出错——把下面这段发给我"),l("pre",{style:{whiteSpace:"pre-wrap",fontSize:12,lineHeight:1.5,maxHeight:320,overflow:"auto",margin:"8px 0"}},String(o&&o.message||o)+`

`+k),l("div",{className:"mp-lbl"},"环境：__PP "+typeof H+" · Engine "+typeof window.Engine+" · React "+typeof Ca+" · 版本 "+(typeof H=="object"&&H&&(window.__MP_VER||"?"))+(window.__MP_UNRELEASED?" · 未发版改动 "+window.__MP_UNRELEASED+" 项":""))))}}function ls(s){const o=s&&s.size?s.size:20,k=s&&s.active;return l("svg",{width:o,height:o,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.6,strokeLinecap:"round","aria-hidden":!0,style:{opacity:k?1:.72}},l("circle",{cx:12,cy:12,r:8.2}),l("path",{d:"M12 3.8a4.1 4.1 0 0 1 0 8.2 4.1 4.1 0 0 0 0 8.2"}),l("circle",{cx:12,cy:8,r:1.1,fill:"currentColor",stroke:"none"}),l("circle",{cx:12,cy:16,r:1.1,fill:"currentColor",stroke:"none"}))}const St=[{k:"ziwei",label:"紫微",timeLabel:"出生时刻",hint:"紫微斗数需要出生日期、时刻与性别；出生地只影响真太阳时修正。"},{k:"bazi",label:"八字",timeLabel:"出生时刻",hint:"四柱八字按节气与真太阳时定时柱，出生地越准，时柱越稳。"},{k:"liuyao",label:"六爻",timeLabel:"起卦时刻",hint:"六爻不需要出生时间：只用起卦当下的日辰定六神、月建定旺衰，卦由摇出。"},{k:"meihua",label:"梅花",timeLabel:"起卦时刻",hint:"梅花用起卦时刻的年月日时数成卦，也可直接给两个数字起卦；与出生时间无关。"},{k:"daliuren",label:"六壬",timeLabel:"起卦时刻",hint:"大六壬用起卦时刻的日干支、时支与月将起天地盘；同样与出生时间无关。"},{k:"qimen",label:"奇门",timeLabel:"起局时刻",hint:"奇门时家转盘：用起局时刻定节气、三元与局数；换局规则决定符头与节气如何对齐。"},{k:"hepan",label:"合盘",timeLabel:"你的出生时刻",hint:"合盘按「日主 + 夫妻宫 + 五行互补」看两个人的相处与互补，需要双方出生信息。"},{k:"tarot",label:"塔罗",timeLabel:"",hint:"塔罗不看时间，只记录抽牌时刻与你的提问。"},{k:"qian",label:"福签",timeLabel:"",hint:"每日福签按公历日期抽一支，同一天结果一致、不设重摇；签文为插件原创。"},{k:"guanyin",label:"灵签",timeLabel:"",hint:"观音灵签一百支，一事一签、可重摇；签诗按民间通行本录入，白话签意与建议为插件自撰。"},{k:"almanac",label:"黄历",timeLabel:"",hint:"黄历按公历日期查农历、干支、宜忌、时辰吉凶、二十八宿与吉神方位；只做本地计算。"},{k:"convert",label:"农历",timeLabel:"",hint:"公农历互转：公历生日可反查农历；只知道农历生日时，可转成公历再排盘。"},{k:"zeri",label:"择日",timeLabel:"",hint:"择日把区间内每天的建除宜忌与事项适配打分排序，并按属相排除冲煞日。"},{k:"xiaoliuren",label:"小六壬",timeLabel:"起课时刻",hint:"小六壬用农历月/日/时掐指，也可用三个随机数起课。"},{k:"star",label:"星座",timeLabel:"",hint:"星座按公历日期给出太阳星座与四维星级；同日同星座结果固定。"},{k:"mbti",label:"人格",timeLabel:"",hint:"十六型人格是 24 道自我报告题的 MBTI 风格测算：4 题一页，按 1–5 打分，答满 12 题即可看结果；只作自我参照，不是官方量表。"},{k:"constitution",label:"体质",timeLabel:"",hint:"中医体质是九种体质各 5 题的自评问卷（共 45 题，1 没有 / 5 总是），按转化分判主次体质并给调养方向；不是医学诊断。"},{k:"wuyunliuqi",label:"运气",timeLabel:"",hint:"五运六气按大寒分年：中运、司天在泉、六步。"},{k:"taiyi",label:"太乙",timeLabel:"",hint:"太乙神数按积年推局：太乙落宫、八门、文昌、计神、始击、主客算与四将。"},{k:"trend",label:"人生K线",timeLabel:"出生时刻",hint:"人生 K 线按大运与流年十神给逐年运势分，画成走势图。"},{k:"fengshui",label:"风水",timeLabel:"",hint:"风水看八宅命卦、大游年四吉四凶与流年九宫飞星；也可按坐向看门主灶倾向，或按运与坐向排玄空下卦盘。"},{k:"name",label:"起名",timeLabel:"",hint:"起名按八字喜用匹配字库五行，可评估现有名字或生成候选名。"}];function $o(s){return String(s).padStart(2,"0")}const An=["almanac","convert","zeri","xiaoliuren","qian","star","trend","fengshui","name","constitution","wuyunliuqi","taiyi"],ri=[{sys:"liuyao",label:"六爻",tip:"摇一卦：只用起卦当下定六神旺衰，所问之事写下面（必填）"},{sys:"meihua",label:"梅花",tip:"梅花易数：按起卦时刻的年月日时成卦，也可改成两个数字起卦"},{sys:"daliuren",label:"六壬",tip:"大六壬：按起卦时刻的日干支、时支与月将起天地盘"},{sys:"qimen",label:"奇门",tip:"奇门遁甲：时家转盘，默认拆补取局，可换超神接气/置闰"},{sys:"tarot",label:"塔罗",tip:"塔罗：不看时间，点一下就抽牌；牌阵在下面选"},{sys:"xiaoliuren",label:"小六壬",tip:"小六壬：按起课时刻推算，也可切报数起课"}],pi="mp.cast.open",ds=Array.isArray(window.__MPGroups)?window.__MPGroups:[],li="mp.recent.tabs",di="mp.first.view",ci=3;function Wa(s){return window.__PP.storeGet(s)}function Ja(s,o){window.__PP.storeSet(s,o)}const mi="mp.panel.result.v1",cs=6,ms=6,ui=5e5,us=16e5;let Qa=null,en=null,tn=null;const Tn={computeHits:0,cacheHits:0};typeof window<"u"&&(window.__MPStats=Tn);function fs(s){return window.__PP.hash36(s)}function fi(){const s=Wa(mi);return s&&typeof s=="object"&&!Array.isArray(s)?s:{}}function gs(s){if(!s)return null;const o=fi()[s];return o&&o.result&&o.result.r&&new Date(o.at).getYear()===new Date().getYear()?o:null}function hs(s,o){if(!(!s||!o))try{if(JSON.stringify(o).length>ui)return;const k=fi();k[s]=o;const W=se=>{try{return JSON.stringify(se).length}catch{return ui}},ie=Object.keys(k).sort((se,Q)=>(k[se].at||0)-(k[Q].at||0));let K=ie.reduce((se,Q)=>se+W(k[Q]),0);for(;ie.length&&(ie.length>ms||K>us);){const se=ie.shift();K-=W(k[se]),delete k[se]}Ja(mi,k)}catch{}}function bs(s){return window.__PP.dayLabel(s)}function Ln(){return window.__PP.nowParts()}const xs={ziwei:"birth",bazi:"birth",hepan:"birth",liuyao:"cast",meihua:"cast",daliuren:"cast",qimen:"cast",tarot:"none",almanac:"date",zeri:"date",star:"date",convert:"date",trend:"birth",fengshui:"birth",name:"birth",xiaoliuren:"cast",qian:"date",guanyin:"none",mbti:"none",constitution:"none",wuyunliuqi:"date",taiyi:"date"},gi={date:"1990-05-12",time:"14:30"},an=s=>xs[s]||"none",ct=window.__MPCore||{},Lt=ct.needAsk||(s=>!1),le={ref:null,seats:[],seatOk:{},chipOn:!0,seatDisposers:[],contribution:"",keys:"",injectType:"",spec:"",errs:[],regs:0,mounted:0},qt={r:null,q:"",it:null,entry:null};let It="";function hi(){const s=[];return s.push("inputActions "+(le.ref?"已拿到":"未拿到")),s.push("渲染 "+le.mounted+" 次"),s.push("注册 "+le.regs+" 次"),s.push("inject "+(le.injectType||"?")),s.push("槽位 "+(le.spec||"?")),le.contribution&&s.push("贡献 "+le.contribution),le.errs.length&&s.push("错误："+le.errs.join(" / ")),"桥自检："+s.join("；")}function bi(s){if(le.errs.length>=3)return;const o=s&&s.message?String(s.message):String(s);le.errs.push(o.slice(0,90))}function vs(s){if(!s)return null;const o=s.inputActions;if(o&&typeof o.setDraft=="function"&&typeof o.submit=="function")return o;const k=s.actions&&s.actions.input;return k&&typeof k.setDraft=="function"&&typeof k.submit=="function"?k:null}function Cn(s,o){const k=vs(s);return zt(()=>{if(le.seats.indexOf(o)<0&&le.seats.push(o),le.keys=s?Object.keys(s).join(","):"",k){le.ref=k;try{window.__MPComposer=k}catch{}}return()=>{le.ref===k&&(le.ref=null)}},[k,o]),k}function ys(){const s=qt.r;if(!s)return"";try{const o=V.askPrompt?V.askPrompt(s,{question:qt.q,interpret:qt.it}):null;return o&&o.text||String(s.summary||"")}catch{return String(s.summary||"")}}function ws(s){return le.mounted+=1,Cn(s,"input.right")?l("button",{type:"button",className:"mp-chip ok",title:qt.r?"把上一张盘的摘要和问题发进对话窗":"先在侧栏「烛微命盘」里排一张盘",onClick:()=>{const k=ys();k&&vi(k)}},"命理·问"):l("span",{className:"mp-chip warn",title:"命理：已占住输入框槽位，但没拿到 inputActions；把这句话告诉作者"},"命理·未就绪")}function xi(s){return le.mounted+=1,Cn(s,"composer.dock"),null}function $s(s){return le.mounted+=1,Cn(s,"input.right"),null}function vi(s){let o=le.ref;if(!o)try{o=window.__MPComposer||null}catch{o=null}return!o||typeof o.setDraft!="function"||typeof o.submit!="function"?!1:(o.setDraft(s),o.submit(),!0)}function ks(s){const o=s.kind==="ziwei"?H.ziweiHTML(s.r):s.kind==="bazi"?H.baziHTML(s.r,{chenggu:s.chenggu,marriage:s.marriage,life:s.life})+(s.trend?H.trendHTML(s.trend,{brief:!1}):""):s.kind==="meihua"?H.meihuaHTML(s.r):s.kind==="daliuren"?H.daliurenHTML(s.r):s.kind==="qimen"?H.qimenHTML(s.r)+H.qimenFactsHTML(s.r):s.kind==="hepan"?s.r.chart==="ziwei"?H.ziweiHepanHTML(s.r):H.hepanHTML(s.r):s.kind==="tarot"?H.tarotHTML(s.r):s.kind==="qian"?H.qianHTML(s.r):s.kind==="guanyin"?H.guanyinHTML(s.r):s.kind==="liuyao"?H.liuyaoHTML(s.r):s.kind==="almanac"?H.almanacHTML(s.r):s.kind==="zeri"?H.zeriHTML(s.r):s.kind==="trend"?H.trendHTML(s.r):s.kind==="name"?H.nameHTML(s.r):s.kind==="mbti"?H.mbtiHTML(s.r):s.kind==="constitution"?H.constitutionHTML(s.r):s.kind==="wuyunliuqi"?H.wuyunliuqiHTML(s.r):s.kind==="taiyi"?H.taiyiHTML(s.r):s.kind==="fengshui"?H.fengshuiHTML(s.r):H.quickHTML(s.r),k=o.startsWith('<section class="mp-br"')?o.indexOf("</section>"):-1,W=k<0?o:o.slice(k+10),ie=k<0?"":o.slice(0,k+10);return W+H.plainHTML(s.r)+ie}function zs(s){const o=!!s.open,k=l("button",{type:"button",className:"mp-castrow-h","aria-expanded":o?"true":"false","aria-controls":"mp-castlist",onClick:s.onToggle,title:"展开六个占卜体系的起卦入口：点一个就切过去，并用当前时刻起卦"},l("span",{className:"mp-castrow-t"},"起卦"),l("span",{className:"mp-castrow-l"},o?"六个占卜体系，点一下就起":ri.map(W=>W.label).join(" · ")),l("i",{className:"mp-castrow-i","aria-hidden":"true"},o?"▴":"▾"));return o?l("div",{key:"cast",className:"mp-castrow open"},k,l("div",{key:"list",id:"mp-castlist",className:"mp-castlist"},ri.map(W=>l("button",{key:W.sys,type:"button",className:"mp-castchip"+(s.tab===W.sys?" on":""),"data-cast":W.sys,"aria-pressed":s.tab===W.sys?"true":"false",title:W.tip,onClick:()=>s.onCast(W.sys)},W.label))),s.hasResult?l("div",{key:"ask",className:"mp-castask"},l("button",{type:"button",className:"mp-castgo",onClick:s.onAsk,title:s.flash==="sent"?"已送进对话窗，回复在对话里":s.flash==="copied"?"对话入口没开，提问已复制到剪贴板：粘进对话窗回车即可":s.flash==="manual"?"对话入口没开，也拿不到剪贴板：改用下面「复制文字结果」":"把这张盘和所问之事发进 DSH 对话窗（与下面的「问进对话」同一个通路）"},s.flash==="sent"?"已送进对话":s.flash==="copied"?"已复制，去粘一下":s.flash==="manual"?"请点下面的「复制文字结果」":s.flash==="failed"?"发送失败，看底部提示":"把这张盘问进对话")):null):l("div",{key:"cast",className:"mp-castrow"},k)}function Ss(){const s=!!le.seatLocked,[o,k]=N(()=>{if(s)return le.conversationSeats===!1?"off":le.chipOn===!1?"quiet":"on";const Q=wi();return $i(Q)?ki(Q)?"on":"quiet":"off"}),W=o!=="off",ie=o==="quiet";return l("label",{className:"mp-chk mp-seat",title:s?"由宿主 profile 配置指定，要改请改 profile":ie?"点一下关掉；现在是安静模式：座位在、输入条上不画按钮，重启生效":W?"点一下改成安静模式（不画按钮），再点一下关掉；重启生效":"点一下打开：输入条旁多一个「命理·问」；重启生效"},l("input",{type:"checkbox",checked:W,disabled:s,onChange:()=>{const Q=o==="on"?"quiet":o==="quiet"?"off":"on";k(Q);try{window.localStorage.setItem("metaphysics.conversationSeats",Q)}catch{}}}),W?ie?" 对话入口：开（不画按钮）":" 对话入口：开":" 对话入口：关")}function qs(){const[s,o]=N("ziwei"),[k,W]=N(!1),ie=oi(s);zt(()=>{ie.current=s},[s]);const[K,se]=N("1990-05-12"),[Q,Me]=N("14:30"),[Ae,Xe]=N(!1),[Re,Be]=N("female"),[ve,Y]=N(""),[M,G]=N("1992-08-15"),[ee,ke]=N("10:00"),[qe,Ke]=N("female"),[Bt,t]=N(""),[jt,_a]=N("bazi"),[mt,Pa]=N(!1),[ga,nn]=N("1990-01-01"),[bt,tt]=N("12:00"),[Ie,sn]=N("male"),[Wt,ha]=N(""),[ba,on]=N("chaibu"),[Jt,Ut]=N(!0),[En,xa]=N(()=>{try{return window.localStorage.getItem("dsh-metaphysics/nudge-off")==="1"}catch{return!1}}),[Gt,Zt]=N(!0),[rn,pn]=N("same-day"),[Qt,va]=N(!1),[Ct,ln]=N(""),[ea,ut]=N(""),[Oa,Ha]=N("");zt(()=>{if(!Oa)return;const a=setTimeout(()=>Ha(""),2600);return()=>clearTimeout(a)},[Oa]);const[dn,ta]=N(null),[,cn]=N(0);zt(()=>{const a=g=>{if(!g.ctrlKey||!g.shiftKey||String(g.key||"").toLowerCase()!=="d")return;const $=window.__MPCompose;!$||!$.setDev||!$.devOn||(g.preventDefault(),$.setDev(!$.devOn()),cn(q=>q+1))};return window.addEventListener("keydown",a),()=>window.removeEventListener("keydown",a)},[]);const[Ra,Da]=N({}),[aa,ya]=N(null),[na,mn]=N([{year:"2019",kind:"career"},{year:"2022",kind:"love"}]),[ia,Kt]=N(null),[Et,wa]=N("开业"),[$a,un]=N("30"),[Mt,fn]=N(""),[Pe,sa]=N(""),[_t,Pt]=N("solar2lunar"),[oa,gn]=N(""),[ra,ka]=N(!1),[ot,pa]=N("time"),[la,hn]=N(""),[xt,Yt]=N(""),[Nt,bn]=N(""),[za,xn]=N(()=>new Array(Va().total).fill(null)),[_n,vn]=N(0),[da,Pn]=N(null),[Sa,yn]=N(()=>new Array(Nn).fill(null)),[Fa,Ia]=N(0),[Ba,wn]=N("60"),[Oe,Ot]=N("natal"),[Xt,qa]=N("9"),[ca,$n]=N("子"),[ja,kn]=N("午"),[pt,Ua]=N("assess"),[Ma,e]=N("李"),[n,i]=N(""),[p,r]=N("6"),[c,u]=N(!1),[m,f]=N(""),[d,x]=N(null),[z,w]=N(!1),[A,_]=N(""),[D,pe]=N(""),[X,U]=N(null);zt(()=>{const a=document.querySelector(".mp-panel");if(!a)return;const g=!!d&&!z&&s!=="guanyin";a.classList.toggle("mp-locked",g),H&&H.lockParams&&H.lockParams(a,g)},[d,z,s]);const[J,ae]=N(()=>es()),[P,R]=N(()=>Wa(di)==="flat"?"flat":"group"),[ne,y]=N(()=>{const a=Wa(li);return Array.isArray(a)?a:[]}),[Ue,Ce]=N({}),[ze,Te]=N(null),[S,C]=N(()=>H.profilesLoad()),[L,fe]=N(null),[xe,we]=N(""),[$e,h]=N(""),[Z,T]=N(""),[j,ge]=N(!1),[Se,I]=N("three"),[he,Ve]=N(""),[He,vt]=N("general");function ft(){return Ct.trim()||(d&&(Lt(d.kind)||d.kind==="guanyin")?String(he||"").trim():"")}zt(()=>{d&&d.r&&(qt.r=d.r,qt.q=ft(),qt.it=d.it||null);const a=d&&d.it;a&&a.error&&!Za.has(a.errorId||a.error)&&(Za.size>40&&Za.clear(),Za.add(a.errorId||a.error),console.warn("[metaphysics] 解读未生成 "+(a.errorId||""),a.error))},[d,Ct,he]);const[yt,ma]=N(null),[lt,v]=N(Wa(pi)===!0),[F,Le]=N(!1),[te,at]=N("time"),[Ge,Ze]=N(""),[wt,dt]=N(""),[st,Ht]=N(""),[We,O]=N(""),[re,me]=N({birth:null,cast:null}),de=St.find(a=>a.k===s)||St[0],ue=s==="bazi"||s==="ziwei"||s==="hepan"||s==="trend"||s==="fengshui"||s==="name",oe=an(s),be=!(s==="meihua"&&te==="number"),_e=s!=="tarot"&&s!=="mbti"&&s!=="constitution"&&s!=="guanyin"&&be,De=_e&&oe!=="date",Fe=De,Ne=async(a,g,$,q)=>{const b=a||s,ce=$||te,je=b==="bazi"||b==="trend",et=q&&typeof q.hourUnknown=="boolean"?q.hourUnknown:Ae,Ye=g||(je&&et?{date:K,time:"12:00"}:{date:K,time:Q}),$t=q&&q.gender?q.gender:Re,Rt=q&&typeof q.address=="string"?q.address:ve,kt=q&&typeof q.trueSolar=="boolean"?q.trueSolar:Jt,Ta=q&&typeof q.lateZi=="boolean"?q.lateZi:Gt,Di=q&&typeof q.lines=="string"?q.lines:m,La=q&&typeof q.question=="string"?q.question:he,Bn=fa(),Fi=++rt,ua=()=>Fi!==rt;U(null),T("");try{let Vt=0,Ii=null;ge(!0);try{await Ea(b);const B=window.__MP_LAST_LOAD;Vt=B&&typeof B.ms=="number"?B.ms:fa()-Bn,Ii=B&&typeof B.cached=="boolean"?B.cached:null}catch(B){if(ua())return;h(B&&B.message?B.message:String(B)),x(null);return}finally{ua()||ge(!1)}if(ua())return;const Un=`${Ye.date}T${Ye.time}`,E={system:b};if(E.shadow=b!=="mbti"&&b!=="constitution"&&b!=="guanyin",E.trace=b==="liuyao"||b==="bazi"||b==="ziwei"||b==="qimen"||b==="daliuren",b!=="tarot"&&b!=="guanyin"&&(E.datetime=Un),b==="bazi"||b==="ziwei"||b==="hepan"||b==="trend"){if(E.gender=$t,E.trueSolar=kt,Rt.trim()){E.address=Rt.trim();try{const B=await V.geocodeAddress(E.address,{online:c});B&&typeof B.lon=="number"&&(E.longitude=B.lon,E.geo=B)}catch(B){console.error("[metaphysics] 地址解析失败，退回内置表",B)}if(ua())return}(b==="bazi"||b==="ziwei")&&(E.cross=Qt),E.lateZi=Ta,je&&et&&(E.hourUnknown=!0)}if(b==="liuyao"){const B=ct.parseLines(Di);B.lines?E.lines=B.lines:B.warning&&T(B.warning)}if(b==="qimen"&&(E.juMethod=ba,E.lateZiHourMode=rn,E.direction=He),b==="bazi"&&(E.verifyPast=6),b==="zeri"){E.startDate=Ye.date,E.task=Et,E.days=Number($a)||30,Mt&&(E.shengXiao=Mt);const B=Pe.split(/[,，、\s]+/).filter(Boolean);B.length&&(E.candidates=B)}if(b==="xiaoliuren")if(E.mode=ot,ot==="number"){const B=[la,xt,Nt].map(Tt=>String(Tt??"").trim());if(B.some(Tt=>Tt===""||!Number.isFinite(Number(Tt)))){h("报数起课要三个数，1 到 99 随口报就行，比如 7、13、29。"),x(null);return}E.num1=Number(B[0]),E.num2=Number(B[1]),E.num3=Number(B[2])}else{E.date=Ye.date;const B=Number(String(Ye.time).split(":")[0]);E.hour=Number.isFinite(B)?B:12}if(b==="mbti"){delete E.datetime;const B=za.slice();for(;B.length&&B[B.length-1]==null;)B.pop();B.length&&(E.answers=B)}if(b==="constitution"&&(delete E.datetime,E.answers=Sa.slice()),b==="trend"&&je&&et&&(E.hourUnknown=!0),b==="trend"&&(E.toAge=Number(Ba)||60),b==="fengshui"&&(E.action=Oe,Oe==="natal"?E.gender=$t:(E.sitting=ca,E.facing=ja,delete E.datetime,Oe==="xuankong"&&(E.period=Number(Xt)||9))),b==="name"){if(E.action=pt,E.surname=Ma.trim(),!E.surname||pt==="assess"&&!n.trim()){h(pt==="assess"?"起名要先填姓和名，一个字也行。":"起名要先填姓。"),x(null);return}pt==="generate"?(E.gender=$t,E.limit=Number(p)||6,E.trueSolar=kt,E.lateZi=Ta):(E.givenName=n.trim(),(!Ye.date||!Ye.time)&&delete E.datetime)}if(b==="convert")if(E.system="convert",_t==="lunar2solar"){const B=/^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(oa).trim());if(!B){h("农历日期要按「年-月-日」填，例如 2026-9-17；闰月单独勾选。"),x(null);return}E.mode="lunar2solar",E.lunarYear=Number(B[1]),E.lunarMonth=Number(B[2]),E.lunarDay=Number(B[3]),E.isLeapMonth=ra,delete E.datetime}else E.mode="solar2lunar";if(b==="tarot"&&(E.spread=Se),b==="guanyin"){const B=q&&q.draw;B?(B.seed!==void 0&&(E.seed=B.seed),B.except!==void 0&&(E.except=B.except),B.no!==void 0&&(E.no=B.no)):(E.seed=Date.now()+Math.random(),d&&d.kind==="guanyin"&&d.r&&d.r.slip&&(E.except=d.r.slip.no)),La.trim()&&(E.question=La.trim())}if(b==="hepan"&&(E.chart=jt,E.partner={datetime:`${M}T${ee}`,gender:qe,address:Bt.trim()||void 0,trueSolar:kt},mt&&(E.partner2={datetime:`${ga}T${bt}`,gender:Ie,address:Wt.trim()||void 0,trueSolar:kt})),Lt(b)){if(!La.trim()){h("请先填写「所问之事」——一句话即可，例如：今年是否适合换工作？"),Le(!0),x(null);return}Le(!1),E.question=La.trim(),b==="liuyao"&&(E.direction=He)}if(b==="meihua"&&(E.mode=ce,ce==="number")){if(Ge.trim()===""||wt.trim()===""){h("数字起卦需要填两个数（第一个数定上卦、第二个数定下卦）。"),x(null);return}if(E.upper=Number(Ge),E.lower=Number(wt),!Number.isFinite(E.upper)||!Number.isFinite(E.lower)){h("两个数都要是数字，例如 17 和 29。"),x(null);return}st!==""&&(E.changing=Number(st))}b==="trend"&&!E.asOf&&ct.todayStamp&&(E.asOf=ct.todayStamp());const Bi=fs(`${cs}|${JSON.stringify(E)}`),qn=b==="guanyin"?null:gs(Bi);if(qn&&qn.result&&qn.result.kind===b){if(ua())return;Tn.cacheHits++,x(qn.result),w(!1),U({engineMs:Vt,computeMs:0,cached:!0,totalMs:fa()-Bn,renderMs:null}),ta(null),ya(null),Da({}),Kt(null),h(""),O("");return}const go=fa();Tn.computeHits++;const At=V.compute(E),ho=fa()-go;let Gn=null;try{Gn=H.shadowTrack?H.shadowTrack(At):null}catch{Gn=null}let Zn=null;if(b==="bazi"&&!et){if(!V.buildChenggu){try{await Ea("chenggu")}catch{}if(ua())return}if(V.buildChenggu)try{Zn=V.buildChenggu({year:Number(Ye.date.slice(0,4)),month:Number(Ye.date.slice(5,7)),day:Number(Ye.date.slice(8,10)),hour:Number(Ye.time.slice(0,2)),minute:Number(Ye.time.slice(3,5)),lateZi:Ta})}catch{Zn=null}}let Kn=null;if(b==="bazi"&&V.buildMarriage)try{Kn=V.buildMarriage(At)}catch{Kn=null}let Yn=null;if(b==="bazi"&&V.buildFacets)try{Yn=V.buildFacets(At)}catch{Yn=null}let Xn=null;if(b==="bazi")try{Xn=V.compute({system:"trend",datetime:Un,gender:$t,toAge:100,trueSolar:kt,lateZi:Ta,...ct.todayStamp?{asOf:E.asOf||ct.todayStamp()}:{},...E.dst!==void 0?{dst:E.dst}:{},...E.address?{address:E.address}:{},...typeof E.longitude=="number"?{longitude:E.longitude}:{},...E.geo?{geo:E.geo}:{}})}catch{Xn=null}let Vn=null;if(V.caliberCompare)try{Vn=V.caliberCompare(E)}catch{Vn=null}const bo=Lt(b)||b==="qimen"?{question:Lt(b)?La.trim():"",direction:He}:void 0,Qe=V.interpret?V.interpret(At,bo):null;if(Qe&&At.cross&&V.crossSection&&(Qe.sections=[...Qe.sections||[],V.crossSection(At.cross)]),Qe&&b==="bazi"&&V.buildFullRead)try{let B=null;try{B=V.compute({system:"ziwei",datetime:Un,gender:$t,trueSolar:kt})}catch{B=null}Qe.fullRead=V.buildFullRead(At,{zw:B,editions:"both"}),typeof window<"u"&&window.__MP_DBG&&console.info("[mp-fr]",JSON.stringify({pl:Qe.fullRead&&typeof Qe.fullRead.platesPlain,len:Qe.fullRead&&Qe.fullRead.platesPlain?Qe.fullRead.platesPlain.length:-1,ed:Qe.fullRead&&Qe.fullRead.editions,pc:Qe.fullRead&&Qe.fullRead.plateCount}))}catch{Qe.fullRead=null}if(Qe&&b==="ziwei"&&V.buildZiweiFullRead)try{Qe.fullRead=V.buildZiweiFullRead(At,{editions:"both"})}catch{Qe.fullRead=null}const xo=an(b)==="cast"&&(b!=="meihua"||ce==="time"),Ui={kind:b,r:At,it:Qe,at:Ye,timed:xo,trend:Xn,caliber:Vn,shadowDiff:Gn,chenggu:Zn,marriage:Kn,life:Yn,gender:$t,address:Rt,trueSolar:kt,lateZi:Ta};x(Ui),w(!1),b!=="guanyin"&&hs(Bi,{result:Ui,at:Date.now()});const Gi=B=>{typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>B>1?Gi(B-1):Zi()):setTimeout(Zi,0)},Zi=()=>{Fi===rt&&U({engineMs:Vt,computeMs:ho,cached:Ii,totalMs:fa()-Bn,renderMs:null})};if(Gi(2),ta(null),ya(null),Da({}),Kt(null),h(""),O(""),b!=="tarot"&&b!=="guanyin"&&b!=="mbti"&&b!=="constitution"){const B=!!(je&&et),Tt={kind:b,date:Ye.date,time:B?"":Ye.time,hourUnknown:B,gender:$t,address:Rt,trueSolar:kt,lateZi:Ta,lines:b==="liuyao"?Di:"",question:Lt(b)?La.trim():"",direction:He,spread:Se,mhMode:ce,upper:Ge,lower:wt,changing:st,...b==="qimen"?{qimenRule:ba,qLateZi:rn}:{},...b==="zeri"?{task:Et,days:$a,shengXiao:Mt,zCand:Pe}:{},...b==="xiaoliuren"?{xlrMode:ot,num1:la,num2:xt,num3:Nt}:{},...b==="trend"?{toAge:Ba}:{},...b==="fengshui"?{fsMode:Oe,fsPeriod:Xt,sitting:ca,facing:ja}:{},...b==="name"?{nnMode:pt,surname:Ma,givenName:n,limitN:p}:{},...b==="convert"?{convMode:_t,lunarDate:oa,leapMonth:ra}:{},...b==="hepan"?{hpChart:jt,partnerDate:M,partnerTime:ee,partnerGender:qe,partnerAddress:Bt,thirdOn:mt,p2Date:ga,p2Time:bt,p2Gender:Ie,p2Address:Wt}:{},label:as(b,At),at:Date.now()};ae(vo=>{const Ki=[Tt,...vo.filter(yo=>!ts(yo,Tt))].slice(0,20);return si(Ki),Ki}),b!=="tarot"&&b!=="guanyin"&&b!=="mbti"&&b!=="constitution"&&(qt.entry=Tt),Pi(!1)}}catch(Vt){if(ua())return;h(Vt&&Vt.message?Vt.message:String(Vt)),x(null)}},it=async a=>{const g=an(a),$=++rt;if(h(""),a==="mbti"){T(""),ge(!0);try{await Ea(a)}catch(b){$===rt&&h(b&&b.message?b.message:String(b))}finally{$===rt&&ge(!1)}if($!==rt)return;o(a),za.filter(b=>b!=null).length>=Dt?Ne(a):x(null);return}if(a==="constitution"){T(""),ge(!0);try{if(await Ea(a),$===rt&&!da){const b=V.compute({system:"constitution"});b&&b.paper&&Pn(b)}}catch(b){$===rt&&h(b&&b.message?b.message:String(b))}finally{$===rt&&ge(!1)}if($!==rt)return;o(a),Sa.filter(b=>b!=null).length>=Ft?Ne(a):x(null);return}if(o(a),a==="guanyin"){x(null);return}if(g==="none"){Ne(a);return}const q=re[g]||(g==="cast"||g==="date"?Ln():{date:gi.date,time:gi.time});se(q.date),Me(q.time),Ne(a,q)},Je=a=>{St.some(g=>g.k===a)&&y(g=>{const $=(g||[]).filter(b=>b&&b.tab&&b.tab!==a),q=[{tab:a,at:Date.now()}].concat($).slice(0,ci);return Ja(li,q),q})},Ee=a=>{const g=a==="flat"?"flat":"group";R(g),Ja(di,g)},gt=a=>{Je(a),it(a)},On=()=>{const a=!lt;v(a),Ja(pi,a)},Na=a=>{gt(a)},Cs=a=>{se(a),oe!=="none"&&me(g=>Object.assign({},g,{[oe]:{date:a,time:Q}}))},Es=a=>{Me(a),oe!=="none"&&me(g=>Object.assign({},g,{[oe]:{date:K,time:a}}))},ko=()=>{const a=Ln();se(a.date),Me(a.time),oe!=="none"&&me(g=>Object.assign({},g,{[oe]:null})),Ne(s,a)},Aa=()=>{if(s==="mbti"){const a=za.filter(g=>g!=null).length;if(a<Dt){T(`先答满 ${Dt} 题再看结果（现答 ${a} 题，还差 ${Dt-a} 题）。`);return}Ne(s);return}if(s==="constitution"){const a=Sa.filter(g=>g!=null).length;if(a<Ft){T(`先答满 ${Ft} 题再看结果（现答 ${a} 题，还差 ${Ft-a} 题）。`);return}Ne(s);return}if(oe==="cast"&&!re[oe]){const a=Ln();se(a.date),Me(a.time),Ne(s,a);return}Ne(s)},zi=()=>{if(k)return;if(!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion:reduce)").matches)){Aa();return}W(!0),window.setTimeout(()=>{W(!1),(ie.current==="qian"||ie.current==="guanyin")&&Aa()},1050)},_s=()=>{const a={date:"1990-05-12",time:"14:30"};o("bazi"),Be("male"),Y("河北石家庄"),me(g=>Object.assign({},g,{birth:a})),se(a.date),Me(a.time),Ne("bazi",a,null,{gender:"male",address:"河北石家庄"})},Si=a=>{at(a),Ne(s,{date:K,time:Q},a)},Ps=()=>!!(window.matchMedia&&window.matchMedia("(max-width: 640px)").matches),Hn=()=>yt===null?Ps():yt,zn=(a,g,$)=>{if(!g)return;const q=ce=>{a.textContent=ce?"已复制":"复制失败",setTimeout(()=>{a.textContent=$},1400)},b=()=>{try{const ce=document.createElement("textarea");ce.value=g,ce.setAttribute("readonly",""),ce.style.position="fixed",ce.style.opacity="0",document.body.appendChild(ce),ce.select();const je=!!(document.execCommand&&document.execCommand("copy"));return document.body.removeChild(ce),je}catch{return!1}};try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(g).then(()=>q(!0),()=>q(b()));return}}catch{}q(b())},Os=a=>zn(a,a.getAttribute("data-shadow-copy")||"","复制 ID"),Hs=a=>zn(a,a.getAttribute("data-handle-copy")||"","复制句柄"),Rs=a=>{const g=a.closest(".mp-trace-layer")||document.getElementById("mp-trace-layer"),$=g&&g.querySelector("[data-trace-md]");zn(a,$?$.value:"","复制 Markdown")},Ds=()=>{try{return String(location.href).split("#")[0]}catch{return""}},Fs=()=>{if(!d||!d.r)return null;try{return V.askPackages?V.askPackages(d.r,{question:ft(),interpret:d.it,base:Ds()}):null}catch{return null}},qi=[["full","复制提问","完整提问：盘面摘要 + 阅读层次 + 回答骨架，粘进任何对话窗都能用"],["brief","复制精简","一句话版：体系 + 盘号 + 你的问题，够助手认出是哪张盘"],["structured","复制参数","结构化参数（JSON）：助手可直接照 args 调 compute，不必解析自然语言"],["link","复制深链","深链：把这张盘的参数编进链接，打开即还原同一张盘（换台机器、发给朋友都行）"]],Is=(a,g)=>{const $=Fs();if(!$){ut("还没有可以复制的盘：先排一张。");return}const q=a==="link"?$.link:$[a];if(!q){ut(a==="link"?"这张盘没拿到盘号（随机抽牌只复现参数、不复现牌面），深链做不出来；用「复制提问」那一档。":"这一档暂时是空的，换一档试试。");return}zn(g,q,qi.find(b=>b[0]===a)[1]),a==="link"&&ut("深链已复制：打开就还原这张盘，也可以直接发给别人。链接里是编码不是加密，别公开贴。")},Bs=()=>{const a=document.getElementById("mp-trace-layer");if(!a)return;a.classList.add("open"),a.setAttribute("aria-hidden","false");const g=a.querySelector("[data-trace-close]");g&&g.focus&&g.focus()},ji=()=>{const a=document.getElementById("mp-trace-layer");if(!a)return;a.classList.remove("open"),a.setAttribute("aria-hidden","true");const g=document.querySelector("[data-trace-open]");g&&g.focus&&g.focus()},Us=a=>{if(a.target&&a.target.closest?a.target.closest("[data-lq-again]"):null){Aa();return}const $=a.target&&a.target.closest?a.target.closest("[data-shadow-copy]"):null;if($){Os($);return}const q=a.target&&a.target.closest?a.target.closest("[data-handle-copy]"):null;if(q){Hs(q);return}if(a.target&&a.target.closest?a.target.closest("[data-trace-open]"):null){Bs();return}const ce=a.target&&a.target.closest?a.target.closest("[data-trace-copy]"):null;if(ce){Rs(ce);return}if(a.target&&a.target.closest?a.target.closest("[data-mp-askcopy]"):null){Ks();return}if(a.target&&a.target.closest?a.target.closest("[data-trace-close]"):null){ji();return}const Ye=a.target&&a.target.closest?a.target.closest(".mp-it-head"):null;if(!Ye)return;const $t=Ye.closest(".mp-it");if(!$t)return;const Rt=!$t.classList.contains("folded");$t.classList.toggle("folded",Rt),Ye.setAttribute("aria-expanded",Rt?"false":"true");const kt=Ye.querySelector(".mp-it-hint");kt&&(kt.textContent=Rt?"点击展开":"点击收起"),ma(Rt)},Mi=(a,g)=>{if(!d||!(Lt(s)||s==="qimen"))return;const $={question:Lt(s)?(g===void 0?he:g).trim():"",direction:a===void 0?He:a},q=V.interpret?V.interpret(d.r,$):null;let b=d.r;if((s==="liuyao"||s==="qimen")&&b&&b.trace&&V.buildTrace)try{const ce=s==="liuyao"?V.buildTrace(b,{direction:$.direction,gender:b.useGod&&b.useGod.gender||"male",refresh:!0}):V.buildTrace(b,{direction:$.direction});ce&&(b=Object.assign({},b,{trace:ce}))}catch{}x(Object.assign({},d,{r:b,it:q}))},Gs=a=>{if(!a||!a.timed||!a.at)return"";const g=/^\d{4}-\d{2}-\d{2}$/.test(String(a.at.date))?a.at.date:"",$=/^\d{2}:\d{2}(:\d{2})?$/.test(String(a.at.time))?String(a.at.time).slice(0,5):"";return!g||!$?"":`<div class="mp-cast">起卦时刻：<b>${g} ${$}</b>　（来自你的本机时间，点「此刻」可重新取当下）</div>`},Zs=()=>{try{const a=d&&d.r?V.renderText?V.renderText(d.r):d.r.summary||"":"";if(!a)return;const g=()=>{try{const q=document.createElement("textarea");q.value=a,q.setAttribute("readonly",""),q.style.cssText="position:fixed;left:-9999px;top:0",document.body.appendChild(q),q.select();const b=!!(document.execCommand&&document.execCommand("copy"));return q.remove(),b}catch{return!1}},$=q=>O(q?"已复制":"复制失败");if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(a).then(()=>$(!0),()=>$(g()));return}$(g())}catch{O("复制失败")}},Ks=()=>{if(!d||!d.r||!window.Engine||!window.Engine.buildEventPrompt)return;const a=ct&&ct.kindOfDirection?ct.kindOfDirection(He):"other";let g;try{g=window.Engine.buildEventPrompt(d.r,{question:(he||"").trim(),kind:a,gender:Re,timeKnown:!0})}catch{g=null}g&&g.text&&navigator.clipboard.writeText(g.text).then(()=>O("已复制问事提示"),()=>O("复制失败"))},Ni=()=>{if(!(!d||!d.r)){if(!Ct.trim()){T("先写一句要问的，再点追问");return}try{ta(V.followup?V.followup(d.r,Ct.trim()):null)}catch(a){ta({question:Ct.trim(),ok:!1,answer:"追问失败："+(a&&a.message?a.message:a),evidence:[],confidence:"弱"})}}},Ai=()=>{if(!d||!d.r)return"none";try{const a=V.askPrompt?V.askPrompt(d.r,{question:ft(),interpret:d.it}):null,g=a&&a.text?a.text:String(d.r.summary||"");if(vi(g))return ut("已发到对话窗，往下看回复。"),"sent";const $="（"+hi()+"）";return navigator.clipboard&&navigator.clipboard.writeText?(navigator.clipboard.writeText(g).then(()=>ut("对话输入框还没就绪"+$+"，已复制提问；粘进对话窗回车即可。"),()=>ut("对话输入框还没就绪"+$+"，复制也没成功；先点「复制文字结果」再贴。")),"copied"):(ut("对话输入框还没就绪"+$+"；先点「复制文字结果」再贴进对话窗。"),"manual")}catch(a){return ut("发到对话窗失败："+(a&&a.message?a.message:a)),"failed"}},Ys=()=>{const a=[],g=window.__MP_VER||"未知";a.push("# 命理插件反馈"),a.push(""),a.push("## 我遇到的情况"),a.push(""),a.push("（在这里写一句就好：哪里不对 / 读不懂哪一段 / 算得和别人不一样 / 想加什么。下面这些是自动带的复现信息，不用改。）"),a.push(""),a.push("## 复现信息"),a.push(""),a.push("- 插件版本：v"+g);{const je=Number(window.__MP_UNRELEASED)||0;je&&a.push("- 未发版改动："+je+" 项（版本号未变，说明这份产物比 v"+g+" 新）")}const $=St.find(je=>je.k===s)?.label||s;if(a.push("- 体系："+$+($===s?"":"（"+s+"）")),he&&a.push("- 所问之事："+he),He&&He!=="general"){const je=(Array.isArray(V.DIRECTIONS)?V.DIRECTIONS:[]).find(et=>et.key===He);a.push("- 询问方向："+(je?je.label:He))}a.push(""),a.push("### 输入"),a.push(""),a.push("```");const q=an(s);s!=="tarot"&&s!=="mbti"&&s!=="constitution"&&!(s==="meihua"&&te==="number")&&(a.push(`日期：${K}`),q!=="date"&&a.push(`时刻：${Ae?"（未知，按三柱排）":Q}`),q==="birth"&&(a.push(`性别：${Re==="male"?"男":"女"}`),ve&&a.push(`出生地：${ve}`),a.push(`真太阳时：${Jt?"开":"关"}　晚子时换日：${Gt?"开":"关"}`)),s==="qimen"&&a.push(`奇门取局：${ba}`),Qt&&a.push("交叉验证：开"));const ce={合盘:()=>{a.push(`对方：${M} ${ee} ${qe==="male"?"男":"女"}${Bt?" "+Bt:""}（${jt} 盘）`),mt&&a.push(`第三方：${ga} ${bt} ${Ie==="male"?"男":"女"}${Wt?" "+Wt:""}`)},择日:()=>{a.push(`事项：${Et}　起算：${K}　天数：${$a}${Mt?"　属相："+Mt:""}${Pe?"　候选日："+Pe:""}`)},起名:()=>{a.push(`姓：${Ma||"（未填）"}　名：${n||"（未填）"}　模式：${pt}${pt==="generate"?"　候选数："+(p||"默认"):""}`)},公农历:()=>{a.push(`模式：${_t}${oa?"　农历输入："+oa:""}${ra?"（闰月）":""}`)},小六壬:()=>{a.push(`模式：${ot}${ot==="number"?`　报数：${la}/${xt}/${Nt}`:""}`)},风水:()=>{a.push(`动作：${Oe}${Oe==="natal"?"":`　坐：${ca}　向：${ja}`}${Oe==="xuankong"?`　运：${Xt}`:""}`)}};if(ce[$]&&ce[$](),a.push("```"),a.push(""),$e&&(a.push("### 报错原文"),a.push(""),a.push("```"),a.push(String($e)),a.push("```"),a.push("")),d&&d.r){a.push("### 结果摘要（引擎原文，前 40 行）"),a.push(""),a.push("```");const je=String(d.r.summary||(V.renderText?V.renderText(d.r):"")||"");a.push(je.split(`
`).slice(0,40).join(`
`)),a.push("```"),d.r.handle&&(a.push(""),a.push("盘号（可据此复现同一张盘）：`"+d.r.handle+"`"))}else a.push("### 结果摘要"),a.push(""),a.push("（这次没有生成盘面——如果是在排盘过程中出错，上面的「报错原文」就是关键。）");return a.push(""),a.push("## 联系渠道"),a.push(""),a.push("- GitHub issue：https://github.com/xuanfu-web/dsh-metaphysics/issues"),a.push("- 邮件：1129440028@qq.com"),a.push("- 腾讯频道：https://pd.qq.com/s/Nb18ikqqfl"),a.push("  （排盘求助 / 命例交流 / 功能与bug / 术语与依据，贴图贴盘都比邮件方便）"),a.push("- 微信群：dsh-metaphysics"),a.join(`
`)},Ti=()=>{const a=Ys();try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(a).then(()=>{_("已复制"),pe("粘到 issue / 邮件 / 群里即可")}).catch(()=>{_("复制失败"),pe("可改用「存 .md」或手动选中")});else{const g=document.createElement("textarea");g.value=a,g.style.cssText="position:fixed;left:-9999px;top:0",document.body.appendChild(g),g.select();const $=document.execCommand&&document.execCommand("copy");g.remove(),_($?"已复制":"复制失败"),pe($?"粘到 issue / 邮件 / 群里即可":"可改用「存 .md」或手动选中")}}catch{_("复制失败"),pe("可改用「存 .md」")}setTimeout(()=>{_(""),pe("")},4e3)},Xs=()=>{try{Ti()}catch{}const a=encodeURIComponent("[反馈] "+(St.find(g=>g.k===s)?.label||s)+($e?"：报错":"：使用问题"));try{window.open("https://github.com/xuanfu-web/dsh-metaphysics/issues/new?title="+a,"_blank","noopener")}catch{pe("浏览器拦了弹窗，请手动打开 GitHub issues")}},Vs=()=>{if(!(!d||!d.r))try{const a=V.renderText?V.renderText(d.r):d.r.summary||"",g=new Blob([a],{type:"text/markdown;charset=utf-8"}),$=document.createElement("a");$.href=URL.createObjectURL(g),$.download=`烛微命盘报告-${d.r.system}.md`,document.body.appendChild($),$.click(),$.remove(),setTimeout(()=>URL.revokeObjectURL($.href),2e3)}catch(a){console.error("[metaphysics] 导出失败",a)}},Ws=async()=>{if(!d||!d.r){T("还没有可导出的结果，先排一次盘");return}if(!H||typeof H.summaryCardPNG!="function"){T("当前宿主缺少盘面图组件，可以改用「存 PDF」");return}T("正在生成盘面图…");let a="";try{a=H.summaryCardPNG(d.r,d.it,{time:d.timed?datetime:""})}catch{a=""}if(!a){const q=H.summaryCardPNG.lastError?"："+H.summaryCardPNG.lastError:"";T("盘面图生成失败"+q+"；可以先点「存 PDF」");return}const g=`烛微命盘盘面-${d.r.system}.png`;let $;try{$=typeof H.saveDataURL=="function"?await H.saveDataURL(a,g):{ok:!1,how:"",reason:"当前版本缺少保存组件"}}catch(q){$={ok:!1,how:"",reason:q&&q.message||String(q)}}if($.ok){$.how==="desktop"||$.how==="picker"?T(`已保存：${$.path?$.path:g}`):T(`已交给下载：${g}；没看到文件就再点一次，或用「存 PDF」`);return}if($.how==="window"){T("宿主没有下载通道，已在新窗口打开图片，右键「图片另存为」即可");return}if($.how==="cancel"){T("已取消保存");return}T("盘面图保存失败："+($.reason||"未知原因")+"；可以改用「存 PDF」")},Js=async()=>{if(!d||!d.r)return;const a=d.at||{},g=Object.assign({},d,{date:a.date||d.date||"",time:a.time||d.time||"",gender:d.gender||Re}),$=b=>{try{b.open(g)}catch(ce){T("PDF 预览打开失败："+(ce&&ce.message?ce.message:String(ce)))}};if(await(async()=>{const b=g.it;if(b&&(!b.overview&&b.fullRead&&b.fullRead.overview&&(b.overview=b.fullRead.overview),!b.overview))try{!window.__MP_OVERVIEW&&typeof nt=="function"&&typeof nt.async=="function"&&(tn=tn||nt.async("./client.overview.js").catch(et=>{throw tn=null,et}),await tn);const ce=window.__MP_OVERVIEW;if(!ce||typeof ce.buildOverview!="function"||!g.r)return;let je=null;if(g.r.system==="bazi"&&window.Engine&&typeof window.Engine.compute=="function")try{je=window.Engine.compute({system:"ziwei",datetime:[g.date,g.time].filter(Boolean).join("T"),gender:g.gender,trueSolar:g.trueSolar!==!1})}catch{je=null}b.overview=ce.buildOverview({bazi:g.r,ziwei:je})}catch{}})(),window.__MP_REPORT&&typeof window.__MP_REPORT.open=="function"){$(window.__MP_REPORT);return}if(typeof nt!="function"||typeof nt.async!="function"){T("当前宿主不支持 PDF 预览；先点「存 .md」或「存盘面图」，或到网页版导出。");return}Qa||(Qa=nt.async("./client.report.js").then(()=>{if(!window.__MP_REPORT||typeof window.__MP_REPORT.open!="function")throw new Error("报告模块未注册");return window.__MP_REPORT}).catch(b=>{throw Qa=null,b})),!en&&typeof nt.async=="function"&&(en=nt.async("./client.prose.js").catch(b=>{en=null,console.warn("[metaphysics] 长文层没取到",b)}),await en),Qa.then($,b=>{T("PDF 预览加载失败："+(b&&b.message?b.message:String(b))+"；可先存 .md。")})},Li={fontSize:12,padding:"5px 12px"},Qs=()=>{!d||!d.r||!d.r.past||ya(V.verifyFit?V.verifyFit(d.r.past.rows,Ra):null)},eo=()=>{if(!(!d||d.kind!=="bazi"))try{const a=d.at||{date:K,time:Q},[g,$,q]=String(a.date).split("-").map(Number),[,b]=String(a.time).split(":").map(Number),ce=na.filter(je=>Number(je.year)).map(je=>({year:Number(je.year),kind:je.kind}));Kt(V.rectifyBirth?V.rectifyBirth({base:{year:g,month:$,day:q,minute:Number.isFinite(b)?b:0},gender:d.gender||Re,events:ce,lateZi:typeof d.lateZi=="boolean"?d.lateZi:Gt,trueSolar:typeof d.trueSolar=="boolean"?d.trueSolar:Jt,address:String(d.address||"").trim()||void 0}):{error:"当前客户端未加载生时校正模块"})}catch(a){Kt({error:a&&a.message?a.message:String(a)})}},ye=(a,g)=>l("label",{className:"mp-field"},l("span",{className:"mp-lbl"},a),g),Ci=a=>{o(a.kind),a.date&&se(a.date),a.time&&Me(a.time),Xe(!!a.hourUnknown),a.gender&&Be(a.gender),Y(a.address||""),typeof a.trueSolar=="boolean"&&Ut(a.trueSolar),typeof a.lateZi=="boolean"&&Zt(a.lateZi),f(a.lines||""),Ve(a.question||""),vt(a.direction||"general"),I(a.spread||{1:"one",3:"three",5:"five"}[a.count]||"three"),at(a.mhMode||"time"),Ze(a.upper||""),dt(a.lower||""),Ht(a.changing||""),a.kind==="qimen"&&(typeof a.qimenRule=="string"&&on(a.qimenRule),typeof a.qLateZi=="string"&&pn(a.qLateZi)),a.kind==="zeri"&&(typeof a.task=="string"&&wa(a.task),a.days!=null&&un(String(a.days)),typeof a.shengXiao=="string"&&fn(a.shengXiao),typeof a.zCand=="string"&&sa(a.zCand)),a.kind==="xiaoliuren"&&(pa(a.xlrMode==="number"?"number":"time"),a.num1!=null&&hn(String(a.num1)),a.num2!=null&&Yt(String(a.num2)),a.num3!=null&&bn(String(a.num3))),a.kind==="trend"&&a.toAge!=null&&wn(String(a.toAge)),a.kind==="fengshui"&&(typeof a.fsMode=="string"&&Ot(a.fsMode),a.fsPeriod!=null&&qa(String(a.fsPeriod)),typeof a.sitting=="string"&&$n(a.sitting),typeof a.facing=="string"&&kn(a.facing)),a.kind==="name"&&(typeof a.nnMode=="string"&&Ua(a.nnMode),typeof a.surname=="string"&&e(a.surname),typeof a.givenName=="string"&&i(a.givenName),a.limitN!=null&&r(String(a.limitN))),a.kind==="convert"&&(typeof a.convMode=="string"&&Pt(a.convMode),typeof a.lunarDate=="string"&&gn(a.lunarDate),typeof a.leapMonth=="boolean"&&ka(a.leapMonth)),a.kind==="hepan"&&(a.hpChart&&_a(a.hpChart),typeof a.partnerDate=="string"&&G(a.partnerDate),typeof a.partnerTime=="string"&&ke(a.partnerTime),typeof a.partnerGender=="string"&&Ke(a.partnerGender),typeof a.partnerAddress=="string"&&t(a.partnerAddress),typeof a.thirdOn=="boolean"&&Pa(a.thirdOn),typeof a.p2Date=="string"&&nn(a.p2Date),typeof a.p2Time=="string"&&tt(a.p2Time),typeof a.p2Gender=="string"&&sn(a.p2Gender),typeof a.p2Address=="string"&&ha(a.p2Address)),Le(!1),Te(a)},to=()=>{ae([]),si([])},[ht,Sn]=N(()=>{try{return H.casesLoad()}catch{return[]}}),[ao,Ei]=N(!1),[Rn,_i]=N("all"),[Dn,Pi]=N(!1),no=()=>{try{Sn(H.casesLoad())}catch{}_i("all"),Ei(!0)},Fn=()=>Ei(!1),io=a=>a==="all"?ht.length:ht.filter(g=>g.status===a).length,In=Rn==="all"?ht:ht.filter(a=>a.status===Rn),so=()=>{if(!qt.entry){T("这张盘没有可存的参数，重排一次再存。");return}try{const a=H.casesAdd(qt.entry);a&&a.ok?(Sn(a.list),Pi(!0)):T("卦例没能存进本机（存储被禁用或已满），排盘不受影响。")}catch{T("卦例没能存进本机（存储被禁用或已满），排盘不受影响。")}},Oi=a=>{const g=a?H.casesExportMasked(ht):H.casesExport(ht);if(!g){T("还没有可导出的卦例");return}try{const $=new Blob([g],{type:"application/x-ndjson;charset=utf-8"}),q=URL.createObjectURL($),b=document.createElement("a");b.href=q,b.download=a?`metaphysics-cases-masked-${new Date().toISOString().slice(0,10)}.jsonl`:`metaphysics-cases-${new Date().toISOString().slice(0,10)}.jsonl`,document.body.appendChild(b),b.click(),b.remove(),setTimeout(()=>{try{URL.revokeObjectURL(q)}catch{}},1e3),T(a?`已导出 ${ht.length} 条卦例（脱敏：去年份、时刻整点化、去出生地）`:`已导出 ${ht.length} 条卦例（JSONL）`)}catch($){T("导出失败："+($&&$.message?$.message:"当前环境不支持下载"))}},oo=a=>{const g=a.entry||{},$=new Date(a.at),q=b=>String(b).padStart(2,"0");return l("div",{key:a.id,className:"mp-case"},l("button",{className:"mp-case-main",onClick:()=>{Ci(Object.assign({},g)),Fn()},title:[g.date,g.hourUnknown?"时辰未知":g.time,g.address].filter(Boolean).join(" ")||"点一下回填这组参数并重排"},l("b",null,H.profKindLabel(g.kind)),l("span",null,g.label||a.question||"—"),l("i",null,`${q($.getMonth()+1)}-${q($.getDate())} ${q($.getHours())}:${q($.getMinutes())}`)),l("select",{className:"mp-case-sel",value:a.status,title:"标应验状态",onChange:b=>Sn(H.casesSetStatus(a.id,b.target.value))},H.CASE_STATUS.map(b=>l("option",{key:b,value:b},H.caseStatusLabel(b)))),l("button",{className:"mp-case-del",title:"删除这条",onClick:()=>Sn(H.casesRemove(a.id))},"删"))},ro=["bazi","ziwei","trend"],Hi=a=>{o(a.kind),se(a.date),a.time&&Me(a.time),Xe(!!a.hourUnknown),a.gender&&Be(a.gender),Y(a.address||""),Ut(a.trueSolar!==!1),Zt(a.lateZi!==!1)},po=a=>{const g=H.profEvent(a.target);if(!g)return;const $=b=>S.find(ce=>ce.id===b),q=a.currentTarget.querySelector(".mp-prof-name");if(we(""),g.action==="use"){const b=$(g.id);if(!b)return;if(!H.profUsable(b)){T("这张档案没有出生时刻，先补上时刻再存一次。");return}It="",C(H.profilesTouch(b.id)),Hi(b),Ne(b.kind,{date:b.date,time:b.hourUnknown?"12:00":b.time},void 0,{gender:b.gender||void 0,address:b.address||"",hourUnknown:!!b.hourUnknown,trueSolar:b.trueSolar!==!1,lateZi:b.lateZi!==!1});return}if(g.action==="edit"){const b=$(g.id);if(!b)return;Hi(b),It=b.label,fe(b.id);return}if(g.action==="cancel"){It="",fe(null);return}if(g.action==="pin"){C(H.profilesPin(g.id));return}if(g.action==="del"){if(xe!==g.id){we(g.id);return}C(H.profilesRemove(g.id)),L===g.id&&(It="",fe(null)),T("已从本机删除这张档案卡（不影响已经排出来的盘）。");return}if(g.action==="put"){const b=L,ce=H.profFromForm({kind:s,date:K,time:Q,hourUnknown:Ae,gender:Re,address:ve,trueSolar:Jt,lateZi:Gt},q?q.value:It,L||void 0);if(!ce){T("先填好出生日期（和时刻），再存档案。");return}const je=H.profilesPut(ce);if(!je.ok){T("档案没能存进本机（存储被禁用或已满），排盘不受影响。");return}C(je.list),It="",fe(null),q&&(q.value=""),T(`${b?"已更新档案":"已存入我的命盘"}「${je.item.label}」。`)}},lo=a=>{const g=a.target&&a.target.closest?a.target.closest(".mp-prof-name"):null;g&&(It=g.value)},co=a=>{const g=V.formOf?V.formOf(a):null;if(!g){Ne("ziwei");return}const $=St.some(et=>et.k===g.tab)?g.tab:"ziwei",q={date:g.date||K,time:g.time||Q},b=g.lines===void 0?void 0:Array.isArray(g.lines)?g.lines.join(" "):String(g.lines);g.date&&se(g.date),g.time&&Me(g.time),g.gender&&Be(g.gender),typeof g.address=="string"&&Y(g.address),typeof g.trueSolar=="boolean"&&Ut(g.trueSolar),typeof g.lateZi=="boolean"&&Zt(g.lateZi),b!==void 0&&f(b),g.question&&Ve(g.question),o($);let ce=null;if($==="guanyin"&&g.rest){ce={};for(const et of["no","seed","except"])g.rest[et]!==void 0&&(ce[et]=g.rest[et],delete g.rest[et]);Object.keys(ce).length||(ce=null)}const je=V.restNote?V.restNote(g):"";ut(`已按深链还原：${a.label}${g.question?`｜${g.question}`:""}${je?`　${je}`:""}`),Ne($,q,void 0,{gender:g.gender,address:g.address,trueSolar:g.trueSolar,lateZi:g.lateZi,lines:b,question:g.question,draw:ce})};zt(()=>{let a=!1;const g=rt;return(async()=>{let $=null;try{await Ea(s);const q=typeof location<"u"?String(location.href):"";q&&q.indexOf("mp=")>=0&&window.Engine&&window.Engine.parseAskLink&&($=window.Engine.parseAskLink(q))}catch{$=null}if(!(a||rt!==g)){if($&&$.ok)try{co($);return}catch{}Ne("ziwei")}})(),()=>{a=!0}},[]),zt(()=>{if(!ze)return;const a=ze.kind;Te(null),Ne(a)},[ze]),zt(()=>{const a=g=>{if(g.key!=="Escape")return;const $=document.getElementById("mp-trace-layer");$&&$.classList.contains("open")&&ji()};return document.addEventListener("keydown",a),()=>document.removeEventListener("keydown",a)},[]);const Ri=(ne||[]).filter(a=>a&&St.some(g=>g.k===a.tab)).slice(0,ci),mo=a=>(St.find(g=>g.k===a)||{}).label||a,uo=({k:a,label:g,tip:$,wide:q})=>l("button",{key:a,type:"button",title:$,className:"mp-tool"+(q?" wide":"")+(s===a?" on":""),"data-tab":a,onClick:()=>gt(a)},l("b",null,g),l("span",null,$)),fo=[l("div",{key:"profiles",className:"mp-profwrap",onClick:po,onInput:lo,dangerouslySetInnerHTML:{__html:H.profilesHTML(S,{editingId:L,armedDel:xe,bar:ro.indexOf(s)>=0?H.profilesBarHTML({editingId:L,name:It}):""})}}),l("section",{key:"start",className:"mp-start","aria-label":"选择要算的事"},l("div",{className:"mp-start-top"},l("div",{className:"mp-recent",hidden:Ri.length===0},l("span",{className:"mp-recent-lbl"},"最近用过"),l("span",{className:"mp-recent-list"},Ri.map(a=>l("button",{key:a.tab,type:"button",className:"mp-rc",onClick:()=>gt(a.tab)},mo(a.tab),l("i",null,bs(a.at)))))),l("div",{className:"mp-viewsw",role:"group","aria-label":"首屏视图"},l("button",{type:"button",className:P==="group"?"on":"","aria-pressed":P==="group"?"true":"false",onClick:()=>Ee("group")},"分组"),l("button",{type:"button",className:P==="flat"?"on":"","aria-pressed":P==="flat"?"true":"false",onClick:()=>Ee("flat")},"平铺"))),P==="group"?l("div",{className:"mp-groups"},ds.map(a=>{const g=!!Ue[a.title],$=Math.max(0,a.items.length-4);return l("section",{key:a.title,className:"mp-tgroup"+(g?" open":"")},l("div",{className:"mp-tgroup-head"},l("h2",null,a.title),l("p",null,a.hint)),l("div",{className:"mp-ttools"},a.items.map(uo),$>0?l("button",{key:"more",type:"button",className:"mp-tmore","aria-expanded":g?"true":"false",onClick:()=>Ce(q=>Object.assign({},q,{[a.title]:!g}))},g?"收起":`还有 ${$} 个`):null))})):null),l("div",{key:"tabs",className:"mp-tabs"+(P==="flat"?"":" hide"),role:"tablist","aria-label":"命理体系"},St.map(a=>l("button",{key:a.k,role:"tab","aria-selected":s===a.k?"true":"false",tabIndex:s===a.k?0:-1,className:"mp-tab"+(s===a.k?" on":""),onClick:()=>gt(a.k)},a.label))),l("div",{key:"head",className:"mp-panel"},zs({tab:s,open:lt,onToggle:On,onCast:Na,onAsk:()=>Ha(Ai()),hasResult:!!d,flash:Oa}),l(Ss),l("div",{className:"mp-row"},_e?ye(ue?"出生日期（公历）":oe==="date"?"日期（公历）":"起卦日期（公历）",l(Mn,{value:K,onChange:Cs,onInvalid:()=>T("日期请按「年-月-日」填写，例如 1990-05-12。")})):null,De?ye(ue?"出生时刻":"起卦时刻",l("input",{className:"mp-input",type:"time",value:Q,disabled:Ae&&(s==="bazi"||s==="trend"),onChange:a=>Es(a.target.value)})):null,s==="bazi"||s==="trend"?l("label",{className:"mp-chk",title:"不知道出生时辰时勾这里：不排时柱，起运按日估算，结果首行会写明"},l("input",{type:"checkbox",checked:Ae,onChange:a=>Xe(a.target.checked)})," 时辰未知"):null,ue?ye("性别",l("select",{className:"mp-input",value:Re,onChange:a=>Be(a.target.value)},l("option",{value:"female"},"女"),l("option",{value:"male"},"男"))):null,ue?ye("出生地（省/市即可）",l("input",{className:"mp-input",placeholder:"如 河北石家庄 / 成都",value:ve,onChange:a=>Y(a.target.value)})):null,s==="bazi"||s==="ziwei"?l("label",{className:"mp-field mp-checks"},l("input",{type:"checkbox",checked:Qt,onChange:a=>va(a.target.checked)}),l("span",{className:"mp-lbl"},"八字 × 紫微 交叉验证")):null,s==="hepan"?ye("对方出生日期",l(Mn,{value:M,onChange:G,onInvalid:()=>T("对方出生日期请按「年-月-日」填写，例如 1992-08-15。")})):null,s==="hepan"?ye("对方出生时刻",l("input",{className:"mp-input",type:"time",value:ee,onChange:a=>ke(a.target.value)})):null,s==="hepan"?ye("对方性别",l("select",{className:"mp-input",value:qe,onChange:a=>Ke(a.target.value)},l("option",{value:"female"},"女"),l("option",{value:"male"},"男"))):null,s==="hepan"?ye("合盘方式",l("div",{className:"mp-seg"},l("button",{className:jt==="bazi"?"on":"",onClick:()=>_a("bazi")},"八字"),l("button",{className:jt==="ziwei"?"on":"",onClick:()=>_a("ziwei")},"紫微"))):null,s==="hepan"?ye("对方出生地（可空）",l("input",{className:"mp-input",placeholder:"如 四川成都",value:Bt,onChange:a=>t(a.target.value)})):null,s==="hepan"?l("label",{className:"mp-field mp-checks"},l("input",{type:"checkbox",checked:mt,onChange:a=>Pa(a.target.checked)}),l("span",{className:"mp-lbl"},"三方合盘（加入第三人）")):null,s==="hepan"&&mt?ye("第三方出生日期",l(Mn,{value:ga,onChange:nn,onInvalid:()=>T("第三方出生日期请按「年-月-日」填写，例如 1990-01-01。")})):null,s==="hepan"&&mt?ye("第三方出生时刻",l("input",{className:"mp-input",type:"time",value:bt,onChange:a=>tt(a.target.value)})):null,s==="hepan"&&mt?ye("第三方性别",l("select",{className:"mp-input",value:Ie,onChange:a=>sn(a.target.value)},l("option",{value:"female"},"女"),l("option",{value:"male"},"男"))):null,s==="hepan"&&mt?ye("第三方出生地（可空）",l("input",{className:"mp-input",placeholder:"如 广东广州",value:Wt,onChange:a=>ha(a.target.value)})):null,s==="qimen"?l("fieldset",{key:"qmr",className:"mp-qmrule"},l("legend",{className:"mp-lbl"},"换局规则"),l("div",{className:"mp-qmopts",role:"radiogroup","aria-label":"奇门换局规则"},[["chaibu","拆补"],["chaoshen","超神接气"],["zhirun","置闰"]].map(([a,g])=>l("label",{key:a,className:"mp-qmopt"},l("input",{type:"radio",name:"qimen_rule",value:a,checked:ba===a,onChange:()=>on(a)}),l("span",null,g)))),l("div",{className:"mp-field"},l("span",{className:"mp-lbl"},"晚子时"),l("select",{className:"mp-input",value:rn,onChange:a=>pn(a.target.value)},l("option",{value:"same-day"},"23:00 后归当日"),l("option",{value:"next-day"},"23:00 后归次日"))),l("details",{className:"mp-qmhelp"},l("summary",null,"三种规则有什么区别？"),l("p",null,"决定符头与节气如何对齐、是否插入闰局；同一个时刻在不同规则下可能得到不同局数。默认「拆补」与工具层一致。"))):null,Lt(s)||s==="qimen"?ye(s==="qimen"?"询问方向（定用神）":"询问方向",l("select",{className:"mp-input mp-askonly",value:He,onChange:a=>{vt(a.target.value),Mi(a.target.value)}},(V.DIRECTIONS||[]).map(a=>l("option",{key:a.key,value:a.key},a.label)))):null,s==="tarot"?ye("牌阵",l("select",{className:"mp-input",value:Se,onChange:a=>I(a.target.value)},l("option",{value:"one"},"1 张 · 单张指引"),l("option",{value:"three"},"3 张 · 过去现在未来"),l("option",{value:"five"},"5 张 · 五张局势"),l("option",{value:"celtic"},"10 张 · 凯尔特十字"),l("option",{value:"either"},"5 张 · 二选一"),l("option",{value:"relation"},"7 张 · 关系阵"),l("option",{value:"timeflow"},"3 张 · 时间流"))):null,s==="liuyao"?ye("六爻（可空）",l("input",{className:"mp-input",placeholder:"空则随机，如 9 7 8 8 7 6",value:m,onChange:a=>f(a.target.value)})):null,s==="meihua"?ye("起卦方式",l("div",{className:"mp-seg"},l("button",{className:te==="time"?"on":"",onClick:()=>Si("time")},"时间"),l("button",{className:te==="number"?"on":"",onClick:()=>Si("number")},"数字"))):null,s==="meihua"&&te==="number"?ye("第一个数",l("input",{className:"mp-input",value:Ge,placeholder:"如 17",onChange:a=>Ze(a.target.value)})):null,s==="meihua"&&te==="number"?ye("第二个数",l("input",{className:"mp-input",value:wt,placeholder:"如 29",onChange:a=>dt(a.target.value)})):null,s==="meihua"&&te==="number"?ye("动爻（可空）",l("input",{className:"mp-input",value:st,placeholder:"1-6",onChange:a=>Ht(a.target.value)})):null,s==="zeri"?ye("所办事项",l("select",{className:"mp-input",value:Et,onChange:a=>wa(a.target.value)},[["常用",["嫁娶","搬家入宅","出行","开业","签订合同","祭祀"]],["婚嫁",["嫁娶","订婚","领证","提亲","收送聘金","满月酒"]],["生活",["搬家","入宅","旅行","访亲友","入学","求医","祭祀"]],["建造",["动土","装修","装修建造","安葬","试车买车"]],["工商",["开业","交易","投资","签订合同","签约","纳财","赴任"]]].map(([a,g])=>l("optgroup",{key:a,label:a},g.map($=>l("option",{key:`${a}-${$}`,value:$},$)))))):null,s==="convert"?ye("转换方向",l("div",{className:"mp-seg"},l("button",{className:_t==="solar2lunar"?"on":"",onClick:()=>Pt("solar2lunar")},"公历 → 农历"),l("button",{className:_t==="lunar2solar"?"on":"",onClick:()=>Pt("lunar2solar")},"农历 → 公历"))):null,s==="convert"&&_t==="lunar2solar"?ye("农历日期",l("input",{className:"mp-input",value:oa,placeholder:"如 2026-9-17",onChange:a=>gn(a.target.value)})):null,s==="convert"&&_t==="lunar2solar"?l("label",{className:"mp-check"},l("input",{type:"checkbox",checked:ra,onChange:a=>ka(a.target.checked)})," 闰月"):null,s==="zeri"?ye("看多少天",l("input",{className:"mp-input",type:"number",min:1,max:60,value:$a,onChange:a=>un(a.target.value)})):null,s==="zeri"?ye("候选日（可空，只比这几天）",l("input",{className:"mp-input",placeholder:"如 2026-12-01, 2026-12-08, 2026-12-15",value:Pe,onChange:a=>sa(a.target.value)})):null,s==="zeri"?ye("当事人属相（可空）",l("select",{className:"mp-input",value:Mt,onChange:a=>fn(a.target.value)},l("option",{value:""},"不排除"),["鼠","牛","虎","兔","龙","蛇","马","羊","猴","鸡","狗","猪"].map(a=>l("option",{key:a,value:a},a)))):null,s==="xiaoliuren"?ye("起课方式",l("div",{className:"mp-seg"},l("button",{className:ot==="time"?"on":"",onClick:()=>pa("time")},"时间"),l("button",{className:ot==="number"?"on":"",onClick:()=>pa("number")},"报数"))):null,s==="xiaoliuren"&&ot==="number"?ye("第一个数",l("input",{className:"mp-input",type:"number",min:1,max:99,value:la,onChange:a=>hn(a.target.value)})):null,s==="xiaoliuren"&&ot==="number"?ye("第二个数",l("input",{className:"mp-input",type:"number",min:1,max:99,value:xt,onChange:a=>Yt(a.target.value)})):null,s==="xiaoliuren"&&ot==="number"?ye("第三个数",l("input",{className:"mp-input",type:"number",min:1,max:99,value:Nt,onChange:a=>bn(a.target.value)})):null,s==="mbti"?l("div",{className:"mp-quiz-wrap"},l("div",{className:"mp-lbl"},"十六型人格问卷 · 4 题一页，按 1（完全不像）到 5（很像我）打分"),l(os,{answers:za,page:_n,onPick:(a,g)=>xn($=>{const q=$.slice();return q[a]=g,q}),onPage:a=>vn(g=>Math.max(0,Math.min(g+a,Math.max(0,Math.ceil(Va().total/Ka)-1)))),onSubmit:Aa,onClear:()=>{xn(new Array(Va().total).fill(null)),vn(0),x(null)}})):null,s==="constitution"?l("div",{className:"mp-quiz-wrap"},l("div",{className:"mp-lbl"},"中医体质问卷 · 9 种体质各 5 题，共 45 题 · 5 题一页，按 1（没有）到 5（总是）打分"),l(rs,{paper:da,answers:Sa,page:Fa,onPick:(a,g)=>yn($=>{const q=$.slice();return q[a]=g,q}),onPage:a=>Ia(g=>Math.max(0,Math.min(g+a,Math.max(0,Math.ceil((da&&da.questions?da.questions.length:Nn)/Ya)-1)))),onSubmit:Aa,onClear:()=>{yn(new Array(Nn).fill(null)),Ia(0),x(null)}})):null,s==="trend"?ye("算到几岁",l("input",{className:"mp-input",type:"number",min:10,max:100,value:Ba,onChange:a=>wn(a.target.value)})):null,s==="fengshui"?ye("看什么",l("div",{className:"mp-seg"},l("button",{className:Oe==="natal"?"on":"",onClick:()=>Ot("natal")},"命卦"),l("button",{className:Oe==="advise"?"on":"",onClick:()=>Ot("advise")},"门主灶"),l("button",{className:Oe==="xuankong"?"on":"",onClick:()=>Ot("xuankong")},"玄空"))):null,s==="fengshui"&&Oe!=="natal"?ye("坐山（24 山）",l("input",{className:"mp-input",value:ca,placeholder:"如 子 / 乾",onChange:a=>$n(a.target.value)})):null,s==="fengshui"&&Oe!=="natal"?ye("朝向（24 山）",l("input",{className:"mp-input",value:ja,placeholder:"如 午 / 巽",onChange:a=>kn(a.target.value)})):null,s==="fengshui"&&Oe==="xuankong"?ye("运（1–9）",l("input",{className:"mp-input",type:"number",min:1,max:9,value:Xt,onChange:a=>qa(a.target.value)})):null,s==="name"?ye("看什么",l("div",{className:"mp-seg"},l("button",{className:pt==="assess"?"on":"",onClick:()=>Ua("assess")},"评名字"),l("button",{className:pt==="generate"?"on":"",onClick:()=>Ua("generate")},"生成候选"))):null,s==="name"?ye("姓",l("input",{className:"mp-input",value:Ma,placeholder:"如 李",onChange:a=>e(a.target.value)})):null,s==="name"&&pt==="assess"?ye("名字",l("input",{className:"mp-input",value:n,placeholder:"如 沐宸",onChange:a=>i(a.target.value)})):null,s==="name"&&pt==="generate"?ye("候选个数",l("input",{className:"mp-input",type:"number",min:1,max:20,value:p,onChange:a=>r(a.target.value)})):null),ue?l("div",{className:"mp-checks"},l("label",{title:"按出生地经度把钟表时间换算成真太阳时"},l("input",{type:"checkbox",checked:Jt,onChange:a=>Ut(a.target.checked)}),"真太阳时"),l("label",{title:"23:00–23:59 出生时：勾选=按次日日柱起时柱；不勾=仍用当日日柱"},l("input",{type:"checkbox",checked:Gt,onChange:a=>Zt(a.target.checked)}),"晚子时换日"),l("label",{title:"开启后会请求 OpenStreetMap，把区县/村落到更精确的坐标"},l("input",{type:"checkbox",checked:c,onChange:a=>u(a.target.checked)}),"联网精确到区县")):null,Lt(s)||s==="guanyin"?l("div",{className:"mp-askblock"},l("span",{className:"mp-lbl"},s==="guanyin"?"所问之事（可留空）":"所问之事（必填）"),l("textarea",{className:"mp-textarea"+(F?" invalid":""),rows:2,value:he,placeholder:s==="guanyin"?"心里那件事，一句话即可；不写也行。":"用一句话描述所问之事，例如：今年是否适合换工作？",onChange:a=>{Ve(a.target.value),Le(!1)},onBlur:a=>Mi(void 0,a.target.value)})):null,s==="mbti"||s==="constitution"?null:l("div",{key:"actions",className:"mp-actions"},l("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginRight:8},onClick:_s,title:"用固定示例盘看完整报告（不改动你已填的数据）"},"看示例"),d&&!z?l("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginRight:8},onClick:()=>w(!0),title:"出盘后参数区是只读的：点这里解锁，改完再点排盘更新结果"},"修改参数"):null,l("button",{className:"mp-btn",onClick:Aa,title:"时间仍为自动时，点它会取当下再起卦"},s==="tarot"?"抽牌":s==="qian"||s==="guanyin"?"摇签":s==="bazi"||s==="ziwei"?"排盘":s==="hepan"?"合盘":s==="qimen"?"起局":An.indexOf(s)>=0?"看结果":"起卦"))),l("div",{key:"hint",className:"mp-hint"},de.hint),J.length||ht.length?l("div",{key:"hist",className:"mp-hist"},l("div",{className:"mp-hist-h"},l("span",null,J.length?"最近排过":"卦例库"),l("span",{className:"mp-hist-acts"},J.length?l("button",{className:"mp-hist-clear",onClick:to,title:"只清「最近排过」，卦例库不动"},"清空最近"):null,l("button",{className:"mp-hist-clear mp-hist-more",onClick:no},ht.length?`卦例库 ${ht.length}`:"卦例库"))),l("div",{className:"mp-hist-list"},J.map((a,g)=>l("button",{key:g,className:"mp-hist-item",title:`${String(a.date||"")} ${a.hourUnknown?"时辰未知":String(a.time||"")}`,onClick:()=>Ci(a)},l("b",null,(St.find($=>$.k===a.kind)||{}).label||a.kind),l("span",null,a.label||"—"),l("i",null,`${String(a.date||"").slice(5)} ${a.hourUnknown?"时辰未知":String(a.time||"")}`))))):null,oe==="cast"&&be?l("div",{key:"auto",className:"mp-auto"},re.cast?`起卦时刻用的是你手动填的（${Q}）；想跟随当下，把时间改回或清空即可。`:`起卦时刻已自动取本机时间（${Q}），每次点起卦都会重新取当下；想固定时刻就在上面改。`):null,$e?l("div",{key:"err",className:"mp-err",role:"alert"},$e):null,Z?l("div",{key:"ntc",className:"mp-note",role:"status"},Z):null,j?l("div",{key:"load",className:"mp-note",role:"status"},"正在加载本页需要的引擎…"):null,!d&&!$e?l("div",{key:"empty",className:"mp-empty"},s==="qian"?l("button",{key:"qoracle",type:"button",className:"mp-qn-oracle"+(k?" shaking":""),title:"点一下，摇一支今日福签",onClick:zi,dangerouslySetInnerHTML:{__html:H.qianOracleHTML()}}):s==="guanyin"?l("button",{key:"loracle",type:"button",className:"mp-qn-oracle mp-lq-oracle"+(k?" shaking":""),title:"点一下，摇一支观音灵签",onClick:zi,dangerouslySetInnerHTML:{__html:H.guanyinOracleHTML()}}):null,l("b",null,s==="ziwei"||s==="bazi"?"填好出生信息，点「排盘」":s==="tarot"?"写下想问的事，点「抽牌」":s==="qian"?"轻点签筒，摇出今天的福签":s==="guanyin"?"轻点签筒，摇一支观音灵签":s==="mbti"?"按 1–5 给题目打分，答满 12 题就能看结果":s==="constitution"?"按 1–5 给题目打分，答满 27 题就能看结果":An.indexOf(s)>=0?"填好参数，点「看结果」":"写下所问之事，点「起卦」"),s==="ziwei"||s==="bazi"?"出生日期、时刻与性别即可；出生地只影响真太阳时。默认填的是示例生辰，排自己的盘请先改日期与时刻。":s==="qian"?"同一天只此一签，次日自换；想回看前几天，结果里列了最近七日。":s==="guanyin"?"一事一签，同一件事可以重摇；签号与签文只在本机计算。":s==="mbti"?"4 题一页，答案只在本地参与计算，不会上传。":s==="constitution"?"5 题一页，答案只在本地参与计算，不会上传；这是自评问卷，不是医学诊断。":An.indexOf(s)>=0?"按上面的选项填好参数即可；全部在本机计算，不上传。":"起卦时刻已自动取当下，也可以手动改。"):null,d?l("div",{key:"card",className:"mp-card mp-flat",role:"region","aria-label":"排盘结果","aria-live":"polite",onClick:Us,dangerouslySetInnerHTML:{__html:Ji({head:H.envHeadHTML(d.it,{folded:Hn()})||H.factHeadHTML(d.r&&d.r.factHead),body:H.envBodyHTML(d.it,{folded:Hn()}),chart:ks(d),shortId:window.__MPCompose?window.__MPCompose.shortIdHTML(d.r.shortId):"",castAt:Gs(d),solar:H.solarLineHTML(d.r),interpret:H.resultWithInterpret("",d.it,{folded:Hn(),noHead:!0,noBody:!0}),sign:H.signatureHTML(),revision:H.revisionHTML(d.r.revision),handle:H.handleHTML(d.r.handle),shadow:H.shadowHTML(d.r.shadow,d.shadowDiff),trace:H.traceHTML(d.r.trace,d.r.system,d.r.traceText),caliber:H.caliberHTML(d.caliber),perf:H.perfHTML(X)},d.r&&d.r.system)}}):null,d?l("div",{key:"bar",className:"mp-bar"},l("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px"},onClick:Zs,title:"复制盘面 + 原解析文字；全解请用「存 PDF」"},We||"复制文字结果"),l("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginLeft:8},onClick:Js,title:"打开 A4 精装预览：封面、盘面、全解、应期、方法页；可打印或另存为 PDF"},"存 PDF"),l("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginLeft:8},onClick:Vs,title:"导出盘面 + 原解析为 Markdown；全解请用「存 PDF」"},"存 .md"),l("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginLeft:8},onClick:Ws,title:"生成 PNG：四柱 / 十二宫 + 一句结论 + 五条摘要，适合直接发人；解释留在 PDF 里"},"存盘面图"),d.kind!=="guanyin"?l("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginLeft:8},onClick:so,disabled:!!Dn,title:Dn?"这张盘已经在本机卦例库里，不用重复存":"把这张盘的参数存进卦例库，日后可回填重排、标应验"},Dn?"已存入卦例库":"存入卦例库"):null):null,d&&d.kind!=="guanyin"&&!En?l("p",{key:"nudge",className:"mp-nudge"},"这张盘只在你自己这台设备上算，不上传、不联网。过些天回头想看看它准不准，先「存入卦例库」，之后在卦例库里标应验就行——愿意记就记，不记也能照常用。",l("button",{type:"button",className:"mp-nudge-x",onClick:()=>{try{window.localStorage.setItem("dsh-metaphysics/nudge-off","1")}catch{}xa(!0)},title:"以后不再出现这行"},"不再提示")):null,d?l("div",{key:"ask",className:"mp-askbox",style:{flexWrap:"wrap"}},l("input",{className:"mp-input",value:Ct,maxLength:120,placeholder:"追问：如 2027 年事业怎么样（回车提交）",onChange:a=>ln(a.target.value),onKeyDown:a=>{a.key==="Enter"&&Ni()}}),l("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px"},onClick:Ni},"追问"),l("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginLeft:8},onClick:Ai,title:le.ref?"把这张盘的摘要和你的问题一起发进 DSH 对话窗，由对话里的模型接着答":"对话窗没接上：点它会把提问放进剪贴板，粘进对话窗就行"},"问进对话"),le.ref?null:l("div",{key:"bridgediag",className:"mp-note",style:{marginTop:6,fontSize:11,flexBasis:"100%"}},(le.conversationSeats===!1?le.seatLocked?"对话入口被 profile 关掉了（metaphysics 段里 conversationSeats: false）：下面这些按钮只会把提问放进剪贴板。要开就改 profile，重启 dsh。":"对话入口关着：下面这些按钮只会把提问放进剪贴板。把表单顶部「对话入口：关」改成开，重启面板后生效。":"对话窗没接上：下面这些按钮会把提问放进剪贴板，选一条粘进对话窗就行。")+(Qi()?"（"+hi()+"）":"")),ea?l("div",{key:"chatnote",className:"mp-note",style:{marginTop:6,fontSize:12,flexBasis:"100%"}},ea):null):null,d?l("div",{key:"bridge",className:"mp-bridge"},l("span",{className:"mp-bridge-lbl"},le.ref?"桥可用；也可以：":"这些会复制到剪贴板："),qi.map(([a,g,$])=>l("button",{key:a,type:"button",className:"mp-chip","data-bridge-copy":a,title:$,onClick:q=>Is(a,q.currentTarget)},g))):null,dn?l("div",{key:"fx",className:"mp-fx",dangerouslySetInnerHTML:{__html:H.followupHTML(dn)}}):null,d&&d.kind==="bazi"&&d.r.past?l("div",{key:"verify",className:"mp-verify"},l("div",{className:"mp-verify-h"},"先核对过去几年：这盘说的事，对得上吗"),d.r.past.rows.map(a=>l("div",{key:a.year,className:"mp-verify-row"},l("span",{className:"mp-verify-txt"},`${a.year} ${a.ganzhi} · ${a.theme}`),l("span",{className:"mp-verify-btns"},["yes","no","unsure"].map(g=>l("button",{key:g,className:"mp-chip"+(Ra[a.year]===g?" on":""),onClick:()=>Da(Object.assign({},Ra,{[a.year]:g}))},g==="yes"?"准":g==="no"?"不准":"不确定"))))),l("div",{className:"mp-verify-foot"},l("button",{className:"mp-btn ghost",style:Li,onClick:Qs},"算贴合度"),aa?l("span",{className:"mp-verify-fit"},`命中 ${aa.yes}/${aa.answered}（${aa.level}）：${aa.advice}`):null)):null,d&&d.kind==="bazi"?l("div",{key:"rect",className:"mp-rect"},l("div",{className:"mp-verify-h"},"不确定几点出生？填几件过去的事，反推时辰"),na.map((a,g)=>l("div",{key:g,className:"mp-rect-row"},l("input",{className:"mp-input",type:"number",min:1900,max:2100,value:a.year,onChange:$=>mn(na.map((q,b)=>b===g?Object.assign({},q,{year:$.target.value}):q))}),l("select",{className:"mp-input",value:a.kind,onChange:$=>mn(na.map((q,b)=>b===g?Object.assign({},q,{kind:$.target.value}):q))},[["career","事业变动"],["wealth","财运"],["love","感情"],["move","搬迁/出行"],["health","健康"],["other","其他"]].map(([$,q])=>l("option",{key:$,value:$},q))))),l("button",{className:"mp-btn ghost",style:Li,onClick:eo},"计算候选时辰"),ia?ia.error?l("div",{className:"mp-rect-err"},ia.error):l("div",{className:"mp-rect-out"},l("div",{className:"mp-verify-fit"},ia.note),ia.candidates.slice(0,6).map(a=>l("div",{key:a.hour,className:"mp-rect-cand"+(a===ia.best?" best":"")},`${a.label} · 时柱 ${a.hourGanzhi} · 日柱 ${a.dayGanzhi} · 命中 ${a.hits}/${a.total}`))):null):null,!d&&!$e?l("div",{key:"ph",className:"mp-dim",style:{marginTop:24,fontSize:12}},"选择体系后点「排盘」。所有计算在本机完成，不上传任何数据。"):null,l("div",{key:"fb",className:"mp-fb"},l("div",{className:"mp-fb-h"},l("span",{className:"mp-fb-t"},"用得不对、读不懂、或算得跟别家不一样？"),l("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"4px 10px"},onClick:Ti,title:"生成一份含输入、版本、环境与结果摘要的报告，粘贴到 issue / 邮件 / 群聊即可"},A||"复制反馈报告"),l("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"4px 10px",marginLeft:6},onClick:()=>Xs(),title:"在浏览器打开 GitHub issue（报告已复制到剪贴板，粘进去即可）"},"开 issue")),l("div",{className:"mp-fb-b"},"有疑问？",l("a",{href:"mailto:1129440028@qq.com?subject="+encodeURIComponent("[反馈] 烛微命盘"),style:{color:"inherit"},title:"点开直接写邮件，不用复制任何东西"},"1129440028@qq.com"),"　·　",l("a",{href:"https://pd.qq.com/s/Nb18ikqqfl",target:"_blank",rel:"noopener noreferrer",style:{color:"inherit"},title:"腾讯频道「烛微命盘」：排盘求助、命例交流、功能与bug、术语与依据"},"交流频道"),D?l("span",{className:"mp-fb-note"},"　"+D):null)),ao?l("div",{key:"cases",className:"mp-cases-layer",role:"dialog","aria-modal":"true","aria-label":"卦例库",onClick:a=>{a.target===a.currentTarget&&Fn()}},l("div",{className:"mp-cases-box"},l("div",{className:"mp-cases-h"},l("b",null,`卦例库 · ${In.length}/${ht.length}`),l("button",{className:"mp-cases-x",onClick:Fn,"aria-label":"关闭"},"✕")),l("div",{className:"mp-cases-tabs"},[["all","全部"]].concat(H.CASE_STATUS.map(a=>[a,H.caseStatusLabel(a)])).map(a=>l("button",{key:a[0],className:"mp-chip"+(Rn===a[0]?" on":""),onClick:()=>_i(a[0])},`${a[1]} ${io(a[0])}`))),l("div",{className:"mp-cases-list"},In.length?In.map(a=>oo(a)):l("div",{className:"mp-empty"},"这一栏还空着。看结果时点「存入卦例库」，想要的盘才会记进来；过些天回来标应验。")),l("div",{className:"mp-cases-f"},l("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"4px 10px"},onClick:()=>Oi(!1)},"导出 JSONL"),l("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"4px 10px",marginLeft:6},onClick:()=>Oi(!0),title:"去掉出生年份（只留月日）、时刻整点化、去掉出生地——发给群里也不露个人信息"},"导出脱敏版"),l("span",{className:"mp-cases-tip"},"只存参数与一句摘要，不存盘面；点条目回填重排。")))):null];return l("div",{className:"mp-wrap"},fo)}function js(s){try{if(typeof styles<"u"&&styles&&typeof styles.insert=="function")return styles.insert(s)}catch(o){console.error("[metaphysics] styles.insert 不可用，改用 DOM 注入",o)}try{const o=document.createElement("style");return o.setAttribute("data-plugin","@local/metaphysics"),o.textContent=s,document.head.appendChild(o),()=>o.remove()}catch(o){return console.error("[metaphysics] DOM 注入样式也失败",o),()=>{}}}let yi=!1;function Ms(){try{const s=document.documentElement;if(!s||!document.body)return;const o=document.createElement("span");o.setAttribute("aria-hidden","true"),o.style.cssText="position:absolute;left:-9999px;top:0;width:0;height:0;pointer-events:none;background:var(--dsw-alias-brand-primary)",document.body.appendChild(o);const k=getComputedStyle(o).backgroundColor;o.remove();const W=ct&&typeof ct.pickOnColor=="function"?ct.pickOnColor(k):"";W&&s.style&&s.style.getPropertyValue("--mp-on-brand")!==W&&s.style.setProperty("--mp-on-brand",W)}catch{}}function Ns(){try{const s=document.documentElement,o=document.body,k=[s&&s.className,s&&s.getAttribute("data-theme"),s&&s.getAttribute("data-color-mode"),o&&o.className,o&&o.getAttribute("data-theme"),o&&o.getAttribute("data-color-mode")].filter(Boolean).join(" ");if(/(^|[\s_-])(dark|night|dim)([\s_-]|$)/i.test(k))return"dark";if(/(^|[\s_-])(light|day)([\s_-]|$)/i.test(k))return"light";const W=ie=>{if(!ie)return"";try{return getComputedStyle(ie).backgroundColor||""}catch{return""}};for(const ie of[o,s]){const K=W(ie),se=/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/.exec(K);if(!se||se[4]!==void 0&&parseFloat(se[4])<=.4)continue;const Q=[se[1],se[2],se[3]].map(Ae=>(Ae=parseInt(Ae,10)/255,Ae<=.03928?Ae/12.92:Math.pow((Ae+.055)/1.055,2.4)));return .2126*Q[0]+.7152*Q[1]+.0722*Q[2]<.45?"dark":"light"}}catch{}try{return window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}catch{return"light"}}function As(){try{const s=document.documentElement;if(!s)return;const o=Ns();s.getAttribute("data-mp-theme")!==o&&s.setAttribute("data-mp-theme",o)}catch{}}function Ts(){if(yi)return;yi=!0;const s=()=>{As(),Ms()};s();try{const o=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)");o&&typeof o.addEventListener=="function"&&o.addEventListener("change",s)}catch{}try{if(typeof MutationObserver=="function"){const o=k=>{k&&new MutationObserver(s).observe(k,{attributes:!0,attributeFilter:["class","data-theme","data-color-mode","style"]})};o(document.documentElement),o(document.body)}}catch{}}function wi(s,o){const k=K=>{try{return!!(K&&typeof K=="object"&&"conversationSeats"in K)}catch{return!1}},W=K=>{try{return K()}catch{return}},ie=[o,W(()=>s.config),W(()=>s.options.config),W(()=>s.plugin.config),W(()=>s.scope.config)].find(k);if(ie)return le.seatLocked=!0,ie;try{const K=localStorage.getItem("metaphysics.conversationSeats");if(K)return{conversationSeats:K}}catch{}return null}function $i(s){if(!s||typeof s!="object")return!0;const o=s.conversationSeats;if(o==null)return!0;if(o===!1||o===0)return!1;const k=String(o).trim().toLowerCase();return!(k==="false"||k==="0"||k==="off"||k==="no"||k==="none"||k==="hidden")}function ki(s){const o=s&&typeof s=="object"?s.conversationSeats:void 0;if(o==null)return!0;const k=String(o).trim().toLowerCase();return!(k==="quiet"||k==="silent"||k==="nobutton"||k==="no-button"||k==="buttonless")}function Ls(s,o){try{const M=js(ns+(H&&H.CSS?H.CSS:""));typeof s.effect=="function"&&typeof M=="function"&&s.effect(()=>M)}catch(M){console.error("[metaphysics] 样式注入失败",M)}try{Ts()}catch(M){console.error("[metaphysics] 字色同步失败",M)}let k=null;try{k=s&&s.slots||(s&&typeof s.get=="function"?s.get("slots"):null)}catch(M){console.error("[metaphysics] 取 slots 服务失败",M)}if(!k||typeof k.register!="function"){console.error("[metaphysics] slots 服务不可用，面板未注册");return}try{le.injectType=typeof k.inject;const M=typeof k.spec=="function"?k.spec("conversation.input.right"):null;le.spec=M?M.kind+"/"+M.scope:"未声明"}catch(M){le.spec="取声明失败",bi(M)}const W=M=>{if(typeof M=="function")return M;if(M&&typeof M=="object"){for(const G of["dispose","off","cancel","unregister"])if(typeof M[G]=="function")return()=>{try{M[G]()}catch{}}}return()=>{}},ie=(M,G)=>{try{const ee=k.register(M,G);return le.regs+=1,le.seatOk[M.name]=!0,W(ee)}catch(ee){return bi(ee),()=>{}}},K=(M,G)=>{const ee=()=>{const ke=G();return le.contribution=(le.contribution?le.contribution+",":"")+(M+(typeof ke=="function"?" 已挂上":" 未挂上")),ke};try{typeof k.inject=="function"?k.inject(M,ee):ee()}catch(ke){console.error("[metaphysics] 等待槽位失败："+M,ke);try{ee()}catch(qe){console.error("[metaphysics] 直接注册也失败："+M,qe)}}};K("sidebar.panellist",()=>ie({name:"sidebar.panellist",id:"metaphysics",order:20,label:()=>"烛微命盘 v"+(window.__MP_VER||"")},ls)),K("main",()=>ie({name:"main",key:"metaphysics"},M=>l(ps,null,l(qs,M))));const se=(M,G)=>{const ee=()=>{try{const qe=k.inject(M,G);return le.contribution=(le.contribution?le.contribution+",":"")+(M.replace("conversation.","")+(typeof qe=="function"?" 已挂上":" 未挂上")),qe}catch(qe){console.error("[metaphysics] 槽位注册失败："+M,qe);try{return G()}catch(Ke){console.error("[metaphysics] 直接注册也失败："+M,Ke);return}}};let ke;try{typeof s.effect=="function"?ke=s.effect(ee,"metaphysics: "+M):ke=ee()}catch(qe){console.error("[metaphysics] effect 包裹失败："+M,qe),ke=ee()}typeof ke=="function"&&le.seatDisposers.push(ke)},Q=wi(s,o),Me=$i(Q);le.conversationSeats=Me,le.chipOn=ki(Q);const Ae=()=>le.chipOn===!1?$s:ws;if(!Me)return;se("conversation.input.right",()=>ie({name:"conversation.input.right",id:"metaphysics-ask",order:40},Ae())),se("conversation.composer.dock",()=>ie({name:"conversation.composer.dock",id:"metaphysics-dock",order:60},xi));let Xe=!1;const Re=()=>{le.ref||Xe||(Xe=!0,le.seatOk["conversation.input.right"]||ie({name:"conversation.input.right",id:"metaphysics-ask",order:40},Ae()),le.seatOk["conversation.composer.dock"]||ie({name:"conversation.composer.dock",id:"metaphysics-dock",order:60},xi))};let Be=20;const ve=()=>!!(le.seatOk["conversation.input.right"]&&le.seatOk["conversation.composer.dock"]),Y=()=>{le.ref||Be<=0||ve()||(Be-=1,Re(),!ve()&&setTimeout(Y,700))};try{setTimeout(Y,700)}catch{}try{document.addEventListener("pointerdown",()=>{Xe=!1,Re()},{once:!0,capture:!0})}catch{}}return{inject:["slots"],apply(s,o){try{Ls(s,o)}catch(k){console.error("[metaphysics] apply 异常",k)}}}}});
