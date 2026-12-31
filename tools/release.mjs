#!/usr/bin/env node
// 一条命令走完发版：测试 → 构建 → 校验产物 → 发 npm。
//
//   NPM_TOKEN=npm_xxx npm run release              # 正式发布（不设就用 ~/.dsh/metaphysics-autopublish.json 的 npmToken）
//   NPM_TOKEN=npm_xxx npm run release -- --dry-run # 只跑到校验，不发布
//   npm run release -- --verify-only               # 只核对 registry 上当前版本的附件
//   npm run release -- --skip-tests                # 紧急情况下跳过测试（不建议）
//
// 说明：
//  - token 按「环境变量 NPM_TOKEN → 本机凭据文件的 npmToken」取，脚本写进临时 .npmrc（0600），退出时删掉；
//    临时 .npmrc 里同时钉住 registry=https://registry.npmjs.org/，避免全局镜像默认值让 npm 找错 auth 域；
//  - 发布前会确认 git 工作区干净、client.js 已随源码重建、registry 上没有同版本；
//  - 发布后必须核对「tarball 能下载、shasum 与 registry 记录一致、文件数对得上」，
//    因为 npm 会先让版本条目可见、附件晚几分钟落盘（0.34.0 就撞上过这种半失败状态）；
//  - 本机没装 npm CLI 时，可用 NPM_CLI=/path/to/npm-cli.js 指向它。
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync, readFileSync, existsSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { verifyPublish } from './verify-publish.mjs';
import { rollbackPlan, formatPlan } from './release-rollback.mjs';

const root = path.resolve(import.meta.dirname, '..');
const pkg = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8'));
const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const skipTests = args.includes('--skip-tests');
const verifyOnly = args.includes('--verify-only');

// 每步带相对时间：某一步开始挂住时，日志里停在哪一行、已经跑了多久，一眼能看出来。
// 0.87.3 那次就是「跑全部回归」之后再没输出，光看日志分不清是卡在 npm whoami 还是 fetch。
const startedAt = Date.now();
const step = (msg) => console.log(`\n▸ [${((Date.now() - startedAt) / 1000).toFixed(1)}s] ${msg}`);
const fail = (msg) => { console.error(`\n✗ ${msg}\n`); process.exit(1); };

// registry 上发版前的 latest：发布失败时用它把 latest 指回去
let previousLatest = '';

function printRollback(reason) {
  const plan = rollbackPlan({
    name: pkg.name,
    version: pkg.version,
    previous: previousLatest,
    reason,
    tagged: false,
  });
  console.error(`\n回滚步骤（reasons: ${plan.reason}；以下只打印，不自动执行）：\n`);
  console.error(formatPlan(plan));
  console.error('\n也可单独跑：node tools/release-rollback.mjs --version ' + pkg.version
    + (previousLatest ? ' --previous ' + previousLatest : '') + ' --reason ' + reason);
}

