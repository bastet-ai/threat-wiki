# Exploited SonicWall, Movable Type and Rocket flaws

CISA's December 28, 2026 catalog identifies three more exploited vulnerabilities: SonicWall SMA1000 management authentication bypass, unauthenticated Movable Type Perl execution and Rocket Terminal Emulator Web Edition's unauthenticated network proxy. For affected deployments, patching is only part of the response: assess configuration changes, server compromise and access to networks reachable through the application.

## SonicWall management access can expose the appliance

**CVE-2026-152654**, CWE-288, affects SonicWall SMA1000 appliances. [CISA's catalog](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json) describes an alternate-path authentication bypass in the management console REST API. An unauthenticated attacker who can reach that interface can read configuration and change security-relevant settings. Where SSH is also reachable, exploitation may enable underlying operating-system takeover. This is not a claim that every exposed VPN endpoint grants immediate operating-system execution.

Restrict management access to approved administration paths, preserve administrative/configuration and network records, and check unexpected account, policy and access changes. Apply [SonicWall SNWLID-2026-0024](https://psirt.global.sonicwall.com/vuln-detail/SNWLID-2026-0024) guidance. The advisory URL returned a JavaScript application shell during this review, so **an affected/fixed firmware matrix was not independently retrieved** and no firmware number is asserted here. CISA flags forensic triage as required; a patch does not establish that an earlier intrusion has been removed.

## Movable Type needs both an update and historical review

**CVE-2026-139968**, CWE-94, permits remote unauthenticated arbitrary Perl execution according to CISA. [Six Apart's December 22 security release, updated December 24](https://www.sixapart.jp/movabletype/news/2026/12/22-1100.html), identifies listing-framework RCE and confirms observed attacks against this CVE.

Vendor-fixed releases are **Movable Type 9.3.3, 9.0.13 and 8.8.9**, and **Premium 9.3.3, 9.0.13 and 2.21**. The vendor includes end-of-life branches in the affected population; unsupported installations need action too. Its temporary mitigations are disabling Data API and restricting access to `mt.cgi` and `mt-data-api.cgi`. Review retained access logs for suspicious `mt-data-api.cgi` requests and investigate server-side changes. The notice says its managed cloud installations were updated and MovableType.net is unaffected; do not transfer that assurance to self-hosted installations.

This is distinct from the [December 23 Movable Type additions](cisa-kev-december-23-2026-quantum-catdv-movable-type.md). A shared product and release notice do not make the CVEs interchangeable.

## Rocket can become a bridge into otherwise unreachable networks

**CVE-2026-155261**, CWE-306/CWE-441, allows an unauthenticated remote party to use RTE Web as a proxy, establishing TCP connections over WebSocket to addresses reachable from the application. The immediate defensive question is therefore not just whether the public application is patched, but what internal services its network position could reach.

[Rocket's public notice, updated December 22](https://community.rocketsoftware.com/rocket-host-access-24/rocket-te-web-rte-web-and-rocket-web-deployment-manager-wdm-security-vulnerability-36712), says **RTE Web 10.3.1.5** fixes its vulnerabilities including this CVE, and **WDM 10.3.1.5** fixes the WDM vulnerabilities. Rocket reports exploitation and recommends immediate upgrades. For TE Desktop deployments managed through WDM, update WDM; its notice says no TE Desktop upgrade is required. It also recommends changing mainframe credentials stored in RTE Web or WDM sessions regardless of upgrade status and reviewing access/network logs.

Restrict application exposure and outbound reachability, retain proxy and network-flow records, and investigate unexpected application-originated connections to internal destinations. CISA marks this entry's forensic-triage field **No**; that is not evidence that a particular installation is clean, and does not supersede Rocket's log-review advice.

## Dates, scope and evidence limits

All three entries were added **December 28, 2026** and carry a **December 31, 2026** catalog due date. Ransomware campaign use is **Unknown**, not confirmed absent. Apply deadlines according to the obligations that actually govern the deployment; the catalog date is also a useful prioritization signal outside covered entities.

The complete live catalog changed from `2026.12.23` / 1867 to `2026.12.28` / 1870, released `2026-12-28T18:50:03.3861Z`. All three additions were enumerated against the preceding full capture, not inferred from the feed head. Vendor pages for Six Apart and Rocket were retrieved directly; SonicWall's matrix remains unverified because only an application shell was returned. No exploit was run, customer system accessed, or malicious infrastructure contacted. Reviewed December 28 starting 12:25 PST / 20:25 UTC.
