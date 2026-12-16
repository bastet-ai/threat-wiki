# Blockchain-powered malware: 16 Open VSX Solidity extensions use Ethereum C2

**Category:** ops
**First seen:** published 2026-12-15 (Unit 42; investigation initiated April 2026)
**Last verified:** 2026-12-16 (this wiki, 531st sweep; Unit 42 text and IOC list re-read)

## What happened

Unit 42 (Lotan Sery, Dec 15, 2026) identified **16 malicious Open VSX extensions** that typosquatted popular **Solidity** extensions targeting Ethereum developers. They functioned as real Solidity linters while also establishing persistence, retrieving next-stage payload URLs from an **Ethereum smart contract**, concealing malware in a JPEG, and loading a Trojan into memory.

By the time the investigation began in April 2026 the 16 extensions had already been removed from Open VSX. Before removal they accumulated **over 200,000 installs** in a short period, which Unit 42 assesses as artificially inflated with bots or scripted downloads. High install counts are not a trust signal.

## Extension IDs

- `blanco.solidity`
- `crypto.solidity`
- `ethers.solidity`
- `hard-hat.hardhat-solidity`
- `hardhat.solidity`
- `jaunblanco.solidity-vscode-ext`
- `juan-.solidity`
- `juanbanco-.solidity`
- `juanblancows.solidity`
- `juanblanco--.solidity`
- `juanblanoc.solidity`
- `juunfranbIanco.solidity`
- `juannegro.solidity`
- `sepolia.solidity`
- `sol.solidity-vscode-ext`
- `web3.solidity`

## Mechanism

1. **Entry point.** The extension activates normally and lints Solidity files. Embedded code resolves `child_process` and `exec` at runtime by SHA-256 hash to evade string scanning, then passes `exec` to `autoUpdate.js`.
2. **OS persistence.** `autoUpdate.js` drops a Go binary from bundled `bin/` to `~/.solidity/` and registers a LaunchAgent on macOS (`RunAtLoad = true`) or a systemd user service on Linux; on Windows it uses an obfuscated JScript and a Registry Run key.
3. **C2 via Ethereum.** The Windows `compiler.js` queries an Ethereum smart contract (`0xf8a900Db50b3331be6B768bA460BB59f3E40C344`) through legitimate Ethereum RPC endpoints to retrieve the next-stage payload URL. The contract cannot be taken down and the operator can point it at a new server with a transaction.
4. **Obfuscated PowerShell.** The extension downloads `app.js` from the URL in the contract; `app.js` hides a PowerShell script inside about 2.4 MB of junk data. It downloads and decodes the next stage.
5. **JPEG-embedded Trojan.** The script fetches `MSI_121350.png` from `vault88x.secure-efficient2[.]su`; the JPEG carries `Fiber.Program.dll` (11.8 MB .NET assembly).
6. **Memory-only execution.** The DLL is loaded directly into memory and `Fiber.Program.Main()` is invoked without writing the DLL to disk.

## Indicators of compromise

- Ethereum C2 contract: `0xf8a900Db50b3331be6B768bA460BB59f3E40C344`
- Payload server: `vault88x.secure-efficient2[.]su`
- C2 IPs at the time of investigation: `91.108.240[.]156`, `107.189.16[.]215`, `107.189.27[.]46`, `107.189.27[.]233`, `178.16.54[.]222`, `193.57.9[.]17`, `193.57.9[.]155`, `216.126.231[.]122`, `158.173.51[.]187`
- Files: `MSI_121350.png` (SHA-256 `60d54e63622e49921750f1720ed2e1ab52fe12e37412b5a4bf8e7d85defdef11`), `Fiber.Program.dll` (SHA-256 `c14a969fb2a07d76a88c8a258a989928680c7fed85472726137d9f00fe7a9c5e`), Go implants `darwin_amd64`, `darwin_arm64`, `linux_amd64`, `linux_arm64` (hashes in the Unit 42 post)

## Why this matters

1. **Marketplace extensions remain a developer-host execution path.** A working linter provides cover while its bundled `autoUpdate.js` establishes login persistence.
2. **Blockchain C2 defeats domain takedowns.** Using an immutable smart contract and public RPC endpoints moves the payload pointer out of DNS/HTTP blocklists; defenders need behavioral detection of Ethereum RPC queries from IDE extensions.
3. **Memory-only DLL loading leaves fewer disk artifacts.** Look for `rundll32`-less .NET assembly loads from a JPEG path and for child processes spawned from extension host processes.
4. **Inflated install counts are an active deception.** Do not treat Open VSX install counts as verification; compare publisher namespace ownership and use allow-lists.

## Defender guidance

- Remove any of the 16 extension IDs from developer environments; check VS Code-compatible IDEs (including Cursor, Windsurf and Theia) and Open VSX caches.
- Hunt for `~/.solidity/` binaries, LaunchAgents, systemd user services, and Run keys created by extension hosts.
- Egress-monitor Ethereum JSON-RPC endpoints from IDE/extension processes; alert on extension hosts that fetch images or JavaScript from marketplace-unrelated hosts.
- Pin extension versions and publisher namespaces in managed settings; restrict marketplaces to approved publishers.

## Monitor forward

- Whether any of the 16 IDs reappear or the infrastructure is reused.
- Whether the same Ethereum-contract C2 pattern appears in npm/PyPI packages.
- Follow-on reporting from Open VSX or Microsoft on extension review controls.

Source: Unit 42, "Blockchain-Powered Malware: How 16 Open VSX Extensions Turned Ethereum into C2", Dec 15, 2026, https://unit42.paloaltonetworks.com/open-vsx-solidity-malware-ethereum/

## Tags
- ops
- Open-VSX
- Solidity
- Ethereum
- extension
- C2
- blockchain
- developer-tools
- Unit 42
