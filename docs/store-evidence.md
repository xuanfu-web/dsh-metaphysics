# DSH STORE compatibility evidence

`package.json` 当前声明：

```json
"engines": { "node": ">=18", "dsh": ">=0.2.2-alpha.2 <0.5.0" },
"dsh": {
  "compatibility": {
    "dshReleases": {
      "0.2.2-alpha.2": "unknown",
      "0.2.2-alpha.3": "unknown",
      "0.2.2-rc.1": "unknown",
      "0.2.2-rc.5": "unknown",
      "0.3.0-rc.2": "unknown",
      "0.3.0-rc.4": "compatible",
      "0.3.0-rc.5": "compatible",
      "0.4.0-rc.2": "compatible"
    },
    "dshOperations": {
      "0.2.2-rc.5": {
        "install": "passed",
        "start": "unknown",
        "uninstall": "passed"
      },
      "0.3.0-rc.4": {
        "install": "passed",
        "start": "passed",
        "uninstall": "passed"
      },
      "0.3.0-rc.5": {
        "install": "passed",
        "start": "passed",
        "uninstall": "passed"
      },
      "0.4.0-rc.2": {
        "install": "passed",
        "start": "passed",
        "uninstall": "passed"
      }
    }
  }
}
```

版本范围只决定宿主是否放行安装，不代替逐版本实测。`0.3.0-rc.5`
的结论来自下面这一轮；其余较早版本保留各自已有的证据或 `unknown`。
`rollback` 没有执行过，因此不记。`0.2.2-rc.5` 的安装、卸载记录沿用旧日志，
它的启动状态在本轮没有重测，仍记 `unknown`。

## 0.3.0-rc.5 — 2026-12-25

### 环境与测试对象

- Windows 11 x64，DeepSeek Harness **0.3.0-rc.5**。安装目录 CLI 的
  `--version` 返回 `0.3.0-rc.5`；运行中的桌面进程与打包宿主包也都是 rc.5。
- 打包的 pnpm **11.28.5**。测试对象为当前工作区的 `metaphysics-bundle`，
  用 `link:` 装入临时 profile。测试时源码版为 `0.90.9`；紧随其后的
  `0.90.10` 只更新版本、兼容声明与证据文档，没有改运行时代码。
- 隔离测试使用 `%TEMP%` 下新建的 `DSH_HOME` 和 `e2e` profile；运行中的
  `desktop` profile 只用于实际调用已加载的工具，没有为测试改写它。

### start — passed

1. **当前桌面运行时**：rc.5 已加载工作区包。`metaphysics_help({ "system": "convert" })`
   正常返回公农历互转的参数说明；`metaphysics_chart({ "system": "convert",
   "datetime": "2026-12-25T12:30" })` 正常返回公历转农历结果
   （农历 2026 年冬月十七、丙午年庚子月癸酉日）及排盘句柄。工具注册与
   实际执行链路通过。
2. **隔离 profile 的组合解析**：rc.5 CLI 执行 `--profile e2e --dump-config`，
   退出码 0，共 388 行；包内 `cordis.patch.yml` 插入的节点恰好出现一次：

   ```
   # == dsh-metaphysics
   - id: metaphysics
     name: dsh-metaphysics
     config: {}
   ```

### install — passed

用 rc.5 宿主可执行文件以 Node 模式运行 `<DSH_INSTALL_DIR>\lib\bin.js`，
并把运行时自带的 `pnpm.mjs` 指向临时 `pnpm.cmd` 放入测试进程的 PATH：

```
node <DSH_INSTALL_DIR>\lib\bin.js plugin --profile e2e add <metaphysics-bundle>
```

退出码 0。输出含 `+ dsh-metaphysics 0.90.9` 与
`Done in 340ms using pnpm v11.28.5`。隔离 profile 的 `package.json`
随后出现 `dependencies["dsh-metaphysics"] = "link:.../metaphysics-bundle"`，
`dsh.profile.bundles` 为 `@deepseek-ai/dsh-base,dsh-metaphysics`。

### uninstall — passed

```
node <DSH_INSTALL_DIR>\lib\bin.js plugin --profile e2e remove dsh-metaphysics
```

退出码 0，输出含 `- dsh-metaphysics link:.../metaphysics-bundle` 与
`Done in 347ms using pnpm v11.28.5`。卸载后 `dependencies` 为 `null`，
`dsh.profile.bundles` 只剩 `@deepseek-ai/dsh-base`；再次 `--dump-config`
退出码 0，共 384 行，匹配 `id: metaphysics` 的数量为 0。临时 profile 已清理。

### 证据边界

这轮证明 rc.5 宿主能加载并实际执行命盘工具，隔离 profile 能安装、解析和
卸载源码链接包。没有逐项播放全部 23 套界面，也没有测试 npm tarball 安装、
版本降级或下一预发布线 `0.4.0-alpha.1`；该 alpha 不在 `engines.dsh` 的
声明范围内。

## 0.3.0-rc.4 — 2026-12-20

### 环境与测试对象

- Windows 11 x64，DeepSeek Harness **0.3.0-rc.4**。宿主 `Runtime.getVersion`
  与安装目录内 CLI 的 `--version` 返回同一版本。
