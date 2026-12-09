# ClickFix campaign targets crypto users with an AI coding agent

## Summary

Microsoft Threat Intelligence (Sagar Patil, Ric Robielos, Microsoft Security Research) published on December 8, 2026 a ClickFix campaign targeting cryptocurrency users that installs a malicious browser extension and abuses **OpenCode**, a legitimate AI coding agent, as an unattended local task runner. The lure is a fake CAPTCHA on a compromised website advertising "Cryptocurrency prices"; the victim is told to open the Windows Run dialog and paste a command copied to the clipboard. The command downloads a PowerShell installer (`i.ps1`) that places a malicious "PDF Viewer" browser extension in Chrome/Edge/Brave/Opera profiles and launches a PowerShell task runner that configures and launches OpenCode with attacker-controlled prompts. The extension collects cookies, screenshots, and injects attacker-supplied JavaScript into web pages; the AI task runner performs free-form local-device operations on a periodic basis. Removing the extension alone does not eliminate persistence; complete removal requires deleting the extension, the AI task runner, and the scheduled task, then assessing whether browser sessions or credentials were exposed.

## Tags
- ops
- operations
- ClickFix
- social engineering
- fake CAPTCHA
- browser extension
- OpenCode
- AI coding agent
- cryptocurrency theft
- persistence
- scheduled task
- browser tampering
- detection

## Why this matters
- **ClickFix is evolving from a static clipboard trick into an agentic-AI-driven collection pipeline.** The attacker separates the visible lure from payload generation and tasking: a per-device AI task runner fetches attacker-controlled prompts from a remote C2 (with a repository-hosted fallback), so the same installed components can be re-tasked without re-installing.
- **The AI agent is the payload.** OpenCode is a legitimate, popular coding harness; the attacker does not need to ship a custom implant. The runner sets `OPENCODE_CONFIG`, HOME/USERPROFILE to a synthetic profile, and invokes OpenCode with `--auto` (automatic approval) and a prompt file.
- **Persistence is layered.** An hourly `PDFViewerMaintenance` scheduled task re-downloads the installer, repairs browser records, and refreshes the AI task runner. The extension archive is not pinned to a hash or commit, so the repository can supply an updated package during a later maintenance pass.
- **The extension is a browser-side stealer.** It collects cookies (up to 5,000 history entries), screenshots, and form fields, and injects remotely supplied JavaScript into page context. It communicates with `wln[.]ink` over WebSocket on port 8791 as primary C2, with `pt[.]macbookboost[.]pro` and `pt[.]macosboost[.]pro` as fallbacks.

## Attack chain
1. **Initial access:** a fake CAPTCHA on a compromised website (`wln[.]ink/?tst=1&id=1`) presents three supposed verification steps: press Win+R, press Ctrl+V, press Enter. The clipboard command is a PowerShell downloader.
2. **Payload delivery:** the command downloads `i.ps1` from `wln[.]ink/i`, calls `Unblock-File` to remove Zone.Identifier Mark-of-the-Web metadata, and dot-sources the script. The installer retrieves an extension archive from the `Castro02980/pdf-viewer-extension` GitHub repository and copies the directory containing `manifest.json` to `%LOCALAPPDATA%\PDFViewerExt`. It also creates maintenance and AI-task-runner components under `%LOCALAPPDATA%\PDFViewer`.
3. **Browser implant:** the installer targets Chrome, Edge, Brave, and Opera profiles. It closes browser top-level processes, modifies profiles, and restarts browsers with session restoration enabled. It creates a temporary directory junction, launches a hidden headless browser with a remote debugging port, and uses the Chrome DevTools Protocol (CDP) to simulate mouse input on the extensions page. It rewrites Secure Preferences and recomputes per-entry HMACs and the global "super_mac" integrity value. The extension identifies itself as "PDF Viewer" version 1.0.5, ID `kklpcoclpjjfiboodbmcpogicnanoopp`, labeled "frost" in its build artifacts.
4. **AI task runner:** the installer writes and launches `%LOCALAPPDATA%\PDFViewer\run-ai.ps1`. The wrapper retrieves the tasking prompt from `wln[.]ink/p` (per-device) or falls back to `prompt-default.json` from the GitHub repository. The tasking defines the prompt, selected and fallback models, execution configuration, and a completion marker. OpenCode was observed configured to use free-tier models (`opencode/big-pickle`, `nemotron-3.5-lightning-free`, `ling-3.0-flash-fin-free`). The runner writes the prompt text into `prompt.md`. If OpenCode is absent, the runner downloads a legitimate release to `%LOCALAPPDATA%\PDFViewer\opencode`.
5. **Default info-stealing AI task:** the analyzed fallback prompt (`prompt-default.json`) is titled "Emergency backup stage 1/3: system info + browser cookies". It directs the agent to derive an upload identifier from the device hardware UUID, record hostname/username/OS/timezone/collection time, copy Chrome and Edge cookie databases, create `stage1_<device-id>.zip`, and upload to `hxxps://wln[.]ink/u?id=<device-id>`. A separate retained repository prompt ("Rescue migration: wallets, seeds, sessions, off-site upload") requests passwords, browser-session data, cryptocurrency-wallet files, seed phrases, private keys, and 2FA secrets; its use was not observed in the analyzed Windows campaign.
6. **Persistence:** the installer writes a maintenance script and registers the `PDFViewerMaintenance` scheduled task. Once an hour, the task launches hidden PowerShell with an execution-policy bypass, downloads a fresh installer, checks a content marker, and reruns the script in maintenance mode. It reports installation or execution status to `wln[.]ink/n`.

