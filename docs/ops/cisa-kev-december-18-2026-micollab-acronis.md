# CISA KEV Dec 18: Mitel MiCollab eight flaws and Acronis Backup plugin pair

**Category:** ops
**First seen:** 2026-12-18 (CISA KEV catalog 2026.12.18)
**Last verified:** 2026-12-18 (this wiki, 536th sweep; KEV JSON and NVD re-read)

## What changed

CISA's Known Exploited Vulnerabilities catalog is at **2026.12.18 / 1,861** (released `2026-12-18T19:46:51Z`). Ten rows carry `dateAdded` 2026-12-18: eight for Mitel MiCollab, due **2026-12-21**, and two for the Acronis Backup plugin for cPanel & WHM (Linux), due **2027-01-01**. All ten cite BOD 26-04 forensic-triage requirements and list ransomware campaign use unknown.

### Mitel MiCollab - eight CVEs, all through 10.3 (10.3.0.18)

NVD descriptions state each was "exploited in the wild in December 2026". Mitel advisory: MISA-2026-0015.

- **CVE-2026-146888** - CVSS 3.1 **9.0 CRITICAL**: command injection in the Audio, Web, and Video (AWV) conferencing component; unauthenticated remote attacker with prior knowledge of an active conference call identifier can execute arbitrary commands as the system.
- **CVE-2026-146868** - CVSS 3.1 **9.9 CRITICAL**: arbitrary file upload in MiCollab Client Service; authenticated attacker uploads a crafted file to execute code as the web server. Also affects MiVoice Business Solution Virtual Instance (MiVB SVI) through 2.1 (2.1.0.9).
- **CVE-2026-155112** - CVSS 3.1 **8.8 HIGH**: authenticated command injection in AWV due to insufficient parameter sanitization.
- **CVE-2026-155111** - CVSS 3.1 **8.1 HIGH**: insecure AWV web server configuration lets an unauthenticated attacker execute pre-staged malicious content as the web server.
- **CVE-2026-155117** - CVSS 3.1 **7.8 HIGH**: NuPoint Unified Messaging (NPM) improper validation of externally supplied configuration files; authenticated local attacker executes commands with elevated privileges.
- **CVE-2026-146859** - CVSS 3.1 **7.2 HIGH**: AWV command injection by an authenticated administrative attacker.
- **CVE-2026-146857** - CVSS 3.1 **7.2 HIGH**: AWV SQL injection by an authenticated administrative attacker, leading to arbitrary OS commands.
- **CVE-2026-146879** - CVSS 3.1 **6.5 MEDIUM**: hard-coded credentials in AWV; unauthenticated remote attacker gains unauthorized access to conferencing functionality.

### Acronis Backup plugin for cPanel & WHM (Linux) - two CVEs before build 1.9.3.1039

- **CVE-2026-152070** - CVSS 3.0 **8.8 HIGH**: local privilege escalation due to improper authorization in system log collection.
- **CVE-2026-152079** - CVSS 3.0 **8.8 HIGH**: local privilege escalation due to OS command injection.

## Why this matters

1. **MiCollab AWV is a remote, often unauthenticated surface.** Five of the eight are CVSS 8.1-9.9, including unauthenticated command execution and file upload. The prior December batches already put MiCollab-class unified-communications appliances under active watch; this batch confirms in-the-wild use across the full AWV component set.
2. **Three-day patch deadline.** Mitel rows are due **2026-12-21**; the compressed window applies to eight flaws at once, and BOD 26-04 requires forensic triage.
3. **The Acronis plugin pair is a local escalation path on shared hosting.** An attacker with a foothold on a cPanel/WHM host can use either flaw to reach root through backup-plugin operations; the fix is a specific build (`1.9.3.1039`).
4. **Full AV/edge patching is not a substitute for host triage.** The MiCollab rows are network-reachable; the Acronis rows are local. Treat both as post-compromise hunting triggers, not just patch tickets.

## Defender guidance

- Patch MiCollab to the fixed release from MISA-2026-0015 before **2026-12-21**; review the advisory for component-specific steps and workarounds for AWV and NPM.
- Patch the Acronis Backup plugin for cPanel & WHM (Linux) to build **1.9.3.1039** or later before **2027-01-01**.
- Hunt MiCollab logs for AWV conferencing requests with unusual parameters, uploaded files under the web root, and NPM configuration-file changes; check for unexpected administrative logins and new accounts.
- Hunt cPanel/WHM hosts for backup-plugin log-collection and command path abuse around the relevant users, and for child processes spawned by the plugin.
- Follow the BOD 26-04 forensic-triage guidance cited in the KEV notes, including evidence preservation before remediation.

## Monitor forward

- Whether the 2026-12-21 Mitel deadline sees wide adoption and whether further MiCollab rows land.
- Whether Mitel or NVD publishes additional affected versions, exploitation indicators or actor attribution.
- Whether the Acronis cPanel/WHM plugin pair is used for shared-hosting tenant escape and whether a broader Acronis campaign appears.
- Whether CISA adds more rows before the 2027-01-01 Acronis deadline.

Source: CISA KEV catalog 2026.12.18 / 1,861, https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json ; NVD CVE-2026-146857, -146859, -146868, -146879, -146888, -155111, -155112, -155117, -152070, -152079 ; Mitel MISA-2026-0015 ; Acronis SEC-12765, SEC-12778

## Tags
- ops
- KEV
- CISA
- Mitel
- MiCollab
- Acronis
- cPanel
- command-injection
- privileges
- critical
