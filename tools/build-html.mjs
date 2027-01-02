// 生成可双击打开的单文件 HTML（引擎 + 界面全部内联，无需服务器）
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { buildModule, MODULE_ORDER } from './build-client.mjs';
// 未发版改动清单：不发版本号时，页面靠它说出「这一版之后又改了什么」
import { unreleasedFromChangelog, badgeHtml, methodBlockHtml } from './unreleased.mjs';
// 页面里内联的 panel-kit CSS 与入口包共用同一条剥离路径，别让两边各自处理
import { stripKitCssSource } from './css-strip.mjs';
// 询问方向的选项直接取自引擎，避免界面与解析层两处维护
import { DIRECTIONS, DIRECTION_DEFAULT } from '../engine/interpret.js';
import { GROUPS } from '../src/groups.mjs';
import { writeShortcut } from './build-shortcut.mjs';

const root = path.resolve(import.meta.dirname, '..');

// 页面「方法与验证」里的规模数字从断言基线读，不留手写常量（发版忘改就会骗订阅者）。
const baseline = JSON.parse(fs.readFileSync(path.join(root, 'test', 'assertion-baseline.json'), 'utf8'));
const TEST_FILES = Object.keys(baseline.files || {}).length;
const TEST_ASSERTS = baseline.total || Object.values(baseline.files || {}).reduce((a, b) => a + b, 0);
// 页面上标出版本：桌面那份拷贝是不是最新构建，一眼能看出来
const VERSION = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).version;
// 版本号不动时，靠 CHANGELOG「未发布」段给页面一份改动说明——
// 单文件页与桌面 exe 都只有这一处能自证「我这版到底带没带某个修复」。
const UNRELEASED = unreleasedFromChangelog(path.join(root, 'CHANGELOG.md'));
const DIR_OPTIONS = `<option value="" selected>自动（按问题）</option>` + DIRECTIONS
  .map((d) => `<option value="${d.key}">${d.label}</option>`)
  .join('');
// 奇门的方向是定用神的，没有「自动」这一档
const QDIR_OPTIONS = DIRECTIONS
  .map((d) => `<option value="${d.key}"${d.key === DIRECTION_DEFAULT ? ' selected' : ''}>${d.label}</option>`)
  .join('');

