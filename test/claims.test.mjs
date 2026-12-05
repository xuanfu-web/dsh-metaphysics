// claim 层：依据版与断语版共用同一组判断，只换表达。
// 这里钉三类义务——结构必填、event 必须有窗口、断语里不许混术语。
import { ok, eq } from './_harness.mjs';
import * as Engine from '../engine/index.js';
import {
  SYSTEMS, DOMAINS, LEVELS, EDITIONS, PLAIN_BLACKLIST,
  plainViolations, validateClaim, normalizeClaim, claimFromJudge, claimsFromSeven,
  mergeClaims, auditClaims,
} from '../engine/claims.js';

// —— 词表本身 ——
ok('system 只有三种', SYSTEMS.join(',') === 'bazi,ziwei,cross');
ok('domain 覆盖七件事', DOMAINS.includes('love') && DOMAINS.includes('children') && DOMAINS.includes('study'));
eq('level 三档', LEVELS.join(','), 'structure,image,event');
eq('edition 两版', EDITIONS.join(','), 'evidence,plain');
ok('黑名单收了「四化」', PLAIN_BLACKLIST.includes('四化'));
ok('黑名单收了「三方四正」', PLAIN_BLACKLIST.includes('三方四正'));
ok('黑名单没收「事业」这类章节标签', !PLAIN_BLACKLIST.includes('事业'));

// —— 断语违规检测 ——
eq('「依据四化」两个词都命中', plainViolations('依据四化判断').join(','), '依据,四化');
eq('章节标签不算违规', plainViolations('事业与财运都还行').length, 0);
eq('「十年」被摘掉但「大限」留下', plainViolations('这十年大限走得紧').join(','), '大限');
eq('「关系」不误伤，但「命宫」照抓', plainViolations('关系落在命宫').join(','), '命宫');
eq('空串返回空', plainViolations('').length, 0);
eq('非字符串返回空', plainViolations(null).length, 0);

// —— 结构义务 ——
const base = {
  id: 'bazi.judge.P3', system: 'bazi', domain: 'love', level: 'structure',
  title: '关系不薄，卡在节奏', plain: '你不是没人要，是节奏对不上',
  source: [{ type: 'judge', ref: 'P3' }],
};
const v = validateClaim(base);
ok('完整的 structure claim 通过', v.ok, v.errors.join('；'));
eq('通过的 claim 没有 warnings', v.warnings.length, 0);

eq('缺 id 报错', validateClaim({ ...base, id: '' }).errors.includes('缺 id'), true);
eq('system 非法报错', validateClaim({ ...base, system: 'liuyao' }).errors[0].includes('system 非法'), true);
eq('domain 非法报错', validateClaim({ ...base, domain: 'money' }).errors[0].includes('domain 非法'), true);
eq('level 非法报错', validateClaim({ ...base, level: 'event2' }).errors[0].includes('level 非法'), true);
eq('plain 空白报错', validateClaim({ ...base, plain: '   ' }).errors.includes('缺 plain'), true);
eq('source 为空报错（不编造来源）', validateClaim({ ...base, source: [] }).errors.includes('source 为空：不编造来源'), true);

// —— event 级：没有窗口就不许说「哪一年」——
const ev = { ...base, id: 'bazi.event.1', level: 'event', confidence: 72 };
ok('event 缺窗口报错', validateClaim(ev).errors.some((e) => e.includes('应期窗口')), validateClaim(ev).errors.join('；'));
ok('event 给了 window 就通过', validateClaim({ ...ev, window: { primary: 2030, range: [2029, 2031] } }).ok);
const lowConf = validateClaim({ ...ev, confidence: 55, window: { primary: 2030 } });
ok('event 置信度 < 60 报错并要求降级', lowConf.errors.some((e) => e.includes('置信度过低')), lowConf.errors.join('；'));
eq('structure 级不受置信度门槛限制', validateClaim({ ...base, confidence: 40 }).ok, true);

// —— 黑名单默认只警告，strictPlain 才拦 ——
const dirty = { ...base, plain: '依据四化看，关系在命宫' };
eq('默认只给 warning', validateClaim(dirty).ok, true);
ok('warning 说清命中了哪些词', validateClaim(dirty).warnings[0].includes('四化'));
eq('strictPlain 下升级为错', validateClaim(dirty, { strictPlain: true }).ok, false);

// —— normalizeClaim 只补默认，不改已有 ——
const filled = normalizeClaim({ id: 'x', title: 't', plain: 'p' });
eq('补 system', filled.system, 'bazi');
eq('补 domain', filled.domain, 'other');
eq('edition 是数组（mergeClaims 依赖这个形状）', Array.isArray(filled.edition), true);
eq('原字段不被改写', normalizeClaim({ ...base, system: 'ziwei' }).system, 'ziwei');

// —— 七件事 → claim ——
const judge = {
  p: 'P3', title: '关系不薄，卡在节奏与边界', sub: '夫妻宫自有根',
  body: '你不是没人要，是节奏对不上', ev: '配偶星有力但被合', conf: 85,
};
const c1 = claimFromJudge(judge);
eq('P3 映射到 love', c1.domain, 'love');
eq('判断级 claim 没有窗口要求', c1.level, 'structure');
eq('ev 进 evidence', c1.evidence.length, 2);
eq('conf 原样带过来', c1.confidence, 85);
// M2：id 改成 `${plateId}.judge.${n}`，n 取 P 编号（这里没有 plate 上下文，默认 bazi）
eq('id 带 P 编号', c1.id, 'bazi.judge.3');
eq('没有 title 的条目返回 null', claimFromJudge({ p: 'P1' }), null);
eq('P7 映到 children', claimFromJudge({ ...judge, p: 'P7' }).domain, 'children');
eq('未知编号落 other', claimFromJudge({ ...judge, p: 'P9' }).domain, 'other');

// 整版：拿真盘的七件事走一圈
const r = Engine.compute({ system: 'bazi', datetime: '1990-05-12T14:30', gender: 'male', trueSolar: true });
const fr = Engine.buildFullRead(r, {});
const sevenPlate = fr.plates.find((p) => p.id === 'seven');
const claims = claimsFromSeven(sevenPlate, { system: 'bazi' });
eq('七件事编译出 7 条', claims.length, 7);
ok('全部通过结构校验', claims.every((c) => validateClaim(c).ok), claims.filter((c) => !validateClaim(c).ok).map((c) => c.id).join(','));
eq('domain 不重复（七件事各管一件事）', new Set(claims.map((c) => c.domain)).size, 7);

// —— 合并 ——
const a = { ...base, evidence: ['e1'] };
const b = { ...base, evidence: ['e2'], confidence: 90 };
const merged = mergeClaims([a, b]);
eq('同 domain+level+title 合成一条', merged.length, 1);
eq('evidence 取并集', merged[0].evidence.length, 2);
eq('置信度取高者', merged[0].confidence, 90);
eq('不同 domain 不合并', mergeClaims([a, { ...b, domain: 'career' }]).length, 2);

// —— 体检 ——
const rep = auditClaims([base, dirty]);
eq('体检统计 total', rep.total, 2);
eq('两条都过结构校验', rep.passed, 2);
ok('体检数出断语命中术语的条数', rep.withPlainHits === 1, `withPlainHits=${rep.withPlainHits}`);
