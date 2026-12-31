const E = require('../../engine.js');
const { BY_KEY } = require('../../../../lib/systems.js');
const argsLib = require('../../../../lib/args.js');
const store = require('../../../../lib/store.js');
const themeLib = require('../../../../lib/theme.js');

const GENDER_OPTS = [{ value: 'female', label: '女' }, { value: 'male', label: '男' }];

function fieldsFor(sys, st) {
  const meta = BY_KEY[sys] || {};
  const f = [];
  const add = (o) => f.push(o);
  const dateField = (label) => add({ key: 'date', type: 'date', label, value: st.date });
  const timeField = (label) => add({ key: 'time', type: 'time', label, value: st.time });
  const seg = (key, label, opts, val) => add({ key, type: 'seg', label, options: opts, value: val });
  const sel = (key, label, opts, val) => {
    const v = val == null ? '' : val;
    const hit = opts.find((o) => String(o.value) === String(v));
    add({ key, type: 'select', label, options: opts, value: v, valueLabel: hit ? hit.label : '请选择' });
  };
  const sw = (key, label, val) => add({ key, type: 'switch', label, value: !!val });
  const txt = (key, label, placeholder, val, extra) => add({ key, type: 'text', label, placeholder: placeholder || '', value: val == null ? '' : val, ...(extra || {}) });
  const numf = (key, label, val, placeholder) => add({ key, type: 'number', label, placeholder: placeholder || '', value: val == null ? '' : val });

  if (meta.time === 'birth' || meta.time === 'cast' || meta.time === 'date' || meta.time === 'birthOptional') {
    if (meta.xiaoliuren && st.xlrMode === 'number') {
      // 报数起课不需要时间
    } else if (meta.time === 'date') {
      dateField('日期（公历）');
    } else if (meta.time === 'birth') {
      dateField('出生日期（公历）');
      timeField('出生时刻');
    } else if (meta.time === 'birthOptional') {
      dateField('出生日期（公历）');
      timeField('出生时刻（选填，空则只查太阳星座）');
    } else {
      dateField('日期');
      timeField(meta.timeLabel || '时刻');
    }
  }

  if (meta.birth) {
    if (meta.partner) {
      sel('gender', '你的性别', GENDER_OPTS, st.gender);
      txt('addr', '你的出生地（选填，用于真太阳时）', '如 安徽池州 / 成都', st.addr);
      sw('ts', '真太阳时', st.ts);
      txt('pdate', '对方出生日期', '年-月-日，如 1992-08-15', st.pdate);
      txt('ptime', '对方出生时刻', 'HH:mm，如 10:00', st.ptime);
      sel('pgender', '对方性别', GENDER_OPTS, st.pgender);
      txt('paddr', '对方出生地（选填）', '如 四川成都', st.paddr);
      seg('hpchart', '合盘方式', [{ value: 'bazi', label: '八字' }, { value: 'ziwei', label: '紫微' }], st.hpchart);
      sw('h3on', '三方合盘（加入第三人）', st.h3on);
      if (st.h3on) {
        txt('p2date', '第三方出生日期', '年-月-日，如 1990-01-01', st.p2date);
        txt('p2time', '第三方出生时刻', 'HH:mm，如 12:00', st.p2time);
        sel('p2gender', '第三方性别', GENDER_OPTS, st.p2gender);
        txt('p2addr', '第三方出生地（选填）', '如 广东广州', st.p2addr);
      }
    } else {
      if (meta.chenggu) {
        // 称骨不需要性别/出生地
      } else {
        sel('gender', '性别', GENDER_OPTS, st.gender);
        txt('addr', '出生地（选填，用于真太阳时）', '如 安徽池州 / 成都', st.addr);
        sw('ts', '真太阳时', st.ts);
      }
      if (meta.latezi) sw('latezi', '晚子时换日（23:00 后按次日）', st.latezi);
      if (meta.hourUnknown) sw('hourUnknown', '时辰未知（时柱按正午暂算）', st.hourUnknown);
      if (meta.cross) sw('cross', '八字 × 紫微 交叉验证', st.cross);
      if (meta.toAge) numf('toage', '算到几岁', st.toage, '10–100，默认 60');
    }
  }

  if (meta.lines) txt('lines', '六爻爻值（可空，空则随机摇卦）', '如 9 7 8 8 7 6', st.lines);

  if (meta.meihua) {
    seg('meihuaMode', '起卦方式', [{ value: 'time', label: '时间起卦' }, { value: 'number', label: '数字起卦' }], st.meihuaMode);
    if (st.meihuaMode === 'number') {
      numf('upper', '第一个数（上卦）', st.upper, '整数');
      numf('lower', '第二个数（下卦）', st.lower, '整数');
      numf('changing', '动爻 1–6（可空）', st.changing, '可空');
    }
  }

  if (meta.qimen) {
    seg('qimenRule', '换局规则', [{ value: 'chaibu', label: '拆补' }, { value: 'chaoshen', label: '超神接气' }, { value: 'zhirun', label: '置闰' }], st.qimenRule);
    sel('qlatezi', '晚子时', [{ value: 'same-day', label: '23:00 后归当日' }, { value: 'next-day', label: '23:00 后归次日' }], st.qlatezi);
  }

  if (meta.tarot) sel('spread', '牌阵', argsLib.SPREADS, st.spread);

  if (meta.zeri) {
    sel('ztask', '所办事项', argsLib.ZTASKS.map((x) => ({ value: x, label: x })), st.ztask);
    numf('zdays', '看多少天（1–60）', st.zdays, '默认 30');
    txt('zcand', '候选日（可空，只比这几天）', '如 2026-12-01, 2026-12-08', st.zcand);
    sel('zsheng', '当事人属相（可空）', [{ value: '', label: '不排除' }].concat(argsLib.SHENGXIAO.map((x) => ({ value: x, label: x }))), st.zsheng);
  }

  if (meta.convert) {
    seg('convMode', '转换方向', [{ value: 'solar2lunar', label: '公历 → 农历' }, { value: 'lunar2solar', label: '农历 → 公历' }], st.convMode);
    if (st.convMode === 'lunar2solar') {
      txt('lunardate', '农历日期', '如 2026-9-17', st.lunardate);
      sw('leapm', '闰月', st.leapm);
    }
  }

  if (meta.xiaoliuren) {
    seg('xlrMode', '起课方式', [{ value: 'time', label: '时间起课' }, { value: 'number', label: '报数起课' }], st.xlrMode);
    if (st.xlrMode === 'number') {
      numf('num1', '第一个数（1–99）', st.num1);
      numf('num2', '第二个数（1–99）', st.num2);
      numf('num3', '第三个数（1–99）', st.num3);
    }
  }

  if (meta.fengshui) {
    seg('fsmode', '看什么', [{ value: 'natal', label: '命卦' }, { value: 'advise', label: '门主灶' }, { value: 'xuankong', label: '玄空' }], st.fsmode);
    if (st.fsmode === 'natal') {
      dateField('出生日期（公历）');
      timeField('出生时刻');
      sel('gender', '性别', GENDER_OPTS, st.gender);
    } else {
      txt('sitting', '坐山', '如 子 / 乾', st.sitting);
      txt('facing', '朝向', '如 午 / 巽', st.facing);
      if (st.fsmode === 'xuankong') {
        numf('fsperiod', '运（1–9）', st.fsperiod, '默认 9');
        numf('fsoffset', '兼向度数（-7.5 到 7.5，可空）', st.fsoffset, '0 = 正向');
        txt('fsdate', '飞星日期（可空）', '年-月-日，如 2026-11-03', st.fsdate);
        txt('fstime', '飞星时刻（可空）', 'HH:mm', st.fstime);
      }
    }
  }

  if (meta.name) {
    seg('nnMode', '看什么', [{ value: 'assess', label: '评名字' }, { value: 'generate', label: '生成候选' }], st.nnMode);
    txt('surname', '姓', '如 李', st.surname);
    if (st.nnMode === 'assess') {
      txt('givenname', '名字（不含姓）', '如 沐宸', st.givenname);
      txt('addr', '出生地（选填）', '如 安徽池州', st.addr);
    } else {
      numf('nlimit', '候选个数（1–20）', st.nlimit, '默认 6');
      dateField('出生日期（公历）');
      timeField('出生时刻');
      sel('gender', '性别', GENDER_OPTS, st.gender);
      txt('addr', '出生地（选填）', '如 安徽池州', st.addr);
      sw('ts', '真太阳时', st.ts);
      sw('latezi', '晚子时换日', st.latezi);
    }
  }

  if (meta.question) {
    add({
      key: 'question', type: 'textarea',
      label: meta.question === 'required' ? '所问之事（必填）' : '所问之事（选填）',
      placeholder: '用一句话描述所问之事，例如：今年是否适合换工作？',
      value: st.question,
    });
  }
  if (meta.direction) {
    sel(sys === 'qimen' ? 'direction' : 'direction', '询问方向', argsLib.DIRECTIONS, st.direction || 'general');
  }
  return f;
}