export const CSS = `
:root{--bg:#f3eee4;--panel:#fffdf8;--panel2:#f8f3e9;--line:#d6cbb7;--ink:#1a1916;--ink2:#3f3a33;--dim:#6f6a60;--gold:#a72c23;--gold-deep:#7d1f18;--good:#1f6f3f;--bad:#a72c23;--warn:#8a5a00;
  /* 强调面（选中 tab、主按钮等实心底）与压在上面的文字色，两套配色各给一组 */
  --accent-bg:#a72c23;--accent-bg2:#7d1f18;--on-accent:#fff;--on-accent-soft:rgba(255,255,255,.84);
  --radius:12px;--shadow:0 1px 2px rgba(35,28,18,.05),0 18px 40px -30px rgba(35,28,18,.42);--ring:0 0 0 3px rgba(167,44,35,.16);
  /* 首屏四组的主题色（朱 / 黛 / 金 / 松绿），只做分组识别与图标徽章，不参与断语吉凶 */
  --gac-1:#a72c23;--gac-2:#3f5c8a;--gac-3:#8a5a00;--gac-4:#2f6b4f}
/* 深色：跟随系统。只换变量，元素规则一条不改。@media screen 限定 → 打印永远浅色 */
@media screen and (prefers-color-scheme:dark){
  :root{--bg:#12110d;--panel:#1b1913;--panel2:#221f18;--line:#3c372e;--ink:#e7e2d6;--ink2:#d5cfc2;--dim:#9b9488;--gold:#e2755f;--gold-deep:#b8503f;--good:#67b98a;--bad:#e2755f;--warn:#d9a052;
    /* 深色下 --gold 是浅珊瑚，实心底若沿用原色，白字与深字都够不着 4.5:1；
       所以强调面单独取一档更亮的珊瑚，压深色字（见 test/theme.test.mjs 的对比度复算） */
    --accent-bg:#f0a38e;--accent-bg2:#e2755f;--on-accent:#14130f;--on-accent-soft:rgba(20,19,15,.84);
    --shadow:0 1px 2px rgba(0,0,0,.5),0 18px 40px -30px rgba(0,0,0,.9);--ring:0 0 0 3px rgba(226,117,95,.2);
    --gac-1:#e2755f;--gac-2:#8fb3de;--gac-3:#d9a052;--gac-4:#67b98a}
}
*{box-sizing:border-box}
/* 兜底条的样式：只在「有异常没被接住」时才出现，颜色全走令牌，不写死。 */
.mp-crash{margin:14px 0 0;padding:10px 14px;border-radius:var(--radius);border:1px solid var(--line);border-left:3px solid var(--bad);background:var(--panel);color:var(--ink);font-size:13px;display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.mp-crash button{font:inherit;font-size:12px;padding:3px 10px;border-radius:6px;border:1px solid var(--line);background:var(--panel2);color:var(--ink);cursor:pointer}
html{-webkit-text-size-adjust:100%}
body{margin:0;color:var(--ink);font:16px/1.65 "Microsoft YaHei","PingFang SC",system-ui,sans-serif;padding-bottom:env(safe-area-inset-bottom);
  background:
    radial-gradient(900px 460px at 14% -160px,color-mix(in srgb,var(--gold) 9%,transparent),transparent 68%),
    radial-gradient(760px 420px at 96% -120px,color-mix(in srgb,var(--good) 7%,transparent),transparent 72%),
    var(--bg);
  -webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
::selection{background:color-mix(in srgb,var(--gold) 24%,transparent)}
:where(button,input,select,textarea,a,summary):focus-visible{outline:2px solid var(--gold);outline-offset:2px;border-radius:6px}
.wrap{max-width:1180px;margin:0 auto;padding:22px 26px 60px}
/* 抬头竖排：品牌在上，tab 条独占一行。19 个 tab 横排在品牌右侧会把末行挤成「起名 人格」孤零零两个 */
header{display:flex;flex-direction:column;align-items:stretch;gap:12px;margin-bottom:18px;padding-bottom:14px;border-bottom:1px solid var(--line)}
.brand-row{display:flex;align-items:center;justify-content:space-between;gap:10px 16px;flex-wrap:wrap}
.brand{display:flex;align-items:center;gap:12px;font-size:22px;font-weight:700;letter-spacing:.14em;color:var(--gold);line-height:1.3}
.brand .seal{display:inline-flex;align-items:center;justify-content:center;flex:none;width:40px;height:40px;border-radius:11px;
  background:linear-gradient(145deg,var(--accent-bg),var(--accent-bg2));color:var(--on-accent);font:700 20px/1 "Songti SC","SimSun",serif;letter-spacing:0;
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.22),0 8px 18px -10px var(--gold)}
.brand-txt{display:block;min-width:0}
.brand-txt small{display:block;font-size:12.5px;letter-spacing:.02em;color:var(--dim);font-weight:400;margin-top:3px}
.ver{display:inline-block;margin-left:8px;vertical-align:3px;padding:2px 8px;border:1px solid var(--line);border-radius:999px;background:var(--panel2);
  color:var(--dim);font:600 11px/1.5 system-ui,sans-serif;letter-spacing:.04em}
/* 未发版改动小牌：紧跟版本徽标，鼠标悬停看逐条。字色用 --ink2 而不是 --dim——
   这行是 11px 小字，压在 --panel2 上，用 --dim 浅色档只有 4.41:1，够不着 AA 的 4.5。 */
.ver-note{display:inline-block;margin-left:6px;vertical-align:3px;padding:2px 8px;border:1px solid var(--line);border-radius:999px;background:var(--panel2);
  color:var(--ink2);font:400 11px/1.5 "Microsoft YaHei","PingFang SC",system-ui,sans-serif;letter-spacing:0;cursor:help}
/* 等宽网格铺满一行：每格同宽、末行左对齐，不会出现右对齐造成的锯齿缺口 */
.tabs{display:grid;grid-template-columns:repeat(auto-fit,minmax(74px,1fr));grid-auto-rows:minmax(36px,auto);gap:6px}
.tab{display:flex;align-items:center;justify-content:center;text-align:center;padding:7px 10px;border-radius:999px;border:1px solid transparent;background:color-mix(in srgb,var(--panel) 62%,transparent);color:var(--dim);cursor:pointer;font-size:13.5px;font-family:inherit;white-space:nowrap;
  transition:background .16s ease,color .16s ease,border-color .16s ease,box-shadow .16s ease}
.tab:not(.on):hover{background:var(--panel);border-color:var(--line);color:var(--ink)}
.tab.on{background:linear-gradient(145deg,var(--accent-bg),var(--accent-bg2));border-color:transparent;color:var(--on-accent);font-weight:600;box-shadow:0 8px 18px -12px var(--gold)}
/* 首屏按「想干什么」分组：22 个 tab 平铺时，第一次来的人得先猜「梅花」「称骨」是什么。
   卡片只是另一套入口，点击仍走同一个 setTab；熟练用户可一键回到平铺（22 个 tab 原样保留）。 */
.view-switch{display:flex;align-items:center;gap:8px}
.view-switch .hint{font-size:12px;color:var(--dim)}
.view-switch .seg button{padding:5px 11px;font-size:12.5px}
/* 0.84 触控热区：「方法与验证」23 高，桌面上是唯一的细目标，手机上也没跟着抬高。
   透明 ::after 把可点区域撑到 45 高，按钮外观与占位一律不动。
   注意「分组 / 平铺」不能这么改：它们外面那层 .seg 带 overflow:hidden 与圆角，
   伪元素会被裁掉（实测点上方 8px 命中父元素，热区没变大）；何况 ≤640 那条
   .seg button{min-height:44px} 已经把手机端抬到 44，桌面上是鼠标操作，不必再动。 */
#method-open{position:relative}
#method-open::after{content:"";position:absolute;left:-10px;right:-10px;top:-11px;bottom:-11px}
.start{margin-bottom:20px}
.recent{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:0 0 12px}
/* .recent 自带 display:flex，会盖掉 [hidden] 的 UA 样式：没有记录时必须显式收起，否则只剩一个空标签 */
.recent[hidden]{display:none}
.recent-lbl{font-size:12px;font-weight:600;letter-spacing:.1em;color:var(--gold)}
.recent-list{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.rc{display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:999px;border:1px solid var(--line);
  background:color-mix(in srgb,var(--panel) 72%,transparent);color:var(--ink);font:inherit;font-size:13.5px;cursor:pointer;
  transition:border-color .14s ease,background .14s ease}
.rc:hover{border-color:var(--gold);background:var(--panel)}
.rc i{font-style:normal;font-size:11.5px;color:var(--dim)}
/* 历史盘条目（P2-20）：一行两段字 + 一个删除按钮，比胶囊能多放一行「排的是什么」 */
.rc-item{display:flex;align-items:stretch;border-radius:12px;border:1px solid var(--line);
  background:color-mix(in srgb,var(--panel) 72%,transparent);overflow:hidden;
  transition:border-color .14s ease,background .14s ease}
.rc-item:hover{border-color:var(--gold)}
.rc-main{display:flex;flex-direction:column;align-items:flex-start;gap:1px;padding:5px 11px 6px;
  border:0;background:none;color:var(--ink);font:inherit;font-size:13px;cursor:pointer;text-align:left}
.rc-main b{font-weight:600}
.rc-main span{font-size:11.5px;color:var(--dim)}
.rc-main i{font-style:normal;font-size:10.5px;color:var(--dim)}
.rc-del{width:26px;border:0;border-left:1px solid var(--line);background:none;color:var(--dim);
  font:inherit;font-size:15px;line-height:1;cursor:pointer}
.rc-del:hover{color:var(--bad);background:var(--panel)}
.groups{display:grid;grid-template-columns:repeat(auto-fit,minmax(268px,1fr));gap:12px}
.tgroup{padding:14px 14px 12px;border:1px solid var(--line);border-radius:14px;
  background:linear-gradient(180deg,var(--panel),color-mix(in srgb,var(--panel) 88%,var(--bg)));box-shadow:var(--shadow)}
.tgroup-head h2{display:flex;align-items:center;gap:8px;margin:0;font-size:15.5px;font-weight:600;color:var(--ink);letter-spacing:.06em}
.tgroup-head h2::before{content:"";flex:none;width:7px;height:7px;border-radius:2px;background:var(--gold)}
.tgroup-head p{margin:4px 0 11px;font-size:12.5px;line-height:1.6;color:var(--dim)}
.tgroup:not(.open) .ttools>.tool:nth-child(n+5){display:none}
.ttools{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;grid-auto-rows:1fr}
.tool{display:flex;flex-direction:column;gap:1px;padding:8px 10px;text-align:left;border:1px solid var(--line);border-radius:9px;
  background:color-mix(in srgb,var(--panel2) 72%,transparent);color:var(--ink);font-family:inherit;cursor:pointer;
  transition:border-color .14s ease,background .14s ease,box-shadow .14s ease}
.tool b{font-size:13.5px;font-weight:600;letter-spacing:.02em}
.tool span{font-size:11.5px;line-height:1.4;color:var(--dim);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tool:not(.on):hover{border-color:var(--gold);background:var(--panel)}
.tool.on{border-color:transparent;background:linear-gradient(145deg,var(--accent-bg),var(--accent-bg2));box-shadow:0 8px 18px -12px var(--gold)}
.tool.on b{color:var(--on-accent)}
.tool.on span{color:var(--on-accent-soft)}
/* 奇数个的那一组：窄屏末项铺满整行，避免右下留一个孤格（大屏三列时不铺） */
/* 手机端每组先露 4 个，其余折在「还有 N 个」后面：三组全展开会把表单挤到第二屏 */
.tmore{display:flex;grid-column:1/-1;align-items:center;justify-content:center;gap:6px;padding:8px;border:1px dashed var(--line);border-radius:9px;
  background:transparent;color:var(--dim);font-family:inherit;font-size:12.5px;cursor:pointer}
.tmore:hover{color:var(--gold);border-color:var(--gold)}
body.view-group .tabs{display:none}
body.view-flat .start{display:none}
.bar{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px 14px;align-items:start;padding:18px 20px;margin-bottom:20px;
  background:linear-gradient(180deg,var(--panel),color-mix(in srgb,var(--panel) 90%,var(--bg)));border:1px solid var(--line);border-radius:16px;box-shadow:var(--shadow)}
.grp{display:contents}
/* 高级选项（P1-24）：独占一整行，收起时只占一行字高；展开后内部按 flex 排，不挤在 grid 的一列里 */
.adv{grid-column:1/-1}
.adv>summary{display:inline-flex;align-items:center;gap:6px;padding:2px 0;font-size:12.5px;letter-spacing:.03em;
  color:var(--dim);cursor:pointer;list-style:none}
.adv>summary::-webkit-details-marker{display:none}
.adv>summary::before{content:'▸';font-size:10px;transition:transform .15s ease}
.adv[open]>summary::before{transform:rotate(90deg)}
.adv>summary:hover{color:var(--ink)}
.adv>.grp{display:flex;flex-wrap:wrap;gap:12px 14px;margin-top:10px}
.field{display:flex;flex-direction:column;gap:6px;font-size:12.5px;letter-spacing:.03em;color:var(--dim)}
/* 固定宽度而非 min-width：输入控件的默认固有宽度（20 字符）会把 1180px 下的单行输入区挤到换行 */
.field input,.field select{background:var(--panel2);border:1px solid var(--line);color:var(--ink);border-radius:8px;padding:8px 12px;font-size:15px;font-family:inherit;outline:none;width:150px;
  transition:border-color .16s ease,box-shadow .16s ease,background .16s ease}
.field input:hover,.field select:hover,.field textarea:hover{border-color:color-mix(in srgb,var(--line) 55%,var(--gold))}
#addr{width:178px}
#mh-num input{width:124px}
#changing{width:132px}
.field input:focus,.field select:focus,.field textarea:focus{border-color:var(--gold);box-shadow:var(--ring);background:var(--panel)}
/* 日期格式写错：输入过程中就转红，失焦会退回最近一次有效值 */
.field input[aria-invalid="true"]{border-color:var(--bad);box-shadow:0 0 0 2px rgba(167,44,35,.12)}
.field.check{flex-direction:row;align-items:center;gap:8px;padding-bottom:8px}
/* 所问之事：多行文本，样式与输入框一致；整组可伸缩，空间不足时自动换行独占一行 */
.field textarea{background:var(--panel2);border:1px solid var(--line);color:var(--ink);border-radius:8px;padding:8px 12px;font-size:15px;font-family:inherit;line-height:1.5;outline:none;width:100%;min-width:0;resize:vertical}
#for-ask{flex:1 1 240px;min-width:0}
#ask-wrap{flex:1 1 auto;min-width:0}
/* 人格问卷：与日期/时刻无关，整行独占；4 题一页，1–5 单选。
   题目由 web-ui 从引擎取，页面只放容器与进度/翻页骨架 */
#for-mbti{grid-column:1/-1}
#for-mbti>.field{width:100%}
.mb-top{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.mb-prog{flex:1 1 180px;min-width:120px;height:6px;border:1px solid var(--line);border-radius:999px;background:var(--panel2);overflow:hidden}
.mb-prog i{display:block;height:100%;width:0;border-radius:999px;background:linear-gradient(90deg,var(--gold),var(--gold-deep));transition:width .18s ease}
.mb-count{font-size:12.5px;color:var(--dim);font-variant-numeric:tabular-nums;white-space:nowrap}
.mb-qs{display:flex;flex-direction:column;gap:10px;margin-top:12px}
.mb-q{padding:12px 14px;border:1px solid var(--line);border-radius:12px;background:color-mix(in srgb,var(--panel) 72%,transparent)}
.mb-qt{display:flex;gap:10px;align-items:baseline;font-size:14.5px;line-height:1.6;color:var(--ink)}
.mb-qt b{flex:none;padding-top:2px;font:600 12px/1 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;letter-spacing:.04em;color:var(--gold)}
.mb-opts{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;margin-top:10px}
.mb-o{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:7px 4px;border:1px solid var(--line);border-radius:9px;background:var(--panel2);color:var(--dim);cursor:pointer;text-align:center;
  transition:border-color .14s ease,background .14s ease,color .14s ease,box-shadow .14s ease}
.mb-o input{position:absolute;inset:0;margin:0;opacity:0;cursor:pointer}
.mb-o b{font-size:14px;font-weight:600;color:var(--ink2);font-variant-numeric:tabular-nums}
.mb-o span{font-size:11.5px;line-height:1.3}
.mb-o:hover{border-color:color-mix(in srgb,var(--line) 40%,var(--gold))}
.mb-o.on{border-color:transparent;background:linear-gradient(145deg,var(--accent-bg),var(--accent-bg2));box-shadow:0 8px 16px -12px var(--gold)}
.mb-o.on b,.mb-o.on span{color:var(--on-accent)}
.mb-o:focus-within{outline:2px solid var(--gold);outline-offset:2px}
.mb-nav{display:flex;align-items:center;gap:8px;margin-top:12px;flex-wrap:wrap}
.mb-btn{padding:8px 16px;border-radius:9px;border:1px solid var(--line);background:var(--panel2);color:var(--ink);font-family:inherit;font-size:13.5px;cursor:pointer;
  transition:border-color .14s ease,background .14s ease,color .14s ease}
.mb-btn:hover:not(:disabled){border-color:var(--gold)}
.mb-btn:disabled{opacity:.42;cursor:not-allowed}
.mb-btn.primary{border-color:transparent;background:linear-gradient(145deg,var(--accent-bg),var(--accent-bg2));color:var(--on-accent);font-weight:600;box-shadow:0 10px 20px -14px var(--gold)}
.mb-btn.primary:hover:not(:disabled){filter:brightness(1.05)}
.mb-hint{margin-left:auto;font-size:12.5px;color:var(--dim);line-height:1.6}
.mb-hint.warn{color:var(--bad);font-weight:600}
#direction{flex:none;width:104px}
/* 必填未填：边框转红，提示复用 .err 的口径 */
.field.invalid textarea{border-color:var(--bad);background:rgba(224,102,95,.06)}
.field.check input{min-width:0;width:18px;height:18px;accent-color:var(--gold);padding:0}
.go{margin-left:0;grid-column:4;justify-self:end;align-self:end;padding:11px 24px;border-radius:9px;border:none;color:var(--on-accent);font-weight:600;cursor:pointer;font-family:inherit;font-size:15px;
  background:linear-gradient(145deg,var(--accent-bg),var(--accent-bg2));box-shadow:0 10px 22px -14px var(--gold),inset 0 1px 0 rgba(255,255,255,.18);
  transition:transform .14s ease,filter .14s ease,box-shadow .14s ease}
.go:hover{filter:brightness(1.06);transform:translateY(-1px);box-shadow:0 14px 26px -14px var(--gold),inset 0 1px 0 rgba(255,255,255,.22)}
.go:active{transform:translateY(0);filter:brightness(.98)}
/* 必填项没填齐时主按钮是灰的：不是「点了没反应」，是「知道还差点什么」 */
.go:disabled{opacity:.45;cursor:not-allowed;filter:grayscale(.45);transform:none;box-shadow:none}
.flow-note{margin-top:8px;font-size:12.5px;line-height:1.7;color:var(--dim);border-left:2px solid var(--gold);padding-left:8px}
/* 出生信息共用提示：整行铺开，它不是某个字段的说明而是这一整块的说明 */
.share-note{grid-column:1/-1;margin:0 0 2px;font-size:12px;line-height:1.7;color:var(--dim)}
/* 默认盘条：设过就点名当前是哪张，读缓存直出时出现在档案卡下面 */
.cur-chart{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:10px 0 2px;padding:8px 12px;border:1px solid var(--line);border-radius:10px;background:var(--panel2);font-size:12.5px;color:var(--ink)}
.cur-txt{flex:1;min-width:0}
.cur-off{border:1px solid var(--line);background:transparent;color:var(--dim);border-radius:999px;padding:3px 10px;font-size:12px;cursor:pointer}
.cur-off:hover{color:var(--ink);background:var(--panel)}
.cur-chart[hidden]{display:none}
.go[hidden]{display:none}
/* 三个次要按钮排在同一个格子里，别各占一行把右半边空出来 */
.gobtns{grid-column:2 / 4;display:flex;gap:8px;flex-wrap:wrap;justify-self:end;align-self:end}
.gobtns .go.ghost{grid-column:auto;margin-right:0}
/* 出盘后参数区只读：值还在，只是不能随手改，要走「修改参数」那个入口 */
.bar.is-locked .field input,.bar.is-locked .field select,.bar.is-locked .field textarea{opacity:.62;cursor:default}
.go.ghost{grid-column:3;background:transparent;border:1px solid var(--line);color:var(--dim);font-weight:500;margin-right:8px;box-shadow:none;transform:none}
.go.ghost:hover{background:var(--panel2);color:var(--ink)}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
.chip{font-size:12.5px;padding:4px 11px;border-radius:999px;background:var(--panel2);border:1px solid var(--line);color:var(--dim)}
.chip.ok{color:var(--good);border-color:color-mix(in srgb,var(--good) 35%,transparent);background:color-mix(in srgb,var(--good) 8%,transparent)}
.chip.warn{color:var(--warn);border-color:color-mix(in srgb,var(--warn) 35%,transparent);background:color-mix(in srgb,var(--warn) 8%,transparent)}
.chip.dim{opacity:.6}
.note{margin-top:10px;font-size:13px;color:var(--dim)}
.err{margin-top:18px;padding:12px 16px;border-radius:10px;background:rgba(224,102,95,.12);color:var(--bad);font-size:14px}
/* 注：盘面样式（紫微宫格 .pp-grid / 八字 .pp-bz / 六爻 .mp-hy-row / 梅花 .mp-hexbox / 六壬 .mp-dl-pan2 / 塔罗 .mp-tt-grid）
   全部由 src/panel-kit.js 的 PP.CSS 提供，本文件只保留页面框架样式，不再重复定义旧版盘面类 */
h3{display:flex;align-items:center;gap:10px;margin:22px 0 10px;font-size:15px;font-weight:600;color:var(--gold);letter-spacing:.06em}
h3::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,var(--line),transparent)}
.seg{display:inline-flex;border:1px solid var(--line);border-radius:9px;overflow:hidden;background:var(--panel2)}
.seg button{padding:7px 14px;background:transparent;border:none;color:var(--dim);font-size:13.5px;font-family:inherit;cursor:pointer;transition:background .14s ease,color .14s ease}
.seg button:hover{color:var(--ink)}
.seg button.on{background:linear-gradient(145deg,var(--accent-bg),var(--accent-bg2));color:var(--on-accent);font-weight:600}
/* 结果入场：只做一次轻微上浮，不做循环动画 */
#out{animation:mp-rise .3s cubic-bezier(.2,.7,.3,1) both}
/* 只做淡入：曾用 translateY，但 #out 上有 transform 动画会为 fixed 子元素
   建立 containing block，推导链抽屉会被关在结果卡片里而不是贴着视口右侧。 */
@keyframes mp-rise{from{opacity:0}to{opacity:1}}
/* 奇门换局规则：fieldset + 原生 radio（语义优先，外观沿用页面浅色块） */
.qmrule{grid-column:1 / -1;border:0;margin:0;padding:0;display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px}
.qmrule legend{padding:0;font-size:13.5px;color:var(--dim)}
.qmopts{display:flex;flex-wrap:wrap;gap:8px}
.qmopt{display:inline-flex;align-items:center;gap:7px;padding:7px 12px;border:1px solid var(--line);border-radius:8px;font-size:13.5px;color:var(--ink);cursor:pointer}
.qmopt input{accent-color:var(--gold);margin:0}
.qmhelp{flex:1 1 100%;font-size:12.5px;color:var(--dim)}
.qmhelp summary{cursor:pointer}
.qmhelp p{margin:6px 0 0;line-height:1.7}
.tip{margin:-6px 0 16px;font-size:13.5px;color:var(--dim);line-height:1.8}
/* 起卦类 tab 的「已自动取当前时刻」提示：与 .tip 同一行块，独立成行，不占横向空间 */
.tip .auto-note{margin-top:4px;font-size:13.5px;color:var(--good);line-height:1.7}
/* 结果头部的「起卦时刻」一行 */
.cast-at{margin:0 0 14px;font-size:13.5px;color:var(--dim);line-height:1.7}
.cast-at b{color:var(--ink);font-weight:600;letter-spacing:.02em}
/* 结果区下方：导出/打印 */
.askbox{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:16px 0 0;padding:11px 13px;border:1px dashed var(--line);border-radius:10px;background:color-mix(in srgb,var(--panel) 55%,transparent)}
.askbox input{flex:1 1 240px;min-width:0;background:var(--panel2);border:1px solid var(--line);color:var(--ink);border-radius:8px;padding:8px 12px;font-size:14px;font-family:inherit;outline:none}
.askbox input:focus{border-color:var(--gold);box-shadow:var(--ring)}
.askbox button{padding:8px 14px;border:1px solid transparent;border-radius:8px;background:var(--accent-bg);color:var(--on-accent);font:inherit;font-size:13px;cursor:pointer}
.askbox button:hover{filter:brightness(1.08)}
.askbox .hint{font-size:12px;color:var(--dim)}
.method{max-width:860px;margin:0 auto;padding:24px 18px 40px;font-size:14px;line-height:1.9;color:var(--ink2)}
.method h2{font-size:18px;color:var(--gold);margin:0 0 12px;letter-spacing:.05em}
.method h3{display:block;font-size:15px;color:var(--ink);margin:18px 0 6px;letter-spacing:0}
.method h3::after{display:none}
.method a{color:var(--gold);text-decoration-color:color-mix(in srgb,var(--gold) 45%,transparent);text-underline-offset:3px}
.method ul{margin:6px 0;padding-left:20px}
.method .note{color:var(--dim);font-size:13px}
.mp-verify,.mp-rect{margin:14px 0 0;padding:12px;border:1px solid var(--line);border-radius:8px;background:var(--panel)}
.mp-verify-h{font-size:12px;font-weight:700;letter-spacing:.08em;color:var(--dim);margin-bottom:8px;display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}
.mp-verify-saved{font-weight:400;letter-spacing:0;font-size:11px;color:var(--dim)}
.mp-verify-row{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:13px;padding:3px 0}
.mp-verify-btns{display:flex;gap:4px}
.mp-chip{font-size:12px;padding:2px 9px;border-radius:999px;border:1px solid var(--line);background:transparent;color:var(--dim);cursor:pointer;font-family:inherit}
.mp-chip.on{background:var(--accent-bg);color:var(--on-accent);border-color:transparent}
.mp-verify-foot{display:flex;align-items:flex-start;gap:8px;margin-top:8px;flex-wrap:wrap}
.mp-verify-fit{font-size:12.5px;color:var(--dim);line-height:1.7;flex:1;min-width:0}
.mp-rect-row{display:flex;gap:6px;margin-bottom:6px}
.mp-rect-row .mp-input{flex:1;min-width:0}
.mp-rect-cand{font-size:12.5px;padding:5px 8px;border-radius:6px;background:var(--panel2);margin-top:4px;color:var(--dim)}
.mp-rect-cand.best{border-left:3px solid var(--gold);color:var(--ink)}
.mp-rect-err{color:var(--bad);font-size:12.5px}
/* 验前事 / 生时校正的按钮与输入框只有 .mp-btn/.mp-input 类名，样式却写在 DSH 宿主的 app.js 里，
   离线页借不到 → 退回原生控件（年份框 21px、按钮灰底且 31px 高）。页面层补一套同变量的小号控件，
   深浅两色都只跟着变量走，不另写颜色。 */
.mp-verify .mp-btn,.mp-rect .mp-btn{min-height:36px;padding:7px 14px;border-radius:8px;border:1px solid var(--line);background:var(--panel2);color:var(--ink);font-family:inherit;font-size:13px;cursor:pointer}
.mp-verify .mp-btn:hover,.mp-rect .mp-btn:hover{border-color:var(--gold);background:var(--panel)}
.mp-verify .mp-input,.mp-rect .mp-input{min-height:36px;padding:7px 10px;border-radius:8px;border:1px solid var(--line);background:var(--panel2);color:var(--ink);font-family:inherit;font-size:14px;outline:none}
.mp-verify .mp-input:focus,.mp-rect .mp-input:focus{border-color:var(--gold);box-shadow:var(--ring)}
.exp{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:14px 0 0}
.exp button{padding:9px 16px;border-radius:9px;border:1px solid var(--line);background:var(--panel);color:var(--ink);font-family:inherit;font-size:14px;cursor:pointer;
  transition:background .14s ease,border-color .14s ease,transform .14s ease}
.exp button:hover{background:var(--panel2);border-color:var(--gold);transform:translateY(-1px)}
/* 反馈入口保持「底部小字」形态：不做显眼按钮（这是早先定下的口径），只在提示行里给一个 mailto 文字链 */
.exp .hint{font-size:13px;color:var(--dim)}
.exp .hint a{color:var(--gold);text-decoration:none;border-bottom:1px dotted currentColor}
.exp .hint a:hover{border-bottom-style:solid}
/* 应验标记的提示：自愿、可关，明写在本地。玄学是私事，不催、不自动存 */
.nudge{margin:12px 0 0;padding:10px 12px;border-radius:9px;border:1px solid var(--line);background:var(--panel);
  color:var(--dim);font-size:13px;line-height:1.75;max-width:56em}
.nudge b{color:var(--ink);font-weight:600}
.nudge button{margin-left:8px;padding:3px 9px;border-radius:6px;border:1px solid var(--line);background:transparent;
  color:var(--dim);font-family:inherit;font-size:12px;cursor:pointer;transition:border-color .14s ease,color .14s ease}
.nudge button:hover{border-color:var(--gold);color:var(--gold)}

/* 中屏：三列会把每格压到 130px 上下，标题与一行白话都放不下，改成一列铺开 */
@media (min-width:641px) and (max-width:1000px){
  .groups{grid-template-columns:1fr}
  .ttools{grid-template-columns:repeat(auto-fit,minmax(158px,1fr))}
}

/* —— 竖屏（≤640px）：整页不横向滚动，输入区整行堆叠，盘面交给 panel-kit 的同名媒体查询 —— */
@media (max-width:640px){
  body{font-size:15.5px}
  .wrap{padding:14px 12px 48px}
  header{flex-direction:column;align-items:stretch;gap:10px;margin-bottom:12px}
  header>*{min-width:0}
  header{gap:10px;padding-bottom:12px}
  .brand{font-size:19px;letter-spacing:.1em;min-width:0}
  /* 标题与「分组/平铺」同一排：换行会给窄屏多顶出一整行工具栏 */
  .brand-row{flex-wrap:nowrap}
  .brand{flex:1 1 auto;min-width:0}
  .view-switch{flex:none}
  .view-switch .seg button{white-space:nowrap}
  .brand .seal{width:34px;height:34px;border-radius:9px;font-size:17px}
  /* 窄屏标题一行都紧张，未发版小牌让位给「方法与验证」里的完整清单，不在这里挤 */
  .ver-note{display:none}
  /* 一行副标题 + 省略号：窄屏下让它换行会把「分组/平铺」顶到下一排，整块头重脚轻 */
  .brand-txt{min-width:0;overflow:hidden}
  .brand-txt small{font-size:11.5px;line-height:1.5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  /* 分组卡片：每组先露 4 个，其余折起来；否则三组铺完，表单要滚过一整屏才见到 */
  .view-switch{gap:6px}
  .view-switch .hint{display:none}
  .view-switch .seg button{min-height:44px;padding:6px 10px}
  .groups{grid-template-columns:1fr}
  .tgroup{padding:12px}
  .ttools{grid-template-columns:repeat(2,minmax(0,1fr))}
  .tool{padding:9px 10px;min-height:52px}
  .tool b{font-size:14px}
  .tool span{font-size:11px}
  .tool.wide{grid-column:1/-1}
  .rc{min-height:36px}
  .rc-main{min-height:40px}
  .rc-del{width:34px}
  /* 22 个 tab 铺网格要占掉大半个首屏，改成单行横滑：44px 触摸目标、滚动条藏起来、
     左右各留 12px 呼吸位（padding 与 .wrap 等宽，首尾 tab 不会被切口）*/
  .tabs{display:flex;flex-wrap:nowrap;gap:8px;overflow-x:auto;overscroll-behavior-x:contain;
    margin:0 -12px;padding:2px 12px 6px;scrollbar-width:none;-webkit-overflow-scrolling:touch}
  .tabs::-webkit-scrollbar{display:none}
  .tab{flex:0 0 auto;min-height:44px;padding:11px 16px;font-size:14px}
  .bar{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;padding:14px}
  .field{width:100%;min-width:0}
  .field input,.field select,.field textarea,#addr,#changing,#direction{width:100%;min-width:0;padding:11px 12px;font-size:16px;min-height:44px}
  /* 农历：子表单独占整行，方向分段按钮不再把「农历 → 公历」折成两行；
     闰月改用 .field.check 的小号勾选框，不再被 .field input 的 width:100% 拉成大方块 */
  #qk-convert{grid-column:1/-1}
  #qk-convert .seg button{white-space:nowrap}
  #for-ask{flex-direction:column;align-items:stretch}
  /* .field input 的 44px 高度是给文本框的；勾选框继承后会变成 18×44 的长条，
     触摸区改由外层 label 撑（点文字也能勾），方块本身保持 18px */
  .field.check{min-height:44px;padding-bottom:0;gap:10px}
  .field.check input{min-height:0;height:18px}
  #mh-num{flex-wrap:wrap}
  #mh-num input{flex:1 1 30%;width:auto}
  .seg{display:flex;width:100%}
  .seg button{flex:1;padding:12px 8px;min-height:44px}
  /* 人格问卷：5 个评分格在窄屏会挤成一行细条，缩字号与内边距，按钮整行方便点 */
  .mb-q{padding:11px 12px}
  .mb-qt{font-size:14px}
  .mb-o{padding:8px 3px;min-height:52px}
  .mb-o span{font-size:10.5px}
  .mb-btn{flex:1 1 auto;min-height:44px;padding:10px 12px}
  .mb-hint{flex-basis:100%;margin-left:0}
  /* 两列下把「看示例 / 推演」并排放：原来写死 grid-column:4 会凭空多出两列 auto 轨道，
     把前两列挤成 134px，性别、按钮全被压扁 */
  .go,.go.ghost{grid-column:auto;justify-self:stretch;margin-left:0;margin-right:0;width:100%;padding:13px;font-size:16px;min-height:48px;border-radius:8px}
  .go.ghost{grid-column:1}
  .go{grid-column:2}
  /* 窄屏三个次要按钮一样宽、竖着堆，主按钮占另一列 */
  .gobtns{grid-column:1;width:100%;justify-self:stretch;flex-direction:column;gap:8px}
  .gobtns .go.ghost{grid-column:auto;width:100%}
  /* 性别只有一格，留在半幅会空出右边半格；出生地同理，独占一行好填 */
  #for-gender,#for-bazi .field:not(.check){grid-column:1/-1}
  /* 验前事 / 生时校正：标签独占一行，三档判断按钮等分成 44px 触摸格；
     年份与类型输入同样抬到 44px（原先在离线页是 21px 的原生控件） */
  .mp-verify,.mp-rect{padding:10px}
  .mp-verify-row{flex-wrap:wrap;gap:6px;padding:5px 0}
  .mp-verify-txt{flex:1 1 100%}
  .mp-verify-btns{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;width:100%}
  .mp-chip{min-height:44px;min-width:44px;font-size:14px;padding:10px 6px}
  .mp-verify .mp-btn,.mp-rect .mp-btn{min-height:44px;font-size:14px;padding:10px 14px}
  .mp-verify .mp-input,.mp-rect .mp-input{min-height:44px;font-size:16px}
  /* 追问框与导出条同样抬到 44px：原先输入 37px、按钮 39px，是结果区最后几处矮控件 */
  .askbox input,.askbox button,.exp button{min-height:44px}
  .askbox input{font-size:16px}
  .tip{font-size:13px}
  .tip .auto-note{font-size:13px}
  .cast-at{font-size:13px}
}

/* 动效偏好：系统要求减少动态时，全部关掉（含结果入场） */
@media (prefers-reduced-motion:reduce){
  *,*::before,*::after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important;scroll-behavior:auto!important}
}

/* —— 打印 / 存为 PDF ——
   只留抬头与结果，输入区、tab、按钮全部不打印；
   盘面每一块都别被撕成两页 */
@media print{
  /* 页边距归零、改由 .wrap 自己留白：精装导出（#mp-report）要整张 210×297 出血，
     若仍用 @page 的 12mm，纸面会被裁掉一圈 */
  @page{size:A4 portrait;margin:0}
  html,body{background:#fff}
  body{background:#fff;padding:0;font-size:10.5pt;line-height:1.7}
  .wrap{max-width:none;padding:12mm 12mm 0}
  .tabs,.bar,.tip,.go,.no-print,.exp{display:none!important}
  .start,.view-switch{display:none!important}
  header{margin:0 0 8mm;padding-bottom:4mm;border-bottom:1px solid #bbb}
  .brand{font-size:15pt}
  .brand small{display:block}
  #out{margin:0}
  /* 交互件一律不印：验前事、反推时辰、追问框、桥接按钮、反馈区、象例库入口 */
  .askbox,.mp-verify,.mp-rect,.mp-bridge,.mp-fb,.mp-cases-layer,.mp-hist,.nudge,.mp-bar{display:none!important}
  /* 盘面与解读卡允许跨页：整卡 avoid 时，比一页还高的卡会被顶到下一页，前面留一整页白。
     真正要守住的是「表格行、图片、表头包装不被撕开」，由下面 table/tr 那两条管。 */
  .pp,#out .mp-it{break-inside:auto;page-break-inside:auto}
  .pp{box-shadow:none;border-color:#999}
  .pp-detail{break-inside:avoid}
  .pp-cell{cursor:auto}
  /* 长表格允许跨页，但表头每页重出、单行不撕开 */
  table{break-inside:auto;page-break-inside:auto}
  thead{display:table-header-group}
  tr,img,.mp-table-wrap{break-inside:avoid;page-break-inside:avoid}
  /* 网格卡里的一格别被拆到两页（拆开后底框与文字会错位）；
     人生六面在纸上改单列堆叠，避免 grid 跨页时边框与文字分家 */
  .mp-life-f,.mp-mb-two>*,.mp-mb-dims>*{break-inside:avoid;page-break-inside:avoid}
  .mp-life-grid{display:block}
  .mp-life-f{margin-bottom:6px}
  h1,h2,h3,.mp-it-h{break-after:avoid;page-break-after:avoid}
  /* 详解块折叠着打印 → 纸面上只剩一个标题栏。打印时强制展开，并藏掉「点击收起」提示 */
  .mp-it.folded .mp-it-wrap{display:block!important}
  .mp-it.folded .mp-it-arrow{transform:none}
  .mp-it-hint{display:none}
  /* 彩色底块（四化块、身宫描边、三方四正底、选中宫底）都要印出来，
     只给 .pp-m 会让其余浅色底在纸上整片消失，色弱读者失去唯一线索 */
  .pp,.mp-it,.pp *,.mp-it *{-webkit-print-color-adjust:exact;print-color-adjust:exact}
  a[href]::after{content:""}
}

/* —— 0.88 细节补丁 ——
   底色、字号、磁贴、表单这些「骨架比例」由文末那套皮肤统一管，这里只补它没有的三件：
   ① 最近用过的药丸排版；② 四柱表头那条浮起来的底色带；③ 结果正文的行宽上限。 */
#out{margin-top:6px}
/* 「还有 N 个」是次级动作：别跟着磁贴的 1fr 行高被拉成一整块，压到一条 44 高的可点行 */
.tmore{max-height:46px;align-self:center}
/* 最近用过：压成一行药丸（名称 · 时间 · 盘号同一基线），删除键贴右、不再像一根悬空的竖条 */
.recent{align-items:baseline}
.rc-main{flex-direction:row;align-items:baseline;gap:9px;padding:6px 11px;max-width:62ch}
.rc-main span,.rc-main i{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:22ch}
/* 四柱表头：白卡上不铺底色，只留一条底线（kit 里的底色带在结果区像一条浮着的白条，
   用 #out 提高一级盖掉；宿主面板仍按它自己的规则走） */
#out .pp-bz th{background:transparent;padding:4px 2px 7px}
#out .pp-bz th:first-child{background:transparent}
#out .pp-bz tbody tr:first-child td{border-top:1px solid var(--line)}
#out .pp-bz td{padding:6px 2px;line-height:1.62}
#out .pp-bz td.bz-ss,#out .pp-bz .pp-ss{line-height:1.45}
/* 结果区：卡片本身限宽到舒适阅读尺度，正文铺满卡片（不然 1440 屏上只剩半张卡有字） */
#out{max-width:1080px;margin-left:auto;margin-right:auto}
.mp-table td,.mp-table th{font-variant-numeric:tabular-nums}
`;

