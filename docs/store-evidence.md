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
- Package under test: `dsh-metaphysics` **0.87.1**.
- Disposable profile: a fresh `DSH_HOME` under `%TEMP%`; the real `~/.dsh`
  was never written to.

```
set DSH_HOME=%TEMP%\dsh-store-e2e-0871
```

## install — passed

```
dsh plugin --profile e2e2 add <checkout of this repository>
```

```
dependencies:
+ dsh-metaphysics 0.87.1 <- ..\..\..\..\..\..\Documents\deepseek-harness\default-workspace\metaphysics-bundle

Done in 553ms using pnpm v11.28.5
```

Exit code 0.

## start — passed

Profile configuration loads the bundle patch and resolves the entry:

```
dsh --profile e2e2 --dump-config
```

```
# == dsh-metaphysics
- id: metaphysics
  name: dsh-metaphysics
  config: {}
```

377 lines of dumped configuration in total; the `metaphysics` entry is present
exactly once, inserted from the package's own `cordis.patch.yml`. Exit code 0.

### plugin config reaches the plugin — verified

The profile patch layer (`<DSH_HOME>/profiles/e2e2/cordis.patch.yml`) was then
given one entry:

```yaml
- id: metaphysics
  config:
    conversationSeats: false
```

and `dsh --profile e2e2 --dump-config` re-ran. The entry became:

```
- id: metaphysics
  name: dsh-metaphysics
  config:
    conversationSeats: false
```

so a profile-supplied option reaches the plugin's `apply(ctx, config)` without
editing the installed `client.js`. This is what `conversationSeats` (0.87.1,
issue #3) relies on: with it set to `false` the plugin skips the two
conversation-composer seat registrations and their retry timer, keeping only
`sidebar.panellist` and `main`.

## uninstall — passed

```
dsh plugin --profile e2e2 remove dsh-metaphysics
dsh --profile e2e2 --dump-config | grep -c metaphysics   -> 0
```

```
dependencies:
- dsh-metaphysics link:C:/Users/Administrator/Documents/deepseek-harness/default-workspace/metaphysics-bundle

Done in 544ms using pnpm v11.28.5
```

The dependency is removed and the `metaphysics` entry disappears from the
dumped configuration, so the profile returns to its pre-install state.
Exit code 0.

## What this does and does not claim

These are static admission checks on a fixed source tree. They do not prove a
GUI session renders the panel, that every chart system returns identical
results on another host, or that Windows Defender accepts the package. The
in-repo gate (`node tools/build-all.mjs --gate`, 232 test files) covers
computation, packaging and the plugin entry contract, not runtime acceptance
on other machines.
