# 烛微命盘 · 团队同步说明

更新：2026-12-09。对应 HEAD `11480a7`；npm `dsh-metaphysics@0.90.4` 为 `latest`（shasum `36a132f2edc3979a2df51b54f2154fc7cb4279f5`，138 个文件，解包 7.24 MB）。tag `v0.90.4` → `11480a7`、GitHub Release https://github.com/xuanfu-web/dsh-metaphysics/releases/tag/v0.90.4 均已于 2026-12-09 建立；CI `test` run #187 全绿。

## 本轮起点：提交 `9d39439` 的三项改动

1. **SUBMIT.md 数字对齐**：当前版本一行的断言数从过期的 22614 改为 22662，并补上 `e2e-dom` 196、`ui-matrix` 132。后续版本继续演进，当前是 22742。
2. **奇门门盘归因改正**：从「流派分歧」改为「**原因未定**」。差异只出现在阴遁八局 × 甲午旬的 2 个时辰，同为甲午旬的阴遁九局、同为阴遁八局的甲申旬样本都一致，不足以支撑一条统一规则。报告写明期望值来自 `kinqimen 0.4.0`、本仓值来自 `engine/qimen.js` 的转盘拆补，不判责任在哪一边；仍标「剔除」，不计入不一致。改动贯穿生成脚本、fixture、对拍报告、`README.md`、§7.5 与测试标签，没有留下第二套说法。
3. **离线交付改为「在线网页版 + 离线快捷方式」（部分采纳）**：没有删完整离线页——在线版本身就是同一份 3.3 MB 单文件页，改走在线并不减少首次下载；`github.io` 国内访问不稳定，仓库里的离线页仍是断网兜底，也是 e2e 与 PDF 排印的输入。只把「每人一份桌面副本」换成 81 字节的 `~/Desktop/烛微命盘.url`，指向线上 PWA；新增 `tools/build-shortcut.mjs` 与 `npm run build:shortcut`，`build:desktop` 改为重建仓库产物 + 生成快捷方式。首次打开需联网，之后由 `sw.js` 缓存可离线打开；fork 或自建站点可用 `MP_WEB_URL` 覆盖。

## 之后的演进（0.90.3 → 0.90.4）

- 版本号曾统一为 0.90.2，随后 0.90.3 发布（`v0.90.3` → `8c972b7`，npm latest 曾为 0.90.3）。按第三方审读意见修 P0 两条、P1 六条、P2 五条；工具描述瘦身、`metaphysics_quote` 按需检索、注册运行时 skill「问命理先排盘再回答」。
- 0.90.4 修 issue #4：cordis 的 Context Proxy 对未 inject 的 `config` / `options` / `plugin` / `scope` 直接抛错，导致两个对话座位一次都没注册。`seatConfigOf` 改为四条候选各自 `probe`；测试替身换成会抛错的 Proxy，消除原来的假绿。compatibility 对 `dsh 0.2.2-rc.5` 改 `unknown`；撤掉「余量 ≥10KB」硬线，只保留 139KB 绝对上限与结构性守卫。

## CI 失败与修复（2026-12-09）

- **现象**：`1e4a06b` 上 `test (push)` 在 17 秒失败，失败步骤是「公开对拍报告须与源码同步」，pages 的两项检查都成功。
- **根因**：0.90.4 升版本时只手改了页面里的断言数，没有按固定顺序重生成产物。`docs/verification.html` 的 `<title>` 与副标题仍写 0.90.3；CI 重跑 `tools/verification.mjs` 后与提交版本产生 diff，判红。
- **修复**：跑 `node tools/build-all.mjs --gate`，重生成 `docs/verification.html`、`docs/index.html`、`命理排盘.html`，差异只有版本号 0.90.3 → 0.90.4。全闸 **256/256**、**22742 条断言**，退出码 0。对拍报告 698 行 / 0 处不符 / 8 剔除 / 127 未核，徽章「第三方 142」。
- **规矩**：改 `package.json` 版本或断言基线后，提交前必须跑 `node tools/build-all.mjs --gate`；否则 CI 的同步闸必红。不要手改生成物里的数字。

## 当前入口

- **在线**：https://xuanfu-web.github.io/dsh-metaphysics/ ，由 `main` 分支 `docs/` 自动发布，推送即更新；首次访问需联网，之后由 `sw.js` 缓存可离线打开。`github.io` 在国内访问不稳定，必要时另找国内可访问地址。
- **桌面**：`~/Desktop/烛微命盘.url`，81 字节，指向线上 PWA。
- **仓库离线页**：`命理排盘.html` 与 `docs/index.html` 是同一份文件，保留作无网兜底，也是 e2e 与 PDF 排印的输入；不进 npm 包。

## 待办与已知边界

- 0.90.4 的 compatibility 对 `dsh 0.2.2-rc.5` 是 `unknown`，未在干净环境复测。
- 紫微的星曜亮度、杂曜、格局判定没有第三方对拍，只有本仓自洽测试。
