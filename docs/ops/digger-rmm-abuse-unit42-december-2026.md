# Digger and covert RMM persistence

Unit 42's December 28, 2026 investigation links rogue ScreenConnect deployments to Digger, a mining-focused RAT that also steals browser, developer and AI-tool credentials. A separate government intrusion used AnyDesk as redundant persistence. The defensive lesson is to correlate installation provenance, relay ownership and surrounding host activity, rather than treating a vendor signature or an apparent uninstall as proof of safety.

## CL-CRI-1313: fake utility downloads deliver Digger

[Unit 42's primary report](https://unit42.paloaltonetworks.com/rmm-abuse-threat-hunting/) describes a financially motivated campaign active since January 2026, affecting hundreds of victims globally. It reports more than 100 look-alike domains impersonating about 40 utilities. The impersonated software projects were not compromised; this is malicious download impersonation, not an established upstream supply-chain compromise.

The observed archive combines a signed executable used for DLL sideloading, a malicious loader, an MSI and the legitimate requested application. The MSI installs a genuine ScreenConnect client pointed at operator-controlled relays, disguised beneath `C:\Program Files (x86)\Microsoft Visual C++ 2017\` with a version-like service name such as `14.16.27012.6`.

The report describes configuration carried inside the client's Authenticode signature block. Signature presence is not authorization or a guarantee that deployment settings are benign; the listed client sample also has a revoked certificate. Unit 42 found no new vulnerability in the RMM products involved.

The ScreenConnect session delivers defense-tampering PowerShell and persistence, followed by Digger through a one-time scheduled task. That task separates the payload's process ancestry from the RMM client. Random bytes appended to per-host payloads also limit exact-hash detection.

### Digger's impact extends beyond mining

Unit 42's static and telemetry analysis reports:

- Mining management with idle/gaming-aware controls intended to reduce visibility.
- Browser-cookie collection, Cursor account/authentication data, Claude Code OAuth credentials and Discord tokens. Credential theft means removing a miner alone is insufficient remediation.
- Startup-folder or scheduled-task persistence, self-updating, and hidden/system file attributes.
- Self-signed certificates impersonating technology vendors added to the local trusted-root store, plus process access-control changes intended to obstruct inspection or termination.

These are source-reported capabilities, not behaviors independently executed or validated by this wiki. A corporate-looking certificate subject is not evidence that the named company signed the payload.

## CL-UNK-1332: AnyDesk survives apparent cleanup

In a separate Southeast Asian government intrusion, Unit 42 reports an internet-facing IIS upload portal that accepted executable server-side scripts with SYSTEM privileges. Web shells enabled discovery, followed by installation of genuine AnyDesk with unattended access. The report describes the service remaining active and connected after an uninstall command and web-shell deletion.

The same host and time window showed configuration-file credential recovery, document access, internal SQL enumeration/querying and lateral-movement attempts. Those actions ran through web shells, not necessarily under AnyDesk's process tree. The report suggests espionage but does not attribute the cluster to a named actor. It contains differing descriptions of intrusion duration and early detection; this page does not infer a precise dwell time.

## Defensive hunting and response

The following recommendations adapt Unit 42's four-layer model; they are not additional observed incidents:

| Layer | Correlate before escalating |
| --- | --- |
| Context | Approved RMM inventory, host role, first-seen execution and support hours. Interactive support software newly present on a web server deserves review. |
| Delivery | Browser archives, sideloading, unexpected installer parents, and `w3wp.exe` spawning download or installation activity rather than approved deployment tooling. |
| Hiding | Runtime-like paths/services, unfamiliar self-hosted relays, altered signature metadata, and services still running after removal attempts. |
| Impact | Defense tampering, task creation, credential access, unusual internal connections and database queries across the host timeline, not just direct RMM descendants. |

1. Preserve service configuration, relay settings, installer provenance, task history, certificate-store changes and endpoint/network telemetry in restricted incident storage.
2. Confirm deployment ownership with the endpoint and support teams. Use application control to restrict unapproved RMM products and compare ScreenConnect relays against authorized instances. A popular product or vendor-hosted relay is not sufficient evidence of approval.
3. For confirmed compromise, isolate the endpoint and terminate unauthorized sessions and persistence after evidence preservation. Verify service/process state and relay connections rather than trusting an uninstall return code.
4. Revoke exposed sessions and rotate reachable credentials from a clean system, including AI/developer accounts and browser sessions. Review anomalous trust-store entries and defense exclusions before restoring service.
5. Enforce upload type/storage/execution restrictions and least privilege on IIS. Closing the upload vector does not remove a fallback remote-access channel already installed.

## Source and review limits

- [Rem Dudas and Sun Obziler, Unit 42: Abuse With RMMs: The Needle in a Haystack](https://unit42.paloaltonetworks.com/rmm-abuse-threat-hunting/), published December 28, 2026. RSS timestamp `15:00:14 +0000`; article retrieved HTTP 200 during the 08:25 PST review.
- Related context: [Spring Ring](spring-ring-teams-vishing-rmm-petitpotam-campaigns-unit42-august-2026.md) and [Operation BlueDash](operation-bluedash-multi-rmm-workplace-phishing.md). Shared RMM techniques do not establish a common actor.

Public report review only. No payload downloaded or executed, reported infrastructure contacted, or victim data accessed. Neither cluster is attributed here to Shai-Hulud, Mini Shai-Hulud or TeamPCP. The primary report provides a fuller IOC list; benign signed files and shared hosting addresses must not be treated as standalone malicious indicators.
