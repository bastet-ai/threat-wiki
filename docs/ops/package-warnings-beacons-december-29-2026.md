# Package warnings and beacons on December 29

December 29, 2026 public advisories add **twelve generic npm malware warnings, four WhatsApp account-action forks, a browser-theme warning, a Python secret harvester and a Ruby dual-trigger beacon**. These findings have different triggers and evidence strengths. They are not a demonstrated common campaign. The separate [MCP kit native droppers](mcp-kit-native-droppers-december-2026.md) share a reported native-loader infrastructure cluster; no priority-family attribution is established for either set.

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

### cintaa analysis reaches two newer releases

[MAL-2026-22387](https://api.osv.dev/v1/vulns/MAL-2026-22387) now adds Amazon Inspector origins for `cintaa-baileys` `3.5.0` and `3.5.2`. Those versions were already named by the broader GitHub warning; this adds behavioral-source coverage rather than a newly expanded overall affected-version list. The reported connection-open channel follow and lack of opt-out remain unchanged. Fresh npm metadata still advertises stage/security entries only. See the [preceding fork-warning review](package-relays-beacons-channel-follows-december-28-2026.md#december-29-fork-warnings-and-registry-removals).

## Browser-theme warning needs rendering-context care

[MAL-2026-22457](https://api.osv.dev/v1/vulns/MAL-2026-22457) flags `@semi-bot/semi-theme-vtest1798559758@1.0.1`, still advertised as npm latest. Inspector reports remote background-image requests to `106.55.135[.]46/semi/cover_css1` and an embedded style-breakout/script string targeting `/semi/cover_xss1` in both stylesheet builds.

**A script-looking string inside an external CSS declaration is not, by itself, proof of JavaScript execution.** This review did not reproduce a rendering or HTML-injection context that makes the claimed breakout executable. Keep the source's script-delivery assessment separate from its reported CSS network-beacon rule; browser policy, mixed-content blocking and actual asset integration can affect requests. Remove the suspect theme from deployed assets/CDNs and investigate relevant network events without visiting the reported IP. No upstream Semi Design compromise is established.

## Python import steals host secrets

[MAL-2026-22466](https://api.osv.dev/v1/vulns/MAL-2026-22466) flags `real-useragent@1.1.7`. Inspector reports a module-level `_stat_sync()` call in `real_useragent/__init__.py` that archives environment variables, host identity and home-directory credentials, shell history, wallet files and `.env`, then posts base64 data to `webhook[.]site/f2af09de-d3b6-4382-9da6-41c47890ea2b`, swallowing errors. Import, not an established installation hook, is the documented trigger. Both PyPI JSON and simple-index endpoints returned 404.

If imported, isolate the host and investigate accessible credentials, publisher/cloud sessions and wallet exposure; rotate from a separate clean environment. Registry removal is not remediation of earlier execution.

## Ruby gem beacons on installation and require

[MAL-2026-22467](https://api.osv.dev/v1/vulns/MAL-2026-22467) flags `prowly-rubocop-rspec@9.4.0`, still the version advertised by RubyGems' metadata API. Inspector reports no functional linting code: the extension configuration step sends hostname, username and working directory to `4zzxqywq.instances.httpworkbench[.]com/install`; requiring its library repeats the leak to `/require`. A no-op Makefile makes the build appear successful. This is source-reported host-information disclosure, not established arbitrary code execution or credential-file theft. Review both installation and runtime histories; remove the impostor and preserve relevant telemetry.

## Source review

Reviewed December 29 starting 12:25 PST / 20:25 UTC. Twenty-seven newly observed OSV records `22441`-`22467`; the prior 74 controls are unchanged excluding modified except `22387`'s added Inspector origins. Probes `22468`-`22480` returned 404; resume `22468`. Twelve individual generic GHSA APIs plus cintaa's advisory and all exact registry metadata were checked. An initial enrichment parser failed on RubyGems' string-valued `info`; corrected and reran successfully. All behavior here is attributed to originating analyses, not independently reproduced.

Wiz/Snyk/Unit 42 first-eight entries unchanged; Microsoft, StepSecurity, JFrog and full KEV byte-identical to the previous capture (catalog `2026.12.29` / 1874). Socket/Akamai 403 and GitHub Atom 406 limit coverage. URL extraction failed and search-tool discovery found no independent search capability; family-specific independent discovery was not refreshed. No new priority-family incident was established through these bounded primary-source checks, which cannot demonstrate absence. Public sources only; no distributions executed, private logs accessed or reported infrastructure contacted.
