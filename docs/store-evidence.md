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

## Package scope — the 8 MiB runtime-source budget

The store scanner (`bounded-source-v3`) caps scannable runtime source at
`maxTotalRuntimeBytes` = 8 MiB. Version 0.87.1 packed 8,391,547 bytes, and the
precheck answered `status=failed / code=SUBMISSION_SCAN_INCOMPLETE` with a single
`source-total-bytes` finding: over budget by 2,939 bytes, security findings zero.

Two entries were therefore dropped from `files` — `命理排盘.html` (a 2.66 MiB
self-contained offline page) and `docs/assets` (207 KB of documentation-site
assets). Neither is part of the DSH runtime: inside the host the panel renders
from `client.js` plus its 22 on-demand chunks, and the offline page is a separate
download for people who never install DSH. Both files stay in the repository, so
GitHub Pages and the offline download are unaffected. Runtime source is now
about 5.7 MiB, leaving roughly 2.6 MiB of headroom.

For the record, `.md` files are not matched by the scanner's `SCANNABLE_SOURCE`
pattern and never counted against this budget; `.js`, `.html`, `.json` and
`.yml` are.

## Environment

- Windows 11 (x64), DeepSeek Harness **0.2.2-rc.5** (`dsh --version`).
- Node **v22.22.2**, bundled pnpm **11.28.5**.
- Package under test: `dsh-metaphysics` **0.87.2**.
- Disposable profile: a fresh `DSH_HOME` under `%TEMP%`; the real `~/.dsh`
  was never written to.

```
set DSH_HOME=%TEMP%\dsh-store-e2e-0872
```

## install — passed

```
dsh plugin --profile e2e3 add <checkout of this repository>
```

```
dependencies:
+ dsh-metaphysics 0.87.2 <- ..\..\..\..\..\..\Documents\deepseek-harness\default-workspace\metaphysics-bundle

Done in 578ms using pnpm v11.28.5
```

Exit code 0.

## start — passed

Profile configuration loads the bundle patch and resolves the entry:

```
dsh --profile e2e3 --dump-config
```

```
# == dsh-metaphysics
- id: metaphysics
  name: dsh-metaphysics
  config: {}
```

378 lines of dumped configuration in total; the `metaphysics` entry is present
exactly once, inserted from the package's own `cordis.patch.yml`. Exit code 0.

### plugin config reaches the plugin — verified

The profile patch layer (`<DSH_HOME>/profiles/e2e3/cordis.patch.yml`) was then
given one entry:

```yaml
- id: metaphysics
  config:
    conversationSeats: false
```

and `dsh --profile e2e3 --dump-config` re-ran. The entry became:

```
- id: metaphysics
  name: dsh-metaphysics
  config:
    conversationSeats: false
```

so a profile-supplied option reaches the plugin's `apply(ctx, config)` without
editing the installed `client.js`. This is what `conversationSeats` (0.87.2,
issue #3) relies on: with it set to `false` the plugin skips the two
conversation-composer seat registrations and their retry timer, keeping only
`sidebar.panellist` and `main`.

## uninstall — passed

```
dsh plugin --profile e2e3 remove dsh-metaphysics
dsh --profile e2e3 --dump-config | grep -c metaphysics   -> 0
```

```
dependencies:
- dsh-metaphysics link:C:/Users/Administrator/Documents/deepseek-harness/default-workspace/metaphysics-bundle

Done in 582ms using pnpm v11.28.5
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
