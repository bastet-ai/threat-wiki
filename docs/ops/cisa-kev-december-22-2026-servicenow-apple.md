# CISA KEV December 22: ServiceNow unsafe reflection and Apple SQL injection

**Category:** ops
**First seen:** 2026-12-22 (CISA KEV `2026.12.22`, 1,863 entries)
**Last verified:** 2026-12-22 (CISA KEV JSON, NVD, Apple advisory 150281, ServiceNow KB3241765 via secondary reporting)

## Tags
- ops
- CISA KEV
- ServiceNow
- AI Platform
- CWE-470
- sandbox escape
- Apple
- iOS
- iPadOS
- MobileBackup
- SQL injection
- active exploitation

## Summary

CISA added two entries on December 22, 2026, both with a due date of December 25, 2026 and forensic triage required:

- **ServiceNow AI Platform unsafe reflection (CVE-2026-138442)**, CWE-470, CVSS 4.0 9.3. An unauthenticated remote attacker can bypass script sandbox restrictions and execute arbitrary code on an affected instance. ServiceNow disclosed the flaw and patched on December 17, 2026; its CVE record says limited exploitation was detected before remediation and affected customers were notified directly.
- **Apple iOS and iPadOS SQL injection (CVE-2026-145459)**, CWE-89. Processing a maliciously crafted SQLite database during backup may lead to arbitrary code execution. Apple shipped the fix in iOS 27.3.1 and iPadOS 27.3.1 on December 21, 2026 and says the issue may have been exploited in an extremely sophisticated attack against specific targeted individuals on versions before iOS 27.3.

## ServiceNow CVE-2026-138442

- **Advisory:** ServiceNow KB3241765 also covers two other flaws in the same December 17 batch, one High (CVSS 8.7 XSS) and one Medium (CVSS 6.9 data modification). Tracked internally as PRB2090664.
- **Exploitation status conflict:** the CVE record says ServiceNow detected limited exploitation before remediation and notified affected customers; the KB3241765 quick summary says ServiceNow found no evidence of malicious exploitation. CISA's KEV listing and SSVC data treat it as actively exploited (`automatable: yes`, `technicalImpact: total`). Preserve both vendor statements.
- **Affected release lines (CVE record):** Yokohama before Patch 13 Hot Fix 5a; Zurich before Patch 10 Hot Fix 4b, Patch 12, Patch 12a and Patch 13; Australia before Patch 5, Patch 5a, Patch 6, Patch 7 and Patch 8; Brazil before Patch 1 and Patch 2.
- **Fixed builds per KB3241765:** Zurich Patch 12 W46+, Patch 12m W46+, Patch 12a W46+, Patch 13 W46+; Australia Patch 5a W46+, Patch 5b W46+, Patch 5c, Patch 6 W46+, Patch 6m W46+, Patch 7 W46+, Patch 8 W46+, Patch 9; Brazil Patch 2 W46+ and Patch 2m. ServiceNow hosted instances were updated.
- **Risk read:** unauthenticated network access, low complexity, no user interaction, high confidentiality, integrity and availability impact. The script sandbox is the boundary, and the reward is arbitrary code on an instance that holds business rules, flows and third-party API keys.
- **Secondary reporting notes** that the November Patching Program delivered Zurich Patch 12a W48 or Australia Patch 5b W48, and that a single update to a listed build covers all three CVEs; applying only the earliest sandbox-only build leaves the XSS and data-modification flaws open.

## Apple CVE-2026-145459

- **Advisory:** "About the security content of iOS 27.3.1 and iPadOS 27.3.1", published December 21, 2026; CISA notes link to Apple support article 150281.
- **Component:** MobileBackup.
- **Impact:** processing a maliciously crafted SQLite database may lead to arbitrary code execution. The fix restricts the folders where SQLite databases are processed during backup.
- **Exploitation statement:** Apple is aware of a report that the issue may have been exploited in an extremely sophisticated attack against specific targeted individuals on versions of iOS before iOS 27.3.
- **Credit:** Maddie Stone of OpenAI and Bill Marczak of The Citizen Lab at the University of Toronto's Munk School.
- **Affected devices:** iPhone 11 and later; iPad Pro 12.9-inch 4th generation and later; iPad Pro 11-inch 2nd generation and later; iPad Air 4th generation and later; iPad 9th generation and later; iPad mini 6th generation and later.
- **Same release also fixes:** CVE-2026-114015 in `boringssl` (certificate validation) and CVE-2026-145443 in WebKit (IP address disclosure with Private Relay on).

## Why it matters

- **ServiceNow AI Platform flaws have been a recurring 2026 chain.** This is at least the third ServiceNow AI Platform sandbox-escape advisory tracked this year; the December fix is also the one that must be applied to self-hosted and partner-hosted instances.
- **Hosted is not the same as patched.** ServiceNow deployed the update to hosted instances, but customers running self-hosted or partner-hosted copies must verify build levels themselves.
- **Apple's wording implies targeted spyware-class use.** High-value individuals should treat older iOS versions as exposed until upgraded to iOS 27.3.1.
- **A malicious backup database is an unusual entry point.** Anyone accepting or restoring iOS backups from untrusted sources should understand the backup-parsing boundary.

## Defender guidance

- Inventory ServiceNow AI Platform deployments: confirm hosted versus self-hosted/partner-hosted and exact patch or weekly build tag against KB3241765 before declaring fixed.
- Patch ServiceNow to at least the listed build for the release family; the same update covers the 8.7 and 6.9 flaws.
- If compromise is suspected, inspect instance script execution logs, outbound requests, credential use and integration calls for signs of sandbox escape; follow CISA forensics triage guidance.
- Upgrade iPhones and iPads to iOS 27.3.1/iPadOS 27.3.1 or later. For targeted individuals, treat older iOS versions as potentially compromised, apply modern MFA, and review sessions.
- Do not treat ServiceNow's KB quick summary as proof there was no exploitation: preserve the CVE record's limited-exploitation statement alongside it.

## Monitor forward

- Whether ServiceNow updates KB3241765 to reconcile the conflicting exploitation statements.
- Additional victim disclosures or exploit activity tied to CVE-2026-138442.
- Any Apple update or further reporting on CVE-2026-145459 targets, the precise attack chain and whether older iPads or iPadOS builds need separate patches.
- Further CISA KEV additions for the other two ServiceNow CVEs in the same batch.

## Sources
- CISA KEV catalog `2026.12.22` (released 2026-12-22T17:44Z): [known_exploited_vulnerabilities.json](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json)
- ServiceNow KB3241765 (via NVD and secondary summaries): [https://support.servicenow.com/kb?id=kb_article_view&sysparm_article=KB3241765](https://support.servicenow.com/kb?id=kb_article_view&sysparm_article=KB3241765)
- NVD: [CVE-2026-138442](https://nvd.nist.gov/vuln/detail/CVE-2026-138442)
- Apple: [About the security content of iOS 27.3.1 and iPadOS 27.3.1](https://support.apple.com/en-us/150281)
- NVD: [CVE-2026-145459](https://nvd.nist.gov/vuln/detail/CVE-2026-145459)
