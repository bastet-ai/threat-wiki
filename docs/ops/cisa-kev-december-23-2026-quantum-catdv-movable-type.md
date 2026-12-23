# CISA KEV December 23: Quantum CatDV account creation and Movable Type RCE

**Category:** ops
**First seen:** 2026-12-23 (CISA KEV `2026.12.23`, 1,867 entries)
**Last verified:** 2026-12-23 (CISA KEV JSON, NVD)

## Tags
- ops
- CISA KEV
- Quantum
- CatDV
- missing authentication
- SQL injection
- Six Apart
- Movable Type
- command injection
- information disclosure
- active exploitation

## Summary

CISA added four entries on December 23, 2026, all due December 26, 2026:

- **Quantum CatDV Server missing authentication (CVE-2026-156441)**, CWE-306, CVSS 3.1 9.1. A remote unauthenticated attacker can create a user account, including an administrator account, and use it to obtain authenticated access. Forensic triage required.
- **Quantum CatDV Server SQL injection (CVE-2026-156442)**, CWE-89, CVSS 3.1 7.7. A highly privileged authenticated user can impact application confidentiality and integrity over the network. Forensic triage required.
- **Six Apart Movable Type OS command injection (CVE-2026-125615)**, CWE-78, CVSS 3.1 9.8. An unauthenticated remote attacker can execute arbitrary operating system commands through a crafted request to mt-wizard.cgi. Forensic triage required.
- **Six Apart Movable Type observable discrepancy (CVE-2026-144980)**, CWE-203, CVSS 3.1 7.5. An unauthenticated remote attacker can obtain sensitive information through Data API list endpoints.

Vendor guidance for CatDV is at quantum.com (downloads and firmware page) and the Square Box Server release notes. Movable Type advisories were published December 1 and December 22, 2026 on sixapart.jp.

## What the KEV listing does not say

- The KEV feed does not state which CatDV or Movable Type versions are affected; check the vendor pages linked in the KEV notes.
- Known ransomware campaign use is recorded as Unknown for all four entries.

## Defender guidance

- Inventory CatDV and Movable Type instances and confirm versions against the vendor advisories before patching.
- Treat internet-exposed Movable Type as critical: unauthenticated command execution is the highest-value entry in this batch.
- After patching Movable Type, review mt-wizard.cgi access logs for anomalous requests.
- Follow CISA forensics triage requirements for the three entries flagged Yes.

## Monitor forward

- Whether CISA adds further KEV entries tied to the December Movable Type advisories.
- Any public exploitation reports for CVE-2026-125615 or the CatDV pair.

## Sources
- CISA KEV catalog `2026.12.23` (released 2026-12-23T17:48Z): [known_exploited_vulnerabilities.json](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json)
- NVD: [CVE-2026-156442](https://nvd.nist.gov/vuln/detail/CVE-2026-156442)
- NVD: [CVE-2026-156441](https://nvd.nist.gov/vuln/detail/CVE-2026-156441)
- NVD: [CVE-2026-125615](https://nvd.nist.gov/vuln/detail/CVE-2026-125615)
- NVD: [CVE-2026-144980](https://nvd.nist.gov/vuln/detail/CVE-2026-144980)
