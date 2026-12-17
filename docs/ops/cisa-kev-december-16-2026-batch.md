# CISA KEV adds 22 vulnerabilities, including FortiWeb, Cisco ASA and IIS2Bleed

**Category:** ops
**First seen:** 2026-12-16 (CISA KEV catalog 2026.12.16)
**Last verified:** 2026-12-16 (this wiki; KEV JSON re-read)

## What changed

CISA's Known Exploited Vulnerabilities catalog moved to **2026.12.16 / 1,850** (released 2026-12-16T20:17:57Z), up from 2026.12.15 / 1,828. **Twenty-two rows were added**, most due **2026-12-19**, with a subset due **2026-12-30**. The batch mixes current critical network-edge flaws with older CVEs, consistent with CISA backfilling evidence of exploitation.

## Current criticals and network-edge rows

| CVE | Vendor / product | Issue | Due |
|---|---|---|---|
| `CVE-2026-142383` | Fortinet FortiWeb | Path traversal authentication bypass; attackers plant admin backdoors that survive patching | 2026-12-19 |
| `CVE-2026-131524` | Cisco Secure Firewall ASA / FTD | Heap-based buffer overflow in VPN web server; CVSS 10.0; root RCE or crash | 2026-12-19 |
| `CVE-2026-145705` | Microsoft Windows | HTTP.sys out-of-bounds read (IIS2Bleed); memory disclosure, can expose ASP.NET machineKey | 2026-12-19 |
| `CVE-2026-120017` | SAP NetWeaver AS ABAP and ABAP Platform | Improper verification of cryptographic signature; auth bypass under certain configurations | 2026-12-19 |
| `CVE-2026-86934` | Claris FileMaker Server | Authorization bypass through user-controlled key; extended privilege header reaches XML W | 2026-12-19 |
| `CVE-2026-58072` | Veeam Service Provider Console | Path traversal; arbitrary file write leading to RCE | 2026-12-19 |
| `CVE-2026-58073` | Veeam Service Provider Console | Authentication bypass via alternate path or channel; impersonate managed agent | 2026-12-19 |
| `CVE-2026-41225` | F5 BIG-IP | Incorrect use of privileged APIs in iControl REST; privileged authenticated attacker can run code | 2026-12-19 |

## Older-CVE backfill additions

| CVE | Vendor / product | Issue | Due |
|---|---|---|---|
| `CVE-2022-32793` | Apple multiple products | Out-of-bounds write in GPU Drivers; kernel memory disclosure | 2026-12-19 |
| `CVE-2022-26771` | Apple multiple products | Memory corruption; arbitrary code with kernel privileges | 2026-12-19 |
| `CVE-2022-0342` | Zyxel multiple firewalls | Improper authentication in CGI program; unauthenticated attacker | 2026-12-19 |
| `CVE-2023-45648` | Apache Tomcat | Improper input validation in HTTP trailer headers | 2026-12-19 |
| `CVE-2024-3157` | Google Chromium | Out-of-bounds write in Compositing; GPU-process sandbox escape | 2026-12-30 |
| `CVE-2024-38474` | Apache HTTP Server | Improper encoding/escaping in mod_rewrite; script execution | 2026-12-19 |
| `CVE-2024-25608` | Liferay Portal and DXP | Open redirect; bypass redirect validation | 2026-12-30 |
| `CVE-2024-37152` | Argo Project Argo CD | Improper authentication; unauthenticated `/api/v1/settings` access | 2026-12-19 |
| `CVE-2025-29927` | Vercel Next.js | Improper authorization; middleware bypass | 2026-12-19 |
| `CVE-2025-4123` | Grafana | XSS and open redirect; malicious frontend plugin | 2026-12-30 |
| `CVE-2025-4388` | Liferay Portal and DXP | Reflected XSS in Marketplace App Manager | 2026-12-19 |
| `CVE-2025-4576` | Liferay Portal and DXP | Reflected XSS in blogs component | 2026-12-19 |
| `CVE-2025-46337` | ADOdb | SQL injection in PostgreSQL `pg_insert` path | 2026-12-19 |
| `CVE-2025-54249` | Adobe Experience Manager | Server-side request forgery | 2026-12-30 |

## Why this matters

1. **Three of the batch are current, actively exploited edge flaws.** FortiWeb CVE-2026-142383, Cisco ASA/FTD CVE-2026-131524 and Windows HTTP.sys CVE-2026-145705 all carry December 19 deadlines.
2. **The backfill list is an alarm about now.** Next.js `CVE-2025-29927`, Argo CD `CVE-2024-37152`, Grafana `CVE-2025-4123` and the Apache/Liferay/Tomcat rows are years old but newly confirmed as exploited; an old CVE KEV'd today is a current threat signal.
3. **The 72-hour deadline compresses remediation.** Most rows are due December 19, 2026, under BOD 26-04 risk-based prioritization and forensic triage guidance.
4. **The KEV notes carry forensic triage citations.** Treat each added row as both a patch obligation and a triage obligation.

## Defender guidance

- Patch FortiWeb to fixed branches and audit admin accounts; patch Cisco ASA/FTD per the December 15 advisories; patch Windows IIS/HTTP.sys and reboot.
- Triage the older backfill CVEs: check whether Next.js middleware protects any live app, whether Argo CD `/api/v1/settings` is exposed, and whether Grafana, Liferay, Tomcat or Apache HTTP Server versions are current.
- Search logs for exploitation of both current and backfilled CVEs; CISA's confirmation of exploitation means public or private exploit activity exists.
- Apply BOD 26-04 prioritization and the forensics triage requirements referenced in each KEV note.
- Inventory internet-facing appliances (FortiWeb, ASA/FTD, BIG-IP, Veeam) and verify management interfaces are not exposed.

## Monitor forward

- Whether CISA adds exploitation timelines or ransomware attribution for the backfilled rows.
- Whether FortiWeb, Cisco ASA/FTD and IIS2Bleed exploitation increases through the December 19 deadline.
- Whether more December 16 rows or additional backfill batches land this week.

Source: CISA KEV catalog 2026.12.16 / 1,850, https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json

## Tags
- ops
- KEV
- CISA
- FortiWeb
- Cisco
- IIS
- SAP
- Veeam
- F5
- Next.js
- Grafana
- active-exploitation