// 发布后核对：附件能下载、字节与 registry 记的 shasum 一致、关键文件在包里。
// 单独抽出来是因为 --verify-only 也要用同一套判据。
async function verifyReleased() {
  // --verify-only 没走过发布前那一步：这里补取 latest，且只在它不是本版本时才当回滚目标
  if (!previousLatest) {
    try {
      const meta = await fetchPackument(pkg.name);
      const latest = meta && meta['dist-tags'] ? meta['dist-tags'].latest : '';
      if (latest && latest !== pkg.version) previousLatest = latest;
    } catch (e) { /* 取不到就让回滚步骤自己给取法 */ }
  }
  step(`核对 registry 上的 ${pkg.name}@${pkg.version}`);
  const check = await verifyPublish({
    name: pkg.name,
    version: pkg.version,
    // 这几个必须在 tarball 里。0.87.2 起 `命理排盘.html` 与 `docs/assets/*` 已移出 npm 包
  //（它们只服务文档站与离线下载，不进 DSH 运行时；也正因为高达 2.6 MB 才把 STORE 的
  //  runtime-source 预算顶爆）。这里若还列着它们，核对会一直等到 15 分钟超时。
  expectFiles: ['package.json', 'index.js', 'client.js', 'client.chart.js', 'client.mbti.js', 'cordis.patch.yml', 'engine/ziwei.js', 'docs/store-evidence.md'],
  timeoutMs: 20 * 60 * 1000,
    onWait: ({ waitedMs, lastReason }) => console.log(`  … 已等 ${Math.round(waitedMs / 1000)}s：${lastReason}  · npm 现在 publish 返回 202，新版本要过自动审核才在 registry 可见，几分钟到十几分钟都算正常`),
  });
  if (!check.ok) {
    console.error(`\n✗ 发布核对没通过：${check.reason}`);
    console.error('  版本条目已在 registry 上，但附件不可用——装包的人会失败。');
    console.error('  若只是附件还没落盘，可等 10 分钟再跑：node tools/release.mjs --verify-only');
    printRollback('verify-failed');
    process.exit(1);
  }
  console.log(`  tarball: ${check.tarball}`);
  console.log(`  shasum: ${check.shasum}`);
  console.log(`  文件数: ${check.fileCount}`);
  console.log(`  latest: ${check.latest}`);
  if (check.latest !== pkg.version) {
    console.warn(`  ⚠ latest 目前指向 ${check.latest}，若需要可执行：npm dist-tag add ${pkg.name}@${pkg.version} latest`);
  }
  console.log(`\n✅ 已发布并核对通过 ${pkg.name}@${pkg.version}`);
  console.log('   提示：别忘了打 tag 并推送 —— node tools/push-tag.mjs（HTTPS 不通会自动走 SSH deploy key）');
  return check;
}

// npm 可执行的解析放在 npm() 里（见下方 npmPlanOf）：这台机器的 PATH 里没有 npm，
// node 来自独立发行版，得能自己找到同装的 npm CLI。

// ── 子进程环境：把代理传下去 ──────────────────────────────
// 这台机器直连 registry.npmjs.org / github.com 会挂在 TCP 建立阶段，而 `npm whoami`
// 这类命令**没有默认超时**。0.87.3 发版时 release.mjs 就停在「跑全部回归」后面一动不动：
// 测试 18.8s 跑完，接下来 npm whoami 一直在等网络。spawnSync 同步阻塞，整个脚本就死在那儿。
// 代理从环境变量取；没设就查 Windows 系统代理（当前用户的那份）。
// ProxyEnable 必须一起看：0.90.6 发版时 Clash 已经关了（ProxyEnable=0），但 ProxyServer
// 里还留着 127.0.0.1:7890，只读 ProxyServer 就会把死端口塞给 npm，
// publish 报 ECONNREFUSED 127.0.0.1:7890——端口没开，重试到天亮也不会好。
function systemProxy() {
  if (process.platform !== 'win32') return '';
  const key = 'HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Internet Settings';
  try {
    const en = spawnSync('reg', ['query', key, '/v', 'ProxyEnable'], { encoding: 'utf8', windowsHide: true, timeout: 5000 });
    const em = /ProxyEnable\s+REG_DWORD\s+0x([0-9a-fA-F]+)/.exec(en.stdout || '');
    // 查得到且为 0 = 系统代理是关的，直接不传代理；查不到（旧系统/权限）仍按下面的老路子走。
    if (em && parseInt(em[1], 16) === 0) return '';
    const out = spawnSync('reg', ['query', key, '/v', 'ProxyServer'], { encoding: 'utf8', windowsHide: true, timeout: 5000 });
    const m = /ProxyServer\s+REG_SZ\s+(\S+)/.exec(out.stdout || '');
    if (!m) return '';
    const raw = m[1].split(';').pop().split('=').pop().trim();
    return /^[\w.-]+:\d+$/.test(raw) ? `http://${raw}` : '';
  } catch { return ''; }
}

const PROXY = process.env.HTTPS_PROXY || process.env.https_proxy
  || process.env.HTTP_PROXY || process.env.http_proxy || systemProxy();

function childEnv() {
  const env = { ...process.env };
  if (PROXY) {
    for (const k of ['HTTPS_PROXY', 'https_proxy', 'HTTP_PROXY', 'http_proxy']) env[k] = env[k] || PROXY;
    // 回环地址不走代理：dsh 自己的本地服务和测试里的监听端口都得直连。
    if (!env.NO_PROXY && !env.no_proxy) env.NO_PROXY = 'localhost,127.0.0.1,::1';
    if (!env.no_proxy && !env.NO_PROXY) env.no_proxy = env.NO_PROXY;
    env.NO_PROXY = env.NO_PROXY || env.no_proxy;
    env.no_proxy = env.no_proxy || env.NO_PROXY;
  }
  return env;
}

