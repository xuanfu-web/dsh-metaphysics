window.__ModuleLoader__.load({id:"dsh-metaphysics",version:"0.90.3",factory(He){const yt=(function(){try{return He("react")}catch{return globalThis.React}})();if(!yt)return{inject:[],apply(){}};const d=yt.createElement,Hn={bazi:"client.chart.js",ziwei:"client.chart.js",hepan:"client.chart.js",trend:"client.chart.js",name:"client.name.js",fengshui:"client.fengshui.js",liuyao:"client.liuyao.js",meihua:"client.liuyao.js",qimen:"client.qimen.js",daliuren:"client.daliuren.js",tarot:"client.tarot.js",almanac:"client.almanac.js",convert:"client.convert.js",zeri:"client.zeri.js",chenggu:"client.chenggu.js",xiaoliuren:"client.xiaoliuren.js",qian:"client.qian.js",guanyin:"client.guanyin.js",star:"client.star.js",numerology:"client.numerology.js",mbti:"client.mbti.js",constitution:"client.constitution.js",wuyunliuqi:"client.wuyunliuqi.js",taiyi:"client.taiyi.js"},Rn={"client.chart.js":["core","interpret"],"client.report.js":["core"],"client.prose.js":["core"],"client.overview.js":["core"],"client.name.js":["core"],"client.fengshui.js":["core"],"client.liuyao.js":["core","interpret"],"client.qimen.js":["core","interpret"],"client.daliuren.js":["core","interpret"],"client.tarot.js":["core","interpret"],"client.almanac.js":["core"],"client.convert.js":["core"],"client.zeri.js":["core"],"client.chenggu.js":["core"],"client.xiaoliuren.js":["core"],"client.qian.js":["core"],"client.guanyin.js":["core"],"client.star.js":["core"],"client.numerology.js":["core"],"client.mbti.js":["core"],"client.constitution.js":["core"],"client.wuyunliuqi.js":["core"],"client.taiyi.js":["core"]},Di={core:"client.shared.js",interpret:"client.shared-interpret.js"},Dn=[{key:"general",label:"综合",dim:null,focus:""},{key:"wealth",label:"财运",dim:"work",focus:"钱财进出的落点主要看「工作与职业选择」与「事业发展」这两条。"},{key:"career",label:"事业",dim:"career",focus:"事业发展这条与你的问题最直接。"},{key:"love",label:"感情",dim:"love",focus:"感情这条与你的问题最直接。"},{key:"health",label:"健康",dim:"health",focus:"健康这条与你的问题最直接；下面只作提醒，不作任何诊断。"},{key:"study",label:"学业",dim:"career",focus:"学业与考试更贴近「事业发展」这条，讲的是长期积累与阶段进展。"},{key:"travel",label:"出行",dim:"overall",focus:"出行与迁动更贴近「整体运势」这条，看的是当下这一段的大环境。"}];window.__MP_VER="0.90.3",window.__MPGroups=[{title:"问一件事",hint:"心里有一件具体的事，起一卦再决定",items:[{k:"liuyao",label:"六爻",tip:"问一件具体事，最接地气"},{k:"tarot",label:"塔罗",tip:"抽牌看选择"},{k:"meihua",label:"梅花",tip:"见闻起卦"},{k:"xiaoliuren",label:"小六壬",tip:"掐指一算"},{k:"qian",label:"福签",tip:"今天抽一支"},{k:"guanyin",label:"灵签",tip:"一事一签，可重摇"}]},{title:"看一个人",hint:"看自己或身边人的性情与格局",items:[{k:"bazi",label:"八字",tip:"看这人一辈子的大盘"},{k:"ziwei",label:"紫微",tip:"分宫细看哪方面顺哪方面堵"},{k:"hepan",label:"合盘",tip:"两人合不合"},{k:"mbti",label:"人格",tip:"16 型问卷"},{k:"constitution",label:"体质",tip:"九种体质"},{k:"trend",label:"人生K",tip:"一生走势",wide:!0}]},{title:"查日子",hint:"挑时间、换农历，看一年的气与方位",items:[{k:"almanac",label:"黄历",tip:"今日宜忌"},{k:"zeri",label:"择日",tip:"挑好日子"},{k:"convert",label:"农历",tip:"公历农历"},{k:"wuyunliuqi",label:"运气",tip:"一年大势"},{k:"fengshui",label:"风水",tip:"房屋朝向"},{k:"name",label:"起名",tip:"八字选字"}]},{title:"古籍考据",hint:"古法三式与整年气运：偏研究向，日常咨询少用",items:[{k:"qimen",label:"奇门",tip:"看方位时机"},{k:"daliuren",label:"六壬",tip:"占事断来意"},{k:"taiyi",label:"太乙",tip:"积年推局"}]}],window.__MP_UNRELEASED=0;const U={};U.DIRECTIONS=Dn,U.compute=()=>{throw new Error("命理引擎尚未加载")};const Fn=Object.create(null),cn=Object.create(null);function Fi(s){return Hn[s]||Hn.bazi||"client.chart.js"}const In=()=>typeof performance<"u"&&performance.now?performance.now():Date.now(),Bn={},At=Object.create(null);function Gn(s){if(Bn[s])return Promise.resolve();if(!At[s]){const o=Di[s];At[s]=He.async(`./${o}`).then(()=>{const z=globalThis.__MP_SHARED_READY__;if(!z||z[s]!==!0)throw new Error(`命理引擎共享分块 ${o} 未注册`);Bn[s]=!0}).catch(z=>{throw At[s]=null,z})}return At[s]}async function Ii(s){const o=Rn&&Rn[s]||["core"];await Gn("core"),o.includes("interpret")&&await Gn("interpret")}async function Bi(s){const o=Fi(s);let z=Fn[o];const X=!!z,Y=In();if(!z){if(!He||typeof He.async!="function")throw new Error("当前宿主不支持客户端分块加载（require.async 缺失），请升级 DeepSeek Harness");await Ii(o);let W=cn[o];W||(W=He.async(`./${o}`).then(Q=>{const ee=Q&&(Q.Engine||Q.default);if(!ee||typeof ee.compute!="function")throw new Error(`命理引擎分块 ${o} 未返回 Engine`);return Fn[o]=ee,ee}),cn[o]=W,W.catch(()=>{}).then(()=>{delete cn[o]})),z=await W}for(const W of Object.keys(z))z[W]!==void 0&&(U[W]=z[W]);return Array.isArray(U.DIRECTIONS)||(U.DIRECTIONS=Dn),window.Engine=U,window.__MP_ENGINE_READY__=!0,window.__MP_LAST_LOAD={tab:s,chunk:o,cached:X,ms:Math.round((In()-Y)*10)/10},U}window.__mpEnsureEngine=Bi,window.Engine=U,(function(){const s={liuyao:!0,meihua:!0,daliuren:!0,tarot:!0},o=H=>!!s[H],z={general:"other",wealth:"business",career:"career",love:"love",health:"other",study:"career",travel:"action"},X=H=>z[H]||"other",Y="#ffffff",W="#1c1a15";function Q(H){const D=String(H??"").match(/rgba?\(([^)]+)\)/i);if(!D)return null;const I=D[1].split(/[,\s/]+/).filter(Boolean).map(Number);return I.length<3||I.slice(0,3).some(V=>!Number.isFinite(V))||I.length>3&&Number.isFinite(I[3])&&I[3]<.95?null:[I[0],I[1],I[2]]}function ee(H){const D=String(H||"").replace("#",""),I=D.length===3?D.split("").map(V=>V+V).join(""):D;return/^[0-9a-f]{6}$/i.test(I)?[0,2,4].map(V=>parseInt(I.slice(V,V+2),16)):null}function he(H){const D=I=>{const V=I/255;return V<=.03928?V/12.92:Math.pow((V+.055)/1.055,2.4)};return .2126*D(H[0])+.7152*D(H[1])+.0722*D(H[2])}function ve(H,D){const I=he(H),V=he(D),$e=Math.max(I,V),qe=Math.min(I,V);return($e+.05)/(qe+.05)}function _e(H){const D=typeof H=="string"?Q(H):H;return D?ve(D,ee(Y))>=ve(D,ee(W))?Y:W:""}function Se(H){const D=String(H??"").trim();if(!D)return{lines:null,warning:""};const I=D.split(/[^0-9]+/).filter(Boolean).map(Number),V=I.filter($e=>![6,7,8,9].includes($e));return I.length===6&&V.length===0?{lines:I,warning:""}:{lines:null,warning:I.length!==6?`爻值需要正好 6 个数字（当前 ${I.length} 个），本次按随机摇卦。`:`爻值只能是 6/7/8/9（收到 ${V.join("/")}），本次按随机摇卦。`}}function Ne(H){const D=String(H??"").trim();if(!D)return null;const I=Number(D);return Number.isFinite(I)?I:null}function _(H){const D=H instanceof Date?H:new Date,I=V=>String(V).padStart(2,"0");return`${D.getFullYear()}-${I(D.getMonth()+1)}-${I(D.getDate())}`}window.__MPCore={NEED_ASK:s,needAsk:o,parseLines:Se,toNumber:Ne,parseRGB:Q,hexToRGB:ee,luminance:he,contrastRatio:ve,pickOnColor:_e,ON_DARK:Y,ON_LIGHT:W,kindOfDirection:X,todayStamp:_}})(),(function(){const s=`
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

.pp-grid{--zw-l1:13px;--zw-l2:11.5px;--zw-l3:10.5px;--zw-l4:9.5px;--zw-l5:12px}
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

  .pp-grid{grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(4,minmax(0,auto));gap:0;padding:0;--zw-l1:11px;--zw-l2:9.5px;--zw-l3:8.5px;--zw-l4:8.5px}
  .pp-cell{min-height:0;padding:3px 2px 4px;border-radius:0}
  .pp-center{grid-column:2/4;grid-row:2/4;order:0;border-radius:0;padding:5px 3px;gap:2px}
  .pp-center .ct-t1{font-size:12px;margin-bottom:2px;letter-spacing:.02em}
  .pp-center .ct-t2{font-size:9px;line-height:1.4}
  .pp-center .ct-t3{font-size:10.5px;letter-spacing:.16em;margin:2px 0}
  .pp-center .ct-t4{font-size:9px;line-height:1.45}
  .pp-center .pp-legend{font-size:8.5px;gap:4px;margin-top:3px;flex-wrap:wrap;line-height:1.4}

  .pp-stars{flex-direction:column;flex-wrap:nowrap;align-items:flex-start;justify-content:flex-start;gap:1px;line-height:1.4;min-height:0}
  .pp-st.main{font-size:var(--zw-l1)}
  .pp-st.good,.pp-st.bad,.pp-st.aux{font-size:var(--zw-l2)}
  .pp-st.minor{font-size:var(--zw-l3)}
  .pp-m{font-size:8.5px;padding:0 1px;vertical-align:0}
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
  .pp-center .pp-legend{font-size:8.5px;gap:4px;margin-top:3px;flex-wrap:wrap;line-height:1.4}
  .pp-stars{flex-direction:column;flex-wrap:nowrap;align-items:flex-start;justify-content:flex-start;gap:1px;font-size:11px;line-height:1.4;min-height:0}
  .pp-st.main{font-size:11px}
  .pp-st.good,.pp-st.bad,.pp-st.aux{font-size:9.5px}
  .pp-m{font-size:8.5px;padding:0 1px;vertical-align:0}
  .pp-b{font-size:10px;margin-left:3px;opacity:.9}
  .pp-ages{font-size:8.5px;line-height:1.45;margin-top:2px;word-break:break-all}
  .pp-foot{font-size:8.5px;line-height:1.4;gap:2px}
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
  .pp-st.main{font-size:10px}
  .pp-st.good,.pp-st.bad,.pp-st.aux{font-size:9px}
  .pp-foot .ft-pn{font-size:10px}
  .pp-center .ct-t1{font-size:11px}
  .pp-center .ct-t2,.pp-center .ct-t4{font-size:8.5px}
  .mp-dl-sc-c{min-width:80px}

  .mp-hy-box{padding:10px 10px 12px}
  .mp-hy-row{grid-template-columns:12px 30px minmax(56px,1fr) 42px 38px 28px;gap:4px;font-size:11.5px}
  .mp-hy-row.hy-plain{grid-template-columns:28px minmax(56px,1fr);gap:6px}
}

@container (max-width:430px){
  .pp-cell{padding:2px 1px 3px}
  .pp-st.main{font-size:10px}
  .pp-st.good,.pp-st.bad,.pp-st.aux{font-size:9px}
  .pp-foot .ft-pn{font-size:10px}
  .pp-center .ct-t1{font-size:11px}
  .pp-center .ct-t2,.pp-center .ct-t4{font-size:8.5px}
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
`,o=window.__PP=window.__PP||{};o.CSS=s;const z="data:image/webp;base64,UklGRloFAABXRUJQVlA4TE0FAAAvj8AjAA8w//M///MfeLDs/p/bRlKpKQx7wi5Hm3O55RfY3smJNUEYHucdoq+b3YFwqTECxI287k3PsMe8bItozoFovsAakilA3ihRmKC/4FL9AFaRPekBIvoPwXHbSFIZEOCemT086fYf8MUpmUDIY8jVeg0FRwMe09zva3GaZZIkqwCXkSWZ1jibAx1WCdHXcpllUB4bAozPsd3KpVxhDZcYZCITLBbiVKYIlKMdLSvcwbnNpTvwtCC8Z6KsZeouuOIKLlpqDkE8TFyhceiHaaAwd3zi/tDjLapOSN4PmOdrvOWH9wIlK3aj8jjjumW2xMj4ga9FiWAwSOWNhh9oMcdr3cFI3miPo/ZouWwxH9PC9988GSiE5mNmDhD+i1fCrpJk5sDDxPBfrUOqysxKnbuQUmqsNPR8LMjMXHwgyqOTVCqYmYsKd/hcJE5o3IGnZIKEl6J8zeLA0WB8Lrdye6xX0HCJNc6AOKlLKfsMOIy47/t+GIYhcZZYZ6mFfZZkgtZyNABA/Ox4eQGsCwCw8H6/nALZuM1Bq0/WXO6e+Jn42RaA/l+eT9QOm03nmt8vARl2R8OYKlSbTsfvzy1Dy27zxBPizSUgdZ7nMe3+8SdcPiOBoyXW+n9n+xl4D5trvoaTIAhHEcXwejjvNA2H5GHSwwdPCI237uENlecU4xNVD5z7fnkYpgjotwTgccvcqbnEyAohfHMq7iFQdXyi4uAb3ve1CFWQFjEieOBzfuArYzQe46oV4ke+licqyE18wjlsek9gAQBSFRFFO7BNp6MbxoxYZeJaizoIf7nEJbYAAD3D/mzPwQFReoxVWaFAIA9c11zG5plLklB5djiMJVlAIDQnaqClrj+BhRU54sLS6WhLMMI4tqf11dq3fmjEcdsJfvbHLZcFxxPiA+fFG7Uin8Q7cK47fvkeMAXGURxXNdSmtmEcE/4h8ITcOt971mpmkx34HwUAo1Bqtp/twXu8IQhpTHHVMOXfamo0U/G9utGFaf4BPAE4Wt0F1GyGHTjQ0bX9XUiKY1DTfRjjGFWz+TJPAFWYBgCMH7RMmPd63NfOQ48lmaTIutwzjzDru5M3huby5KtPCAELVF5g98m+8R56diPD94liqumOr83JkeHwBnmViSeENqdLqlzRhPCXf6BZa2B2BvR4b9GQjaM4Ahhn5w3j8TBmVnzQjMLEJ723IHx/iSx7Q/0WsaEh/BdPa+6NCF5LlLWAIsSf7PUNvy76i7eW8l6WFopAXsUZPygPT2UajMY3CJUd5WFZSwsi0Ce7Q3sfAOLduvKsQBwBj/fOAdG/8vIgHY8RXzWxaWPFX/5yCcjjo3dXq2KN2RkmuC4gSnmyRKDyXBE89LgWpfAbTzAbmkbGBH8SEB+YplD3871qPHW38kjLVaGgJo0ncymuKJm6JMlrPL0NkQZGS/Oulv+zmgduAQXsrU3RLzGdZnJw4wahsrbJga1rkLVxnvgAFxcXuK8UYWdvf7ndAqsVsMe+ubkWkIMBgVA1t9u01iVZa27Ai1quoLCztyS2wFqj+CfO9vYm1QupAyVHEUXE/aFFKFfJ4ZCYvZEbgfx9inYP2NoAgMZm7y8vsmCg4hjU2P4Hp9Ms6Fp3ejPKrA5qBH/AZVgfW2AB+Xoa5Ihgz+Hc6KbuUEaoeJi4tkEzFFw8oKyZLxZYyEGY5oijnaxwl88XmMpu2B0iZpVMZCJKYxAORnWQtf2xBbDSusDsbG/OAJ7w9dG7r6eFytUfAJcRrvnaebmbujcYXQU8pnHo69deHaQBRRTZ5+1Y4ni1XK1Vvj/DF6YAAA==",X="data:image/webp;base64,UklGRoAGAABXRUJQVlA4THQGAAAv48A4AA8w//M///MfeLDk/n8bWQ4dS45k7fRWtN67gMs5NgevDMw9LIcDzF7/CQQ4QYC2Dg30VdqlhuTYfQS3ioBrK2ESGyD4W1ChVJO8jOj/BGBV/n89xtjtMsUY68FBjDGmfE++zz3As+AsOGPsERxqQvl+7yLvupHbi3Hkh72PgrNzHLDBYh6Av80RV1oGqAOA1J5LjnQXllKpAlQT2VnsdoPF/Ir1M5SWFn1dDXvXwXVnOH5SKADACYB/Hw5LsHiJEUf0qIaaA8j8p8fiizIiQAQuDxzgmf8EVCNyHrDBYh6AGRSAB/zRA3gtAA8LlBfBYO9k4JnnnfnESDuHMcawmDPGbqdUcLZShR9aroKz7RLfd0YWbqi58q4zU3S+x4nXle/tPDmx6owUAHm86gC80ItEAMhhH2UXlgIgj1ejfNl5OcgN4J2BhThgoER5B8BiqEe6kW5Bjf4iBsiuhYU4YkCiQmQxRKtygKvGZV7mXoYKlKBNlRZHiMMc/j0vA49MdFggn5+pUo3Lg8y9DBXwJ7Qp6dRi10RrclAytDzzvYUo3sY+gUHmZajEYaQb6SCKZI65BJRDK/PgLH5OJdprtMiDRLU7RWtyUNKR6yCea1G8PVACQGnstTx8wnA9wL+PZ/n9z3E94BoA3cOW6hSB/ndD9xhVAYAHFGIOSlSTZBpKg97eRg5GFg71J2xVDtyMSLrHye8CfhicxZOFGuFjVxp7tw3IvOvQ15Dhk7ZmpJrUtsjLgfyucQPSvHxmMZwmks4g0z257UvXIc20OKCvLycv5x2nVoyG1r24Sy22RakanjXOIrXVRNe6TIsjRJHIA8+06yAOZsHjks3EEKUWoiijO2chbDWxYjS0KUwP0490AIwI1fYw0rXJOYy4iCFyqOah2o6tONEZ5H7KWSOO6OdlczojDhfUIp9jH1KLYcbkV3w0k4MSFbjSMtc9WA90Rr7w4rdlX896rnvFHiOeefFSL5PsdhFKCpIamZdPnL0OvN/K18KzvBxO0Vz+9Q3mR7vGZb4H+pHOuEzLYGRYsmG36/zMLwP8+3gCnjbs6494H6CA0bHJDfvK65jNQW7XcOUj/vqXXgdM2hlZaBmWff/bK8hXls1WrzAWMJcDN7sAtMj9QNH7rcv/DVuhjXhkkPl+pDMu06gN6kW/WQeMYcl8xjCbA9WAVDUu9wPwpdfxfiuplOSHNuIdJUr3me+Br9yiM1xpWbi+XsbPMCB6EeG/6IyM/NiakWpcB5CfaJ2FtNUCNWVcB3nYXBJNtdGxmliRg5wKPLtLLfqRrnUwkspdmKHF45SJitfFxdyldqqNqNxFq3JQArhMS9KiKFXDs8YpL44V6jFymeZXWhSJPPBMR4fNRbwNuKyRVIqiVA3fNY68sBVacKwaDW2SaaG0LErsXXbnMi8PVV+PdCNXWhZJpEfMZQxt+sMmpVIWJVq3a1zupa2GdmTFSAUo3XcG9PYworQoNOpPA2qcrUDlGP07pRKnkRWjXeAd5NGIAFkkynMYGSAPn7gVOXATPTyRBzxO0ft4muIAOtNnGuRQcwCd6QF5uJz8TGty4HoXUkCS/zlKFW52jXzt/in3wwkclOyKBJBXXhSJDDzTPNP93vX1ZZUj8oXucz+yaqQapwLID+SBRAWQl1SineGhfE8OlCgP5WXxOuo1vrqAfE9+TjmxIgclA5LOpLaCrVTgqnGkRV5uDyMdJZ0RjwY1l4Er7ZQWL18X845L9NjbA9LOpNbAVipwdedIi7zcRqtOKC0tROF3gau7VGmQF2EOf4Qo3DZwpUfcPHlc405abAu/C1w1KWmQ30XEGHsdZx5jyvfWYP82yGXaKS2Lsq/BoSY6g30y5/V19BwKzj4gLwG3axz9W1I5nCIHbHDmGTLXPSWySJTmSoNKeZj1fIm+pPz+CdcqXFNzQ/egUp1G2O0GZ54yvfLiZSILl+lUafHSof5UeADwdLoB8H4LCj8HcJqBZ3Sv4HfhmsKf8IBTqTBHXGlZuG2RKJ/CYK9l+HQ47wQF5H6Xl7vgf9ik9sFROZymlEfmxcu3t4XLdNqZnnRfr/H6ghfRrnDZ3Ug5AWxw5qk2RbUNQHujAnIvUc0yIhgRgJorj8zLYNbZzEuxpBpjjDGceUL51FagcmiBFjCSStRzxKMBvT3UgIkKNkITxyV6BIyxW+VTW4HKGVSOrfn/PA==",Y="2026-12-09",W=e=>String(e).padStart(2,"0");function Q(e){const n=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(e||""));if(!n)return!1;const i=Number(n[1]),l=Number(n[2]),r=Number(n[3]);if(l<1||l>12||r<1)return!1;const m=[31,i%4===0&&i%100!==0||i%400===0?29:28,31,30,31,30,31,31,30,31,30,31];return r<=m[l-1]}function ee(e){const n=/^(\d{4})\s*[年./-]\s*(\d{1,2})\s*[月./-]\s*(\d{1,2})\s*日?$/.exec(String(e||"").trim());if(!n)return"";const i=`${n[1]}-${W(n[2])}-${W(n[3])}`;return Q(i)?i:""}function he(e){const n=String(e||"").trim();if(/^\d{0,4}(-\d{0,2}){0,2}$/.test(n))return n;if(/[年月日/.]/.test(n)){const l=ee(n);if(l)return l}const i=n.replace(/\D/g,"").slice(0,8);return i.length<=4?i:i.length<=6?`${i.slice(0,4)}-${i.slice(4)}`:`${i.slice(0,4)}-${i.slice(4,6)}-${i.slice(6)}`}function ve(e){try{return JSON.parse(window.localStorage.getItem(e)||"null")}catch{return null}}function _e(e,n){try{window.localStorage.setItem(e,JSON.stringify(n))}catch{}}function Se(e){let n=2166136261;for(let i=0;i<e.length;i+=1)n^=e.charCodeAt(i),n=Math.imul(n,16777619)>>>0;return(n>>>0).toString(36)}function Ne(e){const n=new Date(e);if(Number.isNaN(n.getTime()))return"";const i=r=>new Date(r.getFullYear(),r.getMonth(),r.getDate()).getTime(),l=Math.round((i(new Date)-i(n))/864e5);return l<=0?"今天":l===1?"昨天":`${W(n.getMonth()+1)}-${W(n.getDate())}`}function _(){const e=new Date;return{date:`${e.getFullYear()}-${W(e.getMonth()+1)}-${W(e.getDate())}`,time:`${W(e.getHours())}:${W(e.getMinutes())}`}}o.isoDateOk=Q,o.normalizeDateText=ee,o.maskDateText=he,o.storeGet=ve,o.storeSet=_e,o.hash36=Se,o.dayLabel=Ne,o.nowParts=_;const H=".mp-askfree,.mp-askbox,.mp-askblock,.mp-askonly,.mp-seat";o.ASK_FREE=H,o.lockParams=function(e,n){if(!e||!e.querySelectorAll)return 0;let i=0;return e.querySelectorAll("input, select, textarea").forEach(l=>{if(l.closest(H)){l.disabled=!1,l.readOnly=!1;return}l.tagName==="SELECT"||l.type==="checkbox"||l.type==="radio"||l.type==="button"?l.disabled=!!n:l.readOnly=!!n,i++}),i};const D={主星:"main",吉星:"good",煞星:"bad",辅星:"aux",杂曜:"minor"},I={禄:"lu",权:"quan",科:"ke",忌:"ji"},V=new Set(["三台","八座","恩光","天贵"]),$e={庙:"good",旺:"good",得:"mid",利:"mid",平:"mid",不:"bad",陷:"bad"},qe={巳:[1,1],午:[1,2],未:[1,3],申:[1,4],辰:[2,1],酉:[2,4],卯:[3,1],戌:[3,4],寅:[4,1],丑:[4,2],子:[4,3],亥:[4,4]},Ee={乾:[1,1,1],兑:[1,1,0],离:[1,0,1],震:[1,0,0],巽:[0,1,1],坎:[0,1,0],艮:[0,0,1],坤:[0,0,0]},ya=["初爻","二爻","三爻","四爻","五爻","上爻"],a=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"),oa=(e,n,i)=>{const b=Math.round(43),x=e?`<rect x="0" y="${2.5}" width="104" height="7" rx="${1.6}" fill="currentColor"/>`:`<rect x="0" y="${2.5}" width="${b}" height="7" rx="${1.6}" fill="currentColor"/><rect x="${b+18}" y="${2.5}" width="${104-b-18}" height="7" rx="${1.6}" fill="currentColor"/>`;return`<svg class="mp-hex${n?" hex-on":""}${i?" "+i:""}" viewBox="0 0 104 12" preserveAspectRatio="none" aria-hidden="true" focusable="false">${x}</svg>`},$t={木:"M6 1.6V10.8M6 5.2 2.6 2.2M6 7.4 9.4 4.4",火:"M6 1.4C7.6 3.6 9.2 5.4 9.2 7.6A3.2 3.2 0 0 1 2.8 7.6C2.8 5.4 4.4 3.6 6 1.4Z",土:"M1.6 9.6h8.8M6 2.4v7.2M3.4 5.6h5.2",金:"M6 1.2 10.6 6 6 10.8 1.4 6Z",水:"M1.4 7.2C2.9 4.2 4.5 10.2 6 7.2 7.5 4.2 9.1 10.2 10.6 7.2"},Xe=e=>{const n=$t[e];return n?`<svg class="mp-wxi" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="${n}" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`:""},kt=e=>`<svg class="mp-trig" viewBox="0 0 14 10" aria-hidden="true" focusable="false">${(Ee[e]||[0,0,0]).slice().reverse().map((l,r)=>{const c=r*4;return l?`<rect x="0" y="${c}" width="14" height="2" rx="0.6" fill="currentColor"/>`:`<rect x="0" y="${c}" width="5.6" height="2" rx="0.6" fill="currentColor"/><rect x="8.4" y="${c}" width="5.6" height="2" rx="0.6" fill="currentColor"/>`}).join("")}</svg>`;o._hexBar=oa,o._wxIcon=Xe,o._triGlyph=kt;function Va(e,n,i){return!e||!e.length?"":e.map(l=>{const r=D[l.type]||"aux",c=l.mutagen?`<i class="pp-m ${I[l.mutagen]}">${l.mutagen}</i>`:"",m=n&&n[l.name],p=m?`<i class="pp-m view ${I[m]}">${m}</i>`:"",u=l.brightness?`<em class="pp-b ${$e[l.brightness]||"mid"}">${l.brightness}</em>`:"",b=l.inTemple?'<em class="pp-b good">庙</em>':"",x=i&&i[l.name]?Wa(i[l.name],l.name):"",y=V.has(l.name)?" st-sbg":"";return`<span class="pp-st ${r}${y}">${x}${l.name}${u}${b}${c}${p}</span>`}).join("")}function It(e){const n=[];for(let i=0;i<6;i++)n.push(e+i*12);return n.join(",")}const Qe=["命宫","兄弟","夫妻","子女","财帛","疾厄","迁移","交友","官禄","田宅","福德","父母"],Oe=["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"],Me=e=>(e%12+12)%12,Bt=(e,n)=>e!==n&&[Me(n+4),Me(n+8),Me(n+6)].includes(e);function _a(e,n,i,l,r,c,m,p){const u=qe[e.branch]||[1,1],b=Oe.indexOf(e.branch),x=["pp-cell"];b===n?x.push("pp-soul"):Bt(b,n)&&x.push("pp-tri"),e.isBody&&x.push("pp-shen"),p&&e.branch===p&&x.push("pp-laiyin"),u[0]===4&&x.push("pp-lastrow"),u[1]===4&&x.push("pp-lastcol");const y=e.shensha||{},k=Qe[Me(n-b)];let L="";if(b===n&&l){const N=O=>(D[O.type]||"")==="main";if(!(e.stars||[]).some(N)){const O=l.find(B=>Oe.indexOf(B.branch)===Me(b+6)),le=O?(O.stars||[]).filter(N):[];le.length&&(L=`<div class="pp-borrow" title="命宫无主星，借对宫（迁移宫）主星">借 ${le.map(B=>B.name).join(" ")}</div>`)}}return`<div class="${x.join(" ")}" data-pi="${b}" data-view="${i}" role="button" tabindex="0" aria-expanded="false" style="grid-row:${u[0]};grid-column:${u[1]}">
      <div class="pp-stars">${Va(e.stars,r,Ja(e))}</div>
      ${L}
      <div class="pp-ages">${It(e.xiaoxian.age)}</div>
      ${Gt(e,c)}
      ${Ea(e,m)}
      <div class="pp-foot">
        <div class="ft-l">
          <span class="ft-dx"><span class="pp-ss-txt">${y.boshi}</span> ${e.daxian.start}-${e.daxian.end}</span>
          <span class="pp-ss-txt">${y.jiangqian}</span>
          <span class="pp-ss-txt">${y.suiqi}</span>
        </div>
        <div class="ft-r">
          <span class="pp-ss-txt">${y.changsheng}</span>
          <span>${e.ganzhi}</span>
          <span class="ft-pn">${k}</span>
        </div>
      </div>
    </div>`}function Wa(e,n){return`<span class="pp-zha ${I[e]}" title="自化${a(e)}：${a(n)}·宫干化回本宫"><svg class="z-a" viewBox="0 0 22 9" role="img" aria-label="自化${a(e)}">
        <path class="z-shaft" d="M1 7C6.6 7 11.4 5.6 17.2 3.2"/>
        <path class="z-head" d="M20.2 2 17.8 4.9 16.6 1.9Z"/>
      </svg></span>`}o._zhaMark=Wa;function Ja(e){const n={};for(const i of e.selfHua||[])!i||!i.star||!I[i.type]||n[i.star]||(n[i.star]=i.type);return n}function Gt(e,n){const i=n&&n[e.branch]||[];if(!i.length)return"";const l=i.map(r=>`<i class="${I[r.type]||""}" title="${a(r.star)}化${a(r.type)}">${a(r.type)}<em>→${a(r.palace||"未上盘")}</em></i>`).join("");return`<div class="pp-fx">${a(e.ganzhi)}宫干 ${l}</div>`}function Ea(e,n){const i=n&&n[e.branch]||null;return i?`<div class="pp-hs">${Object.entries(i).map(([r,c])=>`<i>${a(r)}<em>${a(c)}</em></i>`).join("")}</div>`:""}function wa(e){try{const n=window.Engine||window.__PP&&window.__PP.Engine;if(!n||!n.buildBazi||!e.input)return"";const i=n.buildBazi({year:e.input.year,month:e.input.month,day:e.input.day,hour:e.input.hour,minute:e.input.minute,gender:e.input.gender,trueSolar:!1});return["year","month","day","hour"].map(l=>i.pillars[l].ganzhi).join(" ")}catch{return""}}function hn(e){try{const n=window.Engine||window.__PP&&window.__PP.Engine;return!n||!n.buildBazi||!e.input?null:n.buildBazi({year:e.input.year,month:e.input.month,day:e.input.day,hour:e.input.hour,minute:e.input.minute,gender:e.input.gender,trueSolar:!1}).pillars.day.stem}catch{return null}}o.ziweiHTML=function(e){const n=Oe.indexOf(e.soul.branch),i=e.liunian&&e.liunian[0]||null,l=i?i.age:1,r=e.palaces.find($=>l>=$.daxian.start&&l<=$.daxian.end)||e.palaces[0],c=Oe.indexOf(r.branch),m=i?Oe.indexOf(i.lifePalace.branch):n,p=$=>{const q={};for(const M of $||[])M&&M.star&&(q[M.star]=M.type);return q},u=(e.daxianList||[]).find($=>$.branch===r.branch)||null,b={da:p(u&&u.mutagenHits),ln:p(i&&i.mutagenHits)},x={};for(const $ of e.daxianList||[])x[$.branch]=$.mutagenHits||[];const y=(()=>{const $=hn(e);if(!$)return null;const q=(e.daxianList||[]).find(me=>me.stem===$);if(!q)return null;const M={};for(const me of e.palaces)for(const oe of me.stars||[])oe.name in M||(M[oe.name]=me.branch);return{stem:$,items:(q.mutagenHits||[]).map(me=>({type:me.type,star:me.star,branch:M[me.star]||null,palace:M[me.star]?(e.palaces.find(oe=>oe.branch===M[me.star])||{}).palace:null}))}})();let k=null;if(i){k={};for(const[$,q]of Object.entries(i))/^(流|年解)/.test($)&&typeof q=="string"&&Oe.includes(q)&&(k[q]=k[q]||{},k[q][$]=q)}const L={da:u&&u.yunStars?(()=>{const $={};for(const[q,M]of Object.entries(u.yunStars))($[M]=$[M]||{})[q]=M;if(u.yunSuiqi)for(const[q,M]of Object.entries(u.yunSuiqi))($[M]=$[M]||{})[q]=M;if(u.yunJiangqian)for(const[q,M]of Object.entries(u.yunJiangqian))($[M]=$[M]||{})[q]=M;return $})():null,ln:k};if(e.liunian&&e.liunian.length){const $=e.liunian.find(q=>q.ganzhi===(e._lnSel||e.liunian[0].ganzhi))||e.liunian[0];if($.lnSuiqi)for(const[q,M]of Object.entries($.lnSuiqi))(k[M]=k[M]||{})[q]=M;if($.lnJiangqian)for(const[q,M]of Object.entries($.lnJiangqian))(k[M]=k[M]||{})[q]=M}const N=($,q)=>e.palaces.map(M=>_a(M,$,q,e.palaces,b[q]||null,x,L[q]||null,e.laiyin&&e.laiyin.branch)).join(""),O=($,q)=>`<div class="pp-center">
        ${q==="da"?`<div class="ct-t1">大限 ${r.ganzhi}　${r.daxian.start}-${r.daxian.end}岁</div>`:q==="ln"&&i?`<div class="ct-t1">流年 ${i.ganzhi}　${i.age}岁</div>`:`<div class="ct-t1">${e.daxian.rule.slice(0,2)}　${e.bureau.name}</div>`}
        <div class="ct-t2">公历 ${e.input.year}-${String(e.input.month).padStart(2,"0")}-${String(e.input.day).padStart(2,"0")} ${String(e.input.hour).padStart(2,"0")}:${String(e.input.minute).padStart(2,"0")}</div>
        <div class="ct-t2">农历 ${e.lunar.year}年${e.lunar.isLeap?`闰${e.lunar.monthRaw||e.lunar.month}`:e.lunar.month}月${e.lunar.day}日${e.hourBranch}时${e.lunar.isLeap&&e.lunar.monthRaw&&e.lunar.month!==e.lunar.monthRaw?`（按${e.lunar.month}月起盘）`:""}</div>
        ${wa(e)?`<div class="ct-t3">${wa(e)}</div>`:""}
        ${e.nonJieqi?`<div class="ct-t3 ct-t3nj" title="${a(e.nonJieqi.note)}">${e.nonJieqi.year} ${e.nonJieqi.month} ${e.nonJieqi.day} ${e.nonJieqi.hour}<em class="nj-tag">非节气</em></div>`:""}
        <div class="ct-t4">命主 ${e.lifeMaster}${e.lifeMasterNote?`<span class="pp-dim" title="${a(e.lifeMasterNote)}">＊</span>`:""}　身主 ${e.bodyMaster}${e.bodyMasterNote?`<span class="pp-dim" title="${a(e.bodyMasterNote)}">＊</span>`:""}</div>
        <div class="ct-t4">命宫 ${e.soul.branch}　身宫 ${e.body.branch}　五行局 ${e.bureau.name}</div>
        <div class="ct-t4">子年斗君 ${e.doujun?e.doujun.zinian:"—"}　流年斗君 ${i&&i.doujun?i.doujun:"—"}</div>
        <div class="ct-t4">紫微 ${e.ziwei}　天府 ${e.tianfu}　${q==="da"?"大限命宫 "+Oe[c]:q==="ln"?"流年命宫 "+Oe[m]:"本命命宫 "+e.soul.branch}</div>
        ${q==="da"||q==="ln"?`<div class="ct-t4 pp-viewhua">${q==="da"?"大限":"流年"}四化　${(q==="da"?b.da:b.ln)&&Object.keys(q==="da"?b.da:b.ln).length?Object.entries(q==="da"?b.da:b.ln).map(([me,oe])=>`${me}化${oe}`).join("　"):'<span class="pp-dim">未飞四化</span>'}</div>`:""}
        <div class="pp-legend"><span class="pp-m lu">禄</span><span class="pp-m quan">权</span><span class="pp-m ke">科</span><span class="pp-m ji">忌</span><span>实心=生年四化　空心=大限/流年四化　箭头=自化　红框=命宫　浅底=三方四正</span></div>
      </div>`,le=$=>{const q=$==="da"?`大限 ${r.ganzhi}`:$==="ln"&&i?`流年 ${i.ganzhi}`:"本命",M=(wa(e)||"").split(" ")[0]||"";return`<div class="pp-cal"><b class="cal-sc"></b><span class="cal-sep">·</span><span>${q}</span>${M?`<span class="cal-sep">·</span><span>${e.input.year} ${M}</span>`:""}</div>`},B=($,q,M)=>`<div class="pp-body ${$}" data-view="${M}" data-soul="${q}">${le(M)}<div class="pp-grid">${N(q,M)}${O(q,M)}</div><div class="pp-detail"></div></div>`,R=e.changqu,ne=R?`<div class="pp-chips">
      <span class="pp-chip">昌 ${R.wenchang.branch}（${R.wenchang.palace}）</span>
      <span class="pp-chip">曲 ${R.wenqu.branch}（${R.wenqu.palace}）</span>
      <span class="pp-chip">${R.relation}</span>
      <span class="pp-chip">入命三方 ${R.inSoulSanfang?"是":"否"}</span>
      <span class="pp-chip ${R.absorb.label==="杂"?"warn":"ok"}">吸收·${R.absorb.label}</span>
    </div>`:"",J=(e.patterns||[]).length?`<div class="pp-chips">${e.patterns.map($=>{const q=$.status==="broken"&&Array.isArray($.breaks)&&$.breaks.length,M=`${$.evidence||""}${q?`；破格：${$.breaks.join("；")}`:""}`;return`<span class="pp-chip ${q?"broken":$.tone==="good"?"ok":$.tone==="bad"?"warn":""}" title="${a(M)}">${$.name}${q?"（破格）":""}</span>`}).join("")}</div>`:"",E=(e.daxianList||[]).length?`<div class="pp-chips">${e.daxianList.slice(0,8).map($=>`<span class="pp-chip" title="${a(`${$.ganzhi} 宫干四化：`+$.mutagenHits.map(q=>`${q.star}化${q.type}→${q.palace||"未上盘"}`).join("、"))}">${$.branch} ${$.ages[0]}-${$.ages[1]}</span>`).join("")}</div>`:"",re=i&&i.mutagenHits&&i.mutagenHits.length?`<div class="pp-chips">${i.mutagenHits.map($=>`<span class="pp-chip ${$.type==="忌"?"warn":$.type==="禄"?"ok":""}">${$.star}化${$.type}→${$.palace||"未上盘"}</span>`).join("")}</div>`:"",ae=e.zuoyao,Ae=ae?ae.placed&&ae.placed.length?`<div class="pp-sec"><div class="pp-sec-h">杂曜全表 · 已排 ${ae.placed.length} 颗（${ae.starTotal} 颗盘）</div>
        <div class="pp-chips">${ae.placed.map($=>`<span class="pp-chip${$.inTemple?" ok":""}" title="${a($.meaning||"")}">${a($.name)} ${a($.branch)}（${a($.palace)}）${$.inTemple?"·庙":""}</span>`).join("")}</div>
        <details class="pp-zy"><summary>逐颗安星诀（${ae.placed.length} 条 · 出多处近代通行辑本并核，属通行说，不是《全书》原文）</summary><div class="pp-zy-v">${a(ae.verses).replace(/\n/g,"<br>")}</div></div></details>
        ${ae.skipped&&ae.skipped.length?`<div class="pp-zy-s">${ae.skipped.map($=>a($)).join("")}</div>`:""}</div>`:`<div class="pp-sec"><div class="pp-sec-h">杂曜 · 本盘 ${ae.starTotal} 颗（通行简盘）</div>
        <div class="pp-zy-s">开「杂曜全表」追加十二颗：解神·天巫·天月·阴煞（生月）／天官·天福·天厨（生年干）／蜚廉·天德·年解（生年支）／天才（命宫＋生年支）·天寿（身宫＋生年支）。${ae.skipped&&ae.skipped.length?`不另立：${ae.skipped.map($=>a($)).join("")}`:""}</div></div>`:"",je=e.flyChains?(()=>{const $=["禄","权","科","忌"].map(q=>{const M=e.flyChains[q];if(!M||!M.steps.length)return"";const me=M.path.map(ze=>String(ze).replace(/宫$/,"")).join("→"),oe=M.steps.map(ze=>`${ze.from}（${ze.fromStem}）化${q}${ze.star}→${ze.to}`).join("；");return`<span class="pp-chip ${q==="忌"?"warn":q==="禄"?"ok":""}" title="${a(oe)}">飞${q} ${a(me)}${M.closed?"↺":""}</span>`}).join("");return $?`<div class="pp-chips">${$}</div>`:""})():"",K=e.flyComposite&&Array.isArray(e.flyComposite.labels)&&e.flyComposite.labels.length?`<div class="pp-chips">${e.flyComposite.labels.map($=>{const q=/忌/.test($)?"warn":/自化/.test($)?"":"ok",M=de=>String(de).replace(/^.*?会/,"").replace(/^禄忌同宫/,"").replace(/自化$/,""),me=(e.flyComposite.targets||[]).find(de=>de.palace===M($)),oe=me?me.incoming.map(de=>`${de.from}化${de.type}${de.star}`).join("、"):e.flyComposite.note;return`<span class="pp-chip ${q}" title="${a(oe)}">三方四正 ${a($)}</span>`}).join("")}</div>`:"",fe=e.flow,se=fe?(()=>{const $=oe=>(oe.mutagenHits||[]).length?oe.mutagenHits.map(de=>`<i>${de.star}化${de.type}<em>→${de.palace||"未上盘"}</em></i>`).join(""):'<i class="dim">宫干无四化</i>',q=(oe,de,ze,f)=>`<div class="flow-row" data-t="${oe}"><b>${de}</b><span class="flow-p"><span class="flow-k">${ze.ganzhi||"—"}　落${ze.palace||"未上盘"}（${ze.branch}）</span>${f?`<em class="flow-same">${f}</em>`:""}</span><span class="flow-m">${$(ze)}</span></div>`,me=fe.day.branch===fe.month.branch?"（日数走满一圈，故同宫）":"";return`<div class="pp-flow">
        <div class="flow-row"><b>基准</b><span class="flow-p">${fe.asOf.solar}</span><span class="flow-m">农历 ${fe.asOf.lunar}　流年 ${fe.asOf.yearGanzhi}（斗君 ${fe.year.doujun}）</span></div>
        ${q("month",`流月 ${fe.month.index} 月`,fe.month)}
        ${q("day",`流日 ${fe.day.index} 日`,fe.day,me)}
        ${q("hour",`流时 ${Oe[fe.hour.hourIndex]}时`,fe.hour)}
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
      ${fe?'<input type="checkbox" id="ppm-t-month" class="pp-r"><input type="checkbox" id="ppm-t-day" class="pp-r"><input type="checkbox" id="ppm-t-hour" class="pp-r">':""}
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
      ${fe?`<div class="pp-modes pp-time">
        <label for="ppm-t-month">＋流月</label><label for="ppm-t-day">＋流日</label><label for="ppm-t-hour">＋流时</label>
        <span class="pp-soon">要落到这个月这几天，再往下一层</span>
      </div>`:""}
      <div class="pp-modes pp-schools">
        <label for="ppm-sc-sihe">四化</label><label for="ppm-sc-feixing">飞星</label><label for="ppm-sc-sanhe">三合</label>
      </div>
      ${B("ben",n,"ben")}
      ${B("da",c,"da")}
      ${B("ln",m,"ln")}
      ${(()=>{if(!y)return"";const $={禄:"rl",权:"rq",科:"rk",忌:"rj"},q=y.items.map(M=>`<i><em class="${$[M.type]||""}">${M.type}</em>${a(M.star)}<em>${a(M.branch||"?")}${M.palace?`·${a(M.palace)}`:""}</em></i>`).join("");return`<div class="pp-rigan"><b>日干${a(y.stem)}四化</b>${q}</div>`})()}      ${(()=>{if(!y)return"";const $={禄:"rl",权:"rq",科:"rk",忌:"rj"},q=y.items.map(M=>`<i><em class="${$[M.type]||""}">${M.type}</em>${a(M.star)}<em>${a(M.branch||"?")}${M.palace?`·${a(M.palace)}`:""}</em></i>`).join("");return`<div class="pp-rigan"><b>日干${a(y.stem)}四化</b>${q}</div>`})()}
      <div class="pp-zhlegend">自化图示　<span class="z-lu">${o._zhaMark("禄","本宫")}禄</span><span class="z-quan">${o._zhaMark("权","本宫")}权</span><span class="z-ke">${o._zhaMark("科","本宫")}科</span><span class="z-ji">${o._zhaMark("忌","本宫")}忌</span></div>
      <div class="pp-flywrap">${je}${K}</div>
      ${se}
    </div>${ne}${J}${E}${re}${Ae}`};function Qa(e){return e.length?e.map(n=>{const i=D[n.type]||"aux",l=n.brightness?`<em class="dt-br ${$e[n.brightness]||"mid"}">${n.brightness}</em>`:"",r=n.inTemple?'<em class="dt-br good">庙</em>':"",c=n.mutagen?`<i class="pp-m ${I[n.mutagen]}">${n.mutagen}</i>`:"";return`<span class="dt-st ${i}">${n.name}${l}${r}${c}</span>`}).join(""):'<span class="dt-empty">无</span>'}function $a(e,n){const i=o._zw;if(!i)return"";const l=E=>i.palaces.find(re=>Oe.indexOf(re.branch)===E),r=l(e)||i.palaces.find(E=>Oe.indexOf(E.branch)===e);if(!r)return"";const c=Oe.indexOf(r.branch),m=Qe[Me(n-c)],p=r.shensha||{},u=r.stars.filter(E=>E.type==="主星"),b=r.stars.filter(E=>E.type==="吉星"||E.type==="辅星"),x=r.stars.filter(E=>E.type==="煞星"),y=r.stars.filter(E=>!["主星","吉星","辅星","煞星"].includes(E.type)),k=(r.selfHua||[]).length?r.selfHua.map(E=>`<span class="dt-self">${Wa(E.type,E.star||"本宫")}${a(E.star||"")}</span>`).join(""):'<span class="dt-empty">无</span>',L=[Me(c+4),Me(c+8),Me(c+6)].map(E=>{const re=l(E),ae=Qe[Me(n-E)],Ae=re?re.stars.filter(K=>K.type==="主星").map(K=>K.name).join("、"):"",je=E===Me(c+6)?"对宫":"三合";return`<span class="dt-st">${ae}[${Oe[E]}]<b>${Ae||"无主星"}</b><em>${je}</em></span>`}).join(""),N=l(Me(c+6)),O=N?N.stars.filter(E=>E.type==="主星"):[],le=u.length?Qa(u):`<span class="dt-empty">无主星</span><span class="dt-tri">　借对宫 <b>${O.length?O.map(E=>E.name).join("、"):"亦无主星"}</b></span>`,B=(E,re)=>`<div class="dt-dr"><span class="dt-k">${E}</span><div class="dt-v">${re}</div></div>`,R=Qe.length,ne=Me(n-c),J=Qe.map((E,re)=>{const ae=Me(c+(re-ne+R)%R);return`<span class="dt-st">${Qe[re]}[${Oe[ae]}]</span>`}).join("");return`<div class="dt-dh">
        <b>${m}</b><span>${r.branch}宫 · ${r.ganzhi}</span>
        <span>大限 ${r.daxian.start}-${r.daxian.end}</span>
        <span>小限起 ${r.xiaoxian.age} 岁</span>
        ${r.isBody?"<span>· 身宫</span>":""}
        <span class="dt-x" data-pp-close="1">收起</span>
      </div>
      ${B("主星",le)}
      ${B("吉辅",Qa(b))}
      ${x.length?B("煞星",Qa(x)):""}
      ${y.length?B("杂曜",Qa(y)):""}
      ${B("宫干四化",k)}
      ${B("十二神",`<span class="dt-tri">长生 ${p.changsheng||"—"}　博士 ${p.boshi||"—"}　将前 ${p.jiangqian||"—"}　岁前 ${p.suiqi||"—"}</span>`)}
      ${B("三方四正",`<span class="dt-tri">${L}</span>`)}
      ${B("太极转换",`<span class="dt-tri dt-taiji">以${m}[${r.branch}]立太极${J}</span>`)}
      <div class="hint">三方四正在盘上已同步标出（浅红描边）。再点一次本宫可收起。</div>`}function ka(e){e.querySelectorAll(".pp-cell.pp-sel,.pp-cell.pp-link").forEach(n=>{n.classList.remove("pp-sel"),n.classList.remove("pp-link")}),e.querySelectorAll('.pp-cell[aria-expanded="true"]').forEach(n=>n.setAttribute("aria-expanded","false"))}const Ut={};function Zt(e,n){Pa(e);const i=e.querySelector(".pp-grid");if(!i)return;const l=[n,(n+6)%12,(n+4)%12,(n+8)%12],r=u=>{const b=e.querySelector('.pp-cell[data-pi="'+u+'"]');if(!b)return null;const x=Number(b.style.gridRow),y=Number(b.style.gridColumn),k=Math.min(75,Math.max(25,(x-.5)*25));return y===1?[25,k]:[75,k]},c=l.map(r);if(c.some(u=>!u))return;const m=document.createElementNS("http://www.w3.org/2000/svg","svg");m.setAttribute("class","pp-sf"),m.setAttribute("viewBox","0 0 100 100"),m.setAttribute("preserveAspectRatio","none");const p=(u,b,x,y)=>{const k=document.createElementNS("http://www.w3.org/2000/svg","line");k.setAttribute("x1",u),k.setAttribute("y1",b),k.setAttribute("x2",x),k.setAttribute("y2",y),m.appendChild(k)};p(c[0][0],c[0][1],c[1][0],c[1][1]),p(c[1][0],c[1][1],c[2][0],c[2][1]),p(c[2][0],c[2][1],c[3][0],c[3][1]),p(c[3][0],c[3][1],c[0][0],c[0][1]);for(let u=0;u<4;u++){const b=document.createElementNS("http://www.w3.org/2000/svg","circle");b.setAttribute("cx",c[u][0]),b.setAttribute("cy",c[u][1]),b.setAttribute("r",u===0?.9:.7),u===0&&b.setAttribute("style","fill:var(--red);opacity:.85"),m.appendChild(b)}i.style.position="relative",i.appendChild(m)}function Pa(e){const n=e.querySelector("svg.pp-sf");n&&n.remove()}const et=["ppm-d-ss","ppm-d-sbg","ppm-d-zha","ppm-d-ages","ppm-d-sizhu","ppm-d-rigan","ppm-d-njq","ppm-d-tjz","ppm-d-small","ppm-d-shen","ppm-d-hua","ppm-d-sf","ppm-d-laiyin","ppm-d-zha-bold","ppm-d-bad-ink","ppm-d-bold","ppm-d-hs"],ma={simple:["ppm-d-hua","ppm-d-shen"],std:["ppm-d-ss","ppm-d-sbg","ppm-d-zha","ppm-d-ages","ppm-d-sizhu","ppm-d-small","ppm-d-shen","ppm-d-hua","ppm-d-sf","ppm-d-laiyin"],expert:et.slice()};function Kt(e,n){const i=ma[e];if(!i||typeof document>"u")return!1;const l=n&&n.querySelector?n:document;return et.forEach(r=>{const c=l.querySelector("#"+r);c&&(c.checked=i.indexOf(r)>=0)}),l.querySelectorAll("[data-pp-preset]").forEach(r=>{r.classList.toggle("on",r.getAttribute("data-pp-preset")===e)}),!0}o.DISP_PRESETS=ma,o.DISP_ALL=et,o.applyDispPreset=Kt;function Oa(){if(Oa.done||typeof document>"u"||!document.addEventListener)return;Oa.done=!0;const e=n=>{const i=n.closest(".pp-body");if(!i)return;const l=i.querySelector(".pp-detail");if(!l)return;if(n.classList.contains("pp-sel")){ka(i),Pa(i),l.classList.remove("open"),l.innerHTML="";return}ka(i);const r=Number(n.dataset.pi),c=Number(i.dataset.soul);Zt(i,r),i.querySelectorAll(".pp-cell").forEach(p=>{const u=Number(p.dataset.pi);(u===Me(r+4)||u===Me(r+8)||u===Me(r+6))&&p.classList.add("pp-link")}),n.classList.add("pp-sel"),n.setAttribute("aria-expanded","true"),l.innerHTML=$a(r,c),l.classList.add("open")};document.addEventListener("click",n=>{const i=n.target,l=i&&i.closest?i.closest("[data-pp-preset]"):null;if(l){Kt(l.getAttribute("data-pp-preset"),l.closest(".pp"));return}if(i&&i.closest&&i.closest("[data-pp-close]")){const c=i.closest(".pp-body");if(c){ka(c),Pa(c);const m=c.querySelector(".pp-detail");m&&(m.classList.remove("open"),m.innerHTML="");return}}const r=i&&i.closest?i.closest(".pp-cell[data-pi]"):null;r&&e(r)}),document.addEventListener("keydown",n=>{if(n.key!=="Enter"&&n.key!==" ")return;const i=n.target&&n.target.closest?n.target.closest(".pp-cell[data-pi]"):null;i&&(n.preventDefault(),e(i))}),document.addEventListener("change",n=>{const i=n.target;if(!i||!i.id||et.indexOf(i.id)<0)return;const l=i.closest?i.closest(".pp"):null;l&&l.querySelectorAll("[data-pp-preset]").forEach(r=>r.classList.remove("on"))})}o.bindZiwei=Oa,o._palaceDetailHTML=$a,Oa();function Ve(e,n){const i=n||{},l=e.slice().sort((r,c)=>c.position-r.position);return i.plain?l.map(r=>`<div class="mp-hy-row hy-plain">
        <span class="mp-hy-nm">${r.name||ya[r.position-1]}</span>
        ${oa(r.yinYang==="阳",r.moving)}
      </div>`).join(""):l.map(r=>{const c=r.yinYang==="阳",m=i.shiYing?r.position===i.shi?'<span class="mp-hy-sy">世</span>':r.position===i.ying?'<span class="mp-hy-sy">应</span>':"<span></span>":"<span></span>",p=r.moving?`<i class="mp-hy-mv" title="动爻">${c?"○":"×"}</i>`:'<i class="mp-hy-mv"></i>';return`<div class="mp-hy-row">
        ${m}
        <span class="mp-hy-nm">${r.name||ya[r.position-1]}</span>
        <span class="mp-hy-ln">${oa(c,r.moving)}${p}</span>
        <span class="mp-hy-gz">${a(r.ganzhi||"")}</span>
        <span class="mp-hy-lq">${a(r.liuqin||"")}</span>
        <span class="mp-hy-ls">${a(r.liushen||"")}</span>
      </div>`}).join("")}o.liuyaoHTML=function(e){const n=(R,ne,J,E)=>`<div class="mp-hy-box">
      <div class="mp-hy-h"><b>${R}</b><span>${ne}</span></div>
      <div class="mp-hy">${Ve(E,{shiYing:!0,shi:J.shi,ying:J.ying})}</div>
    </div>`,i=n(`本卦 ${e.ben.name}`,`${e.ben.palace} · ${e.ben.palaceElement}`,e.ben,e.ben.lines),l=e.bian?n(`变卦 ${e.bian.name}`,`${e.bian.palace} · ${e.bian.palaceElement}`,e.bian,e.bian.lines):`<div class="mp-hy-box"><div class="mp-hy-h"><b>六爻安静</b><span>无动爻，不取变卦</span></div>
          <div class="pp-dim" style="font-size:12px;line-height:1.9">断卦以本卦卦辞与世应生克为主。</div></div>`,r=e.body&&Array.isArray(e.body.labels)?e.body.labels:[],c=r.length?`<div class="pp-chips">${r.map(R=>`<span class="pp-chip ${/伏吟/.test(R)||/反吟/.test(R)||/化退神/.test(R)?"warn":/六冲|散/.test(R)?"":"ok"}">${a(R)}</span>`).join("")}</div>`:'<div class="pp-chips"><span class="pp-chip">卦体无六冲、六合、伏吟、反吟</span></div>',m=e.useGod&&e.useGod.liuqin?e.useGod:null,p=m?`<div class="pp-chips">${m.labels.map(R=>`<span class="pp-chip ${/空亡|退神|受克|泄气|不上卦/.test(R)?"warn":/持世|化进|六合|得飞神生/.test(R)?"ok":""}">${a(R)}</span>`).join("")}</div>`:'<div class="pp-chips"><span class="pp-chip">用神未取（未指明所问之事）</span></div>',u=e.useGodStrength&&Array.isArray(e.useGodStrength.labels)?e.useGodStrength:null,b=u&&u.labels.length?`<div class="pp-chips">${u.labels.map(R=>`<span class="pp-chip ${/死|囚|月破|受日辰克|泄|耗/.test(R)?"warn":/旺|相|得日辰生|比和/.test(R)?"ok":""}">${a(R)}</span>`).join("")}</div>`:"",x=e.fushenAccess&&Array.isArray(e.fushenAccess.labels)?e.fushenAccess:null,y=x&&x.labels.length?`<div class="pp-chips">${x.labels.map(R=>`<span class="pp-chip ${/可出/.test(R)?"ok":/受压难出|有助有压/.test(R)?"warn":""}">伏神${a(R)}</span>`).join("")}</div>`:"",k=e.yingqi&&Array.isArray(e.yingqi.labels)?e.yingqi:null,L=k&&k.labels.length?`<div class="pp-chips">${k.labels.map(R=>`<span class="pp-chip ${/应期偏速/.test(R)?"ok":/应期待解/.test(R)?"warn":""}" title="只列地支，不出日期">${a(R)}</span>`).join("")}</div>`:"",N=e.jinTuiPower&&Array.isArray(e.jinTuiPower.labels)?e.jinTuiPower:null,O=N&&N.labels.length?`<div class="pp-chips">${N.labels.map(R=>`<span class="pp-chip ${/后劲足|退得缓/.test(R)?"ok":/有限|进得虚|退得实|月破|未定/.test(R)?"warn":""}">${a(R)}</span>`).join("")}</div>`:"",le=e.hexStrength&&Array.isArray(e.hexStrength.labels)?e.hexStrength:null,B=le&&le.labels.length?`<div class="pp-chips">${le.labels.map(R=>`<span class="pp-chip ${/死|囚|月破|冲空/.test(R)?"warn":/旺|相/.test(R)?"ok":""}">${a(R)}</span>`).join("")}</div>`:"";return o.briefHTML(e)+`<div class="pp" style="padding:14px">
      <div class="mp-mh-head">起卦 ${e.cast.notation.join("、")}（自下而上）　日辰 ${e.dayGanZhi.name}</div>
      <div class="mp-hy-wrap">${i}${l}</div>
      ${c}
      ${p}
      ${b}
      ${y}
      ${L}
      ${O}
      ${B}
    </div>`},o.meihuaHTML=function(e){const n=(L,N,O,le,B)=>{const ne=[...Ee[le]||[0,0,0],...Ee[O]||[0,0,0]].slice().reverse().map(J=>oa(!!J,!1,"sm")).join("");return`<div class="mp-hexbox hb-mini">
        <div class="hb-h">${L}</div>
        <div class="hb-n">${N}</div>
        <div class="mp-mh-mini">${ne}</div>
        <div class="hb-s">${B||`上${O} 下${le}`}</div>
      </div>`},i=e.lines.slice().sort((L,N)=>N.position-L.position),l=i.slice(0,3),r=i.slice(3),c=e.moving>=4,m=(L,N,O,le)=>`<div class="mp-trib">
      <div class="mp-trib-h">${L} ${kt(N)}${N}${xn(N)}<span class="mp-tritag ${le?"tritag-ti":"tritag-yong"}">${le?"体":"用"}</span></div>
      <div class="mp-hy" style="gap:5px">${Ve(O,{plain:!0})}</div>
    </div>`,p=`<div class="mp-hexbox">
      <div class="hb-h"><span>本卦</span><span>动 ${e.movingName}</span></div>
      <div class="hb-n">${e.ben.name}</div>
      ${m("上卦",e.ben.upper,l,!c)}
      ${m("下卦",e.ben.lower,r,c)}
      <div class="hb-s">${e.source}</div>
    </div>`,u=e.bodyUse.level,b=u.includes("凶")?"bad":u.includes("吉")?"good":"flat",x=`<div class="mp-mh-rel">
      <div><b>体</b>${e.bodyUse.body.trigram}（${e.bodyUse.body.element}）　<b>用</b>${e.bodyUse.use.trigram}（${e.bodyUse.use.element}）</div>
      <div><span class="mh-lv ${b}">${u}</span>　${e.bodyUse.relation}</div>
    </div>`,y=at(e.cuo.name)||["",""],k=at(e.zong.name)||["",""];return o.briefHTML(e)+`<div class="pp mp-mh">
      <div class="mp-mh-main">
        ${p}
        ${n("互卦",e.hu.name,e.hu.upper,e.hu.lower,"中藏之象")}
        ${n("变卦",e.bian.name,e.bian.upper,e.bian.lower,`动 ${e.movingName} 后`)}
        ${n("错卦",e.cuo.name,y[0],y[1],"六爻全变")}
        ${n("综卦",e.zong.name,k[0],k[1],"整卦倒转")}
      </div>
      ${x}
    </div>`};const Yt={乾为天:["乾","乾"],天风姤:["乾","巽"],天山遁:["乾","艮"],天地否:["乾","坤"],风地观:["巽","坤"],山地剥:["艮","坤"],火地晋:["离","坤"],火天大有:["离","乾"],坎为水:["坎","坎"],水泽节:["坎","兑"],水雷屯:["坎","震"],水火既济:["坎","离"],泽火革:["兑","离"],雷火丰:["震","离"],地火明夷:["坤","离"],地水师:["坤","坎"],艮为山:["艮","艮"],山火贲:["艮","离"],山天大畜:["艮","乾"],山泽损:["艮","兑"],火泽睽:["离","兑"],天泽履:["乾","兑"],风泽中孚:["巽","兑"],风山渐:["巽","艮"],震为雷:["震","震"],雷地豫:["震","坤"],雷水解:["震","坎"],雷风恒:["震","巽"],地风升:["坤","巽"],水风井:["坎","巽"],泽风大过:["兑","巽"],泽雷随:["兑","震"],巽为风:["巽","巽"],风天小畜:["巽","乾"],风火家人:["巽","离"],风雷益:["巽","震"],天雷无妄:["乾","震"],火雷噬嗑:["离","震"],山雷颐:["艮","震"],山风蛊:["艮","巽"],离为火:["离","离"],火山旅:["离","艮"],火风鼎:["离","巽"],火水未济:["离","坎"],山水蒙:["艮","坎"],风水涣:["巽","坎"],天水讼:["乾","坎"],天火同人:["乾","离"],坤为地:["坤","坤"],地雷复:["坤","震"],地泽临:["坤","兑"],地天泰:["坤","乾"],雷天大壮:["震","乾"],泽天夬:["兑","乾"],水天需:["坎","乾"],水地比:["坎","坤"],兑为泽:["兑","兑"],泽水困:["兑","坎"],泽地萃:["兑","坤"],泽山咸:["兑","艮"],水山蹇:["坎","艮"],地山谦:["坤","艮"],雷山小过:["震","艮"],雷泽归妹:["震","兑"]},Ha={乾:"金",兑:"金",离:"火",震:"木",巽:"木",坎:"水",艮:"土",坤:"土"},xn=e=>Ha[e]?` ${Ha[e]}`:"",at=e=>Yt[e]||null;o.daliurenHTML=function(e){const n=e.sanChuan,i=(p,u)=>`<div class="mp-dl-sc-c">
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
    </div>`).join(""),c=e.pan.map(p=>{const u=qe[p.di]||[1,1];return`<div class="mp-dl-pc" style="grid-row:${u[0]};grid-column:${u[1]}">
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
      ${(e.shensha||[]).length?`<div class="mp-dl-ss"><b>神煞</b>${e.shensha.map(p=>`<span title="${a(p.note||"")}">${p.name}<i>${p.branch}</i></span>`).join("")}</div>`:""}
      <div class="mp-dl-legend"><span>大字＝天盘支</span><span>小字＝地盘（固定十二支）</span><span>右下＝天将</span></div>
    </div>`},o.tarotHTML=function(e){const n=e.cards.map(r=>`
      <div class="mp-tt-card ${r.upright?"tt-up":"tt-rev"}">
        <div class="mp-tt-pos" title="${a(r.positionHint||"")}">${r.position}</div>
        <div class="mp-tt-name">${r.name}${r.number?`<span class="mp-tt-no">${r.number}</span>`:""}</div>
        ${r.en?`<div class="mp-tt-en">${r.en}</div>`:""}
        <div class="mp-tt-ori">${r.orientation}</div>
        ${r.image?`<div class="mp-tt-img">牌面：${r.image}</div>`:""}
        ${r.core?`<div class="mp-tt-core">${r.core}</div>`:""}
        <div class="mp-tt-kw">${r.keywords.map(c=>`<span>${c}</span>`).join("")}</div>
        <div class="mp-tt-el">${r.arcana} · ${r.element}${r.suit?" · "+r.suit+(r.rankCn?r.rankCn:""):""}${r.domain?" · "+r.domain:""}${r.astro?` · ${r.astro}`:r.role?` · ${r.role}`:""}</div>
      </div>`).join(""),i=e.question?a(e.question):'<span class="pp-dim">（未填写，可在上方输入后重抽）</span>',l=(e.reading||[]).map(r=>`<p>${a(r)}</p>`).join("");return o.briefHTML(e)+`<div class="pp mp-tt">
      <div class="mp-tt-q"><b>所问</b>${i}</div>
      <div class="mp-tt-head">${e.spread}${e.castAt?`　·　抽牌于 ${e.castAt}`:""}</div>
      <div class="mp-tt-grid">${n}</div>
      <div class="mp-tt-read"><div class="mp-tt-rt">牌面解读</div>${l}</div>
      <div class="mp-tt-note"><div class="mp-tt-rt">你的记录</div>
        <textarea class="mp-tt-ta" rows="4" placeholder="写下判断或对照后的想法……（仅本页可见，不保存）"></textarea>
      </div>
      ${e.systemNote?`<div class="mp-tt-tip">${e.systemNote}</div>`:""}
      <div class="mp-tt-tip">塔罗用于自我觉察与娱乐，不作确定性预言。</div>
    </div>`},o.QIAN_CUP_SVG='<svg viewBox="0 0 96 124" role="presentation" focusable="false"><ellipse class="qn-shadow" cx="48" cy="118" rx="29" ry="5"/><rect class="qn-stick" x="33" y="8" width="7" height="50" rx="3" transform="rotate(-8 36 33)"/><rect class="qn-stick hot" x="43" y="2" width="7" height="58" rx="3" transform="rotate(2 46 31)"/><rect class="qn-stick" x="55" y="10" width="7" height="48" rx="3" transform="rotate(11 58 34)"/><path class="qn-body" d="M20 42h56l-5 64a4 4 0 0 1-4 4H29a4 4 0 0 1-4-4Z"/><ellipse class="qn-rim" cx="48" cy="42" rx="28" ry="8"/><text class="qn-zi" x="48" y="84" text-anchor="middle">签</text></svg>',o.qianOracleHTML=function(){return`<span class="mp-qn-o-cup" aria-hidden="true">${o.QIAN_CUP_SVG}</span><span class="mp-qn-o-tx"><b>轻点一下</b><i>摇一摇 · 抽今日福签</i></span>`},o.qianHTML=function(e){if(!e||e.system!=="qian"||!e.slip)return o.quickHTML(e);const n=e.slip,i={上上:"ss",上:"s",中:"z",平:"p"}[n.level]||"p",l=String(n.no).padStart(2,"0"),r=(e.history||[]).map((c,m)=>`<li class="mp-qn-h-row lv-${{上上:"ss",上:"s",中:"z",平:"p"}[c.level]||"p"}${m===0?" on":""}" title="${a(c.date)} ${a(c.weekday)} · ${a(c.level)} · ${a(c.title)}">
        <span class="mp-qn-h-d"><i class="mp-qn-h-l" aria-hidden="true"></i>${a(c.date.slice(5))}</span>
        <span class="mp-qn-h-t">${a(c.title)}</span>
      </li>`).join("");return o.briefHTML(e)+`<div class="pp mp-qn mp-qn-lv-${i}" aria-label="今日福签">
      <div class="mp-qn-stage">
        <div class="mp-qn-cup" aria-hidden="true">
          ${o.QIAN_CUP_SVG}
        </div>
        <div class="mp-qn-card">
          <div class="mp-qn-top">
            <span class="mp-qn-kicker">第 ${l} 签 · 共 ${a(n.total)} 支 · ${a(n.level)}</span>
            <span class="mp-qn-seal" aria-hidden="true">${a(n.level)}</span>
          </div>
          <h2 class="mp-qn-title">${a(n.title)}</h2>
          <p class="mp-qn-verse"><span>${a(n.verse[0])}</span><span>${a(n.verse[1])}</span></p>
          <div class="mp-qn-blk"><b>签意</b><p>${a(n.meaning)}</p></div>
          <div class="mp-qn-blk"><b>今日可为</b><p>${a(n.advice)}</p></div>
          <div class="mp-qn-chips">${(n.chips||[]).map(c=>`<span>${a(c)}</span>`).join("")}</div>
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
    </div>`},o.guanyinOracleHTML=function(){return`<span class="mp-qn-o-cup" aria-hidden="true">${o.QIAN_CUP_SVG}</span><span class="mp-qn-o-tx"><b>轻点一下</b><i>摇一摇 · 抽一支灵签</i></span>`},o.guanyinHTML=function(e){if(!e||e.system!=="guanyin"||!e.slip)return o.quickHTML(e);const n=e.slip,i={上:"s",中:"z",下:"x"}[n.level]||"z",l=String(n.no).padStart(2,"0"),r=String(e.meta&&e.meta.question||"").trim(),c=(n.poem||[]).map(m=>`<span>${a(m)}</span>`).join("");return o.briefHTML(e)+`<div class="pp mp-qn mp-lq mp-lq-lv-${i}" aria-label="观音灵签">
      <div class="mp-qn-stage">
        <div class="mp-qn-cup" aria-hidden="true">
          ${o.QIAN_CUP_SVG}
        </div>
        <div class="mp-qn-card">
          <div class="mp-qn-top">
            <span class="mp-qn-kicker">第 ${l} 签 · 共 ${a(n.total)} 支 · ${a(n.level)}签 · ${a(n.palace)}</span>
            <span class="mp-qn-seal" aria-hidden="true">${a(n.level)}</span>
          </div>
          <h2 class="mp-qn-title">${a(n.title)}</h2>
          <p class="mp-qn-verse mp-lq-verse">${c}</p>
          ${n.omen?`<p class="mp-lq-omen">${a(n.omen)}</p>`:""}
          <div class="mp-qn-blk"><b>签意</b><p>${a(n.meaning)}</p></div>
          <div class="mp-qn-blk"><b>可为</b><p>${a(n.advice)}</p></div>
          <div class="mp-qn-chips">${(n.chips||[]).map(m=>`<span>${a(m)}</span>`).join("")}</div>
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
    </div>`};const tt=e=>{if(!e||!Array.isArray(e.pairs)||!e.pairs.length)return"";const i='<tr><th scope="col">一对</th><th scope="col">契合度</th>'+(e.pairs[0].dimensions||[]).map(m=>`<th scope="col">${a(m.label)}</th>`).join("")+"</tr>",l=e.pairs.map(m=>`<tr><th scope="row">${a(m.a)} × ${a(m.b)}</th><td>${m.total==null?"—":`${a(m.total)}/100`}<span class="mp-hp-lv">${a(m.level||"")}</span></td>`+(m.dimensions||[]).map(p=>`<td>${p.score>=0?"+":""}${a(p.score)}</td>`).join("")+"</tr>").join(""),r=e.spread>=3&&e.best?`最顺：<b>${a(e.best.a)} × ${a(e.best.b)}</b>（${a(e.best.total)}/100）`+(e.hardest?`；最需磨合：<b>${a(e.hardest.a)} × ${a(e.hardest.b)}</b>（${a(e.hardest.total)}/100）`:""):`三对分数接近（相差 ${a(e.spread)} 分），不排名`,c=e.focus&&e.focus.spread>=3?`<p>差异最大的一维：<b>${a(e.focus.label)}</b>（三对相差 ${a(e.focus.spread)} 分）</p>`:"";return`<div class="mp-hp-triple">
      <div class="mp-hp-ith">三方合盘 · 三对并列</div>
      <table><thead>${i}</thead><tbody>${l}</tbody></table>
      <p>${r}</p>${c}
      <p>${a(e.note||"")}</p>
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
      ${tt(e.triple)}
      <div class="mp-hp-notes">${e.notes.map(l=>`<p>${l}</p>`).join("")}</div>
    </div>`},o.qimenFactsHTML=function(e){if(!e||!e.palaces)return"";const n=(r,c)=>`<div class="relation__row"><dt>${a(r)}</dt><dd>${a(c)}</dd></div>`,i=r=>r&&["旺","相","休","囚","死"].filter(m=>Array.isArray(r[m])&&r[m].length).map(m=>`${m} ${r[m].join("、")}`).join("；")||"—";return`<dl class="relation mp-qm-facts" aria-label="奇门盘面事实">${[["局数",`${e.ju}${e.yuan?`（${e.yuan}）`:""}`],["节气",`${e.jieqi||"—"}${e.jieqiTime?`（${e.jieqiTime}）`:""}`],["四柱",`${e.siZhu?`${e.siZhu.year} ${e.siZhu.month} ${e.siZhu.day} ${e.siZhu.time}`:"—"}`],["值符",e.zhiFu?`${e.zhiFu.star} · ${e.zhiFu.gong}宫`:"—"],["值使",e.zhiShi?`${e.zhiShi.gate} · ${e.zhiShi.gong}宫`:"—"],["旬首",e.xunshou||"—"],["空亡",(e.kongWang||[]).join("")||"—"],["驿马",e.ma&&e.ma.zhi?`${e.ma.zhi}${e.ma.gong?`（${e.ma.gong}宫）`:""}`:"—"],["换局规则",e.juMethodNote||e.juMethod||"—"],["晚子时",e.lateZiHourMode==="next-day"?"23:00 后归次日":"23:00 后仍归当日"],["击刑",e.conditions&&e.conditions.jiXing&&e.conditions.jiXing.length?e.conditions.jiXing.map(r=>`${r.palace}宫${r.stem}`).join("、"):"本盘无"],["三奇入墓",e.conditions&&e.conditions.ruMu&&e.conditions.ruMu.length?e.conditions.ruMu.map(r=>`${r.palace}宫${r.stem}`).join("、"):"本盘无"],["六仪入墓",e.conditions&&e.conditions.liuYiRuMu&&e.conditions.liuYiRuMu.length?e.conditions.liuYiRuMu.map(r=>`${r.palace}宫${r.stem}`).join("、"):"本盘无"],["十干克应",[...e.palaces||[],e.centerPalace].filter(c=>c&&c.ganYing).map(c=>`${c.palace}宫 ${c.ganYing.tian}加${c.ganYing.di}「${c.ganYing.name}」`).join("；")||"—"],["月令",e.month&&e.month.branch?`${e.month.branch}（${e.month.element}）`:"—"],["门旺衰",i(e.states&&e.states.gate)],["星旺衰",i(e.states&&e.states.star)],["干旺衰",i(e.states&&e.states.stem)],["干宫生克",(()=>{const r=["干克宫","宫克干","干生宫","宫生干","比和"],c={};for(const m of e.palaces||[]){const p=m.stemRelation||null;!p||p.type==="unknown"||!m.tianPan||(c[p.type]=c[p.type]||[]).push(m.tianPan)}return r.filter(m=>c[m]).map(m=>m+" "+c[m].join("、")).join("；")||"—"})()]].map(([r,c])=>n(r,c)).join("")}</dl>`};const Ra=[["4","9","2"],["3","5","7"],["8","1","6"]];o.qimenHTML=function(e){const n={};for(const l of e.palaces)n[l.palace]=l;const i=l=>{if(l==="5")return`<div class="pp-qm-cell center">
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
        <div class="pp-qm-bot"><span class="dim">${r.ganYing?a(`${r.ganYing.tian}加${r.ganYing.di} ${r.ganYing.name}`):""}</span></div>
      </div>`};return o.briefHTML(e)+`<div class="pp mp-qm">
      <div class="mp-qm-head">
        <b>${e.ju}</b>
        <span>${e.siZhu.year} ${e.siZhu.month} ${e.siZhu.day} ${e.siZhu.time}</span>
        <span>节气 ${e.jieqi}（${e.jieqiTime}）</span>
        <span>值符 ${e.zhiFu.star}（${e.zhiFu.gong}宫）　值使 ${e.zhiShi.gate}（${e.zhiShi.gong}宫）</span>
        <span>旬首 ${e.xunshou}　空亡 ${e.kongWang.join("")||"—"}　驿马 ${e.ma.zhi||"—"}</span>
      </div>
      <div class="mp-qm-grid">${Ra.map(l=>l.map(i).join("")).join("")}</div>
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
      ${tt(e.triple)}
      <div class="mp-hp-notes">${e.notes.map(r=>`<p>${r}</p>`).join("")}</div>
    </div>`},o.curveHTML=function(e){const n=e&&e.dayun&&Array.isArray(e.dayun.list)?e.dayun.list:[],i=e&&Array.isArray(e.liunian)?e.liunian:[];if(n.length<2)return"";const l=F=>typeof F=="number"&&isFinite(F)?F:0,r=F=>F.luck?l(F.luck.score):0,c=4.2,m=-2.2,p=l(e.dayun.startAge&&e.dayun.startAge.years),u=n.length?n[n.length-1].startAge+10:p+80,b=i.map(F=>l(F.age)).filter(F=>F>0),x=Math.min(p,...b.length?b:[p]),y=Math.max(u,...b.length?b:[u]),k=Math.max(1,y-x),L=640,N=190,O={t:14,r:16,b:26,l:30},le=L-O.l-O.r,B=N-O.t-O.b,R=F=>O.l+(F-x)/k*le,ne=F=>O.t+B-(Math.max(m,Math.min(c,F))-m)/(c-m)*B,E=[{from:1.2,to:c,cls:"b-good"},{from:.55,to:1.2,cls:"b-good"},{from:-.8,to:.55,cls:"b-flat"},{from:-1.45,to:-.8,cls:"b-bad"},{from:m,to:-1.45,cls:"b-bad"}].map(F=>`<rect class="cv-band ${F.cls}" x="${O.l}" y="${ne(F.to).toFixed(1)}" width="${le}" height="${(ne(F.from)-ne(F.to)).toFixed(1)}"/>`).join(""),re=10/k*le,ae=[];n.forEach((F,we)=>{const We=l(F.startAge),Ge=r(F),Aa=Math.max(O.l,R(We)),La=Math.min(O.l+le,R(We+10));ae.push(`${Aa.toFixed(1)},${ne(Ge).toFixed(1)}`),ae.push(`${La.toFixed(1)},${ne(Ge).toFixed(1)}`)});const Ae=ae.length?`<polyline class="cv-dy" points="${ae.join(" ")}"/>`:"",je=ae.length?`<polygon class="cv-dyfill" points="${O.l},${(O.t+B).toFixed(1)} ${ae.join(" ")} ${(O.l+le).toFixed(1)},${(O.t+B).toFixed(1)}"/>`:"",K=i.filter(F=>F.luck&&typeof F.luck.score=="number").map(F=>({x:R(l(F.age)),y:ne(l(F.luck.score)),y0:l(F.year),gz:F.ganzhi,tier:F.luck.tier,v:l(F.luck.score),age:l(F.age)})),fe=K.length>1?`<polyline class="cv-ln" points="${K.map(F=>`${F.x.toFixed(1)},${F.y.toFixed(1)}`).join(" ")}"/>`:"",se={大吉:"var(--lu)",吉:"var(--lu)",平:"var(--muted)",忌:"var(--red)",大忌:"var(--red)"},$=K.length?Math.min(...K.map(F=>F.y0)):null,q=K.map(F=>`<circle class="cv-dot${F.y0===$?" now":""}" cx="${F.x.toFixed(1)}" cy="${F.y.toFixed(1)}" fill="${se[F.tier]||"var(--muted)"}"><title>${a(`${F.y0}年（${F.age}岁）${F.gz}　${F.tier} ${F.v}`)}</title></circle>`).join(""),M=`<line class="cv-ax zero" x1="${O.l}" y1="${ne(0).toFixed(1)}" x2="${O.l+le}" y2="${ne(0).toFixed(1)}"/><line class="cv-ax" x1="${O.l}" y1="${O.t}" x2="${O.l}" y2="${O.t+B}"/>`,me=k>60?10:5,oe=[];for(let F=Math.ceil(x/me)*me;F<=y;F+=me)oe.push(`<text class="cv-lbl age" x="${R(F).toFixed(1)}" y="${(O.t+B+13).toFixed(1)}" text-anchor="middle">${F}岁</text>`);const de=`<text class="cv-lbl" x="${(O.l-5).toFixed(1)}" y="${(ne(2.4)+3).toFixed(1)}" text-anchor="end">吉</text><text class="cv-lbl" x="${(O.l-5).toFixed(1)}" y="${(ne(0)+3).toFixed(1)}" text-anchor="end">平</text><text class="cv-lbl" x="${(O.l-5).toFixed(1)}" y="${(ne(-1.8)+3).toFixed(1)}" text-anchor="end">忌</text>`,ze=n.slice().sort((F,we)=>r(we)-r(F)),f=ze[0],Z=ze[ze.length-1],G=f&&r(f)>.55?`<text class="cv-lbl" x="${R(l(f.startAge)+5).toFixed(1)}" y="${(ne(r(f))-5).toFixed(1)}" text-anchor="middle">▲${f.startAge}岁 ${f.luck.tier}</text>`:"",te=Z&&r(Z)<-.8?`<text class="cv-lbl" x="${R(l(Z.startAge)+5).toFixed(1)}" y="${(ne(r(Z))+11).toFixed(1)}" text-anchor="middle">▼${Z.startAge}岁 ${Z.luck.tier}</text>`:"",xe=`<div class="cv-legend">
      <span><i style="background:var(--quan)"></i>大运（阶梯，一步十年）</span>
      <span><i style="background:var(--ke)"></i>流年（逐年折线）</span>
      <span>绿带＝吉　灰带＝平　红带＝忌</span>
    </div>`,ye=`<div class="cv-tip">曲线只呈现引擎已给出的行运评分（${m} ~ ${c}），不预测具体事件；档位与依据见下方「大运 / 流年」各节。悬停看逐年详情。</div>`;return`<div class="mp-curve">
      <div class="mp-curve-h"><b>人生运势曲线</b><span>${x}–${y} 岁　${e.dayun.rule}，${p} 岁起运${e.dayun.jiao&&e.dayun.jiao.at?`，交运 ${e.dayun.jiao.at}`:""}</span></div>
      <svg viewBox="0 0 ${L} ${N}" role="img" aria-label="人生运势曲线：${x} 到 ${y} 岁的大运与流年评分走势">
        ${E}${M}${je}${Ae}${fe}${q}${oe.join("")}${de}${G}${te}
      </svg>
      ${xe}${ye}
    </div>`},o.trendChart=function(e){const n=e&&Array.isArray(e.points)?e.points:[];if(n.length<2)return"";const i=e&&Array.isArray(e.segments)?e.segments:[],l=f=>typeof f=="number"&&isFinite(f)?f:0,r=720,c=322,m={t:34,r:46,b:66,l:36},p=r-m.l-m.r,u=c-m.t-m.b,b=n.length,x=p/b,y=f=>m.l+(f+.5)*x,k=f=>m.t+u-Math.max(0,Math.min(100,f))/100*u,L=Math.max(1.1,Math.min(10,x*.62)),N=f=>l(f.score),O=m.t+u,le=O+20,B=22,ne=`klclip${(()=>{let f=2166136261;const Z=G=>{const te=String(G??"");for(let xe=0;xe<te.length;xe++)f^=te.charCodeAt(xe),f=Math.imul(f,16777619)};Z(b),Z(n[0]&&n[0].age),Z(n[b-1]&&n[b-1].age);for(const G of n)Z(G&&G.score);return(f>>>0).toString(36)})()}`,J=i.map((f,Z)=>{const G=Math.max(0,f.startAge-1),te=Math.min(b-1,f.endAge-1);if(te<G)return"";const xe=m.l+G*x,ye=Math.max(.6,(te-G+1)*x),we=Z%2===1?`<rect class="kl-band" x="${xe.toFixed(1)}" y="${m.t}" width="${ye.toFixed(1)}" height="${u}"/><rect class="kl-stripband" x="${xe.toFixed(1)}" y="${le}" width="${ye.toFixed(1)}" height="${B}"/>`:"",We=Z===0?"":`<line class="kl-segline" x1="${xe.toFixed(1)}" y1="${m.t}" x2="${xe.toFixed(1)}" y2="${O}"/>`,Ge=Math.min(Math.max(m.l+(G+te+1)/2*x,m.l+22),m.l+p-22);return we+We+`<text class="kl-seg" x="${Ge.toFixed(1)}" y="${(le+15).toFixed(1)}" text-anchor="middle">${a(f.ganZhi)}</text>`}).join(""),E=[0,25,50,75,100].map(f=>`<line class="kl-grid${f===50?" mid":""}" x1="${m.l}" y1="${k(f).toFixed(1)}" x2="${m.l+p}" y2="${k(f).toFixed(1)}"/><text class="kl-lbl" x="${m.l-6}" y="${(k(f)+3).toFixed(1)}" text-anchor="end">${f}</text>`).join(""),re=n.map((f,Z)=>{const G=f.kline||{},te=l(G.open),xe=l(G.close),ye=Math.min(100,l(G.high)),F=Math.max(0,l(G.low)),we=xe>=te,We=k(te),Ge=k(xe),Aa=Math.min(We,Ge),La=Math.max(.8,Math.abs(We-Ge)),Ca=y(Z),ut=`${f.age}岁（${f.year}年 ${f.ganZhi}）${xe}分${f.dayunGanZhi?` · ${f.dayunGanZhi}运`:""}`;return`<g class="kl-c${we?" up":" down"}"><title>${a(ut)}</title><line x1="${Ca.toFixed(2)}" y1="${k(ye).toFixed(1)}" x2="${Ca.toFixed(2)}" y2="${k(F).toFixed(1)}"/><rect x="${(Ca-L/2).toFixed(2)}" y="${Aa.toFixed(1)}" width="${L.toFixed(2)}" height="${La.toFixed(1)}" rx="0.7"/></g>`}).join(""),ae=f=>{const Z=[];for(let G=0;G<b;G++){if(G+1<f)continue;let te=0;for(let xe=G+1-f;xe<=G;xe++)te+=N(n[xe]);Z.push({i:G,v:te/f})}return Z},Ae=f=>ae(f).map((Z,G)=>`${G?"L":"M"}${y(Z.i).toFixed(1)} ${k(Z.v).toFixed(1)}`).join(" "),je=(f,Z)=>{const G=ae(f);if(!G.length)return"";const te=G[G.length-1];return{cls:Z,y:k(te.v),text:`<text class="kl-ma-lbl ${Z}" x="${m.l+p+5}" y="${k(te.v).toFixed(1)}" text-anchor="start">${te.v.toFixed(0)}</text>`}},K=je(10,"m10"),fe=je(5,"m5"),se=(()=>{if(!fe||!K)return`${K?K.text:""}${fe?fe.text:""}`;let f=fe.y,Z=K.y;if(Math.abs(f-Z)<10){const G=Math.min(f,Z),te=Math.max(f,Z);f=G-6,Z=te+6}return`<text class="kl-ma-lbl m10" x="${m.l+p+5}" y="${Z.toFixed(1)}" text-anchor="start">${ae(10).slice(-1)[0].v.toFixed(0)}</text><text class="kl-ma-lbl m5" x="${m.l+p+5}" y="${f.toFixed(1)}" text-anchor="start">${ae(5).slice(-1)[0].v.toFixed(0)}</text>`})();let $=n[0],q=n[0];for(const f of n)N(f)>N($)&&($=f),N(f)<N(q)&&(q=f);const M=(f,Z,G)=>{const te=n.indexOf(f),xe=y(te),ye=k(N(f)),F=Math.min(Math.max(xe,m.l+26),m.l+p-26),we=Z==="hi"?ye-8<m.t+6?14:G:ye+12>m.t+u-2?-8:G;return`<g class="kl-mark ${Z}"><circle cx="${xe.toFixed(1)}" cy="${ye.toFixed(1)}" r="2"/><circle class="ring" cx="${xe.toFixed(1)}" cy="${ye.toFixed(1)}" r="4.6"/><text x="${F.toFixed(1)}" y="${(ye+we).toFixed(1)}" text-anchor="middle">${f.age}岁 ${N(f)}</text></g>`},me=b>60?10:5,oe=n.filter(f=>f.age%me===0).map(f=>`<text class="kl-lbl age" x="${y(n.indexOf(f)).toFixed(1)}" y="${(O+14).toFixed(1)}" text-anchor="middle">${f.age}</text>`).join(""),de=`<text class="kl-lbl axis" x="${m.l}" y="${(c-6).toFixed(1)}">年龄（岁）</text><text class="kl-lbl axis" x="${m.l+p}" y="${(c-6).toFixed(1)}" text-anchor="end">每岁一分 · 满分 100</text>`;return`<div class="mp-kline-fig">
      <svg viewBox="0 0 ${r} ${c}" role="img" aria-label="人生K线：1 到 ${b} 岁的逐年评分蜡烛图">
        <defs><clipPath id="${ne}"><rect x="${m.l}" y="${m.t}" width="${p}" height="${u}"/></clipPath></defs>
        ${J}${E}
        <g clip-path="url(#${ne})">
          ${re}
          <path class="kl-ma m10" d="${Ae(10)}"/><path class="kl-ma m5" d="${Ae(5)}"/>
        </g>
        ${se}
        ${M($,"hi",-8)}${M(q,"lo",12)}
        ${oe}${de}
      </svg><div class="kl-legend"><span><i class="up"></i>阳线：比上一岁高</span><span><i class="down"></i>阴线：比上一岁低</span><span><i class="m5"></i>5 年均线</span><span><i class="m10"></i>10 年均线</span><span>虚线＝大运交界</span></div></div>`},o.trendHTML=function(e,n){if(!e)return"";const i=!(n&&n.brief===!1),l=o.trendChart(e);if(!l)return o.quickHTML(e);const r=Array.isArray(e.segments)?e.segments:[],c=e.highlights&&typeof e.highlights=="object"?e.highlights:{},m=e.meta||{},p=m.strength||{},u=r.map(E=>`<span class="kl-chip">${a(E.ganZhi)}<em>${E.startAge}–${E.endAge}</em></span>`).join(""),b=(Array.isArray(c.best)?c.best:[]).map(E=>`<div class="kl-hl hi">${a(E)}</div>`).join(""),x=(Array.isArray(c.worst)?c.worst:[]).map(E=>`<div class="kl-hl lo">${a(E)}</div>`).join(""),y=m.boundaryNote?`<div class="mp-kline-note">${a(m.boundaryNote)}</div>`:c.suppressed?`<div class="mp-kline-note">${a(c.suppressed)}</div>`:"",k=Array.isArray(e.points)?e.points:[],L=E=>typeof E.score=="number"&&isFinite(E.score)?E.score:0,N=k.map(L),O=N.length?N.reduce((E,re)=>E+re,0)/N.length:0,le=N.length?Math.max(...N)-Math.min(...N):0,B=r.map(E=>{const re=k.filter(ae=>ae.age>=E.startAge&&ae.age<=E.endAge).map(L);return{ganZhi:E.ganZhi,v:re.length?re.reduce((ae,Ae)=>ae+Ae,0)/re.length:0}}).filter(E=>E.v>0).sort((E,re)=>re.v-E.v),R=!!(p.boundary||c.suppressed),ne=[`<span><em>全段均值</em><b>${O.toFixed(0)}</b></span>`];!R&&B.length&&(ne.push(`<span><em>最好大运</em><b class="hi">${a(B[0].ganZhi)} ${B[0].v.toFixed(0)}</b></span>`),ne.push(`<span><em>最差大运</em><b class="lo">${a(B[B.length-1].ganZhi)} ${B[B.length-1].v.toFixed(0)}</b></span>`)),ne.push(`<span><em>波动幅度</em><b>${le.toFixed(0)}</b></span>`);const J=`<div class="kl-stats">${ne.join("")}</div>`;return(i?o.briefHTML(e):"")+`<section class="mp-kline" aria-label="人生K线结果">
      <div class="mp-kline-h"><h2 class="mp-kline-title">人生 K 线</h2><span>${a(m.birth||"")}　日主 ${a(m.dayMaster||"")}　${a(p.level||"")}${p.score?`（${p.score}）`:""}</span></div>
      ${l}
      ${J}
      ${u?`<div class="kl-segs">${u}</div>`:""}
      ${b||x?`<div class="kl-hls">${b}${x}</div>`:""}
      ${y}
      <div class="mp-kline-tip">逐岁分数由大运与流年十神按固定表确定性计分（1–100），只表五行力量的顺逆，不预测具体事件；旺衰落在换档阈值附近时，不出高低年份结论。</div>
    </section>`},o.chengguHTML=function(e){if(!e)return"";const n=e.weights||{},i=e.song||{},l=["year","month","day","hour"].map(p=>{const u=n[p]||{label:"",qian:0},b=String(u.label||"").split(" ")[0]||"",x=String(u.label||"").split(" ")[1]||"";return`<div class="cg-cell"><em>${a(b)}</em><b>${a(x)}</b></div>`}).join(""),r=String(i.text||""),c=r?r.replace(/[。]$/,"").split("；").map((p,u)=>`<span>${a(p)}${u===0?"；":"。"}</span>`).join(""):"",m=e.verdict&&e.verdict.band?e.verdict.band:"";return`<section class="mp-cg" aria-label="称骨结果">
      <div class="mp-cg-h"><b>称骨</b><span>${a(e.lunar&&e.lunar.text?e.lunar.text:"")}</span></div>
      <div class="mp-cg-w">${l}</div>
      <div class="mp-cg-tot"><em>骨重合计</em><b>${a(e.total&&e.total.label?e.total.label:"")}</b>${m?`<i>${a(m)}</i>`:""}</div>
      <div class="mp-cg-song"><div class="mp-cg-song-h">称骨歌 · ${a(e.total&&e.total.label?e.total.label:"")}</div>
        <div class="mp-cg-verse">${c||'<span class="mp-cg-miss">该骨重未见通行本歌诀</span>'}</div>
        <div class="mp-cg-plain"><em>释义</em>${a(i.plain||"")}</div></div>
      ${e.verdict&&e.verdict.text?`<div class="mp-cg-band"><em>分档</em>${a(e.verdict.text)}</div>`:""}
      <div class="mp-cg-note">骨重与歌诀为通行本口径（各版本歌诀有异文，断句标点已统一）；男女同表，本盘只收一套歌诀，旧本另有女命歌诀此处不另出；释义为白话自撰，只作字面直解，属民俗娱乐参考，不构成命运断言。</div>
    </section>`},o.nameHTML=function(e){if(!e)return"";const n={木:"wood",火:"fire",土:"earth",金:"metal",水:"water"},i=b=>b==="未收录"?'<span class="mp-nm-el">未收录</span>':`<span class="mp-nm-el wx-${n[b]||"earth"}">${a(b)}</span>`,l=(b,x)=>`<div class="mp-nm-h"><b>${a(b)}</b>${x?`<i>${a(x)}</i>`:""}</div>`;if(e.action==="generate"){const b=e.bazi&&e.bazi.favorable?e.bazi.favorable.join("、"):"",x=(e.candidates||[]).map(y=>{const k=y.wuge&&y.wuge.available?(()=>{const N=y.wuge.rows.filter(B=>B.level==="吉").length,O=y.wuge.rows.filter(B=>B.level==="凶").length;return`<span class="mp-nm-fit${O===0&&N>=4?" ok":O>=2?" no":""}" title="${a(y.wuge.summary)}">五格 ${N}/5 吉</span>`})():"",L=y.phonetics&&y.phonetics.available?`<span class="mp-nm-fit${y.phonetics.level==="拗口"?" no":y.phonetics.level==="顺口"?" ok":""}" title="${a((y.phonetics.issues||[]).map(N=>N.text).join("；"))}">${a(y.phonetics.level)}</span>`:"";return`<div class="mp-nm-c"><b>${a(y.name)}</b><span class="mp-nm-els">${y.chars.map(N=>i(N.element)).join("")}${k}${L}</span><em>${a(y.chars.map(N=>N.char+"·"+N.meaning).join("　"))}</em></div>`}).join("");return`<section class="mp-nm" aria-label="候选名">
        ${l("候选名",`姓 ${e.surname}（${e.gender}）${b?`　喜用 ${b}`:""}`)}
        <div class="mp-nm-cand">${x}</div>
        <div class="mp-nm-note">${(e.notes||[]).map(y=>"※ "+a(y)).join("<br>")}</div>
      </section>`}const r=(e.chars||[]).map(b=>{const x=b.favorable===!0?'<span class="mp-nm-fit ok">合喜用</span>':b.favorable===!1?'<span class="mp-nm-fit no">不合喜用</span>':'<span class="mp-nm-fit">不判</span>',y=b.source==="user"?"用户指定":b.source==="lib"?"字库":"未收录",k=b.suggest&&b.suggest.length?`<div class="mp-nm-sug"><b>可换</b>${b.suggest.map(L=>`<span class="wx-${n[L.element]||"earth"}">${a(L.char)}（${a(L.element)}）</span>`).join("")}</div>`:"";return`<div class="mp-nm-row"><div class="mp-nm-ch">${a(b.char)}</div>
        <div class="mp-nm-b"><div class="mp-nm-t">${i(b.element)}<span>${a(y)}</span>${x}</div>
        <div class="mp-nm-m">${a(b.meaning)}</div>${k}</div></div>`}).join(""),c=e.bazi?`<div class="mp-nm-m">八字：${a(e.bazi.dayMaster&&e.bazi.dayMaster.stem?`${e.bazi.dayMaster.stem}（${e.bazi.dayMaster.element}）`:String(e.bazi.dayMaster||""))}　${a(e.bazi.strength?`${e.bazi.strength.level}（${e.bazi.strength.score}）`:"")}　喜用 ${a((e.bazi.favorable||[]).join("、"))}</div>
         <div class="mp-nm-m">${a(e.bazi.basis||"")}</div>`:"",m=b=>b==="吉"?"is-ok":b==="半吉"?"is-half":"is-bad",p=e.wuge&&e.wuge.available?`<div class="mp-nm-wu">
          <div class="mp-nm-wu-h"><b>五格</b><i>康熙笔画 · 通行本 81 数理</i></div>
          <div class="mp-nm-wu-rows">${e.wuge.rows.map(b=>`<div class="mp-nm-wu-c ${m(b.level)}"><em>${a(b.key)}</em><b>${b.strokes}</b><i>${a(`${b.level} · ${b.name}`)}</i></div>`).join("")}</div>
          <div class="mp-nm-m">笔画：${e.wuge.strokes.map(b=>`${a(b.char)}${b.strokes}${b.source==="user"?"（指定）":""}`).join(" ＋ ")}</div>
          <div class="mp-nm-m">三才：${a(e.wuge.sancai.text)}</div>
        </div>`:`<div class="mp-nm-wu"><div class="mp-nm-wu-h"><b>五格</b><i>这一版算不了</i></div><div class="mp-nm-m">${a(e.wuge?e.wuge.reason:"未算")}</div></div>`,u=e.phonetics&&e.phonetics.available?`<div class="mp-nm-ph"><b>音韵</b><span class="mp-nm-ph-lv${e.phonetics.level==="顺口"?" ok":e.phonetics.level==="拗口"?" bad":" warn"}">${a(e.phonetics.level)}</span><em>${a(e.phonetics.chars.map(b=>`${b.py}${b.tone}`).join(" "))}　声调 ${a(e.phonetics.tonePattern)}${(e.phonetics.alt||[]).length?`　又读 ${a(e.phonetics.alt.map(b=>`${b.char} ${b.py}${b.tone}`).join("、"))}`:""}</em>${(e.phonetics.issues||[]).map(b=>`<span class="mp-nm-ph-i">${a(b.text)}</span>`).join("")}</div>`:`<div class="mp-nm-ph"><b>音韵</b><em>${a(e.phonetics?e.phonetics.reason:"未算")}</em></div>`;return`<section class="mp-nm" aria-label="名字评估">
      ${l(e.fullName||"",`字库 ${e.stats&&e.stats.libSize?e.stats.libSize:""} 字${e.stats&&e.stats.unknown?`　未收录 ${e.stats.unknown}`:""}`)}
      ${r}
      ${c}
      ${p}
      ${u}
      <div class="mp-nm-verd">${a(e.verdict||"")}</div>
      <div class="mp-nm-note">${(e.notes||[]).map(b=>"※ "+a(b)).join("<br>")}</div>
    </section>`},o.briefHTML=function(e){return e?e.brief?o.summaryHTML(e.brief):o.factHeadHTML(e.factHead):""},o.oneLineHTML=function(e,n){if(!e||!e.strength||!e.strength.level)return"";const i=n||{},l=i.life||null,r=i.marriage||null,c=e.dayMaster||{},m=e.pillars&&e.pillars.month&&e.pillars.month.branch||"",p=`${c.stem||""}${c.element||""}${e.strength.level}${m?`，生${m}月`:""}`,u=[],b=l&&l.career&&l.career.type&&l.career.type.label;if(b&&u.push(`事业偏${String(b).split("、")[0]}`),l&&l.wealth&&l.wealth.tier){const L=String(l.wealth.tier).split("（")[0];u.push(L==="平"?"财平":`财是${L}`)}const x=r&&r.types&&r.types[0];x&&x.label&&u.push(`婚缘${String(x.label).replace(/型$/,"")}`);const y=r&&r.windows?r.windows.filter(L=>!L.past)[0]:null;return y&&u.push(`最可能动在 ${y.year} 年（${y.age}岁）`),`<section aria-label="一眼看" style="margin:10px 0 0;padding:9px 12px;border-left:3px solid var(--gold)"><p style="margin:0;line-height:1.65">${u.length?`<h2 class="mp-yiyan-h">一眼看</h2>　${a(p)}：${a(u.join("；"))}。`:`${a(p)}。`}</p></section>`},o.summaryHTML=function(e){if(!e||!e.lead)return"";const n=(e.sections||[]).map(r=>`<div class="mp-br-sec"><b>${a(r.h)}</b><p>${a(r.t)}</p></div>`).join(""),i=e.advice&&e.advice.length?`<div class="mp-br-adv"><b>可以试着做的</b><ul>${e.advice.map(r=>`<li>${a(r)}</li>`).join("")}</ul></div>`:"",l=e.chips&&e.chips.length?`<div class="mp-br-chips">${e.chips.map(r=>`<span>${a(r)}</span>`).join("")}</div>`:"";return`<section class="mp-br" aria-label="先说结论">
      <div class="mp-br-h"><b>${a(e.title||"先看这一张")}</b>${l}</div>
      <p class="mp-br-lead">${a(e.lead)}</p>
      ${n}
      ${i}
      ${e.caveat?`<p class="mp-br-cav">※ ${a(e.caveat)}</p>`:""}
      ${e.footer?`<p class="mp-br-foot">${a(e.footer)}</p>`:""}
    </section>`},o.factHeadHTML=function(e){if(!e||!e.headline)return"";const n=(e.facts||[]).map(i=>`<div class="mp-br-sec"><b>${a(i.k)}</b><p>${a(i.v)}</p></div>`).join("");return`<section class="mp-br mp-fh" aria-label="先说结论">
      <div class="mp-br-h"><b>${a(e.kicker||"一览")}</b></div>
      <p class="mp-br-lead">${a(e.headline)}</p>
      ${n}
      ${e.note?`<p class="mp-br-cav">※ ${a(e.note)}</p>`:""}
    </section>`},o.baziHTML=function(e,n){const i=[["year","年柱"],["month","月柱"],["day","日柱"],["hour","时柱"]].filter(([v])=>e.pillars[v]),l={year:"年",month:"月",day:"日",hour:"时"},r={木:"wood",火:"fire",土:"earth",金:"metal",水:"water"},c={比肩:"tg-bi",劫财:"tg-bi",食神:"tg-shi",伤官:"tg-shi",偏财:"tg-cai",正财:"tg-cai",七杀:"tg-guan",正官:"tg-guan",偏印:"tg-yin",正印:"tg-yin"},m=v=>`<span class="tg ${c[v]||""}">${v}</span>`,p=v=>`<span class="wx-${r[v]||"earth"}">${Xe(v)}${v}</span>`,u=v=>`<span class="ss-s ${v.luck||"neutral"}" title="${a(`${v.cat} · ${v.via}查${v.target} ｜ ${v.rule}`)}">${v.name}</span>`,b=(v,C)=>`<tr><td class="bz-lbl">${v}</td>${i.map(([ge])=>`<td data-c="${l[ge]}">${C(e.pillars[ge],ge)}</td>`).join("")}</tr>`,x=`<thead><tr><th scope="col" aria-label="项目"></th>${i.map(([v,C])=>`<th scope="col"${v==="day"?' class="bz-hdr-day"':""}>${C}</th>`).join("")}</tr></thead>`,y={寅:"木",卯:"木",巳:"火",午:"火",申:"金",酉:"金",亥:"水",子:"水",辰:"土",戌:"土",丑:"土",未:"土"},k={木:"火",火:"土",土:"金",金:"水",水:"木"},L={木:"土",土:"水",水:"火",火:"金",金:"木"},N=y[e.pillars.month.branch]||"土",O=["木","火","土","金","水"],le=v=>v===N?"旺":k[N]===v?"相":k[v]===N?"休":L[v]===N?"囚":"死",B=`<tr><td class="bz-lbl">五行</td><td class="bz-wxs" colspan="${i.length}">${["旺","相","休","囚","死"].map(v=>{const C=O.find(ge=>le(ge)===v)||N;return`<i><b class="wx-${r[C]}">${C}</b><em>${v}</em></i>`}).join("")}</td></tr>`,R=[b("十神",(v,C)=>C==="day"?`<span class="bz-zhuri">${e.input.gender==="male"?"元男":"元女"}</span>`:v.stemTenGod?m(v.stemTenGod):'<span class="pp-dim">—</span>'),b("天干",v=>`<span class="bz-big ${"wx-"+r[v.stemElement]}">${v.stem}</span>`),b("地支",v=>`<span class="bz-big ${"wx-"+r[v.branchElement]}">${v.branch}</span>`),b("藏干",v=>v.hidden.map(C=>`<i class="bz-cg wx-${r[C.element]}">${C.stem}·${C.element}</i>`).join("")),b("支神",v=>v.hidden.map(C=>m(C.tenGod)).join("<br>")),b("纳音",v=>v.nayin),b("空亡",v=>`<span class="pp-dim">${v.kongwang.join("")}</span>`),b("地势",v=>v.dishi),b("自坐",v=>v.zizuo),b("神煞",v=>v.shenshaDetail&&v.shenshaDetail.length?`<span class="pp-ss">${v.shenshaDetail.map(u).join("")}</span>`:'<span class="pp-dim">—</span>'),B].join(""),ne=Object.entries(e.wuxing).map(([v,C])=>`<span class="pp-chip wx-${r[v]}">${Xe(v)}${v} ${C}</span>`).join(""),J=e.frame||{},E=v=>v==="大吉"||v==="吉"?"ok":v==="大忌"||v==="忌"?"warn":"",re=(v,C)=>C?`<div class="pp-sec"><div class="pp-sec-h">${v}</div>${C}</div>`:"",ae=J.patternScore,Ae=ae?`<div class="pp-tl pp-dim" title="${a(ae.detail||"")}">成格分 ${ae.grade?`${a(ae.grade)}　${ae.score}/100`:"外格不评分"}　${a(ae.verdict||"")}</div>`:"",je=J.geju&&J.geju.length?`
      <div class="pp-tl">${J.primary?`主格 <b>${a(J.primary.name)}</b>　${a(J.primary.evidence)}`:""}</div>
      <div class="pp-chips">${J.geju.map(v=>{const C=v.status==="破格",ge=v.status==="待定"||v.status==="假从",ue=`${v.evidence||""}${Array.isArray(v.breaks)&&v.breaks.length?`；破：${v.breaks.join("；")}`:""}`;return`<span class="pp-chip ${C?"broken":ge?"warn":""}" title="${a(ue)}">${a(v.name)}<i class="pp-drel">${a(v.kind)}${v.status?`·${a(v.status)}`:""}</i></span>`}).join("")}</div>${Ae}`:"",K=(()=>{const v=Array.isArray(J.yongshen&&J.yongshen.neutral)?J.yongshen.neutral:[],C=new Set(J.yongshen&&J.yongshen.neutralTenGods||[]);return`${(J.yongshen&&J.yongshen.avoidTenGods||[]).filter(ue=>!C.has(ue)).map(ue=>`<span class="pp-chip warn">${a(ue)}</span>`).join("")}${[...C].map(ue=>`<span class="pp-chip neu" title="局中分量近零，按中性偏忌看">${a(ue)}</span>`).join("")}${v.length?`<span class="pp-chip neu" title="忌神中全局不足 0.5 分的那几行；仍在忌里参与行运评分">中性偏忌 ${v.map(ue=>`${a(ue.element)} ${a(ue.weight)} 分`).join("、")}</span>`:""}`})(),fe=J.yongshen?`
      <div class="pp-tl">喜 ${J.yongshen.favor.map(p).join("")}　忌 ${J.yongshen.avoid.map(p).join("")}　<span class="pp-dim">${a(J.yongshen.method)}</span></div>
      <div class="pp-chips">${J.yongshen.favorTenGods.map(v=>`<span class="pp-chip ok">${a(v)}</span>`).join("")}${K}</div>
      ${(J.yongshen.disputed||[]).length?`<div class="pp-tl pp-dim">有争议：${J.yongshen.disputed.map(v=>`${a(v.element)}（扶抑为${a(v.favorRole)}·${a(v.favorVerb)}，${a(v.climate)}盘调候忌${a(v.element)}）`).join("、")}　保留在喜用，不列入忌</div>`:""}
      ${J.yongshen.combination?`<div class="pp-tl">组合取舍（官杀该制还是该化）</div><div class="pp-chips">${J.yongshen.combination.rows.map(v=>`<span class="pp-chip ${/忌|慎用|耗身/.test(v.action)?"warn":/^(用|可化|可用)/.test(v.action)?"ok":"neu"}" title="${a(v.note)}">${a(v.role)} ${a(v.action)}</span>`).join("")}</div>`:""}
      <div class="pp-tl pp-dim">${a(J.yongshen.detail)}</div>`:"",se=e.climate||J.yongshen&&J.yongshen.climate||null,$=se?(()=>{const v=Math.max(2,Math.min(98,Math.round(((Number(se.temp)||0)+3)/6*100))),C=se.need?`<em>调候取</em><b>${a(se.need.stem+se.need.element)}</b>`:"<em>气候平和</em>",ge=!!(J.yongshen&&Array.isArray(J.yongshen.disputed))&&J.yongshen.disputed.some(ft=>ft.element===se.avoidElement),ue=se.need?`<em>忌</em><b>${a(se.avoidElement)}</b>${ge?'<span class="pp-dim">（有争议）</span>':""}`:"",Ie=(se.evidence||[]).length?`<em>依据</em><span>${a(se.evidence.join("、"))}</span>`:"",Ce=se.priority==="调候优先"?'<span class="mp-cli-p">调候优先</span>':'<span class="mp-cli-p">扶抑为主</span>',Be=e.frame&&e.frame.yongshen&&e.frame.yongshen.qt,gt=Be?`<div class="mp-qt">
          <div class="mp-qt-h"><b>穷通宝鉴</b><span>${a(Be.label)}</span></div>
          <div class="mp-qt-y"><em>用神</em>${Be.yong.map((ft,kn)=>`<b class="${kn===0?"first":""}">${a(ft)}</b>`).join("")}<em>首取 ${a(Be.primary)}</em></div>
          <div class="mp-qt-q" title="${a(Be.quote)}">「${a(Be.quote)}」<span>第 ${Be.chapter} 章${Be.truncated?" · 首段更长，摘句下略":""}${Be.note?" · "+a(Be.note):""}</span></div>
        </div>`:"";return`<section class="mp-cli" aria-label="寒暖燥湿">
        <div class="mp-cli-h"><b>寒暖燥湿</b><span class="mp-cli-k">${a(se.label||"")}</span>${Ce}</div>
        <div class="mp-cli-bar" title="寒 ← → 热"><i style="left:${v}%"></i></div>
        <div class="mp-cli-axis"><span>寒</span><span>平</span><span>热</span></div>
        <div class="mp-cli-row">${C}${ue}${Ie}</div>
        <div class="mp-cli-narr">${a(se.narration||"")}</div>
        ${gt}
      </section>`})():"",q=J.godStats?`<div class="pp-chips">${Object.entries(J.godStats.groups).map(([v,C])=>`<span class="pp-chip">${v} ${C}</span>`).join("")}</div>`:"",M=e.dayun.list.map(v=>{const C=v.luck||null;return`<span class="pp-chip ${C?E(C.tier):""}" title="${a(`${v.fromDate?`${v.fromDate} 交运；`:""}${C?`${C.tier} ${C.score}｜${(C.reasons||[]).join("；")}`:""}`)}">${v.startAge} ${v.ganzhi}${v.relations&&v.relations.length?` <i class="pp-drel">${v.relations.join("")}</i>`:""}${C?` ${C.tier}`:""}</span>`}).join(""),me=e.liunian&&e.liunian.length?`<div class="pp-chips">${e.liunian.slice(0,8).map(v=>{const C=v.luck||null,ge=v.suiyun&&Array.isArray(v.suiyun.signals)?v.suiyun.signals:[],ue=ge.length?`｜${ge.map(Ie=>Ie.detail).join("；")}`:"";return`<span class="pp-chip ${C?E(C.tier):""}" title="${a(C?`${C.tier} ${C.score}｜${(C.reasons||[]).join("；")}${ue}`:ue.replace(/^｜/,""))}">${v.year} ${v.ganzhi}${C?` ${C.tier}`:""}</span>`}).join("")}</div>`:"",oe=(e.liunian||[]).filter(v=>v.suiyun&&Array.isArray(v.suiyun.signals)&&v.suiyun.signals.length),de=e.suiyunClassic,ze=de?`<div class="pp-dim pp-sy-src" title="${a(de.plain||"")}">《${a(de.bookName||"")}·${a(de.chapter||"")}》「${a(de.quote||"")}」</div>`:"",f=oe.length?`<div class="pp-tl pp-dim">岁运提示（只标干支变动，不判吉凶）</div><div class="pp-chips">${oe.map(v=>`<span class="pp-chip" title="${a(`${v.suiyun.signals.map(C=>C.detail).join("；")}｜${v.suiyun.note||""}`)}">${v.year} ${a(v.suiyun.signals.map(C=>`${C.type}${(C.type.startsWith("流年")||C.type.startsWith("大运"))&&C.target?`·${C.target}`:""}`).join("/"))}</span>`).join("")}</div>${ze}`:"",Z=e.strength&&e.strength.boundary&&e.strength.boundary.near&&e.strength.boundary.nearest?`<span class="pp-chip warn" title="${a(e.strength.boundary.plain||"")}">临界·离${a(e.strength.boundary.nearest.to)} ${e.strength.boundary.nearest.gap} 分</span>`:"",G=e.strength?`<div class="pp-str">日主强弱：<b>${e.strength.level}</b>${e.strength.score}${Z}　<span class="pp-dim">${e.strength.detail}</span></div>`:"",te=e.strength&&e.strength.branchStructure,xe=te?(()=>{const v=te.branches.map(Ce=>`${a(Ce.label)}${a(Ce.branch)}<i class="pp-drel">·${a(Ce.camp)}</i>${te.placeholderHour&&Ce.key==="hour"?'<span class="pp-dim">占位</span>':""}`).join(" "),C=te.odd&&te.odd.length?`<span class="pp-st-odd">异类 ${te.odd.map(Ce=>`${a(Ce.label)}${a(Ce.branch)}（${Ce.weight}分）`).join("、")}</span>`:'<span class="pp-st-odd">无异类</span>',ge=te.congProb!=null?`　从格 ${a(te.congRange)}`:"　不套从格概率",ue=te.balance||{},Ie=ue.branch?`　支 ${ue.branch.A}:${ue.branch.B}　合干 ${ue.total?`${ue.total.A}:${ue.total.B}`:"—"}`:"";return`<div class="pp-struct" title="${a(`${te.method}；${te.note}`)}"><span class="pp-st-code">${a(te.code)}</span>${v}　${C}${ge}${Ie}<span class="pp-dim">　静态结构，只作标注，不改上面的旺衰评分</span></div>`})():"",ye=e.relations&&Array.isArray(e.relations.anhe)?e.relations.anhe:[],F=ye.length?`<div class="pp-anhe" title="${a(e.relations.anheNote||"")}"><b>暗合</b>${ye.map(v=>a(v)).join("　")}<span class="pp-dim">　另列，不并入上面的合冲刑害；${ye.length===1?"只一对，按口径可忽略":`共 ${ye.length} 对`}</span></div>`:"",we=e.shensha&&e.shensha.groups||[],We=we.length?`
      <div class="pp-ssx">
        <div class="ssx-h"><b>神煞全览</b><span>共 ${e.shensha.count} 见 · ${we.length} 类 · 悬停看查法</span></div>
        ${we.map(v=>`<div class="pp-ssg"><span class="ssg-gt">${v.cat}</span><span class="ssg-gi">${v.items.map(C=>`<span class="pp-ssi ${C.luck||"neutral"}" title="${a(`${C.via}查${C.target} ｜ ${C.rule}`)}">${C.name}<em>${C.pillars.map(ge=>l[ge]||"").join("")}</em></span>`).join("")}</span></div>`).join("")}
        <div class="ssx-h" style="border-top:none;padding-top:4px;margin-top:4px">神煞只作参考，吉凶仍须看格局、旺衰与行运。</div>
      </div>`:"",Ge=n&&n.marriage,Aa=Ge?(()=>{const v=Ge,C=(v.windows||[]).map(ge=>`<span class="mp-mar-y${ge.past?" past":""}" title="${a(`${ge.ganzhi}年 · ${ge.dayun?ge.dayun+"运 · ":""}${(ge.reasons||[]).join("；")}`)}">${ge.year}<em>${ge.age}岁·${ge.kind}</em></span>`).join("");return`<section class="mp-mar" aria-label="婚姻">
        <div class="mp-mar-h"><b>婚姻</b><i class="mp-mar-tag">${a(v.type&&v.type.label||"")}</i></div>
        <div class="mp-mar-yrs">${C||'<span class="pp-dim">20–45 岁未见明显动婚年份</span>'}</div>
        <ol class="mp-mar-lines">${(v.lines||[]).map(ge=>`<li>${a(ge)}</li>`).join("")}</ol>
        <details class="mp-mar-b"><summary>依据与口径</summary><div>${a(v.basis||"")}</div></details>
      </section>`})():"",La=n&&n.life,Ca=La?(()=>{const v=La,C=[["career","事业",v.career],["wealth","财运",v.wealth],["study","学业",v.study],["health","健康",v.health],["children","子女",v.children],["kin","六亲",v.kin]].filter(ue=>ue[2]&&Array.isArray(ue[2].lines)&&ue[2].lines.length);if(!C.length)return"";const ge=(ue,Ie,Ce)=>`<div class="mp-life-f" data-face="${ue}"><b>${a(Ie)}</b>${Ce.lines.map(Be=>`<p>${a(Be)}</p>`).join("")}</div>`;return`<section class="mp-life" aria-label="人生六面">
        <div class="mp-life-h"><b>人生六面</b><i class="mp-life-tag">事业 · 财运 · 学业 · 健康 · 子女 · 六亲</i></div>
        <div class="mp-life-grid">${C.map(([ue,Ie,Ce])=>ge(ue,Ie,Ce)).join("")}</div>
        <details class="mp-life-b"><summary>口径</summary><div>六面共用同一套原料（十神权重、用神喜忌、大运流年），各自口径见每段末尾说明。属规则化读法，不是对具体事件的断言。</div></details>
      </section>`})():"",ut=n&&n.chenggu,$n=ut?(()=>{const v=ut,C=["year","month","day","hour"].map(ue=>{const Ie=v.weights&&v.weights[ue]||{label:""};return`<span class="mp-bzcg-w">${a(String(Ie.label).split(" ")[0])} <b>${a(String(Ie.label).split(" ")[1]||"")}</b></span>`}).join(""),ge={上上:"band-top",中上:"band-good",中平:"band-mid",中下:"band-weak",下下:"band-low"}[v.verdict&&v.verdict.band]||"band-mid";return`<section class="mp-bzcg open" aria-label="袁天罡称骨">
        <div class="mp-bzcg-h"><b>袁天罡称骨</b><i class="mp-bzcg-tag">民俗参考</i></div>
        <div class="mp-bzcg-hero"><b>${a(v.total&&v.total.label||"")}</b><span class="mp-bzcg-bandchip ${ge}">${a(v.verdict&&v.verdict.band||"")}</span></div>
        <div class="mp-bzcg-lunar">${a(v.lunar&&v.lunar.text||"")}</div>
        <div class="mp-bzcg-ws">${C}</div>
        ${v.song&&v.song.text?`<div class="mp-bzcg-song">「${a(v.song.text)}」</div>`:""}
        ${v.song&&v.song.plain?`<div class="mp-bzcg-plain"><em>释义</em>${a(v.song.plain)}</div>`:""}
        ${v.verdict&&v.verdict.text?`<div class="mp-bzcg-band">${a(v.verdict.text)}</div>`:""}
        <div class="mp-bzcg-note">称骨为通行本口径的民俗参考，与上方四柱旺衰是两套独立口径，互不推导。</div>
      </section>`})():"";return o.briefHTML(e)+o.oneLineHTML(e,n)+`<div class="pp" style="padding:12px">
      <table class="pp-bz">${x}<tbody>${R}</tbody></table>
      ${e.hourUnknown?'<div class="pp-warn" role="note">时柱暂缺：只排年/月/日三柱，起运与交运按日估算。时柱按正午暂算，涉及时柱的结论仅供参考。</div>':""}
      <div class="pp-rel"><div><b>天干</b>${e.relations&&e.relations.stems.length?e.relations.stems.join(" · "):"—"}</div>
      <div><b>地支</b>${e.relations&&e.relations.branches.length?e.relations.branches.join(" · "):"—"}</div></div>
      ${G}
      ${xe}
      ${F}
      ${re("格局",je)}
      ${re("用神",fe)}
      ${Aa}
      ${Ca}
      ${$}
      ${Array.isArray(e.classics)&&e.classics.length?`<section class="mp-cl" aria-label="古籍原文">
        <div class="mp-cl-h"><b>古籍原文</b><span>照录通行本，释义为白话自撰</span></div>
        ${e.classics.map(v=>`<div class="mp-cl-e">
          <div class="mp-cl-t"><b>${a(({ziping:"子平真诠",ditian:"滴天髓",sanming:"三命通会"}[v.book]||v.book)+"·"+v.chapter)}</b></div>
          <div class="mp-cl-q">「${a(v.quote)}」</div>
          <div class="mp-cl-p">${a(v.plain)}</div>
        </div>`).join("")}
      </section>`:""}
      ${re("五行与十神",`<div class="pp-chips">${ne}</div>${q}`)}
      ${re("大运",`${o.curveHTML(e)}<div class="pp-chips">${M}</div>`)}
      ${me?re("流年",me+f):""}
      ${e.palaces?re("胎命身",`<div class="pp-chips">
        <span class="pp-chip" title="${a(e.palaces.taiyuan.note)}">胎元 ${a(e.palaces.taiyuan.ganzhi)}</span>
        ${e.palaces.taixi?`<span class="pp-chip" title="${a(e.palaces.taixi.note)}">胎息 ${a(e.palaces.taixi.ganzhi)}</span>`:""}
        ${e.palaces.minggong?`<span class="pp-chip" title="${a(e.palaces.minggong.note)}">命宫 ${a(e.palaces.minggong.ganzhi)}</span>`:""}
        ${e.palaces.shengong?`<span class="pp-chip" title="${a(e.palaces.shengong.note)}">身宫 ${a(e.palaces.shengong.ganzhi)}</span>`:""}
        ${!e.palaces.minggong||!e.palaces.shengong?'<span class="pp-chip" title="命宫与身宫由生月与生时支合数定宫；时柱暂缺，这两宫不排">命宫·身宫 时柱暂缺不排</span>':""}
      </div>`):""}
      ${We}
      ${$n}
      <div style="margin-top:8px;font-size:12px;color:var(--muted)">上一节 ${e.jieqi.previous.name} ${e.jieqi.previous.time}　下一节 ${e.jieqi.next.name} ${e.jieqi.next.time}　${e.dayun.rule}，${e.dayun.startAge.years}岁起运${e.dayun.jiao&&e.dayun.jiao.at?`（交运 ${e.dayun.jiao.at}，${e.dayun.jiao.frame}）`:""}${e.dayun.startAgeExact&&Number.isInteger(e.dayun.startAgeExact.years)?`　精确 ${e.dayun.startAgeExact.years}年${e.dayun.startAgeExact.months}月${e.dayun.startAgeExact.days}天${e.dayun.startAgeExact.hours}时（截断到日时；上面是四舍五入到月）`:""}</div>
    </div>`};const zt={natal:"命盘解析",divination:"卦象解析",card:"牌阵解析"},nt={同向:"good",有张力:"watch",互补:"alt"},jt=e=>`<div class="mp-cross">${e.map(n=>{const i=nt[n.stance]||"plain";return`<div class="mp-cross-row">
      <div class="mp-cross-h"><span class="mp-cross-l">${a(n.label)}</span><span class="mp-cross-tag t-${i}">${a(n.stance||"—")}</span></div>
      <div class="mp-cross-b">
        <div class="mp-cross-cell"><b>八字</b><span>${a(n.bazi||"—")}</span></div>
        <div class="mp-cross-cell"><b>紫微</b><span>${a(n.ziwei||"—")}</span></div>
      </div>
      ${n.note?`<div class="mp-cross-note">${a(n.note)}</div>`:""}
    </div>`}).join("")}</div>`,ua={positive:["偏顺","good"],negative:["偏卡","watch"],mixed:["两头都有","alt"],undetermined:["暂难定向","plain"]},it={high:"高",medium:"中",low:"低"},qt={木:"木",火:"火",土:"土",金:"金",水:"水"};o.envRatio=function(){try{if(typeof location<"u"&&location.search){const e=/[?&]env=(\d{1,3})/.exec(location.search);if(e)return Math.max(0,Math.min(100,Number(e[1])))}if(typeof localStorage<"u"){const e=localStorage.getItem("mp-env-ratio");if(e!==null&&e!=="")return Math.max(0,Math.min(100,Number(e)))}}catch{}return 100},o.envFor=function(e,n){const i=e&&e.envelope;if(!i||n&&n.envelope===!1)return null;const l=o.envRatio();if(l>=100)return i;if(l<=0)return null;const r=typeof window<"u"&&(window.Engine||window.__PP&&window.__PP.Engine)||null;return r&&typeof r.pickVariant=="function"?r.pickVariant(i.meta&&i.meta.chart_id,l)==="envelope"?i:null:i},o.envelopeHeadHTML=function(e){if(!e||!e.verdict||!e.verdict.headline)return"";const n=e.verdict,[i,l]=ua[n.direction]||ua.undetermined,r=(e.evidence||[]).length,c=(e.factors||[]).length,m=(e.conflicts||[]).length,p=`按 ${r} 条盘面事实、${c} 条关键因素推出来的${m?`；其中 ${m} 处各家有分歧，已在文末标明`:""}。把握说的是这套规则推得有多一致，不是这件事实际发生的概率。`;return`<div class="mp-env-head">
      <h2 class="mp-env-kicker">结论</h2>
      <div class="mp-env-hl">${a(n.headline)}</div>
      <div class="mp-env-row">
        <span class="mp-env-dir t-${l}">${a(i)}</span>
        <details class="mp-env-confq">
          <summary class="mp-env-conf">把握 ${a(it[n.confidence]||"中")}</summary>
          <div class="mp-env-confq-body">${a(p)}</div>
        </details>
        ${e.degraded?'<span class="mp-env-deg">已简化</span>':""}
      </div>
      ${n.condition?`<div class="mp-env-cond">${a(n.condition)}</div>`:""}
    </div>`},o.envelopeHTML=function(e){if(!e||!Array.isArray(e.factors)||!e.factors.length)return"";const n=new Map((e.evidence||[]).map(p=>[p.id,p])),i=e.factors.map((p,u)=>{const b=(p.evidence_refs||[]).map(k=>n.get(k)).filter(Boolean),x=b.length?`<details class="mp-env-why"><summary>为什么</summary><div class="mp-env-why-body">${b.map(k=>`<div class="mp-env-ev"><b>${a(k.label)}</b><span>${a(k.detail)}</span></div>`).join("")}</div></details>`:"",y=p.duplicate_count?`<span class="mp-env-dup">另有 ${p.duplicate_count} 处同义表述已并入</span>`:"";return`<div class="mp-env-f-row">
        <div class="mp-env-f-no">${u+1}</div>
        <div class="mp-env-f-main">
          <div class="mp-env-f-top"><b>${a(p.name)}</b><span class="mp-env-f-state">${a(p.state)}</span>${y}</div>
          <div class="mp-env-f-impact">${a(p.impact)}</div>
          ${x}
        </div>
      </div>`}).join(""),l=(e.timeline||[]).length?`<div class="mp-env-tl">${e.timeline.map(p=>`<div class="mp-env-tl-row"><span class="mp-env-tl-w">${a(p.window)}</span>${p.pace?`<span class="mp-env-tl-p">${a(p.pace)}</span>`:""}${p.note?`<span class="mp-env-tl-n">${a(p.note)}</span>`:""}</div>`).join("")}</div>`:"",r=(e.advice||[]).length?`<div class="mp-env-adv"><h3 class="mp-env-adv-h">怎么做</h3><ol>${e.advice.map(p=>`<li>${a(p)}</li>`).join("")}</ol></div>`:"",c=e.risk?`<div class="mp-env-risk"><h3 class="mp-env-risk-h">留意</h3>${a(e.risk)}</div>`:"",m=(e.conflicts||[]).length?`<details class="mp-env-cf"><summary>流派说明（${e.conflicts.length} 条）</summary><div class="mp-env-cf-body">${e.conflicts.map(p=>`<div class="mp-env-cf-item"><b>${a(p.topic)}</b>${(p.views||[]).map(u=>`<div class="mp-env-cf-view"><span>${a(u.school)}</span>${a(u.stance)}</div>`).join("")}${p.note?`<em>${a(p.note)}</em>`:""}</div>`).join("")}</div></details>`:"";return`<div class="mp-env">
      <h2 class="mp-env-sec-h">关键几点</h2>
      <div class="mp-env-f">${i}</div>
      ${l}${r}${c}${m}
    </div>`},o.interpretHTML=function(e,n){if(!e||!(e.dimensions&&e.dimensions.length||e.sections&&e.sections.length)&&!e.error&&!e.answer)return"";const l=!!(n&&n.folded),r=(e.dimensions||[]).map((f,Z)=>`<div class="mp-it-dim${f.focused?" focus":""}">
      <div class="mp-it-dh"><span class="mp-it-dno">${Z+1}</span><span class="mp-it-dlabel">${a(f.label)}</span>${f.focused?'<span class="mp-it-focus">最贴近你的问题</span>':""}${f.confidence?`<span class="mp-it-conf c-${a(f.confidence)}" title="这一维推演的稳定程度，不是这件事发生的概率">把握 ${a(f.confidence)}</span>`:""}</div>
      ${f.plain?`<div class="mp-it-dplain">${a(f.plain)}</div>`:""}
      <div class="mp-it-dtext">${a(f.text)}</div>
      ${f.evidence&&f.evidence.length?`<details class="mp-it-ev"><summary>依据 · ${a(f.evidence.length)} 条盘面事实</summary><div class="mp-it-ev-body">${f.evidence.map(G=>`<span class="mp-it-ev-item">${a(G)}</span>`).join("")}<span class="mp-it-ev-tech">技法：${a(e.technique||e.systemLabel||"")}</span></div></details>`:""}
      ${f.knowledge&&f.knowledge.length?`<div class="mp-it-knowref"><a href="#mp-sec-know">依据与出处 ${f.knowledge.length} 条 →</a>${f.knowledge.some(G=>G.status!=="settled")?'<span class="know-flag">本维有异说或待核实</span>':""}</div>`:""}
      ${f.advice?`<div class="mp-it-adv"><b>建议</b>${a(f.advice)}</div>`:""}
    </div>`).join(""),c=e.outline&&e.outline.length?`<div class="mp-outline"><h3 class="mp-outline-h">一页读懂</h3>${e.outline.map(f=>`<div class="mp-outline-row"><b>${a(f.label)}</b><span>${a(f.text)}</span></div>`).join("")}</div>`:"",m=e.sections||[],p=m.filter(f=>f.kind!=="method"),u=m.filter(f=>f.kind==="method"),b=m.length?`<nav class="mp-toc" aria-label="报告目录">${p.map(f=>`<a href="#mp-sec-${a(f.key)}">${a(f.label)}</a>`).join("")}${u.length?'<a href="#mp-sec-method">方法与出处</a>':""}</nav>`:"",x=e.tables&&e.tables.length?`<div class="mp-tables">${e.tables.filter(f=>Array.isArray(f.rows)&&f.rows.length).map(f=>`<div class="mp-table-wrap">
          <div class="mp-table-h">${a(f.title)}</div>
          <div class="mp-table-scroll"><table class="mp-table">
            <thead><tr>${f.columns.map(Z=>`<th scope="col">${a(Z)}</th>`).join("")}</tr></thead>
            <tbody>${f.rows.map(Z=>`<tr>${Z.map((G,te)=>`<td data-label="${a(f.columns[te]||"")}">${a(G)}</td>`).join("")}</tr>`).join("")}</tbody>
          </table></div>
        </div>`).join("")}</div>`:"",y=f=>String(f||"").split(`
`).map(Z=>`<div class="mp-it-p">${a(Z).replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>")}</div>`).join(""),k=(e.dimensions||[]).reduce((f,Z)=>f.concat((Z.knowledge||[]).map(G=>({...G,dimLabel:Z.label}))),[]),L=Array.isArray(e.facts)?e.facts:[],N={};for(let f=0;f<L.length;f+=1)N[L[f].id]=f+1;const O=f=>{const Z=Array.isArray(f.refs)?f.refs.filter(te=>N[te]):[];return Z.length?`<div class="mp-it-refs"><a href="#mp-facts">${Z.map(te=>N[te]).sort((te,xe)=>te-xe).map(te=>`[${te}]`).join("")}</a> 盘面事实</div>`:""},le=L.length?`<details class="mp-it-sec mp-it-facts" id="mp-facts">
        <summary><span class="mp-it-sh">盘面事实</span><span class="mp-it-mnum">${L.length} 条 · 正文里的 [n] 指这里</span></summary>
        <div class="mp-it-sub">${L.map((f,Z)=>`<div class="fact-row"><em class="fact-no">[${Z+1}]</em>${f.group===f.label?"":`<em class="fact-g">${a(f.group)}</em>`}<b>${a(f.label)}</b><span>${a(f.value)}</span></div>`).join("")}</div>
      </details>`:"",B=f=>`<div class="mp-it-sec${f.tone?` tone-${a(f.tone)}`:""}" id="mp-sec-${a(f.key)}">
        <h3 class="mp-it-sh">${a(f.label)}${O(f)}</h3>
        <div class="mp-it-stext">${Array.isArray(f.items)&&f.items.length?jt(f.items):y(f.text)}</div>
      </div>`,R=u.length||k.length?`<details class="mp-it-sec mp-it-method" id="mp-sec-method">
        <summary><span class="mp-it-sh">方法与出处</span><span class="mp-it-mnum">${u.length?`${u.length} 段`:""}${u.length&&k.length?" · ":""}${k.length?`依据 ${k.length} 条`:""} · 怎么算的、哪里没算、口径分歧</span></summary>
        ${k.length?`<div class="mp-it-sub" id="mp-sec-know"><div class="mp-it-sh">依据与出处</div>${k.map(f=>`<div class="know-row"><span class="know-status ${a(f.status)}">${a(f.statusLabel)}</span><span class="know-body"><em class="know-dim">${a(f.dimLabel)}</em><b>${a(f.gist)}</b>${a(f.detail)}${f.source?`<i>出处：${a(f.source)}</i>`:""}${f.note?`<em>注：${a(f.note)}</em>`:""}</span></div>`).join("")}${e.knowledgeNote?`<div class="know-disc">${a(e.knowledgeNote)}</div>`:""}</div>`:""}
        ${u.map(f=>`<div class="mp-it-sub"><div class="mp-it-sh">${a(f.label)}</div><div class="mp-it-stext">${Array.isArray(f.items)&&f.items.length?jt(f.items):y(f.text)}</div></div>`).join("")}
      </details>`:"",ne=m.length||k.length||L.length?`<div class="mp-it-secs">${p.map(B).join("")}${le}${R}</div>`:"",J=[e.systemLabel,zt[e.moduleType]||e.moduleType].filter(Boolean),E=e.ask,re=E&&E.question?a(E.question):"",ae=E&&(re||E.direction&&E.direction!=="general")?`<div class="mp-it-ask">${re?`<span class="ask-q">问题：${re}</span><span class="ask-sep">｜</span>`:""}<span class="ask-d">询问方向：${a(E.directionLabel||"综合")}</span></div>`:"",Ae=e.answer?`<div class="mp-it-ans"><b>${re?"先答所问":"先看结论"}</b>${a(e.answer)}</div>`:"",je=e.plain?`<div class="mp-it-plain"><b>说人话</b>${a(e.plain)}</div>`:"",K=e.followups&&e.followups.length?`<div class="mp-it-fu"><b>还可以这样追问</b><ul>${e.followups.map(f=>`<li>${a(f)}</li>`).join("")}</ul></div>`:"",fe=e.glossary&&e.glossary.length?`<details class="mp-it-gloss"><summary>名词解释（${e.glossary.length} 条）</summary>${e.glossary.map(f=>`<div><span>${a(f.term)}</span>${a(f.plain)}</div>`).join("")}</details>`:"",se=e.limits&&e.limits.length?`<details class="mp-it-limits"><summary>本插件不回答什么（${e.limits.length} 条）</summary>${e.limits.map(f=>`<div><b>${a(f.title)}</b>${a(f.text)}</div>`).join("")}</details>`:"",q=e.system&&/^(liuyao|meihua|daliuren|qimen|tarot|xiaoliuren)$/.test(e.system)?`<div class="mp-askcopy-row"><button type="button" class="mp-askcopy" data-mp-askcopy="${a(e.system)}">复制问事提示</button><span class="mp-askcopy-hint">把这张盘和你的问题打包成一段提示，粘到任何对话里都能用</span></div>`:"",M=e.guide?`<details class="mp-guide">
      <summary><b>${a(e.guide.title)}</b><span class="mp-guide-sub">数 / 象 / 辞</span></summary>
      <div class="mp-guide-body">
        <p class="mp-guide-lead">${a(e.guide.lead)}</p>
        <ol class="mp-guide-layers">${(e.guide.layers||[]).map(f=>`<li><b>${a(f.name)}<i>${a(f.sub)}</i></b><span>${a(f.text)}</span><em>${a(f.hint)}</em></li>`).join("")}</ol>
        <div class="mp-guide-check"><b>${a(e.guide.check.title)}</b><ol>${(e.guide.check.items||[]).map(f=>`<li>${a(f)}</li>`).join("")}</ol><p>${a(e.guide.check.tail)}</p></div>
        <div class="mp-guide-parts"><b>${a(e.guide.parts.title)}</b><ul>${(e.guide.parts.rows||[]).map(f=>`<li><span>${a(f[0])}</span>${a(f[1])}</li>`).join("")}</ul><p>${a(e.guide.parts.tail)}</p></div>
        <p class="mp-guide-close">${a(e.guide.closing)}</p>
      </div></details>`:"",me=n&&n.noBody?"":o.envelopeHTML(o.envFor(e,n)),oe=e.fullRead&&window.__MP_FULL?window.__MP_FULL.html(e.fullRead):"",de=`${c}${b}<div class="mp-it-body">${r}</div>${ne}${x}${M}${K}${fe}`,ze=oe?`${oe}<details class="mp-fr-fold"><summary>分维解析、盘面事实与报告目录（原有内容，点开看）</summary>${de}</details>`:de;return`<div class="mp-it${l?" folded":""}">
      <button type="button" class="mp-it-head" aria-expanded="${l?"false":"true"}">
        <span class="mp-it-arrow" aria-hidden="true">▾</span>
        <span class="mp-it-title">解析与详解</span>${J.map(f=>`<span class="mp-it-tag">${a(f)}</span>`).join("")}
        <span class="mp-it-hint">${l?"点击展开":"点击收起"}</span>
      </button>
      <div class="mp-it-wrap">
        ${me}
        ${q}
        ${ae}
        ${Ae}
        ${je}
        ${e.lead&&!oe?`<div class="mp-it-lead">${a(e.lead)}</div>`:""}
        ${e.error?`<div class="mp-it-err">这段解读这次没生出来，盘面数据本身是好的${e.errorId?`（编号 ${a(e.errorId)}，反馈时报它）`:""}${window.__MPCompose&&window.__MPCompose.devOn&&window.__MPCompose.devOn()?`<details class="mp-it-errd"><summary>失败原因（只在开发者视图显示）</summary><code>${a(e.error)}</code></details>`:""}</div>`:""}
        ${ze}
        ${se}
        <div class="mp-it-dis">${a(e.disclaimer)}</div>
      </div>
    </div>`},o.followupHTML=function(e){if(!e)return"";const n=e.evidence&&e.evidence.length?`<div class="mp-fu-ev">依据：${e.evidence.map(i=>a(i)).join("；")}　置信度：${a(e.confidence||"弱")}</div>`:"";return`<div class="mp-fu${e.ok?"":" miss"}">
      <div class="mp-fu-h">追问 · ${a(e.question)}</div>
      <div class="mp-fu-a">${a(e.answer)}</div>
      ${n}
    </div>`},o.solarLineHTML=function(e){if(!e)return"";const n=e.solarTime||{},i=typeof n.offsetMinutes=="number"?n.offsetMinutes:typeof e.offsetMinutes=="number"?e.offsetMinutes:null;if(i==null||!i)return"";const l=String(n.trueSolarText||e.trueSolarText||"");if(/时辰未知/.test(l))return"";const r=i>0?"+":"−",c=(Math.round(Math.abs(i)*10)/10).toFixed(1),m=/(\d{1,2}:\d{2})/.exec(l),p=String(n.note||""),u=/夏令时/.test(p)?'<b class="mp-solar-dst">已扣夏令时 1 小时</b>':"",b=p?`<details class="mp-solar-why"><summary>怎么算的</summary><div>${a(p)}</div></details>`:"";return`<p class="mp-solar">真太阳时修正 <b>${r}${c} 分</b>${m?`，时柱按 <b>${a(m[1])}</b> 起`:""}${u}${b}<span>（勾掉「真太阳时」就按钟表时间排）</span></p>`},o.envHeadHTML=function(e,n){const i=o.envFor(e,n),l=i?o.envelopeHeadHTML(i):"";return l||o.factHeadHTML(e&&e.factHead)},o.envBodyHTML=function(e,n){return o.envelopeHTML(o.envFor(e,n))},o.resultWithInterpret=function(e,n,i){const l=i&&i.noHead?"":o.envHeadHTML(n,i),r=o.interpretHTML(n,i);return l+(e||"")+r},o.caliberHTML=function(e){const n=e&&Array.isArray(e.switches)?e.switches.filter(u=>u&&u.key):[];if(!n.length)return"";const i=n.filter(u=>!u.error&&u.total>0),l=i.length?`${n.length} 组开关中 ${i.length} 组影响此盘：${i.map(u=>u.short||u.title).join("、")}。`:`本盘对 ${n.length} 组开关都不敏感：换成另一档也不变。`,r=u=>{if(u.error)return`<div class="mp-cdiff-same">未能对照：${a(u.error)}</div>`;if(!u.total)return'<div class="mp-cdiff-same">无变化 · 此盘不受这一开关影响</div>';const b=Array.isArray(u.roots)?u.roots:[];return b.length?`<div class="mp-cdiff-roots">${b.map(x=>`<div class="mp-cdiff-root"><span class="mp-cdiff-k">${a(x.label)}</span><span class="mp-cdiff-from">${a(x.from)}</span><span class="mp-cdiff-arrow" aria-hidden="true">→</span><span class="mp-cdiff-to">${a(x.to)}</span></div>`).join("")}</div>`:`<div class="mp-cdiff-same">无单一根因；逐字段差异 ${Number(u.total)||0} 处</div>`},c=u=>{const b=(Array.isArray(u.views)?u.views:[]).filter(x=>x&&x.changed);return u.error||!u.total||!b.length?"":`<table class="mp-cview"><thead><tr><th scope="col">项</th><th scope="col">${a(u.currentLabel)}</th><th scope="col">${a(u.altLabel)}</th></tr></thead><tbody>`+b.map(x=>`<tr><th scope="row">${a(x.label)}</th><td>${a(x.current)}</td><td>${a(x.alt)}</td></tr>`).join("")+"</tbody></table>"},m=u=>{const b=Array.isArray(u.categories)?u.categories:[];if(u.error||!u.total||!b.length)return"";const x=b.slice(0,6);return`<div class="mp-cdiff-cats">${x.map(y=>`<span class="mp-cdiff-cat">${a(y.name)} ${Number(y.count)||0} 处</span>`).join("")}`+(b.length>x.length?`<span class="mp-cdiff-cat">另 ${b.length-x.length} 类</span>`:"")+"</div>"},p=n.map(u=>`<div class="mp-cdiff-row"><div class="mp-cdiff-h"><b>${a(u.title)}</b><span class="mp-cdiff-count${u.total>0?" on":""}">${u.error?"未能对照":u.total?`${Number(u.total)||0} 处`:"无变化"}</span></div><div class="mp-cdiff-ab"><span class="mp-cdiff-pill now">当前 · ${a(u.currentLabel)}</span><span class="mp-cdiff-arrow" aria-hidden="true">→</span><span class="mp-cdiff-pill alt">换成 · ${a(u.altLabel)}</span></div>${r(u)}${c(u)}${m(u)}</div>`).join("");return`<details class="mp-cdiff" aria-label="口径对照">
      <summary><span class="mp-cdiff-title">口径对照</span><span class="mp-cdiff-lead">${a(l)}</span><span class="mp-cdiff-more">展开逐字差异</span></summary>
      <div class="mp-cdiff-body">${p}
        <div class="mp-cdiff-note">同一组输入、只换一个开关；只列变化字段与根因，不判哪套口径更准，也不改上方盘面。</div>
      </div>
    </details>`},o.handleHTML=function(e){return typeof e!="string"||!e?"":`<section class="mp-handle" aria-label="排盘句柄">
      <span class="mp-handle-title">排盘句柄</span>
      <code class="mp-handle-code" title="${a(e)}">${a(e)}</code>
      <button type="button" class="mp-handle-copy" data-handle-copy="${a(e)}" aria-label="复制排盘句柄">复制句柄</button>
      <span class="mp-handle-hint">追问同一张盘时把它连同增量参数（年份、方向、所问之事）一并交给助手，不必重报出生信息。句柄是编码不是加密，含出生时间与出生地，别公开贴出。</span>
    </section>`},o.revisionHTML=function(e){if(!e||typeof e!="object")return"";const n=Array.isArray(e.applied)?e.applied:[],i=Array.isArray(e.ignored)?e.ignored:[];if(!n.length&&!i.length)return"";const l=n.map(r=>{const c=r.fromDisplay==null?"（未设）":r.fromDisplay;return`<li><span class="k">${a(r.label||r.key)}</span><span class="v"><span class="old">${a(c)}</span> → <span class="new">${a(r.display)}</span></span></li>`}).join("");return`<section class="mp-revise" aria-label="一句话改参">
      <div class="mp-revise-head"><span class="mp-revise-title">一句话改参</span><span class="mp-revise-text">「${a(e.text||"")}」</span></div>
      ${l?`<ul class="mp-revise-list">${l}</ul>`:'<p class="mp-revise-ignored">没有识别到可改的参数，仍按原参数排盘。</p>'}
      ${i.length?`<p class="mp-revise-ignored">未处理：${a(i.join("；"))}</p>`:""}
    </section>`},o.shadowHTML=function(e,n){if(!e||!e.id)return"";const i=[];e.version&&i.push(`版本 <b>${a(e.version)}</b>`),e.baseId&&i.push(`基础指纹 <b>${a(e.baseId)}</b>`),i.push("同参数同 ID");const l=[];e.reproducible===!1&&l.push(`不可复算：${a(e.reason||"参数不足")}`);const r=e.reproducible===!0&&e.asOfPinned===!1&&(e.system==="bazi"||e.system==="ziwei")?'<div class="mp-shadow-hint">未固定 asOf：流年 / 流月随「此刻」变化；要逐字比对请在输入里固定 asOf。</div>':"",c=n&&n.sameId!==!1&&(n.versionChanged||Number(n.total)>0);let m="";if(c){const p=Number(n.total)||0,u=a(n.fromVersion||"—"),b=a(n.toVersion||e.version||"—"),x=Array.isArray(n.roots)?n.roots:[],y=x.slice(0,8),k=y.length?`<div class="mp-cdiff-roots">${y.map(O=>`<div class="mp-cdiff-root"><span class="mp-cdiff-k">${a(O.label)}</span><span class="mp-cdiff-from">${a(O.from)}</span><span class="mp-cdiff-arrow" aria-hidden="true">→</span><span class="mp-cdiff-to">${a(O.to)}</span></div>`).join("")}`+(x.length>y.length?`<div class="same">另 ${x.length-y.length} 处根因</div>`:"")+"</div>":`<div class="same">${p?"无单一根因；逐字段变化 "+p+" 处":"字段 0 处变化：同一张盘跨版本逐字一致"}</div>`,L=Array.isArray(n.categories)?n.categories:[],N=L.length?`<div class="mp-cdiff-cats">${L.slice(0,6).map(O=>`<span class="mp-cdiff-cat">${a(O.name)} ${Number(O.count)||0} 处</span>`).join("")}`+(L.length>6?`<span class="mp-cdiff-cat">另 ${L.length-6} 类</span>`:"")+"</div>":"";m=`<details class="mp-shadow-diff"${p>0?" open":""}>
        <summary><b>与上次同盘比对</b><span class="tag">${u} → ${b} · ${p?`${p} 处变化`:"0 处变化"}</span></summary>
        ${k}${N}
        <div class="note">同一 baseId（同一组归一化参数）的两次结果；只比盘面字段，不含摘要、解析与古籍等文本层。</div>
      </details>`}return`<section class="mp-shadow" aria-label="影子盘">
      <div class="mp-shadow-head"><span class="mp-shadow-title">影子盘</span><code class="mp-shadow-id">${a(e.id)}</code>
        <button type="button" class="mp-shadow-copy" data-shadow-copy="${a(e.id)}" aria-label="复制影子盘 ID">复制 ID</button></div>
      <div class="mp-shadow-meta">${i.join('<span aria-hidden="true">·</span>')}</div>
      ${l.map(p=>`<div class="mp-shadow-warn">⚠ ${p}</div>`).join("")}
      ${r}
      ${m}
    </section>`},o.shadowTrack=function(e){const n=window.Engine||window.__PP&&window.__PP.Engine;if(!n||!n.shadowSnapshot||!n.shadowDiff)return null;let i=null;try{i=n.shadowSnapshot(e)}catch{return null}if(!i||!i.shadow||!i.shadow.baseId)return null;const l="mp-shadow-v1";let r={};try{const p=window.localStorage?window.localStorage.getItem(l):null,u=p?JSON.parse(p):{};u&&typeof u=="object"&&!Array.isArray(u)&&(r=u)}catch{r={}}const c=r[i.shadow.baseId];let m=null;if(c)try{m=n.shadowDiff(c,i)}catch{m=null}i.at=Date.now(),r[i.shadow.baseId]=i;try{const p=Object.keys(r);if(p.length>24){p.sort((u,b)=>(Number(r[u]&&r[u].at)||0)-(Number(r[b]&&r[b].at)||0));for(const u of p.slice(0,p.length-24))delete r[u]}window.localStorage&&window.localStorage.setItem(l,JSON.stringify(r))}catch{}return m};const st="dsh-metaphysics/profiles-v1",ga=24,ot=16,za=40,Xt=60,fa=["bazi","ziwei","liuyao","tarot","meihua","daliuren","hepan","qimen","almanac","zeri","chenggu","xiaoliuren","star","numerology","mbti","trend","fengshui","name","convert"];o.PROF_KEY=st,o.PROF_MAX=ga,o.PROF_KINDS=fa;const Vt={bazi:"八字",ziwei:"紫微",liuyao:"六爻",tarot:"塔罗",meihua:"梅花",daliuren:"六壬",hepan:"合盘",qimen:"奇门",almanac:"黄历",zeri:"择日",chenggu:"称骨",xiaoliuren:"小六壬",star:"星座",numerology:"生命数字",mbti:"人格",trend:"人生K线",fengshui:"风水",name:"起名",convert:"农历"};o.profKindLabel=e=>Vt[e]||String(e||"");const ke=e=>typeof e=="string";function ja(e){if(!e||typeof e!="object"||Array.isArray(e)||!ke(e.id)||!e.id||e.id.length>40||!ke(e.kind)||fa.indexOf(e.kind)<0)return null;const n=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(e.date||""));if(!n)return null;const i=Number(n[1]),l=Number(n[2]),r=Number(n[3]);if(l<1||l>12||r<1||r>new Date(i,l,0).getDate())return null;const c=ke(e.time)&&/^([01]?\d|2[0-3]):[0-5]\d$/.test(e.time)?e.time:"";return{id:e.id,kind:e.kind,label:ke(e.label)?e.label.slice(0,ot):"",date:e.date,time:e.hourUnknown===!0?"":c,hourUnknown:e.hourUnknown===!0,trueSolar:e.trueSolar!==!1,lateZi:e.lateZi!==!1,gender:e.gender==="male"||e.gender==="female"?e.gender:"",address:ke(e.address)?e.address.slice(0,za):"",note:ke(e.note)?e.note.slice(0,Xt):"",pinned:e.pinned===!0,createdAt:Number(e.createdAt)||0,lastUsedAt:Number(e.lastUsedAt)||0,uses:Number(e.uses)||0}}function Da(){try{const e=window.localStorage?window.localStorage.getItem(st):null,n=e?JSON.parse(e):[];return Array.isArray(n)?n:[]}catch{return[]}}function qa(e){return e.slice().sort((n,i)=>(i.pinned?1:0)-(n.pinned?1:0)||(i.lastUsedAt||i.createdAt||0)-(n.lastUsedAt||n.createdAt||0)||(i.createdAt||0)-(n.createdAt||0))}o.profilesLoad=function(){const e=[],n=Object.create(null);for(const i of Da()){const l=ja(i);l&&!n[l.id]&&(n[l.id]=1,e.push(l))}return qa(e)},o.profilesSave=function(e){const n=qa(Array.isArray(e)?e.slice(0,ga):[]);try{return window.localStorage?(window.localStorage.setItem(st,JSON.stringify(n)),!0):!1}catch{return!1}};let rt=0;o.profilesNewId=function(){const e=Object.create(null);for(const i of o.profilesLoad())e[i.id]=1;let n;do n=`p${Date.now().toString(36)}${(rt++).toString(36)}`;while(e[n]);return n},o.profilesPut=function(e){const n=ja(Object.assign({id:o.profilesNewId(),createdAt:Date.now(),lastUsedAt:Date.now()},e));if(!n)return{ok:!1,list:o.profilesLoad()};const i=o.profilesLoad(),l=i.findIndex(r=>r.id===n.id);if(l>=0){const r=i[l];n.createdAt=r.createdAt||n.createdAt,n.lastUsedAt=r.lastUsedAt,n.uses=r.uses,n.pinned=r.pinned,i.splice(l,1,n)}else i.push(n);if(i.length>ga){const r=i.slice().sort((p,u)=>(p.lastUsedAt||p.createdAt)-(u.lastUsedAt||u.createdAt)),c=r.find(p=>p.id!==n.id)||r[0],m=i.indexOf(c);m>=0&&i.splice(m,1)}return o.profilesSave(i)?{ok:!0,list:qa(i),item:n}:{ok:!1,list:o.profilesLoad()}},o.profilesRemove=function(e){const n=o.profilesLoad().filter(i=>i.id!==e);return o.profilesSave(n)?n:o.profilesLoad()},o.profilesPin=function(e){const n=o.profilesLoad().map(i=>i.id===e?Object.assign({},i,{pinned:!i.pinned}):i);return o.profilesSave(n)?qa(n):o.profilesLoad()},o.profilesTouch=function(e){let n=!1;const i=o.profilesLoad().map(l=>l.id!==e?l:(n=!0,Object.assign({},l,{lastUsedAt:Date.now(),uses:(l.uses||0)+1})));return n?o.profilesSave(i)?qa(i):o.profilesLoad():i};const Wt=864e5;function Ze(e){const n=Number(e)||0;if(!n)return"未排过";const i=Math.floor((Date.now()-n)/Wt);if(i<=0)return"今天排过";if(i===1)return"昨天排过";if(i<30)return`${i} 天前排过`;const l=new Date(n);return`${l.getFullYear()}-${String(l.getMonth()+1).padStart(2,"0")}-${String(l.getDate()).padStart(2,"0")} 排过`}o.profilesAgo=Ze;const Fa="dsh-metaphysics/cases-v1",Sa=480,pt=["pending","hit","miss","void"],Ia={pending:"待验",hit:"应验",miss:"未应",void:"作废"},Jt=120;o.CASE_KEY=Fa,o.CASE_MAX=Sa,o.CASE_STATUS=pt,o.caseStatusLabel=e=>Ia[e]||Ia.pending;function ea(e){if(!e||typeof e!="object"||Array.isArray(e)||!ke(e.id)||!e.id||e.id.length>64)return null;const n=e.entry;if(!n||typeof n!="object"||Array.isArray(n)||!ke(n.kind)||fa.indexOf(n.kind)<0||!ke(n.date)&&!ke(n.time)&&!ke(n.question))return null;const i=Number(e.at||n.at)||0;return i?{id:e.id,at:i,status:pt.indexOf(e.status)>=0?e.status:"pending",note:ke(e.note)?e.note.slice(0,Jt):"",question:ke(n.question)?n.question.slice(0,80):"",entry:n}:null}function Ma(){try{const e=window.localStorage?window.localStorage.getItem(Fa):null,n=e?JSON.parse(e):[];return Array.isArray(n)?n:[]}catch{return[]}}function ra(e){if(!window.localStorage)return!1;try{return window.localStorage.setItem(Fa,JSON.stringify(e.slice(0,Sa))),!0}catch{return!1}}o.casesSave=ra,o.casesLoad=function(){return Ma().map(ea).filter(Boolean).sort((e,n)=>n.at-e.at||(e.id<n.id?1:-1))},o.casesNewId=function(){const e={};Ma().forEach(i=>{i&&i.id&&(e[i.id]=1)});let n="";for(let i=0;i<8&&(n="c"+Date.now().toString(36)+Math.floor(Math.random()*1296).toString(36),!!e[n]);i+=1);return n},o.casesAdd=function(e,n){const i=n||{};if(!e||typeof e!="object"||Array.isArray(e))return{ok:!1,list:o.casesLoad()};const l=o.casesLoad(),r=Number(e.at)||Date.now();if(l.some(u=>u.at>r-6e4&&u.entry.kind===e.kind&&u.entry.date===e.date&&u.entry.time===e.time&&(u.entry.question||"")===(e.question||"")&&(u.entry.lines||"")===(e.lines||"")))return{ok:!0,dup:!0,list:o.casesLoad()};const m=ea({id:o.casesNewId(),at:r,status:i.status||"pending",note:i.note||"",entry:e});if(!m)return{ok:!1,list:o.casesLoad()};const p=[m].concat(l.filter(u=>u.id!==m.id)).slice(0,Sa);return ra(p)?{ok:!0,item:m,list:p}:{ok:!1,list:o.casesLoad()}},o.casesSetStatus=function(e,n){if(pt.indexOf(n)<0)return o.casesLoad();const i=Ma().map(ea).filter(Boolean).map(l=>l.id===e?Object.assign({},l,{status:n}):l);return ra(i)?i:o.casesLoad()},o.casesRemove=function(e){const n=Ma().map(ea).filter(Boolean).filter(i=>i.id!==e);return ra(n)?n:o.casesLoad()},o.casesExport=function(e){return(Array.isArray(e)?e:o.casesLoad()).map(i=>JSON.stringify({id:i.id,at:i.at,atISO:new Date(i.at).toISOString(),kind:i.entry.kind,label:ke(i.entry.label)?i.entry.label:"",question:i.question,status:i.status,note:i.note,params:i.entry})).join(`
`)};const Qt=/^(\d{4})-(\d{2})-(\d{2})$/,vn=/^(\d{1,2}):(\d{2})(:\d{2})?$/;function en(e){const n=ke(e)&&Qt.exec(e.trim());return n?n[2]+"-"+n[3]:""}function Ba(e){const n=ke(e)&&vn.exec(e.trim());return n?n[1]+":00":""}o.casesExportMasked=function(e){return(Array.isArray(e)?e:o.casesLoad()).map(i=>{const l=i.entry||{},r={};return Object.keys(l).forEach(c=>{if(c!=="address"){if(c==="date"){const m=en(l[c]);m&&(r.date=m);return}if(c==="time"){const m=Ba(l[c]);m&&(r.time=m);return}c!=="question"&&(r[c]=l[c])}}),JSON.stringify({id:i.id,kind:l.kind||"",label:ke(l.label)?l.label:"",status:i.status,note:"",params:r})}).join(`
`)},o.casesMigrate=function(e){const n=Array.isArray(e)?e:[];if(!n.length)return{added:0,list:o.casesLoad()};const i=Ma().map(ea).filter(Boolean),l={};i.forEach(c=>{l[c.id]=1});let r=0;for(let c=0;c<n.length;c+=1){const m=n[c];if(!m||typeof m!="object"||!ke(m.kind))continue;const p=Number(m.at)||0,u=`h-${p||"0"}-${c}-${m.kind}`;if(l[u])continue;const b=ea({id:u,at:p||Date.now(),status:"pending",entry:m});b&&(l[u]=1,i.push(b),r+=1)}return r&&ra(i.sort((c,m)=>m.at-c.at)),{added:r,list:o.casesLoad()}};const yn={male:"♂",female:"♀"};o.profilesHTML=function(e,n){const i=n||{},l=(Array.isArray(e)?e:[]).map(c=>{const m=ja(c);if(!m)return"";const p=[m.date,m.hourUnknown?"时辰未知":m.time,m.address].filter(Boolean).join(" "),u=i.editingId&&m.id===i.editingId,b=i.armedDel&&m.id===i.armedDel;return`<div class="mp-prof-card${m.pinned?" pinned":""}${u?" editing":""}" data-id="${a(m.id)}">
        <button type="button" class="mp-prof-use" data-mp-prof="use" data-id="${a(m.id)}"
          title="${a(`用「${m.label||m.kind}」的出生信息直接排盘`)}">
          <span class="mp-prof-nm">${a(m.label||"未命名")}${m.gender?`<i class="sx">${yn[m.gender]||""}</i>`:""}</span>
          <span class="mp-prof-sys">${a(o.profKindLabel?o.profKindLabel(m.kind):m.kind)}</span>
          <span class="mp-prof-bd">${a(p)}</span>
          <span class="mp-prof-at">${a(Ze(m.lastUsedAt||m.createdAt))}${m.uses?` · ${m.uses} 次`:""}${m.pinned?" · 置顶":""}</span>
        </button>
        <span class="mp-prof-ops">
          <button type="button" data-mp-prof="pin" data-id="${a(m.id)}" class="${m.pinned?"on":""}"
            aria-pressed="${m.pinned?"true":"false"}" title="置顶这张档案">${m.pinned?"已置顶":"置顶"}</button>
          <button type="button" data-mp-prof="edit" data-id="${a(m.id)}" title="把这张档案读回输入框，改完再存">改名</button>
          <button type="button" data-mp-prof="del" data-id="${a(m.id)}" class="${b?"on":""}"
            title="${b?"再点一次就从本机删除这张档案":"从本机删除这张档案（点两次确认）"}">${b?"确认删除":"删除"}</button>
        </span>
      </div>`}).join(""),r=l?`<div class="mp-prof-list">${l}</div>`:'<p class="mp-prof-empty">还没有存过命盘。填好出生信息，给这张盘起个称呼，点「存为我的命盘」——下次进来一点就出盘，不必重报。</p>';return`<section class="mp-prof" aria-label="我的命盘">
      <div class="mp-prof-h"><b>我的命盘</b><span class="mp-prof-sub">只存本机 · 不上传${e&&e.length?` · ${e.length}/${ga}`:""}</span></div>
      ${r}
      ${i.bar||""}
    </section>`},o.profilesBarHTML=function(e){const n=e||{};return`<div class="mp-prof-bar">
        <input class="mp-prof-name" type="text" maxlength="${ot}" placeholder="称呼，如「我」「妈妈」" aria-label="档案称呼" value="${a(n.name||"")}">
        <button type="button" data-mp-prof="put"${n.canAdd===!1?" disabled":""}>${a(n.editingId?"更新这张档案":"存为我的命盘")}</button>
        ${n.editingId?'<button type="button" class="ghost" data-mp-prof="cancel">取消改名</button>':""}
        <span class="mp-prof-tip">${a(n.tip||(n.editingId?"改完出生信息或称呼，点「更新这张档案」覆盖原档。":"存的是出生时间与出生地这些输入，不是结果。"))}</span>
      </div>`},o.profEvent=function(e){let n=e&&e.closest?e.closest("[data-mp-prof]"):null;if(!n)return null;const i=n.getAttribute("data-mp-prof");return n.tagName==="BUTTON"&&n.disabled?null:{action:i,id:n.getAttribute("data-id")||"",name:n}};const lt=["bazi","trend"],an=["bazi","ziwei","liuyao","meihua","daliuren","qimen","hepan","chenggu","trend","fengshui","name","xiaoliuren"];o.profUsable=function(e){return!e||typeof e!="object"?!1:e.hourUnknown===!0||e.time?!0:an.indexOf(String(e.kind||""))<0},o.profFromForm=function(e,n,i){const l=e||{},r=l.hourUnknown===!0&&lt.indexOf(String(l.kind||""))>=0;return!r&&!/^([01]?\d|2[0-3]):[0-5]\d$/.test(String(l.time||"").trim())?null:ja(Object.assign({id:i||o.profilesNewId(),kind:String(l.kind||""),label:String(n||"").trim().slice(0,ot)||(o.profKindLabel?o.profKindLabel(l.kind):String(l.kind||"")),date:String(l.date||""),time:String(l.time||""),hourUnknown:r,gender:String(l.gender||""),address:String(l.address||""),trueSolar:l.trueSolar!==!1,lateZi:l.lateZi!==!1,pinned:!1,createdAt:Date.now(),lastUsedAt:0,uses:0}))},o.traceHTML=function(e,n,i){if(!Array.isArray(e)||!e.length)return"";const l={liuyao:"六爻",bazi:"八字",ziwei:"紫微",qimen:"奇门",daliuren:"大六壬"}[n]||"命盘",r=e.map(u=>u&&u.field).filter(Boolean).join(" → "),c=typeof i=="string"?i:"",m=(u,b)=>{const x=String(u??"");return x.length>b?`${x.slice(0,b)}…`:x},p=e.map((u,b)=>{const x=Array.isArray(u.inputs)?u.inputs:[];return`<details class="mp-trace-step"${b===0?" open":""}>
        <summary><span class="mp-trace-no">${b+1}</span><span class="mp-trace-field">${a(u.field)}</span><span class="mp-trace-res">${a(m(u.result,44))}</span></summary>
        <div class="mp-trace-detail">
          <div class="mp-trace-rule"><b>规则</b>${a(u.rule)}</div>
          ${x.length?`<dl class="mp-trace-inputs">${x.map(y=>`<dt>${a(y.label)}</dt><dd>${a(y.value)}</dd>`).join("")}</dl>`:""}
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
            <div><b id="mp-trace-title">推导链 · ${a(l)}</b><span>${e.length} 层 · 每层给出规则、输入、结果与出处；只读，不重算</span></div>
            ${c?'<button type="button" class="mp-trace-copy" data-trace-copy aria-label="复制整条推导链的 Markdown">复制 Markdown</button>':""}
            <button type="button" class="mp-trace-close" data-trace-close aria-label="关闭推导链">✕</button>
          </div>
          <div class="mp-trace-body">${p}</div>
          ${c?`<textarea class="mp-trace-md" data-trace-md readonly hidden>${a(c)}</textarea>`:""}
        </aside>
      </div>`},o.almanacHTML=function(e){if(!e||!e.meta)return o.quickHTML(e);const n=e.ganzhi||{},i=e.dayGod||null,l=(L,N)=>(L||[]).map(O=>`<span class="mp-al-chip${N?` ${N}`:""}">${a(O)}</span>`).join(""),r=(L,N)=>N?`<div class="mp-al-cell"><em>${a(L)}</em><b>${a(N)}</b></div>`:"",c=e.xiu?`${e.xiu.name}宿（${e.xiu.luck}·${e.xiu.zheng}·${e.xiu.animal}）`:"",m=e.nayin&&e.nayin.day?e.nayin.day.name:"",p=e.chong?`${e.chong.text}${e.chong.sha?` ${e.chong.sha}`:""}`:"",u=(e.hours||[]).map(L=>`<span class="mp-al-hour ${L.luck==="吉"?"good":"bad"}"><i>${a(L.zhi)}</i><em>${a((L.ganZhi||"").slice(0,1))}</em><b>${a(L.shen||"")}</b><u>${a(L.luck||"")}</u></span>`).join(""),b=e.positions||{},x=(L,N)=>N?`<span class="mp-al-chip">${a(L)}·${a(typeof N=="string"?N:N.dir||"")}</span>`:"",y=e.lucky||{},k=i?`<span class="mp-al-badge ${i.luck==="吉"?"good":"bad"}">${a(i.name)}·${a(i.type)}·${a(i.luck)}</span>`:"";return`<section class="mp-al" aria-label="黄历">
      <div class="mp-al-h"><b>${a(e.meta.date||"")}</b><i>${a(e.meta.weekday||"")}　${a((e.lunar||{}).text||"")}</i></div>
      <div class="mp-al-gz">${a(n.year||"")}年　${a(n.month||"")}月　${a(n.day||"")}日　属${a(n.shengXiao||"")}　建除 ${a(e.zhiXing||"")}日　${k}</div>
      <div class="mp-al-yiji">
        <div class="mp-al-col"><em>宜</em><div class="mp-al-chips">${l(e.yi)}</div></div>
        <div class="mp-al-col"><em>忌</em><div class="mp-al-chips">${l(e.ji)}</div></div>
      </div>
      <div class="mp-al-grid">${r("二十八宿",c)}${r("日柱纳音",m)}${r("胎神",e.taiShen)}${r("冲煞",p)}</div>
      <div class="mp-al-row"><em>吉神方位</em><div class="mp-al-chips">${x("喜神",b.xiShen)}${x("财神",b.caiShen)}${x("福神",b.fuShen)}${x("阳贵",b.yangGui)}${x("阴贵",b.yinGui)}</div></div>
      <div class="mp-al-row"><em>时刻吉凶</em><div class="mp-al-hours">${u}</div></div>
      <div class="mp-al-row"><em>吉配生肖</em><div class="mp-al-chips">${y.liuhe?`<span class="mp-al-chip">六合·${a(y.liuhe)}</span>`:""}${l(y.sanhe||[])}</div></div>
      ${e.dailyHexagram?`<div class="mp-al-hex">每日一卦：<b>${a(e.dailyHexagram.name)}</b>　${a(e.dailyHexagram.meaning||"")}</div>`:""}
      <div class="mp-al-note">${a(e.meta&&e.meta.scope||"")}</div>
    </section>`};const wn=" liuyao tarot meihua daliuren qimen xiaoliuren ",tn=" almanac zeri convert star numerology wuyunliuqi ",Ga={cast:"先看卦名或牌名——事情此刻的样子；再看动爻、正逆位，变化在那里。",person:"先找「你」那一格（日主、命宫或主质）；再看被强调的字或星。",day:"先看今天值什么，再看宜忌那几栏。"};o.plainHTML=function(e){if(!e||e.system==="taiyi"||e.system==="qian"||e.system==="guanyin")return"";const n=e.brief&&e.brief.lead||"";if(!n)return"";const i=" "+String(e.system||"")+" ",l=wn.indexOf(i)>=0?Ga.cast:tn.indexOf(i)>=0?Ga.day:Ga.person;return'<div class="mp-pl"><p class="mp-pl-lead">'+a(n)+'</p><p class="mp-pl-how">'+a(l)+"</p></div>"},o.taiyiHTML=function(e){if(!e||!e.taiyi||!e.meta)return"";const n=e.taiyi,i=e.wenchang||{},l=e.shiji||{},r=e.jishen||{},c=e.suan||{},m=e.jiang||{},p=e.geju||{},b=[[9,"巽"],[2,"离"],[7,"坤"],[4,"震"],[5,"中"],[6,"兑"],[3,"艮"],[8,"坎"],[1,"乾"]].map(Z=>{const G=Z[0],te=Z[1],xe=n.palace===G,ye=i.num===G,F=l.palace===G,we=(xe?'<i class="mp-ty-mark">太乙</i>':"")+(F?'<i class="mp-ty-mark s">始击</i>':"")+(ye?'<i class="mp-ty-mark w">文昌</i>':"");return`<div class="mp-ty-cell${xe?" on":""}${te==="中"?" mid":""}"><b>${a(te)}</b><em>${G}</em>${we}</div>`}).join(""),x=e.scope&&e.scope.notCovered||[],y=e.month||{},k=e.day||{},L=e.hour||{},N=y.taiyi&&y.taiyi.palaceName||"",O=String(y.taiyi&&y.taiyi.unitInPalace||""),le=y.mu?y.mu.pos+"（"+y.mu.god+"）":"",B=y.jishen&&y.jishen.branch||"",R=k.taiyi&&k.taiyi.palaceName||"",ne=String(k.taiyi&&k.taiyi.unitInPalace||""),J=k.mu?k.mu.pos+"（"+k.mu.god+"）":"",E=k.jishen&&k.jishen.branch||"",re=L.taiyi&&L.taiyi.palaceName||"",ae=String(L.taiyi&&L.taiyi.unitInPalace||""),Ae=L.jishen&&L.jishen.branch||"",je=e.jixiong||{},K=e.verdict||{},fe=K.grade||je.grade||"xiong",se=K.label||je.label||"凶",$=e.shenjiang||{},q=$.rows?`${$.stem}日、${$.day?"昼贵":"夜贵"}起${$.startBranch}${$.dir>0?"顺":"逆"}行；吉神下：${($.goods||[]).join("、")||"无"}；凶神下：${($.bads||[]).join("、")||"无"}`:"未排",M=je.grade||"xiong",me=je.label||"凶",oe=e.gate&&e.gate.gate||"",de={掩:"客方的目和太乙挤在同一格",击:"始击挨在太乙左右",格:"太乙和始击隔一格正面对上",对:"文昌从对面顶过来",提:"客大将和文昌挤在一格",迫:"有将贴得太近，就在太乙前后一格",囚:"有将被关在太乙那一格里",关:"主客两边的人撞在一处"},ze=(p.list||[]).map(Z=>{const G=String(Z).charAt(0);return de[G]?G+"——"+de[G]:String(Z)}),f=M==="xiong"?`太乙站在${n.palaceName}宫（${n.dir}），值${oe}门，判凶：主客两边有几样撞到了一起。`:M==="daji"?`太乙站在${n.palaceName}宫（${n.dir}），值${oe}门，判大吉：位置和数都顺，门也在吉道上。`:M==="buhe"?`太乙站在${n.palaceName}宫（${n.dir}），值${oe}门，判不和：位置不冲突，但数上不合。`:`太乙站在${n.palaceName}宫（${n.dir}），值${oe}门，判吉：位置不冲突。`;return`<section class="mp-ty" aria-label="太乙神数">
      <div class="mp-ty-h">
        <span class="mp-ty-y">${a(String(e.meta.year))} 年</span>
        <span class="mp-ty-j">${a(e.meta.dunText||"")}${a(String(e.meta.ju))}局</span>
        <span class="mp-ty-m">太乙临 ${a(n.palaceName||"")} 宫</span>
        <span class="mp-ty-m">${a(oe)}</span>
      </div>
      <div class="mp-ty-g">${b}</div>
      <div class="mp-ty-plain">
        <p class="mp-ty-lead">${a(f)}</p>
        <p>先看太乙落在哪一格——那是「主」这一年的位置，整张盘围着它转。</p>
        <p>${a(oe)}门一值三十年，管的是这三十年的大环境，不是今年单一年的事。</p>
        <p>判${a(me)}，是因为${a(ze.length?ze.join("；"):"八种位置关系一个都没犯")}。</p>
        <p class="mp-ty-close">这一层只摆位置和数，不回答事情成不成；想看每一步怎么来的，展开下面的细目。</p>
      </div>
      <details class="mp-ty-det">
        <summary>细目（想核对推导再展开）</summary>
        <div class="mp-ty-sec"><em>太乙</em>第 ${a(String(n.palace||""))} 宫（${a(n.dir||"")}），三年里的第 ${a(String(n.yearInPalace||""))} 年，${a(n.li||"")}</div>
        <div class="mp-ty-sec"><em>八门</em>${a(oe)}　八门三十年一转，1954 年从休门起</div>
        <div class="mp-ty-sec"><em>文昌</em>${a(i.pos||"")}（${a(i.god||"")}，${a(i.palaceName||"")}宫）　十八年一周</div>
        <div class="mp-ty-sec"><em>定目</em>${a(e.dingmu&&e.dingmu.pos||"")}（${a(e.dingmu&&e.dingmu.god||"")}）　<em>三基</em>君${a(e.sanji&&e.sanji.jun||"")} 臣${a(e.sanji&&e.sanji.chen||"")} 民${a(e.sanji&&e.sanji.min||"")}</div>
        <div class="mp-ty-sec"><em>五福</em>${a(e.wufu&&e.wufu.palaceName||"")}宫　<em>大游</em>${a(e.dayou&&e.dayou.palaceName||"")}宫　<em>十精</em>天乙${a(e.shijing&&e.shijing.tianyi||"")} 地乙${a(e.shijing&&e.shijing.diyi||"")} 直符${a(e.shijing&&e.shijing.zhifu||"")}</div>
        <div class="mp-ty-sec"><em>数和</em>主算 ${a(e.heshu&&e.heshu.zhu&&e.heshu.zhu.text||"")}　客算 ${a(e.heshu&&e.heshu.ke&&e.heshu.ke.text||"")}</div>
        <div class="mp-ty-sec"><em>月计</em>太乙在 ${a(N)} 宫（第 ${a(O)} 月）　天目 ${a(le)}　计神 ${a(B)}</div>
        <div class="mp-ty-sec"><em>日计</em>太乙在 ${a(R)} 宫（第 ${a(ne)} 日）　天目 ${a(J)}　计神 ${a(E)}</div>
        <div class="mp-ty-sec"><em>时计</em>太乙在 ${a(re)} 宫（第 ${a(ae)} 时）　计神 ${a(Ae)}</div>
        <div class="mp-ty-sec"><em>吉凶</em><b class="mp-ty-jx ${a(fe)}">${a(se)}</b> ${a(e.jixiong&&e.jixiong.text||"")}</div>
        <div class="mp-ty-sec"><em>神将</em>${a(q)}</div>
        <div class="mp-ty-sec"><em>计神</em>${a(r.branch||"")}（${a(r.god||"")}）　<em>始击</em>${a(l.pos||"")}（${a(l.god||"")}，${a(l.palaceName||"")}宫）</div>
        <div class="mp-ty-sec"><em>主算</em>${a(String(c.zhu||""))}　主大将${a(m.zhuDaName||"")}宫　主参将${a(m.zhuCanName||"")}宫</div>
        <div class="mp-ty-sec"><em>客算</em>${a(String(c.ke||""))}　客大将${a(m.keDaName||"")}宫　客参将${a(m.keCanName||"")}宫</div>
        <div class="mp-ty-sec"><em>格局</em>${p.list&&p.list.length?a(p.list.join("；")):"四将不相犯，没有掩、迫、囚、格、关"}</div>
        <div class="mp-ty-sec"><em>积年</em>${a(String(e.meta.jinian||""))}　残年 ${a(String(e.meta.rest360||""))}　${a(e.year?e.year.jiName:"")}${a(e.year?String(e.year.jiYear):"")}年　${a(e.year?e.year.yuanName:"")}第 ${a(e.year?String(e.year.yuanYear):"")} 年</div>
        <div class="mp-ty-note">算到太乙、八门、文昌、计神、始击、主客算与四将、五种格局；${a(x.join("、"))}未收录，盘上不显示。将落中五时只标数不加宫名。</div>
      </details>
    </section>`},o.wuyunliuqiHTML=function(e){if(!e||!e.zhongyun||!e.year)return"";const n=e.zhongyun,i=e.current||{},l=[];e.special&&e.special.taiYi&&l.push("太乙天符"),e.special&&e.special.tianFu&&!e.special.taiYi&&l.push("天符"),e.special&&e.special.suiHui&&!e.special.taiYi&&l.push("岁会"),e.special&&e.special.tongTianFu&&l.push("同天符"),e.special&&e.special.tongSuiHui&&l.push("同岁会");const r=(m,p)=>(m||[]).map(u=>{const b=p?u.qi:u.name,x=p?!!(i.keQi&&i.keQi.qi===u.qi):!!(i.keYun&&i.keYun.name===u.name),y=p?u.sitian?"司天":u.zaiquan?"在泉":"":u.taiShao||"";return`<div class="mp-wl-step${x?" on":""}"><span class="mp-wl-no">${u.no}</span><span>${a(b||"")}</span><span class="mp-wl-tg">${a(y)}</span><span class="mp-wl-tm">${a(u.startTime||"")}—${a(u.endTime||"")}</span></div>`}).join(""),c=l.map(m=>`<span class="mp-wl-tag on">${a(m)}</span>`).join("");return`<section class="mp-wl" aria-label="五运六气">
      <div class="mp-wl-h">
        <span class="mp-wl-y">${a(e.year.ganzhi)}</span>
        <span class="mp-wl-z">${a(n.name)}</span>
        <span class="mp-wl-m">${a(e.year.startTime||"")} — ${a(e.year.endTime||"")}</span>
      </div>
      ${c?`<div class="mp-wl-sec"><em>格局</em>${c}</div>`:""}
      <div class="mp-wl-sec"><em>司天在泉</em>${a(e.sitian.qi)}司天　${a(e.zaiquan.qi)}在泉</div>
      <div class="mp-wl-sec"><em>此刻</em>${a(i.text||"")}</div>
      <div class="mp-wl-sec"><em>客运五步</em></div>
      <div class="mp-wl-steps">${r(e.keYun,!1)}</div>
      <div class="mp-wl-sec"><em>客气六步</em></div>
      <div class="mp-wl-steps">${r(e.keQi,!0)}</div>
      <div class="mp-wl-note">${a(e.scope?e.scope.note:"")}</div>
    </section>`},o.constitutionHTML=function(e){if(!e)return"";if(e.paper&&Array.isArray(e.questions)){const r=e.questions.map(c=>`<li><span class="mp-cs-no">${c.no}</span><span class="mp-cs-t">${a(c.text)}</span><em>${a(c.name)}</em></li>`).join("");return`<section class="mp-cs-paper" aria-label="中医体质问卷">
        <div class="mp-cs-h"><span><b>中医体质问卷</b><i>${e.scaleCount} 种体质 × ${e.itemsPerScale} 题 · 1 没有 / 5 总是</i></span>
        <span class="mp-cs-count">填完分数再看结果</span></div>
        <ol>${r}</ol>
        <div class="mp-cs-note">${a(e.note||"")}</div>
      </section>`}const n=e.primary||{},i=(e.scales||[]).map(r=>{const c=Math.max(0,Math.min(100,r.converted||0)),m=r.level&&r.level!=="否";return`<div class="mp-cs-row${n.key===r.key?" main":""}">
        <span class="mp-cs-n">${a(r.name)}</span>
        <span class="mp-cs-track"><i class="${m?"on":""}" style="width:${c}%"></i><b class="mp-cs-tick" style="left:40%"></b></span>
        <span class="mp-cs-v">${c}</span>
        <span class="mp-cs-l">${a(r.level||"")}</span>
      </div>`}).join(""),l=(e.care||[]).map(r=>`<li>${a(r)}</li>`).join("");return`<section class="mp-cs" aria-label="中医体质结果">
      <div class="mp-cs-h">
        <span class="mp-cs-main">${a(n.name||"—")}</span>
        <span class="mp-cs-meta"><b>${a(n.oneLine||"")}</b><i>${e.secondary?`兼夹 ${a(e.secondary.name)}（${Math.round(e.secondary.converted)}）`:"无兼夹"}${e.flat?" · 区分度不足":""}</i></span>
        <span class="mp-cs-count">已答 ${e.meta?e.meta.answered:0}/${e.meta?e.meta.total:0} 题</span>
      </div>
      <div class="mp-cs-bars">${i}</div>
      <div class="mp-cs-sec"><em>这体质</em>${a(n.trait||"")}</div>
      <div class="mp-cs-sec"><em>倾向</em>${a(n.tendency||"")}</div>
      <div class="mp-cs-care"><b>调养方向</b><ul>${l}</ul></div>
      <div class="mp-cs-note">${a(e.note||"")}</div>
    </section>`},o.mbtiHTML=function(e){if(!e)return"";if(e.needAnswers&&Array.isArray(e.questions)){const r=e.questions.map(c=>`<li>${a(c.text)}</li>`).join("");return`<section class="mp-mb-paper" aria-label="十六型人格问卷">
        <div class="mp-mb-h">
          <span class="mp-mb-meta"><b>十六型人格问卷</b><i>${e.total} 题 · 每题 1 完全不像 / 5 很像我</i></span>
          <span class="mp-mb-count">填完分数再看结果</span>
        </div>
        <ol>${r}</ol>
        <div class="mp-mb-note">${a(e.note||"")}</div>
      </section>`}const n=(e.dims||[]).map(r=>{const c=Math.round((r.pct||0)*100),m=r.picked===r.left,p=Math.max(2,c),u=m?r.leftSay:r.rightSay;return`<div class="mp-mb-dim">
        <div class="mp-mb-dh"><b class="${m?"on":""}">${a(r.left)}</b><em>${a(r.name)}</em><b class="${m?"":"on"}">${a(r.right)}</b></div>
        <div class="mp-mb-bar ${m?"l":"r"}"><em style="width:${p}%"></em></div>
        <div class="mp-mb-df">取 ${a(r.picked)} · ${a(r.strength)} ${c}%</div>
        <div class="mp-mb-ds">${a(u)}</div>
      </div>`}).join(""),i=e.profile||{},l=(i.stack||[]).map((r,c)=>`<span class="${c===0?"lead":""}"><b>${a(r.code)}</b>${a(r.say)}</span>`).join("");return`<section class="mp-mb" aria-label="十六型人格结果">
      <div class="mp-mb-h">
        <span class="mp-mb-code">${a(e.type||"")}</span>
        <span class="mp-mb-meta"><b>${a(i.title||"")}</b><i>${a(i.keywords||"")}</i></span>
        <span class="mp-mb-count">已答 ${e.answered||0}/${e.total||0} 题</span>
      </div>
      <div class="mp-mb-body">
        <div class="mp-mb-dims">${n}</div>
        <div class="mp-mb-sec"><em>一句</em>${a(i.oneLine||"")}</div>
        <div class="mp-mb-two">
          <div><b>优势</b>${(i.strengths||[]).map(r=>a(r)).join("；")}</div>
          <div><b>留意</b>${(i.blindspots||[]).map(r=>a(r)).join("；")}</div>
        </div>
        ${l?`<div class="mp-mb-sec"><em>认知功能</em>主导 ${a((i.stack[0]||{}).code||"")} → 依次展开</div><div class="mp-mb-fn">${l}</div>`:""}
        <div class="mp-mb-sec"><em>工作</em>${a(i.work||"")}</div>
        <div class="mp-mb-sec"><em>关系</em>${a(i.love||"")}</div>
        <div class="mp-mb-sec"><em>学习</em>${a(i.study||"")}</div>
        <div class="mp-mb-sec"><em>课题</em>${a(i.growth||"")}</div>
      </div>
      <div class="mp-mb-note">${a(e.note||"")}</div>
    </section>`};const St=[["巽","离","坤"],["震","中","兑"],["艮","坎","乾"]],De={坎:"正北",艮:"东北",震:"正东",巽:"东南",离:"正南",坤:"西南",兑:"正西",乾:"西北",中:"中宫"},dt=["生气","延年","天医","伏位"],Fe=(e,n)=>`<span class="mp-fs-chip${n?" "+n:""}">${a(e)}</span>`,Ua=(e,n,i)=>`<div class="mp-fs-cell${e==="中"?" center":""}"><div class="mp-fs-top"><span class="mp-fs-gua">${a(e)}</span><span class="mp-fs-dir">${a(De[e]||"")}</span>${n||""}</div>`+(i||"")+"</div>",Na=e=>e.length?`<dl class="mp-fs-facts">${e.map(([n,i])=>`<div class="mp-fs-row"><dt>${a(n)}</dt><dd>${a(i)}</dd></div>`).join("")}</dl>`:"",ct=(e,n,i,l,r,c)=>`<section class="mp-quick mp-fs" aria-label="风水结果"><div class="mp-quick-h"><b>${a(e)}</b>${n?`<span class="mp-fs-sub">${a(n)}</span>`:""}</div>`+(i.length?`<div class="mp-fs-chips">${i.join("")}</div>`:"")+l+r+c.filter(Boolean).map(m=>`<div class="mp-fs-note">${a(m)}</div>`).join("")+"</section>",Za=(e,n)=>`<div class="mp-fs-grid" role="group" aria-label="${a(n)}">`+St.map(i=>i.map(l=>{const r=e.find(p=>p&&p.palace===l);if(!r)return Ua(l,"","");const c=dt.includes(r.star),m=`<span class="mp-fs-star"${r.role?` title="${a(r.role)}"`:""}>${a(r.star)}<em class="${c?"ok":"bad"}">${c?"吉":"凶"}</em></span>`;return Ua(l,m,"")}).join("")).join("")+"</div>";function nn(e,n){const i=n.period,l={};for(const k of e.palaces||[])l[k.palace]=k;const r=`<div class="mp-fs-key">每宫依次为 <b>运</b>／<b>山</b>／<b>向</b> 三星；底色高亮＝当运（${a(i)}运）</div><div class="mp-fs-grid" role="group" aria-label="玄空九宫（运/山/向）">`+St.map(k=>k.map(L=>{const N=l[L];if(!N)return Ua(L,"","");const O=[["运",N.yun],["山",N.shan],["向",N.xiang]].map(([le,B])=>`<span class="${B===i?"on":""}" title="${a(le)}星 ${a(B)}">${a(B)}</span>`).join("");return Ua(L,"",`<div class="mp-fs-nums">${O}</div>`)}).join("")).join("")+"</div>",c=e.wangShanWangXiang||{},m=n.jianXiang||{},p=e.timeFlying||null,u=[Fe(m.active?`兼${m.jian} ${m.offset}° · 替卦`:"正向 · 下卦",m.active?"ok":""),Fe(`山盘 ${n.shanCenter.star}${n.shanCenter.name} · ${n.shanCenter.fly}`),Fe(`向盘 ${n.xiangCenter.star}${n.xiangCenter.name} · ${n.xiangCenter.fly}`),Fe(c.byChart?"盘面：到山到向":"盘面：未到山到向",c.byChart?"ok":""),Fe(c.byTable===null?"表法：替卦不套":c.byTable?"表法：在列":"表法：未列",c.byTable?"ok":"")],b=(k,L)=>`${L} ${k.star}${k.name}（${k.fly}，${k.basis}${k.mode==="替卦"?`；原运星 ${k.original}${k.replaced?"，已替":"，用替而未替"}`:""}）`,x=p?[["year","年"],["month","月"],["day","日"],["hour","时"]].filter(([k])=>p[k]).map(([k,L])=>`${L}${p[k].centerName}（${p[k].fly}）`).join("　"):"",y=Na([...m.active?[["替卦",`${m.note}${c.byTable===null?" 正向旺山旺向表不适用于替卦。":""}`]]:[],["入中",`${b(n.shanCenter,"山盘")}；${b(n.xiangCenter,"向盘")}`],["当运",`山星${i}落 ${e.dangYun.shan.text}；向星${i}落 ${e.dangYun.xiang.text}`],["合十",`山星：${(e.heshi.shan||[]).join("、")||"无"}；向星：${(e.heshi.xiang||[]).join("、")||"无"}`],["表法",`${c.note||""}${(c.table||[]).length?` 本运所列：${c.table.join("、")}。`:" 本运表法无局。"}`],...x?[["年月日时",`${x}${p.meta&&p.meta.note?`　${p.meta.note}`:""}`]]:[]]);return ct(m.active?"玄空替卦":"玄空下卦",`${n.periodLabel} · 坐${n.sitting} · 向${n.facing}`,u,r,y,[n.note,e.disclaimer])}function Ke(e,n){const i=e.mingGua||{},l=Za([...e.luckyDirections||[],...e.unluckyDirections||[]],"八宅八向（吉凶）"),r=[Fe(i.compatible||"—"),Fe(`${n.gender}命 · ${n.guaYear} 年立春界`)],c=[];if(e.yearlyFlying){const m=e.yearlyFlying;c.push(["年紫白",`${m.centerName}入中；${m.palaces.filter(p=>p.palace!=="中").map(p=>`${p.palace}${p.name}`).join("、")}`])}return ct("八宅命卦",`${i.num}${i.gua}（${i.group}）· ${i.direction}`,r,l,Na(c),[n.note,e.disclaimer])}function Mt(e,n){const i=e.layout||{},l=Za(e.houseStars||[],"宅卦八向（吉凶）"),r=[Fe(`${n.houseGua}宅 · ${n.houseGroup}`),Fe(`坐${n.sitting}`),Fe(`向${n.facing}`)],c=[["门",i.door],["灶",i.stove],["床",i.bed],["厕",i.toilet]];return e.mingMatch&&c.push(["命宅配",e.mingMatch.text]),ct("门主灶",`${n.houseGua}宅 · 坐${n.sitting} · 向${n.facing}`,r,l,Na(c),[n.birthNote,e.disclaimer])}o.fengshuiHTML=function(e){if(!e||e.system!=="fengshui")return o.quickHTML(e);const n=e.meta||{};return n.action==="xuankong"?nn(e,n):n.action==="advise"?Mt(e,n):Ke(e,n)},o.perfHTML=function(e){if(!e)return"";const n=p=>typeof p=="number"&&isFinite(p)?`${Math.max(0,Math.round(p))}ms`:"",i=e.cached===!0?"（已缓存）":e.cached===!1?"（首次加载）":"",l=[];n(e.engineMs)&&l.push(`引擎 ${n(e.engineMs)}${i}`),n(e.computeMs)&&l.push(`排盘 ${n(e.computeMs)}`),n(e.renderMs)&&l.push(`渲染 ${n(e.renderMs)}`);const r=n(e.totalMs);if(!l.length&&!r)return"";const c=r?`首屏 ${r}`:"耗时";return`<div class="mp-perf" title="本机这一次的实测耗时，不含网络与服务端；换机器、首次加载与已缓存会不同">${l.length?`${c}｜${l.join(" · ")}`:c}</div>`},o.zeriHTML=function(e){if(!e||!e.compare||e.compare.mode!=="candidates"||!Array.isArray(e.days))return o.quickHTML(e);const n=e.meta||{},i=e.shenshaRef||{},l=e.compare.best?e.compare.best.date:"",r=e.days.map(p=>{const u=p.date===l,b=p.excluded||p.verdict==="回避"?"bad":p.verdict==="推荐"?"good":"",x=p.grade||{},y=x.label?`<b>${a(x.label)}</b><em>吉${a(x.ji)} / 凶${a(x.xiong)}　${a(x.decision||"")}</em>`:"—";return`<tr class="mp-zr-row${u?" top":""}${p.excluded?" off":""}">
        <th scope="row"><b>${a(p.date)}</b>${u?'<i class="mp-zr-best">最优</i>':""}
          <em>${a(p.weekday)}　${a(p.lunar)}</em></th>
        <td><b>${a(p.dayGanZhi)}</b><em>${a(p.zhiXing)}日</em></td>
        <td class="mp-zr-score">${a(p.score)}</td>
        <td class="mp-zr-grade">${y}</td>
        <td><span class="mp-zr-v ${b}">${a(p.verdict)}</span></td>
        <td class="mp-zr-why">${a(p.reasons.join("；")||"无特别加减分")}</td>
      </tr>`}).join(""),c=(p,u)=>`<span><em>${a(p)}</em>${u.length?a(u.join("、")):"无"}</span>`,m=e.compare.best?`这一组最优：<b>${a(e.compare.best.date)}</b>（${a(e.compare.best.score)} 分 · ${a(e.compare.best.verdict)}）`+(e.compare.best.ties.length>1?`；同分 ${a(e.compare.best.ties.filter(p=>p!==e.compare.best.date).join("、"))}`:""):"这一组都因冲属相被排除，没有可用的日子";return`<section class="mp-zr" aria-label="择日候选比较">
      <div class="mp-zr-h"><b>择日 · ${a(n.task||"")}</b>
        <span>候选 ${a(n.days)} 天${n.shengXiao?`　当事人属${a(n.shengXiao)}`:"（未给属相，未做冲煞排除）"}</span></div>
      <div class="mp-zr-lead">${m}</div>
      <table class="mp-zr-t"><thead><tr>
        <th scope="col">日期</th><th scope="col">日干支 / 建除</th><th scope="col">分</th><th scope="col">卷十等第</th><th scope="col">结论</th><th scope="col">理由</th>
      </tr></thead><tbody>${r}</tbody></table>
      <div class="mp-zr-lists">
        ${c("推荐",e.best)}${c("可用",e.usable)}${c("回避",e.avoid)}
      </div>
      <p class="mp-zr-note">${a(e.compare.note||"")}</p>
      ${i.text?`<p class="mp-zr-note">神煞依据：${a(i.text)}（${a(i.edition||"")}）；起法 ${a((i.volumes||[]).join("、"))}。未实现起法：${a((i.unsupported||[]).join("、"))}（不计分）。</p>`:""}
      ${i.juan10?`<p class="mp-zr-note">卷十依据：${a(i.juan10.text)}（${a(i.juan10.corpusLines||"")}）；${a(i.juan10.thresholdsNote||"")}${a(i.juan10.note||"")}</p>`:""}
      <p class="mp-zr-note">${a(n.scope||"")}</p>
      <p class="mp-zr-note">${a(e.disclaimer||"")}</p>
    </section>`},o.quickHTML=function(e){if(!e)return"";const i={almanac:"黄历",zeri:"择日",chenggu:"称骨",xiaoliuren:"小六壬",star:"星座",numerology:"生命数字",trend:"人生 K 线",fengshui:"风水",name:"起名",convert:"公农历转换",mbti:"十六型人格"}[e.system]||"速查",l=e.summary||"",r=l?`<pre class="mp-quick-pre">${a(l)}</pre>`:"";return`<section class="mp-quick" aria-label="${a(i)}结果">
      <div class="mp-quick-h"><b>${a(i)}</b></div>
      ${r}
    </section>`},o.summaryCardPNG=function(e,n){try{if(typeof document>"u"||!document.createElement)return"";let i=n;if((!i||!i.outline)&&e&&e.system==="guanyin"&&e.brief){const se=e.brief,$=e.slip||{};i={systemLabel:"观音灵签",outline:(se.sections||[]).map(q=>({label:q.h,text:q.t})),envelope:{verdict:{headline:$.no?`第 ${$.no} 签「${$.title}」`:String(se.title||"")}}}}const l=i&&i.outline||[],r=(i&&i.tables||[]).filter(se=>Array.isArray(se.rows)&&se.rows.length),c=i&&i.systemLabel||e&&e.system||"命理报告",m=900,p=44,u=26,b=(se,$)=>`${$?"600 ":""}${se}px "PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif`,x=document.createElement("canvas"),y=x.getContext?x.getContext("2d"):null;if(!y)return"";const k=(se,$)=>{const q=[];let M="";for(const me of String(se)){const oe=M+me;y.measureText(oe).width>$&&M?(q.push(M),M=me):M=oe}return M&&q.push(M),q.length?q:[""]},L=i&&i.envelope||null,N=L&&L.verdict||null,O=String(N&&N.headline||e&&e.brief&&e.brief.headline||e&&e.factHead&&e.factHead.headline||"").trim(),le=String(e&&e.brief&&e.brief.lead||N&&N.condition||e&&e.factHead&&e.factHead.note||"").trim();y.font=b(22,!0);const B=O?k(O,m-p*2).slice(0,3):[];y.font=b(14);const R=le?k(le,m-p*2).slice(0,2):[],ne=B.length?26+B.length*32+(R.length?8+R.length*24:0)+16:0;y.font=b(15);let J=0;const E=l.map(se=>{const $=k(se.text,m-p*2-70);return J+=Math.min($.length,2)*u+10,{o:se,lines:$.slice(0,2)}}),re=r[0]||null,ae=re?re.rows.slice(0,6):[],Ae=re?54+ae.length*34:0,je=150+ne+J+(E.length?34:0)+Ae+120;x.width=m,x.height=je,y.fillStyle="rgb(255,255,255)",y.fillRect(0,0,m,je),y.fillStyle="rgb(31,111,63)",y.fillRect(0,0,m,8);let K=52;y.fillStyle="rgb(27,27,27)",y.font=b(28,!0),y.fillText(`${c} · 摘要`,p,K),K+=30,y.fillStyle="rgb(111,106,96)",y.font=b(14);const fe=[e&&e.input&&e.input.datetime?`出生/起局：${e.input.datetime}`:"","本地计算 · 可复现"].filter(Boolean).join("　");if(y.fillText(fe,p,K),K+=34,B.length&&(y.fillStyle="rgb(31,111,63)",y.font=b(15,!0),y.fillText("结论",p,K),K+=26,y.fillStyle="rgb(27,27,27)",y.font=b(22,!0),B.forEach((se,$)=>y.fillText(se,p,K+$*32)),K+=B.length*32,R.length&&(K+=8,y.fillStyle="rgb(111,106,96)",y.font=b(14),R.forEach((se,$)=>y.fillText(se,p,K+$*24)),K+=R.length*24),K+=16),E.length){y.fillStyle="rgb(31,111,63)",y.font=b(16,!0),y.fillText("一页读懂",p,K),K+=26;for(const{o:se,lines:$}of E)y.fillStyle="rgb(138,131,120)",y.font=b(14,!0),y.fillText(se.label,p,K),y.fillStyle="rgb(63,58,51)",y.font=b(15),$.forEach((q,M)=>y.fillText(q,p+70,K+M*u)),K+=$.length*u+10;K+=8}if(re){y.fillStyle="rgb(31,111,63)",y.font=b(16,!0),y.fillText(re.title,p,K),K+=24,y.fillStyle="rgb(138,131,120)",y.font=b(13),y.fillText(re.columns.join(" · "),p,K),K+=8,y.strokeStyle="rgb(229,225,216)",y.beginPath(),y.moveTo(p,K),y.lineTo(m-p,K),y.stroke(),K+=22,y.fillStyle="rgb(63,58,51)",y.font=b(14);for(const se of ae){const $=se.filter(Boolean).join(" · "),q=k($,m-p*2)[0];y.fillText(q,p,K),K+=34}}return K=je-62,y.strokeStyle="rgb(229,225,216)",y.beginPath(),y.moveTo(p,K-18),y.lineTo(m-p,K-18),y.stroke(),y.fillStyle="rgb(138,131,120)",y.font=b(12),y.fillText("内容用于传统文化学习与自我探索，不构成医疗、投资、法律或人事决策依据。",p,K+6),y.fillText("dsh-metaphysics · 本机计算，未上传任何数据",p,K+26),x.toDataURL?x.toDataURL("image/png"):""}catch(i){return o.summaryCardPNG.lastError=i&&i.message||String(i),typeof console<"u"&&console.warn&&console.warn("[metaphysics] 摘要卡生成失败："+o.summaryCardPNG.lastError),""}};const mt=e=>{const n=/^data:([^;,]*)(;base64)?,([\s\S]*)$/i.exec(String(e||""));if(!n)return null;const i=n[1]||"application/octet-stream";try{const l=n[2]?atob(n[3]):decodeURIComponent(n[3]),r=new Uint8Array(l.length);for(let c=0;c<l.length;c+=1)r[c]=l.charCodeAt(c)&255;return new Blob([r],{type:i})}catch{return null}};o.saveDataURL=async function(e,n){const i={ok:!1,how:"",reason:""};if(!e)return i.reason="没有可保存的内容",i;const l=n||"download.png";let r=mt(e);if(!r)try{r=await(await fetch(e)).blob()}catch{r=null}let c="";try{r&&typeof URL.createObjectURL=="function"&&(c=URL.createObjectURL(r))}catch{c=""}const m=c||e,p=r&&r.type||"image/png",u=typeof window<"u"&&window.dshDesktop&&window.dshDesktop.fileActions||null;if(u&&typeof u.save=="function")try{const x=await u.save({url:m,name:l,mediaType:p,mode:"saveAs"});if(x&&x.status==="saved")return i.ok=!0,i.how="desktop",i.path=x.path||"",i;if(x&&x.status==="cancelled")return i.how="cancel",i.reason="已取消",i;if(x&&x.status==="requested")return i.ok=!0,i.how="download",i.reason="已交给浏览器下载",i;i.reason=x&&(x.reason||x.message)||"桌面宿主未完成保存"}catch(x){i.reason=x&&x.message||String(x)}if(!(!!u||typeof navigator<"u"&&/Electron/i.test(navigator.userAgent||""))&&r&&typeof window<"u"&&typeof window.showSaveFilePicker=="function")try{const x=(l.split(".").pop()||"png").toLowerCase(),k=await(await window.showSaveFilePicker({suggestedName:l,types:[{description:x.toUpperCase()+" 文件",accept:{[p]:["."+x]}}]})).createWritable();return await k.write(r),await k.close(),i.ok=!0,i.how="picker",i}catch(x){if(x&&x.name==="AbortError")return i.reason="已取消",i.how="cancel",i;i.reason=x&&x.message||String(x),x&&x.name==="SecurityError"&&(i.reason="宿主不允许另存为")}try{const x=document.createElement("a");return x.href=m,x.download=l,x.rel="noopener",document.body.appendChild(x),x.click(),x.remove(),c&&setTimeout(()=>{try{URL.revokeObjectURL(c)}catch{}},3e4),i.ok=!0,i.how="download",i}catch(x){i.reason="浏览器下载不可用："+(x&&x.message||String(x))}try{const x=window.open("","_blank");if(x&&x.document){x.document.title=l;const y=x.document.createElement("p");y.textContent="右键图片 →「图片另存为」即可保存："+l,y.style.cssText="font:14px/1.7 system-ui,sans-serif;margin:12px";const k=x.document.createElement("img");return k.src=e,k.alt=l,k.style.cssText="max-width:100%;display:block;margin:0 12px 12px",x.document.body.style.margin="0",x.document.body.appendChild(y),x.document.body.appendChild(k),i.how="window",i.reason=i.reason||"宿主未提供下载通道",i}}catch{}if(c)try{URL.revokeObjectURL(c)}catch{}return i.reason=i.reason||"宿主拦住了一切保存方式，可以改用「存 PDF」",i};const sn="https://registry.npmjs.org/dsh-metaphysics/latest";o.signatureHTML=function(e){const n=window&&window.__MP_VER?String(window.__MP_VER).trim():"",i=o.wxQrLive(e);return`<div class="mp-sig">
        <span class="mp-sig-brand">烛微命盘${n?`<i>v${a(n)}</i>`:""}</span>
        <button type="button" class="mp-sig-btn" data-mp-qr="qq" aria-expanded="false">腾讯频道 pd48189034 · 看二维码</button>
        ${i?'<button type="button" class="mp-sig-btn" data-mp-qr="wx" aria-expanded="false">微信群 · 看二维码</button>':`<span class="mp-sig-note">微信群二维码已过期（${Y} 前有效），长期入口是腾讯频道</span>`}
        <button type="button" class="mp-sig-btn" data-mp-chk>检查更新</button>
        <span class="mp-sig-msg" role="status" aria-live="polite"></span>
        <div class="mp-sig-qr" data-qr-for="qq"><img src="${z}" alt="腾讯频道「烛微命盘」二维码，频道号 pd48189034" width="132" height="132" loading="lazy"><span>微信或 QQ 扫一扫，加入频道；也可以在腾讯频道里直接搜 pd48189034。</span></div>
        ${i?`<div class="mp-sig-qr" data-qr-for="wx"><img src="${X}" alt="微信群「dsh-metaphysics」群二维码，${Y} 前有效" width="240" height="240" loading="lazy"><span>微信扫一扫进群；群码 7 天有效，过期后走腾讯频道。</span></div>`:""}
      </div>`},o.wxQrLive=function(e){let n;if(typeof e=="string"&&/^\d{4}-\d{2}-\d{2}/.test(e))n=e.slice(0,10);else{const i=e instanceof Date?e:new Date(e===void 0?Date.now():e);if(isNaN(i.getTime()))return!0;n=`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`}return n<=Y};const Ka=(e,n)=>{const i=String(e).split(".").map(r=>parseInt(r,10)||0),l=String(n).split(".").map(r=>parseInt(r,10)||0);for(let r=0;r<Math.max(i.length,l.length);r+=1){const c=(i[r]||0)-(l[r]||0);if(c)return c>0?1:-1}return 0};o.checkUpdate=function(e,n){const i=window&&window.__MP_VER?String(window.__MP_VER).trim():"",l=b=>{e&&(e.textContent=b||"")},r=window&&typeof window.fetch=="function"?window.fetch:typeof fetch=="function"?fetch:null;if(!r)return l("");n&&(n.disabled=!0),l("正在查…");let c=null;try{c=new AbortController}catch{c=null}const m=setTimeout(()=>{try{c&&c.abort()}catch{}},8e3),p=b=>{clearTimeout(m),n&&(n.disabled=!1),l(b)};let u;try{u=r(sn,c?{cache:"no-store",signal:c.signal}:{cache:"no-store"})}catch{return p("")}u.then(b=>b&&b.ok?b.json():null).then(b=>{const x=b&&b.version?String(b.version):"";return x?i?Ka(x,i)>0?p(`v${x} 可用，重装插件后生效`):p(`已是最新（v${i}）`):p(`最新 v${x}`):p("")}).catch(()=>p(""))},typeof document<"u"&&document&&typeof document.addEventListener=="function"&&!window.__MP_SIG_BOUND&&(window.__MP_SIG_BOUND=!0,document.addEventListener("click",e=>{const n=e.target&&e.target.closest?e.target.closest("[data-mp-qr]"):null;if(n){const l=n.parentElement&&n.parentElement.querySelector(`.mp-sig-qr[data-qr-for="${n.getAttribute("data-mp-qr")}"]`);if(l){const r=!l.classList.contains("on");typeof l.classList.toggle=="function"&&l.classList.toggle("on",r),n.setAttribute("aria-expanded",r?"true":"false")}return}const i=e.target&&e.target.closest?e.target.closest("[data-mp-chk]"):null;if(i){const l=i.parentElement&&i.parentElement.querySelector(".mp-sig-msg");o.checkUpdate(l,i)}}))})(),(function(){const s="mp.view",o=["perf","revision","handle","shadow","trace","caliber"],z=["head","body","chart","shortId","castAt","solar","interpret","followup","extra","sign"],X={chart:["bazi","ziwei","hepan","trend","fengshui","name"],ask:["liuyao","meihua","daliuren","qimen","tarot","xiaoliuren"],judge:["wuyunliuqi","taiyi","zeri"],quiz:["mbti","constitution"],lookup:["almanac","chenggu","qian","guanyin","star","numerology","convert"]},Y={quiz:["followup"],lookup:["followup"]};function W(_){const H=String(_||""),D=Object.keys(X);for(let I=0;I<D.length;I++)if(X[D[I]].indexOf(H)>=0)return D[I];return"chart"}const Q=()=>{try{return window.localStorage||null}catch{return null}},ee=_=>String(_??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function he(){try{const _=window.location||{},H=/(?:^|[?&#])dev=([^&]*)/.exec(String((_.search||"")+(_.hash||"")));if(H)return H[1]!=="0"&&H[1]!=="false";const D=Q();return!!(D&&D.getItem(s)==="dev")}catch{return!1}}function ve(_){const H=Q();if(H)try{H.setItem(s,_?"dev":"user")}catch{}return!!_}function _e(_){if(!_||_.__mpDevBound)return;_.__mpDevBound=!0;let H=0,D=0;_.addEventListener("click",()=>{const I=Date.now();if(H=I-D>1200?1:H+1,D=I,H<5)return;H=0;const V=ve(!he());_.title=V?"已切到开发者视图（再点五下切回）":"",typeof window.__MPRepaint=="function"&&window.__MPRepaint()})}function Se(_,H){const D=_||{},I=H||{},V=typeof I.mode=="string"?I.mode==="dev":he(),$e=Y[W(I.system)]||[],qe=z.filter(Ee=>$e.indexOf(Ee)<0);return V&&qe.push(...o),qe.push("exportBar"),qe.map(Ee=>D[Ee]).filter(Boolean).join("")}function Ne(_){const H=typeof _=="string"?_.replace(/^LY-/,""):"";return H?'<p class="mp-shortid" title="同一组参数、同一版本算出来是同一个编号；回看或反馈时报它就行">盘号 '+ee(H)+"</p>":""}window.__MPCompose={DEV_SECTIONS:o,USER_SEGS:z,TIER:X,TIER_SKIP:Y,tierOf:W,devOn:he,setDev:ve,bindDevSwitch:_e,composeResult:Se,shortIdHTML:Ne,esc:ee}})();try{typeof He=="function"&&typeof He.async=="function"&&(window.__mpReq=He)}catch{}function Gi(s,o){return window.__MPCompose&&window.__MPCompose.composeResult?window.__MPCompose.composeResult(s,{system:o}):Object.keys(s).map(z=>s[z]).filter(Boolean).join("")}const Lt=new Set;function Ui(){return!!(window.__MPCompose&&window.__MPCompose.devOn&&window.__MPCompose.devOn())}const Un="dsh-metaphysics/history-v1";function Zi(){try{const s=window.localStorage&&window.localStorage.getItem(Un),o=s?JSON.parse(s):[];return Array.isArray(o)?o.filter(z=>z&&typeof z=="object"&&typeof z.kind=="string").slice(0,20):[]}catch{return[]}}function Zn(s){try{window.localStorage&&window.localStorage.setItem(Un,JSON.stringify(s.slice(0,20)))}catch{}}const Ki=(s,o)=>s.kind===o.kind&&s.date===o.date&&s.time===o.time&&s.gender===o.gender&&!!s.hourUnknown==!!o.hourUnknown&&s.trueSolar!==!1==(o.trueSolar!==!1)&&s.lateZi!==!1==(o.lateZi!==!1)&&s.address===o.address&&s.lines===o.lines&&s.question===o.question&&s.mhMode===o.mhMode&&s.upper===o.upper&&s.lower===o.lower&&s.direction===o.direction&&s.spread===o.spread&&s.changing===o.changing&&(s.kind!=="qimen"||s.qimenRule===o.qimenRule&&s.qLateZi===o.qLateZi)&&(s.kind!=="zeri"||s.task===o.task&&s.days===o.days&&s.shengXiao===o.shengXiao&&s.zCand===o.zCand)&&(s.kind!=="xiaoliuren"||s.xlrMode===o.xlrMode&&s.num1===o.num1&&s.num2===o.num2&&s.num3===o.num3)&&(s.kind!=="trend"||s.toAge===o.toAge)&&(s.kind!=="fengshui"||s.fsMode===o.fsMode&&s.fsPeriod===o.fsPeriod&&s.sitting===o.sitting&&s.facing===o.facing)&&(s.kind!=="name"||s.nnMode===o.nnMode&&s.surname===o.surname&&s.givenName===o.givenName&&s.limitN===o.limitN)&&(s.kind!=="convert"||s.convMode===o.convMode&&s.lunarDate===o.lunarDate&&!!s.leapMonth==!!o.leapMonth)&&(s.kind!=="hepan"||s.hpChart===o.hpChart&&s.partnerDate===o.partnerDate&&s.partnerTime===o.partnerTime&&s.partnerGender===o.partnerGender&&s.partnerAddress===o.partnerAddress&&!!s.thirdOn==!!o.thirdOn&&s.p2Date===o.p2Date&&s.p2Time===o.p2Time&&s.p2Gender===o.p2Gender&&s.p2Address===o.p2Address);function Yi(s,o){if(s==="bazi"){const X=["year","month","day","hour"].map(Y=>o.pillars&&o.pillars[Y]).filter(Boolean).map(Y=>Y.ganzhi).join(" ");return o.hourUnknown||o.pillars&&!o.pillars.hour?`${X}（时柱暂缺）`:X}return s==="ziwei"?`${o.soul?o.soul.branch:""}宫 ${o.bureau?o.bureau.name:""} ${o.lunar?o.lunar.year+"年":""}`.trim():s==="liuyao"?o.ben&&o.ben.name?o.ben.name:"":s==="meihua"?o.ben&&o.ben.name?`${o.ben.name} 动${o.moving}`:"":s==="daliuren"?`${o.dayGanZhi||""} ${o.geJu?o.geJu.name:""}`:""}const T=window.__PP,Xa=()=>typeof performance<"u"&&performance.now?performance.now():Date.now();let Ue=0;const wt=typeof window.__mpEnsureEngine=="function"?window.__mpEnsureEngine:async()=>window.Engine,Xi=`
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
`,{useState:S,useEffect:da,useRef:Kn}=yt;function bo(s){return window.__PP.isoDateOk(s)}function Vi(s){return window.__PP.normalizeDateText(s)}function Wi(s){return window.__PP.maskDateText(s)}function mn(s){const o=s.value||"",[z,X]=S(o),Y=Kn(o);da(()=>{Y.current=o,X(o)},[o]);const W=()=>{const Q=z.trim();if(!Q){X(Y.current),s.onInvalid&&s.onInvalid("");return}const ee=Vi(Q);if(ee){Y.current=ee,X(ee),ee!==o&&s.onChange(ee);return}X(Y.current),s.onInvalid&&s.onInvalid(Q)};return d("input",{className:"mp-input",type:"text",inputMode:"numeric",autoComplete:"off",placeholder:"年-月-日，如 1990-05-12",value:z,onChange:Q=>{X(Wi(Q.target.value))},onBlur:W,onKeyDown:Q=>{Q.key==="Enter"&&(Q.preventDefault(),W())}})}const Ct=4,ha=12,Tt=5,xa=27,un=45;let _t=null;function Et(){if(_t)return _t;let s=null;try{s=U.compute({system:"mbti"})}catch{s=null}const o=s&&s.questions||[];return o.length?(_t={total:s&&s.total||o.length,questions:o,scale:s&&s.scale||{}},_t):{total:0,questions:[],scale:{}}}function Ji(s){const{answers:o,page:z,onPick:X,onPage:Y,onSubmit:W,onClear:Q}=s,ee=Et(),he=Math.max(1,Math.ceil(ee.total/Ct)),ve=z*Ct,_e=ee.questions.slice(ve,ve+Ct),Se=o.filter(D=>D!=null).length,Ne=ee.total?Math.round(Se/ee.total*100):0,_=z>=he-1,H=Se>=ha;return d("div",{className:"mp-quiz"},d("div",{className:"mp-quiz-top"},d("div",{className:"mp-quiz-bar","aria-hidden":"true"},d("i",{style:{width:Ne+"%"}})),d("span",{className:"mp-quiz-count"},`第 ${z+1} / ${he} 页 · 已答 ${Se} / ${ee.total}`)),d("div",{className:"mp-quiz-list"},_e.map((D,I)=>{const V=ve+I;return d("div",{key:D.id||V,className:"mp-quiz-q"},d("div",{className:"mp-quiz-qt"},d("b",null,String(V+1).padStart(2,"0")),d("span",null,D.text)),d("div",{className:"mp-quiz-opts",role:"radiogroup","aria-label":`第 ${V+1} 题`},[1,2,3,4,5].map($e=>d("label",{key:$e,className:"mp-quiz-o"+(o[V]===$e?" on":"")},d("input",{type:"radio",name:`mpmbq${V}`,value:String($e),checked:o[V]===$e,onChange:()=>X(V,$e)}),d("b",null,String($e)),d("span",null,ee.scale[$e]||"")))))})),d("div",{className:"mp-quiz-nav"},d("button",{className:"mp-quiz-btn",disabled:z<=0,onClick:()=>Y(-1)},"上一页"),_?null:d("button",{className:"mp-quiz-btn",onClick:()=>Y(1)},"下一页"),d("button",{className:"mp-quiz-btn primary",disabled:!H,onClick:W},"看结果"),d("button",{className:"mp-quiz-btn",onClick:Q},"清空"),d("span",{className:"mp-quiz-hint"},H?`已够 ${ha} 题，可以看结果；答完 ${ee.total} 题会更准。`:`答满 ${ha} 题可先看结果（还差 ${ha-Se} 题）。`)))}function Qi(s){const{paper:o,answers:z,page:X,onPick:Y,onPage:W,onSubmit:Q,onClear:ee}=s;if(!o||!Array.isArray(o.questions))return d("div",{className:"mp-quiz"},d("div",{className:"mp-quiz-hint"},"正在加载问卷题面…"));const he=o.questions.length,ve=Math.max(1,Math.ceil(he/Tt)),_e=X*Tt,Se=o.questions.slice(_e,_e+Tt),Ne=z.filter(V=>V!=null).length,_=he?Math.round(Ne/he*100):0,H=X>=ve-1,D=Ne>=xa,I=V=>{const $e=(o.scale||[]).filter(qe=>qe&&qe.v===V)[0];return $e?$e.label:String(V)};return d("div",{className:"mp-quiz"},d("div",{className:"mp-quiz-top"},d("div",{className:"mp-quiz-bar","aria-hidden":"true"},d("i",{style:{width:_+"%"}})),d("span",{className:"mp-quiz-count"},`第 ${X+1} / ${ve} 页 · 已答 ${Ne} / ${he}`)),d("div",{className:"mp-quiz-list"},Se.map((V,$e)=>{const qe=_e+$e;return d("div",{key:V.no||qe,className:"mp-quiz-q"},d("div",{className:"mp-quiz-qt"},d("b",null,String(qe+1).padStart(2,"0")),d("span",null,V.text)),d("div",{className:"mp-quiz-opts",role:"radiogroup","aria-label":`第 ${qe+1} 题`},[1,2,3,4,5].map(Ee=>d("label",{key:Ee,className:"mp-quiz-o"+(z[qe]===Ee?" on":"")},d("input",{type:"radio",name:`mpcsq${qe}`,value:String(Ee),checked:z[qe]===Ee,onChange:()=>Y(qe,Ee)}),d("b",null,String(Ee)),d("span",null,I(Ee))))))})),d("div",{className:"mp-quiz-nav"},d("button",{className:"mp-quiz-btn",disabled:X<=0,onClick:()=>W(-1)},"上一页"),H?null:d("button",{className:"mp-quiz-btn",onClick:()=>W(1)},"下一页"),d("button",{className:"mp-quiz-btn primary",disabled:!D,onClick:Q},"看结果"),d("button",{className:"mp-quiz-btn",onClick:ee},"清空"),d("span",{className:"mp-quiz-hint"},D?`已够 ${xa} 题，可以看结果；答完 ${he} 题会更准。`:`答满 ${xa} 题可先看结果（还差 ${xa-Ne} 题）。`)))}class es extends(yt.Component||Object){constructor(o){super(o),this.state={err:null}}static getDerivedStateFromError(o){return{err:o}}componentDidCatch(o,z){console.error("[metaphysics] 面板渲染异常",o,z)}render(){if(!this.state.err)return this.props.children;const o=this.state.err,z=String(o&&o.stack||"").split(`
`).slice(0,14).join(`
`);return d("div",{className:"mp-wrap"},d("div",{className:"mp-panel"},d("div",{className:"mp-lbl"},"命理面板渲染出错——把下面这段发给我"),d("pre",{style:{whiteSpace:"pre-wrap",fontSize:12,lineHeight:1.5,maxHeight:320,overflow:"auto",margin:"8px 0"}},String(o&&o.message||o)+`

`+z),d("div",{className:"mp-lbl"},"环境：__PP "+typeof T+" · Engine "+typeof window.Engine+" · React "+typeof yt+" · 版本 "+(typeof T=="object"&&T&&(window.__MP_VER||"?"))+(window.__MP_UNRELEASED?" · 未发版改动 "+window.__MP_UNRELEASED+" 项":""))))}}function as(s){const o=s&&s.size?s.size:20,z=s&&s.active;return d("svg",{width:o,height:o,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.6,strokeLinecap:"round","aria-hidden":!0,style:{opacity:z?1:.72}},d("circle",{cx:12,cy:12,r:8.2}),d("path",{d:"M12 3.8a4.1 4.1 0 0 1 0 8.2 4.1 4.1 0 0 0 0 8.2"}),d("circle",{cx:12,cy:8,r:1.1,fill:"currentColor",stroke:"none"}),d("circle",{cx:12,cy:16,r:1.1,fill:"currentColor",stroke:"none"}))}const ia=[{k:"ziwei",label:"紫微",timeLabel:"出生时刻",hint:"紫微斗数需要出生日期、时刻与性别；出生地只影响真太阳时修正。"},{k:"bazi",label:"八字",timeLabel:"出生时刻",hint:"四柱八字按节气与真太阳时定时柱，出生地越准，时柱越稳。"},{k:"liuyao",label:"六爻",timeLabel:"起卦时刻",hint:"六爻不需要出生时间：只用起卦当下的日辰定六神、月建定旺衰，卦由摇出。"},{k:"meihua",label:"梅花",timeLabel:"起卦时刻",hint:"梅花用起卦时刻的年月日时数成卦，也可直接给两个数字起卦；与出生时间无关。"},{k:"daliuren",label:"六壬",timeLabel:"起卦时刻",hint:"大六壬用起卦时刻的日干支、时支与月将起天地盘；同样与出生时间无关。"},{k:"qimen",label:"奇门",timeLabel:"起局时刻",hint:"奇门时家转盘：用起局时刻定节气、三元与局数；换局规则决定符头与节气如何对齐。"},{k:"hepan",label:"合盘",timeLabel:"你的出生时刻",hint:"合盘按「日主 + 夫妻宫 + 五行互补」看两个人的相处与互补，需要双方出生信息。"},{k:"tarot",label:"塔罗",timeLabel:"",hint:"塔罗不看时间，只记录抽牌时刻与你的提问。"},{k:"qian",label:"福签",timeLabel:"",hint:"每日福签按公历日期抽一支，同一天结果一致、不设重摇；签文为插件原创。"},{k:"guanyin",label:"灵签",timeLabel:"",hint:"观音灵签一百支，一事一签、可重摇；签诗按民间通行本录入，白话签意与建议为插件自撰。"},{k:"almanac",label:"黄历",timeLabel:"",hint:"黄历按公历日期查农历、干支、宜忌、时辰吉凶、二十八宿与吉神方位；只做本地计算。"},{k:"convert",label:"农历",timeLabel:"",hint:"公农历互转：公历生日可反查农历；只知道农历生日时，可转成公历再排盘。"},{k:"zeri",label:"择日",timeLabel:"",hint:"择日把区间内每天的建除宜忌与事项适配打分排序，并按属相排除冲煞日。"},{k:"xiaoliuren",label:"小六壬",timeLabel:"起课时刻",hint:"小六壬用农历月/日/时掐指，也可用三个随机数起课。"},{k:"star",label:"星座",timeLabel:"",hint:"星座按公历日期给出太阳星座与当日基调；同日同星座结果固定。"},{k:"numerology",label:"生命数字",timeLabel:"",hint:"生命数字按公历生日归约出生命路径数、生日数与态度数。"},{k:"mbti",label:"人格",timeLabel:"",hint:"十六型人格是 24 道自我报告题的 MBTI 风格测算：4 题一页，按 1–5 打分，答满 12 题即可看结果；只作自我参照，不是官方量表。"},{k:"constitution",label:"体质",timeLabel:"",hint:"中医体质是九种体质各 5 题的自评问卷（共 45 题，1 没有 / 5 总是），按转化分判主次体质并给调养方向；不是医学诊断。"},{k:"wuyunliuqi",label:"运气",timeLabel:"",hint:"五运六气按大寒分年：中运、司天在泉、六步。"},{k:"taiyi",label:"太乙",timeLabel:"",hint:"太乙神数按积年推局：太乙落宫、八门、文昌、计神、始击、主客算与四将。"},{k:"trend",label:"人生K线",timeLabel:"出生时刻",hint:"人生 K 线按大运与流年十神给逐年运势分，画成走势图。"},{k:"fengshui",label:"风水",timeLabel:"",hint:"风水看八宅命卦、大游年四吉四凶与流年九宫飞星；也可按坐向看门主灶倾向，或按运与坐向排玄空下卦盘。"},{k:"name",label:"起名",timeLabel:"",hint:"起名按八字喜用匹配字库五行，可评估现有名字或生成候选名。"}];function ho(s){return String(s).padStart(2,"0")}const gn=["almanac","convert","zeri","xiaoliuren","qian","star","numerology","trend","fengshui","name","constitution","wuyunliuqi","taiyi"],Yn=[{sys:"liuyao",label:"六爻",tip:"摇一卦：只用起卦当下定六神旺衰，所问之事写下面（必填）"},{sys:"meihua",label:"梅花",tip:"梅花易数：按起卦时刻的年月日时成卦，也可改成两个数字起卦"},{sys:"daliuren",label:"六壬",tip:"大六壬：按起卦时刻的日干支、时支与月将起天地盘"},{sys:"qimen",label:"奇门",tip:"奇门遁甲：时家转盘，默认拆补取局，可换超神接气/置闰"},{sys:"tarot",label:"塔罗",tip:"塔罗：不看时间，点一下就抽牌；牌阵在下面选"},{sys:"xiaoliuren",label:"小六壬",tip:"小六壬：按起课时刻推算，也可切报数起课"}],Xn="mp.cast.open",ts=Array.isArray(window.__MPGroups)?window.__MPGroups:[],Vn="mp.recent.tabs",Wn="mp.first.view",Jn=3;function Pt(s){return window.__PP.storeGet(s)}function Ot(s,o){window.__PP.storeSet(s,o)}const Qn="mp.panel.result.v1",ns=6,is=6,ei=5e5,ss=16e5;let Ht=null,Rt=null,Dt=null;const fn={computeHits:0,cacheHits:0};typeof window<"u"&&(window.__MPStats=fn);function os(s){return window.__PP.hash36(s)}function ai(){const s=Pt(Qn);return s&&typeof s=="object"&&!Array.isArray(s)?s:{}}function rs(s){if(!s)return null;const o=ai()[s];return o&&o.result&&o.result.r&&new Date(o.at).getYear()===new Date().getYear()?o:null}function ps(s,o){if(!(!s||!o))try{if(JSON.stringify(o).length>ei)return;const z=ai();z[s]=o;const X=Q=>{try{return JSON.stringify(Q).length}catch{return ei}},Y=Object.keys(z).sort((Q,ee)=>(z[Q].at||0)-(z[ee].at||0));let W=Y.reduce((Q,ee)=>Q+X(z[ee]),0);for(;Y.length&&(Y.length>is||W>ss);){const Q=Y.shift();W-=X(z[Q]),delete z[Q]}Ot(Qn,z)}catch{}}function ls(s){return window.__PP.dayLabel(s)}function bn(){return window.__PP.nowParts()}const ds={ziwei:"birth",bazi:"birth",hepan:"birth",liuyao:"cast",meihua:"cast",daliuren:"cast",qimen:"cast",tarot:"none",almanac:"date",zeri:"date",star:"date",numerology:"date",convert:"date",trend:"birth",fengshui:"birth",name:"birth",xiaoliuren:"cast",qian:"date",guanyin:"none",mbti:"none",constitution:"none",wuyunliuqi:"date",taiyi:"date"},ti={date:"1990-05-12",time:"14:30"},Ft=s=>ds[s]||"none",Ye=window.__MPCore||{},ca=Ye.needAsk||(s=>!1),pe={ref:null,seats:[],seatOk:{},seatDisposers:[],contribution:"",keys:"",injectType:"",spec:"",errs:[],regs:0,mounted:0},sa={r:null,q:"",it:null,entry:null};let va="";function ni(){const s=[];return s.push("inputActions "+(pe.ref?"已拿到":"未拿到")),s.push("渲染 "+pe.mounted+" 次"),s.push("注册 "+pe.regs+" 次"),s.push("inject "+(pe.injectType||"?")),s.push("槽位 "+(pe.spec||"?")),pe.contribution&&s.push("贡献 "+pe.contribution),pe.errs.length&&s.push("错误："+pe.errs.join(" / ")),"桥自检："+s.join("；")}function ii(s){if(pe.errs.length>=3)return;const o=s&&s.message?String(s.message):String(s);pe.errs.push(o.slice(0,90))}function cs(s){if(!s)return null;const o=s.inputActions;if(o&&typeof o.setDraft=="function"&&typeof o.submit=="function")return o;const z=s.actions&&s.actions.input;return z&&typeof z.setDraft=="function"&&typeof z.submit=="function"?z:null}function si(s,o){const z=cs(s);return da(()=>{if(pe.seats.indexOf(o)<0&&pe.seats.push(o),pe.keys=s?Object.keys(s).join(","):"",z){pe.ref=z;try{window.__MPComposer=z}catch{}}return()=>{pe.ref===z&&(pe.ref=null)}},[z,o]),z}function ms(){const s=sa.r;if(!s)return"";try{const o=U.askPrompt?U.askPrompt(s,{question:sa.q,interpret:sa.it}):null;return o&&o.text||String(s.summary||"")}catch{return String(s.summary||"")}}function oi(s){return pe.mounted+=1,si(s,"input.right")?d("button",{type:"button",className:"mp-chip ok",title:sa.r?"把上一张盘的摘要和问题发进对话窗":"先在侧栏「烛微命盘」里排一张盘",onClick:()=>{const z=ms();z&&pi(z)}},"命理·问"):d("span",{className:"mp-chip warn",title:"命理：已占住输入框槽位，但没拿到 inputActions；把这句话告诉作者"},"命理·未就绪")}function ri(s){return pe.mounted+=1,si(s,"composer.dock"),null}function pi(s){let o=pe.ref;if(!o)try{o=window.__MPComposer||null}catch{o=null}return!o||typeof o.setDraft!="function"||typeof o.submit!="function"?!1:(o.setDraft(s),o.submit(),!0)}function us(s){const o=s.kind==="ziwei"?T.ziweiHTML(s.r):s.kind==="bazi"?T.baziHTML(s.r,{chenggu:s.chenggu,marriage:s.marriage,life:s.life})+(s.trend?T.trendHTML(s.trend,{brief:!1}):""):s.kind==="meihua"?T.meihuaHTML(s.r):s.kind==="daliuren"?T.daliurenHTML(s.r):s.kind==="qimen"?T.qimenHTML(s.r)+T.qimenFactsHTML(s.r):s.kind==="hepan"?s.r.chart==="ziwei"?T.ziweiHepanHTML(s.r):T.hepanHTML(s.r):s.kind==="tarot"?T.tarotHTML(s.r):s.kind==="qian"?T.qianHTML(s.r):s.kind==="guanyin"?T.guanyinHTML(s.r):s.kind==="liuyao"?T.liuyaoHTML(s.r):s.kind==="almanac"?T.almanacHTML(s.r):s.kind==="zeri"?T.zeriHTML(s.r):s.kind==="trend"?T.trendHTML(s.r):s.kind==="name"?T.nameHTML(s.r):s.kind==="mbti"?T.mbtiHTML(s.r):s.kind==="constitution"?T.constitutionHTML(s.r):s.kind==="wuyunliuqi"?T.wuyunliuqiHTML(s.r):s.kind==="taiyi"?T.taiyiHTML(s.r):s.kind==="fengshui"?T.fengshuiHTML(s.r):T.quickHTML(s.r),z=o.startsWith('<section class="mp-br"')?o.indexOf("</section>"):-1,X=z<0?o:o.slice(z+10),Y=z<0?"":o.slice(0,z+10);return X+T.plainHTML(s.r)+Y}function gs(s){const o=!!s.open,z=d("button",{type:"button",className:"mp-castrow-h","aria-expanded":o?"true":"false","aria-controls":"mp-castlist",onClick:s.onToggle,title:"展开六个占卜体系的起卦入口：点一个就切过去，并用当前时刻起卦"},d("span",{className:"mp-castrow-t"},"起卦"),d("span",{className:"mp-castrow-l"},o?"六个占卜体系，点一下就起":Yn.map(X=>X.label).join(" · ")),d("i",{className:"mp-castrow-i","aria-hidden":"true"},o?"▴":"▾"));return o?d("div",{key:"cast",className:"mp-castrow open"},z,d("div",{key:"list",id:"mp-castlist",className:"mp-castlist"},Yn.map(X=>d("button",{key:X.sys,type:"button",className:"mp-castchip"+(s.tab===X.sys?" on":""),"data-cast":X.sys,"aria-pressed":s.tab===X.sys?"true":"false",title:X.tip,onClick:()=>s.onCast(X.sys)},X.label))),s.hasResult?d("div",{key:"ask",className:"mp-castask"},d("button",{type:"button",className:"mp-castgo",onClick:s.onAsk,title:"把这张盘和所问之事发进 DSH 对话窗（与下面的「问进对话」同一个通路）"},"把这张盘问进对话")):null):d("div",{key:"cast",className:"mp-castrow"},z)}function fs(){const s=!!pe.seatLocked,[o,z]=S(()=>s?pe.conversationSeats!==!1:ci(di()));return d("label",{className:"mp-chk mp-seat",title:s?"由宿主 profile 配置指定，要改请改 profile":"关「命理·问」，重启生效"},d("input",{type:"checkbox",checked:o,disabled:s,onChange:()=>{z(!o);try{window.localStorage.setItem("metaphysics.conversationSeats",o?"off":"on")}catch{}}}),o?" 对话入口：开":" 对话入口：关")}function bs(){const[s,o]=S("ziwei"),[z,X]=S(!1),Y=Kn(s);da(()=>{Y.current=s},[s]);const[W,Q]=S("1990-05-12"),[ee,he]=S("14:30"),[ve,_e]=S(!1),[Se,Ne]=S("female"),[_,H]=S(""),[D,I]=S("1992-08-15"),[V,$e]=S("10:00"),[qe,Ee]=S("female"),[ya,a]=S(""),[oa,$t]=S("bazi"),[Xe,kt]=S(!1),[Va,It]=S("1990-01-01"),[Qe,Oe]=S("12:00"),[Me,Bt]=S("male"),[_a,Wa]=S(""),[Ja,Gt]=S("chaibu"),[Ea,wa]=S(!0),[hn,Qa]=S(()=>{try{return window.localStorage.getItem("dsh-metaphysics/nudge-off")==="1"}catch{return!1}}),[$a,ka]=S(!0),[Ut,Zt]=S("same-day"),[Pa,et]=S(!1),[ma,Kt]=S(""),[Oa,Ve]=S(""),[Yt,Ha]=S(null),[,xn]=S(0);da(()=>{const t=g=>{if(!g.ctrlKey||!g.shiftKey||String(g.key||"").toLowerCase()!=="d")return;const w=window.__MPCompose;!w||!w.setDev||!w.devOn||(g.preventDefault(),w.setDev(!w.devOn()),xn(j=>j+1))};return window.addEventListener("keydown",t),()=>window.removeEventListener("keydown",t)},[]);const[at,tt]=S({}),[Ra,zt]=S(null),[nt,jt]=S([{year:"2019",kind:"career"},{year:"2022",kind:"love"}]),[ua,it]=S(null),[qt,st]=S("开业"),[ga,ot]=S("30"),[za,Xt]=S(""),[fa,Vt]=S(""),[ke,ja]=S("solar2lunar"),[Da,qa]=S(""),[rt,Wt]=S(!1),[Ze,Fa]=S("time"),[Sa,pt]=S(""),[Ia,Jt]=S(""),[ea,Ma]=S(""),[ra,Qt]=S(()=>new Array(Et().total).fill(null)),[vn,en]=S(0),[Ba,yn]=S(null),[lt,an]=S(()=>new Array(un).fill(null)),[wn,tn]=S(0),[Ga,St]=S("60"),[De,dt]=S("natal"),[Fe,Ua]=S("9"),[Na,ct]=S("子"),[Za,nn]=S("午"),[Ke,Mt]=S("assess"),[mt,sn]=S("李"),[Ka,e]=S(""),[n,i]=S("6"),[l,r]=S(!1),[c,m]=S(""),[p,u]=S(null),[b,x]=S(!1),[y,k]=S(""),[L,N]=S(""),[O,le]=S(null);da(()=>{const t=document.querySelector(".mp-panel");if(!t)return;const g=!!p&&!b&&s!=="guanyin";t.classList.toggle("mp-locked",g),T&&T.lockParams&&T.lockParams(t,g)},[p,b,s]);const[B,R]=S(()=>Zi()),[ne,J]=S(()=>Pt(Wn)==="flat"?"flat":"group"),[E,re]=S(()=>{const t=Pt(Vn);return Array.isArray(t)?t:[]}),[ae,Ae]=S({}),[je,K]=S(null),[fe,se]=S(()=>T.profilesLoad()),[$,q]=S(null),[M,me]=S(""),[oe,de]=S(""),[ze,f]=S(""),[Z,G]=S(!1),[te,xe]=S("three"),[ye,F]=S(""),[we,We]=S("general");function Ge(){return ma.trim()||(p&&(ca(p.kind)||p.kind==="guanyin")?String(ye||"").trim():"")}da(()=>{p&&p.r&&(sa.r=p.r,sa.q=Ge(),sa.it=p.it||null);const t=p&&p.it;t&&t.error&&!Lt.has(t.errorId||t.error)&&(Lt.size>40&&Lt.clear(),Lt.add(t.errorId||t.error),console.warn("[metaphysics] 解读未生成 "+(t.errorId||""),t.error))},[p,ma,ye]);const[Aa,La]=S(null),[Ca,ut]=S(Pt(Xn)===!0),[$n,v]=S(!1),[C,ge]=S("time"),[ue,Ie]=S(""),[Ce,Be]=S(""),[gt,ft]=S(""),[kn,bt]=S(""),[zn,on]=S({birth:null,cast:null}),ks=ia.find(t=>t.k===s)||ia[0],Nt=s==="bazi"||s==="ziwei"||s==="hepan"||s==="trend"||s==="fengshui"||s==="name",aa=Ft(s),mi=!(s==="meihua"&&C==="number"),ui=s!=="tarot"&&s!=="mbti"&&s!=="constitution"&&s!=="guanyin"&&mi,gi=ui&&aa!=="date",xo=gi,Re=async(t,g,w,j)=>{const h=t||s,ie=w||C,be=h==="bazi"||h==="trend",Pe=j&&typeof j.hourUnknown=="boolean"?j.hourUnknown:ve,Le=g||(be&&Pe?{date:W,time:"12:00"}:{date:W,time:ee}),ta=j&&j.gender?j.gender:Se,ba=j&&typeof j.address=="string"?j.address:_,na=j&&typeof j.trueSolar=="boolean"?j.trueSolar:Ea,xt=j&&typeof j.lateZi=="boolean"?j.lateZi:$a,Ci=j&&typeof j.lines=="string"?j.lines:c,vt=j&&typeof j.question=="string"?j.question:ye,An=Xa(),Ti=++Ue,Ya=()=>Ti!==Ue;le(null),f("");try{let Ta=0,_i=null;G(!0);try{await wt(h);const P=window.__MP_LAST_LOAD;Ta=P&&typeof P.ms=="number"?P.ms:Xa()-An,_i=P&&typeof P.cached=="boolean"?P.cached:null}catch(P){if(Ya())return;de(P&&P.message?P.message:String(P)),u(null);return}finally{Ya()||G(!1)}if(Ya())return;const Ln=`${Le.date}T${Le.time}`,A={system:h};if(A.shadow=h!=="mbti"&&h!=="constitution"&&h!=="guanyin",A.trace=h==="liuyao"||h==="bazi"||h==="ziwei"||h==="qimen"||h==="daliuren",h!=="tarot"&&h!=="guanyin"&&(A.datetime=Ln),h==="bazi"||h==="ziwei"||h==="hepan"||h==="trend"){if(A.gender=ta,A.trueSolar=na,ba.trim()){A.address=ba.trim();try{const P=await U.geocodeAddress(A.address,{online:l});P&&typeof P.lon=="number"&&(A.longitude=P.lon,A.geo=P)}catch(P){console.error("[metaphysics] 地址解析失败，退回内置表",P)}if(Ya())return}(h==="bazi"||h==="ziwei")&&(A.cross=Pa),A.lateZi=xt,be&&Pe&&(A.hourUnknown=!0)}if(h==="liuyao"){const P=Ye.parseLines(Ci);P.lines?A.lines=P.lines:P.warning&&f(P.warning)}if(h==="qimen"&&(A.juMethod=Ja,A.lateZiHourMode=Ut,A.direction=we),h==="bazi"&&(A.verifyPast=6),h==="zeri"){A.startDate=Le.date,A.task=qt,A.days=Number(ga)||30,za&&(A.shengXiao=za);const P=fa.split(/[,，、\s]+/).filter(Boolean);P.length&&(A.candidates=P)}if(h==="xiaoliuren")if(A.mode=Ze,Ze==="number"){const P=[Sa,Ia,ea].map(la=>String(la??"").trim());if(P.some(la=>la===""||!Number.isFinite(Number(la)))){de("报数起课要三个数，1 到 99 随口报就行，比如 7、13、29。"),u(null);return}A.num1=Number(P[0]),A.num2=Number(P[1]),A.num3=Number(P[2])}else{A.date=Le.date;const P=Number(String(Le.time).split(":")[0]);A.hour=Number.isFinite(P)?P:12}if(h==="mbti"){delete A.datetime;const P=ra.slice();for(;P.length&&P[P.length-1]==null;)P.pop();P.length&&(A.answers=P)}if(h==="constitution"&&(delete A.datetime,A.answers=lt.slice()),h==="trend"&&be&&Pe&&(A.hourUnknown=!0),h==="trend"&&(A.toAge=Number(Ga)||60),h==="fengshui"&&(A.action=De,De==="natal"?A.gender=ta:(A.sitting=Na,A.facing=Za,delete A.datetime,De==="xuankong"&&(A.period=Number(Fe)||9))),h==="name"){if(A.action=Ke,A.surname=mt.trim(),!A.surname||Ke==="assess"&&!Ka.trim()){de(Ke==="assess"?"起名要先填姓和名，一个字也行。":"起名要先填姓。"),u(null);return}Ke==="generate"?(A.gender=ta,A.limit=Number(n)||6,A.trueSolar=na,A.lateZi=xt):(A.givenName=Ka.trim(),(!Le.date||!Le.time)&&delete A.datetime)}if(h==="convert")if(A.system="convert",ke==="lunar2solar"){const P=/^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(Da).trim());if(!P){de("农历日期要按「年-月-日」填，例如 2026-9-17；闰月单独勾选。"),u(null);return}A.mode="lunar2solar",A.lunarYear=Number(P[1]),A.lunarMonth=Number(P[2]),A.lunarDay=Number(P[3]),A.isLeapMonth=rt,delete A.datetime}else A.mode="solar2lunar";if(h==="tarot"&&(A.spread=te),h==="guanyin"){const P=j&&j.draw;P?(P.seed!==void 0&&(A.seed=P.seed),P.except!==void 0&&(A.except=P.except),P.no!==void 0&&(A.no=P.no)):(A.seed=Date.now()+Math.random(),p&&p.kind==="guanyin"&&p.r&&p.r.slip&&(A.except=p.r.slip.no)),vt.trim()&&(A.question=vt.trim())}if(h==="hepan"&&(A.chart=oa,A.partner={datetime:`${D}T${V}`,gender:qe,address:ya.trim()||void 0,trueSolar:na},Xe&&(A.partner2={datetime:`${Va}T${Qe}`,gender:Me,address:_a.trim()||void 0,trueSolar:na})),ca(h)){if(!vt.trim()){de("请先填写「所问之事」——一句话即可，例如：今年是否适合换工作？"),v(!0),u(null);return}v(!1),A.question=vt.trim(),h==="liuyao"&&(A.direction=we)}if(h==="meihua"&&(A.mode=ie,ie==="number")){if(ue.trim()===""||Ce.trim()===""){de("数字起卦需要填两个数（第一个数定上卦、第二个数定下卦）。"),u(null);return}if(A.upper=Number(ue),A.lower=Number(Ce),!Number.isFinite(A.upper)||!Number.isFinite(A.lower)){de("两个数都要是数字，例如 17 和 29。"),u(null);return}gt!==""&&(A.changing=Number(gt))}h==="trend"&&!A.asOf&&Ye.todayStamp&&(A.asOf=Ye.todayStamp());const Ei=os(`${ns}|${JSON.stringify(A)}`),dn=h==="guanyin"?null:rs(Ei);if(dn&&dn.result&&dn.result.kind===h){if(Ya())return;fn.cacheHits++,u(dn.result),x(!1),le({engineMs:Ta,computeMs:0,cached:!0,totalMs:Xa()-An,renderMs:null}),Ha(null),zt(null),tt({}),it(null),de(""),bt("");return}const lo=Xa();fn.computeHits++;const pa=U.compute(A),co=Xa()-lo;let Cn=null;try{Cn=T.shadowTrack?T.shadowTrack(pa):null}catch{Cn=null}let Tn=null;if(h==="bazi"&&!Pe){if(!U.buildChenggu){try{await wt("chenggu")}catch{}if(Ya())return}if(U.buildChenggu)try{Tn=U.buildChenggu({year:Number(Le.date.slice(0,4)),month:Number(Le.date.slice(5,7)),day:Number(Le.date.slice(8,10)),hour:Number(Le.time.slice(0,2)),minute:Number(Le.time.slice(3,5)),lateZi:xt})}catch{Tn=null}}let _n=null;if(h==="bazi"&&U.buildMarriage)try{_n=U.buildMarriage(pa)}catch{_n=null}let En=null;if(h==="bazi"&&U.buildFacets)try{En=U.buildFacets(pa)}catch{En=null}let Pn=null;if(h==="bazi")try{Pn=U.compute({system:"trend",datetime:Ln,gender:ta,toAge:100,trueSolar:na,lateZi:xt,...Ye.todayStamp?{asOf:A.asOf||Ye.todayStamp()}:{},...A.dst!==void 0?{dst:A.dst}:{},...A.address?{address:A.address}:{},...typeof A.longitude=="number"?{longitude:A.longitude}:{},...A.geo?{geo:A.geo}:{}})}catch{Pn=null}let On=null;if(U.caliberCompare)try{On=U.caliberCompare(A)}catch{On=null}const mo=ca(h)||h==="qimen"?{question:ca(h)?vt.trim():"",direction:we}:void 0,Te=U.interpret?U.interpret(pa,mo):null;if(Te&&pa.cross&&U.crossSection&&(Te.sections=[...Te.sections||[],U.crossSection(pa.cross)]),Te&&h==="bazi"&&U.buildFullRead)try{let P=null;try{P=U.compute({system:"ziwei",datetime:Ln,gender:ta,trueSolar:na})}catch{P=null}Te.fullRead=U.buildFullRead(pa,{zw:P,editions:"both"}),typeof window<"u"&&window.__MP_DBG&&console.info("[mp-fr]",JSON.stringify({pl:Te.fullRead&&typeof Te.fullRead.platesPlain,len:Te.fullRead&&Te.fullRead.platesPlain?Te.fullRead.platesPlain.length:-1,ed:Te.fullRead&&Te.fullRead.editions,pc:Te.fullRead&&Te.fullRead.plateCount}))}catch{Te.fullRead=null}if(Te&&h==="ziwei"&&U.buildZiweiFullRead)try{Te.fullRead=U.buildZiweiFullRead(pa,{editions:"both"})}catch{Te.fullRead=null}const uo=Ft(h)==="cast"&&(h!=="meihua"||ie==="time"),Pi={kind:h,r:pa,it:Te,at:Le,timed:uo,trend:Pn,caliber:On,shadowDiff:Cn,chenggu:Tn,marriage:_n,life:En,gender:ta,address:ba,trueSolar:na,lateZi:xt};u(Pi),x(!1),h!=="guanyin"&&ps(Ei,{result:Pi,at:Date.now()});const Oi=P=>{typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>P>1?Oi(P-1):Hi()):setTimeout(Hi,0)},Hi=()=>{Ti===Ue&&le({engineMs:Ta,computeMs:co,cached:_i,totalMs:Xa()-An,renderMs:null})};if(Oi(2),Ha(null),zt(null),tt({}),it(null),de(""),bt(""),h!=="tarot"&&h!=="guanyin"&&h!=="mbti"&&h!=="constitution"){const P=!!(be&&Pe),la={kind:h,date:Le.date,time:P?"":Le.time,hourUnknown:P,gender:ta,address:ba,trueSolar:na,lateZi:xt,lines:h==="liuyao"?Ci:"",question:ca(h)?vt.trim():"",direction:we,spread:te,mhMode:ie,upper:ue,lower:Ce,changing:gt,...h==="qimen"?{qimenRule:Ja,qLateZi:Ut}:{},...h==="zeri"?{task:qt,days:ga,shengXiao:za,zCand:fa}:{},...h==="xiaoliuren"?{xlrMode:Ze,num1:Sa,num2:Ia,num3:ea}:{},...h==="trend"?{toAge:Ga}:{},...h==="fengshui"?{fsMode:De,fsPeriod:Fe,sitting:Na,facing:Za}:{},...h==="name"?{nnMode:Ke,surname:mt,givenName:Ka,limitN:n}:{},...h==="convert"?{convMode:ke,lunarDate:Da,leapMonth:rt}:{},...h==="hepan"?{hpChart:oa,partnerDate:D,partnerTime:V,partnerGender:qe,partnerAddress:ya,thirdOn:Xe,p2Date:Va,p2Time:Qe,p2Gender:Me,p2Address:_a}:{},label:Yi(h,pa),at:Date.now()};R(go=>{const Ri=[la,...go.filter(fo=>!Ki(fo,la))].slice(0,20);return Zn(Ri),Ri}),h!=="tarot"&&h!=="guanyin"&&h!=="mbti"&&h!=="constitution"&&(sa.entry=la),Mi(!1)}}catch(Ta){if(Ya())return;de(Ta&&Ta.message?Ta.message:String(Ta)),u(null)}},zs=async t=>{const g=Ft(t),w=++Ue;if(de(""),t==="mbti"){f(""),G(!0);try{await wt(t)}catch(h){w===Ue&&de(h&&h.message?h.message:String(h))}finally{w===Ue&&G(!1)}if(w!==Ue)return;o(t),ra.filter(h=>h!=null).length>=ha?Re(t):u(null);return}if(t==="constitution"){f(""),G(!0);try{if(await wt(t),w===Ue&&!Ba){const h=U.compute({system:"constitution"});h&&h.paper&&yn(h)}}catch(h){w===Ue&&de(h&&h.message?h.message:String(h))}finally{w===Ue&&G(!1)}if(w!==Ue)return;o(t),lt.filter(h=>h!=null).length>=xa?Re(t):u(null);return}if(o(t),t==="guanyin"){u(null);return}if(g==="none"){Re(t);return}const j=zn[g]||(g==="cast"||g==="date"?bn():{date:ti.date,time:ti.time});Q(j.date),he(j.time),Re(t,j)},js=t=>{ia.some(g=>g.k===t)&&re(g=>{const w=(g||[]).filter(h=>h&&h.tab&&h.tab!==t),j=[{tab:t,at:Date.now()}].concat(w).slice(0,Jn);return Ot(Vn,j),j})},fi=t=>{const g=t==="flat"?"flat":"group";J(g),Ot(Wn,g)},rn=t=>{js(t),zs(t)},qs=()=>{const t=!Ca;ut(t),Ot(Xn,t)},Ss=t=>{rn(t)},Ms=t=>{Q(t),aa!=="none"&&on(g=>Object.assign({},g,{[aa]:{date:t,time:ee}}))},Ns=t=>{he(t),aa!=="none"&&on(g=>Object.assign({},g,{[aa]:{date:W,time:t}}))},vo=()=>{const t=bn();Q(t.date),he(t.time),aa!=="none"&&on(g=>Object.assign({},g,{[aa]:null})),Re(s,t)},ht=()=>{if(s==="mbti"){const t=ra.filter(g=>g!=null).length;if(t<ha){f(`先答满 ${ha} 题再看结果（现答 ${t} 题，还差 ${ha-t} 题）。`);return}Re(s);return}if(s==="constitution"){const t=lt.filter(g=>g!=null).length;if(t<xa){f(`先答满 ${xa} 题再看结果（现答 ${t} 题，还差 ${xa-t} 题）。`);return}Re(s);return}if(aa==="cast"&&!zn[aa]){const t=bn();Q(t.date),he(t.time),Re(s,t);return}Re(s)},bi=()=>{if(z)return;if(!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion:reduce)").matches)){ht();return}X(!0),window.setTimeout(()=>{X(!1),(Y.current==="qian"||Y.current==="guanyin")&&ht()},1050)},As=()=>{const t={date:"1990-05-12",time:"14:30"};o("bazi"),Ne("male"),H("河北石家庄"),on(g=>Object.assign({},g,{birth:t})),Q(t.date),he(t.time),Re("bazi",t,null,{gender:"male",address:"河北石家庄"})},hi=t=>{ge(t),Re(s,{date:W,time:ee},t)},Ls=()=>!!(window.matchMedia&&window.matchMedia("(max-width: 640px)").matches),jn=()=>Aa===null?Ls():Aa,pn=(t,g,w)=>{if(!g)return;const j=ie=>{t.textContent=ie?"已复制":"复制失败",setTimeout(()=>{t.textContent=w},1400)},h=()=>{try{const ie=document.createElement("textarea");ie.value=g,ie.setAttribute("readonly",""),ie.style.position="fixed",ie.style.opacity="0",document.body.appendChild(ie),ie.select();const be=!!(document.execCommand&&document.execCommand("copy"));return document.body.removeChild(ie),be}catch{return!1}};try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(g).then(()=>j(!0),()=>j(h()));return}}catch{}j(h())},Cs=t=>pn(t,t.getAttribute("data-shadow-copy")||"","复制 ID"),Ts=t=>pn(t,t.getAttribute("data-handle-copy")||"","复制句柄"),_s=t=>{const g=t.closest(".mp-trace-layer")||document.getElementById("mp-trace-layer"),w=g&&g.querySelector("[data-trace-md]");pn(t,w?w.value:"","复制 Markdown")},Es=()=>{try{return String(location.href).split("#")[0]}catch{return""}},Ps=()=>{if(!p||!p.r)return null;try{return U.askPackages?U.askPackages(p.r,{question:Ge(),interpret:p.it,base:Es()}):null}catch{return null}},xi=[["full","复制提问","完整提问：盘面摘要 + 阅读层次 + 回答骨架，粘进任何对话窗都能用"],["brief","复制精简","一句话版：体系 + 盘号 + 你的问题，够助手认出是哪张盘"],["structured","复制参数","结构化参数（JSON）：助手可直接照 args 调 compute，不必解析自然语言"],["link","复制深链","深链：把这张盘的参数编进链接，打开即还原同一张盘（换台机器、发给朋友都行）"]],Os=(t,g)=>{const w=Ps();if(!w){Ve("还没有可以复制的盘：先排一张。");return}const j=t==="link"?w.link:w[t];if(!j){Ve(t==="link"?"这张盘没拿到盘号（随机抽牌只复现参数、不复现牌面），深链做不出来；用「复制提问」那一档。":"这一档暂时是空的，换一档试试。");return}pn(g,j,xi.find(h=>h[0]===t)[1]),t==="link"&&Ve("深链已复制：打开就还原这张盘，也可以直接发给别人。链接里是编码不是加密，别公开贴。")},Hs=()=>{const t=document.getElementById("mp-trace-layer");if(!t)return;t.classList.add("open"),t.setAttribute("aria-hidden","false");const g=t.querySelector("[data-trace-close]");g&&g.focus&&g.focus()},vi=()=>{const t=document.getElementById("mp-trace-layer");if(!t)return;t.classList.remove("open"),t.setAttribute("aria-hidden","true");const g=document.querySelector("[data-trace-open]");g&&g.focus&&g.focus()},Rs=t=>{if(t.target&&t.target.closest?t.target.closest("[data-lq-again]"):null){ht();return}const w=t.target&&t.target.closest?t.target.closest("[data-shadow-copy]"):null;if(w){Cs(w);return}const j=t.target&&t.target.closest?t.target.closest("[data-handle-copy]"):null;if(j){Ts(j);return}if(t.target&&t.target.closest?t.target.closest("[data-trace-open]"):null){Hs();return}const ie=t.target&&t.target.closest?t.target.closest("[data-trace-copy]"):null;if(ie){_s(ie);return}if(t.target&&t.target.closest?t.target.closest("[data-mp-askcopy]"):null){Is();return}if(t.target&&t.target.closest?t.target.closest("[data-trace-close]"):null){vi();return}const Le=t.target&&t.target.closest?t.target.closest(".mp-it-head"):null;if(!Le)return;const ta=Le.closest(".mp-it");if(!ta)return;const ba=!ta.classList.contains("folded");ta.classList.toggle("folded",ba),Le.setAttribute("aria-expanded",ba?"false":"true");const na=Le.querySelector(".mp-it-hint");na&&(na.textContent=ba?"点击展开":"点击收起"),La(ba)},yi=(t,g)=>{if(!p||!(ca(s)||s==="qimen"))return;const w={question:ca(s)?(g===void 0?ye:g).trim():"",direction:t===void 0?we:t},j=U.interpret?U.interpret(p.r,w):null;let h=p.r;if((s==="liuyao"||s==="qimen")&&h&&h.trace&&U.buildTrace)try{const ie=s==="liuyao"?U.buildTrace(h,{direction:w.direction,gender:h.useGod&&h.useGod.gender||"male",refresh:!0}):U.buildTrace(h,{direction:w.direction});ie&&(h=Object.assign({},h,{trace:ie}))}catch{}u(Object.assign({},p,{r:h,it:j}))},Ds=t=>{if(!t||!t.timed||!t.at)return"";const g=/^\d{4}-\d{2}-\d{2}$/.test(String(t.at.date))?t.at.date:"",w=/^\d{2}:\d{2}(:\d{2})?$/.test(String(t.at.time))?String(t.at.time).slice(0,5):"";return!g||!w?"":`<div class="mp-cast">起卦时刻：<b>${g} ${w}</b>　（来自你的本机时间，点「此刻」可重新取当下）</div>`},Fs=()=>{try{const t=p&&p.r?U.renderText?U.renderText(p.r):p.r.summary||"":"";if(!t)return;const g=()=>{try{const j=document.createElement("textarea");j.value=t,j.setAttribute("readonly",""),j.style.cssText="position:fixed;left:-9999px;top:0",document.body.appendChild(j),j.select();const h=!!(document.execCommand&&document.execCommand("copy"));return j.remove(),h}catch{return!1}},w=j=>bt(j?"已复制":"复制失败");if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(()=>w(!0),()=>w(g()));return}w(g())}catch{bt("复制失败")}},Is=()=>{if(!p||!p.r||!window.Engine||!window.Engine.buildEventPrompt)return;const t=Ye&&Ye.kindOfDirection?Ye.kindOfDirection(we):"other";let g;try{g=window.Engine.buildEventPrompt(p.r,{question:(ye||"").trim(),kind:t,gender:Se,timeKnown:!0})}catch{g=null}g&&g.text&&navigator.clipboard.writeText(g.text).then(()=>bt("已复制问事提示"),()=>bt("复制失败"))},wi=()=>{if(!(!p||!p.r)){if(!ma.trim()){f("先写一句要问的，再点追问");return}try{Ha(U.followup?U.followup(p.r,ma.trim()):null)}catch(t){Ha({question:ma.trim(),ok:!1,answer:"追问失败："+(t&&t.message?t.message:t),evidence:[],confidence:"弱"})}}},$i=()=>{if(!(!p||!p.r))try{const t=U.askPrompt?U.askPrompt(p.r,{question:Ge(),interpret:p.it}):null,g=t&&t.text?t.text:String(p.r.summary||"");if(pi(g)){Ve("已发到对话窗，往下看回复。");return}const w="（"+ni()+"）";navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(g).then(()=>Ve("对话输入框还没就绪"+w+"，已复制提问；粘进对话窗回车即可。"),()=>Ve("对话输入框还没就绪"+w+"，复制也没成功；先点「复制文字结果」再贴。")):Ve("对话输入框还没就绪"+w+"；先点「复制文字结果」再贴进对话窗。")}catch(t){Ve("发到对话窗失败："+(t&&t.message?t.message:t))}},Bs=()=>{const t=[],g=window.__MP_VER||"未知";t.push("# 命理插件反馈"),t.push(""),t.push("## 我遇到的情况"),t.push(""),t.push("（在这里写一句就好：哪里不对 / 读不懂哪一段 / 算得和别人不一样 / 想加什么。下面这些是自动带的复现信息，不用改。）"),t.push(""),t.push("## 复现信息"),t.push(""),t.push("- 插件版本：v"+g);{const be=Number(window.__MP_UNRELEASED)||0;be&&t.push("- 未发版改动："+be+" 项（版本号未变，说明这份产物比 v"+g+" 新）")}const w=ia.find(be=>be.k===s)?.label||s;if(t.push("- 体系："+w+(w===s?"":"（"+s+"）")),ye&&t.push("- 所问之事："+ye),we&&we!=="general"){const be=(Array.isArray(U.DIRECTIONS)?U.DIRECTIONS:[]).find(Pe=>Pe.key===we);t.push("- 询问方向："+(be?be.label:we))}t.push(""),t.push("### 输入"),t.push(""),t.push("```");const j=Ft(s);s!=="tarot"&&s!=="mbti"&&s!=="constitution"&&!(s==="meihua"&&C==="number")&&(t.push(`日期：${W}`),j!=="date"&&t.push(`时刻：${ve?"（未知，按三柱排）":ee}`),j==="birth"&&(t.push(`性别：${Se==="male"?"男":"女"}`),_&&t.push(`出生地：${_}`),t.push(`真太阳时：${Ea?"开":"关"}　晚子时换日：${$a?"开":"关"}`)),s==="qimen"&&t.push(`奇门取局：${Ja}`),Pa&&t.push("交叉验证：开"));const ie={合盘:()=>{t.push(`对方：${D} ${V} ${qe==="male"?"男":"女"}${ya?" "+ya:""}（${oa} 盘）`),Xe&&t.push(`第三方：${Va} ${Qe} ${Me==="male"?"男":"女"}${_a?" "+_a:""}`)},择日:()=>{t.push(`事项：${qt}　起算：${W}　天数：${ga}${za?"　属相："+za:""}${fa?"　候选日："+fa:""}`)},起名:()=>{t.push(`姓：${mt||"（未填）"}　名：${Ka||"（未填）"}　模式：${Ke}${Ke==="generate"?"　候选数："+(n||"默认"):""}`)},公农历:()=>{t.push(`模式：${ke}${Da?"　农历输入："+Da:""}${rt?"（闰月）":""}`)},小六壬:()=>{t.push(`模式：${Ze}${Ze==="number"?`　报数：${Sa}/${Ia}/${ea}`:""}`)},风水:()=>{t.push(`动作：${De}${De==="natal"?"":`　坐：${Na}　向：${Za}`}${De==="xuankong"?`　运：${Fe}`:""}`)}};if(ie[w]&&ie[w](),t.push("```"),t.push(""),oe&&(t.push("### 报错原文"),t.push(""),t.push("```"),t.push(String(oe)),t.push("```"),t.push("")),p&&p.r){t.push("### 结果摘要（引擎原文，前 40 行）"),t.push(""),t.push("```");const be=String(p.r.summary||(U.renderText?U.renderText(p.r):"")||"");t.push(be.split(`
`).slice(0,40).join(`
`)),t.push("```"),p.r.handle&&(t.push(""),t.push("盘号（可据此复现同一张盘）：`"+p.r.handle+"`"))}else t.push("### 结果摘要"),t.push(""),t.push("（这次没有生成盘面——如果是在排盘过程中出错，上面的「报错原文」就是关键。）");return t.push(""),t.push("## 联系渠道"),t.push(""),t.push("- GitHub issue：https://github.com/xuanfu-web/dsh-metaphysics/issues"),t.push("- 邮件：1129440028@qq.com"),t.push("- 腾讯频道：https://pd.qq.com/s/Nb18ikqqfl"),t.push("  （排盘求助 / 命例交流 / 功能与bug / 术语与依据，贴图贴盘都比邮件方便）"),t.push("- 微信群：dsh-metaphysics"),t.join(`
`)},ki=()=>{const t=Bs();try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(()=>{k("已复制"),N("粘到 issue / 邮件 / 群里即可")}).catch(()=>{k("复制失败"),N("可改用「存 .md」或手动选中")});else{const g=document.createElement("textarea");g.value=t,g.style.cssText="position:fixed;left:-9999px;top:0",document.body.appendChild(g),g.select();const w=document.execCommand&&document.execCommand("copy");g.remove(),k(w?"已复制":"复制失败"),N(w?"粘到 issue / 邮件 / 群里即可":"可改用「存 .md」或手动选中")}}catch{k("复制失败"),N("可改用「存 .md」")}setTimeout(()=>{k(""),N("")},4e3)},Gs=()=>{try{ki()}catch{}const t=encodeURIComponent("[反馈] "+(ia.find(g=>g.k===s)?.label||s)+(oe?"：报错":"：使用问题"));try{window.open("https://github.com/xuanfu-web/dsh-metaphysics/issues/new?title="+t,"_blank","noopener")}catch{N("浏览器拦了弹窗，请手动打开 GitHub issues")}},Us=()=>{if(!(!p||!p.r))try{const t=U.renderText?U.renderText(p.r):p.r.summary||"",g=new Blob([t],{type:"text/markdown;charset=utf-8"}),w=document.createElement("a");w.href=URL.createObjectURL(g),w.download=`烛微命盘报告-${p.r.system}.md`,document.body.appendChild(w),w.click(),w.remove(),setTimeout(()=>URL.revokeObjectURL(w.href),2e3)}catch(t){console.error("[metaphysics] 导出失败",t)}},Zs=async()=>{if(!p||!p.r){f("还没有可导出的结果，先排一次盘");return}if(!T||typeof T.summaryCardPNG!="function"){f("当前宿主缺少长图组件，可以改用「存 PDF」");return}f("正在生成长图…");let t="";try{t=T.summaryCardPNG(p.r,p.it)}catch{t=""}if(!t){const j=T.summaryCardPNG.lastError?"："+T.summaryCardPNG.lastError:"";f("长图生成失败"+j+"；可以先点「存 PDF」");return}const g=`烛微命盘摘要-${p.r.system}.png`;let w;try{w=typeof T.saveDataURL=="function"?await T.saveDataURL(t,g):{ok:!1,how:"",reason:"当前版本缺少保存组件"}}catch(j){w={ok:!1,how:"",reason:j&&j.message||String(j)}}if(w.ok){w.how==="desktop"||w.how==="picker"?f(`已保存：${w.path?w.path:g}`):f(`已交给下载：${g}；没看到文件就再点一次，或用「存 PDF」`);return}if(w.how==="window"){f("宿主没有下载通道，已在新窗口打开图片，右键「图片另存为」即可");return}if(w.how==="cancel"){f("已取消保存");return}f("长图保存失败："+(w.reason||"未知原因")+"；可以改用「存 PDF」")},Ks=async()=>{if(!p||!p.r)return;const t=p.at||{},g=Object.assign({},p,{date:t.date||p.date||"",time:t.time||p.time||"",gender:p.gender||Se}),w=h=>{try{h.open(g)}catch(ie){f("PDF 预览打开失败："+(ie&&ie.message?ie.message:String(ie)))}};if(await(async()=>{const h=g.it;if(h&&(!h.overview&&h.fullRead&&h.fullRead.overview&&(h.overview=h.fullRead.overview),!h.overview))try{!window.__MP_OVERVIEW&&typeof He=="function"&&typeof He.async=="function"&&(Dt=Dt||He.async("./client.overview.js").catch(Pe=>{throw Dt=null,Pe}),await Dt);const ie=window.__MP_OVERVIEW;if(!ie||typeof ie.buildOverview!="function"||!g.r)return;let be=null;if(g.r.system==="bazi"&&window.Engine&&typeof window.Engine.compute=="function")try{be=window.Engine.compute({system:"ziwei",datetime:[g.date,g.time].filter(Boolean).join("T"),gender:g.gender,trueSolar:g.trueSolar!==!1})}catch{be=null}h.overview=ie.buildOverview({bazi:g.r,ziwei:be})}catch{}})(),window.__MP_REPORT&&typeof window.__MP_REPORT.open=="function"){w(window.__MP_REPORT);return}if(typeof He!="function"||typeof He.async!="function"){f("当前宿主不支持 PDF 预览；先点「存 .md」或「存长图」，或到网页版导出。");return}Ht||(Ht=He.async("./client.report.js").then(()=>{if(!window.__MP_REPORT||typeof window.__MP_REPORT.open!="function")throw new Error("报告模块未注册");return window.__MP_REPORT}).catch(h=>{throw Ht=null,h})),!Rt&&typeof He.async=="function"&&(Rt=He.async("./client.prose.js").catch(h=>{Rt=null,console.warn("[metaphysics] 长文层没取到",h)}),await Rt),Ht.then(w,h=>{f("PDF 预览加载失败："+(h&&h.message?h.message:String(h))+"；可先存 .md。")})},zi={fontSize:12,padding:"5px 12px"},Ys=()=>{!p||!p.r||!p.r.past||zt(U.verifyFit?U.verifyFit(p.r.past.rows,at):null)},Xs=()=>{if(!(!p||p.kind!=="bazi"))try{const t=p.at||{date:W,time:ee},[g,w,j]=String(t.date).split("-").map(Number),[,h]=String(t.time).split(":").map(Number),ie=nt.filter(be=>Number(be.year)).map(be=>({year:Number(be.year),kind:be.kind}));it(U.rectifyBirth?U.rectifyBirth({base:{year:g,month:w,day:j,minute:Number.isFinite(h)?h:0},gender:p.gender||Se,events:ie,lateZi:typeof p.lateZi=="boolean"?p.lateZi:$a,trueSolar:typeof p.trueSolar=="boolean"?p.trueSolar:Ea,address:String(p.address||"").trim()||void 0}):{error:"当前客户端未加载生时校正模块"})}catch(t){it({error:t&&t.message?t.message:String(t)})}},ce=(t,g)=>d("label",{className:"mp-field"},d("span",{className:"mp-lbl"},t),g),ji=t=>{o(t.kind),t.date&&Q(t.date),t.time&&he(t.time),_e(!!t.hourUnknown),t.gender&&Ne(t.gender),H(t.address||""),typeof t.trueSolar=="boolean"&&wa(t.trueSolar),typeof t.lateZi=="boolean"&&ka(t.lateZi),m(t.lines||""),F(t.question||""),We(t.direction||"general"),xe(t.spread||{1:"one",3:"three",5:"five"}[t.count]||"three"),ge(t.mhMode||"time"),Ie(t.upper||""),Be(t.lower||""),ft(t.changing||""),t.kind==="qimen"&&(typeof t.qimenRule=="string"&&Gt(t.qimenRule),typeof t.qLateZi=="string"&&Zt(t.qLateZi)),t.kind==="zeri"&&(typeof t.task=="string"&&st(t.task),t.days!=null&&ot(String(t.days)),typeof t.shengXiao=="string"&&Xt(t.shengXiao),typeof t.zCand=="string"&&Vt(t.zCand)),t.kind==="xiaoliuren"&&(Fa(t.xlrMode==="number"?"number":"time"),t.num1!=null&&pt(String(t.num1)),t.num2!=null&&Jt(String(t.num2)),t.num3!=null&&Ma(String(t.num3))),t.kind==="trend"&&t.toAge!=null&&St(String(t.toAge)),t.kind==="fengshui"&&(typeof t.fsMode=="string"&&dt(t.fsMode),t.fsPeriod!=null&&Ua(String(t.fsPeriod)),typeof t.sitting=="string"&&ct(t.sitting),typeof t.facing=="string"&&nn(t.facing)),t.kind==="name"&&(typeof t.nnMode=="string"&&Mt(t.nnMode),typeof t.surname=="string"&&sn(t.surname),typeof t.givenName=="string"&&e(t.givenName),t.limitN!=null&&i(String(t.limitN))),t.kind==="convert"&&(typeof t.convMode=="string"&&ja(t.convMode),typeof t.lunarDate=="string"&&qa(t.lunarDate),typeof t.leapMonth=="boolean"&&Wt(t.leapMonth)),t.kind==="hepan"&&(t.hpChart&&$t(t.hpChart),typeof t.partnerDate=="string"&&I(t.partnerDate),typeof t.partnerTime=="string"&&$e(t.partnerTime),typeof t.partnerGender=="string"&&Ee(t.partnerGender),typeof t.partnerAddress=="string"&&a(t.partnerAddress),typeof t.thirdOn=="boolean"&&kt(t.thirdOn),typeof t.p2Date=="string"&&It(t.p2Date),typeof t.p2Time=="string"&&Oe(t.p2Time),typeof t.p2Gender=="string"&&Bt(t.p2Gender),typeof t.p2Address=="string"&&Wa(t.p2Address)),v(!1),K(t)},Vs=()=>{R([]),Zn([])},[Je,ln]=S(()=>{try{return T.casesLoad()}catch{return[]}}),[Ws,qi]=S(!1),[qn,Si]=S("all"),[Sn,Mi]=S(!1),Js=()=>{try{ln(T.casesLoad())}catch{}Si("all"),qi(!0)},Mn=()=>qi(!1),Qs=t=>t==="all"?Je.length:Je.filter(g=>g.status===t).length,Nn=qn==="all"?Je:Je.filter(t=>t.status===qn),eo=()=>{if(!sa.entry){f("这张盘没有可存的参数，重排一次再存。");return}try{const t=T.casesAdd(sa.entry);t&&t.ok?(ln(t.list),Mi(!0)):f("卦例没能存进本机（存储被禁用或已满），排盘不受影响。")}catch{f("卦例没能存进本机（存储被禁用或已满），排盘不受影响。")}},Ni=t=>{const g=t?T.casesExportMasked(Je):T.casesExport(Je);if(!g){f("还没有可导出的卦例");return}try{const w=new Blob([g],{type:"application/x-ndjson;charset=utf-8"}),j=URL.createObjectURL(w),h=document.createElement("a");h.href=j,h.download=t?`metaphysics-cases-masked-${new Date().toISOString().slice(0,10)}.jsonl`:`metaphysics-cases-${new Date().toISOString().slice(0,10)}.jsonl`,document.body.appendChild(h),h.click(),h.remove(),setTimeout(()=>{try{URL.revokeObjectURL(j)}catch{}},1e3),f(t?`已导出 ${Je.length} 条卦例（脱敏：去年份、时刻整点化、去出生地）`:`已导出 ${Je.length} 条卦例（JSONL）`)}catch(w){f("导出失败："+(w&&w.message?w.message:"当前环境不支持下载"))}},ao=t=>{const g=t.entry||{},w=new Date(t.at),j=h=>String(h).padStart(2,"0");return d("div",{key:t.id,className:"mp-case"},d("button",{className:"mp-case-main",onClick:()=>{ji(Object.assign({},g)),Mn()},title:[g.date,g.hourUnknown?"时辰未知":g.time,g.address].filter(Boolean).join(" ")||"点一下回填这组参数并重排"},d("b",null,T.profKindLabel(g.kind)),d("span",null,g.label||t.question||"—"),d("i",null,`${j(w.getMonth()+1)}-${j(w.getDate())} ${j(w.getHours())}:${j(w.getMinutes())}`)),d("select",{className:"mp-case-sel",value:t.status,title:"标应验状态",onChange:h=>ln(T.casesSetStatus(t.id,h.target.value))},T.CASE_STATUS.map(h=>d("option",{key:h,value:h},T.caseStatusLabel(h)))),d("button",{className:"mp-case-del",title:"删除这条",onClick:()=>ln(T.casesRemove(t.id))},"删"))},to=["bazi","ziwei","trend"],Ai=t=>{o(t.kind),Q(t.date),t.time&&he(t.time),_e(!!t.hourUnknown),t.gender&&Ne(t.gender),H(t.address||""),wa(t.trueSolar!==!1),ka(t.lateZi!==!1)},no=t=>{const g=T.profEvent(t.target);if(!g)return;const w=h=>fe.find(ie=>ie.id===h),j=t.currentTarget.querySelector(".mp-prof-name");if(me(""),g.action==="use"){const h=w(g.id);if(!h)return;if(!T.profUsable(h)){f("这张档案没有出生时刻，先补上时刻再存一次。");return}va="",se(T.profilesTouch(h.id)),Ai(h),Re(h.kind,{date:h.date,time:h.hourUnknown?"12:00":h.time},void 0,{gender:h.gender||void 0,address:h.address||"",hourUnknown:!!h.hourUnknown,trueSolar:h.trueSolar!==!1,lateZi:h.lateZi!==!1});return}if(g.action==="edit"){const h=w(g.id);if(!h)return;Ai(h),va=h.label,q(h.id);return}if(g.action==="cancel"){va="",q(null);return}if(g.action==="pin"){se(T.profilesPin(g.id));return}if(g.action==="del"){if(M!==g.id){me(g.id);return}se(T.profilesRemove(g.id)),$===g.id&&(va="",q(null)),f("已从本机删除这张档案卡（不影响已经排出来的盘）。");return}if(g.action==="put"){const h=$,ie=T.profFromForm({kind:s,date:W,time:ee,hourUnknown:ve,gender:Se,address:_,trueSolar:Ea,lateZi:$a},j?j.value:va,$||void 0);if(!ie){f("先填好出生日期（和时刻），再存档案。");return}const be=T.profilesPut(ie);if(!be.ok){f("档案没能存进本机（存储被禁用或已满），排盘不受影响。");return}se(be.list),va="",q(null),j&&(j.value=""),f(`${h?"已更新档案":"已存入我的命盘"}「${be.item.label}」。`)}},io=t=>{const g=t.target&&t.target.closest?t.target.closest(".mp-prof-name"):null;g&&(va=g.value)},so=t=>{const g=U.formOf?U.formOf(t):null;if(!g){Re("ziwei");return}const w=ia.some(Pe=>Pe.k===g.tab)?g.tab:"ziwei",j={date:g.date||W,time:g.time||ee},h=g.lines===void 0?void 0:Array.isArray(g.lines)?g.lines.join(" "):String(g.lines);g.date&&Q(g.date),g.time&&he(g.time),g.gender&&Ne(g.gender),typeof g.address=="string"&&H(g.address),typeof g.trueSolar=="boolean"&&wa(g.trueSolar),typeof g.lateZi=="boolean"&&ka(g.lateZi),h!==void 0&&m(h),g.question&&F(g.question),o(w);let ie=null;if(w==="guanyin"&&g.rest){ie={};for(const Pe of["no","seed","except"])g.rest[Pe]!==void 0&&(ie[Pe]=g.rest[Pe],delete g.rest[Pe]);Object.keys(ie).length||(ie=null)}const be=U.restNote?U.restNote(g):"";Ve(`已按深链还原：${t.label}${g.question?`｜${g.question}`:""}${be?`　${be}`:""}`),Re(w,j,void 0,{gender:g.gender,address:g.address,trueSolar:g.trueSolar,lateZi:g.lateZi,lines:h,question:g.question,draw:ie})};da(()=>{let t=!1;const g=Ue;return(async()=>{let w=null;try{await wt(s);const j=typeof location<"u"?String(location.href):"";j&&j.indexOf("mp=")>=0&&window.Engine&&window.Engine.parseAskLink&&(w=window.Engine.parseAskLink(j))}catch{w=null}if(!(t||Ue!==g)){if(w&&w.ok)try{so(w);return}catch{}Re("ziwei")}})(),()=>{t=!0}},[]),da(()=>{if(!je)return;const t=je.kind;K(null),Re(t)},[je]),da(()=>{const t=g=>{if(g.key!=="Escape")return;const w=document.getElementById("mp-trace-layer");w&&w.classList.contains("open")&&vi()};return document.addEventListener("keydown",t),()=>document.removeEventListener("keydown",t)},[]);const Li=(E||[]).filter(t=>t&&ia.some(g=>g.k===t.tab)).slice(0,Jn),oo=t=>(ia.find(g=>g.k===t)||{}).label||t,ro=({k:t,label:g,tip:w,wide:j})=>d("button",{key:t,type:"button",title:w,className:"mp-tool"+(j?" wide":"")+(s===t?" on":""),"data-tab":t,onClick:()=>rn(t)},d("b",null,g),d("span",null,w)),po=[d("div",{key:"profiles",className:"mp-profwrap",onClick:no,onInput:io,dangerouslySetInnerHTML:{__html:T.profilesHTML(fe,{editingId:$,armedDel:M,bar:to.indexOf(s)>=0?T.profilesBarHTML({editingId:$,name:va}):""})}}),d("section",{key:"start",className:"mp-start","aria-label":"选择要算的事"},d("div",{className:"mp-start-top"},d("div",{className:"mp-recent",hidden:Li.length===0},d("span",{className:"mp-recent-lbl"},"最近用过"),d("span",{className:"mp-recent-list"},Li.map(t=>d("button",{key:t.tab,type:"button",className:"mp-rc",onClick:()=>rn(t.tab)},oo(t.tab),d("i",null,ls(t.at)))))),d("div",{className:"mp-viewsw",role:"group","aria-label":"首屏视图"},d("button",{type:"button",className:ne==="group"?"on":"","aria-pressed":ne==="group"?"true":"false",onClick:()=>fi("group")},"分组"),d("button",{type:"button",className:ne==="flat"?"on":"","aria-pressed":ne==="flat"?"true":"false",onClick:()=>fi("flat")},"平铺"))),ne==="group"?d("div",{className:"mp-groups"},ts.map(t=>{const g=!!ae[t.title],w=Math.max(0,t.items.length-4);return d("section",{key:t.title,className:"mp-tgroup"+(g?" open":"")},d("div",{className:"mp-tgroup-head"},d("h2",null,t.title),d("p",null,t.hint)),d("div",{className:"mp-ttools"},t.items.map(ro),w>0?d("button",{key:"more",type:"button",className:"mp-tmore","aria-expanded":g?"true":"false",onClick:()=>Ae(j=>Object.assign({},j,{[t.title]:!g}))},g?"收起":`还有 ${w} 个`):null))})):null),d("div",{key:"tabs",className:"mp-tabs"+(ne==="flat"?"":" hide"),role:"tablist","aria-label":"命理体系"},ia.map(t=>d("button",{key:t.k,role:"tab","aria-selected":s===t.k?"true":"false",tabIndex:s===t.k?0:-1,className:"mp-tab"+(s===t.k?" on":""),onClick:()=>rn(t.k)},t.label))),d("div",{key:"head",className:"mp-panel"},gs({tab:s,open:Ca,onToggle:qs,onCast:Ss,onAsk:$i,hasResult:!!p}),d(fs),d("div",{className:"mp-row"},ui?ce(Nt?"出生日期（公历）":aa==="date"?"日期（公历）":"起卦日期（公历）",d(mn,{value:W,onChange:Ms,onInvalid:()=>f("日期请按「年-月-日」填写，例如 1990-05-12。")})):null,gi?ce(Nt?"出生时刻":"起卦时刻",d("input",{className:"mp-input",type:"time",value:ee,disabled:ve&&(s==="bazi"||s==="trend"),onChange:t=>Ns(t.target.value)})):null,s==="bazi"||s==="trend"?d("label",{className:"mp-chk",title:"不知道出生时辰时勾这里：不排时柱，起运按日估算，结果首行会写明"},d("input",{type:"checkbox",checked:ve,onChange:t=>_e(t.target.checked)})," 时辰未知"):null,Nt?ce("性别",d("select",{className:"mp-input",value:Se,onChange:t=>Ne(t.target.value)},d("option",{value:"female"},"女"),d("option",{value:"male"},"男"))):null,Nt?ce("出生地（省/市即可）",d("input",{className:"mp-input",placeholder:"如 河北石家庄 / 成都",value:_,onChange:t=>H(t.target.value)})):null,s==="bazi"||s==="ziwei"?d("label",{className:"mp-field mp-checks"},d("input",{type:"checkbox",checked:Pa,onChange:t=>et(t.target.checked)}),d("span",{className:"mp-lbl"},"八字 × 紫微 交叉验证")):null,s==="hepan"?ce("对方出生日期",d(mn,{value:D,onChange:I,onInvalid:()=>f("对方出生日期请按「年-月-日」填写，例如 1992-08-15。")})):null,s==="hepan"?ce("对方出生时刻",d("input",{className:"mp-input",type:"time",value:V,onChange:t=>$e(t.target.value)})):null,s==="hepan"?ce("对方性别",d("select",{className:"mp-input",value:qe,onChange:t=>Ee(t.target.value)},d("option",{value:"female"},"女"),d("option",{value:"male"},"男"))):null,s==="hepan"?ce("合盘方式",d("div",{className:"mp-seg"},d("button",{className:oa==="bazi"?"on":"",onClick:()=>$t("bazi")},"八字"),d("button",{className:oa==="ziwei"?"on":"",onClick:()=>$t("ziwei")},"紫微"))):null,s==="hepan"?ce("对方出生地（可空）",d("input",{className:"mp-input",placeholder:"如 四川成都",value:ya,onChange:t=>a(t.target.value)})):null,s==="hepan"?d("label",{className:"mp-field mp-checks"},d("input",{type:"checkbox",checked:Xe,onChange:t=>kt(t.target.checked)}),d("span",{className:"mp-lbl"},"三方合盘（加入第三人）")):null,s==="hepan"&&Xe?ce("第三方出生日期",d(mn,{value:Va,onChange:It,onInvalid:()=>f("第三方出生日期请按「年-月-日」填写，例如 1990-01-01。")})):null,s==="hepan"&&Xe?ce("第三方出生时刻",d("input",{className:"mp-input",type:"time",value:Qe,onChange:t=>Oe(t.target.value)})):null,s==="hepan"&&Xe?ce("第三方性别",d("select",{className:"mp-input",value:Me,onChange:t=>Bt(t.target.value)},d("option",{value:"female"},"女"),d("option",{value:"male"},"男"))):null,s==="hepan"&&Xe?ce("第三方出生地（可空）",d("input",{className:"mp-input",placeholder:"如 广东广州",value:_a,onChange:t=>Wa(t.target.value)})):null,s==="qimen"?d("fieldset",{key:"qmr",className:"mp-qmrule"},d("legend",{className:"mp-lbl"},"换局规则"),d("div",{className:"mp-qmopts",role:"radiogroup","aria-label":"奇门换局规则"},[["chaibu","拆补"],["chaoshen","超神接气"],["zhirun","置闰"]].map(([t,g])=>d("label",{key:t,className:"mp-qmopt"},d("input",{type:"radio",name:"qimen_rule",value:t,checked:Ja===t,onChange:()=>Gt(t)}),d("span",null,g)))),d("div",{className:"mp-field"},d("span",{className:"mp-lbl"},"晚子时"),d("select",{className:"mp-input",value:Ut,onChange:t=>Zt(t.target.value)},d("option",{value:"same-day"},"23:00 后归当日"),d("option",{value:"next-day"},"23:00 后归次日"))),d("details",{className:"mp-qmhelp"},d("summary",null,"三种规则有什么区别？"),d("p",null,"决定符头与节气如何对齐、是否插入闰局；同一个时刻在不同规则下可能得到不同局数。默认「拆补」与工具层一致。"))):null,ca(s)||s==="qimen"?ce(s==="qimen"?"询问方向（定用神）":"询问方向",d("select",{className:"mp-input mp-askonly",value:we,onChange:t=>{We(t.target.value),yi(t.target.value)}},(U.DIRECTIONS||[]).map(t=>d("option",{key:t.key,value:t.key},t.label)))):null,s==="tarot"?ce("牌阵",d("select",{className:"mp-input",value:te,onChange:t=>xe(t.target.value)},d("option",{value:"one"},"1 张 · 单张指引"),d("option",{value:"three"},"3 张 · 过去现在未来"),d("option",{value:"five"},"5 张 · 五张局势"),d("option",{value:"celtic"},"10 张 · 凯尔特十字"),d("option",{value:"either"},"5 张 · 二选一"),d("option",{value:"relation"},"7 张 · 关系阵"),d("option",{value:"timeflow"},"3 张 · 时间流"))):null,s==="liuyao"?ce("六爻（可空）",d("input",{className:"mp-input",placeholder:"空则随机，如 9 7 8 8 7 6",value:c,onChange:t=>m(t.target.value)})):null,s==="meihua"?ce("起卦方式",d("div",{className:"mp-seg"},d("button",{className:C==="time"?"on":"",onClick:()=>hi("time")},"时间"),d("button",{className:C==="number"?"on":"",onClick:()=>hi("number")},"数字"))):null,s==="meihua"&&C==="number"?ce("第一个数",d("input",{className:"mp-input",value:ue,placeholder:"如 17",onChange:t=>Ie(t.target.value)})):null,s==="meihua"&&C==="number"?ce("第二个数",d("input",{className:"mp-input",value:Ce,placeholder:"如 29",onChange:t=>Be(t.target.value)})):null,s==="meihua"&&C==="number"?ce("动爻（可空）",d("input",{className:"mp-input",value:gt,placeholder:"1-6",onChange:t=>ft(t.target.value)})):null,s==="zeri"?ce("所办事项",d("select",{className:"mp-input",value:qt,onChange:t=>st(t.target.value)},[["常用",["嫁娶","搬家入宅","出行","开业","签订合同","祭祀"]],["婚嫁",["嫁娶","订婚","领证","提亲","收送聘金","满月酒"]],["生活",["搬家","入宅","旅行","访亲友","入学","求医","祭祀"]],["建造",["动土","装修","装修建造","安葬","试车买车"]],["工商",["开业","交易","投资","签订合同","签约","纳财","赴任"]]].map(([t,g])=>d("optgroup",{key:t,label:t},g.map(w=>d("option",{key:`${t}-${w}`,value:w},w)))))):null,s==="convert"?ce("转换方向",d("div",{className:"mp-seg"},d("button",{className:ke==="solar2lunar"?"on":"",onClick:()=>ja("solar2lunar")},"公历 → 农历"),d("button",{className:ke==="lunar2solar"?"on":"",onClick:()=>ja("lunar2solar")},"农历 → 公历"))):null,s==="convert"&&ke==="lunar2solar"?ce("农历日期",d("input",{className:"mp-input",value:Da,placeholder:"如 2026-9-17",onChange:t=>qa(t.target.value)})):null,s==="convert"&&ke==="lunar2solar"?d("label",{className:"mp-check"},d("input",{type:"checkbox",checked:rt,onChange:t=>Wt(t.target.checked)})," 闰月"):null,s==="zeri"?ce("看多少天",d("input",{className:"mp-input",type:"number",min:1,max:60,value:ga,onChange:t=>ot(t.target.value)})):null,s==="zeri"?ce("候选日（可空，只比这几天）",d("input",{className:"mp-input",placeholder:"如 2026-12-01, 2026-12-08, 2026-12-15",value:fa,onChange:t=>Vt(t.target.value)})):null,s==="zeri"?ce("当事人属相（可空）",d("select",{className:"mp-input",value:za,onChange:t=>Xt(t.target.value)},d("option",{value:""},"不排除"),["鼠","牛","虎","兔","龙","蛇","马","羊","猴","鸡","狗","猪"].map(t=>d("option",{key:t,value:t},t)))):null,s==="xiaoliuren"?ce("起课方式",d("div",{className:"mp-seg"},d("button",{className:Ze==="time"?"on":"",onClick:()=>Fa("time")},"时间"),d("button",{className:Ze==="number"?"on":"",onClick:()=>Fa("number")},"报数"))):null,s==="xiaoliuren"&&Ze==="number"?ce("第一个数",d("input",{className:"mp-input",type:"number",min:1,max:99,value:Sa,onChange:t=>pt(t.target.value)})):null,s==="xiaoliuren"&&Ze==="number"?ce("第二个数",d("input",{className:"mp-input",type:"number",min:1,max:99,value:Ia,onChange:t=>Jt(t.target.value)})):null,s==="xiaoliuren"&&Ze==="number"?ce("第三个数",d("input",{className:"mp-input",type:"number",min:1,max:99,value:ea,onChange:t=>Ma(t.target.value)})):null,s==="mbti"?d("div",{className:"mp-quiz-wrap"},d("div",{className:"mp-lbl"},"十六型人格问卷 · 4 题一页，按 1（完全不像）到 5（很像我）打分"),d(Ji,{answers:ra,page:vn,onPick:(t,g)=>Qt(w=>{const j=w.slice();return j[t]=g,j}),onPage:t=>en(g=>Math.max(0,Math.min(g+t,Math.max(0,Math.ceil(Et().total/Ct)-1)))),onSubmit:ht,onClear:()=>{Qt(new Array(Et().total).fill(null)),en(0),u(null)}})):null,s==="constitution"?d("div",{className:"mp-quiz-wrap"},d("div",{className:"mp-lbl"},"中医体质问卷 · 9 种体质各 5 题，共 45 题 · 5 题一页，按 1（没有）到 5（总是）打分"),d(Qi,{paper:Ba,answers:lt,page:wn,onPick:(t,g)=>an(w=>{const j=w.slice();return j[t]=g,j}),onPage:t=>tn(g=>Math.max(0,Math.min(g+t,Math.max(0,Math.ceil((Ba&&Ba.questions?Ba.questions.length:un)/Tt)-1)))),onSubmit:ht,onClear:()=>{an(new Array(un).fill(null)),tn(0),u(null)}})):null,s==="trend"?ce("算到几岁",d("input",{className:"mp-input",type:"number",min:10,max:100,value:Ga,onChange:t=>St(t.target.value)})):null,s==="fengshui"?ce("看什么",d("div",{className:"mp-seg"},d("button",{className:De==="natal"?"on":"",onClick:()=>dt("natal")},"命卦"),d("button",{className:De==="advise"?"on":"",onClick:()=>dt("advise")},"门主灶"),d("button",{className:De==="xuankong"?"on":"",onClick:()=>dt("xuankong")},"玄空"))):null,s==="fengshui"&&De!=="natal"?ce("坐山（24 山）",d("input",{className:"mp-input",value:Na,placeholder:"如 子 / 乾",onChange:t=>ct(t.target.value)})):null,s==="fengshui"&&De!=="natal"?ce("朝向（24 山）",d("input",{className:"mp-input",value:Za,placeholder:"如 午 / 巽",onChange:t=>nn(t.target.value)})):null,s==="fengshui"&&De==="xuankong"?ce("运（1–9）",d("input",{className:"mp-input",type:"number",min:1,max:9,value:Fe,onChange:t=>Ua(t.target.value)})):null,s==="name"?ce("看什么",d("div",{className:"mp-seg"},d("button",{className:Ke==="assess"?"on":"",onClick:()=>Mt("assess")},"评名字"),d("button",{className:Ke==="generate"?"on":"",onClick:()=>Mt("generate")},"生成候选"))):null,s==="name"?ce("姓",d("input",{className:"mp-input",value:mt,placeholder:"如 李",onChange:t=>sn(t.target.value)})):null,s==="name"&&Ke==="assess"?ce("名字",d("input",{className:"mp-input",value:Ka,placeholder:"如 沐宸",onChange:t=>e(t.target.value)})):null,s==="name"&&Ke==="generate"?ce("候选个数",d("input",{className:"mp-input",type:"number",min:1,max:20,value:n,onChange:t=>i(t.target.value)})):null),Nt?d("div",{className:"mp-checks"},d("label",{title:"按出生地经度把钟表时间换算成真太阳时"},d("input",{type:"checkbox",checked:Ea,onChange:t=>wa(t.target.checked)}),"真太阳时"),d("label",{title:"23:00–23:59 出生时：勾选=按次日日柱起时柱；不勾=仍用当日日柱"},d("input",{type:"checkbox",checked:$a,onChange:t=>ka(t.target.checked)}),"晚子时换日"),d("label",{title:"开启后会请求 OpenStreetMap，把区县/村落到更精确的坐标"},d("input",{type:"checkbox",checked:l,onChange:t=>r(t.target.checked)}),"联网精确到区县")):null,ca(s)||s==="guanyin"?d("div",{className:"mp-askblock"},d("span",{className:"mp-lbl"},s==="guanyin"?"所问之事（可留空）":"所问之事（必填）"),d("textarea",{className:"mp-textarea"+($n?" invalid":""),rows:2,value:ye,placeholder:s==="guanyin"?"心里那件事，一句话即可；不写也行。":"用一句话描述所问之事，例如：今年是否适合换工作？",onChange:t=>{F(t.target.value),v(!1)},onBlur:t=>yi(void 0,t.target.value)})):null,s==="mbti"||s==="constitution"?null:d("div",{key:"actions",className:"mp-actions"},d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginRight:8},onClick:As,title:"用固定示例盘看完整报告（不改动你已填的数据）"},"看示例"),p&&!b?d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginRight:8},onClick:()=>x(!0),title:"出盘后参数区是只读的：点这里解锁，改完再点排盘更新结果"},"修改参数"):null,d("button",{className:"mp-btn",onClick:ht,title:"时间仍为自动时，点它会取当下再起卦"},s==="tarot"?"抽牌":s==="qian"||s==="guanyin"?"摇签":s==="bazi"||s==="ziwei"?"排盘":s==="hepan"?"合盘":s==="qimen"?"起局":gn.indexOf(s)>=0?"看结果":"起卦"))),d("div",{key:"hint",className:"mp-hint"},ks.hint),B.length||Je.length?d("div",{key:"hist",className:"mp-hist"},d("div",{className:"mp-hist-h"},d("span",null,B.length?"最近排过":"卦例库"),d("span",{className:"mp-hist-acts"},B.length?d("button",{className:"mp-hist-clear",onClick:Vs,title:"只清「最近排过」，卦例库不动"},"清空最近"):null,d("button",{className:"mp-hist-clear mp-hist-more",onClick:Js},Je.length?`卦例库 ${Je.length}`:"卦例库"))),d("div",{className:"mp-hist-list"},B.map((t,g)=>d("button",{key:g,className:"mp-hist-item",title:`${String(t.date||"")} ${t.hourUnknown?"时辰未知":String(t.time||"")}`,onClick:()=>ji(t)},d("b",null,(ia.find(w=>w.k===t.kind)||{}).label||t.kind),d("span",null,t.label||"—"),d("i",null,`${String(t.date||"").slice(5)} ${t.hourUnknown?"时辰未知":String(t.time||"")}`))))):null,aa==="cast"&&mi?d("div",{key:"auto",className:"mp-auto"},zn.cast?`起卦时刻用的是你手动填的（${ee}）；想跟随当下，把时间改回或清空即可。`:`起卦时刻已自动取本机时间（${ee}），每次点起卦都会重新取当下；想固定时刻就在上面改。`):null,oe?d("div",{key:"err",className:"mp-err",role:"alert"},oe):null,ze?d("div",{key:"ntc",className:"mp-note",role:"status"},ze):null,Z?d("div",{key:"load",className:"mp-note",role:"status"},"正在加载本页需要的引擎…"):null,!p&&!oe?d("div",{key:"empty",className:"mp-empty"},s==="qian"?d("button",{key:"qoracle",type:"button",className:"mp-qn-oracle"+(z?" shaking":""),title:"点一下，摇一支今日福签",onClick:bi,dangerouslySetInnerHTML:{__html:T.qianOracleHTML()}}):s==="guanyin"?d("button",{key:"loracle",type:"button",className:"mp-qn-oracle mp-lq-oracle"+(z?" shaking":""),title:"点一下，摇一支观音灵签",onClick:bi,dangerouslySetInnerHTML:{__html:T.guanyinOracleHTML()}}):null,d("b",null,s==="ziwei"||s==="bazi"?"填好出生信息，点「排盘」":s==="tarot"?"写下想问的事，点「抽牌」":s==="qian"?"轻点签筒，摇出今天的福签":s==="guanyin"?"轻点签筒，摇一支观音灵签":s==="mbti"?"按 1–5 给题目打分，答满 12 题就能看结果":s==="constitution"?"按 1–5 给题目打分，答满 27 题就能看结果":gn.indexOf(s)>=0?"填好参数，点「看结果」":"写下所问之事，点「起卦」"),s==="ziwei"||s==="bazi"?"出生日期、时刻与性别即可；出生地只影响真太阳时。":s==="qian"?"同一天只此一签，次日自换；想回看前几天，结果里列了最近七日。":s==="guanyin"?"一事一签，同一件事可以重摇；签号与签文只在本机计算。":s==="mbti"?"4 题一页，答案只在本地参与计算，不会上传。":s==="constitution"?"5 题一页，答案只在本地参与计算，不会上传；这是自评问卷，不是医学诊断。":gn.indexOf(s)>=0?"按上面的选项填好参数即可；全部在本机计算，不上传。":"起卦时刻已自动取当下，也可以手动改。"):null,p?d("div",{key:"card",className:"mp-card mp-flat",role:"region","aria-label":"排盘结果","aria-live":"polite",onClick:Rs,dangerouslySetInnerHTML:{__html:Gi({head:T.envHeadHTML(p.it,{folded:jn()})||T.factHeadHTML(p.r&&p.r.factHead),body:T.envBodyHTML(p.it,{folded:jn()}),chart:us(p),shortId:window.__MPCompose?window.__MPCompose.shortIdHTML(p.r.shortId):"",castAt:Ds(p),solar:T.solarLineHTML(p.r),interpret:T.resultWithInterpret("",p.it,{folded:jn(),noHead:!0,noBody:!0}),sign:T.signatureHTML(),revision:T.revisionHTML(p.r.revision),handle:T.handleHTML(p.r.handle),shadow:T.shadowHTML(p.r.shadow,p.shadowDiff),trace:T.traceHTML(p.r.trace,p.r.system,p.r.traceText),caliber:T.caliberHTML(p.caliber),perf:T.perfHTML(O)},p.r&&p.r.system)}}):null,p?d("div",{key:"bar",className:"mp-bar"},d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px"},onClick:Fs,title:"复制盘面 + 原解析文字；全解请用「存 PDF」"},kn||"复制文字结果"),d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginLeft:8},onClick:Ks,title:"打开 A4 精装预览：封面、盘面、全解、应期、方法页；可打印或另存为 PDF"},"存 PDF"),d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginLeft:8},onClick:Us,title:"导出盘面 + 原解析为 Markdown；全解请用「存 PDF」"},"存 .md"),d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginLeft:8},onClick:Zs,title:"生成 PNG 摘要卡（一页读懂 + 首张表），适合直接分享"},"存长图"),p.kind!=="guanyin"?d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginLeft:8},onClick:eo,disabled:!!Sn,title:Sn?"这张盘已经在本机卦例库里，不用重复存":"把这张盘的参数存进卦例库，日后可回填重排、标应验"},Sn?"已存入卦例库":"存入卦例库"):null):null,p&&p.kind!=="guanyin"&&!hn?d("p",{key:"nudge",className:"mp-nudge"},"这张盘只在你自己这台设备上算，不上传、不联网。过些天回头想看看它准不准，先「存入卦例库」，之后在卦例库里标应验就行——愿意记就记，不记也能照常用。",d("button",{type:"button",className:"mp-nudge-x",onClick:()=>{try{window.localStorage.setItem("dsh-metaphysics/nudge-off","1")}catch{}Qa(!0)},title:"以后不再出现这行"},"不再提示")):null,p?d("div",{key:"ask",className:"mp-askbox",style:{flexWrap:"wrap"}},d("input",{className:"mp-input",value:ma,maxLength:120,placeholder:"追问：如 2027 年事业怎么样（回车提交）",onChange:t=>Kt(t.target.value),onKeyDown:t=>{t.key==="Enter"&&wi()}}),d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px"},onClick:wi},"追问"),d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"5px 12px",marginLeft:8},onClick:$i,title:"把这张盘的摘要和你的问题一起发进 DSH 对话窗，由对话里的模型接着答"},"问进对话"),pe.ref?null:d("div",{key:"bridgediag",className:"mp-note",style:{marginTop:6,fontSize:11,flexBasis:"100%"}},"本机对话窗没接上：下面「问进对话」和「复制提问」都会把提问放进剪贴板，选一条粘进对话窗就行。"+(Ui()?"（"+ni()+"）":"")),Oa?d("div",{key:"chatnote",className:"mp-note",style:{marginTop:6,fontSize:12,flexBasis:"100%"}},Oa):null):null,p?d("div",{key:"bridge",className:"mp-bridge"},d("span",{className:"mp-bridge-lbl"},pe.ref?"桥可用；也可以：":"桥未就绪，改走这几档："),xi.map(([t,g,w])=>d("button",{key:t,type:"button",className:"mp-chip","data-bridge-copy":t,title:w,onClick:j=>Os(t,j.currentTarget)},g))):null,Yt?d("div",{key:"fx",className:"mp-fx",dangerouslySetInnerHTML:{__html:T.followupHTML(Yt)}}):null,p&&p.kind==="bazi"&&p.r.past?d("div",{key:"verify",className:"mp-verify"},d("div",{className:"mp-verify-h"},"先核对过去几年：这盘说的事，对得上吗"),p.r.past.rows.map(t=>d("div",{key:t.year,className:"mp-verify-row"},d("span",{className:"mp-verify-txt"},`${t.year} ${t.ganzhi} · ${t.theme}`),d("span",{className:"mp-verify-btns"},["yes","no","unsure"].map(g=>d("button",{key:g,className:"mp-chip"+(at[t.year]===g?" on":""),onClick:()=>tt(Object.assign({},at,{[t.year]:g}))},g==="yes"?"准":g==="no"?"不准":"不确定"))))),d("div",{className:"mp-verify-foot"},d("button",{className:"mp-btn ghost",style:zi,onClick:Ys},"算贴合度"),Ra?d("span",{className:"mp-verify-fit"},`命中 ${Ra.yes}/${Ra.answered}（${Ra.level}）：${Ra.advice}`):null)):null,p&&p.kind==="bazi"?d("div",{key:"rect",className:"mp-rect"},d("div",{className:"mp-verify-h"},"不确定几点出生？填几件过去的事，反推时辰"),nt.map((t,g)=>d("div",{key:g,className:"mp-rect-row"},d("input",{className:"mp-input",type:"number",min:1900,max:2100,value:t.year,onChange:w=>jt(nt.map((j,h)=>h===g?Object.assign({},j,{year:w.target.value}):j))}),d("select",{className:"mp-input",value:t.kind,onChange:w=>jt(nt.map((j,h)=>h===g?Object.assign({},j,{kind:w.target.value}):j))},[["career","事业变动"],["wealth","财运"],["love","感情"],["move","搬迁/出行"],["health","健康"],["other","其他"]].map(([w,j])=>d("option",{key:w,value:w},j))))),d("button",{className:"mp-btn ghost",style:zi,onClick:Xs},"计算候选时辰"),ua?ua.error?d("div",{className:"mp-rect-err"},ua.error):d("div",{className:"mp-rect-out"},d("div",{className:"mp-verify-fit"},ua.note),ua.candidates.slice(0,6).map(t=>d("div",{key:t.hour,className:"mp-rect-cand"+(t===ua.best?" best":"")},`${t.label} · 时柱 ${t.hourGanzhi} · 日柱 ${t.dayGanzhi} · 命中 ${t.hits}/${t.total}`))):null):null,!p&&!oe?d("div",{key:"ph",className:"mp-dim",style:{marginTop:24,fontSize:12}},"选择体系后点「排盘」。所有计算在本机完成，不上传任何数据。"):null,d("div",{key:"fb",className:"mp-fb"},d("div",{className:"mp-fb-h"},d("span",{className:"mp-fb-t"},"用得不对、读不懂、或算得跟别家不一样？"),d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"4px 10px"},onClick:ki,title:"生成一份含输入、版本、环境与结果摘要的报告，粘贴到 issue / 邮件 / 群聊即可"},y||"复制反馈报告"),d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"4px 10px",marginLeft:6},onClick:()=>Gs(),title:"在浏览器打开 GitHub issue（报告已复制到剪贴板，粘进去即可）"},"开 issue")),d("div",{className:"mp-fb-b"},"有疑问？",d("a",{href:"mailto:1129440028@qq.com?subject="+encodeURIComponent("[反馈] 烛微命盘"),style:{color:"inherit"},title:"点开直接写邮件，不用复制任何东西"},"1129440028@qq.com"),"　·　",d("a",{href:"https://pd.qq.com/s/Nb18ikqqfl",target:"_blank",rel:"noopener noreferrer",style:{color:"inherit"},title:"腾讯频道「烛微命盘」：排盘求助、命例交流、功能与bug、术语与依据"},"交流频道"),L?d("span",{className:"mp-fb-note"},"　"+L):null)),Ws?d("div",{key:"cases",className:"mp-cases-layer",role:"dialog","aria-modal":"true","aria-label":"卦例库",onClick:t=>{t.target===t.currentTarget&&Mn()}},d("div",{className:"mp-cases-box"},d("div",{className:"mp-cases-h"},d("b",null,`卦例库 · ${Nn.length}/${Je.length}`),d("button",{className:"mp-cases-x",onClick:Mn,"aria-label":"关闭"},"✕")),d("div",{className:"mp-cases-tabs"},[["all","全部"]].concat(T.CASE_STATUS.map(t=>[t,T.caseStatusLabel(t)])).map(t=>d("button",{key:t[0],className:"mp-chip"+(qn===t[0]?" on":""),onClick:()=>Si(t[0])},`${t[1]} ${Qs(t[0])}`))),d("div",{className:"mp-cases-list"},Nn.length?Nn.map(t=>ao(t)):d("div",{className:"mp-empty"},"这一栏还空着。看结果时点「存入卦例库」，想要的盘才会记进来；过些天回来标应验。")),d("div",{className:"mp-cases-f"},d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"4px 10px"},onClick:()=>Ni(!1)},"导出 JSONL"),d("button",{className:"mp-btn ghost",style:{fontSize:12,padding:"4px 10px",marginLeft:6},onClick:()=>Ni(!0),title:"去掉出生年份（只留月日）、时刻整点化、去掉出生地——发给群里也不露个人信息"},"导出脱敏版"),d("span",{className:"mp-cases-tip"},"只存参数与一句摘要，不存盘面；点条目回填重排。")))):null];return d("div",{className:"mp-wrap"},po)}function hs(s){try{if(typeof styles<"u"&&styles&&typeof styles.insert=="function")return styles.insert(s)}catch(o){console.error("[metaphysics] styles.insert 不可用，改用 DOM 注入",o)}try{const o=document.createElement("style");return o.setAttribute("data-plugin","@local/metaphysics"),o.textContent=s,document.head.appendChild(o),()=>o.remove()}catch(o){return console.error("[metaphysics] DOM 注入样式也失败",o),()=>{}}}let li=!1;function xs(){try{const s=document.documentElement;if(!s||!document.body)return;const o=document.createElement("span");o.setAttribute("aria-hidden","true"),o.style.cssText="position:absolute;left:-9999px;top:0;width:0;height:0;pointer-events:none;background:var(--dsw-alias-brand-primary)",document.body.appendChild(o);const z=getComputedStyle(o).backgroundColor;o.remove();const X=Ye&&typeof Ye.pickOnColor=="function"?Ye.pickOnColor(z):"";X&&s.style&&s.style.getPropertyValue("--mp-on-brand")!==X&&s.style.setProperty("--mp-on-brand",X)}catch{}}function vs(){try{const s=document.documentElement,o=document.body,z=[s&&s.className,s&&s.getAttribute("data-theme"),s&&s.getAttribute("data-color-mode"),o&&o.className,o&&o.getAttribute("data-theme"),o&&o.getAttribute("data-color-mode")].filter(Boolean).join(" ");if(/(^|[\s_-])(dark|night|dim)([\s_-]|$)/i.test(z))return"dark";if(/(^|[\s_-])(light|day)([\s_-]|$)/i.test(z))return"light";const X=Y=>{if(!Y)return"";try{return getComputedStyle(Y).backgroundColor||""}catch{return""}};for(const Y of[o,s]){const W=X(Y),Q=/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/.exec(W);if(!Q||Q[4]!==void 0&&parseFloat(Q[4])<=.4)continue;const ee=[Q[1],Q[2],Q[3]].map(ve=>(ve=parseInt(ve,10)/255,ve<=.03928?ve/12.92:Math.pow((ve+.055)/1.055,2.4)));return .2126*ee[0]+.7152*ee[1]+.0722*ee[2]<.45?"dark":"light"}}catch{}try{return window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}catch{return"light"}}function ys(){try{const s=document.documentElement;if(!s)return;const o=vs();s.getAttribute("data-mp-theme")!==o&&s.setAttribute("data-mp-theme",o)}catch{}}function ws(){if(li)return;li=!0;const s=()=>{ys(),xs()};s();try{const o=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)");o&&typeof o.addEventListener=="function"&&o.addEventListener("change",s)}catch{}try{if(typeof MutationObserver=="function"){const o=z=>{z&&new MutationObserver(s).observe(z,{attributes:!0,attributeFilter:["class","data-theme","data-color-mode","style"]})};o(document.documentElement),o(document.body)}}catch{}}function di(s,o){const z=Y=>{try{return!!(Y&&typeof Y=="object"&&"conversationSeats"in Y)}catch{return!1}},X=[o,s&&s.config,s&&s.options&&s.options.config,s&&s.plugin&&s.plugin.config,s&&s.scope&&s.scope.config].find(z);if(X)return pe.seatLocked=!0,X;try{const Y=localStorage.getItem("metaphysics.conversationSeats");if(Y)return{conversationSeats:Y}}catch{}return null}function ci(s){if(!s||typeof s!="object")return!0;const o=s.conversationSeats;if(o==null)return!0;if(o===!1||o===0)return!1;const z=String(o).trim().toLowerCase();return!(z==="false"||z==="0"||z==="off"||z==="no"||z==="none"||z==="hidden")}function $s(s,o){try{const _=hs(Xi+(T&&T.CSS?T.CSS:""));typeof s.effect=="function"&&typeof _=="function"&&s.effect(()=>_)}catch(_){console.error("[metaphysics] 样式注入失败",_)}try{ws()}catch(_){console.error("[metaphysics] 字色同步失败",_)}let z=null;try{z=s&&s.slots||(s&&typeof s.get=="function"?s.get("slots"):null)}catch(_){console.error("[metaphysics] 取 slots 服务失败",_)}if(!z||typeof z.register!="function"){console.error("[metaphysics] slots 服务不可用，面板未注册");return}try{pe.injectType=typeof z.inject;const _=typeof z.spec=="function"?z.spec("conversation.input.right"):null;pe.spec=_?_.kind+"/"+_.scope:"未声明"}catch(_){pe.spec="取声明失败",ii(_)}const X=_=>{if(typeof _=="function")return _;if(_&&typeof _=="object"){for(const H of["dispose","off","cancel","unregister"])if(typeof _[H]=="function")return()=>{try{_[H]()}catch{}}}return()=>{}},Y=(_,H)=>{try{const D=z.register(_,H);return pe.regs+=1,pe.seatOk[_.name]=!0,X(D)}catch(D){return ii(D),()=>{}}},W=(_,H)=>{const D=()=>{const I=H();return pe.contribution=(pe.contribution?pe.contribution+",":"")+(_+(typeof I=="function"?" 已挂上":" 未挂上")),I};try{typeof z.inject=="function"?z.inject(_,D):D()}catch(I){console.error("[metaphysics] 等待槽位失败："+_,I);try{D()}catch(V){console.error("[metaphysics] 直接注册也失败："+_,V)}}};W("sidebar.panellist",()=>Y({name:"sidebar.panellist",id:"metaphysics",order:20,label:()=>"烛微命盘 v"+(window.__MP_VER||"")},as)),W("main",()=>Y({name:"main",key:"metaphysics"},_=>d(es,null,d(bs,_))));const Q=(_,H)=>{const D=()=>{try{const V=z.inject(_,H);return pe.contribution=(pe.contribution?pe.contribution+",":"")+(_.replace("conversation.","")+(typeof V=="function"?" 已挂上":" 未挂上")),V}catch(V){console.error("[metaphysics] 槽位注册失败："+_,V);try{return H()}catch($e){console.error("[metaphysics] 直接注册也失败："+_,$e);return}}};let I;try{typeof s.effect=="function"?I=s.effect(D,"metaphysics: "+_):I=D()}catch(V){console.error("[metaphysics] effect 包裹失败："+_,V),I=D()}typeof I=="function"&&pe.seatDisposers.push(I)},ee=ci(di(s,o));if(pe.conversationSeats=ee,!ee)return;Q("conversation.input.right",()=>Y({name:"conversation.input.right",id:"metaphysics-ask",order:40},oi)),Q("conversation.composer.dock",()=>Y({name:"conversation.composer.dock",id:"metaphysics-dock",order:60},ri));let he=!1;const ve=()=>{pe.ref||he||(he=!0,pe.seatOk["conversation.input.right"]||Y({name:"conversation.input.right",id:"metaphysics-ask",order:40},oi),pe.seatOk["conversation.composer.dock"]||Y({name:"conversation.composer.dock",id:"metaphysics-dock",order:60},ri))};let _e=20;const Se=()=>!!(pe.seatOk["conversation.input.right"]&&pe.seatOk["conversation.composer.dock"]),Ne=()=>{pe.ref||_e<=0||Se()||(_e-=1,ve(),!Se()&&setTimeout(Ne,700))};try{setTimeout(Ne,700)}catch{}try{document.addEventListener("pointerdown",()=>{he=!1,ve()},{once:!0,capture:!0})}catch{}}return{inject:["slots"],apply(s,o){try{$s(s,o)}catch(z){console.error("[metaphysics] apply 异常",z)}}}}});
