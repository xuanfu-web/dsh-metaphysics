window.__ModuleLoader__.load({id:"dsh-metaphysics",version:"0.91.1",factory(oa){const Pt=(function(){try{return oa("react")}catch{return globalThis.React}})();if(!Pt)return{inject:[],apply(){}};const l=Pt.createElement,ai={bazi:"client.chart.js",ziwei:"client.chart.js",hepan:"client.chart.js",trend:"client.chart.js",name:"client.name.js",fengshui:"client.fengshui.js",liuyao:"client.liuyao.js",meihua:"client.liuyao.js",qimen:"client.qimen.js",daliuren:"client.daliuren.js",tarot:"client.tarot.js",almanac:"client.almanac.js",convert:"client.convert.js",zeri:"client.zeri.js",chenggu:"client.chenggu.js",xiaoliuren:"client.xiaoliuren.js",qian:"client.qian.js",guanyin:"client.guanyin.js",star:"client.star.js",astro:"client.astro.js",mbti:"client.mbti.js",constitution:"client.constitution.js",wuyunliuqi:"client.wuyunliuqi.js",taiyi:"client.taiyi.js"},ti={"client.chart.js":["core","interpret"],"client.report.js":["core"],"client.prose.js":["core"],"client.overview.js":["core","interpret"],"client.name.js":["core"],"client.fengshui.js":["core"],"client.liuyao.js":["core","interpret"],"client.qimen.js":["core","interpret"],"client.daliuren.js":["core","interpret"],"client.tarot.js":["core","interpret"],"client.almanac.js":["core"],"client.convert.js":["core"],"client.zeri.js":["core"],"client.chenggu.js":["core"],"client.xiaoliuren.js":["core"],"client.qian.js":["core"],"client.guanyin.js":["core"],"client.star.js":["core"],"client.astro.js":["core"],"client.mbti.js":["core"],"client.constitution.js":["core"],"client.wuyunliuqi.js":["core"],"client.taiyi.js":["core"]},Qi={core:"client.shared.js",interpret:"client.shared-interpret.js"},ni=[{key:"general",label:"综合",dim:null,focus:""},{key:"wealth",label:"财运",dim:"work",focus:"钱财进出的落点主要看「工作与职业选择」与「事业发展」这两条。"},{key:"career",label:"事业",dim:"career",focus:"事业发展这条与你的问题最直接。"},{key:"love",label:"感情",dim:"love",focus:"感情这条与你的问题最直接。"},{key:"health",label:"健康",dim:"health",focus:"健康这条与你的问题最直接；下面只作提醒，不作任何诊断。"},{key:"study",label:"学业",dim:"career",focus:"学业与考试更贴近「事业发展」这条，讲的是长期积累与阶段进展。"},{key:"travel",label:"出行",dim:"overall",focus:"出行与迁动更贴近「整体运势」这条，看的是当下这一段的大环境。"}];window.__MP_VER="0.91.1",window.__MPGroups=[{title:"问一件事",hint:"心里有一件具体的事，起一卦再决定",items:[{k:"liuyao",label:"六爻",tip:"问一件具体事，最接地气"},{k:"tarot",label:"塔罗",tip:"抽牌看选择"},{k:"meihua",label:"梅花",tip:"见闻起卦"},{k:"xiaoliuren",label:"小六壬",tip:"掐指一算"},{k:"qian",label:"福签",tip:"今天抽一支"},{k:"guanyin",label:"灵签",tip:"一事一签，可重摇"}]},{title:"看一个人",hint:"看自己或身边人的性情与格局",items:[{k:"bazi",label:"八字",tip:"看这人一辈子的大盘"},{k:"ziwei",label:"紫微",tip:"分宫细看哪方面顺哪方面堵"},{k:"hepan",label:"合盘",tip:"两人合不合"},{k:"mbti",label:"人格",tip:"16 型问卷"},{k:"constitution",label:"体质",tip:"九种体质"},{k:"trend",label:"人生K",tip:"一生走势",wide:!0}]},{title:"查日子",hint:"挑时间、换农历，看一年的气与方位",items:[{k:"almanac",label:"黄历",tip:"今日宜忌"},{k:"zeri",label:"择日",tip:"挑好日子"},{k:"convert",label:"农历",tip:"公历农历"},{k:"wuyunliuqi",label:"运气",tip:"一年大势"},{k:"fengshui",label:"风水",tip:"房屋朝向"},{k:"name",label:"起名",tip:"八字选字"}]},{title:"古籍考据",hint:"古法三式与整年气运：偏研究向，日常咨询少用",items:[{k:"qimen",label:"奇门",tip:"看方位时机"},{k:"daliuren",label:"六壬",tip:"占事断来意"},{k:"taiyi",label:"太乙",tip:"积年推局"}]}],window.__MP_UNRELEASED=0;const G={};G.DIRECTIONS=ni,G.compute=()=>{throw new Error("命理引擎尚未加载")};const ii=Object.create(null),Tn=Object.create(null);function es(o){return ai[o]||ai.bazi||"client.chart.js"}const si=()=>typeof performance<"u"&&performance.now?performance.now():Date.now(),oi={},Vt=Object.create(null);function ri(o){if(oi[o])return Promise.resolve();if(!Vt[o]){const r=Qi[o];Vt[o]=oa.async(`./${r}`).then(()=>{const q=globalThis.__MP_SHARED_READY__;if(!q||q[o]!==!0)throw new Error(`命理引擎共享分块 ${r} 未注册`);oi[o]=!0}).catch(q=>{throw Vt[o]=null,q})}return Vt[o]}async function as(o){const r=ti&&ti[o]||["core"];await ri("core"),r.includes("interpret")&&await ri("interpret")}async function ts(o){const r=es(o);let q=ii[r];const te=!!q,re=si();if(!q){if(!oa||typeof oa.async!="function")throw new Error("当前宿主不支持客户端分块加载（require.async 缺失），请升级 DeepSeek Harness");await as(r);let Q=Tn[r];Q||(Q=oa.async(`./${r}`).then(se=>{const ne=se&&(se.Engine||se.default);if(!ne||typeof ne.compute!="function")throw new Error(`命理引擎分块 ${r} 未返回 Engine`);return ii[r]=ne,ne}),Tn[r]=Q,Q.catch(()=>{}).then(()=>{delete Tn[r]})),q=await Q}for(const Q of Object.keys(q))q[Q]!==void 0&&(G[Q]=q[Q]);return Array.isArray(G.DIRECTIONS)||(G.DIRECTIONS=ni),window.Engine=G,window.__MP_ENGINE_READY__=!0,window.__MP_LAST_LOAD={tab:o,chunk:r,cached:te,ms:Math.round((si()-re)*10)/10},G}window.__mpEnsureEngine=ts,window.Engine=G,(function(){const o={liuyao:!0,meihua:!0,daliuren:!0,tarot:!0},r=ee=>!!o[ee],q={general:"other",wealth:"business",career:"career",love:"love",health:"other",study:"career",travel:"action"},te=ee=>q[ee]||"other",re="#ffffff",Q="#1c1a15";function se(ee){const T=String(ee??"").match(/rgba?\(([^)]+)\)/i);if(!T)return null;const J=T[1].split(/[,\s/]+/).filter(Boolean).map(Number);return J.length<3||J.slice(0,3).some(ie=>!Number.isFinite(ie))||J.length>3&&Number.isFinite(J[3])&&J[3]<.95?null:[J[0],J[1],J[2]]}function ne(ee){const T=String(ee||"").replace("#",""),J=T.length===3?T.split("").map(ie=>ie+ie).join(""):T;return/^[0-9a-f]{6}$/i.test(J)?[0,2,4].map(ie=>parseInt(J.slice(ie,ie+2),16)):null}function Me(ee){const T=J=>{const ie=J/255;return ie<=.03928?ie/12.92:Math.pow((ie+.055)/1.055,2.4)};return .2126*T(ee[0])+.7152*T(ee[1])+.0722*T(ee[2])}function Te(ee,T){const J=Me(ee),ie=Me(T),ke=Math.max(J,ie),je=Math.min(J,ie);return(ke+.05)/(je+.05)}function Ve(ee){const T=typeof ee=="string"?se(ee):ee;return T?Te(T,ne(re))>=Te(T,ne(Q))?re:Q:""}function Re(ee){const T=String(ee??"").trim();if(!T)return{lines:null,warning:""};const J=T.split(/[^0-9]+/).filter(Boolean).map(Number),ie=J.filter(ke=>![6,7,8,9].includes(ke));return J.length===6&&ie.length===0?{lines:J,warning:""}:{lines:null,warning:J.length!==6?`爻值需要正好 6 个数字（当前 ${J.length} 个），本次按随机摇卦。`:`爻值只能是 6/7/8/9（收到 ${ie.join("/")}），本次按随机摇卦。`}}function Be(ee){const T=String(ee??"").trim();if(!T)return null;const J=Number(T);return Number.isFinite(J)?J:null}function xe(ee){const T=ee instanceof Date?ee:new Date,J=ie=>String(ie).padStart(2,"0");return`${T.getFullYear()}-${J(T.getMonth()+1)}-${J(T.getDate())}`}window.__MPCore={NEED_ASK:o,needAsk:r,parseLines:Re,toNumber:Be,parseRGB:se,hexToRGB:ne,luminance:Me,contrastRatio:Te,pickOnColor:Ve,ON_DARK:re,ON_LIGHT:Q,kindOfDirection:te,todayStamp:xe}})(),(function(){const o=`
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
.mp-al-adv .mp-al-adv-txt{font-size:11px;line-height:1.75;color:var(--ink2);display:block}
.mp-al-adv .mp-al-adv-txt::first-letter{color:var(--quan)}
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
`,r=window.__PP=window.__PP||{};r.CSS=o,r.sameEntry=function(n,i){return!n||!i?!1:n.kind===i.kind&&n.date===i.date&&n.time===i.time&&n.gender===i.gender&&!!n.hourUnknown==!!i.hourUnknown&&n.trueSolar!==!1==(i.trueSolar!==!1)&&n.lateZi!==!1==(i.lateZi!==!1)&&n.address===i.address&&n.lines===i.lines&&n.question===i.question&&n.mhMode===i.mhMode&&n.upper===i.upper&&n.lower===i.lower&&n.direction===i.direction&&n.spread===i.spread&&n.changing===i.changing&&(n.kind!=="qimen"||n.qimenRule===i.qimenRule&&n.qLateZi===i.qLateZi)&&(n.kind!=="zeri"||n.task===i.task&&n.days===i.days&&n.shengXiao===i.shengXiao&&n.zCand===i.zCand)&&(n.kind!=="xiaoliuren"||n.xlrMode===i.xlrMode&&n.num1===i.num1&&n.num2===i.num2&&n.num3===i.num3)&&(n.kind!=="trend"||n.toAge===i.toAge)&&(n.kind!=="fengshui"||n.fsMode===i.fsMode&&n.fsPeriod===i.fsPeriod&&n.sitting===i.sitting&&n.facing===i.facing)&&(n.kind!=="name"||n.nnMode===i.nnMode&&n.surname===i.surname&&n.givenName===i.givenName&&n.limitN===i.limitN)&&(n.kind!=="convert"||n.convMode===i.convMode&&n.lunarDate===i.lunarDate&&!!n.leapMonth==!!i.leapMonth)&&(n.kind!=="hepan"||n.hpChart===i.hpChart&&n.partnerDate===i.partnerDate&&n.partnerTime===i.partnerTime&&n.partnerGender===i.partnerGender&&n.partnerAddress===i.partnerAddress&&!!n.thirdOn==!!i.thirdOn&&n.p2Date===i.p2Date&&n.p2Time===i.p2Time&&n.p2Gender===i.p2Gender&&n.p2Address===i.p2Address)};const q="data:image/webp;base64,UklGRloFAABXRUJQVlA4TE0FAAAvj8AjAA8w//M///MfeLDs/p/bRlKpKQx7wi5Hm3O55RfY3smJNUEYHucdoq+b3YFwqTECxI287k3PsMe8bItozoFovsAakilA3ihRmKC/4FL9AFaRPekBIvoPwXHbSFIZEOCemT086fYf8MUpmUDIY8jVeg0FRwMe09zva3GaZZIkqwCXkSWZ1jibAx1WCdHXcpllUB4bAozPsd3KpVxhDZcYZCITLBbiVKYIlKMdLSvcwbnNpTvwtCC8Z6KsZeouuOIKLlpqDkE8TFyhceiHaaAwd3zi/tDjLapOSN4PmOdrvOWH9wIlK3aj8jjjumW2xMj4ga9FiWAwSOWNhh9oMcdr3cFI3miPo/ZouWwxH9PC9988GSiE5mNmDhD+i1fCrpJk5sDDxPBfrUOqysxKnbuQUmqsNPR8LMjMXHwgyqOTVCqYmYsKd/hcJE5o3IGnZIKEl6J8zeLA0WB8Lrdye6xX0HCJNc6AOKlLKfsMOIy47/t+GIYhcZZYZ6mFfZZkgtZyNABA/Ox4eQGsCwCw8H6/nALZuM1Bq0/WXO6e+Jn42RaA/l+eT9QOm03nmt8vARl2R8OYKlSbTsfvzy1Dy27zxBPizSUgdZ7nMe3+8SdcPiOBoyXW+n9n+xl4D5trvoaTIAhHEcXwejjvNA2H5GHSwwdPCI237uENlecU4xNVD5z7fnkYpgjotwTgccvcqbnEyAohfHMq7iFQdXyi4uAb3ve1CFWQFjEieOBzfuArYzQe46oV4ke+licqyE18wjlsek9gAQBSFRFFO7BNp6MbxoxYZeJaizoIf7nEJbYAAD3D/mzPwQFReoxVWaFAIA9c11zG5plLklB5djiMJVlAIDQnaqClrj+BhRU54sLS6WhLMMI4tqf11dq3fmjEcdsJfvbHLZcFxxPiA+fFG7Uin8Q7cK47fvkeMAXGURxXNdSmtmEcE/4h8ITcOt971mpmkx34HwUAo1Bqtp/twXu8IQhpTHHVMOXfamo0U/G9utGFaf4BPAE4Wt0F1GyGHTjQ0bX9XUiKY1DTfRjjGFWz+TJPAFWYBgCMH7RMmPd63NfOQ48lmaTIutwzjzDru5M3huby5KtPCAELVF5g98m+8R56diPD94liqumOr83JkeHwBnmViSeENqdLqlzRhPCXf6BZa2B2BvR4b9GQjaM4Ahhn5w3j8TBmVnzQjMLEJ723IHx/iSx7Q/0WsaEh/BdPa+6NCF5LlLWAIsSf7PUNvy76i7eW8l6WFopAXsUZPygPT2UajMY3CJUd5WFZSwsi0Ce7Q3sfAOLduvKsQBwBj/fOAdG/8vIgHY8RXzWxaWPFX/5yCcjjo3dXq2KN2RkmuC4gSnmyRKDyXBE89LgWpfAbTzAbmkbGBH8SEB+YplD3871qPHW38kjLVaGgJo0ncymuKJm6JMlrPL0NkQZGS/Oulv+zmgduAQXsrU3RLzGdZnJw4wahsrbJga1rkLVxnvgAFxcXuK8UYWdvf7ndAqsVsMe+ubkWkIMBgVA1t9u01iVZa27Ai1quoLCztyS2wFqj+CfO9vYm1QupAyVHEUXE/aFFKFfJ4ZCYvZEbgfx9inYP2NoAgMZm7y8vsmCg4hjU2P4Hp9Ms6Fp3ejPKrA5qBH/AZVgfW2AB+Xoa5Ihgz+Hc6KbuUEaoeJi4tkEzFFw8oKyZLxZYyEGY5oijnaxwl88XmMpu2B0iZpVMZCJKYxAORnWQtf2xBbDSusDsbG/OAJ7w9dG7r6eFytUfAJcRrvnaebmbujcYXQU8pnHo69deHaQBRRTZ5+1Y4ni1XK1Vvj/DF6YAAA==",te="data:image/webp;base64,UklGRhIDAABXRUJQVlA4TAYDAAAvfAKfAA8w//M///MfeJDc2LbcRlfwtFQIDIWhkaEpFIXgZQ+EHsB/731fhne3h4j+Q5IkN25U+EBjlo4GiFnO9d1q+V8/V5jaByt+FIu44lH1gZMXUUR11FC0wtUjzLAMVXu5ndJxrxfgU5q6C9TUYvhRIjzLGI8aap2VLQBR3BTXkFdLb3/xBrc22pimTG0j2gQdiEAXeoBjO7nAhJ5ruikqizU5UwMA6OeoBPPEXpQNS9zrC0SYCjITZX2NS5ciZkMyFG0k3VeUUY8yow6MCFcvpOTWvJOovGRzlK4+qsi9WFEtsgcZQxDu1BSbnAk9cWYmzcBLB1sZ+MLCxSGXc6KMRBu2sifSjBxZASb0NEvSNFOnWj2tdCLs3GOPLjX0UJkOo4w+gMio415D4NR2CQi7612ER5dnco5dcHBTn7oUEZOTdl8mLq4qykysPsCGNVV6R2F8rZaT0XuUYY8aJaeVXoQrVTvaNesS+UDkmSJfu/toswAdExPRChitFWVUrQjUNONNblFE3q67E7mrSjNF0iXAcNmjCgk9RHeeLVorwUznHLsX9UNQ94Li5HnHSzMXsbKjMbmaoKoGVZxzqI4ty6gmBru7rta9qG473NwjvY8OVUQlGeNezc9lka9NvZN8dKtQuaNIM2XePF52x+Q7iY1DlyYBhRl9KlWPUibuqibeTc1eNMU0As96gf72V9Nh8xpiN6ZuKRJorrrgsJnFmNwKLpLOqDwZj/KMCnSnVJYLLLj51UfzbppmqOamG7PteNn98+oGcFNmSRpl7AzzMpNmRlNyLaH21zZVVYFGd5xicj8owJxqbZrRIahZl+SXr/O1Ti20buJ4NXFxFWP6cr5WJNA1RSZnVqET7y5Z5gpTpHbtRPwoD+1BdCLKNQ8WIjmHpbuFp1O7utDDvmZMLr9M3lEwMHfXU9I/MOuFGQdP+Bq/qGpT8eZhRh0vXecekkdIr0emqSqV3ryO2pwz8Xsc7NFlnoG9rubphgVS/SgpZ2Wb5Bz1tfDy/f6P0P/5swA=",re="2027-01-06",Q=e=>String(e).padStart(2,"0");function se(e){const n=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(e||""));if(!n)return!1;const i=Number(n[1]),p=Number(n[2]),s=Number(n[3]);if(p<1||p>12||s<1)return!1;const c=[31,i%4===0&&i%100!==0||i%400===0?29:28,31,30,31,30,31,31,30,31,30,31];return s<=c[p-1]}function ne(e){const n=/^(\d{4})\s*[年./-]\s*(\d{1,2})\s*[月./-]\s*(\d{1,2})\s*日?$/.exec(String(e||"").trim());if(!n)return"";const i=`${n[1]}-${Q(n[2])}-${Q(n[3])}`;return se(i)?i:""}function Me(e){const n=String(e||"").trim();if(/^\d{0,4}(-\d{0,2}){0,2}$/.test(n))return n;if(/[年月日/.]/.test(n)){const p=ne(n);if(p)return p}const i=n.replace(/\D/g,"").slice(0,8);return i.length<=4?i:i.length<=6?`${i.slice(0,4)}-${i.slice(4)}`:`${i.slice(0,4)}-${i.slice(4,6)}-${i.slice(6)}`}function Te(e){try{return JSON.parse(window.localStorage.getItem(e)||"null")}catch{return null}}function Ve(e,n){try{window.localStorage.setItem(e,JSON.stringify(n))}catch{}}function Re(e){let n=2166136261;for(let i=0;i<e.length;i+=1)n^=e.charCodeAt(i),n=Math.imul(n,16777619)>>>0;return(n>>>0).toString(36)}function Be(e){const n=new Date(e);if(Number.isNaN(n.getTime()))return"";const i=s=>new Date(s.getFullYear(),s.getMonth(),s.getDate()).getTime(),p=Math.round((i(new Date)-i(n))/864e5);return p<=0?"今天":p===1?"昨天":`${Q(n.getMonth()+1)}-${Q(n.getDate())}`}function xe(){const e=new Date;return{date:`${e.getFullYear()}-${Q(e.getMonth()+1)}-${Q(e.getDate())}`,time:`${Q(e.getHours())}:${Q(e.getMinutes())}`}}r.isoDateOk=se,r.normalizeDateText=ne,r.maskDateText=Me,r.storeGet=Te,r.storeSet=Ve,r.hash36=Re,r.dayLabel=Be,r.nowParts=xe;const ee=".mp-askfree,.mp-askbox,.mp-askblock,.mp-askonly,.mp-seat";r.ASK_FREE=ee,r.lockParams=function(e,n){if(!e||!e.querySelectorAll)return 0;let i=0;return e.querySelectorAll("input, select, textarea").forEach(p=>{if(p.closest(ee)){p.disabled=!1,p.readOnly=!1;return}p.tagName==="SELECT"||p.type==="checkbox"||p.type==="radio"||p.type==="button"?p.disabled=!!n:p.readOnly=!!n,i++}),i};const T={主星:"main",吉星:"good",煞星:"bad",辅星:"aux",杂曜:"minor"},J={禄:"lu",权:"quan",科:"ke",忌:"ji"},ie=new Set(["三台","八座","恩光","天贵"]),ke={庙:"good",旺:"good",得:"mid",利:"mid",平:"mid",不:"bad",陷:"bad"},je={巳:[1,1],午:[1,2],未:[1,3],申:[1,4],辰:[2,1],酉:[2,4],卯:[3,1],戌:[3,4],寅:[4,1],丑:[4,2],子:[4,3],亥:[4,4]},Ye={乾:[1,1,1],兑:[1,1,0],离:[1,0,1],震:[1,0,0],巽:[0,1,1],坎:[0,1,0],艮:[0,0,1],坤:[0,0,0]},Ua=["初爻","二爻","三爻","四爻","五爻","上爻"],a=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"),Aa=(e,n,i)=>{const x=Math.round(43),w=e?`<rect x="0" y="${2.5}" width="104" height="7" rx="${1.6}" fill="currentColor"/>`:`<rect x="0" y="${2.5}" width="${x}" height="7" rx="${1.6}" fill="currentColor"/><rect x="${x+18}" y="${2.5}" width="${104-x-18}" height="7" rx="${1.6}" fill="currentColor"/>`;return`<svg class="mp-hex${n?" hex-on":""}${i?" "+i:""}" viewBox="0 0 104 12" preserveAspectRatio="none" aria-hidden="true" focusable="false">${w}</svg>`},Dt={木:"M6 1.6V10.8M6 5.2 2.6 2.2M6 7.4 9.4 4.4",火:"M6 1.4C7.6 3.6 9.2 5.4 9.2 7.6A3.2 3.2 0 0 1 2.8 7.6C2.8 5.4 4.4 3.6 6 1.4Z",土:"M1.6 9.6h8.8M6 2.4v7.2M3.4 5.6h5.2",金:"M6 1.2 10.6 6 6 10.8 1.4 6Z",水:"M1.4 7.2C2.9 4.2 4.5 10.2 6 7.2 7.5 4.2 9.1 10.2 10.6 7.2"},ha=e=>{const n=Dt[e];return n?`<svg class="mp-wxi" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="${n}" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`:""},Ft=e=>`<svg class="mp-trig" viewBox="0 0 14 10" aria-hidden="true" focusable="false">${(Ye[e]||[0,0,0]).slice().reverse().map((p,s)=>{const d=s*4;return p?`<rect x="0" y="${d}" width="14" height="2" rx="0.6" fill="currentColor"/>`:`<rect x="0" y="${d}" width="5.6" height="2" rx="0.6" fill="currentColor"/><rect x="8.4" y="${d}" width="5.6" height="2" rx="0.6" fill="currentColor"/>`}).join("")}</svg>`;r._hexBar=Aa,r._wxIcon=ha,r._triGlyph=Ft;function vt(e,n,i){return!e||!e.length?"":e.map(p=>{const s=T[p.type]||"aux",d=p.mutagen?`<i class="pp-m ${J[p.mutagen]}">${p.mutagen}</i>`:"",c=n&&n[p.name],m=c?`<i class="pp-m view ${J[c]}">${c}</i>`:"",g=p.brightness?`<em class="pp-b ${ke[p.brightness]||"mid"}">${p.brightness}</em>`:"",x=p.inTemple?'<em class="pp-b good">庙</em>':"",w=i&&i[p.name]?yt(i[p.name],p.name):"",f=ie.has(p.name)?" st-sbg":"";return`<span class="pp-st ${s}${f}">${w}${p.name}${g}${x}${d}${m}</span>`}).join("")}function pn(e){const n=[];for(let i=0;i<6;i++)n.push(e+i*12);return n.join(",")}const ka=["命宫","兄弟","夫妻","子女","财帛","疾厄","迁移","交友","官禄","田宅","福德","父母"],ta=["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"],Fe=e=>(e%12+12)%12,ln=(e,n)=>e!==n&&[Fe(n+4),Fe(n+8),Fe(n+6)].includes(e);function it(e,n,i,p,s,d,c,m){const g=je[e.branch]||[1,1],x=ta.indexOf(e.branch),w=["pp-cell"];x===n?w.push("pp-soul"):ln(x,n)&&w.push("pp-tri"),e.isBody&&w.push("pp-shen"),m&&e.branch===m&&w.push("pp-laiyin"),g[0]===4&&w.push("pp-lastrow"),g[1]===4&&w.push("pp-lastcol");const f=e.shensha||{},y=ka[Fe(n-x)];let k="";if(x===n&&p){const K=N=>(T[N.type]||"")==="main";if(!(e.stars||[]).some(K)){const N=p.find(A=>ta.indexOf(A.branch)===Fe(x+6)),I=N?(N.stars||[]).filter(K):[];I.length&&(k=`<div class="pp-borrow" title="命宫无主星，借对宫（迁移宫）主星">借 ${I.map(A=>A.name).join(" ")}</div>`)}}return`<div class="${w.join(" ")}" data-pi="${x}" data-view="${i}" role="button" tabindex="0" aria-expanded="false" style="grid-row:${g[0]};grid-column:${g[1]}">
      <div class="pp-stars">${vt(e.stars,s,wt(e))}</div>
      ${k}
      <div class="pp-ages">${pn(e.xiaoxian.age)}</div>
      ${dn(e,d)}
      ${st(e,c)}
      <div class="pp-foot">
        <div class="ft-l">
          <span class="ft-dx"><span class="pp-ss-txt">${f.boshi}</span> ${e.daxian.start}-${e.daxian.end}</span>
          <span class="pp-ss-txt">${f.jiangqian}</span>
          <span class="pp-ss-txt">${f.suiqi}</span>
        </div>
        <div class="ft-r">
          <span class="pp-ss-txt">${f.changsheng}</span>
          <span>${e.ganzhi}</span>
          <span class="ft-pn">${y}</span>
        </div>
      </div>
    </div>`}function yt(e,n){return`<span class="pp-zha ${J[e]}" title="自化${a(e)}：${a(n)}·宫干化回本宫"><svg class="z-a" viewBox="0 0 22 9" role="img" aria-label="自化${a(e)}">
        <path class="z-shaft" d="M1 7C6.6 7 11.4 5.6 17.2 3.2"/>
        <path class="z-head" d="M20.2 2 17.8 4.9 16.6 1.9Z"/>
      </svg></span>`}r._zhaMark=yt;function wt(e){const n={};for(const i of e.selfHua||[])!i||!i.star||!J[i.type]||n[i.star]||(n[i.star]=i.type);return n}function dn(e,n){const i=n&&n[e.branch]||[];if(!i.length)return"";const p=i.map(s=>`<i class="${J[s.type]||""}" title="${a(s.star)}化${a(s.type)}">${a(s.type)}<em>→${a(s.palace||"未上盘")}</em></i>`).join("");return`<div class="pp-fx">${a(e.ganzhi)}宫干 ${p}</div>`}function st(e,n){const i=n&&n[e.branch]||null;return i?`<div class="pp-hs">${Object.entries(i).map(([s,d])=>`<i>${a(s)}<em>${a(d)}</em></i>`).join("")}</div>`:""}function Ga(e){try{const n=window.Engine||window.__PP&&window.__PP.Engine;if(!n||!n.buildBazi||!e.input)return"";const i=n.buildBazi({year:e.input.year,month:e.input.month,day:e.input.day,hour:e.input.hour,minute:e.input.minute,gender:e.input.gender,trueSolar:!1});return["year","month","day","hour"].map(p=>i.pillars[p].ganzhi).join(" ")}catch{return""}}function On(e){try{const n=window.Engine||window.__PP&&window.__PP.Engine;return!n||!n.buildBazi||!e.input?null:n.buildBazi({year:e.input.year,month:e.input.month,day:e.input.day,hour:e.input.hour,minute:e.input.minute,gender:e.input.gender,trueSolar:!1}).pillars.day.stem}catch{return null}}r.ziweiHTML=function(e){const n=ta.indexOf(e.soul.branch),i=e.liunian&&e.liunian[0]||null,p=i?i.age:1,s=e.palaces.find(S=>p>=S.daxian.start&&p<=S.daxian.end)||e.palaces[0],d=ta.indexOf(s.branch),c=i?ta.indexOf(i.lifePalace.branch):n,m=S=>{const P={};for(const O of S||[])O&&O.star&&(P[O.star]=O.type);return P},g=(e.daxianList||[]).find(S=>S.branch===s.branch)||null,x={da:m(g&&g.mutagenHits),ln:m(i&&i.mutagenHits)},w={};for(const S of e.daxianList||[])w[S.branch]=S.mutagenHits||[];const f=(()=>{const S=On(e);if(!S)return null;const P=(e.daxianList||[]).find(he=>he.stem===S);if(!P)return null;const O={};for(const he of e.palaces)for(const ue of he.stars||[])ue.name in O||(O[ue.name]=he.branch);return{stem:S,items:(P.mutagenHits||[]).map(he=>({type:he.type,star:he.star,branch:O[he.star]||null,palace:O[he.star]?(e.palaces.find(ue=>ue.branch===O[he.star])||{}).palace:null}))}})();let y=null;if(i){y={};for(const[S,P]of Object.entries(i))/^(流|年解)/.test(S)&&typeof P=="string"&&ta.includes(P)&&(y[P]=y[P]||{},y[P][S]=P)}const k={da:g&&g.yunStars?(()=>{const S={};for(const[P,O]of Object.entries(g.yunStars))(S[O]=S[O]||{})[P]=O;if(g.yunSuiqi)for(const[P,O]of Object.entries(g.yunSuiqi))(S[O]=S[O]||{})[P]=O;if(g.yunJiangqian)for(const[P,O]of Object.entries(g.yunJiangqian))(S[O]=S[O]||{})[P]=O;return S})():null,ln:y};if(e.liunian&&e.liunian.length){const S=e.liunian.find(P=>P.ganzhi===(e._lnSel||e.liunian[0].ganzhi))||e.liunian[0];if(S.lnSuiqi)for(const[P,O]of Object.entries(S.lnSuiqi))(y[O]=y[O]||{})[P]=O;if(S.lnJiangqian)for(const[P,O]of Object.entries(S.lnJiangqian))(y[O]=y[O]||{})[P]=O}const K=(S,P)=>e.palaces.map(O=>it(O,S,P,e.palaces,x[P]||null,w,k[P]||null,e.laiyin&&e.laiyin.branch)).join(""),N=(S,P)=>`<div class="pp-center">
        ${P==="da"?`<div class="ct-t1">大限 ${s.ganzhi}　${s.daxian.start}–${s.daxian.end} 虚岁</div>`:P==="ln"&&i?`<div class="ct-t1">流年 ${i.ganzhi}　虚岁 ${i.age}</div>`:`<div class="ct-t1">${e.daxian.rule.slice(0,2)}　${e.bureau.name}</div>`}
        <div class="ct-t2">公历 ${e.input.year}-${String(e.input.month).padStart(2,"0")}-${String(e.input.day).padStart(2,"0")} ${String(e.input.hour).padStart(2,"0")}:${String(e.input.minute).padStart(2,"0")}</div>
        <div class="ct-t2">农历 ${e.lunar.year}年${e.lunar.isLeap?`闰${e.lunar.monthRaw||e.lunar.month}`:e.lunar.month}月${e.lunar.day}日${e.hourBranch}时${e.lunar.isLeap&&e.lunar.monthRaw&&e.lunar.month!==e.lunar.monthRaw?`（按${e.lunar.month}月起盘）`:""}</div>
        ${Ga(e)?`<div class="ct-t3">${Ga(e)}</div>`:""}
        ${e.nonJieqi?`<div class="ct-t3 ct-t3nj" title="${a(e.nonJieqi.note)}">${e.nonJieqi.year} ${e.nonJieqi.month} ${e.nonJieqi.day} ${e.nonJieqi.hour}<em class="nj-tag">非节气</em></div>`:""}
        <div class="ct-t4">命主 ${e.lifeMaster}${e.lifeMasterNote?`<span class="pp-dim" title="${a(e.lifeMasterNote)}">＊</span>`:""}　身主 ${e.bodyMaster}${e.bodyMasterNote?`<span class="pp-dim" title="${a(e.bodyMasterNote)}">＊</span>`:""}</div>
        <div class="ct-t4">命宫 ${e.soul.branch}　身宫 ${e.body.branch}　五行局 ${e.bureau.name}</div>
        <div class="ct-t4">子年斗君 ${e.doujun?e.doujun.zinian:"—"}　流年斗君 ${i&&i.doujun?i.doujun:"—"}</div>
        <div class="ct-t4">紫微 ${e.ziwei}　天府 ${e.tianfu}　${P==="da"?"大限命宫 "+ta[d]:P==="ln"?"流年命宫 "+ta[c]:"本命命宫 "+e.soul.branch}</div>
        ${P==="da"||P==="ln"?`<div class="ct-t4 pp-viewhua">${P==="da"?"大限":"流年"}四化　${(P==="da"?x.da:x.ln)&&Object.keys(P==="da"?x.da:x.ln).length?Object.entries(P==="da"?x.da:x.ln).map(([he,ue])=>`${he}化${ue}`).join("　"):'<span class="pp-dim">未飞四化</span>'}</div>`:""}
        <div class="pp-legend"><span class="pp-m lu">禄</span><span class="pp-m quan">权</span><span class="pp-m ke">科</span><span class="pp-m ji">忌</span><span>实心=生年四化　空心=大限/流年四化　箭头=自化　红框=命宫　浅底=三方四正</span></div>
      </div>`,I=S=>{const P=S==="da"?`大限 ${s.ganzhi}`:S==="ln"&&i?`流年 ${i.ganzhi}`:"本命",O=(Ga(e)||"").split(" ")[0]||"";return`<div class="pp-cal"><b class="cal-sc"></b><span class="cal-sep">·</span><span>${P}</span>${O?`<span class="cal-sep">·</span><span>${e.input.year} ${O}</span>`:""}</div>`},A=(S,P,O)=>`<div class="pp-body ${S}" data-view="${O}" data-soul="${P}">${I(O)}<div class="pp-grid">${K(P,O)}${N(P,O)}</div><div class="pp-detail"></div></div>`,_=e.changqu,ae=_?`<div class="pp-chips">
      <span class="pp-chip">昌 ${_.wenchang.branch}（${_.wenchang.palace}）</span>
      <span class="pp-chip">曲 ${_.wenqu.branch}（${_.wenqu.palace}）</span>
      <span class="pp-chip">${_.relation}</span>
      <span class="pp-chip">入命三方 ${_.inSoulSanfang?"是":"否"}</span>
      <span class="pp-chip ${_.absorb.label==="杂"?"warn":"ok"}">吸收·${_.absorb.label}</span>
    </div>`:"",Z=(e.patterns||[]).length?`<div class="pp-chips">${e.patterns.map(S=>{const P=S.status==="broken"&&Array.isArray(S.breaks)&&S.breaks.length,O=`${S.evidence||""}${P?`；破格：${S.breaks.join("；")}`:""}`;return`<span class="pp-chip ${P?"broken":S.tone==="good"?"ok":S.tone==="bad"?"warn":""}" title="${a(O)}">${S.name}${P?"（破格）":""}</span>`}).join("")}</div>`:"",E=(e.daxianList||[]).length?`<div class="pp-chips">${e.daxianList.slice(0,8).map(S=>`<span class="pp-chip" title="${a(`${S.ganzhi} 宫干四化：`+S.mutagenHits.map(P=>`${P.star}化${P.type}→${P.palace||"未上盘"}`).join("、"))}">${S.branch} ${S.ages[0]}-${S.ages[1]}</span>`).join("")}</div>`:"",R=i&&i.mutagenHits&&i.mutagenHits.length?`<div class="pp-chips">${i.mutagenHits.map(S=>`<span class="pp-chip ${S.type==="忌"?"warn":S.type==="禄"?"ok":""}">${S.star}化${S.type}→${S.palace||"未上盘"}</span>`).join("")}</div>`:"",W=e.zuoyao,$=W?W.placed&&W.placed.length?`<div class="pp-sec"><div class="pp-sec-h">杂曜全表 · 已排 ${W.placed.length} 颗（${W.starTotal} 颗盘）</div>
        <div class="pp-chips">${W.placed.map(S=>`<span class="pp-chip${S.inTemple?" ok":""}" title="${a(S.meaning||"")}">${a(S.name)} ${a(S.branch)}（${a(S.palace)}）${S.inTemple?"·庙":""}</span>`).join("")}</div>
        <details class="pp-zy"><summary>逐颗安星诀（${W.placed.length} 条 · 出多处近代通行辑本并核，属通行说，不是《全书》原文）</summary><div class="pp-zy-v">${a(W.verses).replace(/\n/g,"<br>")}</div></div></details>
        ${W.skipped&&W.skipped.length?`<div class="pp-zy-s">${W.skipped.map(S=>a(S)).join("")}</div>`:""}</div>`:`<div class="pp-sec"><div class="pp-sec-h">杂曜 · 本盘 ${W.starTotal} 颗（通行简盘）</div>
        <div class="pp-zy-s">开「杂曜全表」追加十二颗：解神·天巫·天月·阴煞（生月）／天官·天福·天厨（生年干）／蜚廉·天德·年解（生年支）／天才（命宫＋生年支）·天寿（身宫＋生年支）。${W.skipped&&W.skipped.length?`不另立：${W.skipped.map(S=>a(S)).join("")}`:""}</div></div>`:"",Ue=e.flyChains?(()=>{const S=["禄","权","科","忌"].map(P=>{const O=e.flyChains[P];if(!O||!O.steps.length)return"";const he=O.path.map(Ae=>String(Ae).replace(/宫$/,"")).join("→"),ue=O.steps.map(Ae=>`${Ae.from}（${Ae.fromStem}）化${P}${Ae.star}→${Ae.to}`).join("；");return`<span class="pp-chip ${P==="忌"?"warn":P==="禄"?"ok":""}" title="${a(ue)}">飞${P} ${a(he)}${O.closed?"↺":""}</span>`}).join("");return S?`<div class="pp-chips">${S}</div>`:""})():"",Ce=e.flyComposite&&Array.isArray(e.flyComposite.labels)&&e.flyComposite.labels.length?`<div class="pp-chips">${e.flyComposite.labels.map(S=>{const P=/忌/.test(S)?"warn":/自化/.test(S)?"":"ok",O=ye=>String(ye).replace(/^.*?会/,"").replace(/^禄忌同宫/,"").replace(/自化$/,""),he=(e.flyComposite.targets||[]).find(ye=>ye.palace===O(S)),ue=he?he.incoming.map(ye=>`${ye.from}化${ye.type}${ye.star}`).join("、"):e.flyComposite.note;return`<span class="pp-chip ${P}" title="${a(ue)}">三方四正 ${a(S)}</span>`}).join("")}</div>`:"",qe=e.flow,Le=qe?(()=>{const S=ue=>(ue.mutagenHits||[]).length?ue.mutagenHits.map(ye=>`<i>${ye.star}化${ye.type}<em>→${ye.palace||"未上盘"}</em></i>`).join(""):'<i class="dim">宫干无四化</i>',P=(ue,ye,Ae,b)=>`<div class="flow-row" data-t="${ue}"><b>${ye}</b><span class="flow-p"><span class="flow-k">${Ae.ganzhi||"—"}　落${Ae.palace||"未上盘"}（${Ae.branch}）</span>${b?`<em class="flow-same">${b}</em>`:""}</span><span class="flow-m">${S(Ae)}</span></div>`,he=qe.day.branch===qe.month.branch?"（日数走满一圈，故同宫）":"";return`<div class="pp-flow">
        <div class="flow-row"><b>基准</b><span class="flow-p">${qe.asOf.solar}</span><span class="flow-m">农历 ${qe.asOf.lunar}　流年 ${qe.asOf.yearGanzhi}（斗君 ${qe.year.doujun}）</span></div>
        ${P("month",`流月 ${qe.month.index} 月`,qe.month)}
        ${P("day",`流日 ${qe.day.index} 日`,qe.day,he)}
        ${P("hour",`流时 ${ta[qe.hour.hourIndex]}时`,qe.hour)}
      </div>`})():"";return r._zw=e,r.briefHTML(e)+`<div class="pp">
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
      ${qe?'<input type="checkbox" id="ppm-t-month" class="pp-r"><input type="checkbox" id="ppm-t-day" class="pp-r"><input type="checkbox" id="ppm-t-hour" class="pp-r">':""}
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
      ${qe?`<div class="pp-modes pp-time">
        <label for="ppm-t-month">＋流月</label><label for="ppm-t-day">＋流日</label><label for="ppm-t-hour">＋流时</label>
        <span class="pp-soon">要落到这个月这几天，再往下一层</span>
      </div>`:""}
      <div class="pp-modes pp-schools">
        <label for="ppm-sc-sihe">四化</label><label for="ppm-sc-feixing">飞星</label><label for="ppm-sc-sanhe">三合</label>
      </div>
      ${A("ben",n,"ben")}
      ${A("da",d,"da")}
      ${A("ln",c,"ln")}
      ${(()=>{if(!f)return"";const S={禄:"rl",权:"rq",科:"rk",忌:"rj"},P=f.items.map(O=>`<i><em class="${S[O.type]||""}">${O.type}</em>${a(O.star)}<em>${a(O.branch||"?")}${O.palace?`·${a(O.palace)}`:""}</em></i>`).join("");return`<div class="pp-rigan"><b>日干${a(f.stem)}四化</b>${P}</div>`})()}      ${(()=>{if(!f)return"";const S={禄:"rl",权:"rq",科:"rk",忌:"rj"},P=f.items.map(O=>`<i><em class="${S[O.type]||""}">${O.type}</em>${a(O.star)}<em>${a(O.branch||"?")}${O.palace?`·${a(O.palace)}`:""}</em></i>`).join("");return`<div class="pp-rigan"><b>日干${a(f.stem)}四化</b>${P}</div>`})()}
      <div class="pp-zhlegend">自化图示　<span class="z-lu">${r._zhaMark("禄","本宫")}禄</span><span class="z-quan">${r._zhaMark("权","本宫")}权</span><span class="z-ke">${r._zhaMark("科","本宫")}科</span><span class="z-ji">${r._zhaMark("忌","本宫")}忌</span></div>
      <div class="pp-flywrap">${Ue}${Ce}</div>
      ${Le}
    </div>${ae}${Z}${E}${R}${$}`};function $t(e){return e.length?e.map(n=>{const i=T[n.type]||"aux",p=n.brightness?`<em class="dt-br ${ke[n.brightness]||"mid"}">${n.brightness}</em>`:"",s=n.inTemple?'<em class="dt-br good">庙</em>':"",d=n.mutagen?`<i class="pp-m ${J[n.mutagen]}">${n.mutagen}</i>`:"";return`<span class="dt-st ${i}">${n.name}${p}${s}${d}</span>`}).join(""):'<span class="dt-empty">无</span>'}function Za(e,n){const i=r._zw;if(!i)return"";const p=E=>i.palaces.find(R=>ta.indexOf(R.branch)===E),s=p(e)||i.palaces.find(E=>ta.indexOf(E.branch)===e);if(!s)return"";const d=ta.indexOf(s.branch),c=ka[Fe(n-d)],m=s.shensha||{},g=s.stars.filter(E=>E.type==="主星"),x=s.stars.filter(E=>E.type==="吉星"||E.type==="辅星"),w=s.stars.filter(E=>E.type==="煞星"),f=s.stars.filter(E=>!["主星","吉星","辅星","煞星"].includes(E.type)),y=(s.selfHua||[]).length?s.selfHua.map(E=>`<span class="dt-self">${yt(E.type,E.star||"本宫")}${a(E.star||"")}</span>`).join(""):'<span class="dt-empty">无</span>',k=[Fe(d+4),Fe(d+8),Fe(d+6)].map(E=>{const R=p(E),W=ka[Fe(n-E)],$=R?R.stars.filter(Ce=>Ce.type==="主星").map(Ce=>Ce.name).join("、"):"",Ue=E===Fe(d+6)?"对宫":"三合";return`<span class="dt-st">${W}[${ta[E]}]<b>${$||"无主星"}</b><em>${Ue}</em></span>`}).join(""),K=p(Fe(d+6)),N=K?K.stars.filter(E=>E.type==="主星"):[],I=g.length?$t(g):`<span class="dt-empty">无主星</span><span class="dt-tri">　借对宫 <b>${N.length?N.map(E=>E.name).join("、"):"亦无主星"}</b></span>`,A=(E,R)=>`<div class="dt-dr"><span class="dt-k">${E}</span><div class="dt-v">${R}</div></div>`,_=ka.length,ae=Fe(n-d),Z=ka.map((E,R)=>{const W=Fe(d+(R-ae+_)%_);return`<span class="dt-st">${ka[R]}[${ta[W]}]</span>`}).join("");return`<div class="dt-dh">
        <b>${c}</b><span>${s.branch}宫 · ${s.ganzhi}</span>
        <span>大限 ${s.daxian.start}–${s.daxian.end} 虚岁</span>
        <span>小限起 ${s.xiaoxian.age} 岁（虚岁）</span>
        ${s.isBody?"<span>· 身宫</span>":""}
        <span class="dt-x" data-pp-close="1">收起</span>
      </div>
      ${A("主星",I)}
      ${A("吉辅",$t(x))}
      ${w.length?A("煞星",$t(w)):""}
      ${f.length?A("杂曜",$t(f)):""}
      ${A("宫干四化",y)}
      ${A("十二神",`<span class="dt-tri">长生 ${m.changsheng||"—"}　博士 ${m.boshi||"—"}　将前 ${m.jiangqian||"—"}　岁前 ${m.suiqi||"—"}</span>`)}
      ${A("三方四正",`<span class="dt-tri">${k}</span>`)}
      ${A("太极转换",`<span class="dt-tri dt-taiji">以${c}[${s.branch}]立太极${Z}</span>`)}
      <div class="hint">三方四正在盘上已同步标出（浅红描边）。再点一次本宫可收起。</div>`}function Ya(e){e.querySelectorAll(".pp-cell.pp-sel,.pp-cell.pp-link").forEach(n=>{n.classList.remove("pp-sel"),n.classList.remove("pp-link")}),e.querySelectorAll('.pp-cell[aria-expanded="true"]').forEach(n=>n.setAttribute("aria-expanded","false"))}const cn={};function mn(e,n){ot(e);const i=e.querySelector(".pp-grid");if(!i)return;const p=[n,(n+6)%12,(n+4)%12,(n+8)%12],s=g=>{const x=e.querySelector('.pp-cell[data-pi="'+g+'"]');if(!x)return null;const w=Number(x.style.gridRow),f=Number(x.style.gridColumn),y=Math.min(75,Math.max(25,(w-.5)*25));return f===1?[25,y]:[75,y]},d=p.map(s);if(d.some(g=>!g))return;const c=document.createElementNS("http://www.w3.org/2000/svg","svg");c.setAttribute("class","pp-sf"),c.setAttribute("viewBox","0 0 100 100"),c.setAttribute("preserveAspectRatio","none");const m=(g,x,w,f)=>{const y=document.createElementNS("http://www.w3.org/2000/svg","line");y.setAttribute("x1",g),y.setAttribute("y1",x),y.setAttribute("x2",w),y.setAttribute("y2",f),c.appendChild(y)};m(d[0][0],d[0][1],d[1][0],d[1][1]),m(d[1][0],d[1][1],d[2][0],d[2][1]),m(d[2][0],d[2][1],d[3][0],d[3][1]),m(d[3][0],d[3][1],d[0][0],d[0][1]);for(let g=0;g<4;g++){const x=document.createElementNS("http://www.w3.org/2000/svg","circle");x.setAttribute("cx",d[g][0]),x.setAttribute("cy",d[g][1]),x.setAttribute("r",g===0?.9:.7),g===0&&x.setAttribute("style","fill:var(--red);opacity:.85"),c.appendChild(x)}i.style.position="relative",i.appendChild(c)}function ot(e){const n=e.querySelector("svg.pp-sf");n&&n.remove()}const kt=["ppm-d-ss","ppm-d-sbg","ppm-d-zha","ppm-d-ages","ppm-d-sizhu","ppm-d-rigan","ppm-d-njq","ppm-d-tjz","ppm-d-small","ppm-d-shen","ppm-d-hua","ppm-d-sf","ppm-d-laiyin","ppm-d-zha-bold","ppm-d-bad-ink","ppm-d-bold","ppm-d-hs"],_a={simple:["ppm-d-hua","ppm-d-shen"],std:["ppm-d-ss","ppm-d-sbg","ppm-d-zha","ppm-d-ages","ppm-d-sizhu","ppm-d-small","ppm-d-shen","ppm-d-hua","ppm-d-sf","ppm-d-laiyin"],expert:kt.slice()};function un(e,n){const i=_a[e];if(!i||typeof document>"u")return!1;const p=n&&n.querySelector?n:document;return kt.forEach(s=>{const d=p.querySelector("#"+s);d&&(d.checked=i.indexOf(s)>=0)}),p.querySelectorAll("[data-pp-preset]").forEach(s=>{s.classList.toggle("on",s.getAttribute("data-pp-preset")===e)}),!0}r.DISP_PRESETS=_a,r.DISP_ALL=kt,r.applyDispPreset=un;function rt(){if(rt.done||typeof document>"u"||!document.addEventListener)return;rt.done=!0;const e=n=>{const i=n.closest(".pp-body");if(!i)return;const p=i.querySelector(".pp-detail");if(!p)return;if(n.classList.contains("pp-sel")){Ya(i),ot(i),p.classList.remove("open"),p.innerHTML="";return}Ya(i);const s=Number(n.dataset.pi),d=Number(i.dataset.soul);mn(i,s),i.querySelectorAll(".pp-cell").forEach(m=>{const g=Number(m.dataset.pi);(g===Fe(s+4)||g===Fe(s+8)||g===Fe(s+6))&&m.classList.add("pp-link")}),n.classList.add("pp-sel"),n.setAttribute("aria-expanded","true"),p.innerHTML=Za(s,d),p.classList.add("open")};document.addEventListener("click",n=>{const i=n.target,p=i&&i.closest?i.closest("[data-pp-preset]"):null;if(p){un(p.getAttribute("data-pp-preset"),p.closest(".pp"));return}if(i&&i.closest&&i.closest("[data-pp-close]")){const d=i.closest(".pp-body");if(d){Ya(d),ot(d);const c=d.querySelector(".pp-detail");c&&(c.classList.remove("open"),c.innerHTML="");return}}const s=i&&i.closest?i.closest(".pp-cell[data-pi]"):null;s&&e(s)}),document.addEventListener("keydown",n=>{if(n.key!=="Enter"&&n.key!==" ")return;const i=n.target&&n.target.closest?n.target.closest(".pp-cell[data-pi]"):null;i&&(n.preventDefault(),e(i))}),document.addEventListener("change",n=>{const i=n.target;if(!i||!i.id||kt.indexOf(i.id)<0)return;const p=i.closest?i.closest(".pp"):null;p&&p.querySelectorAll("[data-pp-preset]").forEach(s=>s.classList.remove("on"))})}r.bindZiwei=rt,r._palaceDetailHTML=Za,rt();function ba(e,n){const i=n||{},p=e.slice().sort((s,d)=>d.position-s.position);return i.plain?p.map(s=>`<div class="mp-hy-row hy-plain">
        <span class="mp-hy-nm">${s.name||Ua[s.position-1]}</span>
        ${Aa(s.yinYang==="阳",s.moving)}
      </div>`).join(""):p.map(s=>{const d=s.yinYang==="阳",c=i.shiYing?s.position===i.shi?'<span class="mp-hy-sy">世</span>':s.position===i.ying?'<span class="mp-hy-sy">应</span>':"<span></span>":"<span></span>",m=s.moving?`<i class="mp-hy-mv" title="动爻">${d?"○":"×"}</i>`:'<i class="mp-hy-mv"></i>';return`<div class="mp-hy-row">
        ${c}
        <span class="mp-hy-nm">${s.name||Ua[s.position-1]}</span>
        <span class="mp-hy-ln">${Aa(d,s.moving)}${m}</span>
        <span class="mp-hy-gz">${a(s.ganzhi||"")}</span>
        <span class="mp-hy-lq">${a(s.liuqin||"")}</span>
        <span class="mp-hy-ls">${a(s.liushen||"")}</span>
      </div>`}).join("")}r.liuyaoHTML=function(e){const n=(_,ae,Z,E)=>`<div class="mp-hy-box">
      <div class="mp-hy-h"><b>${_}</b><span>${ae}</span></div>
      <div class="mp-hy">${ba(E,{shiYing:!0,shi:Z.shi,ying:Z.ying})}</div>
    </div>`,i=n(`本卦 ${e.ben.name}`,`${e.ben.palace} · ${e.ben.palaceElement}`,e.ben,e.ben.lines),p=e.bian?n(`变卦 ${e.bian.name}`,`${e.bian.palace} · ${e.bian.palaceElement}`,e.bian,e.bian.lines):`<div class="mp-hy-box"><div class="mp-hy-h"><b>六爻安静</b><span>无动爻，不取变卦</span></div>
          <div class="pp-dim" style="font-size:12px;line-height:1.9">断卦以本卦卦辞与世应生克为主。</div></div>`,s=e.body&&Array.isArray(e.body.labels)?e.body.labels:[],d=s.length?`<div class="pp-chips">${s.map(_=>`<span class="pp-chip ${/伏吟/.test(_)||/反吟/.test(_)||/化退神/.test(_)?"warn":/六冲|散/.test(_)?"":"ok"}">${a(_)}</span>`).join("")}</div>`:'<div class="pp-chips"><span class="pp-chip">卦体无六冲、六合、伏吟、反吟</span></div>',c=e.useGod&&e.useGod.liuqin?e.useGod:null,m=c?`<div class="pp-chips">${c.labels.map(_=>`<span class="pp-chip ${/空亡|退神|受克|泄气|不上卦/.test(_)?"warn":/持世|化进|六合|得飞神生/.test(_)?"ok":""}">${a(_)}</span>`).join("")}</div>`:'<div class="pp-chips"><span class="pp-chip">用神未取（未指明所问之事）</span></div>',g=e.useGodStrength&&Array.isArray(e.useGodStrength.labels)?e.useGodStrength:null,x=g&&g.labels.length?`<div class="pp-chips">${g.labels.map(_=>`<span class="pp-chip ${/死|囚|月破|受日辰克|泄|耗/.test(_)?"warn":/旺|相|得日辰生|比和/.test(_)?"ok":""}">${a(_)}</span>`).join("")}</div>`:"",w=e.fushenAccess&&Array.isArray(e.fushenAccess.labels)?e.fushenAccess:null,f=w&&w.labels.length?`<div class="pp-chips">${w.labels.map(_=>`<span class="pp-chip ${/可出/.test(_)?"ok":/受压难出|有助有压/.test(_)?"warn":""}">伏神${a(_)}</span>`).join("")}</div>`:"",y=e.yingqi&&Array.isArray(e.yingqi.labels)?e.yingqi:null,k=y&&y.labels.length?`<div class="pp-chips">${y.labels.map(_=>`<span class="pp-chip ${/应期偏速/.test(_)?"ok":/应期待解/.test(_)?"warn":""}" title="只列地支，不出日期">${a(_)}</span>`).join("")}</div>`:"",K=e.jinTuiPower&&Array.isArray(e.jinTuiPower.labels)?e.jinTuiPower:null,N=K&&K.labels.length?`<div class="pp-chips">${K.labels.map(_=>`<span class="pp-chip ${/后劲足|退得缓/.test(_)?"ok":/有限|进得虚|退得实|月破|未定/.test(_)?"warn":""}">${a(_)}</span>`).join("")}</div>`:"",I=e.hexStrength&&Array.isArray(e.hexStrength.labels)?e.hexStrength:null,A=I&&I.labels.length?`<div class="pp-chips">${I.labels.map(_=>`<span class="pp-chip ${/死|囚|月破|冲空/.test(_)?"warn":/旺|相/.test(_)?"ok":""}">${a(_)}</span>`).join("")}</div>`:"";return r.briefHTML(e)+`<div class="pp" style="padding:14px">
      <div class="mp-mh-head">起卦 ${e.cast.notation.join("、")}（自下而上）　日辰 ${e.dayGanZhi.name}</div>
      <div class="mp-hy-wrap">${i}${p}</div>
      ${d}
      ${m}
      ${x}
      ${f}
      ${k}
      ${N}
      ${A}
    </div>`},r.meihuaHTML=function(e){const n=(k,K,N,I,A)=>{const ae=[...Ye[I]||[0,0,0],...Ye[N]||[0,0,0]].slice().reverse().map(Z=>Aa(!!Z,!1,"sm")).join("");return`<div class="mp-hexbox hb-mini">
        <div class="hb-h">${k}</div>
        <div class="hb-n">${K}</div>
        <div class="mp-mh-mini">${ae}</div>
        <div class="hb-s">${A||`上${N} 下${I}`}</div>
      </div>`},i=e.lines.slice().sort((k,K)=>K.position-k.position),p=i.slice(0,3),s=i.slice(3),d=e.moving>=4,c=(k,K,N,I)=>`<div class="mp-trib">
      <div class="mp-trib-h">${k} ${Ft(K)}${K}${fn(K)}<span class="mp-tritag ${I?"tritag-ti":"tritag-yong"}">${I?"体":"用"}</span></div>
      <div class="mp-hy" style="gap:5px">${ba(N,{plain:!0})}</div>
    </div>`,m=`<div class="mp-hexbox">
      <div class="hb-h"><span>本卦</span><span>动 ${e.movingName}</span></div>
      <div class="hb-n">${e.ben.name}</div>
      ${c("上卦",e.ben.upper,p,!d)}
      ${c("下卦",e.ben.lower,s,d)}
      <div class="hb-s">${e.source}</div>
    </div>`,g=e.bodyUse.level,x=g.includes("凶")?"bad":g.includes("吉")?"good":"flat",w=`<div class="mp-mh-rel">
      <div><b>体</b>${e.bodyUse.body.trigram}（${e.bodyUse.body.element}）　<b>用</b>${e.bodyUse.use.trigram}（${e.bodyUse.use.element}）</div>
      <div><span class="mh-lv ${x}">${g}</span>　${e.bodyUse.relation}</div>
    </div>`,f=pt(e.cuo.name)||["",""],y=pt(e.zong.name)||["",""];return r.briefHTML(e)+`<div class="pp mp-mh">
      <div class="mp-mh-main">
        ${m}
        ${n("互卦",e.hu.name,e.hu.upper,e.hu.lower,"中藏之象")}
        ${n("变卦",e.bian.name,e.bian.upper,e.bian.lower,`动 ${e.movingName} 后`)}
        ${n("错卦",e.cuo.name,f[0],f[1],"六爻全变")}
        ${n("综卦",e.zong.name,y[0],y[1],"整卦倒转")}
      </div>
      ${w}
    </div>`};const It={乾为天:["乾","乾"],天风姤:["乾","巽"],天山遁:["乾","艮"],天地否:["乾","坤"],风地观:["巽","坤"],山地剥:["艮","坤"],火地晋:["离","坤"],火天大有:["离","乾"],坎为水:["坎","坎"],水泽节:["坎","兑"],水雷屯:["坎","震"],水火既济:["坎","离"],泽火革:["兑","离"],雷火丰:["震","离"],地火明夷:["坤","离"],地水师:["坤","坎"],艮为山:["艮","艮"],山火贲:["艮","离"],山天大畜:["艮","乾"],山泽损:["艮","兑"],火泽睽:["离","兑"],天泽履:["乾","兑"],风泽中孚:["巽","兑"],风山渐:["巽","艮"],震为雷:["震","震"],雷地豫:["震","坤"],雷水解:["震","坎"],雷风恒:["震","巽"],地风升:["坤","巽"],水风井:["坎","巽"],泽风大过:["兑","巽"],泽雷随:["兑","震"],巽为风:["巽","巽"],风天小畜:["巽","乾"],风火家人:["巽","离"],风雷益:["巽","震"],天雷无妄:["乾","震"],火雷噬嗑:["离","震"],山雷颐:["艮","震"],山风蛊:["艮","巽"],离为火:["离","离"],火山旅:["离","艮"],火风鼎:["离","巽"],火水未济:["离","坎"],山水蒙:["艮","坎"],风水涣:["巽","坎"],天水讼:["乾","坎"],天火同人:["乾","离"],坤为地:["坤","坤"],地雷复:["坤","震"],地泽临:["坤","兑"],地天泰:["坤","乾"],雷天大壮:["震","乾"],泽天夬:["兑","乾"],水天需:["坎","乾"],水地比:["坎","坤"],兑为泽:["兑","兑"],泽水困:["兑","坎"],泽地萃:["兑","坤"],泽山咸:["兑","艮"],水山蹇:["坎","艮"],地山谦:["坤","艮"],雷山小过:["震","艮"],雷泽归妹:["震","兑"]},Bt={乾:"金",兑:"金",离:"火",震:"木",巽:"木",坎:"水",艮:"土",坤:"土"},fn=e=>Bt[e]?` ${Bt[e]}`:"",pt=e=>It[e]||null;r.daliurenHTML=function(e){const n=e.sanChuan,i=(x,w)=>`<div class="mp-dl-sc-c">
      <div class="mp-dl-sc-k">${w}</div>
      <div class="mp-dl-sc-z">${x.zhi}</div>
      <div class="mp-dl-sc-j">${x.jiangFull||x.jiang}</div>
      <div class="mp-dl-sc-l">${x.liuQin}${x.xunKong?" · 空":""}</div>
    </div>`,p=`<div class="mp-dl-sc-c ge">
      <div class="mp-dl-sc-k">格局</div>
      <div class="mp-dl-sc-gn">${e.geJu.name}</div>
      <div class="mp-dl-sc-l">${e.geJu.detail}</div>
    </div>`,s=e.siKe.slice().map(x=>`<div class="mp-dl-sk-c">
      <div class="mp-dl-sk-k">${["一课","二课","三课","四课"][x.position-1]||x.position+"课"}</div>
      <div class="mp-dl-sk-s">${x.shang}</div>
      <div class="mp-dl-sk-x">${x.xia}</div>
      <div class="mp-dl-sk-r">${x.relation} · ${x.jiangFull||x.jiang}</div>
    </div>`).join(""),d=e.pan.map(x=>{const w=je[x.di]||[1,1];return`<div class="mp-dl-pc" style="grid-row:${w[0]};grid-column:${w[1]}">
        <div class="tz">${x.tian}</div>
        <div class="dz">地盘 ${x.di}</div>
        <div class="jz">${x.jiangFull}</div>
      </div>`}).join(""),c=`<div class="mp-dl-c">
      <div class="dl-t1">${e.dayGanZhi}日　${e.hourZhi}时</div>
      <div class="dl-t2">${e.dayNight}贵 · 月将 ${e.yueJiang.name}${e.yueJiang.zhi} · 贵人${e.guiren.reverse?"逆":"顺"}行</div>
      <div class="dl-t3">${n.chu.zhi} → ${n.zhong.zhi} → ${n.mo.zhi}</div>
      <div class="dl-t2">节气 ${e.jieqi.name}${e.jieqi.time?" "+e.jieqi.time:""}</div>
    </div>`,m=e.classics;let g="";if(m&&m.yong){const x=[];m.qi&&x.push(`<div class="mp-dl-cl-card"><h4>用神气机</h4><div class="mp-dl-cl-key">${a(m.qi.label)}</div><p>${a(m.qi.text)}</p></div>`),m.imagery&&x.push(`<div class="mp-dl-cl-card"><h4>发用取象</h4><div class="mp-dl-cl-key">${a(m.yong.zhi)}属${a(m.yong.element)} · ${a(m.imagery.hint)}</div><p>${a(m.imagery.text)}</p></div>`),m.relation&&x.push(`<div class="mp-dl-cl-card"><h4>课体顺逆</h4><div class="mp-dl-cl-key">${a(m.relation.label)}</div><p>${a(m.relation.text)}</p></div>`),m.timing&&x.push(`<div class="mp-dl-cl-card"><h4>喜忌期</h4><div class="mp-dl-cl-key">喜 ${a(m.timing.joy.stems)}（${a(m.timing.joy.element)}）　避 ${a(m.timing.foe.stems)}（${a(m.timing.foe.element)}）</div><p>${a(m.timing.text)}</p></div>`);const w=(m.signals||[]).map(f=>`<div class="mp-dl-cl-sig ${a(f.tone||"info")}"><b>${a(f.name)}</b><span>${a(f.text)}</span></div>`).join("");g=`<section class="mp-dl-cl" aria-label="经占">
        <div class="mp-dl-cl-h"><b>经占</b><span>${a(m.source)} · 只取盘面可验算的条文</span></div>
        <div class="mp-dl-cl-grid">${x.join("")}</div>
        ${w}
        <p class="mp-dl-cl-note">${a(m.note)}</p>
      </section>`}return r.briefHTML(e)+`<div class="pp mp-dl">
      <div class="mp-dl-head">日 ${e.dayGanZhi}　时 ${e.hourZhi}（${e.dayNight}贵）　月将 ${e.yueJiang.name}${e.yueJiang.zhi}　节气 ${e.jieqi.name}　贵人${e.guiren.reverse?"逆":"顺"}行</div>
      <div class="mp-dl-sc">${i(n.chu,"初传")}${i(n.zhong,"中传")}${i(n.mo,"末传")}${p}</div>
      <div class="mp-dl-sk">${s}</div>
      <div class="mp-dl-pan2">${d}${c}</div>
      ${(e.shensha||[]).length?`<div class="mp-dl-ss"><b>神煞</b>${e.shensha.map(x=>`<span title="${a(x.note||"")}">${x.name}<i>${x.branch}</i></span>`).join("")}</div>`:""}
      ${g}
      <div class="mp-dl-legend"><span>大字＝天盘支</span><span>小字＝地盘（固定十二支）</span><span>右下＝天将</span></div>
    </div>`},r.tarotHTML=function(e){const n=e.cards.map(s=>`
      <div class="mp-tt-card ${s.upright?"tt-up":"tt-rev"}">
        <div class="mp-tt-pos" title="${a(s.positionHint||"")}">${s.position}</div>
        <div class="mp-tt-name">${s.name}${s.number?`<span class="mp-tt-no">${s.number}</span>`:""}</div>
        ${s.en?`<div class="mp-tt-en">${s.en}</div>`:""}
        <div class="mp-tt-ori">${s.orientation}</div>
        ${s.image?`<div class="mp-tt-img">牌面：${s.image}</div>`:""}
        ${s.core?`<div class="mp-tt-core">${s.core}</div>`:""}
        <div class="mp-tt-kw">${s.keywords.map(d=>`<span>${d}</span>`).join("")}</div>
        <div class="mp-tt-el">${s.arcana} · ${s.element}${s.suit?" · "+s.suit+(s.rankCn?s.rankCn:""):""}${s.domain?" · "+s.domain:""}${s.astro?` · ${s.astro}`:s.role?` · ${s.role}`:""}</div>
      </div>`).join(""),i=e.question?a(e.question):'<span class="pp-dim">（未填写，可在上方输入后重抽）</span>',p=(e.reading||[]).map(s=>`<p>${a(s)}</p>`).join("");return r.briefHTML(e)+`<div class="pp mp-tt">
      <div class="mp-tt-q"><b>所问</b>${i}</div>
      <div class="mp-tt-head">${e.spread}${e.castAt?`　·　抽牌于 ${e.castAt}`:""}</div>
      <div class="mp-tt-grid">${n}</div>
      <div class="mp-tt-read"><div class="mp-tt-rt">牌面解读</div>${p}</div>
      <div class="mp-tt-note"><div class="mp-tt-rt">你的记录</div>
        <textarea class="mp-tt-ta" rows="4" placeholder="写下判断或对照后的想法……（仅本页可见，不保存）"></textarea>
      </div>
      ${e.systemNote?`<div class="mp-tt-tip">${e.systemNote}</div>`:""}
      <div class="mp-tt-tip">塔罗用于自我觉察与娱乐，不作确定性预言。</div>
    </div>`},r.QIAN_CUP_SVG='<svg viewBox="0 0 96 124" role="presentation" focusable="false"><ellipse class="qn-shadow" cx="48" cy="118" rx="29" ry="5"/><rect class="qn-stick" x="33" y="8" width="7" height="50" rx="3" transform="rotate(-8 36 33)"/><rect class="qn-stick hot" x="43" y="2" width="7" height="58" rx="3" transform="rotate(2 46 31)"/><rect class="qn-stick" x="55" y="10" width="7" height="48" rx="3" transform="rotate(11 58 34)"/><path class="qn-body" d="M20 42h56l-5 64a4 4 0 0 1-4 4H29a4 4 0 0 1-4-4Z"/><ellipse class="qn-rim" cx="48" cy="42" rx="28" ry="8"/><text class="qn-zi" x="48" y="84" text-anchor="middle">签</text></svg>',r.qianOracleHTML=function(){return`<span class="mp-qn-o-cup" aria-hidden="true">${r.QIAN_CUP_SVG}</span><span class="mp-qn-o-tx"><b>轻点一下</b><i>摇一摇 · 抽今日福签</i></span>`},r.qianHTML=function(e){if(!e||e.system!=="qian"||!e.slip)return r.quickHTML(e);const n=e.slip,i={上上:"ss",上:"s",中:"z",平:"p"}[n.level]||"p",p=String(n.no).padStart(2,"0"),s=(e.history||[]).map((d,c)=>`<li class="mp-qn-h-row lv-${{上上:"ss",上:"s",中:"z",平:"p"}[d.level]||"p"}${c===0?" on":""}" title="${a(d.date)} ${a(d.weekday)} · ${a(d.level)} · ${a(d.title)}">
        <span class="mp-qn-h-d"><i class="mp-qn-h-l" aria-hidden="true"></i>${a(d.date.slice(5))}</span>
        <span class="mp-qn-h-t">${a(d.title)}</span>
      </li>`).join("");return r.briefHTML(e)+`<div class="pp mp-qn mp-qn-lv-${i}" aria-label="今日福签">
      <div class="mp-qn-stage">
        <div class="mp-qn-cup" aria-hidden="true">
          ${r.QIAN_CUP_SVG}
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
          <div class="mp-qn-chips">${(n.chips||[]).map(d=>`<span>${a(d)}</span>`).join("")}</div>
        </div>
      </div>
      <p class="mp-qn-aside">${a(e.aside)}</p>
      <div class="mp-qn-meta">
        <span>${a(e.meta.date)}</span><span>${a(e.meta.weekday)}</span>
        <span>${a(e.meta.lunar)}</span><span>${a(e.meta.ganzhi)}</span>
      </div>
      <div class="mp-qn-hist">
        <div class="mp-qn-histh"><b>近七日</b><span>一日一签 · 不重摇</span></div>
        <ol>${s}</ol>
      </div>
      <p class="mp-qn-tip">${a(e.rules)}　${a(e.disclaimer)}</p>
    </div>`},r.guanyinOracleHTML=function(){return`<span class="mp-qn-o-cup" aria-hidden="true">${r.QIAN_CUP_SVG}</span><span class="mp-qn-o-tx"><b>轻点一下</b><i>摇一摇 · 抽一支灵签</i></span>`},r.guanyinHTML=function(e){if(!e||e.system!=="guanyin"||!e.slip)return r.quickHTML(e);const n=e.slip,i={上:"s",中:"z",下:"x"}[n.level]||"z",p=String(n.no).padStart(2,"0"),s=String(e.meta&&e.meta.question||"").trim(),d=(n.poem||[]).map(c=>`<span>${a(c)}</span>`).join("");return r.briefHTML(e)+`<div class="pp mp-qn mp-lq mp-lq-lv-${i}" aria-label="观音灵签">
      <div class="mp-qn-stage">
        <div class="mp-qn-cup" aria-hidden="true">
          ${r.QIAN_CUP_SVG}
        </div>
        <div class="mp-qn-card">
          <div class="mp-qn-top">
            <span class="mp-qn-kicker">第 ${p} 签 · 共 ${a(n.total)} 支 · ${a(n.level)}签 · ${a(n.palace)}</span>
            <span class="mp-qn-seal" aria-hidden="true">${a(n.level)}</span>
          </div>
          <h2 class="mp-qn-title">${a(n.title)}</h2>
          <p class="mp-qn-verse mp-lq-verse">${d}</p>
          ${n.omen?`<p class="mp-lq-omen">${a(n.omen)}</p>`:""}
          <div class="mp-qn-blk"><b>签意</b><p>${a(n.meaning)}</p></div>
          <div class="mp-qn-blk"><b>可为</b><p>${a(n.advice)}</p></div>
          <div class="mp-qn-chips">${(n.chips||[]).map(c=>`<span>${a(c)}</span>`).join("")}</div>
        </div>
      </div>
      ${e.aside?`<p class="mp-qn-aside">${a(e.aside)}</p>`:""}
      ${s?`<p class="mp-lq-ask"><b>所问</b>${a(s)}</p>`:""}
      <div class="mp-qn-meta">
        <span>${a(n.level)}签</span><span>${a(n.palace)}</span>
        <span>第 ${n.no} / ${a(n.total)} 签</span><span>${a(e.meta&&e.meta.method||"摇签")}</span>
      </div>
      <button type="button" class="mp-qn-again" data-lq-again>再摇一签</button>
      <p class="mp-qn-tip">${a(e.rules)}　${a(e.disclaimer)}</p>
    </div>`};const gn=e=>{if(!e||!Array.isArray(e.pairs)||!e.pairs.length)return"";const i='<tr><th scope="col">一对</th><th scope="col">契合度</th>'+(e.pairs[0].dimensions||[]).map(c=>`<th scope="col">${a(c.label)}</th>`).join("")+"</tr>",p=e.pairs.map(c=>`<tr><th scope="row">${a(c.a)} × ${a(c.b)}</th><td>${c.total==null?"—":`${a(c.total)}/100`}<span class="mp-hp-lv">${a(c.level||"")}</span></td>`+(c.dimensions||[]).map(m=>`<td>${m.score>=0?"+":""}${a(m.score)}</td>`).join("")+"</tr>").join(""),s=e.spread>=3&&e.best?`最顺：<b>${a(e.best.a)} × ${a(e.best.b)}</b>（${a(e.best.total)}/100）`+(e.hardest?`；最需磨合：<b>${a(e.hardest.a)} × ${a(e.hardest.b)}</b>（${a(e.hardest.total)}/100）`:""):`三对分数接近（相差 ${a(e.spread)} 分），不排名`,d=e.focus&&e.focus.spread>=3?`<p>差异最大的一维：<b>${a(e.focus.label)}</b>（三对相差 ${a(e.focus.spread)} 分）</p>`:"";return`<div class="mp-hp-triple">
      <div class="mp-hp-ith">三方合盘 · 三对并列</div>
      <table><thead>${i}</thead><tbody>${p}</tbody></table>
      <p>${s}</p>${d}
      <p>${a(e.note||"")}</p>
    </div>`};r.hepanHTML=function(e){const n=(p,s)=>`<div class="mp-hp-side">
      <div class="mp-hp-who">${s}</div>
      <div class="mp-hp-gz">${p.pillars.join(" ")}</div>
      <div class="mp-hp-kv"><span>日主</span><b>${p.dayMaster}</b></div>
      <div class="mp-hp-kv"><span>日支</span><b>${p.dayBranch}</b></div>
      <div class="mp-hp-kv"><span>强弱</span><b>${p.strength||"—"}</b></div>
      <div class="mp-hp-kv"><span>喜用</span><b>${p.favor||"—"}</b></div>
    </div>`,i=e.dimensions.map(p=>`<div class="mp-hp-dim">
      <div class="mp-hp-dimh"><span>${p.label}</span><b class="${p.score>=10?"good":p.score<0?"bad":""}">${p.score>=0?"+":""}${p.score}</b></div>
      <div class="mp-hp-dimt">${p.text}</div>
    </div>`).join("");return r.briefHTML(e)+`<div class="pp mp-hp">
      <div class="mp-hp-head"><b>${e.score.level}</b><span>${e.score.total}/100</span></div>
      <div class="mp-hp-sides">${n(e.a,"你")}${n(e.b,"对方")}</div>
      <div class="mp-hp-dims">${i}</div>
      ${gn(e.triple)}
      <div class="mp-hp-notes">${e.notes.map(p=>`<p>${p}</p>`).join("")}</div>
    </div>`},r.qimenFactsHTML=function(e){if(!e||!e.palaces)return"";const n=(s,d)=>`<div class="relation__row"><dt>${a(s)}</dt><dd>${a(d)}</dd></div>`,i=s=>s&&["旺","相","休","囚","死"].filter(c=>Array.isArray(s[c])&&s[c].length).map(c=>`${c} ${s[c].join("、")}`).join("；")||"—";return`<dl class="relation mp-qm-facts" aria-label="奇门盘面事实">${[["局数",`${e.ju}${e.yuan?`（${e.yuan}）`:""}`],["节气",`${e.jieqi||"—"}${e.jieqiTime?`（${e.jieqiTime}）`:""}`],["四柱",`${e.siZhu?`${e.siZhu.year} ${e.siZhu.month} ${e.siZhu.day} ${e.siZhu.time}`:"—"}`],["值符",e.zhiFu?`${e.zhiFu.star} · ${e.zhiFu.gong}宫`:"—"],["值使",e.zhiShi?`${e.zhiShi.gate} · ${e.zhiShi.gong}宫`:"—"],["旬首",e.xunshou||"—"],["空亡",(e.kongWang||[]).join("")||"—"],["驿马",e.ma&&e.ma.zhi?`${e.ma.zhi}${e.ma.gong?`（${e.ma.gong}宫）`:""}`:"—"],["换局规则",e.juMethodNote||e.juMethod||"—"],["晚子时",e.lateZiHourMode==="next-day"?"23:00 后归次日":"23:00 后仍归当日"],["击刑",e.conditions&&e.conditions.jiXing&&e.conditions.jiXing.length?e.conditions.jiXing.map(s=>`${s.palace}宫${s.stem}`).join("、"):"本盘无"],["三奇入墓",e.conditions&&e.conditions.ruMu&&e.conditions.ruMu.length?e.conditions.ruMu.map(s=>`${s.palace}宫${s.stem}`).join("、"):"本盘无"],["六仪入墓",e.conditions&&e.conditions.liuYiRuMu&&e.conditions.liuYiRuMu.length?e.conditions.liuYiRuMu.map(s=>`${s.palace}宫${s.stem}`).join("、"):"本盘无"],["十干克应",[...e.palaces||[],e.centerPalace].filter(d=>d&&d.ganYing).map(d=>`${d.palace}宫 ${d.ganYing.tian}加${d.ganYing.di}「${d.ganYing.name}」`).join("；")||"—"],["月令",e.month&&e.month.branch?`${e.month.branch}（${e.month.element}）`:"—"],["门旺衰",i(e.states&&e.states.gate)],["星旺衰",i(e.states&&e.states.star)],["干旺衰",i(e.states&&e.states.stem)],["干宫生克",(()=>{const s=["干克宫","宫克干","干生宫","宫生干","比和"],d={};for(const c of e.palaces||[]){const m=c.stemRelation||null;!m||m.type==="unknown"||!c.tianPan||(d[m.type]=d[m.type]||[]).push(c.tianPan)}return s.filter(c=>d[c]).map(c=>c+" "+d[c].join("、")).join("；")||"—"})()]].map(([s,d])=>n(s,d)).join("")}</dl>`};const zt=[["4","9","2"],["3","5","7"],["8","1","6"]];r.qimenHTML=function(e){const n={};for(const p of e.palaces)n[p.palace]=p;const i=p=>{if(p==="5")return`<div class="pp-qm-cell center">
          <div class="pp-qm-ju">${e.ju}</div>
          <div class="pp-qm-kv">${e.siZhu.year} ${e.siZhu.month}</div>
          <div class="pp-qm-kv">${e.siZhu.day} ${e.siZhu.time}</div>
          <div class="pp-qm-kv dim">${e.jieqi} ${e.yuan}</div>
        </div>`;const s=n[p]||{};return`<div class="pp-qm-cell">
        <div class="pp-qm-top"><span class="god">${s.god||""}</span><span class="mk">${s.kong?"空":""}${s.ma?"马":""}</span></div>
        <div class="pp-qm-mid"><span class="tp">${s.tianPan||""}</span><span class="star">${s.star||""}</span></div>
        <div class="pp-qm-mid"><span class="dp">${s.diPan||""}</span><span class="gate">${s.gate||""}</span></div>
        <div class="pp-qm-bot"><span>${s.anGan||""}</span><span class="no">${p}</span></div>
        <div class="pp-qm-bot"><span class="dim">${s.stemRelation&&s.stemRelation.type!=="unknown"?s.stemRelation.type:""}</span><span class="dim">${s.stemState||""}</span></div>
        <div class="pp-qm-bot"><span class="dim">${s.ganYing?a(`${s.ganYing.tian}加${s.ganYing.di} ${s.ganYing.name}`):""}</span></div>
      </div>`};return r.briefHTML(e)+`<div class="pp mp-qm">
      <div class="mp-qm-head">
        <b>${e.ju}</b>
        <span>${e.siZhu.year} ${e.siZhu.month} ${e.siZhu.day} ${e.siZhu.time}</span>
        <span>节气 ${e.jieqi}（${e.jieqiTime}）</span>
        <span>值符 ${e.zhiFu.star}（${e.zhiFu.gong}宫）　值使 ${e.zhiShi.gate}（${e.zhiShi.gong}宫）</span>
        <span>旬首 ${e.xunshou}　空亡 ${e.kongWang.join("")||"—"}　驿马 ${e.ma.zhi||"—"}</span>
      </div>
      <div class="mp-qm-grid">${zt.map(p=>p.map(i).join("")).join("")}</div>
      <div class="mp-qm-legend">上＝九星　中＝天盘干／八门　下＝地盘干／宫号　角落＝八神</div>
      <div class="mp-qm-rules">${e.rules.map(p=>`<p>${p}</p>`).join("")}</div>
    </div>`},r.ziweiHepanHTML=function(e){const n=(s,d)=>`<div class="mp-hp-side">
      <div class="mp-hp-who">${d}</div>
      <div class="mp-hp-gz">命宫 ${s.soul.branch}　夫妻 ${s.soul.branch,""}${s.spouseStars.length,""}</div>
      <div class="mp-hp-kv"><span>命宫主星</span><b>${s.soulStars.join("、")||"无正曜"}</b></div>
      <div class="mp-hp-kv"><span>夫妻宫主星</span><b>${s.spouseStars.join("、")||"无正曜"}</b></div>
      <div class="mp-hp-kv"><span>五行局</span><b>${s.bureau}</b></div>
      <div class="mp-hp-kv"><span>身宫</span><b>${s.body.branch}（${s.body.lands||"—"}）</b></div>
      <div class="mp-hp-kv"><span>生年四化</span><b>${s.natalSihua.join("、")}</b></div>
    </div>`,i=e.dimensions.map(s=>`<div class="mp-hp-dim">
      <div class="mp-hp-dimh"><span>${s.label}</span><b class="${s.score>=10?"good":s.score<0?"bad":""}">${s.score>=0?"+":""}${s.score}</b></div>
      <div class="mp-hp-dimt">${s.text}</div>
    </div>`).join(""),p=s=>(e.interactions||[]).filter(d=>d.who===s).map(d=>`<li><b class="m-${d.mutagen}">${d.mutagen}</b>${d.star}：本命${d.ownPalace} → 对方${d.landingPalace||"盘外"}${d.strong?"<i>（强）</i>":""}</li>`).join("");return r.briefHTML(e)+`<div class="pp mp-hp">
      <div class="mp-hp-head"><b>${e.score.level}</b><span>${e.score.total}/100　紫微合盘</span></div>
      <div class="mp-hp-sides">${n(e.a,"你")}${n(e.b,"对方")}</div>
      <div class="mp-hp-dims">${i}</div>
      <div class="mp-hp-inter">
        <div><div class="mp-hp-ith">你的四化 落在对方</div><ul>${p("你")||"<li>无</li>"}</ul></div>
        <div><div class="mp-hp-ith">对方的四化 落在你</div><ul>${p("对方")||"<li>无</li>"}</ul></div>
      </div>
      ${gn(e.triple)}
      <div class="mp-hp-notes">${e.notes.map(s=>`<p>${s}</p>`).join("")}</div>
    </div>`},r.curveHTML=function(e){const n=e&&e.dayun&&Array.isArray(e.dayun.list)?e.dayun.list:[],i=e&&Array.isArray(e.liunian)?e.liunian:[];if(n.length<2)return"";const p=D=>typeof D=="number"&&isFinite(D)?D:0,s=D=>D.luck?p(D.luck.score):0,d=4.2,c=-2.2,m=p(e.dayun.startAge&&e.dayun.startAge.years),g=n.length?n[n.length-1].startAge+10:m+80,x=i.map(D=>p(D.age)).filter(D=>D>0),w=Math.min(m,...x.length?x:[m]),f=Math.max(g,...x.length?x:[g]),y=Math.max(1,f-w),k=640,K=190,N={t:14,r:16,b:26,l:30},I=k-N.l-N.r,A=K-N.t-N.b,_=D=>N.l+(D-w)/y*I,ae=D=>N.t+A-(Math.max(c,Math.min(d,D))-c)/(d-c)*A,E=[{from:1.2,to:d,cls:"b-good"},{from:.55,to:1.2,cls:"b-good"},{from:-.8,to:.55,cls:"b-flat"},{from:-1.45,to:-.8,cls:"b-bad"},{from:c,to:-1.45,cls:"b-bad"}].map(D=>`<rect class="cv-band ${D.cls}" x="${N.l}" y="${ae(D.to).toFixed(1)}" width="${I}" height="${(ae(D.from)-ae(D.to)).toFixed(1)}"/>`).join(""),R=10/y*I,W=[];n.forEach((D,$e)=>{const Je=p(D.startAge),Ge=s(D),xa=Math.max(N.l,_(Je)),Ke=Math.min(N.l+I,_(Je+10));W.push(`${xa.toFixed(1)},${ae(Ge).toFixed(1)}`),W.push(`${Ke.toFixed(1)},${ae(Ge).toFixed(1)}`)});const $=W.length?`<polyline class="cv-dy" points="${W.join(" ")}"/>`:"",Ue=W.length?`<polygon class="cv-dyfill" points="${N.l},${(N.t+A).toFixed(1)} ${W.join(" ")} ${(N.l+I).toFixed(1)},${(N.t+A).toFixed(1)}"/>`:"",Ce=i.filter(D=>D.luck&&typeof D.luck.score=="number").map(D=>({x:_(p(D.age)),y:ae(p(D.luck.score)),y0:p(D.year),gz:D.ganzhi,tier:D.luck.tier,v:p(D.luck.score),age:p(D.age)})),qe=Ce.length>1?`<polyline class="cv-ln" points="${Ce.map(D=>`${D.x.toFixed(1)},${D.y.toFixed(1)}`).join(" ")}"/>`:"",Le={大吉:"var(--lu)",吉:"var(--lu)",平:"var(--muted)",忌:"var(--red)",大忌:"var(--red)"},S=Ce.length?Math.min(...Ce.map(D=>D.y0)):null,P=Ce.map(D=>`<circle class="cv-dot${D.y0===S?" now":""}" cx="${D.x.toFixed(1)}" cy="${D.y.toFixed(1)}" fill="${Le[D.tier]||"var(--muted)"}"><title>${a(`${D.y0}年（${D.age}岁）${D.gz}　${D.tier} ${D.v}`)}</title></circle>`).join(""),O=`<line class="cv-ax zero" x1="${N.l}" y1="${ae(0).toFixed(1)}" x2="${N.l+I}" y2="${ae(0).toFixed(1)}"/><line class="cv-ax" x1="${N.l}" y1="${N.t}" x2="${N.l}" y2="${N.t+A}"/>`,he=y>60?10:5,ue=[];for(let D=Math.ceil(w/he)*he;D<=f;D+=he)ue.push(`<text class="cv-lbl age" x="${_(D).toFixed(1)}" y="${(N.t+A+13).toFixed(1)}" text-anchor="middle">${D}岁</text>`);const ye=`<text class="cv-lbl" x="${(N.l-5).toFixed(1)}" y="${(ae(2.4)+3).toFixed(1)}" text-anchor="end">吉</text><text class="cv-lbl" x="${(N.l-5).toFixed(1)}" y="${(ae(0)+3).toFixed(1)}" text-anchor="end">平</text><text class="cv-lbl" x="${(N.l-5).toFixed(1)}" y="${(ae(-1.8)+3).toFixed(1)}" text-anchor="end">忌</text>`,Ae=n.slice().sort((D,$e)=>s($e)-s(D)),b=Ae[0],X=Ae[Ae.length-1],V=b&&s(b)>.55?`<text class="cv-lbl" x="${_(p(b.startAge)+5).toFixed(1)}" y="${(ae(s(b))-5).toFixed(1)}" text-anchor="middle">▲${b.startAge}岁 ${b.luck.tier}</text>`:"",M=X&&s(X)<-.8?`<text class="cv-lbl" x="${_(p(X.startAge)+5).toFixed(1)}" y="${(ae(s(X))+11).toFixed(1)}" text-anchor="middle">▼${X.startAge}岁 ${X.luck.tier}</text>`:"",Y=`<div class="cv-legend">
      <span><i style="background:var(--quan)"></i>大运（阶梯，一步十年）</span>
      <span><i style="background:var(--ke)"></i>流年（逐年折线）</span>
      <span>绿带＝吉　灰带＝平　红带＝忌</span>
    </div>`,Ne=`<div class="cv-tip">曲线只呈现引擎已给出的行运评分（${c} ~ ${d}），不预测具体事件；档位与依据见下方「大运 / 流年」各节。悬停看逐年详情。</div>`;return`<div class="mp-curve">
      <div class="mp-curve-h"><b>人生运势曲线</b><span>${w}–${f} 岁（虚岁）　${e.dayun.rule}，${m} 岁起运${e.dayun.jiao&&e.dayun.jiao.at?`，交运 ${e.dayun.jiao.at}`:""}</span></div>
      <svg viewBox="0 0 ${k} ${K}" role="img" aria-label="人生运势曲线：${w} 到 ${f} 岁的大运与流年评分走势">
        ${E}${O}${Ue}${$}${qe}${P}${ue.join("")}${ye}${V}${M}
      </svg>
      ${Y}${Ne}
    </div>`},r.trendChart=function(e){const n=e&&Array.isArray(e.points)?e.points:[];if(n.length<2)return"";const i=e&&Array.isArray(e.segments)?e.segments:[],p=b=>typeof b=="number"&&isFinite(b)?b:0,s=720,d=322,c={t:34,r:46,b:66,l:36},m=s-c.l-c.r,g=d-c.t-c.b,x=n.length,w=m/x,f=b=>c.l+(b+.5)*w,y=b=>c.t+g-Math.max(0,Math.min(100,b))/100*g,k=Math.max(1.1,Math.min(10,w*.62)),K=b=>p(b.score),N=c.t+g,I=N+20,A=22,ae=`klclip${(()=>{let b=2166136261;const X=V=>{const M=String(V??"");for(let Y=0;Y<M.length;Y++)b^=M.charCodeAt(Y),b=Math.imul(b,16777619)};X(x),X(n[0]&&n[0].age),X(n[x-1]&&n[x-1].age);for(const V of n)X(V&&V.score);return(b>>>0).toString(36)})()}`,Z=i.map((b,X)=>{const V=Math.max(0,b.startAge-1),M=Math.min(x-1,b.endAge-1);if(M<V)return"";const Y=c.l+V*w,Ne=Math.max(.6,(M-V+1)*w),$e=X%2===1?`<rect class="kl-band" x="${Y.toFixed(1)}" y="${c.t}" width="${Ne.toFixed(1)}" height="${g}"/><rect class="kl-stripband" x="${Y.toFixed(1)}" y="${I}" width="${Ne.toFixed(1)}" height="${A}"/>`:"",Je=X===0?"":`<line class="kl-segline" x1="${Y.toFixed(1)}" y1="${c.t}" x2="${Y.toFixed(1)}" y2="${N}"/>`,Ge=Math.min(Math.max(c.l+(V+M+1)/2*w,c.l+22),c.l+m-22);return $e+Je+`<text class="kl-seg" x="${Ge.toFixed(1)}" y="${(I+15).toFixed(1)}" text-anchor="middle">${a(b.ganZhi)}</text>`}).join(""),E=[0,25,50,75,100].map(b=>`<line class="kl-grid${b===50?" mid":""}" x1="${c.l}" y1="${y(b).toFixed(1)}" x2="${c.l+m}" y2="${y(b).toFixed(1)}"/><text class="kl-lbl" x="${c.l-6}" y="${(y(b)+3).toFixed(1)}" text-anchor="end">${b}</text>`).join(""),R=n.map((b,X)=>{const V=b.kline||{},M=p(V.open),Y=p(V.close),Ne=Math.min(100,p(V.high)),D=Math.max(0,p(V.low)),$e=Y>=M,Je=y(M),Ge=y(Y),xa=Math.min(Je,Ge),Ke=Math.max(.8,Math.abs(Je-Ge)),qa=f(X),Oa=`${b.age}岁（${b.year}年 ${b.ganZhi}）${Y}分${b.dayunGanZhi?` · ${b.dayunGanZhi}运`:""}`;return`<g class="kl-c${$e?" up":" down"}"><title>${a(Oa)}</title><line x1="${qa.toFixed(2)}" y1="${y(Ne).toFixed(1)}" x2="${qa.toFixed(2)}" y2="${y(D).toFixed(1)}"/><rect x="${(qa-k/2).toFixed(2)}" y="${xa.toFixed(1)}" width="${k.toFixed(2)}" height="${Ke.toFixed(1)}" rx="0.7"/></g>`}).join(""),W=b=>{const X=[];for(let V=0;V<x;V++){if(V+1<b)continue;let M=0;for(let Y=V+1-b;Y<=V;Y++)M+=K(n[Y]);X.push({i:V,v:M/b})}return X},$=b=>W(b).map((X,V)=>`${V?"L":"M"}${f(X.i).toFixed(1)} ${y(X.v).toFixed(1)}`).join(" "),Ue=(b,X)=>{const V=W(b);if(!V.length)return"";const M=V[V.length-1];return{cls:X,y:y(M.v),text:`<text class="kl-ma-lbl ${X}" x="${c.l+m+5}" y="${y(M.v).toFixed(1)}" text-anchor="start">${M.v.toFixed(0)}</text>`}},Ce=Ue(10,"m10"),qe=Ue(5,"m5"),Le=(()=>{if(!qe||!Ce)return`${Ce?Ce.text:""}${qe?qe.text:""}`;let b=qe.y,X=Ce.y;if(Math.abs(b-X)<10){const V=Math.min(b,X),M=Math.max(b,X);b=V-6,X=M+6}return`<text class="kl-ma-lbl m10" x="${c.l+m+5}" y="${X.toFixed(1)}" text-anchor="start">${W(10).slice(-1)[0].v.toFixed(0)}</text><text class="kl-ma-lbl m5" x="${c.l+m+5}" y="${b.toFixed(1)}" text-anchor="start">${W(5).slice(-1)[0].v.toFixed(0)}</text>`})();let S=n[0],P=n[0];for(const b of n)K(b)>K(S)&&(S=b),K(b)<K(P)&&(P=b);const O=(b,X,V)=>{const M=n.indexOf(b),Y=f(M),Ne=y(K(b)),D=Math.min(Math.max(Y,c.l+26),c.l+m-26),$e=X==="hi"?Ne-8<c.t+6?14:V:Ne+12>c.t+g-2?-8:V;return`<g class="kl-mark ${X}"><circle cx="${Y.toFixed(1)}" cy="${Ne.toFixed(1)}" r="2"/><circle class="ring" cx="${Y.toFixed(1)}" cy="${Ne.toFixed(1)}" r="4.6"/><text x="${D.toFixed(1)}" y="${(Ne+$e).toFixed(1)}" text-anchor="middle">${b.age}岁 ${K(b)}</text></g>`},he=x>60?10:5,ue=n.filter(b=>b.age%he===0).map(b=>`<text class="kl-lbl age" x="${f(n.indexOf(b)).toFixed(1)}" y="${(N+14).toFixed(1)}" text-anchor="middle">${b.age}</text>`).join(""),ye=`<text class="kl-lbl axis" x="${c.l}" y="${(d-6).toFixed(1)}">年龄（虚岁）</text><text class="kl-lbl axis" x="${c.l+m}" y="${(d-6).toFixed(1)}" text-anchor="end">每岁一分 · 满分 100</text>`;return`<div class="mp-kline-fig">
      <svg viewBox="0 0 ${s} ${d}" role="img" aria-label="人生K线：1 到 ${x} 岁的逐年评分蜡烛图">
        <defs><clipPath id="${ae}"><rect x="${c.l}" y="${c.t}" width="${m}" height="${g}"/></clipPath></defs>
        ${Z}${E}
        <g clip-path="url(#${ae})">
          ${R}
          <path class="kl-ma m10" d="${$(10)}"/><path class="kl-ma m5" d="${$(5)}"/>
        </g>
        ${Le}
        ${O(S,"hi",-8)}${O(P,"lo",12)}
        ${ue}${ye}
      </svg><div class="kl-legend"><span><i class="up"></i>阳线：比上一岁高</span><span><i class="down"></i>阴线：比上一岁低</span><span><i class="m5"></i>5 年均线</span><span><i class="m10"></i>10 年均线</span><span>虚线＝大运交界</span></div></div>`},r.trendHTML=function(e,n){if(!e)return"";const i=!(n&&n.brief===!1),p=r.trendChart(e);if(!p)return r.quickHTML(e);const s=Array.isArray(e.segments)?e.segments:[],d=e.highlights&&typeof e.highlights=="object"?e.highlights:{},c=e.meta||{},m=c.strength||{},g=s.map(E=>`<span class="kl-chip">${a(E.ganZhi)}<em>${E.startAge}–${E.endAge}</em></span>`).join(""),x=(Array.isArray(d.best)?d.best:[]).map(E=>`<div class="kl-hl hi">${a(E)}</div>`).join(""),w=(Array.isArray(d.worst)?d.worst:[]).map(E=>`<div class="kl-hl lo">${a(E)}</div>`).join(""),f=c.boundaryNote?`<div class="mp-kline-note">${a(c.boundaryNote)}</div>`:d.suppressed?`<div class="mp-kline-note">${a(d.suppressed)}</div>`:"",y=Array.isArray(e.points)?e.points:[],k=E=>typeof E.score=="number"&&isFinite(E.score)?E.score:0,K=y.map(k),N=K.length?K.reduce((E,R)=>E+R,0)/K.length:0,I=K.length?Math.max(...K)-Math.min(...K):0,A=s.map(E=>{const R=y.filter(W=>W.age>=E.startAge&&W.age<=E.endAge).map(k);return{ganZhi:E.ganZhi,v:R.length?R.reduce((W,$)=>W+$,0)/R.length:0}}).filter(E=>E.v>0).sort((E,R)=>R.v-E.v),_=!!(m.boundary||d.suppressed),ae=[`<span><em>全段均值</em><b>${N.toFixed(0)}</b></span>`];!_&&A.length&&(ae.push(`<span><em>最好大运</em><b class="hi">${a(A[0].ganZhi)} ${A[0].v.toFixed(0)}</b></span>`),ae.push(`<span><em>最差大运</em><b class="lo">${a(A[A.length-1].ganZhi)} ${A[A.length-1].v.toFixed(0)}</b></span>`)),ae.push(`<span><em>波动幅度</em><b>${I.toFixed(0)}</b></span>`);const Z=`<div class="kl-stats">${ae.join("")}</div>`;return(i?r.briefHTML(e):"")+`<section class="mp-kline" aria-label="人生K线结果">
      <div class="mp-kline-h"><h2 class="mp-kline-title">人生 K 线</h2><span>${a(c.birth||"")}　日主 ${a(c.dayMaster||"")}　${a(m.level||"")}${m.score?`（${m.score}）`:""}</span></div>
      ${p}
      ${Z}
      ${g?`<div class="kl-segs">${g}</div>`:""}
      ${x||w?`<div class="kl-hls">${x}${w}</div>`:""}
      ${f}
      <div class="mp-kline-tip">逐岁分数由大运与流年十神按固定表确定性计分（1–100），只表五行力量的顺逆，不预测具体事件；横轴岁数为虚岁（出生当年计 1 岁），与全解流年表的周岁列相差 1 岁属正常；旺衰落在换档阈值附近时，不出高低年份结论。</div>
    </section>`},r.chengguHTML=function(e){if(!e)return"";const n=e.weights||{},i=e.song||{},p=["year","month","day","hour"].map(m=>{const g=n[m]||{label:"",qian:0},x=String(g.label||"").split(" ")[0]||"",w=String(g.label||"").split(" ")[1]||"";return`<div class="cg-cell"><em>${a(x)}</em><b>${a(w)}</b></div>`}).join(""),s=String(i.text||""),d=s?s.replace(/[。]$/,"").split("；").map((m,g)=>`<span>${a(m)}${g===0?"；":"。"}</span>`).join(""):"",c=e.verdict&&e.verdict.band?e.verdict.band:"";return`<section class="mp-cg" aria-label="称骨结果">
      <div class="mp-cg-h"><b>称骨</b><span>${a(e.lunar&&e.lunar.text?e.lunar.text:"")}</span></div>
      <div class="mp-cg-w">${p}</div>
      <div class="mp-cg-tot"><em>骨重合计</em><b>${a(e.total&&e.total.label?e.total.label:"")}</b>${c?`<i>${a(c)}</i>`:""}</div>
      <div class="mp-cg-song"><div class="mp-cg-song-h">称骨歌 · ${a(e.total&&e.total.label?e.total.label:"")}</div>
        <div class="mp-cg-verse">${d||'<span class="mp-cg-miss">该骨重未见通行本歌诀</span>'}</div>
        <div class="mp-cg-plain"><em>释义</em>${a(i.plain||"")}</div></div>
      ${e.verdict&&e.verdict.text?`<div class="mp-cg-band"><em>分档</em>${a(e.verdict.text)}</div>`:""}
      <div class="mp-cg-note">骨重与歌诀为通行本口径（各版本歌诀有异文，断句标点已统一）；男女同表，本盘只收一套歌诀，旧本另有女命歌诀此处不另出；释义为白话自撰，只作字面直解，属民俗娱乐参考，不构成命运断言。</div>
    </section>`},r.nameHTML=function(e){if(!e)return"";const n={木:"wood",火:"fire",土:"earth",金:"metal",水:"water"},i=k=>k==="未收录"?'<span class="mp-nm-el">未收录</span>':`<span class="mp-nm-el wx-${n[k]||"earth"}">${a(k)}</span>`,p=(k,K)=>`<div class="mp-nm-h"><b>${a(k)}</b>${K?`<i>${a(K)}</i>`:""}</div>`;if(e.action==="generate"){const k=e.bazi&&e.bazi.favorable?e.bazi.favorable.join("、"):"",K=(e.candidates||[]).map(N=>{const I=N.wuge&&N.wuge.available?(()=>{const Z=N.wuge.rows.filter(W=>W.level==="吉").length,E=N.wuge.rows.filter(W=>W.level==="凶").length;return`<span class="mp-nm-fit${E===0&&Z>=4?" ok":E>=2?" no":""}" title="${a(N.wuge.summary)}">五格 ${Z}/5 吉</span>`})():"",A=N.phonetics&&N.phonetics.available?`<span class="mp-nm-fit${N.phonetics.level==="拗口"?" no":N.phonetics.level==="顺口"?" ok":""}" title="${a((N.phonetics.issues||[]).map(Z=>Z.text).join("；"))}">${a(N.phonetics.level)}</span>`:"",_=N.score?N.score.total==null?`<span class="mp-nm-fit" title="${a(N.score.summary||"")}">评分未评</span>`:`<span class="mp-nm-fit${N.score.total>=85?" ok":N.score.total<65?" no":""}" title="${a(N.score.summary||"")}">评 ${N.score.total}·${a(N.score.grade)}</span>`:"",ae=N.zodiac&&N.zodiac.available?`<span class="mp-nm-fit" title="${a(N.zodiac.text||"")}">生肖${a(N.zodiac.name)}${a(N.zodiac.level)}</span>`:"";return`<div class="mp-nm-c"><b>${a(N.name)}</b><span class="mp-nm-els">${N.chars.map(Z=>i(Z.element)).join("")}${I}${A}${_}${ae}</span><em>${a(N.chars.map(Z=>Z.char+"·"+Z.meaning).join("　"))}</em></div>`}).join("");return`<section class="mp-nm" aria-label="候选名">
        ${p("候选名",`姓 ${e.surname}（${e.gender}）${k?`　喜用 ${k}`:""}`)}
        <div class="mp-nm-cand">${K}</div>
        <div class="mp-nm-note">${(e.notes||[]).map(N=>"※ "+a(N)).join("<br>")}</div>
      </section>`}const s=(e.chars||[]).map(k=>{const K=k.favorable===!0?'<span class="mp-nm-fit ok">合喜用</span>':k.favorable===!1?'<span class="mp-nm-fit no">不合喜用</span>':'<span class="mp-nm-fit">不判</span>',N=k.source==="user"?"用户指定":k.source==="lib"?"字库":"未收录",I=k.suggest&&k.suggest.length?`<div class="mp-nm-sug"><b>可换</b>${k.suggest.map(A=>`<span class="wx-${n[A.element]||"earth"}">${a(A.char)}（${a(A.element)}）</span>`).join("")}</div>`:"";return`<div class="mp-nm-row"><div class="mp-nm-ch">${a(k.char)}</div>
        <div class="mp-nm-b"><div class="mp-nm-t">${i(k.element)}<span>${a(N)}</span>${K}</div>
        <div class="mp-nm-m">${a(k.meaning)}</div>${I}</div></div>`}).join(""),d=e.bazi?`<div class="mp-nm-m">八字：${a(e.bazi.dayMaster&&e.bazi.dayMaster.stem?`${e.bazi.dayMaster.stem}（${e.bazi.dayMaster.element}）`:String(e.bazi.dayMaster||""))}　${a(e.bazi.strength?`${e.bazi.strength.level}（${e.bazi.strength.score}）`:"")}　喜用 ${a((e.bazi.favorable||[]).join("、"))}</div>
         <div class="mp-nm-m">${a(e.bazi.basis||"")}</div>`:"",c=k=>k==="吉"?"is-ok":k==="半吉"?"is-half":"is-bad",m=e.wuge&&e.wuge.available?`<div class="mp-nm-wu">
          <div class="mp-nm-wu-h"><b>五格</b><i>康熙笔画 · 通行本 81 数理</i></div>
          <div class="mp-nm-wu-rows">${e.wuge.rows.map(k=>`<div class="mp-nm-wu-c ${c(k.level)}"><em>${a(k.key)}</em><b>${k.strokes}</b><i>${a(`${k.level} · ${k.name}`)}</i></div>`).join("")}</div>
          <div class="mp-nm-m">笔画：${e.wuge.strokes.map(k=>`${a(k.char)}${k.strokes}${k.source==="user"?"（指定）":""}`).join(" ＋ ")}</div>
          <div class="mp-nm-m">三才：${a(e.wuge.sancai.text)}</div>
          ${e.wuge.sancai.sections?`<details class="mp-nm-m"><summary>三才十二项简断</summary>${e.wuge.sancai.sections.map(k=>`<div>· ${a(k.label)}：${a(k.text)}</div>`).join("")}</details>`:""}
        </div>`:`<div class="mp-nm-wu"><div class="mp-nm-wu-h"><b>五格</b><i>这一版算不了</i></div><div class="mp-nm-m">${a(e.wuge?e.wuge.reason:"未算")}</div></div>`,g=e.phonetics&&e.phonetics.available?`<div class="mp-nm-ph"><b>音韵</b><span class="mp-nm-ph-lv${e.phonetics.level==="顺口"?" ok":e.phonetics.level==="拗口"?" bad":" warn"}">${a(e.phonetics.level)}</span><em>${a(e.phonetics.chars.map(k=>`${k.py}${k.tone}`).join(" "))}　声调 ${a(e.phonetics.tonePattern)}${(e.phonetics.alt||[]).length?`　又读 ${a(e.phonetics.alt.map(k=>`${k.char} ${k.py}${k.tone}`).join("、"))}`:""}</em>${(e.phonetics.issues||[]).map(k=>`<span class="mp-nm-ph-i">${a(k.text)}</span>`).join("")}</div>`:`<div class="mp-nm-ph"><b>音韵</b><em>${a(e.phonetics?e.phonetics.reason:"未算")}</em></div>`,x=e.score?`<div class="mp-nm-wu"><div class="mp-nm-wu-h"><b>七维评分</b><i>${e.score.total==null?"未评":`${a(e.score.total)}/100 · ${a(e.score.grade)}`}</i></div><div class="mp-nm-m">${e.score.dims.map(k=>`${a(k.label)} ${k.score==null?"未评":k.score}`).join("　")}</div><div class="mp-nm-m">${a(e.score.summary||"")}</div></div>`:"",w=e.zodiac?`<div class="mp-nm-ph"><b>生肖</b><span class="mp-nm-ph-lv${e.zodiac.available&&e.zodiac.score>=80?" ok":e.zodiac.available&&e.zodiac.score<66?" bad":" warn"}">${e.zodiac.available?`${a(e.zodiac.name)} ${e.zodiac.score}`:a(e.zodiac.name||"生肖")}</span><em>${a(e.zodiac.available?e.zodiac.text:e.zodiac.reason||"未算")}</em>${e.zodiac.available&&e.zodiac.advice?`<span class="mp-nm-ph-i">${a(e.zodiac.advice)}</span>`:""}</div>`:"",f=e.classics&&e.classics.length||e.imagery&&e.imagery.length?`<div class="mp-nm-wu"><div class="mp-nm-wu-h"><b>典籍与意象</b><i>取意参考</i></div>${(e.classics||[]).map(k=>`<div class="mp-nm-m">「${a(k.chars)}」${a(k.text)} —— ${a(k.source)}</div>`).join("")}${(e.imagery||[]).map(k=>`<div class="mp-nm-m">${a(k.char)}：${a(k.text)}</div>`).join("")}</div>`:"",y=Array.isArray(e.advice)&&e.advice.length?`<div class="mp-nm-note">${e.advice.map(k=>"※ "+a(k)).join("<br>")}</div>`:"";return`<section class="mp-nm" aria-label="名字评估">
      ${p(e.fullName||"",`字库 ${e.stats&&e.stats.libSize?e.stats.libSize:""} 字${e.stats&&e.stats.unknown?`　未收录 ${e.stats.unknown}`:""}`)}
      ${s}
      ${d}
      ${m}
      ${g}
      ${x}
      ${w}
      ${f}
      ${y}
      <div class="mp-nm-verd">${a(e.verdict||"")}</div>
      <div class="mp-nm-note">${(e.notes||[]).map(k=>"※ "+a(k)).join("<br>")}</div>
    </section>`},r.briefHTML=function(e){return e?e.brief?r.summaryHTML(e.brief):r.factHeadHTML(e.factHead):""},r.oneLineHTML=function(e,n){if(!e||!e.strength||!e.strength.level)return"";const i=n||{},p=i.life||null,s=i.marriage||null,d=e.dayMaster||{},c=e.pillars&&e.pillars.month&&e.pillars.month.branch||"",m=`${d.stem||""}${d.element||""}${e.strength.level}${c?`，生${c}月`:""}`,g=[],x=p&&p.career&&p.career.type&&p.career.type.label;if(x&&g.push(`事业偏${String(x).split("、")[0]}`),p&&p.wealth&&p.wealth.tier){const k=String(p.wealth.tier).split("（")[0];g.push(k==="平"?"财平":`财是${k}`)}const w=s&&s.types&&s.types[0];w&&w.label&&g.push(`婚缘${String(w.label).replace(/型$/,"")}`);const f=s&&s.windows?s.windows.filter(k=>!k.past)[0]:null;return f&&g.push(`最可能动在 ${f.year} 年（周岁 ${f.age}）`),`<section aria-label="一眼看" style="margin:10px 0 0;padding:9px 12px;border-left:3px solid var(--gold)"><p style="margin:0;line-height:1.65">${g.length?`<h2 class="mp-yiyan-h">一眼看</h2>　${a(m)}：${a(g.join("；"))}。`:`${a(m)}。`}</p></section>`},r.summaryHTML=function(e){if(!e||!e.lead)return"";const n=m=>`<div class="mp-br-sec"><b>${a(m.h)}</b><p>${a(m.t)}</p></div>`,i=(e.sections||[]).filter(m=>!m.fold).map(n).join(""),p=(e.sections||[]).filter(m=>m.fold),s=p.length?`<details class="mp-br-more"><summary>展开其余 ${p.length} 段考据</summary>${p.map(n).join("")}</details>`:"",d=e.advice&&e.advice.length?`<div class="mp-br-adv"><b>可以试着做的</b><ul>${e.advice.map(m=>`<li>${a(m)}</li>`).join("")}</ul></div>`:"",c=e.chips&&e.chips.length?`<div class="mp-br-chips">${e.chips.map(m=>`<span>${a(m)}</span>`).join("")}</div>`:"";return`<section class="mp-br" aria-label="先说结论">
      <div class="mp-br-h"><b>${a(e.title||"先看这一张")}</b>${c}</div>
      <p class="mp-br-lead">${a(e.lead)}</p>
      ${i}${s}
      ${d}
      ${e.caveat?`<p class="mp-br-cav">※ ${a(e.caveat)}</p>`:""}
      ${e.footer?`<p class="mp-br-foot">${a(e.footer)}</p>`:""}
    </section>`},r.factHeadHTML=function(e){if(!e||!e.headline)return"";const n=(e.facts||[]).map(i=>`<div class="mp-br-sec"><b>${a(i.k)}</b><p>${a(i.v)}</p></div>`).join("");return`<section class="mp-br mp-fh" aria-label="先说结论">
      <div class="mp-br-h"><b>${a(e.kicker||"一览")}</b></div>
      <p class="mp-br-lead">${a(e.headline)}</p>
      ${n}
      ${e.note?`<p class="mp-br-cav">※ ${a(e.note)}</p>`:""}
    </section>`},r.baziHTML=function(e,n){const i=[["year","年柱"],["month","月柱"],["day","日柱"],["hour","时柱"]].filter(([v])=>e.pillars[v]),p={year:"年",month:"月",day:"日",hour:"时"},s={木:"wood",火:"fire",土:"earth",金:"metal",水:"water"},d={比肩:"tg-bi",劫财:"tg-bi",食神:"tg-shi",伤官:"tg-shi",偏财:"tg-cai",正财:"tg-cai",七杀:"tg-guan",正官:"tg-guan",偏印:"tg-yin",正印:"tg-yin"},c=v=>`<span class="tg ${d[v]||""}">${v}</span>`,m=v=>`<span class="wx-${s[v]||"earth"}">${ha(v)}${v}</span>`,g=v=>`<span class="ss-s ${v.luck||"neutral"}" title="${a(`${v.cat} · ${v.via}查${v.target} ｜ ${v.rule}`)}">${v.name}</span>`,x=(v,F)=>`<tr><td class="bz-lbl">${v}</td>${i.map(([_e])=>`<td data-c="${p[_e]}">${F(e.pillars[_e],_e)}</td>`).join("")}</tr>`,w=`<thead><tr><th scope="col" aria-label="项目"></th>${i.map(([v,F])=>`<th scope="col"${v==="day"?' class="bz-hdr-day"':""}>${F}</th>`).join("")}</tr></thead>`,f={寅:"木",卯:"木",巳:"火",午:"火",申:"金",酉:"金",亥:"水",子:"水",辰:"土",戌:"土",丑:"土",未:"土"},y={木:"火",火:"土",土:"金",金:"水",水:"木"},k={木:"土",土:"水",水:"火",火:"金",金:"木"},K=f[e.pillars.month.branch]||"土",N=["木","火","土","金","水"],I=v=>v===K?"旺":y[K]===v?"相":y[v]===K?"休":k[v]===K?"囚":"死",A=`<tr><td class="bz-lbl">五行</td><td class="bz-wxs" colspan="${i.length}">${["旺","相","休","囚","死"].map(v=>{const F=N.find(_e=>I(_e)===v)||K;return`<i><b class="wx-${s[F]}">${F}</b><em>${v}</em></i>`}).join("")}</td></tr>`,_=[x("十神",(v,F)=>F==="day"?`<span class="bz-zhuri">${e.input.gender==="male"?"元男":"元女"}</span>`:v.stemTenGod?c(v.stemTenGod):'<span class="pp-dim">—</span>'),x("天干",v=>`<span class="bz-big ${"wx-"+s[v.stemElement]}">${v.stem}</span>`),x("地支",v=>`<span class="bz-big ${"wx-"+s[v.branchElement]}">${v.branch}</span>`),x("藏干",v=>v.hidden.map(F=>`<i class="bz-cg wx-${s[F.element]}">${F.stem}·${F.element}</i>`).join("")),x("支神",v=>v.hidden.map(F=>c(F.tenGod)).join("<br>")),x("纳音",v=>v.nayin),x("空亡",v=>`<span class="pp-dim">${v.kongwang.join("")}</span>`),x("地势",v=>v.dishi),x("自坐",v=>v.zizuo),x("神煞",v=>v.shenshaDetail&&v.shenshaDetail.length?`<span class="pp-ss">${v.shenshaDetail.map(g).join("")}</span>`:'<span class="pp-dim">—</span>'),A].join(""),ae=Object.entries(e.wuxing).map(([v,F])=>`<span class="pp-chip wx-${s[v]}">${ha(v)}${v} ${F}</span>`).join(""),Z=e.frame||{},E=v=>v==="大吉"||v==="吉"?"ok":v==="大忌"||v==="忌"?"warn":"",R=(v,F)=>F?`<div class="pp-sec"><div class="pp-sec-h">${v}</div>${F}</div>`:"",W=Z.patternScore,$=W?`<div class="pp-tl pp-dim" title="${a(W.detail||"")}">成格分 ${W.grade?`${a(W.grade)}　${W.score}/100`:"外格不评分"}　${a(W.verdict||"")}</div>`:"",Ue=Z.geju&&Z.geju.length?`
      <div class="pp-tl">${Z.primary?`主格 <b>${a(Z.primary.name)}</b>　${a(Z.primary.evidence)}`:""}</div>
      <div class="pp-chips">${Z.geju.map(v=>{const F=v.status==="破格",_e=v.status==="待定"||v.status==="假从",oe=`${v.evidence||""}${Array.isArray(v.breaks)&&v.breaks.length?`；破：${v.breaks.join("；")}`:""}`;return`<span class="pp-chip ${F?"broken":_e?"warn":""}" title="${a(oe)}">${a(v.name)}<i class="pp-drel">${a(v.kind)}${v.status?`·${a(v.status)}`:""}</i></span>`}).join("")}</div>${$}`:"",Ce=(()=>{const v=Array.isArray(Z.yongshen&&Z.yongshen.neutral)?Z.yongshen.neutral:[],F=new Set(Z.yongshen&&Z.yongshen.neutralTenGods||[]);return`${(Z.yongshen&&Z.yongshen.avoidTenGods||[]).filter(oe=>!F.has(oe)).map(oe=>`<span class="pp-chip warn">${a(oe)}</span>`).join("")}${[...F].map(oe=>`<span class="pp-chip neu" title="局中分量近零，按中性偏忌看">${a(oe)}</span>`).join("")}${v.length?`<span class="pp-chip neu" title="忌神中全局不足 0.5 分的那几行；仍在忌里参与行运评分">中性偏忌 ${v.map(oe=>`${a(oe.element)} ${a(oe.weight)} 分`).join("、")}</span>`:""}`})(),qe=Z.yongshen?`
      <div class="pp-tl">喜 ${Z.yongshen.favor.map(m).join("")}　忌 ${Z.yongshen.avoid.map(m).join("")}　<span class="pp-dim">${a(Z.yongshen.method)}</span></div>
      <div class="pp-chips">${Z.yongshen.favorTenGods.map(v=>`<span class="pp-chip ok">${a(v)}</span>`).join("")}${Ce}</div>
      ${(Z.yongshen.disputed||[]).length?`<div class="pp-tl pp-dim">有争议：${Z.yongshen.disputed.map(v=>`${a(v.element)}（扶抑为${a(v.favorRole)}·${a(v.favorVerb)}，${a(v.climate)}盘调候忌${a(v.element)}）`).join("、")}　保留在喜用，不列入忌</div>`:""}
      ${Z.yongshen.combination?`<div class="pp-tl">组合取舍（官杀该制还是该化）</div><div class="pp-chips">${Z.yongshen.combination.rows.map(v=>`<span class="pp-chip ${/忌|慎用|耗身/.test(v.action)?"warn":/^(用|可化|可用)/.test(v.action)?"ok":"neu"}" title="${a(v.note)}">${a(v.role)} ${a(v.action)}</span>`).join("")}</div>`:""}
      <div class="pp-tl pp-dim">${a(Z.yongshen.detail)}</div>`:"",Le=e.climate||Z.yongshen&&Z.yongshen.climate||null,S=Le?(()=>{const v=Math.max(2,Math.min(98,Math.round(((Number(Le.temp)||0)+3)/6*100))),F=Le.need?`<em>调候取</em><b>${a(Le.need.stem+Le.need.element)}</b>`:"<em>气候平和</em>",_e=!!(Z.yongshen&&Array.isArray(Z.yongshen.disputed))&&Z.yongshen.disputed.some(ua=>ua.element===Le.avoidElement),oe=Le.need?`<em>忌</em><b>${a(Le.avoidElement)}</b>${_e?'<span class="pp-dim">（有争议）</span>':""}`:"",Xe=(Le.evidence||[]).length?`<em>依据</em><span>${a(Le.evidence.join("、"))}</span>`:"",Pe=Le.priority==="调候优先"?'<span class="mp-cli-p">调候优先</span>':'<span class="mp-cli-p">扶抑为主</span>',Ze=e.frame&&e.frame.yongshen&&e.frame.yongshen.qt,Sa=Ze?`<div class="mp-qt">
          <div class="mp-qt-h"><b>穷通宝鉴</b><span>${a(Ze.label)}</span></div>
          <div class="mp-qt-y"><em>用神</em>${Ze.yong.map((ua,ra)=>`<b class="${ra===0?"first":""}">${a(ua)}</b>`).join("")}<em>首取 ${a(Ze.primary)}</em></div>
          <div class="mp-qt-q" title="${a(Ze.quote)}">「${a(Ze.quote)}」<span>第 ${Ze.chapter} 章${Ze.truncated?" · 首段更长，摘句下略":""}${Ze.note?" · "+a(Ze.note):""}</span></div>
        </div>`:"";return`<section class="mp-cli" aria-label="寒暖燥湿">
        <div class="mp-cli-h"><b>寒暖燥湿</b><span class="mp-cli-k">${a(Le.label||"")}</span>${Pe}</div>
        <div class="mp-cli-bar" title="寒 ← → 热"><i style="left:${v}%"></i></div>
        <div class="mp-cli-axis"><span>寒</span><span>平</span><span>热</span></div>
        <div class="mp-cli-row">${F}${oe}${Xe}</div>
        <div class="mp-cli-narr">${a(Le.narration||"")}</div>
        ${Sa}
      </section>`})():"",P=Z.godStats?`<div class="pp-chips">${Object.entries(Z.godStats.groups).map(([v,F])=>`<span class="pp-chip">${v} ${F}</span>`).join("")}</div>`:"",O=e.dayun.list.map(v=>{const F=v.luck||null;return`<span class="pp-chip ${F?E(F.tier):""}" title="${a(`${v.fromDate?`${v.fromDate} 交运；`:""}${F?`${F.tier} ${F.score}｜${(F.reasons||[]).join("；")}`:""}`)}">${v.startAge} ${v.ganzhi}${v.relations&&v.relations.length?` <i class="pp-drel">${v.relations.join("")}</i>`:""}${F?` ${F.tier}`:""}</span>`}).join(""),he=e.liunian&&e.liunian.length?`<div class="pp-chips">${e.liunian.slice(0,8).map(v=>{const F=v.luck||null,_e=v.suiyun&&Array.isArray(v.suiyun.signals)?v.suiyun.signals:[],oe=_e.length?`｜${_e.map(Xe=>Xe.detail).join("；")}`:"";return`<span class="pp-chip ${F?E(F.tier):""}" title="${a(F?`${F.tier} ${F.score}｜${(F.reasons||[]).join("；")}${oe}`:oe.replace(/^｜/,""))}">${v.year} ${v.ganzhi}${F?` ${F.tier}`:""}</span>`}).join("")}</div>`:"",ue=(e.liunian||[]).filter(v=>v.suiyun&&Array.isArray(v.suiyun.signals)&&v.suiyun.signals.length),ye=e.suiyunClassic,Ae=ye?`<div class="pp-dim pp-sy-src" title="${a(ye.plain||"")}">《${a(ye.bookName||"")}·${a(ye.chapter||"")}》「${a(ye.quote||"")}」</div>`:"",b=ue.length?`<div class="pp-tl pp-dim">岁运提示（只标干支变动，不判吉凶）</div><div class="pp-chips">${ue.map(v=>`<span class="pp-chip" title="${a(`${v.suiyun.signals.map(F=>F.detail).join("；")}｜${v.suiyun.note||""}`)}">${v.year} ${a(v.suiyun.signals.map(F=>`${F.type}${(F.type.startsWith("流年")||F.type.startsWith("大运"))&&F.target?`·${F.target}`:""}`).join("/"))}</span>`).join("")}</div>${Ae}`:"",X=e.strength&&e.strength.boundary&&e.strength.boundary.near&&e.strength.boundary.nearest?`<span class="pp-chip warn" title="${a(e.strength.boundary.plain||"")}">临界·离${a(e.strength.boundary.nearest.to)} ${e.strength.boundary.nearest.gap} 分</span>`:"",V=e.strength?`<div class="pp-str">日主强弱：<b>${e.strength.level}</b>${e.strength.score}${X}　<span class="pp-dim">${e.strength.detail}</span></div>`:"",M=e.strength&&e.strength.branchStructure,Y=M?(()=>{const v=M.branches.map(Pe=>`${a(Pe.label)}${a(Pe.branch)}<i class="pp-drel">·${a(Pe.camp)}</i>${M.placeholderHour&&Pe.key==="hour"?'<span class="pp-dim">占位</span>':""}`).join(" "),F=M.odd&&M.odd.length?`<span class="pp-st-odd">异类 ${M.odd.map(Pe=>`${a(Pe.label)}${a(Pe.branch)}（${Pe.weight}分）`).join("、")}</span>`:'<span class="pp-st-odd">无异类</span>',_e=M.congProb!=null?`　从格 ${a(M.congRange)}`:"　不套从格概率",oe=M.balance||{},Xe=oe.branch?`　支 ${oe.branch.A}:${oe.branch.B}　合干 ${oe.total?`${oe.total.A}:${oe.total.B}`:"—"}`:"";return`<div class="pp-struct" title="${a(`${M.method}；${M.note}`)}"><span class="pp-st-code">${a(M.code)}</span>${v}　${F}${_e}${Xe}<span class="pp-dim">　静态结构，只作标注，不改上面的旺衰评分</span></div>`})():"",Ne=e.relations&&Array.isArray(e.relations.anhe)?e.relations.anhe:[],D=Ne.length?`<div class="pp-anhe" title="${a(e.relations.anheNote||"")}"><b>暗合</b>${Ne.map(v=>a(v)).join("　")}<span class="pp-dim">　另列，不并入上面的合冲刑害；${Ne.length===1?"只一对，按口径可忽略":`共 ${Ne.length} 对`}</span></div>`:"",$e=e.shensha&&e.shensha.groups||[],Je=$e.length?`
      <div class="pp-ssx">
        <div class="ssx-h"><b>神煞全览</b><span>共 ${e.shensha.count} 见 · ${$e.length} 类 · 悬停看查法</span></div>
        ${$e.map(v=>`<div class="pp-ssg"><span class="ssg-gt">${v.cat}</span><span class="ssg-gi">${v.items.map(F=>`<span class="pp-ssi ${F.luck||"neutral"}" title="${a(`${F.via}查${F.target} ｜ ${F.rule}`)}">${F.name}<em>${F.pillars.map(_e=>p[_e]||"").join("")}</em></span>`).join("")}</span></div>`).join("")}
        <div class="ssx-h" style="border-top:none;padding-top:4px;margin-top:4px">神煞只作参考，吉凶仍须看格局、旺衰与行运。</div>
      </div>`:"",Ge=n&&n.marriage,xa=Ge?(()=>{const v=Ge,F=(v.windows||[]).map(oe=>`<span class="mp-mar-y${oe.past?" past":""}${oe.critical?" crit":""}" title="${a(`${oe.ganzhi}年 · ${oe.dayun?oe.dayun+"运 · ":""}${oe.critical?`分数 ${oe.score}，只高出进窗口线 ${oe.margin} 分，换权重会跳年 · `:""}${(oe.reasons||[]).join("；")}`)}">${oe.year}<em>${oe.verdictText?`${oe.verdictText}·`:""}周岁 ${oe.age}${oe.critical?" · 临界":""}</em></span>`).join("");return`<section class="mp-mar" aria-label="婚姻">
        <div class="mp-mar-h"><b>婚姻</b><i class="mp-mar-tag">${a(v.type&&v.type.label||"")}</i></div>
        <div class="mp-mar-yrs">${F||'<span class="pp-dim">20–45 岁未见明显动婚年份</span>'}</div>
        ${F?'<div class="mp-mar-key">成＝明确落定（定关系 / 见家长 / 结婚）；散＝断裂或异地；动＝只被引动，方向未定；临界＝分数贴着进窗口线，换权重会跳年</div>':""}
        <ol class="mp-mar-lines">${(v.lines||[]).map(oe=>`<li>${a(oe)}</li>`).join("")}</ol>
        <details class="mp-mar-b"><summary>依据与口径</summary><div>${a(v.basis||"")}</div></details>
      </section>`})():"",Ke=n&&n.life,qa=Ke?(()=>{const v=Ke,F=[["career","事业",v.career],["wealth","财运",v.wealth],["study","学业",v.study],["health","健康",v.health],["children","子女",v.children],["kin","六亲",v.kin]].filter(oe=>oe[2]&&Array.isArray(oe[2].lines)&&oe[2].lines.length);if(!F.length)return"";const _e=(oe,Xe,Pe)=>`<div class="mp-life-f" data-face="${oe}"><b>${a(Xe)}</b>${Pe.lines.map(Ze=>`<p>${a(Ze)}</p>`).join("")}</div>`;return`<section class="mp-life" aria-label="人生六面">
        <div class="mp-life-h"><b>人生六面</b><i class="mp-life-tag">事业 · 财运 · 学业 · 健康 · 子女 · 六亲</i></div>
        <div class="mp-life-grid">${F.map(([oe,Xe,Pe])=>_e(oe,Xe,Pe)).join("")}</div>
        <details class="mp-life-b"><summary>口径</summary><div>六面共用同一套原料（十神权重、用神喜忌、大运流年），各自口径见每段末尾说明。属规则化读法，不是对具体事件的断言。</div></details>
      </section>`})():"",Oa=n&&n.chenggu,ma=Oa?(()=>{const v=Oa,F=["year","month","day","hour"].map(oe=>{const Xe=v.weights&&v.weights[oe]||{label:""};return`<span class="mp-bzcg-w">${a(String(Xe.label).split(" ")[0])} <b>${a(String(Xe.label).split(" ")[1]||"")}</b></span>`}).join(""),_e={上上:"band-top",中上:"band-good",中平:"band-mid",中下:"band-weak",下下:"band-low"}[v.verdict&&v.verdict.band]||"band-mid";return`<section class="mp-bzcg open" aria-label="袁天罡称骨">
        <div class="mp-bzcg-h"><b>袁天罡称骨</b><i class="mp-bzcg-tag">民俗参考</i></div>
        <div class="mp-bzcg-hero"><b>${a(v.total&&v.total.label||"")}</b><span class="mp-bzcg-bandchip ${_e}">${a(v.verdict&&v.verdict.band||"")}</span></div>
        <div class="mp-bzcg-lunar">${a(v.lunar&&v.lunar.text||"")}</div>
        <div class="mp-bzcg-ws">${F}</div>
        ${v.song&&v.song.text?`<div class="mp-bzcg-song">「${a(v.song.text)}」</div>`:""}
        ${v.song&&v.song.plain?`<div class="mp-bzcg-plain"><em>释义</em>${a(v.song.plain)}</div>`:""}
        ${v.verdict&&v.verdict.text?`<div class="mp-bzcg-band">${a(v.verdict.text)}</div>`:""}
        <div class="mp-bzcg-note">称骨为通行本口径的民俗参考，与上方四柱旺衰是两套独立口径，互不推导。</div>
      </section>`})():"";return r.briefHTML(e)+r.oneLineHTML(e,n)+`<div class="pp" style="padding:12px">
      <table class="pp-bz">${w}<tbody>${_}</tbody></table>
      <div class="mp-bzcg-note">行名（十神 / 藏干 / 纳音 / 空亡 / 地势 / 自坐 / 神煞）是命理术语，白话对照见解读区「名词解释」。</div>
      ${e.hourUnknown?'<div class="pp-warn" role="note">时柱暂缺：只排年/月/日三柱，起运与交运按日估算。时柱按正午暂算，涉及时柱的结论仅供参考。</div>':""}
      <div class="pp-rel"><div><b>天干</b>${e.relations&&e.relations.stems.length?e.relations.stems.join(" · "):"—"}</div>
      <div><b>地支</b>${e.relations&&e.relations.branches.length?e.relations.branches.join(" · "):"—"}</div></div>
      ${V}
      ${Y}
      ${D}
      ${R("格局",Ue)}
      ${R("用神",qe)}
      ${xa}
      ${qa}
      ${S}
      ${Array.isArray(e.classics)&&e.classics.length?`<section class="mp-cl" aria-label="古籍原文">
        <div class="mp-cl-h"><b>古籍原文</b><span>照录通行本，释义为白话自撰</span></div>
        ${e.classics.map(v=>`<div class="mp-cl-e">
          <div class="mp-cl-t"><b>${a(({ziping:"子平真诠",ditian:"滴天髓",sanming:"三命通会"}[v.book]||v.book)+"·"+v.chapter)}</b></div>
          <div class="mp-cl-q">「${a(v.quote)}」</div>
          <div class="mp-cl-p">${a(v.plain)}</div>
        </div>`).join("")}
      </section>`:""}
      ${R("五行与十神",`<div class="pp-chips">${ae}</div>${P}`)}
      ${R("大运",`${r.curveHTML(e)}<div class="pp-chips">${O}</div>`)}
      ${he?R("流年",he+b):""}
      ${e.palaces?R("胎命身",`<div class="pp-chips">
        <span class="pp-chip" title="${a(e.palaces.taiyuan.note)}">胎元 ${a(e.palaces.taiyuan.ganzhi)}</span>
        ${e.palaces.taixi?`<span class="pp-chip" title="${a(e.palaces.taixi.note)}">胎息 ${a(e.palaces.taixi.ganzhi)}</span>`:""}
        ${e.palaces.minggong?`<span class="pp-chip" title="${a(e.palaces.minggong.note)}">命宫 ${a(e.palaces.minggong.ganzhi)}</span>`:""}
        ${e.palaces.shengong?`<span class="pp-chip" title="${a(e.palaces.shengong.note)}">身宫 ${a(e.palaces.shengong.ganzhi)}</span>`:""}
        ${!e.palaces.minggong||!e.palaces.shengong?'<span class="pp-chip" title="命宫与身宫由生月与生时支合数定宫；时柱暂缺，这两宫不排">命宫·身宫 时柱暂缺不排</span>':""}
      </div>`):""}
      ${Je}
      ${ma}
      <div style="margin-top:8px;font-size:12px;color:var(--muted)">上一节 ${e.jieqi.previous.name} ${e.jieqi.previous.time}　下一节 ${e.jieqi.next.name} ${e.jieqi.next.time}　${e.dayun.rule}，${e.dayun.startAge.years}岁起运${e.dayun.jiao&&e.dayun.jiao.at?`（交运 ${e.dayun.jiao.at}，${e.dayun.jiao.frame}）`:""}${e.dayun.startAgeExact&&Number.isInteger(e.dayun.startAgeExact.years)?`　精确 ${e.dayun.startAgeExact.years}年${e.dayun.startAgeExact.months}月${e.dayun.startAgeExact.days}天${e.dayun.startAgeExact.hours}时（截断到日时；上面是四舍五入到月）`:""}</div>
    </div>`};const lt={natal:"命盘解析",divination:"卦象解析",card:"牌阵解析"},dt={同向:"good",有张力:"watch",互补:"alt"},Ea=e=>`<div class="mp-cross">${e.map(n=>{const i=dt[n.stance]||"plain";return`<div class="mp-cross-row">
      <div class="mp-cross-h"><span class="mp-cross-l">${a(n.label)}</span><span class="mp-cross-tag t-${i}">${a(n.stance||"—")}</span></div>
      <div class="mp-cross-b">
        <div class="mp-cross-cell"><b>八字</b><span>${a(n.bazi||"—")}</span></div>
        <div class="mp-cross-cell"><b>紫微</b><span>${a(n.ziwei||"—")}</span></div>
      </div>
      ${n.note?`<div class="mp-cross-note">${a(n.note)}</div>`:""}
    </div>`}).join("")}</div>`,Ka={positive:["偏顺","good"],negative:["偏卡","watch"],mixed:["两头都有","alt"],undetermined:["暂难定向","plain"]},jt={high:"高",medium:"中",low:"低"},Ut={木:"木",火:"火",土:"土",金:"金",水:"水"};r.envRatio=function(){try{if(typeof location<"u"&&location.search){const e=/[?&]env=(\d{1,3})/.exec(location.search);if(e)return Math.max(0,Math.min(100,Number(e[1])))}if(typeof localStorage<"u"){const e=localStorage.getItem("mp-env-ratio");if(e!==null&&e!=="")return Math.max(0,Math.min(100,Number(e)))}}catch{}return 100},r.envFor=function(e,n){const i=e&&e.envelope;if(!i||n&&n.envelope===!1)return null;const p=r.envRatio();if(p>=100)return i;if(p<=0)return null;const s=typeof window<"u"&&(window.Engine||window.__PP&&window.__PP.Engine)||null;return s&&typeof s.pickVariant=="function"?s.pickVariant(i.meta&&i.meta.chart_id,p)==="envelope"?i:null:i},r.envelopeHeadHTML=function(e){if(!e||!e.verdict||!e.verdict.headline)return"";const n=e.verdict,[i,p]=Ka[n.direction]||Ka.undetermined,s=(e.evidence||[]).length,d=(e.factors||[]).length,c=(e.conflicts||[]).length,m=`按 ${s} 条盘面事实、${d} 条关键因素推出来的${c?`；其中 ${c} 处各家有分歧，已在文末标明`:""}。把握说的是这套规则推得有多一致，不是这件事实际发生的概率。`;return`<div class="mp-env-head">
      <h2 class="mp-env-kicker">结论</h2>
      <div class="mp-env-hl">${a(n.headline)}</div>
      <div class="mp-env-row">
        <span class="mp-env-dir t-${p}">${a(i)}</span>
        <details class="mp-env-confq">
          <summary class="mp-env-conf">把握 ${a(jt[n.confidence]||"中")}</summary>
          <div class="mp-env-confq-body">${a(m)}</div>
        </details>
        ${e.degraded?'<span class="mp-env-deg">已简化</span>':""}
      </div>
      ${n.condition?`<div class="mp-env-cond">${a(n.condition)}</div>`:""}
    </div>`},r.envelopeHTML=function(e){if(!e||!Array.isArray(e.factors)||!e.factors.length)return"";const n=new Map((e.evidence||[]).map(m=>[m.id,m])),i=e.factors.map((m,g)=>{const x=(m.evidence_refs||[]).map(y=>n.get(y)).filter(Boolean),w=x.length?`<details class="mp-env-why"><summary>为什么</summary><div class="mp-env-why-body">${x.map(y=>`<div class="mp-env-ev"><b>${a(y.label)}</b><span>${a(y.detail)}</span></div>`).join("")}</div></details>`:"",f=m.duplicate_count?`<span class="mp-env-dup">另有 ${m.duplicate_count} 处同义表述已并入</span>`:"";return`<div class="mp-env-f-row">
        <div class="mp-env-f-no">${g+1}</div>
        <div class="mp-env-f-main">
          <div class="mp-env-f-top"><b>${a(m.name)}</b><span class="mp-env-f-state">${a(m.state)}</span>${f}</div>
          <div class="mp-env-f-impact">${a(m.impact)}</div>
          ${w}
        </div>
      </div>`}).join(""),p=(e.timeline||[]).length?`<div class="mp-env-tl">${e.timeline.map(m=>`<div class="mp-env-tl-row"><span class="mp-env-tl-w">${a(m.window)}</span>${m.pace?`<span class="mp-env-tl-p">${a(m.pace)}</span>`:""}${m.note?`<span class="mp-env-tl-n">${a(m.note)}</span>`:""}</div>`).join("")}</div>`:"",s=(e.advice||[]).length?`<div class="mp-env-adv"><h3 class="mp-env-adv-h">怎么做</h3><ol>${e.advice.map(m=>`<li>${a(m)}</li>`).join("")}</ol></div>`:"",d=e.risk?`<div class="mp-env-risk"><h3 class="mp-env-risk-h">留意</h3>${a(e.risk)}</div>`:"",c=(e.conflicts||[]).length?`<details class="mp-env-cf"><summary>流派说明（${e.conflicts.length} 条）</summary><div class="mp-env-cf-body">${e.conflicts.map(m=>`<div class="mp-env-cf-item"><b>${a(m.topic)}</b>${(m.views||[]).map(g=>`<div class="mp-env-cf-view"><span>${a(g.school)}</span>${a(g.stance)}</div>`).join("")}${m.note?`<em>${a(m.note)}</em>`:""}</div>`).join("")}</div></details>`:"";return`<div class="mp-env">
      <h2 class="mp-env-sec-h">关键几点</h2>
      <div class="mp-env-f">${i}</div>
      ${p}${s}${d}${c}
    </div>`},r.interpretHTML=function(e,n){if(!e||!(e.dimensions&&e.dimensions.length||e.sections&&e.sections.length)&&!e.error&&!e.answer)return"";const p=!!(n&&n.folded),s=(e.dimensions||[]).map((b,X)=>`<div class="mp-it-dim${b.focused?" focus":""}">
      <div class="mp-it-dh"><span class="mp-it-dno">${X+1}</span><span class="mp-it-dlabel">${a(b.label)}</span>${b.focused?'<span class="mp-it-focus">最贴近你的问题</span>':""}${b.confidence?`<span class="mp-it-conf c-${a(b.confidence)}" title="这一维推演的稳定程度，不是这件事发生的概率">把握 ${a(b.confidence)}</span>`:""}</div>
      ${b.plain?`<div class="mp-it-dplain">${a(b.plain)}</div>`:""}
      <div class="mp-it-dtext">${a(b.text)}</div>
      ${b.evidence&&b.evidence.length?`<details class="mp-it-ev"><summary>依据 · ${a(b.evidence.length)} 条盘面事实</summary><div class="mp-it-ev-body">${b.evidence.map(V=>`<span class="mp-it-ev-item">${a(V)}</span>`).join("")}<span class="mp-it-ev-tech">技法：${a(e.technique||e.systemLabel||"")}</span></div></details>`:""}
      ${b.knowledge&&b.knowledge.length?`<div class="mp-it-knowref"><a href="#mp-sec-know">依据与出处 ${b.knowledge.length} 条 →</a>${b.knowledge.some(V=>V.status!=="settled")?'<span class="know-flag">本维有异说或待核实</span>':""}</div>`:""}
      ${b.advice?`<div class="mp-it-adv"><b>建议</b>${a(b.advice)}</div>`:""}
    </div>`).join(""),d=e.outline&&e.outline.length?`<div class="mp-outline"><h3 class="mp-outline-h">一页读懂</h3>${e.outline.map(b=>`<div class="mp-outline-row"><b>${a(b.label)}</b><span>${a(b.text)}</span></div>`).join("")}</div>`:"",c=e.sections||[],m=c.filter(b=>b.kind!=="method"),g=c.filter(b=>b.kind==="method"),x=c.length?`<nav class="mp-toc" aria-label="报告目录">${m.map(b=>`<a href="#mp-sec-${a(b.key)}">${a(b.label)}</a>`).join("")}${g.length?'<a href="#mp-sec-method">方法与出处</a>':""}</nav>`:"",w=e.tables&&e.tables.length?`<div class="mp-tables">${e.tables.filter(b=>Array.isArray(b.rows)&&b.rows.length).map(b=>`<div class="mp-table-wrap">
          <div class="mp-table-h">${a(b.title)}</div>
          <div class="mp-table-scroll"><table class="mp-table">
            <thead><tr>${b.columns.map(X=>`<th scope="col">${a(X)}</th>`).join("")}</tr></thead>
            <tbody>${b.rows.map(X=>`<tr>${X.map((V,M)=>`<td data-label="${a(b.columns[M]||"")}">${a(V)}</td>`).join("")}</tr>`).join("")}</tbody>
          </table></div>
        </div>`).join("")}</div>`:"",f=b=>String(b||"").split(`
`).map(X=>`<div class="mp-it-p">${a(X).replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>")}</div>`).join(""),y=(e.dimensions||[]).reduce((b,X)=>b.concat((X.knowledge||[]).map(V=>({...V,dimLabel:X.label}))),[]),k=Array.isArray(e.facts)?e.facts:[],K={};for(let b=0;b<k.length;b+=1)K[k[b].id]=b+1;const N=b=>{const X=Array.isArray(b.refs)?b.refs.filter(M=>K[M]):[];return X.length?`<div class="mp-it-refs"><a href="#mp-facts">${X.map(M=>K[M]).sort((M,Y)=>M-Y).map(M=>`[${M}]`).join("")}</a> 盘面事实</div>`:""},I=k.length?`<details class="mp-it-sec mp-it-facts" id="mp-facts">
        <summary><span class="mp-it-sh">盘面事实</span><span class="mp-it-mnum">${k.length} 条 · 正文里的 [n] 指这里</span></summary>
        <div class="mp-it-sub">${k.map((b,X)=>`<div class="fact-row"><em class="fact-no">[${X+1}]</em>${b.group===b.label?"":`<em class="fact-g">${a(b.group)}</em>`}<b>${a(b.label)}</b><span>${a(b.value)}</span></div>`).join("")}</div>
      </details>`:"",A=b=>`<div class="mp-it-sec${b.tone?` tone-${a(b.tone)}`:""}" id="mp-sec-${a(b.key)}">
        <h3 class="mp-it-sh">${a(b.label)}${N(b)}</h3>
        <div class="mp-it-stext">${Array.isArray(b.items)&&b.items.length?Ea(b.items):f(b.text)}</div>
      </div>`,_=g.length||y.length?`<details class="mp-it-sec mp-it-method" id="mp-sec-method">
        <summary><span class="mp-it-sh">方法与出处</span><span class="mp-it-mnum">${g.length?`${g.length} 段`:""}${g.length&&y.length?" · ":""}${y.length?`依据 ${y.length} 条`:""} · 怎么算的、哪里没算、口径分歧</span></summary>
        ${y.length?`<div class="mp-it-sub" id="mp-sec-know"><div class="mp-it-sh">依据与出处</div>${y.map(b=>`<div class="know-row"><span class="know-status ${a(b.status)}">${a(b.statusLabel)}</span><span class="know-body"><em class="know-dim">${a(b.dimLabel)}</em><b>${a(b.gist)}</b>${a(b.detail)}${b.source?`<i>出处：${a(b.source)}</i>`:""}${b.note?`<em>注：${a(b.note)}</em>`:""}</span></div>`).join("")}${e.knowledgeNote?`<div class="know-disc">${a(e.knowledgeNote)}</div>`:""}</div>`:""}
        ${g.map(b=>`<div class="mp-it-sub"><div class="mp-it-sh">${a(b.label)}</div><div class="mp-it-stext">${Array.isArray(b.items)&&b.items.length?Ea(b.items):f(b.text)}</div></div>`).join("")}
      </details>`:"",ae=c.length||y.length||k.length?`<div class="mp-it-secs">${m.map(A).join("")}${I}${_}</div>`:"",Z=[e.systemLabel,lt[e.moduleType]||e.moduleType].filter(Boolean),E=e.ask,R=E&&E.question?a(E.question):"",W=E&&(R||E.direction&&E.direction!=="general")?`<div class="mp-it-ask">${R?`<span class="ask-q">问题：${R}</span><span class="ask-sep">｜</span>`:""}<span class="ask-d">询问方向：${a(E.directionLabel||"综合")}</span></div>`:"",$=e.answer?`<div class="mp-it-ans"><b>${R?"先答所问":"先看结论"}</b>${a(e.answer)}</div>`:"",Ue=e.plain?`<div class="mp-it-plain"><b>说人话</b>${a(e.plain)}</div>`:"",Ce=e.followups&&e.followups.length?`<div class="mp-it-fu"><b>还可以这样追问</b><ul>${e.followups.map(b=>`<li>${a(b)}</li>`).join("")}</ul></div>`:"",qe=e.glossary&&e.glossary.length?`<details class="mp-it-gloss"><summary>名词解释（${e.glossary.length} 条）</summary>${e.glossary.map(b=>`<div><span>${a(b.term)}</span>${a(b.plain)}</div>`).join("")}</details>`:"",Le=e.limits&&e.limits.length?`<details class="mp-it-limits"><summary>本插件不回答什么（${e.limits.length} 条）</summary>${e.limits.map(b=>`<div><b>${a(b.title)}</b>${a(b.text)}</div>`).join("")}</details>`:"",P=e.system&&/^(liuyao|meihua|daliuren|qimen|tarot|xiaoliuren)$/.test(e.system)?`<div class="mp-askcopy-row"><button type="button" class="mp-askcopy" data-mp-askcopy="${a(e.system)}">复制问事提示</button><span class="mp-askcopy-hint">把这张盘和你的问题打包成一段提示，粘到任何对话里都能用</span></div>`:"",O=e.guide?`<details class="mp-guide">
      <summary><b>${a(e.guide.title)}</b><span class="mp-guide-sub">数 / 象 / 辞</span></summary>
      <div class="mp-guide-body">
        <p class="mp-guide-lead">${a(e.guide.lead)}</p>
        <ol class="mp-guide-layers">${(e.guide.layers||[]).map(b=>`<li><b>${a(b.name)}<i>${a(b.sub)}</i></b><span>${a(b.text)}</span><em>${a(b.hint)}</em></li>`).join("")}</ol>
        <div class="mp-guide-check"><b>${a(e.guide.check.title)}</b><ol>${(e.guide.check.items||[]).map(b=>`<li>${a(b)}</li>`).join("")}</ol><p>${a(e.guide.check.tail)}</p></div>
        <div class="mp-guide-parts"><b>${a(e.guide.parts.title)}</b><ul>${(e.guide.parts.rows||[]).map(b=>`<li><span>${a(b[0])}</span>${a(b[1])}</li>`).join("")}</ul><p>${a(e.guide.parts.tail)}</p></div>
        <p class="mp-guide-close">${a(e.guide.closing)}</p>
      </div></details>`:"",he=n&&n.noBody?"":r.envelopeHTML(r.envFor(e,n)),ue=e.fullRead&&window.__MP_FULL?window.__MP_FULL.html(e.fullRead):"",ye=`${d}${x}<div class="mp-it-body">${s}</div>${ae}${w}${O}${Ce}${qe}`,Ae=ue?`${ue}<details class="mp-fr-fold"><summary>分维解析、盘面事实与报告目录（原有内容，点开看）</summary>${ye}</details>`:ye;return`<div class="mp-it${p?" folded":""}">
      <button type="button" class="mp-it-head" aria-expanded="${p?"false":"true"}">
        <span class="mp-it-arrow" aria-hidden="true">▾</span>
        <span class="mp-it-title">解析与详解</span>${Z.map(b=>`<span class="mp-it-tag">${a(b)}</span>`).join("")}
        <span class="mp-it-hint">${p?"点击展开":"点击收起"}</span>
      </button>
      <div class="mp-it-wrap">
        ${he}
        ${P}
        ${W}
        ${$}
        ${Ue}
        ${e.lead&&!ue?`<div class="mp-it-lead">${a(e.lead)}</div>`:""}
        ${e.error?`<div class="mp-it-err">这段解读这次没生出来，盘面数据本身是好的${e.errorId?`（编号 ${a(e.errorId)}，反馈时报它）`:""}${window.__MPCompose&&window.__MPCompose.devOn&&window.__MPCompose.devOn()?`<details class="mp-it-errd"><summary>失败原因（只在开发者视图显示）</summary><code>${a(e.error)}</code></details>`:""}</div>`:""}
        ${Ae}
        ${Le}
        <div class="mp-it-dis">${a(e.disclaimer)}</div>
      </div>
    </div>`},r.followupHTML=function(e){if(!e)return"";const n=e.evidence&&e.evidence.length?`<div class="mp-fu-ev">依据：${e.evidence.map(i=>a(i)).join("；")}　置信度：${a(e.confidence||"弱")}</div>`:"";return`<div class="mp-fu${e.ok?"":" miss"}">
      <div class="mp-fu-h">追问 · ${a(e.question)}</div>
      <div class="mp-fu-a">${a(e.answer)}</div>
      ${n}
    </div>`},r.solarLineHTML=function(e){if(!e)return"";const n=e.solarTime||{},i=typeof n.offsetMinutes=="number"?n.offsetMinutes:typeof e.offsetMinutes=="number"?e.offsetMinutes:null;if(i==null||!i)return"";const p=String(n.trueSolarText||e.trueSolarText||"");if(/时辰未知/.test(p))return"";const s=i>0?"+":"−",d=(Math.round(Math.abs(i)*10)/10).toFixed(1),c=/(\d{1,2}:\d{2})/.exec(p),m=String(n.note||""),g=/夏令时/.test(m)?'<b class="mp-solar-dst">已扣夏令时 1 小时</b>':"",x=m?`<details class="mp-solar-why"><summary>怎么算的</summary><div>${a(m)}</div></details>`:"";return`<p class="mp-solar">真太阳时修正 <b>${s}${d} 分</b>${c?`，时柱按 <b>${a(c[1])}</b> 起`:""}${g}${x}<span>（勾掉「真太阳时」就按钟表时间排）</span></p>`},r.envHeadHTML=function(e,n){const i=r.envFor(e,n),p=i?r.envelopeHeadHTML(i):"";return p||r.factHeadHTML(e&&e.factHead)},r.envBodyHTML=function(e,n){return r.envelopeHTML(r.envFor(e,n))},r.resultWithInterpret=function(e,n,i){const p=i&&i.noHead?"":r.envHeadHTML(n,i),s=r.interpretHTML(n,i);return p+(e||"")+s},r.caliberHTML=function(e){const n=e&&Array.isArray(e.switches)?e.switches.filter(g=>g&&g.key):[];if(!n.length)return"";const i=n.filter(g=>!g.error&&g.total>0),p=i.length?`${n.length} 组开关中 ${i.length} 组影响此盘：${i.map(g=>g.short||g.title).join("、")}。`:`本盘对 ${n.length} 组开关都不敏感：换成另一档也不变。`,s=g=>{if(g.error)return`<div class="mp-cdiff-same">未能对照：${a(g.error)}</div>`;if(!g.total)return'<div class="mp-cdiff-same">无变化 · 此盘不受这一开关影响</div>';const x=Array.isArray(g.roots)?g.roots:[];return x.length?`<div class="mp-cdiff-roots">${x.map(w=>`<div class="mp-cdiff-root"><span class="mp-cdiff-k">${a(w.label)}</span><span class="mp-cdiff-from">${a(w.from)}</span><span class="mp-cdiff-arrow" aria-hidden="true">→</span><span class="mp-cdiff-to">${a(w.to)}</span></div>`).join("")}</div>`:`<div class="mp-cdiff-same">无单一根因；逐字段差异 ${Number(g.total)||0} 处</div>`},d=g=>{const x=(Array.isArray(g.views)?g.views:[]).filter(w=>w&&w.changed);return g.error||!g.total||!x.length?"":`<table class="mp-cview"><thead><tr><th scope="col">项</th><th scope="col">${a(g.currentLabel)}</th><th scope="col">${a(g.altLabel)}</th></tr></thead><tbody>`+x.map(w=>`<tr><th scope="row">${a(w.label)}</th><td>${a(w.current)}</td><td>${a(w.alt)}</td></tr>`).join("")+"</tbody></table>"},c=g=>{const x=Array.isArray(g.categories)?g.categories:[];if(g.error||!g.total||!x.length)return"";const w=x.slice(0,6);return`<div class="mp-cdiff-cats">${w.map(f=>`<span class="mp-cdiff-cat">${a(f.name)} ${Number(f.count)||0} 处</span>`).join("")}`+(x.length>w.length?`<span class="mp-cdiff-cat">另 ${x.length-w.length} 类</span>`:"")+"</div>"},m=n.map(g=>`<div class="mp-cdiff-row"><div class="mp-cdiff-h"><b>${a(g.title)}</b><span class="mp-cdiff-count${g.total>0?" on":""}">${g.error?"未能对照":g.total?`${Number(g.total)||0} 处`:"无变化"}</span></div><div class="mp-cdiff-ab"><span class="mp-cdiff-pill now">当前 · ${a(g.currentLabel)}</span><span class="mp-cdiff-arrow" aria-hidden="true">→</span><span class="mp-cdiff-pill alt">换成 · ${a(g.altLabel)}</span></div>${s(g)}${d(g)}${c(g)}</div>`).join("");return`<details class="mp-cdiff" aria-label="口径对照">
      <summary><span class="mp-cdiff-title">口径对照</span><span class="mp-cdiff-lead">${a(p)}</span><span class="mp-cdiff-more">展开逐字差异</span></summary>
      <div class="mp-cdiff-body">${m}
        <div class="mp-cdiff-note">同一组输入、只换一个开关；只列变化字段与根因，不判哪套口径更准，也不改上方盘面。</div>
      </div>
    </details>`},r.handleHTML=function(e){return typeof e!="string"||!e?"":`<section class="mp-handle" aria-label="排盘句柄">
      <span class="mp-handle-title">排盘句柄</span>
      <code class="mp-handle-code" title="${a(e)}">${a(e)}</code>
      <button type="button" class="mp-handle-copy" data-handle-copy="${a(e)}" aria-label="复制排盘句柄">复制句柄</button>
      <span class="mp-handle-hint">追问同一张盘时把它连同增量参数（年份、方向、所问之事）一并交给助手，不必重报出生信息。句柄是编码不是加密，含出生时间与出生地，别公开贴出。</span>
    </section>`},r.revisionHTML=function(e){if(!e||typeof e!="object")return"";const n=Array.isArray(e.applied)?e.applied:[],i=Array.isArray(e.ignored)?e.ignored:[];if(!n.length&&!i.length)return"";const p=n.map(s=>{const d=s.fromDisplay==null?"（未设）":s.fromDisplay;return`<li><span class="k">${a(s.label||s.key)}</span><span class="v"><span class="old">${a(d)}</span> → <span class="new">${a(s.display)}</span></span></li>`}).join("");return`<section class="mp-revise" aria-label="一句话改参">
      <div class="mp-revise-head"><span class="mp-revise-title">一句话改参</span><span class="mp-revise-text">「${a(e.text||"")}」</span></div>
      ${p?`<ul class="mp-revise-list">${p}</ul>`:'<p class="mp-revise-ignored">没有识别到可改的参数，仍按原参数排盘。</p>'}
      ${i.length?`<p class="mp-revise-ignored">未处理：${a(i.join("；"))}</p>`:""}
    </section>`},r.shadowHTML=function(e,n){if(!e||!e.id)return"";const i=[];e.version&&i.push(`版本 <b>${a(e.version)}</b>`),e.baseId&&i.push(`基础指纹 <b>${a(e.baseId)}</b>`),i.push("同参数同 ID");const p=[];e.reproducible===!1&&p.push(`不可复算：${a(e.reason||"参数不足")}`);const s=e.reproducible===!0&&e.asOfPinned===!1&&(e.system==="bazi"||e.system==="ziwei")?'<div class="mp-shadow-hint">未固定 asOf：流年 / 流月随「此刻」变化；要逐字比对请在输入里固定 asOf。</div>':"",d=n&&n.sameId!==!1&&(n.versionChanged||Number(n.total)>0);let c="";if(d){const m=Number(n.total)||0,g=a(n.fromVersion||"—"),x=a(n.toVersion||e.version||"—"),w=Array.isArray(n.roots)?n.roots:[],f=w.slice(0,8),y=f.length?`<div class="mp-cdiff-roots">${f.map(N=>`<div class="mp-cdiff-root"><span class="mp-cdiff-k">${a(N.label)}</span><span class="mp-cdiff-from">${a(N.from)}</span><span class="mp-cdiff-arrow" aria-hidden="true">→</span><span class="mp-cdiff-to">${a(N.to)}</span></div>`).join("")}`+(w.length>f.length?`<div class="same">另 ${w.length-f.length} 处根因</div>`:"")+"</div>":`<div class="same">${m?"无单一根因；逐字段变化 "+m+" 处":"字段 0 处变化：同一张盘跨版本逐字一致"}</div>`,k=Array.isArray(n.categories)?n.categories:[],K=k.length?`<div class="mp-cdiff-cats">${k.slice(0,6).map(N=>`<span class="mp-cdiff-cat">${a(N.name)} ${Number(N.count)||0} 处</span>`).join("")}`+(k.length>6?`<span class="mp-cdiff-cat">另 ${k.length-6} 类</span>`:"")+"</div>":"";c=`<details class="mp-shadow-diff"${m>0?" open":""}>
        <summary><b>与上次同盘比对</b><span class="tag">${g} → ${x} · ${m?`${m} 处变化`:"0 处变化"}</span></summary>
        ${y}${K}
        <div class="note">同一 baseId（同一组归一化参数）的两次结果；只比盘面字段，不含摘要、解析与古籍等文本层。</div>
      </details>`}return`<section class="mp-shadow" aria-label="影子盘">
      <div class="mp-shadow-head"><span class="mp-shadow-title">影子盘</span><code class="mp-shadow-id">${a(e.id)}</code>
        <button type="button" class="mp-shadow-copy" data-shadow-copy="${a(e.id)}" aria-label="复制影子盘 ID">复制 ID</button></div>
      <div class="mp-shadow-meta">${i.join('<span aria-hidden="true">·</span>')}</div>
      ${p.map(m=>`<div class="mp-shadow-warn">⚠ ${m}</div>`).join("")}
      ${s}
      ${c}
    </section>`},r.shadowTrack=function(e){const n=window.Engine||window.__PP&&window.__PP.Engine;if(!n||!n.shadowSnapshot||!n.shadowDiff)return null;let i=null;try{i=n.shadowSnapshot(e)}catch{return null}if(!i||!i.shadow||!i.shadow.baseId)return null;const p="mp-shadow-v1";let s={};try{const m=window.localStorage?window.localStorage.getItem(p):null,g=m?JSON.parse(m):{};g&&typeof g=="object"&&!Array.isArray(g)&&(s=g)}catch{s={}}const d=s[i.shadow.baseId];let c=null;if(d)try{c=n.shadowDiff(d,i)}catch{c=null}i.at=Date.now(),s[i.shadow.baseId]=i;try{const m=Object.keys(s);if(m.length>24){m.sort((g,x)=>(Number(s[g]&&s[g].at)||0)-(Number(s[x]&&s[x].at)||0));for(const g of m.slice(0,m.length-24))delete s[g]}window.localStorage&&window.localStorage.setItem(p,JSON.stringify(s))}catch{}return c};const qt="dsh-metaphysics/profiles-v1",za=24,Va=16,St=40,hn=60,Xa=["bazi","ziwei","liuyao","tarot","meihua","daliuren","hepan","qimen","almanac","zeri","chenggu","xiaoliuren","star","mbti","trend","fengshui","name","convert"];r.PROF_KEY=qt,r.PROF_MAX=za,r.PROF_KINDS=Xa;const bn={bazi:"八字",ziwei:"紫微",liuyao:"六爻",tarot:"塔罗",meihua:"梅花",daliuren:"六壬",hepan:"合盘",qimen:"奇门",almanac:"黄历",zeri:"择日",chenggu:"称骨",xiaoliuren:"小六壬",star:"星座",mbti:"人格",trend:"人生K线",fengshui:"风水",name:"起名",convert:"农历"};r.profKindLabel=e=>bn[e]||String(e||"");const Ee=e=>typeof e=="string";function ct(e){if(!e||typeof e!="object"||Array.isArray(e)||!Ee(e.id)||!e.id||e.id.length>40||!Ee(e.kind)||Xa.indexOf(e.kind)<0)return null;const n=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(e.date||""));if(!n)return null;const i=Number(n[1]),p=Number(n[2]),s=Number(n[3]);if(p<1||p>12||s<1||s>new Date(i,p,0).getDate())return null;const d=Ee(e.time)&&/^([01]?\d|2[0-3]):[0-5]\d$/.test(e.time)?e.time:"";return{id:e.id,kind:e.kind,label:Ee(e.label)?e.label.slice(0,Va):"",date:e.date,time:e.hourUnknown===!0?"":d,hourUnknown:e.hourUnknown===!0,trueSolar:e.trueSolar!==!1,lateZi:e.lateZi!==!1,gender:e.gender==="male"||e.gender==="female"?e.gender:"",address:Ee(e.address)?e.address.slice(0,St):"",note:Ee(e.note)?e.note.slice(0,hn):"",pinned:e.pinned===!0,createdAt:Number(e.createdAt)||0,lastUsedAt:Number(e.lastUsedAt)||0,uses:Number(e.uses)||0}}function mt(){try{const e=window.localStorage?window.localStorage.getItem(qt):null,n=e?JSON.parse(e):[];return Array.isArray(n)?n:[]}catch{return[]}}function Wa(e){return e.slice().sort((n,i)=>(i.pinned?1:0)-(n.pinned?1:0)||(i.lastUsedAt||i.createdAt||0)-(n.lastUsedAt||n.createdAt||0)||(i.createdAt||0)-(n.createdAt||0))}r.profilesLoad=function(){const e=[],n=Object.create(null);for(const i of mt()){const p=ct(i);p&&!n[p.id]&&(n[p.id]=1,e.push(p))}return Wa(e)},r.profilesSave=function(e){const n=Wa(Array.isArray(e)?e.slice(0,za):[]);try{return window.localStorage?(window.localStorage.setItem(qt,JSON.stringify(n)),!0):!1}catch{return!1}};let Pa=0;r.profilesNewId=function(){const e=Object.create(null);for(const i of r.profilesLoad())e[i.id]=1;let n;do n=`p${Date.now().toString(36)}${(Pa++).toString(36)}`;while(e[n]);return n},r.profilesPut=function(e){const n=ct(Object.assign({id:r.profilesNewId(),createdAt:Date.now(),lastUsedAt:Date.now()},e));if(!n)return{ok:!1,list:r.profilesLoad()};const i=r.profilesLoad(),p=i.findIndex(s=>s.id===n.id);if(p>=0){const s=i[p];n.createdAt=s.createdAt||n.createdAt,n.lastUsedAt=s.lastUsedAt,n.uses=s.uses,n.pinned=s.pinned,i.splice(p,1,n)}else i.push(n);if(i.length>za){const s=i.slice().sort((m,g)=>(m.lastUsedAt||m.createdAt)-(g.lastUsedAt||g.createdAt)),d=s.find(m=>m.id!==n.id)||s[0],c=i.indexOf(d);c>=0&&i.splice(c,1)}return r.profilesSave(i)?{ok:!0,list:Wa(i),item:n}:{ok:!1,list:r.profilesLoad()}},r.profilesRemove=function(e){const n=r.profilesLoad().filter(i=>i.id!==e);return r.profilesSave(n)?n:r.profilesLoad()},r.profilesPin=function(e){const n=r.profilesLoad().map(i=>i.id===e?Object.assign({},i,{pinned:!i.pinned}):i);return r.profilesSave(n)?Wa(n):r.profilesLoad()},r.profilesTouch=function(e){let n=!1;const i=r.profilesLoad().map(p=>p.id!==e?p:(n=!0,Object.assign({},p,{lastUsedAt:Date.now(),uses:(p.uses||0)+1})));return n?r.profilesSave(i)?Wa(i):r.profilesLoad():i};const Gt=864e5;function Ja(e){const n=Number(e)||0;if(!n)return"未排过";const i=Math.floor((Date.now()-n)/Gt);if(i<=0)return"今天排过";if(i===1)return"昨天排过";if(i<30)return`${i} 天前排过`;const p=new Date(n);return`${p.getFullYear()}-${String(p.getMonth()+1).padStart(2,"0")}-${String(p.getDate()).padStart(2,"0")} 排过`}r.profilesAgo=Ja;const Mt="dsh-metaphysics/cases-v1",Qa=480,Nt=["pending","hit","miss","void"],da={pending:"待验",hit:"应验",miss:"未应",void:"作废"},Zt=120;r.CASE_KEY=Mt,r.CASE_MAX=Qa,r.CASE_STATUS=Nt,r.caseStatusLabel=e=>da[e]||da.pending;function ja(e){if(!e||typeof e!="object"||Array.isArray(e)||!Ee(e.id)||!e.id||e.id.length>64)return null;const n=e.entry;if(!n||typeof n!="object"||Array.isArray(n)||!Ee(n.kind)||Xa.indexOf(n.kind)<0||!Ee(n.date)&&!Ee(n.time)&&!Ee(n.question))return null;const i=Number(e.at||n.at)||0;return i?{id:e.id,at:i,status:Nt.indexOf(e.status)>=0?e.status:"pending",note:Ee(e.note)?e.note.slice(0,Zt):"",question:Ee(n.question)?n.question.slice(0,80):"",entry:n}:null}function et(){try{const e=window.localStorage?window.localStorage.getItem(Mt):null,n=e?JSON.parse(e):[];return Array.isArray(n)?n:[]}catch{return[]}}function Ta(e){if(!window.localStorage)return!1;try{return window.localStorage.setItem(Mt,JSON.stringify(e.slice(0,Qa))),!0}catch{return!1}}r.casesSave=Ta,r.casesLoad=function(){return et().map(ja).filter(Boolean).sort((e,n)=>n.at-e.at||(e.id<n.id?1:-1))},r.casesNewId=function(){const e={};et().forEach(i=>{i&&i.id&&(e[i.id]=1)});let n="";for(let i=0;i<8&&(n="c"+Date.now().toString(36)+Math.floor(Math.random()*1296).toString(36),!!e[n]);i+=1);return n},r.casesAdd=function(e,n){const i=n||{};if(!e||typeof e!="object"||Array.isArray(e))return{ok:!1,list:r.casesLoad()};const p=r.casesLoad(),s=Number(e.at)||Date.now();if(p.some(g=>g.at>s-6e4&&r.sameEntry(g.entry,e)))return{ok:!0,dup:!0,list:r.casesLoad()};const c=ja({id:r.casesNewId(),at:s,status:i.status||"pending",note:i.note||"",entry:e});if(!c)return{ok:!1,list:r.casesLoad()};const m=[c].concat(p.filter(g=>g.id!==c.id)).slice(0,Qa);return Ta(m)?{ok:!0,item:c,list:m}:{ok:!1,list:r.casesLoad()}},r.casesSetStatus=function(e,n){if(Nt.indexOf(n)<0)return r.casesLoad();const i=et().map(ja).filter(Boolean).map(p=>p.id===e?Object.assign({},p,{status:n}):p);return Ta(i)?i:r.casesLoad()},r.casesRemove=function(e){const n=et().map(ja).filter(Boolean).filter(i=>i.id!==e);return Ta(n)?n:r.casesLoad()},r.casesExport=function(e){return(Array.isArray(e)?e:r.casesLoad()).map(i=>JSON.stringify({id:i.id,at:i.at,atISO:new Date(i.at).toISOString(),kind:i.entry.kind,label:Ee(i.entry.label)?i.entry.label:"",question:i.question,status:i.status,note:i.note,params:i.entry})).join(`
`)};const xn=/^(\d{4})-(\d{2})-(\d{2})$/,At=/^(\d{1,2}):(\d{2})(:\d{2})?$/;function vn(e){const n=Ee(e)&&xn.exec(e.trim());return n?n[2]+"-"+n[3]:""}function Tt(e){const n=Ee(e)&&At.exec(e.trim());return n?n[1]+":00":""}r.casesExportMasked=function(e){return(Array.isArray(e)?e:r.casesLoad()).map(i=>{const p=i.entry||{},s={};return Object.keys(p).forEach(d=>{if(d!=="address"){if(d==="date"){const c=vn(p[d]);c&&(s.date=c);return}if(d==="time"){const c=Tt(p[d]);c&&(s.time=c);return}d!=="question"&&(s[d]=p[d])}}),JSON.stringify({id:i.id,kind:p.kind||"",label:Ee(p.label)?p.label:"",status:i.status,note:"",params:s})}).join(`
`)},r.casesMigrate=function(e){const n=Array.isArray(e)?e:[];if(!n.length)return{added:0,list:r.casesLoad()};const i=et().map(ja).filter(Boolean),p={};i.forEach(d=>{p[d.id]=1});let s=0;for(let d=0;d<n.length;d+=1){const c=n[d];if(!c||typeof c!="object"||!Ee(c.kind))continue;const m=Number(c.at)||0,g=`h-${m||"0"}-${d}-${c.kind}`;if(p[g])continue;const x=ja({id:g,at:m||Date.now(),status:"pending",entry:c});x&&(p[g]=1,i.push(x),s+=1)}return s&&Ta(i.sort((d,c)=>c.at-d.at)),{added:s,list:r.casesLoad()}};const yn={male:"♂",female:"♀"};r.profilesHTML=function(e,n){const i=n||{},p=(Array.isArray(e)?e:[]).map(d=>{const c=ct(d);if(!c)return"";const m=[c.date,c.hourUnknown?"时辰未知":c.time,c.address].filter(Boolean).join(" "),g=i.editingId&&c.id===i.editingId,x=i.armedDel&&c.id===i.armedDel;return`<div class="mp-prof-card${c.pinned?" pinned":""}${g?" editing":""}" data-id="${a(c.id)}">
        <button type="button" class="mp-prof-use" data-mp-prof="use" data-id="${a(c.id)}"
          title="${a(`用「${c.label||c.kind}」的出生信息直接排盘`)}">
          <span class="mp-prof-nm">${a(c.label||"未命名")}${c.gender?`<i class="sx">${yn[c.gender]||""}</i>`:""}</span>
          <span class="mp-prof-sys">${a(r.profKindLabel?r.profKindLabel(c.kind):c.kind)}</span>
          <span class="mp-prof-bd">${a(m)}</span>
          <span class="mp-prof-at">${a(Ja(c.lastUsedAt||c.createdAt))}${c.uses?` · ${c.uses} 次`:""}${c.pinned?" · 置顶":""}</span>
        </button>
        <span class="mp-prof-ops">
          <button type="button" data-mp-prof="pin" data-id="${a(c.id)}" class="${c.pinned?"on":""}"
            aria-pressed="${c.pinned?"true":"false"}" title="置顶这张档案">${c.pinned?"已置顶":"置顶"}</button>
          <button type="button" data-mp-prof="edit" data-id="${a(c.id)}" title="把这张档案读回输入框，改完再存">改名</button>
          <button type="button" data-mp-prof="del" data-id="${a(c.id)}" class="${x?"on":""}"
            title="${x?"再点一次就从本机删除这张档案":"从本机删除这张档案（点两次确认）"}">${x?"确认删除":"删除"}</button>
        </span>
      </div>`}).join(""),s=p?`<div class="mp-prof-list">${p}</div>`:'<p class="mp-prof-empty">还没有存过命盘。填好出生信息，给这张盘起个称呼，点「存为我的命盘」——下次进来一点就出盘，不必重报。</p>';return`<section class="mp-prof" aria-label="我的命盘">
      <div class="mp-prof-h"><b>我的命盘</b><span class="mp-prof-sub">只存本机 · 不上传${e&&e.length?` · ${e.length}/${za}`:""}</span></div>
      ${s}
      ${i.bar||""}
    </section>`},r.profilesBarHTML=function(e){const n=e||{};return`<div class="mp-prof-bar">
        <input class="mp-prof-name" type="text" maxlength="${Va}" placeholder="称呼，如「我」「妈妈」" aria-label="档案称呼" value="${a(n.name||"")}">
        <button type="button" data-mp-prof="put"${n.canAdd===!1?" disabled":""}>${a(n.editingId?"更新这张档案":"存为我的命盘")}</button>
        ${n.editingId?'<button type="button" class="ghost" data-mp-prof="cancel">取消改名</button>':""}
        <span class="mp-prof-tip">${a(n.tip||(n.editingId?"改完出生信息或称呼，点「更新这张档案」覆盖原档。":"存的是出生时间与出生地这些输入，不是结果。"))}</span>
      </div>`},r.profEvent=function(e){let n=e&&e.closest?e.closest("[data-mp-prof]"):null;if(!n)return null;const i=n.getAttribute("data-mp-prof");return n.tagName==="BUTTON"&&n.disabled?null:{action:i,id:n.getAttribute("data-id")||"",name:n}};const Hn=["bazi","trend"],wn=["bazi","ziwei","liuyao","meihua","daliuren","qimen","hepan","chenggu","trend","fengshui","name","xiaoliuren"];r.profUsable=function(e){return!e||typeof e!="object"?!1:e.hourUnknown===!0||e.time?!0:wn.indexOf(String(e.kind||""))<0},r.profFromForm=function(e,n,i){const p=e||{},s=p.hourUnknown===!0&&Hn.indexOf(String(p.kind||""))>=0;return!s&&!/^([01]?\d|2[0-3]):[0-5]\d$/.test(String(p.time||"").trim())?null:ct(Object.assign({id:i||r.profilesNewId(),kind:String(p.kind||""),label:String(n||"").trim().slice(0,Va)||(r.profKindLabel?r.profKindLabel(p.kind):String(p.kind||"")),date:String(p.date||""),time:String(p.time||""),hourUnknown:s,gender:String(p.gender||""),address:String(p.address||""),trueSolar:p.trueSolar!==!1,lateZi:p.lateZi!==!1,pinned:!1,createdAt:Date.now(),lastUsedAt:0,uses:0}))},r.traceHTML=function(e,n,i){if(!Array.isArray(e)||!e.length)return"";const p={liuyao:"六爻",bazi:"八字",ziwei:"紫微",qimen:"奇门",daliuren:"大六壬"}[n]||"命盘",s=e.map(g=>g&&g.field).filter(Boolean).join(" → "),d=typeof i=="string"?i:"",c=(g,x)=>{const w=String(g??"");return w.length>x?`${w.slice(0,x)}…`:w},m=e.map((g,x)=>{const w=Array.isArray(g.inputs)?g.inputs:[];return`<details class="mp-trace-step"${x===0?" open":""}>
        <summary><span class="mp-trace-no">${x+1}</span><span class="mp-trace-field">${a(g.field)}</span><span class="mp-trace-res">${a(c(g.result,44))}</span></summary>
        <div class="mp-trace-detail">
          <div class="mp-trace-rule"><b>规则</b>${a(g.rule)}</div>
          ${w.length?`<dl class="mp-trace-inputs">${w.map(f=>`<dt>${a(f.label)}</dt><dd>${a(f.value)}</dd>`).join("")}</dl>`:""}
          <div class="mp-trace-result"><b>结果</b>${a(g.result)}</div>
          ${g.source?`<div class="mp-trace-src"><b>出处</b>${a(g.source)}</div>`:""}
        </div>
      </details>`}).join("");return`<button type="button" class="mp-trace-card" data-trace-open aria-haspopup="dialog" aria-controls="mp-trace-layer">
        <span class="mp-trace-title">推导链</span><span class="mp-trace-flow">${a(s)}</span><span class="mp-trace-count">${e.length} 层 · 查看</span>
      </button>
      <div class="mp-trace-layer" id="mp-trace-layer" data-trace-layer aria-hidden="true">
        <div class="mp-trace-back" data-trace-close></div>
        <aside class="mp-trace-drawer" role="dialog" aria-modal="true" aria-labelledby="mp-trace-title">
          <div class="mp-trace-head">
            <div><b id="mp-trace-title">推导链 · ${a(p)}</b><span>${e.length} 层 · 每层给出规则、输入、结果与出处；只读，不重算</span></div>
            ${d?'<button type="button" class="mp-trace-copy" data-trace-copy aria-label="复制整条推导链的 Markdown">复制 Markdown</button>':""}
            <button type="button" class="mp-trace-close" data-trace-close aria-label="关闭推导链">✕</button>
          </div>
          <div class="mp-trace-body">${m}</div>
          ${d?`<textarea class="mp-trace-md" data-trace-md readonly hidden>${a(d)}</textarea>`:""}
        </aside>
      </div>`},r.almanacHTML=function(e){if(!e||!e.meta)return r.quickHTML(e);const n=e.ganzhi||{},i=e.dayGod||null,p=(I,A)=>(I||[]).map(_=>`<span class="mp-al-chip${A?` ${A}`:""}">${a(_)}</span>`).join(""),s=(I,A)=>A?`<div class="mp-al-cell"><em>${a(I)}</em><b>${a(A)}</b></div>`:"",d=e.xiu?`${e.xiu.name}宿（${e.xiu.luck}·${e.xiu.zheng}·${e.xiu.animal}）`:"",c=e.nayin&&e.nayin.day?e.nayin.day.name:"",m=e.chong?`${e.chong.text}${e.chong.sha?` ${e.chong.sha}`:""}`:"",g=(e.hours||[]).map(I=>`<span class="mp-al-hour ${I.luck==="吉"?"good":"bad"}"${I.advice?` title="${a(I.advice)}"`:""}><i>${a(I.zhi)}</i><em>${a((I.ganZhi||"").slice(0,1))}</em><b>${a(I.shen||"")}</b><u>${a(I.luck||"")}</u></span>`).join(""),x=(e.hours||[]).filter(I=>I.advice).map(I=>`${a(I.zhi)}时·${a(I.advice)}`).join("　"),w=x?`<div class="mp-al-row mp-al-adv"><em>时辰倾向</em><span class="mp-al-adv-txt">${x}</span></div>`:"",f=e.positions||{},y=(I,A)=>A?`<span class="mp-al-chip">${a(I)}·${a(typeof A=="string"?A:A.dir||"")}</span>`:"",k=e.lucky||{},K=i?`<span class="mp-al-badge ${i.luck==="吉"?"good":"bad"}">${a(i.name)}·${a(i.type)}·${a(i.luck)}</span>`:"";let N="";if(Array.isArray(e.monthGrid)&&e.monthGrid.length){const I=A=>{const _=A.holiday||null,ae=A.weekday==="日"||A.weekday==="六",Z=["mp-al-mcell"];A.date===e.meta.date&&Z.push("today"),_?Z.push(_.status==="休"?"rest":"work"):ae&&Z.push("weekend"),A.term&&Z.push("term");const E=[];A.term&&E.push(`<i class="term">${a(A.term.name)}</i>`),_&&E.push(`<i class="${_.status==="休"?"rest":"work"}">${_.status}·${a(_.label)}</i>`),A.festivals&&A.festivals.length&&E.push(`<i class="fest">${a(A.festivals.map($=>$.name).join("、"))}</i>`);const R=[`${A.date}　星期${A.weekday}`,`农历${A.lunarText}`,`建除 ${A.zhiXing}日`,_?_.status==="休"?`休：${_.label}（第${_.dayIndex}/${_.totalDays}天）`:`班：${_.label}调休`:"",A.festivals&&A.festivals.length?`习俗：${A.festivals.map($=>$.custom).join("；")}`:"",A.term?`节气：${A.term.name}`:""].filter(Boolean).join(`
`),W=A.date.slice(8);return`<div class="${Z.join(" ")}" title="${a(R)}"><b>${a(Number(W))}</b><span>${a(A.lunarText.slice(2))}</span>${E.length?`<em>${E.join("")}</em>`:""}</div>`};N=`<div class="mp-al-month"><div class="mp-al-month-head">${a(e.meta.date.slice(0,7))}　月历</div><div class="mp-al-month-grid">${e.monthGrid.map(I).join("")}</div></div>`}return`<section class="mp-al" aria-label="黄历">
      <div class="mp-al-h"><b>${a(e.meta.date||"")}</b><i>${a(e.meta.weekday||"")}　${a((e.lunar||{}).text||"")}</i></div>
      ${N}
      <div class="mp-al-gz">${a(n.year||"")}年　${a(n.month||"")}月　${a(n.day||"")}日　属${a(n.shengXiao||"")}　建除 ${a(e.zhiXing||"")}日　${K}</div>
      <div class="mp-al-yiji">
        <div class="mp-al-col"><em>宜</em><div class="mp-al-chips">${p(e.yi)}</div></div>
        <div class="mp-al-col"><em>忌</em><div class="mp-al-chips">${p(e.ji)}</div></div>
      </div>
      <div class="mp-al-grid">${s("二十八宿",d)}${s("日柱纳音",c)}${s("胎神",e.taiShen)}${s("冲煞",m)}</div>
      <div class="mp-al-row"><em>吉神方位</em><div class="mp-al-chips">${y("喜神",f.xiShen)}${y("财神",f.caiShen)}${y("福神",f.fuShen)}${y("阳贵",f.yangGui)}${y("阴贵",f.yinGui)}</div></div>
      <div class="mp-al-row"><em>时刻吉凶</em><div class="mp-al-hours">${g}</div></div>
      ${w}
      <div class="mp-al-row"><em>吉配生肖</em><div class="mp-al-chips">${k.liuhe?`<span class="mp-al-chip">六合·${a(k.liuhe)}</span>`:""}${p(k.sanhe||[])}</div></div>
      ${e.dailyHexagram?`<div class="mp-al-hex">每日一卦：<b>${a(e.dailyHexagram.name)}</b>　${a(e.dailyHexagram.meaning||"")}</div>`:""}
      <div class="mp-al-note">${a(e.meta&&e.meta.scope||"")}</div>
    </section>`};const ut=" liuyao tarot meihua daliuren qimen xiaoliuren ",Rn=" almanac zeri convert star wuyunliuqi ",at={cast:"先看卦名或牌名——事情此刻的样子；再看动爻、正逆位，变化在那里。",person:"先找「你」那一格（日主、命宫或主质）；再看被强调的字或星。",day:"先看今天值什么，再看宜忌那几栏。"};r.plainHTML=function(e){if(!e||e.system==="taiyi"||e.system==="qian"||e.system==="guanyin")return"";const n=e.brief&&e.brief.lead||"";if(!n)return"";const i=" "+String(e.system||"")+" ",p=ut.indexOf(i)>=0?at.cast:Rn.indexOf(i)>=0?at.day:at.person;return'<div class="mp-pl"><p class="mp-pl-lead">'+a(n)+'</p><p class="mp-pl-how">'+a(p)+"</p></div>"},r.taiyiHTML=function(e){if(!e||!e.taiyi||!e.meta)return"";const n=e.taiyi,i=e.wenchang||{},p=e.shiji||{},s=e.jishen||{},d=e.suan||{},c=e.jiang||{},m=e.geju||{},x=[[9,"巽"],[2,"离"],[7,"坤"],[4,"震"],[5,"中"],[6,"兑"],[3,"艮"],[8,"坎"],[1,"乾"]].map(X=>{const V=X[0],M=X[1],Y=n.palace===V,Ne=i.num===V,D=p.palace===V,$e=(Y?'<i class="mp-ty-mark">太乙</i>':"")+(D?'<i class="mp-ty-mark s">始击</i>':"")+(Ne?'<i class="mp-ty-mark w">文昌</i>':"");return`<div class="mp-ty-cell${Y?" on":""}${M==="中"?" mid":""}"><b>${a(M)}</b><em>${V}</em>${$e}</div>`}).join(""),w=e.scope&&e.scope.notCovered||[],f=e.month||{},y=e.day||{},k=e.hour||{},K=f.taiyi&&f.taiyi.palaceName||"",N=String(f.taiyi&&f.taiyi.unitInPalace||""),I=f.mu?f.mu.pos+"（"+f.mu.god+"）":"",A=f.jishen&&f.jishen.branch||"",_=y.taiyi&&y.taiyi.palaceName||"",ae=String(y.taiyi&&y.taiyi.unitInPalace||""),Z=y.mu?y.mu.pos+"（"+y.mu.god+"）":"",E=y.jishen&&y.jishen.branch||"",R=k.taiyi&&k.taiyi.palaceName||"",W=String(k.taiyi&&k.taiyi.unitInPalace||""),$=k.jishen&&k.jishen.branch||"",Ue=e.jixiong||{},Ce=e.verdict||{},qe=Ce.grade||Ue.grade||"xiong",Le=Ce.label||Ue.label||"凶",S=e.shenjiang||{},P=S.rows?`${S.stem}日、${S.day?"昼贵":"夜贵"}起${S.startBranch}${S.dir>0?"顺":"逆"}行；吉神下：${(S.goods||[]).join("、")||"无"}；凶神下：${(S.bads||[]).join("、")||"无"}`:"未排",O=Ue.grade||"xiong",he=Ue.label||"凶",ue=e.gate&&e.gate.gate||"",ye={掩:"客方的目和太乙挤在同一格",击:"始击挨在太乙左右",格:"太乙和始击隔一格正面对上",对:"文昌从对面顶过来",提:"客大将和文昌挤在一格",迫:"有将贴得太近，就在太乙前后一格",囚:"有将被关在太乙那一格里",关:"主客两边的人撞在一处"},Ae=(m.list||[]).map(X=>{const V=String(X).charAt(0);return ye[V]?V+"——"+ye[V]:String(X)}),b=O==="xiong"?`太乙站在${n.palaceName}宫（${n.dir}），值${ue}门，判凶：主客两边有几样撞到了一起。`:O==="daji"?`太乙站在${n.palaceName}宫（${n.dir}），值${ue}门，判大吉：位置和数都顺，门也在吉道上。`:O==="buhe"?`太乙站在${n.palaceName}宫（${n.dir}），值${ue}门，判不和：位置不冲突，但数上不合。`:`太乙站在${n.palaceName}宫（${n.dir}），值${ue}门，判吉：位置不冲突。`;return`<section class="mp-ty" aria-label="太乙神数">
      <div class="mp-ty-h">
        <span class="mp-ty-y">${a(String(e.meta.year))} 年</span>
        <span class="mp-ty-j">${a(e.meta.dunText||"")}${a(String(e.meta.ju))}局</span>
        <span class="mp-ty-m">太乙临 ${a(n.palaceName||"")} 宫</span>
        <span class="mp-ty-m">${a(ue)}</span>
      </div>
      <div class="mp-ty-g">${x}</div>
      <div class="mp-ty-plain">
        <p class="mp-ty-lead">${a(b)}</p>
        <p>先看太乙落在哪一格——那是「主」这一年的位置，整张盘围着它转。</p>
        <p>${a(ue)}门一值三十年，管的是这三十年的大环境，不是今年单一年的事。</p>
        <p>判${a(he)}，是因为${a(Ae.length?Ae.join("；"):"八种位置关系一个都没犯")}。</p>
        <p class="mp-ty-close">这一层只摆位置和数，不回答事情成不成；想看每一步怎么来的，展开下面的细目。</p>
      </div>
      <details class="mp-ty-det">
        <summary>细目（想核对推导再展开）</summary>
        <div class="mp-ty-sec"><em>太乙</em>第 ${a(String(n.palace||""))} 宫（${a(n.dir||"")}），三年里的第 ${a(String(n.yearInPalace||""))} 年，${a(n.li||"")}</div>
        <div class="mp-ty-sec"><em>八门</em>${a(ue)}　八门三十年一转，1954 年从休门起</div>
        <div class="mp-ty-sec"><em>文昌</em>${a(i.pos||"")}（${a(i.god||"")}，${a(i.palaceName||"")}宫）　十八年一周</div>
        <div class="mp-ty-sec"><em>定目</em>${a(e.dingmu&&e.dingmu.pos||"")}（${a(e.dingmu&&e.dingmu.god||"")}）　<em>三基</em>君${a(e.sanji&&e.sanji.jun||"")} 臣${a(e.sanji&&e.sanji.chen||"")} 民${a(e.sanji&&e.sanji.min||"")}</div>
        <div class="mp-ty-sec"><em>五福</em>${a(e.wufu&&e.wufu.palaceName||"")}宫　<em>大游</em>${a(e.dayou&&e.dayou.palaceName||"")}宫　<em>十精</em>天乙${a(e.shijing&&e.shijing.tianyi||"")} 地乙${a(e.shijing&&e.shijing.diyi||"")} 直符${a(e.shijing&&e.shijing.zhifu||"")}</div>
        <div class="mp-ty-sec"><em>数和</em>主算 ${a(e.heshu&&e.heshu.zhu&&e.heshu.zhu.text||"")}　客算 ${a(e.heshu&&e.heshu.ke&&e.heshu.ke.text||"")}</div>
        <div class="mp-ty-sec"><em>月计</em>太乙在 ${a(K)} 宫（第 ${a(N)} 月）　天目 ${a(I)}　计神 ${a(A)}</div>
        <div class="mp-ty-sec"><em>日计</em>太乙在 ${a(_)} 宫（第 ${a(ae)} 日）　天目 ${a(Z)}　计神 ${a(E)}</div>
        <div class="mp-ty-sec"><em>时计</em>太乙在 ${a(R)} 宫（第 ${a(W)} 时）　计神 ${a($)}</div>
        <div class="mp-ty-sec"><em>吉凶</em><b class="mp-ty-jx ${a(qe)}">${a(Le)}</b> ${a(e.jixiong&&e.jixiong.text||"")}</div>
        <div class="mp-ty-sec"><em>神将</em>${a(P)}</div>
        <div class="mp-ty-sec"><em>计神</em>${a(s.branch||"")}（${a(s.god||"")}）　<em>始击</em>${a(p.pos||"")}（${a(p.god||"")}，${a(p.palaceName||"")}宫）</div>
        <div class="mp-ty-sec"><em>主算</em>${a(String(d.zhu||""))}　主大将${a(c.zhuDaName||"")}宫　主参将${a(c.zhuCanName||"")}宫</div>
        <div class="mp-ty-sec"><em>客算</em>${a(String(d.ke||""))}　客大将${a(c.keDaName||"")}宫　客参将${a(c.keCanName||"")}宫</div>
        <div class="mp-ty-sec"><em>格局</em>${m.list&&m.list.length?a(m.list.join("；")):"四将不相犯，没有掩、迫、囚、格、关"}</div>
        <div class="mp-ty-sec"><em>积年</em>${a(String(e.meta.jinian||""))}　残年 ${a(String(e.meta.rest360||""))}　${a(e.year?e.year.jiName:"")}${a(e.year?String(e.year.jiYear):"")}年　${a(e.year?e.year.yuanName:"")}第 ${a(e.year?String(e.year.yuanYear):"")} 年</div>
        <div class="mp-ty-note">算到太乙、八门、文昌、计神、始击、主客算与四将、五种格局；${a(w.join("、"))}未收录，盘上不显示。将落中五时只标数不加宫名。</div>
      </details>
    </section>`},r.wuyunliuqiHTML=function(e){if(!e||!e.zhongyun||!e.year)return"";const n=e.zhongyun,i=e.current||{},p=[];e.special&&e.special.taiYi&&p.push("太乙天符"),e.special&&e.special.tianFu&&!e.special.taiYi&&p.push("天符"),e.special&&e.special.suiHui&&!e.special.taiYi&&p.push("岁会"),e.special&&e.special.tongTianFu&&p.push("同天符"),e.special&&e.special.tongSuiHui&&p.push("同岁会");const s=(c,m)=>(c||[]).map(g=>{const x=m?g.qi:g.name,w=m?!!(i.keQi&&i.keQi.qi===g.qi):!!(i.keYun&&i.keYun.name===g.name),f=m?g.sitian?"司天":g.zaiquan?"在泉":"":g.taiShao||"";return`<div class="mp-wl-step${w?" on":""}"><span class="mp-wl-no">${g.no}</span><span>${a(x||"")}</span><span class="mp-wl-tg">${a(f)}</span><span class="mp-wl-tm">${a(g.startTime||"")}—${a(g.endTime||"")}</span></div>`}).join(""),d=p.map(c=>`<span class="mp-wl-tag on">${a(c)}</span>`).join("");return`<section class="mp-wl" aria-label="五运六气">
      <div class="mp-wl-h">
        <span class="mp-wl-y">${a(e.year.ganzhi)}</span>
        <span class="mp-wl-z">${a(n.name)}</span>
        <span class="mp-wl-m">${a(e.year.startTime||"")} — ${a(e.year.endTime||"")}</span>
      </div>
      ${d?`<div class="mp-wl-sec"><em>格局</em>${d}</div>`:""}
      <div class="mp-wl-sec"><em>司天在泉</em>${a(e.sitian.qi)}司天　${a(e.zaiquan.qi)}在泉</div>
      <div class="mp-wl-sec"><em>此刻</em>${a(i.text||"")}</div>
      <div class="mp-wl-sec"><em>客运五步</em></div>
      <div class="mp-wl-steps">${s(e.keYun,!1)}</div>
      <div class="mp-wl-sec"><em>客气六步</em></div>
      <div class="mp-wl-steps">${s(e.keQi,!0)}</div>
      <div class="mp-wl-note">${a(e.scope?e.scope.note:"")}</div>
    </section>`},r.constitutionHTML=function(e){if(!e)return"";if(e.paper&&Array.isArray(e.questions)){const s=e.questions.map(d=>`<li><span class="mp-cs-no">${d.no}</span><span class="mp-cs-t">${a(d.text)}</span><em>${a(d.name)}</em></li>`).join("");return`<section class="mp-cs-paper" aria-label="中医体质问卷">
        <div class="mp-cs-h"><span><b>中医体质问卷</b><i>${e.scaleCount} 种体质 × ${e.itemsPerScale} 题 · 1 没有 / 5 总是</i></span>
        <span class="mp-cs-count">填完分数再看结果</span></div>
        <ol>${s}</ol>
        <div class="mp-cs-note">${a(e.note||"")}</div>
      </section>`}const n=e.primary||{},i=(e.scales||[]).map(s=>{const d=Math.max(0,Math.min(100,s.converted||0)),c=s.level&&s.level!=="否";return`<div class="mp-cs-row${n.key===s.key?" main":""}">
        <span class="mp-cs-n">${a(s.name)}</span>
        <span class="mp-cs-track"><i class="${c?"on":""}" style="width:${d}%"></i><b class="mp-cs-tick" style="left:40%"></b></span>
        <span class="mp-cs-v">${d}</span>
        <span class="mp-cs-l">${a(s.level||"")}</span>
      </div>`}).join(""),p=(e.care||[]).map(s=>`<li>${a(s)}</li>`).join("");return`<section class="mp-cs" aria-label="中医体质结果">
      <div class="mp-cs-h">
        <span class="mp-cs-main">${a(n.name||"—")}</span>
        <span class="mp-cs-meta"><b>${a(n.oneLine||"")}</b><i>${e.secondary?`兼夹 ${a(e.secondary.name)}（${Math.round(e.secondary.converted)}）`:"无兼夹"}${e.flat?" · 区分度不足":""}</i></span>
        <span class="mp-cs-count">已答 ${e.meta?e.meta.answered:0}/${e.meta?e.meta.total:0} 题</span>
      </div>
      <div class="mp-cs-bars">${i}</div>
      <div class="mp-cs-sec"><em>这体质</em>${a(n.trait||"")}</div>
      <div class="mp-cs-sec"><em>倾向</em>${a(n.tendency||"")}</div>
      <div class="mp-cs-care"><b>调养方向</b><ul>${p}</ul></div>
      <div class="mp-cs-note">${a(e.note||"")}</div>
    </section>`},r.mbtiHTML=function(e){if(!e)return"";if(e.needAnswers&&Array.isArray(e.questions)){const s=e.questions.map(d=>`<li>${a(d.text)}</li>`).join("");return`<section class="mp-mb-paper" aria-label="十六型人格问卷">
        <div class="mp-mb-h">
          <span class="mp-mb-meta"><b>十六型人格问卷</b><i>${e.total} 题 · 每题 1 完全不像 / 5 很像我</i></span>
          <span class="mp-mb-count">填完分数再看结果</span>
        </div>
        <ol>${s}</ol>
        <div class="mp-mb-note">${a(e.note||"")}</div>
      </section>`}const n=(e.dims||[]).map(s=>{const d=Math.round((s.pct||0)*100),c=s.picked===s.left,m=Math.max(2,d),g=c?s.leftSay:s.rightSay;return`<div class="mp-mb-dim">
        <div class="mp-mb-dh"><b class="${c?"on":""}">${a(s.left)}</b><em>${a(s.name)}</em><b class="${c?"":"on"}">${a(s.right)}</b></div>
        <div class="mp-mb-bar ${c?"l":"r"}"><em style="width:${m}%"></em></div>
        <div class="mp-mb-df">取 ${a(s.picked)} · ${a(s.strength)} ${d}%</div>
        <div class="mp-mb-ds">${a(g)}</div>
      </div>`}).join(""),i=e.profile||{},p=(i.stack||[]).map((s,d)=>`<span class="${d===0?"lead":""}"><b>${a(s.code)}</b>${a(s.say)}</span>`).join("");return`<section class="mp-mb" aria-label="十六型人格结果">
      <div class="mp-mb-h">
        <span class="mp-mb-code">${a(e.type||"")}</span>
        <span class="mp-mb-meta"><b>${a(i.title||"")}</b><i>${a(i.keywords||"")}</i></span>
        <span class="mp-mb-count">已答 ${e.answered||0}/${e.total||0} 题</span>
      </div>
      <div class="mp-mb-body">
        <div class="mp-mb-dims">${n}</div>
        <div class="mp-mb-sec"><em>一句</em>${a(i.oneLine||"")}</div>
        <div class="mp-mb-two">
          <div><b>优势</b>${(i.strengths||[]).map(s=>a(s)).join("；")}</div>
          <div><b>留意</b>${(i.blindspots||[]).map(s=>a(s)).join("；")}</div>
        </div>
        ${p?`<div class="mp-mb-sec"><em>认知功能</em>主导 ${a((i.stack[0]||{}).code||"")} → 依次展开</div><div class="mp-mb-fn">${p}</div>`:""}
        <div class="mp-mb-sec"><em>工作</em>${a(i.work||"")}</div>
        <div class="mp-mb-sec"><em>关系</em>${a(i.love||"")}</div>
        <div class="mp-mb-sec"><em>学习</em>${a(i.study||"")}</div>
        <div class="mp-mb-sec"><em>课题</em>${a(i.growth||"")}</div>
      </div>
      <div class="mp-mb-note">${a(e.note||"")}</div>
    </section>`};const Yt=[["巽","离","坤"],["震","中","兑"],["艮","坎","乾"]],Dn={坎:"正北",艮:"东北",震:"正东",巽:"东南",离:"正南",坤:"西南",兑:"正西",乾:"西北",中:"中宫"},$n=["生气","延年","天医","伏位"],pa=(e,n)=>`<span class="mp-fs-chip${n?" "+n:""}">${a(e)}</span>`,ft=(e,n,i)=>`<div class="mp-fs-cell${e==="中"?" center":""}"><div class="mp-fs-top"><span class="mp-fs-gua">${a(e)}</span><span class="mp-fs-dir">${a(Dn[e]||"")}</span>${n||""}</div>`+(i||"")+"</div>",na=e=>e.length?`<dl class="mp-fs-facts">${e.map(([n,i])=>`<div class="mp-fs-row"><dt>${a(n)}</dt><dd>${a(i)}</dd></div>`).join("")}</dl>`:"",tt=(e,n,i,p,s,d)=>`<section class="mp-quick mp-fs" aria-label="风水结果"><div class="mp-quick-h"><b>${a(e)}</b>${n?`<span class="mp-fs-sub">${a(n)}</span>`:""}</div>`+(i.length?`<div class="mp-fs-chips">${i.join("")}</div>`:"")+p+s+d.filter(Boolean).map(c=>`<div class="mp-fs-note">${a(c)}</div>`).join("")+"</section>",gt=(e,n)=>`<div class="mp-fs-grid" role="group" aria-label="${a(n)}">`+Yt.map(i=>i.map(p=>{const s=e.find(m=>m&&m.palace===p);if(!s)return ft(p,"","");const d=$n.includes(s.star),c=`<span class="mp-fs-star"${s.role?` title="${a(s.role)}"`:""}>${a(s.star)}<em class="${d?"ok":"bad"}">${d?"吉":"凶"}</em></span>`;return ft(p,c,"")}).join("")).join("")+"</div>";function kn(e,n){const i=n.period,p={};for(const y of e.palaces||[])p[y.palace]=y;const s=`<div class="mp-fs-key">每宫依次为 <b>运</b>／<b>山</b>／<b>向</b> 三星；底色高亮＝当运（${a(i)}运）</div><div class="mp-fs-grid" role="group" aria-label="玄空九宫（运/山/向）">`+Yt.map(y=>y.map(k=>{const K=p[k];if(!K)return ft(k,"","");const N=[["运",K.yun],["山",K.shan],["向",K.xiang]].map(([I,A])=>`<span class="${A===i?"on":""}" title="${a(I)}星 ${a(A)}">${a(A)}</span>`).join("");return ft(k,"",`<div class="mp-fs-nums">${N}</div>`)}).join("")).join("")+"</div>",d=e.wangShanWangXiang||{},c=n.jianXiang||{},m=e.timeFlying||null,g=[pa(c.active?`兼${c.jian} ${c.offset}° · 替卦`:"正向 · 下卦",c.active?"ok":""),pa(`山盘 ${n.shanCenter.star}${n.shanCenter.name} · ${n.shanCenter.fly}`),pa(`向盘 ${n.xiangCenter.star}${n.xiangCenter.name} · ${n.xiangCenter.fly}`),pa(d.byChart?"盘面：到山到向":"盘面：未到山到向",d.byChart?"ok":""),pa(d.byTable===null?"表法：替卦不套":d.byTable?"表法：在列":"表法：未列",d.byTable?"ok":"")],x=(y,k)=>`${k} ${y.star}${y.name}（${y.fly}，${y.basis}${y.mode==="替卦"?`；原运星 ${y.original}${y.replaced?"，已替":"，用替而未替"}`:""}）`,w=m?[["year","年"],["month","月"],["day","日"],["hour","时"]].filter(([y])=>m[y]).map(([y,k])=>`${k}${m[y].centerName}（${m[y].fly}）`).join("　"):"",f=na([...c.active?[["替卦",`${c.note}${d.byTable===null?" 正向旺山旺向表不适用于替卦。":""}`]]:[],["入中",`${x(n.shanCenter,"山盘")}；${x(n.xiangCenter,"向盘")}`],["当运",`山星${i}落 ${e.dangYun.shan.text}；向星${i}落 ${e.dangYun.xiang.text}`],["合十",`山星：${(e.heshi.shan||[]).join("、")||"无"}；向星：${(e.heshi.xiang||[]).join("、")||"无"}`],["表法",`${d.note||""}${(d.table||[]).length?` 本运所列：${d.table.join("、")}。`:" 本运表法无局。"}`],...w?[["年月日时",`${w}${m.meta&&m.meta.note?`　${m.meta.note}`:""}`]]:[]]);return tt(c.active?"玄空替卦":"玄空下卦",`${n.periodLabel} · 坐${n.sitting} · 向${n.facing}`,g,s,f,[n.note,e.disclaimer])}function Lt(e,n){const i=e.mingGua||{},p=gt([...e.luckyDirections||[],...e.unluckyDirections||[]],"八宅八向（吉凶）"),s=[pa(i.compatible||"—"),pa(`${n.gender}命 · ${n.guaYear} 年立春界`)],d=[];if(e.yearlyFlying){const c=e.yearlyFlying;d.push(["年紫白",`${c.centerName}入中；${c.palaces.filter(m=>m.palace!=="中").map(m=>`${m.palace}${m.name}`).join("、")}`])}return tt("八宅命卦",`${i.num}${i.gua}（${i.group}）· ${i.direction}`,s,p,na(d),[n.note,e.disclaimer])}function zn(e,n){const i=e.layout||{},p=gt(e.houseStars||[],"宅卦八向（吉凶）"),s=[pa(`${n.houseGua}宅 · ${n.houseGroup}`),pa(`坐${n.sitting}`),pa(`向${n.facing}`)],d=[["门",i.door],["灶",i.stove],["床",i.bed],["厕",i.toilet]];return e.mingMatch&&d.push(["命宅配",e.mingMatch.text]),tt("门主灶",`${n.houseGua}宅 · 坐${n.sitting} · 向${n.facing}`,s,p,na(d),[n.birthNote,e.disclaimer])}r.fengshuiHTML=function(e){if(!e||e.system!=="fengshui")return r.quickHTML(e);const n=e.meta||{};return n.action==="xuankong"?kn(e,n):n.action==="advise"?zn(e,n):Lt(e,n)},r.perfHTML=function(e){if(!e)return"";const n=m=>typeof m=="number"&&isFinite(m)?`${Math.max(0,Math.round(m))}ms`:"",i=e.cached===!0?"（已缓存）":e.cached===!1?"（首次加载）":"",p=[];n(e.engineMs)&&p.push(`引擎 ${n(e.engineMs)}${i}`),n(e.computeMs)&&p.push(`排盘 ${n(e.computeMs)}`),n(e.renderMs)&&p.push(`渲染 ${n(e.renderMs)}`);const s=n(e.totalMs);if(!p.length&&!s)return"";const d=s?`首屏 ${s}`:"耗时";return`<div class="mp-perf" title="本机这一次的实测耗时，不含网络与服务端；换机器、首次加载与已缓存会不同">${p.length?`${d}｜${p.join(" · ")}`:d}</div>`},r.zeriHTML=function(e){if(!e||!e.compare||e.compare.mode!=="candidates"||!Array.isArray(e.days))return r.quickHTML(e);const n=e.meta||{},i=e.shenshaRef||{},p=e.compare.best?e.compare.best.date:"",s=e.days.map(g=>{const x=g.date===p,w=g.excluded||g.verdict==="回避"?"bad":g.verdict==="推荐"?"good":"",f=g.grade||{},y=f.label?`<b>${a(f.label)}</b><em>吉${a(f.ji)} / 凶${a(f.xiong)}　${a(f.decision||"")}</em>`:"—",k=(g.luckyHours||[]).length?`<em>${a(g.luckyHours.join("、"))}</em>`:"—";return`<tr class="mp-zr-row${x?" top":""}${g.excluded?" off":""}">
        <th scope="row"><b>${a(g.date)}</b>${x?'<i class="mp-zr-best">最优</i>':""}
          <em>${a(g.weekday)}　${a(g.lunar)}</em></th>
        <td><b>${a(g.dayGanZhi)}</b><em>${a(g.zhiXing)}日</em></td>
        <td class="mp-zr-score">${a(g.score)}</td>
        <td class="mp-zr-grade">${y}</td>
        <td><span class="mp-zr-v ${w}">${a(g.verdict)}</span></td>
        <td class="mp-zr-why">${a(g.reasons.join("；")||"无特别加减分")}</td>
        <td class="mp-zr-lucky">${k}</td>
      </tr>`}).join(""),d=(g,x)=>`<span><em>${a(g)}</em>${x.length?a(x.join("、")):"无"}</span>`,c=e.compare.best?`这一组最优：<b>${a(e.compare.best.date)}</b>（${a(e.compare.best.score)} 分 · ${a(e.compare.best.verdict)}）`+(e.compare.best.ties.length>1?`；同分 ${a(e.compare.best.ties.filter(g=>g!==e.compare.best.date).join("、"))}`:""):"这一组都因冲属相被排除，没有可用的日子",m=e.compare.best?`<button type="button" class="mp-zr-go" data-go-almanac data-go-almanac-date="${a(e.compare.best.date)}"
          title="切到黄历月视图，看该日全貌">看黄历月视图 <span class="mp-zr-go-d">${a(e.compare.best.date)}</span></button>`:"";return`<section class="mp-zr" aria-label="择日候选比较">
      <div class="mp-zr-h"><b>择日 · ${a(n.task||"")}</b>
        <span>候选 ${a(n.days)} 天${n.shengXiao?`　当事人属${a(n.shengXiao)}`:"（未给属相，未做冲煞排除）"}</span></div>
      <div class="mp-zr-lead">${c}</div>
      ${m}
      <table class="mp-zr-t"><thead><tr>
        <th scope="col">日期</th><th scope="col">日干支 / 建除</th><th scope="col">分</th><th scope="col">卷十等第</th><th scope="col">结论</th><th scope="col">理由</th><th scope="col">吉时</th>
      </tr></thead><tbody>${s}</tbody></table>
      <div class="mp-zr-lists">
        ${d("推荐",e.best)}${d("可用",e.usable)}${d("回避",e.avoid)}
      </div>
      <p class="mp-zr-note">${a(e.compare.note||"")}</p>
      ${i.text?`<p class="mp-zr-note">神煞依据：${a(i.text)}（${a(i.edition||"")}）；起法 ${a((i.volumes||[]).join("、"))}。未实现起法：${a((i.unsupported||[]).join("、"))}（不计分）。</p>`:""}
      ${i.juan10?`<p class="mp-zr-note">卷十依据：${a(i.juan10.text)}（${a(i.juan10.corpusLines||"")}）；${a(i.juan10.thresholdsNote||"")}${a(i.juan10.note||"")}</p>`:""}
      <p class="mp-zr-note">${a(n.scope||"")}</p>
      <p class="mp-zr-note">${a(e.disclaimer||"")}</p>
    </section>`},r.xiaoliurenHTML=function(e){if(!e||!(e.scenes||e.timingHint))return r.quickHTML(e);const n=(d,c)=>c?`<span class="mp-al-chip">${a(d)}：${a(c)}</span>`:"",i=(d,c)=>c?`<div class="mp-al-cell"><em>${a(d)}</em><b>${a(c)}</b></div>`:"",p=(e.scenes||[]).map(d=>`<p class="mp-xl-s"><em>${a(d.topic)}</em><b>${a(d.result)}</b>${d.text?`<span>${a(d.text)}</span>`:""}</p>`).join(""),s=e.timingHint?`<div class="mp-al-row"><em>起卦时机</em><b>${a(e.timingHint)}</b></div>`:"";return`<section class="mp-quick" aria-label="小六壬结果">
      <div class="mp-quick-h"><b>小六壬</b>${n("所问",e.question||"")}${n("得",e.result?`${e.result}·${e.luck||""}`:"")}</div>
      ${p||""}
      ${s}
      ${i("时辰",e.hourWeight?`${e.hourWeight.branch}时·${e.hourWeight.lean}`:"报数起课，时辰不参与")}
    </section>`},r.starHTML=function(e){if(!e||!Array.isArray(e.dims))return r.quickHTML(e);const n=s=>`<div class="mp-al-row"><em>${a(s.name)}</em><span class="mp-st-stars">${"★".repeat(s.stars)}${"☆".repeat(5-s.stars)}</span><b class="mp-st-dim">${a(s.text)}</b></div>`,i=(e.luckyHours||[]).length?`<div class="mp-al-row"><em>当日吉时</em><b>${a(e.luckyHours.join("、"))}</b></div>`:"",p=e.week?`<div class="mp-al-row"><em>本周运</em><b>${a(e.week.level)}</b><span>${a(e.week.text)}</span></div>`:"";return`<section class="mp-quick" aria-label="星座运势结果">
      <div class="mp-quick-h"><b>星座 · ${a(e.sign&&e.sign.name||"")}</b></div>
      ${e.dims.map(n).join("")}
      ${i}
      ${p}
    </section>`},r.convertHTML=function(e){if(!e||!e.festival)return r.quickHTML(e);const n=(s,d)=>d?`<div class="mp-al-cell"><em>${a(s)}</em><b>${a(d)}</b></div>`:"",i=(e.holidays||[]).map(s=>`<p class="mp-xl-s"><em>${a(s.name)}</em>${s.custom?`<span>习俗：${a(s.custom)}</span>`:""}</p>`).join(""),p=e.direction==="lunar2solar"?"农历→公历":"公历→农历";return`<section class="mp-quick" aria-label="公农历转换结果">
      <div class="mp-quick-h"><b>公农历转换</b><span class="mp-zr-go-d">${a(p)}</span></div>
      <div class="mp-al-row mp-al-cells">
        ${n("公历",e.solarText||"")}${n("农历",e.lunarText||e.lunarTextStr||"")}
      </div>
      <div class="mp-al-row"><em>今日为</em><b>${a(e.festival)}</b></div>
      ${i||""}
    </section>`},r.quickHTML=function(e){if(!e)return"";const i={almanac:"黄历",zeri:"择日",chenggu:"称骨",xiaoliuren:"小六壬",star:"星座",trend:"人生 K 线",fengshui:"风水",name:"起名",convert:"公农历转换",mbti:"十六型人格"}[e.system]||"速查",p=e.summary||"",s=p?`<pre class="mp-quick-pre">${a(p)}</pre>`:"";return`<section class="mp-quick" aria-label="${a(i)}结果">
      <div class="mp-quick-h"><b>${a(i)}</b></div>
      ${s}
    </section>`},r.summaryCardPNG=function(e,n,i){try{if(typeof document>"u"||!document.createElement)return"";const p=i||{},s=n,d=s&&s.outline||[],c=(s&&s.tables||[]).filter(B=>Array.isArray(B.rows)&&B.rows.length),m=String(e&&e.system||""),g={bazi:"八字",ziwei:"紫微斗数",liuyao:"六爻",meihua:"梅花易数",qimen:"奇门遁甲",daliuren:"大六壬",hepan:"合盘",tarot:"塔罗",almanac:"黄历",zeri:"择日",chenggu:"称骨",xiaoliuren:"小六壬",qian:"福签",guanyin:"观音灵签",star:"星座",trend:"人生K线",fengshui:"风水",name:"起名",taiyi:"太乙",wuyunliuqi:"五运六气",convert:"公农历换算",mbti:"十六型人格",constitution:"中医体质"},x=String(s&&s.systemLabel||""),w=/^[\x20-\x7e]+$/.test(x)?g[m]||x:x||g[m]||m||"命理报告",f=900,y=44,k=f-y*2,K=24,N="rgb(27,27,27)",I="rgb(63,58,51)",A="rgb(31,111,63)",_="rgb(111,106,96)",ae="rgb(138,131,120)",Z="rgb(229,225,216)",E="rgb(238,235,228)",R=(B,de)=>`${de?"600 ":""}${B}px "PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif`,W=document.createElement("canvas");W.width=f,W.height=4200;const $=W.getContext?W.getContext("2d"):null;if(!$)return"";const Ue="，。、；：？！）〕】》」』”’…·%,.;:?!)]}",Ce="（〔【《「『“‘([{",qe=(B,de)=>{const me=String(B),pe=[];let be="";const fe=ge=>$.measureText(ge).width<=de;for(let ge=0;ge<me.length;ge+=1){const ze=me[ge];if(be&&!fe(be+ze)){if(Ue.includes(ze)&&be.length>1){const Oe=be.slice(-1);pe.push(be.slice(0,-1)),be=Oe+ze;continue}if(Ce.includes(be.slice(-1))&&be.length>1){const Oe=be.slice(-1);pe.push(be.slice(0,-1)),be=Oe+ze;continue}const De=Math.max(be.lastIndexOf("　"),be.lastIndexOf(" "));De>be.length*.5?(pe.push(be.slice(0,De)),be=be.slice(De+1)+ze):(pe.push(be),be=ze);continue}be+=ze}be&&pe.push(be);for(let ge=1;ge<pe.length;ge+=1){if(pe[ge].length>2||pe[ge-1].length<2)continue;const ze=pe[ge-1].slice(-1)+pe[ge];fe(ze)&&(pe[ge-1]=pe[ge-1].slice(0,-1),pe[ge]=ze)}return pe.length?pe:[""]},Le=(B,de)=>{let me=String(B).replace(/…+$/,"");if($.measureText(me+"…").width<=de)return me+"…";for(;me.length>1&&$.measureText(me+"…").width>de;)me=me.slice(0,-1);return me.replace(/[，、；：,;:\s]+$/,"")+"…"},S=(B,de,me)=>{const pe=qe(B,de),be=pe.slice(0,me);return pe.length>me&&(be[me-1]=Le(be[me-1],de)),be},P=s&&s.envelope||null,O=P&&P.verdict||null,he=e&&e.slip||null,ue=String(O&&O.headline||e&&e.brief&&e.brief.headline||e&&e.factHead&&e.factHead.headline||e&&e.brief&&e.brief.lead||(he&&he.no?`第 ${he.no} 签「${he.title||""}」${he.level?"（"+he.level+"）":""}`:"")).trim(),ye=String(e&&e.brief&&e.brief.lead||O&&O.condition||e&&e.factHead&&e.factHead.note||"").trim(),Ae=B=>String(B).replace(/[^\u4e00-\u9fa5A-Za-z0-9]/g,""),b=Ae(ue),X=B=>{const de=Ae(B);return de.length>=6&&b.length>=6&&(b.includes(de)||de.includes(b))},V=ye&&X(ye)||m==="tarot"&&e&&Array.isArray(e.cards)?"":ye;$.fillStyle=N,$.font=R(26,!0);let M=54;$.fillText(`${w} · 盘面`,y,M);const Y=[],Ne=e&&e.solarTime||null,D=B=>String(B).padStart(2,"0"),$e=e&&e.input||{},Je=e&&e.meta||{},Ge=B=>B&&B.year?`${B.year}-${D(B.month)}-${D(B.day)}`:"",xa=B=>B&&B.year?`${Ge(B)}${B.hour===void 0?"":" "+D(B.hour)+":"+D(B.minute||0)}`:"",Ke=$e.datetime?String($e.datetime).replace("T"," "):typeof $e.solar=="string"?`${$e.solar}${$e.hour===void 0?"":" "+D($e.hour)+":"+D($e.minute||0)}`:xa($e.civil||($e.solar&&typeof $e.solar=="object"?$e.solar:null))||xa($e),qa=Ne&&Ne.civilText||Ke||p.time||Je.datetime||Je.date||Je.solarDate||Je.startDate||Je.birth||e&&e.castAt;qa&&Y.push(String(qa).replace("T"," ")),Ne&&Ne.trueSolarText&&Ne.civilText&&Ne.trueSolarText!==Ne.civilText&&Y.push(`真太阳 ${String(Ne.trueSolarText).slice(11)}`),(Ne&&/减 1 小时/.test(String(Ne.note||""))||$e.dst&&$e.dst.applied)&&Y.push("夏令时已校正"),$e.gender&&Y.push($e.gender==="male"?"男":"女"),$e.address&&Y.push(String($e.address)),Y.length?($.fillStyle=_,$.font=R(13),$.fillText(S(Y.join("　"),k,1)[0],y,M+24),M+=62):M+=34;const ma=B=>{$.fillStyle=A,$.font=R(16,!0),$.fillText(B,y,M),M+=26};if(ue){$.fillStyle=A,$.font=R(15,!0),$.fillText("结论",y,M),M+=26,$.fillStyle=N,$.font=R(22,!0);const B=S(ue,k,3);if(B.forEach((de,me)=>$.fillText(de,y,M+me*32)),M+=B.length*32,V){$.font=R(14);const de=S(V,k,2);$.fillStyle=_,$.font=R(14),de.forEach((me,pe)=>$.fillText(me,y,M+4+pe*24)),M+=4+de.length*24}M+=20}const v=()=>{ma("四柱");const B=["year","month","day","hour"],de=["年柱","月柱","日柱","时柱"],me=k/4,pe=M+6;$.font=R(13),de.forEach((Oe,Qe)=>{$.fillStyle=ae,$.fillText(Oe,y+Qe*me+14,M-4)}),B.forEach((Oe,Qe)=>{const ia=e.pillars[Oe];if(!ia)return;const ea=y+Qe*me;$.strokeStyle=Z,$.lineWidth=1,$.strokeRect(ea+2,pe,me-8,150),$.fillStyle=N,$.font=R(30,!0),$.fillText(ia.stem,ea+16,pe+42),$.fillText(ia.branch,ea+16,pe+80),$.fillStyle=ae,$.font=R(12.5),$.fillText(ia.stemTenGod||"",ea+68,pe+40),$.fillStyle=I,$.font=R(12.5),$.fillText("藏 "+(ia.hidden||[]).map(ve=>ve.stem).join("·"),ea+16,pe+108),$.fillStyle=ae,$.font=R(11.5),$.fillText(ia.nayin||"",ea+16,pe+132)}),M=pe+150+22;const be=e&&e.wuxing||{},fe=["木","火","土","金","水"],ge=fe.map(Oe=>Number(be[Oe])||0),ze=ge.reduce((Oe,Qe)=>Oe+Qe,0);if(ze>0){ma("五行占比");const Oe=Math.max.apply(null,ge)||1,Qe=ge.map(ea=>Math.round(ea/ze*100)),ia=100-Qe.reduce((ea,ve)=>ea+ve,0);ia&&(Qe[ge.indexOf(Oe)]+=ia),fe.forEach((ea,ve)=>{const Ra=ge[ve],Fn=Qe[ve],ht=M+ve*24;$.fillStyle=I,$.font=R(13),$.fillText(ea,y,ht+10),$.fillStyle=E,$.fillRect(y+24,ht,600,11),Ra>0&&($.fillStyle=A,$.fillRect(y+24,ht,Math.max(2,600*(Ra/Oe)),11)),$.fillStyle=_,$.font=R(12),$.fillText(`${Fn}%`,y+636,ht+10)}),M+=fe.length*24+12}const De=e.dayun&&e.dayun.list||[];if(De.length){const Oe=e.dayun.startAge&&e.dayun.startAge.years||0;ma(`大运 · 起运 ${Oe} 岁`);const Qe=De.slice(0,8),ia=k/Qe.length;Qe.forEach((ea,ve)=>{const Ra=y+ve*ia;$.fillStyle=N,$.font=R(16,!0),$.fillText(ea.ganzhi,Ra,M+14),$.fillStyle=_,$.font=R(11.5),$.fillText(`${ea.startAge} 岁`,Ra,M+34)}),M+=64}},F=()=>{ma("十二宫");const B=4,de=8,me=(k-de*(B-1))/B,pe=100;e.palaces.forEach((fe,ge)=>{const ze=y+ge%B*(me+de),De=M+Math.floor(ge/B)*(pe+de);$.strokeStyle=Z,$.lineWidth=1,$.strokeRect(ze,De,me,pe),$.fillStyle=N,$.font=R(13.5,!0),$.fillText(String(fe.palace||""),ze+8,De+18),$.fillStyle=ae,$.font=R(11.5);const Oe=`${fe.branch||""}${fe.isBody?" · 身":""}`;$.fillText(Oe,ze+me-8-$.measureText(Oe).width,De+18);const Qe=(fe.stars||[]).filter(ve=>ve.type==="主星"),ia=(fe.stars||[]).filter(ve=>ve.type!=="主星");$.fillStyle=I,$.font=R(12.5);const ea=Qe.length?Qe.map(ve=>`${ve.name}${ve.brightness?" "+ve.brightness:""}${ve.mutagen?"·"+ve.mutagen:""}`).join("　"):"（无主星）";qe(ea,me-16).slice(0,2).forEach((ve,Ra)=>$.fillText(ve,ze+8,De+38+Ra*17)),ia.length&&($.fillStyle=_,$.font=R(11),$.fillText(S(ia.map(ve=>ve.name).join("·"),me-16,1)[0],ze+8,De+76)),fe.daxian&&($.fillStyle=ae,$.font=R(10.5),$.fillText(`${fe.daxian.start}–${fe.daxian.end}`,ze+8,De+92))});const be=Math.ceil(e.palaces.length/B);M+=be*pe+(be-1)*de+34},_e=m==="bazi"&&e&&e.pillars||m==="ziwei"&&e&&Array.isArray(e.palaces)&&e.palaces.length||m==="liuyao"&&e&&e.ben||m==="tarot"&&e&&Array.isArray(e.cards)&&e.cards.length,oe=(B,de=k)=>S(B,de,1)[0],Xe=()=>{const B=(e.cards||[]).filter(Boolean);B.length&&(ma("牌阵"),B.forEach(de=>{$.fillStyle=N,$.font=R(15,!0),$.fillText(oe(`${de.position}　${de.name}`,k-120),y,M),$.fillStyle=A,$.font=R(13,!0),$.fillText(de.orientation||"",f-y-44,M),M+=21;const me=[de.astro||de.role,(de.keywords||[]).join("、")].filter(Boolean).join("　");me&&($.fillStyle=ae,$.font=R(11.5),$.fillText(oe(me),y,M),M+=17),de.image&&($.font=R(11),$.fillText(oe(`牌面：${de.image}`),y,M),M+=17),M+=8}),M+=6)},Pe=()=>{const B=[e.ben,e.bian].filter(pe=>pe&&Array.isArray(pe.lines)&&pe.lines.length);if(!B.length)return;ma("卦象");const de=Math.round((k-40)/2),me=27;B.forEach((pe,be)=>{const fe=y+be*(de+40);$.fillStyle=A,$.font=R(14,!0),$.fillText(`${be?"变卦":"本卦"} ${pe.name||""}`,fe,M),$.fillStyle=ae,$.font=R(11),$.fillText(`${pe.palace||""}${pe.palaceElement?"·"+pe.palaceElement:""}`,fe+118,M),pe.lines.slice().reverse().forEach((ge,ze)=>{const De=M+24+ze*me;$.fillStyle=ge.moving?N:I,ge.yinYang==="阴"?($.fillRect(fe,De,25,6),$.fillRect(fe+37,De,25,6)):$.fillRect(fe,De,62,6),ge.moving&&($.strokeStyle=A,$.beginPath(),$.arc(fe+72,De+3,4,0,6.29),$.stroke());const Oe=ge.position===pe.shi?"世":ge.position===pe.ying?"应":"";Oe&&($.fillStyle=ae,$.font=R(10.5),$.fillText(Oe,fe+84,De+7)),$.fillStyle=I,$.font=R(11.5),$.fillText(oe(`${ge.ganzhi||""}${ge.element||""}　${ge.liuqin||""}${ge.liushen?"/"+ge.liushen:""}`,de-90),fe+100,De+7)})}),M+=24+6*me+14};m==="bazi"&&e&&e.pillars?v():m==="ziwei"&&e&&Array.isArray(e.palaces)&&e.palaces.length?F():m==="liuyao"&&e&&e.ben?Pe():m==="tarot"&&e&&Array.isArray(e.cards)&&Xe();const Ze=d.map(B=>({label:String(B.label||""),text:String(B.text||"")})).filter(B=>B.text.trim()),Sa=(Ze.length?[]:String(e&&e.summary||"").split(`
`).map(B=>B.trim().replace(/^【[^】]*】\s*/,"").replace(/^\d{4}-\d{2}-\d{2}\s*/,"")).filter(B=>B&&!/^(口径|※|⚠|注：|神煞依据|卷十依据|比较口径|起法)/.test(B))).filter(B=>!X(B));if(Ze.length)ma("摘要"),Ze.slice(0,5).forEach(B=>{$.fillStyle=ae,$.font=R(13.5,!0),$.fillText(B.label,y,M),$.fillStyle=I,$.font=R(15);const de=S(B.text,k-78,3);de.forEach((me,pe)=>$.fillText(me,y+78,M+pe*K)),M+=de.length*K+10}),Ze.length>5&&($.fillStyle=ae,$.font=R(12),$.fillText(`另有 ${Ze.length-5} 条摘要，见 PDF`,y,M+4),M+=22),M+=8;else if(Sa.length){ma("盘面要点");const B=18,de=[];let me=0;const pe=m==="liuyao"&&e&&e.ben?Sa.filter(fe=>!/^(上爻|五爻|四爻|三爻|二爻|初爻)/.test(fe)&&!/^(本卦|变卦)/.test(fe)&&!/宫·[金木水火土]）$/.test(fe)):m==="tarot"&&e&&Array.isArray(e.cards)?Sa.filter(fe=>!/^(过去|现在|未来)[：、（]/.test(fe)&&!/^牌面：/.test(fe)&&!/^你问的是/.test(fe)&&!/抽牌于/.test(fe)&&!(e.question&&Ae(fe)===Ae(e.question))):Sa;for(const fe of pe){if(me>=B)break;$.font=R(14.5);const ge=S(fe,k,Math.min(2,B-me));de.push(ge),me+=ge.length}if(me>=B&&pe.length>de.length){const fe=de[de.length-1];fe[fe.length-1]=Le(fe[fe.length-1],k)}$.fillStyle=I,$.font=R(14.5);let be=M+10;de.forEach(fe=>{fe.forEach(ge=>{$.fillText(ge,y,be),be+=22}),be+=6}),M=be+6}const ua=_e?null:c[0]||null;if(ua){const B=ua.rows.slice(0,8);$.fillStyle=A,$.font=R(16,!0),$.fillText(ua.title,y,M),M+=24,$.fillStyle=ae,$.font=R(13),$.fillText(S(ua.columns.join(" · "),k,1)[0],y,M),M+=10,$.strokeStyle=Z,$.beginPath(),$.moveTo(y,M),$.lineTo(f-y,M),$.stroke(),M+=22,$.fillStyle=I,$.font=R(14),B.forEach(de=>{$.fillText(S(de.filter(Boolean).join(" · "),k,1)[0],y,M),M+=32}),ua.rows.length>B.length&&($.fillStyle=ae,$.font=R(12),$.fillText(`另有 ${ua.rows.length-B.length} 行也在这张表里，见 PDF`,y,M-14),M+=12)}const ra=Math.min(Math.round(M+78),W.height),Ha=document.createElement("canvas");Ha.width=f,Ha.height=ra;const Ie=Ha.getContext?Ha.getContext("2d"):null;return Ie?(Ie.fillStyle="rgb(255,255,255)",Ie.fillRect(0,0,f,ra),Ie.drawImage&&Ie.drawImage(W,0,0,f,ra,0,0,f,ra),Ie.fillStyle=A,Ie.fillRect(0,0,f,8),Ie.strokeStyle=Z,Ie.lineWidth=1,Ie.beginPath(),Ie.moveTo(y,ra-56),Ie.lineTo(f-y,ra-56),Ie.stroke(),Ie.fillStyle=ae,Ie.font=R(12),Ie.fillText("内容用于传统文化学习与自我探索，不构成医疗、投资、法律或人事决策依据。",y,ra-34),Ie.fillText("dsh-metaphysics · 本机计算，未上传任何数据 · 完整解读见 PDF",y,ra-16),Ha.toDataURL?Ha.toDataURL("image/png"):""):""}catch(p){return r.summaryCardPNG.lastError=p&&p.message||String(p),typeof console<"u"&&console.warn&&console.warn("[metaphysics] 盘面图生成失败："+r.summaryCardPNG.lastError),""}};const Ct=e=>{const n=/^data:([^;,]*)(;base64)?,([\s\S]*)$/i.exec(String(e||""));if(!n)return null;const i=n[1]||"application/octet-stream";try{const p=n[2]?atob(n[3]):decodeURIComponent(n[3]),s=new Uint8Array(p.length);for(let d=0;d<p.length;d+=1)s[d]=p.charCodeAt(d)&255;return new Blob([s],{type:i})}catch{return null}};r.saveDataURL=async function(e,n){const i={ok:!1,how:"",reason:""};if(!e)return i.reason="没有可保存的内容",i;const p=n||"download.png";let s=Ct(e);if(!s)try{s=await(await fetch(e)).blob()}catch{s=null}let d="";try{s&&typeof URL.createObjectURL=="function"&&(d=URL.createObjectURL(s))}catch{d=""}const c=d||e,m=s&&s.type||"image/png",g=typeof window<"u"&&window.dshDesktop&&window.dshDesktop.fileActions||null;if(g&&typeof g.save=="function")try{const w=await g.save({url:c,name:p,mediaType:m,mode:"saveAs"});if(w&&w.status==="saved")return i.ok=!0,i.how="desktop",i.path=w.path||"",i;if(w&&w.status==="cancelled")return i.how="cancel",i.reason="已取消",i;if(w&&w.status==="requested")return i.ok=!0,i.how="download",i.reason="已交给浏览器下载",i;i.reason=w&&(w.reason||w.message)||"桌面宿主未完成保存"}catch(w){i.reason=w&&w.message||String(w)}if(!(!!g||typeof navigator<"u"&&/Electron/i.test(navigator.userAgent||""))&&s&&typeof window<"u"&&typeof window.showSaveFilePicker=="function")try{const w=(p.split(".").pop()||"png").toLowerCase(),y=await(await window.showSaveFilePicker({suggestedName:p,types:[{description:w.toUpperCase()+" 文件",accept:{[m]:["."+w]}}]})).createWritable();return await y.write(s),await y.close(),i.ok=!0,i.how="picker",i}catch(w){if(w&&w.name==="AbortError")return i.reason="已取消",i.how="cancel",i;i.reason=w&&w.message||String(w),w&&w.name==="SecurityError"&&(i.reason="宿主不允许另存为")}try{const w=document.createElement("a");return w.href=c,w.download=p,w.rel="noopener",document.body.appendChild(w),w.click(),w.remove(),d&&setTimeout(()=>{try{URL.revokeObjectURL(d)}catch{}},3e4),i.ok=!0,i.how="download",i}catch(w){i.reason="浏览器下载不可用："+(w&&w.message||String(w))}try{const w=window.open("","_blank");if(w&&w.document){w.document.title=p;const f=w.document.createElement("p");f.textContent="右键图片 →「图片另存为」即可保存："+p,f.style.cssText="font:14px/1.7 system-ui,sans-serif;margin:12px";const y=w.document.createElement("img");return y.src=e,y.alt=p,y.style.cssText="max-width:100%;display:block;margin:0 12px 12px",w.document.body.style.margin="0",w.document.body.appendChild(f),w.document.body.appendChild(y),i.how="window",i.reason=i.reason||"宿主未提供下载通道",i}}catch{}if(d)try{URL.revokeObjectURL(d)}catch{}return i.reason=i.reason||"宿主拦住了一切保存方式，可以改用「存 PDF」",i};const jn="https://registry.npmjs.org/dsh-metaphysics/latest";r.signatureHTML=function(e){const n=window&&window.__MP_VER?String(window.__MP_VER).trim():"",i=r.wxQrLive(e);return`<div class="mp-sig">
        <span class="mp-sig-brand">烛微命盘${n?`<i>v${a(n)}</i>`:""}</span>
        <button type="button" class="mp-sig-btn" data-mp-qr="qq" aria-expanded="false">腾讯频道 pd48189034 · 看二维码</button>
        ${i?'<button type="button" class="mp-sig-btn" data-mp-qr="wx" aria-expanded="false">微信群 · 看二维码</button>':`<span class="mp-sig-note">微信群二维码已过期（${re} 前有效），长期入口是腾讯频道</span>`}
        <button type="button" class="mp-sig-btn" data-mp-chk>检查更新</button>
        <span class="mp-sig-msg" role="status" aria-live="polite"></span>
        <div class="mp-sig-qr" data-qr-for="qq"><img src="${q}" alt="腾讯频道「烛微命盘」二维码，频道号 pd48189034" width="132" height="132" loading="lazy"><span>微信或 QQ 扫一扫，加入频道；也可以在腾讯频道里直接搜 pd48189034。</span></div>
        ${i?`<div class="mp-sig-qr" data-qr-for="wx"><img src="${te}" alt="微信群「dsh-metaphysics」群二维码，${re} 前有效" width="240" height="240" loading="lazy"><span>微信扫一扫进群；群码 7 天有效，过期后走腾讯频道。</span></div>`:""}
      </div>`},r.wxQrLive=function(e){let n;if(typeof e=="string"&&/^\d{4}-\d{2}-\d{2}/.test(e))n=e.slice(0,10);else{const i=e instanceof Date?e:new Date(e===void 0?Date.now():e);if(isNaN(i.getTime()))return!0;n=`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`}return n<=re};const ca=(e,n)=>{const i=String(e).split(".").map(s=>parseInt(s,10)||0),p=String(n).split(".").map(s=>parseInt(s,10)||0);for(let s=0;s<Math.max(i.length,p.length);s+=1){const d=(i[s]||0)-(p[s]||0);if(d)return d>0?1:-1}return 0};r.checkUpdate=function(e,n){const i=window&&window.__MP_VER?String(window.__MP_VER).trim():"",p=x=>{e&&(e.textContent=x||"")},s=window&&typeof window.fetch=="function"?window.fetch:typeof fetch=="function"?fetch:null;if(!s)return p("");n&&(n.disabled=!0),p("正在查…");let d=null;try{d=new AbortController}catch{d=null}const c=setTimeout(()=>{try{d&&d.abort()}catch{}},8e3),m=x=>{clearTimeout(c),n&&(n.disabled=!1),p(x)};let g;try{g=s(jn,d?{cache:"no-store",signal:d.signal}:{cache:"no-store"})}catch{return m("")}g.then(x=>x&&x.ok?x.json():null).then(x=>{const w=x&&x.version?String(x.version):"";return w?i?ca(w,i)>0?m(`v${w} 可用，重装插件后生效`):m(`已是最新（v${i}）`):m(`最新 v${w}`):m("")}).catch(()=>m(""))},typeof document<"u"&&document&&typeof document.addEventListener=="function"&&!window.__MP_SIG_BOUND&&(window.__MP_SIG_BOUND=!0,document.addEventListener("click",e=>{const n=e.target&&e.target.closest?e.target.closest("[data-mp-qr]"):null;if(n){const p=n.parentElement&&n.parentElement.querySelector(`.mp-sig-qr[data-qr-for="${n.getAttribute("data-mp-qr")}"]`);if(p){const s=!p.classList.contains("on");typeof p.classList.toggle=="function"&&p.classList.toggle("on",s),n.setAttribute("aria-expanded",s?"true":"false")}return}const i=e.target&&e.target.closest?e.target.closest("[data-mp-chk]"):null;if(i){const p=i.parentElement&&i.parentElement.querySelector(".mp-sig-msg");r.checkUpdate(p,i)}}))})(),(function(){const o="mp.view",r=["perf","revision","handle","shadow","trace","caliber"],q=["head","chart","shortId","castAt","solar","body","interpret","followup","extra","sign"],te={chart:["bazi","ziwei","hepan","trend","fengshui","name"],ask:["liuyao","meihua","daliuren","qimen","tarot","xiaoliuren"],judge:["wuyunliuqi","taiyi","zeri"],quiz:["mbti","constitution"],lookup:["almanac","chenggu","qian","guanyin","star","convert"]},re={quiz:["followup"],lookup:["followup"]};function Q(xe){const ee=String(xe||""),T=Object.keys(te);for(let J=0;J<T.length;J++)if(te[T[J]].indexOf(ee)>=0)return T[J];return"chart"}const se=()=>{try{return window.localStorage||null}catch{return null}},ne=xe=>String(xe??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function Me(){try{const xe=window.location||{},ee=/(?:^|[?&#])dev=([^&]*)/.exec(String((xe.search||"")+(xe.hash||"")));if(ee)return ee[1]!=="0"&&ee[1]!=="false";const T=se();return!!(T&&T.getItem(o)==="dev")}catch{return!1}}function Te(xe){const ee=se();if(ee)try{ee.setItem(o,xe?"dev":"user")}catch{}return!!xe}function Ve(xe){if(!xe||xe.__mpDevBound)return;xe.__mpDevBound=!0;let ee=0,T=0;xe.addEventListener("click",()=>{const J=Date.now();if(ee=J-T>1200?1:ee+1,T=J,ee<5)return;ee=0;const ie=Te(!Me());xe.title=ie?"已切到开发者视图（再点五下切回）":"",typeof window.__MPRepaint=="function"&&window.__MPRepaint()})}function Re(xe,ee){const T=xe||{},J=ee||{},ie=typeof J.mode=="string"?J.mode==="dev":Me(),ke=re[Q(J.system)]||[],je=q.filter(Ye=>ke.indexOf(Ye)<0);return ie&&je.push(...r),je.push("exportBar"),je.map(Ye=>T[Ye]).filter(Boolean).join("")}function Be(xe){const ee=typeof xe=="string"?xe.replace(/^LY-/,""):"";return ee?'<p class="mp-shortid" title="同一组参数、同一版本算出来是同一个编号；回看或反馈时报它就行">盘号 '+ne(ee)+"</p>":""}window.__MPCompose={DEV_SECTIONS:r,USER_SEGS:q,TIER:te,TIER_SKIP:re,tierOf:Q,devOn:Me,setDev:Te,bindDevSwitch:Ve,composeResult:Re,shortIdHTML:Be,esc:ne}})();try{typeof oa=="function"&&typeof oa.async=="function"&&(window.__mpReq=oa)}catch{}function ns(o,r){return window.__MPCompose&&window.__MPCompose.composeResult?window.__MPCompose.composeResult(o,{system:r}):Object.keys(o).map(q=>o[q]).filter(Boolean).join("")}const Xt=new Set;function is(){return!!(window.__MPCompose&&window.__MPCompose.devOn&&window.__MPCompose.devOn())}const pi="dsh-metaphysics/history-v1";function ss(){try{const o=window.localStorage&&window.localStorage.getItem(pi),r=o?JSON.parse(o):[];return Array.isArray(r)?r.filter(q=>q&&typeof q=="object"&&typeof q.kind=="string").slice(0,20):[]}catch{return[]}}function li(o){try{window.localStorage&&window.localStorage.setItem(pi,JSON.stringify(o.slice(0,20)))}catch{}}const os=window.__PP&&typeof window.__PP.sameEntry=="function"?window.__PP.sameEntry:()=>!1;function rs(o,r){if(o==="bazi"){const te=["year","month","day","hour"].map(re=>r.pillars&&r.pillars[re]).filter(Boolean).map(re=>re.ganzhi).join(" ");return r.hourUnknown||r.pillars&&!r.pillars.hour?`${te}（时柱暂缺）`:te}return o==="ziwei"?`${r.soul?r.soul.branch:""}宫 ${r.bureau?r.bureau.name:""} ${r.lunar?r.lunar.year+"年":""}`.trim():o==="liuyao"?r.ben&&r.ben.name?r.ben.name:"":o==="meihua"?r.ben&&r.ben.name?`${r.ben.name} 动${r.moving}`:"":o==="daliuren"?`${r.dayGanZhi||""} ${r.geJu?r.geJu.name:""}`:""}const H=window.__PP,xt=()=>typeof performance<"u"&&performance.now?performance.now():Date.now();let la=0;const Ot=typeof window.__mpEnsureEngine=="function"?window.__mpEnsureEngine:async()=>window.Engine,ps=`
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
`,{useState:L,useEffect:$a,useRef:di}=Pt;function To(o){return window.__PP.isoDateOk(o)}function ls(o){return window.__PP.normalizeDateText(o)}function ds(o){return window.__PP.maskDateText(o)}function Ln(o){const r=o.value||"",[q,te]=L(r),re=di(r);$a(()=>{re.current=r,te(r)},[r]);const Q=()=>{const se=q.trim();if(!se){te(re.current),o.onInvalid&&o.onInvalid("");return}const ne=ls(se);if(ne){re.current=ne,te(ne),ne!==r&&o.onChange(ne);return}te(re.current),o.onInvalid&&o.onInvalid(se)};return l("input",{className:"mp-input",type:"text",inputMode:"numeric",autoComplete:"off",placeholder:"年-月-日，如 1990-05-12",value:q,onChange:se=>{te(ds(se.target.value))},onBlur:Q,onKeyDown:se=>{se.key==="Enter"&&(se.preventDefault(),Q())}})}const Wt=4,Fa=12,Jt=5,Ia=27,Cn=45;let Qt=null;function en(){if(Qt)return Qt;let o=null;try{o=G.compute({system:"mbti"})}catch{o=null}const r=o&&o.questions||[];return r.length?(Qt={total:o&&o.total||r.length,questions:r,scale:o&&o.scale||{}},Qt):{total:0,questions:[],scale:{}}}function cs(o){const{answers:r,page:q,onPick:te,onPage:re,onSubmit:Q,onClear:se}=o,ne=en(),Me=Math.max(1,Math.ceil(ne.total/Wt)),Te=q*Wt,Ve=ne.questions.slice(Te,Te+Wt),Re=r.filter(T=>T!=null).length,Be=ne.total?Math.round(Re/ne.total*100):0,xe=q>=Me-1,ee=Re>=Fa;return l("div",{className:"mp-quiz"},l("div",{className:"mp-quiz-top"},l("div",{className:"mp-quiz-bar","aria-hidden":"true"},l("i",{style:{width:Be+"%"}})),l("span",{className:"mp-quiz-count"},`第 ${q+1} / ${Me} 页 · 已答 ${Re} / ${ne.total}`)),l("div",{className:"mp-quiz-list"},Ve.map((T,J)=>{const ie=Te+J;return l("div",{key:T.id||ie,className:"mp-quiz-q"},l("div",{className:"mp-quiz-qt"},l("b",null,String(ie+1).padStart(2,"0")),l("span",null,T.text)),l("div",{className:"mp-quiz-opts",role:"radiogroup","aria-label":`第 ${ie+1} 题`},[1,2,3,4,5].map(ke=>l("label",{key:ke,className:"mp-quiz-o"+(r[ie]===ke?" on":"")},l("input",{type:"radio",name:`mpmbq${ie}`,value:String(ke),checked:r[ie]===ke,onChange:()=>te(ie,ke)}),l("b",null,String(ke)),l("span",null,ne.scale[ke]||"")))))})),l("div",{className:"mp-quiz-nav"},l("button",{className:"mp-quiz-btn",disabled:q<=0,onClick:()=>re(-1)},"上一页"),xe?null:l("button",{className:"mp-quiz-btn",onClick:()=>re(1)},"下一页"),l("button",{className:"mp-quiz-btn primary",disabled:!ee,onClick:Q},"看结果"),l("button",{className:"mp-quiz-btn",onClick:se},"清空"),l("span",{className:"mp-quiz-hint"},ee?`已够 ${Fa} 题，可以看结果；答完 ${ne.total} 题会更准。`:`答满 ${Fa} 题可先看结果（还差 ${Fa-Re} 题）。`)))}function ms(o){const{paper:r,answers:q,page:te,onPick:re,onPage:Q,onSubmit:se,onClear:ne}=o;if(!r||!Array.isArray(r.questions))return l("div",{className:"mp-quiz"},l("div",{className:"mp-quiz-hint"},"正在加载问卷题面…"));const Me=r.questions.length,Te=Math.max(1,Math.ceil(Me/Jt)),Ve=te*Jt,Re=r.questions.slice(Ve,Ve+Jt),Be=q.filter(ie=>ie!=null).length,xe=Me?Math.round(Be/Me*100):0,ee=te>=Te-1,T=Be>=Ia,J=ie=>{const ke=(r.scale||[]).filter(je=>je&&je.v===ie)[0];return ke?ke.label:String(ie)};return l("div",{className:"mp-quiz"},l("div",{className:"mp-quiz-top"},l("div",{className:"mp-quiz-bar","aria-hidden":"true"},l("i",{style:{width:xe+"%"}})),l("span",{className:"mp-quiz-count"},`第 ${te+1} / ${Te} 页 · 已答 ${Be} / ${Me}`)),l("div",{className:"mp-quiz-list"},Re.map((ie,ke)=>{const je=Ve+ke;return l("div",{key:ie.no||je,className:"mp-quiz-q"},l("div",{className:"mp-quiz-qt"},l("b",null,String(je+1).padStart(2,"0")),l("span",null,ie.text)),l("div",{className:"mp-quiz-opts",role:"radiogroup","aria-label":`第 ${je+1} 题`},[1,2,3,4,5].map(Ye=>l("label",{key:Ye,className:"mp-quiz-o"+(q[je]===Ye?" on":"")},l("input",{type:"radio",name:`mpcsq${je}`,value:String(Ye),checked:q[je]===Ye,onChange:()=>re(je,Ye)}),l("b",null,String(Ye)),l("span",null,J(Ye))))))})),l("div",{className:"mp-quiz-nav"},l("button",{className:"mp-quiz-btn",disabled:te<=0,onClick:()=>Q(-1)},"上一页"),ee?null:l("button",{className:"mp-quiz-btn",onClick:()=>Q(1)},"下一页"),l("button",{className:"mp-quiz-btn primary",disabled:!T,onClick:se},"看结果"),l("button",{className:"mp-quiz-btn",onClick:ne},"清空"),l("span",{className:"mp-quiz-hint"},T?`已够 ${Ia} 题，可以看结果；答完 ${Me} 题会更准。`:`答满 ${Ia} 题可先看结果（还差 ${Ia-Be} 题）。`)))}class us extends(Pt.Component||Object){constructor(r){super(r),this.state={err:null}}static getDerivedStateFromError(r){return{err:r}}componentDidCatch(r,q){console.error("[metaphysics] 面板渲染异常",r,q)}render(){if(!this.state.err)return this.props.children;const r=this.state.err,q=String(r&&r.stack||"").split(`
`).slice(0,14).join(`
`);return l("div",{className:"mp-wrap"},l("div",{className:"mp-panel"},l("div",{className:"mp-lbl"},"命理面板渲染出错——把下面这段发给我"),l("pre",{style:{whiteSpace:"pre-wrap",fontSize:12,lineHeight:1.5,maxHeight:320,overflow:"auto",margin:"8px 0"}},String(r&&r.message||r)+`

`+q),l("div",{className:"mp-lbl"},"环境：__PP "+typeof H+" · Engine "+typeof window.Engine+" · React "+typeof Pt+" · 版本 "+(typeof H=="object"&&H&&(window.__MP_VER||"?"))+(window.__MP_UNRELEASED?" · 未发版改动 "+window.__MP_UNRELEASED+" 项":""))))}}function fs(o){const r=o&&o.size?o.size:20,q=o&&o.active;return l("svg",{width:r,height:r,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.6,strokeLinecap:"round","aria-hidden":!0,style:{opacity:q?1:.72}},l("circle",{cx:12,cy:12,r:8.2}),l("path",{d:"M12 3.8a4.1 4.1 0 0 1 0 8.2 4.1 4.1 0 0 0 0 8.2"}),l("circle",{cx:12,cy:8,r:1.1,fill:"currentColor",stroke:"none"}),l("circle",{cx:12,cy:16,r:1.1,fill:"currentColor",stroke:"none"}))}const Ma=[{k:"ziwei",label:"紫微",timeLabel:"出生时刻",hint:"紫微斗数需要出生日期、时刻与性别；出生地只影响真太阳时修正。"},{k:"bazi",label:"八字",timeLabel:"出生时刻",hint:"四柱八字按节气与真太阳时定时柱，出生地越准，时柱越稳。"},{k:"liuyao",label:"六爻",timeLabel:"起卦时刻",hint:"六爻不需要出生时间：只用起卦当下的日辰定六神、月建定旺衰，卦由摇出。"},{k:"meihua",label:"梅花",timeLabel:"起卦时刻",hint:"梅花用起卦时刻的年月日时数成卦，也可直接给两个数字起卦；与出生时间无关。"},{k:"daliuren",label:"六壬",timeLabel:"起卦时刻",hint:"大六壬用起卦时刻的日干支、时支与月将起天地盘；同样与出生时间无关。"},{k:"qimen",label:"奇门",timeLabel:"起局时刻",hint:"奇门时家转盘：用起局时刻定节气、三元与局数；换局规则决定符头与节气如何对齐。"},{k:"hepan",label:"合盘",timeLabel:"你的出生时刻",hint:"合盘按「日主 + 夫妻宫 + 五行互补」看两个人的相处与互补，需要双方出生信息。"},{k:"tarot",label:"塔罗",timeLabel:"",hint:"塔罗不看时间，只记录抽牌时刻与你的提问。"},{k:"qian",label:"福签",timeLabel:"",hint:"每日福签按公历日期抽一支，同一天结果一致、不设重摇；签文为插件原创。"},{k:"guanyin",label:"灵签",timeLabel:"",hint:"观音灵签一百支，一事一签、可重摇；签诗按民间通行本录入，白话签意与建议为插件自撰。"},{k:"almanac",label:"黄历",timeLabel:"",hint:"黄历按公历日期查农历、干支、宜忌、时辰吉凶、二十八宿与吉神方位；只做本地计算。"},{k:"convert",label:"农历",timeLabel:"",hint:"公农历互转：公历生日可反查农历；只知道农历生日时，可转成公历再排盘。"},{k:"zeri",label:"择日",timeLabel:"",hint:"择日把区间内每天的建除宜忌与事项适配打分排序，并按属相排除冲煞日。"},{k:"xiaoliuren",label:"小六壬",timeLabel:"起课时刻",hint:"小六壬用农历月/日/时掐指，也可用三个随机数起课。"},{k:"star",label:"星座",timeLabel:"出生时刻（可选）",hint:"星座按真实太阳黄经取宫（与二十四节气同一套算法），不查日期表；换宫那天会标出两种可能。填了出生时刻才出月亮星座与月相，再填出生地才有上升星座。星级由日期哈希生成，是娱乐项。"},{k:"mbti",label:"人格",timeLabel:"",hint:"十六型人格是 24 道自我报告题的 MBTI 风格测算：4 题一页，按 1–5 打分，答满 12 题即可看结果；只作自我参照，不是官方量表。"},{k:"constitution",label:"体质",timeLabel:"",hint:"中医体质是九种体质各 5 题的自评问卷（共 45 题，1 没有 / 5 总是），按转化分判主次体质并给调养方向；不是医学诊断。"},{k:"wuyunliuqi",label:"运气",timeLabel:"",hint:"五运六气按大寒分年：中运、司天在泉、六步。"},{k:"taiyi",label:"太乙",timeLabel:"",hint:"太乙神数按积年推局：太乙落宫、八门、文昌、计神、始击、主客算与四将。"},{k:"trend",label:"人生K线",timeLabel:"出生时刻",hint:"人生 K 线按大运与流年十神给逐年运势分，画成走势图。"},{k:"fengshui",label:"风水",timeLabel:"",hint:"风水看八宅命卦、大游年四吉四凶与流年九宫飞星；也可按坐向看门主灶倾向，或按运与坐向排玄空下卦盘。"},{k:"name",label:"起名",timeLabel:"",hint:"起名按八字喜用匹配字库五行，可评估现有名字或生成候选名。"}];function Lo(o){return String(o).padStart(2,"0")}const _n=["almanac","convert","zeri","xiaoliuren","qian","star","trend","fengshui","name","constitution","wuyunliuqi","taiyi"],ci=[{sys:"liuyao",label:"六爻",tip:"摇一卦：只用起卦当下定六神旺衰，所问之事写下面（必填）"},{sys:"meihua",label:"梅花",tip:"梅花易数：按起卦时刻的年月日时成卦，也可改成两个数字起卦"},{sys:"daliuren",label:"六壬",tip:"大六壬：按起卦时刻的日干支、时支与月将起天地盘"},{sys:"qimen",label:"奇门",tip:"奇门遁甲：时家转盘，默认拆补取局，可换超神接气/置闰"},{sys:"tarot",label:"塔罗",tip:"塔罗：不看时间，点一下就抽牌；牌阵在下面选"},{sys:"xiaoliuren",label:"小六壬",tip:"小六壬：按起课时刻推算，也可切报数起课"}],mi="mp.cast.open",gs=Array.isArray(window.__MPGroups)?window.__MPGroups:[],ui="mp.recent.tabs",fi="mp.first.view",gi=3;function Ht(o){return window.__PP.storeGet(o)}function Rt(o,r){window.__PP.storeSet(o,r)}const hi="mp.verify.v1",hs=12;function an(){const o=Ht(hi);return o&&typeof o=="object"?o:{}}function bi(o){Rt(hi,o)}const xi="mp.panel.result.v1",bs=6,xs=6,vi=5e5,vs=16e5;let tn=null,nn=null,sn=null;const En={computeHits:0,cacheHits:0};typeof window<"u"&&(window.__MPStats=En);function ys(o){return window.__PP.hash36(o)}function yi(){const o=Ht(xi);return o&&typeof o=="object"&&!Array.isArray(o)?o:{}}function ws(o){if(!o)return null;const r=yi()[o];return r&&r.result&&r.result.r&&new Date(r.at).getYear()===new Date().getYear()?r:null}function $s(o,r){if(!(!o||!r))try{if(JSON.stringify(r).length>vi)return;const q=yi();q[o]=r;const te=se=>{try{return JSON.stringify(se).length}catch{return vi}},re=Object.keys(q).sort((se,ne)=>(q[se].at||0)-(q[ne].at||0));let Q=re.reduce((se,ne)=>se+te(q[ne]),0);for(;re.length&&(re.length>xs||Q>vs);){const se=re.shift();Q-=te(q[se]),delete q[se]}Rt(xi,q)}catch{}}function ks(o){return window.__PP.dayLabel(o)}function on(){return window.__PP.nowParts()}const zs={ziwei:"birth",bazi:"birth",hepan:"birth",liuyao:"cast",meihua:"cast",daliuren:"cast",qimen:"cast",tarot:"none",almanac:"date",zeri:"date",star:"date",convert:"date",trend:"birth",fengshui:"birth",name:"birth",xiaoliuren:"cast",qian:"date",guanyin:"none",mbti:"none",constitution:"none",wuyunliuqi:"date",taiyi:"date"},wi={date:"1990-05-12",time:"14:30"},rn=o=>zs[o]||"none",ga=window.__MPCore||{},Ca=ga.needAsk||(o=>!1),ce={ref:null,seats:[],seatOk:{},chipOn:!0,seatDisposers:[],contribution:"",keys:"",injectType:"",spec:"",errs:[],regs:0,mounted:0},Na={r:null,q:"",it:null,entry:null};let Ba="";function $i(){const o=[];return o.push("inputActions "+(ce.ref?"已拿到":"未拿到")),o.push("渲染 "+ce.mounted+" 次"),o.push("注册 "+ce.regs+" 次"),o.push("inject "+(ce.injectType||"?")),o.push("槽位 "+(ce.spec||"?")),ce.contribution&&o.push("贡献 "+ce.contribution),ce.errs.length&&o.push("错误："+ce.errs.join(" / ")),"桥自检："+o.join("；")}function ki(o){if(ce.errs.length>=3)return;const r=o&&o.message?String(o.message):String(o);ce.errs.push(r.slice(0,90))}function js(o){if(!o)return null;const r=o.inputActions;if(r&&typeof r.setDraft=="function"&&typeof r.submit=="function")return r;const q=o.actions&&o.actions.input;return q&&typeof q.setDraft=="function"&&typeof q.submit=="function"?q:null}function Pn(o,r){const q=js(o);return $a(()=>{if(ce.seats.indexOf(r)<0&&ce.seats.push(r),ce.keys=o?Object.keys(o).join(","):"",q){ce.ref=q;try{window.__MPComposer=q}catch{}}return()=>{ce.ref===q&&(ce.ref=null)}},[q,r]),q}function qs(){const o=Na.r;if(!o)return"";try{const r=G.askPrompt?G.askPrompt(o,{question:Na.q,interpret:Na.it}):null;return r&&r.text||String(o.summary||"")}catch{return String(o.summary||"")}}function Ss(o){return ce.mounted+=1,Pn(o,"input.right")?l("button",{type:"button",className:"mp-chip ok",title:Na.r?"把上一张盘的摘要和问题发进对话窗":"先在侧栏「烛微命盘」里排一张盘",onClick:()=>{const q=qs();q&&ji(q)}},"命理·问"):l("span",{className:"mp-chip warn",title:"命理：已占住输入框槽位，但没拿到 inputActions；把这句话告诉作者"},"命理·未就绪")}function zi(o){return ce.mounted+=1,Pn(o,"composer.dock"),null}function Ms(o){return ce.mounted+=1,Pn(o,"input.right"),null}function ji(o){let r=ce.ref;if(!r)try{r=window.__MPComposer||null}catch{r=null}return!r||typeof r.setDraft!="function"||typeof r.submit!="function"?!1:(r.setDraft(o),r.submit(),!0)}function Ns(o){const r=o.kind==="ziwei"?H.ziweiHTML(o.r):o.kind==="bazi"?H.baziHTML(o.r,{chenggu:o.chenggu,marriage:o.marriage,life:o.life})+(o.trend?H.trendHTML(o.trend,{brief:!1}):""):o.kind==="meihua"?H.meihuaHTML(o.r):o.kind==="daliuren"?H.daliurenHTML(o.r):o.kind==="qimen"?H.qimenHTML(o.r)+H.qimenFactsHTML(o.r):o.kind==="hepan"?o.r.chart==="ziwei"?H.ziweiHepanHTML(o.r):H.hepanHTML(o.r):o.kind==="tarot"?H.tarotHTML(o.r):o.kind==="qian"?H.qianHTML(o.r):o.kind==="guanyin"?H.guanyinHTML(o.r):o.kind==="liuyao"?H.liuyaoHTML(o.r):o.kind==="almanac"?H.almanacHTML(o.r):o.kind==="zeri"?H.zeriHTML(o.r):o.kind==="trend"?H.trendHTML(o.r):o.kind==="name"?H.nameHTML(o.r):o.kind==="mbti"?H.mbtiHTML(o.r):o.kind==="constitution"?H.constitutionHTML(o.r):o.kind==="wuyunliuqi"?H.wuyunliuqiHTML(o.r):o.kind==="taiyi"?H.taiyiHTML(o.r):o.kind==="fengshui"?H.fengshuiHTML(o.r):o.kind==="xiaoliuren"?H.xiaoliurenHTML(o.r):o.kind==="star"?H.starHTML(o.r):o.kind==="convert"?H.convertHTML(o.r):H.quickHTML(o.r),q=r.startsWith('<section class="mp-br"')?r.indexOf("</section>"):-1,te=q<0?r:r.slice(q+10),re=q<0?"":r.slice(0,q+10);return te+H.plainHTML(o.r)+re}function As(o){const r=!!o.open,q=l("button",{type:"button",className:"mp-castrow-h","aria-expanded":r?"true":"false","aria-controls":"mp-castlist",onClick:o.onToggle,title:"展开六个占卜体系的起卦入口：点一个就切过去，并用当前时刻起卦"},l("span",{className:"mp-castrow-t"},"起卦"),l("span",{className:"mp-castrow-l"},r?"六个占卜体系，点一下就起":ci.map(te=>te.label).join(" · ")),l("i",{className:"mp-castrow-i","aria-hidden":"true"},r?"▴":"▾"));return r?l("div",{key:"cast",className:"mp-castrow open"},q,l("div",{key:"list",id:"mp-castlist",className:"mp-castlist"},ci.map(te=>l("button",{key:te.sys,type:"button",className:"mp-castchip"+(o.tab===te.sys?" on":""),"data-cast":te.sys,"aria-pressed":o.tab===te.sys?"true":"false",title:te.tip,onClick:()=>o.onCast(te.sys)},te.label))),o.hasResult?l("div",{key:"ask",className:"mp-castask"},l("button",{type:"button",className:"mp-castgo",onClick:o.onAsk,title:o.flash==="sent"?"已送进对话窗，回复在对话里":o.flash==="copied"?"对话入口没开，提问已复制到剪贴板：粘进对话窗回车即可":o.flash==="manual"?"对话入口没开，也拿不到剪贴板：改用下面「复制文字结果」":"把这张盘和所问之事发进 DSH 对话窗（与下面的「问进对话」同一个通路）"},o.flash==="sent"?"已送进对话":o.flash==="copied"?"已复制，去粘一下":o.flash==="manual"?"请点下面的「复制文字结果」":o.flash==="failed"?"发送失败，看底部提示":"把这张盘问进对话")):null):l("div",{key:"cast",className:"mp-castrow"},q)}function Ts(){const o=!!ce.seatLocked,[r,q]=L(()=>{if(o)return ce.conversationSeats===!1?"off":ce.chipOn===!1?"quiet":"on";const ne=Si();return Mi(ne)?Ni(ne)?"on":"quiet":"off"}),te=r!=="off",re=r==="quiet";return l("label",{className:"mp-chk mp-seat",title:o?"由宿主 profile 配置指定，要改请改 profile":re?"点一下关掉；现在是安静模式：座位在、输入条上不画按钮，重启生效":te?"点一下改成安静模式（不画按钮），再点一下关掉；重启生效":"点一下打开：输入条旁多一个「命理·问」；重启生效"},l("input",{type:"checkbox",checked:te,disabled:o,onChange:()=>{const ne=r==="on"?"quiet":r==="quiet"?"off":"on";q(ne);try{window.localStorage.setItem("metaphysics.conversationSeats",ne)}catch{}}}),te?re?" 对话入口：开（不画按钮）":" 对话入口：开":" 对话入口：关")}function Ls(){const[o,r]=L("ziwei"),[q,te]=L(!1),re=di(o);$a(()=>{re.current=o},[o]);const[Q,se]=L("1990-05-12"),[ne,Me]=L("14:30"),[Te,Ve]=L(!1),[Re,Be]=L("female"),[xe,ee]=L(""),[T,J]=L("1992-08-15"),[ie,ke]=L("10:00"),[je,Ye]=L("female"),[Ua,a]=L(""),[Aa,Dt]=L("bazi"),[ha,Ft]=L(!1),[vt,pn]=L("1990-01-01"),[ka,ta]=L("12:00"),[Fe,ln]=L("male"),[it,yt]=L(""),[wt,dn]=L("chaibu"),[st,Ga]=L(!0),[On,$t]=L(()=>{try{return window.localStorage.getItem("dsh-metaphysics/nudge-off")==="1"}catch{return!1}}),[Za,Ya]=L(!0),[cn,mn]=L("same-day"),[ot,kt]=L(!1),[_a,un]=L(""),[rt,ba]=L(""),[It,Bt]=L("");$a(()=>{if(!It)return;const t=setTimeout(()=>Bt(""),2600);return()=>clearTimeout(t)},[It]);const[fn,pt]=L(null),[,gn]=L(0);$a(()=>{const t=u=>{if(!u.ctrlKey||!u.shiftKey||String(u.key||"").toLowerCase()!=="d")return;const z=window.__MPCompose;!z||!z.setDev||!z.devOn||(u.preventDefault(),z.setDev(!z.devOn()),gn(j=>j+1))};return window.addEventListener("keydown",t),()=>window.removeEventListener("keydown",t)},[]);const[zt,lt]=L({}),[dt,Ea]=L(null),[Ka,jt]=L(null),[Ut,qt]=L([{year:"2019",kind:"career"},{year:"2022",kind:"love"}]),[za,Va]=L(null),[St,hn]=L("开业"),[Xa,bn]=L("30"),[Ee,ct]=L(""),[mt,Wa]=L(""),[Pa,Gt]=L("solar2lunar"),[Ja,Mt]=L(""),[Qa,Nt]=L(!1),[da,Zt]=L("time"),[ja,et]=L(""),[Ta,xn]=L(""),[At,vn]=L(""),[Tt,yn]=L(()=>new Array(en().total).fill(null)),[Hn,wn]=L(0),[ut,Rn]=L(null),[at,Yt]=L(()=>new Array(Cn).fill(null)),[Dn,$n]=L(0),[pa,ft]=L("60"),[na,tt]=L("natal"),[gt,kn]=L("9"),[Lt,zn]=L("子"),[Ct,jn]=L("午"),[ca,e]=L("assess"),[n,i]=L("李"),[p,s]=L(""),[d,c]=L("6"),[m,g]=L(!1),[x,w]=L(""),[f,y]=L(null),[k,K]=L(!1),[N,I]=L(""),[A,_]=L(""),[ae,Z]=L(null);$a(()=>{const t=document.querySelector(".mp-panel");if(!t)return;const u=!!f&&!k&&o!=="guanyin";t.classList.toggle("mp-locked",u),H&&H.lockParams&&H.lockParams(t,u)},[f,k,o]);const[E,R]=L(()=>ss()),[W,$]=L(()=>Ht(fi)==="flat"?"flat":"group"),[Ue,Ce]=L(()=>{const t=Ht(ui);return Array.isArray(t)?t:[]}),[qe,Le]=L({}),[S,P]=L(null),[O,he]=L(()=>H.profilesLoad()),[ue,ye]=L(null),[Ae,b]=L(""),[X,V]=L(""),[M,Y]=L(""),[Ne,D]=L(!1),[$e,Je]=L("three"),[Ge,xa]=L(""),[Ke,qa]=L("general");function Oa(){return _a.trim()||(f&&(Ca(f.kind)||f.kind==="guanyin")?String(Ge||"").trim():"")}$a(()=>{f&&f.r&&(Na.r=f.r,Na.q=Oa(),Na.it=f.it||null);const t=f&&f.it;t&&t.error&&!Xt.has(t.errorId||t.error)&&(Xt.size>40&&Xt.clear(),Xt.add(t.errorId||t.error),console.warn("[metaphysics] 解读未生成 "+(t.errorId||""),t.error))},[f,_a,Ge]);const[ma,v]=L(null),[F,_e]=L(Ht(mi)===!0),[oe,Xe]=L(!1),[Pe,Ze]=L("time"),[Sa,ua]=L(""),[ra,Ha]=L(""),[Ie,B]=L(""),[de,me]=L(""),[pe,be]=L({birth:null,cast:null}),fe=Ma.find(t=>t.k===o)||Ma[0],ge=o==="bazi"||o==="ziwei"||o==="hepan"||o==="trend"||o==="fengshui"||o==="name",ze=rn(o),De=!(o==="meihua"&&Pe==="number"),Oe=ge||o==="star",Qe=o!=="tarot"&&o!=="mbti"&&o!=="constitution"&&o!=="guanyin"&&De,ia=Qe&&(ze!=="date"||o==="star"),ea=ia,ve=async(t,u,z,j)=>{const h=t||o,le=z||Pe,Se=h==="bazi"||h==="trend",aa=j&&typeof j.hourUnknown=="boolean"?j.hourUnknown:Te,He=u||(Se&&aa?{date:Q,time:"12:00"}:{date:Q,time:ne}),ya=j&&j.gender?j.gender:Re,wa=j&&typeof j.address=="string"?j.address:xe,fa=j&&typeof j.trueSolar=="boolean"?j.trueSolar:st,Da=j&&typeof j.lateZi=="boolean"?j.lateZi:Za,Kt=j&&typeof j.lines=="string"?j.lines:x,Et=j&&typeof j.question=="string"?j.question:Ge,Yn=xt(),Zi=++la,bt=()=>Zi!==la;Z(null),Y("");try{let nt=0,Yi=null;D(!0);try{const U=h==="star"&&(wa.trim()||He&&He.time)?"astro":h;await Ot(U);const sa=window.__MP_LAST_LOAD;nt=sa&&typeof sa.ms=="number"?sa.ms:xt()-Yn,Yi=sa&&typeof sa.cached=="boolean"?sa.cached:null}catch(U){if(bt())return;V(U&&U.message?U.message:String(U)),y(null);return}finally{bt()||D(!1)}if(bt())return;const Kn=`${He.date}T${He.time}`,C={system:h};if(C.shadow=h!=="mbti"&&h!=="constitution"&&h!=="guanyin",C.trace=h==="liuyao"||h==="bazi"||h==="ziwei"||h==="qimen"||h==="daliuren",h!=="tarot"&&h!=="guanyin"&&(C.datetime=h==="star"?He&&He.time?`${He.date}T${He.time}`:He.date:Kn),h==="almanac"&&(C.monthGrid=!0),h==="star"&&wa.trim())try{const U=G.resolveAddress(wa.trim());U&&typeof U.lon=="number"&&(C.geo={lon:U.lon,lat:U.lat},C.address=wa.trim())}catch(U){console.error("[metaphysics] 星座地址解析失败，按无出生地处理",U)}if(h==="bazi"||h==="ziwei"||h==="hepan"||h==="trend"){if(C.gender=ya,C.trueSolar=fa,wa.trim()){C.address=wa.trim();try{const U=await G.geocodeAddress(C.address,{online:m});U&&typeof U.lon=="number"&&(C.longitude=U.lon,C.geo=U)}catch(U){console.error("[metaphysics] 地址解析失败，退回内置表",U)}if(bt())return}(h==="bazi"||h==="ziwei")&&(C.cross=ot),C.lateZi=Da,Se&&aa&&(C.hourUnknown=!0)}if(h==="liuyao"){const U=ga.parseLines(Kt);U.lines?C.lines=U.lines:U.warning&&Y(U.warning)}if(h==="qimen"&&(C.juMethod=wt,C.lateZiHourMode=cn,C.direction=Ke),h==="bazi"&&(C.verifyPast=6),h==="zeri"){C.startDate=He.date,C.task=St,C.days=Number(Xa)||30,Ee&&(C.shengXiao=Ee);const U=mt.split(/[,，、\s]+/).filter(Boolean);U.length&&(C.candidates=U)}if(h==="xiaoliuren")if(C.mode=da,da==="number"){const U=[ja,Ta,At].map(sa=>String(sa??"").trim());if(U.some(sa=>sa===""||!Number.isFinite(Number(sa)))){V("报数起课要三个数，1 到 99 随口报就行，比如 7、13、29。"),y(null);return}C.num1=Number(U[0]),C.num2=Number(U[1]),C.num3=Number(U[2])}else{C.date=He.date;const U=Number(String(He.time).split(":")[0]);C.hour=Number.isFinite(U)?U:12}if(h==="mbti"){delete C.datetime;const U=Tt.slice();for(;U.length&&U[U.length-1]==null;)U.pop();U.length&&(C.answers=U)}if(h==="constitution"&&(delete C.datetime,C.answers=at.slice()),h==="trend"&&Se&&aa&&(C.hourUnknown=!0),h==="trend"&&(C.toAge=Number(pa)||60),h==="fengshui"&&(C.action=na,na==="natal"?C.gender=ya:(C.sitting=Lt,C.facing=Ct,delete C.datetime,na==="xuankong"&&(C.period=Number(gt)||9))),h==="name"){if(C.action=ca,C.surname=n.trim(),!C.surname||ca==="assess"&&!p.trim()){V(ca==="assess"?"起名要先填姓和名，一个字也行。":"起名要先填姓。"),y(null);return}ca==="generate"?(C.gender=ya,C.limit=Number(d)||6,C.trueSolar=fa,C.lateZi=Da):(C.givenName=p.trim(),(!He.date||!He.time)&&delete C.datetime)}if(h==="convert")if(C.system="convert",Pa==="lunar2solar"){const U=/^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(Ja).trim());if(!U){V("农历日期要按「年-月-日」填，例如 2026-9-17；闰月单独勾选。"),y(null);return}C.mode="lunar2solar",C.lunarYear=Number(U[1]),C.lunarMonth=Number(U[2]),C.lunarDay=Number(U[3]),C.isLeapMonth=Qa,delete C.datetime}else C.mode="solar2lunar";if(h==="tarot"&&(C.spread=$e),h==="guanyin"){const U=j&&j.draw;U?(U.seed!==void 0&&(C.seed=U.seed),U.except!==void 0&&(C.except=U.except),U.no!==void 0&&(C.no=U.no)):(C.seed=Date.now()+Math.random(),f&&f.kind==="guanyin"&&f.r&&f.r.slip&&(C.except=f.r.slip.no)),Et.trim()&&(C.question=Et.trim())}if(h==="hepan"&&(C.chart=Aa,C.partner={datetime:`${T}T${ie}`,gender:je,address:Ua.trim()||void 0,trueSolar:fa},ha&&(C.partner2={datetime:`${vt}T${ka}`,gender:Fe,address:it.trim()||void 0,trueSolar:fa})),Ca(h)){if(!Et.trim()){V("请先填写「所问之事」——一句话即可，例如：今年是否适合换工作？"),Xe(!0),y(null);return}Xe(!1),C.question=Et.trim(),h==="liuyao"&&(C.direction=Ke)}if(h==="meihua"&&(C.mode=le,le==="number")){if(Sa.trim()===""||ra.trim()===""){V("数字起卦需要填两个数（第一个数定上卦、第二个数定下卦）。"),y(null);return}if(C.upper=Number(Sa),C.lower=Number(ra),!Number.isFinite(C.upper)||!Number.isFinite(C.lower)){V("两个数都要是数字，例如 17 和 29。"),y(null);return}Ie!==""&&(C.changing=Number(Ie))}h==="trend"&&!C.asOf&&ga.todayStamp&&(C.asOf=ga.todayStamp());const Ki=ys(`${bs}|${JSON.stringify(C)}`),An=h==="guanyin"?null:ws(Ki);if(An&&An.result&&An.result.kind===h){if(bt())return;En.cacheHits++,y(An.result),K(!1),Z({engineMs:nt,computeMs:0,cached:!0,totalMs:xt()-Yn,renderMs:null}),pt(null),jt(null),lt({}),Va(null),V(""),me("");return}const jo=xt();En.computeHits++;const La=G.compute(C),qo=xt()-jo;let Vn=null;try{Vn=H.shadowTrack?H.shadowTrack(La):null}catch{Vn=null}let Xn=null;if(h==="bazi"&&!aa){if(!G.buildChenggu){try{await Ot("chenggu")}catch{}if(bt())return}if(G.buildChenggu)try{Xn=G.buildChenggu({year:Number(He.date.slice(0,4)),month:Number(He.date.slice(5,7)),day:Number(He.date.slice(8,10)),hour:Number(He.time.slice(0,2)),minute:Number(He.time.slice(3,5)),lateZi:Da})}catch{Xn=null}}let Wn=null;if(h==="bazi"&&G.buildMarriage)try{Wn=G.buildMarriage(La)}catch{Wn=null}let Jn=null;if(h==="bazi"&&G.buildFacets)try{Jn=G.buildFacets(La)}catch{Jn=null}let Qn=null;if(h==="bazi")try{Qn=G.compute({system:"trend",datetime:Kn,gender:ya,toAge:100,trueSolar:fa,lateZi:Da,...ga.todayStamp?{asOf:C.asOf||ga.todayStamp()}:{},...C.dst!==void 0?{dst:C.dst}:{},...C.address?{address:C.address}:{},...typeof C.longitude=="number"?{longitude:C.longitude}:{},...C.geo?{geo:C.geo}:{}})}catch{Qn=null}let ei=null;if(G.caliberCompare)try{ei=G.caliberCompare(C)}catch{ei=null}const So=Ca(h)||h==="qimen"?{question:Ca(h)?Et.trim():"",direction:Ke}:void 0,We=G.interpret?G.interpret(La,So):null;if(We&&La.cross&&G.crossSection&&(We.sections=[...We.sections||[],G.crossSection(La.cross)]),We&&h==="bazi"&&G.buildFullRead)try{let U=null;try{U=G.compute({system:"ziwei",datetime:Kn,gender:ya,trueSolar:fa})}catch{U=null}We.fullRead=G.buildFullRead(La,{zw:U,editions:"both"}),typeof window<"u"&&window.__MP_DBG&&console.info("[mp-fr]",JSON.stringify({pl:We.fullRead&&typeof We.fullRead.platesPlain,len:We.fullRead&&We.fullRead.platesPlain?We.fullRead.platesPlain.length:-1,ed:We.fullRead&&We.fullRead.editions,pc:We.fullRead&&We.fullRead.plateCount}))}catch{We.fullRead=null}if(We&&h==="ziwei"&&G.buildZiweiFullRead)try{We.fullRead=G.buildZiweiFullRead(La,{editions:"both"})}catch{We.fullRead=null}const Mo=rn(h)==="cast"&&(h!=="meihua"||le==="time"),Vi={kind:h,r:La,it:We,at:He,timed:Mo,trend:Qn,caliber:ei,shadowDiff:Vn,chenggu:Xn,marriage:Wn,life:Jn,gender:ya,address:wa,trueSolar:fa,lateZi:Da};y(Vi),K(!1),h!=="guanyin"&&$s(Ki,{result:Vi,at:Date.now()});const Xi=U=>{typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>U>1?Xi(U-1):Wi()):setTimeout(Wi,0)},Wi=()=>{Zi===la&&Z({engineMs:nt,computeMs:qo,cached:Yi,totalMs:xt()-Yn,renderMs:null})};if(Xi(2),pt(null),jt(null),lt({}),Va(null),V(""),me(""),h!=="tarot"&&h!=="guanyin"&&h!=="mbti"&&h!=="constitution"){const U=!!(Se&&aa),sa={kind:h,date:He.date,time:U?"":He.time,hourUnknown:U,gender:ya,address:wa,trueSolar:fa,lateZi:Da,lines:h==="liuyao"?Kt:"",question:Ca(h)?Et.trim():"",direction:Ke,spread:$e,mhMode:le,upper:Sa,lower:ra,changing:Ie,...h==="qimen"?{qimenRule:wt,qLateZi:cn}:{},...h==="zeri"?{task:St,days:Xa,shengXiao:Ee,zCand:mt}:{},...h==="xiaoliuren"?{xlrMode:da,num1:ja,num2:Ta,num3:At}:{},...h==="trend"?{toAge:pa}:{},...h==="fengshui"?{fsMode:na,fsPeriod:gt,sitting:Lt,facing:Ct}:{},...h==="name"?{nnMode:ca,surname:n,givenName:p,limitN:d}:{},...h==="convert"?{convMode:Pa,lunarDate:Ja,leapMonth:Qa}:{},...h==="hepan"?{hpChart:Aa,partnerDate:T,partnerTime:ie,partnerGender:je,partnerAddress:Ua,thirdOn:ha,p2Date:vt,p2Time:ka,p2Gender:Fe,p2Address:it}:{},label:rs(h,La),at:Date.now()};R(No=>{const Ji=[sa,...No.filter(Ao=>!os(Ao,sa))].slice(0,20);return li(Ji),Ji}),h!=="tarot"&&h!=="guanyin"&&h!=="mbti"&&h!=="constitution"&&(Na.entry=sa),Ii(!1)}}catch(nt){if(bt())return;V(nt&&nt.message?nt.message:String(nt)),y(null)}},Ra=async t=>{const u=rn(t),z=++la;if(V(""),t==="mbti"){Y(""),D(!0);try{await Ot(t)}catch(h){z===la&&V(h&&h.message?h.message:String(h))}finally{z===la&&D(!1)}if(z!==la)return;r(t),Tt.filter(h=>h!=null).length>=Fa?ve(t):y(null);return}if(t==="constitution"){Y(""),D(!0);try{if(await Ot(t),z===la&&!ut){const h=G.compute({system:"constitution"});h&&h.paper&&Rn(h)}}catch(h){z===la&&V(h&&h.message?h.message:String(h))}finally{z===la&&D(!1)}if(z!==la)return;r(t),at.filter(h=>h!=null).length>=Ia?ve(t):y(null);return}if(r(t),t==="guanyin"){y(null);return}if(u==="none"){ve(t);return}const j=pe[u]||(u==="star"?{date:on().date,time:""}:u==="cast"||u==="date"?on():{date:wi.date,time:wi.time});se(j.date),Me(j.time),ve(t,j)},Fn=t=>{Ma.some(u=>u.k===t)&&Ce(u=>{const z=(u||[]).filter(h=>h&&h.tab&&h.tab!==t),j=[{tab:t,at:Date.now()}].concat(z).slice(0,gi);return Rt(ui,j),j})},ht=t=>{const u=t==="flat"?"flat":"group";$(u),Rt(fi,u)},qn=t=>{Fn(t),Ra(t)},Rs=()=>{const t=!F;_e(t),Rt(mi,t)},Ds=t=>{qn(t)},Fs=t=>{se(t),ze!=="none"&&be(u=>Object.assign({},u,{[ze]:{date:t,time:ne}}))},Is=t=>{Me(t),ze!=="none"&&be(u=>Object.assign({},u,{[ze]:{date:Q,time:t}}))},Co=()=>{const t=on();se(t.date),Me(t.time),ze!=="none"&&be(u=>Object.assign({},u,{[ze]:null})),ve(o,t)},_t=()=>{if(o==="mbti"){const t=Tt.filter(u=>u!=null).length;if(t<Fa){Y(`先答满 ${Fa} 题再看结果（现答 ${t} 题，还差 ${Fa-t} 题）。`);return}ve(o);return}if(o==="constitution"){const t=at.filter(u=>u!=null).length;if(t<Ia){Y(`先答满 ${Ia} 题再看结果（现答 ${t} 题，还差 ${Ia-t} 题）。`);return}ve(o);return}if(ze==="cast"&&!pe[ze]){const t=on();se(t.date),Me(t.time),ve(o,t);return}ve(o)},Ai=()=>{if(q)return;if(!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion:reduce)").matches)){_t();return}te(!0),window.setTimeout(()=>{te(!1),(re.current==="qian"||re.current==="guanyin")&&_t()},1050)},Bs=()=>{const t={date:"1990-05-12",time:"14:30"};r("bazi"),Be("male"),ee("河北石家庄"),be(u=>Object.assign({},u,{birth:t})),se(t.date),Me(t.time),ve("bazi",t,null,{gender:"male",address:"河北石家庄"})},Ti=t=>{Ze(t),ve(o,{date:Q,time:ne},t)},Us=()=>!!(window.matchMedia&&window.matchMedia("(max-width: 640px)").matches),In=()=>ma===null?Us():ma,Sn=(t,u,z)=>{if(!u)return;const j=le=>{t.textContent=le?"已复制":"复制失败",setTimeout(()=>{t.textContent=z},1400)},h=()=>{try{const le=document.createElement("textarea");le.value=u,le.setAttribute("readonly",""),le.style.position="fixed",le.style.opacity="0",document.body.appendChild(le),le.select();const Se=!!(document.execCommand&&document.execCommand("copy"));return document.body.removeChild(le),Se}catch{return!1}};try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(u).then(()=>j(!0),()=>j(h()));return}}catch{}j(h())},Gs=t=>Sn(t,t.getAttribute("data-shadow-copy")||"","复制 ID"),Zs=t=>Sn(t,t.getAttribute("data-handle-copy")||"","复制句柄"),Ys=t=>{const u=t.closest(".mp-trace-layer")||document.getElementById("mp-trace-layer"),z=u&&u.querySelector("[data-trace-md]");Sn(t,z?z.value:"","复制 Markdown")},Ks=()=>{try{return String(location.href).split("#")[0]}catch{return""}},Vs=()=>{if(!f||!f.r)return null;try{return G.askPackages?G.askPackages(f.r,{question:Oa(),interpret:f.it,base:Ks()}):null}catch{return null}},Li=[["full","复制提问","完整提问：盘面摘要 + 阅读层次 + 回答骨架，粘进任何对话窗都能用"],["brief","复制精简","一句话版：体系 + 盘号 + 你的问题，够助手认出是哪张盘"],["structured","复制参数","结构化参数（JSON）：助手可直接照 args 调 compute，不必解析自然语言"],["link","复制深链","深链：把这张盘的参数编进链接，打开即还原同一张盘（换台机器、发给朋友都行）"]],Xs=(t,u)=>{const z=Vs();if(!z){ba("还没有可以复制的盘：先排一张。");return}const j=t==="link"?z.link:z[t];if(!j){ba(t==="link"?"这张盘没拿到盘号（随机抽牌只复现参数、不复现牌面），深链做不出来；用「复制提问」那一档。":"这一档暂时是空的，换一档试试。");return}Sn(u,j,Li.find(h=>h[0]===t)[1]),t==="link"&&ba("深链已复制：打开就还原这张盘，也可以直接发给别人。链接里是编码不是加密，别公开贴。")},Ws=()=>{const t=document.getElementById("mp-trace-layer");if(!t)return;t.classList.add("open"),t.setAttribute("aria-hidden","false");const u=t.querySelector("[data-trace-close]");u&&u.focus&&u.focus()},Ci=()=>{const t=document.getElementById("mp-trace-layer");if(!t)return;t.classList.remove("open"),t.setAttribute("aria-hidden","true");const u=document.querySelector("[data-trace-open]");u&&u.focus&&u.focus()},Js=t=>{if(t.target&&t.target.closest?t.target.closest("[data-lq-again]"):null){_t();return}const z=t.target&&t.target.closest?t.target.closest("[data-shadow-copy]"):null;if(z){Gs(z);return}const j=t.target&&t.target.closest?t.target.closest("[data-handle-copy]"):null;if(j){Zs(j);return}if(t.target&&t.target.closest?t.target.closest("[data-trace-open]"):null){Ws();return}const le=t.target&&t.target.closest?t.target.closest("[data-trace-copy]"):null;if(le){Ys(le);return}if(t.target&&t.target.closest?t.target.closest("[data-mp-askcopy]"):null){ao();return}if(t.target&&t.target.closest?t.target.closest("[data-trace-close]"):null){Ci();return}const He=t.target&&t.target.closest?t.target.closest("[data-go-almanac]"):null;if(He){const Kt=He.getAttribute("data-go-almanac-date");Kt&&se(Kt),r("almanac");return}const ya=t.target&&t.target.closest?t.target.closest(".mp-it-head"):null;if(!ya)return;const wa=ya.closest(".mp-it");if(!wa)return;const fa=!wa.classList.contains("folded");wa.classList.toggle("folded",fa),ya.setAttribute("aria-expanded",fa?"false":"true");const Da=ya.querySelector(".mp-it-hint");Da&&(Da.textContent=fa?"点击展开":"点击收起"),v(fa)},_i=(t,u)=>{if(!f||!(Ca(o)||o==="qimen"))return;const z={question:Ca(o)?(u===void 0?Ge:u).trim():"",direction:t===void 0?Ke:t},j=G.interpret?G.interpret(f.r,z):null;let h=f.r;if((o==="liuyao"||o==="qimen")&&h&&h.trace&&G.buildTrace)try{const le=o==="liuyao"?G.buildTrace(h,{direction:z.direction,gender:h.useGod&&h.useGod.gender||"male",refresh:!0}):G.buildTrace(h,{direction:z.direction});le&&(h=Object.assign({},h,{trace:le}))}catch{}y(Object.assign({},f,{r:h,it:j}))},Qs=t=>{if(!t||!t.timed||!t.at)return"";const u=/^\d{4}-\d{2}-\d{2}$/.test(String(t.at.date))?t.at.date:"",z=/^\d{2}:\d{2}(:\d{2})?$/.test(String(t.at.time))?String(t.at.time).slice(0,5):"";return!u||!z?"":`<div class="mp-cast">起卦时刻：<b>${u} ${z}</b>　（来自你的本机时间，点「此刻」可重新取当下）</div>`},eo=()=>{try{const t=f&&f.r?G.renderText?G.renderText(f.r):f.r.summary||"":"";if(!t)return;const u=()=>{try{const j=document.createElement("textarea");j.value=t,j.setAttribute("readonly",""),j.style.cssText="position:fixed;left:-9999px;top:0",document.body.appendChild(j),j.select();const h=!!(document.execCommand&&document.execCommand("copy"));return j.remove(),h}catch{return!1}},z=j=>me(j?"已复制":"复制失败");if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(()=>z(!0),()=>z(u()));return}z(u())}catch{me("复制失败")}},ao=()=>{if(!f||!f.r||!window.Engine||!window.Engine.buildEventPrompt)return;const t=ga&&ga.kindOfDirection?ga.kindOfDirection(Ke):"other";let u;try{u=window.Engine.buildEventPrompt(f.r,{question:(Ge||"").trim(),kind:t,gender:Re,timeKnown:!0})}catch{u=null}u&&u.text&&navigator.clipboard.writeText(u.text).then(()=>me("已复制问事提示"),()=>me("复制失败"))},Ei=()=>{if(!(!f||!f.r)){if(!_a.trim()){Y("先写一句要问的，再点追问");return}try{pt(G.followup?G.followup(f.r,_a.trim()):null)}catch(t){pt({question:_a.trim(),ok:!1,answer:"追问失败："+(t&&t.message?t.message:t),evidence:[],confidence:"弱"})}}},Pi=()=>{if(!f||!f.r)return"none";try{const t=G.askPrompt?G.askPrompt(f.r,{question:Oa(),interpret:f.it}):null,u=t&&t.text?t.text:String(f.r.summary||"");if(ji(u))return ba("已发到对话窗，往下看回复。"),"sent";const z="（"+$i()+"）";return navigator.clipboard&&navigator.clipboard.writeText?(navigator.clipboard.writeText(u).then(()=>ba("对话输入框还没就绪"+z+"，已复制提问；粘进对话窗回车即可。"),()=>ba("对话输入框还没就绪"+z+"，复制也没成功；先点「复制文字结果」再贴。")),"copied"):(ba("对话输入框还没就绪"+z+"；先点「复制文字结果」再贴进对话窗。"),"manual")}catch(t){return ba("发到对话窗失败："+(t&&t.message?t.message:t)),"failed"}},to=()=>{const t=[],u=window.__MP_VER||"未知";t.push("# 命理插件反馈"),t.push(""),t.push("## 我遇到的情况"),t.push(""),t.push("（在这里写一句就好：哪里不对 / 读不懂哪一段 / 算得和别人不一样 / 想加什么。下面这些是自动带的复现信息，不用改。）"),t.push(""),t.push("## 复现信息"),t.push(""),t.push("- 插件版本：v"+u);{const Se=Number(window.__MP_UNRELEASED)||0;Se&&t.push("- 未发版改动："+Se+" 项（版本号未变，说明这份产物比 v"+u+" 新）")}const z=Ma.find(Se=>Se.k===o)?.label||o;if(t.push("- 体系："+z+(z===o?"":"（"+o+"）")),Ge&&t.push("- 所问之事："+Ge),Ke&&Ke!=="general"){const Se=(Array.isArray(G.DIRECTIONS)?G.DIRECTIONS:[]).find(aa=>aa.key===Ke);t.push("- 询问方向："+(Se?Se.label:Ke))}t.push(""),t.push("### 输入"),t.push(""),t.push("```");const j=rn(o);o!=="tarot"&&o!=="mbti"&&o!=="constitution"&&!(o==="meihua"&&Pe==="number")&&(t.push(`日期：${Q}`),j!=="date"&&t.push(`时刻：${Te?"（未知，按三柱排）":ne}`),j==="birth"&&(t.push(`性别：${Re==="male"?"男":"女"}`),xe&&t.push(`出生地：${xe}`),t.push(`真太阳时：${st?"开":"关"}　晚子时换日：${Za?"开":"关"}`)),o==="qimen"&&t.push(`奇门取局：${wt}`),ot&&t.push("交叉验证：开"));const le={合盘:()=>{t.push(`对方：${T} ${ie} ${je==="male"?"男":"女"}${Ua?" "+Ua:""}（${Aa} 盘）`),ha&&t.push(`第三方：${vt} ${ka} ${Fe==="male"?"男":"女"}${it?" "+it:""}`)},择日:()=>{t.push(`事项：${St}　起算：${Q}　天数：${Xa}${Ee?"　属相："+Ee:""}${mt?"　候选日："+mt:""}`)},起名:()=>{t.push(`姓：${n||"（未填）"}　名：${p||"（未填）"}　模式：${ca}${ca==="generate"?"　候选数："+(d||"默认"):""}`)},公农历:()=>{t.push(`模式：${Pa}${Ja?"　农历输入："+Ja:""}${Qa?"（闰月）":""}`)},小六壬:()=>{t.push(`模式：${da}${da==="number"?`　报数：${ja}/${Ta}/${At}`:""}`)},风水:()=>{t.push(`动作：${na}${na==="natal"?"":`　坐：${Lt}　向：${Ct}`}${na==="xuankong"?`　运：${gt}`:""}`)}};if(le[z]&&le[z](),t.push("```"),t.push(""),X&&(t.push("### 报错原文"),t.push(""),t.push("```"),t.push(String(X)),t.push("```"),t.push("")),f&&f.r){t.push("### 结果摘要（引擎原文，前 40 行）"),t.push(""),t.push("```");const Se=String(f.r.summary||(G.renderText?G.renderText(f.r):"")||"");t.push(Se.split(`
`).slice(0,40).join(`
`)),t.push("```"),f.r.handle&&(t.push(""),t.push("盘号（可据此复现同一张盘）：`"+f.r.handle+"`"))}else t.push("### 结果摘要"),t.push(""),t.push("（这次没有生成盘面——如果是在排盘过程中出错，上面的「报错原文」就是关键。）");return t.push(""),t.push("## 联系渠道"),t.push(""),t.push("- GitHub issue：https://github.com/xuanfu-web/dsh-metaphysics/issues"),t.push("- 邮件：1129440028@qq.com"),t.push("- 腾讯频道：https://pd.qq.com/s/Nb18ikqqfl"),t.push("  （排盘求助 / 命例交流 / 功能与bug / 术语与依据，贴图贴盘都比邮件方便）"),t.push("- 微信群：dsh-metaphysics"),t.join(`
`)},Oi=()=>{const t=to();try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(()=>{I("已复制"),_("粘到 issue / 邮件 / 群里即可")}).catch(()=>{I("复制失败"),_("可改用「存 .md」或手动选中")});else{const u=document.createElement("textarea");u.value=t,u.style.cssText="position:fixed;left:-9999px;top:0",document.body.appendChild(u),u.select();const z=document.execCommand&&document.execCommand("copy");u.remove(),I(z?"已复制":"复制失败"),_(z?"粘到 issue / 邮件 / 群里即可":"可改用「存 .md」或手动选中")}}catch{I("复制失败"),_("可改用「存 .md」")}setTimeout(()=>{I(""),_("")},4e3)},no=()=>{try{Oi()}catch{}const t=encodeURIComponent("[反馈] "+(Ma.find(u=>u.k===o)?.label||o)+(X?"：报错":"：使用问题"));try{window.open("https://github.com/xuanfu-web/dsh-metaphysics/issues/new?title="+t,"_blank","noopener")}catch{_("浏览器拦了弹窗，请手动打开 GitHub issues")}},io=()=>{if(!(!f||!f.r))try{const t=G.renderText?G.renderText(f.r):f.r.summary||"",u=new Blob([t],{type:"text/markdown;charset=utf-8"}),z=document.createElement("a");z.href=URL.createObjectURL(u),z.download=`烛微命盘报告-${f.r.system}.md`,document.body.appendChild(z),z.click(),z.remove(),setTimeout(()=>URL.revokeObjectURL(z.href),2e3)}catch(t){console.error("[metaphysics] 导出失败",t)}},so=async()=>{if(!f||!f.r){Y("还没有可导出的结果，先排一次盘");return}if(!H||typeof H.summaryCardPNG!="function"){Y("当前宿主缺少盘面图组件，可以改用「存 PDF」");return}Y("正在生成盘面图…");let t="";try{t=H.summaryCardPNG(f.r,f.it,{time:f.timed?datetime:""})}catch{t=""}if(!t){const j=H.summaryCardPNG.lastError?"："+H.summaryCardPNG.lastError:"";Y("盘面图生成失败"+j+"；可以先点「存 PDF」");return}const u=`烛微命盘盘面-${f.r.system}.png`;let z;try{z=typeof H.saveDataURL=="function"?await H.saveDataURL(t,u):{ok:!1,how:"",reason:"当前版本缺少保存组件"}}catch(j){z={ok:!1,how:"",reason:j&&j.message||String(j)}}if(z.ok){z.how==="desktop"||z.how==="picker"?Y(`已保存：${z.path?z.path:u}`):Y(`已交给下载：${u}；没看到文件就再点一次，或用「存 PDF」`);return}if(z.how==="window"){Y("宿主没有下载通道，已在新窗口打开图片，右键「图片另存为」即可");return}if(z.how==="cancel"){Y("已取消保存");return}Y("盘面图保存失败："+(z.reason||"未知原因")+"；可以改用「存 PDF」")},oo=async()=>{if(!f||!f.r)return;const t=f.at||{},u=Object.assign({},f,{date:t.date||f.date||"",time:t.time||f.time||"",gender:f.gender||Re}),z=h=>{try{h.open(u)}catch(le){Y("PDF 预览打开失败："+(le&&le.message?le.message:String(le)))}};if(await(async()=>{const h=u.it;if(h&&(!h.overview&&h.fullRead&&h.fullRead.overview&&(h.overview=h.fullRead.overview),!h.overview))try{!window.__MP_OVERVIEW&&typeof oa=="function"&&typeof oa.async=="function"&&(sn=sn||oa.async("./client.overview.js").catch(aa=>{throw sn=null,aa}),await sn);const le=window.__MP_OVERVIEW;if(!le||typeof le.buildOverview!="function"||!u.r)return;let Se=null;if(u.r.system==="bazi"&&window.Engine&&typeof window.Engine.compute=="function")try{Se=window.Engine.compute({system:"ziwei",datetime:[u.date,u.time].filter(Boolean).join("T"),gender:u.gender,trueSolar:u.trueSolar!==!1})}catch{Se=null}h.overview=le.buildOverview({bazi:u.r,ziwei:Se})}catch{}})(),window.__MP_REPORT&&typeof window.__MP_REPORT.open=="function"){z(window.__MP_REPORT);return}if(typeof oa!="function"||typeof oa.async!="function"){Y("当前宿主不支持 PDF 预览；先点「存 .md」或「存盘面图」，或到网页版导出。");return}tn||(tn=oa.async("./client.report.js").then(()=>{if(!window.__MP_REPORT||typeof window.__MP_REPORT.open!="function")throw new Error("报告模块未注册");return window.__MP_REPORT}).catch(h=>{throw tn=null,h})),!nn&&typeof oa.async=="function"&&(nn=oa.async("./client.prose.js").catch(h=>{nn=null,console.warn("[metaphysics] 长文层没取到",h)}),await nn),tn.then(z,h=>{Y("PDF 预览加载失败："+(h&&h.message?h.message:String(h))+"；可先存 .md。")})},Mn={fontSize:12,padding:"5px 12px"},Hi=t=>{const u=f&&f.r;if(!u||!u.past||!u.shortId||!G.buildRecord)return;const z=G.buildRecord({shortId:u.shortId,input:u.input,rows:u.past.rows,marks:t,at:new Date().toISOString().slice(0,10)});if(!z.rows.some(h=>h.mark==="yes"||h.mark==="no"))return;const j=an();j[u.shortId]=z,Object.keys(j).sort((h,le)=>String(j[le]&&j[le].at||"").localeCompare(String(j[h]&&j[h].at||""))).slice(hs).forEach(h=>{delete j[h]}),bi(j),G.recordSummary&&Ea(G.recordSummary(z))};$a(()=>{const t=f&&f.r;if(!t||!t.past||!t.shortId||!G.reusable){Ea(null);return}const u=an()[t.shortId];if(!u){Ea(null);return}if(!G.reusable(u,t.past.rows,t.shortId).ok){Ea(null);return}lt(G.marksFrom?G.marksFrom(u,t.past.rows):{}),Ea(G.recordSummary?G.recordSummary(u):null)},[f]);const ro=()=>{const t=f&&f.r;if(!t||!t.shortId)return;const u=an();delete u[t.shortId],bi(u),lt({}),Ea(null),jt(null)},po=()=>{!f||!f.r||!f.r.past||(jt(G.verifyFit?G.verifyFit(f.r.past.rows,zt):null),Hi(zt))},lo=()=>{try{const t=G.exportCases?G.exportCases(an(),{at:new Date().toISOString().slice(0,10)}):null;if(!t||!t.cases.length){Y("还没有勾过「准 / 不准」的年份，先核对几项再导出");return}const u=JSON.stringify(t,null,2),z=new Blob([u],{type:"application/json;charset=utf-8"}),j=document.createElement("a");j.href=URL.createObjectURL(z),j.download=`烛微核对记录-${t.summary.confirmed}条.json`,document.body.appendChild(j),j.click(),j.remove(),setTimeout(()=>URL.revokeObjectURL(j.href),2e3),Y(`已导出 ${t.summary.cases} 张盘 / ${t.summary.confirmed} 条确认事实；贴进 accuracy-cases.json 才进台账`)}catch(t){Y("导出失败："+(t&&t.message?t.message:String(t)))}},co=()=>{if(!(!f||f.kind!=="bazi"))try{const t=f.at||{date:Q,time:ne},[u,z,j]=String(t.date).split("-").map(Number),[,h]=String(t.time).split(":").map(Number),le=Ut.filter(Se=>Number(Se.year)).map(Se=>({year:Number(Se.year),kind:Se.kind}));Va(G.rectifyBirth?G.rectifyBirth({base:{year:u,month:z,day:j,minute:Number.isFinite(h)?h:0},gender:f.gender||Re,events:le,lateZi:typeof f.lateZi=="boolean"?f.lateZi:Za,trueSolar:typeof f.trueSolar=="boolean"?f.trueSolar:st,address:String(f.address||"").trim()||void 0}):{error:"当前客户端未加载生时校正模块"})}catch(t){Va({error:t&&t.message?t.message:String(t)})}},we=(t,u)=>l("label",{className:"mp-field"},l("span",{className:"mp-lbl"},t),u),Ri=t=>{r(t.kind),t.date&&se(t.date),t.time&&Me(t.time),Ve(!!t.hourUnknown),t.gender&&Be(t.gender),ee(t.address||""),typeof t.trueSolar=="boolean"&&Ga(t.trueSolar),typeof t.lateZi=="boolean"&&Ya(t.lateZi),w(t.lines||""),xa(t.question||""),qa(t.direction||"general"),Je(t.spread||{1:"one",3:"three",5:"five"}[t.count]||"three"),Ze(t.mhMode||"time"),ua(t.upper||""),Ha(t.lower||""),B(t.changing||""),t.kind==="qimen"&&(typeof t.qimenRule=="string"&&dn(t.qimenRule),typeof t.qLateZi=="string"&&mn(t.qLateZi)),t.kind==="zeri"&&(typeof t.task=="string"&&hn(t.task),t.days!=null&&bn(String(t.days)),typeof t.shengXiao=="string"&&ct(t.shengXiao),typeof t.zCand=="string"&&Wa(t.zCand)),t.kind==="xiaoliuren"&&(Zt(t.xlrMode==="number"?"number":"time"),t.num1!=null&&et(String(t.num1)),t.num2!=null&&xn(String(t.num2)),t.num3!=null&&vn(String(t.num3))),t.kind==="trend"&&t.toAge!=null&&ft(String(t.toAge)),t.kind==="fengshui"&&(typeof t.fsMode=="string"&&tt(t.fsMode),t.fsPeriod!=null&&kn(String(t.fsPeriod)),typeof t.sitting=="string"&&zn(t.sitting),typeof t.facing=="string"&&jn(t.facing)),t.kind==="name"&&(typeof t.nnMode=="string"&&e(t.nnMode),typeof t.surname=="string"&&i(t.surname),typeof t.givenName=="string"&&s(t.givenName),t.limitN!=null&&c(String(t.limitN))),t.kind==="convert"&&(typeof t.convMode=="string"&&Gt(t.convMode),typeof t.lunarDate=="string"&&Mt(t.lunarDate),typeof t.leapMonth=="boolean"&&Nt(t.leapMonth)),t.kind==="hepan"&&(t.hpChart&&Dt(t.hpChart),typeof t.partnerDate=="string"&&J(t.partnerDate),typeof t.partnerTime=="string"&&ke(t.partnerTime),typeof t.partnerGender=="string"&&Ye(t.partnerGender),typeof t.partnerAddress=="string"&&a(t.partnerAddress),typeof t.thirdOn=="boolean"&&Ft(t.thirdOn),typeof t.p2Date=="string"&&pn(t.p2Date),typeof t.p2Time=="string"&&ta(t.p2Time),typeof t.p2Gender=="string"&&ln(t.p2Gender),typeof t.p2Address=="string"&&yt(t.p2Address)),Xe(!1),P(t)},mo=()=>{R([]),li([])},[va,Nn]=L(()=>{try{return H.casesLoad()}catch{return[]}}),[uo,Di]=L(!1),[Bn,Fi]=L("all"),[Un,Ii]=L(!1),fo=()=>{try{Nn(H.casesLoad())}catch{}Fi("all"),Di(!0)},Gn=()=>Di(!1),go=t=>t==="all"?va.length:va.filter(u=>u.status===t).length,Zn=Bn==="all"?va:va.filter(t=>t.status===Bn),ho=()=>{if(!Na.entry){Y("这张盘没有可存的参数，重排一次再存。");return}try{const t=H.casesAdd(Na.entry);t&&t.ok?(Nn(t.list),Ii(!0)):Y("卦例没能存进本机（存储被禁用或已满），排盘不受影响。")}catch{Y("卦例没能存进本机（存储被禁用或已满），排盘不受影响。")}},Bi=t=>{const u=t?H.casesExportMasked(va):H.casesExport(va);if(!u){Y("还没有可导出的卦例");return}try{const z=new Blob([u],{type:"application/x-ndjson;charset=utf-8"}),j=URL.createObjectURL(z),h=document.createElement("a");h.href=j,h.download=t?`metaphysics-cases-masked-${new Date().toISOString().slice(0,10)}.jsonl`:`metaphysics-cases-${new Date().toISOString().slice(0,10)}.jsonl`,document.body.appendChild(h),h.click(),h.remove(),setTimeout(()=>{try{URL.revokeObjectURL(j)}catch{}},1e3),Y(t?`已导出 ${va.length} 条卦例（脱敏：去年份、时刻整点化、去出生地）`:`已导出 ${va.length} 条卦例（JSONL）`)}catch(z){Y("导出失败："+(z&&z.message?z.message:"当前环境不支持下载"))}},bo=t=>{const u=t.entry||{},z=new Date(t.at),j=h=>String(h).padStart(2,"0");return l("div",{key:t.id,className:"mp-case"},l("button",{className:"mp-case-main",onClick:()=>{Ri(Object.assign({},u)),Gn()},title:[u.date,u.hourUnknown?"时辰未知":u.time,u.address].filter(Boolean).join(" ")||"点一下回填这组参数并重排"},l("b",null,H.profKindLabel(u.kind)),l("span",null,u.label||t.question||"—"),l("i",null,`${j(z.getMonth()+1)}-${j(z.getDate())} ${j(z.getHours())}:${j(z.getMinutes())}`)),l("select",{className:"mp-case-sel",value:t.status,title:"标应验状态",onChange:h=>Nn(H.casesSetStatus(t.id,h.target.value))},H.CASE_STATUS.map(h=>l("option",{key:h,value:h},H.caseStatusLabel(h)))),l("button",{className:"mp-case-del",title:"删除这条",onClick:()=>Nn(H.casesRemove(t.id))},"删"))},xo=["bazi","ziwei","trend"],Ui=t=>{r(t.kind),se(t.date),t.time&&Me(t.time),Ve(!!t.hourUnknown),t.gender&&Be(t.gender),ee(t.address||""),Ga(t.trueSolar!==!1),Ya(t.lateZi!==!1)},vo=t=>{const u=H.profEvent(t.target);if(!u)return;const z=h=>O.find(le=>le.id===h),j=t.currentTarget.querySelector(".mp-prof-name");if(b(""),u.action==="use"){const h=z(u.id);if(!h)return;if(!H.profUsable(h)){Y("这张档案没有出生时刻，先补上时刻再存一次。");return}Ba="",he(H.profilesTouch(h.id)),Ui(h),ve(h.kind,{date:h.date,time:h.hourUnknown?"12:00":h.time},void 0,{gender:h.gender||void 0,address:h.address||"",hourUnknown:!!h.hourUnknown,trueSolar:h.trueSolar!==!1,lateZi:h.lateZi!==!1});return}if(u.action==="edit"){const h=z(u.id);if(!h)return;Ui(h),Ba=h.label,ye(h.id);return}if(u.action==="cancel"){Ba="",ye(null);return}if(u.action==="pin"){he(H.profilesPin(u.id));return}if(u.action==="del"){if(Ae!==u.id){b(u.id);return}he(H.profilesRemove(u.id)),ue===u.id&&(Ba="",ye(null)),Y("已从本机删除这张档案卡（不影响已经排出来的盘）。");return}if(u.action==="put"){const h=ue,le=H.profFromForm({kind:o,date:Q,time:ne,hourUnknown:Te,gender:Re,address:xe,trueSolar:st,lateZi:Za},j?j.value:Ba,ue||void 0);if(!le){Y("先填好出生日期（和时刻），再存档案。");return}const Se=H.profilesPut(le);if(!Se.ok){Y("档案没能存进本机（存储被禁用或已满），排盘不受影响。");return}he(Se.list),Ba="",ye(null),j&&(j.value=""),Y(`${h?"已更新档案":"已存入我的命盘"}「${Se.item.label}」。`)}},yo=t=>{const u=t.target&&t.target.closest?t.target.closest(".mp-prof-name"):null;u&&(Ba=u.value)},wo=t=>{const u=G.formOf?G.formOf(t):null;if(!u){ve("ziwei");return}const z=Ma.some(aa=>aa.k===u.tab)?u.tab:"ziwei",j={date:u.date||Q,time:u.time||ne},h=u.lines===void 0?void 0:Array.isArray(u.lines)?u.lines.join(" "):String(u.lines);u.date&&se(u.date),u.time&&Me(u.time),u.gender&&Be(u.gender),typeof u.address=="string"&&ee(u.address),typeof u.trueSolar=="boolean"&&Ga(u.trueSolar),typeof u.lateZi=="boolean"&&Ya(u.lateZi),h!==void 0&&w(h),u.question&&xa(u.question),r(z);let le=null;if(z==="guanyin"&&u.rest){le={};for(const aa of["no","seed","except"])u.rest[aa]!==void 0&&(le[aa]=u.rest[aa],delete u.rest[aa]);Object.keys(le).length||(le=null)}const Se=G.restNote?G.restNote(u):"";ba(`已按深链还原：${t.label}${u.question?`｜${u.question}`:""}${Se?`　${Se}`:""}`),ve(z,j,void 0,{gender:u.gender,address:u.address,trueSolar:u.trueSolar,lateZi:u.lateZi,lines:h,question:u.question,draw:le})};$a(()=>{let t=!1;const u=la;return(async()=>{let z=null;try{await Ot(o);const j=typeof location<"u"?String(location.href):"";j&&j.indexOf("mp=")>=0&&window.Engine&&window.Engine.parseAskLink&&(z=window.Engine.parseAskLink(j))}catch{z=null}if(!(t||la!==u)){if(z&&z.ok)try{wo(z);return}catch{}ve("ziwei")}})(),()=>{t=!0}},[]),$a(()=>{if(!S)return;const t=S.kind;P(null),ve(t)},[S]),$a(()=>{const t=u=>{if(u.key!=="Escape")return;const z=document.getElementById("mp-trace-layer");z&&z.classList.contains("open")&&Ci()};return document.addEventListener("keydown",t),()=>document.removeEventListener("keydown",t)},[]);const Gi=(Ue||[]).filter(t=>t&&Ma.some(u=>u.k===t.tab)).slice(0,gi),$o=t=>(Ma.find(u=>u.k===t)||{}).label||t,ko=({k:t,label:u,tip:z,wide:j})=>l("button",{key:t,type:"button",title:z,className:"mp-tool"+(j?" wide":"")+(o===t?" on":""),"data-tab":t,onClick:()=>qn(t)},l("b",null,u),l("span",null,z)),zo=[l("div",{key:"profiles",className:"mp-profwrap",onClick:vo,onInput:yo,dangerouslySetInnerHTML:{__html:H.profilesHTML(O,{editingId:ue,armedDel:Ae,bar:xo.indexOf(o)>=0?H.profilesBarHTML({editingId:ue,name:Ba}):""})}}),l("section",{key:"start",className:"mp-start","aria-label":"选择要算的事"},l("div",{className:"mp-start-top"},l("div",{className:"mp-recent",hidden:Gi.length===0},l("span",{className:"mp-recent-lbl"},"最近用过"),l("span",{className:"mp-recent-list"},Gi.map(t=>l("button",{key:t.tab,type:"button",className:"mp-rc",onClick:()=>qn(t.tab)},$o(t.tab),l("i",null,ks(t.at)))))),l("div",{className:"mp-viewsw",role:"group","aria-label":"首屏视图"},l("button",{type:"button",className:W==="group"?"on":"","aria-pressed":W==="group"?"true":"false",onClick:()=>ht("group")},"分组"),l("button",{type:"button",className:W==="flat"?"on":"","aria-pressed":W==="flat"?"true":"false",onClick:()=>ht("flat")},"平铺"))),W==="group"?l("div",{className:"mp-groups"},gs.map(t=>{const u=!!qe[t.title],z=Math.max(0,t.items.length-4);return l("section",{key:t.title,className:"mp-tgroup"+(u?" open":"")},l("div",{className:"mp-tgroup-head"},l("h2",null,t.title),l("p",null,t.hint)),l("div",{className:"mp-ttools"},t.items.map(ko),z>0?l("button",{key:"more",type:"button",className:"mp-tmore","aria-expanded":u?"true":"false",onClick:()=>Le(j=>Object.assign({},j,{[t.title]:!u}))},u?"收起":`还有 ${z} 个`):null))})):null),l("div",{key:"tabs",className:"mp-tabs"+(W==="flat"?"":" hide"),role:"tablist","aria-label":"命理体系"},Ma.map(t=>l("button",{key:t.k,role:"tab","aria-selected":o===t.k?"true":"false",tabIndex:o===t.k?0:-1,className:"mp-tab"+(o===t.k?" on":""),onClick:()=>qn(t.k)},t.label))),l("div",{key:"head",className:"mp-panel"},As({tab:o,open:F,onToggle:Rs,onCast:Ds,onAsk:()=>Bt(Pi()),hasResult:!!f,flash:It}),l(Ts),l("div",{className:"mp-row"},Qe?we(Oe?"出生日期（公历）":ze==="date"?"日期（公历）":"起卦日期（公历）",l(Ln,{value:Q,onChange:Fs,onInvalid:()=>Y("日期请按「年-月-日」填写，例如 1990-05-12。")})):null,ia?we(o==="star"?"出生时刻（可选）":ge?"出生时刻":"起卦时刻",l("input",{className:"mp-input",type:"time",value:ne,disabled:Te&&(o==="bazi"||o==="trend"),onChange:t=>Is(t.target.value)})):null,o==="bazi"||o==="trend"?l("label",{className:"mp-chk",title:"不知道出生时辰时勾这里：不排时柱，起运按日估算，结果首行会写明"},l("input",{type:"checkbox",checked:Te,onChange:t=>Ve(t.target.checked)})," 时辰未知"):null,ge?we("性别",l("select",{className:"mp-input",value:Re,onChange:t=>Be(t.target.value)},l("option",{value:"female"},"女"),l("option",{value:"male"},"男"))):null,Oe?we(o==="star"?"出生地（可选，用于上升星座）":"出生地（省/市即可）",l("input",{className:"mp-input",placeholder:"如 河北石家庄 / 成都",value:xe,onChange:t=>ee(t.target.value)})):null,o==="bazi"||o==="ziwei"?l("label",{className:"mp-field mp-checks"},l("input",{type:"checkbox",checked:ot,onChange:t=>kt(t.target.checked)}),l("span",{className:"mp-lbl"},"八字 × 紫微 交叉验证")):null,o==="hepan"?we("对方出生日期",l(Ln,{value:T,onChange:J,onInvalid:()=>Y("对方出生日期请按「年-月-日」填写，例如 1992-08-15。")})):null,o==="hepan"?we("对方出生时刻",l("input",{className:"mp-input",type:"time",value:ie,onChange:t=>ke(t.target.value)})):null,o==="hepan"?we("对方性别",l("select",{className:"mp-input",value:je,onChange:t=>Ye(t.target.value)},l("option",{value:"female"},"女"),l("option",{value:"male"},"男"))):null,o==="hepan"?we("合盘方式",l("div",{className:"mp-seg"},l("button",{className:Aa==="bazi"?"on":"",onClick:()=>Dt("bazi")},"八字"),l("button",{className:Aa==="ziwei"?"on":"",onClick:()=>Dt("ziwei")},"紫微"))):null,o==="hepan"?we("对方出生地（可空）",l("input",{className:"mp-input",placeholder:"如 四川成都",value:Ua,onChange:t=>a(t.target.value)})):null,o==="hepan"?l("label",{className:"mp-field mp-checks"},l("input",{type:"checkbox",checked:ha,onChange:t=>Ft(t.target.checked)}),l("span",{className:"mp-lbl"},"三方合盘（加入第三人）")):null,o==="hepan"&&ha?we("第三方出生日期",l(Ln,{value:vt,onChange:pn,onInvalid:()=>Y("第三方出生日期请按「年-月-日」填写，例如 1990-01-01。")})):null,o==="hepan"&&ha?we("第三方出生时刻",l("input",{className:"mp-input",type:"time",value:ka,onChange:t=>ta(t.target.value)})):null,o==="hepan"&&ha?we("第三方性别",l("select",{className:"mp-input",value:Fe,onChange:t=>ln(t.target.value)},l("option",{value:"female"},"女"),l("option",{value:"male"},"男"))):null,o==="hepan"&&ha?we("第三方出生地（可空）",l("input",{className:"mp-input",placeholder:"如 广东广州",value:it,onChange:t=>yt(t.target.value)})):null,o==="qimen"?l("fieldset",{key:"qmr",className:"mp-qmrule"},l("legend",{className:"mp-lbl"},"换局规则"),l("div",{className:"mp-qmopts",role:"radiogroup","aria-label":"奇门换局规则"},[["chaibu","拆补"],["chaoshen","超神接气"],["zhirun","置闰"]].map(([t,u])=>l("label",{key:t,className:"mp-qmopt"},l("input",{type:"radio",name:"qimen_rule",value:t,checked:wt===t,onChange:()=>dn(t)}),l("span",null,u)))),l("div",{className:"mp-field"},l("span",{className:"mp-lbl"},"晚子时"),l("select",{className:"mp-input",value:cn,onChange:t=>mn(t.target.value)},l("option",{value:"same-day"},"23:00 后归当日"),l("option",{value:"next-day"},"23:00 后归次日"))),l("details",{className:"mp-qmhelp"},l("summary",null,"三种规则有什么区别？"),l("p",null,"决定符头与节气如何对齐、是否插入闰局；同一个时刻在不同规则下可能得到不同局数。默认「拆补」与工具层一致。"))):null,Ca(o)||o==="qimen"?we(o==="qimen"?"询问方向（定用神）":"询问方向",l("select",{className:"mp-input mp-askonly",value:Ke,onChange:t=>{qa(t.target.value),_i(t.target.value)}},(G.DIRECTIONS||[]).map(t=>l("option",{key:t.key,value:t.key},t.label)))):null,o==="tarot"?we("牌阵",l("select",{className:"mp-input",value:$e,onChange:t=>Je(t.target.value)},l("option",{value:"one"},"1 张 · 单张指引"),l("option",{value:"three"},"3 张 · 过去现在未来"),l("option",{value:"five"},"5 张 · 五张局势"),l("option",{value:"celtic"},"10 张 · 凯尔特十字"),l("option",{value:"either"},"5 张 · 二选一"),l("option",{value:"relation"},"7 张 · 关系阵"),l("option",{value:"timeflow"},"3 张 · 时间流"))):null,o==="liuyao"?we("六爻（可空）",l("input",{className:"mp-input",placeholder:"空则随机，如 9 7 8 8 7 6",value:x,onChange:t=>w(t.target.value)})):null,o==="meihua"?we("起卦方式",l("div",{className:"mp-seg"},l("button",{className:Pe==="time"?"on":"",onClick:()=>Ti("time")},"时间"),l("button",{className:Pe==="number"?"on":"",onClick:()=>Ti("number")},"数字"))):null,o==="meihua"&&Pe==="number"?we("第一个数",l("input",{className:"mp-input",value:Sa,placeholder:"如 17",onChange:t=>ua(t.target.value)})):null,o==="meihua"&&Pe==="number"?we("第二个数",l("input",{className:"mp-input",value:ra,placeholder:"如 29",onChange:t=>Ha(t.target.value)})):null,o==="meihua"&&Pe==="number"?we("动爻（可空）",l("input",{className:"mp-input",value:Ie,placeholder:"1-6",onChange:t=>B(t.target.value)})):null,o==="zeri"?we("所办事项",l("select",{className:"mp-input",value:St,onChange:t=>hn(t.target.value)},[["常用",["嫁娶","搬家入宅","出行","开业","签订合同","祭祀"]],["婚嫁",["嫁娶","订婚","领证","提亲","收送聘金","满月酒"]],["生活",["搬家","入宅","旅行","访亲友","入学","求医","祭祀"]],["建造",["动土","装修","装修建造","安葬","试车买车"]],["工商",["开业","交易","投资","签订合同","签约","纳财","赴任"]]].map(([t,u])=>l("optgroup",{key:t,label:t},u.map(z=>l("option",{key:`${t}-${z}`,value:z},z)))))):null,o==="convert"?we("转换方向",l("div",{className:"mp-seg"},l("button",{className:Pa==="solar2lunar"?"on":"",onClick:()=>Gt("solar2lunar")},"公历 → 农历"),l("button",{className:Pa==="lunar2solar"?"on":"",onClick:()=>Gt("lunar2solar")},"农历 → 公历"))):null,o==="convert"&&Pa==="lunar2solar"?we("农历日期",l("input",{className:"mp-input",value:Ja,placeholder:"如 2026-9-17",onChange:t=>Mt(t.target.value)})):null,o==="convert"&&Pa==="lunar2solar"?l("label",{className:"mp-check"},l("input",{type:"checkbox",checked:Qa,onChange:t=>Nt(t.target.checked)})," 闰月"):null,o==="zeri"?we("看多少天",l("input",{className:"mp-input",type:"number",min:1,max:60,value:Xa,onChange:t=>bn(t.target.value)})):null,o==="zeri"?we("候选日（可空，只比这几天）",l("input",{className:"mp-input",placeholder:"如 2026-12-01, 2026-12-08, 2026-12-15",value:mt,onChange:t=>Wa(t.target.value)})):null,o==="zeri"?we("当事人属相（可空）",l("select",{className:"mp-input",value:Ee,onChange:t=>ct(t.target.value)},l("option",{value:""},"不排除"),["鼠","牛","虎","兔","龙","蛇","马","羊","猴","鸡","狗","猪"].map(t=>l("option",{key:t,value:t},t)))):null,o==="xiaoliuren"?we("起课方式",l("div",{className:"mp-seg"},l("button",{className:da==="time"?"on":"",onClick:()=>Zt("time")},"时间"),l("button",{className:da==="number"?"on":"",onClick:()=>Zt("number")},"报数"))):null,o==="xiaoliuren"&&da==="number"?we("第一个数",l("input",{className:"mp-input",type:"number",min:1,max:99,value:ja,onChange:t=>et(t.target.value)})):null,o==="xiaoliuren"&&da==="number"?we("第二个数",l("input",{className:"mp-input",type:"number",min:1,max:99,value:Ta,onChange:t=>xn(t.target.value)})):null,o==="xiaoliuren"&&da==="number"?we("第三个数",l("input",{className:"mp-input",type:"number",min:1,max:99,value:At,onChange:t=>vn(t.target.value)})):null,o==="mbti"?l("div",{className:"mp-quiz-wrap"},l("div",{className:"mp-lbl"},"十六型人格问卷 · 4 题一页，按 1（完全不像）到 5（很像我）打分"),l(cs,{answers:Tt,page:Hn,onPick:(t,u)=>yn(z=>{const j=z.slice();return j[t]=u,j}),onPage:t=>wn(u=>Math.max(0,Math.min(u+t,Math.max(0,Math.ceil(en().total/Wt)-1)))),onSubmit:_t,onClear:()=>{yn(new Array(en().total).fill(null)),wn(0),y(null)}})):null,o==="constitution"?l("div",{className:"mp-quiz-wrap"},l("div",{className:"mp-lbl"},"中医体质问卷 · 9 种体质各 5 题，共 45 题 · 5 题一页，按 1（没有）到 5（总是）打分"),l(ms,{paper:ut,answers:at,page:Dn,onPick:(t,u)=>Yt(z=>{const j=z.slice();return j[t]=u,j}),onPage:t=>$n(u=>Math.max(0,Math.min(u+t,Math.max(0,Math.ceil((ut&&ut.questions?ut.questions.length:Cn)/Jt)-1)))),onSubmit:_t,onClear:()=>{Yt(new Array(Cn).fill(null)),$n(0),y(null)}})):null,o==="trend"?we("算到几岁",l("input",{className:"mp-input",type:"number",min:10,max:100,value:pa,onChange:t=>ft(t.target.value)})):null,o==="fengshui"?we("看什么",l("div",{className:"mp-seg"},l("button",{className:na==="natal"?"on":"",onClick:()=>tt("natal")},"命卦"),l("button",{className:na==="advise"?"on":"",onClick:()=>tt("advise")},"门主灶"),l("button",{className:na==="xuankong"?"on":"",onClick:()=>tt("xuankong")},"玄空"))):null,o==="fengshui"&&na!=="natal"?we("坐山（24 山）",l("input",{className:"mp-input",value:Lt,placeholder:"如 子 / 乾",onChange:t=>zn(t.target.value)})):null,o==="fengshui"&&na!=="natal"?we("朝向（24 山）",l("input",{className:"mp-input",value:Ct,placeholder:"如 午 / 巽",onChange:t=>jn(t.target.value)})):null,o==="fengshui"&&na==="xuankong"?we("运（1–9）",l("input",{className:"mp-input",type:"number",min:1,max:9,value:gt,onChange:t=>kn(t.target.value)})):null,o==="name"?we("看什么",l("div",{className:"mp-seg"},l("button",{className:ca==="assess"?"on":"",onClick:()=>e("assess")},"评名字"),l("button",{className:ca==="generate"?"on":"",onClick:()=>e("generate")},"生成候选"))):null,o==="name"?we("姓",l("input",{className:"mp-input",value:n,placeholder:"如 李",onChange:t=>i(t.target.value)})):null,o==="name"&&ca==="assess"?we("名字",l("input",{className:"mp-input",value:p,placeholder:"如 沐宸",onChange:t=>s(t.target.value)})):null,o==="name"&&ca==="generate"?we("候选个数",l("input",{className:"mp-input",type:"number",min:1,max:20,value:d,onChange:t=>c(t.target.value)})):null),ge?l("div",{className:"mp-checks"},l("label",{title:"按出生地经度把钟表时间换算成真太阳时"},l("input",{type:"checkbox",checked:st,onChange:t=>Ga(t.target.checked)}),"真太阳时"),l("label",{title:"23:00–23:59 出生时：勾选=按次日日柱起时柱；不勾=仍用当日日柱"},l("input",{type:"checkbox",checked:Za,onChange:t=>Ya(t.target.checked)}),"晚子时换日"),l("label",{title:"开启后会请求 OpenStreetMap，把区县/村落到更精确的坐标"},l("input",{type:"checkbox",checked:m,onChange:t=>g(t.target.checked)}),"联网精确到区县")):null,Ca(o)||o==="guanyin"?l("div",{className:"mp-askblock"},l("span",{className:"mp-lbl"},o==="guanyin"?"所问之事（可留空）":"所问之事（必填）"),l("textarea",{className:"mp-textarea"+(oe?" invalid":""),rows:2,value:Ge,placeholder:o==="guanyin"?"心里那件事，一句话即可；不写也行。":"用一句话描述所问之事，例如：今年是否适合换工作？",onChange:t=>{xa(t.target.value),Xe(!1)},onBlur:t=>_i(void 0,t.target.value)})):null,o==="mbti"||o==="constitution"?null:l("div",{key:"actions",className:"mp-actions"},l("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginRight:8},onClick:Bs,title:"用固定示例盘看完整报告（不改动你已填的数据）"},"看示例"),f&&!k?l("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginRight:8},onClick:()=>K(!0),title:"出盘后参数区是只读的：点这里解锁，改完再点排盘更新结果"},"修改参数"):null,l("button",{className:"mp-btn",onClick:_t,title:"时间仍为自动时，点它会取当下再起卦"},o==="tarot"?"抽牌":o==="qian"||o==="guanyin"?"摇签":o==="bazi"||o==="ziwei"?"排盘":o==="hepan"?"合盘":o==="qimen"?"起局":_n.indexOf(o)>=0?"看结果":"起卦"))),l("div",{key:"hint",className:"mp-hint"},fe.hint),E.length||va.length?l("div",{key:"hist",className:"mp-hist"},l("div",{className:"mp-hist-h"},l("span",null,E.length?"最近排过":"卦例库"),l("span",{className:"mp-hist-acts"},E.length?l("button",{className:"mp-hist-clear",onClick:mo,title:"只清「最近排过」，卦例库不动"},"清空最近"):null,l("button",{className:"mp-hist-clear mp-hist-more",onClick:fo},va.length?`卦例库 ${va.length}`:"卦例库"))),l("div",{className:"mp-hist-list"},E.map((t,u)=>l("button",{key:u,className:"mp-hist-item",title:`${String(t.date||"")} ${t.hourUnknown?"时辰未知":String(t.time||"")}`,onClick:()=>Ri(t)},l("b",null,(Ma.find(z=>z.k===t.kind)||{}).label||t.kind),l("span",null,t.label||"—"),l("i",null,`${String(t.date||"").slice(5)} ${t.hourUnknown?"时辰未知":String(t.time||"")}`))))):null,ze==="cast"&&De?l("div",{key:"auto",className:"mp-auto"},pe.cast?`起卦时刻用的是你手动填的（${ne}）；想跟随当下，把时间改回或清空即可。`:`起卦时刻已自动取本机时间（${ne}），每次点起卦都会重新取当下；想固定时刻就在上面改。`):null,X?l("div",{key:"err",className:"mp-err",role:"alert"},X):null,M?l("div",{key:"ntc",className:"mp-note",role:"status"},M):null,Ne?l("div",{key:"load",className:"mp-note",role:"status"},"正在加载本页需要的引擎…"):null,!f&&!X?l("div",{key:"empty",className:"mp-empty"},o==="qian"?l("button",{key:"qoracle",type:"button",className:"mp-qn-oracle"+(q?" shaking":""),title:"点一下，摇一支今日福签",onClick:Ai,dangerouslySetInnerHTML:{__html:H.qianOracleHTML()}}):o==="guanyin"?l("button",{key:"loracle",type:"button",className:"mp-qn-oracle mp-lq-oracle"+(q?" shaking":""),title:"点一下，摇一支观音灵签",onClick:Ai,dangerouslySetInnerHTML:{__html:H.guanyinOracleHTML()}}):null,l("b",null,o==="ziwei"||o==="bazi"?"填好出生信息，点「排盘」":o==="tarot"?"写下想问的事，点「抽牌」":o==="qian"?"轻点签筒，摇出今天的福签":o==="guanyin"?"轻点签筒，摇一支观音灵签":o==="mbti"?"按 1–5 给题目打分，答满 12 题就能看结果":o==="constitution"?"按 1–5 给题目打分，答满 27 题就能看结果":_n.indexOf(o)>=0?"填好参数，点「看结果」":"写下所问之事，点「起卦」"),o==="ziwei"||o==="bazi"?"出生日期、时刻与性别即可；出生地只影响真太阳时。默认填的是示例生辰，排自己的盘请先改日期与时刻。":o==="qian"?"同一天只此一签，次日自换；想回看前几天，结果里列了最近七日。":o==="guanyin"?"一事一签，同一件事可以重摇；签号与签文只在本机计算。":o==="mbti"?"4 题一页，答案只在本地参与计算，不会上传。":o==="constitution"?"5 题一页，答案只在本地参与计算，不会上传；这是自评问卷，不是医学诊断。":_n.indexOf(o)>=0?"按上面的选项填好参数即可；全部在本机计算，不上传。":"起卦时刻已自动取当下，也可以手动改。"):null,f?l("div",{key:"card",className:"mp-card mp-flat",role:"region","aria-label":"排盘结果","aria-live":"polite",onClick:Js,dangerouslySetInnerHTML:{__html:ns({head:H.envHeadHTML(f.it,{folded:In()})||H.factHeadHTML(f.r&&f.r.factHead),body:H.envBodyHTML(f.it,{folded:In()}),chart:Ns(f),shortId:window.__MPCompose?window.__MPCompose.shortIdHTML(f.r.shortId):"",castAt:Qs(f),solar:H.solarLineHTML(f.r),interpret:H.resultWithInterpret("",f.it,{folded:In(),noHead:!0,noBody:!0}),sign:H.signatureHTML(),revision:H.revisionHTML(f.r.revision),handle:H.handleHTML(f.r.handle),shadow:H.shadowHTML(f.r.shadow,f.shadowDiff),trace:H.traceHTML(f.r.trace,f.r.system,f.r.traceText),caliber:H.caliberHTML(f.caliber),perf:H.perfHTML(ae)},f.r&&f.r.system)}}):null,f?l("div",{key:"bar",className:"mp-bar"},l("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px"},onClick:eo,title:"复制盘面 + 原解析文字；全解请用「存 PDF」"},de||"复制文字结果"),l("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginLeft:8},onClick:oo,title:"打开 A4 精装预览：封面、盘面、全解、应期、方法页；可打印或另存为 PDF"},"存 PDF"),l("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginLeft:8},onClick:io,title:"导出盘面 + 原解析为 Markdown；全解请用「存 PDF」"},"存 .md"),l("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginLeft:8},onClick:so,title:"生成 PNG：四柱 / 十二宫 + 一句结论 + 五条摘要，适合直接发人；解释留在 PDF 里"},"存盘面图"),f.kind!=="guanyin"?l("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginLeft:8},onClick:ho,disabled:!!Un,title:Un?"这张盘已经在本机卦例库里，不用重复存":"把这张盘的参数存进卦例库，日后可回填重排、标应验"},Un?"已存入卦例库":"存入卦例库"):null):null,f&&f.kind!=="guanyin"&&!On?l("p",{key:"nudge",className:"mp-nudge"},"这张盘只在你自己这台设备上算，不上传、不联网。过些天回头想看看它准不准，先「存入卦例库」，之后在卦例库里标应验就行——愿意记就记，不记也能照常用。",l("button",{type:"button",className:"mp-nudge-x",onClick:()=>{try{window.localStorage.setItem("dsh-metaphysics/nudge-off","1")}catch{}$t(!0)},title:"以后不再出现这行"},"不再提示")):null,f?l("div",{key:"ask",className:"mp-askbox",style:{flexWrap:"wrap"}},l("input",{className:"mp-input",value:_a,maxLength:120,placeholder:"追问：如 2027 年事业怎么样（回车提交）",onChange:t=>un(t.target.value),onKeyDown:t=>{t.key==="Enter"&&Ei()}}),l("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px"},onClick:Ei},"追问"),l("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginLeft:8},onClick:Pi,title:ce.ref?"把这张盘的摘要和你的问题一起发进 DSH 对话窗，由对话里的模型接着答":"对话窗没接上：点它会把提问放进剪贴板，粘进对话窗就行"},"问进对话"),ce.ref?null:l("div",{key:"bridgediag",className:"mp-note",style:{marginTop:6,fontSize:11,flexBasis:"100%"}},(ce.conversationSeats===!1?ce.seatLocked?"对话入口被 profile 关掉了（metaphysics 段里 conversationSeats: false）：下面这些按钮只会把提问放进剪贴板。要开就改 profile，重启 dsh。":"对话入口关着：下面这些按钮只会把提问放进剪贴板。把表单顶部「对话入口：关」改成开，重启面板后生效。":"对话窗没接上：下面这些按钮会把提问放进剪贴板，选一条粘进对话窗就行。")+(is()?"（"+$i()+"）":"")),rt?l("div",{key:"chatnote",className:"mp-note",style:{marginTop:6,fontSize:12,flexBasis:"100%"}},rt):null):null,f?l("div",{key:"bridge",className:"mp-bridge"},l("span",{className:"mp-bridge-lbl"},ce.ref?"桥可用；也可以：":"这些会复制到剪贴板："),Li.map(([t,u,z])=>l("button",{key:t,type:"button",className:"mp-chip","data-bridge-copy":t,title:z,onClick:j=>Xs(t,j.currentTarget)},u))):null,fn?l("div",{key:"fx",className:"mp-fx",dangerouslySetInnerHTML:{__html:H.followupHTML(fn)}}):null,f&&f.kind==="bazi"&&f.r.past?l("div",{key:"verify",className:"mp-verify"},l("div",{className:"mp-verify-h"},"先核对过去几年：这盘说的事，对得上吗",dt?l("span",{className:"mp-verify-saved"},`已存 ${dt.answered} 项 · ${dt.at}`):null),f.r.past.rows.map(t=>l("div",{key:t.year,className:"mp-verify-row"},l("span",{className:"mp-verify-txt"},`${t.year} ${t.ganzhi} · ${t.theme}`),l("span",{className:"mp-verify-btns"},["yes","no","unsure"].map(u=>l("button",{key:u,className:"mp-chip"+(zt[t.year]===u?" on":""),onClick:()=>{const z=Object.assign({},zt,{[t.year]:u});lt(z),Hi(z)}},u==="yes"?"准":u==="no"?"不准":"不确定"))))),l("div",{className:"mp-verify-foot"},l("button",{className:"mp-btn ghost",style:Mn,onClick:po},"算贴合度"),Ka?l("span",{className:"mp-verify-fit"},`命中 ${Ka.yes}/${Ka.answered}（${Ka.level}）：${Ka.advice}`):null,dt?l("button",{className:"mp-btn ghost",style:Mn,onClick:ro},"清空已存"):null,dt?l("button",{className:"mp-btn ghost",style:Mn,onClick:lo},"导出核对记录"):null)):null,f&&f.kind==="bazi"?l("div",{key:"rect",className:"mp-rect"},l("div",{className:"mp-verify-h"},"不确定几点出生？填几件过去的事，反推时辰"),Ut.map((t,u)=>l("div",{key:u,className:"mp-rect-row"},l("input",{className:"mp-input",type:"number",min:1900,max:2100,value:t.year,onChange:z=>qt(Ut.map((j,h)=>h===u?Object.assign({},j,{year:z.target.value}):j))}),l("select",{className:"mp-input",value:t.kind,onChange:z=>qt(Ut.map((j,h)=>h===u?Object.assign({},j,{kind:z.target.value}):j))},[["career","事业变动"],["wealth","财运"],["love","感情"],["move","搬迁/出行"],["health","健康"],["other","其他"]].map(([z,j])=>l("option",{key:z,value:z},j))))),l("button",{className:"mp-btn ghost",style:Mn,onClick:co},"计算候选时辰"),za?za.error?l("div",{className:"mp-rect-err"},za.error):l("div",{className:"mp-rect-out"},l("div",{className:"mp-verify-fit"},za.note),za.candidates.slice(0,6).map(t=>l("div",{key:t.hour,className:"mp-rect-cand"+(t===za.best?" best":"")},`${t.label} · 时柱 ${t.hourGanzhi} · 日柱 ${t.dayGanzhi} · 命中 ${t.hits}/${t.total}`))):null):null,!f&&!X?l("div",{key:"ph",className:"mp-dim",style:{marginTop:24,fontSize:12}},"选择体系后点「排盘」。所有计算在本机完成，不上传任何数据。"):null,l("div",{key:"fb",className:"mp-fb"},l("div",{className:"mp-fb-h"},l("span",{className:"mp-fb-t"},"用得不对、读不懂、或算得跟别家不一样？"),l("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"4px 10px"},onClick:Oi,title:"生成一份含输入、版本、环境与结果摘要的报告，粘贴到 issue / 邮件 / 群聊即可"},N||"复制反馈报告"),l("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"4px 10px",marginLeft:6},onClick:()=>no(),title:"在浏览器打开 GitHub issue（报告已复制到剪贴板，粘进去即可）"},"开 issue")),l("div",{className:"mp-fb-b"},"有疑问？",l("a",{href:"mailto:1129440028@qq.com?subject="+encodeURIComponent("[反馈] 烛微命盘"),style:{color:"inherit"},title:"点开直接写邮件，不用复制任何东西"},"1129440028@qq.com"),"　·　",l("a",{href:"https://pd.qq.com/s/Nb18ikqqfl",target:"_blank",rel:"noopener noreferrer",style:{color:"inherit"},title:"腾讯频道「烛微命盘」：排盘求助、命例交流、功能与bug、术语与依据"},"交流频道"),A?l("span",{className:"mp-fb-note"},"　"+A):null)),uo?l("div",{key:"cases",className:"mp-cases-layer",role:"dialog","aria-modal":"true","aria-label":"卦例库",onClick:t=>{t.target===t.currentTarget&&Gn()}},l("div",{className:"mp-cases-box"},l("div",{className:"mp-cases-h"},l("b",null,`卦例库 · ${Zn.length}/${va.length}`),l("button",{className:"mp-cases-x",onClick:Gn,"aria-label":"关闭"},"✕")),l("div",{className:"mp-cases-tabs"},[["all","全部"]].concat(H.CASE_STATUS.map(t=>[t,H.caseStatusLabel(t)])).map(t=>l("button",{key:t[0],className:"mp-chip"+(Bn===t[0]?" on":""),onClick:()=>Fi(t[0])},`${t[1]} ${go(t[0])}`))),l("div",{className:"mp-cases-list"},Zn.length?Zn.map(t=>bo(t)):l("div",{className:"mp-empty"},"这一栏还空着。看结果时点「存入卦例库」，想要的盘才会记进来；过些天回来标应验。")),l("div",{className:"mp-cases-f"},l("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"4px 10px"},onClick:()=>Bi(!1)},"导出 JSONL"),l("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"4px 10px",marginLeft:6},onClick:()=>Bi(!0),title:"去掉出生年份（只留月日）、时刻整点化、去掉出生地——发给群里也不露个人信息"},"导出脱敏版"),l("span",{className:"mp-cases-tip"},"只存参数与一句摘要，不存盘面；点条目回填重排。")))):null];return l("div",{className:"mp-wrap"},zo)}function Cs(o){try{if(typeof styles<"u"&&styles&&typeof styles.insert=="function")return styles.insert(o)}catch(r){console.error("[metaphysics] styles.insert 不可用，改用 DOM 注入",r)}try{const r=document.createElement("style");return r.setAttribute("data-plugin","@local/metaphysics"),r.textContent=o,document.head.appendChild(r),()=>r.remove()}catch(r){return console.error("[metaphysics] DOM 注入样式也失败",r),()=>{}}}let qi=!1;function _s(){try{const o=document.documentElement;if(!o||!document.body)return;const r=document.createElement("span");r.setAttribute("aria-hidden","true"),r.style.cssText="position:absolute;left:-9999px;top:0;width:0;height:0;pointer-events:none;background:var(--dsw-alias-brand-primary)",document.body.appendChild(r);const q=getComputedStyle(r).backgroundColor;r.remove();const te=ga&&typeof ga.pickOnColor=="function"?ga.pickOnColor(q):"";te&&o.style&&o.style.getPropertyValue("--mp-on-brand")!==te&&o.style.setProperty("--mp-on-brand",te)}catch{}}function Es(){try{const o=document.documentElement,r=document.body,q=[o&&o.className,o&&o.getAttribute("data-theme"),o&&o.getAttribute("data-color-mode"),r&&r.className,r&&r.getAttribute("data-theme"),r&&r.getAttribute("data-color-mode")].filter(Boolean).join(" ");if(/(^|[\s_-])(dark|night|dim)([\s_-]|$)/i.test(q))return"dark";if(/(^|[\s_-])(light|day)([\s_-]|$)/i.test(q))return"light";const te=re=>{if(!re)return"";try{return getComputedStyle(re).backgroundColor||""}catch{return""}};for(const re of[r,o]){const Q=te(re),se=/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/.exec(Q);if(!se||se[4]!==void 0&&parseFloat(se[4])<=.4)continue;const ne=[se[1],se[2],se[3]].map(Te=>(Te=parseInt(Te,10)/255,Te<=.03928?Te/12.92:Math.pow((Te+.055)/1.055,2.4)));return .2126*ne[0]+.7152*ne[1]+.0722*ne[2]<.45?"dark":"light"}}catch{}try{return window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}catch{return"light"}}function Ps(){try{const o=document.documentElement;if(!o)return;const r=Es();o.getAttribute("data-mp-theme")!==r&&o.setAttribute("data-mp-theme",r)}catch{}}function Os(){if(qi)return;qi=!0;const o=()=>{Ps(),_s()};o();try{const r=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)");r&&typeof r.addEventListener=="function"&&r.addEventListener("change",o)}catch{}try{if(typeof MutationObserver=="function"){const r=q=>{q&&new MutationObserver(o).observe(q,{attributes:!0,attributeFilter:["class","data-theme","data-color-mode","style"]})};r(document.documentElement),r(document.body)}}catch{}}function Si(o,r){const q=Q=>{try{return!!(Q&&typeof Q=="object"&&"conversationSeats"in Q)}catch{return!1}},te=Q=>{try{return Q()}catch{return}},re=[r,te(()=>o.config),te(()=>o.options.config),te(()=>o.plugin.config),te(()=>o.scope.config)].find(q);if(re)return ce.seatLocked=!0,re;try{const Q=localStorage.getItem("metaphysics.conversationSeats");if(Q)return{conversationSeats:Q}}catch{}return null}function Mi(o){if(!o||typeof o!="object")return!0;const r=o.conversationSeats;if(r==null)return!0;if(r===!1||r===0)return!1;const q=String(r).trim().toLowerCase();return!(q==="false"||q==="0"||q==="off"||q==="no"||q==="none"||q==="hidden")}function Ni(o){const r=o&&typeof o=="object"?o.conversationSeats:void 0;if(r==null)return!0;const q=String(r).trim().toLowerCase();return!(q==="quiet"||q==="silent"||q==="nobutton"||q==="no-button"||q==="buttonless")}function Hs(o,r){try{const T=Cs(ps+(H&&H.CSS?H.CSS:""));typeof o.effect=="function"&&typeof T=="function"&&o.effect(()=>T)}catch(T){console.error("[metaphysics] 样式注入失败",T)}try{Os()}catch(T){console.error("[metaphysics] 字色同步失败",T)}let q=null;try{q=o&&o.slots||(o&&typeof o.get=="function"?o.get("slots"):null)}catch(T){console.error("[metaphysics] 取 slots 服务失败",T)}if(!q||typeof q.register!="function"){console.error("[metaphysics] slots 服务不可用，面板未注册");return}try{ce.injectType=typeof q.inject;const T=typeof q.spec=="function"?q.spec("conversation.input.right"):null;ce.spec=T?T.kind+"/"+T.scope:"未声明"}catch(T){ce.spec="取声明失败",ki(T)}const te=T=>{if(typeof T=="function")return T;if(T&&typeof T=="object"){for(const J of["dispose","off","cancel","unregister"])if(typeof T[J]=="function")return()=>{try{T[J]()}catch{}}}return()=>{}},re=(T,J)=>{try{const ie=q.register(T,J);return ce.regs+=1,ce.seatOk[T.name]=!0,te(ie)}catch(ie){return ki(ie),()=>{}}},Q=(T,J)=>{const ie=()=>{const ke=J();return ce.contribution=(ce.contribution?ce.contribution+",":"")+(T+(typeof ke=="function"?" 已挂上":" 未挂上")),ke};try{typeof q.inject=="function"?q.inject(T,ie):ie()}catch(ke){console.error("[metaphysics] 等待槽位失败："+T,ke);try{ie()}catch(je){console.error("[metaphysics] 直接注册也失败："+T,je)}}};Q("sidebar.panellist",()=>re({name:"sidebar.panellist",id:"metaphysics",order:20,label:()=>"烛微命盘 v"+(window.__MP_VER||"")},fs)),Q("main",()=>re({name:"main",key:"metaphysics"},T=>l(us,null,l(Ls,T))));const se=(T,J)=>{const ie=()=>{try{const je=q.inject(T,J);return ce.contribution=(ce.contribution?ce.contribution+",":"")+(T.replace("conversation.","")+(typeof je=="function"?" 已挂上":" 未挂上")),je}catch(je){console.error("[metaphysics] 槽位注册失败："+T,je);try{return J()}catch(Ye){console.error("[metaphysics] 直接注册也失败："+T,Ye);return}}};let ke;try{typeof o.effect=="function"?ke=o.effect(ie,"metaphysics: "+T):ke=ie()}catch(je){console.error("[metaphysics] effect 包裹失败："+T,je),ke=ie()}typeof ke=="function"&&ce.seatDisposers.push(ke)},ne=Si(o,r),Me=Mi(ne);ce.conversationSeats=Me,ce.chipOn=Ni(ne);const Te=()=>ce.chipOn===!1?Ms:Ss;if(!Me)return;se("conversation.input.right",()=>re({name:"conversation.input.right",id:"metaphysics-ask",order:40},Te())),se("conversation.composer.dock",()=>re({name:"conversation.composer.dock",id:"metaphysics-dock",order:60},zi));let Ve=!1;const Re=()=>{ce.ref||Ve||(Ve=!0,ce.seatOk["conversation.input.right"]||re({name:"conversation.input.right",id:"metaphysics-ask",order:40},Te()),ce.seatOk["conversation.composer.dock"]||re({name:"conversation.composer.dock",id:"metaphysics-dock",order:60},zi))};let Be=20;const xe=()=>!!(ce.seatOk["conversation.input.right"]&&ce.seatOk["conversation.composer.dock"]),ee=()=>{ce.ref||Be<=0||xe()||(Be-=1,Re(),!xe()&&setTimeout(ee,700))};try{setTimeout(ee,700)}catch{}try{document.addEventListener("pointerdown",()=>{Ve=!1,Re()},{once:!0,capture:!0})}catch{}}return{inject:["slots"],apply(o,r){try{Hs(o,r)}catch(q){console.error("[metaphysics] apply 异常",q)}}}}});
