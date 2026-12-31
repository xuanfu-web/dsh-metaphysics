// 表单状态 → 引擎参数。规则与网页版 src/web-ui.js 的 collectArgs / args 拼装保持一致，
// 不依赖 DOM / wx，供小程序表单页与 Node 侧冒烟测试共用。
const { BY_KEY } = require('./systems.js');

const DIRECTIONS = [
  { value: 'general', label: '综合' },
  { value: 'wealth', label: '财运' },
  { value: 'career', label: '事业' },
  { value: 'love', label: '感情' },
  { value: 'health', label: '健康' },
  { value: 'study', label: '学业' },
  { value: 'travel', label: '出行' },
];

const ZTASKS = ['开业', '嫁娶', '搬家入宅', '出行', '签订合同', '祭祀', '领证', '订婚', '提亲', '收送聘金', '满月酒', '搬家', '入宅', '旅行', '访亲友', '入学', '求医', '动土', '装修', '安葬', '试车买车', '交易', '投资', '签约', '纳财', '赴任'];
const SHENGXIAO = ['鼠', '牛', '虎', '兔', '龙', '蛇', '马', '羊', '猴', '鸡', '狗', '猪'];
const SPREADS = [
  { value: 'one', label: '1 张 · 单张指引' },
  { value: 'three', label: '3 张 · 过去现在未来' },
  { value: 'five', label: '5 张 · 五张局势' },
  { value: 'celtic', label: '10 张 · 凯尔特十字' },
  { value: 'either', label: '5 张 · 二选一' },
  { value: 'relation', label: '7 张 · 关系阵' },
  { value: 'timeflow', label: '3 张 · 时间流' },
];

function pad(n) { return String(n).padStart(2, '0'); }
function ymd(d) { return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; }
function hm(d) { return `${pad(d.getHours())}:${pad(d.getMinutes())}`; }
function today(now) { return ymd(now || new Date()); }
function nowHM(now) { return hm(now || new Date()); }

function defaultState(sys, now) {
  const s = BY_KEY[sys] || {};
  const d = now || new Date();
  const isCast = s.time === 'cast';
  const isDate = s.time === 'date';
  return {
    date: s.time === 'birth' ? '1990-05-12' : today(d),
    time: isCast ? nowHM(d) : '14:30',
    gender: 'female',
    addr: '',
    ts: true,
    latezi: true,
    hourUnknown: false,
    cross: false,
    question: '',
    direction: 'general',
    lines: '',
    meihuaMode: 'time',
    upper: '',
    lower: '',
    changing: '',
    spread: 'three',
    pdate: '1992-08-15',
    ptime: '10:00',
    pgender: 'female',
    paddr: '',
    hpchart: 'bazi',
    h3on: false,
    p2date: '1990-01-01',
    p2time: '12:00',
    p2gender: 'female',
    p2addr: '',
    qimenRule: 'chaibu',
    qlatezi: 'same-day',
    ztask: '开业',
    zdays: 30,
    zcand: '',
    zsheng: '',
    convMode: 'solar2lunar',
    lunardate: '',
    leapm: false,
    xlrMode: 'time',
    num1: '',
    num2: '',
    num3: '',
    toage: 60,
    fsmode: 'natal',
    sitting: '子',
    facing: '午',
    fsperiod: 9,
    fsoffset: '',
    fsdate: '',
    fstime: '12:00',
    nnMode: 'assess',
    surname: '李',
    givenname: '',
    nlimit: 6,
    answers: [],
    // 仅用于兼容：isDate 时 time 不送
    _isDate: isDate,
  };
}

function parseLines(text) {
  const raw = String(text == null ? '' : text).trim();
  if (!raw) return null;
  const v = raw.split(/[^0-9]+/).filter(Boolean).map(Number);
  if (v.length === 6 && v.every((n) => [6, 7, 8, 9].includes(n))) return v;
  return null;
}

function needAnswers(sys, s) {
  if (sys === 'mbti') {
    const a = Array.isArray(s.answers) ? s.answers : [];
    return a.length >= 24 && a.slice(0, 24).every((x) => Number.isInteger(x));
  }
  if (sys === 'constitution') {
    const a = Array.isArray(s.answers) ? s.answers : [];
    return a.length >= 45 && a.slice(0, 45).every((x) => Number.isInteger(x));
  }
  return true;
}

