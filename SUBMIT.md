# 收录到 dsh-market 插件市场（awesome-dsh-plugin）

插件市场（dsh-market）的条目并不自建目录，它从
[awesome-dsh-plugin/awesome-dsh-plugin](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin) 的
`data/plugins/*.yml` 自动同步。所以「上架」= 一个 PR，只加**一个文件**，不改 README。

前置条件（本包已满足）：

- `package.json` 里有 `dsh.bundle`（`./cordis.patch.yml`）——决定能否 `dsh plugin add` 安装
- `package.json` 有 `dsh.client`（web 平台）
- 仓库公开可读
- 离线单文件页 `命理排盘.html` **不进 npm 包**（0.87.3 起从 `files` 撤出，修市场预检的缺件失败）；它只随仓库分发，装包的人要看离线页请从仓库取
- 在线网页版在 https://xuanfu-web.github.io/dsh-metaphysics/ （由 `docs/` 自动发布）；桌面产物改成几百字节的快捷方式（`npm run build:shortcut`，首次联网后由 `sw.js` 缓存可断网打开），不再给每个人拷 3.3 MB 单文件页

## 一、条目文件

路径：`data/plugins/<owner>__<repo>.yml`，例如 owner 与 repo 同名时是 `data/plugins/你的名字__dsh-metaphysics.yml`
（**文件名与 url 必须与仓库完全一致**）。

