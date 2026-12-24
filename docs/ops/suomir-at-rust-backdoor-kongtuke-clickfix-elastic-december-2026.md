# SUOMIRAT Rust backdoor via KongTuke ClickFix (Elastic, December 2026)

Elastic Security Labs (Daniel Stepanic, Jia Yu Chan, December 18, 2026) published REF1732: SUOMIRAT, a Rust-based backdoor distributed through ClickFix lures served by the KongTuke traffic distribution system. The family evolved from the variant Palo Alto Networks Unit 42 documented in August 2026 (also ClickFix-delivered, launched via `mozglue.dll` sideloading with a signed Mozilla Firefox `plugin-container.exe`). The two share `SUOMI_` environment variables, the `suomi_com_guard_` mutex prefix, and the `/agent/v2/handshake` endpoint. What changed: a worming module, a persistence management framework, and a Node.js monitoring component tied to NodeSnake/Interlock RAT; the host binary is now a legitimately signed Embarcadero binary.

## Delivery and loader

KongTuke presents ClickFix paste-and-run lures on compromised WordPress sites. SUOMIRAT ships as a malicious loader DLL that decrypts, decompresses, and manually maps an embedded Rust agent into memory using `NtCreateSection` and `NtMapViewOfSection`, bypassing the Windows image loader. The loader reconstructs its payload from 303 constant-building routines (per-chunk LCG and XOR), rebuilds a fixed 128-bit key (`bea2310036b9258dde41df42300ee4ba`) and counter (`3a96d529ea67bc69bc71fbfb5059e5c4`), decrypts a 625 KB buffer with Speck128/128 in CTR mode, then decompresses it with a custom LZSS-style decompressor. The loader reads configuration from runtime environment variables (campaign token, C2 host) and falls back to its own DGA.

## C2 and capabilities

The backdoor runs a deterministic DGA: `GetSystemTimePreciseAsFileTime` UTC divided by 172,800 seconds (two days) gives a time-window index, generating two candidate domains per window across previous, current, and next windows (six candidates per day). It talks to C2 over WinHTTP, fingerprints the host, and executes tasks. Task types observed: `cmd`/`shell`, `powershell`, `exec` (CreateProcessW), `file`, `screenshot`, `bof` (Beacon Object File loading), `worm` (SMB enumeration, Active Directory discovery, staging on writable shares, and patching existing `.bat`, `.cmd`, `.ps1`, `.vbs`, `.vbe`, `.js`, `.jse` scripts to invoke the malware), `persist` (Startup folder, scheduled task, Group Policy), and `persist_remove`. The architecture places KongTuke as the delivery vehicle and SUOMIRAT as a persistent backdoor that drops further tooling, including MintsLoader.

## Defensive notes

KongTuke is a delivery layer, not an actor; this family has already split into at least two named variants in four months and added worming, so treat any new ClickFix lure from the TDS as potentially carrying SUOMIRAT or a close relative. Hunt for the `suomi_com_guard_` mutex prefix, `SUOMI_` environment variables, and `/agent/v2/handshake` traffic. Sideloading hides behind signed hosts (Firefox, then Embarcadero), so pin down which binary loads the suspect DLL rather than trusting the host's signature alone.

## Sweep note

Added by the 550th sweep (Dec 24 2026). OSV high-water holds 22311, resume 22312 (22312-22340 all 404, control 200). KEV 2026.12.23/1867 unchanged. No new Shai-Hulud/Mini/TeamPCP.

## Related pages

- [Backdoor.Mistic / KongTuke ModeloRAT activity](mistic-backdoor-kongtuke-modelorat.md)

## Sources

- Elastic Security Labs, "SUOMIRAT: Meet the Rust backdoor distributed via KongTuke with worm capabilities," Dec 18, 2026: https://www.elastic.co/security-labs/threat-command/suomirat-rust-backdoor-clickfix-kongtuke