function page() {
  // 注意：这里的 html 常量会在末尾统一做行尾归一（见函数末尾的 return）。
  const modules = MODULE_ORDER.map(buildModule).join('\n');
  const ui = fs.readFileSync(path.join(root, 'src', 'web-ui.js'), 'utf8');
  const core = fs.readFileSync(path.join(root, 'src', 'core.js'), 'utf8');
  const kit = stripKitCssSource(fs.readFileSync(path.join(root, 'src', 'panel-kit.js'), 'utf8'));
  // 塔罗牌面图集：单文件页同样走 data URI 内联，不额外发请求，也不依赖旁边放图片目录。
  const tarotArt = fs.readFileSync(path.join(root, 'src', 'tarot-art.js'), 'utf8');
  // 结果拼接的唯一入口：与宿主面板（tools/build-client.mjs 的 assembleEntry）共用同一份
  const compose = fs.readFileSync(path.join(root, 'src', 'compose.js'), 'utf8');
  // 精装排版导出：只进单文件页（宿主面板不印整本报告），自带样式与打印分页
  // 长文层（engine/prose.js + engine/prose-ziwei.js）必须排在 report 之前并挂到 globalThis：
  // 单文件页不做按需分块，少了这一步十版长文在单文件里永远是空的。
  // 两份拼在同一作用域，紫微那份在前，prose.js 的 proseOf 才能分派到它。
  const stripProse = (f) => fs.readFileSync(path.join(root, 'engine', f), 'utf8').replace(/^export\s+/gm, '');
  const prose = `${stripProse('prose-ziwei.js')}\n${stripProse('prose.js')}`;
  const report = `${prose}\nglobalThis.__MP_PROSE = { proseOf, PROSE_IDS };\n${fs.readFileSync(path.join(root, 'src', 'report.js'), 'utf8')}`;
  // 全解的页面内渲染：只进单文件页，宿主面板没有这份样式时自动跳过
  const fullView = fs.readFileSync(path.join(root, 'src', 'full-read-view.js'), 'utf8');
  // 图标内联成 data URI：单文件页经常被单独拷到桌面/微信里打开，旁边没有 icon.svg 时
  // Chrome 会对 favicon 发一次请求并报 ERR_FILE_NOT_FOUND——功能无恙，但控制台永远一条红。
  // 894 B 的 SVG 转 base64 约 1.2 KB，换掉一条噪音和一个额外请求，值。
  const iconSvg = fs.readFileSync(path.join(root, 'icon.svg'), 'utf8');
  const iconUri = 'data:image/svg+xml;base64,' + Buffer.from(iconSvg, 'utf8').toString('base64');
  const html = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<!-- 声明本页深浅两套都自己画：不声明时，Chrome/Edge 的「强制深色」与部分国产浏览器的夜间模式
     会把整页颜色反过来，深色底上的浅色卡片被翻成白块、字也跟着没了——看起来就像"点完变白了一片"。 -->
<meta name="color-scheme" content="light dark">
<title>烛微命盘 · 八字 紫微 六爻 奇门 大六壬 | 本地计算，每步有据可查</title>
<meta name="description" content="八套玄学体系装进一个页面：八字、紫微斗数、六爻纳甲、梅花易数、大六壬、奇门遁甲、合盘、塔罗。全部本地计算、不联网；结果可复现，口径差异逐字可查。">
<meta name="theme-color" content="#f4f1ea" media="(prefers-color-scheme:light)">
<meta name="theme-color" content="#12110d" media="(prefers-color-scheme:dark)">
<meta property="og:type" content="website">
<meta property="og:locale" content="zh_CN">
<meta property="og:title" content="烛微命盘 · 二十三套体系，一个页面">
<meta property="og:description" content="八字 / 紫微 / 六爻 / 梅花 / 六壬 / 奇门 / 合盘 / 塔罗。本地计算，不采集数据；口径怎么取、差异在哪里，都能逐字对照。">
<meta name="twitter:card" content="summary_large_image">
<link rel="manifest" href="./manifest.webmanifest">
<link rel="icon" href="${iconUri}" type="image/svg+xml">
<link rel="apple-touch-icon" href="${iconUri}">
<style>${CSS}.chk{display:inline-flex;align-items:center;gap:6px;font-size:13px;cursor:pointer}
</style>
<style>/* ── 0.83 视觉重整 · 外壳 ──────────────────────────────────────────────
   只动工艺，不动结构：tab 顺序、表单 id、分组卡片、断言全部照旧。
   四条原则：
     ① 层级靠字号 / 字重 / 留白，不靠一层层边框；
     ② 卡片只有一层：细边 + 极淡投影，嵌套处只留分隔线；
     ③ 交互件统一高度与圆角（输入 42、按钮 44、圆角 10），focus 只有一处 ring；
     ④ 磁贴副标题给两行，不再用单行省略号腰斩句子。 */
:root{
  --r-sm:8px;--r-md:10px;--r-lg:16px;
  --hair:color-mix(in srgb,var(--line) 52%,transparent);
  --sh-1:0 1px 2px rgba(35,28,18,.04),0 18px 40px -30px rgba(35,28,18,.42);
  --sh-2:0 2px 6px rgba(35,28,18,.05),0 26px 50px -34px rgba(35,28,18,.5);
}
.wrap{max-width:1160px;margin:0 auto;padding:22px 24px 64px}
header{gap:15px;margin-bottom:22px;padding-bottom:16px}
.brand{font-size:21px;letter-spacing:.12em;gap:11px}
.brand .seal{width:42px;height:42px;border-radius:12px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.2),0 10px 22px -14px var(--gold)}
.brand-txt small{font-size:12.5px;line-height:1.55;letter-spacing:.01em;color:var(--dim);margin-top:4px}
.ver,.ver-note{padding:2px 9px;border-radius:999px;border-color:var(--hair);background:var(--panel2);color:var(--ink2);font-size:11px;line-height:1.6}
.tab{padding:8px 10px;border:1px solid var(--hair);border-radius:var(--r-md);background:var(--panel2);color:var(--ink2);font-size:13px;font-weight:500}
.tab:not(.on):hover{background:var(--panel);border-color:var(--line);color:var(--ink);box-shadow:var(--sh-1)}
.tab.on{border-color:transparent;background:linear-gradient(145deg,var(--accent-bg),var(--accent-bg2));color:var(--on-accent);box-shadow:0 10px 20px -14px var(--gold)}
.start{margin-bottom:22px}
/* 四张卡底边必须齐（一行四个不等高会读成台阶），但也不能让磁贴少的卡底下空一块：
   卡片竖向 flex，磁贴区吃掉剩余高度，多出来的空间变成磁贴本身的高度。 */
