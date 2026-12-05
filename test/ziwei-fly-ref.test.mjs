import { ok, eq } from './_harness.mjs';
import { buildZiwei, flyStars, flyChain, flyChains, flyComposite, FLY_TYPES } from '../engine/ziwei.js';

// 飞化链：宫干 → 四化 → 星 → 落宫 → 再化，一整套此前没有任何断言。
//
// 为什么需要：紫微的「飞星」是它和八字最不一样的地方，整个「某宫飞忌入某宫」
// 的论证都靠它。此前只测过 flyStars 返回 12 行、每行 4 条，没测过
// 「这一条飞出去之后到底落在哪一宫」——落点错了，链子照样走完，纸上照样成文。
//
// 这里做三层：
//   1. 表内自洽：每条飞化的星必须真在盘上；落宫标记必须等于该星所在的宫；
//      self 标记必须等于「落宫 === 本宫」，并与 palaces[].selfHua 双向对上。
//   2. 同干四化不重复：一个宫干不会把两颗不同的星化出同一个名目。
//   3. 链子能收：命宫四化各走一条，必须走到头（cycle / no-star / off-chart），
//      不能撞 12 步上限；路径长度与步数必须对得上。

const BRANCHES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];

const charts = [];
for (let i = 0; i < 10; i++) {
  charts.push({ y: 1984 + i, c: buildZiwei({ year: 1984 + i, month: 6, day: 15, hour: 10, minute: 0, gender: 'male' }) });
}

const starBranchIdx = (c, name) => {
  const p = c.palaces.find((x) => x.stars.some((s) => s.name === name));
  return p ? BRANCHES.indexOf(p.branch) : -1;
};

let cells = 0;
for (const { y, c } of charts) {
  const fs = flyStars(c);
  eq(`${y} 飞化十二宫齐`, fs.length, 12);
  const problems = [];
  let selfCount = 0;
  for (let i = 0; i < fs.length; i++) {
    const row = fs[i];
    const pal = c.palaces[i];
    eq(`${y} ${row.palace} 行与 palaces 同序`, row.palace, pal.palace);
    eq(`${y} ${row.palace} 行宫干与 palaces 一致`, row.stem, pal.stem);
    eq(`${y} ${row.palace} 四化四种齐`, row.flies.map((f) => f.type).join(''), FLY_TYPES.join(''));

    const used = new Set();
    for (const f of row.flies) {
      cells += 1;
      if (!f.star) { problems.push(`${row.palace}化${f.type}无星`); continue; }
      used.add(f.star);
      const b = starBranchIdx(c, f.star);
      if (b < 0) { problems.push(`${row.palace}化${f.type}星${f.star}未上盘`); continue; }
      const hit = c.palaces.find((x) => x.branch === BRANCHES[b]);
      if (f.to !== hit.palace) problems.push(`${row.palace}化${f.type}→${f.star}落${f.to}/实为${hit.palace}`);
      if (f.toBranch !== BRANCHES[b]) problems.push(`${row.palace}化${f.type}落支${f.toBranch}/实为${BRANCHES[b]}`);
      const isSelf = b === BRANCHES.indexOf(pal.branch);
      if (f.self !== isSelf) problems.push(`${row.palace}化${f.type}自化标${f.self}/实为${isSelf}`);
      const inSelfHua = (pal.selfHua || []).some((s) => s.star === f.star && s.type === f.type);
      if (inSelfHua !== isSelf) problems.push(`${row.palace}化${f.type}与 selfHua 不一致`);
      if (isSelf) selfCount += 1;
    }
    if (used.size !== 4) problems.push(`${row.palace}(${row.stem})四化星重复：${[...used].join('/')}`);
  }
  eq(`${y} 宫干自化条数与 selfHua 总数一致`, selfCount, c.palaces.reduce((n, p) => n + (p.selfHua || []).length, 0));
  ok(`${y} 十盘飞化逐格自洽`, problems.length === 0, problems.slice(0, 6).join(' '));
}
eq('飞化总格数（十盘 × 十二宫 × 四化）', cells, 480);

// 链子：命宫四化各一条
for (const { y, c } of charts) {
  const chains = flyChains(c, { from: '命宫' });
  const problems = [];
  for (const t of FLY_TYPES) {
    const ch = chains[t];
    if (!ch || !ch.steps.length) { problems.push(`化${t}链为空`); continue; }
    if (ch.ended === 'max') problems.push(`化${t}走满上限：${ch.path.join('→')}`);
    if (ch.path.length !== ch.steps.length + 1) problems.push(`化${t}path长度${ch.path.length}/步数${ch.steps.length}`);
    if (ch.path[0] !== '命宫') problems.push(`化${t}起点不是命宫`);
    if (ch.steps.some((s) => !s.to)) problems.push(`化${t}有落点为空`);
  }
  ok(`${y} 命宫四条飞链都能走到头`, problems.length === 0, problems.join(' '));
}

// 单链：指定起点与化别，返回同名结构
{
  const c = buildZiwei({ year: 1990, month: 5, day: 12, hour: 14, minute: 30, gender: 'female' });
  const ch = flyChain(c, { from: '命宫', type: '忌' });
  ok('单链返回起点为命宫', ch && ch.path[0] === '命宫');
  ok('单链 ended 取值合法', !!ch && ['cycle', 'no-star', 'off-chart', 'max'].includes(ch.ended), ch && ch.ended);
  ok('单链 steps 非空', !!ch && ch.steps.length > 0);
  const ch2 = flyChain(c, { from: '不存在的宫' });
  ok('起点认不出时返回 null，不退回第一宫', ch2 === null, JSON.stringify(ch2 && ch2.from));
  ok('起点写「父母宫」与写「父母」等价', flyChain(c, { from: '父母宫' })?.path.join('→') === flyChain(c, { from: '父母' })?.path.join('→'));
  const byBranch = c.palaces.find((p) => p.branch === '辰');
  ok('起点可以直接给地支', flyChain(c, { from: '辰' })?.from === byBranch.palace, flyChain(c, { from: '辰' })?.from);
  ok('三方四正复合也认地支起点', !!flyComposite(c, { from: '辰' }) && flyComposite(c, { from: '辰' }).from === byBranch.palace);
  ok('三方四正起点认不出时返回 null', flyComposite(c, { from: '不存在的宫' }) === null);
}

// 生年四化与宫干自化是两张表：生年走岁干，自化走各宫宫干。四条、且不因宫干重复。
{
  const c = buildZiwei({ year: 1990, month: 5, day: 12, hour: 14, minute: 30, gender: 'female' });
  const natal = [];
  for (const p of c.palaces) for (const s of p.stars) if (s.mutagen) natal.push(`${s.name}${s.mutagen}`);
  eq('生年四化四条', natal.length, 4);
  eq('生年四化不重复', new Set(natal.map((x) => x.slice(0, -1))).size, 4);
  ok('生年四化在禄权科忌之内', natal.every((x) => FLY_TYPES.includes(x.slice(-1))), natal.join(' '));
}

