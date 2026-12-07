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
ok('面板开关写同一个键（三档都写回这一个键）',
  /setItem\('metaphysics\.conversationSeats', next\)/.test(appSrc));

// apply 必须把 profile 里的 config 透下去，否则开关收不到
ok('apply 接收并透传 config',
  /apply\(ctx, config\)/.test(appSrc) && /safeApply\(ctx, config\)/.test(appSrc));

// ── profile 配置挂在 ctx 上的其它常见位置也要认（宿主版本不同）────────
function runWithCtx(ctxExtra, config) {
  const mod = loadModule();
  const registered = [];
  const ctx = {
    slots: { register: (opts) => { registered.push(opts); return () => {}; } },
    effect: (fn) => { const d = fn(); return typeof d === 'function' ? d : () => {}; },
    ...ctxExtra,
  };
  mod.apply(ctx, config);
  return registered;
}
for (const [label, extra] of [
  ['ctx.config', { config: { conversationSeats: false } }],
  ['ctx.options.config', { options: { config: { conversationSeats: 'off' } } }],
  ['ctx.plugin.config', { plugin: { config: { conversationSeats: false } } }],
  ['ctx.scope.config', { scope: { config: { conversationSeats: 0 } } }],
]) {
  const r = runWithCtx(extra, undefined);
  ok(`profile 写在 ${label} 时只注册两个槽`, r.length === 2, JSON.stringify(namesOf(r)));
}
ok('ctx.options.config 里没有这个键时仍按默认（四个槽）',
  runWithCtx({ options: { config: { other: 1 } } }, undefined).length === 4);

// ── issue #4：cordis 的 ctx 是严格 Proxy，未 inject 的属性一读就抛 ──────────
// 这里原来那条「ctx 上挂着会抛错的取值器也不影响启动」是**假绿**：
// Object.defineProperty 默认 non-enumerable，runWithCtx 里 `{...ctxExtra}` 展开时
// 非枚举属性不会被复制，ctx 上压根没有 config，读到的只是 undefined——断言测的是空气。
// 现在用 Proxy 复刻 cordis 的 get trap（反射不到就抛），四条属性一律抛，才是真实形态。
function strictCtx(registered, extra) {
  const target = {
    slots: { register: (opts) => { registered.push(opts); return () => {}; } },
    effect: (fn) => { const d = fn(); return typeof d === 'function' ? d : () => {}; },
    ...(extra || {}),
  };
  return new Proxy(target, {
    get(t, prop, recv) {
      if (Reflect.has(t, prop)) return Reflect.get(t, prop, recv);
      if (prop === 'config' || prop === 'options' || prop === 'plugin' || prop === 'scope') {
        throw new Error(`cannot get property "${String(prop)}" without inject`);
      }
      return undefined;
    },
  });
}

const strictErrors = [];
const realError = console.error;
const list = [];
console.error = (...a) => { strictErrors.push(a.map(String).join(' ')); };
try {
  loadModule().apply(strictCtx(list), undefined);
} finally {
  console.error = realError;
}
ok('严格 ctx（未 inject 属性一读就抛）下 apply 不断链，四个槽照注册',
  list.length === 4, JSON.stringify(namesOf(list)));
ok('严格 ctx 下没有「apply 异常」日志（旧写法会在这里抛并吞掉整段）',
  !strictErrors.some((t) => t.includes('apply 异常')), JSON.stringify(strictErrors));

let strictThrew = '';
try { void strictCtx([]).config; } catch (e) { strictThrew = e.message; }
ok('这条 proxy 真的会抛（否则上两条就是空气）',
  strictThrew.includes('without inject'), strictThrew);

const list2 = [];
loadModule().apply(strictCtx(list2, { config: { conversationSeats: false } }), undefined);
ok('严格 ctx 上确实有 ctx.config 时仍读得到（只注册两个槽）',
  list2.length === 2, JSON.stringify(namesOf(list2)));

// ── 面板开关：显示的必须是「实际生效值」，profile 指定时禁用 ────────
ok('profile 显式指定时记下 seatLocked', appSrc.includes('COMPOSER.seatLocked = true;'));
ok('SeatSwitch 在 profile 指定时禁用并按生效值显示',
  /const locked = !!COMPOSER\.seatLocked;/.test(appSrc)
  && /if \(locked\) \{[\s\S]{0,120}COMPOSER\.conversationSeats === false/.test(appSrc)
  && /checked: on, disabled: locked, onChange: toggle/.test(appSrc));
ok('注释里不再提不存在的 setConversationSeats', !appSrc.includes('setConversationSeats'));

// 面板出盘后整片参数区转只读（PP.lockParams 扫 input/select/textarea 加 disabled）。
// 这个开关不是出生参数，被一起锁住就再也点不动，而它的 title 还写着「点这里关」。
const kitSrc = fs.readFileSync(new URL('../src/panel-kit.js', import.meta.url), 'utf8');
ok('对话入口挂 mp-seat 标记', /className: 'mp-chk mp-seat'/.test(appSrc));
ok('mp-seat 进了参数锁豁免名单', /const ASK_FREE = [^\n]*\.mp-seat/.test(kitSrc));
ok('只读态下勾选框有禁用外观（不能只有 disabled）',
  /\.mp-panel\.mp-locked \.mp-chk\{[^}]*opacity/.test(appSrc));
// 开关的文案要带状态。原来开着写「入口开关」（像个栏目名）、关掉只写「关」，
// 用户找不到也没法确认自己点的是哪一个——实测有人问「我怎么就没看到」。
ok('开关文案带当前状态', appSrc.includes("on ? (quiet ? ' 对话入口：开（不画按钮）' : ' 对话入口：开') : ' 对话入口：关'"));
ok('不再出现无状态的裸「关」标签', !/on \? ' 入口开关' : ' 关'/.test(appSrc));

// ── 安静模式：座位照装，输入条上不画按钮 ─────────────────────────
// 诉求来自「怎么可以问进对话，而不必放按键」。槽位只是给地方，chip 是插件自己画的，
// 不画就没有——但 setDraft/submit 这条路一点不少。
ok('认 quiet 为「开」的座位（不是关）', runWith({ conversationSeats: 'quiet' }).length === 4);
ok('认 silent / nobutton 同样是座位开', runWith({ conversationSeats: 'silent' }).length === 4
  && runWith({ conversationSeats: 'nobutton' }).length === 4);
ok('写 on 仍然只是开', runWith({ conversationSeats: 'on' }).length === 4);
ok('安静座位只拿 actions、不渲染', /function ComposerQuiet\(props\) \{[\s\S]{0,200}useBridge\(props, 'input\.right'\);[\s\S]{0,40}return null;/.test(appSrc));
ok('注册时按 chipOn 选组件', /const askSeat = \(\) => \(COMPOSER\.chipOn === false \? ComposerQuiet : ComposerBridge\);/.test(appSrc)
  && /id: 'metaphysics-ask', order: 40 \},\s*askSeat\(\),/.test(appSrc));
ok('补注册也走同一个选择（否则安静模式重启后会长出按钮）', /id: 'metaphysics-ask', order: 40 \}, askSeat\(\)\);/.test(appSrc));
ok('开关是三档循环', /const next = mode === 'on' \? 'quiet' : mode === 'quiet' \? 'off' : 'on';/.test(appSrc));
ok('quiet 会写回 localStorage', /setItem\('metaphysics\.conversationSeats', next\)/.test(appSrc));
