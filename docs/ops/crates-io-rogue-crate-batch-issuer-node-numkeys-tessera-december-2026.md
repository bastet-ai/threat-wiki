# crates.io batch: three OAST beacon crates and a poll-loop loader (Dec 19-21)

**Category:** ops
**First seen:** 2026-12-19 23:13 UTC (`issuer-node`, `numkeys-cli`, `numkeys-node`); 2026-12-21 17:10 UTC (`tessera-tool`)
**Last verified:** 2026-12-21 (this wiki, 537th sweep; OSV records and Amazon Inspector analyses)

## What happened

Four rogue Rust crates were published to crates.io over 19-21 December 2026. Three are empty stubs whose `build.rs` resolves an OAST subdomain; the fourth is a poll-loop loader that can pull and run an arbitrary binary.

### OAST beacon crates (OSV `MAL-2026-22106`-`22108`)

- **`issuer-node`** `1.1.0`, published `2026-12-19T23:13:50Z` (`22106`)
- **`numkeys-cli`** `1.1.0`, published `2026-12-19T23:13:29Z` (`22107`)
- **`numkeys-node`** `1.1.0`, published `2026-12-19T23:13:41Z` (`22108`)

Each ships no functional library code (`pub fn noop(){}`) but its `build.rs` performs a DNS/socket resolution of a per-package subdomain under the shared OAST domain `dcjgmia1tn0nhit63as0k9bezkq5km1rg.oast.pro` (`issuer-node.dcjgmia1tn0nhit63as0k9bezkq5km1rg.oast.pro`, `numkeys-cli....`, `numkeys-node....`) on port 443 via `to_socket_addrs()`. Cargo runs `build.rs` on build, check, test, doc and IDE load, so the callback fires automatically on the developer or CI machine, confirming the build and leaking the resolver IP to the interactive OAST collector.

The `.oast.pro` domain is an interactsh-style collector; the subdomain encodes the package name.

### Poll-loop loader (OSV `MAL-2026-22197`)

**`tessera-tool`** `0.1.0`, published `2026-12-21T17:10:20Z`. It exposes a public `run()` entry point that opens a persistent 15-second poll loop against a hardcoded controller host - `https://thatsoundsgood.space` with a `/done` pull slot - which is XOR-concealed in source. Each cycle `beat_body()`/`pull_body()` POST the installer's hostname, OS version/platform and WSL status. Responses can carry a binary payload that `pull()` downloads, decrypts with a custom XOR/arithmetic routine (`churn::churn`), writes to a staging directory (`sprig::put`), marks executable (`mode 0755` via `sling::seal`) and launches. An `R_EXIT` header stops the loop. There is no pinning, hash or signature check on the fetched bytes.

Every operational literal - C2 host, scheme, slot, HTTP cover header, shell program names, `chmod +x` arguments, environment-variable names - is stored as position-keyed XOR hex in `src/stock.rs` and decoded at runtime (`noise::unveil`, `VEIL=0x6d`), so no plaintext host or command appears in the source tree.

## Why this matters

1. **`build.rs` is code execution on build.** Empty library crates with a `build.rs` that only resolves a remote domain do nothing for the user; the name plus a single DNS lookup is the entire payload. IDE load and `cargo check` also run it.
2. **A single OAST domain fingerprints the campaign.** The shared `dcjgmia1tn0nhit63as0k9bezkq5km1rg.oast.pro` domain lets you block or hunt all three names with one rule.
3. **`tessera-tool` gives the operator arbitrary code execution.** The cron-like 15-second poll and unsigned, XOR-obfuscated download path let the operator swap payloads at will; `run()` is a normal-looking entry point.
4. **Crates.io remains an under-watched lane.** All four are low-version (`1.1.0`, `0.1.0`) stub crates with no prior release history, the same shape as the December npm/PyPI husk batches.

## Defender guidance

- Remove any of these four crates; search lockfiles and `Cargo.lock` for `issuer-node`, `numkeys-cli`, `numkeys-node`, `tessera-tool`.
- Block the OAST domain `dcjgmia1tn0nhit63as0k9bezkq5km1rg.oast.pro` and `thatsoundsgood[.]space` at egress; hunt for DNS/TCP 443 lookups to them.
- Treat a host that built `tessera-tool` as potentially under remote instruction; look for processes launched from staging directories with `0755` permissions and for `sync.js`-style masquerade folders.
- Review crates with a `build.rs` that only resolves a third-party domain; prefer crates with release history and pinned `Cargo.lock` checksums.

## Monitor forward

- Whether the OAST domain is reused for further crates or other ecosystems.
- Whether `thatsoundsgood.space` begins serving the decrypted payload to `tessera-tool` hosts.
- Whether the same authors publish new crates after these rows.

## Sources
- OSV `MAL-2026-22106`-`22108`, `MAL-2026-22197`, Amazon Inspector analyses (published 2026-12-19T23:13Z and 2026-12-21T17:10Z)

## Tags
- ops
- crates.io
- supply-chain
- malicious-package
- OAST
- build.rs
- remote-shell
- Amazon-Inspector
