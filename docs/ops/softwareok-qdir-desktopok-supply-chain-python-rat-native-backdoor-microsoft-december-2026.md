# SoftwareOK Q-Dir / DesktopOK supply-chain compromise: Python RAT + native backdoor

## Tags
- ops
- operations
- supply chain
- malware
- Python RAT
- native backdoor
- Windows
- SoftwareOK
- Q-Dir
- DesktopOK
- Microsoft Security Research
- VmBaseTool
- DeviceSync
- KKKD

## Summary

On **2026-12-02** Microsoft Security Research (Parth Jomadkar, Sagar Patil, Ivan Macalintal, Asutosha Panigrahi) published **"Unpacking the SoftwareOK attack chain: A Python RAT and native backdoor"** - an investigation of a software supply-chain compromise affecting **Q-Dir** and **DesktopOK**, two third-party Windows utilities developed by SoftwareOK. As of November 9, 2026, threat actors tampered with the installers and updaters for both utilities on the vendor's official download and update channel, so users who followed normal, trusted update practices were exposed. The altered files launch the legitimate application as cover while silently installing **DeviceSync**, a Python-based remote access trojan (RAT). Microsoft Defender investigations identified persistence and recurring command-and-control (C2) communication, with attackers using the Python RAT for system discovery and searches for AI and machine-learning software. On some devices, attackers also deployed a separate native backdoor that maintained its own C2 connections and supported plugin execution, extending the intrusion beyond the Python agent.

## Attack chain

### Stage 1: The installer sets up a separate backdoor
The installer copied itself to the public user profile and could launch the genuine utility. A dedicated setup component retrieved `7zr.exe` (a legitimate reduced command-line extractor from the 7-Zip project) and a `.7z` archive containing a 64-bit Python 3.9 runtime and the backdoor scripts. The download logic used an IP-based location and a domain-based fallback. Setup extracted the package under `C:\ProgramData\Microsoft\DeviceSync\b2`. The `b2` package started `py_client_b2_dll.py` with `python.exe`; the later `dsv2` package used `pythonw.exe` to start `py_client_dsv2.py` without a console window. Both packages carried the same primary agent code. Including the interpreter made installation independent of the device's existing Python environment.

Persistence was established outside the utility: a current-user Run value (`DeviceSyncUpdate_b2`) and the scheduled task `\UPnp\MicrosoftEdge_dcntel`. They relaunched the packaged interpreter at sign-in, so closing or removing Q-Dir or DesktopOK did not remove the Python RAT.

### Stage 2: The Python RAT gives operators a shell
The Python RAT launched from the extracted DeviceSync package identifies itself as **VmBaseTool 5.17.6**. Microsoft observed operators use the agent for system discovery and to launch a separate native backdoor. Analysis of the recovered client also identified support for file operations, screenshots, Python extensions, and network relays.

- The client first sends its version, authentication data, and a device record (OS info, account and computer names, local IP, running interpreter). A stored installation identifier lets the server recognize the client after a restart.
- The server returns a token, which the client uses to authenticate a second connection for commands and replies.
- The client connected to a WebSocket endpoint on TCP port 9876 using `ws://`. The recovered code applied AES-GCM to application messages, but the transport itself was not protected by TLS. Microsoft also observed TCP connections to `8[.]210[.]69[.]51:9092`, including events with the `/ws` path.
- The receive loop decrypts incoming messages and routes command requests separately from interactive-terminal and tunnel traffic.
- `terminal.exec` passes a server-supplied command to `cmd.exe`, captures stdout/stderr, and returns the result through the command channel. A separate task interface supports longer-running commands (task ID, buffered output, exit code).
- `plugin.exec` accepts Python source and parameters from the server, starts a child Python interpreter, supplies the requested source through stdin, and captures the child's output.
- File handlers browse directories, read selected files, write supplied content, and delete files or folders. Chunked transfers accept a path, offset, and length. Another handler downloads content from a URL supplied with the command and writes it to a selected local path.
- Screenshots: the client copies desktop pixels through Windows graphics APIs, encodes the image as JPEG, and returns it in a command reply. File contents and images are base64-encoded for transport inside the encrypted messages.
- The relay handler connects to a host and TCP or UDP port specified by the operator and forwards data between that connection and the command channel.
- The client also supports file and directory transfers through the MinIO object-storage library.
- A separate security-product discovery handler matches running process names against an embedded list; it inventories products rather than disabling them.
- Both DeviceSync agent variants listened on `127.0.0.1:3660` - a local health-check listener, not an external command server.

