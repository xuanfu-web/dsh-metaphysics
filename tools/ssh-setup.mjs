// 把推送通道持久化到 SSH：生成一把长期用的 deploy key、注册到仓库、装 ssh config、
// 把 origin 改成 SSH。
//
// 为什么需要这个：这台机器的 `credential.helper = helper-selector`，HTTPS 需要凭据时
// git 会去调 bash-ipc 里的 sh.exe / bash.exe，而它们在这里起不来——
//   sh: *** fatal error - couldn't create signal pipe, Win32 error 5
// 于是 askpass 退出码 66、git 报 could not read Username。换 GCM 绝对路径也没用：
// 那是 askpass 脚本层的问题，不是 helper 选错。SSH 不经 sh（原生 ssh.exe 直接 exec），
// 所以把 origin 切到 SSH 是这里唯一稳的做法。
//
//   node tools/ssh-setup.mjs            # 安装（幂等）
//   node tools/ssh-setup.mjs --check    # 只体检，不改任何东西

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const args = process.argv.slice(2);
const checkOnly = args.includes('--check');
const root = path.resolve(import.meta.dirname, '..');

function log(msg) { console.log(msg); }
function die(msg) { console.error(msg); process.exit(1); }

// ── 仓库与配置 ────────────────────────────────────────────────
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const repoUrl = String((pkg.repository && (pkg.repository.url || pkg.repository)) || '');
const m = repoUrl.match(/github\.com[:/]([^/]+)\/([^/.]+)/);
if (!m) die(`package.json 里读不出 GitHub 仓库：${repoUrl || '(空)'}`);
const slug = { owner: m[1], repo: m[2] };

const cfgFile = process.env.PUSHTAG_CONFIG || path.join(os.homedir(), '.dsh', 'metaphysics-autopublish.json');
if (!fs.existsSync(cfgFile)) die(`缺少配置：${cfgFile}`);
const cfg = JSON.parse(fs.readFileSync(cfgFile, 'utf8'));
if (!cfg.githubToken) die('配置里没有 githubToken，注册不了 deploy key');

const sshDir = path.join(os.homedir(), '.ssh');
const keyPath = path.join(sshDir, 'metaphysics-push_ed25519');
const configPath = path.join(sshDir, 'config');
const MARK = '# >>> dsh-metaphysics-push >>>';

function findSsh() {
  const native = path.join(process.env.SystemRoot || 'C:\\Windows', 'System32', 'OpenSSH', 'ssh.exe');
  return fs.existsSync(native) ? native : 'ssh';
}
function findKeygen() {
  const native = path.join(process.env.SystemRoot || 'C:\\Windows', 'System32', 'OpenSSH', 'ssh-keygen.exe');
  return fs.existsSync(native) ? native : 'ssh-keygen';
}
function lockAcl(file) {
  if (process.platform !== 'win32') return;
  spawnSync('icacls', [file, '/inheritance:r', '/grant:r', `${process.env.USERNAME}:F`], { encoding: 'utf8' });
}

