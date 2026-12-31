const app = getApp();

Page({
  data: {
    version: (app && app.globalData && app.globalData.version) || '0.92.0-mp',
  },
  copyLink() {
    wx.setClipboardData({ data: 'https://github.com/xuanfu-web/dsh-metaphysics' });
  },
});
