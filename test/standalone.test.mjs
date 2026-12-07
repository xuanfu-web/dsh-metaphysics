// 独立页（命理排盘.html）与宿主面板的能力对齐：八个 tab、合盘双方字段、奇门换局规则。
//
// 通过 tools/build-html.mjs 导出的 page() 直接取页面源码，避免依赖磁盘上那份可能过期的产物。
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { page } from '../tools/build-html.mjs';
import { webUrl, shortcutText, shortcutName, writeShortcut } from '../tools/build-shortcut.mjs';
import { ok } from './_harness.mjs';

const html = page();
const ui = fs.readFileSync(new URL('../src/web-ui.js', import.meta.url), 'utf8');
const root = fileURLToPath(new URL('..', import.meta.url));

// ── ① 八个 tab ─────────────────────────────────────────────
const tabs = [...html.matchAll(/<button class="tab" data-tab="([a-z]+)"/g)].map((m) => m[1]);
ok('二十二个 tab 齐全（八体系 + 十一速查含福签、灵签 + 体质 + 运气 + 太乙；0.77.0 称骨撤独立入口，0.90.2 撤生命数字）', tabs.join(',') === 'ziwei,bazi,liuyao,meihua,daliuren,qimen,hepan,tarot,qian,guanyin,almanac,convert,zeri,xiaoliuren,star,trend,fengshui,name,mbti,constitution,wuyunliuqi,taiyi', tabs.join(','));
ok('标题栏写明八体系', /奇门 · 合盘/.test(html));
ok('速查块存在', html.includes('id="for-quick"'));
for (const id of ['ztask', 'zdays', 'zsheng', 'num1', 'toage', 'sitting', 'facing', 'surname', 'givenname']) {
  ok('速查字段 ' + id, new RegExp('id="' + id + '"').test(html));
}
ok('页面渲染有速查回退', ui.includes('quickHTML'));

// ── ② 合盘字段 ─────────────────────────────────────────────
ok('合盘块存在', html.includes('id="for-hepan"'));
for (const id of ['pdate', 'ptime', 'pgender', 'paddr']) {
  ok(`合盘字段 ${id}`, new RegExp(`id="${id}"`).test(html));
}
ok('合盘方式可切换八字/紫微', /id="hpchart"/.test(html) && /data-chart="bazi"/.test(html) && /data-chart="ziwei"/.test(html));

// ── ③ 奇门：换局规则语义化 ─────────────────────────────────
ok('奇门块存在', html.includes('id="for-qimen"'));
ok('规则用 fieldset + legend', /<fieldset class="qmrule">[\s\S]{0,120}<legend>换局规则<\/legend>/.test(html));
ok('规则组是 radiogroup', /role="radiogroup" aria-label="奇门换局规则"/.test(html));
const radios = [...html.matchAll(/name="qimen_rule" value="([a-z]+)"/g)].map((m) => m[1]);
ok('三个规则值齐全且同 name', radios.join(',') === 'chaibu,chaoshen,zhirun', radios.join(','));
ok('默认选中拆补', /value="chaibu" checked/.test(html));
ok('附 details 说明', /<details class="qmhelp">[\s\S]{0,60}<summary>三种规则有什么区别？<\/summary>/.test(html));
ok('奇门有询问方向（定用神）', /id="qdir"/.test(html) && /询问方向（定用神）/.test(html));

