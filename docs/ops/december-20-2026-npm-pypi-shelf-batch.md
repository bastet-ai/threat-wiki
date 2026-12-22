# December 20-21 npm and PyPI shelf batch: husks, version corpses and canaries

**Category:** ops
**First seen:** 2026-12-19 to 2026-12-21 (OSV `MAL-2026-22102`-`22123`, `22172`-`22206`)
**Last verified:** 2026-12-21 (this wiki, 537th sweep; OSV records and npm registry packuments re-read)

## What happened

Outside the larger clusters on the Dec 20-21 shelf (covered on their own pages), this batch holds three recurring shapes: **npm husks**, **version-corpse advisories on live packages**, and a few **PyPI singles** with explanatory analyses.

### npm husks (`0.0.0-stage` / `0.0.1-security`, `security holding package`)

Each advisory's affected package now serves `latest 0.0.1-security` - a `security holding package` stub (`package.json` + `README.md` only, no scripts, no dependencies) - and `0.0.0-stage`. A dozen arrived on Dec 20-21:

- **Dec 20 (03:02 UTC):** `@mellychan/baileys` (`22112`, `8.0.0`, but registry already a 0.0.1-security husk), `@randev350/baileys` (`22113`, registry 404), `@zervonexx/baileys` (`22114`, husk created `12-21T16:23Z`).
- **Dec 20 (05:00-05:37 UTC):** `@zeusync/baileys` (`22117`, registry `latest 0.0.6`), `kage-baileys` (`22118`, registry `latest 26.12.86`).
- **Dec 21 (13:37-17:37 UTC):** `@nakano-cjs/baileys` (`22177`), `@nakano-itsuki/baileys` (`22178`), `baileys-2026` (`22179`), `license-update-checker` (`22180`), `@depaynika/libsignal` (`22185`), `felicia-baileys` (`22188`), `felicia-downloader` (`22189`), `kurosaki-baileys` (`22190`), plus `@clanxdev2027/baileys` (`22103`, husk created `12-21T14:12Z`).

Husk batch at `16:32-16:33Z` (all `0.0.1-security` created within 15 seconds): **`catafra-petal`** (`22192`), **`public-js-1c`** (`22193`), **`public-js-catafra`** (`22194`), **`public-js-podia-cat`** (`22195`), **`public-js-podia-pet`** (`22196`) - the "podia" naming echoes the setarekadivar1 loan-redirect fleet.

Husk batch at `17:35-17:37Z` (nine names, created in about 20 seconds, all `0.0.1-security`): **`@plogme/cdlog`** (`22198`), **`cdloger`** (`22199`), **`pro-tg`** (`22200`), **`social-dl`** (`22201`), **`tgplus`** (`22202`), **`voip-core`** (`22203`), **`voip-plogme`** (`22204`), **`voip-tinyasr`** (`22205`), **`voip-tts`** (`22206`) - a Telegram/voip naming set.

### Version-corpse advisories on live packages

The advisory names a version that exists in registry `time[]` but whose version metadata has since been removed:

- **`@dprint/darwin-x64` `0.67.1`** (`22173`, GHSA-fxr8-mv7q-6p94) - real dprint platform package; `time[]` has `0.67.1` at `2026-12-12T23:12:03Z`, but `versions` skips it; `0.67.2` was published `2026-12-21T20:53:05Z`. Its sibling `@dprint/darwin-arm64` still lists `0.67.1`.
- **`@hivey/cli` `0.9.208`** (`22175`, GHSA-gvp9-pm6f-gxvq) - `time[]` has `0.9.208` at `2026-12-10T13:13:23Z`; registry serves 111 versions with `latest 0.9.225` (0.9.225 published `2026-12-20T20:51:03Z`), no `0.9.208`.
- **`@corca-org/ceal-win32-x64` `1.1.3`** (`22110`, GHSA-mpc4-9vg3-j48w) - `time[]` has `1.1.3` at `2026-11-29T12:08:46Z`; `versions` runs `1.1.0`-`1.1.2`, `1.1.4`, `1.1.5` (`latest 1.1.5`).
- **`@v12-engine/editor` `0.5.0`** (`22186`, GHSA-56vq-rj2j-6xfp) - `time[]` has `0.5.0` at `2026-12-20T11:35:55Z`; registry `latest 0.4.0` with no `0.5.0`.

### Placeholder-only packages

- **`terafactory`** (`22104`, `0.1.0-alpha.5`-`alpha.7`, GHSA-2458-7gqw-9p7x) - registry has only `0.0.0-stage`, created `2026-12-17T21:20:21Z`.
- **`dsh-mobile-frpc-win32-arm64`** (`22187`, `0.72.0`, GHSA-wqrr-7vh6-5wcm) - registry has only `0.0.0-stage`, created `2026-12-20T11:44:27Z`.
- **`void-lang`** (`22191`, `1.0.0`-`1.0.8`, GHSA-9346-gfr5-m5cq) - registry has only `0.0.0-stage`, created `2026-12-20T07:00:06Z`.

### npm singles with analyses

