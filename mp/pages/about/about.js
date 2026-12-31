const app = getApp();
const themeLib = require('../../lib/theme.js');

Page({
  data: {
    version: (app && app.globalData && app.globalData.version) || '0.92.0-mp',
    themeClass: '',
    themeLabel: '深色',
  },
  onLoad() { this.refreshTheme(); },
  refreshTheme() {
    const t = themeLib.sync();
    this.setData({ themeClass: t.themeClass, themeLabel: t.dark ? '浅色' : '深色' });
  },
  toggleTheme() {
    themeLib.toggleTheme();
    this.refreshTheme();
  },
  copyLink() {
    wx.setClipboardData({ data: 'https://github.com/xuanfu-web/dsh-metaphysics' });
  },
});