### Stage 3: A separate backdoor runs native plugins
After the Python RAT was active, Microsoft observed PowerShell launch `C:\Temp\winhost.exe`. The executable connected to `8[.]210[.]203[.]136:443` from multiple devices over several days. A separate native payload, `C:\Users\Public\backgroundTask.exe` (and `backgroundTaskHost.exe`), connected to the campaign C2 at `47[.]239[.]64[.]37` on TCP ports 7006 and 7007 and to `8[.]210[.]20[.]147:443`. Both native payloads made network connections independently of the DeviceSync Python agent.

The recovered `winhost.exe` and `backgroundTask.exe` samples resolve Windows APIs at runtime, copy an embedded buffer into allocated memory, and mark that memory executable. Each launcher then runs the embedded payload in a thread within its own process.

The main backdoor process holds the command-server connection. To run a native plugin, it starts a short-lived child whose name begins with `KKKD.PluginHost.` The parent and child exchange modules, commands, and results over a named pipe. The worker implements a loader for Windows executable images: it maps the image into memory, resolves imports, initializes the module, and locates plugin interface functions such as `Plugin_Execute`.

- **plugin-1001**: public-IP discovery - launches `cmd.exe`, which runs `curl.exe` and `nslookup.exe` to determine the device's public IPv4 address. The shell used the marker `__KKKD_PUBIP__`.
- **plugin-1009**: worker and named-pipe activity - both `winhost.exe` and `backgroundTask.exe` repeatedly launched workers with the group argument `master#plugin-1009`. Each observed launch specified a dynamically named pipe, and pipe-open events for some instances confirmed that the worker opened the pipe as a client.

## Attribution

Microsoft has not attributed this activity to a named threat actor. This assessment is based on the malware, infrastructure, and operator behavior observed in this campaign.

## Indicators of compromise

Network indicators are defanged.

- Delivery URLs: `hxxps[:]//mail[.]c1a2[.]top/dl/7zr[.]exe`, `hxxps[:]//mail[.]c1a2[.]top/dl/dsv2_py39_agent[.]7z`
- Python agent: `8[.]210[.]69[.]51:9876` (TCP) - primary Python command channel. The address also served downloads. TCP 9092 was observed.
- Command server: `47[.]238[.]130[.]37:443` (TCP) - campaign C2.
- Later-stage command server: `8[.]210[.]203[.]136:443` (TCP) - `winhost.exe`.
- Later-stage command server: `47[.]239[.]64[.]37:7006` and `47[.]239[.]64[.]37:7007` (TCP) - `backgroundTask.exe`.
- Later-stage command server: `8[.]210[.]20[.]147:443` (TCP) - `backgroundTask.exe`.
- Other associated servers: `47[.]238[.]75[.]255` and `47[.]238[.]204[.]139` - associated with the Python RAT infrastructure.
- Domains: `mail[.]c1a2[.]top` under `c1a2[.]top` (staging); `cloudfronts[.]top` (associated infrastructure).

File indicators (SHA-256):

