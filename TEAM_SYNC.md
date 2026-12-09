# 烛微命盘 · 团队同步说明

更新：2026-12-09。发布版为 0.90.5，对应 tag `v0.90.5` → `0f5bcf5`、GitHub Release https://github.com/xuanfu-web/dsh-metaphysics/releases/tag/v0.90.5 ；npm `dsh-metaphysics@0.90.5` 为 `latest`（shasum `fda71348f6df1d2b9fae293192f41feebbbf386f`，147 个文件，解包 7.6 MB），全闸 266 个测试文件 / 23368 条断言、`e2e` 231 / 0。0.90.4 对应 tag `v0.90.4` → `11480a7`、GitHub Release https://github.com/xuanfu-web/dsh-metaphysics/releases/tag/v0.90.4 （CI `test` run #187 全绿）；npm `dsh-metaphysics@0.90.4` 曾为 `latest`（shasum `36a132f2edc3979a2df51b54f2154fc7cb4279f5`，138 个文件，解包 7.24 MB）。本轮改动见下节「0.90.5」。

## 本轮起点：提交 `9d39439` 的三项改动

1. **SUBMIT.md 数字对齐**：当前版本一行的断言数从过期的 22614 改为 22662，并补上 `e2e-dom` 196、`ui-matrix` 132。后续版本继续演进，当前是 22742。
2. **奇门门盘归因改正**：从「流派分歧」改为「**原因未定**」。差异只出现在阴遁八局 × 甲午旬的 2 个时辰，同为甲午旬的阴遁九局、同为阴遁八局的甲申旬样本都一致，不足以支撑一条统一规则。报告写明期望值来自 `kinqimen 0.4.0`、本仓值来自 `engine/qimen.js` 的转盘拆补，不判责任在哪一边；仍标「剔除」，不计入不一致。改动贯穿生成脚本、fixture、对拍报告、`README.md`、§7.5 与测试标签，没有留下第二套说法。
3. **离线交付改为「在线网页版 + 离线快捷方式」（部分采纳）**：没有删完整离线页——在线版本身就是同一份 3.3 MB 单文件页，改走在线并不减少首次下载；`github.io` 国内访问不稳定，仓库里的离线页仍是断网兜底，也是 e2e 与 PDF 排印的输入。只把「每人一份桌面副本」换成 81 字节的 `~/Desktop/烛微命盘.url`，指向线上 PWA；新增 `tools/build-shortcut.mjs` 与 `npm run build:shortcut`，`build:desktop` 改为重建仓库产物 + 生成快捷方式。首次打开需联网，之后由 `sw.js` 缓存可离线打开；fork 或自建站点可用 `MP_WEB_URL` 覆盖。

## 0.90.5（已发布）：口径收口三件

台账层 A 记的四类「同一件事各算一遍」，这轮把其中三类收掉了。已发 npm / tag / Release（见文首）。

- **年龄口径**：五处调用（`full-read` / `trend` / `envelope` / `overview` / `bagua-events`）全部走 `engine/timing.js`，每处显式声明口径。**修了一个真 bug**：紫微大限在 `full-read` 用周岁、在 `envelope` 用虚岁，C03 实测同一张盘两处显示 32–41 与 42–51，已统一为虚岁（与 iztro 42 盘对拍一致）。两个体系的口径不强行统一（八字按交运日、紫微按虚岁，是流派差异），要的是「同一体系内部只有一种」。
- **展示层标口径**：时间轴块自报 `ageConvention`，模板按块印「周岁 / 虚岁」；K 线横轴改「年龄（虚岁）」并注明与流年表周岁列差 1 属正常；紫微盘心写「42–51 虚岁」，婚姻胶囊写「成 / 散 / 动 + 周岁 N」。以前同一份报告隔几页差一岁，读者会当成算错。
- **婚姻窗口**：三处生产者（`marriage.js`、八字全解、紫微全解）原来各写一套阈值与措辞，C11 / X04 差到 9 年。新增 `engine/marriage-verdict.js` 作为「成 / 散 / 动」三档的唯一定义，三处共用，台账改读 `verdict` 字段（正则只作兜底）。不合成总分、不取平均、不代选，**并列摆出来**。
- **大运起点**：查清「96 步里 40 步差 1 年」不是两套算法，是同一件事的两种精度——按年比会因起运月份跨过生日而恒差 1。`startAge` 改由交运时刻反推（单一源头），台账改按天量：136 步整月表达最多 14 天、截断表达最多 3 天。
- **验前事沉淀**：勾选原来只在内存里，刷新或换盘就丢。新增 `engine/verify-record.js`（规范化 / 主题归类 / 可复用判定），两条链按 `shortId` 存进 `mp.verify.v1`，勾选即存、出盘自动取回、可清空；换出生时间不带旧记录，`verifyPast` 窗口改了按年份重合度挡。贴合度新增 `byGroup` / `misses`（总分不低但某一类全不对时单独点出来）。
- **大运 × 大限同轴**：`full-read.js` 的 `alignRows(c)` 取两套换段边界的并集切段，在「双盘核对」版里列「年份 / 八字大运 / 紫微大限 / 两边」；只认六煞、不折总分、不新增版次（仍十二版）。紫微换限按虚岁折公历年，表下写明立春前可能差一年。
- **准确度闭环**：层 B 原来只有 `factsUsed` 一行计数、没有命中率算法。新增 `tools/accuracy-layerb.mjs`（按动象强度排名算 hit@1 / hit@3 / MRR / signedError，附随机基线；`confirmed` 进分母、`approx` 单列、`unverified` 不计），`verify-record.js` 新增 `exportCases`，两条链都能把浏览器里的勾选导成台账认得的 facts。分母仍是 0（还没有真实经历），报告照实说。
- **学历年份锚**：`birth + 15 / + 18` 改按入学截止日（8/31 前满 6 周岁）推，收进 `engine/school-year.js`，`bagua-profile` 与 `bagua-year` 都从这里取——顺手修掉「`examBlock` 自己再算一遍导致 2016 的考运块整块不渲染」。
- **婚姻临界**：窗口新增 `margin` / `critical`（离进窗口线 < 0.5 分），界面标「临界」并改虚线。台账里「换阈值会跳年」的 6 盘与标临界的 6 盘逐个对上，这条已写成断言。

验证：`build-all --gate` 通过、全闸 **266 个测试文件 / 23368 条断言**、`e2e-panel` 231 / 0，桌面成品已刷新。`docs/accuracy-audit-0.90.md` 已按新口径重生成。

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
