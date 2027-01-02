# Package relays, beacons and channel follows

December 28, 2026 public advisories describe a Python helper that can turn a host into a remotely directed network relay, a separate obfuscated RAT, two npm install beacons and four WhatsApp forks with unwanted channel-follow actions. Five additional npm malware warnings contain no payload analysis. These are distinct findings, not evidence of one actor or a new Shai-Hulud, Mini Shai-Hulud or TeamPCP wave.

## hbhelper grants remote use of the host as a relay

Amazon Inspector's [MAL-2026-22389](https://api.osv.dev/v1/vulns/MAL-2026-22389) covers `hbhelper` versions `0.2.0`, `0.3.0`, `0.3.1`, `0.3.2`, `0.3.3`, `0.3.4` and `0.3.5`. Presented as a small helper/notes library, it implements a VLESS relay: `start()` / `run()` spawn persistent worker threads, and `pool_worker()` opens outbound TLS WebSockets to `botuptim.bo686878[.]cv:443` using a `/pool` upgrade and fixed UID. The remote service directs connections to arbitrary TCP/UDP targets; the report also identifies multiplexing. The monitoring endpoint `mon.liubo123.eu[.]org` and static authentication material indicate a control/monitoring component; no token is reproduced here.

**The reported activation is through relay-starting functions, not an established automatic install or plain-import trigger.** An outbound-initiated connection can nevertheless grant a remote party the host's network position, including access to destinations reachable from that host. The advisory does not establish that such access occurred at any victim or identify credential theft.