- 打包的 pnpm **11.28.5**；CLI 通过 Electron 的 Node 模式运行。
- `dsh-metaphysics` **0.90.6**，对象是当前工作区的
  `metaphysics-bundle` 源码目录，以 `link:` 形式装入，不是 npm registry
  上的 tarball。
- 测试 profile 为 `e2e`，放在 `%TEMP%` 下新建的 `DSH_HOME` 内。运行中的
  桌面 profile 只用于验证已经加载的工具，没有为这轮测试改写它。

### install — passed

由 rc.4 自己的 CLI 安装：

```
set DSH_HOME=%TEMP%\dsh-metaphysics-rc4-e2e-20261220-0020\dsh-home
node <DSH_INSTALL_DIR>\lib\bin.js plugin --profile e2e add <metaphysics-bundle>
```

```
dsh: initialized profile e2e at ...\dsh-home\profiles\e2e
Already up to date

dependencies:
+ dsh-metaphysics 0.90.6 <- ..\..\..\..\..\..\..\Documents\deepseek-harness\default-workspace\metaphysics-bundle

Done in 405ms using pnpm v11.28.5
```

退出码 0。隔离 profile 的 `package.json` 随后出现
`dependencies["dsh-metaphysics"] = "link:.../metaphysics-bundle"`，
`dsh.profile.bundles` 也含 `dsh-metaphysics`。

### start — passed

1. 宿主运行时。正在运行的 rc.4 已加载同一个工作区包；调用
   `metaphysics_help({ "key": "style" })` 正常返回起名风格说明，里面包含本轮
   新增的现代、温润、大气、诗意四型。工具注册和宿主调用实际走通。
2. 新装 profile 的组合解析。rc.4 CLI 执行：

   ```
   node <DSH_INSTALL_DIR>\lib\bin.js --profile e2e --dump-config
   ```

   退出码 0，共 388 行。包自己的 `cordis.patch.yml` 插入一项，且只出现一次：

   ```
   # == dsh-metaphysics
   - id: metaphysics
     name: dsh-metaphysics
     config: {}
   ```

`--dump-config` 证明宿主能解析 bundle 入口与配置，不等同于启动完整界面。
界面渲染和全部排盘项目的跨机一致性没有在这轮逐项播放核对。

### uninstall — passed

```
node <DSH_INSTALL_DIR>\lib\bin.js plugin --profile e2e remove dsh-metaphysics
```

```
✓ Lockfile passes supply-chain policies (verified 43s ago)
Already up to date

dependencies:
- dsh-metaphysics link:C:/Users/Administrator/Documents/deepseek-harness/default-workspace/metaphysics-bundle

Done in 422ms using pnpm v11.28.5
```

退出码 0。隔离 profile 的 `dependencies["dsh-metaphysics"]` 与
`dsh.profile.bundles` 中的条目均消失；再次 `--dump-config` 退出码 0，
共 384 行，匹配 `metaphysics` 的行数为 0，profile 的
`cordis.patch.yml` 仍为 `[]`。

## 证据边界

这轮证明了 rc.4 能装、解析并卸载该源码链接包，且运行中的 rc.4 宿主能调用
其中至少一个工具。没有覆盖 npm tarball 发布后的安装、完整 GUI 走查、
全部 23 套排盘在另一台机器的逐项比对、Windows Defender 扫描或版本降级。

## Package scope — the 8 MiB runtime-source budget

The store scanner (`bounded-source-v3`) caps scannable runtime source at
`maxTotalRuntimeBytes` = 8 MiB. Version 0.87.1 packed 8,391,547 bytes, and the
precheck answered `status=failed / code=SUBMISSION_SCAN_INCOMPLETE` with a single
`source-total-bytes` finding: over budget by 2,939 bytes, security findings zero.

Two entries were therefore dropped from `files` — `命理排盘.html` (a 2.66 MiB
self-contained offline page) and `docs/assets` (207 KB of documentation-site
assets). Neither is part of the DSH runtime: inside the host the panel renders
from `client.js` plus its on-demand chunks, and the offline page is a separate
download for people who never install DSH. Both files stay in the repository, so
GitHub Pages and the offline download are unaffected. Runtime source is now
about 5.7 MiB, leaving roughly 2.6 MiB of headroom.

For the record, `.md` files are not matched by the scanner's `SCANNABLE_SOURCE`
pattern and never counted against this budget; `.js`, `.html`, `.json` and
`.yml` are.


## 0.4.0-rc.2 — 2026-12-30

### 环境与测试对象

- Windows 11 x64，DeepSeek Harness **0.4.0-rc.2**（`dsh --version` 返回该版本，
  运行中的桌面进程与打包宿主包一致）。
- 打包的 pnpm **11.28.5**。测试对象为当前工作区的 `metaphysics-bundle`
  （源码版 `0.90.10`），用 `link:` 装入临时 profile。
- 隔离测试使用 `%TEMP%` 下新建的 `DSH_HOME` 和 `e2e` profile；运行中的
  `desktop` profile 只用于实际调用已加载的工具，没有为测试改写它。