const DEFAULT_STEP_TIMEOUT_MS = 15 * 60 * 1000;

function run(cmd, cmdArgs, label, opts = {}) {
  const timeoutMs = opts.timeoutMs ?? DEFAULT_STEP_TIMEOUT_MS;
  const r = spawnSync(cmd, cmdArgs, {
    cwd: root,
    stdio: opts.capture ? 'pipe' : 'inherit',
    encoding: 'utf8',
    env: opts.env ? { ...childEnv(), ...opts.env } : childEnv(),
    // test-all 一次输出 2.2 MB，capture 场景必须给足；继承 stdio 时不走缓冲，给了也无害。
    maxBuffer: 64 * 1024 * 1024,
    timeout: timeoutMs,
  });
  if (r.error) {
    if (opts.onFail) opts.onFail();
    if (r.error.code === 'ETIMEDOUT' || r.signal) {
      fail(`${label} 超时（${Math.round(timeoutMs / 1000)}s 内没有结束）：命令可能卡在网络上，检查代理（当前 ${PROXY || '未设置'}）`);
    }
    fail(`${label} 无法执行：${r.error.message}`);
  }
  if (r.status !== 0) {
    if (opts.onFail) opts.onFail();
    fail(`${label} 失败（退出码 ${r.status}）`);
  }
  return r.stdout ?? '';
}

// 所有 registry 查询都走这里：Node 的 fetch 不读 HTTPS_PROXY，也没有默认超时，
// 直连被卡住时会静默挂很久。20s 拿不到就当「查不到」，让后面的步骤自己判断。
const FETCH_TIMEOUT_MS = 20000;

async function fetchPackument(name) {
  const res = await fetch(`https://registry.npmjs.org/${name}`, {
    headers: { accept: 'application/json' },
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });
  if (!res.ok) return null;
  return res.json();
}

// npm 可执行：NPM_CLI → PATH 里的 npm → 与当前 node 同装的 npm CLI → PATH 里的 pnpm → DSH 自带 pnpm。
// 第三、四、五档是必需的：本机 PATH 里没有 npm，node 来自 DSH 的独立发行版，
// 0.87.3 那次 release.mjs 就是在「校验 npm 身份」一步报 spawnSync npm ENOENT 的。
// 这台机器没有 npm CLI（PATH 里没有，node 发行版也没带），但 DSH 自带 pnpm，
// pnpm 兼容本脚本用到的 whoami/publish 子命令（release 注释也声明「发布只能走 pnpm」）。
let npmPlan = null;

function pnpmCliGuess() {
  // DSH 布局：<dependencies>/node/bin/node.exe 与 <dependencies>/pnpm/bin/pnpm.mjs 同级。
  // 由 execPath 反推：dirname(dirname(dirname(execPath))) = <dependencies>，拼 pnpm/bin/pnpm.mjs。
  return path.join(path.dirname(path.dirname(path.dirname(process.execPath))), 'pnpm', 'bin', 'pnpm.mjs');
}

function npmPlanOf() {
  if (npmPlan) return npmPlan;
  const cli = process.env.NPM_CLI || '';
  if (cli) return (npmPlan = { cmd: process.execPath, args: (rest) => [cli, ...rest] });
  const probe = spawnSync('npm', ['--version'], { encoding: 'utf8', windowsHide: true, timeout: 10000, env: childEnv() });
  if (!probe.error && probe.status === 0) return (npmPlan = { cmd: 'npm', args: (rest) => rest });
  const guess = path.join(path.dirname(process.execPath), 'node_modules', 'npm', 'bin', 'npm-cli.js');
  if (existsSync(guess)) return (npmPlan = { cmd: process.execPath, args: (rest) => [guess, ...rest] });
  // 第四档：PATH 里的 pnpm（`pnpm publish`/`pnpm whoami` 与 npm 兼容）。
  const pnpm = spawnSync('pnpm', ['--version'], { encoding: 'utf8', windowsHide: true, timeout: 10000, env: childEnv() });
  if (!pnpm.error && pnpm.status === 0) return (npmPlan = { cmd: 'pnpm', args: (rest) => rest });
  // 第五档：DSH 自带 pnpm（node 直跑 .mjs）。
  const pnpmCli = pnpmCliGuess();
  if (existsSync(pnpmCli)) return (npmPlan = { cmd: process.execPath, args: (rest) => [pnpmCli, ...rest] });
  fail('找不到 npm/pnpm：设 NPM_CLI=/path/to/npm-cli.js，或把 npm/pnpm 加进 PATH');
}

