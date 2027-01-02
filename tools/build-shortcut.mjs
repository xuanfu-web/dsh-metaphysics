// 为每个人生成一份「离线快捷方式」：几百字节的链接文件，指向线上 PWA 版。
//
// 为什么不再给每人拷一份 玄学命理排盘.html：那份单文件页 3.3 MB（引擎 + 全部长文内联），
// 通过聊天/邮件/共享盘发给每个人既慢又容易失败；线上版本来就是同一份页面，
// 由 sw.js「网络优先、断网回落缓存」缓存后即可离线打开。分发的是快捷方式，内容走线上。
// 完整离线页仍留在仓库根（无网环境、e2e、PDF 排印都靠它），这份工具只替代桌面副本的拷贝。
//
// 可取地址：优先 MP_WEB_URL（ fork / 自建站点 ），否则从 package.json 的 repository 推 GitHub Pages。
// 首次打开必须联网（Service Worker 要缓存壳），断网后再开走缓存——这一点写在 README 里。
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export function webUrl(pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'))) {
  const override = process.env.MP_WEB_URL;
  if (override) return /\/$/.test(override) ? override : `${override}/`;
  const repo = String((pkg.repository && (pkg.repository.url || pkg.repository)) || '');
  const m = /(?:github\.com[:/])([^/]+)\/([^/.]+?)(?:\.git)?$/.exec(repo);
  if (!m) throw new Error('无法从 package.json 的 repository 推导网页版地址，请设 MP_WEB_URL');
  return `https://${m[1]}.github.io/${m[2]}/`;
}

export function shortcutName(platform = process.platform) {
  if (platform === 'win32') return '烛微命盘.url';
  if (platform === 'darwin') return '烛微命盘.webloc';
  return '烛微命盘.desktop';
}

export function shortcutText(platform = process.platform, url = webUrl()) {
  if (platform === 'win32') return `[InternetShortcut]\nURL=${url}\nIconIndex=0\n`;
  if (platform === 'darwin') {
    return `<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">\n<plist version="1.0"><dict><key>URL</key><string>${url}</string></dict></plist>\n`;
  }
  return `[Desktop Entry]\nType=Link\nName=烛微命盘\nURL=${url}\nIcon=internet-web-browser\n`;
}

export function writeShortcut(dir = process.env.MP_SHORTCUT_DIR || path.join(os.homedir(), 'Desktop'), platform = process.platform) {
  const target = path.join(dir, shortcutName(platform));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(target, shortcutText(platform, webUrl()), 'utf8');
  return target;
}

// 与 build-html.mjs 同一条守卫：被测试 import 时不写文件，直接跑才写。
// argv[1] 与 import.meta.url 两边都取 realpath（源码在宿主里可能是符号链接）。
{
  const selfUrl = pathToFileURL(path.resolve(fileURLToPath(import.meta.url))).href;
  let entry = '';
  try { entry = pathToFileURL(fs.realpathSync(path.resolve(process.argv[1]))).href; } catch (e) { /* 被 import */ }
  if (entry && entry === selfUrl) {
    const target = writeShortcut();
    console.log(`written: ${target}  (${fs.statSync(target).size} B)`);
  }
}