```yaml
url: https://github.com/xuanfu-web/dsh-metaphysics
name: xuanfu-web/dsh-metaphysics
category: ui
description:
  en: 'Chinese metaphysics (xuanxue) divination panel and agent tool with twenty-three systems: eight chart systems (BaZi, Zi Wei Dou Shu, LiuYao, MeiHua, Da Liu Ren, Qi Men Dun Jia, compatibility charts, Tarot) plus fifteen quick references (almanac, solar–lunar conversion, date selection, bone-weight fortune, Xiao Liu Ren, a daily fortune slip, a 100-lot Guanyin oracle, horoscope, life-curve, feng shui, name analysis, an MBTI-style 16-type questionnaire, a constitution questionnaire, five-yun-six-qi, Tai Yi), with ask-driven, report-style interpretation. BaZi adds exact dayun handover dates, annual suiyun hints, "passing-through" (通关), three-book classical cross-reference, four-mausoleum (杂气) month pattern selection and daily "human element" (人元司权); Zi Wei adds 34 patterns, eleven switchable school variants (including an opt-in full 61-star minor-star table that ships the placement verses alongside the chart), chained flying transformations and three-way-four-corner composite flights; LiuYao adds yongshen strength, whole-hexagram per-line strength, hidden-spirit release conditions and response-time clues (应期), while LiuYao and MeiHua quote the received Zhouyi text in full (64 hexagram statements, 384 line statements plus 用九/用六, cross-checked across three editions with variant readings in brackets); feng shui covers eight-mansion and Xuan Kong flying stars; name analysis ships a 1,062-character library with five-grid (五格) numerology and phonetics checks; tarot ships a card-by-card library for all 78 cards (Rider-Waite-Smith base: English name, card-image description, core meaning and astrological correspondence, cross-checked against three published sources — court cards deliberately carry no zodiac because two published mappings conflict, and the chart says so). A classical-source library now backs the readings: 497 indexed citations from 71 classical works, including all 120 Qiongtong Baojian pattern extracts; every quote is checked as a literal substring against a 341-page offline source snapshot, variant readings are kept side by side rather than harmonised, modern editorial notes are kept separate from the classical text, and the quotations with their plain-language glosses live only in a standalone citation index page instead of the browser chunks. Every result can carry a reproducible shadow-chart ID (same normalized inputs → same ID; version bumps auto-diff chart fields) plus optional step-by-step deduction traces (rule, inputs, result and source per layer). The browser client ships as a small first-screen entry plus per-tab engine chunks loaded on demand (first-screen gzip ≈ 128KB, hard line 139KB), while the offline page stays a single file. The DSH panel and the offline page share the same grouped first screen (ask / read a person / pick a date) with recent-used entries and narrow-width folding; charts open with a plain-language conclusion, one-click copy of an ask-ready prompt and saved birth charts, and an unknown birth hour falls back to a three-pillar chart instead of silently assuming midnight. All computed locally; networking is off by default. The repository also ships an offline single-file page (命理排盘.html; since 0.87.3 it is deliberately kept out of the npm tarball): double-click to open, every tab included, no server and no network needed.'
  zh: '玄学命理排盘：二十三套体系——八套排盘（八字、紫微斗数、六爻、梅花易数、大六壬、奇门遁甲、合盘、塔罗）加十五套速查（黄历、农历互转、择日、称骨、小六壬、每日福签、观音灵签、星座、人生K线、风水、起名、十六型人格问卷、中医体质、五运六气、太乙神数），并可按所问之事生成可读报告；八字含交运日、岁运并临/伏吟反吟、通关、三书对照与杂气月取格/人元司权，紫微含 34 格局、十一类流派开关（含可显式开启的 61 颗杂曜全表，逐颗附安星诀与本盘落宫，诀文按多处独立辑本同表才收、同名异星不合并）、飞星串连与三方四正复合飞化，六爻与梅花含《周易》经文原文（64 卦辞、384 爻辞加用九用六，三本互校、异文括注），六爻含用神旺衰、全卦逐爻旺衰、伏神出伏与应期线索，风水含八宅与玄空飞星，起名含 1062 字库与 998 姓 / 82 复姓的姓氏库（逐姓康熙笔画）、五格剖象与音韵检查，塔罗含 78 张逐张牌义库（RWS 底本，牌面图像、核心义与占星对应经三处公开资料互核；宫廷牌两派映射冲突故不配星座并写明）；另建古籍引文库：71 部典籍、497 条索引（含《穷通宝鉴》120 格摘句），逐句对照 341 页离线底本快照核为子串，异文并列不调和、今人按语与古籍正文分层，原文与白话只放在独立索引页、不进浏览器分块；每张结果可带可复现的影子盘短 ID（同参同 ID、跨版本自动字段 diff）与可选推导链（逐层规则、输入、结果、出处）；浏览器入口只带界面，按 tab 懒加载引擎分块（首屏 gzip 约 128KB，硬线 139KB），离线页仍是单文件；宿主面板与离线页共用同一套分组首屏（问一件事/看一个人/查日子），带最近用过与窄屏收纳，盘面先给一段人话结论、可一键复制问事提示与保存「我的命盘」，时辰未知改走三柱模式而不静默按子时；纯本地计算，默认不联网。仓库内另附离线单文件页（命理排盘.html；0.87.3 起因市场预检缺件已不进 npm 包，只随仓库分发）：双击即开，二十三个体系齐全，不用起服务、不用联网。'
```

> 上面这份是镜像；真身是 `submit/xuanfu-web__dsh-metaphysics.yml`，改描述以那个文件为准，改完记得回来同步这一段。

- `category`：可选 `agi ui usage theme model identity session memory tools wsl browser vision voice docs skill workflow git notify dev security remote market fun`。
  本插件是「对话可调用的工具 + 侧栏可视化面板」，取 `ui`；有人觉得偏 `fun`（文化娱乐）也可，维护者会改，不会因此打回。
- 描述里含 `: `（冒号+空格）时 en 必须加引号；中文全角冒号无此问题。
- 只有 `description.en` 必填，`zh` 可留给维护者补。

## 二、流程