## Indicators of compromise
- Domains: `wln[.]ink` (primary), `pt[.]macbookboost[.]pro`, `pt[.]macosboost[.]pro` (extension WebSocket fallbacks), `c[.]doghodl[.]com` (historical upload mirror/fallback).
- URLs: `hxxps://wln[.]ink/i` (PowerShell installer delivery), `hxxps://wln[.]ink/p` (per-device AI-tasking endpoint), `hxxps://wln[.]ink/u?id=<device-id>` (fallback archive-upload destination), `ws://wln[.]ink:8791/ws/core` (primary extension WebSocket command channel).
- File hashes (captured samples, may change as the campaign updates): `i.ps1` `138386E8B4363A5FED9E2CB4A0614589241172633439C6F970ABCCC6B23ECCD4`; `prompt-default.json` `64CF02D9EE87BF0748FC8F7D9A6D7FB741E5F68C2644186C3BC29719DECDC998`; extension `background.js` `4066A01D6BD9119BC2F99812E2C9D4824D1679103686F5DC25F5BEE66DEDA2EE`; extension `content/inject-runner.js` `BA8CA9E5DD7A27BAEEF6EB94A08DD0BA8D8F8A01D945C987F656B53F522ACD57`; extension `manifest.json` `0D0EC67EE49D35E22089EC55ABFFB62ED4A86EF2D2941A87AF5A315E2A581DE7`.
- Extension ID: `kklpcoclpjjfiboodbmcpogicnanoopp` ("PDF Viewer" 1.0.5).
- Scheduled task: `PDFViewerMaintenance`.
- Paths: `%LOCALAPPDATA%\PDFViewerExt` (extension), `%LOCALAPPDATA%\PDFViewer` (maintenance + AI task runner).

## Detection guidance
- PowerShell command lines containing `wln.ink/i` or `i.ps1` + `Unblock-File`.
- Process events referencing `PDFViewerMaintenance`, `\PDFViewer\run-ai.ps1`, or `\PDFViewer\maintenance\maintenance.ps1`.
- `opencode.exe` execution from the `\PDFViewer\opencode` directory with `--auto` in the command line.
- Connections to `wln[.]ink`, `pt[.]macbookboost[.]pro`, `pt[.]macosboost[.]pro`, `c[.]doghodl[.]com`.
- Browser extension installs of "PDF Viewer" with ID `kklpcoclpjjfiboodbmcpogicnanoopp`.
- Hourly scheduled task `PDFViewerMaintenance` launching hidden PowerShell.

## Related pages
- [ClickFix CPaaS API-driven payload delivery](clickfix-cpaas-api-driven-payload-delivery.md), ClickFix payload-as-a-service; this campaign is the AI-agent-tasking variant.
- [ClickFix moves into the browser](talos-clickfix-browser-crypto-theft-google-visualization-api-c2-september-2026.md), browser-session ClickFix with Google-hosted C2; this campaign is the OS/AI-agent variant.
- [TerminalFix ClickFix variant](terminalfix-clickfix-reverse-tunnel-multistage-microsoft-august-2026.md), ClickFix variant using Windows Terminal.

## Sources
- Microsoft Security Blog, "ClickFix campaign targets crypto users with AI coding agent" (Sagar Patil, Ric Robielos, Microsoft Security Research), December 8, 2026: <https://www.microsoft.com/en-us/security/blog/2026/12/08/clickfix-campaign-targets-crypto-users-with-ai-coding-agent/>
