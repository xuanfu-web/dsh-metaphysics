// 层 B 命中率算法：合成盘先钉死算法，再谈真实事实。
//
// 这批断言的作用不是「证明盘准」，是「证明这个度量本身没算错」——
// 分母、去重、排名口径、吉凶不参与排名，四条任意一条错了，真实数据接进来也是错的。
import { ok, eq } from './_harness.mjs';
import {
  motionOf, rankRows, scoreCase, aggregate, normalizeFact, FACT_KINDS, CERTAINTIES,
} from '../tools/accuracy-layerb.mjs';
import { auditCase } from '../tools/accuracy-audit.mjs';
import { compute } from '../engine/index.js';

const row = (year, tier, relations = []) => ({ year, tier, relations, theme: '' });

// ── ① 动象强度：冲 > 刑/害/破 > 合，吉凶只取绝对值 ─────────────
{
  eq('冲比刑重', motionOf(row(2020, '平', ['冲酉'])) > motionOf(row(2020, '平', ['刑酉'])), true);
  eq('刑比合重', motionOf(row(2020, '平', ['刑酉'])) > motionOf(row(2020, '平', ['合酉'])), true);
  eq('无关系时大吉与大忌同权', motionOf(row(2020, '大吉')) === motionOf(row(2020, '大忌')), true);
  eq('无事之年的动象为 0', motionOf(row(2020, '平')), 0);
  eq('关系多比关系少强', motionOf(row(2020, '平', ['冲酉', '刑丑', '合巳'])) > motionOf(row(2020, '平', ['冲酉'])), true);
}

// ── ② 排名：同分看年份，跨机可复现 ────────────────────────────
{
  const ranked = rankRows([row(2022, '平'), row(2021, '平'), row(2020, '平', ['冲子'])]);
  eq('排名按强度，不受输入顺序影响', ranked.map((r) => r.year), [2020, 2021, 2022]);
  eq('rank 从 1 起连续', ranked.map((r) => r.rank), [1, 2, 3]);
  eq('非法年份被丢掉', rankRows([{ year: 1800, tier: '平' }, { year: 'x' }]).length, 0);
}

// ── ③ 事实规范化：不认识的类别落 other，不删事实 ──────────────
{
  eq('类别不认识落 other', normalizeFact({ year: 2020, kind: '升职' }).kind, 'other');
  eq('certainty 缺省为 unverified', normalizeFact({ year: 2020 }).certainty, 'unverified');
  eq('年份越界丢弃', normalizeFact({ year: 2101 }), null);
  eq('事实类别清单没被改写', FACT_KINDS.length, 6);
  eq('certainty 三档固定', CERTAINTIES.join(','), 'confirmed,approx,unverified');
}

// ── ④ 命中：分母只数进榜的事实 ───────────────────────────────
{
  const rows = [row(2021, '平', ['冲子']), row(2022, '平', ['合丑']), row(2023, '平'), row(2024, '平')];
  // 2021 排第一（冲），2022 第二（合），2023/2024 并列第三（0 分，按年份）
  const s = scoreCase(rows, [
    { year: 2021, kind: 'career', certainty: 'confirmed' },
    { year: 2022, kind: 'love', certainty: 'confirmed' },
    { year: 2023, kind: 'wealth', certainty: 'unverified' },
  ]);
  eq('事实条数含 unverified', s.facts, 3);
  eq('进榜事实数只算非 unverified', s.ranked, 2);
  eq('hit@1 只数第一名', s.hits1, 1);
  eq('hit@1 比例按进榜分母', s.hit1, 0.5);
  eq('unverified 那条即使排第一也不进分母', s.hits1, 1);
  eq('随机基线 = 1/年数', s.baseline, 0.25);
}

// ── ⑤ 分母为 0 一个字都不出 ──────────────────────────────────
{
  const s = scoreCase([row(2021, '平', ['冲子'])], []);
  eq('没有事实时 hit@1 为空', s.hit1, null);
  eq('没有事实时 MRR 为空', s.mrr, null);
  eq('没有事实时不伪造 baseline 之外的数字', s.ranked, 0);

  const bare = scoreCase([], [{ year: 2021, certainty: 'confirmed', kind: 'career' }]);
  eq('没有年份榜时事实进 unranked', bare.unranked, [2021]);
  eq('全部未进榜时 hit@1 为空', bare.hit1, null);
  eq('分母 0 时 aggregate 不出数', aggregate([{ id: 'X', ...bare }]).confirmed.hit1, null);
}

// ── ⑥ 汇总：confirmed 与 approx 分开，不混成一个命中率 ────────
{
  const rows = [row(2021, '平', ['冲子']), row(2022, '平', ['合丑']), row(2023, '平')];
  const a = scoreCase(rows, [{ year: 2021, kind: 'career', certainty: 'confirmed' }]);
  const b = scoreCase(rows, [{ year: 2023, kind: 'move', certainty: 'approx' }]);
  const agg = aggregate([{ id: 'A', ...a }, { id: 'B', ...b }]);
  eq('confirmed 只统计自己那一档', agg.confirmed.n, 1);
  eq('approx 单列', agg.approx.n, 1);
  eq('confirmed hit@1', agg.confirmed.hit1, 1);
  eq('approx 不污染 confirmed 命中率', agg.confirmed.hit1, 1);
  eq('有事实的盘数按盘算', agg.casesWithFacts, 2);
}

// ── ⑦ 接进稽核：真实盘 + 合成事实，端到端走一遍 ──────────────
{
  const base = { id: 'L01', birth: { datetime: '1990-05-12T14:30', gender: 'male', place: '上海' } };
  const noFacts = auditCase(base, { nowYear: 2026 });
  eq('没有事实时层 B 分母为 0', noFacts.layerB.ranked, 0);
  eq('没有事实时不出 hit@1', noFacts.layerB.hit1, null);

  // 从同一张「过去十年」盘里取榜首，再当事实喂回去：只验「拿榜首必中」这条链路
  // 有没有接错（不是真事实，所以只断言 hit@1 === 1）。
  const rp = compute({ ...base.birth, system: 'bazi', verifyPast: 10, asOf: '2026-06-01T12:00' });
  const pastRows = (rp.past && rp.past.rows) || [];
  const topYear = rankRows(pastRows)[0].year;
  const withFacts = auditCase({
    ...base,
    facts: [{ year: topYear, kind: 'career', certainty: 'confirmed' }],
  }, { nowYear: 2026 });
  eq('榜首年份喂回去必中 hit@1', withFacts.layerB.hit1, 1);
  eq('层 B 只排过去十年，不把未来排进来', withFacts.layerB.years, 10);
  ok('过去十年都早于基准年', pastRows.every((r) => r.year < 2026), pastRows.map((r) => r.year).join(','));

  const bad = auditCase({ ...base, facts: [{ year: 0, kind: 'career', certainty: 'confirmed' }] }, { nowYear: 2026 });
  eq('非法年份的事实不制造命中', bad.layerB.ranked, 0);
}