```bash
# 1) 建公开仓库并推送（本目录已 git init 并提交）
git remote add origin https://github.com/xuanfu-web/dsh-metaphysics.git
git push -u origin main

# 2) 先 fork https://github.com/awesome-dsh-plugin/awesome-dsh-plugin
#    （fork 后地址为 https://github.com/xuanfu-web/awesome-dsh-plugin），再加一个 yml 提 PR
git clone https://github.com/xuanfu-web/awesome-dsh-plugin.git
cd awesome-dsh-plugin
# 把本目录 submit/xuanfu-web__dsh-metaphysics.yml 原样放到 data/plugins/xuanfu-web__dsh-metaphysics.yml
git checkout -b add-dsh-metaphysics
git add data/plugins/xuanfu-web__dsh-metaphysics.yml
git commit -m "Add dsh-metaphysics"
git push origin add-dsh-metaphysics
# 然后在 GitHub 上对着 awesome-dsh-plugin:main 开 PR
```

PR 合并后站点与 dsh-market 会自动重建，通常一天内可见。

## 三、可选但建议：发 npm

市场安装行默认用包名，发 npm 后 `dsh plugin install dsh-metaphysics` 直接可用
（名字目前已确认未被占用）：

```bash
npm publish --access public
```

## 四、提交状态（2026-12-09 更新）

