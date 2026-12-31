const E = require('../../engine.js');
const { BY_KEY } = require('../../../../lib/systems.js');
const argsLib = require('../../../../lib/args.js');
const render = require('../../../../lib/render.js');
const store = require('../../../../lib/store.js');
const poster = require('../../../../lib/poster.js');
const themeLib = require('../../../../lib/theme.js');

Page({
  data: {
    loading: true,
    err: '',
    sys: '',
    label: '',
    drawing: false,
    img: '',
    w: 0,
    h: 0,
    scale: 1,
    sizeText: '',
    themeClass: '',
  },

  onShow() {
    const t = themeLib.sync();
    this.setData({ themeClass: t.themeClass });
  },

  onLoad(options) {
    const t = themeLib.sync();
    this.setData({ themeClass: t.themeClass });
    const opts = options || {};
    const pending = store.get('mp.poster.pending', null);
    const sys = opts.sys || (pending && pending.sys) || '';
    const meta = BY_KEY[sys];
    if (!meta) {
      this.setData({ loading: false, err: '未知体系，无法生成长图。' });
      return;
    }
    this.sys = sys;
    wx.setNavigationBarTitle({ title: meta.label + ' · 结果长图' });
    if (!pending || pending.sys !== sys || !pending.args) {
      this.setData({ loading: false, err: '没有可用的排盘参数：请回到结果页，再点一次「生成海报」。' });
      return;
    }
    try {
      const args = argsLib.withGeo(E, pending.args);
      const r = E.compute(args);
      let chenggu = null;
      if (sys === 'bazi' && !args.hourUnknown && typeof E.buildChenggu === 'function') {
        const dt = String(args.datetime || '');
        const m = /^(\d{4})-(\d{1,2})-(\d{1,2})[T\s](\d{1,2}):(\d{1,2})/.exec(dt);
        if (m) {
          try {
            chenggu = E.buildChenggu({ year: Number(m[1]), month: Number(m[2]), day: Number(m[3]), hour: Number(m[4]), minute: Number(m[5]), lateZi: args.lateZi !== false });
          } catch (e) { chenggu = null; }
        }
      }
      const view = render.buildView(E, sys, r, args, { label: meta.label, chenggu });
      const model = poster.buildPosterModel(E, sys, r, args, view, meta.label);
      if (!model) throw new Error('这份结果没有可排版的内容');
      this.model = model;
      this.setData({ sys, label: meta.label });
    } catch (e) {
      this.setData({ loading: false, err: '长图没生成出来：' + String((e && e.message) || e) });
    }
  },

  onReady() {
    if (this.model) this.startDraw();
  },

  startDraw() {
    if (!this.model || this.data.drawing) return;
    this.setData({ drawing: true });
    const q = wx.createSelectorQuery().in(this);
    q.select('#posterCanvas').fields({ node: true, size: true }).exec((res) => {
      const node = res && res[0] && res[0].node;
      if (!node) {
        this.setData({ drawing: false, loading: false, err: '画布还没准备好，返回结果页重进一次试试。' });
        return;
      }
      try {
        this.drawOn(node);
      } catch (e) {
        this.setData({ drawing: false, loading: false, err: '长图生成失败：' + String((e && e.message) || e) });
      }
    });
  },

  drawOn(canvas) {
    const ctx = canvas.getContext('2d');
    // 量字：中文字宽 = 字号；给 4% 余量防止真实字形比测算略宽时贴边
    const measure = (t, size, weight) => {
      ctx.font = poster.fontStr(weight, size, 'sans');
      const w = ctx.measureText(String(t)).width;
      return w * 1.04;
    };
    const layout = poster.layoutPoster(this.model, measure);
    const scale = poster.posterScale(layout.h);
    canvas.width = Math.round(layout.w * scale);
    canvas.height = Math.round(layout.h * scale);
    if (typeof ctx.setTransform === 'function') ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(scale, scale);
    poster.drawPosterPrims(ctx, layout.prims);
    this.layout = layout;
    const done = (path) => {
      this.setData({
        drawing: false, loading: false, img: path, w: layout.w, h: layout.h, scale,
        sizeText: `${Math.round(layout.w * scale)} × ${Math.round(layout.h * scale)} 像素${layout.truncated ? ' · 内容较长已截断，完整解读看结果页' : ''}`,
      });
    };
    if (typeof wx.canvasToTempFilePath !== 'function') {
      this.setData({ drawing: false, loading: false, err: '当前环境不支持导出图片，请用「复制全文」保存文字版。' });
      return;
    }
    wx.canvasToTempFilePath({
      canvas,
      x: 0, y: 0,
      width: canvas.width, height: canvas.height,
      destWidth: canvas.width, destHeight: canvas.height,
      fileType: 'png',
      success: (res) => { if (res && res.tempFilePath) done(res.tempFilePath); else this.setData({ drawing: false, loading: false, err: '导出图片失败，请重试一次。' }); },
      fail: (err) => {
        this.setData({ drawing: false, loading: false, err: '导出图片失败：' + String((err && err.errMsg) || err || '未知原因') });
      },
    });
  },

  retry() {
    if (!this.model) return;
    this.setData({ err: '', loading: true });
    this.startDraw();
  },

  preview() {
    const f = this.data.img;
    if (!f) return;
    wx.previewImage({ urls: [f], current: f });
  },

  saveImage() {
    const f = this.data.img;
    if (!f) return;
    if (typeof wx.saveImageToPhotosAlbum !== 'function') { this.preview(); return; }
    wx.saveImageToPhotosAlbum({
      filePath: f,
      success: () => { wx.showToast({ title: '已保存到相册', icon: 'success' }); },
      fail: (err) => {
        const msg = String((err && err.errMsg) || '');
        if (/auth|deny|denied|authorize/i.test(msg)) {
          wx.showModal({
            title: '需要相册权限',
            content: '去设置里允许保存图片到相册后，再点一次保存。',
            confirmText: '去设置',
            success: (r) => { if (r && r.confirm && typeof wx.openSetting === 'function') wx.openSetting({}); },
          });
        } else {
          wx.showToast({ title: '保存失败，可点图片长按保存', icon: 'none' });
        }
      },
    });
  },

  shareImage() {
    const f = this.data.img;
    if (!f) return;
    if (typeof wx.showShareImageMenu === 'function') {
      wx.showShareImageMenu({ path: f, fail: () => { this.preview(); } });
    } else {
      wx.showToast({ title: '长按图片转发给朋友', icon: 'none' });
      this.preview();
    }
  },

  backResult() {
    const pages = getCurrentPages();
    if (pages && pages.length > 1) wx.navigateBack();
    else wx.reLaunch({ url: '/pages/index/index' });
  },

  onShareAppMessage() {
    const meta = BY_KEY[this.sys] || {};
    const chunk = meta.chunk || 'chart';
    const pending = store.get('mp.poster.pending', null);
    let argsPart = '';
    try {
      if (pending && pending.args) argsPart = '&args=' + encodeURIComponent(JSON.stringify(pending.args));
    } catch (e) { argsPart = ''; }
    return {
      title: (meta.label || '烛微命盘') + ' · 结果长图',
      path: `/sub/${chunk}/pages/result/result?sys=${this.sys}${argsPart}`,
    };
  },
});
