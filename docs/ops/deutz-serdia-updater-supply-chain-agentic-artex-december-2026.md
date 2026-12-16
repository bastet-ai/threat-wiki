# DEUTZ SerDia updater supply chain attack: agentic framework drives credential theft

**Category:** ops
**First seen:** 2026-12-02 19:00 UTC (first beacons; Microsoft Security Research publication 2026-12-14)
**Last verified:** 2026-12-16 (this wiki, 531st sweep; Microsoft Security Blog text and IOC table re-read)

## What happened

Microsoft Threat Intelligence investigated a software supply chain attack that delivered credential-stealing malware to endpoints across **hundreds of organizations** and **over a thousand devices** (Microsoft Security Research, published Dec 14, 2026; initial reporting by Field Effect). The delivery path was the updater for **SerDia**, the official engine-diagnostic software of German industrial engine manufacturer **DEUTZ AG**.

Starting **December 2, 2026 19:00 UTC**, the official updater (`C:\Program Files (x86)\Sontheim\DeutzUpdateTool\DeutzUpdateTool.exe`) began installing the first beacons, with widespread distribution from **December 3, 2026 01:00 UTC**. The official installer has been seen at `serdia.deutz.com`; `deutz.com` shows no sign of compromise. The updater pulls updates from `deutz-diagnose[.]de`, a separate domain that attackers breached to host malicious content and to collect the exfiltrated credentials.

## Agentic offensive framework evidence

Microsoft assesses the operator used an agentic offensive framework (AOF), **potentially an ARTEX derivative**. ARTEX is a formerly open-source framework used by multiple unrelated actors, so its use does not by itself attribute the campaign.

- **Intent ID 9911** appears in the staging folder (`C:\ProgramData\zz9911probe\`), script names (`zz9911v10.vbs`, `zz9911_beacon.vbs`), and collector path (`/zz9911b/c.php`).
- Later passive DNS used the same naming pattern with the counter incremented to **9977** (`deutz-diagnose[.]de/zz9977b/c.php`).
- Task words **probe** and **beacon** are written into file and folder names, typical of agent-labeled artifacts.
- **Seven numbered collection scripts (`zz9911v8.vbs` through `zz9911v14.vbs`) arrived within 1 hour 43 minutes on December 3**, an iterative pace Microsoft describes as consistent with agentic tooling. Microsoft notes that iterative scripts and naming patterns alone do not prove an agentic framework directed the operation.

## Mechanism and collection

The updater writes scripts, a launcher, a shortcut and DLLs to the host. Persistence is in the all-users Startup folder (`zz9911.exe`, `zz9911.lnk`, `zz9911_beacon.vbs`) plus a Group Policy Startup script (`C:\Windows\SysWOW64\GroupPolicy\Machine\Scripts\Startup\`). The launcher starts `zz9911.ps1` in hidden noninteractive PowerShell with `ExecutionPolicy Bypass`; v10 and v11 also launch `rundll32.exe "C:\ProgramData\zz9911probe\zzd64.dll", Run` for browser-key recovery.

The scripts target:

- Browsers: saved logins, session cookies, encryption-key material.
- Windows: Credential Manager and DPAPI files, service-account credential stores, registry hives, PowerShell history.
- SSH private keys and configuration.
- Cloud and developer tools: AWS and Git credentials, vault tokens, Kubernetes, Docker and npm configuration.
- Remote access: PuTTY, WinSCP, FileZilla, mRemoteNG, VNC, RDP, AnyDesk, TeamViewer.
- VPNs: GlobalProtect, AnyConnect, FortiClient, OpenVPN, Windows RAS.
- Email: Thunderbird login and key files, Outlook settings.
- SerDia and Sontheim configuration/license files, including `global.config.xmc` and `local.config.xmc`.

## Indicators of compromise

Network:

- `hxxps://deutz-diagnose[.]de/zz9911b/c.php` (configured text/file collector and download-error reports)
- `hxxps://deutz-diagnose[.]de/zz9911b/b.php` (host-identity and downloader-status reporting)
- `hxxps://deutz-diagnose[.]de/zz9911b/p.ps1` and `/zz9911b/g.php` (PowerShell download paths)
- `deutz-diagnose[.]de` also hosts the legitimate update service; domain-only matches need context
- Historical serving IP `85.209.49[.]57` (hosting context, not standalone malicious)

Host artifacts:

- `C:\ProgramData\zz9911probe\` (staging and component directory)
- `C:\ProgramData\Microsoft\Windows\Start Menu\Programs\Startup\zz9911*`
- `C:\Windows\SysWOW64\GroupPolicy\Machine\Scripts\Startup\`
- Marker/output files: `keys.txt`, `done10.txt`, `bk_<user>.txt`, `zzd_ran.txt`
- SHA-256 hashes for `zzd32.dll`, `zzd64.dll`, `zz9911.exe`, `zz9911.ps1`, `zz9911.lnk`, `zz9911_beacon.vbs`, and `zz9911v8.vbs` through `zz9911v14.vbs` are listed in Microsoft's table (reproduced in the source blog)

## Why this matters

1. **One compromised update channel became credential theft at scale.** The attacker changed collection logic seven times in under two hours through the same updater, without re-intruding.
2. **Both Intel and AMD-style ARTEX lineage uncertainty.** Microsoft explicitly cautions that ARTEX is public, forked and reused, so framework use is not actor attribution. Detect the artifacts, not the assumed author.
3. **The update server was also the exfiltration collector.** Blocking the vendor domain wholesale breaks updates; inspect POST bodies to the `/zz9911b/` paths and do not rely on `done10.txt` as proof of data loss.
4. **Removing the payload does not invalidate stolen authentication material.** Rotate credentials and revoke sessions from a clean device.

## Defender guidance

- Isolate devices with confirmed malicious execution; block or disable the affected updater until DEUTZ publishes recovery guidance.
- Review all-users Startup, `C:\ProgramData\zz9911probe\`, and the GroupPolicy Startup scripts directory; verify shortcut targets and GPO registrations.
- Identify accounts used on affected devices and the browser, remote-access, cloud and developer secrets locally accessible to them.
- Review proxy logs for POST requests to `/zz9911b/`; expect POST bodies to `c.php`.
- Rotate privileged credentials, browser-stored passwords, cloud keys, Git credentials, SSH keys and VPN/RDP secrets; revoke sessions and refresh tokens.
- Rebuild confirmed compromised endpoints. Reinstalling or updating the diagnostic software does not remove the planted components.

## Monitor forward

- Whether DEUTZ publishes a firmware/updater recovery advisory and clean installer.
- Whether the 9977 intent counter is confirmed in passive DNS or telemetry.
- Whether ARTEX-derived AOF activity produces further vendor-updater compromises.
- Whether Microsoft or Field Effect link the campaign to a named cluster.

Sources: Microsoft Security Blog, "Agentic offensive framework used in software supply chain attack affecting hundreds", Dec 14, 2026, https://www.microsoft.com/en-us/security/blog/2026/12/14/agentic-offensive-framework-used-software-supply-chain-attack-affecting-hundreds/

## Tags
- ops
- supply-chain
- update-channel
- DEUTZ
- SerDia
- ARTEX
- agentic-AI
- credential-theft
- Microsoft