- **当前发布版**：`0.90.5`（2026-12-09 发布）——年龄口径收口（五处调用全走 `engine/timing.js`，修紫微大限周岁/虚岁混用导致同一张盘显示两个「当前大限」）、展示层标口径（时间轴按块声明 `solar` / `zhxu`，K 线与面板不再印裸「岁」）、婚姻窗口三档词表收成 `engine/marriage-verdict.js`（成 / 散 / 动，三处生产者共用，台账改读 `verdict`）、大运起点 `startAge` 改由交运时刻反推（单一源头，台账改按天量：136 步整月表达最多 14 天、截断最多 3 天）、验前事沉淀（`engine/verify-record.js`，两条链按 `shortId` 存 `mp.verify.v1`，勾选即存、出盘取回、换盘不带；贴合度新增按主题分组与分歧年份）、大运 × 大限同轴（`full-read.js` 的 `alignRows`，并集切段、只认六煞、不折总分、不新增版次）、准确度层 B 命中率算法（`tools/accuracy-layerb.mjs`，按动象强度排名算 hit@1 / hit@3 / MRR，附随机基线；分母仍为 0）与核对记录导出（`verify-record.js` 的 `exportCases`，两条链都能导出成台账 facts）、学历基准改按入学截止日推（`engine/school-year.js`，修 `examBlock` 另算一遍导致考运块整块不渲染）、婚姻窗口临界标记（`margin` / `critical`，离进窗口线 < 0.5 分标「临界」）。`build-all --gate` 通过、全闸 266 个测试文件 / 23368 条断言、`e2e` 231 / 0，桌面成品已刷新。npm `dsh-metaphysics@0.90.5`（`latest`，shasum `fda71348f6df1d2b9fae293192f41feebbbf386f`，147 个文件，解包 7.6 MB）、tag `v0.90.5` → `0f5bcf5`、GitHub Release https://github.com/xuanfu-web/dsh-metaphysics/releases/tag/v0.90.5 。
- **上一版**：`0.90.4`（2026-12-07 已发 npm，2026-12-09 补 tag `v0.90.4` → `11480a7` 与 GitHub Release https://github.com/xuanfu-web/dsh-metaphysics/releases/tag/v0.90.4 ）：npm `latest = 0.90.4`（shasum `36a132f2edc3979a2df51b54f2154fc7cb4279f5`，138 个文件，解包 7.24 MB）、发布时 HEAD `11480a7`（修 issue #4：`ctx.config` 四条探测各自 try、测试替身换 Proxy、compatibility 对 `0.2.2-rc.5` 归 unknown、撤掉「余量 ≥10KB」硬线；并回写 0.90.4 产物与提交状态）。
- **上一版**：`0.90.3`（2026-12-07 已发布）：npm `latest` 曾为 `0.90.3`（shasum `46b0dd3fbe1e32cc62910635c8a29191d79f7931`，139 个文件）、tag `v0.90.3` → `8c972b7`、GitHub Release https://github.com/xuanfu-web/dsh-metaphysics/releases/tag/v0.90.3 。按第三方审读意见修 P0 两条、P1 六条、P2 五条，长文依据版每版加「出处」一行，工具面加 `metaphysics_quote`，并注册运行时 skill「先排盘再回答」。
- **上一版**：`0.90.2`（2026-12-06）：tag `v0.90.2`、npm `latest = 0.90.2`（shasum `f8d88d35eb4c9d28ed38082edab623904c1357b6`，139 个文件，2.6 MB，解包 7.2 MB）、GitHub Release https://github.com/xuanfu-web/dsh-metaphysics/releases/tag/v0.90.2 。比 0.90.1 少两个文件：生命数字整块撤掉，删掉了 `client.numerology.js` 与 `engine/numerology.js`（`git show 0aa7d65 --name-status` 里正好这两条 D）。
- **上一版**：`0.90.1`（2026-12-05 发布，141 个文件，shasum `bb24da645133945a792f71bfa3be5efdf8ac45e4`；入口开关文案、推送通道换 SSH）。
- **更早一版**：`0.90.0`（2026-12-05 发布，141 个文件，shasum `04751057a460e773bbb99845a57e3f1c3841b072`；长文层与断语版、算法逐表核对、版号改目录体例）。
- **再早一版**：`0.62.5`（2026-11-09 发布，104 个文件；B14 引文库补三书 + 炳祥课堂只读量化层 + 交运 23 例第三方对拍与《命理口径总纲》，不改排盘口径、不改旺衰与取格结论）。
- **PR**：https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/10409 已合并；#10557 也已合并（条目同步到 0.46 能力）。
- **PR（2026-11-08）**：https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/13335 已提交，补齐 0.47–0.62.4 的条目描述（分支 `update-dsh-metaphysics-0.62.4` → upstream `main`，单文件 +2/−2，待维护者合并）。本批写入古籍引文库（66 本 / 464 条索引 / 584 条可核验原文，逐句对 341 页底本快照核子串）、影子盘与推导链、《周易》经文 / 1062 字库 / 78 张牌义三大资料库，以及 0.59–0.62 的交互层；首屏 gzip 由 86KB 订正为 90KB。`submit/xuanfu-web__dsh-metaphysics.yml` 是真身，本文件「一、条目文件」是镜像，两者 en/zh 逐字一致。
- **CI**：`Submission gate` 首轮失败，原因只有一条 `repository is 0.0 days old (needs 1)`；仓库创建已满一天，该检查重跑后应转绿
- **已发布**：npm `dsh-metaphysics@0.62.5`（2026-11-09，`dist-tags.latest = 0.62.5`，shasum `2be34a0c3be03b1285ae72f10f42bc73c9ce7627`，104 个文件）。上一版 `0.62.4`（shasum `e081b9a3…`，103 文件）。
- **仓库同步**：`main` 推到 `985b3c4`（0.62.5 交付提交；其后为文档回写），tag `v0.62.5`，GitHub release：https://github.com/xuanfu-web/dsh-metaphysics/releases/tag/v0.62.5
- **仓库修复（2026-10-30）**：`.git` 的 `HEAD` / `config` / `index` 丢失（只剩 `objects`、`refs`、`ORIG_HEAD`），git 报 "not a git repository"；按 `refs/heads/main`（6e4966f）补回 `HEAD` 与 `config` 后 `git reset` 重建索引，工作区内容未被改动。
- **CDN 小坑**：发布后本机通过 `registry.npmjs.org` 查到的 packument 与 tarball 可能还是旧的（边缘缓存），表现为新版本查不到、tarball 404；加一个随机查询串（`?cb=<随机>`）或带 token 访问即能拿到新内容，等几分钟自然过期。
- **工具链小记**：`node` 不在 PATH 时用 `.workbuddy/binaries/node/versions/22.22.2-6/node.exe`；发布走 `node tools/release.mjs`（须设 `NPM_CLI=<node>/node_modules/npm/bin/npm-cli.js`，否则 Windows 上 `spawnSync npm` 报 ENOENT），token 走临时 `.npmrc`（0600），发布后立即删除；`npm run` 在 PowerShell 下会撞执行策略，用 `cmd /c "npm run ..."` 或直接 `node tools/*.mjs`；2026-11-07 发版时 npm CLI 的 `whoami` 曾无限重试挂住，发版命令显式设 `NPM_CONFIG_FETCH_TIMEOUT=30000 NPM_CONFIG_FETCH_RETRIES=1` 后即通过。
- **历史卡点**：建仓用的临时令牌已删除（API 401）；`github.com:443` 曾间歇失败，重试后可推

