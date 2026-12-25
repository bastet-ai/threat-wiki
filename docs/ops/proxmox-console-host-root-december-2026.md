# Proxmox console access to host root

Proxmox's December 22, 2026 advisory PSA-2026-00144-1 describes authenticated console access escalating to root on the virtualization host. This matters especially where customers receive console access but must remain isolated from the host. Update both console packages, not just the web interface. This is a vulnerability and remediation note, not evidence of an attributed campaign.

## Scope and fixed packages

The vendor lists five CVEs: CVE-2026-157310, CVE-2026-157311, CVE-2026-157312, CVE-2026-157313 and CVE-2026-157866. Its fixes are **spiceterm 3.4.3 or later** and **vncterm 1.9.3 or later**. Proxmox says xterm.js-based consoles are unaffected.

Researcher John Jean's December 22 disclosure identifies the affected versions as spiceterm through 3.4.2 and vncterm through 1.9.2. These host-side terminal emulators run as root. The advisory describes container console access through `VM.Console`; some paths also reach virtual machines configured with a serial display. Do not interpret all VM SPICE sessions as affected by the spiceterm resize flaw.

## Evidence limits

StepSecurity's December 24 report focuses on CVE-2026-157312: unchecked client-controlled dimensions cause an undersized allocation and subsequent out-of-bounds memory access. For that route it lists a container shell, console privilege and reachability to the API on TCP 8006 and SPICE proxy on TCP 3128.

The researcher reports host-root command execution. StepSecurity instead tested vulnerable and fixed source revisions in containers, confirming memory corruption and the correction; it did **not** test a complete Proxmox/SPICE deployment or attempt code execution. This wiki performed public-source review only.

The same report explains why selecting xterm.js as the default viewer is not sufficient mitigation: a console-authorized user can request SPICE through the API. Restricting only TCP 3128 does not address the separate vncterm/noVNC route. No active exploitation is established by this review; KEV absence is not evidence of safety.

## Defensive priorities

- Inventory package versions on **every node** with `dpkg-query -W spiceterm vncterm`, then install the vendor-fixed packages through trusted repositories.
- Close console sessions that predate the upgrade: StepSecurity notes that existing processes retain old code until closed.
- Review `VM.Console` grants and management-plane reachability. Avoid exposing host-management services to untrusted networks.
- Preserve authentication, console-session and host process/crash records when investigating suspected abuse. A crash alone does not establish compromise; lack of one does not rule it out.

## Review record

Added December 25, 2026, during the 12:25 PST scan after StepSecurity's blog became retrievable. OSV control MAL-2026-22356 returned 200; 22357-22364 returned 404. CISA KEV remained 2026.12.23 / 1867. No exploits, packages or attacker infrastructure were executed or contacted.

## Sources

- [Proxmox PSA-2026-00144-1, December 22](https://forum.proxmox.com/threads/proxmox-virtual-environment-security-advisories.149331/post-878896).
- [John Jean: Proxmox VE hypervisor takeover from console, December 22](https://johnjean.io/advisories/proxmox-ve-hypervisor-takeover-from-console/).
- [StepSecurity: Proxmox VE CVE-2026-157312, December 24](https://www.stepsecurity.io/blog/proxmox-cve-2026-157312-spiceterm-console-root).
