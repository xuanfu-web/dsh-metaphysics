// 对话里的「命理问题先排盘」入口：运行时 skill。
//
// 背景：工具描述只在工具清单里，模型凭记忆回答时不会去看它。注册一个运行时 skill，
// 名字与一句话会随 skill 目录进每一轮上下文，模型才知道「问命理先调 metaphysics_chart」。
//
// 四条要钉住的：
//   ① 宿主给了 skills 服务就必须注册，且描述的落点是 metaphysics_chart 而不是「知识库」；
//   ② 拿服务必须走 ctx.inject(['skills'], …)——cordis 的服务要注入才拿得到，
//      直接读 ctx.skills 是 undefined（第一版就这么静默失败了一次）；
//   ③ 宿主没给（老版本）时不能抛、不能让插件加载失败——它不在 inject 里；
//   ④ skill 内容只放路由与调用顺序，不塞命理知识（塞了就是两套口径）。
import fs from 'node:fs';
import { ok } from './_harness.mjs';
import { apply } from '../index.js';

const SRC = fs.readFileSync(new URL('../index.js', import.meta.url), 'utf8');

function makeCtx({ withSkills }) {
  const seen = { tools: [], skills: [], effects: 0, injects: [] };
  const skills = { register: (s) => { seen.skills.push(s); return () => {}; } };
  const ctx = {
    tools: { register: (d) => { seen.tools.push(d); return () => {}; } },
    effect: (fn) => { seen.effects += 1; const d = fn(); return typeof d === 'function' ? d : () => {}; },
    // cordis 的 ctx.inject(names, cb)：服务在就调 cb(带该服务的 ctx)，不在就等（这里等价于不调）
    inject: (names, cb) => {
      seen.injects.push(names.join(','));
      if (withSkills && names.includes('skills')) {
        cb({ skills, effect: (fn) => { const d = fn(); return typeof d === 'function' ? d : () => {}; } });
      }
    },
  };
  return { ctx, seen };
}

const { ctx, seen } = makeCtx({ withSkills: true });
apply(ctx);
ok('注册顺序里多了一个 skill', seen.skills.length === 1, String(seen.skills.length));
ok('拿 skills 服务走的是 ctx.inject', seen.injects.includes('skills'), seen.injects.join('|'));
const sk = seen.skills[0] || {};
ok('source 是字符串（载入时 validateDefinition 会校验它）', typeof sk.source === 'string' && sk.source.length > 0, String(sk.source));
ok('skill 名字是 kebab-case（宿主 SKILL_NAME 要求）', /^[a-z][a-z0-9-]*$/.test(String(sk.name)), String(sk.name));
ok('描述落在 metaphysics_chart 上', /metaphysics_chart/.test(String(sk.description)));
ok('描述里写着「先排盘再答」', /先调|先排盘/.test(String(sk.description)));
ok('描述列出了体系（八字/紫微/六爻/塔罗）',
  ['八字', '紫微', '六爻', '塔罗'].every((k) => String(sk.description).includes(k)));
ok('内容里给了 handle 追问法', /handle/.test(String(sk.content || '')));
ok('内容里给了 revise 一句话改参', /revise/.test(String(sk.content || '')));
ok('内容里给了 hourUnknown 三柱', /hourUnknown/.test(String(sk.content || '')));
ok('内容里指向 metaphysics_quote 查原文', /metaphysics_quote/.test(String(sk.content || '')));
ok('内容里指向 metaphysics_help 查参数', /metaphysics_help/.test(String(sk.content || '')));

// ② 老宿主没有 skills 服务：不抛、工具照常注册
let threw = null;
const bare = makeCtx({ withSkills: false });
try { apply(bare.ctx); } catch (e) { threw = e; }
ok('宿主没有 skills 服务时不抛', threw === null, threw && threw.message);
ok('没有 skills 服务时一个 skill 都不注册', bare.seen.skills.length === 0);
ok('没有 skills 服务时工具照常注册', bare.seen.tools.length === 3, String(bare.seen.tools.length));
ok('skills 不在 inject 里（否则老宿主会让整个插件加载失败）',
  /export const inject = \['tools'\];/.test(SRC));
ok('不是直接读 ctx.skills（那样拿不到服务）', !/=\s*ctx\.skills\b/.test(SRC));

// ③ 只放路由，不塞知识
ok('skill 内容里没有具体命理结论（不写死格局名）',
  !/月劫格|正官格|七杀格|化禄|化权/.test(String(sk.content || '')));
ok('注册走 ctx.effect（插件卸载时能撤）', /skillsCtx\.effect\(\(\) => skillsCtx\.skills\.register\(SKILL_DEF\)\)/.test(SRC));
