# npm and PyPI December 18 shelf batch: GHSA-malware rows, husks and a five-package pentest cohort

**Category:** ops
**First seen:** 2026-12-18 (OSV `MAL-2026-22007`-`22008`, `22014`-`22018`, `22023`-`22036`, `22041`-`22042`, `22053`-`22055`, `22064`-`22068`, `22098`-`22099`)
**Last verified:** 2026-12-19 (this wiki, 536th sweep; OSV records and npm/PyPI registry metadata re-read)

## What happened

Beyond the named clusters of the December 18 wave (the crypto-wallet PyPI fleet, CryRaster, create-shopnex-app), OSV minted 31 additional malicious-package rows between `2026-12-17T22:47Z` and `2026-12-19T14:22Z`. They fall into three shapes: GHSA-mirrored npm malware that npm security-held within minutes, npm rows with no remaining registry document, and a PyPI pentest cohort whose only job is install-time host information exfiltration.

### npm rows with GHSA mirrors

Each of these carries a `ghsa-malware` alias, and npm already shows the security-holder stub `0.0.1-security` (2 versions: `0.0.0-stage` + `0.0.1-security`) except where noted.

| OSV | Package | GHSA | Created | Registry state |
|---|---|---|---|---|
| `22007` | `@dexwilt/mf-node` | `GHSA-324g-qwcj-m5gm` | `12-17T22:46:47Z` | husked, `latest 0.0.1-security` |
| `22008` | `@tabrex/helius-sdk` | `GHSA-gx23-hfcw-wwgf` | `12-17T22:49:07Z` | husked |
| `22014` | `postcss-animated-css-plugin` | `GHSA-ccw8-92xh-6qhv` | `12-18T00:29:04Z` | husked |
| `22015` | `tailwind-animated-css-plugin` | `GHSA-q72c-ww2g-7f34` | `12-18T00:29:09Z` | husked |
| `22016` | `flexi-r9x` | `GHSA-3j8q-377f-8vwg` | `12-18T00:58:17Z` | husked |
| `22017` | `@aronnaxlin/hop-darwin-arm64` | `GHSA-g292-fpj8-9cxj` | `12-17T03:31:55Z` | `latest 0.0.0-stage` stub, 1 version |
| `22018` | `@aronnaxlin/hop-darwin-x64` | `GHSA-3phj-75fw-f6r8` | - | platform pair |
| `22041` | `@aronnaxlin/hop-linux-x64` | `GHSA-pghm-7jq7-9438` | - | platform pair |
| `22035` | `tencent-pcmgr-mcp` | `GHSA-7x2r-9frc-mwc6` | `12-01T07:08:46Z` | LIVE `latest 1.0.15`, 8 versions, modified `12-19T10:02Z` |
| `22036` | `f0-content-parser` | `GHSA-7375-c48v-92mx` | `12-18T12:16:43Z` | husked |
| `22042` | `obscura-core` | `GHSA-pwx2-79c7-4ggr` | `12-18T15:15:45Z` | husked |
| `22053` | `@willaimg/yatsp` | `GHSA-jp9h-r2jj-mm3x` | `12-18T15:21:43Z` | husked |
| `22054` | `ep-theme-clean` | `GHSA-7vj6-r4fx-9jh3` | `12-18T15:24:36Z` | husked |
| `22055` | `ep_cleantheme` | `GHSA-3834-fgf2-m5pw` | `12-18T15:24:32Z` | husked |

`tencent-pcmgr-mcp` is the one name in the batch still serving real code: eight versions since December 1, latest `1.0.15` at check, with OSV naming `1.0.6`, `1.0.9` and `1.0.11`. The `@aronnaxlin/hop-*` trio is a single publisher's per-platform split (`darwin-arm64`, `darwin-x64`, `linux-x64`), all naming `0.1.0-preview.3`; the two darwin docs were later held to the `0.0.0-stage` placeholder.

### npm rows without a live registry document

| OSV | Package | Created | Registry state |
|---|---|---|---|
| `22023` | `@npsin-oreo/design-system` | - | `404` |
| `22024` | `canvas-preview-probe` | `11-05T21:44:09Z` | `200`, zero versions (unpublished) |
| `22025` | `config-normalizer-node` | `11-04T02:36:42Z` | `200`, zero versions |
| `22026` | `effect-language-service` | `11-27T01:37:15Z` | husked |
| `22027` | `esbuilder-runner` | `11-27T01:37:19Z` | husked |
| `22028` | `referrer-policy-lab` | `11-05T21:44:13Z` | `200`, zero versions |
| `22029` | `tsp-client` | `11-27T01:38:05Z` | husked |

