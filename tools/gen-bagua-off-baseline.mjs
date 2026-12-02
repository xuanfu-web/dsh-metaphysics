// 生成 B3-10 的 off 对拍基线：用 B0-1 冻结树（D:\玄学\base-frozen）算 50 组固定参数，
// 结果存成 fixture；此后测试只与这份 fixture 比，不再依赖外部目录（换机器同样可跑）。
//
// 用法：node tools/gen-bagua-off-baseline.mjs [基线树目录]
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const baseDir = process.argv[2] || path.resolve(root, '..', 'base-frozen');
const baselineUrl = pathToFileURL(path.join(baseDir, 'engine', 'index.js')).href;
const { compute } = await import(baselineUrl);

/** 50 组固定参数：覆盖八字/紫微/六爻/梅花/塔罗/黄历/择日/风水/起名/合盘/趋势等，全都不带 bagua 参数 */
export const CASES = [
  { system: 'bazi', datetime: '1997-09-19T08:00', gender: 'male', address: '北京' },
  { system: 'bazi', datetime: '1990-05-12T14:30', gender: 'female', address: '石家庄' },
  { system: 'bazi', datetime: '1988-01-02T23:30', gender: 'male', address: '上海' },
  { system: 'bazi', datetime: '2000-02-29T06:15', gender: 'female', longitude: 120.3 },
  { system: 'bazi', datetime: '1975-12-31T22:00', gender: 'male', address: '乌鲁木齐' },
  { system: 'bazi', datetime: '1997-09-19T12:00', gender: 'male', address: '北京', hourUnknown: true },
  { system: 'bazi', datetime: '1993-07-07T09:20', gender: 'female', address: '广州', lateZi: true },
  { system: 'bazi', datetime: '1985-11-11T11:11', gender: 'male', address: '成都', trueSolar: false },
  { system: 'bazi', datetime: '2001-04-05T18:45', gender: 'female', address: '哈尔滨', dst: false },
  { system: 'bazi', datetime: '1960-06-06T06:06', gender: 'male', address: '西安' },
  { system: 'ziwei', datetime: '1997-09-19T08:00', gender: 'male', address: '北京', asOf: '2026-01-01' },
  { system: 'ziwei', datetime: '1990-05-12T14:30', gender: 'female', address: '石家庄', asOf: '2026-01-01' },
  { system: 'ziwei', datetime: '1988-03-03T03:03', gender: 'male', address: '杭州', asOf: '2026-01-01' },
  { system: 'ziwei', datetime: '1970-10-10T19:00', gender: 'female', address: '南京', asOf: '2026-01-01' },
  { system: 'ziwei', datetime: '2005-08-08T08:08', gender: 'male', address: '武汉', asOf: '2026-01-01' },
  { system: 'liuyao', lines: [9, 7, 7, 8, 6, 8], datetime: '2026-03-03T10:00', question: '这次跳槽能成吗' },
  { system: 'liuyao', lines: [7, 8, 9, 6, 7, 8], datetime: '2026-03-03T10:00', question: '官司结果' },
  { system: 'liuyao', lines: [7, 7, 8, 8, 9, 6], datetime: '2026-03-03T10:00', question: '买房时机' },
  { system: 'meihua', mode: 'time', datetime: '2026-01-01T12:00' },
  { system: 'meihua', mode: 'number', upper: 17, lower: 29 },
  { system: 'tarot', spread: 'three', count: 3, seed: 42, question: '感情走向', asOf: '2026-01-01' },
  { system: 'tarot', spread: 'one', count: 1, seed: 7, asOf: '2026-01-01' },
  { system: 'almanac', datetime: '2026-02-17' },
  { system: 'almanac', datetime: '2027-06-01' },
  { system: 'zeri', task: '开业', startDate: '2026-03-01', days: 20 },
  { system: 'zeri', task: '搬家入宅', startDate: '2026-09-09', days: 15 },
  { system: 'chenggu', datetime: '1997-09-19', gender: 'male', hour: 8 },
  { system: 'xiaoliuren', mode: 'time', datetime: '2026-05-05T05:05' },
  { system: 'xiaoliuren', mode: 'number', num1: 3, num2: 8, num3: 17 },
  { system: 'star', datetime: '2026-11-24' },
  { system: 'numerology', datetime: '1997-09-19' },
  { system: 'mbti', answers: [3, 4, 2, 5, 1, 3, 4, 2, 5, 4, 3, 2, 1, 5, 4, 3, 2, 4, 5, 1, 3, 2, 4, 5] },
  { system: 'constitution', answers: Array.from({ length: 45 }, (_, i) => (i % 5) + 1) },
  { system: 'wuyunliuqi', datetime: '2026-03-03' },
  { system: 'taiyi', datetime: '2026-03-03' },
  { system: 'trend', datetime: '1997-09-19T08:00', gender: 'male', address: '北京', toAge: 40 },
  { system: 'fengshui', action: 'natal', datetime: '1997-09-19T08:00', gender: 'male', sitting: '子', facing: '午', fortuneYear: 2026 },
  { system: 'fengshui', action: 'xuankong', datetime: '2020-06-06T10:00', sitting: '壬', facing: '丙', period: 9 },
  { system: 'name', action: 'generate', surname: '欧阳', year: 2026, month: 3, day: 3, hour: 9 },
  { system: 'name', action: 'assess', surname: '李', givenName: '慕白' },
  { system: 'convert', mode: 'solar2lunar', datetime: '2026-11-24' },
  { system: 'convert', mode: 'lunar2solar', lunarYear: 2026, lunarMonth: 10, lunarDay: 5 },
  { system: 'daliuren', datetime: '2026-03-03T09:00', question: '合作能不能谈成' },
  { system: 'daliuren', datetime: '2025-07-07T15:30', question: '要不要搬家' },
  { system: 'qimen', datetime: '2026-03-03T09:00' },
  { system: 'qimen', datetime: '2025-12-12T21:00', juMethod: 'chaibu' },
  { system: 'hepan', chart: 'bazi', datetime: '1997-09-19T08:00', gender: 'male', address: '北京', partner: { datetime: '1998-05-20T10:30', gender: 'female', address: '上海' } },
  { system: 'hepan', chart: 'ziwei', datetime: '1990-05-12T14:30', gender: 'female', address: '石家庄', partner: { datetime: '1988-09-09T08:00', gender: 'male', address: '北京' } },
  { system: 'qian', datetime: '2026-11-24T09:00', seed: 11 },
  { system: 'guanyin', no: 33 },
];

