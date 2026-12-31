const E = require('../../engine.js');
const { BY_KEY } = require('../../../../lib/systems.js');
const argsLib = require('../../../../lib/args.js');
const render = require('../../../../lib/render.js');
const store = require('../../../../lib/store.js');

function parseArgsQuery(raw) {
  try { return JSON.parse(decodeURIComponent(raw)); } catch (e) { return null; }
}

function buildChenggu(args) {
  if (typeof E.buildChenggu !== 'function') return null;
  const dt = String(args.datetime || '');
  const m = /^(\d{4})-(\d{1,2})-(\d{1,2})[T\s](\d{1,2}):(\d{1,2})/.exec(dt);
  if (!m) return null;
  try {
    return E.buildChenggu({
      year: Number(m[1]), month: Number(m[2]), day: Number(m[3]),
      hour: Number(m[4]), minute: Number(m[5]), lateZi: args.lateZi !== false,
    });
  } catch (e) { return null; }
}

Page({
  data: {
    sys: '',
    label: '',
    loading: true,
    err: '',
    view: null,
    canFullRead: false,
    frCount: 0,
    frSubtitle: '',
  },

  onLoad(options) {
    const sys = options.sys || '';
    const meta = BY_KEY[sys];
    if (!meta) {
      this.setData({ loading: false, err: '未知体系' });
      return;
    }
    this.sys = sys;
    wx.setNavigationBarTitle({ title: meta.label + ' · 结果' });
    this.setData({ sys, label: meta.label });

    let args = null;
    let fromArchive = false;
    if (options.aid) {
      const a = store.findArchive(decodeURIComponent(options.aid));
      if (a) { args = a.args; fromArchive = true; }
    }
    if (!args && options.args) args = parseArgsQuery(options.args);
    if (!args) {
      const p = store.takePending(sys);
      if (p) args = p.args;
    }
    if (!args) {
      this.setData({ loading: false, err: '没有可排的参数：请返回上一页重新填写。' });
      return;
    }
    this.rawArgs = args;
    this.fromArchive = fromArchive;
    this.run(sys, args, fromArchive);
  },

  run(sys, rawArgs, fromArchive) {
    try {
      const args = argsLib.withGeo(E, rawArgs);
      this.finalArgs = args;
      const r = E.compute(args);
      let chenggu = null;
      if (sys === 'bazi' && !args.hourUnknown) chenggu = buildChenggu(args);
      const view = render.buildView(E, sys, r, args, { label: BY_KEY[sys].label, chenggu });
      // 图文全解入口：八字 12 版（含紫微对照）/ 紫微 10 版；时辰未知的八字不出全解（与网页口径一致）
      let canFR = false;
      if (sys === 'bazi' && typeof E.buildFullRead === 'function' && !args.hourUnknown) canFR = true;
      if (sys === 'ziwei' && typeof E.buildZiweiFullRead === 'function') canFR = true;
      this.setData({
        loading: false, err: '', view,
        canFullRead: canFR,
        frCount: sys === 'bazi' ? 12 : 10,
        frSubtitle: sys === 'bazi'
          ? '骨架 · 对照 · 七件事 · 走过的路 · 事业 · 感情 · 健康 · 十年 · 应期 · 对策 · 口径；断语版 / 依据版可切'
          : '骨架 · 七件事 · 走过的路 · 来源 · 事业 · 感情 · 健康 · 十年 · 对策 · 口径；断语版 / 依据版可切',
      });
      store.pushRecent(sys);
      if (!fromArchive) {
        const now = new Date();
        const argsStr = JSON.stringify(rawArgs);
        const prev = store.archives()[0];
        if (!prev || JSON.stringify(prev.args) !== argsStr) {
          const rec = {
            id: sys + '-' + now.getTime() + '-' + Math.floor(Math.random() * 1000),
            sys,
            args: rawArgs,
            at: now.getTime(),
            atText: `${argsLib.today(now)} ${argsLib.nowHM(now)}`,
            title: view.headline || view.title || BY_KEY[sys].label,
            headline: view.title || '',
          };
          store.saveArchive(rec);
        }
      }
    } catch (e) {
      this.setData({ loading: false, err: String((e && e.message) || e), view: null });
    }
  },

  openFullRead() {
    if (!this.data.canFullRead || !this.finalArgs) return;
    store.set('mp.fullread.pending', { sys: this.sys, args: this.finalArgs, at: Date.now() });
    wx.navigateTo({ url: '../fullread/fullread?sys=' + this.sys });
  },

  copyAll() {
    const v = this.data.view;
    if (!v || !v.copy) return;
    wx.setClipboardData({ data: String(v.copy).slice(0, 18000) });
  },

  backEdit() {
    const pages = getCurrentPages();
    if (pages.length > 1) wx.navigateBack();
    else wx.reLaunch({ url: '/pages/index/index' });
  },

  goHome() {
    wx.reLaunch({ url: '/pages/index/index' });
  },

  onShareAppMessage() {
    const meta = BY_KEY[this.sys] || {};
    const chunk = meta.chunk || 'chart';
    let argsPart = '';
    try { argsPart = '&args=' + encodeURIComponent(JSON.stringify(this.rawArgs || {})); } catch (e) { argsPart = ''; }
    return {
      title: (this.data.view && this.data.view.headline) || (meta.label + ' · 烛微命盘'),
      path: `/sub/${chunk}/pages/result/result?sys=${this.sys}${argsPart}`,
    };
  },
});