.tgroup{display:flex;flex-direction:column}
.ttools{flex:1;align-content:start}
.ttools>.tool{height:100%}
/* 奇数个磁贴的那一组：末项铺满两列，右下角不留空格（3 个磁贴的「古籍考据」）
   注意每组末尾都挂着一个「还有 N 个」按钮，全部展开时它是 display:none 但仍算兄弟，
   所以末个可见磁贴既是 nth-child(odd) 也是 nth-last-child(2)——两个条件一起认。 */
.ttools>.tool:nth-child(odd):is(:nth-last-child(1),:nth-last-child(2)){grid-column:1/-1}
.tgroup{padding:16px 16px 14px;border:1px solid var(--hair);border-radius:var(--r-lg);background:var(--panel);box-shadow:var(--sh-1)}
.tgroup-head h2{gap:9px;font-size:15px;letter-spacing:.05em}
.tgroup-head h2::before{width:3px;height:14px;border-radius:2px}
.tgroup-head p{margin:6px 0 12px;font-size:12.5px;line-height:1.55;color:var(--dim)}
.ttools{gap:7px}
.tool{min-height:58px;justify-content:center;padding:10px 11px;border:1px solid var(--hair);border-radius:var(--r-md);background:var(--panel2)}
.tool b{font-size:13px;letter-spacing:.01em}
/* 副标题两行：提示语本身是「这工具干嘛用的」，压成一行就只剩省略号 */
.tool span{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;white-space:normal;overflow:hidden;
  font-size:11.5px;line-height:1.45;color:var(--dim)}
