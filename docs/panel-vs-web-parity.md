# 面板与网页版对齐核对（2026-12-04）

要核对的两个对象：

- **A｜DSH 左侧面板**：`src/app.js`（3463 行，React 组件宿主），产物 `client.js` + 24 个引擎分块 + `client.report.js`
- **B｜网页版**：`src/web-ui.js`（2592 行，单页 DOM），产物单文件 `命理排盘.html`
- **共用层**：`src/report.js`（1459 行）+ `engine/*`（同一份源码，内联方式不同）

结论：**七项里没有一项需要改代码。**两边行为一致，e2e 203 / 222 全绿。

## 逐项

| 项 | 上一轮判断 | 实际 | 证据 |
|---|---|---|---|
| 工具栏断点 | 面板窄容器 + 宽视口，`@media` 失效 | **不成立** | `src/report.js:23` `.mp-rt{position:fixed;inset:0}`，全屏覆盖，宽度等于视口 |
| 纸面缩放断点 | 同上，纸面按 100% 画会溢出 | **不成立** | 同上；`:432` 的 `@media screen and (max-width:960px)` 判的是视口，全屏时正确 |
| 总览紫微 | 网页版只取 `fr.overview`，紫微为 null | **不成立** | `src/web-ui.js:1115-1126` 已 `Engine.compute({system:'ziwei'})` 后传 `zw`；`engine/full-read.js:1577` 接 `c.zw` |
| 版别两档 | 网页版没传 `editions` | **已修（0.90 修补①）** | `src/web-ui.js:1126` `buildFullRead(last.r, { zw, editions:'both' })`，注释标明不传就拿不到 `platesPlain` |
| 长文层 | 网页版无 `__mpReq` 兜底 | **不成立** | `client.report.js` 已把 `engine/prose.js` 内联到 report 块前，`globalThis.__MP_PROSE` 永不为空；`src/report.js:1443` 兜底两边都不触发 |
| 窄屏阈值 | 560 / 640 不一致，要统一 | **不冲突** | 管的是不同元素：`src/app.js:158` 管面板内卡片，`src/web-ui.js:646` 管整页窄屏 |
| 打开参数字段 | 面板少 9 个字段 | **不成立** | `src/app.js:2185` 是 `Object.assign({}, result, {...})`，整张盘带过去；`src/report.js` 只读 `it.*` 与 `r/time/gender/date/address` |

## 教训

判断「组件在小容器里」之前先看它的定位规则。`.mp-rt` 是 `position:fixed`，不是流内元素——容器宽度等于视口，任何基于「面板窄」的推断都不成立。
