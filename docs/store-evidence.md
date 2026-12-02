# DSH STORE compatibility evidence

Declared in `package.json`:

```json
"engines": { "node": ">=18", "dsh": ">=0.2.2-alpha.2 <0.3.0" },
"dsh": {
  "compatibility": {
    "dshReleases": {
      "0.2.2-alpha.2": "unknown",
      "0.2.2-alpha.3": "unknown",
      "0.2.2-rc.1": "unknown",
      "0.2.2-rc.5": "compatible"
    },
    "dshOperations": {
      "0.2.2-rc.5": {
        "install": "passed",
        "start": "passed",
        "uninstall": "passed"
      }
    }
  }
}
```

Only `0.2.2-rc.5` is declared `compatible`, because that is the release the
operations below were actually exercised on. `0.2.2-alpha.2`, `0.2.2-alpha.3`
and `0.2.2-rc.1` stay `unknown`: no equivalent evidence exists for them, and a
version range does not transfer across releases. `rollback` is not claimed —
no downgrade was run, so it stays unrecorded rather than assumed.

## Environment

- Windows 11 (x64), DeepSeek Harness **0.2.2-rc.5** (`dsh --version`).
- Node **v22.22.2**, bundled pnpm **11.28.5**.
- Disposable profile: a fresh `DSH_HOME` under `%TEMP%`; the real `~/.dsh`
  was never written to.

```
set DSH_HOME=%TEMP%\dsh-store-e2e
```

## install — passed

```
dsh plugin --profile e2e add <checkout of this repository>
```

```
dependencies:
+ dsh-metaphysics 0.86.4 <- ..\..\..\..\..\..\Documents\deepseek-harness\default-workspace\metaphysics-bundle
Done in 604ms using pnpm v11.28.5
```

## start — passed

Profile configuration loads the bundle patch and resolves the entry:

```
dsh --profile e2e --dump-config
```

```
# == dsh-metaphysics
- id: metaphysics
  name: dsh-metaphysics
  config: {}
```

377 lines of dumped configuration in total; the `metaphysics` entry is present
exactly once, inserted from `cordis.patch.yml`.

## uninstall — passed

```
dsh plugin --profile e2e remove dsh-metaphysics
dsh --profile e2e --dump-config | grep -c metaphysics   -> 0
```

The dependency is removed and the `metaphysics` entry disappears from the
dumped configuration, so the profile returns to its pre-install state.

## What this does and does not claim

These are static admission checks on a fixed source tree. They do not prove a
GUI session renders the panel, that every chart system returns identical
results on another host, or that Windows Defender accepts the package. The
in-repo gate (`node tools/build-all.mjs --gate`, 217 test files) covers
computation and packaging, not runtime acceptance on other machines.
