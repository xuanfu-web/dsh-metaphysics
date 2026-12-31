const E = require('../../engine.js');
const { BY_KEY } = require('../../../../lib/systems.js');
const argsLib = require('../../../../lib/args.js');
const store = require('../../../../lib/store.js');
const FR = require('../../../../lib/fullread.js');
const themeLib = require('../../../../lib/theme.js');

const FOLD_MIN = 90;

function blockText(blk) {
  if (!blk) return '';
  if (blk.t === 'prose' || blk.t === 'action') return String(blk.lead || '') + String(blk.rest || '');
  if (blk.t === 'note') return String(blk.text || '');
  return '';
}

function decoratePlates(plates, openMap) {
  const map = openMap || {};
  for (const p of plates || []) {
    for (let i = 0; i < (p.blocks || []).length; i++) {
      const blk = p.blocks[i];
      const key = p.id + ':' + i;
      const text = blockText(blk);
      const long = String(text).replace(/\s+/g, '').length > FOLD_MIN;
      blk._k = key;
      blk._long = long;
      blk._folded = long && !map[key];
    }
  }
  return plates;
}

Page({
  data: {
    loading: true,
    err: '',
    sys: '',
    label: '',
    edIndex: 0,
    tabs: [],
    editionLabel: '',
    plates: [],
    nav: [],
    activeId: '',
    scrollTo: '',
    metaRows: [],
    readNote: '',
    versionLabel: '',
    totalPlates: 0,
    themeClass: '',
    themeLabel: '深色',
    fontSize: 'normal',
  },

  onShow() {
    this.applyTheme();
  },

  applyTheme() {
    const t = themeLib.sync();
    this.setData({ themeClass: t.themeClass, themeLabel: t.dark ? '浅色' : '深色' });
  },

  toggleTheme() {
    themeLib.toggleTheme();
    this.applyTheme();
  },

  setFont(e) {
    const size = e && e.currentTarget && e.currentTarget.dataset ? e.currentTarget.dataset.size : '';
    const f = themeLib.setFont(size);
    this.setData({ fontSize: f });
  },

  toggleFold(e) {
    const key = e && e.currentTarget && e.currentTarget.dataset ? e.currentTarget.dataset.key : '';
    if (!key) return;
    this._fold = this._fold || {};
    this._fold[key] = !this._fold[key];
    const ed = this.frd && this.frd.editions[this.data.edIndex];
    if (!ed) return;
    this.setData({ plates: decoratePlates(ed.plates, this._fold) });
  },

  onLoad(options) {
    this._fold = {};
    this.applyTheme();
    this.setData({ fontSize: themeLib.fontPref() });
    const sys = options.sys || '';
    const meta = BY_KEY[sys];
    if (!meta || !['bazi', 'ziwei'].includes(sys)) {
      this.setData({ loading: false, err: '这本图文全解只对八字与紫微开放。' });
      return;
    }
    this.sys = sys;
    wx.setNavigationBarTitle({ title: meta.label + ' · 图文全解' });
    this.setData({ sys, label: meta.label });
    const pending = store.get('mp.fullread.pending', null);
    if (!pending || pending.sys !== sys || !pending.args) {
      this.setData({ loading: false, err: '没有可用的排盘参数：请回到结果页，再点一次「图文全解」。' });
      return;
    }
    try {
      const args = argsLib.withGeo(E, pending.args);
      this.args = args;
      const r = E.compute(args);
      const data = FR.buildFullReadData(E, sys, r, args);
      if (!data) throw new Error('这本全解暂时没有生成出来，先看结果页的解析。');
      this.frd = data;
      this.setData({
        loading: false, err: '',
        tabs: data.editionTabs,
        metaRows: data.metaRows,
        readNote: data.readNote,
        versionLabel: data.versionLabel,
        totalPlates: (data.editions[0] || {}).plates.length || 0,
      });
      this.applyEdition(0, true);
    } catch (e) {
      this.setData({ loading: false, err: String((e && e.message) || e) });
    }
  },

  onReady() {
    this.measure();
  },

  applyEdition(i, first) {
    const data = this.frd;
    if (!data) return;
    const ed = data.editions[i];
    if (!ed) return;
    const firstId = ed.nav.length ? ed.nav[0].id : '';
    this.setData({
      edIndex: i,
      plates: decoratePlates(ed.plates, this._fold),
      nav: ed.nav,
      editionLabel: ed.label,
      activeId: firstId,
      scrollTo: first ? 'fr-' + firstId : '',
    });
    this.pos = null;
    if (!first) {
      wx.pageScrollTo({ scrollTop: 0, duration: 0 });
      const self = this;
      setTimeout(() => { self.measure(); }, 80);
    } else {
      const self = this;
      setTimeout(() => { self.measure(); }, 80);
    }
  },

  /** 记录顶栏高度与各版块在文档中的位置，供目录高亮用 */
  measure() {
    const self = this;
    const q = wx.createSelectorQuery().in(this);
    q.select('#fr-top').boundingClientRect();
    q.selectAll('.fr-plate').boundingClientRect();
    q.selectViewport().scrollOffset();
    q.exec((res) => {
      const top = res[0] || { height: 150 };
      const rects = res[1] || [];
      const sc = res[2] || { scrollTop: 0 };
      self.navH = top.height || 150;
      self.pos = rects.map((r) => ({ id: r.id, top: r.top + sc.scrollTop }));
    });
  },

  onPageScroll(e) {
    const pos = this.pos;
    if (!pos || !pos.length) return;
    const y = e.scrollTop + (this.navH || 150) + 16;
    let cur = pos[0].id;
    for (const p of pos) {
      if (p.top <= y) cur = p.id;
      else break;
    }
    if (cur && cur !== this.data.activeId) this.setData({ activeId: cur });
  },

  onEd(e) {
    const i = Number(e.currentTarget.dataset.i);
    if (!Number.isInteger(i) || i === this.data.edIndex) return;
    this.applyEdition(i, false);
  },

  onNav(e) {
    const id = e.currentTarget.dataset.id;
    if (!id) return;
    this.setData({ activeId: id });
    const offsetTop = -Math.round((this.navH || 150) + 8);
    wx.pageScrollTo({
      selector: '#fr-' + id,
      offsetTop,
      duration: 240,
      fail: () => { /* 基础库过低时忽略跳转，目录高亮仍然生效 */ },
    });
  },

  copyAll() {
    const t = FR.copyFullRead(this.frd, this.data.edIndex);
    if (!t) return;
    wx.setClipboardData({ data: String(t).slice(0, 18000) });
  },

  backResult() {
    const pages = getCurrentPages();
    if (pages.length > 1) wx.navigateBack();
    else wx.reLaunch({ url: '/pages/index/index' });
  },
});
