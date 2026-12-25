# DSH STORE compatibility evidence

`package.json` 当前声明：

```json
"engines": { "node": ">=18", "dsh": ">=0.2.2-alpha.2 <0.4.0" },
"dsh": {
  "compatibility": {
    "dshReleases": {
      "0.2.2-alpha.2": "unknown",
      "0.2.2-alpha.3": "unknown",
      "0.2.2-rc.1": "unknown",
      "0.2.2-rc.5": "unknown",
      "0.3.0-rc.2": "unknown",
      "0.3.0-rc.4": "compatible",
      "0.3.0-rc.5": "compatible"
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
