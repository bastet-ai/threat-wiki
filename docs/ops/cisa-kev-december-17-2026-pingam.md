# CISA KEV Dec 17: PingAM username collision privilege escalation, Barracuda and Drupal

**Category:** ops
**First seen:** 2026-12-17 (CISA KEV catalog 2026.12.17)
**Last verified:** 2026-12-17 (this wiki, 535th sweep; KEV JSON and NVD re-read)

## What changed

CISA's Known Exploited Vulnerabilities catalog moved to **2026.12.17 / 1,853** (released `2026-12-17T20:04:47Z`), up from `2026.12.16 / 1,850`. Three rows carry `dateAdded` 2026-12-17, all due **2026-12-20**, known ransomware campaign use unknown:

- **CVE-2026-133146** - Ping Identity PingAM, incomplete list of disallowed inputs (new row, detailed below)
- **CVE-2026-151754** - Barracuda Email Security Gateway OS command injection (covered in [Barracuda ESG page](barracuda-esg-cve-2026-151754-command-injection-exploited-december-2026.md))
- **CVE-2026-154269** - Drupal Core JSON:API missing authorization (covered in [Drupal JSON:API page](drupal-jsonapi-cve-2026-154269-actively-exploited-december-2026.md))

### CVE-2026-133146 - Ping Identity PingAM

- Vendor/product: Ping Identity PingAM (including standalone PingAM with PingIDM and ForgeOps deployments)
- Name: Incomplete List of Disallowed Inputs Vulnerability
- CWE: incomplete list of disallowed inputs
- CVSS 4.0: **9.5 CRITICAL** (`AV:N/AC:L/AT:P/PR:N/UI:N/VC:H/VI:H/VA:H/SC:H/SI:H/SA:L/E:A`)
- NVD published/modified: `2026-12-17T16:18:20Z` / `2026-12-17T21:17:53Z`
- Description: Default, unhardened self-hosted deployments of PingAM are affected when self-service registration journeys are exposed in the top-level realm. An attacker can register a username that collides with a reserved identity and gain temporary, unintended elevated access. Certain deployments using PingIDM or ForgeOps are also affected.
- CISA SSVC: exploitation **active**, automatable no, technical impact total
- KEV due date: **2026-12-20**, forensic triage **yes**
- References: https://support.pingidentity.com/s/article/SECADV202609-Privilege-Escalation-through-Self-Service-Registration-in-PingAM-and-ForgeOps-Platform-deployments ; https://product-downloads.pingidentity.com/browse/am/all/productId:am ; https://nvd.nist.gov/vuln/detail/CVE-2026-133146

## Why this matters

1. **Self-service registration is the precondition.** Any PingAM deployment with top-level realm registration open to the network exposes the reserved-identity collision path.
2. **Elevated access is temporary but immediate.** The collision grants unintended elevated access without credentials, which is enough to begin escalation or data access before remediation.
3. **Three-day deadline with active exploitation.** CISA lists the issue as actively exploited and requires forensic triage under BOD 26-04.
4. **Ping products are recurring KEV targets.** Earlier December rows covered PingIDM permission issues; identity providers remain a high-value path into SSO and downstream applications.

## Defender guidance

- Apply the Ping Identity advisory fix for PingAM and ForgeOps; if patching is delayed, disable or lock down top-level realm self-service registration and discontinue use where mitigations are unavailable.
- Review registration and audit logs for usernames colliding with reserved identities, unexpected account creation, and short-lived privilege changes.
- Rotate session tokens and review administrator actions for accounts created around the exposure window.
- Follow BOD 26-04 prioritization and forensic triage requirements cited in the KEV notes.
- Confirm Barracuda ESG and Drupal Core patches for CVE-2026-151754 and CVE-2026-154269, both also due 2026-12-20.

## Monitor forward

- Whether Ping Identity publishes affected-version detail or an exploitation write-up.
- Whether the 2026-12-20 deadline passes with adoption and whether further Ping Identity, Barracuda, or Drupal rows land in KEV.
- Whether other identity providers with self-service registration expose similar reserved-username collisions.

Source: CISA KEV catalog 2026.12.17 / 1,853, https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json ; NVD CVE-2026-133146 ; Ping Identity SECADV202609

## Tags
- ops
- KEV
- CISA
- PingAM
- Ping Identity
- privilege-escalation
- critical
