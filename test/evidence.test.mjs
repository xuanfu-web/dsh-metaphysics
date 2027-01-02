// 解析的"依据"：命盘类维度必须列出引用的盘面事实，且两种渲染路径都要带上。
//
// 目标不是好看，而是可核对——用户看到"你适合土金水"时，能立刻看到"喜土金水 / 忌火木 / 月令巳火"
// 这些原始事实；模型引用时也不会凭空加戏。
import fs from 'node:fs';
import vm from 'node:vm';
import { compute, interpretText } from '../engine/index.js';
import { ok, withoutSignature } from './_harness.mjs';

const BZ = compute({
  system: 'bazi', datetime: '1990-05-12T14:30', gender: 'male',
  address: '河北石家庄', withInterpret: true, question: '今年适合换工作吗', direction: 'career',
});
const ZW = compute({
  system: 'ziwei', datetime: '1996-01-19T07:31', gender: 'male',
  address: '安徽池州', withInterpret: true,
});

const dimsOf = (r) => (r.interpret && r.interpret.dimensions) || [];

// ── ① 八字：五维都有依据 ───────────────────────────────────
const bzDims = dimsOf(BZ);
ok('八字解析仍是五维', bzDims.length === 5, String(bzDims.length));
for (const d of bzDims) {
  ok(`八字·${d.label} 有依据`, Array.isArray(d.evidence) && d.evidence.length >= 2, (d.evidence || []).join('；'));
}
// 依据必须是真的盘面事实：日主、喜忌、大运都在
const bzAll = bzDims.flatMap((d) => d.evidence || []).join('｜');
ok('八字依据含日主', /日主\s*\S/.test(bzAll), bzAll.slice(0, 40));
ok('八字依据含喜忌', /喜 .*忌/.test(bzAll), bzAll.slice(0, 60));
ok('八字依据含大运或流年', /大运|流年/.test(bzAll));

// ── ② 紫微：五维都有依据 ───────────────────────────────────
const zwDims = dimsOf(ZW);
ok('紫微解析仍是五维', zwDims.length === 5, String(zwDims.length));
for (const d of zwDims) {
  ok(`紫微·${d.label} 有依据`, Array.isArray(d.evidence) && d.evidence.length >= 2, (d.evidence || []).join('；'));
}
const zwAll = zwDims.flatMap((d) => d.evidence || []).join('｜');
ok('紫微依据含命宫主星', /命宫\s*\S/.test(zwAll), zwAll.slice(0, 40));
ok('紫微依据含宫位主星', /官禄|夫妻宫|疾厄宫/.test(zwAll));

// ── ②b 卦象/牌阵类：同样五维都有依据（取象依据 = 卦面/牌面事实）──
const DIVINATION = [
  ['六爻', { system: 'liuyao', lines: [7, 8, 9, 6, 7, 8], question: '这件事能成吗', direction: 'general' }],
  ['梅花', { system: 'meihua', mode: 'time', datetime: '2026-03-03T08:00' }],
  ['大六壬', { system: 'daliuren', datetime: '2026-10-24T11:43' }],
  ['塔罗', { system: 'tarot', count: 3, seed: 9, question: '要不要接这份工作', direction: 'general' }],
];
for (const [label, args] of DIVINATION) {
  const r = compute({ ...args, withInterpret: true });
  const dims = (r.interpret && r.interpret.dimensions) || [];
  ok(`${label}：五维都有依据`, dims.length === 5 && dims.every((d) => Array.isArray(d.evidence) && d.evidence.length >= 2),
    dims.map((d) => (d.evidence || []).length).join(','));
  ok(`${label}：文本带依据行`, (interpretText(r.interpret).match(/\n　依据：/g) || []).length === 5);
  ok(`${label}：依据无未定义值`, !/undefined|NaN/.test(JSON.stringify(dims)));
}

// ── ③ 文本渲染带「依据」行 ─────────────────────────────────
const txt = interpretText(BZ.interpret);
// 用「缩进 + 依据」定位维度下的依据行，避免把「格局依据」这个 section 标题算进来
const evLines = (txt.match(/\n　依据：/g) || []).length;
ok('interpretText 输出依据行', evLines === 5, String(evLines));
ok('依据行不夹 undefined', !/undefined/.test(txt));

// ── ④ 面板渲染：有 mp-it-dev 且内容被转义 ───────────────────
const sandbox = { window: {}, console };
vm.runInNewContext(fs.readFileSync(new URL('../src/panel-kit.js', import.meta.url), 'utf8'), sandbox, { filename: 'panel-kit.js' });
const PP = sandbox.window.__PP;
const html = PP.interpretHTML(BZ.interpret);
// 依据从「一行灰字」升级成可展开的证据卡：每个维度一张，默认收起
ok('面板渲染出依据卡', (html.match(/mp-it-ev"/g) || []).length === 5, String((html.match(/mp-it-ev"/g) || []).length));
ok('依据卡带「依据」标签与条数', html.includes('依据 · ') && html.includes('条盘面事实'));
ok('依据卡写明技法', html.includes('技法：'));
ok('依据卡默认收起（details 无 open）', !/<details class="mp-it-ev" open/.test(html));

// 转义：人为塞一条带标签的依据
const evil = JSON.parse(JSON.stringify(BZ.interpret));
evil.dimensions[0].evidence = ['<img src=x onerror=alert(1)>'];
const evilHtml = PP.interpretHTML(evil);
ok('依据内容被转义', !/<img/i.test(withoutSignature(evilHtml)) && evilHtml.includes('&lt;img'));

// ── ⑤ 解析生成失败：不能只剩一个空壳 ───────────────────────
// 用一个"读任何属性都抛错"的代理，逼 builder 走 catch 分支
const { interpret } = await import('../engine/interpret.js');
const bomb = new Proxy({}, {
  get(_t, key) {
    if (key === 'system') return 'bazi';
    if (key === 'then') return undefined;
    throw new Error('模拟 builder 崩溃');
  },
});
const failed = interpret(bomb);
ok('builder 异常被兜住且带 error', !!failed && !!failed.error, failed && failed.error);
const failText = interpretText(failed);
ok('文本渲染标出解析失败', /解析生成失败/.test(failText), failText.split('\n')[0]);
const failHtml = PP.interpretHTML(failed);
ok('面板渲染出失败提示', /mp-it-err/.test(failHtml) && /这次没生出来/.test(failHtml));
ok('用户侧不出现技术性说法', !/解析生成失败/.test(failHtml) && !/⚠/.test(failHtml), failHtml.slice(0, 160));
ok('失败提示带可报的编号', !!failed.errorId && new RegExp('编号 ' + failed.errorId).test(failHtml), String(failed.errorId));
ok('用户视图不露错误原文', !failHtml.includes(failed.error), failed.error);
ok('同一句错误永远同一个编号', interpret(bomb).errorId === failed.errorId);
ok('失败提示里的错误被转义', !/<img/i.test(withoutSignature(PP.interpretHTML({ ...failed, error: '<img src=x>' }))));
