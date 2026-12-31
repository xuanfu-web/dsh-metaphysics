const E = require('../../engine.js');
const { BY_KEY } = require('../../../../lib/systems.js');
const argsLib = require('../../../../lib/args.js');
const render = require('../../../../lib/render.js');
const compare = require('../../../../lib/compare.js');
const store = require('../../../../lib/store.js');
const themeLib = require('../../../../lib/theme.js');

const ZW_RING = ['寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥', '子', '丑'];
const ZW_POS = {
  巳: [1, 1], 午: [1, 2], 未: [1, 3], 申: [1, 4],
  辰: [2, 1], 酉: [2, 4],
  卯: [3, 1], 戌: [3, 4],
  寅: [4, 1], 丑: [4, 2], 子: [4, 3], 亥: [4, 4],
};
const SHICHEN = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
const SHICHEN_RANGE = {
  子: '23–01', 丑: '01–03', 寅: '03–05', 卯: '05–07', 辰: '07–09', 巳: '09–11',
  午: '11–13', 未: '13–15', 申: '15–17', 酉: '17–19', 戌: '19–21', 亥: '21–23',
};
const FOLD_MIN = 96;

function buildZiweiBoard(b) {
  if (!b || !Array.isArray(b.palaces)) return null;
  const used = {};
  const cells = [];
  for (let i = 0; i < b.palaces.length; i++) {
    const p = b.palaces[i] || {};
    const gz = String(p.ganzhi || '');
    let br = gz.slice(-1);
    if (!ZW_POS[br] || used[br]) {
      br = ZW_RING.find((x) => !used[x]) || ZW_RING[i % 12];
    }
    used[br] = true;
    const pos = ZW_POS[br] || [1, 1];
    const main = Array.isArray(p.main) ? p.main.filter(Boolean) : [];
    cells.push({
      palace: p.palace || '', ganzhi: gz || br, branch: br,
      main: main.length ? main.join(' · ') : '空宫',
      empty: !main.length, isSoul: !!p.isSoul, isBody: !!p.isBody,
      daxian: p.daxian || '',
      r: pos[0], c: pos[1],
    });
  }
  return {
    cells,
    center: {
      soul: b.soul || '',
      bureau: b.bureau || '',
      lunar: b.lunar || '',
      patterns: Array.isArray(b.patterns) ? b.patterns.slice(0, 4) : [],
    },
  };
}

function buildGoodHours(b, now) {
  if (!b || !Array.isArray(b.hours)) return null;
  const hh = (now || new Date()).getHours();
  const nowZhi = SHICHEN[Math.floor(((hh + 1) % 24) / 2)];
  const good = [];
  for (const h of b.hours) {
    const luck = String((h && h.luck) || '');
    if (!/吉|黄道|金/.test(luck) || /凶|黑/.test(luck)) continue;
    const name = String((h && h.name) || '');
    const zhi = name.slice(-1) && SHICHEN_RANGE[name.slice(-1)] ? name.slice(-1) : name.slice(0, 1);
    good.push({
      name,
      ganZhi: (h && h.ganZhi) || '',
      range: SHICHEN_RANGE[zhi] || '',
      luck,
      current: zhi === nowZhi,
    });
  }
  return good;
}

