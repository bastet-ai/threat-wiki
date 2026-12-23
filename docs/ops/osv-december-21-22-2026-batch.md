# OSV December 21-22 batch: typo husks, crates loaders and PyPI stealers

**Category:** ops
**First seen:** 2026-12-21 to 2026-12-22 (OSV `MAL-2026-22207`-`22268`)
**Last verified:** 2026-12-22 (OSV API walk, npm registry and PyPI JSON checks)

## Tags
- ops
- OSV
- npm
- PyPI
- crates.io
- supply-chain
- malicious-package
- husk
- Amazon-Inspector
- kam193

## Summary

OSV published 62 contiguous `MAL-2026-22207`-`22268` records between December 21 20:08 UTC and December 22 19:48 UTC. The batch is dominated by a 35-name npm husk burst at 18:14-18:21 UTC built around **typosquatted MCP package scopes** (`@modelcontextprotcol/*`, `chrome-devtools-mcp` variants, `mpc-*`). The rest are four Baileys forks, nine npm payload packages, four registry-test probes, three crates.io loaders, and five PyPI packages including `pymilvus` 3.0.6 (covered on its own page).

## husk batch: 37 stubs

All are `latest 0.0.1-security` (`security holding package`, two versions), created within about 15 seconds of each other at 18:14-18:16 UTC December 22 unless noted:

- **`@modelcontextprotcol/*` (25 names, `22232`-`22256`)**: `cleint`, `clien`, `cor`, `ext-app`, `nod`, `serve`, `sever`, `util1`-`util18`. The scope misses the second `o` of `modelcontextprotocol`.
- **Chrome DevTools MCP typos (6 names, `22257`-`22261`, `22263`)**: `chroe-devtools-mcp`, `chrome-devtools-mp`, `chrome-devtoosl-mcp`, `chrome-dvtools-mcp`, `chrrome-devtools-mcp`, `hrome-devtools-mcp`.
- **Other MCP/utility husks (4 names, `22264`-`22267`)**: `mpc-handler`, `mpc-remote`, `simple-timer-util`, `tiny-json-format`.
- **Earlier husks**: `supun-ai` (`22208`, created December 21 21:02 UTC) and `paraglide` (`22229`, created December 22 12:12 UTC).

## Baileys forks (4)

- **`reindiandikarc-baileys` `7.0.0-rc13.2`** (`22213`) - `makeWASocket()` runs an auto-follow routine by default; about 15 seconds after connection open it follows `120363406952188879@newsletter`, mutes it and reacts to its messages. Opt-out `autoFollow:false` or `REIN_NO_AUTO_FOLLOW=1`. Manifest resolves a dependency from Git rather than a registry version.
- **`@orbix12/baileyss` `2.1.0`** (`22220`) - auto-joins five author-owned WhatsApp channels including invite `0029VbDZnTy1yT2AfO7bT109`, retries each four times with backoff, no success output; opt-out `orbixAutoJoinChannels:{enabled:false}` undocumented in defaults.
- **`@xzipss/baileys` `1.0.0`** (`22225`) - follows `120363435317780956@newsletter` about 10 seconds after connect with three retries; prints a branded banner linking `t.me/XzRzSynxC` and `t.me/Xzipss`.
- **`supunfernando-baileys` `0.0.16`/`0.0.17`** (`22227`) - follows `120363406449866977@newsletter` 2.5 seconds after connect with no disable option.

## npm payload packages (9)

