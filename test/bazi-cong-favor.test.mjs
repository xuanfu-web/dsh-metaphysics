// 真从格的喜忌只能有一份
//
// 病：从格的喜忌与扶抑相反（从儿格喜食伤财、忌印与官杀；从杀格喜官杀财、忌比劫印）。
// 引擎原来只在病药层（engine/geju.js 的 bingyaoOf）自己反转一份，人话总结
// （engine/plain-summary.js）仍读 yongshen.favor —— 扶抑口径。于是同一张真从盘上
// 两句话并存：「从儿格，真从食伤」与「少把自己放在火、土过重的环境里」，而火正是食伤。
// 药：反转表抽成 congFavorOf(geju, dayStem)，只认真从；病药层与人话总结都调它。
//
// 假从不动：假从是「从得不干净」，行运把身扶起来反而不破格，方向上与扶抑同路。
import { buildBazi } from '../engine/bazi.js';
import { plainSummary } from '../engine/plain-summary.js';
import { congFavorOf } from '../engine/geju.js';
import { ok, eq } from './_harness.mjs';

const bazi = (year, month, day, hour, minute = 0, gender = 'male', longitude = 116.4) =>
  buildBazi({ year, month, day, hour, minute, gender, longitude, timezone: 8 });

const avoidLine = (r) => {
  const s = JSON.stringify(plainSummary(r));
  const m = s.match(/少把自己放在([^。"]*)/);
  return m ? m[1] : '';
};

// ① 没有从格、或者只有假从时，函数返回 null（一个字都不许反转）
ok('无从格时返回 null', congFavorOf([], '乙') === null);
ok('假从不反转', congFavorOf([{ kind: '从格', name: '从儿格', status: '假从' }], '乙') === null);
ok('kind 不是从格的不算', congFavorOf([{ kind: '组合', name: '从儿格', status: '真从' }], '乙') === null);

// ② 四类从格的反转方向（日主甲＝阳木：我木、生我水、我生火、我克土、克我金）
{
  const r = (name) => congFavorOf([{ kind: '从格', name, status: '真从' }], '甲');
  eq('从强格：喜印比、忌财官食伤', `${r('从强格').favor.join('')}|${r('从强格').avoid.join('')}`, '水木|土金火');
  eq('从儿格：喜食伤财、忌印与官杀', `${r('从儿格').favor.join('')}|${r('从儿格').avoid.join('')}`, '火土|水金');
  eq('从杀格：喜官杀财、忌比劫印', `${r('从杀格').favor.join('')}|${r('从杀格').avoid.join('')}`, '金土|木水');
  eq('从财格：喜财官食伤、忌比劫印', `${r('从财格').favor.join('')}|${r('从财格').avoid.join('')}`, '土金火|木水');
  eq('反转带 source 标记', r('从儿格').source, '从格反转');
}

// ③ 实测真从盘：1946-09-08 19:00 东经 121.5（丙戌 丁酉 乙酉 丙戌），从儿格/真从。
//    经度要写进来：同一钟点换到东经 116.4 会因真太阳时差变成另一组时柱（实测落从杀格假从）。
//    日主乙木，食伤为火。扶抑口径说忌火土，反转口径说忌水金 —— 纸上必须是后者。
{
  const r = bazi(1946, 9, 8, 19, 0, 'male', 121.5);
  const c = (r.frame.geju || []).find((x) => x.kind === '从格');
  eq('样本本身先钉住：1946-09-08 19:00 是从儿格真从', `${c && c.name}/${c && c.status}`, '从儿格/真从');
  const rev = congFavorOf(r.frame.geju, r.pillars.day.stem) || { favor: [], avoid: [] };
  eq('乙木从儿格反转后喜火土、忌水金', `${rev.favor.join('')}|${rev.avoid.join('')}`, '火土|水金');
  const line = avoidLine(r);
  ok('真从盘正文应忌水金', /水、金/.test(line), line);
  ok('真从盘正文不许再出现扶抑口径的火土', /火、土/.test(line) === false, line);
}

// ④ 每种真从那句都要跟着反转走，不能只对从儿格生效
{
  const samples = [[1932, 9, 12, 0], [1933, 9, 19, 0], [1933, 9, 19, 6]];
  let hit = 0;
  for (const [y, m, d, h] of samples) {
    const r = bazi(y, m, d, h);
    const c = (r.frame.geju || []).find((x) => x.kind === '从格' && x.status === '真从');
    if (!c) continue;
    hit += 1;
    const rev = congFavorOf(r.frame.geju, r.pillars.day.stem);
    const line = avoidLine(r);
    ok(`${y}-${m}-${d}T${h}（${c.name}）正文忌 ${rev.avoid[0]}${rev.avoid[1]}`, line.startsWith(`${rev.avoid[0]}、${rev.avoid[1]}`), line);
  }
  ok('真从样本至少覆盖两张', hit >= 2, `实际 ${hit} 张`);
}

// ⑤ 没有从格的盘一个字节都不许动：正文仍是 yongshen.avoid 的前两位
{
  const r = bazi(1990, 5, 12, 14, 30);
  ok('对照组先钉住：1990-05-12 14:30 没有从格', (r.frame.geju || []).some((x) => x.kind === '从格') === false);
  const avoid = r.frame.yongshen.avoid || [];
  const line = avoidLine(r);
  ok('正格盘正文仍按扶抑忌神', line.startsWith(`${avoid[0]}、${avoid[1]}`), line);
}
