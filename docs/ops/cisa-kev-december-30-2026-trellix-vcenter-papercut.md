# Exploited Trellix, vCenter and PaperCut flaws

CISA now lists eight exploited vulnerabilities across Trellix HX Console, VMware vCenter and PaperCut NG/MF. PaperCut independently confirms attacks chaining multiple flaws into Application Server code execution. Upgrade and investigate prior access; a clean version check does not establish recovery.

## Eight additions with two deadlines

The [complete CISA KEV feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json), retrieved December 30, 2026 starting 08:25 PST / 16:25 UTC, advances to `2026.12.30` with 1882 entries. A full comparison finds exactly eight additions, no removed entries and no changes to previously captured rows. These are catalog additions, not eight newly disclosed vulnerabilities or evidence of a common actor. Ransomware-use status is `Unknown` for all eight.

| CVE | CISA-reported exposure and impact | Due date | Forensic triage field |
| --- | --- | --- | --- |
| `CVE-2026-107105` | Unauthenticated HX Console authorization bypass permits arbitrary uploads into the security-content update directory. | January 2, 2027 | No |
| `CVE-2026-107101` | HX Console Host-header validation weakness bypasses authentication and exposes protected information. | January 2, 2027 | No |
| `CVE-2026-13403` | Unauthenticated HX Console PDF-generation SSRF permits server-side requests and command execution. | January 2, 2027 | Yes |
| `CVE-2026-149566` | Network-accessible vCenter sendmail command injection requires administrative privileges. | January 2, 2027 | Yes |
| `CVE-2026-94182` | PaperCut Release Station XML-RPC weak authentication permits an unauthenticated attacker to obtain a valid token. | January 2, 2027 | Yes |
| `CVE-2026-160616` | An authenticated nonprivileged PaperCut API user can modify restricted configuration and security settings. | January 13, 2027 | No |
| `CVE-2026-160618` | Privileged PaperCut MF API access can write attacker-controlled content to paths writable by the Application Server. | January 13, 2027 | No |
| `CVE-2026-160619` | PaperCut MF deserialization can execute code if an attacker can place a crafted file in a sensitive location. | January 2, 2027 | Yes |

The catalog's `forensicTriage: No` is a field value, not evidence that compromise investigation is unnecessary. Follow the applicable CISA directive and vendor instructions; do not interpret the later dates for two PaperCut components as permission to postpone containment of an exposed chained attack surface.

## Trellix scope is confirmed, firmware is not

