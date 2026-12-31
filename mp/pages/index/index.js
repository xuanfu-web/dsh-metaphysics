const { SYSTEMS, GROUPS, BY_KEY, CHUNK_OF_TAB } = require('../../lib/systems.js');
const store = require('../../lib/store.js');
const themeLib = require('../../lib/theme.js');

function tileOf(k) {
  const s = BY_KEY[k] || {};
  return { k, label: s.label || k, tip: s.tip || '' };
}

Page({
  data: {
    groups: [],
    all: [],
    recent: [],
    archives: [],
    today: '',
    themeClass: '',
    themeLabel: '深色',
  },
  onLoad() {
    const t = themeLib.sync();
    this.setData({ themeClass: t.themeClass, themeLabel: t.dark ? '浅色' : '深色' });
    const groups = GROUPS.map((g) => ({
      title: g.title, hint: g.hint, icon: g.icon, color: g.color,
      items: g.items.map(tileOf),
    }));
    const all = SYSTEMS.map((s) => ({ k: s.k, label: s.label, tip: s.tip, chunk: s.chunk }));
    this.setData({ groups, all });
  },
  onShow() {
    this.refresh();
    this.refreshTheme();
  },
  refreshTheme() {
    const t = themeLib.sync();
    this.setData({ themeClass: t.themeClass, themeLabel: t.dark ? '浅色' : '深色' });
  },
  toggleTheme() {
    themeLib.toggleTheme();
    this.refreshTheme();
  },
  refresh() {
    const recent = store.recentSystems().map((k) => tileOf(k)).filter((x) => BY_KEY[x.k]);
    const archives = store.archives().map((a) => ({
      id: a.id, sys: a.sys, label: (BY_KEY[a.sys] || {}).label || a.sys,
      title: a.title || (BY_KEY[a.sys] || {}).label || a.sys,
      headline: a.headline || '',
      at: a.atText || '',
    }));
    this.setData({ recent, archives });
  },
  openSys(e) {
    const k = e.currentTarget.dataset.sys;
    if (!k) return;
    const chunk = CHUNK_OF_TAB[k] || 'chart';
    wx.navigateTo({ url: `/sub/${chunk}/pages/form/form?sys=${k}` });
  },
  openArchive(e) {
    const id = e.currentTarget.dataset.id;
    const a = store.findArchive(id);
    if (!a) return;
    const chunk = CHUNK_OF_TAB[a.sys] || 'chart';
    wx.navigateTo({ url: `/sub/${chunk}/pages/result/result?sys=${a.sys}&aid=${encodeURIComponent(id)}` });
  },
  removeArchive(e) {
    const id = e.currentTarget.dataset.id;
    store.removeArchive(id);
    this.refresh();
  },
  clearArchives() {
    const self = this;
    wx.showModal({
      title: '清空档案',
      content: '只会删除本机的历史参数记录，不影响其他数据。',
      success(res) { if (res.confirm) { store.clearArchives(); self.refresh(); } },
    });
  },
  openAbout() { wx.navigateTo({ url: '/pages/about/about' }); },
});