function buildQuiz(sys) {
  const r = E.compute({ system: sys });
  const qs = Array.isArray(r.questions) ? r.questions : [];
  let scale = [];
  if (sys === 'mbti') {
    const sc = r.scale || {};
    scale = [1, 2, 3, 4, 5].map((n) => ({ v: n, label: sc[n] || sc[String(n)] || String(n) }));
  } else {
    scale = (Array.isArray(r.scale) ? r.scale : []).map((x) => ({ v: x.v, label: x.label }));
  }
  if (!scale.length) scale = [1, 2, 3, 4, 5].map((n) => ({ v: n, label: String(n) }));
  const per = sys === 'mbti' ? 4 : 5;
  const pages = [];
  for (let i = 0; i < qs.length; i += per) {
    pages.push(qs.slice(i, i + per).map((q, j) => ({ idx: i + j, no: q.no || i + j + 1, text: q.text || q, name: q.name || '' })));
  }
  return { scale, pages, total: qs.length, per };
}

Page({
  data: {
    sys: '',
    meta: { label: '', hint: '' },
    fields: [],
    quiz: null,
    submitting: false,
    themeClass: '',
    themeLabel: '深色',
  },

  refreshTheme() {
    const t = themeLib.sync();
    this.setData({ themeClass: t.themeClass, themeLabel: t.dark ? '浅色' : '深色' });
  },

  toggleTheme() {
    themeLib.toggleTheme();
    this.refreshTheme();
  },

  onLoad(options) {
    this.refreshTheme();
    const sys = options.sys || '';
    const meta = BY_KEY[sys];
    if (!meta) {
      wx.showToast({ title: '未知体系', icon: 'none' });
      return;
    }
    this.sys = sys;
    const def = argsLib.defaultState(sys);
    const draft = store.getDraft(sys);
    const saved = draft && draft.state && typeof draft.state === 'object' ? draft.state : {};
    const st = Object.assign({}, def, saved);
    if (meta.time === 'cast') {
      // 起卦类默认使用当前时刻，但如果用户上次保存过 draft 就用保存的
      if (!saved.time) st.time = argsLib.nowHM();
      if (!saved.date) st.date = argsLib.today();
    }
    let quizState = null;
    if (meta.quiz) {
      const qm = buildQuiz(sys);
      this.quizMeta = qm;
      const ans = Array.isArray(saved.answers) && saved.answers.length === qm.total ? saved.answers.slice() : Array(qm.total).fill(0);
      st.answers = ans;
      quizState = { active: true, scale: qm.scale, total: qm.total, pageCount: qm.pages.length, page: 0, pages: qm.pages, answers: ans };
    } else {
      this.quizMeta = null;
    }
    this.st = st;
    wx.setNavigationBarTitle({ title: meta.label });
    this.setData({
      sys,
      meta: { label: meta.label, hint: meta.hint || '', chunk: meta.chunk },
      quiz: quizState ? this.quizView(quizState) : null,
    });
    this.rebuild();
  },

  quizView(q) {
    const page = Math.max(0, Math.min(q.pageCount - 1, q.page || 0));
    const answered = q.answers.filter((x) => x > 0).length;
    const items = (q.pages[page] || []).map((it) => ({ ...it, picked: q.answers[it.idx] || 0 }));
    return {
      active: true, scale: q.scale, total: q.total, pageCount: q.pageCount,
      page, pageNo: page + 1, questions: items, answers: q.answers,
      answered, allAnswered: answered >= q.total,
      prevDisabled: page === 0, nextDisabled: page >= q.pageCount - 1,
    };
  },

  rebuild() {
    const st = this.st;
    const fields = fieldsFor(this.sys, st);
    this.setData({ fields });
  },

  update(key, value) {
    this.st[key] = value;
    this.rebuild();
  },

  onInput(e) {
    const key = e.currentTarget.dataset.key;
    if (!key) return;
    this.update(key, e.detail.value);
  },

  onPicker(e) {
    const key = e.currentTarget.dataset.key;
    const field = (this.data.fields || []).find((f) => f.key === key);
    if (!field) return;
    if (field.type === 'select') {
      const opt = field.options[Number(e.detail.value)];
      if (opt) this.update(key, opt.value);
    } else {
      this.update(key, e.detail.value);
    }
  },

  onSwitch(e) {
    const key = e.currentTarget.dataset.key;
    if (!key) return;
    this.update(key, !!e.detail.value);
  },

  onSeg(e) {
    const ds = e.currentTarget.dataset;
    if (!ds || !ds.key) return;
    this.update(ds.key, ds.value);
  },

  qPick(e) {
    const ds = e.currentTarget.dataset;
    const idx = Number(ds.idx);
    const v = Number(ds.v);
    if (!Number.isInteger(idx) || !v) return;
    this.st.answers[idx] = v;
    const { quiz } = this.data;
    if (quiz) this.setData({ quiz: this.quizView({ ...quiz, answers: this.st.answers }) });
  },

  qPage(delta) {
    const { quiz } = this.data;
    if (!quiz) return;
    const next = quiz.page + delta;
    if (next < 0 || next >= quiz.pageCount) return;
    this.setData({ quiz: this.quizView({ ...quiz, page: next, answers: this.st.answers }) });
  },

  qPrev() { this.qPage(-1); },
  qNext() { this.qPage(1); },

  qClear() {
    const { quiz } = this.data;
    if (!quiz) return;
    this.st.answers = Array(quiz.total).fill(0);
    this.setData({ quiz: this.quizView({ ...quiz, page: 0, answers: this.st.answers }) });
  },

  onReset() {
    const self = this;
    wx.showModal({
      title: '清空表单',
      content: '恢复为默认值（不会删除档案）。',
      success(res) {
        if (!res.confirm) return;
        store.clearDraft(self.sys);
        const def = argsLib.defaultState(self.sys);
        if (BY_KEY[self.sys] && BY_KEY[self.sys].quiz) {
          def.answers = Array(self.data.quiz ? self.data.quiz.total : (self.quizMeta ? self.quizMeta.total : 0)).fill(0);
        }
        self.st = def;
        if (self.data.quiz) self.setData({ quiz: self.quizView({ ...self.data.quiz, page: 0, answers: def.answers }) });
        self.rebuild();
      },
    });
  },

  onSubmit() {
    if (this.data.submitting) return;
    const sys = this.sys;
    const meta = BY_KEY[sys] || {};
    const st = { ...this.st };
    if (meta.quiz) {
      const total = this.data.quiz ? this.data.quiz.total : 0;
      const ans = Array.isArray(st.answers) ? st.answers : [];
      const done = ans.slice(0, total).filter((x) => Number.isInteger(x) && x > 0).length;
      if (done < total) {
        wx.showToast({ title: `还有 ${total - done} 题没答`, icon: 'none' });
        return;
      }
    }
    this.setData({ submitting: true });
    try {
      const args = argsLib.buildArgs(sys, st);
      store.setDraft(sys, { state: st, at: Date.now() });
      store.setPending({ sys, args, at: Date.now() });
      wx.navigateTo({
        url: `../result/result?sys=${sys}`,
        complete: () => { this.setData({ submitting: false }); },
      });
    } catch (e) {
      this.setData({ submitting: false });
      wx.showToast({ title: String((e && e.message) || e), icon: 'none', duration: 2600 });
    }
  },
});
