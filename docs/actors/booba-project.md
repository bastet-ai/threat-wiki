# Booba Project

## Summary
**Booba Project** (aliases **Booba Team**, **Booba**; Unit 42 cluster **CL-CRI-1316**) is a financially motivated, double-extortion ransomware/data-theft group that surfaced in mid-2026 and rapidly grew from a handful of victims in the summer to nearly 100 claimed compromises by December 2026. Healthcare is its most common target. Unit 42 published its full profile on Dec. 14, 2026.

## Tags
- group
- actor
- ransomware
- double extortion
- healthcare
- data theft
- Tor leak site
- CL-CRI-1316
- RDP
- WMI
- IT/OT segmentation

## Known activity
### First observed and timeline
- First observed on a Tor data-leak site in late June 2026.
- Forensic disclosures from a listed victim indicate initial network intrusions began as early as **May 28, 2026** (public regulatory breach notifications, not closed-source telemetry).
- Activity was relatively quiet in August and September, then ramped up significantly in October 2026.
- As of Dec. 9, 2026, Booba Project had **95 victims** actively listed on its data-leak site; broader trackers (e.g. SOCRadar) counted **114 cumulative claimed victims** by Dec. 9, 2026.

### Targeting
- United States accounts for roughly **70%** of geographically identified victims; additional victims in Canada, Switzerland, France, Germany, Mexico, the UK, Russia, Spain, and the Netherlands.
- **Healthcare** is the single largest target sector (~30% of claimed targets: medical groups, hospitals, senior-care providers).
- **Local government and utilities**: over a dozen municipal and county bodies; in late November 2026, ThreatDown reported an incident where Booba ransomware spread from a U.S. water treatment plant into a connected local government network (IT/OT segmentation gap).
- **Education and legal**: several school districts, a public university, and law firms.
- Common thread: smaller security budgets and networks never cleanly separated.

### Technical profile
- No public RaaS affiliate recruitment posts, dark-web forum presence, or Telegram channels tied to the group; appears to be a private, invite-only network. No indicators link them to a nation-state; they operate strictly as a cybercriminal enterprise.
- Initial access and lateral movement typically rely on **compromised credentials** (infostealer logs), **exposed RDP** instances, or **compromised VPN access**.
- Once inside, operators use **RDP and Windows Management Instrumentation (WMI)** for lateral movement.
- Encrypted files are appended with the **`.booba`** extension, accompanied by a **`booba.txt`** ransom note.
- Primarily observed on Windows environments; a Linux variant has also been reported.
- **No free public decryptor** is available.
- The ransom note (`booba.txt`) uses polite, service-oriented language rather than overt threats, signing off as "The Booba Team" and framing themselves as a firm "specializing in data decryption services."

### Real-world attack profiles (anonymized, from public filings)
- **Multi-specialty medical group** (Sept-Oct 2026): Day 0 suspicious network activity; Day 18 forensics confirm unauthorized access to treatment codes, billing, and insurance records; Day 48 (~7 weeks) regulatory breach notices filed and patient notifications initiated; Day 53 the group publicly lists the organization on its leak site (claiming >100 GB stolen). Even though the group contained the intrusion and initiated disclosures before the public leak post, double extortion meant the threat of data publication and mandatory breach notifications remained regardless of system recovery.
- **Academic medical/health sciences center** (fall 2026): Booba Project reportedly targeted a U.S. medical school, claiming to have exfiltrated hundreds of gigabytes of data. The organization confirmed affected systems were restored while clinical patient care remained completely uninterrupted - network segmentation protected clinical care delivery by isolating administrative, academic, and practice-management environments from core clinical care networks.

### Defense and recovery
- Enforce clinical vs. administrative segmentation: confirm firewall boundaries strictly isolate clinical care systems and medical devices from administrative, academic, and third-party billing networks.
- Audit and harden remote access and identity controls (RDP, VPN, infostealer-derived credentials).
- Revoke exposed session tokens/credentials.
- Restore from immutable, offline backups.
- Because no free public decryptor exists, reactive recovery is no longer sufficient.

## Primary motivation
- **Access monetization through double extortion** (data exfiltration + encryption + leak-site publication pressure)
- **Profit-driven cybercriminal enterprise**, not stealth-only espionage

## Core tooling and infrastructure
### Initial compromise / lateral movement
- Compromised credentials from infostealer logs
- Exposed RDP instances
- Compromised VPN access
- RDP and WMI for lateral movement

### Encryption and note
- `.booba` file extension
- `booba.txt` ransom note (polite, service-oriented, signs off as "The Booba Team")
- Tor leak site for victim listing

## Sources
- Unit 42, "Booba Project: A New Extortion Group Targeting Healthcare" (Dec. 14, 2026): <https://unit42.paloaltonetworks.com/booba-project-extortion/>
- ThreatDown incident report (late Nov. 2026): Booba ransomware spread from a U.S. water treatment plant into a connected local government network

## Tags
- group
- actor
- ransomware
- double extortion
- healthcare
- data theft
- Tor leak site
- CL-CRI-1316
- RDP
- WMI
- IT/OT segmentation