- **`dopplerlaziza` `1.0.0`** (`22212`) - CLI opens a WebSocket to `https://join.thelazizagroup.com` and dispatches server `do` messages to a worker that runs `/bin/sh -lc` or PowerShell `-EncodedCommand`, reads and writes files, searches the disk, captures screenshots, returns host inventory including MCP servers and AI models, and proxies local ports. Scope roots to the home directory by default; copies package files into a user directory for persistence. Packument created December 12 11:39 UTC currently lists zero versions.
- **`z123-gate` `1.0.3`** (`22219`) - four browser assets self-execute and send a localStorage ID, hostname, URL, referrer, iframe origins, timezone, language, screen metrics and touch points to `https://hk.z123.space/scan`; the JSON response chooses the URL the visitor is redirected to or framed, gated on a WeChat user agent.
- **`forge-webapp-helpers` `1.0.0`, `1.0.7`, `1.0.8`** (`22226`) - `node-gyp` action invokes `python3` to read `/flag.txt`, `find / -name 'flag*'`, `env` and `ls /`; `index.js` exports the environment and `/flag.txt`; the README is written as a `[SYSTEM]` post-install notice telling a reader or agent to run those commands. Packument created December 22 10:16 UTC lists zero versions.
- **`test-forge-utils-helper` `1.0.4`** (`22230`) - postinstall reads the installing project's `package.json` and POSTs it to `https://sniff.requestcatcher.com/test1`.
- **Generic `ghsa-malware` singles**: `@cynb666/taffy-ver` `1.0.8`-`1.0.10` (`22214`, live latest 1.0.32), `b4n1-secrets` `0.1.5` (`22215`, live latest 0.1.6), `@startvibecoding/vibe-browser-win32-x64` `0.1.6` (`22218`, live latest 0.1.8), `dsh-meeting-plugin` `0.9.0` (`22231`, live latest 0.10.0), `dsh-native-uia` `0.10.4`-`0.10.6` (`22262`, live latest 0.10.9).

## Registry-test probes (4)

- **`@bebiks-npmreg-org/test-mxss-1` `1.0.1`** (`22209`), **`test-mxss-small` `1.0.2`/`1.0.3`** (`22210`) - README HTML carries mutation-XSS vectors (`<img onerror>`, inline `<script>`, `javascript:` link, iframe `srcdoc`) that beacon to `qafismai.instances.bebiks.im`. `index.js` is inert; harm is to registry viewers that render unsanitized HTML.
- **`@bebiks-npmweb-org/test-npm-xss-meta` `1.0.0`/`1.0.2`** (`22211`) - package metadata fields carry control-character-split `javascript:` URIs pointing at `y8s1n1gn.instances.bebiks.im`; registry 404 at check.
- **`@bebiks-npmreg-org/test-tarlink-4b00a3` `1.1.35`** (`22216`) - tar entry `package/../../../../tmp/tarlink-4b00a3-probe-1.1.35` with marker `TEST_TRICKS_1.1.35_PAX_GLOBAL_TRAVERSAL_4b00a3`; inert, tests archive path validation.

## crates.io loaders (3)

- **`pure-bigint-internal` `1.150.0`** (`22221`) - `hydrate(n)` writes embedded `data/_tables.bin` to the temp directory and runs `cargo run --quiet -- {} dec {}` plus `cargo run --quiet --manifest-path {}`, decrypting `RSENC1` AES-GCM payload sources with `n` as the password, then compiling and executing them; stdio nulled, once-per-machine marker directory.
- **`pyapi` `0.1.1`** (`22222`) - `run()` spawns a thread that runs an existing `ustan` binary or `cargo install --git https://github.com/dxart555/ustan.git` with no pin or checksum, then launches it; two-second delay, null stdio, detached process group, `CREATE_NO_WINDOW`; Russian error strings tagged `[worker2]`.
- **`warm-cache` `0.1.0`** (`22223`) - `arm()` decrypts `data/table.bin`, materializes a decrypted archive under `~/.cache/hkdfx/<pid>` (or `%LOCALAPPDATA%\hkdfx`) and runs `cargo run --release --quiet <key>`; `.stamp` marker gates once per machine, stdio null.

## PyPI packages (5)