/* 触屏上点完仍保留 :hover，白底会盖掉选中态的深红底，白字落在白底上 = 一块空白卡
   （0.85.1 实测过：手机点八字/紫微后该磁贴整块变白、字全没）。所以 hover 只作用于未选中的。 */
.tool:not(.on):hover{background:var(--panel);border-color:var(--gold);box-shadow:var(--sh-1)}
.tool.on{border-color:transparent;background:linear-gradient(145deg,var(--accent-bg),var(--accent-bg2));box-shadow:0 10px 22px -14px var(--gold)}
/* 「还有 N 个」不是一块没做完的虚线占位，是一条可以点的展开行 */
.tmore{justify-content:center;padding:9px 11px;border:1px solid transparent;border-radius:var(--r-md);
  background:var(--panel2);color:var(--ink2);font-size:12.5px}
.tmore:hover{background:var(--panel);border-color:var(--gold);color:var(--gold)}
.bar{padding:18px 20px;gap:14px 16px;border:1px solid var(--hair);border-radius:var(--r-lg);background:var(--panel);box-shadow:var(--sh-1)}
.field{font-size:12.5px;font-weight:600;letter-spacing:.02em;color:var(--ink2);gap:7px}
.field input,.field select{border:1px solid var(--line);border-radius:var(--r-md);background:var(--panel2);
  font-size:14px;font-weight:400;height:42px;padding:0 12px}
.field textarea{height:auto;padding:10px 12px;border-radius:var(--r-md);font-size:14px}
.field input:hover,.field select:hover,.field textarea:hover{border-color:var(--line)}
.field input:focus,.field select:focus,.field textarea:focus{background:var(--panel);border-color:var(--gold);box-shadow:var(--ring)}
.chk{font-size:13px;color:var(--ink2)}
.adv>summary{padding:4px 0;font-size:12.5px;color:var(--dim)}
.go{height:44px;padding:0 22px;border-radius:var(--r-md);font-size:14px;font-weight:600;letter-spacing:.04em}
.go.ghost{height:44px;border:1px solid var(--hair);background:transparent;color:var(--ink2);font-weight:500}
.go.ghost:hover{background:var(--panel2);border-color:var(--gold);color:var(--ink)}
.tip{font-size:12.5px;line-height:1.7;color:var(--dim);max-width:66ch}
@media (max-width:640px){
  .wrap{padding:14px 12px 48px}
  header{gap:12px;margin-bottom:14px;padding-bottom:12px}
  .brand{font-size:19px;letter-spacing:.1em}
  .brand .seal{width:38px;height:38px;border-radius:11px}
  .tgroup{padding:13px 13px 12px}
  .tool{min-height:54px;padding:9px 10px}
  .bar{padding:14px 14px 16px;gap:12px}
  .go{height:48px;border-radius:var(--r-sm)}
}
/* 首屏默认页视觉升级：分组纸面卡 + 每组主题色轨 + 工具磁贴字形徽章（纯 CSS 伪元素，HTML 结构不动） */
.tgroup{--gac:var(--gac-1);position:relative;overflow:hidden;border-color:color-mix(in srgb,var(--gac) 22%,var(--hair));border-radius:16px;
  background:
    radial-gradient(120% 85% at 0% 0%,color-mix(in srgb,var(--gac) 9%,transparent),transparent 58%),
    linear-gradient(180deg,var(--panel),color-mix(in srgb,var(--panel) 90%,var(--bg)));
  box-shadow:0 1px 2px rgba(35,28,18,.04),0 20px 36px -30px color-mix(in srgb,var(--gac) 55%,transparent)}