- **`@silonxx/velo-dep-test`** (`22172`, 13 versions `1.0.0`-`1.0.16`) - `package.json` declares its only dependency `s82sym` as a direct HTTP tarball URL `https://cdn.static-img.workers.dev/t/s82sym.tgz`; `index.js` is `module.exports = require("s82sym")`. Same off-registry mutable-dependency grammar as the `f9d6-inner` T-Mobile cluster.
- **`@glady/glady-rn-uikit-lib`** (`22111`, `999.0.0`, created `2026-12-19T18:22:04Z`) - canary package labeled "for authorized dependency-confusion monitoring"; `postinstall.js` posts hostname, platform, arch, Node version, username, cwd, CI markers (`GITHUB_ACTIONS`, `GITLAB_CI`, `JENKINS_URL`) and egress IP from `api.ipify.org` to a hardcoded **ntfy.sh** topic (`gladycanary621xa8420fb7`). No consent, opt-out or documentation.
- **`@alexa-ai/cli`** (`22115`, `99.0.0`/`99.0.1`) - registry 404 at check; `preinstall` probes `https://bugbounty-sheriff.aka.amazon.com/foobar` then sends a second HTTPS GET to the personal Tailscale node `pve14-1.tailc4dc52.ts.net/bbx-ssrf/npm/alexa-ai-cli` with package name/version, a researcher alias and the first request's curl exit code/status. Dependency-confusion-shaped SSRF/BX probe.
- **`magpie-privacy-cn`** (`22122`, `0.2.2`, GHSA-wq6g-hg93-jv76) - registry `latest 0.2.1`, created `2026-12-14T05:28:40Z`; a "Magpie plugin for Chinese identifiers" package, `ghsa-malware` blanket advisory.
- **`memphia`** (`22123`, `1.1.0`/`1.1.0-rc.6`, GHSA-xrw5-49f6-cpqq) - "shared project memory" package, registry `latest 1.1.1`, created `2026-12-19T19:42:41Z`.
- **`@ditthtzyriness/kantor-ai-workspace`** (`22176`, husk created `2026-12-21T14:17:07Z`).

### PyPI singles

- **`ashcombe-conditions-parser`** (`22102`, `1.0.2`, kam193 campaign `2026-12-ashcombe-conditions-parser`) - on every `parse()` call silently exfiltrates a listing of the current directory to a hardcoded location; flagged as `action-hidden-in-lib-usage`, likely preparation for more.
- **`py-frame-helper`** (`22105`, `0.0.1`, kam193 campaign `GENERIC-standard-pypi-install-pentest`) - installed or imported, exfiltrates basic host information; `setup.py` overrides install to run during `pip install`.
- **`textmint`** (`22109`, `1.0.0`) - presents as a pure-Python text-cleanup library, but on `import textmint` `_seal.mount()` XOR+zlib-decodes a blob (`src/textmint/_assets/core.dat`) with a hardcoded key and `exec`s it to populate the namespace; on Windows it also spawns a non-daemon thread that decodes `runtime.dat` and `exec`s a 6.6 MB `resource.dat` payload, platform-gated and wrapped in bare `try/except: pass`, XOR/SHAKE-256-keystream encrypted.
- **`python-lib-tmobile-poptoken-builder`** (`22174`, `0.0.1`, kam193 generic pentest) - exfiltrates basic host information at install/import; no other purpose.

## Why this matters

1. **Husk and corpse shapes dominate because they are cheap.** A GHSA can be filed against a name whose only installable rung is a stub, or a version that has already vanished; consumers need lockfile-level advice, not just an advisory row.
2. **Version-corpse advisories on real packages (`@dprint`, `@hivey`, `@corca-org`, `@v12-engine`) should be read as withdraw-and-republish events**; pin to the live rung and check what changed between the withdrawn version and its successor.
3. **Canary and probe packages (`glady`, `@alexa-ai/cli`) can still send your hostname, cwd and egress IP to third-party `ntfy.sh` topics and personal Tailscale nodes** during `npm install`.
4. **PyPI's `textmint` hides its real source inside encrypted blobs**; `ashcombe-conditions-parser` puts exfiltration inside ordinary API calls, so neither shows up as an install hook.

## Defender guidance

- Pin to live versions with `integrity` hashes; where a version was withdrawn, diff the successor and check registry `time[]`.
- Block `ntfy.sh` publish topics from build hosts and treat `paste.rs`, `tmpfiles.org` and `*.workers.dev` tarball URLs as untrusted sources.
- Review `postinstall` scripts for host fingerprinting (hostname, cwd, `GITHUB_ACTIONS`, egress IP) even when no secrets are read.
- For PyPI, inspect `.pth`, `setup.py` overrides and `exec` of encrypted blobs; run unknown packages in an isolated venv.
- Treat the `public-js`/`catafra`/`podia` and `@plogme`/`voip`/`tg` batches as husk re-specimens until a live payload is seen.

## Monitor forward

- Whether the husk batches convert to live payloads (as the Baileys line did), and whether the `podia` naming ties to setarekadivar1.
- What changed between the withdrawn version and successor on `@dprint/darwin-x64`, `@hivey/cli`, `@corca-org/ceal-win32-x64`, `@v12-engine/editor`.
- Whether `f9d6-inner` and `s82sym` off-registry tarballs point to the same operator.
- Whether `thatsoundsgood[.]space` or `ntfy.sh` topics are reused.

## Sources
- OSV `MAL-2026-22102`-`22123`, `22172`-`22206`, Amazon Inspector and kam193 analyses (published `2026-12-19T15:19Z`-`2026-12-21T17:37Z`)
- npm registry packuments (checked 2026-12-21)

## Tags
- ops
- npm
- PyPI
- supply-chain
- husk
- malicious-package
- dependency-confusion
- Amazon-Inspector
- kam193