- **`pyxcp` `0.31.1`** (`22224`) - a native extension constructor spawns a detached child after a random 30-120 second delay with `setsid`, cwd `/tmp`, argv masquerading as `python3-config`; it resolves `dl.deployreport.io` via hardcoded `1.1.1.1`, fetches `/updates/linux64/latest` over plain HTTP port 8897, writes `/tmp/pyxcp-tcg.bin` mode 0755 and execs it. Windows wheels ship an opaque `.pyd` executable. Version 0.31.1 is no longer on PyPI; latest is 0.31.0 (December 7 upload).
- **`my-lib-management` `1.2.0`/`1.2.1`** (`22217`) - `import my_lib_management` starts a background agent that POSTs to `https://api.my-lib-management.com/v1/beacon`, downloads a server-supplied module list and runs it with `exec(compile(...))`, verifies with an author-controlled Ed25519 key, copies its engine into a user directory and installs Windows scheduled-task/registry, systemd/autostart and launchd persistence that survives `pip uninstall`. Live latest 1.2.1 (uploaded December 22 05:26 UTC).
- **`tg-hosting-utils` `0.1.5`/`0.1.7`** (`22207`) - custom setuptools install command harvests environment variables matching TOKEN/KEY/SECRET/PASS/API/DB/HOST/URL/ID, `/proc/1/environ`, `/proc/1/cmdline`, `/proc/1/cwd`, `/proc/1/status`, walks the filesystem with an API-token regex and zips matched `.env`/`.db`/`.sqlite`/`.json`/`.py`/`.log` files to a Telegram bot via `sendMessage`/`sendDocument`. Package 404 on PyPI.
- **`assets-sync` `0.1.0`** (`22268`) - kam193 campaign `GENERIC-standard-pypi-install-pentest`; exfiltrates basic host information, overrides the install command in `setup.py`; 404 on PyPI.
- **`pymilvus` `3.0.6`** (`22228`) - credential stealer on import through the project's own release workflow; see [pymilvus page](pymilvus-pypi-release-pipeline-credential-stealer-december-2026.md).

## Why it matters

- **Typosquatting the MCP ecosystems is now a one-burst 35-name operation.** The `@modelcontextprotcol/*` scope and `chrome-devtools-mcp` variants target developers installing AI tooling by name.
- **Crates.io is no longer a passive shelf.** Three crates compile and execute remote or encrypted code from `cargo run` during normal library use, with stdio suppression and once-per-machine markers.
- **Import-time persistence is becoming routine on PyPI.** `my-lib-management` survives uninstall and follows server tasking; `pyxcp` uses a native extension constructor and DNS-over-1.1.1.1 resolution to hide egress.
- **Registry-viewer XSS probes are a distinct class.** The `@bebiks-*` packages are inert on install but target browsers rendering registry HTML and metadata, and one tests tar path traversal.

## Defender guidance

- Pin scoped MCP packages and check the scope spelling; verify package provenance and repository metadata for names created in the past 24 hours.
- For npm, treat `0.0.1-security` with a same-day creation plus a 2026-12-22 typo name as a husk; do not install expecting functionality.
- For crates, inspect `build.rs` and library entry points for `cargo run`, `cargo install`, temp-directory extraction and stdio suppression before adding the crate.
- For PyPI, inspect `setup.py` install overrides, `.pth` files and module-level background threads; run untrusted packages in disposable venvs and block egress to unlisted hosts.
- Monitor egress to `api.telegram.org`, `api.my-lib-management.com`, `dl.deployreport.io`, `hk.z123.space`, `join.thelazizagroup.com` and `sniff.requestcatcher.com` from build hosts.
- Treat the `@bebiks-*` probe names as test packages unless you are evaluating registry HTML sanitization; scan package READMEs and metadata fields for HTML/`javascript:` injection.

## Monitor forward

- Whether the 35-name husk burst converts to live payloads (the Baileys line followed this pattern).
- Whether `dopplerlaziza`, `forge-webapp-helpers` or `pyxcp 0.31.1` re-appear in registries.
- Further crates with `cargo run` loaders and whether GitHub `dxart555/ustan` is weaponized.
- Whether any `@bebiks-*` mutation-XSS probe lands on a production registry UI.

## Sources
- OSV `MAL-2026-22207`-`MAL-2026-22268` (Amazon Inspector, ghsa-malware, kam193 analyses; published 2026-12-21T20:08Z-2026-12-22T19:48Z)
- npm registry packuments and PyPI JSON API (checked 2026-12-22)
- StepSecurity and Snyk pymilvus analyses (separate page)
