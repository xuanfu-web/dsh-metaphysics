// 引文库检索工具（metaphysics_quote）
//
// 为什么单独做工具而不是预注入：全库 497 条 · 71 部，整本塞进上下文没人读得完，
// 「哪本书这么说的」只在需要出处时才有用。这组断言守三件事：
//   ① 工具真的挂在会话里，参数齐全，能查到原文与出处；
//   ② 书名过滤、条数上限、works 书目都按说的做，不许「说了 limit 2 却给 5 条」；
//   ③ 只查引文、不排盘——它不该在背后偷偷调 compute。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ok } from './_harness.mjs';
import * as plugin from '../index.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = fs.readFileSync(path.join(root, 'index.js'), 'utf8');

function loadTools() {
  const tools = [];
  const ctx = {
    tools: { register: (d) => { tools.push(d); return () => {}; } },
    effect: (fn) => { const d = fn(); return typeof d === 'function' ? d : () => {}; },
  };
  plugin.apply(ctx, {});
  return tools;
}

const tools = loadTools();
const quote = tools.find((t) => t.name === 'metaphysics_quote');

ok('工具已注册进会话', !!quote);
ok('三个工具并列（chart / help / quote）',
  ['metaphysics_chart', 'metaphysics_help', 'metaphysics_quote'].every((n) => tools.some((t) => t.name === n)),
  tools.map((t) => t.name).join(','));

const props = (quote && quote.parameters && quote.parameters.properties) || {};
ok('参数齐全（query / book / limit / works）', ['query', 'book', 'limit', 'works'].every((k) => k in props),
  Object.keys(props).join(','));
ok('描述写明库的规模与用途', /497/.test(quote.description) && /71/.test(quote.description) && /原文/.test(quote.description));

// ── 一、检索：原文、白话、出处都要在 ────────────────────────
const hit = await quote.execute({ query: '用神 月令', limit: 3 });
const hitText = String(hit && hit.text);
ok('检索命中并给出计数', /命中 \d+ 条（库内 497 条 · 71 部）/.test(hitText), hitText.slice(0, 60));
ok('正文含原文', /原文：/.test(hitText));
ok('正文含白话', /白话：/.test(hitText));
ok('正文含出处链接', /出处：https?:\/\//.test(hitText));
ok('正文带书名与卷章', /## 《.+》.+·/.test(hitText));

const sections = (s) => (String(s).match(/^## /gm) || []).length;
ok('limit 生效（3 条就是 3 条）', sections(hitText) === 3, String(sections(hitText)));

const one = await quote.execute({ query: '用神', limit: 1 });
ok('limit 1 只列 1 条', sections(one.text) === 1, String(sections(one.text)));
const many = await quote.execute({ query: '命', limit: 99 });
ok('limit 超过 20 按 20 封顶', sections(many.text) <= 20, String(sections(many.text)));

// ── 二、书名过滤：中文全称与 id 都认 ────────────────────────
const byName = await quote.execute({ query: '命', book: '子平真诠', limit: 20 });
ok('按中文书名过滤，只剩该书', sections(byName.text) > 0 && !/## 《(?!子平真诠)/.test(byName.text),
  byName.text.slice(0, 120));
const byId = await quote.execute({ query: '用神', book: 'ziping', limit: 5 });
// id 全等：`ziping` 是 `zipingzuoping`（御定子平）的前缀，用 includes 会连它一起捞
ok('按 id 过滤同样生效', sections(byId.text) > 0 && !/## 《(?!子平真诠)/.test(byId.text));
const none = await quote.execute({ query: '绝无此词xyzzy', book: '子平真诠' });
ok('查不到就说查不到，不硬凑', /没有命中/.test(none.text), none.text.slice(0, 60));

// ── 三、书目与空查询 ────────────────────────────────────
const works = await quote.execute({ works: true });
ok('works 列出全部书目', /共 497 条，71 部/.test(works.text), works.text.slice(0, 40));
ok('works 按条数倒序，第一条是紫微斗数全书（119 条）', /紫微斗数全书（119 条）/.test(works.text));
const empty = await quote.execute({});
ok('没给关键词时给指路，不报错', /works: true/.test(empty.text));

// ── 四、它只查引文，不排盘 ──────────────────────────────
const start = src.indexOf('async function quoteText');
const end = src.indexOf('function helpDefinition', start);
const body = src.slice(start, end);
ok('quoteText 不调用 compute / buildBazi', body.length > 500 && !/compute\(|buildBazi|buildFullRead/.test(body));
ok('引文库是动态载入（不查就不吃内存）', /await import\('\.\/engine\/citations-fuwen\.js'\)/.test(body));