## 五、本地同步（已完成）

桌面 profile 以软链方式引用本目录，源码改动即时生效：

- `~/.dsh/profiles/desktop/package.json` → `"dsh-metaphysics": "link:<本目录>"`
- `~/.dsh/profiles/desktop/node_modules/dsh-metaphysics` → 指向本目录的符号链接
- `~/.dsh/profiles/desktop/package.json` 的 `dsh.profile.bundles` 必须含 `"dsh-metaphysics"`

> **踩过的坑（2026-10-24）**：某次重启后 profile 的 `bundles` 列表里这一项掉了，
> 表现是**工具与面板一起消失**（`metaphysics_chart` 报 unknown tool），但依赖与软链都还在。
> 修复：`plugin_manager` 的 `set_bundle`（target `dsh-metaphysics`，enabled true）可即时恢复并把条目写回 `bundles`。
> 以后遇到"插件突然不见了"，先看 `bundles` 里还有没有它。

改了 `client.js`（浏览器端产物）之后，刷新页面即可；改了 Host 侧（`index.js` / `engine/`）需要重启 dsh web。

## 六、自动发布（每 24 小时，只提交 + 推送）

> 2026-10-31 起：发布节奏改为「按主题攒够再发版」。定时任务只负责把 main 推上去，**不再自动升版本号、打 tag 或发 npm**。

- **计划任务**：Windows「DSHMetaphysicsAutopublish」，每天 **23:00**（当前用户登录时运行；关机/睡眠错过会在恢复后补跑，最多 30 分钟）。
  - 查询：`Get-ScheduledTask -TaskName DSHMetaphysicsAutopublish`
  - 删除：`Unregister-ScheduledTask -TaskName DSHMetaphysicsAutopublish -Confirm:$false`
- **入口**：`tools/autopublish.cmd` → `tools/autopublish.mjs`（也可手动 `node tools/autopublish.mjs`）。
- **配置**：`~/.dsh/metaphysics-autopublish.json`（`npmToken` / `githubUser` / `githubToken`，ACL 只留当前用户；不入库）。
- **判定**：对 `package.json`、`index.js`、`engine/`、`src/`、`locale/`、`cordis.patch.yml`、`icon.svg`、构建脚本与对拍 fixture 做 SHA-1 指纹，与上次成功推送时保存的指纹比较。
  - 指纹一致 → **静默退出**：不打印、不提交、不推送；
  - 指纹有变 → 七道闸 → 重建 `client.js` / `命理排盘.html` → `git commit` + push `main`（失败重试 3 次）→ 写回指纹。**版本号不动、不打 tag、不发 npm**。
- **发版（手动）**：按主题攒够后，先在 CHANGELOG 顶部「未发布」段整理条目、把 `package.json` 版本号改成目标版本，再跑 `node tools/release.mjs`，然后 `git tag`/`git push`/GitHub release。
- **状态与日志**：`.autopublish-state.json`（基线指纹 + 上次推送时的版本与 npm latest）、`.autopublish.lock`（防并发）、`tools/.autopublish.log`（改动/错误日志）；三者都已 gitignore。
- **手动演练**：`node tools/autopublish.mjs --dry-run`（只报告会做什么）、`--init`（重置基线）、`--force`（忽略指纹强制提交推送）。
- **前置**：`git` 用 DSH 自带的 bash-ipc 里的 git.exe（脚本自动找）；push 目前走 HTTPS token——GitHub 443 被阻断时会连续失败 3 次后报错，需临时改用 SSH deploy key。