function decorateFold(view, openMap) {
  if (!view) return view;
  const map = openMap || {};
  const mark = (obj, key, text) => {
    const long = String(text || '').replace(/\s+/g, '').length > FOLD_MIN;
    obj._k = key;
    obj._long = long;
    obj._folded = long && !map[key];
  };
  if (view.brief && Array.isArray(view.brief.sections)) {
    view.brief.sections.forEach((s, i) => mark(s, 'bs' + i, s.t));
  }
  if (Array.isArray(view.dims)) view.dims.forEach((d, i) => mark(d, 'dim' + i, d.text));
  if (Array.isArray(view.sections)) view.sections.forEach((s, i) => mark(s, 'sec' + i, s.text));
  if (view.plain) {
    view._plainLong = String(view.plain).replace(/\s+/g, '').length > FOLD_MIN + 20;
    view._plainKey = 'plain';
    view._plainFolded = view._plainLong && !map.plain;
  }
  return view;
}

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
    canCompare: false,
    cmp: { date: '', time: '', gender: 'male' },
    cmpMsg: '',
    cmpRes: null,
    fontSize: 'normal',
    themeClass: '',
    themeLabel: '深色',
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
    const v = decorateFold(this.data.view, this._fold);
    this.setData({ view: v });
  },

  onLoad(options) {
    this._fold = {};
    this.applyTheme();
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
      this.baseR = r;
      let chenggu = null;
      if (sys === 'bazi' && !args.hourUnknown) chenggu = buildChenggu(args);
      const view = render.buildView(E, sys, r, args, { label: BY_KEY[sys].label, chenggu });
      // 增强层：紫微 4×4 主星速览图、黄历今日吉时摘要、长段折叠
      for (const b of (view.blocks || [])) {
        if (!b || !b.type) continue;
        if (b.type === 'ziwei') b.board = buildZiweiBoard(b);
        if (b.type === 'almanac') {
          b.goodHours = buildGoodHours(b, new Date()) || [];
          b.goodCount = b.goodHours.length;
        }
      }
      decorateFold(view, this._fold);
      // 图文全解入口：八字 12 版（含紫微对照）/ 紫微 10 版；时辰未知的八字不出全解（与网页口径一致）
      let canFR = false;
      if (sys === 'bazi' && typeof E.buildFullRead === 'function' && !args.hourUnknown) canFR = true;
      if (sys === 'ziwei' && typeof E.buildZiweiFullRead === 'function') canFR = true;
      // 双盘对比只对八字开放（与网页口径一致）；预填上一次用过的对方生辰，省得反复输
      const canCmp = sys === 'bazi' && typeof E.compute === 'function';
      let lastCmp = null;
      if (canCmp) {
        const saved = store.get('mp.compare.last', null);
        if (saved && saved.date) lastCmp = { date: saved.date, time: saved.time || '09:30', gender: saved.gender === 'female' ? 'female' : 'male' };
      }
      this.setData({
        loading: false, err: '', view,
        fontSize: themeLib.fontPref(),
        canCompare: canCmp,
        cmp: lastCmp || { date: '', time: '', gender: 'male' },
        cmpMsg: '', cmpRes: null,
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

  onCmpInput(e) {
    const field = e.currentTarget.dataset.field;
    if (!field) return;
    this.setData({ ['cmp.' + field]: String((e.detail && e.detail.value) || '') });
  },

  onCmpGender(e) {
    const g = e.currentTarget.dataset.g === 'female' ? 'female' : 'male';
    if (this.data.cmp.gender === g) return;
    this.setData({ 'cmp.gender': g });
  },

  runCompare() {
    const base = this.baseR;
    const out = compare.computeCompare(E, base, this.data.cmp);
    if (!out || !out.ok) {
      this.setData({ cmpRes: null, cmpMsg: (out && out.error) || '对比没排出来，检查一下对方生辰' });
      return;
    }
    store.set('mp.compare.last', { date: out.meta.date, time: out.meta.time, gender: out.meta.gender });
    this.setData({ cmpRes: out, cmpMsg: out.meta.status });
  },

  copyCompare() {
    const c = this.data.cmpRes;
    if (!c || !c.copyText) return;
    wx.setClipboardData({ data: String(c.copyText).slice(0, 12000) });
  },

  clearCompare() {
    this.setData({ cmpRes: null, cmpMsg: '' });
  },

  openPoster() {
    if (!this.finalArgs) return;
    store.set('mp.poster.pending', { sys: this.sys, args: this.finalArgs, at: Date.now() });
    wx.navigateTo({ url: '../poster/poster?sys=' + this.sys });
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