CISA explicitly says the three HX Console vulnerabilities can be chained. Restrict console reachability, preserve appliance and access evidence, and obtain the product-specific update and recovery instructions from Trellix. The [HX update notice](https://www.trellix.com/trust/security-update-for-trellix-hx-appliances/) and [security-advisory index](https://www.trellix.com/trust/information-security/security-advisory/) returned 403; alternate retrieval attempts failed with transport errors. No affected/fixed firmware matrix was verified in this review. Do not infer an appliance version or a confirmed attacker sequence from the catalog descriptions alone.

## vCenter requires an administrator, not just network access

[Broadcom VMSA-2026-0012.1](https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/39937), initially published December 17 and updated December 18, describes `CVE-2026-149566` as authenticated sendmail-workflow command injection, CVSS v3 7.2. Preserve the administrator prerequisite; this is not an unauthenticated vCenter takeover by itself.

The vendor response matrix lists:

- vCenter `9.1.x.x`: fixed in `9.1.2.0100`.
- vCenter `9.0.x.x`: fixed in `9.0.2.0400`.
- vCenter `8.0`: fixed in `8.0 U3n`.
- Cloud Foundation `5.x`: async patch to `8.0 U3n`, following the linked async-patching guide. Telco deployments use their specific vendor guidance.

No workaround is listed. Inventory the actual vCenter component, not only its surrounding Cloud Foundation version. Preserve administrator-session, authentication, mail-configuration and host-execution timelines; investigate unexpected child processes and access before updating. This is defensive triage guidance, not a published indicator set or evidence that every other CVE in the multi-product advisory is exploited.

## PaperCut needs both the new release and station hardening

The [December 29 PaperCut bulletin](https://www.papercut.com/kb/Main/papercut-ng-mf-security-bulletin-29-dec-2026/), reviewed with its December 30 status, confirms a small number of attacks against internet-facing servers before release. It reports chains of up to four vulnerabilities and multiple steps to achieve remote code execution. It had not confirmed a subsequent wave as of its update; that is not an all-clear.

**Upgrade NG/MF to `26.0.8` or, on the 25.x branch, `25.0.15`.** The bulletin directs 24.x and earlier installations to `26.0.8`; no fix for these issues is provided on those older branches. Upgrade Application and Site Servers together, update secondary print servers, keep installations on the same release branch, and verify the installed version. Review the vendor upgrade checklist for feature changes. Hive, Pocket, Mobility Print and Print Deploy are excluded from this particular bulletin's affected scope, not declared free of unrelated vulnerabilities.

The [earlier December bulletin](https://www.papercut.com/kb/Main/security-bulletin-dec-2026/) places the initial `CVE-2026-94182` fix at `26.0.7` / `25.0.14`, but those releases are not sufficient for the later chain. Its Release Station configuration steps remain required, including for sites that do not use Release Stations:

- Set `auth.release-station.allowed-addresses` to actual Release Station IP addresses; use `127.0.0.1` when none are used.
- Set `security.release-station.legacy-authentication-enabled=N` in `[install dir]/server/security.properties`. Upgraded installations otherwise retain the legacy default.
- Coordinate station upgrades and new authentication settings. Disabling legacy authentication breaks existing station connections until that work is complete.

The older bulletin still says exploitation is not known, while the later bulletin confirms attacks and the current KEV lists exploitation. Preserve those source dates rather than adopting the older FAQ as a current negative.

### Hunt before reconnecting

PaperCut recommends checking every installation, including upgraded ones. Preserve logs, configuration and backups before remediation changes. Review:

- Unfamiliar or short-lived internal users, administrator-lookalike names and unexpected privilege changes.
- Unexpected scan actions, Site Servers or integration settings; log messages naming `Scan to Archive`, `pcsite` / `pcsite.local`, or internal-user creation through card self-registration.
- Unexpected JARs in `[install dir]/server/lib-ext/`, missing or altered `server.log`, unexplained restarts and Application Server security alerts.
- Unrecognized outbound Application Server connections, including vendor-reported `89.124.117.240`. Search existing telemetry only; do not contact the address. Absence of this IP does not exclude compromise.

Keep inbound internet access blocked, including via reverse proxies, while upgrading and investigating. Restrict internal reachability to trusted clients. If compromise is suspected, preserve evidence and follow incident response before a coordinated rebuild and restoration from a known-clean pre-compromise backup. Do not wipe a production print server merely because an indicator list exists. Check authentication material and connected services according to the actual exposure.

## December 31 catalog reference correction

The full KEV feed retrieved at the December 31, 08:25 PST / 16:25 UTC review advances to `2026.12.31` but remains at 1882 entries. Comparing complete CVE-keyed rows with the preceding successful capture finds **no additions or removals** and exactly two changed rows, both restricted to the vendor bulletin URL in `notes`:

- `CVE-2026-94182` now points to the [earlier December Release Station bulletin](https://www.papercut.com/kb/Main/security-bulletin-dec-2026/).
- `CVE-2026-160616` now points to the [December 29 chained-vulnerability bulletin](https://www.papercut.com/kb/Main/papercut-ng-mf-security-bulletin-29-dec-2026/).

Their deadlines, forensic-triage fields and required actions are unchanged; all other vulnerability rows are identical. This is a catalog-reference correction, not a new exploitation report or a reason to change the upgrade and station-hardening guidance above. The bulletin bodies were previously reviewed; this follow-up verifies the catalog delta, not a fresh revalidation of every vendor instruction.

## Review limits

Public sources only. The full KEV comparison, two PaperCut bulletins and Broadcom response matrix were checked directly. Trellix firmware remains unverified because vendor retrieval failed. No exploit requests, credential tests, private logs, package distributions or reported attacker infrastructure were accessed. This review does not identify a common actor or establish new Shai-Hulud, Mini Shai-Hulud or TeamPCP activity. Wider source coverage and limitations are recorded in the [source index](../notes/source-index.md).