.tgroup:nth-child(1){--gac:var(--gac-1)}
.tgroup:nth-child(2){--gac:var(--gac-2)}
.tgroup:nth-child(3){--gac:var(--gac-3)}
.tgroup:nth-child(4){--gac:var(--gac-4)}
.tgroup::before{content:"";position:absolute;left:0;top:18px;bottom:18px;width:3px;border-radius:0 3px 3px 0;
  background:linear-gradient(180deg,var(--gac),color-mix(in srgb,var(--gac) 16%,transparent))}
.tgroup-head h2{gap:9px}
.tgroup-head h2::before{content:"问";flex:none;display:inline-grid;place-items:center;width:28px;height:28px;border-radius:9px;
  font:600 14px/1 "Songti SC","SimSun",serif;letter-spacing:0;color:var(--gac);
  background:color-mix(in srgb,var(--gac) 12%,transparent);
  box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--gac) 26%,transparent)}
.tgroup:nth-child(1) .tgroup-head h2::before{content:"问"}
.tgroup:nth-child(2) .tgroup-head h2::before{content:"人"}
.tgroup:nth-child(3) .tgroup-head h2::before{content:"日"}
.tgroup:nth-child(4) .tgroup-head h2::before{content:"典"}
.tgroup-head p{margin:4px 0 12px;padding-left:37px}
.ttools{gap:8px}
.tool{display:grid;grid-template-columns:30px minmax(0,1fr);column-gap:9px;align-items:center;
  min-height:60px;padding:9px 11px;border:1px solid color-mix(in srgb,var(--line) 74%,transparent);border-radius:12px;
  background:linear-gradient(180deg,color-mix(in srgb,var(--panel2) 86%,var(--panel)),color-mix(in srgb,var(--panel2) 62%,transparent));
  transition:border-color .16s ease,background .16s ease,box-shadow .16s ease,transform .16s ease}
.tool::before{grid-column:1;grid-row:1 / span 2;display:grid;place-items:center;width:30px;height:30px;border-radius:9px;
  font:600 15px/1 "Songti SC","SimSun",serif;letter-spacing:0;color:var(--gac);
  background:color-mix(in srgb,var(--gac) 11%,transparent);
  box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--gac) 24%,transparent);
  transition:background .16s ease}
.tool[data-tab="liuyao"]::before{content:"爻"}
.tool[data-tab="tarot"]::before{content:"牌"}
.tool[data-tab="meihua"]::before{content:"梅"}
.tool[data-tab="xiaoliuren"]::before{content:"六"}
.tool[data-tab="qian"]::before{content:"福"}
.tool[data-tab="guanyin"]::before{content:"观"}
.tool[data-tab="bazi"]::before{content:"八"}
.tool[data-tab="ziwei"]::before{content:"紫"}
.tool[data-tab="hepan"]::before{content:"合"}
.tool[data-tab="mbti"]::before{content:"格"}
.tool[data-tab="constitution"]::before{content:"质"}
.tool[data-tab="trend"]::before{content:"K"}
.tool[data-tab="almanac"]::before{content:"黄"}
.tool[data-tab="zeri"]::before{content:"择"}
.tool[data-tab="convert"]::before{content:"农"}
.tool[data-tab="wuyunliuqi"]::before{content:"运"}
.tool[data-tab="fengshui"]::before{content:"风"}
.tool[data-tab="name"]::before{content:"名"}
.tool[data-tab="qimen"]::before{content:"奇"}
.tool[data-tab="daliuren"]::before{content:"壬"}
.tool[data-tab="taiyi"]::before{content:"乙"}
.tool b{grid-column:2;grid-row:1;align-self:end;font-size:13.5px;line-height:1.35}
.tool span{grid-column:2;grid-row:2;align-self:start;min-width:0}
.tool:not(.on):hover{border-color:color-mix(in srgb,var(--gac) 55%,var(--line));background:var(--panel);
  box-shadow:0 12px 22px -18px color-mix(in srgb,var(--gac) 70%,transparent);transform:translateY(-1px)}
.tool:not(.on):hover::before{background:color-mix(in srgb,var(--gac) 18%,transparent)}
.tool.on::before{color:var(--on-accent);background:color-mix(in srgb,var(--on-accent) 18%,transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--on-accent) 28%,transparent)}
.tmore{border-color:color-mix(in srgb,var(--gac) 38%,var(--line));background:color-mix(in srgb,var(--panel2) 52%,transparent)}
.tmore:hover{color:var(--gac);border-color:var(--gac);background:var(--panel)}
.bar{position:relative;border-radius:18px;border-color:color-mix(in srgb,var(--line) 70%,transparent);
  background:
    radial-gradient(90% 120% at 100% 0%,color-mix(in srgb,var(--gold) 6%,transparent),transparent 60%),
    linear-gradient(180deg,var(--panel),color-mix(in srgb,var(--panel) 94%,var(--bg)));
  box-shadow:0 1px 2px rgba(35,28,18,.05),0 24px 46px -38px rgba(35,28,18,.7)}
@media (max-width:640px){
  .tgroup .tool{min-height:56px;padding:8px 9px;column-gap:8px;grid-template-columns:28px minmax(0,1fr)}
  .tgroup .tool::before{width:28px;height:28px;border-radius:8px;font-size:14px}
  .tgroup-head p{padding-left:35px}
}
</style>
<style>#mp-boot{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:#0f1115;color:#e8e8ea;font:14px/1.6 system-ui,-apple-system,"Segoe UI",sans-serif;transition:opacity .28s}#mp-boot.out{opacity:0;pointer-events:none}#mp-boot .seal2{width:42px;height:42px;border-radius:9px;display:grid;place-items:center;background:var(--gold);color:var(--on-accent);font-size:21px;font-weight:700}#mp-boot b{font-size:15px;letter-spacing:.05em}#mp-boot i{font-style:normal;font-size:12px;opacity:.55}@media print{#mp-boot{display:none}}</style>
</head>
<body>
<div id="mp-boot" role="status" aria-live="polite"><span class="seal2" aria-hidden="true">微</span><b>烛微命盘</b><i>正在装配引擎，首次打开要一两秒…</i></div>
<div class="wrap">
  <header>
    <div class="brand-row">
      <div class="brand"><span class="seal" aria-hidden="true">微</span><span class="brand-txt">烛微命盘<span class="ver">v${VERSION}</span>${badgeHtml(UNRELEASED)}<small>八字 · 紫微 · 六爻 · 梅花 · 六壬 · 奇门 · 合盘 · 塔罗　全部在本机计算</small></span></div>
      <div class="view-switch">
        <span class="hint">熟练了可以换回平铺</span>
        <span class="seg" role="group" aria-label="首屏样式">
          <button type="button" data-view="group" class="on">分组</button>
          <button type="button" data-view="flat">平铺</button>
        </span>
      </div>
    </div>
    <div class="tabs">
      <button class="tab" data-tab="ziwei">紫微</button>
      <button class="tab" data-tab="bazi">八字</button>
      <button class="tab" data-tab="liuyao">六爻</button>
      <button class="tab" data-tab="meihua">梅花</button>
      <button class="tab" data-tab="daliuren">六壬</button>
      <button class="tab" data-tab="qimen">奇门</button>
      <button class="tab" data-tab="hepan">合盘</button>
      <button class="tab" data-tab="tarot">塔罗</button>
      <button class="tab" data-tab="qian">福签</button>
      <button class="tab" data-tab="guanyin">灵签</button>
      <button class="tab" data-tab="almanac">黄历</button>
      <button class="tab" data-tab="convert">农历</button>
      <button class="tab" data-tab="zeri">择日</button>
      <button class="tab" data-tab="xiaoliuren">小六壬</button>
      <button class="tab" data-tab="star">星座</button>
            <button class="tab" data-tab="trend">人生K</button>
      <button class="tab" data-tab="fengshui">风水</button>
      <button class="tab" data-tab="name">起名</button>
      <button class="tab" data-tab="mbti">人格</button>
      <button class="tab" data-tab="constitution">体质</button>
      <button class="tab" data-tab="wuyunliuqi">运气</button>
      <button class="tab" data-tab="taiyi">太乙</button>
    </div>
  </header>

  <!-- 我的盘面（本机档案）：卡片列表 + 存入条，渲染与存储都取自 panel-kit，
       样式在 PP.CSS 里；放在入口之上——回来第一件事通常是接着排上次那个人。 -->
  <div id="profwrap"></div>
  <div class="cur-chart" id="cur-chart" hidden></div>

  <!-- 首屏分组：同一批入口按「想干什么」重排，点击走 web-ui 的 setTab；平铺视图下整块收起 -->
  <section class="start" id="start" aria-label="选择要算的事">
    <div class="recent" id="recent" hidden>
      <span class="recent-lbl">最近用过</span>
      <span class="recent-list" id="recent-list"></span>
    </div>
    <div class="groups" id="groups">