// ── GitHub API ───────────────────────────────────────────────
async function ghApi(method, apiPath, body) {
  const res = await fetch(`https://api.github.com${apiPath}`, {
    method,
    headers: {
      Authorization: `Bearer ${cfg.githubToken}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'dsh-metaphysics-ssh-setup',
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let json = null;
  try { json = JSON.parse(text); } catch (e) { /* 非 JSON 响应 */ }
  return { ok: res.ok, status: res.status, json, text };
}

// ── 体检 ─────────────────────────────────────────────────────
const remote = spawnSync('git', ['remote', 'get-url', 'origin'], { cwd: root, encoding: 'utf8' });
const remoteUrl = (remote.stdout || '').trim();
log(`仓库：${slug.owner}/${slug.repo}`);
log(`origin：${remoteUrl || '(未设置)'}`);
log(`私钥：${fs.existsSync(keyPath) ? '已存在' : '不存在'} ${keyPath}`);
const cfgText = fs.existsSync(configPath) ? fs.readFileSync(configPath, 'utf8') : '';
log(`ssh config 托管块：${cfgText.includes(MARK) ? '已装' : '未装'}`);
const sc = spawnSync('git', ['config', 'core.sshCommand'], { cwd: root, encoding: 'utf8' });
log(`core.sshCommand：${(sc.stdout || '').trim() || '(未设，会退回随包 ssh，必崩)'}`);

if (checkOnly) {
  const r = spawnSync('git', ['ls-remote', 'origin', '-h', 'refs/heads/main'],
    { cwd: root, encoding: 'utf8', env: { ...process.env, GIT_SSH: findSsh(), GIT_TERMINAL_PROMPT: '0' } });
  log(r.status === 0 ? `只读连通性：正常 ${(r.stdout || '').trim()}` : `只读连通性：失败\n${r.stderr || ''}`);
  process.exit(r.status === 0 ? 0 : 1);
}

// ── 1. 生成长期私钥 ─────────────────────────────────────────
fs.mkdirSync(sshDir, { recursive: true });
if (!fs.existsSync(keyPath)) {
  const gen = spawnSync(findKeygen(), ['-t', 'ed25519', '-N', '', '-C', 'dsh-metaphysics-push', '-f', keyPath], { encoding: 'utf8' });
  if (gen.status !== 0) die(`ssh-keygen 失败：\n${gen.stderr || ''}`);
  log('已生成长期私钥');
} else {
  log('复用已有长期私钥');
}
lockAcl(keyPath);
const pub = fs.readFileSync(`${keyPath}.pub`, 'utf8').trim();
const pubBody = pub.split(/\s+/).slice(0, 2).join(' ');

// ── 2. 注册成 deploy key（已注册就跳过）─────────────────────
const list = await ghApi('GET', `/repos/${slug.owner}/${slug.repo}/keys`);
if (!list.ok) die(`列 deploy key 失败（HTTP ${list.status}）：${String(list.text).slice(0, 300)}`);
const already = (list.json || []).find((k) => String(k.key || '').trim().startsWith(pubBody));
let keyId = already ? already.id : null;
if (already) {
  log(`deploy key 已注册（id ${already.id}），不重复添加`);
  if (!already.read_only) log('  权限：可写');
  else die('  已注册的这把是只读的，推不上去；请在 GitHub 上改成可写，或换一把新钥匙');
} else {
  const added = await ghApi('POST', `/repos/${slug.owner}/${slug.repo}/keys`, {
    title: 'dsh-metaphysics-push (persistent)', key: pub, read_only: false,
  });
  if (!added.ok || !added.json || !added.json.id) die(`注册 deploy key 被拒（HTTP ${added.status}）：${String(added.text).slice(0, 300)}`);
  keyId = added.json.id;
  log(`已注册 deploy key（id ${keyId}，可写）`);
}

// ── 3. 装 ssh config 托管块 ─────────────────────────────────
// Host github.com 映射到 ssh.github.com:443：直连 22 端口在这台机器上常被掐。
const block = [
  MARK,
  'Host github.com',
  '  HostName ssh.github.com',
  '  Port 443',
  '  User git',
  `  IdentityFile ${keyPath.replace(/\\/g, '/')}`,
  '  IdentitiesOnly yes',
  '  BatchMode yes',
  '  StrictHostKeyChecking accept-new',
  '# <<< dsh-metaphysics-push <<<',
  '',
].join('\n');
const cleaned = cfgText.includes(MARK)
  ? cfgText.slice(0, cfgText.indexOf(MARK)) + cfgText.slice(cfgText.indexOf('# <<< dsh-metaphysics-push <<<') + '# <<< dsh-metaphysics-push <<<'.length)
  : cfgText;
const head = cleaned.replace(/\n*$/, cleaned ? '\n' : '');
if (/^\s*Host\s+github\.com\b/m.test(cleaned)) {
  log('注意：现有 config 里已经有 Host github.com 段，OpenSSH 只认第一个匹配值，');
  log('      托管块排在后面可能不生效。体检会告诉你实际连通性。');
}
fs.writeFileSync(configPath, head + block, 'utf8');
log('ssh config 已写入托管块');

// ── 3.5 让 git 用原生 ssh ───────────────────────────────────
// git 随包带的 ssh.exe 和 sh.exe 在同一个 bash-ipc 目录，同样死在
// "couldn't create signal pipe, Win32 error 5" 上——只把 origin 改成 SSH 还不够，
// 必须用 core.sshCommand 把它指到 System32 里那份原生 OpenSSH。
const sshExe = findSsh();
const cur = spawnSync('git', ['config', 'core.sshCommand'], { cwd: root, encoding: 'utf8' });
const curVal = (cur.stdout || '').trim();
if (curVal !== sshExe) {
  const set = spawnSync('git', ['config', 'core.sshCommand', sshExe], { cwd: root, encoding: 'utf8' });
  if (set.status !== 0) die(`设 core.sshCommand 失败：${set.stderr || ''}`);
  log(`core.sshCommand 已设为 ${sshExe}`);
} else {
  log('core.sshCommand 已经是原生 ssh');
}

// ── 4. origin 改 SSH ────────────────────────────────────────
const want = `git@github.com:${slug.owner}/${slug.repo}.git`;
if (remoteUrl !== want) {
  const set = spawnSync('git', ['remote', 'set-url', 'origin', want], { cwd: root, encoding: 'utf8' });
  if (set.status !== 0) die(`改 origin 失败：${set.stderr || ''}`);
  log(`origin 已改为 ${want}`);
} else {
  log('origin 已经是 SSH');
}

// ── 5. 验连通 ───────────────────────────────────────────────
const env = { ...process.env, GIT_SSH: findSsh(), GIT_TERMINAL_PROMPT: '0' };
const dry = spawnSync('git', ['push', '--dry-run', 'origin', 'HEAD:refs/heads/main'], { cwd: root, encoding: 'utf8', env });
if (dry.status === 0) {
  log('推送连通性：正常（--dry-run 未真的改远端）');
} else {
  log('推送连通性：失败\n' + (dry.stderr || ''));
  process.exit(1);
}

// 记下钥匙位置，便于以后排查
cfg.sshKeyPath = keyPath;
cfg.deployKeyId = keyId;
fs.writeFileSync(cfgFile, JSON.stringify(cfg, null, 2) + '\n', 'utf8');
log('配置已记录私钥位置与 deploy key id');