- Trojanized Q-Dir utilities: `434b67dd...`, `8ac6901a...`, `cf9e2433...`, `d1a2cf88...`, `7afa1e77...`, `1b7b7947...`, `c41bd9ee...`, `551e5744...`, `7524fcf3...`, `b45ba4a1...`
- Trojanized DesktopOK utilities: `ee782d99...`, `c12651f2...`, `f96cab94...`, `8c172c42...`, `5b43284e...`, `bdbbe28c...`, `393d2f9f...`, `ff4ec1cc...`
- dsv2 runtime installer: `1e94b4d5...`
- dsv2 console installer: `b64997b5...`
- b2 agent archive: `ca512d73...`
- dsv2 agent archive: `2035d4fd...`
- VmBaseTool Python agent: `2d382bd5...`
- winhost.exe: `288ec3ce...`
- backgroundTask.exe: `be30ca3f...`
- backgroundTaskHost.exe: `7b4d5c4a...`
- KKKD worker / winhost: `efff67d3...`
- KKKD worker / backgroundTask: `4b2097d8...`

## MITRE ATT&CK techniques observed

- Initial access: T1195.002 - Compromise Software Supply Chain
- Execution: T1059.006 / .001 / .003 - Python, PowerShell, Windows Command Shell
- Persistence: T1547.001 / T1053.005 - Registry Run Keys and Scheduled Task
- Discovery: T1518 / T1057 - Software Discovery and Process Discovery
- Command and control: T1071.001 / T1105 - Web Protocols and Ingress Tool Transfer
- Inter-process communication: T1559 - Inter-Process Communication

## Why it matters (durable reads)

- **The outer file is the trust boundary.** A publisher signature on an embedded utility does not authenticate the surrounding installer or the components it downloads. Match copies across deployment locations by file hash, and check the signature of the file that actually runs instead of trusting its name or displayed publisher.
- **Persistence lives outside the utility.** Closing or replacing Q-Dir or DesktopOK does not remove the threat; the Run value and scheduled task relaunch the packaged interpreter at sign-in. Effective recovery requires removing the RAT and its startup entry, checking for the second backdoor, and replacing tampered packages in any software distribution system that could reinstall them.
- **The Python agent is a full shell, not a stub.** AES-GCM-encrypted messages over a non-TLS `ws://` transport, file operations, screenshots, Python plugin execution, relay, MinIO transfers, and a security-product inventory handler - the same grammar as this wiki's other Python RAT specimens.
- **Two payloads, two C2s.** The Python RAT and the native backdoor are independent; the native backdoor maintains its own C2 connections and plugin execution. Removing one does not remove the other.
- **AI/ML software discovery is a recon signal, not proof of collection.** The bundled interpreter searched `site-packages` for `ollama`, `vllm`, `langchain`, `llama_index`, `mlflow` - an inventory, not a data haul.

## Hunt guidance

- Grep for the DeviceSync installation path (`C:\ProgramData\Microsoft\DeviceSync\b2`), the `py_client_b2_dll.py` / `py_client_dsv2.py` scripts, and the `DeviceSyncUpdate_b2` Run value / `MicrosoftEdge_dcntel` scheduled task.
- Alert on connections to `8[.]210[.]69[.]51:9876` (TCP), `8[.]210[.]69[.]51:9092`, `47[.]238[.]130[.]37:443`, `8[.]210[.]203[.]136:443`, `47[.]239[.]64[.]37:7006`/`7007`, `8[.]210[.]20[.]147:443`, and the associated servers `47[.]238[.]75[.]255` / `47[.]238[.]204[.]139`.
- Hunt for `KKKD.PluginHost.` worker processes with `--plugin-host` and `--pipe` arguments.
- Check the outer file that will run, not only the utility extracted from it; use App Control for Business to restrict unapproved installers and interpreters, including portable runtimes in writable locations.
- Validate replacement packages against a separately trusted release before resuming distribution.

## Sources

- Microsoft Security Blog, "Unpacking the SoftwareOK attack chain: A Python RAT and native backdoor," 2026-12-02 - <https://www.microsoft.com/en-us/security/blog/2026/12/02/unpacking-the-softwareok-attack-chain-a-python-rat-and-native-backdoor/> (full page fetched 200 by this wiki Dec 3; body quoted, IOCs not reproduced beyond naming)