/** 去掉每次都会变、且与取象层无关的字段（句柄/版本号），并把「当日时分」抹成日期 */
function stable(result) {
  const clone = JSON.parse(JSON.stringify(result));
  delete clone.handle;
  delete clone.shortId;
  delete clone.revision;
  const dateOnly = (s) => (typeof s === 'string' ? s.replace(/^(\d{4}-\d{2}-\d{2})[ T]\d{2}:\d{2}(:\d{2})?/, '$1') : s);
  if (clone.castAt) clone.castAt = dateOnly(clone.castAt);
  // 儒略日的最后几位是浮点噪声（迭代求解的收敛次序不同就会差 1e-10），按 1e-6 天（≈0.1 秒）取整
  const roundJd = (node) => {
    if (!node || typeof node !== 'object') return;
    for (const key of Object.keys(node)) {
      const v = node[key];
      if (typeof v === 'number' && /Jd$/.test(key)) node[key] = Math.round(v * 1e6) / 1e6;
      else if (v && typeof v === 'object') roundJd(v);
    }
  };
  roundJd(clone);
  if (clone.flow && clone.flow.asOf && clone.flow.asOf.solar) clone.flow.asOf.solar = dateOnly(clone.flow.asOf.solar);
  return clone;
}

const out = CASES.map((args, i) => {
  let result;
  let error = null;
  try {
    result = stable(compute({ ...args }));
  } catch (e) {
    error = String((e && (e.code || e.message)) || e).slice(0, 80);
  }
  return { i, args, error, result };
});

const file = path.join(root, 'test', 'fixtures', 'bagua', 'off-baseline.json');
fs.writeFileSync(file, `${JSON.stringify({ source: 'base-frozen', count: out.length, cases: out }, null, 1)}\n`, 'utf8');
const failed = out.filter((x) => x.error).length;
console.log(`written: ${file}（${out.length} 组，基线里报错 ${failed} 组）`);
if (failed) console.log(out.filter((x) => x.error).map((x) => `  #${x.i} ${x.args.system}: ${x.error}`).join('\n'));
