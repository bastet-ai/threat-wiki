# Package relays, beacons and channel follows

December 28, 2026 public advisories describe a Python helper that can turn a host into a remotely directed network relay, a separate obfuscated RAT, two npm install beacons and four WhatsApp forks with unwanted channel-follow actions. Five additional npm malware warnings contain no payload analysis. These are distinct findings, not evidence of one actor or a new Shai-Hulud, Mini Shai-Hulud or TeamPCP wave.

## hbhelper grants remote use of the host as a relay

Amazon Inspector's [MAL-2026-22389](https://api.osv.dev/v1/vulns/MAL-2026-22389) covers `hbhelper` versions `0.2.0`, `0.3.0`, `0.3.1`, `0.3.2`, `0.3.3`, `0.3.4` and `0.3.5`. Presented as a small helper/notes library, it implements a VLESS relay: `start()` / `run()` spawn persistent worker threads, and `pool_worker()` opens outbound TLS WebSockets to `botuptim.bo686878[.]cv:443` using a `/pool` upgrade and fixed UID. The remote service directs connections to arbitrary TCP/UDP targets; the report also identifies multiplexing. The monitoring endpoint `mon.liubo123.eu[.]org` and static authentication material indicate a control/monitoring component; no token is reproduced here.

**The reported activation is through relay-starting functions, not an established automatic install or plain-import trigger.** An outbound-initiated connection can nevertheless grant a remote party the host's network position, including access to destinations reachable from that host. The advisory does not establish that such access occurred at any victim or identify credential theft.

At this review, [PyPI JSON](https://pypi.org/pypi/hbhelper/json) advertises all seven advised releases and latest `0.3.5`; [the simple index](https://pypi.org/simple/hbhelper/) returns 200 without a quarantine marker. This is metadata availability, not an execution or safety test. The advisory records `hb/__init__.py` SHA-256 `486f3f02943e84327878a10046904b4fe37de0f548df6bf136655f36a2095866` from the `0.3.3` wheel, useful for matching retained artifacts without executing them.

Defenders should preserve lockfiles, cached wheels and process/network records; identify applications invoking the relay start functions, inspect existing DNS/proxy/flow logs for the control destinations and investigate outbound fan-out to unexpected internal or external systems. Contain unauthorized relays and review systems reachable through their network identity. Do not connect to the reported service to test it.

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

## Source check and limits

Reviewed December 28, 2026, starting 10:25 PST / 18:25 UTC, using public advisory and registry metadata. All behavior is source-reported; no distributions were downloaded or executed, no secret-bearing logs accessed, and no reported control infrastructure contacted. New OSV records `22382` through `22394` returned 200; `22395` through `22405` returned 404, resume `22395`. Controls `22367` through `22381` were semantically unchanged except `22378`, which adds GHSA scope and is covered in the [child-canary follow-up](package-theft-beacons-channel-follows-december-27-2026.md#december-28-child-canary-advisory-and-registry-change).

Wiz, Snyk and Unit 42 first-eight feed entries were unchanged; StepSecurity/JFrog listings and full KEV response were byte-identical (`2026.12.23` / 1867). Microsoft required a default-user-agent retry. Socket/Akamai returned 403; GitHub Atom 406. Independent Bing RSS searches for the three priority families returned unrelated results and were unusable for incident discovery. Bounded coverage cannot establish absence of other activity.