/** 生成喂给 Engine.compute 的参数；校验不过时抛出带中文提示的 Error */
function buildArgs(sys, state, now) {
  const s = state || {};
  const meta = BY_KEY[sys];
  if (!meta) throw new Error('未知体系：' + sys);
  const args = { system: sys };
  args.shadow = !['mbti', 'constitution', 'guanyin'].includes(sys);
  args.trace = ['liuyao', 'bazi', 'ziwei', 'qimen', 'daliuren'].includes(sys);
  const date = String(s.date || '').trim();
  const time = String(s.time || '').trim();

  if (!['tarot', 'guanyin'].includes(sys)) {
    if (sys === 'star') args.datetime = time ? `${date}T${time}` : date;
    else if (meta.time === 'date') args.datetime = `${date}T12:00`;
    else args.datetime = `${date}T${time}`;
  }
  if (sys === 'almanac') args.monthGrid = true;
  if (sys === 'star') {
    const addr = String(s.addr || '').trim();
    if (addr) args.address = addr;
  }
  if (['bazi', 'ziwei', 'hepan', 'trend'].includes(sys)) {
    args.gender = s.gender || 'female';
    if (s.hourUnknown) args.hourUnknown = true;
    args.lateZi = s.latezi !== false;
    args.trueSolar = s.ts !== false;
    const addr = String(s.addr || '').trim();
    if (addr) args.address = addr;
  }
  if (sys === 'hepan') {
    args.chart = s.hpchart === 'ziwei' ? 'ziwei' : 'bazi';
    args.partner = {
      datetime: `${s.pdate}T${s.ptime}`,
      gender: s.pgender || 'female',
      trueSolar: s.ts !== false,
    };
    if (String(s.paddr || '').trim()) args.partner.address = String(s.paddr).trim();
    if (s.h3on) {
      args.partner2 = {
        datetime: `${s.p2date}T${s.p2time}`,
        gender: s.p2gender || 'female',
        trueSolar: s.ts !== false,
      };
      if (String(s.p2addr || '').trim()) args.partner2.address = String(s.p2addr).trim();
    }
  }
  if ((sys === 'bazi' || sys === 'ziwei') && s.cross) args.cross = true;
  if (sys === 'qimen') {
    args.juMethod = s.qimenRule || 'chaibu';
    args.lateZiHourMode = s.qlatezi || 'same-day';
    args.direction = s.direction || 'general';
  }
  if (sys === 'bazi') args.verifyPast = 6;
  if (sys === 'liuyao') {
    const lines = parseLines(s.lines);
    if (lines) args.lines = lines;
    args.direction = s.direction || 'general';
  }
  if (sys === 'meihua') {
    const mode = s.meihuaMode === 'number' ? 'number' : 'time';
    args.mode = mode;
    if (mode === 'number') {
      const u = String(s.upper == null ? '' : s.upper).trim();
      const l = String(s.lower == null ? '' : s.lower).trim();
      if (!u || !l) throw new Error('数字起卦要填两个数：第一个数定上卦，第二个数定下卦。');
      const un = Number(u); const ln = Number(l);
      if (!Number.isFinite(un) || !Number.isFinite(ln)) throw new Error('数字起卦的两个数要是数字');
      args.upper = un; args.lower = ln;
      if (String(s.changing == null ? '' : s.changing).trim() !== '') args.changing = Number(s.changing);
    }
    args.direction = s.direction || 'general';
  }
  if (sys === 'tarot') {
    args.spread = s.spread || 'three';
    args.seed = Date.now() + Math.random();
    args.direction = s.direction || 'general';
  }
  if (sys === 'guanyin') args.seed = Date.now() + Math.random();
  if (sys === 'zeri') {
    args.startDate = date;
    args.task = s.ztask || '开业';
    args.days = Number(s.zdays) || 30;
    if (s.zsheng) args.shengXiao = s.zsheng;
    const cand = String(s.zcand || '').split(/[,，、\s]+/).filter(Boolean);
    if (cand.length) args.candidates = cand;
  }
  if (sys === 'xiaoliuren') {
    const mode = s.xlrMode === 'number' ? 'number' : 'time';
    args.mode = mode;
    if (mode === 'number') {
      if (!String(s.num1 || '').trim() || !String(s.num2 || '').trim() || !String(s.num3 || '').trim()) {
        throw new Error('报数起课要填三个数（1–99）。');
      }
      args.num1 = Number(s.num1) || undefined;
      args.num2 = Number(s.num2) || undefined;
      args.num3 = Number(s.num3) || undefined;
    } else {
      args.date = date;
      const m = /^(\d{1,2}):/.exec(time);
      args.hour = m ? Number(m[1]) : 12;
      delete args.datetime;
    }
  }
  if (sys === 'convert') {
    const mode = s.convMode === 'lunar2solar' ? 'lunar2solar' : 'solar2lunar';
    args.mode = mode;
    if (mode === 'lunar2solar') {
      const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(s.lunardate || '').trim());
      if (!m) throw new Error('农历日期要按「年-月-日」填，例如 2026-9-17；闰月单独勾选。');
      args.lunarYear = Number(m[1]); args.lunarMonth = Number(m[2]); args.lunarDay = Number(m[3]);
      args.isLeapMonth = !!s.leapm;
      delete args.datetime;
    }
  }
  if (sys === 'mbti' || sys === 'constitution') {
    delete args.datetime;
    if (!needAnswers(sys, s)) {
      throw new Error(sys === 'mbti' ? '问卷要全部答完（24 题）才能出结果。' : '问卷要全部答完（45 题）才能出结果。');
    }
    args.answers = s.answers.slice(0, sys === 'mbti' ? 24 : 45).map(Number);
  }
  if (sys === 'trend') {
    if (s.hourUnknown) args.hourUnknown = true;
    args.toAge = Number(s.toage) || 60;
    args.asOf = today(now);
  }
  if (sys === 'fengshui') {
    const mode = ['advise', 'xuankong'].includes(s.fsmode) ? s.fsmode : 'natal';
    args.action = mode;
    if (mode === 'natal') {
      args.gender = s.gender || 'female';
    } else {
      args.sitting = String(s.sitting || '').trim();
      args.facing = String(s.facing || '').trim();
      delete args.datetime;
      if (mode === 'xuankong') {
        args.period = Number(s.fsperiod) || 9;
        const off = String(s.fsoffset == null ? '' : s.fsoffset).trim();
        if (off !== '') args.sittingOffset = Number(off);
        const fd = String(s.fsdate || '').trim();
        if (fd) {
          if (!/^\d{4}-\d{1,2}-\d{1,2}$/.test(fd)) throw new Error('飞星日期要按「年-月-日」填，例如 2026-11-03。');
          args.fortuneDate = fd;
        }
        const ft = String(s.fstime || '').trim();
        if (ft) args.fortuneTime = ft;
      }
    }
  }
  if (sys === 'name') {
    const mode = s.nnMode === 'generate' ? 'generate' : 'assess';
    args.action = mode;
    const surname = String(s.surname || '').trim();
    if (!surname) throw new Error('请填写姓氏。');
    args.surname = surname;
    if (mode === 'generate') {
      args.gender = s.gender || 'female';
      args.limit = Number(s.nlimit) || 6;
      args.trueSolar = s.ts !== false;
      args.lateZi = s.latezi !== false;
      if (s.hourUnknown) args.hourUnknown = true;
      const addr = String(s.addr || '').trim();
      if (addr) args.address = addr;
    } else {
      const given = String(s.givenname || '').trim();
      if (!given) throw new Error('请填写要评估的名字。');
      args.givenName = given;
      if (!date || !time) delete args.datetime;
    }
  }
  if (sys === 'chenggu') {
    // 称骨需要农历年月日时；引擎按 datetime 解析后换算
    args.datetime = `${date}T${time}`;
    if (s.latezi === false) args.lateZi = false;
  }
  const meta2 = BY_KEY[sys];
  if (meta2 && meta2.question === 'required' && !String(s.question || '').trim()) {
    throw new Error('请先填写「所问之事」——一句话即可，例如：今年是否适合换工作？');
  }
  if (['liuyao', 'meihua', 'daliuren', 'qimen', 'tarot', 'guanyin'].includes(sys)) {
    const q = String(s.question || '').trim();
    if (q) args.question = q;
  }
  if (['liuyao', 'meihua', 'daliuren', 'tarot'].includes(sys)) args.direction = s.direction || 'general';
  return args;
}

/** 把地址解析成经纬度（只查引擎内置表，不联网）；返回新 args，不改原对象 */
function withGeo(E, args) {
  const out = { ...args };
  const addr = typeof out.address === 'string' ? out.address.trim() : '';
  if (!addr) return out;
  try {
    if (typeof E.resolveAddress === 'function') {
      const g = E.resolveAddress(addr);
      if (g && typeof g.lon === 'number') {
        out.longitude = g.lon;
        out.geo = { lon: g.lon, lat: g.lat };
      }
    }
  } catch (e) { /* 解析不了就当没填出生地 */ }
  return out;
}

module.exports = {
  DIRECTIONS, ZTASKS, SHENGXIAO, SPREADS,
  today, nowHM, defaultState, buildArgs, withGeo, parseLines, needAnswers,
};
