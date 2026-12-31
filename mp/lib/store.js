// 本地存储封装：全部只写本机，不联网、不上传。
const KEYS = {
  recent: 'mp.recent.sys',
  archives: 'mp.archives.v1',
  pending: 'mp.pending',
  draft: (sys) => 'mp.draft.' + sys,
};

function get(key, fallback) {
  try {
    const v = wx.getStorageSync(key);
    return v === '' || v === undefined || v === null ? fallback : v;
  } catch (e) { return fallback; }
}

function set(key, val) {
  try { wx.setStorageSync(key, val); return true; } catch (e) { return false; }
}

function recentSystems() {
  const a = get(KEYS.recent, []);
  return Array.isArray(a) ? a.filter((x) => typeof x === 'string').slice(0, 6) : [];
}

function pushRecent(sys) {
  const a = recentSystems().filter((x) => x !== sys);
  a.unshift(sys);
  set(KEYS.recent, a.slice(0, 6));
}

function archives() {
  const a = get(KEYS.archives, []);
  return Array.isArray(a) ? a.filter((x) => x && x.id && x.sys && x.args) : [];
}

function saveArchive(rec) {
  const list = archives().filter((x) => x.id !== rec.id);
  list.unshift(rec);
  // 控制总条数与体积：结果不存，只存参数与标题，回看时重算
  let total = 0;
  const kept = [];
  for (const x of list) {
    const len = JSON.stringify(x).length;
    if (kept.length >= 30 || total + len > 300000) break;
    kept.push(x);
    total += len;
  }
  set(KEYS.archives, kept);
  return kept;
}

function removeArchive(id) {
  const list = archives().filter((x) => x.id !== id);
  set(KEYS.archives, list);
  return list;
}

function clearArchives() { set(KEYS.archives, []); }

function getDraft(sys) { const d = get(KEYS.draft(sys), null); return d && typeof d === 'object' ? d : null; }
function setDraft(sys, st) { set(KEYS.draft(sys), st); }
function clearDraft(sys) { try { wx.removeStorageSync(KEYS.draft(sys)); } catch (e) { /* 忽略 */ } }

function setPending(obj) { set(KEYS.pending, obj); }
function takePending(sys) {
  const p = get(KEYS.pending, null);
  if (p && typeof p === 'object' && p.sys === sys && p.args) return p;
  return null;
}
function findArchive(id) { return archives().find((x) => x.id === id) || null; }

module.exports = {
  KEYS, get, set, recentSystems, pushRecent, archives, saveArchive, removeArchive, clearArchives,
  getDraft, setDraft, clearDraft, setPending, takePending, findArchive,
};
