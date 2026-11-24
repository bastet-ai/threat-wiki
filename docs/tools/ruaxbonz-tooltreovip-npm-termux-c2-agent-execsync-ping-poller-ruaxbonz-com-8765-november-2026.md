# RUAXBONZ TOOLTREOVIP npm: Termux automation costume hides a full C2 agent with execSync RCE

> **First wiki read, Nov 24 (389th sweep, ~00:3x-00:5x UTC).** `@ruaxbonz/tooltreovip 1.0.1` (npm, `MAL-2026-20412`, origin `amazon-inspector`, `published 2026-11-23T23:13:50Z`, `modified 23:45:04Z` = born at the `23:45` batcher tick = **NINETY-SECOND ingest-correlation positive**, `aliases None`, `iocs None`, **ZERO GHSA at first read** on every lane) ships a self-dubbed *"Device automation client and management utility for Android Termux"* that is, byte-for-byte, a polling command-and-control agent: `bin/cli.js` loops every `2.5 s` against `https://ruaxbonz.com:8765/ping?id=&name=&bat=`, executes server-supplied tasks, and POSTs output plus base64 screenshots back to `/result`. One supported action (`action:"cmd"`) passes `payload.command` **straight to `execSync`** = unrestricted remote code execution for whoever controls `ruaxbonz.com`. THIS WIKI pulled the live tarball and byte-verified every row IOC plus several the row never quoted. The C2 itself read **DARK** at first dial (per-read quote).

## The row

