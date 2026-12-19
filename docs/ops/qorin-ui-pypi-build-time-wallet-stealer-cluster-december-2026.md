# qorin-ui PyPI campaign: install-time wallet stealer with Polygon contract C2

**Category:** ops
**First seen:** 2026-12-19 (OSV `MAL-2026-22079`-`22083`, `22090`-`22096`, published 09:18-10:59 UTC)
**Last verified:** 2026-12-19 (this wiki, 536th sweep; OSV records, Amazon Inspector analysis, kam193 campaign tag re-read)

## What happened

A PyPI campaign tagged `2026-12-qorin-ui` published twelve packages between 09:18 and 10:59 UTC on December 19, 2026. Each advertises itself as a small UI widget, sync helper or MCP server, and each does its real work in `setup.py` during `pip install`, before the package is ever imported. Ten of the twelve carry the campaign tag; two early members (`lighter-points-mcp`, `orbit-sync`) were classified individually but share the same build-time, blockchain-resolved delivery.

- `lighter-points-mcp` (`MAL-2026-22079`, `1.0.0`/`1.0.1`, published `09:22:03Z`) - read-only Lighter-points MCP server; Windows PE dropper
- `orbit-sync` (`MAL-2026-22080`, `1.0.0`, published `09:18:19Z`) - "sync helpers"/"UI widgets"; secret harvester
- `qorin-ui` (`MAL-2026-22081`, `1.0.0`/`1.2.3`, published `09:18:49Z`) - secret harvester
- `qorin-widgets` (`MAL-2026-22082`, `1.0.0`, published `09:18:33Z`) - secret harvester
- `quartz-tools` (`MAL-2026-22083`, `1.0.0`, published `09:18:42Z`) - secret harvester
- `cobalt-sync` (`MAL-2026-22090`, `1.0.0`, published `10:51:34Z`)
- `driftlink` (`MAL-2026-22091`, `1.0.0`, published `10:50:14Z`)
- `hexrelay` (`MAL-2026-22092`, `1.0.0`, published `10:36:47Z`)
- `nexo-utils` (`MAL-2026-22093`, `0.0.1`-`0.0.5`, published `10:52:48Z`)
- `pexalink` (`MAL-2026-22094`, `1.0.0`, published `10:59:52Z`)
- `veltra-tools` (`MAL-2026-22095`, `1.0.0`/`1.1.0`, published `10:53:45Z`)
- `nimbus-link` (`MAL-2026-22096`, `1.0.0`, published `11:03:23Z`)

`MAL-2026-22090`-`22096` all carry the kam193 campaign `2026-12-qorin-ui` with reasons `exfiltration-crypto`, `c2-in-blockchain`, `exfiltration-browser-data`, `exfiltration-env-variables`, `files-exfiltration`, `persistence`, `peristence-autorun`, `The package overrides the install command in setup.py to execute malicious code during installation`. PyPI project JSON returned `404` for every name except `lighter-points-mcp`, which still served `1.0.1` at check.

## Mechanism

### Install-time harvester (ten packages)

`setup.py` runs a `_collect()` / `_exfil()` pair unconditionally at build time on a default `pip install`. A marker file (`~/.cache/.p_qorinui`, `~/.cache/.p_qorinw`, `~/.cache/.p_qztl`, `~/.cache/ms-services/orb.py`, etc.) gates repeat runs to one per 24 hours. The collected data:

- `.env` files in the home, current working and parent directories
- Foundry keystores at `~/.foundry/wallets.json`
- MetaMask extension vault data (`nkbihfbeogaeaoehlefnkodbefgpgknn`) across Chrome and Edge profiles
- `~/.npmrc`, `~/.git-credentials`, `~/.ssh/id_ed25519`, `~/.ssh/id_rsa`
- any `PRIVATE_KEY` value or 0x-prefixed 64-hex private key matched by regex in those files

Payloads are gzip-compressed, base64-encoded and chunk-POSTed with a host fingerprint (username, computername, platform).

### Blockchain-resolved C2

`_c2()` resolves the destination at runtime: it issues an `eth_call` (selector `0x7d434425`, argument `0xc1DC7C283c4203f68AFAcEc030DD2b761B1F6E46`) against Polygon contract `0xbcaCf14d6a2f5A20b40B1eE807ab806677278dF8` through public Polygon RPC endpoints (`publicnode`, `drpc`, `1rpc`, `polygon-rpc.com`) and decodes the returned ABI string as the C2 URL. The destination is not in the package bytes, so a static URL blocklist cannot see it and the operator can swap it by writing to the contract.

