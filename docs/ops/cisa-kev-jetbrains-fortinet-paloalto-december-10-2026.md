# CISA KEV December 10, 2026

**Category:** ops
**First seen:** 2026-12-10
**Last verified:** 2026-12-11 (this wiki, KEV JSON pulled ~21:30 UTC, catalog 2026.12.11 / 1,826)

## What happened

CISA moved the KEV catalog on December 10, adding **four rows**, all dated `2026-12-10`, taking the catalog from **2026.12.09 / 1,821** to **2026.12.10 / 1,825**. All three carry the BOD 26-04 forensics-triage citation in the notes field.

| CVE | Product | Mechanism (per catalog) | Date added | KEV due | Forensic triage |
|---|---|---|---|---|---|
| CVE-2026-136858 | JetBrains TeamCity | Authorization bypass through user-controlled key in build-agent registration; unauthenticated remote attacker impersonates and takes over an authorized build agent (CWE-639) | 2026-12-10 | 2026-12-13 | Yes |
| CVE-2026-147577 | Fortinet FortiAnalyzer and FortiManager | Improper authentication; unauthenticated attacker executes administrative commands via crafted HTTP or HTTPS requests (CWE-287) | 2026-12-10 | 2026-12-13 | Yes |
| CVE-2026-0342 | Palo Alto Networks PAN-OS | Improper verification of cryptographic signature in SAML authentication; unauthenticated attacker causes DoS or unauthorized requests to internal services (CWE-347) | 2026-12-10 | 2026-12-24 | No |
| CVE-2026-105519 | Microsoft Windows IIS | Improper resolution of path equivalence; unauthenticated attacker executes code over a network, requires an affected application to use ASP.NET Forms authentication and configuration-based access restrictions on a protected endpoint (CWE-41) | 2026-12-10 | 2026-12-13 | Yes |

## Why this batch matters

1. **Two compressed clocks, one day.** The JetBrains TeamCity and Fortinet FortiAnalyzer/FortiManager rows are both due **2026-12-13**, a three-day BOD clock, the same compressed posture this wiki logged on the October 13 Ivanti/Windows Shell pair. Federal owners have a weekend-sized window on a CI/CD build-agent appliance and a network-management appliance simultaneously.
2. **The Palo Alto row is the odd one out.** CVE-2026-0342 carries a **2026-12-24** due date (two weeks) and no forensics triage, a different posture than the two compressed rows. It is still a SAML-authentication flaw on an edge firewall, unauthenticated, and the catalog notes cite the vendor advisory at security.paloaltonetworks.com.
3. **BOD 26-04 triage language appears in every row's notes.** All four rows cite BOD 26-04 and the Forensics Triage Requirements implementation guidance. KEV rows are becoming two-part obligations (deadline + triage), consistent with the October 13 Windows Shell row.
4. **Vendor advisory citations are live.** JetBrains (blog.jetbrains.com/teamcity/2026/12/cve-2026-136858), Fortinet (fortiguard.com/psirt/FG-IR-26-290), Palo Alto (security.paloaltonetworks.com/CVE-2026-0342), Microsoft (msrc.microsoft.com/update-guide/vulnerability/CVE-2026-105519).

## Dec. 11 update: one new row, Vite CVE-2026-140097

CISA added **CVE-2026-140097** (Vite, "Improper Encoding or Escaping of Output Vulnerability", CWE-116) on **2026-12-11**, taking the catalog from 2026.12.10 / 1,825 to **2026.12.11 / 1,826**. Due **2026-12-14**, forensic triage yes, ransomware campaign use unknown. The notes cite GHSA-p4f5-76q4-ffq7 ("Remote code execution using `__vite-browser-external` virtual module", Critical 9.1, submitted with AI assistance, Nov 10, 2026) and the NVD entry. Full capture -> [Vite dev-server RCE page](vite-dev-server-rce-cve-2026-140097-kev-december-2026.md).

## Monitor forward

- Patch/triage confirmation on the three **2026-12-13** rows (JetBrains, Fortinet, Windows IIS) before the deadline; whether the Palo Alto row matures beyond the catalog row.
- Whether CISA adds forensics-triage citations to future rows (it now appears on every December 10 row).
- Whether the JetBrains and Fortinet advisories get exploitation-detail follow-ups (actor attribution, session mechanics).