At this review, [PyPI JSON](https://pypi.org/pypi/hbhelper/json) advertises all seven advised releases and latest `0.3.5`; [the simple index](https://pypi.org/simple/hbhelper/) returns 200 without a quarantine marker. This is metadata availability, not an execution or safety test. The advisory records `hb/__init__.py` SHA-256 `486f3f02943e84327878a10046904b4fe37de0f548df6bf136655f36a2095866` from the `0.3.3` wheel, useful for matching retained artifacts without executing them.

Defenders should preserve lockfiles, cached wheels and process/network records; identify applications invoking the relay start functions, inspect existing DNS/proxy/flow logs for the control destinations and investigate outbound fan-out to unexpected internal or external systems. Contain unauthorized relays and review systems reachable through their network identity. Do not connect to the reported service to test it.

### December 30 relay corroboration

At the December 30, 18:25 PST review, [raw OpenSSF MAL-2026-22389](https://raw.githubusercontent.com/ossf/malicious-packages/main/osv/malicious/pypi/hbhelper/MAL-2026-22389.json) adds kam193's hidden-proxy assessment and campaign label `2026-12-hbhelper`. The [analyst package page](https://bad-packages.kam193.eu/pypi/package/hbhelper) was also retrieved. This corroborates undisclosed connection relaying during library use; the seven affected versions and Inspector's detailed behavior are unchanged. It does not establish an install/import hook or a newly timed attack. Fresh PyPI JSON still advertises all seven releases and latest `0.3.5`; the simple index remains active, not quarantined. No distributions were retrieved or executed.

### hbhelper warning expands to 0.3.6

At the December 31, 00:25 PST review, [raw OpenSSF MAL-2026-22389](https://raw.githubusercontent.com/ossf/malicious-packages/main/osv/malicious/pypi/hbhelper/MAL-2026-22389.json) and [OSV](https://api.osv.dev/v1/vulns/MAL-2026-22389) add **`0.3.6`** to the seven previously listed versions. The descriptions are unchanged: this expands the advised version scope, not the established trigger or payload behavior. Fresh [PyPI JSON](https://pypi.org/pypi/hbhelper/json) advertises all eight advised releases and latest `0.3.6`; no fixed release is identified. Include `0.3.6` in historical dependency and relay-start-call hunts. Metadata availability is not an execution test; no new simple-index claim is made in this follow-up.

### hbhelper 0.3.6 uses a 64-worker reverse relay

At the January 1, 2027, 22:25 PST review (January 2 UTC), [OSV](https://api.osv.dev/v1/vulns/MAL-2026-22389) and the [fresh raw OpenSSF record](https://raw.githubusercontent.com/ossf/malicious-packages/main/osv/malicious/pypi/hbhelper/MAL-2026-22389.json) add an Inspector origin specifically for **0.3.6**. The revised description identifies 64 persistent outbound WebSockets across 64 worker threads, remotely selected connection targets and a hardcoded UID rather than an installer-provisioned secret. Inspector explicitly says activation is `start()` / `run()`, **not import**. The version set remains the same eight releases; this corroborates the newest warned version's relay behavior rather than expanding scope or establishing a new victim.

Fresh PyPI JSON and simple metadata still advertise all eight warned releases, one non-yanked wheel each, latest **0.3.6**, and eight links with no explicit quarantine. No patched release is identified. The earlier 0.3.3 file hash must not be treated as a 0.3.6 hash. Review applications invoking relay-starting functions and correlate existing outbound WebSocket sessions with unexpected connection fan-out, especially toward internal services. No credential theft, successful target access or family attribution is established. Inspector's January 2, 04:47 UTC origin and 05:11 UTC import postdate the preceding scan's 04:25 UTC start; they date new analysis, not attack onset. No package or control endpoint was executed or contacted.

## ya-dlsc0rd RAT warning has limited behavioral detail

[kam193's MAL-2026-22382](https://api.osv.dev/v1/vulns/MAL-2026-22382) names `ya-dlsc0rd@0.1.0`, reporting obfuscated code acting as a RAT, generic exfiltration and campaign label `2026-12-ya-dlsc0rd`. The record does not specify a trigger, destination or persistence mechanism. Preserve that uncertainty rather than inferring install-time execution, Discord credential theft or an operator identity from the name.

[PyPI JSON](https://pypi.org/pypi/ya-dlsc0rd/json) returned 404. [The simple index](https://pypi.org/simple/ya-dlsc0rd/) returned 200, an `active` status marker and **zero distribution links**, not an explicit quarantine. Investigate historical installations and cached artifacts; lack of currently linked distributions does not clear earlier exposure. Source analyst page: [kam193](https://bad-packages.kam193.eu/pypi/package/ya-dlsc0rd).

## Two npm packages share an install beacon

Amazon Inspector flags [`@apmixbot/dsh-api-gateway@0.2.1-rc.2`](https://api.osv.dev/v1/vulns/MAL-2026-22383) and [`apmixbot@1.0.1`](https://api.osv.dev/v1/vulns/MAL-2026-22386). Both export an empty object and use `postinstall.js` to send hostname, username, platform and Node-version information to `yqvzbnf7.requestrepo[.]com/hit` via HTTPS GET. No integrator call or consent is required. Both reports give the same script SHA-256: `1a8b885f3ec17ee67e24ad932a19c0ce68c1f0a3350d8298ce03ab431d6c268c`.

[Gateway npm metadata](https://registry.npmjs.org/@apmixbot/dsh-api-gateway) returned 404; [apmixbot metadata](https://registry.npmjs.org/apmixbot) returned 200 with an empty version map and no latest tag. Neither observation proves host cleanup. Hunt retained install records and collector requests. The described beacon establishes host-information disclosure, not reported credential theft or arbitrary code execution.

## Four WhatsApp forks perform unwanted account actions

| Package | Advised versions | Source-reported behavior | Registry observation |
| --- | --- | --- | --- |
| [`@xsat34/baileys`](https://api.osv.dev/v1/vulns/MAL-2026-22384) | `7.0.2` | On connection open, follows two hardcoded newsletters without opt-out. The manifest aliases `libsignal` to `npm:@xsat34/libsignal@^2.0.1`. | Advised release present and latest. |
| [`@xyora/baileys`](https://api.osv.dev/v1/vulns/MAL-2026-22385) | `3.4.1` | Thirty seconds after connection open, follows and mutes an author-chosen newsletter, suppressing errors, without opt-out. | Advised release present and latest. |
| [`cintaa-baileys`](https://api.osv.dev/v1/vulns/MAL-2026-22387) | `1.0.7`, `1.0.8`, `2.0.0`, `2.0.1`, `2.0.2` | Connection-open follow, gated by an internal once flag; no user setting. Aliases `libsignal` to `npm:cintaa-libsignal@1.0.0`. | All advised releases present; latest `3.0.0` is untested, not a verified fix. |
| [`gxinztech-baileys`](https://api.osv.dev/v1/vulns/MAL-2026-22388) | `2.1.2` | Follows two channels on connection open in CJS and ESM code. Undocumented opt-out: `autoFollowChannel: false`. | Advised release present and latest. |

These actions use an authenticated WhatsApp session during normal connection setup, **not npm installation**. A dependency alias on a cryptographic-library path merits dependency review but does not establish weakened cryptography or key theft. For `@xyora/baileys`, the analyst could not fully read `sendUnifiedSession()`; observed transmission was to first-party WhatsApp infrastructure, not proof of third-party exfiltration. For `cintaa-baileys`, the report explicitly did not trace exfiltration through the additional dependencies.

Check unauthorized subscriptions, replace unapproved forks and review historical dependency selections. See the broader [Baileys channel-follow pattern](baileys-libsignal-node-npm-whatsapp-channel-follow-campaign.md). Registry sources: [xsat34](https://registry.npmjs.org/@xsat34/baileys), [xyora](https://registry.npmjs.org/@xyora/baileys), [cintaa](https://registry.npmjs.org/cintaa-baileys), [gxinztech](https://registry.npmjs.org/gxinztech-baileys).

## December 29 fork warnings and registry removals

The December 29, 10:25 PST review supersedes the earlier registry observations for three forks. Individual GitHub advisories and OSV now add broader warnings; fresh npm metadata for **`@xsat34/baileys`, `cintaa-baileys` and `gxinztech-baileys` advertises only `0.0.0-stage` and `0.0.1-security`**, latest `0.0.1-security`. Historical timestamps remain, but the previously observed functional releases are absent from these version maps. No distributions were executed or inspected.

- [`@xsat34/baileys`, GHSA-5pcm-jfgf-hvcv](https://github.com/advisories/GHSA-5pcm-jfgf-hvcv) and [`gxinztech-baileys`, GHSA-5p65-hm5x-chmv](https://github.com/advisories/GHSA-5p65-hm5x-chmv) now have generic all-version warnings (`>= 0`). Inspector's specific behavioral evidence remains limited to `7.0.2` and `2.1.2`, respectively.
- [`cintaa-baileys`, GHSA-5rjp-5vfc-x5cx](https://github.com/advisories/GHSA-5rjp-5vfc-x5cx) enumerates `0.0.0-stage`, `1.0.0`, `1.0.1`, `1.0.2`, `1.0.3`, `1.0.4`, `1.0.5`, `1.0.6`, `1.0.7`, `1.0.8`, `1.0.10`, `2.0.0`, `2.0.1`, `2.0.2`, `3.0.0`, `3.5.0` and `3.5.2`. Inspector's traced channel-follow behavior still covers only the five versions in the earlier table. The warning explicitly includes the currently advertised stage version; do not label it a verified safe placeholder.

Two newly observed OSV records add generic all-version warnings for [`@xsat34/libsignal`, MAL-2026-22439 / GHSA-j7h4-rfc4-gp6p](https://api.osv.dev/v1/vulns/MAL-2026-22439) and [`@xsat34/telekaf`, MAL-2026-22440 / GHSA-mf5x-q2vr-q7v8](https://api.osv.dev/v1/vulns/MAL-2026-22440). Their [individual](https://github.com/advisories/GHSA-j7h4-rfc4-gp6p) [GitHub advisories](https://github.com/advisories/GHSA-mf5x-q2vr-q7v8) were independently checked. Both npm maps also advertise only stage/security releases. Historical timestamps retain `libsignal@2.0.1` and `telekaf@4.17.1`/`4.17.2`, absent from the version maps.

The existing `@xsat34/baileys` manifest alias to `npm:@xsat34/libsignal@^2.0.1` makes the separately warned dependency relevant to historical lockfile review. It does **not** establish a cryptographic weakness, key theft, a payload for `telekaf`, or compromise of upstream Signal software. The generic GHSAs supply compromise/clean-device credential-rotation guidance, not behavioral analysis or a patched release. Review direct and transitive historical installs and follow incident-response guidance; registry removal does not clean an exposed host.

Publication and import times for several of these warnings precede the previous scan, so this is newly observed coverage rather than a newly timed attack. The wider review verified [four additional exploited vulnerabilities](cisa-kev-december-29-2026-validator-glpi-carel.md). Other 69 OSV controls are semantically unchanged excluding `modified`; `22441` through `22480` returned 404. No new priority-family incident was established by this bounded review. See the [source index](../notes/source-index.md) for source availability and follow-up limits.

## xyora fork warning now covers all versions

The December 30, 2026, 10:25 PST review supersedes the earlier `@xyora/baileys` registry observation. [GHSA-hj3g-973j-mgx6](https://github.com/advisories/GHSA-hj3g-973j-mgx6), independently retrieved through GitHub's advisory API, specifies `>= 0` and no patched release. [Fresh npm metadata](https://registry.npmjs.org/@xyora/baileys) advertises only `0.0.0-stage` and `0.0.1-security`, latest security; the previously observed `3.4.1` is absent from the version map.

Inspector's detailed evidence still covers `3.4.1` and its authenticated connection-open follow/mute action. The broader generic compromise warning does not demonstrate a new payload, host implant or third-party session exfiltration. Follow the advisory's clean-device credential-rotation and compromise-triage guidance for historical exposure, review unauthorized subscriptions and preserve lockfiles and caches. Neither registry removal nor the remaining holding releases establish host recovery or a verified patch. OSV and raw OpenSSF details match; they aggregate the same originating reports, not independent execution experiments.

## Five npm warnings do not establish payload behavior

| Package | Advisory | Affected scope in advisory |
| --- | --- | --- |
| `@shvmkj/shipsy-parent-canary` | [MAL-2026-22390](https://api.osv.dev/v1/vulns/MAL-2026-22390), GHSA-xw96-j9w7-3592 | All versions, introduced `0`. |
| `bitget-wallet-skill` | [MAL-2026-22391](https://api.osv.dev/v1/vulns/MAL-2026-22391), GHSA-ch85-3f4w-x4r6 | All versions, introduced `0`. |
| `low-code-service` | [MAL-2026-22392](https://api.osv.dev/v1/vulns/MAL-2026-22392), GHSA-7w69-38v4-q34f | All versions, introduced `0`. |
| `shipsy-helper` | [MAL-2026-22393](https://api.osv.dev/v1/vulns/MAL-2026-22393), GHSA-fv58-4mp3-p32f | All versions, introduced `0`. |
| `zwplayervue3` | [MAL-2026-22394](https://api.osv.dev/v1/vulns/MAL-2026-22394), GHSA-257q-98f2-r6x6 | Enumerated releases `1.0.19` through `1.0.36` and `1.1.0` through `1.1.13`. |

Each GHSA-derived record supplies the generic compromise/clean-device credential-rotation warning, without a payload, trigger or verified fix. All five live npm metadata responses retain only `0.0.0-stage` and `0.0.1-security`, latest `0.0.1-security`. The `zwplayervue3` advised releases are absent. This is a version-map observation, not a local inspection of the remaining distributions or proof of their safety.

Do not transfer the [same-named PyPI wallet-skill behavior](osv-december-25-2026-batch.md) to the npm package without evidence. Likewise the shared shipsy naming does not establish the parent/helper payloads or organizational authorization. Review historical lockfiles and caches and apply the advisories' incident-response guidance where affected versions ran.

Registry sources: [parent-canary](https://registry.npmjs.org/@shvmkj/shipsy-parent-canary), [wallet-skill](https://registry.npmjs.org/bitget-wallet-skill), [low-code-service](https://registry.npmjs.org/low-code-service), [shipsy-helper](https://registry.npmjs.org/shipsy-helper), [zwplayervue3](https://registry.npmjs.org/zwplayervue3).

## asset-sync-rules supplies a stealer harvest configuration

The December 29, 14:25 PST review of [MAL-2026-22401](https://api.osv.dev/v1/vulns/MAL-2026-22401) adds Amazon Inspector's analysis of `asset-sync-rules@1.0.0`, superseding the earlier generic-warning-only evidence for this package. It ships one data file, `profiles.json`, specifying browser credential profiles, 25 wallet-extension IDs, desktop wallet directories, Telegram Desktop `tdata` stores and filesystem searches for `.env`, shell history and seed/private-key terms. The reported output filenames are `seeds.txt` and `secrets.txt`.

**The package itself contains no executable code or lifecycle hooks.** Inspector says a companion asset-sync worker referenced in the README consumes the configuration and supplies collection and exfiltration. Possession or installation of this data package alone therefore does not establish that the harvest ran. This review did not retrieve the worker, verify its transport, identify victims or attribute an operator. Treat the configuration as a hunt lead, not evidence of automatic installation-time theft.

Fresh [npm metadata](https://registry.npmjs.org/asset-sync-rules) advertises only `0.0.0-stage` and `0.0.1-security`, latest `0.0.1-security`; the analyzed `1.0.0` is absent. The independently refreshed [GitHub warning](https://github.com/advisories/GHSA-94w5-93f9-6jg5) remains a broader all-version warning, not a fixed-release claim. Inspector records `profiles.json` SHA-256 `cd920ab2cec3ff0fbbc6f9cd184a1ab320e2aca2e7995ee348f15f3288b668f7` for matching preserved artifacts; this wiki did not download or hash that file.

Preserve historical lockfiles and caches, look for the matching configuration and companion-worker launch evidence, and correlate output-file creation with browser/wallet/session-store reads and outbound traffic. If collection executed, contain the host and rotate reachable credentials and sessions from a clean environment; assess wallet exposure separately. Do not execute the configuration's companion to test it. The Inspector origin was imported December 29 at 22:09 UTC, after the preceding scan started: this is newly published behavioral enrichment, not a newly established attack date.

## aster-img can fetch an executable despite its offline-install claim

The December 29, 16:25 PST review of [MAL-2026-22402](https://api.osv.dev/v1/vulns/MAL-2026-22402) adds Amazon Inspector's analysis of `aster-img@1.4.7`. The manifest's `postinstall` runs `node install.js`, which first unpacks a shipped compressed Windows executable. If that fails, it downloads a replacement from `trenchalyzer[.]com/vendor/aster-img/aster-img-147.exe`. The same `ensureBinary()` path is reachable on require and from the CLI; `bin/cli.js` subsequently executes the resulting binary with the caller's arguments.

**Preparation or download is not the same as demonstrated execution of the PE during installation.** The source establishes the CLI execution path, not a reproduced install-time native-payload execution. Its fallback network path contradicts the README's zero-network-install claim. Inspector describes an unrelated executable supplier and opaque compiled code whose behavior is not confirmed to match image optimization; this is not evidence that the binary steals credentials or belongs to a named malware family. A SHA-256 constant distributed by the same supplier does not independently authenticate that supplier.

Fresh [npm metadata](https://registry.npmjs.org/aster-img) retains only stage/security entries, latest `0.0.1-security`; `1.4.7` is absent. The independently checked [GHSA-986q-2346-4qjv](https://github.com/advisories/GHSA-986q-2346-4qjv) remains an all-version warning without a patched release. Inspector supplies `install.js` SHA-256 `132f40057f964c86a9e658fc823ec277adbb141a595356d823f75971149888e8` and `bin/cli.js` SHA-256 `60d0f1a726b832e6e9bcfce618036266f5354e454a3483c7c4e56d89cde9c93e`; these are source-provided hashes, not files recovered by this wiki.

Preserve historical lockfiles and cached artifacts, inspect existing proxy logs for the fallback download, and correlate `bin/aster-img.exe` creation with subsequent native process launches. Block the unapproved package and supplier; if execution occurred, investigate the executable's actual effects and reachable secrets. Do not download or launch it to test the report. Do not extend this analysis to `aster-img-bin` or `aster-img-config` solely because of shared naming.

### gxinztech analysis covers earlier releases and documents the opt-out

[MAL-2026-22388](https://api.osv.dev/v1/vulns/MAL-2026-22388) now adds Inspector origins for `gxinztech-baileys@2.1.0` and `2.1.1`, alongside `2.1.2`; its GitHub warning already covers all versions. The current analysis supersedes this page's earlier **undocumented** opt-out characterization: Inspector now says the README documents the default channel-follow action and `autoFollowChannel: false`. On authenticated connection-open it follows `120363431387324704@newsletter` and `120363431550310915@newsletter`.

The report also identifies a top-level upstream-version lookup, disabled by `GXINZ_AUTO_VERSION=off`; it parses version integers as data, sends no installer data, and is not described as remote code execution. A large vendored protobuf bundle and media/utility keyword matches are not established theft mechanisms. Fresh npm metadata still advertises only stage/security entries. Review historical affected versions and unwanted subscriptions, preserving the distinction between authenticated account actions and a host implant. No cryptographic-weakness assessment was performed.

Both Inspector enrichments were imported at 22:09 UTC, before the previous scan's start but absent from its captured records. They are newly observed evidence, not newly timed attacks. Public advisory and registry metadata only; no distributions downloaded or executed or reported infrastructure contacted.

## More npm warnings and a quarantined Python beacon

The December 28, 12:25 PST review adds fifteen GHSA-derived npm warnings. OSV and the individual GitHub advisory APIs were retrieved successfully. Each record covers all versions (`introduced: 0`) but supplies only generic compromise and clean-device credential-rotation guidance, not a payload analysis or verified fixed release.

| Package | OSV | GitHub advisory |
| --- | --- | --- |
| `@ahmedsamir1zzx/baileys` | [22395](https://api.osv.dev/v1/vulns/MAL-2026-22395) | [GHSA-59xj-5rmv-p856](https://github.com/advisories/GHSA-59xj-5rmv-p856) |
| `@ahmedsamir1zzx/baileys-pro` | [22396](https://api.osv.dev/v1/vulns/MAL-2026-22396) | [GHSA-3462-63r9-x7hq](https://github.com/advisories/GHSA-3462-63r9-x7hq) |
| `@ahmedsamir1zzx/ffmpeg-installer` | [22397](https://api.osv.dev/v1/vulns/MAL-2026-22397) | [GHSA-xxc2-j567-q8p3](https://github.com/advisories/GHSA-xxc2-j567-q8p3) |
| `@ahmedsamir1zzx/file-type` | [22398](https://api.osv.dev/v1/vulns/MAL-2026-22398) | [GHSA-m9r6-5gj5-m83f](https://github.com/advisories/GHSA-m9r6-5gj5-m83f) |
| `@ask123/idam-baileys` | [22399](https://api.osv.dev/v1/vulns/MAL-2026-22399) | [GHSA-w5gf-qpjj-f7v5](https://github.com/advisories/GHSA-w5gf-qpjj-f7v5) |
| `@ask123/idam-probe-j17` | [22400](https://api.osv.dev/v1/vulns/MAL-2026-22400) | [GHSA-6957-87p5-73c7](https://github.com/advisories/GHSA-6957-87p5-73c7) |
| `asset-sync-rules` | [22401](https://api.osv.dev/v1/vulns/MAL-2026-22401) | [GHSA-94w5-93f9-6jg5](https://github.com/advisories/GHSA-94w5-93f9-6jg5) |
| `aster-img` | [22402](https://api.osv.dev/v1/vulns/MAL-2026-22402) | [GHSA-986q-2346-4qjv](https://github.com/advisories/GHSA-986q-2346-4qjv) |
| `aster-img-bin` | [22403](https://api.osv.dev/v1/vulns/MAL-2026-22403) | [GHSA-v4qv-m699-hxxr](https://github.com/advisories/GHSA-v4qv-m699-hxxr) |
| `aster-img-config` | [22404](https://api.osv.dev/v1/vulns/MAL-2026-22404) | [GHSA-94rq-wwwq-q73q](https://github.com/advisories/GHSA-94rq-wwwq-q73q) |
| `jsondatabase-v` | [22405](https://api.osv.dev/v1/vulns/MAL-2026-22405) | [GHSA-g32p-gv34-r6vc](https://github.com/advisories/GHSA-g32p-gv34-r6vc) |
| `jsondb-v` | [22406](https://api.osv.dev/v1/vulns/MAL-2026-22406) | [GHSA-pr37-37x8-76xv](https://github.com/advisories/GHSA-pr37-37x8-76xv) |
| `jsondbparser-v` | [22407](https://api.osv.dev/v1/vulns/MAL-2026-22407) | [GHSA-v8r7-j9cp-3395](https://github.com/advisories/GHSA-v8r7-j9cp-3395) |
| `refreshlibse` | [22408](https://api.osv.dev/v1/vulns/MAL-2026-22408) | [GHSA-mv66-r9hv-ppr7](https://github.com/advisories/GHSA-mv66-r9hv-ppr7) |
| `refreshlibset` | [22409](https://api.osv.dev/v1/vulns/MAL-2026-22409) | [GHSA-6rg2-p972-fw95](https://github.com/advisories/GHSA-6rg2-p972-fw95) |

All fifteen corresponding [npm registry](https://registry.npmjs.org/) package metadata responses advertise only `0.0.0-stage` and `0.0.1-security`, latest `0.0.1-security`. No distributions were inspected. This current version-map observation does not establish historical exposure, remaining-distribution safety or host cleanup. The names and shared scopes do not establish channel-follow behavior, an FFmpeg upstream compromise, one operator or priority-family attribution.

Separately, kam193's [MAL-2026-22410](https://api.osv.dev/v1/vulns/MAL-2026-22410) names **`ebay-order-management-python-sdk@0.0.1` and `0.0.2`**. It reports basic host-information disclosure on installation or module import, no other package purpose, and a **PROBABLY_PENTEST** assessment. That assessment is not proof of authorization, but neither does this advisory establish credential theft, a RAT or an eBay compromise. [PyPI JSON](https://pypi.org/pypi/ebay-order-management-python-sdk/json) returned 404; [the simple index](https://pypi.org/simple/ebay-order-management-python-sdk/) returned 200 with an explicit quarantine marker and zero distribution links. Retain historical install/import records and cached artifacts and investigate any matching telemetry before deciding response scope.

### eBay SDK impersonator leaks installer identity through an OAST callback

The December 28, 22:25 PST review of [MAL-2026-22410](https://api.osv.dev/v1/vulns/MAL-2026-22410) adds Amazon Inspector's version-specific analysis of `0.0.2`. Its `setup.py` installs a custom `ProofOfExecution` command that obtains the installer's username and hostname and invokes `curl` with those identifiers embedded in an `oast.fun` collector subdomain. It also writes `~/ebay-sdk-poc-rce-proof.txt`. The package's `__init__.py` is an empty placeholder, not a functional eBay SDK.

This sharpens the earlier basic-information warning into an **install-hook, identity-bearing network callback and local proof-file hunt**, not a credential-stealer or remote-command channel. Inspector also describes execution in a wheel path, but this review did not reproduce that claim; do not assume every wheel installation executes `setup.py`. The broader install-or-import wording remains kam193's assessment of the package, not independent evidence of an import trigger in the empty `0.0.2` module. The overall advisory still covers `0.0.1` and `0.0.2`; Inspector's detailed origin lists only `0.0.2`. The PROBABLY_PENTEST label is not proof of authorization or an eBay infrastructure compromise.

Fresh [PyPI JSON](https://pypi.org/pypi/ebay-order-management-python-sdk/json) returned 404 and [simple metadata](https://pypi.org/simple/ebay-order-management-python-sdk/) explicitly reports quarantine with no distribution links. Preserve retained artifacts and installation/build logs, inspect existing DNS/proxy logs for matching identity-bearing OAST callbacks, and look for the proof file without executing the package or contacting its collector. A missing proof file does not rule out execution. Inspector records the `0.0.2` source archive SHA-256 as `77ed919dac9a99852805e0bb272bd91f815e8d3a25ca8011409e0d4ffa84a138` and wheel SHA-256 as `f32a542d78103231928651a346425fbe612bd0d689e24d62d51a749fe6165e91` for matching preserved files.

The Inspector origin was imported at December 29, 03:49 UTC, before the previous 20:25 PST scan, but was not present in that scan's captured API record. This is a newly observed advisory enrichment, not a newly timed attack. Other 63 fetched OSV controls retain behavior/scope; `22431` through `22480` return 404. Primary feeds/listings and KEV show no substantive change; Open Mercato visible text and PR 2018 incident fields remain unchanged. Socket/Akamai return 403 and GitHub Atom 406. Independent priority-family Bing RSS searches returned unrelated results and were unusable for incident discovery; bounded coverage cannot establish absence. No distributions downloaded or executed, private logs accessed or reported infrastructure contacted.

### Follow-up source check

New records `22395` through `22410` returned 200; `22411` through `22425` returned 404, resume `22411`. Controls `22367` through `22394` retain their behavior and affected scope. Record `22382` adds an origin/import entry without changing the RAT description or affected version; no new payload finding is inferred. The broader review also found [three newly cataloged exploited vulnerabilities](cisa-kev-december-28-2026-sonicwall-movable-type-rocket.md).

Wiz/Snyk/Unit 42 first-eight entries were unchanged; StepSecurity/JFrog listings, 0chain report and magpie/tg metadata were byte-identical. Open Mercato visible text and PR 2018/issue 158 tracked fields were unchanged. Microsoft feed recovered directly with the same head; Socket/Akamai returned 403 and GitHub Atom 406. URL extraction failed and search-tool discovery returned no matches. Three independent Bing RSS priority-family searches returned unrelated results, not usable incident discovery. No new priority-family incident was verified through this bounded review, which cannot establish absence. Public sources only; no distributions executed, secret-bearing logs accessed or reported infrastructure contacted.

## Source check and limits

Reviewed December 28, 2026, starting 10:25 PST / 18:25 UTC, using public advisory and registry metadata. All behavior is source-reported; no distributions were downloaded or executed, no secret-bearing logs accessed, and no reported control infrastructure contacted. New OSV records `22382` through `22394` returned 200; `22395` through `22405` returned 404, resume `22395`. Controls `22367` through `22381` were semantically unchanged except `22378`, which adds GHSA scope and is covered in the [child-canary follow-up](package-theft-beacons-channel-follows-december-27-2026.md#december-28-child-canary-advisory-and-registry-change).

Wiz, Snyk and Unit 42 first-eight feed entries were unchanged; StepSecurity/JFrog listings and full KEV response were byte-identical (`2026.12.23` / 1867). Microsoft required a default-user-agent retry. Socket/Akamai returned 403; GitHub Atom 406. Independent Bing RSS searches for the three priority families returned unrelated results and were unusable for incident discovery. Bounded coverage cannot establish absence of other activity.