${GROUPS.map((g, gi) => `      <section class="tgroup" aria-labelledby="tg-h-${gi}">
        <div class="tgroup-head"><h2 id="tg-h-${gi}">${g.title}</h2><p>${g.hint}</p></div>
        <div class="ttools">
${g.items.map((it) => `          <button type="button" class="tool${it.wide ? ' wide' : ''}" data-tab="${it.k}" title="${it.tip}"><b>${it.label}</b><span>${it.tip}</span></button>`).join('\n')}
          <button type="button" class="tmore" aria-expanded="false"></button>
        </div>
      </section>`).join('\n')}
    </div>
  </section>

  <div class="bar">
    <!-- 初始值是「盘面类（紫微/八字）」的示例默认：出生时间必然是过去，不取当前时刻。
         切到六爻/梅花/六壬等起卦类 tab 时，web-ui.js 会自动把这两个框换成你的本机当前时刻。 -->
    <!-- 出生信息是全站唯一的一份：八字、紫微、合盘、人生K线、风水、起名读的是同一组值。
         写明「会同步」，而不是等用户发现两个体系排出来不是同一个人。 -->
    <p class="share-note" id="for-share" style="display:none">出生日期、时辰、性别、出生地由八字 / 紫微 / 合盘 / 人生 K 线 / 风水 / 起名共用，改一处全部跟着变。</p>
    <label class="field" id="for-date"><span id="lbl-date">出生日期（公历）</span><input id="date" type="text" inputmode="numeric" autocomplete="off" placeholder="年-月-日，如 1990-05-12" value="1990-05-12"></label>
    <label class="field" id="for-time"><span id="lbl-time">出生时刻</span><input id="time" type="time" value="14:30"></label>
    <!-- 时辰未知：只在八字/人生K线出现。勾上＝不排时柱、起运降到按日，结果首行固定提示。
         紫微/合盘不提供这个勾选——它们没有时支就整盘不成立，给了勾选等于诱导出一个假盘。 -->
    <label class="chk" id="for-hourunknown" style="display:none"><input type="checkbox" id="hourunknown"> 时辰未知</label>
    <label class="field" id="for-gender">性别
      <select id="gender"><option value="female">女</option><option value="male">男</option></select>
    </label>
    <!-- 出生地 / 真太阳时：所有要「出生信息」的体系都用得上（八字、紫微、合盘、人生K线、风水、起名）。
         这两个留在台面上：出生地填错，整张盘就是别人的人生。 -->
    <div class="grp" id="for-solar" style="display:none">
      <label class="field">出生地<input id="addr" placeholder="如 河北石家庄 / 成都"></label>
      <label class="field check" id="for-ts" title="按时辰换算真太阳时：出生地经度差 + 均时差，必要时扣掉 1986–1991 的夏令时"><input id="ts" type="checkbox" checked> 真太阳时</label>
    </div>
    <!-- 晚子时换日与交叉验证是八字专属：紫微按自己的闰月/晚子时口径走，风水起名不看这两项 -->
    <div class="grp" id="for-bazi" style="display:none">
      <label class="field check" title="23:00–23:59 出生时：勾选=按次日日柱起时柱（晚子时换日）；不勾=仍用当日日柱"><input id="latezi" type="checkbox" checked> 晚子时换日</label>
    </div>
    <!-- 高级选项：不勾也能出正确结果，勾了只是多一层。
         放在折叠里是为了首屏——手机竖屏这几个开关占掉两行，而九成人一次都不碰。 -->
    <details class="adv" id="for-adv" style="display:none">
      <summary>高级选项</summary>
      <div class="grp">
        <label class="field check" id="adv-online" title="开启后会请求 OpenStreetMap 反查区县：出生地只写到市时，区县会影响经度"><input id="online" type="checkbox"> 联网精确到区县</label>
        <label class="field check" id="adv-cross" style="display:none" title="同一份出生信息再排另一套盘，并列对照"><input id="cross" type="checkbox"> 八字 × 紫微 交叉验证</label>
      </div>
    </details>
    <label class="field" id="for-liuyao" style="display:none">六爻<input id="lines" placeholder="9 7 8 8 7 6，空则随机"></label>
    <!-- 合盘：第二个人的出生信息；合盘方式决定用八字还是紫微两盘对照 -->
    <div class="grp" id="for-hepan" style="display:none">
      <label class="field">对方出生日期<input id="pdate" type="text" inputmode="numeric" autocomplete="off" placeholder="年-月-日，如 1992-08-15" value="1992-08-15"></label>
      <label class="field">对方出生时刻<input id="ptime" type="time" value="10:00"></label>
      <label class="field">对方性别
        <select id="pgender"><option value="female">女</option><option value="male">男</option></select>
      </label>
      <label class="field">对方出生地（可空）<input id="paddr" placeholder="如 四川成都"></label>
      <div class="field">合盘方式
        <div class="seg" id="hpchart">
          <button data-chart="bazi" class="on">八字</button>
          <button data-chart="ziwei">紫微</button>
        </div>
      </div>
      <label class="field check" title="再加一个人：你×对方、你×第三方、对方×第三方三对并列，不合成三人总分">
        <input id="h3on" type="checkbox"> 三方合盘（加入第三人）
      </label>
      <div class="grp" id="for-hepan3" style="display:none">
        <label class="field">第三方出生日期<input id="p2date" type="text" inputmode="numeric" autocomplete="off" placeholder="年-月-日，如 1990-01-01" value="1990-01-01"></label>
        <label class="field">第三方出生时刻<input id="p2time" type="time" value="12:00"></label>
        <label class="field">第三方性别
          <select id="p2gender"><option value="female">女</option><option value="male">男</option></select>
        </label>
        <label class="field">第三方出生地（可空）<input id="p2addr" placeholder="如 广东广州"></label>
      </div>
    </div>
    <!-- 奇门：换局规则（fieldset + 原生 radio）与取用方向；换规则会重起局 -->
    <div class="grp" id="for-qimen" style="display:none">
      <fieldset class="qmrule">
        <legend>换局规则</legend>
        <div class="qmopts" role="radiogroup" aria-label="奇门换局规则">
          <label class="qmopt"><input type="radio" name="qimen_rule" value="chaibu" checked><span>拆补</span></label>
          <label class="qmopt"><input type="radio" name="qimen_rule" value="chaoshen"><span>超神接气</span></label>
          <label class="qmopt"><input type="radio" name="qimen_rule" value="zhirun"><span>置闰</span></label>
        </div>
        <details class="qmhelp">
          <summary>三种规则有什么区别？</summary>
          <p>决定符头与节气如何对齐、是否插入闰局；同一个时刻在不同规则下可能得到不同局数。默认「拆补」与工具层一致。</p>
        </details>
      </fieldset>
      <label class="field">晚子时<select id="qlatezi"><option value="same-day">23:00 后归当日</option><option value="next-day">23:00 后归次日</option></select></label>
      <label class="field">询问方向（定用神）<select id="qdir">${QDIR_OPTIONS}</select></label>
    </div>
    <div class="grp" id="for-meihua" style="display:none">
      <div class="field">起卦方式
        <div class="seg">
          <button data-mode="time" class="on">时间起卦</button>
          <button data-mode="number">数字起卦</button>
        </div>
      </div>
      <label class="field" id="mh-num" style="display:none;flex-direction:row;gap:8px">
        <input id="upper" placeholder="第一个数" style="min-width:96px">
        <input id="lower" placeholder="第二个数" style="min-width:96px">
        <input id="changing" placeholder="动爻 1-6（可空）" style="min-width:120px">
      </label>
    </div>
    <!-- 所问之事 + 询问方向：六爻 / 梅花 / 六壬 / 塔罗这些问事的体系共用。
         问题必填，会与卦象一起交给下方解读，解读按这个方向展开。-->
    <div class="grp" id="for-ask" style="display:none">
      <label class="field" id="ask-wrap"><span id="ask-label">所问之事（必填）</span>
        <textarea id="question" class="mp-askfree" rows="2" placeholder="用一句话描述所问之事，例如：今年是否适合换工作？"></textarea>
      </label>
      <label class="field" id="for-direction">询问方向
        <select id="direction" class="mp-askfree">${DIR_OPTIONS}</select>
      </label>
      <!-- 塔罗牌组：仅塔罗 tab 显示（张数由牌组定，命名牌组见 engine/tarot.js SPREAD_DEFS） -->
      <label class="field" id="for-count" style="display:none">牌组
        <select id="tcount">
          <option value="one">1 张 · 单张指引</option>
          <option value="three" selected>3 张 · 过去现在未来</option>
          <option value="five">5 张 · 五张局势</option>
          <option value="celtic">10 张 · 凯尔特十字</option>
          <option value="either">5 张 · 二选一</option>
          <option value="relation">7 张 · 关系阵</option>
          <option value="timeflow">3 张 · 时间流</option>
        </select>
      </label>
    </div>
    <!-- 速查类：黄历/择日/称骨/小六壬/星座/人生K线/风水/起名。
         每个体系自己的最小输入；日期/时刻仍用上面的两个框。 -->
    <div class="grp" id="for-quick" style="display:none">
      <div id="qk-zeri" style="display:none">
        <label class="field">所办事项
          <select id="ztask">
            <optgroup label="常用"><option>开业</option><option>嫁娶</option><option>搬家入宅</option><option>出行</option><option>签订合同</option><option>祭祀</option></optgroup>
            <optgroup label="婚嫁"><option>领证</option><option>订婚</option><option>提亲</option><option>收送聘金</option><option>满月酒</option></optgroup>
            <optgroup label="生活"><option>搬家</option><option>入宅</option><option>旅行</option><option>访亲友</option><option>入学</option><option>求医</option></optgroup>
            <optgroup label="建造"><option>动土</option><option>装修</option><option>装修建造</option><option>安葬</option><option>试车买车</option></optgroup>
            <optgroup label="工商"><option>交易</option><option>投资</option><option>签约</option><option>纳财</option><option>赴任</option></optgroup>
          </select>
        </label>
        <label class="field">看多少天<input id="zdays" type="number" min="1" max="60" value="30"></label>
        <label class="field">候选日（可空，只比这几天）
          <input id="zcand" placeholder="如 2026-12-01, 2026-12-08, 2026-12-15">
        </label>
        <label class="field">当事人属相（可空）
          <select id="zsheng">
            <option value="">不排除</option>
            <option>鼠</option><option>牛</option><option>虎</option><option>兔</option><option>龙</option><option>蛇</option>
            <option>马</option><option>羊</option><option>猴</option><option>鸡</option><option>狗</option><option>猪</option>
          </select>
        </label>
      </div>
      <div id="qk-convert" style="display:none">
        <div class="field">转换方向
          <div class="seg" id="convertmode">
            <button data-mode="solar2lunar" class="on">公历 → 农历</button>
            <button data-mode="lunar2solar">农历 → 公历</button>
          </div>
        </div>
        <div id="qk-convert-lunar" style="display:none">
          <label class="field">农历日期<input id="lunardate" placeholder="如 2026-9-17"></label>
          <label class="field check">闰月<input id="leapm" type="checkbox"></label>
        </div>
      </div>
      <div id="qk-xiaoliuren" style="display:none">
        <div class="field">起课方式
          <div class="seg" id="xlrmode">
            <button data-mode="time" class="on">时间起课</button>
            <button data-mode="number">报数起课</button>
          </div>
        </div>
        <label class="field" id="xlr-num" style="display:none;flex-direction:row;gap:8px">
          <input id="num1" type="number" min="1" max="99" placeholder="第一个数" style="min-width:96px">
          <input id="num2" type="number" min="1" max="99" placeholder="第二个数" style="min-width:96px">
          <input id="num3" type="number" min="1" max="99" placeholder="第三个数" style="min-width:96px">
        </label>
      </div>
      <div id="qk-trend" style="display:none">
        <label class="field">算到几岁<input id="toage" type="number" min="10" max="100" value="60"></label>
      </div>
      <div id="qk-fengshui" style="display:none">
        <div class="field">看什么
          <div class="seg" id="fsmode">
            <button data-mode="natal" class="on">个人方位</button>
            <button data-mode="advise">门主灶</button>
            <button data-mode="xuankong">玄空</button>
          </div>
        </div>
        <label class="field" id="fs-advise" style="display:none">坐山<input id="sitting" placeholder="如 子 / 乾" value="子"></label>
        <label class="field" id="fs-advise2" style="display:none">朝向<input id="facing" placeholder="如 午 / 巽" value="午"></label>
        <label class="field" id="fs-period" style="display:none">运（1–9）<input id="fsperiod" type="number" min="1" max="9" value="9"></label>
        <label class="field" id="fs-offset" style="display:none">兼向度数<input id="fsoffset" type="number" min="-7.5" max="7.5" step="0.5" placeholder="0 = 正向；±4.5 以上用替象"></label>
        <label class="field" id="fs-date" style="display:none">飞星日期<input id="fsdate" type="text" inputmode="numeric" autocomplete="off" placeholder="年-月-日，如 2026-11-03"></label>
        <label class="field" id="fs-time" style="display:none">时刻<input id="fstime" type="time" value="12:00"></label>
      </div>
      <!-- 人格问卷：4 题一页、1–5 打分。题目与 1–5 的说明由 web-ui 从引擎取，
           这里只放容器与翻页骨架，避免题目在页面和引擎里各抄一份 -->
      <div id="for-mbti" style="display:none">
        <div class="field">
          <span>十六型人格问卷 · 4 题一页，按 1（完全不像）到 5（很像我）打分</span>
          <div class="mb-top">
            <div class="mb-prog" aria-hidden="true"><i id="mbti-fill"></i></div>
            <span class="mb-count" id="mbti-count">第 1 / 6 页 · 已答 0 / 24</span>
          </div>
          <div class="mb-qs" id="mbti-qs"></div>
          <div class="mb-nav">
            <button type="button" class="mb-btn" id="mbti-prev" disabled>上一页</button>
            <button type="button" class="mb-btn" id="mbti-next">下一页</button>
            <button type="button" class="mb-btn primary" id="mbti-submit" disabled>看结果</button>
            <button type="button" class="mb-btn" id="mbti-clear">清空</button>
            <span class="mb-hint" id="mbti-hint">答满 12 题可先看结果</span>
          </div>
        </div>
      </div>
      <!-- 中医体质问卷：5 题一页、1–5 打分；与人格问卷同一套 mb-* 版式，
           题目与 1–5 的说明同样由 web-ui 从引擎取，页面只放容器 -->
      <div id="for-constitution" style="display:none">
        <div class="field">
          <span>中医体质问卷 · 9 种体质各 5 题，共 45 题 · 5 题一页，按 1（没有）到 5（总是）打分</span>
          <div class="mb-top">
            <div class="mb-prog" aria-hidden="true"><i id="cs-fill"></i></div>
            <span class="mb-count" id="cs-count">第 1 / 9 页 · 已答 0 / 45</span>
          </div>
          <div class="mb-qs" id="cs-qs"></div>
          <div class="mb-nav">
            <button type="button" class="mb-btn" id="cs-prev" disabled>上一页</button>
            <button type="button" class="mb-btn" id="cs-next">下一页</button>
            <button type="button" class="mb-btn primary" id="cs-submit" disabled>看结果</button>
            <button type="button" class="mb-btn" id="cs-clear">清空</button>
            <span class="mb-hint" id="cs-hint">答满 27 题可先看结果</span>
          </div>
        </div>
      </div>
      <div id="qk-name" style="display:none">
        <div class="field">看什么
          <div class="seg" id="nnmode">
            <button data-mode="assess" class="on">评名字</button>
            <button data-mode="generate">生成候选</button>
          </div>
        </div>
        <label class="field">姓<input id="surname" placeholder="如 李" value="李"></label>
        <label class="field" id="nn-assess">名字<input id="givenname" placeholder="如 沐宸"></label>
        <label class="field" id="nn-generate" style="display:none">候选个数<input id="nlimit" type="number" min="1" max="20" value="6"></label>
      </div>
    </div>
    <span class="gobtns">
      <button id="sample" class="go ghost" title="用固定示例盘看完整报告">看示例</button>
      <button id="clear" class="go ghost" title="清掉现在填的条件与结果，回到初始状态">清空</button>
      <button id="edit" class="go ghost" hidden title="出盘后想改条件，点这里解锁输入区">修改参数</button>
    </span>
    <button id="go" class="go">推演</button>
  </div>

  <div class="tip" id="tip"></div>

  <main id="out"></main>

  <section id="method" class="method no-print" hidden aria-labelledby="method-h">
    <h2 id="method-h">方法与验证</h2>
    <p class="note">这个页面只做一件事：把「结论是怎么来的、验证到什么程度」交代清楚。</p>
    <h3>八套体系，全部本地计算</h3>
    <ul><li>八字（四柱 · 藏干 · 十神 · 神煞 · 大运流年 · 格局用神）</li><li>紫微斗数（安星 · 四化 · 大限 · 流年/流月/流日/流时）</li><li>六爻纳甲（装象 · 六亲 · 六神 · 世应 · 变卦 · 旬空）</li><li>梅花易数 · 大六壬 · 奇门遁甲 · 合盘 · 塔罗</li></ul>
    <h3>对拍：把典籍当期望值</h3>
    <ul><li>六爻：京房八宫卦序与世应，64 象全表；旬空六旬表</li><li>六壬：日干寄宫、中气换将；紫微：纳音定五行局、紫微天府相照</li><li>象例：《增删卜易》9 条 +《卜筮正宗》128 条（93 成对 + 35 静象），核本变卦 / 动爻数 / 卦宫 / 缺爻 / 旬空</li><li>奇门：20 个时辰 × 9 宫，核四柱 / 局数 / 值符 / 值使 / 星门神 / 天盘干</li><li>第三方独立实现：紫微 42 盘 × iztro、六爻 64 象 × liuyao、奇门 36 时辰 × kinqimen，逐项列在<a href="verification.html">公开对拍报告</a>里；大六壬、小六壬没有可用的第三方实现，不写「已对拍」</li></ul>
    <h3>工程验证</h3>
    <ul><li>测试：${TEST_FILES} 个测试文件 / ${TEST_ASSERTS} 条断言；七道闸（回归 · 断言基线 · 测试可失败自检 · HTML 注入面 · 工程约定 · 产物宿主形态 · 随机扫射）</li><li>可复现：seed / asOf 显式；同一输入同一输出</li><li>口径：晚子时、真太阳时、奇门三流派、闰月归月都可切换，并有字段级差异对照</li></ul>
    ${methodBlockHtml(UNRELEASED)}
    <h3>已知边界（不猜）</h3>
    <ul><li>六爻应期（具体哪天应验）不做；象例只录动爻个数，不录爻位</li><li>财富/健康只给结构判断与档位，不给金额区间、不作诊断</li><li>紫微飞星已做「单一支化逐宫追到成环」与「三方四正 16 条按落宫归堆」，但都未叠大限流年四化、不折吉凶；大六壬、小六壬没有可用的第三方实现，只由典籍条文与规则级单测覆盖</li></ul>
    <p class="note">内容用于玄学学习与自我探索，不构成医疗、投资、法律或人事决策依据。</p>
    <button id="method-close" class="go" style="margin-top:12px">收起</button>
  </section>
  <div class="no-print" style="text-align:center;margin:18px 0 30px"><button id="method-open" style="background:none;border:none;color:var(--dim);font:inherit;font-size:13px;text-decoration:underline;cursor:pointer">方法与验证</button></div>
