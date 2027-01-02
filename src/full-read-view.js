// 全解（页面内）渲染层：把 buildFullRead() 的结构按「版」排成一册可滚动的报告。
// 只读 fullRead 数据，不碰引擎；样式全部走 panel-kit 的主题变量，深浅两套自动跟随。
(function () {
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // 图标一律内联 SVG（24 网格、描边、currentColor），不引外链也不进字体。
  const IC = {
    frame: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 9h18M9 3v18"/>',
    link: '<path d="M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1"/>',
    list: '<path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r="1.1"/><circle cx="4" cy="12" r="1.1"/><circle cx="4" cy="18" r="1.1"/>',
    road: '<path d="M4 21V4"/><path d="M4 5h12l-3 4 3 4H4"/><path d="M4 21h16"/>',
    home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    leaf: '<path d="M5 19c0-8 5-14 14-14 0 9-6 14-14 14z"/><path d="M5 19c3-4 7-7 11-9"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5 5-2z"/>',
    ruler: '<path d="M3 17L17 3l4 4L7 21z"/><path d="M8 12l2 2M11 9l2 2M14 6l2 2"/>',
    coin: '<circle cx="12" cy="12" r="9"/><rect x="9" y="9" width="6" height="6" rx="1"/>',
    sprout: '<path d="M12 21v-8"/><path d="M12 13c0-4 3-7 8-7 0 4-3 7-8 7z"/><path d="M12 13c0-3-2-6-6-6 0 3 2 6 6 6z"/>',
    users: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M16 5.5a3 3 0 0 1 0 5.8"/><path d="M18 14c2 .7 3 2.8 3 5"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
    spark: '<path d="M12 3l1.9 5.6L20 10l-6.1 1.4L12 17l-1.9-5.6L4 10l6.1-1.4z"/>',
    scale: '<path d="M12 3v18M5 7h14"/><path d="M5 7l-3 6h6z"/><path d="M19 7l-3 6h6z"/>',
    diamond: '<path d="M12 4l8 8-8 8-8-8z"/>',
  };
  const ic = (name) => `<svg class="mp-fr-ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#mpi-${IC[name] ? name : 'diamond'}"/></svg>`;
  const sprite = () => `<svg class="mp-fr-sprite" aria-hidden="true" width="0" height="0" focusable="false">${Object.keys(IC).map((k) => `<symbol id="mpi-${k}" viewBox="0 0 24 24">${IC[k]}</symbol>`).join('')}</svg>`;
  const PLATE_IC = { skeleton: 'frame', cross: 'link', seven: 'list', review: 'road', origin: 'home', career: 'briefcase', marriage: 'heart', health: 'leaf', decade: 'clock', timing: 'clock', actions: 'compass', appendix: 'ruler' };
  const PLATE_LABEL = { skeleton: '骨架', cross: '对照', seven: '七件事', review: '走过的路', origin: '来源', career: '事业', marriage: '感情', health: '健康', decade: '十年', timing: '应期', actions: '对策', appendix: '口径' };
  // 版别主题色：只换色相，不改任何含义；色值全部取 panel-kit 已定义的语义/五行变量（深浅两套自动跟随）。
  const PLATE_ACC = { skeleton: 'quan', cross: 'tg-bi', seven: 'tg-yin', review: 'wx-earth', origin: 'lu', career: 'ke', marriage: 'red', health: 'wx-wood', decade: 'wx-metal', timing: 'wx-water', actions: 'wx-fire', appendix: 'muted' };
  const accOf = (p) => `--fr-ac:var(--${PLATE_ACC[p.id] || 'quan'})`;
  // 按标题 / 宫位 / 分节词挑图标：只挑图形，不改一个字
  function iconForText(t) {
    const s = String(t || '');
    if (/命宫|性格|底色|反应|脾气/.test(s)) return 'user';
    if (/身宫|后天|落地|迁移|环境/.test(s)) return 'layers';
    if (/财|钱|收入|定价|禄/.test(s)) return 'coin';
    if (/事业|官禄|工作|头衔|位置|官/.test(s)) return 'briefcase';
    if (/夫妻|感情|婚|关系|承诺|对象|缘/.test(s)) return 'heart';
    if (/子女|孩子|作品|项目|创造/.test(s)) return 'sprout';
    if (/健康|疾厄|身体|睡眠|体检|病/.test(s)) return 'leaf';
    if (/福德|休息|恢复|精神|情绪/.test(s)) return 'spark';
    if (/交友|朋友|人际|合作|圈子/.test(s)) return 'users';
    if (/父母|家|来源|出身|祖/.test(s)) return 'home';
    if (/流年|大限|年份|时间|十年|窗口|应期/.test(s)) return 'clock';
    if (/口径|置信|依据|读法|权重|顺序|三方|四化/.test(s)) return 'scale';
    if (/空宫/.test(s)) return 'layers';
    return 'diamond';
  }
  // 断语里的术语上色：星曜→黛蓝、四化→禄/权/科/忌四色、亮度→吉绿 / 平灰 / 陷红。只加 span，不改一个字。
  const STAR_NAMES = '紫微|天机|太阳|武曲|天同|廉贞|天府|太阴|贪狼|巨门|天相|天梁|七杀|破军|文昌|文曲|左辅|右弼|禄存|天马|擎羊|陀罗|火星|铃星|地空|地劫|天魁|天钺|天姚|天刑|红鸾|天喜|天巫|天月|阴煞|孤辰|寡宿|蜚廉|破碎|华盖|天哭|天虚|龙池|凤阁|台辅|封诰|天官|天福|天厨|三台|八座|恩光|天贵';
  const RICH_RE = new RegExp(`(化禄|化权|化科|化忌)|([（(](?:庙|旺|得|利|平|不|陷)[）)])|(${STAR_NAMES})`, 'g');
  function richHTML(text) {
    const s = String(text == null ? '' : text);
    let out = '', last = 0, m;
    RICH_RE.lastIndex = 0;
    while ((m = RICH_RE.exec(s))) {
      out += esc(s.slice(last, m.index));
      if (m[1]) {
        const cls = m[1] === '化禄' ? 'lu' : m[1] === '化权' ? 'quan' : m[1] === '化科' ? 'ke' : 'ji';
        out += `<span class="mp-tq mp-tq-${cls}">${esc(m[1])}</span>`;
      } else if (m[2]) {
        const ch = m[2].charAt(1);
        const cls = ch === '陷' ? 'ji' : (ch === '平' || ch === '不') ? 'mid' : 'lu';
        out += `<span class="mp-tq mp-tq-${cls}">${esc(m[2])}</span>`;
      } else {
        out += `<span class="mp-tq mp-tq-star">${esc(m[3])}</span>`;
      }
      last = m.index + m[0].length;
    }
    return out + esc(s.slice(last));
  }
  // 生年四化字串（如「太阴化科」「天机化禄」）→ 色类：禄绿 / 权金 / 科蓝 / 忌红，末字定类
  const HUA_CLS = (s) => {
    if (/忌/.test(s)) return 'ji';
    if (/禄/.test(s)) return 'lu';
    if (/权/.test(s)) return 'quan';
    if (/科/.test(s)) return 'ke';
    return 'o';
  };
  // 把第一句（结论句）加粗，长段先给不看完全文也能抓住的那一句
  const keyHTML = (text) => {
    const s = String(text == null ? '' : text);
    const m = /^([^。！？!?]{4,60}[。！？!?])/.exec(s);
    if (!m) return richHTML(s);
    return `<b class="mp-fr-key">${richHTML(m[1])}</b>${richHTML(s.slice(m[1].length))}`;
  };
  // 折叠条目的导语：取原文第一句（≤64 字），点开前给个开头不空手。只截不改，escap 防脏。
  const leadOf = (text) => {
    const s = String(text == null ? '' : text);
    const m = /^([^。！？!?\n]{1,64}[。！？!?]?)/.exec(s.trim());
    return esc(m ? m[1] : s.slice(0, 64));
  };

  // 置信度：环 + 点开看「为什么是这个数」（档位说明 + 该条的盘面依据）
  let uid = 0;
  const confTier = (v) => {
    const n = Math.max(0, Math.min(100, Number(v) || 0));
    if (n >= 80) return { n, cls: ' c-hi', label: '高把握', note: '盘里直接能看到的硬结构，推演少，可当作主要判断。' };
    if (n >= 60) return { n, cls: ' c-mid', label: '中等把握', note: '有结构依据，但要结合大限、流年或现实处境再定。' };
    return { n, cls: ' c-lo', label: '低把握', note: '只是倾向提示，不宜当成结论。' };
  };
  const ringHTML = (v, small) => {
    const t = confTier(v);
    return `<span class="mp-fr-ring${t.cls}${small ? ' mp-fr-ring-s' : ''}" style="--v:${t.n}"><i>${esc(v)}%</i></span>`;
  };
  const confBtn = (v, id) => {
    const t = confTier(v);
    return `<button type="button" class="mp-fr-conf mp-fr-confbtn" aria-expanded="false" aria-controls="${id}" aria-label="置信度 ${t.n}%，${t.label}，点开看依据" title="点开看这个把握度怎么来的">${ringHTML(v)}</button>`;
  };
  // 时间轴上的「成 / 散 / 动」与 engine/marriage-verdict.js 同一套词，这里只负责照出来，不改判词。
  const VD = {
    bind: { s: '成', t: '明确落定：定关系、见家长、结婚、被摆到台面' },
    break: { s: '散', t: '断裂 / 异地 / 分开（负向）' },
    signal: { s: '动', t: '只触及夫妻宫或配偶星，方向未定' },
  };
  const whyHTML = (v, ev, id) => {
    const t = confTier(v);
    const list = (ev || []).length
      ? `<ul>${ev.map((e) => `<li>${ic(iconForText(e))}<span>${richHTML(e)}</span></li>`).join('')}</ul>` : '';
    return `<div class="mp-fr-why" id="${id}" hidden><div class="mp-fr-why-h"><b>为什么是 ${esc(v)}%</b><span class="mp-fr-why-tag">${t.label}</span></div><p>${t.note}</p>${list}<small>置信度是结构确定度，不是事情发生的概率。</small></div>`;
  };

  const CSS = `
.mp-fr{margin:14px 0 6px;border-top:1px solid var(--hair);padding-top:18px;font-size:calc(12.5px * var(--fr-fs))}
.mp-fr-head{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;margin-bottom:4px}
.mp-fr-head b{font:600 15px/1.3 "Songti SC","SimSun",serif;color:var(--ink);letter-spacing:.04em}
.mp-fr-head span{font-size:11.5px;color:var(--faint)}
.mp-fr-head i{margin-left:auto;font-style:normal;font-size:11px;color:var(--faint);letter-spacing:.08em}
.mp-fr-fs{display:inline-flex;gap:2px;align-items:center;margin-left:6px}
.mp-fr-fs button{appearance:none;border:1px solid var(--hair);background:var(--card);color:var(--muted);font-size:11px;line-height:1;padding:3px 6px;border-radius:6px;cursor:pointer;transition:border-color var(--dur) var(--ease),color var(--dur) var(--ease),background var(--dur) var(--ease)}
.mp-fr-fs button:hover{border-color:var(--quan);color:var(--ink)}
.mp-fr-fs button.on{border-color:var(--fr-ac,var(--quan));color:var(--ink);background:color-mix(in srgb,var(--fr-ac,var(--quan)) 10%,var(--card))}
.mp-fr-fs button:focus-visible{outline:2px solid var(--fr-ac,var(--quan));outline-offset:2px}
.mp-fr-fs button[data-frfs="1"]{font-size:12.5px;font-weight:600}
/* 字号缩放：正文文本随 --fr-fs 按比例变（A− 0.9 / A 1 / A+ 1.15），只作用于解释区文字，
   标题用字（.mp-fr-title 22px 等）保持层级不变，避免缩放后撑破排版。 */
.mp-fr{--fr-fs:1}
/* 独立页里全解是 .pp 的兄弟节点，拿不到 .pp 的调色板令牌；在本组件上补一份作用域，
   面板里 .pp 祖先的同名值仍按继承优先（同名声明在本节点，故取本块值，明暗令牌镜像自 panel-kit 的 .pp）。 */
.mp-fr{--ink:#1b1b1b;--ink2:#3f3a33;--muted:#6f6a60;--label:#696356;--faint:#726b5c;--line:#c8c1b2;--dimline:#b9b2a4;--hair:#e9e2d3;
  --bg:#f4f2ec;--card:#fdfdfb;--band:#f7f5ef;--hover:#eeece5;--hover2:#e6e4dc;--tri:#eef0ea;--soul:#f7ece9;--sel:#f5efe9;--link:#f0efe9;
  --red:#a02c26;--red-rgb:160,44,38;--quan:#6e5a2e;--quan-rgb:110,90,46;--ke:#3a5568;--lu:#3d5a52;--ji:#a02c26;
  --good:#1f6f3f;--env-good:#2f6b4f;--env-warn:#7d5410;--env-alt:#3a5570;--wx-wood:#176d3f;--wx-fire:#a33a2a;--wx-earth:#7a5a1f;--wx-metal:#4a5560;--wx-water:#274d78;
  --tg-bi:#2c5f8a;--tg-yin:#7a3f8a;--shadow:0 1px 2px rgba(30,24,14,.08)}
@media (prefers-color-scheme:dark){.mp-fr{--ink:#e9e3d7;--ink2:#d5cfc2;--muted:#a9a296;--label:#b3ab9c;--faint:#8f887c;--line:#4a4338;--dimline:#5a5142;--hair:#3a3428;
  --bg:#131311;--card:#1f1f1c;--band:#26261f;--hover:#2c2c26;--hover2:#35352c;--tri:#20261f;--soul:#2a1f1d;--sel:#2b2620;--link:#24282a;
  --red:#e08a7a;--red-rgb:224,138,122;--quan:#c9a96a;--quan-rgb:201,169,106;--ke:#8aadc0;--lu:#8fb8a8;--ji:#e08a7a;
  --good:#67b98a;--env-good:#6dc79a;--env-warn:#e0a860;--env-alt:#9aa2ea;--wx-wood:#5fbf8a;--wx-fire:#e0705c;--wx-earth:#c9a05a;--wx-metal:#b0bcc8;--wx-water:#7aa8e0;
  --tg-bi:#8ab4d8;--tg-yin:#c79bd8;--shadow:0 1px 2px rgba(0,0,0,.35)}}
[data-mp-theme="light"] .mp-fr{--ink:#1b1b1b;--ink2:#3f3a33;--muted:#6f6a60;--label:#696356;--faint:#726b5c;--line:#c8c1b2;--dimline:#b9b2a4;--hair:#e9e2d3;
  --bg:#f4f2ec;--card:#fdfdfb;--band:#f7f5ef;--hover:#eeece5;--hover2:#e6e4dc;--red:#a02c26;--quan:#6e5a2e;--ke:#3a5568;--lu:#3d5a52;--ji:#a02c26;
  --good:#1f6f3f;--wx-wood:#176d3f;--wx-fire:#a33a2a;--wx-earth:#7a5a1f;--wx-metal:#4a5560;--wx-water:#274d78;--tg-bi:#2c5f8a;--tg-yin:#7a3f8a}
[data-mp-theme="dark"] .mp-fr{--ink:#e9e3d7;--ink2:#d5cfc2;--muted:#a9a296;--label:#b3ab9c;--faint:#8f887c;--line:#4a4338;--dimline:#5a5142;--hair:#3a3428;
  --bg:#131311;--card:#1f1f1c;--band:#26261f;--hover:#2c2c26;--hover2:#35352c;--red:#e08a7a;--quan:#c9a96a;--ke:#8aadc0;--lu:#8fb8a8;--ji:#e08a7a;
  --good:#67b98a;--wx-wood:#5fbf8a;--wx-fire:#e0705c;--wx-earth:#c9a05a;--wx-metal:#b0bcc8;--wx-water:#7aa8e0;--tg-bi:#8ab4d8;--tg-yin:#c79bd8}
.mp-fr-note-top{font-size:0.92em;color:var(--muted);margin:0 0 10px}
.mp-fr-plate[hidden]{display:none}
.mp-fr-toolbar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:12px 0 2px}
.mp-fr-toolbar .mp-fr-hint{font-size:11.5px;color:var(--muted)}
.mp-fr-allbtn{appearance:none;border:1px solid var(--hair);background:var(--card);color:var(--ink);font-size:12px;padding:5px 12px;border-radius:6px;cursor:pointer}
.mp-fr-allbtn:hover{border-color:var(--quan,var(--ink))}
.mp-fr-atlas{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:8px;margin:12px 0 6px}
.mp-fr-card{display:flex;flex-direction:column;gap:2px;align-items:flex-start;text-align:left;border:1px solid var(--hair);border-left:3px solid var(--fr-ac,var(--ink));background:var(--card);border-radius:9px;padding:8px 11px;cursor:pointer;font:inherit;color:var(--ink)}
.mp-fr-card:hover,.mp-fr-card:focus-visible{border-color:var(--fr-ac,var(--ink));outline:none}
.mp-fr-card[aria-expanded="true"]{background:color-mix(in srgb,var(--fr-ac,var(--ink)) 10%,var(--card))}
.mp-fr-cardt{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--fr-ac,var(--ink));font-weight:600;font-family:"Songti SC","SimSun",serif}
.mp-fr-cardt .mp-fr-ic{width:14px;height:14px}
.mp-fr-cardt i{margin-left:auto;font-style:normal;font-size:10.5px;color:var(--faint)}
.mp-fr-cardx{font-size:12.5px;font-weight:700;color:var(--ink);font-family:"Songti SC","SimSun",serif}
.mp-fr-cardc{font-size:11px;color:var(--muted)}
@media print{.mp-fr-plate[hidden]{display:block}}
.mp-fr-fold{margin:20px 0 0;border-top:1px solid var(--hair);padding-top:14px}
.mp-fr-fold>summary{cursor:pointer;font-size:12px;letter-spacing:.04em;color:var(--muted);list-style:none}
.mp-fr-fold>summary::-webkit-details-marker{display:none}
.mp-fr-fold>summary::before{content:"▸ ";color:var(--faint)}
.mp-fr-fold[open]>summary::before{content:"▾ "}
.mp-fr-fold[open]>summary{margin-bottom:12px}
.mp-fr-plate{padding:22px 0 18px;border-top:1px solid var(--hair)}
.mp-fr-plate:first-of-type{border-top:0;padding-top:8px}
.mp-fr-ph{display:flex;align-items:baseline;gap:8px;font-size:10.5px;letter-spacing:.16em;color:var(--faint);text-transform:uppercase}
.mp-fr-ph b{font:600 13px/1 "Songti SC","SimSun",serif;letter-spacing:.06em;color:var(--quan);text-transform:none}
.mp-fr-ph em{margin-left:auto;font-style:normal;letter-spacing:.04em;font-size:10.5px;color:var(--faint)}
.mp-fr-title{font:600 22px/1.35 "Songti SC","SimSun",serif;color:var(--ink);margin:8px 0 6px;letter-spacing:.02em}
.mp-fr-lead{font-size:1.04em;line-height:1.95;color:var(--ink2);max-width:54em;margin:0 0 14px}
.mp-fr-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:14px 0 16px}
.mp-fr-stat{border:1px solid var(--hair);background:var(--band);padding:10px 12px;border-radius:8px}
.mp-fr-stat k{display:block;font-size:10.5px;letter-spacing:.12em;color:var(--faint)}
.mp-fr-stat v{display:block;font:600 24px/1.15 "Songti SC","SimSun",serif;color:var(--ink);margin:2px 0 0}
.mp-fr-stat v small{font-size:11px;font-weight:400;color:var(--muted);margin-left:5px;letter-spacing:0}
.mp-fr-stat p{margin:5px 0 0;font-size:11px;line-height:1.6;color:var(--muted)}
.mp-fr-cols{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px 22px;margin:14px 0 4px}
.mp-fr-col k{display:block;font-size:10.5px;letter-spacing:.1em;color:var(--faint);margin-bottom:3px}
.mp-fr-col b{display:block;font:600 14px/1.5 "Songti SC","SimSun",serif;color:var(--ink);margin-bottom:2px}
.mp-fr-col p{margin:0;font-size:1em;line-height:1.85;color:var(--ink2);text-align:left;max-width:54em}
.mp-fr-sec{margin:16px 0 4px}
.mp-fr-sec h4{margin:0 0 4px;font:600 12.5px/1.5 "Songti SC","SimSun",serif;color:var(--quan);letter-spacing:.06em}
.mp-fr-sec p{margin:0;font-size:1em;line-height:1.9;color:var(--ink2);max-width:54em}
.mp-fr-tbl{overflow-x:auto;margin:10px 0 4px;border:1px solid var(--hair);border-radius:8px}
.mp-fr-tbl table{width:100%;border-collapse:collapse;font-size:11.5px;min-width:520px}
.mp-fr-tbl caption{text-align:left;font:600 12.5px/1.5 "Songti SC","SimSun",serif;color:var(--quan);padding:9px 12px 6px;background:var(--band);border-bottom:1px solid var(--hair)}
.mp-fr-tbl th{text-align:left;font-weight:600;color:var(--label);font-size:10.5px;letter-spacing:.06em;padding:6px 10px;border-bottom:1px solid var(--hair);white-space:nowrap}
.mp-fr-tbl td{padding:6px 10px;border-bottom:1px solid var(--hair);color:var(--ink2);vertical-align:top;line-height:1.65}
.mp-fr-tbl tr:last-child td{border-bottom:0}
.mp-fr-tbl td:first-child{white-space:nowrap;color:var(--ink)}
.mp-fr-tblnote{margin:5px 0 0;font-size:11px;line-height:1.7;color:var(--faint)}
.mp-fr-list{margin:6px 0 0}
.mp-fr-item{padding:13px 0 12px;border-top:1px solid var(--hair)}
.mp-fr-item:first-child{border-top:0}
.mp-fr-item[hidden]{display:none}
.mp-fr-flt{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:8px 0 2px}
.mp-fr-flt button{font-family:inherit;font-size:10.5px;font-weight:600;line-height:1.5;letter-spacing:.02em;padding:3px 10px;border-radius:999px;border:1px solid var(--hair);background:var(--card);color:var(--muted);cursor:pointer;transition:border-color var(--dur) var(--ease),color var(--dur) var(--ease),background var(--dur) var(--ease)}
.mp-fr-flt button:hover{border-color:var(--fr-ac,var(--quan));color:var(--ink)}
.mp-fr-flt button[aria-pressed="true"]{color:var(--ink);border-color:color-mix(in srgb,var(--fr-ac,var(--quan)) 55%,var(--hair));background:color-mix(in srgb,var(--fr-ac,var(--quan)) 12%,var(--card))}
.mp-fr-flt button:focus-visible{outline:2px solid var(--fr-ac,var(--quan));outline-offset:2px}
.mp-fr-flt-n{margin-left:auto;font-size:10.5px;color:var(--faint);font-variant-numeric:tabular-nums}
.mp-fr-flt-empty{margin:8px 0 0;padding:10px 12px;border:1px dashed var(--hair);border-radius:8px;font-size:11.5px;color:var(--muted)}
.mp-fr-flt-empty[hidden]{display:none}
.mp-fr-item-h{display:flex;align-items:baseline;gap:9px;flex-wrap:wrap}
.mp-fr-p{font:600 11px/1 "Songti SC","SimSun",serif;color:var(--quan);letter-spacing:.08em;min-width:22px}
.mp-fr-item-h b{font:600 15px/1.45 "Songti SC","SimSun",serif;color:var(--ink);letter-spacing:.02em}
.mp-fr-item-h span{font-size:11.5px;color:var(--muted)}
.mp-fr-conf{margin-left:auto;display:flex;align-items:center;gap:6px;font-size:10.5px;color:var(--faint)}
.mp-fr-bar{width:54px;height:3px;background:var(--hair);border-radius:2px;overflow:hidden}
.mp-fr-bar i{display:block;height:100%;background:var(--quan);border-radius:2px}
.mp-fr-item p{margin:5px 0 0;font-size:1em;line-height:1.9;color:var(--ink2);max-width:54em}
.mp-fr-ev{display:flex;flex-wrap:wrap;gap:5px;margin-top:7px}
.mp-fr-ev span{font-size:10.5px;color:var(--muted);border:1px solid var(--hair);background:var(--band);border-radius:999px;padding:1px 7px}
.mp-fr-ev em{font-style:normal;font-size:10.5px;color:var(--faint);margin-right:2px}
/* 长清单折叠：默认只给结论行，全文与依据收进 <details>，点开再看 */
.mp-fr-more{margin-top:6px}
.mp-fr-more>summary{list-style:none;cursor:pointer;display:inline-flex;align-items:center;gap:6px;font-size:10.8px;font-weight:600;color:var(--fr-ac,var(--quan));letter-spacing:.02em;border-radius:6px;padding:2px 0;-webkit-tap-highlight-color:transparent}
.mp-fr-more>summary::-webkit-details-marker{display:none}
.mp-fr-more>summary::before{content:"";width:0;height:0;border-left:5px solid currentColor;border-top:4px solid transparent;border-bottom:4px solid transparent;transition:transform var(--dur) var(--ease)}
.mp-fr-more[open]>summary::before{transform:rotate(90deg)}
.mp-fr-more>summary:hover{color:var(--ink)}
.mp-fr-more>summary:focus-visible{outline:2px solid var(--fr-ac,var(--quan));outline-offset:2px}
.mp-fr-tlrow .mp-fr-lead,.mp-fr-more>summary .mp-fr-lead{display:block;color:var(--faint);font-weight:400;font-size:11px;line-height:1.7;margin-right:4px}
.mp-fr-tlrow .mp-fr-lead::after,.mp-fr-more>summary .mp-fr-lead::after{content:"…";margin-left:2px}
.mp-fr-tl{margin:6px 0 0;position:relative}
.mp-fr-tl::before{content:"";position:absolute;left:52px;top:6px;bottom:6px;width:1px;background:var(--hair)}
.mp-fr-tlrow{display:grid;grid-template-columns:46px 14px minmax(0,1fr);gap:0 10px;padding:7px 0;position:relative}
.mp-fr-tlyear{text-align:right;font:600 12px/1.5 "Songti SC","SimSun",serif;color:var(--ink);font-variant-numeric:tabular-nums}
.mp-fr-tlyear small{display:block;font-weight:400;font-size:10px;color:var(--faint)}
.mp-fr-tldot{position:relative}
.mp-fr-tldot::before{content:"";position:absolute;left:3px;top:6px;width:7px;height:7px;border-radius:50%;background:var(--card);border:1.5px solid var(--quan)}
.mp-fr-tlbody b{font-size:12.5px;color:var(--ink);font-weight:600;margin-right:6px}
.mp-fr-tlbody em{font-style:normal;font-size:10.5px;color:var(--faint);margin-left:4px}
.mp-fr-tlbody p{margin:2px 0 0;font-size:0.92em;line-height:1.75;color:var(--muted)}
.mp-fr-bars{position:relative;display:flex;align-items:flex-end;gap:6px;height:96px;margin:14px 0 4px;padding:0 2px}
.mp-fr-bars::before{content:"";position:absolute;left:2px;right:2px;top:50%;height:1px;background:var(--hair)}
.mp-fr-bcol{flex:1;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;height:100%;gap:4px}
.mp-fr-bcol i{display:block;width:100%;max-width:26px;border-radius:3px 3px 0 0;background:var(--quan);opacity:.85}
.mp-fr-bcol i.neg{background:var(--red);opacity:.7;border-radius:0 0 3px 3px}
.mp-fr-bcol span{font-size:10.5px;color:var(--faint);letter-spacing:.02em}
.mp-fr-bwrap{display:flex;flex-direction:column;justify-content:flex-end;height:100%;width:100%;align-items:center}
.mp-fr-bpos{display:flex;align-items:flex-end;height:50%;width:100%;justify-content:center}
.mp-fr-bneg{display:flex;align-items:flex-start;height:50%;width:100%;justify-content:center}
.mp-fr-kv{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 20px;margin:10px 0}
.mp-fr-kvi{display:flex;gap:8px;font-size:11.5px;line-height:1.7;color:var(--ink2);border-bottom:1px dotted var(--hair);padding-bottom:5px}
.mp-fr-kvi b{color:var(--label);font-weight:600;white-space:nowrap}
.mp-fr-action{margin:10px 0;padding:12px 14px;border-left:2px solid var(--quan);background:var(--band);border-radius:0 8px 8px 0}
.mp-fr-action b{font:600 13px/1.5 "Songti SC","SimSun",serif;color:var(--ink)}
.mp-fr-action em{font-style:normal;font-size:10.5px;color:var(--faint);margin-left:8px}
.mp-fr-action p{margin:4px 0 0;font-size:12px;line-height:1.85;color:var(--ink2)}
.mp-fr-steps{margin-top:6px;padding-left:18px;font-size:11.8px;line-height:1.85;color:var(--ink2)}
.mp-fr-avoid,.mp-fr-watch{margin-top:5px;font-size:11.3px;line-height:1.7;color:var(--faint)}
.mp-fr-avoid i,.mp-fr-watch i{display:inline-block;font-style:normal;font-size:10.5px;line-height:1.6;padding:0 6px;border-radius:4px;margin-right:6px;font-weight:600;letter-spacing:.02em}
.mp-fr-avoid i{color:var(--ji);background:color-mix(in srgb,var(--ji) 11%,transparent)}
.mp-fr-watch i{color:var(--lu);background:color-mix(in srgb,var(--lu) 13%,transparent)}
.mp-fr-vd{display:inline-block;font-size:10.5px;line-height:1.55;padding:0 6px;border-radius:4px;margin:0 5px 0 0;font-weight:600;vertical-align:1px}
.mp-fr-vd.v-bind{color:var(--lu);background:color-mix(in srgb,var(--lu) 12%,transparent)}
.mp-fr-vd.v-break{color:var(--ji);background:color-mix(in srgb,var(--ji) 11%,transparent)}
.mp-fr-vd.v-signal{color:var(--ke);background:color-mix(in srgb,var(--ke) 11%,transparent)}
.mp-fr-note{font-size:11px;line-height:1.8;color:var(--faint);border-left:1px solid var(--hair);padding-left:10px;margin:12px 0 2px;max-width:62em}
.mp-fr-ebox{margin:12px 0 2px;padding:9px 11px;border:1px solid var(--hair);background:var(--band);border-radius:8px}
.mp-fr-ebox>b{display:block;font-size:10px;letter-spacing:.12em;color:var(--quan);margin-bottom:6px}
.mp-fr-ebox span{display:inline-block;font-size:10.5px;line-height:1.6;color:var(--muted);border:1px solid var(--hair);background:var(--card);border-radius:999px;padding:1px 7px;margin:0 4px 4px 0}
.mp-fr-fold{margin:16px 0 0;border-top:1px solid var(--hair);padding-top:10px}
.mp-fr-fold summary{cursor:pointer;font-size:11.5px;color:var(--muted);letter-spacing:.04em}
.mp-fr-fold[open] summary{margin-bottom:8px}
@media (max-width:720px){
  .mp-fr-stats{grid-template-columns:1fr}
  .mp-fr-cols{grid-template-columns:1fr;gap:12px}
  .mp-fr-kv{grid-template-columns:1fr}
  .mp-fr-title{font-size:19px}
  .mp-fr-tl::before{left:44px}
  .mp-fr-tlrow{grid-template-columns:38px 12px minmax(0,1fr);gap:0 8px}
  .mp-fr-bars{gap:3px}
  /* 窄屏表格改「一条一块」：五列横排只会把「这一年」挤到屏幕外 */
  .mp-fr-tbl{border:0;border-radius:0;overflow:visible}
  .mp-fr-tbl table{min-width:0;font-size:12px}
  .mp-fr-tbl caption{padding:8px 0 6px;background:none}
  .mp-fr-tbl thead{display:none}
  .mp-fr-tbl tbody,.mp-fr-tbl tr,.mp-fr-tbl td{display:block}
  .mp-fr-tbl tr{border-bottom:1px solid var(--hair);padding:6px 0}
  .mp-fr-tbl tr:last-child{border-bottom:0}
  .mp-fr-tbl td{border:0;padding:3px 0;display:flex;gap:10px}
  .mp-fr-tbl td::before{content:attr(data-label);flex:none;width:58px;color:var(--faint);font-size:10.5px;letter-spacing:.06em;padding-top:1px}
  .mp-fr-tbl td:first-child{white-space:normal;font-weight:600;color:var(--ink)}
  .mp-fr-item-h{gap:6px 8px}
  .mp-fr-item-h b{font-size:15.5px}
  .mp-fr-item-h > span:not(.mp-fr-p):not(.mp-fr-conf):not(.mp-fr-iic){flex:1 1 100%;order:3;font-size:11.5px}
  .mp-fr-item-h .mp-fr-conf{order:2}
  .mp-fr-tlbody p{font-size:11.5px}
}
/* 宿主侧栏是「窗口宽、卡片窄」：@media 只看视口，1280 宽的窗口里 420 宽的卡片不会触发窄屏规则。
   这里补一份容器查询，和上面的视口规则同规则，保证侧栏里的全解也能单列、表格改一条一块。 */
@container (max-width:720px){
  .mp-fr-stats{grid-template-columns:1fr}
  .mp-fr-cols{grid-template-columns:1fr;gap:12px}
  .mp-fr-kv{grid-template-columns:1fr}
  .mp-fr-title{font-size:19px}
  .mp-fr-tl::before{left:44px}
  .mp-fr-tlrow{grid-template-columns:38px 12px minmax(0,1fr);gap:0 8px}
  .mp-fr-bars{gap:3px}
  .mp-fr-tbl{border:0;border-radius:0;overflow:visible}
  .mp-fr-tbl table{min-width:0;font-size:12px}
  .mp-fr-tbl caption{padding:8px 0 6px;background:none}
  .mp-fr-tbl thead{display:none}
  .mp-fr-tbl tbody,.mp-fr-tbl tr,.mp-fr-tbl td{display:block}
  .mp-fr-tbl tr{border-bottom:1px solid var(--hair);padding:6px 0}
  .mp-fr-tbl tr:last-child{border-bottom:0}
  .mp-fr-tbl td{border:0;padding:3px 0;display:flex;gap:10px}
  .mp-fr-tbl td::before{content:attr(data-label);flex:none;width:58px;color:var(--faint);font-size:10.5px;letter-spacing:.06em;padding-top:1px}
  .mp-fr-tbl td:first-child{white-space:normal;font-weight:600;color:var(--ink)}
  .mp-fr-item-h{gap:6px 8px}
  .mp-fr-item-h b{font-size:15.5px}
  .mp-fr-item-h > span:not(.mp-fr-p):not(.mp-fr-conf):not(.mp-fr-iic){flex:1 1 100%;order:3;font-size:11.5px}
  .mp-fr-item-h .mp-fr-conf{order:2}
  .mp-fr-tlbody p{font-size:11.5px}
}
@media print{
  .mp-fr{break-inside:auto}
  .mp-fr-plate{break-inside:auto;border-top:1px solid #ccc}
  .mp-fr-tbl{overflow:visible}
  /* 打印 / 存长图：吸顶导航改静态，免得长图里一块导航悬在内容中间；图标环由 absolute 改 static 归位；折叠的明细全展开，别让打印缺字 */
  .mp-fr-map{position:static !important;margin:2px 0 14px !important;padding:0 !important;box-shadow:none !important;border-bottom:none !important;backdrop-filter:none !important}
  .mp-fr-map a{box-shadow:none !important}
  .mp-fr-sic{position:static !important;float:right;opacity:.3 !important}
  .mp-fr-more,.mp-fr-szd{display:block}
  .mp-fr-more>summary,.mp-fr-szd>summary{display:none}
}

/* ── 全解视觉升级：读图导航、条目图标、置信度环、卡片化列表 ─────────
   解释还是那些字，先给图形入口：一页图标导航 + 每条判断一个主题图标 +
   置信度画成环；颜色全部走 panel-kit 的主题变量。 */
.mp-fr-sprite{position:absolute;width:0;height:0;overflow:hidden}
.mp-fr-ic{width:1em;height:1em;display:block;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.mp-fr-map{display:flex;flex-wrap:wrap;gap:6px;margin:2px 0 16px}
.mp-fr-map a{display:flex;flex-direction:column;align-items:center;gap:4px;min-width:54px;padding:8px 6px 6px;border:1px solid var(--hair);border-radius:10px;background:var(--card);color:var(--muted);text-decoration:none;font-size:10.5px;line-height:1.25;letter-spacing:.02em;text-align:center;transition:border-color var(--dur) var(--ease),color var(--dur) var(--ease),transform var(--dur) var(--ease)}
.mp-fr-map a:hover{border-color:var(--quan);color:var(--ink);transform:translateY(-1px)}
.mp-fr-nav-ic{width:26px;height:26px;border-radius:50%;border:1px solid var(--hair);background:var(--band);display:inline-flex;align-items:center;justify-content:center;color:var(--quan)}
.mp-fr-nav-ic .mp-fr-ic{width:14px;height:14px}
.mp-fr-ph{align-items:center;gap:8px}
.mp-fr-pic{width:28px;height:28px;flex:none;border-radius:50%;border:1px solid var(--hair);background:linear-gradient(160deg,var(--card),var(--band));display:inline-flex;align-items:center;justify-content:center;color:var(--quan);box-shadow:0 1px 2px color-mix(in srgb,var(--ink) 6%,transparent)}
.mp-fr-pic .mp-fr-ic{width:15px;height:15px}
.mp-fr-lead{padding-left:12px;border-left:2px solid color-mix(in srgb,var(--quan) 45%,var(--hair))}
.mp-fr-key{color:var(--ink);font-weight:600}
.mp-fr-sec h4{display:flex;align-items:center}
.mp-fr-sec h4::before{content:"";display:inline-block;width:6px;height:6px;flex:none;border-radius:2px;background:var(--quan);transform:rotate(45deg);margin-right:6px}
.mp-fr-stat{position:relative;overflow:hidden;border-radius:12px;background:linear-gradient(165deg,var(--card) 0%,color-mix(in srgb,var(--band) 75%,var(--card)) 100%)}
.mp-fr-sic{position:absolute;right:10px;top:10px;color:var(--quan);opacity:.28}
.mp-fr-sic .mp-fr-ic{width:22px;height:22px}
.mp-fr-col{border:1px solid var(--hair);border-radius:12px;padding:11px 13px;background:linear-gradient(165deg,var(--card),color-mix(in srgb,var(--band) 65%,var(--card)));min-width:0}
.mp-fr-col k{display:flex;align-items:center;gap:6px}
.mp-fr-cic{width:18px;height:18px;flex:none;border-radius:50%;border:1px solid var(--hair);background:var(--band);display:inline-flex;align-items:center;justify-content:center;color:var(--quan)}
.mp-fr-cic .mp-fr-ic{width:11px;height:11px}
.mp-fr-tbl{border-radius:12px}
.mp-fr-tbl caption::before{content:"";display:inline-block;width:6px;height:6px;border-radius:2px;background:var(--quan);transform:rotate(45deg);margin-right:6px}
.mp-fr-list{display:flex;flex-direction:column;gap:8px;margin:8px 0 0}
.mp-fr-item,.mp-fr-item:first-child{padding:11px 13px;border:1px solid var(--hair);border-radius:12px;background:linear-gradient(165deg,var(--card) 0%,color-mix(in srgb,var(--band) 60%,var(--card)) 100%)}
.mp-fr-item-h{align-items:center;gap:5px 8px}
.mp-fr-iic{width:24px;height:24px;flex:none;border-radius:50%;border:1px solid color-mix(in srgb,var(--quan) 35%,var(--hair));background:var(--card);display:inline-flex;align-items:center;justify-content:center;color:var(--quan)}
.mp-fr-iic .mp-fr-ic{width:13px;height:13px}
.mp-fr-p{min-width:14px}
.mp-fr-conf{margin-left:auto;gap:0}
.mp-fr-ring{width:34px;height:34px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;position:relative;flex:none;background:conic-gradient(var(--rc,var(--quan)) calc(var(--v,0)*1%),var(--hair) 0)}
.mp-fr-ring::before{content:"";position:absolute;inset:3px;border-radius:50%;background:var(--card)}
.mp-fr-ring i{position:relative;font-style:normal;font-size:8.5px;line-height:1;font-weight:600;color:var(--ink2);letter-spacing:0}
.mp-fr-ring.c-hi{--rc:var(--lu)}.mp-fr-ring.c-mid{--rc:var(--quan)}.mp-fr-ring.c-lo{--rc:var(--muted)}
.mp-fr-ev span{background:var(--card)}
.mp-fr-action{border-radius:0 12px 12px 0;padding:12px 14px}
.mp-fr-action-h{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.mp-fr-aic{width:26px;height:26px;flex:none;border-radius:50%;border:1px solid color-mix(in srgb,var(--quan) 35%,var(--hair));background:var(--card);display:inline-flex;align-items:center;justify-content:center;color:var(--quan)}
.mp-fr-aic .mp-fr-ic{width:14px;height:14px}
.mp-fr-action-h .mp-fr-conf{margin-left:auto}
.mp-fr-action p{margin-top:5px}
.mp-fr-steps{list-style:none;padding-left:0;counter-reset:frstep}
.mp-fr-steps li{position:relative;padding-left:24px;counter-increment:frstep}
.mp-fr-steps li::before{content:counter(frstep);position:absolute;left:0;top:2px;width:16px;height:16px;border-radius:50%;border:1px solid color-mix(in srgb,var(--quan) 45%,var(--hair));background:var(--card);color:var(--quan);font-size:9px;line-height:1;display:flex;align-items:center;justify-content:center;font-variant-numeric:tabular-nums}
.mp-fr-kvi{background:var(--card);border:1px solid var(--hair);border-radius:10px;padding:7px 10px}
.mp-fr-kvi b{display:inline-flex;align-items:center;gap:5px}
.mp-fr-kvi b::before{content:"";width:5px;height:5px;border-radius:50%;background:var(--quan);flex:none}
.mp-fr-ebox{border-radius:12px}
@media (max-width:720px){
  .mp-fr-map{gap:4px}
  .mp-fr-map a{min-width:48px;padding:6px 4px 5px;font-size:10px}
  .mp-fr-nav-ic{width:22px;height:22px}
  .mp-fr-item,.mp-fr-item:first-child{padding:10px 11px}
  .mp-fr-col{padding:10px 11px}
  .mp-fr-ring{width:30px;height:30px}
  .mp-fr-ring i{font-size:8px}
  .mp-fr-iic{width:22px;height:22px}
}
@container (max-width:720px){
  .mp-fr-map{gap:4px}
  .mp-fr-map a{min-width:48px;padding:6px 4px 5px;font-size:10px}
  .mp-fr-nav-ic{width:22px;height:22px}
  .mp-fr-item,.mp-fr-item:first-child{padding:10px 11px}
  .mp-fr-col{padding:10px 11px}
  .mp-fr-ring{width:30px;height:30px}
  .mp-fr-ring i{font-size:8px}
  .mp-fr-iic{width:22px;height:22px}
}

/* ── 全解视觉升级 二：版别主题色、吸顶导航、证据卡、术语着色、四正图 ─────────
   解释还是原来的字，只是把结构、来源和重点画出来；颜色全走主题变量，深浅自动跟随。 */
/* sticky 会被 .mp-it 的 overflow:hidden 吃掉；overflow:clip 同样按圆角裁剪但不建滚动容器 */
.mp-it:has(#mp-full-read){overflow:clip}
.mp-fr-map{position:sticky;top:0;z-index:6;margin:0 -4px 12px;padding:6px 4px;background:var(--bg);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-bottom:1px solid transparent;transition:border-color var(--dur) var(--ease),box-shadow var(--dur) var(--ease),padding var(--dur) var(--ease)}
.mp-fr-map.stuck{border-bottom-color:var(--hair);box-shadow:0 10px 16px -14px color-mix(in srgb,var(--ink) 35%,transparent);padding-top:4px;padding-bottom:4px}
.mp-fr-map.stuck a{padding:4px 6px 3px;min-width:46px}
.mp-fr-map.stuck .mp-fr-nav-ic{width:22px;height:22px}
.mp-fr-map a{transition:border-color var(--dur) var(--ease),color var(--dur) var(--ease),transform var(--dur) var(--ease),background var(--dur) var(--ease)}
.mp-fr-map a:hover{border-color:var(--fr-ac,var(--quan))}
.mp-fr-map a.on{border-color:var(--fr-ac,var(--quan));color:var(--ink);background:color-mix(in srgb,var(--fr-ac,var(--quan)) 9%,var(--card))}
.mp-fr-nav-ic{color:var(--fr-ac,var(--quan));border-color:color-mix(in srgb,var(--fr-ac,var(--quan)) 32%,var(--hair));transition:background var(--dur) var(--ease),color var(--dur) var(--ease),border-color var(--dur) var(--ease)}
.mp-fr-map a.on .mp-fr-nav-ic{background:var(--fr-ac,var(--quan));border-color:var(--fr-ac,var(--quan));color:var(--bg)}
.mp-fr-plate{scroll-margin-top:64px;border-radius:12px}
.mp-fr-plate.mp-fr-jump{animation:mpfrflash 1.4s var(--ease)}
@keyframes mpfrflash{0%{background:color-mix(in srgb,var(--fr-ac,var(--quan)) 13%,transparent)}100%{background:transparent}}
/* 版别主题色：图标圈 / 色轨 / 小标题 / 表格标题 / 对策轨统一用本版色 */
.mp-fr-ph b{color:var(--fr-ac,var(--quan))}
.mp-fr-pic{color:var(--fr-ac,var(--quan));border-color:color-mix(in srgb,var(--fr-ac,var(--quan)) 38%,var(--hair));background:linear-gradient(160deg,var(--card),color-mix(in srgb,var(--fr-ac,var(--quan)) 11%,var(--band)))}
.mp-fr-lead{border-left-color:color-mix(in srgb,var(--fr-ac,var(--quan)) 60%,var(--hair))}
.mp-fr-sec h4{color:var(--fr-ac,var(--quan))}
.mp-fr-sec h4::before{background:var(--fr-ac,var(--quan))}
.mp-fr-tbl caption{color:var(--fr-ac,var(--quan))}
.mp-fr-tbl caption::before{background:var(--fr-ac,var(--quan))}
.mp-fr-iic{color:var(--fr-ac,var(--quan));border-color:color-mix(in srgb,var(--fr-ac,var(--quan)) 42%,var(--hair))}
.mp-fr-cic,.mp-fr-aic{color:var(--fr-ac,var(--quan));border-color:color-mix(in srgb,var(--fr-ac,var(--quan)) 38%,var(--hair))}
.mp-fr-sic{color:var(--fr-ac,var(--quan))}
.mp-fr-action{border-left-color:var(--fr-ac,var(--quan))}
.mp-fr-steps li::before{color:var(--fr-ac,var(--quan));border-color:color-mix(in srgb,var(--fr-ac,var(--quan)) 52%,var(--hair))}
.mp-fr-kvi b::before{background:var(--fr-ac,var(--quan))}
.mp-fr-tldot::before{border-color:var(--fr-ac,var(--quan))}
.mp-fr-bcol i{background:var(--fr-ac,var(--quan))}
.mp-fr-ebox>b{color:var(--fr-ac,var(--quan))}
.mp-fr-note{border-left-color:color-mix(in srgb,var(--fr-ac,var(--quan)) 42%,var(--hair))}
/* 断语术语着色：星曜 / 四化 / 亮度。只上色，不改字。 */
.mp-tq{font-weight:600}
.mp-tq-star{color:var(--tg-bi)}
.mp-tq-lu{color:var(--lu)}
.mp-tq-quan{color:var(--quan)}
.mp-tq-ke{color:var(--ke)}
.mp-tq-ji{color:var(--ji)}
.mp-tq-mid{color:var(--muted)}
.mp-fr-ev em{display:inline-flex;align-items:center;gap:3px}
.mp-fr-ev em .mp-fr-ic{width:11px;height:11px}
/* 置信度环变成按钮：点开看「为什么是这个数」 */
.mp-fr-confbtn{border:0;background:none;padding:0;cursor:pointer;font:inherit;color:inherit;border-radius:50%;-webkit-appearance:none;appearance:none}
.mp-fr-confbtn:focus-visible{outline:2px solid var(--fr-ac,var(--quan));outline-offset:2px}
.mp-fr-map a:focus-visible,.mp-fr-szd>summary:focus-visible{outline:2px solid var(--fr-ac,var(--quan));outline-offset:2px;border-radius:6px}
.mp-fr-confbtn .mp-fr-ring{transition:transform var(--dur) var(--ease)}
.mp-fr-confbtn:hover .mp-fr-ring{transform:scale(1.08)}
.mp-fr-item.why-open{border-color:color-mix(in srgb,var(--fr-ac,var(--quan)) 45%,var(--hair))}
.mp-fr-why[hidden]{display:none}
.mp-fr-why{margin-top:9px;padding:9px 11px;border:1px solid var(--hair);border-radius:10px;background:var(--bg);font-size:0.92em;line-height:1.75;color:var(--ink2)}
.mp-fr-why-h{display:flex;align-items:center;gap:8px;margin-bottom:2px}
.mp-fr-why-h b{font:600 12px/1.5 "Songti SC","SimSun",serif;color:var(--ink)}
.mp-fr-why-tag{font-size:10px;letter-spacing:.06em;padding:0 7px;border-radius:999px;border:1px solid color-mix(in srgb,var(--fr-ac,var(--quan)) 45%,var(--hair));color:var(--fr-ac,var(--quan));background:var(--card)}
.mp-fr-why p{margin:0 0 6px;color:var(--muted)}
.mp-fr-why ul{list-style:none;margin:0 0 6px;padding:0;display:flex;flex-direction:column;gap:4px}
.mp-fr-why li{display:flex;gap:7px;align-items:flex-start;font-size:0.92em}
.mp-fr-why li .mp-fr-ic{width:12px;height:12px;flex:none;margin-top:4px;color:var(--fr-ac,var(--quan))}
.mp-fr-why small{display:block;font-size:10.5px;color:var(--faint)}
.mp-fr-ring-s{width:26px;height:26px}
.mp-fr-ring-s::before{inset:2.5px}
.mp-fr-ring-s i{font-size:7.5px}
.mp-fr-tlbody em{display:inline-block;vertical-align:middle}
.mp-fr-tlconf{display:inline-flex;vertical-align:middle}
/* 三方四正示意图：三角（三合）+ 虚线（对宫）+ 四张宫位卡 */
.mp-fr-sz{margin:12px 0 10px;padding:12px 10px 8px;border:1px solid var(--hair);border-radius:14px;background:linear-gradient(170deg,var(--card),color-mix(in srgb,var(--band) 70%,var(--card)))}
.mp-fr-sz svg{display:block;width:100%;max-width:330px;height:auto;margin:0 auto}
.mp-fr-sz .sz-opp{fill:none;stroke:var(--fr-ac,var(--quan));stroke-width:1.2;stroke-dasharray:4 4;opacity:.65}
.mp-fr-sz .sz-tri{fill:color-mix(in srgb,var(--fr-ac,var(--quan)) 10%,transparent);stroke:var(--fr-ac,var(--quan));stroke-width:1.5;stroke-linejoin:round}
.mp-fr-sz .sz-node{fill:var(--card);stroke:var(--fr-ac,var(--quan));stroke-width:1.5}
.mp-fr-sz .sz-node.ming{fill:var(--fr-ac,var(--quan))}
.mp-fr-sz .sz-t{fill:var(--ink);font-size:12px;font-weight:600;text-anchor:middle;dominant-baseline:central;font-family:"Songti SC","SimSun",serif}
.mp-fr-sz .sz-t.on{fill:var(--bg)}
.mp-fr-sz figcaption{display:flex;align-items:center;justify-content:center;gap:5px;flex-wrap:wrap;margin-top:4px;font-size:10.5px;color:var(--faint)}
.mp-fr-sz .sz-lg{display:inline-block;width:14px;height:0;border-top:2px solid var(--fr-ac,var(--quan));margin-left:6px;opacity:.85}
.mp-fr-sz .sz-lg-opp{border-top-style:dashed;opacity:.65}
.mp-fr-szg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:0 0 4px}
.mp-fr-szc{border:1px solid var(--hair);border-radius:12px;padding:9px 11px;background:var(--card);min-width:0}
.mp-fr-szc.ming{border-color:color-mix(in srgb,var(--fr-ac,var(--quan)) 45%,var(--hair));background:linear-gradient(165deg,color-mix(in srgb,var(--fr-ac,var(--quan)) 7%,var(--card)),var(--card))}
.mp-fr-szch{display:flex;align-items:center;gap:7px;flex-wrap:wrap}
.mp-fr-szch b{font:600 13.5px/1.4 "Songti SC","SimSun",serif;color:var(--ink)}
.mp-fr-szch i{font-style:normal;font-size:10.5px;line-height:1.5;color:var(--muted);flex:1 1 100%;order:3;padding-left:31px}
.mp-fr-szr{display:flex;gap:8px;margin-top:5px;font-size:11.5px;line-height:1.7;color:var(--ink2)}
.mp-fr-szr k{flex:none;width:30px;color:var(--faint);font-size:10.5px;letter-spacing:.06em;padding-top:1px}
.mp-fr-szr span{min-width:0;word-break:break-word}
.mp-fr-szd{margin:2px 0 8px}
.mp-fr-szd>summary{cursor:pointer;font-size:10.5px;letter-spacing:.04em;color:var(--faint);list-style:none;padding:4px 0}
.mp-fr-szd>summary::-webkit-details-marker{display:none}
.mp-fr-szd>summary::before{content:"▸ ";color:var(--faint)}
.mp-fr-szd[open]>summary::before{content:"▾ "}
/* ── 全解视觉升级 四：结构匹配度横条 + 十二宫总表宫位卡 ─────────────────── */
/* 结构匹配度：按本组最高分归一的长条，右端标百分比，窄屏单列不撑破 */
.mp-fr-mbar-fig{margin:12px 0 6px;padding:12px 14px 10px;border:1px solid var(--hair);border-radius:14px;background:linear-gradient(170deg,var(--card),color-mix(in srgb,var(--band) 70%,var(--card)))}
.mp-fr-mbar-fig>figcaption{font-size:10.5px;letter-spacing:.06em;color:var(--faint);margin-bottom:10px}
.mp-fr-mbars{display:flex;flex-direction:column;gap:11px}
.mp-fr-mbar-h{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin-bottom:5px}
.mp-fr-mbar-h b{font:600 13px/1.4 "Songti SC","SimSun",serif;color:var(--ink)}
.mp-fr-mbar-v{font:600 12px/1.4 "Songti SC","SimSun",serif;color:var(--fr-ac,var(--quan));font-variant-numeric:tabular-nums}
.mp-fr-mbar-track{height:10px;border-radius:999px;background:var(--band);border:1px solid var(--hair);overflow:hidden}
.mp-fr-mbar-track i{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,color-mix(in srgb,var(--fr-ac,var(--quan)) 55%,var(--card)),var(--fr-ac,var(--quan)))}
.mp-fr-mbar p{margin:6px 0 0;font-size:11.5px;line-height:1.75;color:var(--ink2)}
/* 十二宫总表宫位卡：12 张 3 列小卡，命/身宫描边、空宫灰、四化色点 */
.mp-fr-zgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:12px 0 6px}
.mp-fr-zcard{border:1px solid var(--hair);border-radius:12px;padding:8px 10px;background:var(--card);min-width:0}
.mp-fr-zcard b{display:inline-block;font:600 12.5px/1.5 "Songti SC","SimSun",serif;color:var(--ink);margin-right:5px}
.mp-fr-zcard>span{font-size:10.5px;color:var(--faint)}
.mp-fr-zcard p{margin:3px 0 0;font-size:11px;line-height:1.6;color:var(--ink2);min-width:0;word-break:break-word}
.mp-fr-zcard p em{font-style:normal;color:var(--faint)}
.mp-fr-zcard.ming{border-color:color-mix(in srgb,var(--fr-ac,var(--quan)) 50%,var(--hair));background:linear-gradient(165deg,color-mix(in srgb,var(--fr-ac,var(--quan)) 8%,var(--card)),var(--card))}
.mp-fr-zcard.ming b{color:var(--fr-ac,var(--quan))}
.mp-fr-zcard.empty p{color:var(--muted)}
.mp-fr-zhua{display:flex;gap:4px;margin-top:5px}
.mp-szdot{width:9px;height:9px;border-radius:50%;display:inline-block;flex:none}
.mp-szdot.t-lu{background:var(--lu)}
.mp-szdot.t-quan{background:var(--quan)}
.mp-szdot.t-ke{background:var(--ke)}
.mp-szdot.t-ji{background:var(--ji)}
.mp-szdot.t-o{background:var(--hair);border:1px solid var(--faint)}
/* 十神权重总表横条：五行配色，条宽按本组最大归一，右端百分比，对应的事 + 位置 pill 收在条下 */
.mp-fr-wbars{display:flex;flex-direction:column;gap:12px;margin:12px 0 6px}
.mp-fr-wbar-h{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin-bottom:5px}
.mp-fr-wbar-h b{font:600 13px/1.4 "Songti SC","SimSun",serif;color:var(--ink)}
.mp-fr-wbar-v{font:600 12px/1.4 "Songti SC","SimSun",serif;color:var(--fr-ac,var(--quan));font-variant-numeric:tabular-nums}
.mp-fr-wbar-track{height:11px;border-radius:999px;background:var(--band);border:1px solid var(--hair);overflow:hidden}
.mp-fr-wbar-track i{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,color-mix(in srgb,var(--wx-wood) 45%,var(--card)),var(--wx-wood))}
.mp-fr-wbar-track.wx-metal i{background:linear-gradient(90deg,color-mix(in srgb,var(--wx-metal) 45%,var(--card)),var(--wx-metal))}
.mp-fr-wbar-track.wx-earth i{background:linear-gradient(90deg,color-mix(in srgb,var(--wx-earth) 45%,var(--card)),var(--wx-earth))}
.mp-fr-wbar-track.wx-fire i{background:linear-gradient(90deg,color-mix(in srgb,var(--wx-fire) 45%,var(--card)),var(--wx-fire))}
.mp-fr-wbar-track.wx-water i{background:linear-gradient(90deg,color-mix(in srgb,var(--wx-water) 45%,var(--card)),var(--wx-water))}
.mp-fr-wbar p{margin:6px 0 0;font-size:11.5px;line-height:1.7;color:var(--ink2)}
.mp-fr-wbar-where{display:inline-block;margin-top:5px;padding:1px 8px;border-radius:999px;font-size:10px;line-height:1.7;color:var(--faint);background:var(--band);border:1px solid var(--hair)}
/* 四宫（胎元/命宫/身宫/胎息）：4 张单列宫卡，窄屏单列不撑破 */
.mp-fr-pgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin:12px 0 6px}
.mp-fr-pcard{border:1px solid var(--hair);border-radius:12px;padding:9px 11px;background:var(--card);min-width:0}
.mp-fr-pcard b{display:block;font:600 13px/1.5 "Songti SC","SimSun",serif;color:var(--ink)}
.mp-fr-pcard>span{font-size:12px;color:var(--fr-ac,var(--quan));font-variant-numeric:tabular-nums}
.mp-fr-pcard p{margin:4px 0 0;font-size:11px;line-height:1.65;color:var(--ink2);min-width:0;word-break:break-word}
@container (max-width:720px){.mp-fr-pgrid{grid-template-columns:1fr}}
/* 六亲位速查关系卡：6 张卡，主星 + 煞星一行，宫位意义做主体句 */
.mp-fr-kgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin:12px 0 6px}
.mp-fr-kin{border:1px solid var(--hair);border-radius:13px;padding:10px 12px 9px;background:linear-gradient(168deg,color-mix(in srgb,var(--fr-ac,var(--quan)) 6%,var(--card)),var(--card));min-width:0}
.mp-fr-kin>b{display:inline-block;font:700 13.5px/1.4 "Songti SC","SimSun",serif;color:var(--fr-ac,var(--quan));letter-spacing:.04em;margin-bottom:4px}
.mp-fr-kin-stars{display:flex;flex-wrap:wrap;align-items:baseline;gap:3px 6px;font-size:11.5px;line-height:1.55;color:var(--ink2);min-width:0}
.mp-fr-kin-stars em{font-style:normal;color:var(--muted)}
.mp-fr-kin-sha{color:var(--faint);font-size:10.5px}
.mp-fr-kin-sha::before{content:'· '}
.mp-fr-kin p{margin:6px 0 0;font-size:11.5px;line-height:1.7;color:var(--ink);min-width:0;word-break:break-word}
.mp-fr-kin p em{font-style:normal;color:var(--faint)}
/* 六亲星位速查（八字）强弱条卡：单列，强弱档映射填充条 + 落位 pill + 读法 */
.mp-fr-qgrid{display:flex;flex-direction:column;gap:8px;margin:12px 0 6px}
.mp-fr-qcard{border:1px solid var(--hair);border-radius:12px;padding:9px 12px 8px;background:var(--card);min-width:0}
.mp-fr-qh{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}
.mp-fr-qh>b{font:700 13px/1.4 "Songti SC","SimSun",serif;color:var(--ink);letter-spacing:.03em}
.mp-fr-qstar{font-size:11.5px;color:var(--ink2)}
.mp-fr-qv{margin-left:auto;font:600 11px/1.4 "Songti SC","SimSun",serif;color:var(--faint);font-variant-numeric:tabular-nums}
.mp-fr-qv.q-strong{color:var(--lu)}
.mp-fr-qv.q-none{color:var(--muted)}
.mp-fr-qbar{height:8px;border-radius:999px;background:var(--band);border:1px solid var(--hair);overflow:hidden;margin:6px 0}
.mp-fr-qbar i{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,color-mix(in srgb,var(--fr-ac,var(--quan)) 45%,var(--card)),var(--fr-ac,var(--quan)));transition:width .3s ease}
.mp-fr-qbar.q-none i{background:var(--hair)}
.mp-fr-qm{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;font-size:11px;line-height:1.6;color:var(--ink2);min-width:0}
.mp-fr-q-luo{font-size:10.5px;color:var(--fr-ac,var(--quan));background:color-mix(in srgb,var(--fr-ac,var(--quan)) 10%,var(--card));border:1px solid color-mix(in srgb,var(--fr-ac,var(--quan)) 30%,var(--hair));border-radius:999px;padding:1px 8px;flex:none}
.mp-fr-q-none{font-size:10.5px;color:var(--muted);font-style:normal}
.mp-fr-qread{color:var(--ink2)}
.mp-fr-qread .mp-fr-key{color:var(--ink)}
/* 关系里的三个卡点（紫微）卡点卡：3 张横排，序号 + 卡点名 + 宫位星曜 + 具体表现 */
.mp-fr-ggrid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:12px 0 6px}
.mp-fr-gcard{border:1px solid var(--hair);border-radius:12px;padding:10px 12px 11px;background:var(--card);min-width:0;display:flex;flex-direction:column;gap:5px}
.mp-fr-gh{display:flex;align-items:baseline;gap:7px}
.mp-fr-gnum{font:600 12px/1 "Songti SC","SimSun",serif;color:var(--fr-ac,var(--quan));flex:none}
.mp-fr-gh>b{font:700 13px/1.4 "Songti SC","SimSun",serif;color:var(--ink);letter-spacing:.03em}
.mp-fr-gpal{font-size:11px;line-height:1.55;color:var(--ink2)}
.mp-fr-gcard p{font-size:11.5px;line-height:1.6;color:var(--ink2);margin:0;min-width:0}
.mp-fr-gcard p .mp-fr-key{color:var(--ink)}
@container (max-width:720px){.mp-fr-ggrid{grid-template-columns:1fr}}
@media (max-width:720px){
  .mp-fr-map{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}
  .mp-fr-map::-webkit-scrollbar{display:none}
  .mp-fr-map a{flex:none}
  .mp-fr-plate{scroll-margin-top:56px}
  .mp-fr-szg{grid-template-columns:1fr}
  .mp-fr-sz{padding:10px 8px 6px}
  .mp-fr-why{padding:8px 9px}
  .mp-fr-zgrid{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media (max-width:480px){
  .mp-fr-zgrid{grid-template-columns:1fr}
  .mp-fr-kgrid{grid-template-columns:1fr}
}
@container (max-width:720px){
  .mp-fr-map{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}
  .mp-fr-map::-webkit-scrollbar{display:none}
  .mp-fr-map a{flex:none}
  .mp-fr-plate{scroll-margin-top:56px}
  .mp-fr-szg{grid-template-columns:1fr}
  .mp-fr-sz{padding:10px 8px 6px}
  .mp-fr-why{padding:8px 9px}
}
@media print{
  .mp-fr-map{display:none}
  .mp-fr-plate.mp-fr-jump{animation:none}
  .mp-fr-plate{scroll-margin-top:0}
  .mp-fr-why,.mp-fr-tlrow,.mp-fr-sz,.mp-fr-szc{break-inside:avoid}
  .mp-fr-confbtn .mp-fr-ring{transition:none}
}
@media (prefers-reduced-motion:reduce){
  .mp-fr-plate.mp-fr-jump{animation:none}
  .mp-fr-confbtn .mp-fr-ring{transition:none}
  .mp-fr-map a,.mp-fr-map{transition:none}
}
`;

  // 命宫三方四正：把 4 行表先画成一个「三角 + 对宫」小图，再配 4 张宫位卡，原表收进「看明细表」
  function sizhengHTML(b) {
    const rows = (b.rows || []).filter((r) => Array.isArray(r) && r.length >= 3);
    const pick = (re) => rows.find((r) => re.test(String(r[0] || '')));
    const ming = pick(/命宫/), qian = pick(/迁移/), guan = pick(/官禄/), cai = pick(/财帛/);
    if (!ming || !qian || !guan || !cai) return '';
    const node = (r, x, y, on) => `<circle class="sz-node${on ? ' ming' : ''}" cx="${x}" cy="${y}" r="21"/><text class="sz-t${on ? ' on' : ''}" x="${x}" y="${y + 0.5}">${esc(r[0])}</text>`;
    const svg = `<svg viewBox="0 0 320 204" aria-hidden="true" focusable="false"><path class="sz-opp" d="M73 100H247"/><path class="sz-tri" d="M52 100L160 36L160 168Z"/>${node(guan, 160, 36)}${node(cai, 160, 168)}${node(ming, 52, 100, true)}${node(qian, 268, 100)}</svg>`;
    const card = (r, on) => `<div class="mp-fr-szc${on ? ' ming' : ''}"><div class="mp-fr-szch"><span class="mp-fr-iic">${ic(iconForText(r[0]))}</span><b>${esc(r[0])}</b><i>${esc(r[3] || '')}</i></div><div class="mp-fr-szr"><k>主星</k><span>${richHTML(r[1] || '')}</span></div><div class="mp-fr-szr"><k>煞星</k><span>${richHTML(r[2] || '')}</span></div></div>`;
    return `<figure class="mp-fr-sz">${svg}<figcaption><span class="sz-lg"></span>三合：命宫 · 官禄 · 财帛<span class="sz-lg sz-lg-opp"></span>对宫：迁移</figcaption></figure><div class="mp-fr-szg">${card(ming, true)}${card(guan)}${card(cai)}${card(qian)}</div>`;
  }

  function tableHTML(b) {
    return `<div class="mp-fr-tbl"><table>${b.h ? `<caption>${esc(b.h)}</caption>` : ''}
        <thead><tr>${(b.cols || []).map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead>
        <tbody>${(b.rows || []).map((r) => `<tr>${r.map((c, ci) => `<td data-label="${esc((b.cols || [])[ci] || '')}">${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }

  function blockHTML(b) {
    if (!b) return '';
    if (b.t === 'stats') {
      return `<div class="mp-fr-stats">${(b.items || []).map((x) => `<div class="mp-fr-stat"><span class="mp-fr-sic">${ic(iconForText(x.k))}</span><k>${esc(x.k)}</k><v>${esc(x.v)}${x.s ? `<small>${esc(x.s)}</small>` : ''}</v>${x.n ? `<p>${esc(x.n)}</p>` : ''}</div>`).join('')}</div>`;
    }
    if (b.t === 'cols') {
      return `${b.h ? `<div class="mp-fr-sec"><h4>${esc(b.h)}</h4></div>` : ''}<div class="mp-fr-cols">${(b.items || []).map((x) => `<div class="mp-fr-col"><k><span class="mp-fr-cic">${ic(iconForText(`${x.k || ''} ${x.v || ''}`))}</span>${esc(x.k)}</k>${x.v ? `<b>${esc(x.v)}</b>` : ''}<p>${keyHTML(x.text || '')}</p></div>`).join('')}</div>`;
    }
    if (b.t === 'prose') {
      return `<div class="mp-fr-sec">${b.h ? `<h4>${esc(b.h)}</h4>` : ''}<p>${keyHTML(b.text || '')}</p></div>`;
    }
    if (b.t === 'table') {
      const tbl = tableHTML(b);
      const fig = /三方四正/.test(b.h || '') && (b.cols || [])[0] === '宫位' ? sizhengHTML(b) : '';
      if (fig) {
        return `${fig}<details class="mp-fr-szd"><summary>看明细表</summary>${tbl}</details>${b.note ? `<p class="mp-fr-tblnote">${esc(b.note)}</p>` : ''}`;
      }
      // 六亲位速查：把「六亲宫」画成关系卡（六亲名 + 主星/煞星 + 这组关系的主语），原表收进折叠——比纯表更聚焦「每组关系」
      if (/六亲位速查/.test(b.h || '') && (b.cols || [])[0] === '宫位') {
        const cards = (b.rows || []).filter((r) => Array.isArray(r) && r.length >= 3).map((r) => {
          const kin = String(r[0] || '');
          const main = String(r[1] || '—');
          const sha = String(r[2] || '');
          const sense = r[3] ? keyHTML(String(r[3])) : '';
          return `<div class="mp-fr-kin">
            <b>${esc(kin)}</b>
            <div class="mp-fr-kin-stars">${main === '—' || /空宫/.test(main) ? `<em>空宫</em>` : richHTML(main)}${sha && sha !== '—' && !/无明显/.test(sha) ? `<span class="mp-fr-kin-sha">${richHTML(sha)}</span>` : ''}</div>
            ${sense ? `<p>${sense}</p>` : ''}
          </div>`;
        }).join('');
        return `<div class="mp-fr-kgrid">${cards}</div>
          <details class="mp-fr-szd"><summary>看明细表</summary>${tbl}</details>${b.note ? `<p class="mp-fr-tblnote">${esc(b.note)}</p>` : ''}`;
      }
      // 六亲星位速查（八字）：把「六亲」画成强弱条卡——强弱档（极强/中/弱/无）映射成填充条，落位 pill + 读法，原表收进折叠
      if (/六亲星位速查/.test(b.h || '') && (b.cols || [])[0] === '六亲') {
        const QLV = { 极强: 100, 强: 74, 中上: 60, 中: 54, 弱: 30, 无: 6 };
        const cards = (b.rows || []).filter((r) => Array.isArray(r) && r.length >= 4).map((r) => {
          const kin = String(r[0] || '');
          const star = r[1] ? richHTML(String(r[1])) : '';
          const luo = String(r[2] || '');
          const q = String(r[3] || '');
          const pct = QLV[q] != null ? QLV[q] : 50;
          const qCls = q === '无' ? ' q-none' : q === '极强' ? ' q-strong' : '';
          const read = r[4] ? keyHTML(String(r[4])) : '';
          const luoHtml = /无/.test(luo) || luo === '—' ? `<em class="mp-fr-q-none">原局无</em>` : `<span class="mp-fr-q-luo">${esc(luo)}</span>`;
          return `<div class="mp-fr-qcard">
            <div class="mp-fr-qh"><b>${esc(kin)}</b>${star ? `<span class="mp-fr-qstar">${star}</span>` : ''}<span class="mp-fr-qv${qCls}">${esc(q)}</span></div>
            <div class="mp-fr-qbar${qCls}"><i style="width:${pct}%"></i></div>
            <div class="mp-fr-qm">${luoHtml}${read ? `<span class="mp-fr-qread">${read}</span>` : ''}</div>
          </div>`;
        }).join('');
        return `<div class="mp-fr-qgrid">${cards}</div>
          <details class="mp-fr-szd"><summary>看明细表</summary>${tbl}</details>${b.note ? `<p class="mp-fr-tblnote">${esc(b.note)}</p>` : ''}`;
      }
      // 关系里的三个卡点（紫微）：把「节奏 / 共同作品 / 内在余量」画成 3 张卡点卡——序号 + 卡点名 + 宫位星曜（术语着色）+ 具体表现，原表收进折叠
      if (/关系里的三个卡点/.test(b.h || '') && (b.cols || [])[0] === '卡点') {
        const NUM = ['①', '②', '③'];
        const cards = (b.rows || []).filter((r) => Array.isArray(r) && r.length >= 3).map((r, i) => {
          const name = String(r[0] || '');
          const palace = r[1] ? richHTML(String(r[1])) : '';
          const text = r[2] ? keyHTML(String(r[2])) : '';
          return `<div class="mp-fr-gcard">
            <div class="mp-fr-gh"><span class="mp-fr-gnum">${NUM[i % NUM.length] || '·'}</span><b>${esc(name)}</b></div>
            ${palace ? `<div class="mp-fr-gpal">${palace}</div>` : ''}
            ${text ? `<p>${text}</p>` : ''}
          </div>`;
        }).join('');
        return `<div class="mp-fr-ggrid">${cards}</div>
          <details class="mp-fr-szd"><summary>看明细表</summary>${tbl}</details>${b.note ? `<p class="mp-fr-tblnote">${esc(b.note)}</p>` : ''}`;
      }
      // 结构匹配度：先把「你先像哪一种」画成百分比横条（按本组最高分归一），原表收进折叠
      if (/结构匹配度/.test(b.h || '') && (b.cols || [])[0] === '角色') {
        const rows = (b.rows || []).filter((r) => Array.isArray(r) && r.length >= 2);
        const scores = rows.map((r) => parseFloat(String(r[1]).replace(/[%％]/g, '')) || 0);
        const max = Math.max(0.001, ...scores);
        const cards = rows.map((r, i) => {
          const s = scores[i];
          const note = r[2] ? keyHTML(String(r[2])) : '';
          return `<div class="mp-fr-mbar">
            <div class="mp-fr-mbar-h"><b>${esc(r[0])}</b><span class="mp-fr-mbar-v">${esc(r[1])}</span></div>
            <div class="mp-fr-mbar-track"><i style="width:${Math.round(s / max * 100)}%"></i></div>
            ${note ? `<p>${note}</p>` : ''}
          </div>`;
        }).join('');
        return `<figure class="mp-fr-mbar-fig"><figcaption>先像哪一种，看右侧百分比</figcaption><div class="mp-fr-mbars">${cards}</div></figure>
          <details class="mp-fr-szd"><summary>看明细表</summary>${tbl}</details>${b.note ? `<p class="mp-fr-tblnote">${esc(b.note)}</p>` : ''}`;
      }
      // 十二宫总表：画成 12 张宫位小卡（宫名 + 主星/空宫 + 生年四化色点），原表收进折叠——比纯表格更好扫
      if (/十二宫总表/.test(b.h || '') && (b.cols || [])[0] === '宫位') {
        const rows = (b.rows || []).filter((r) => Array.isArray(r) && r.length >= 2);
        const cards = rows.map((r) => {
          const name = String(r[0] || '');
          const main = String(r[2] || '—');
          const empty = /空宫/.test(main);
          const hua = r[4] ? String(r[4]) : '';
          const huaDots = hua ? hua.split(/[、,，]/).filter(Boolean).map((h) => {
            const t = HUA_CLS(h);
            return `<i class="mp-szdot t-${t}" title="${esc(h)}" aria-label="生年四化：${esc(h)}"></i>`;
          }).join('') : '';
          return `<div class="mp-fr-zcard${/命宫|身宫/.test(name) ? ' ming' : ''}${empty ? ' empty' : ''}">
            <b>${esc(name)}</b><span>${esc(r[1] || '—')}</span>
            <p>${empty ? '<em>空宫</em>' : keyHTML(main)}</p>
            ${huaDots ? `<div class="mp-fr-zhua">${huaDots}</div>` : ''}
          </div>`;
        }).join('');
        return `<div class="mp-fr-zgrid">${cards}</div>
          <details class="mp-fr-szd"><summary>看明细表</summary>${tbl}</details>${b.note ? `<p class="mp-fr-tblnote">${esc(b.note)}</p>` : ''}`;
      }
      // 十神权重总表（八字）：把「十神权重」画成一组横向条——印/官杀/财/食伤/比劫权重按本组最大归一，右端标百分比，对应的事与「在这张盘里的位置」收在条下，原表收进折叠
      if (/十神权重总表/.test(b.h || '') && (b.cols || [])[0] === '十神') {
        const SHISHEN_WX = { 印: 'wx-wood', 官杀: 'wx-metal', 财: 'wx-earth', 食伤: 'wx-fire', 比劫: 'wx-water' };
        const rows = (b.rows || []).filter((r) => Array.isArray(r) && r.length >= 2);
        const weights = rows.map((r) => parseFloat(String(r[1]).replace(/[%％]/g, '')) || 0);
        const max = Math.max(0.001, ...weights);
        const bars = rows.map((r, i) => {
          const s = String(r[0] || '');
          const pct = Math.round(weights[i] / max * 100);
          const wCls = SHISHEN_WX[s] || '';
          const matters = r[2] ? esc(String(r[2])) : '';
          const where = r[3] && String(r[3]) !== '—' ? String(r[3]) : '';
          return `<div class="mp-fr-wbar">
            <div class="mp-fr-wbar-h"><b>${esc(s)}</b><span class="mp-fr-wbar-v">${esc(r[1])}</span></div>
            <div class="mp-fr-wbar-track${wCls ? ' ' + wCls : ''}"><i style="width:${pct}%"></i></div>
            ${matters ? `<p>${matters}</p>` : ''}${where ? `<span class="mp-fr-wbar-where">${esc(where)}</span>` : ''}
          </div>`;
        }).join('');
        return `<div class="mp-fr-wbars">${bars}</div>
          <details class="mp-fr-szd"><summary>看明细表</summary>${tbl}</details>${b.note ? `<p class="mp-fr-tblnote">${esc(b.note)}</p>` : ''}`;
      }
      // 四宫（八字）：把「胎元/命宫/身宫/胎息」画成 4 张宫卡（宫名 + 干支 + 口径），原表收进折叠——一眼扫出四柱四宫
      if (/^四宫$/.test(b.h || '') && (b.cols || [])[0] === '宫') {
        const rows = (b.rows || []).filter((r) => Array.isArray(r) && r.length >= 2);
        const cards = rows.map((r) => {
          const name = String(r[0] || '');
          const ganzhi = String(r[1] || '—');
          const kou = r[2] ? keyHTML(String(r[2])) : '';
          return `<div class="mp-fr-pcard">
            <b>${esc(name)}</b><span>${esc(ganzhi)}</span>
            ${kou ? `<p>${kou}</p>` : ''}
          </div>`;
        }).join('');
        return `<div class="mp-fr-pgrid">${cards}</div>
          <details class="mp-fr-szd"><summary>看明细表</summary>${tbl}</details>${b.note ? `<p class="mp-fr-tblnote">${esc(b.note)}</p>` : ''}`;
      }
      return `${tbl}${b.note ? `<p class="mp-fr-tblnote">${esc(b.note)}</p>` : ''}`;
    }
    if (b.t === 'list') {
      const items = b.items || [];
      const confItems = items.filter((x) => x.conf != null && x.conf !== '');
      // 只有长清单（七件事这类 6 条以上、且多数带把握度）才加筛选；普通短清单不加工具栏。
      const filterable = items.length >= 6 && confItems.length >= 4;
      const hi = confItems.filter((x) => confTier(x.conf).n >= 80).length;
      const lo = confItems.filter((x) => confTier(x.conf).n < 60).length;
      const bar = filterable ? `<div class="mp-fr-flt" role="group" aria-label="按把握度筛选"><button type="button" data-fr-flt="all" aria-pressed="true">全部 ${items.length}</button><button type="button" data-fr-flt="hi" aria-pressed="false">高把握 ≥80 ${hi}</button><button type="button" data-fr-flt="lo" aria-pressed="false">需留意 &lt;60 ${lo}</button><span class="mp-fr-flt-n" aria-live="polite">共 ${items.length} 条</span></div>` : '';
      const rows = items.map((x) => {
        const cid = x.conf ? `mp-fr-w${++uid}` : '';
        // 长清单默认只给「结论行」（图标 + 标题 + 首句 + 置信环），全文与依据收进 <details>，
        // 点开再看；不减字，全部原文仍在 DOM。短清单照旧整条展开。
        const fold = filterable && (x.text || (x.ev && x.ev.length));
        return `<div class="mp-fr-item"${x.conf ? ` data-conf="${esc(x.conf)}"` : ''}>
        <div class="mp-fr-item-h"><span class="mp-fr-iic">${ic(iconForText(`${x.sub || ''} ${x.title || ''}`))}</span>${x.p ? `<span class="mp-fr-p">${esc(x.p)}</span>` : (x.no ? `<span class="mp-fr-p">${esc(x.no)}</span>` : '')}<b>${esc(x.title)}</b>${x.sub ? `<span>${esc(x.sub)}</span>` : ''}${x.conf ? confBtn(x.conf, cid) : ''}</div>
        ${fold ? `<details class="mp-fr-more"><summary>${x.text ? `<span class="mp-fr-lead">${leadOf(x.text)}</span>` : ''}看全文与依据</summary>${x.text ? `<p>${keyHTML(x.text)}</p>` : ''}${x.ev && x.ev.length ? `<div class="mp-fr-ev"><em>${ic('scale')}依据</em>${x.ev.map((e) => `<span>${esc(e)}</span>`).join('')}</div>` : ''}</details>`
          : `${x.text ? `<p>${keyHTML(x.text)}</p>` : ''}${x.ev && x.ev.length ? `<div class="mp-fr-ev"><em>${ic('scale')}依据</em>${x.ev.map((e) => `<span>${esc(e)}</span>`).join('')}</div>` : ''}`}
        ${x.conf ? whyHTML(x.conf, x.ev, cid) : ''}
      </div>`;
      }).join('');
      const list = `<div class="mp-fr-list">${rows}</div>`;
      const note = filterable ? `<p class="mp-fr-flt-empty" hidden>这一档没有条目，切回「全部」看其他判断。</p>` : '';
      return `${b.h ? `<div class="mp-fr-sec"><h4>${esc(b.h)}</h4></div>` : ''}${filterable ? `<div class="mp-fr-listbox">${bar}${list}${note}</div>` : list}`;
    }
    if (b.t === 'timeline') {
      return `${b.h ? `<div class="mp-fr-sec"><h4>${esc(b.h)}</h4></div>` : ''}<div class="mp-fr-tl">${(b.items || []).map((x) => {
        // 时间轴的小环与清单里的置信度同源：都能点开看档位说明，不只给一个数字。
        const cid = x.conf ? `mp-fr-w${++uid}` : '';
        return `<div class="mp-fr-tlrow">
        <div class="mp-fr-tlyear">${esc(x.year)}<small>${x.age != null ? `${x.age} ${b.ageConvention === 'zhxu' ? '虚岁' : '周岁'}` : ''}</small></div>
        <div class="mp-fr-tldot"></div>
        <div class="mp-fr-tlbody">${VD[x.verdict] ? `<span class="mp-fr-vd v-${x.verdict}" title="${esc(VD[x.verdict].t)}" aria-label="窗口判词：${esc(VD[x.verdict].t)}">${esc(VD[x.verdict].s)}</span>` : ''}<b>${esc(x.title || '')}</b><em>${x.conf ? `<span class="mp-fr-tlconf">${confBtn(x.conf, cid)}</span>` : ''}</em><p>${esc(x.note || '')}</p>${x.conf ? whyHTML(x.conf, x.ev, cid) : ''}</div>
      </div>`;
      }).join('')}</div>`;
    }
    if (b.t === 'bars') {
      const max = Math.max(0.001, ...(b.items || []).map((x) => Math.abs(Number(x.v) || 0)));
      return `<div class="mp-fr-bars">${(b.items || []).map((x) => {
        const h = Math.round(Math.abs(Number(x.v) || 0) / max * 44);
        const neg = Number(x.v) < 0;
        return `<div class="mp-fr-bcol"><div class="mp-fr-bwrap"><div class="mp-fr-bpos">${neg ? '' : `<i style="height:${h}px"></i>`}</div><div class="mp-fr-bneg">${neg ? `<i class="neg" style="height:${h}px"></i>` : ''}</div></div><span>${esc(x.label)}</span></div>`;
      }).join('')}</div>`;
    }
    if (b.t === 'kv') {
      return `<div class="mp-fr-kv">${(b.items || []).map((x) => `<div class="mp-fr-kvi"><b>${esc(x[0])}</b><span>${esc(x[1])}</span></div>`).join('')}</div>`;
    }
    if (b.t === 'action') {
      // 一条判断 = 一句怎么做 + 三条落地的 + 一条明确不做的 + 一条怎么验。
      // 少了后三样，这一栏就只是口号。
      const cid = b.conf ? `mp-fr-w${++uid}` : '';
      const steps = (Array.isArray(b.steps) && b.steps.length)
        ? `<ol class="mp-fr-steps">${b.steps.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>` : '';
      const avoid = b.avoid ? `<p class="mp-fr-avoid"><i>不要</i>${esc(b.avoid)}</p>` : '';
      const watch = b.watch ? `<p class="mp-fr-watch"><i>怎么验</i>${esc(b.watch)}</p>` : '';
      return `<div class="mp-fr-action"><div class="mp-fr-action-h"><span class="mp-fr-aic">${ic('compass')}</span><b>${esc(b.p)}　${esc(b.title)}</b>${b.conf ? confBtn(b.conf, cid) : ''}</div><p>${richHTML(b.text)}</p>${steps}${avoid}${watch}${b.conf ? whyHTML(b.conf, null, cid) : ''}</div>`;
    }
    if (b.t === 'note') return `<p class="mp-fr-note">${esc(b.text)}</p>`;
    if (b.t === 'evidence') {
      return `<div class="mp-fr-ebox"><b>${esc(b.h || '本页依据')}</b>${(b.items || []).map((x) => `<span>${esc(x)}</span>`).join('')}</div>`;
    }
    return '';
  }

  function plateTitle(p) {
    const name = PLATE_LABEL[p.id] || p.kicker || `第${p.no}版`;
    return String(p.title || name);
  }

  function plateHTML(p, i) {
    const pic = PLATE_IC[p.id] || iconForText(`${p.kicker || ''} ${p.title || ''}`);
    return `<section class="mp-fr-plate" id="mp-fr-p${i + 1}" data-ac="${esc(p.id || '')}" data-title="${esc(plateTitle(p))}" style="${accOf(p)}" hidden>
      <div class="mp-fr-ph"><span class="mp-fr-pic">${ic(pic)}</span><b>第${esc(p.no)}版</b><span>${esc(p.kicker || '')}</span><em>${esc(p.right || '')}</em></div>
      <h3 class="mp-fr-title">${esc(p.title)}</h3>
      ${p.lead ? `<p class="mp-fr-lead">${keyHTML(p.lead)}</p>` : ''}
      ${(p.blocks || []).map(blockHTML).join('')}
    </section>`;
  }

  function html(fr) {
    if (!fr || !fr.plates || !fr.plates.length) return '';
    uid = 0;
    // 版数由数据算，不再写死「十一版」：加一版就自动跟着变
  const versions = fr.versionLabel || `${(fr.plates || []).length} 版`;
    const readNote = fr.readNote || '按「骨架 → 七件事 → 走过的路 → 出处 → 事业 → 婚姻 → 健康 → 行运 → 对策 → 口径」读一遍。置信度是结构确定度，不是事情发生的概率。';
    const nav = fr.plates.map((p, i) => {
      const name = PLATE_LABEL[p.id] || p.kicker || `第${p.no}版`;
      return `<button type="button" class="mp-fr-card" data-frp="${i + 1}" aria-expanded="false" aria-controls="mp-fr-p${i + 1}" style="${accOf(p)}"><span class="mp-fr-cardt">${ic(PLATE_IC[p.id] || iconForText(`${p.kicker || ''} ${p.title || ''}`))}${esc(name)}<i>第${esc(p.no)}版</i></span><span class="mp-fr-cardx">${esc(plateTitle(p))}</span></button>`;
    }).join('');
    // 字号偏好：读本地存储的档位（-1/0/1），重排后也还原，避免每次刷新都回标准字
    let fsStep = 0;
    try { fsStep = Number(window.localStorage.getItem('mp-fr-fs')) || 0; } catch (e) { fsStep = 0; }
    fsStep = Math.max(-1, Math.min(1, fsStep));
    const fsScale = [0.9, 1, 1.15][fsStep + 1];
    const fsBtn = (s) => `<button type="button" data-frfs="${s}" aria-label="${s < 0 ? '缩小字号' : s > 0 ? '放大字号' : '标准字号'}" title="${s < 0 ? '缩小字号' : s > 0 ? '放大字号' : '标准字号'}"${s === fsStep ? ' class="on" aria-pressed="true"' : ''}>${s < 0 ? 'A−' : s > 0 ? 'A+' : 'A'}</button>`;
    return `<div class="mp-fr" id="mp-full-read"${fsScale === 1 ? '' : ` style="--fr-fs:${fsScale}"`}>
      ${sprite()}
      <div class="mp-fr-head"><b>${esc(fr.title || '盘面全解')}</b><span>${esc((fr.meta && fr.meta.structure) || '')}</span><i>${esc(versions)} · 每条判断带依据与置信度</i><span class="mp-fr-fs" role="group" aria-label="字号">${fsBtn(-1)}${fsBtn(0)}${fsBtn(1)}</span></div>
      <p class="mp-fr-note-top">${esc(readNote)}</p>
      <div class="mp-fr-toolbar"><button type="button" class="mp-fr-allbtn" data-fr-all="1">全部展开</button><span class="mp-fr-hint">点一版展开原文，再点收起 · 也可直接看下面默认显示的「盘面具体信息」</span></div>
      <nav class="mp-fr-atlas" aria-label="全解读图">${nav}</nav>
      ${fr.plates.map(plateHTML).join('')}
    </div>`;
  }

  // 交互只挂一次、挂在 document 上：面板/单页都会重排结果，绑在节点上会随 innerHTML 被冲掉。
  // 宿主可能把面板放进 Shadow DOM：查节点要跨 shadow root 扫，点击靠 composedPath 找回真正目标，
  // 滚动监听每个影子根都要挂一份（scroll 不冒泡，也不穿透 shadow 边界）。
  let bound = false;
  function bindGlobal() {
    if (bound || typeof document === 'undefined' || typeof window === 'undefined') return;
    bound = true;
    let raf = 0;
    let refreshTimer = 0;
    const scopes = new Set();
    let roots = [];
    // 结果既可能在整页里滚（window），也可能嵌在宿主面板的滚动容器里（比如 .mp-wrap）。
    // 找离 root 最近的可纵向滚动祖先；找不到就按 window 算。
    const scrollBoxOf = (el) => {
      for (let p = el.parentElement; p && p !== document.body && p !== document.documentElement; p = p.parentElement) {
        const cs2 = window.getComputedStyle(p);
        if (/(auto|scroll|overlay)/.test(cs2.overflowY) && p.scrollHeight > p.clientHeight + 2) return p;
      }
      return null;
    };
    const spy = () => {
      raf = 0;
      for (const root of roots) {
        if (!root.isConnected) continue;
        const nav = root.querySelector('.mp-fr-map');
        if (!nav) continue;
        const links = nav.querySelectorAll('a');
        const plates = root.querySelectorAll('.mp-fr-plate');
        if (!links.length || !plates.length) continue;
        const sc = scrollBoxOf(root);
        const cs = sc ? window.getComputedStyle(sc) : null;
        const padTop = sc ? (parseFloat(cs.paddingTop) || 0) + sc.clientTop : 0;
        const sr = sc ? sc.getBoundingClientRect() : null;
        const nb = nav.getBoundingClientRect();
        // 判定线落在目录下方约 1/6 屏处：新版标题刚露头就亮，别等它顶到目录底下才换。
        const line = nb.bottom + Math.min(160, Math.max(80, (window.innerHeight || 800) * 0.18));
        let cur = 0;
        for (let i = 0; i < plates.length; i++) {
          if (plates[i].getBoundingClientRect().top <= line) cur = i;
        }
        // 滚到底时最后一版往往只露出半截，到不了判定线；到底就认最后一版。
        const atBottom = sc
          ? sc.scrollHeight > sc.clientHeight + 4 && sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 4
          : document.documentElement.scrollHeight > window.innerHeight + 4 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
        if (atBottom) cur = plates.length - 1;
        for (let i = 0; i < links.length; i++) {
          const on = i === cur;
          links[i].classList.toggle('on', on);
          if (on) links[i].setAttribute('aria-current', 'location'); else links[i].removeAttribute('aria-current');
        }
        // 窄屏导航是一行横滑：当前版换人时把那格滚到中间，别让高亮躲在屏幕外
        const key = String(cur);
        if (nav.dataset.frCur !== key) {
          nav.dataset.frCur = key;
          if (nav.scrollWidth > nav.clientWidth + 4 && links[cur]) {
            const ar = links[cur].getBoundingClientRect();
            const nr = nav.getBoundingClientRect();
            nav.scrollLeft += (ar.left + ar.width / 2) - (nr.left + nr.width / 2);
          }
        }
        const rb = root.getBoundingClientRect();
        const scrolled = sc ? sc.scrollTop > 2 : window.scrollY > 2;
        const edge = sr ? sr.top + padTop : 0;
        nav.classList.toggle('stuck', scrolled && nb.top <= edge + 2 && rb.bottom > nb.bottom + 4);
      }
    };
    const onScroll = () => { if (!raf) raf = window.requestAnimationFrame(spy); };
    function scheduleRefresh() { if (!refreshTimer) refreshTimer = window.setTimeout(refresh, 120); }
    function refresh() {
      refreshTimer = 0;
      const found = [];
      const seen = new Set();
      const scan = (node) => {
        if (!node || seen.has(node)) return;
        seen.add(node);
        if (node !== document && node.nodeType === 11 && !scopes.has(node)) {
          scopes.add(node);
          try { node.addEventListener('scroll', onScroll, { capture: true, passive: true }); } catch (e) {}
          try { new MutationObserver(scheduleRefresh).observe(node, { childList: true, subtree: true }); } catch (e) {}
        }
        let all = [];
        try { all = node.querySelectorAll ? node.querySelectorAll('*') : []; } catch (e) {}
        for (const el of all) {
          if (el.id === 'mp-full-read' && !found.includes(el)) found.push(el);
          if (el.shadowRoot) scan(el.shadowRoot);
        }
        let direct = null;
        try { direct = node.getElementById ? node.getElementById('mp-full-read') : null; } catch (e) {}
        if (direct && !found.includes(direct)) found.push(direct);
      };
      scan(document);
      for (const s of [...scopes]) scan(s);
      roots = found;
      spy();
    }
    document.addEventListener('click', (e) => {
      const path = typeof e.composedPath === 'function' ? e.composedPath() : [e.target];
      const pick = (sel) => {
        for (const n of path) {
          if (n && n.nodeType === 1 && n.closest) {
            const m = n.closest(sel);
            if (m) return m;
          }
        }
        return null;
      };
      const card = pick('.mp-fr-card');
      if (card) {
        const id = card.getAttribute('data-frp');
        const fr = card.closest('#mp-full-read');
        const plate = id && fr ? fr.querySelector('#mp-fr-p' + id) : null;
        if (!plate) return;
        const open = plate.hidden;
        plate.hidden = !open;
        card.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (open) {
          const reduce = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          if (plate.scrollIntoView) plate.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' });
        }
        return;
      }
      const allBtn = pick('[data-fr-all]');
      if (allBtn) {
        const fr = allBtn.closest('#mp-full-read');
        if (!fr) return;
        const open = allBtn.getAttribute('data-fr-all') === '0';
        for (const p of fr.querySelectorAll('.mp-fr-plate')) p.hidden = !open;
        for (const c of fr.querySelectorAll('.mp-fr-card')) c.setAttribute('aria-expanded', open ? 'true' : 'false');
        allBtn.setAttribute('data-fr-all', open ? '1' : '0');
        allBtn.textContent = open ? '全部收起' : '全部展开';
        onScroll();
        return;
      }
      const fb = pick('.mp-fr-flt button');
      if (fb) {
        const box = fb.closest('.mp-fr-listbox');
        if (!box) return;
        const mode = fb.getAttribute('data-fr-flt') || 'all';
        const items = box.querySelectorAll('.mp-fr-list > .mp-fr-item');
        let shown = 0;
        for (const item of items) {
          const raw = item.getAttribute('data-conf');
          const c = raw == null ? NaN : Number(raw);
          const ok = mode === 'all' || (mode === 'hi' && c >= 80) || (mode === 'lo' && c < 60);
          item.hidden = !ok;
          if (ok) shown++;
        }
        for (const b2 of box.querySelectorAll('.mp-fr-flt button')) b2.setAttribute('aria-pressed', b2 === fb ? 'true' : 'false');
        const note = box.querySelector('.mp-fr-flt-n');
        if (note) note.textContent = mode === 'all' ? `共 ${items.length} 条` : `显示 ${shown} / ${items.length} 条`;
        const empty = box.querySelector('.mp-fr-flt-empty');
        if (empty) empty.hidden = shown > 0;
        onScroll();
        return;
      }
      const btn = pick('.mp-fr-confbtn');
      if (btn) {
        const id = btn.getAttribute('aria-controls');
        let panel = null;
        if (id) {
          let scope = null;
          try { scope = btn.getRootNode ? btn.getRootNode() : null; } catch (e2) { scope = null; }
          if (scope && scope.getElementById) panel = scope.getElementById(id);
          if (!panel) panel = document.getElementById(id);
        }
        if (!panel) return;
        const open = panel.hidden;
        panel.hidden = !open;
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        const item = btn.closest('.mp-fr-item, .mp-fr-action, .mp-fr-tlrow');
        if (item) item.classList.toggle('why-open', open);
        onScroll();
        return;
      }
      const fsb = pick('.mp-fr-fs button');
      if (fsb) {
        const fr = fsb.closest('.mp-fr');
        if (!fr) return;
        const step = Number(fsb.getAttribute('data-frfs')) || 0;
        const scale = [0.9, 1, 1.15][step + 1] ?? 1;
        if (scale === 1) fr.style.removeProperty('--fr-fs'); else fr.style.setProperty('--fr-fs', String(scale));
        for (const b2 of fr.querySelectorAll('.mp-fr-fs button')) b2.classList.toggle('on', b2 === fsb);
        try { window.localStorage.setItem('mp-fr-fs', String(step)); } catch (e2) {}
        onScroll();
        return;
      }
      const a = pick('.mp-fr-map a');
      if (a) {
        const href = a.getAttribute('href') || '';
        const root = a.closest('#mp-full-read');
        let target = null;
        if (href.charAt(0) === '#' && root) { try { target = root.querySelector(href); } catch (e3) { target = null; } }
        if (!target) return;
        e.preventDefault();
        const reduce = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        // 落点要露在吸顶目录下面：按当前目录实际高度与滚动容器顶部内边距算，目录换行/窄屏都跟得上。
        const sc = scrollBoxOf(root);
        const inset = sc ? (parseFloat(window.getComputedStyle(sc).paddingTop) || 0) + sc.clientTop : 0;
        const navEl = a.closest('.mp-fr-map');
        target.style.scrollMarginTop = `${inset + (navEl ? navEl.offsetHeight : 0) + 10}px`;
        if (target.scrollIntoView) target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
        target.classList.remove('mp-fr-jump');
        if (!reduce) {
          void target.offsetWidth;
          target.classList.add('mp-fr-jump');
          setTimeout(() => target.classList.remove('mp-fr-jump'), 1500);
        }
        if (window.history && window.history.replaceState) {
          try { window.history.replaceState(null, '', href); } catch (_) { /* file:// 下可能被拒，忽略 */ }
        }
        onScroll();
        return;
      }
      if (pick('.mp-it-head')) setTimeout(onScroll, 60);
    });
    // capture 挂在 document 上：任意滚动容器的 scroll 事件都会经过这里，window 滚动也能收到，一次广播覆盖面板与单页。
    document.addEventListener('scroll', onScroll, { passive: true, capture: true });
    window.addEventListener('resize', onScroll, { passive: true });
    window.addEventListener('load', scheduleRefresh);
    if (typeof MutationObserver === 'function') {
      const mo = new MutationObserver(() => {
        // 结果节点还在就只重算高亮；节点没了或被换掉才重新扫（含 shadow root）
        if (roots.length && roots.every((r) => r.isConnected)) { onScroll(); return; }
        scheduleRefresh();
      });
      const start = () => mo.observe(document.documentElement, { childList: true, subtree: true });
      if (document.documentElement) start(); else document.addEventListener('DOMContentLoaded', start, { once: true });
    }
    refresh();
  }

  // 样式注入：宿主的 styles 服务能进 Shadow DOM 面板；只写 document.head 在宿主里不生效，
  // 全解图标会掉成一大块黑图。优先宿主通道，离线页再退回 DOM 注入。
  function install() {
    if (typeof window === 'undefined') return;
    bindGlobal();
    if (window.__MP_FULL_CSS_DONE__) return;
    try {
      if (typeof window.__MP_INJECT_STYLE === 'function') { window.__MP_INJECT_STYLE(CSS); window.__MP_FULL_CSS_DONE__ = true; return; }
    } catch (e) { /* 退回下一条通道 */ }
    try {
      if (typeof styles !== 'undefined' && styles && typeof styles.insert === 'function') { styles.insert(CSS); window.__MP_FULL_CSS_DONE__ = true; return; }
    } catch (e) { /* 退回 DOM */ }
    if (typeof document === 'undefined' || !document.head) return;
    if (document.getElementById('mp-full-css')) { window.__MP_FULL_CSS_DONE__ = true; return; }
    const st = document.createElement('style');
    st.id = 'mp-full-css';
    st.setAttribute('data-plugin', '@local/metaphysics-full-read');
    st.textContent = CSS;
    document.head.appendChild(st);
    window.__MP_FULL_CSS_DONE__ = true;
  }

  const htmlClean = (...args) => {
    const out = html(...args);
    return (window.__PP && typeof window.__PP.softenHTML === 'function') ? window.__PP.softenHTML(out) : out;
  };
  window.__MP_FULL = { html: htmlClean, install, CSS };
})();
