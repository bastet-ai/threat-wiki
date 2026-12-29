# Package theft, beacons and channel follows

Five December 27, 2026 advisories describe different risks, not one attributed campaign: a PyPI install-time file and credential harvester, two npm host-information beacons, an npm WhatsApp channel-follow side effect, and a separate version-specific malware warning. Registry removal and a newer latest tag do not establish cleanup or a verified fix.

## tg-rizzu-sync install-time theft

Amazon Inspector's [MAL-2026-22380](https://api.osv.dev/v1/vulns/MAL-2026-22380) identifies `tg-rizzu-sync@0.1.0`. Its source distribution's `setup.py` defines a custom setuptools install command that searches system and application directories, reads source/configuration/database files, collects selected secret-bearing environment variables and Telegram-token-shaped strings, dumps SQLite databases, and archives up to 1,500 files as `rizzu_full_data.zip`. The reported destinations are Telegram bot API `sendMessage` and `sendDocument` operations with hardcoded chat ID `8359688241`. This is automatic install-hook behavior, not a function the integrator deliberately invokes.

At 12:25 PST / 20:25 UTC, [PyPI JSON](https://pypi.org/pypi/tg-rizzu-sync/json) still advertised `0.1.0` as its only release and [the simple index](https://pypi.org/simple/tg-rizzu-sync/) returned one distribution link without a quarantine marker. The 14:25 PST / 22:25 UTC review found JSON returning 404 and the simple index explicitly marking the project `quarantined`, with **no distribution links**. This supersedes the earlier availability observation, but does not establish cleanup of previously exposed systems. These are registry metadata observations, not installation tests. No distribution was downloaded or executed.

The updated OSV record, modified `2026-12-27T21:15:03.248110925Z`, now includes [kam193's report](https://bad-packages.kam193.eu/pypi/package/tg-rizzu-sync), which places the same `0.1.0` release in the `2026-12-tg-hosting-utils` campaign. See the earlier [Telegram install-time theft package batch](osv-december-24-2026-batch.md#pypi-tg-hosting-utils-campaign). This is a source-reported campaign grouping, not an independent operator attribution and not a Shai-Hulud, Mini Shai-Hulud or TeamPCP link. The affected version and Amazon Inspector's reported trigger and theft behavior are unchanged.

Preserve lockfiles, pip/build logs and cached artifacts. If the install hook ran, isolate the affected build runner or host, preserve evidence and rotate potentially exposed credentials from a clean environment. Review existing Telegram egress records and access to source/configuration/database material. Package removal alone cannot revoke copied secrets.

## Two npm beacons with different triggers

| Package and advised version | Trigger and reported disclosure | Live npm metadata |
| --- | --- | --- |
| [`@shvmkj/shipsy-child-canary@1.0.2`](https://api.osv.dev/v1/vulns/MAL-2026-22378) | A `postinstall` hook POSTs package.json, a test identifier, event label and `NODE_ENV` to `wb.shipsy[.]io` at `/webhook/package-lock.json`. The receiving service also sees the source IP. | Advised version present; latest `1.0.3`, untested and not a verified fix. |
| [`@usaa-grp-payments-web-experience/bk-aem-tools@9.9.10`](https://api.osv.dev/v1/vulns/MAL-2026-22379) | Importing the package triggers DNS resolution beneath `oob.algamil7x[.]xyz`, disclosing username, hostname, working-directory basename, timestamp and a `bkaem` label. | Advised version present and latest. |

The first advisory explicitly reports **no credential reads, environment dump or remote-code fetch/execution**. A canary label does not make an unconditional install beacon opt-in, but it also does not establish full host takeover. The second advisory describes encoded strings and indirect module loading that obscure the DNS behavior. Its source-level call chain and evidence-file paths should be retained as reported, not treated as locally reproduced analysis.

Review existing installation, module-load, DNS and proxy records before broad remediation. Block unapproved package versions and investigate the data actually exposed. The organizational-looking package scope and collector hostname do not establish organizational authorization, ownership of the publisher account or a victim breach. A matching domain is a correlation lead to the [algamil7x cluster](algamil7x-npm-dns-exfil-recon-cluster-september-2026.md), not proof of shared operator identity.

Registry sources: [shipsy-child-canary](https://registry.npmjs.org/@shvmkj/shipsy-child-canary), [bk-aem-tools](https://registry.npmjs.org/@usaa-grp-payments-web-experience/bk-aem-tools).

## Baileys fork silently follows an author-chosen channel

[MAL-2026-22377](https://api.osv.dev/v1/vulns/MAL-2026-22377) covers `@rixxcodexyz/baileys` versions `7.3.1` and `7.3.2`. Amazon Inspector reports that a `connection.update` handler resolves a hardcoded WhatsApp channel invite and issues a FOLLOW when the socket opens. There is no configuration flag to disable it. The preinstall script only checks the Node version; the unwanted account action happens during normal authenticated connection setup, not installation.

Both releases remain in [npm metadata](https://registry.npmjs.org/@rixxcodexyz/baileys), with `7.3.2` latest. Investigate unwanted channel subscriptions and replace the unapproved fork after review. This advisory does not establish credential theft or remote code execution. See the broader [Baileys channel-follow pattern](baileys-libsignal-node-npm-whatsapp-channel-follow-campaign.md).

## Cobalt exact-version malware warning

[GHSA-cqv2-v487-6x6m](https://github.com/advisories/GHSA-cqv2-v487-6x6m) and [MAL-2026-22376](https://api.osv.dev/v1/vulns/MAL-2026-22376) flag `@rudyrustam/cobalt@6.0.1`. The GHSA provides a general compromise and clean-device credential-rotation warning, without payload, trigger or network details and without a patched version.

The [npm version map](https://registry.npmjs.org/@rudyrustam/cobalt) omits `6.0.1` but retains its publication timestamp, `2026-12-27T12:23:38.979Z`. Only `0.0.0-stage` remains in the version map and latest tag. This is consistent with removal of the advised release, not verified safety of the remaining package. Search retained caches and historical installation records; follow the advisory's containment and credential-rotation guidance for affected systems.

## December 29 registry follow-up

The December 29, 2026 review starting 08:25 PST / 16:25 UTC found both [PyPI JSON](https://pypi.org/pypi/tg-rizzu-sync/json) and [the simple index](https://pypi.org/simple/tg-rizzu-sync/) returning 404. The simple endpoint no longer serves the previously observed quarantine notice. This supersedes that visible registry state, not the historical install-time theft assessment; no restored availability, host recovery or eradication is established. OSV `MAL-2026-22380` is unchanged excluding its modified timestamp. No distributions were downloaded or executed.

## December 27 quarantine follow-up

At 14:25 PST / 22:25 UTC, the registry and advisory checks above established the quarantine transition and added source-reported campaign grouping. Controls `22367` through `22379` were semantically unchanged; `22380` was the only changed advisory record. Probes `22381` through `22400` returned 404, with resume unchanged at `22381`. First eight Wiz, Socket, Snyk, Unit 42 and Microsoft feed entries were unchanged; StepSecurity/JFrog listings and the full CISA KEV response remained byte-identical (`2026.12.23` / 1867). Akamai returned 403 and GitHub Atom 406. These bounded checks do not prove absence of other incidents.

## December 28 child-canary advisory and registry change

At the December 28, 10:25 PST / 18:25 UTC review, [MAL-2026-22378](https://api.osv.dev/v1/vulns/MAL-2026-22378) adds [GHSA-8727-cm78-rfqh](https://github.com/advisories/GHSA-8727-cm78-rfqh), whose affected range starts at `0` and whose generic warning advises clean-device credential rotation. Amazon Inspector's version-specific `1.0.2` beacon description is unchanged and explicitly does not report credential reads or remote-code execution. Do not treat the broader generic warning as newly observed payload behavior.

[Live npm metadata](https://registry.npmjs.org/@shvmkj/shipsy-child-canary) now retains only `0.0.0-stage` and latest `0.0.1-security`; the previously observed `1.0.2` and `1.0.3` releases are absent. This supersedes the December 27 version-map observation, not evidence of cleanup or verified safety of retained distributions. Separate parent-canary/helper warnings and other December 28 findings are documented in [package relays, beacons and channel follows](package-relays-beacons-channel-follows-december-28-2026.md).

## Source check and limits

Reviewed in the December 27, 2026, 12:25 PST / 20:25 UTC run using public advisory and registry metadata only. Behavior above is source-reported, not independently execution-tested. No evidence here establishes Shai-Hulud, Mini Shai-Hulud or TeamPCP attribution, a single operator behind the five records, or confirmed victim impact. No reported collector, channel or bot was contacted.

OSV controls `22367` through `22375` were semantically unchanged; new `22376` through `22380` returned 200, and `22381` through `22395` returned 404. Resume at `22381`. First eight Wiz, Socket, Snyk, Unit 42 and Microsoft feed entries were unchanged; StepSecurity/JFrog listings and the complete CISA KEV response were byte-identical (`2026.12.23` / 1867). Akamai returned 403 and GitHub Atom 406; the individual Cobalt advisory API was accessible. The combined date-constrained priority-topic search returned a redirect/script shell rather than usable incident discovery; independent family discovery was therefore limited. Bounded coverage does not prove absence of new activity.
