// issue #3：对话输入区座位开关（conversationSeats）
//
// 诉求：只保留左侧「烛微命盘」入口时，对话输入区那两个常驻座位（输入框右侧的桥、
// composer dock 的探针）不要注册，而且——这点容易漏——补注册轮询也必须一起关，
// 否则 20 次 × 700ms 的补偿会把座位重新塞回去，开关等于没写。
import fs from 'node:fs';
import vm from 'node:vm';
import { ok } from './_harness.mjs';

const clientCode = fs.readFileSync(new URL('../client.js', import.meta.url), 'utf8');

function loadModule() {
  let captured = null;
  const sandbox = {
    window: { __ModuleLoader__: { load: (m) => { captured = m; } } },
    console,
  };
  vm.runInNewContext(clientCode, sandbox, { filename: 'client.js' });
  const reactStub = { createElement: () => null, useState: () => [null, () => {}] };
  return captured.factory((name) => {
    if (name === 'react') return reactStub;
    throw new Error(`unexpected require: ${name}`);
  });
}

function runWith(config) {
  const mod = loadModule();
  const registered = [];
  const ctx = {
    slots: { register: (opts) => { registered.push(opts); return () => {}; } },
    effect: (fn) => {
      const d = fn();
      return typeof d === 'function' ? d : () => {};
    },
  };
  mod.apply(ctx, config);
  return registered;
}

const namesOf = (list) => list.map((o) => o.name);

// ── 默认行为不变 ────────────────────────────────────────────────
const base = runWith(undefined);
ok('不传 config 时仍注册四个槽', base.length === 4, JSON.stringify(namesOf(base)));
ok('默认含对话桥 metaphysics-ask',
  base.some((o) => o.name === 'conversation.input.right' && o.id === 'metaphysics-ask'));
ok('默认含输入区探针 metaphysics-dock',
  base.some((o) => o.name === 'conversation.composer.dock' && o.id === 'metaphysics-dock'));

// ── 关掉：两个对话座位消失，侧栏与主面板留下 ────────────────────
const offValues = [false, 0, 'false', 'off', 'no', 'none', 'hidden', ' OFF '];
for (const v of offValues) {
  const tag = `conversationSeats=${JSON.stringify(v)}`;
  const r = runWith({ conversationSeats: v });
  ok(`${tag} 时只注册两个槽`, r.length === 2, JSON.stringify(namesOf(r)));
  ok(`${tag} 时没有任何 conversation.* 座位`,
    !namesOf(r).some((n) => n.startsWith('conversation.')));
  ok(`${tag} 时侧栏入口还在`, namesOf(r).includes('sidebar.panellist'));
  ok(`${tag} 时主面板还在`, namesOf(r).includes('main'));
}

// ── 明确开着：与默认一致 ────────────────────────────────────────
for (const v of [true, 'true', 1, 'on', null]) {
  const r = runWith({ conversationSeats: v });
  ok(`conversationSeats=${JSON.stringify(v)} 时仍是四个槽`, r.length === 4, JSON.stringify(namesOf(r)));
}

// ── 源码层：开关判定必须在两个座位注册与补注册之前 ──────────────
const appSrc = fs.readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
const guardAt = appSrc.indexOf('if (!conversationSeatsOn) return;');
const askAt = appSrc.indexOf("sessionSeat('conversation.input.right'");
const dockAt = appSrc.indexOf("sessionSeat('conversation.composer.dock'");
const retryAt = appSrc.indexOf('setTimeout(seatRetry, 700)');
ok('开关收尾语句存在', guardAt > 0, String(guardAt));
ok('开关在 input.right 座位注册之前', guardAt < askAt, `${guardAt} < ${askAt}`);
ok('开关在 composer.dock 座位注册之前', guardAt < dockAt, `${guardAt} < ${dockAt}`);
ok('开关在补注册轮询之前（关掉不会被补回来）', guardAt < retryAt, `${guardAt} < ${retryAt}`);
ok('seatConfigOf 读 localStorage 兜底（配置收不到时也能关）',
  appSrc.includes('if (raw) return { conversationSeats: raw }'));
ok('面板开关写同一个键', appSrc.includes("'metaphysics.conversationSeats', on ? 'off' : 'on'"));

// apply 必须把 profile 里的 config 透下去，否则开关收不到
ok('apply 接收并透传 config',
  /apply\(ctx, config\)/.test(appSrc) && /safeApply\(ctx, config\)/.test(appSrc));