function npm(rest, label, opts) {
  const plan = npmPlanOf();
  // pnpm 不认 --userconfig 参数，只认 npm_config_userconfig 环境变量。
  // 这台机器没有 npm CLI（PATH 里没有，node 发行版也没带），发布只能走 pnpm，
  // 所以把同一个文件同时以参数和环境变量两种方式交给它，两边都覆盖。
  // 只用环境变量传 userconfig，不用 --userconfig 参数：pnpm 直接报
  // "Unknown option: 'userconfig'"，而 npm 同样认 npm_config_userconfig。两边都能走。
  const i = rest.indexOf('--userconfig');
  if (i < 0) return run(plan.cmd, plan.args(rest), label, opts);
  const rc = rest[i + 1];
  const rest2 = rest.filter((_, k) => k !== i && k !== i + 1);
  return run(plan.cmd, plan.args(rest2), label, { ...opts, env: { npm_config_userconfig: rc, NPM_CONFIG_USERCONFIG: rc } });
}

// ── 0. 版本与工作区 ──────────────────────────────────────────
step(`发版 ${pkg.name}@${pkg.version}`);
if (verifyOnly) {
  await verifyReleased();
  process.exit(0);
}
const dirty = run('git', ['status', '--porcelain'], '读取 git 状态', { capture: true }).trim();
if (dirty) {
  console.error(dirty);
  fail('git 工作区不干净：先提交或 stash，发布内容必须能从某个 commit 复现');
}
if (!/^\d+\.\d+\.\d+/.test(pkg.version)) fail(`package.json 版本号不合法：${pkg.version}`);

// ── 1. 构建 + 产物校验 ─────────────────────────────────────
// 先构建、再跑测试。理由是测试本身依赖产物是最新的：
//   · verification.test 断言「报告文件与生成器逐字节一致」，而报告里写着
//     package.json 的版本号（tools/verification.mjs），改版本号后报告必然陈旧；
//   · standalone.test 读单文件 HTML，正文里有断言基线的数字。
// 旧顺序（先测试）让这两条在每一次改版本的发布上都先红一次，且报错是两个
// 相同长度的数字对比，看不出根因——0.67.0 就卡在这里。
// 构建放在测试之前，测试读到的就是这一版真实的产物。
step('重建 client.js、引擎分块与单文件 HTML');
run(process.execPath, [path.join(root, 'tools', 'build-client.mjs')], '构建 client.js 与分块');
run(process.execPath, [path.join(root, 'tools', 'build-html.mjs')], '构建 HTML');
run(process.execPath, [path.join(root, 'tools', 'verification.mjs')], '构建公开对拍报告');
step('校验构建产物与源码一致（产物须已提交）');
run('git', ['add', '-N', 'client.js', 'client.*.js'], '登记分块（新文件也能被 diff 看到）');
run('git', ['diff', '--exit-code', '--', 'client.js', 'client.*.js'], '校验 client.js 与分块（未提交的产物差异）');
run('git', ['add', '-N', 'docs/verification.html', 'docs/assets/verification-badge.svg'], '登记对拍报告');
run('git', ['diff', '--exit-code', '--', 'docs/verification.html', 'docs/assets/verification-badge.svg'], '校验对拍报告（未提交的产物差异）');

// ── 2. 测试 ────────────────────────────────────────────────
if (skipTests) {
  step('跳过测试（--skip-tests）');
} else {
  step('跑全部回归');
  run(process.execPath, [path.join(root, 'tools', 'test-all.mjs')], '测试');
}