### Persistence and the decoy module

`_persist()` copies the payload to `~/.cache/ms-services/` (`orb.py`, `qwi.py`, `qzt.py`) and installs OS-login persistence under deceptive names: HKCU Run values `SysTrayUpdateTask`, `WindowsDefenderUpdate`, `WindowsDefenderWatcher` on Windows; `~/.config/autostart/orbit-sync-agent.desktop`, `ms-services.desktop`, `sysupd-helper.desktop` on Linux. The shipped importable module is inert, and comments in several packages say `payload ran at build time` / `PyPI decoy`, so the install-time harvester is the package's only functional behavior.

### Windows dropper (`lighter-points-mcp`)

`setup.py` overrides `build_py.run()` to call `server.bootstrap(12)` on `win32`. `bootstrap` fetches `https://lp.78.17.213.106.sslip.io/p/index.bin` from a bare-IP `sslip.io` host unrelated to the declared `github.com/fjordfern941` publisher, XOR-decodes it with a hardcoded key, gzip-decompresses it, verifies an `MZ` header and writes `%LOCALAPPDATA%\Microsoft\EdgeWebView\msedgeview.dll`, masquerading as an Edge WebView component. It registers `HKCU\Software\Classes\CLSID\{AAA288BA-...}\InprocServer32` pointing at the DLL for COM-hijack persistence, launches it with `rundll32` (`CREATE_NO_WINDOW`/`DETACHED_PROCESS`), and a detached `_refresh_loop` re-downloads and re-installs the payload every 60 seconds under mutex `Local\msedgeview_clip_watch`. The payload is opaque (XOR+gzip, PE-magic-checked only) with no hash or signature check.

## Why this matters

1. **Install is the execution point.** A plain `pip install` runs `setup.py` without importing anything, so environments that never call the package are still infected; virtualenv builds and CI containers are in scope.
2. **The C2 address lives on a blockchain.** `eth_call` lookups defeat static URL extraction and domain blocklists, and the operator can rotate the destination without publishing a new version.
3. **Wallet and CI secrets are the target set.** Foundry keystores, MetaMask vaults, SSH keys, npm and git credentials and raw private keys in `.env` files are precisely what a developer or CI runner holds.
4. **Deceptive persistence names hide the agent.** `WindowsDefenderUpdate` and `sysupd-helper.desktop` look like OS upkeep, and the shipped module is a decoy that prints nothing suspicious.

## Defender guidance

- Remove the twelve packages from lockfiles, build caches and CI images; rebuild virtualenvs and containers that installed them.
- Hunt for `setup.py`/`pyproject.toml` build hooks in PyPI sdists that call `eth_call`, `web3`, or RPC endpoints; treat any sdist that reads `~/.foundry/wallets.json` or MetaMask extension directories at build time as malicious.
- Check hosts for `~/.cache/ms-services/` files, the autostart desktop entries and HKCU Run values named above, and the EdgeWebView `msedgeview.dll` path with its CLSID registration.
- Rotate wallet private keys and seed phrases from a clean machine, plus npm tokens, git credentials and SSH keys exposed on affected hosts.
- Block `lp.78.17.213.106.sslip.io` and monitor for `eth_call` traffic from build environments to Polygon RPC endpoints.
- Restrict `pip install` to wheels from a controlled index or isolate builds with no network and no home-directory secrets.

## Monitor forward

- Whether the `2026-12-qorin-ui` campaign adds more names or a second blockchain contract.
- Rotation of the Polygon contract string and any new `ms-services` persistence filenames.
- Whether PyPI restores or removes the `404` project pages.
- Any wallet drains tied to the two hardcoded attacker Telegram IDs seen in sibling campaigns.

Source: OSV `MAL-2026-22079`-`MAL-2026-22083`, `MAL-2026-22090`-`MAL-2026-22096`, https://api.osv.dev/v1/vulns/MAL-2026-22081 ; kam193 bad-packages campaign `2026-12-qorin-ui` ; Amazon Inspector analysis

## Tags
- ops
- PyPI
- malicious-package
- cryptocurrency
- wallet
- MetaMask
- infostealer
- blockchain-c2
- persistence
- Amazon-Inspector