### start — passed

当前桌面运行时（0.4.0-rc.2）已加载工作区包，`metaphysics_chart` /
`metaphysics_help` 实际执行链路走通（本轮在运行中的 desktop profile 直接
调用 almanac 并验证 monthGrid 月视图输出）。工具注册与执行通过。

### install — passed

用 rc.2 宿主可执行文件以 `ELECTRON_RUN_AS_NODE=1` 运行
`<DSH_INSTALL_DIR>\resources\app.asar\dsh\node_modules\@deepseek-ai\dsh-desktop-host\lib\cli.js`
（新版 CLI 入口；旧版 `lib\bin.js` 已不在 asar 中）：

```
dsh plugin --profile e2e add <metaphysics-bundle>
```

退出码 0。输出含 `+ dsh-metaphysics 0.90.10 <- ..\..\Documents\...\metaphysics-bundle`
与 `Done in 343ms using pnpm v11.28.5`。随后 `--profile e2e --dump-config`
中 `# == dsh-metaphysics / - id: metaphysics` 恰好出现一次。

### uninstall — passed

```
dsh plugin --profile e2e remove dsh-metaphysics
```

退出码 0，输出 `Done in 339ms using pnpm v11.28.5`；依赖与 bundle 项消失。
卸载后 profile 回到不含 metaphysics 的配置。

---

## 五子功能增强层证据（2026-12-30）

### 引擎层冒烟（Agent 端 node 直调五个体系）

```
star    : 摩羯座（土象·守护星土星）今日四维：事业4星、感情1星、财运4星、健康3星；
          事业「有推进的窗口，抓住一两个关键节点，主动一点。」吉时 晨 7–9、午 11–13，本周运「平稳」…
zeri-1d: 「签约」2026-12-30（星期三）：推荐，吉时 子时、丑时、辰时。卷十作 上吉（吉足胜凶，从宜不从忌）…
zeri-5d: 「搬家」择日 2026-12-30 起 5 天：推荐 1 天（2026-12-30）、可用 0 天、回避 3 天。
convert : 2026-02-17（星期二）对应农历2026年正月初一；今日为：春节。
xlr     : 小六壬得「小吉」（吉）…你所问「感情」…时辰：巳时·近午，阳气正盛，宜果断
meihua  : 数字起卦：3 / 5。得火风鼎，动在四爻；体用小凶…由火风鼎变为山风蛊…
```

五引擎各自产出完整 summary 字符串，quick 面板直接显示。

### 门禁全绿

- `tools/test-all.mjs`：269/269 个测试文件通过（20.7s，6 路并发）。
- `tools/check-bundle.mjs`：单块硬顶 200KB / 每块预算 25 份，分块 25 个，与源码一致。
- `tools/check-assertions.mjs`：269 个文件 23625 条 PASS（基线 23368）。
- `tools/check-patterns.mjs`：126 个文件约定检查 + 699 个文件凭据扫描通过。
- `tools/check-verification.mjs` / `check-eol` / `check-html-sinks` / `check-perf`：全部通过。

### 预算定向抬升（chunk-budget.json）

convert 34→37、liuyao 34→38、xiaoliuren 34→39：新增功能文案（节假日表 / 梅花四层解卦 / 小六壬场景速断），删字对 gzip 是反效果（前几轮已验证），故按实测 +8% 抬，理由记入 `_doc`。

### bagua off 基线重生

9 个 case 随引擎变化：meihua 2 / zeri 2 / xiaoliuren 2 / star 1 / convert 2。用测试自身 `stable`（删 handle/shortId/revision/brief、抹 schools.school、castAt/asOf 抹成日期、Jd 取整、折叠相邻重复文案）重算 49 组写入 `test/fixtures/bagua/off-baseline.json`。

### 面板

`src/panel-kit.js` 择日候选比较卡加「吉时」列（`mp-zr-lucky`），随 client.js 发布；其余四体系 + 择日单日走通用 quickHTML 显示 `summary`。`client.js` 已重建含 `mp-zr-lucky`。

### 面板卡片化与联动（五子功能第二层）

- `panel-kit.js` 新增三个专属速查卡：`xiaoliurenHTML`（场景白话 + 起卦时机 + 时辰权重）、`starHTML`（四维话术 + 当日吉时 + 本周运）、`convertHTML`（公历/农历双栏 + 节假日 + 习俗），替代原先 `quickHTML` 纯文本 `summary` 倾倒；`app.js` 分派加 `xiaoliuren/star/convert` 三分支，`test/panel-chart-first.test.mjs` 分支数 19→22、渲染器 23→26。
- 择日候选卡加「看黄历月视图」按钮（`data-go-almanac` + `data-go-almanac-date`），`app.js` 全局点击委托捕获后 `setTab('almanac')` + `setDate(最优日)`，把候选最优日带进黄历月视图，date 为各 date tab 共享状态。
- 门禁：`check-bundle`（client.js 444KB/gzip 132KB/25 分块/单块硬顶 200KB）、`check-eol`、`check-verification`、`check-html-sinks`、`check-perf`、`check-patterns` 全绿；全量 269/269 测试文件通过。
