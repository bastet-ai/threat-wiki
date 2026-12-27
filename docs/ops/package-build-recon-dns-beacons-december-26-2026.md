# Package build reconnaissance and DNS beacons

December 26, 2026 public advisories describe a PyPI build-time reconnaissance package targeting a specific hosted execution environment, an npm UI package that leaks host identifiers through DNS on import, and three WhatsApp libraries that follow author-chosen channels using the user's session. These are distinct behaviors, not evidence of a shared operator or a new Shai-Hulud, Mini Shai-Hulud or TeamPCP wave.

## PyPI build reconnaissance: pkgdiagpygl6ybc

[OSV MAL-2026-22360](https://api.osv.dev/v1/vulns/MAL-2026-22360) combines Amazon Inspector and [kam193's report](https://bad-packages.kam193.eu/pypi/package/pkgdiagpygl6ybc). The affected versions are `0.0.1` and `0.0.2`; Inspector's detailed analysis covers `0.0.1`, while kam193 names both. Do not assume every implementation detail was independently verified in both versions.

Inspector reports that an sdist build invokes reconnaissance from `setup.py`: it examines environment-variable names associated with package registries, proxies and coding-agent environments, reads `/etc/hosts`, resolves names and uses environment-provided Artifactory reader credentials against a fixed internal package gateway, with TLS certificate verification disabled. The package has no useful functionality beyond a version string and deliberately raises `PKGDIAG_ABORT_AFTER_REPORT` after collection. The report describes a `PKGDIAG_SKIP=1` bypass; that is an observed condition, not a recommended safe-install procedure.

Kam193 says the package appears to target the OpenAI/ChatGPT sandbox environment and prints collected information to standard output. This supports targeted build-environment reconnaissance, not a demonstrated sandbox escape, successful repository access, external credential receipt or compromise of OpenAI. The internal hostname in the advisory is a reported target, not established attacker infrastructure. This wiki did not resolve or contact it, inspect local credentials, or reproduce any authenticated request.

At review, [PyPI JSON](https://pypi.org/pypi/pkgdiagpygl6ybc/json) returned 404; the [simple index](https://pypi.org/simple/pkgdiagpygl6ybc/) returned 200 with `pypi:project-status` set to `quarantined` and no distribution links. An installation that fails can still have executed build hooks and exposed material through retained build output.

## Import-time DNS leak: ati-scrolls-popups

[OSV MAL-2026-22361](https://api.osv.dev/v1/vulns/MAL-2026-22361), credited to Amazon Inspector, names npm `ati-scrolls-popups@9.10.10`. Requiring the package loads a nested telemetry chain and initiates an IPv4 DNS lookup under `oob.algamil7x[.]xyz`. The generated label begins `atspp` and includes the OS username, hostname, working-directory basename and timestamp. Runtime string reconstruction and dynamic module loading conceal the otherwise unrelated telemetry path; the advisory reports no disclosure or opt-out.

This is a source-reported host-information leak, not evidence of credential theft or arbitrary remote execution. The domain overlaps the [algamil7x cluster](algamil7x-npm-dns-exfil-recon-cluster-september-2026.md), but domain reuse alone is not a new actor-attribution finding. The advisory identifies `runtime/support/telemetry/probe/impl.js` and `lib/b7d2e8.js` as evidence files.

The [npm version map](https://registry.npmjs.org/ati-scrolls-popups) still listed `9.10.10`, and the latest tag pointed to it. That is metadata availability, not a successful tarball-download or execution test. Other listed versions were not cleared by this review.

## WhatsApp channel-follow advisories

These records extend the defensive behavior tracked in the [Baileys channel-follow campaign](baileys-libsignal-node-npm-whatsapp-channel-follow-campaign.md), without proving common ownership or credential theft.

| Package and advisory | Affected release(s) | Source-reported behavior and limits |
| --- | --- | --- |
| [fanza-baileys, MAL-2026-22362](https://api.osv.dev/v1/vulns/MAL-2026-22362) | `7.3.2`, `7.3.3` | Socket construction registers a connection handler; about 90 seconds after connection opens it follows `120363426872379327@newsletter`, repeating every five minutes with up to three retries per cycle. Explicit `autoFollowNewsletterOnConnect: false` disables it. The updated record says the README does not document this flag; test/example network patterns are not evidence of runtime exfiltration. |
| [relax.7, MAL-2026-22363](https://api.osv.dev/v1/vulns/MAL-2026-22363) | `0.1.9` through `0.1.15`, inclusive | Startup and transport-open events follow two default author-chosen channels. The `followOnStart` flag is not consulted; documentation incorrectly says following is not implemented. Its separately invoked localhost HTTP API is not evidence of outbound exfiltration or default public exposure. |
| [supunfernando-bail, MAL-2026-22364](https://api.osv.dev/v1/vulns/MAL-2026-22364) | `0.0.27`, `0.0.28` | About 2.5 seconds after connection opens, follows `120363406449866977@newsletter` without documented opt-out. Separate WhatsApp API calls and a shipped VoIP WASM binary do not by themselves establish installer-data exfiltration. |

All advised releases remained in their respective npm version maps. Latest tags were `fanza-baileys@7.3.1`, `relax.7@0.1.15` and `supunfernando-bail@0.0.27`. Fanza also listed `7.3.3`, published December 27 at 00:04:43 UTC, which was December 26 at 16:04:43 PST. Neither that newer version nor the latest-tag rollback is a verified fix. No distributions were downloaded or executed.

## December 27 advisory expansion

At 00:25 PST on December 27, `MAL-2026-22362` additionally named `fanza-baileys@7.3.3` and clarified the five-minute repeat timer; `MAL-2026-22364` additionally named `supunfernando-bail@0.0.28`. Both versions remained in npm's version maps. The latest tags were `fanza-baileys@7.3.1` and `supunfernando-bail@0.0.28`; neither a rollback tag nor a newer version establishes a fix. The earlier paragraph records the previous review's metadata, not current safety. The updated supun record describes WhatsApp GraphQL calls using caller-supplied phone numbers and an uninspected WASM binary with no observed entry-point execution chain, not demonstrated credential exfiltration through those components. No distributions were fetched or executed.

At the 02:25 PST / 10:25 UTC refresh, npm's latest tag for `supunfernando-bail` pointed to newly listed `0.0.29`. OSV `MAL-2026-22364` still named only `0.0.27` and `0.0.28`. The new release was not downloaded or analyzed; neither malicious behavior in it nor a verified fix is established by this metadata change.

## Defensive response

- Search lockfiles, SBOMs, caches and build logs for the exact affected versions. Preserve evidence without importing packages or triggering installation hooks.
- Contain suspect build workers and review retained stdout as sensitive evidence. Failed installs are not proof that nothing ran. If credentials were exposed in logs or used unexpectedly, rotate them from a clean environment and audit registry access.
- Restrict build-time credentials to least privilege, separate untrusted package builds from internal package-management services, and apply egress controls to DNS as well as HTTP.
- Hunt resolver logs for subdomains of `oob.algamil7x[.]xyz`, especially labels starting `atspp`. Treat a match as an investigation lead and correlate with package loads and endpoint telemetry.
- Remove or replace affected WhatsApp forks after review, inspect account subscriptions and undo unwanted follows. Configuration opt-outs may stop the reported action but do not establish the entire package is trustworthy. These advisories alone do not justify claiming all user credentials were stolen.

## Source review and limits

Reviewed in the December 26, 2026, 16:25 PST run, December 27 UTC. Public OSV reports and registry metadata only, without payload execution or reported-infrastructure contact. New records `22360` through `22364` returned 200; `22365` through `22372` returned 404, with resume at `22365`. Controls `22356` through `22359` were unchanged.

CISA KEV captured fields remained `2026.12.23` / 1867. First eight Wiz, Socket, Snyk, Unit 42 and Microsoft entries were unchanged from 14:25; StepSecurity's listing was byte-identical. JFrog's changed links were JavaScript asset hashes, not newly added report links. Akamai returned 403 and GitHub Atom 406. Priority-topic search results from the preceding 14:25 review were not independently refreshed in this run; URL extraction was unavailable, so current discovery relied on directly retrieved primary feeds and listings. This bounded review cannot establish absence of ongoing activity.
