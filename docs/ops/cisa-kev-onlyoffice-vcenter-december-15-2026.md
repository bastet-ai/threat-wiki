# CISA KEV adds ONLYOFFICE Workspace and VMware vCenter flaws (Dec 15, 2026)

**Category:** ops
**First seen:** 2026-12-15 (CISA KEV catalog 2026.12.15)
**Last verified:** 2026-12-16 (this wiki, 531st sweep; KEV JSON + NVD re-read)

## What changed

CISA's Known Exploited Vulnerabilities catalog moved to **2026.12.15 / 1,828** (released 2026-12-15T17:48:53Z), up from 2026.12.11 / 1,826. Two rows were added, both with **due date 2026-12-18**, forensic triage yes, known ransomware campaign use unknown, and CVSS v3.1 **9.8 CRITICAL**.

### CVE-2026-142119 - ONLYOFFICE Workspace

- Vendor/product: ONLYOFFICE Workspace
- Name: Insufficient Verification of Data Authenticity Vulnerability
- CWE: CWE-345, CWE-502
- Description: ONLYOFFICE Workspace versions **12.8 and earlier running on Mono** do not validate the integrity of ViewState data on the affected authentication page. An unauthenticated remote attacker can execute arbitrary commands with the privileges of the ONLYOFFICE service account.
- Published: 2026-12-07T09:18:45Z (NVD)
- Fixed: ONLYOFFICE Workspace 12.9
- References: https://www.onlyoffice.com/blog/2026/11/onlyoffice-workspace-12-9 ; https://barricadecyber.com/onlyoffice-community-server-viewstate-rce/ ; https://nvd.nist.gov/vuln/detail/CVE-2026-142119

### CVE-2026-123903 - VMware vCenter Server

- Vendor/product: Broadcom VMware vCenter Server
- Name: Improper Authentication Vulnerability
- CWE: CWE-287
- Description: vSphere Directory Service (**vmdir**) authentication bypass. An unauthenticated remote attacker with network access to the affected service can bypass authentication and perform unauthorized privileged directory operations, potentially allowing administrator account creation and access to sensitive vCenter SSO information.
- Published: 2026-11-26T11:17:00Z (NVD)
- Fixed versions: vCenter Server **9.1.2**, **9.0.2.0300**, **8.0 U3m**; VMware Cloud Foundation **5.2.5**; VMware Telco Cloud Platform/Infrastructure **3.0 through 5.2** via KB463501
- References: https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/39626 ; https://www.hivepro.com/threat-advisory/ai-driven-actor-hijacks-vcenter-sso-via-cve-2026-123903 ; https://nvd.nist.gov/vuln/detail/CVE-2026-123903

## Why this matters

1. **Both are unauthenticated network-facing criticals with a three-day KEV due date.** The compressed deadline follows the BOD 26-04 risk-based update posture.
2. **vCenter vmdir bypass is identity-plane damage.** A successful vmdir operation can mint administrator accounts and reach vCenter SSO material, so rotate credentials and review directory changes even after patching.
3. **ONLYOFFICE viewstate RCE is a Linux/Mono deployment issue.** The precondition is Linux deployments on Mono, a common self-hosted configuration; ViewState integrity bugs have a long exploitation history.
4. **The KEV text carries forensic triage requirements.** Both rows mark forensic triage yes and reference BOD 26-04 implementation guidance.

## Defender guidance

- Patch ONLYOFFICE Workspace to 12.9 or later on Linux/Mono deployments; if patching is delayed, isolate the login endpoint and discontinue use if mitigations are unavailable.
- Patch vCenter Server to the fixed build for your branch (9.1.2, 9.0.2.0300, 8.0 U3m) and VMware Cloud Foundation 5.2.5.
- Review vmdir and SSO logs for unauthorized privileged directory operations, administrator-account creation, and anomalous authentication events; rotate affected service credentials.
- Review ONLYOFFICE web server logs for ViewState tampering and unexpected service-account child processes.
- Apply BOD 26-04 prioritization and forensic triage guidance as indicated in the KEV notes.

## Monitor forward

- Whether the 2026-12-18 deadline passes with adoption; whether exploitation reporting follows.
- Whether CISA adds exploitation detail or ransomware attribution.
- Whether more ONLYOFFICE or vCenter rows land in KEV this week.

Source: CISA KEV catalog 2026.12.15 / 1,828, https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json ; NVD CVE-2026-142119 and CVE-2026-123903

## Tags
- ops
- KEV
- CISA
- ONLYOFFICE
- vCenter
- VMware
- critical
