// 0.11.0：深色主题（变量化）、导出 PDF（打印样式）、窄屏 tab 排布
import fs from 'node:fs';

let pass = 0;
const fails = [];
const eq = (a, b, msg) => { if (a === b) pass++; else fails.push(`${msg}：期望 ${JSON.stringify(b)}，实际 ${JSON.stringify(a)}`); };
const ok = (c, msg) => { if (c) pass++; else fails.push(msg); };

const KIT = fs.readFileSync(new URL('../src/panel-kit.js', import.meta.url), 'utf8');
const HTML = fs.readFileSync(new URL('../tools/build-html.mjs', import.meta.url), 'utf8');
const UI = fs.readFileSync(new URL('../src/web-ui.js', import.meta.url), 'utf8');
const REPORT = fs.readFileSync(new URL('../src/report.js', import.meta.url), 'utf8');

// ── 一、盘面颜色全部走变量（深色才能只改变量就换肤）─────────────
{
  // 变量定义本身允许写死颜色（浅色一套、深色一套），其余地方一律走 var()
  const declStart = KIT.indexOf('.pp,.mp-it,');
  const declEnd = KIT.indexOf('container-type:inline-size');
  ok(declStart >= 0 && declEnd > declStart, '找到 .pp 变量声明块');
  const decl = KIT.slice(declStart, declEnd);
  const outside = KIT.slice(0, declStart) + KIT.slice(declEnd);
  // 深色块里也有变量定义，同样先剔掉
  const outsideStripped = outside.replace(/--[a-zA-Z0-9-]+:#[0-9a-fA-F]{3,6}(?=[;}])/g, '');
  const strayHex = (outsideStripped.match(/#[0-9a-fA-F]{3,6}\b/g) || []);
  eq(strayHex.length, 0, `变量声明之外不得残留硬编码色（残留：${strayHex.join(' ')}）`);
  // 语义色变量齐备
  for (const v of ['--tri', '--soul', '--sel', '--link', '--hover', '--hover2', '--band', '--faint', '--label', '--ink2', '--br-good', '--br-bad', '--on-accent']) {
    ok(decl.includes(v + ':'), `变量 ${v} 已定义`);
  }
  // 回归：.pp-body 是视图容器（static + display:none），曾残留一条 ::after 的「身」角标规则，
  // position:absolute 会相对文档原点定位 → 每次排盘都在页面左上角飘出一个孤立的「身」方块。
  ok(!/\.pp-body::after/.test(KIT), '.pp-body 不得带 ::after（会飘出孤立「身」角标）');
  // 回归：.mp-it（解析与详解）是 .pp 的兄弟节点，变量必须与 .pp 共享；
  // 且不能用 --x:var(--x) 自引用（会让变量 invalid，连继承值也挡掉，--card 因此失效）。
  ok(/\.pp,\.mp-it[^{]*\.mp-mb[^{]*\.mp-quick[^{]*\{--ink:/.test(KIT), '.mp-it 与各顶层结果卡共享同一份调色板变量');
  const itBlock = decl;
  ok(/--card:#[0-9a-f]{6}/.test(decl), '--card 在共享变量块里已定义（.mp-it-head 底色依赖它）');
  ok(!/--([a-z0-9-]+)\s*:\s*var\(--\1\)/.test(itBlock), '变量不得写成 --x:var(--x)（含 --on-accent）');
  ok(/--on-accent:#fff/.test(decl), '浅色 --on-accent 是实值 #fff，不能是自引用');
  for (const sel of ['.mp-ty', '.mp-wl', '.mp-env', '.mp-env-head']) {
    ok(decl.includes(sel), `${sel} 已进入插件变量作用域`);
  }
  ok(/--cg-on:#[0-9a-f]{6}/.test(decl) && /\.mp-bzcg-bandchip\{[^}]*color:var\(--cg-on\)/.test(KIT),
    '称骨分档徽章有独立深字令牌，不跟 --on-accent 一起变白');

  // 宿主面板的结果卡跟随宿主主题：两套覆盖必须与 base / dark 逐项同值，
  // 否则宿主浅 + 系统深时，外壳换了底、卡片还停在另一套纸面。
  {
    const pick = (start) => {
      const i = KIT.indexOf(start);
      if (i < 0) return '';
      return KIT.slice(i, KIT.indexOf('}', i));
    };
    const map = (txt) => {
      const out = {};
      for (const m of txt.matchAll(/--([a-z0-9-]+)\s*:\s*([^;}]+)/g)) {
        if (!(m[1] in out)) out[m[1]] = m[2].trim();
      }
      return out;
    };
    const base = map(pick('.pp,.mp-it,'));
    const dark = map(pick('@media screen and (prefers-color-scheme:dark){'));
    const lightHost = map(pick('[data-mp-theme="light"]'));
    const darkHost = map(pick('[data-mp-theme="dark"]'));
    const keys = ['ink', 'ink2', 'muted', 'label', 'faint', 'line', 'dimline', 'hair',
      'bg', 'card', 'band', 'hover', 'hover2', 'tri', 'soul', 'sel', 'link',
      'red', 'red-rgb', 'env-good', 'env-warn', 'env-alt', 'lu', 'lu-rgb',
      'quan', 'quan-rgb', 'ke', 'ke-rgb', 'ji', 'br-good', 'br-bad',
      'on-accent', 'gold', 'panel2', 'dim', 'good', 'warn', 'cg-on', 'wx-metal',
      'tg-bi', 'tg-shi', 'tg-cai', 'tg-guan', 'tg-yin', 'ink3', 'shadow', 'glow'];
    for (const k of keys) ok(lightHost[k] === base[k], `宿主浅色卡 --${k} 与 base 同值（${lightHost[k]} / ${base[k]}）`);
    for (const k of Object.keys(dark).filter((x) => keys.includes(x))) {
      ok(darkHost[k] === dark[k], `宿主深色卡 --${k} 与 dark 同值（${darkHost[k]} / ${dark[k]}）`);
    }
    ok(/data-mp-theme/.test(KIT), '结果卡有 data-mp-theme 覆盖块');
  }

  // 关键处的替换抽查
  ok(/\.pp-tri\{background:var\(--tri\)\}/.test(KIT), '三方四正底色走 --tri');
  ok(/\.pp-cell:hover\{background:var\(--hover\)\}/.test(KIT), '宫格 hover 走 --hover');
  ok(/\.pp-cell\.pp-sel\{background:var\(--sel\)/.test(KIT), '选中宫底色走 --sel');
  ok(/\.pp-detail \.dt-dr \.dt-k\{color:var\(--label\)/.test(KIT), '详情标签走 --label');
  eq(/rgba\(179,38,30/.test(KIT), false, '不再有硬编码的红色 rgba');
  ok(/rgba\(var\(--red-rgb\),/.test(KIT), '半透明红色改走 --red-rgb');
}

// ── 二、深色主题：只换变量，且不影响打印 ────────────────────────
{
  ok(/@media screen and \(prefers-color-scheme:dark\)/.test(KIT), '深色主题用 @media screen 限定（打印不受影响）');
  const darkBlock = KIT.slice(KIT.indexOf('@media screen and (prefers-color-scheme:dark)'));
  const seg = darkBlock.slice(0, darkBlock.indexOf('.pp *{box-sizing'));
  ok(/\.pp,\.mp-it[^{]*\{--ink:/.test(seg) || /\.pp\{--ink:/.test(seg), '深色块内重定义 .pp/.mp-it 变量');
  eq(/\{background:var\(--bg\)\}/.test(seg), false, '深色块内不重复写元素样式（只改变量）');
  // 深色下主色要比浅色亮（否则小字在深底上读不出来）
  const lum = (hex) => {
    const n = parseInt(hex.slice(1), 16);
    return ((n >> 16) & 255) * 0.299 + ((n >> 8) & 255) * 0.587 + (n & 255) * 0.114;
  };
  const pick = (text) => (text.match(/--ink:(#[0-9a-f]{6})/) || [])[1];
  const lightInk = pick(KIT.slice(KIT.indexOf('.pp,.mp-it,'), KIT.indexOf('container-type:inline-size')));
  const darkInk = pick(seg);
  ok(lum(darkInk) > 200, `深色文字足够亮（${darkInk} 亮度 ${Math.round(lum(darkInk))}）`);
  ok(lum(lightInk) < 60, `浅色文字足够深（${lightInk} 亮度 ${Math.round(lum(lightInk))}）`);
  const bgDark = (seg.match(/--bg:(#[0-9a-f]{6})/) || [])[1];
  ok(lum(bgDark) < 40, `深色底足够暗（${bgDark} 亮度 ${Math.round(lum(bgDark))}）`);
  // 正文与次级文字要和底色拉开层次
  const muted = (seg.match(/--muted:(#[0-9a-f]{6})/) || [])[1];
  ok(lum(muted) - lum(bgDark) > 100, '次级文字与深底对比足够');
}

// ── 三、页面层深色 ──────────────────────────────────────────────
{
  ok(/@media screen and \(prefers-color-scheme:dark\)\{[\s\S]{0,400}--bg:#12110d/.test(HTML), '页面层有深色变量覆盖');
  // 强调色实心底上的文字必须靠变量反色：深色块原先写的是元素规则，位置在基础规则之前，
  // 同优先级被后面的 color:#fff 盖掉，实际仍是白字压浅珊瑚底（约 3:1）。改为变量后两套配色各自成立。
  const rootDecl = HTML.slice(HTML.indexOf(':root{'), HTML.indexOf('/* 深色：跟随系统'));
  const darkDecl = HTML.slice(HTML.indexOf('@media screen and (prefers-color-scheme:dark){'), HTML.indexOf('*{box-sizing:border-box}'));
  ok(/--on-accent:#fff/.test(rootDecl), '浅色定义 --on-accent:#fff');
  ok(/--on-accent:#14130f/.test(darkDecl), '深色定义 --on-accent:#14130f');
  ok(/--accent-bg:#[0-9a-f]{6}/.test(rootDecl) && /--accent-bg:#[0-9a-f]{6}/.test(darkDecl), '两套配色都定义强调面 --accent-bg');
  ok(/\.tab\.on\{[^}]*color:var\(--on-accent\)/.test(HTML), '选中 tab 的文字走 --on-accent');
  ok(/\.go\{[^}]*color:var\(--on-accent\)/.test(HTML), '主按钮的文字走 --on-accent');
  ok(!/color:#fff/.test(HTML), '页面样式里不再有硬编码白字（打印底色 #fff 不算文字色）');

  // 强调面上的文字按 WCAG 逐端复算：渐变两端都要 ≥4.5:1，副文字（半透明）按叠色后的实际颜色算
  const rgbOf = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const lin = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
  const R = (rgb) => 0.2126 * lin(rgb[0]) + 0.7152 * lin(rgb[1]) + 0.0722 * lin(rgb[2]);
  const contrast = (a, b) => { const [x, y] = [R(a), R(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
  const varsOf = (txt) => Object.fromEntries([...txt.matchAll(/--([a-z0-9-]+):#([0-9a-fA-F]{3,6})\b/g)]
    .map((m) => [m[1], '#' + (m[2].length === 3 ? m[2].split('').map((c) => c + c).join('') : m[2])]));
  for (const [theme, decl] of [['浅色', rootDecl], ['深色', darkDecl]]) {
    const v = varsOf(decl);
    const on = rgbOf(v['on-accent']);
    const softMatch = decl.match(/--on-accent-soft:rgba\((\d+),(\d+),(\d+),([0-9.]+)\)/);
    ok(!!softMatch, `${theme}定义 --on-accent-soft`);
    const soft = softMatch ? softMatch.slice(1, 4).map(Number) : [255, 255, 255];
    const alpha = softMatch ? Number(softMatch[4]) : 1;
    for (const key of ['accent-bg', 'accent-bg2']) {
      const surface = rgbOf(v[key]);
      const main = contrast(on, surface);
      ok(main >= 4.5, `${theme}·${key} 上的主文字 ${main.toFixed(2)}:1 ≥ 4.5`);
      const blend = soft.map((c, i) => Math.round(alpha * c + (1 - alpha) * surface[i]));
      const sub = contrast(blend, surface);
      ok(sub >= 4.5, `${theme}·${key} 上的副文字 ${sub.toFixed(2)}:1 ≥ 4.5`);
    }
  }
}

// ── 四、导出 PDF：打印样式 ─────────────────────────────────────
{
  const printAt = HTML.indexOf('@media print{');
  ok(printAt > 0, '存在 @media print 块');
  const printBlock = HTML.slice(printAt, HTML.indexOf('`;', printAt));
  ok(/\.tabs,\.bar,\.tip,\.go,\.no-print,\.exp\{display:none!important\}/.test(printBlock), '打印时隐藏输入区/tab/导出按钮');
  // 整卡 avoid 会把「比一页还高」的盘面顶到下一页、前面留一整页白；改为整卡可跨页，
  // 由表格行 / 图片 / 表头包装各自 avoid 守住「不撕开一行」
  ok(/\.pp,#out \.mp-it\{break-inside:auto/.test(printBlock), '盘面与解读卡允许跨页（不整卡顶页）');
  ok(/tr,img,\.mp-table-wrap\{break-inside:avoid/.test(printBlock), '表格行与图片不被撕开');
  ok(/@page\{size:A4 portrait/.test(printBlock), '打印纸张默认 A4 纵向');
  ok(/print-color-adjust:exact/.test(printBlock), '打印保留四化色块颜色');
  // 按钮只在有结果时出现
  ok(/function exportBar\(\)/.test(UI), 'web-ui 提供导出条');
  ok(/class="exp no-print"/.test(UI), '导出条带 no-print，自己不打印');
  // 0.88：导出只留一个入口——「存 PDF」开精装预览，不再另放一个浏览器直打按钮
  ok(/data-act="pdf"/.test(UI) && !/data-act="print"/.test(UI), '导出条只有「存 PDF」一个入口');
  ok(/__MP_REPORT\.open\(last\)/.test(UI), '「存 PDF」接精装排版');
  // 深浅两套纸面 + 跟随宿主 + 可手动切
  // 深色纸面是 #1e1c19（墨底，与 #0b0a08 的幕布拉开一档，否则界面上一片死黑）；浅色仍宣纸 #fbf7ee
  ok(/--p-paper:#1e1c19/.test(REPORT) && /--p-paper:#fbf7ee/.test(REPORT), 'report.js 有深/浅两套调色板');
  ok(/function detectTheme\(\)/.test(REPORT) && /data-rt-theme="auto"/.test(REPORT), '默认跟随宿主外观，可手动切换');
  // 纸上不分主题一律归白：深色界面直接打印也不会印一页黑底
  ok(/#mp-report \.sheet\{width:210mm[^}]*background:#fff!important/.test(REPORT), '打印时纸面一律归白，不勾背景图形也能印');
  ok(/--p-ink:#241f18/.test(REPORT.slice(REPORT.indexOf('@media print'), REPORT.indexOf('@media print') + 2400)), '打印块把墨色也压到浅纸那套');

  // 两套纸面的正文色都要压得住：纸上最浅的一级（页脚/小标）也比 4.5:1 高，
  // 7pt 的字最容易糊；浅色版尤其不能直接沿用深色版的浅金。
  {
    const block = (sel) => {
      const i = REPORT.indexOf(sel);
      return i < 0 ? '' : REPORT.slice(i, REPORT.indexOf('}', i));
    };
    const vars = (txt) => {
      const out = {};
      for (const m of txt.matchAll(/--p-([a-z-]+):(#[0-9a-f]{6})/g)) out[m[1]] = m[2];
      return out;
    };
    const lum = (hex) => {
      const n = parseInt(hex.slice(1), 16);
      const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
        v /= 255;
        return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4);
      });
      return .2126 * c[0] + .7152 * c[1] + .0722 * c[2];
    };
    const ratio = (a, b) => {
      const x = lum(a); const y = lum(b);
      return (Math.max(x, y) + .05) / (Math.min(x, y) + .05);
    };
    for (const [name, sel, floor] of [
      ['深色', '.mp-rt{', 4.4],
      ['浅色', '.mp-rt.lt{', 4.5],
    ]) {
      const v = vars(block(sel));
      ok(!!v.paper, `${name}纸面有 --p-paper`);
      for (const key of ['ink', 'ink-body', 'ink-soft', 'ink-dim', 'ink-faint', 'accent']) {
        const r = v[key] ? ratio(v[key], v.paper) : 0;
        ok(r >= floor, `${name}${key} 与纸面对比 ${r.toFixed(2)} ≥ ${floor}`);
      }
    }
  }
  ok(/onExportClick\(e\)/.test(UI), '点击导出按钮触发打印');
  ok(/window\.print\(\)/.test(UI), '走浏览器原生打印，不引第三方库');
}

// ── 五、窄屏 tab 排布：19 个 tab 单行横滑，且当前项必须自动滚进视野 ──
{
  // 旧方案是 3 列网格，六个 tab 时只占两行；tab 涨到 19 个后要占七行、吃掉整个首屏，故改单行横滑
  const narrow = HTML.slice(HTML.indexOf('@media (max-width:640px)'), HTML.indexOf('@media print{'));
  ok(/\.tabs\{display:flex;flex-wrap:nowrap;gap:8px;overflow-x:auto/.test(narrow), '窄屏 tab 单行横滑');
  ok(/\.tabs::-webkit-scrollbar\{display:none\}/.test(narrow) && /scrollbar-width:none/.test(narrow), '横滑条本身不显示（两种内核都要藏）');
  // 首尾各留 12px，第一个/最后一个 tab 滚到边时不被裁成半个
  ok(/margin:0 -12px;padding:2px 12px 6px/.test(narrow), '横滑给首尾 tab 留呼吸位');
  ok(/\.tab\{flex:0 0 auto;min-height:44px/.test(narrow), '窄屏 tab 触摸目标 ≥44px');
  // 横滑的旧毛病是「点中后半段 tab，高亮停在屏幕外」，靠脚本把它滚到中间
  ok(/function scrollTabIntoView\(tabEl\)/.test(UI) && /scrollTabIntoView\(document\.querySelector\('\.tab\.on'\)\)/.test(UI),
    '切 tab 时把当前项滚进可视区');
  // 两列表单里 .go 写死 grid-column:4 会生成两列隐式 auto 轨道，正文被挤成 134px
  ok(/\.go\.ghost\{grid-column:1\}\s*\.go\{grid-column:2\}/.test(narrow), '窄屏「看示例/排盘」在两列内并排，不生成额外轨道');
}

// ── 四、选中高亮块上的字色（0.59.1）─────────────────────────────
// 症状：深色主题下点开侧栏，被选中的那个 tab / 工具项文字是白的，压在浅色品牌底上
// 等于看不见。根因是选中态写死 color:#fff，而品牌色在深色主题里是浅色。
{
  const APP = fs.readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
  // 品牌色底后面（到本条规则结束为止）不得再出现写死的白字
  const offenders = [];
  const re = /background:var\(--dsw-alias-brand-primary\)/g;
  let m;
  while ((m = re.exec(APP))) {
    const tail = APP.slice(m.index, APP.indexOf('}', m.index) + 1);
    if (/color:\s*#fff/i.test(tail)) offenders.push(tail.replace(/\s+/g, ' ').slice(0, 80));
  }
  eq(offenders.length, 0, `品牌色底上不得写死白字（命中：${offenders.join(' | ')}）`);
  // 选中态的字色必须走变量
  ok(/\.mp-tab\.on\{[^}]*color:var\(--mp-on-brand,#fff\)/.test(APP), '选中 tab 的字色走 --mp-on-brand');
  ok(/\.mp-tool\.on b,\.mp-tool\.on span\{color:var\(--mp-on-brand,#fff\)\}/.test(APP), '选中工具项的字色走 --mp-on-brand');
  // 变量由运行时按对比度写入，不是再猜一个颜色
  ok(/function syncOnBrand\(\)/.test(APP) && /pickOnColor/.test(APP), '运行时按对比度挑选字色');
  ok(/probe\.style\.cssText[\s\S]{0,160}brand-primary/.test(APP) && /getComputedStyle\(probe\)/.test(APP),
    '同步时量的是宿主真实品牌色（探针 + computedStyle）');
  // 系统主题切换、宿主换 class/data-theme 都要重新量
  ok(/prefers-color-scheme: dark/.test(APP) && /MutationObserver/.test(APP), '主题变化后重新计算');
  ok(/try \{ watchOnBrand\(\); \}/.test(APP), '在样式注入后触发一次同步');
  // 结果卡跟宿主主题：读显式标记 / 实际底色，再写 data-mp-theme；系统变化与宿主换 class 都重算
  ok(/function detectHostTheme\(\)/.test(APP) && /function syncHostTheme\(\)/.test(APP),
    '宿主运行时探测并写入 data-mp-theme');
  ok(/setAttribute\('data-mp-theme', theme\)/.test(APP), 'data-mp-theme 只写 light/dark');
  ok(/getComputedStyle\(node\)\.backgroundColor/.test(APP) && /lum < 0\.45/.test(APP),
    '没有显式标记时按实际底色亮度判断明暗');
  ok(/const syncAll = \(\) => \{ syncHostTheme\(\); syncOnBrand\(\); \}/.test(APP),
    '主题变化时同时同步结果卡与品牌字色');
  // 兜底：量不到时 CSS 里的 #fff 仍在，不会比改动前更差
  ok(/#fff\)/.test(APP), '变量带 #fff 兜底');
  ok(/\.mp-ty-cell\.on\{[^}]*color:var\(--mp-on-brand,#fff\)\}/.test(APP), '太乙选中格字色走 --mp-on-brand');
  ok(/\.mp-ty-cell\.on em\{color:var\(--mp-on-brand,#fff\)\}/.test(APP), '太乙选中小字不使用半透明白');
  ok(/\.mp-ty-mark\{[^}]*background:var\(--mp-on-brand,#fff\)/.test(APP), '太乙徽章与选中格共用反色对');
  ok(/\.mp-wl-tag\.on\{[^}]*color:var\(--mp-on-brand,#fff\)\}/.test(APP), '五运六气选中标签字色走 --mp-on-brand');
}

if (fails.length) {
  console.log(`FAIL ${fails.length} 项：`);
  for (const f of fails.slice(0, 15)) console.log('  -', f);
  process.exit(1);
}
console.log(`PASS 深色/导出/窄屏排布 ${pass} 项断言`);