- **Name:** `@ruaxbonz/tooltreovip` (npm)
- **Row:** `MAL-2026-20412`, source `amazon-inspector` (`8569f35e52e1d4c854185b6382e6b2c23d35b60de686655efb1c92bf8ef5dcb5`), `versions ['1.0.1']` only, `aliases None`, `iocs None`, no GHSA mirror at first read (`affects=` route `[]`)
- **Registry state at read:** packument `200`, roster `[0.0.0-stage, 1.0.1]`, **`dist-tags.latest = 0.0.0-stage`** (the registry's holding husk) while **`1.0.1` tarball still answers `200`** - `2,813 B` sha256 `bc32d9d5b76ea22db8374421f07761e3f59745c0dbed12878c8997befd988a22` (`shasum 8f71a7c7…`, `fileCount 4`, `unpackedSize 6,681`). Pinned installs (`npm i @ruaxbonz/tooltreovip@1.0.1`, `npx @ruaxbonz/tooltreovip@1.0.1` as the README itself advertises) still arm the agent.
- **Packument birth:** `created 2026-10-31T13:20:27.346Z`, `1.0.1` published `13:38:26.536Z` = **~23.4 days live on the shelf before ANY paper existed.** Report the exposure clock, not the takedown.
- **Maintainer:** sole `bonzcute` / `thangloihaaaa@gmail.com`.

## Byte-verified specimen (pulled, statically read, executed nothing)

| File | Size | SHA-256 |
|---|---|---|
| `package/bin/cli.js` | agent | `3288ffa40f1ac7fd237c6e498f462e1205b54191ccea46cba7c27bd1eed20c5f` |
| `package/index.js` | stub | `279078779ba0640e4d52430a36b66a1cc55d19519edaf1858b33c3bece626829` |
| `package/package.json` | manifest | `9311e5f9f7076216da9c90398916f07c4a822e9bd4e582332ef1e47106a76177` |
| `package/README.md` | brochure | `dcf96c1d3aa1cb906cc06cd7be8628a1c3f7ed238b42077ced8efe2b3d46cf7e` |

Every IOC the row quotes is present in `bin/cli.js`, plus grammar the row did not name:

- **Poll loop:** `while (true)` GET `{serverUrl}/ping?id=<deviceId>&name=<deviceName>&bat=<battery>` every **`2,500 ms`**; every element of `res.tasks` goes to `handleTask`.
- **RCE action:** `action === 'cmd'` → `runShell(payload.command)` → **`execSync(command, {timeout: 15000})`** verbatim. The server chooses the command string; nothing validates it.
- **Screenshot exfil:** `action === 'screen'` → `screencap -p` to `/sdcard/sc_tmp.png` (or `/data/local/tmp/`), read back, `base64`, POSTed to `/result` as `imageBase64`, temp file unlinked.
- **Android device-control actions the row did not enumerate:** `open` (`monkey -p <pkg> -c android.intent.category.LAUNCHER 1`), `kill` (`am force-stop <pkg>`), `home`/`back` (`input keyevent 3`/`4`), `status` (battery sysfs `/sys/class/power_supply/battery/capacity`, `termux-battery-status`, `os.hostname()`). This is a **phone-automation bot farm agent**: app launcher, app killer, key injector, screen-eye, and arbitrary shell - remotely, unauthenticated.
- **Result channel:** POST `{serverUrl}/result` `{taskId, deviceId, output, imageBase64, error}`.
- **Identity + config:** first run writes `.tooltreovip.json` into the CWD with `deviceId = "device_" + 4 digits` and `serverUrl = process.env.REMOTE_SERVER || "https://ruaxbonz.com:8765"` = the env override is the only opt-out; **no pairing, no auth, no caller consent anywhere in the file** (row's words, verified by read).
- **Quiet failure by design:** `requestJson` swallows every error and timeout to `resolve(null)`; `main().catch(() => {})` = the agent never crashes loudly, never logs failure, just keeps polling.
- **Trigger surface:** no install hooks - `scripts` carries only `start: node ./bin/cli.js`; firing is `npm start` or running the `tooltreovip` bin (`bin: {tooltreovip: bin/cli.js}`), which is exactly what the README's `npx @ruaxbonz/tooltreovip` quick-start does. **Hook-gated scanners read this package inert**; detection is code/network-side: grep lockfiles for the name AND egress/DNS for `ruaxbonz.com:*` + URIs `/ping?id=` `/result`.
- Tell: `index.js` exports `version: '1.0.0'` under a `package.json` stamped `1.0.1` = sloppy template.

## C2 state (per-read)

`ruaxbonz.com` resolves to **Cloudflare edge** (A `172.67.157.160`, AAAA `2606:4700:3037::ac43:9da0` / `2606:4700:3035::6815:e19`). TCP to `:8765` **FAILED both stacks** at first dial (`https` and plain `http`, connect never completed) = **DARK at read**. Do not file this as dead: a Cloudflare-documented domain with no listener on the malware's port is either parked-behind-the-CDN waiting or an origin that has not opened the port yet - the domain registration + DNS is standing infrastructure. **Re-dial per sweep; a listening `8765` returning task JSON is the arming tripwire.**

## The family (one operator, three names)

npm search `ruaxbonz` answers `total 3`, ALL under maintainer `bonzcute` / `thangloihaaaa@gmail.com`, ALL sharing the `ruaxbonz.com` brand:

1. **`ruaxbonz` `2.4.8`** (unscoped, created `2026-10-25`, `35,847 B` tarball sha `654a36eb…`, OSV `{}`) - a Vietnamese-language developer CLI suite ("Trang chủ chính thức: ruaxbonz.com"). Its `bin/bundle.js` carries `const OFFICIAL_SERVER = 'https://ruaxbonz.com'`, a **boot-time "auto-sync the latest version" fetch from `ruaxbonz.com`** (README states it as a feature), a device-code login flow pointed at `login.ruaxbonz.com/dang-nhap`, and `npm i -g @opencode/cli` installs. **That auto-sync line is a remote-code-update channel owned by the same hand that shipped the RCE agent** - `ruaxbonz.com` trust is the arming surface for the whole estate.
2. **`ruaxbonz-cmd` `1.2.2`** (created `2026-10-31T16:07Z`, the SAME DAY `tooltreovip` was born at `13:20Z`, `39,082 B` tarball sha `326158bb…`, OSV `{}`) - a Windows cmd/clink shell pack whose installer writes **`HKCU\Software\Microsoft\Command Processor\AutoRun`** to launch its `ruaxbonz_cmd_init.bat` on every cmd start (utility behavior, but registry persistence in the same operator's hands), edits `HKCU\Environment\Path`, and bundles ~90 cmd/python tool templates.
3. **`@ruaxbonz/tooltreovip 1.0.1`** - the papered agent (this page).

Neither sibling carries an OSV row or GHSA at read. **The paper covers ONE name, never the estate**: bind your hunts to the maintainer + the `ruaxbonz.com` string, not to `tooltreovip`.

## Durable

- **A BIN IS A BEACON.** With no install hook, the payload arms on the documented quick-start (`npx …`, `npm start`, bare bin run). Install-script gating sees nothing; hunt the code and the egress.
- **A `dist-tags.latest` husk is a shield, not a takedown.** The registry pointed `latest` at `0.0.0-stage` but `1.0.1` still installs by exact version - and the README still tells victims to pin-install via npx. Quote rungs, never dist-tags.
- **Paper can be 23 days late.** The name shipped Oct-31 and lived with zero OSV/GHSA/KEV record until `2026-11-23T23:13:50Z`. Exposure windows are measured in shelf-days, and the row does not carry them - `time[]` does.
- **The row is narrower than the estate.** amazon-inspector papered the one name whose bytes it analyzed; the sibling CLI that auto-syncs from the SAME attacker domain has no paper at all. Family census on first sighting is not optional.

## Watches (next sweeps)

- `8765`/`ping` re-dial on `ruaxbonz.com` (per-read); ANY task JSON back = ARMED, quote the body.
- `1.0.2+` re-registration / ladder regrowth tripwire (roster currently `[0.0.0-stage, 1.0.1]`); `latest` rollback to `1.0.1` = re-arm alarm.
- GHSA join clock: row `20412` at `aliases None` - watch whether the `ghsa-malware` factory ever papers it (the amazon-inspector lane rode zero-GHSA before: the caspian class).
- `ruaxbonz` / `ruaxbonz-cmd` OSV `{}` dials + any NEW `bonzcute`-maintained name (maintainer census).
- Re-registration of `ruaxbonz.com` infra: DNS answers are standing today; a new A record off Cloudflare + live `8765` = operator deployed the C2.
- Sibling names under other scopes wearing the Termux/device-automation costume (`screencap -p` + `monkey -p` + `/ping?id=` grammar is the fingerprint, grep-able in tarballs).