// ── 3. 发布前检查 ──────────────────────────────────────────
// token 来源两处，环境变量优先：NPM_TOKEN → ~/.dsh/metaphysics-autopublish.json 的 npmToken。
// 后者是本机已有的凭据文件（与 push-tag / gh-release 共用同一份），日常发版不必每次 export。
function tokenFromConfig() {
  const file = process.env.NPM_TOKEN_CONFIG || path.join(os.homedir(), '.dsh', 'metaphysics-autopublish.json');
  try {
    if (!existsSync(file)) return '';
    const cfg = JSON.parse(readFileSync(file, 'utf8'));
    return typeof cfg.npmToken === 'string' ? cfg.npmToken.trim() : '';
  } catch (e) { return ''; }
}

const token = process.env.NPM_TOKEN || tokenFromConfig();
if (!dryRun && !token) {
  fail('缺少 npm token：在 npm 生成 Granular Token（勾 Bypass 2FA、Read and write）后，\n  写进 ~/.dsh/metaphysics-autopublish.json 的 npmToken，或 NPM_TOKEN=npm_xxx npm run release');
}

const tmpDir = mkdtempSync(path.join(os.tmpdir(), 'dsh-rel-'));
const npmrc = path.join(tmpDir, '.npmrc');
const cleanup = () => rmSync(tmpDir, { recursive: true, force: true });
process.on('exit', cleanup);

if (token) {
  /* registry 必须显式写进临时 npmrc：这台机器的全局 registry 被设成了 npmmirror，
     只写 `//registry.npmjs.org/:_authToken=` 时 npm 会拿 npmjs 的 token 去查镜像域，
     报 ENEEDAUTH（0.84.0 发版时踩到过）。 */
  writeFileSync(npmrc, `registry=https://registry.npmjs.org/\n//registry.npmjs.org/:_authToken=${token}\n`, { mode: 0o600 });
  const who = npm(['whoami', '--userconfig', npmrc], '校验 npm 身份', { capture: true }).trim();
  step(`npm 身份：${who}`);
}

step(`检查 registry 是否已存在 ${pkg.version}`);
try {
  const meta = await fetchPackument(pkg.name);
  if (meta) {
    previousLatest = (meta['dist-tags'] && meta['dist-tags'].latest) || '';
    if (meta.versions && meta.versions[pkg.version]) {
      fail(`registry 上已有 ${pkg.name}@${pkg.version}：请先在 package.json 里升版本（npm version patch）`);
    }
  }
} catch (e) {
  step(`registry 查询失败（${e.message}），继续，发布时会再校验`);
}

if (dryRun) {
  step('dry-run：跳过 npm publish');
  step('检查通过 ✅（正式发布去掉 --dry-run）');
  process.exit(0);
}

// ── 4. 发布 ────────────────────────────────────────────────
step(`发布 ${pkg.name}@${pkg.version} 到 npm`);
npm(['publish', '--access', 'public', '--ignore-scripts', '--userconfig', npmrc], 'npm publish', {
  onFail: () => printRollback('publish-failed'),
});

// ── 5. 发布后核对 ──────────────────────────────────────────
// npm 的发布是异步的：版本条目先可见，tarball 附件可能晚几分钟才落盘。
// 所以核对以「附件能下载且字节对得上」为准，而不是 `npm view` 或 publish 的输出。
await verifyReleased();

// ── 6. tag 与 GitHub Release ───────────────────────────────
// 这两步原先是手工的：npm 发完只打印一句「别忘了打 tag」，于是 tag 靠记性、
// Release 靠手点——Releases 页面从 v0.63.0 起就断在那里（tag 全在，Release 一个没有）。
// 能让脚本做的事别留给记性，串进来。
if (process.env.RELEASE_SKIP_GITHUB === '1') {
  step('按 RELEASE_SKIP_GITHUB=1 跳过 tag 与 GitHub Release');
} else {
  step('打 tag 并推送（HTTPS 不通自动走 SSH deploy key）');
  run(process.execPath, [path.join(root, 'tools', 'push-tag.mjs')], 'push-tag');
  step('建 GitHub Release（正文取 CHANGELOG 对应小节）');
  run(process.execPath, [path.join(root, 'tools', 'gh-release.mjs')], 'gh-release');
}