// ── ④ 接线（web-ui.js）────────────────────────────────────
ok('合盘按出生时间处理', /hepan: 'birth'/.test(ui));
ok('奇门按起局时刻处理', /qimen: 'cast'/.test(ui));
ok('合盘主方也带性别/地址', /tab === 'bazi' \|\| tab === 'ziwei' \|\| tab === 'hepan'/.test(ui));
ok('合盘透传 partner', /args\.partner = \{/.test(ui) && /chart === 'ziwei'/.test(ui));
ok('奇门透传 juMethod', /args\.juMethod = picked/.test(ui));
ok('奇门渲染盘面 + 事实', /qimenHTML\(r\) \+ window\.__PP\.qimenFactsHTML\(r\)/.test(ui));
ok('合盘渲染两套模板', /ziweiHepanHTML\(r\)/.test(ui) && /hepanHTML\(r\)/.test(ui));

// ── ⑤ 产物自全：不引外部脚本、core 已内联 ──────────────────
ok('没有外部脚本引用', !/<script[^>]+src=/.test(html));
ok('core 已内联', (html.match(/__MPCore/g) || []).length >= 3);
// 单文件页被单独拷走时旁边没有 icon.svg，favicon 会 404（Chrome 控制台一条红）。
// 图标必须内联成 data URI，且不能残留指向 ./icon.svg 的链接。
ok('favicon 内联为 data URI', /<link rel="icon" href="data:image\/svg\+xml;base64,[A-Za-z0-9+/=]+"/.test(html));
ok('apple-touch-icon 同样内联', /<link rel="apple-touch-icon" href="data:image\/svg\+xml;base64,[A-Za-z0-9+/=]+"/.test(html));
ok('不再引用本地 icon.svg', !/<link[^>]+href="\.\/icon\.svg"/.test(html));
ok('内联图标可解回原 SVG', (() => {
  const m = /<link rel="icon" href="data:image\/svg\+xml;base64,([A-Za-z0-9+/=]+)"/.exec(html);
  if (!m) return false;
  const svg = Buffer.from(m[1], 'base64').toString('utf8');
  return svg.startsWith('<svg') && svg.includes('viewBox="0 0 64 64"');
})());

// ── ⑥ 接线完整性：脚本里 el('…') 引用的 id 必须真的存在 ─────
{
  const ids = [...new Set([...ui.matchAll(/el\('([^']+)'\)/g)].map((m) => m[1]))];
  const have = new Set([...html.matchAll(/id="([^"]+)"/g)].map((m) => m[1]));
  const missing = ids.filter((id) => !have.has(id));
  ok('引用的 DOM id 全部存在', missing.length === 0, missing.join(',') || `共 ${ids.length} 个`);
}

// ── ⑦ 随包分发：这一份页面真的会被 npm 发出去，且不是过期产物 ──
{
  const pkg = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  const NAME = '命理排盘.html';
  ok('离线页留在仓库但不进 npm 包（单文件页 2.5 MiB 与 client.js 重复，DSH 运行时用不到；STORE runtime-source 预算 8 MiB）',
    Array.isArray(pkg.files) && !pkg.files.includes(NAME), (pkg.files || []).join(','));
  // exports 里声明了、files 里却没有，扫描器会判 runtime artifact is missing，整份预检就是
  // SUBMISSION_SCAN_INCOMPLETE。离线页不在包里，这一条也必须一起撤掉。
  ok('exports 不再声明离线页（不在包内还声明，会被判 missing artifact）',
    !(pkg.exports && Object.prototype.hasOwnProperty.call(pkg.exports, './' + NAME)), JSON.stringify(pkg.exports));
  // 仓库根那份必须与 page() 逐字相同：改了源码忘了重建，订阅者拿到的就是旧页面
  const disk = fs.readFileSync(new URL('../' + NAME, import.meta.url), 'utf8');
  ok('仓库根的离线页与构建结果一致', disk === html, `磁盘 ${disk.length} 字节 / 构建 ${html.length} 字节`);
  const src = fs.readFileSync(new URL('../tools/build-html.mjs', import.meta.url), 'utf8');
  ok('构建默认写进包根（不是仓库外）', /path\.resolve\(root, '命理排盘\.html'\)/.test(src) && !/path\.resolve\(root, '\.\.', '命理排盘\.html'\)/.test(src));

  // 入口守卫：argv[1] 可能是相对路径，插件在宿主里又是符号链接（Node 按真实路径给
  // import.meta.url）。两边不归一到 realpath，守卫就永远不成立——不写文件、退出码 0，
  // 页面停在旧版本。这里先钉写法，再真按文档那条命令跑一次。
  ok('入口守卫两边都取 realpath', /fs\.realpathSync\(path\.resolve\(process\.argv\[1\]\)\)/.test(src) &&
    /fileURLToPath\(import\.meta\.url\)/.test(src));
  const tmp = path.join(os.tmpdir(), `mp-build-html-${process.pid}-${Date.now()}.html`);
  const r = spawnSync(process.execPath, ['tools/build-html.mjs', '--out', tmp], { cwd: root, encoding: 'utf8' });
  ok('照文档用相对路径执行，真的写出文件', r.status === 0 && fs.existsSync(tmp), (r.stderr || r.stdout || '').slice(0, 200));
  ok('相对路径写出的内容与 page() 逐字一致', fs.existsSync(tmp) && fs.readFileSync(tmp, 'utf8') === html);
  try { fs.unlinkSync(tmp); } catch (e) { /* 临时文件删不掉不影响结论 */ }
}

// ── ⑧ 在线网页版 + 每人一份离线快捷方式 ──
// 在线版已由 docs/ 发布；桌面产物改成几百字节的链接文件，不再每人拷一份 3.3 MB 页面。
{
  const url = webUrl();
  ok('快捷方式地址从 package.json 的 repository 推导', url === 'https://xuanfu-web.github.io/dsh-metaphysics/', url);
  const text = shortcutText('win32', url);
  ok('Windows 快捷方式是标准 InternetShortcut', text.startsWith('[InternetShortcut]\n') && text.includes(`URL=${url}\n`), text.slice(0, 80));
  ok('快捷方式不到 512B 且不含引擎代码', Buffer.byteLength(text) < 512 && !text.includes('__MP_VER'), String(Buffer.byteLength(text)));
  ok('mac / Linux 也各有链接格式', shortcutText('darwin', url).includes('<plist') && shortcutText('linux', url).startsWith('[Desktop Entry]'));
  ok('快捷方式按平台取名', shortcutName('win32').endsWith('.url') && shortcutName('darwin').endsWith('.webloc'));
  const tmpDir = path.join(os.tmpdir(), `mp-shortcut-${process.pid}`);
  const saved = process.env.MP_SHORTCUT_DIR;
  try {
    process.env.MP_SHORTCUT_DIR = tmpDir;
    const a = writeShortcut();
    const b = writeShortcut();
    // 这台机器真正会写出的内容要按 process.platform 取。上面那条 text 是写死的 win32
    // InternetShortcut，拿它比 Linux 上写出的 .desktop 必然不等——本地 Windows 全绿、
    // ubuntu CI 一直红，就是这么来的。
    const want = shortcutText(process.platform, url);
    ok('可重复生成且内容不变', a === b && fs.readFileSync(a, 'utf8') === want, a);
  } finally {
    if (saved === undefined) delete process.env.MP_SHORTCUT_DIR; else process.env.MP_SHORTCUT_DIR = saved;
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
  const bsrc = fs.readFileSync(new URL('../tools/build-html.mjs', import.meta.url), 'utf8');
  ok('桌面构建改成生成快捷方式，不再写整份桌面 HTML', /writeShortcut\(\)/.test(bsrc)
    && !/path\.join\(os\.homedir\(\), 'Desktop', '命理排盘\.html'\)/.test(bsrc));
  const rsrc = fs.readFileSync(new URL('../README.md', import.meta.url), 'utf8');
  ok('README 说明首次联网后断网可用', rsrc.includes('build:shortcut') && rsrc.includes('sw.js') && rsrc.includes('断网'));
}