The November-created names (`effect-language-service`, `esbuilder-runner`, `tsp-client` all born within four seconds of each other on `11-27`, plus the three `11-05` names) minted rows only on December 18. `canvas-preview-probe` and `referrer-policy-lab` were created in the same second (`21:44:09Z` / `21:44:13Z` on `11-05`) and `config-normalizer-node` minutes later - a one-publisher batch that sat six weeks before the OSV record arrived.

### PyPI pentest cohort

Ten PyPI packages minted `22030`-`22034` and `22064`-`22068`, with `22098`/`22099` (`pf-install-canary`, `pf-install-canary-parent`, published `12-19T14:21Z`/`14:22Z`) joining the same pattern. All five `22064`-`22068` rows carry kam193 campaign `GENERIC-standard-pypi-install-pentest` with reasons: the package contains code to exfiltrate basic host data like IP or username, and it overrides the install command in `setup.py` to execute malicious code during installation. Every PyPI project page returned `404` at check.

| OSV | Package | Versions | Published |
|---|---|---|---|
| `22030` | `il-hello-world` | `999.999.999` | `12-17T10:08:34Z` |
| `22031` | `secretinspector` | `0.0.1`, `0.0.2`, `0.1.0` | `12-14T11:38:24Z` |
| `22032` | `solidity-test` | `0.1.0`, `0.1.1` | `12-14T11:38:25Z` |
| `22033` | `stealerdiscord` | `1.0`-`1.5` | `12-14T11:38:25Z` |
| `22034` | `whatalovelyday` | `1.0.5` | `12-14T11:38:27Z` |
| `22064` | `accelerateeinops` | `0.1.0` | `12-18T19:57:19Z` |
| `22065` | `alphaevo` | `0.1.0` | `12-18T19:57:21Z` |
| `22066` | `auto-edit-video` | `0.1.0` | `12-18T19:57:42Z` |
| `22067` | `azlin` | `0.1.0` | `12-18T19:57:43Z` |
| `22068` | `cli-anything-adguardhome` | `0.1.0` | `12-18T20:34:00Z` |
| `22098` | `pf-install-canary` | - | `12-19T14:21:47Z` |
| `22099` | `pf-install-canary-parent` | - | `12-19T14:22:29Z` |

`il-hello-world` uses the sentinel version `999.999.999`, a canary-style release that tests whether a scanner acts on implausible version strings. `stealerdiscord` and `secretinspector` name their targets in the package name itself.

## Why this matters

1. **Enforcement is faster than advisories.** Most of the npm rows were created and security-held inside a three-minute window; the `0.0.1-security` stub appears before the OSV record is read, so the public record is a confirmation rather than the first warning.
2. **Rows can lag creation by weeks.** December 18 records covered packages born in early November and November 27; a clean registry page does not mean the name was never malicious, and an unadvised six-week-old package can receive a retroactive conviction.
3. **`tencent-pcmgr-mcp` still installs.** The advisory names three older rungs while `latest 1.0.15` remains live, the narrower-than-the-armory pattern again.
4. **The pentest cohort is cheap and disposable.** Ten names, all already `404`, each with a `setup.py` hook that runs on install and nothing else - pipeline noise that still compromises a developer who runs `pip install` without `--no-build-isolation`.

## Defender guidance

- Resolve lockfiles against the exact version sets above; for `tencent-pcmgr-mcp`, review all eight versions and pin away from `1.0.6`/`1.0.9`/`1.0.11` until the advisory is clarified.
- Prefer `pip install --only-binary=:all:` or `--no-build-isolation` so `setup.py` does not run during resolution; audit `setup.py` `build_py.run` overrides in internal indexes.
- Rotate npm tokens and PyPI credentials from any runner that installed the husked names before enforcement.
- Monitor `*.sslip.io` and bare-IP hosts in build scripts, and treat `999.999.999`-style sentinel versions as test installs to trace.

## Monitor forward

- Whether `tencent-pcmgr-mcp` receives a corrected advisory or a new version.
- Re-registration of any `404` name, particularly `@npsin-oreo/design-system` and the five `GENERIC-standard-pypi-install-pentest` names.
- Further `@aronnaxlin/hop-*` platform packages and any `0.1.0-preview.4` release.
- Whether the `pf-install-canary` pair is joined by more canary-named packages.

Source: OSV `MAL-2026-22007`-`MAL-2026-22008`, `MAL-2026-22014`-`MAL-2026-22018`, `MAL-2026-22023`-`MAL-2026-22036`, `MAL-2026-22041`-`MAL-2026-22042`, `MAL-2026-22053`-`MAL-2026-22055`, `MAL-2026-22064`-`MAL-2026-22068`, `MAL-2026-22098`-`MAL-2026-22099`, https://api.osv.dev/v1/vulns/MAL-2026-22023 ; npm registry and PyPI JSON metadata

## Tags
- ops
- npm
- PyPI
- malicious-package
- GHSA
- husk
- credential-theft
- pentest
- Amazon-Inspector
