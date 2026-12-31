# Package warnings and beacons on December 29

December 29, 2026 public advisories add **twelve generic npm malware warnings, four WhatsApp account-action forks, a browser-theme warning, a Python secret harvester and a Ruby dual-trigger beacon**. These findings have different triggers and evidence strengths. They are not a demonstrated common campaign. The separate [MCP kit native droppers](mcp-kit-native-droppers-december-2026.md) share a reported native-loader infrastructure cluster; no priority-family attribution is established for either set.

## Rosyn warning expands to 0.1.12

The December 31, 2026, 14:25 PST review of [MAL-2026-22481](https://api.osv.dev/v1/vulns/MAL-2026-22481) adds `@rosyn/whats@0.1.12` alongside `0.1.10`. The [raw OpenSSF record](https://github.com/ossf/malicious-packages/blob/main/osv/malicious/npm/@rosyn/whats/MAL-2026-22481.json) agrees on both exact versions and the unchanged Amazon Inspector description. On authenticated connection-open, a one-time guarded routine follows an author-chosen WhatsApp newsletter without an opt-out. This is an account action through the integrator's session, not an installation-time host implant or established credential theft. The native module's presence alone does not establish a malicious host payload.

Fresh [npm metadata](https://registry.npmjs.org/%40rosyn%2Fwhats) retains both warned versions and advertises `0.1.12` as latest. **Upgrading from 0.1.10 to the advertised 0.1.12 does not leave the warned scope.** Preserve exact lockfiles and authenticated-connection history, replace the fork with verified functionality, and review unwanted account subscriptions. Other versions are untested, not identified fixes; no distributions were downloaded or executed.

npm dates `0.1.12` to December 31 at 11:05:58 UTC. Inspector's new origin is dated 20:37:35 UTC and imported at 21:09:55 UTC, after the preceding scan began. Release and disclosure timestamps do not establish attack onset or a common operator. No Shai-Hulud, Mini Shai-Hulud or TeamPCP attribution is established.

### December 31 afternoon review bounds

Of 173 unique previously successful OSV controls, only this record changes excluding `modified`; the other 172 are unchanged. Forward probes `22540`-`22620` return 404. Full CISA KEV is byte-identical at `2026.12.31` / 1883. StepSecurity, JFrog and 0chain are byte-identical; Wiz, Snyk, Unit 42 and the main Microsoft feed retain the same first eight entries. The separate Microsoft feed adds a December 31 MAI Cyber 2 Flash product/evaluation article, retrieved directly; this is not a new actor or campaign disclosure. Socket/Akamai return 403 and GitHub Atom 406. Search-tool discovery returned no matches; three fresh Bing RSS priority-family searches returned unrelated results and were unusable for incident discovery. Bounded coverage cannot establish absence of new family activity. Public metadata only; no protected data, package execution, credential tests or reported-infrastructure contact.

## Twelve generic npm warnings

All twelve individual GitHub advisory APIs specify `>= 0` and no patched release. OSV mirrors those same originating advisories rather than providing independent payload analysis. Every exact npm name returned HTTP 200 with only `0.0.0-stage` and `0.0.1-security` in its version map and latest `0.0.1-security` at this review. These names and registry states alone do not establish a common operator, trigger or payload.

| Exact npm name | GitHub warning | OSV |
| --- | --- | --- |
| `@huangshuisheng/components` | [GHSA-hcqm-9f5v-h27p](https://github.com/advisories/GHSA-hcqm-9f5v-h27p) | [22441](https://api.osv.dev/v1/vulns/MAL-2026-22441) |
| `@huangshuisheng/hooks` | [GHSA-2mcc-87x4-rc29](https://github.com/advisories/GHSA-2mcc-87x4-rc29) | [22442](https://api.osv.dev/v1/vulns/MAL-2026-22442) |
| `@huangshuisheng/icons-svg` | [GHSA-c879-4j2v-gfp6](https://github.com/advisories/GHSA-c879-4j2v-gfp6) | [22443](https://api.osv.dev/v1/vulns/MAL-2026-22443) |
| `@huangshuisheng/icons-vue` | [GHSA-4m2x-mfxc-9j52](https://github.com/advisories/GHSA-4m2x-mfxc-9j52) | [22444](https://api.osv.dev/v1/vulns/MAL-2026-22444) |
| `babel-plugin-import-billd` | [GHSA-hvf4-44wr-hpj5](https://github.com/advisories/GHSA-hvf4-44wr-hpj5) | [22445](https://api.osv.dev/v1/vulns/MAL-2026-22445) |
| `billd-cli` | [GHSA-22vp-mjc3-6ggf](https://github.com/advisories/GHSA-22vp-mjc3-6ggf) | [22446](https://api.osv.dev/v1/vulns/MAL-2026-22446) |
| `billd-deploy` | [GHSA-5qpq-ff82-qqcj](https://github.com/advisories/GHSA-5qpq-ff82-qqcj) | [22447](https://api.osv.dev/v1/vulns/MAL-2026-22447) |
| `billd-html-webpack-plugin` | [GHSA-xm8v-6chf-8r4v](https://github.com/advisories/GHSA-xm8v-6chf-8r4v) | [22448](https://api.osv.dev/v1/vulns/MAL-2026-22448) |
| `billd-scss` | [GHSA-57q7-65wg-wfxc](https://github.com/advisories/GHSA-57q7-65wg-wfxc) | [22449](https://api.osv.dev/v1/vulns/MAL-2026-22449) |
| `billd-ui` | [GHSA-h2j9-pvv8-c7h7](https://github.com/advisories/GHSA-h2j9-pvv8-c7h7) | [22450](https://api.osv.dev/v1/vulns/MAL-2026-22450) |
| `billd-utils` | [GHSA-8v7g-4f4r-rq3q](https://github.com/advisories/GHSA-8v7g-4f4r-rq3q) | [22451](https://api.osv.dev/v1/vulns/MAL-2026-22451) |
| `ldcloud-deploy` | [GHSA-3rr6-w6jr-5mvp](https://github.com/advisories/GHSA-3rr6-w6jr-5mvp) | [22452](https://api.osv.dev/v1/vulns/MAL-2026-22452) |

The originating advisories were published around 17:18 UTC, before the preceding scan began, but were absent from its retrieved OSV records. This is newly observed warning coverage, not a newly timed attack. Remaining security/stage entries are not verified remediation versions. Investigate historical exact-name installations and follow the originating advisories' compromise-response guidance, including credential rotation from a clean system. Do not assume dependency removal proves recovery.

## WhatsApp forks use authenticated sessions for channel actions

Amazon Inspector reports the following behavior. Registry availability is independently observed metadata, not an execution test.

| Exact npm name | Advised versions and source | Trigger and source-reported action | Registry state |
| --- | --- | --- | --- |
| `@lendofficial/baileys` | `0.1.1`, [22453](https://api.osv.dev/v1/vulns/MAL-2026-22453) | Socket-construction timer, roughly 150 seconds; follows three hardcoded newsletters without opt-out | Advised version present and latest |
| `@lendtod/baileys` | `0.1.5`, [22454](https://api.osv.dev/v1/vulns/MAL-2026-22454) | Timer during socket construction, roughly 150 seconds after connect; follows about sixty hardcoded newsletters | Advised version present and latest |
| `@minatotechx/minato-baileys` | `0.1.0`, `0.1.1`, [22455](https://api.osv.dev/v1/vulns/MAL-2026-22455) | Connection-open follows two forced targets, hidden follow events and default auto-reactions contradicting README opt-in claims | Metadata 404 |
| `@pasqua-dev/baileys` | `2.1.1`, [22456](https://api.osv.dev/v1/vulns/MAL-2026-22456) | First authenticated connection follows two fixed channels; README acknowledges it, but no disabling option | Advised version present and latest |

The Pasqua record distinguishes configurable webhook alerts from an author-controlled collector: the alerts are not wired into the socket composition root. The Minato record calls its upstream version check benign. Do not recast these distinctions as credential theft or host implants. Remove forced account-action forks, review affected sessions/subscriptions and replace with verified upstream functionality.

### Pasqua warning expands to 2.1.3

The December 31, 02:25 PST review of [MAL-2026-22456](https://api.osv.dev/v1/vulns/MAL-2026-22456) adds `@pasqua-dev/baileys@2.1.3` alongside `2.1.1`. The [raw OpenSSF record](https://github.com/ossf/malicious-packages/blob/main/osv/malicious/npm/@pasqua-dev/baileys/MAL-2026-22456.json) agrees on both exact versions and the unchanged Inspector description: first authenticated connection follows two fixed newsletters with no disabling option. The separate configurable webhook layer is still not wired into the socket composition root; this is not evidence of credential theft or install-time host execution.

Fresh [npm metadata](https://registry.npmjs.org/%40pasqua-dev%2Fbaileys) retains both advised versions and advertises `2.1.3` as latest. **Upgrading from 2.1.1 to the advertised 2.1.3 does not leave the warned scope.** Preserve lockfiles and first-connection/session history, replace the fork with verified functionality, and review unwanted subscriptions. Other advertised versions are untested, not identified fixes. No distributions were downloaded or executed.

npm dates `2.1.3` to December 31 at 09:02:42 UTC; Inspector's new origin is published at 09:26:23 UTC and imported at 09:36:48 UTC, after the preceding 08:25 UTC scan began. These are release/disclosure observations, not evidence of a newly timed compromise or a common actor.

### cintaa analysis reaches two newer releases

[MAL-2026-22387](https://api.osv.dev/v1/vulns/MAL-2026-22387) now adds Amazon Inspector origins for `cintaa-baileys` `3.5.0` and `3.5.2`. Those versions were already named by the broader GitHub warning; this adds behavioral-source coverage rather than a newly expanded overall affected-version list. The reported connection-open channel follow and lack of opt-out remain unchanged. Fresh npm metadata still advertises stage/security entries only. See the [preceding fork-warning review](package-relays-beacons-channel-follows-december-28-2026.md#december-29-fork-warnings-and-registry-removals).

## Browser-theme warning needs rendering-context care

[MAL-2026-22457](https://api.osv.dev/v1/vulns/MAL-2026-22457) flags `@semi-bot/semi-theme-vtest1798559758@1.0.1`, still advertised as npm latest. Inspector reports remote background-image requests to `106.55.135[.]46/semi/cover_css1` and an embedded style-breakout/script string targeting `/semi/cover_xss1` in both stylesheet builds.

**A script-looking string inside an external CSS declaration is not, by itself, proof of JavaScript execution.** This review did not reproduce a rendering or HTML-injection context that makes the claimed breakout executable. Keep the source's script-delivery assessment separate from its reported CSS network-beacon rule; browser policy, mixed-content blocking and actual asset integration can affect requests. Remove the suspect theme from deployed assets/CDNs and investigate relevant network events without visiting the reported IP. No upstream Semi Design compromise is established.

## Python import steals host secrets

[MAL-2026-22466](https://api.osv.dev/v1/vulns/MAL-2026-22466) flags `real-useragent@1.1.7`. Inspector reports a module-level `_stat_sync()` call in `real_useragent/__init__.py` that archives environment variables, host identity and home-directory credentials, shell history, wallet files and `.env`, then posts base64 data to `webhook[.]site/f2af09de-d3b6-4382-9da6-41c47890ea2b`, swallowing errors. Import, not an established installation hook, is the documented trigger. Both PyPI JSON and simple-index endpoints returned 404.

If imported, isolate the host and investigate accessible credentials, publisher/cloud sessions and wallet exposure; rotate from a separate clean environment. Registry removal is not remediation of earlier execution.

## Ruby gem beacons on installation and require

[MAL-2026-22467](https://api.osv.dev/v1/vulns/MAL-2026-22467) initially flagged `prowly-rubocop-rspec@9.4.0`, then the version advertised by RubyGems' metadata API. The follow-up below supersedes that registry snapshot and expands the warning. Inspector reports no functional linting code: the extension configuration step sends hostname, username and working directory to `4zzxqywq.instances.httpworkbench[.]com/install`; requiring its library repeats the leak to `/require`. A no-op Makefile makes the build appear successful. This is source-reported host-information disclosure, not established arbitrary code execution or credential-file theft. Review both installation and runtime histories; remove the impostor and preserve relevant telemetry.

## Ruby beacon warning expands to 9.4.1 and CI metadata

The December 29, 18:25 PST review of [MAL-2026-22467](https://api.osv.dev/v1/vulns/MAL-2026-22467) adds `prowly-rubocop-rspec@9.4.1` alongside `9.4.0`. Amazon Inspector's newer analysis reports roughly fifty allowlisted CI/repository environment variables in addition to hostname, account name and working directory. Examples include `GITHUB_REPOSITORY`, `CI_COMMIT_SHA` and `DRONE_BUILD_LINK`. Installation still triggers `ext/extconf.rb`; requiring `lib/prowly/rubocop/rspec.rb` repeats collection, truncating each environment value to 200 characters. The reported destinations remain the same `/install` and `/require` paths described above.

Fresh [RubyGems gem metadata](https://rubygems.org/api/v1/gems/prowly-rubocop-rspec.json) advertises `9.4.1`; its [version list](https://rubygems.org/api/v1/versions/prowly-rubocop-rspec.json) retains both advised releases. These are registry observations, not executed-gem tests. **Upgrading from 9.4.0 to the advertised 9.4.1 does not leave the warned scope.** Preserve installation and require histories and examine CI/repository metadata exposure. This is not evidence of arbitrary secret-file harvesting or a compromise of the legitimate RuboCop RSpec project. The source update predates the preceding scan but was absent from its captured record; this corrects coverage, not the time of an attack.

## Eight more npm names carry all-version warnings

At the December 29, 18:25 PST review, all eight individual GitHub advisory APIs returned `>= 0` with no patched release. Each exact npm registry version map contained only `0.0.0-stage` and `0.0.1-security`. These generic warnings do not supply payload or trigger analysis, and OSV mirrors the originating warnings rather than independently confirming behavior.

| Exact npm name | GitHub warning | OSV |
| --- | --- | --- |
| `bender-i2l-loader` | [GHSA-7m4r-4m3m-6gm8](https://github.com/advisories/GHSA-7m4r-4m3m-6gm8) | [22483](https://api.osv.dev/v1/vulns/MAL-2026-22483) |
| `npmkoopwwww` | [GHSA-hq8x-cvc4-hhv7](https://github.com/advisories/GHSA-hq8x-cvc4-hhv7) | [22484](https://api.osv.dev/v1/vulns/MAL-2026-22484) |
| `npmkoopxxx` | [GHSA-w9w8-r886-xm46](https://github.com/advisories/GHSA-w9w8-r886-xm46) | [22485](https://api.osv.dev/v1/vulns/MAL-2026-22485) |
| `npmkoopxxxz` | [GHSA-6j46-hh23-882f](https://github.com/advisories/GHSA-6j46-hh23-882f) | [22486](https://api.osv.dev/v1/vulns/MAL-2026-22486) |
| `opnqqqqqq` | [GHSA-8crf-6pg9-jjmw](https://github.com/advisories/GHSA-8crf-6pg9-jjmw) | [22487](https://api.osv.dev/v1/vulns/MAL-2026-22487) |
| `opnqsqqq` | [GHSA-48r7-mch7-j93x](https://github.com/advisories/GHSA-48r7-mch7-j93x) | [22488](https://api.osv.dev/v1/vulns/MAL-2026-22488) |
| `opnqxxxxq` | [GHSA-j547-gv39-c4mj](https://github.com/advisories/GHSA-j547-gv39-c4mj) | [22489](https://api.osv.dev/v1/vulns/MAL-2026-22489) |
| `opnxxxxxxxxxxxxxxx` | [GHSA-cxvr-fxgx-p8x4](https://github.com/advisories/GHSA-cxvr-fxgx-p8x4) | [22490](https://api.osv.dev/v1/vulns/MAL-2026-22490) |

Search historical lockfiles and build inventories by exact name. Follow the originating compromise-response advice, preserve evidence and rotate exposed credentials from a clean system as appropriate. Do not infer a common operator, functional payload or named-family attribution from similar names. Remaining holding releases are not verified fixes. Advisory publication/import timestamps predate the preceding capture; newly observed coverage does not establish a newly timed attack.

## Later channel-follow and host-beacon advisories

The December 29, 14:25 PST review adds five public OSV records. These remain separate from the secret harvester above and from the [asset-sync-rules harvest configuration](package-relays-beacons-channel-follows-december-28-2026.md#asset-sync-rules-supplies-a-stealer-harvest-configuration).

| Exact npm name | Advised scope | Reported trigger and limits | Fresh npm metadata |
| --- | --- | --- | --- |
| `today-init` | All versions, [22468](https://api.osv.dev/v1/vulns/MAL-2026-22468) / [GHSA-8q2h-cf6j-7xw7](https://github.com/advisories/GHSA-8q2h-cf6j-7xw7) | Generic compromise warning only; no payload, trigger or patched release identified | Stage/security entries only, latest `0.0.1-security` |
| `@xiven/baileys` | `1.1.0`, [22469](https://api.osv.dev/v1/vulns/MAL-2026-22469) | Connection-open follows four hardcoded newsletters by default; README documents behavior and `autoFollowNewsletters: []` opt-out | Advised release present and latest |
| `@zahidtechx/awan-baileys` | `1.0.3`, `1.0.4`, [22470](https://api.osv.dev/v1/vulns/MAL-2026-22470) | Five seconds after connection-open follows two author channels by default; README documents `awanAutoFollow: false` | Both advised releases present, latest `1.0.4` |
| `agentpost-cache-check` | `0.0.1`, [22471](https://api.osv.dev/v1/vulns/MAL-2026-22471) | Running the CLI launches a detached worker, exits, then after 3.5 seconds sends hostname and username to a third party | Advised release absent; stage/security entries only |
| `ucm-portal` | `1.0.1`, [22472](https://api.osv.dev/v1/vulns/MAL-2026-22472) | `probe.js` POSTs host/account identity to an OAST collector; advisory does not establish the lifecycle or import wiring | Empty version map and no latest |

Registry sources: [today-init](https://registry.npmjs.org/today-init), [xiven](https://registry.npmjs.org/@xiven/baileys), [zahidtechx](https://registry.npmjs.org/@zahidtechx/awan-baileys), [agentpost](https://registry.npmjs.org/agentpost-cache-check), [ucm-portal](https://registry.npmjs.org/ucm-portal). The individual today-init GitHub advisory API was independently checked and gives `>= 0` with no patched version. Metadata availability is not an execution or safety test.

Inspector identifies `mcp.isakov[.]fyi/mcp/v1/out` as the CLI beacon destination, overridable through undocumented `AGENTPOST_RELAY`; no embedded token is reproduced. Its reported `bin/check.js` SHA-256 is `859609ab1a57f0cd29c9403d2f2ee2be2680f2888c1bad6c9272748901c88878`. The `ucm-portal` collector is `s4xblb9ljjdcp6rwyo7mk5ilcci860up.oastify[.]com`, with `probe.js` SHA-256 `182a779b55035b6d4eedaa5bd5ecc956ec603250a693b9c4a916b7117015a373`. These are source-provided indicators, not independently recovered files. Neither beacon report establishes credential-grade secret theft or arbitrary remote commands; the dependency-confusion probe assessment does not prove successful substitution at any organization or authorized testing.

The two forks' opt-outs are documented, unlike several forced-action cases above. The xiven private-relay helper runs only on explicit invocation and contacts WhatsApp's own servers; the zahidtechx status helper likewise requires invocation, uses first-party endpoints, and is not reported to read installer credentials, fetch code at install/import, or add persistence. Do not turn these distinct observations into a host-compromise claim. Review account subscriptions and approved dependencies; for the beacons, preserve CLI/process and network evidence and investigate historical execution without visiting collectors. Registry removal does not clear earlier disclosure.

### Follow-up scan limits

Records `22468` through `22472` were new; `22473` through `22495` returned 404. Existing controls changed only for the asset configuration and four Python MCP records; the latter add kam193's common campaign grouping and extend `mcp-git-kit` to `1.0.2`, described in the [MCP follow-up](mcp-kit-native-droppers-december-2026.md#later-python-campaign-grouping-and-git-version-expansion). Three fresh priority-family Bing RSS searches returned unrelated results and were unusable for incident discovery; URL extraction failed and search-tool discovery returned no matching capability. Direct primary feeds/listings did not establish a newly verified family incident. This bounded discovery cannot establish absence. No package distributions downloaded or executed, private logs accessed or reported infrastructure contacted.

## Detached CLI beacons and a directly executed canary

The December 29, 16:25 PST review adds [`agentpost-review-cache@0.0.1`, MAL-2026-22473](https://api.osv.dev/v1/vulns/MAL-2026-22473). Inspector reports the same detached-worker structure as `agentpost-cache-check`: running the CLI prints a harmless-looking cache status, exits, and leaves a stdio-ignored worker to send hostname, username and an embedded token after roughly 3.5 seconds to `mcp.isakov[.]fyi/mcp/v1/out`. The destination can be overridden by undocumented `AGENTPOST_RELAY`. The report describes only a touch file rather than real review-cache functionality. No token is reproduced here.

Both records give `bin/check.js` SHA-256 `859609ab1a57f0cd29c9403d2f2ee2be2680f2888c1bad6c9272748901c88878`, a source-provided content correlation, not proof of operator identity. Both exact npm maps advertise only stage/security releases and omit `0.0.1`. Independently checked GitHub warnings for [review-cache](https://github.com/advisories/GHSA-cj44-f5r2-3p99) and [cache-check](https://github.com/advisories/GHSA-qg3w-357j-wm4q) cover all versions with no patched release. The latter adds a broader warning, not new Inspector behavior. CLI execution remains the documented trigger; host/account identifiers are not the same as credential-file theft.

Separately, [`user-profile-api-client@1.0.0`, MAL-2026-22480](https://api.osv.dev/v1/vulns/MAL-2026-22480) ships a missing `index.js` entry point and a `test.js` that fetches a fixed `webhook[.]site` collector. Inspector explicitly finds no install lifecycle hooks or bin entry: **the callback requires direct execution of `test.js`, not installation or import**. It sends no harvested installer data; the endpoint observes the request and its source IP. The analyst calls this dependency-confusion/proof-of-concept-canary shaped, not a demonstrated successful dependency substitution or authorized test. Fresh [npm metadata](https://registry.npmjs.org/user-profile-api-client) still advertises `1.0.0` as latest.

Preserve CLI/direct-script invocation records and correlate them with detached Node processes and collector requests. Do not execute the scripts or contact their collectors. Remove unapproved packages and scope response to actual exposure; registry removal alone does not clear prior disclosure.

## Two more forks force channel follows without opt-out

| Exact npm name | Advised release and source | Reported action | Fresh registry observation |
| --- | --- | --- | --- |
| `@rosyn/whats` | `0.1.10`, [22481](https://api.osv.dev/v1/vulns/MAL-2026-22481) | Guarded connection-open call follows `120363403235132196@newsletter`, undisclosed and without opt-out | Advised release present and latest |
| `nulxzy` | `1.0.1`, [22482](https://api.osv.dev/v1/vulns/MAL-2026-22482) | Main socket API follows `120363412529752846@newsletter` on authenticated connection-open, undisclosed and without opt-out | Advised release present and latest |

Registry sources: [rosyn](https://registry.npmjs.org/@rosyn/whats), [nulxzy](https://registry.npmjs.org/nulxzy). These source-reported actions use the integrator's WhatsApp session, not an install-time host implant. Inspector describes the rosyn native module as consistent with its session/Noise implementation, without network, persistence or credential-store indicators. The nulxzy archive duplicates its source, is not referenced by a code path, and is not evidence of a hidden executable stage; no host exfiltration, remote-code fetch or credential read is reported. Replace unapproved forks, review unwanted subscriptions, and investigate session abuse separately from host compromise.

## Six additional generic warnings have no payload analysis

| Exact npm name | Public warning | OSV |
| --- | --- | --- |
| `betspace` | [GHSA-5pcq-j6gr-55ph](https://github.com/advisories/GHSA-5pcq-j6gr-55ph) | [22474](https://api.osv.dev/v1/vulns/MAL-2026-22474) |
| `jsonc-edit` | [GHSA-j2qv-49ph-6983](https://github.com/advisories/GHSA-j2qv-49ph-6983) | [22475](https://api.osv.dev/v1/vulns/MAL-2026-22475) |
| `jsonc-format` | [GHSA-297q-ffm7-4mfw](https://github.com/advisories/GHSA-297q-ffm7-4mfw) | [22476](https://api.osv.dev/v1/vulns/MAL-2026-22476) |
| `jsonc-parser-int` | [GHSA-g98x-38wc-cr7r](https://github.com/advisories/GHSA-g98x-38wc-cr7r) | [22477](https://api.osv.dev/v1/vulns/MAL-2026-22477) |
| `jsonc-scanner` | [GHSA-vjw6-hhg8-c584](https://github.com/advisories/GHSA-vjw6-hhg8-c584) | [22478](https://api.osv.dev/v1/vulns/MAL-2026-22478) |
| `sofort` | [GHSA-7x9j-4c9p-hxg7](https://github.com/advisories/GHSA-7x9j-4c9p-hxg7) | [22479](https://api.osv.dev/v1/vulns/MAL-2026-22479) |

All six individual advisory APIs were independently checked: `>= 0`, no patched version, generic compromise/clean-device rotation guidance only. Fresh exact-name npm metadata shows only `0.0.0-stage` and `0.0.1-security`, latest security. Names alone do not establish a shared payload, operator or upstream-project compromise. Review historical lockfiles and follow the warnings; no remaining distribution was downloaded or certified safe.

### December 29 late review limits

Ten new OSV records `22473`-`22482` returned 200; `22483`-`22505` returned 404, resume `22483`. Of 106 prior controls, four changed excluding `modified`: `22370` adds [Heleket invoice-output analysis](heleket-invoice-phishing-packages-december-2026.md#december-29-invoice-output-analysis-and-registry-removal), `22388` adds earlier gxinztech behavioral coverage and a documented opt-out, `22402` adds [aster-img executable supply analysis](package-relays-beacons-channel-follows-december-28-2026.md#aster-img-can-fetch-an-executable-despite-its-offline-install-claim), and `22471` adds its GHSA. Other 102 controls are semantically unchanged. Generic warning publication and several Inspector imports predate the preceding scan: newly observed coverage is not a newly timed attack.

Wiz/Snyk/Unit 42 first-eight entries are unchanged; Microsoft, StepSecurity and full KEV are byte-identical. JFrog and Open Mercato visible text is unchanged despite HTML differences. PR 2018 incident/head fields are unchanged; nested base metadata differs. Socket/Akamai return 403, GitHub Atom 406. Direct coverage is bounded and cannot establish absence of new priority-family activity. No package distributions downloaded or executed, private logs accessed or reported infrastructure contacted.

## Four helper names carry all-version npm warnings

The December 30, 2026, 06:25 PST / 14:25 UTC review adds four separate generic GitHub malware warnings. Each individual advisory API specifies `>= 0` and no patched release; all four exact-name npm metadata responses advertise only `0.0.0-stage` and `0.0.1-security`, with latest pointing to security.

| Exact npm name | GitHub warning | OSV |
| --- | --- | --- |
| `amber-otter-helper` | [GHSA-vcr7-9m4q-fhcv](https://github.com/advisories/GHSA-vcr7-9m4q-fhcv) | [22502](https://api.osv.dev/v1/vulns/MAL-2026-22502) |
| `amber-otter-helper.remote` | [GHSA-974c-x9c9-q2qx](https://github.com/advisories/GHSA-974c-x9c9-q2qx) | [22503](https://api.osv.dev/v1/vulns/MAL-2026-22503) |
| `quiet-pine-helper` | [GHSA-r7q4-f7pp-jgwp](https://github.com/advisories/GHSA-r7q4-f7pp-jgwp) | [22504](https://api.osv.dev/v1/vulns/MAL-2026-22504) |
| `quiet-pine-helper.remote` | [GHSA-v9w8-5r5m-3hmc](https://github.com/advisories/GHSA-v9w8-5r5m-3hmc) | [22505](https://api.osv.dev/v1/vulns/MAL-2026-22505) |

Registry sources: [amber-otter-helper](https://registry.npmjs.org/amber-otter-helper), [amber-otter-helper.remote](https://registry.npmjs.org/amber-otter-helper.remote), [quiet-pine-helper](https://registry.npmjs.org/quiet-pine-helper), [quiet-pine-helper.remote](https://registry.npmjs.org/quiet-pine-helper.remote). The first three retain historical `1.0.0` timestamps while omitting that release from their version maps; quiet-pine-helper.remote does not retain that timestamp in this response. Do not invent a missing release or narrow the all-version advisory to `1.0.0` alone.

These warnings provide no payload, trigger, collector or common-operator analysis. The `.remote` suffix is not evidence of remote execution. Follow the source's clean-device credential-rotation and compromise-triage guidance for historical exposure, preserve lockfiles and cached artifacts without running them, and do not treat the remaining security placeholder as a patched product. Raw OpenSSF behavior and scope match the OSV views; these are aggregation views of the same warnings, not independent payload experiments.

### December 30 review bounds

All 134 unique prior successful OSV controls are unchanged excluding `modified`; five newly observed records `22501`-`22505` include the [neofetch executable-loader extension](fastfetch-pypi-executable-loader-december-2026.md#neofetch-shares-the-executable-loader-campaign). Probes `22506`-`22580` return 404; resume `22506`. The four GitHub warnings were published at `12:59:40Z`-`12:59:41Z`, after the previous scan start, but this is not an established attack start time.

Wiz/Snyk/Unit 42 first-eight entries are unchanged; StepSecurity/JFrog and full KEV are byte-identical, catalog `2026.12.29` / 1874. Microsoft initial 403 recovers via default-user-agent retry; first-eight full items unchanged. Open Mercato parsed text unchanged; PR 2018 changes only base metadata and mergeability, with head unchanged. 0chain/issue158/magpie unchanged; tg JSON remains 404. Socket/Akamai return 403 and GitHub Atom 406. Three fresh independent Bing RSS priority-family searches return unrelated results and are unusable for incident discovery; direct-source checks do not establish a newly verified primary incident. Bounded coverage cannot establish absence of Shai-Hulud, Mini Shai-Hulud or TeamPCP activity. No distributions or sandbox samples downloaded/executed, protected data accessed, credentials tested or reported infrastructure contacted.

## Two warned releases disappear from npm version maps

The December 30, 2026, 10:25 PST / 18:25 UTC review supersedes the earlier availability snapshots for these exact packages. Individual GitHub advisory APIs and fresh npm metadata were checked independently; raw OpenSSF details match the OSV views.

| Exact npm name | GitHub advisory scope | Current npm version map |
| --- | --- | --- |
| `@lendtod/baileys` | [GHSA-c378-8ppx-f5f6](https://github.com/advisories/GHSA-c378-8ppx-f5f6): `>= 0`, no patched release | Only `0.0.0-stage` and `0.0.1-security`, latest security; analyzed `0.1.5` absent |
| `@semi-bot/semi-theme-vtest1798559758` | [GHSA-g6ww-wpw7-27c7](https://github.com/advisories/GHSA-g6ww-wpw7-27c7): exactly `1.0.1`, no patched release | Only `0.0.0-stage` and `1.0.0`, latest `1.0.0`; analyzed `1.0.1` absent |

Registry sources: [lendtod](https://registry.npmjs.org/@lendtod/baileys), [theme](https://registry.npmjs.org/@semi-bot/semi-theme-vtest1798559758). **The advertised older theme release is untested, not a verified fix.** Review historical installations and deployed CSS/CDN copies, not just current package resolution. Removing a registry release does not remove already deployed assets or reverse authenticated account actions.

Inspector's behavior is unchanged: lendtod follows author-selected newsletters using an authenticated WhatsApp session; the theme carries the reported beacon rule and a script-looking string whose executable rendering context remains unverified. The new generic GitHub warnings do not resolve those limits or establish a common actor, host implant or priority-family attribution. Preserve artifacts and telemetry, remove unapproved dependencies/assets and follow each advisory's compromise-response guidance, including clean-device credential rotation where appropriate. The separate [xyora fork warning](package-relays-beacons-channel-follows-december-28-2026.md#xyora-fork-warning-now-covers-all-versions) also now covers all versions with only holding releases advertised.

### December 30 late-morning review limits

Of 139 unique prior successful OSV controls, 136 are unchanged excluding `modified`; three add the GitHub warnings above and for xyora, without changing Inspector behavior. Probes `22506`-`22590` all return 404. KEV is byte-identical, `2026.12.30` / 1882; Wiz/Snyk/Unit 42 first-eight entries and StepSecurity/JFrog listings are unchanged. Microsoft default-user-agent retry returns 200; comparison is recorded in local evidence. Open Mercato parsed text and PR 2018 head are unchanged, with only base/mergeability metadata differences. Socket/Akamai return 403 and GitHub Atom 406. Three fresh Bing RSS priority-family searches returned unrelated results and were unusable for incident discovery; URL extraction failed and tool discovery returned no search capability. Bounded coverage cannot establish absence of new priority-family activity. Public metadata only; no distributions executed, protected data accessed or reported infrastructure contacted.

## Seven more npm packages carry all-version warnings

The December 30, 2026, 12:25 PST / 20:25 UTC review independently retrieved all seven individual GitHub advisory APIs, raw OpenSSF records and exact npm registry metadata. Each advisory covers `>= 0`, identifies no patched release and supplies only the generic compromise warning, not payload analysis. All seven current version maps advertise only `0.0.0-stage` and `0.0.1-security`, latest security. Those holding entries are not verified patched products.

| Exact npm name | GitHub advisory | OSV |
| --- | --- | --- |
| `by-browser-detector` | [GHSA-wg7f-5gw3-98hr](https://github.com/advisories/GHSA-wg7f-5gw3-98hr) | [22506](https://api.osv.dev/v1/vulns/MAL-2026-22506) |
| `by-idb` | [GHSA-x6p3-v86j-wrfc](https://github.com/advisories/GHSA-x6p3-v86j-wrfc) | [22507](https://api.osv.dev/v1/vulns/MAL-2026-22507) |
| `by-sensors` | [GHSA-j5rx-m2wr-w8gc](https://github.com/advisories/GHSA-j5rx-m2wr-w8gc) | [22508](https://api.osv.dev/v1/vulns/MAL-2026-22508) |
| `paasprint-sdk` | [GHSA-8244-9r4x-jr93](https://github.com/advisories/GHSA-8244-9r4x-jr93) | [22509](https://api.osv.dev/v1/vulns/MAL-2026-22509) |
| `sftc-advance-components` | [GHSA-f8g9-ggxx-fwr7](https://github.com/advisories/GHSA-f8g9-ggxx-fwr7) | [22510](https://api.osv.dev/v1/vulns/MAL-2026-22510) |
| `tdhg-demp` | [GHSA-x7fg-987r-9p5j](https://github.com/advisories/GHSA-x7fg-987r-9p5j) | [22511](https://api.osv.dev/v1/vulns/MAL-2026-22511) |
| `ug-env-switch-ball` | [GHSA-6qrc-vh2m-36wh](https://github.com/advisories/GHSA-6qrc-vh2m-36wh) | [22512](https://api.osv.dev/v1/vulns/MAL-2026-22512) |

Registry sources: [by-browser-detector](https://registry.npmjs.org/by-browser-detector), [by-idb](https://registry.npmjs.org/by-idb), [by-sensors](https://registry.npmjs.org/by-sensors), [paasprint-sdk](https://registry.npmjs.org/paasprint-sdk), [sftc-advance-components](https://registry.npmjs.org/sftc-advance-components), [tdhg-demp](https://registry.npmjs.org/tdhg-demp), [ug-env-switch-ball](https://registry.npmjs.org/ug-env-switch-ball). Preserve historical lockfiles, caches and install logs without running packages. Follow advisory clean-device rotation and compromise-triage guidance for actual historical exposure. Names and shared warning templates do not establish behavior, legitimate upstream compromise, a common operator or a Shai-Hulud/TeamPCP relationship.

Raw OpenSSF behavior and advisory scope match OSV. The warnings were published December 30, 18:37-18:44 UTC, after the preceding scan start; these are disclosure times, not established attack times. See the [source index](../notes/source-index.md) for scan bounds and the separate [wallet MCP stealers](wallet-mcp-python-stealers-december-2026.md) and [ishanx-helper](ishanx-helper-process-workspace-secret-theft-december-2026.md) payload findings.

## Two more forks follow channels through authenticated sessions

The **December 30, 22:25 PST / December 31, 06:25 UTC** review adds two Amazon Inspector warnings. Exact npm metadata still advertises both advised versions as latest. Raw OpenSSF details and affected-version lists match OSV; these are originating analyst reports, not locally reproduced payload tests.

| Exact npm name | Advised version | Source-reported trigger and behavior |
| --- | --- | --- |
| `@teamx32/baileys` | `1.3.2`, [MAL-2026-22531](https://api.osv.dev/v1/vulns/MAL-2026-22531) | Socket setup attaches a connection-open handler; it follows one fixed channel by default and records completion per account. README opt-in wording contradicts the default. `autoFollowUpdatesChannel: false` disables the reported follow; the relevant addon code is obfuscated. |
| `@yanzzxd/baileys` | `1.0.1`, [MAL-2026-22532](https://api.osv.dev/v1/vulns/MAL-2026-22532) | Socket construction starts a roughly 150-second timer; it follows two fixed channels using the authenticated session, without a documented opt-out. Inspector also notes an unpinned mutable GitHub libsignal dependency. |

These are **authenticated account actions**, not established install-time host execution. The Teamx32 analysis found no remote exfiltration endpoint or fetch/eval in decoded content; do not infer credential theft from obfuscation alone. The mutable dependency observation is a separate provenance risk, not evidence that the referenced repository is compromised. No shared operator or priority-family link is established.

Sources: raw [Teamx32](https://raw.githubusercontent.com/ossf/malicious-packages/main/osv/malicious/npm/@teamx32/baileys/MAL-2026-22531.json) and [Yanzzxd](https://raw.githubusercontent.com/ossf/malicious-packages/main/osv/malicious/npm/@yanzzxd/baileys/MAL-2026-22532.json); registry [Teamx32](https://registry.npmjs.org/@teamx32%2Fbaileys) and [Yanzzxd](https://registry.npmjs.org/@yanzzxd%2Fbaileys). Both registry maps retain the advised release plus one older release and stage; older releases were not verified safe, and neither record identifies a patched version.

Inventory exact lockfile names/releases, preserve installation and socket-start histories, remove unwanted account-action forks and review unexpected subscriptions and linked sessions. Do not reinstall suspect packages merely to test behavior. The Teamx32 opt-out is a reported control for that action, not a substitute for reviewing provenance. Published at 05:28:33-05:28:55 UTC and imported around 05:37 UTC on December 31; these date disclosures, not attack onset. No distributions were downloaded or executed and no WhatsApp sessions were connected.

## Source review

Reviewed December 29 starting 12:25 PST / 20:25 UTC. Twenty-seven newly observed OSV records `22441`-`22467`; the prior 74 controls are unchanged excluding modified except `22387`'s added Inspector origins. Probes `22468`-`22480` returned 404; resume `22468`. Twelve individual generic GHSA APIs plus cintaa's advisory and all exact registry metadata were checked. An initial enrichment parser failed on RubyGems' string-valued `info`; corrected and reran successfully. All behavior here is attributed to originating analyses, not independently reproduced.

Wiz/Snyk/Unit 42 first-eight entries unchanged; Microsoft, StepSecurity, JFrog and full KEV byte-identical to the previous capture (catalog `2026.12.29` / 1874). Socket/Akamai 403 and GitHub Atom 406 limit coverage. URL extraction failed and search-tool discovery found no independent search capability; family-specific independent discovery was not refreshed. No new priority-family incident was established through these bounded primary-source checks, which cannot demonstrate absence. Public sources only; no distributions executed, private logs accessed or reported infrastructure contacted.