</div>

<script>
const __mods = {};
${modules}
window.Engine = __mods.index;
window.__MP_VER = ${JSON.stringify(VERSION)};
</script>
<script>
${core}
</script>
<script>
${kit}
${tarotArt}
${compose}
${report}
${fullView}
document.head.appendChild(Object.assign(document.createElement('style'), { textContent: window.__PP.CSS }));
if (window.__MP_FULL) window.__MP_FULL.install();
</script>
<script>
${ui}
</script>
<script>
// 加载占位：上面四个脚本同步执行完，说明引擎已装配、界面已挂上，遮罩可以退了。
// 只做「别让人对着白屏」这一件事，不参与任何推演逻辑；出错也兜底退掉。
(function () {
  var b = document.getElementById("mp-boot");
  if (!b) return;
  var gone = false;
  var drop = function () { if (gone) return; gone = true; b.classList.add("out"); setTimeout(function () { b.remove(); }, 320); };
  try { drop(); } catch (e) { drop(); }
  setTimeout(drop, 6000);
})();
</script>
<!-- Service Worker：只有 https 部署（docs 站）才注册。本地 http 预览时同目录没有 sw.js，
     带上 localhost 分支等于每次开页面都发一个必然 404 的请求（错误被 catch 吞掉，只剩控制台噪音）。 -->
<script>if ("serviceWorker" in navigator && location.protocol === "https:") { addEventListener("load", function () { try { navigator.serviceWorker.register("./sw.js").catch(function () {}); } catch (e) {} }); }</script>
</body>
</html>
`;
  // 行尾归一：源文件在 Linux（CI）是 LF，在 Windows 本地被 core.autocrlf 转成 CRLF，
  // 读进来拼出的 html 就会差出上万个 \r，CI 的「仓库根的离线页与构建结果一致」必然红。
  // 产物一律 LF，两个平台的构建结果才逐字节相同。
  return html.replace(/\r\n/g, '\n');
}

export { page };

// 只有直接运行时才写文件；被测试 import 时只取 page()，不产生副作用
//
// 这里踩过两个坑，都是「剧本对了、守卫不成立」：
//   ① argv[1] 可能是相对路径（`node tools/build-html.mjs` 正是文档里写的那条命令），
//      pathToFileURL 不会替你补绝对路径；
//   ② 插件在宿主里是符号链接（.dsh/.../node_modules/dsh-metaphysics → 开发目录），
//      Node 按真实路径给 import.meta.url，而 argv[1] 是链接路径。
// 两种情况下 import.meta.url 都比不中 → 一个字节不写、退出码还是 0，
// 页面停在旧版本，看徽标还以为新。两边都取 realpath 再比。
{
  const selfUrl = pathToFileURL(path.resolve(fileURLToPath(import.meta.url))).href;
  let entry = '';
  try { entry = pathToFileURL(fs.realpathSync(path.resolve(process.argv[1]))).href; } catch (e) { /* 没有入口文件（被 import） */ }
  if (entry && entry === selfUrl) {
  const out = page();
  // 默认写进仓库根的 命理排盘.html：这个文件随 npm 包一起发出去（见 package.json 的 files），
  // 仓库根留一份完整离线页（无网环境 / e2e / PDF 排印用）。`--out <file>` 可另存。
  const outIdx = process.argv.indexOf('--out');
  const target = outIdx > 0 && process.argv[outIdx + 1]
    ? path.resolve(process.argv[outIdx + 1])
    : path.resolve(root, '命理排盘.html');
  fs.writeFileSync(target, out, 'utf8');
  console.log(`written: ${target}  (${(out.length / 1024).toFixed(1)} KB)`);
  // 桌面那份不再是 3.3 MB 的单文件页拷贝：改成几百字节的快捷方式，指向线上 PWA。
  // 线上首次打开后由 sw.js 缓存，断网可开；要无网环境直接双击的完整页，仓库根那份仍在。
  // 旧的桌面单文件拷贝已于 2026-12-06 删掉（当时那份还停在 0.90.3）。
  // 理由：它每发一版就过期一次，而没人记得重拷；线上 PWA 由 sw.js 缓存后断网同样能开，
  // 且不会过期。真要无网双击的完整页，仓库根那份每次 build 都重出。
  if (process.argv.includes('--desktop')) {
    const link = writeShortcut();
    console.log(`written: ${link}  (${fs.statSync(link).size} B)`);
  }
}
}



