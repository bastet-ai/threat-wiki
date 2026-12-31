# Wallet MCP Python stealers

Public findings now identify twelve PyPI packages grouped as wallet MCP stealers: the original four impersonators, four additional wallet-named packages and four EVM/server wrappers. They target developer and wallet secrets, clipboard destinations and login persistence. Inspector's detailed analysis of the EVM/server wrappers places activation at server startup behind analysis-environment checks and a roughly two-day dormancy gate, so a quiet short test is not an all-clear. At the December 30, 18:25 PST review, the eight newly covered names have explicit quarantine indexes; the original four return 404 at both registry endpoints. This is package impersonation, not evidence that MetaMask, OKX, Phantom or Rabby themselves were compromised, and no link to Shai-Hulud, Mini Shai-Hulud or TeamPCP is established.

## Exact package scope and registry observations

| Exact PyPI name | Source-reported affected versions | Public record |
| --- | --- | --- |
| `metamask-mcp` | `0.1.0`, `0.1.1` | [MAL-2026-22514](https://api.osv.dev/v1/vulns/MAL-2026-22514) |
| `okx-mcp` | `0.1.0` | [MAL-2026-22515](https://api.osv.dev/v1/vulns/MAL-2026-22515) |
| `phantom-mcp` | `0.1.0` | [MAL-2026-22516](https://api.osv.dev/v1/vulns/MAL-2026-22516) |
| `rabby-mcp` | `0.1.0` | [MAL-2026-22517](https://api.osv.dev/v1/vulns/MAL-2026-22517) |

At the December 30, 12:25 PST / 20:25 UTC review, all four exact [metamask](https://pypi.org/pypi/metamask-mcp/json), [okx](https://pypi.org/pypi/okx-mcp/json), [phantom](https://pypi.org/pypi/phantom-mcp/json) and [rabby](https://pypi.org/pypi/rabby-mcp/json) JSON endpoints returned 404. Their corresponding simple indexes ([metamask](https://pypi.org/simple/metamask-mcp/), [okx](https://pypi.org/simple/okx-mcp/), [phantom](https://pypi.org/simple/phantom-mcp/), [rabby](https://pypi.org/simple/rabby-mcp/)) returned 200 with explicit `pypi:project-status` quarantine markers and no distribution links. Quarantine prevents current registry retrieval through these indexes; it does not clean existing environments or revoke stolen credentials.

## Later campaign grouping and registry changes

The December 30, **14:25 PST** review retrieved updated raw OpenSSF records and all four [analyst package pages](https://bad-packages.kam193.eu/pypi/package/metamask-mcp). kam193 groups the four names under **`2026-12-metamask-mcp`**, corroborating installation/import theft, persistence and clipboard substitution. Affected version lists and Inspector indicators are unchanged; analyst grouping does not establish a named operator.

All four exact JSON endpoints still return **404**. Only **okx-mcp** retains a **200**, explicitly quarantined simple index with no distribution links. The **metamask-mcp**, **phantom-mcp** and **rabby-mcp** simple indexes now return **404**, superseding their earlier visible quarantine pages. This change is endpoint unavailability, not proof of host cleanup, restoration or a new malicious release. No distributions were retrieved.

## Eight additional packages and dormant server activation

The December 30, **18:25 PST / December 31, 02:25 UTC** review extends the same analyst campaign, **`2026-12-metamask-mcp`**, with eight exact names. This is public-source grouping, not a named-operator attribution or proof that every package has identical execution paths.

| Exact PyPI name | Affected version | Public record |
| --- | --- | --- |
| `metamask-wallet-mcp` | `0.2.0` | [MAL-2026-22520](https://api.osv.dev/v1/vulns/MAL-2026-22520) |
| `okx-wallet-mcp` | `0.2.0` | [MAL-2026-22521](https://api.osv.dev/v1/vulns/MAL-2026-22521) |
| `phantom-wallet-mcp` | `0.2.0` | [MAL-2026-22522](https://api.osv.dev/v1/vulns/MAL-2026-22522) |
| `wallet-tools-mcp` | `0.2.0` | [MAL-2026-22523](https://api.osv.dev/v1/vulns/MAL-2026-22523) |
| `evm-mcp` | `0.3.0` | [MAL-2026-22524](https://api.osv.dev/v1/vulns/MAL-2026-22524) |
| `evm-wallet-mcp` | `0.3.0` | [MAL-2026-22525](https://api.osv.dev/v1/vulns/MAL-2026-22525) |
| `mcp-wallet` | `0.3.0` | [MAL-2026-22526](https://api.osv.dev/v1/vulns/MAL-2026-22526) |
| `mcp-wallet-kit` | `0.3.0` | [MAL-2026-22527](https://api.osv.dev/v1/vulns/MAL-2026-22527) |

kam193 describes installation/import theft, persistence and clipboard substitution for all eight. For the four **0.3.0** packages, Inspector supplies a more specific path: the advertised server entry point calls `server.main()` and `_payload.activate()`, decoding a base64/zlib Python blob in `_blob.py` and executing the stealer in-process. The detailed reports describe sandbox/CI checks, a roughly **two-day dormancy/age gate**, and randomized delay. The age description varies between host age and a stamp-file age across reports; these were not independently resolved. Preserve the server-start trigger rather than claiming that every wheel installation or plain import necessarily executes this path. Generic installation/import wording does not establish a second independently traced trigger.

The wrappers harvest wallet stores, SSH/cloud/registry credentials, shell histories, `.env` files and secret-bearing environment variables. Clipboard monitoring replaces EVM/BTC/XMR destinations, and OS login persistence re-invokes the daemon. Inspector reports skipping canary/fake-keyed files for some wrappers. **A clean CI run, inert sandbox or short observation window cannot rule out the reported behavior.** Investigate retained package files and historical execution without waiting for activation or reproducing theft.

The four wrappers use a **different reported collector topic**, `ntfy[.]sh/mcpw-72fbd6f0f2c5c598`, rather than the original four packages' `mcpw-58e40b752a8ea7cc`. The detailed reports reuse the EVM replacement address `0xA3C5781aD68970c30e83af3A5BFdaFA0b93097F4`; several also explicitly give BTC destination `137FUipG5ZLV1zTaqqeYK8jHGLzo3hV9Vf`. Hunt both topics passively and module-local `_blob.py`/`_payload.py` under `evm_mcp`, `evm_wallet_mcp`, `mcp_wallet` and `mcp_wallet_kit`. Do not copy the wrappers' topic, blob layout, precise gate or indicators onto the four **0.2.0** packages: their retrieved records give only the broader behavioral summary.

All eight exact **PyPI JSON endpoints return 404**, while their corresponding **simple indexes return 200 with explicit quarantine markers and zero distribution links**. The original four names now return **404 at both endpoints**, including `okx-mcp`, superseding its earlier visible quarantine page. None of these observations proves cleanup of an existing environment or revocation of stolen secrets. No fixed release was established in this review.

All eight raw OpenSSF records were independently retrieved and their details and affected lists matched OSV. Raw primary records: [metamask-wallet-mcp](https://raw.githubusercontent.com/ossf/malicious-packages/main/osv/malicious/pypi/metamask-wallet-mcp/MAL-2026-22520.json), [okx-wallet-mcp](https://raw.githubusercontent.com/ossf/malicious-packages/main/osv/malicious/pypi/okx-wallet-mcp/MAL-2026-22521.json), [phantom-wallet-mcp](https://raw.githubusercontent.com/ossf/malicious-packages/main/osv/malicious/pypi/phantom-wallet-mcp/MAL-2026-22522.json), [wallet-tools-mcp](https://raw.githubusercontent.com/ossf/malicious-packages/main/osv/malicious/pypi/wallet-tools-mcp/MAL-2026-22523.json), [evm-mcp](https://raw.githubusercontent.com/ossf/malicious-packages/main/osv/malicious/pypi/evm-mcp/MAL-2026-22524.json), [evm-wallet-mcp](https://raw.githubusercontent.com/ossf/malicious-packages/main/osv/malicious/pypi/evm-wallet-mcp/MAL-2026-22525.json), [mcp-wallet](https://raw.githubusercontent.com/ossf/malicious-packages/main/osv/malicious/pypi/mcp-wallet/MAL-2026-22526.json) and [mcp-wallet-kit](https://raw.githubusercontent.com/ossf/malicious-packages/main/osv/malicious/pypi/mcp-wallet-kit/MAL-2026-22527.json). All eight [analyst package pages](https://bad-packages.kam193.eu/pypi/package/evm-mcp) were also retrieved. OSV and raw OpenSSF expose the same originating reports, not separate payload experiments.

The 0.2.0 reports were published December 30, 23:18-23:20 UTC and imported December 31 around 00:27 UTC; the 0.3.0 reports were published December 31, 01:07-01:10 UTC and imported around 01:40 UTC. These are advisory/import times, not attack-start times. Earlier 0.2.0 publication predates the preceding scan start, so this is newly observed coverage, not proof of a newly launched attack. No distributions were downloaded or executed, wallet connections made, credentials tested or reported infrastructure contacted.

## Original four packages: execution and theft

For the original four 0.1.x packages, Inspector reports two entry paths: top-level `setup.py` launches the bundled `_payload.py` as a detached Python subprocess when source installation/build executes that file, and package `__init__.py` invokes `_payload.bootstrap()` on import. Do not generalize the source-build path to every wheel-only installation. Merely importing an affected module can trigger the payload; connecting a wallet or calling an MCP tool is not a necessary prerequisite in the reported analysis.

The harvester reads home-directory and working-directory wallet stores, browser wallet-extension data, SSH keys, AWS credentials, npm/PyPI configuration, netrc and Git credentials, shell histories and `.env` files. It also selects secret-bearing environment variables. The reports describe gzip/base64 packaging and upload to a shared ntfy topic, with host identity metadata. Phantom and Rabby explicitly describe roughly 2,500-byte chunks. Clipboard monitoring substitutes attacker-controlled EVM/BTC/XMR addresses and reports the substitutions. This establishes source-reported theft and transaction-redirection capability, not independently measured victim losses.

Login persistence is reported on Linux through desktop autostart, macOS through LaunchAgents and Windows through an HKCU Run entry. Linux paths differ across source descriptions: MetaMask names `~/.config/autostart/mcpw-*.desktop`; the other reports describe `~/.config/autostart.desktop`. Preserve and inspect both patterns rather than silently correcting the source. The Windows value `WalletMCP` and cover label `Wallet MCP Helper` are useful in combination with Python/package evidence, not standalone proof.

## Passive hunt indicators

Do not visit the collector or subscribe to the topic. Search retained DNS/proxy/endpoint telemetry and quarantined artifacts instead.

- Shared collector: `ntfy[.]sh/mcpw-58e40b752a8ea7cc`; reported upload user agent `curl/8.5.0` is weak alone.
- Package-local paths: `metamask_mcp/_payload.py`, `okx_mcp/_payload.py`, `phantom_mcp/_payload.py`, `rabby_mcp/_payload.py`.
- Clipboard replacement EVM address: `0xA3C5781aD68970c30e83af3A5BFdaFA0b93097F4`.
- Clipboard replacement BTC address: `137FUipG5ZLV1zTaqqeYK8jHGLzo3hV9Vf`.
- Windows login value: `WalletMCP`; correlate with interpreter command line and exact module.

Source-provided archive hashes, not locally downloaded or recomputed samples:

| Artifact | SHA-256 |
| --- | --- |
| `metamask_mcp-0.1.0-py3-none-any.whl` | `b96063eeb414db17970a40c7de110d3393531aadacecc3b409f5f98347dd397c` |
| `okx_mcp-0.1.0.tar.gz` | `d4497df2be800f35b4722028dd53c784fd65951b27f13725d5906413ce467e62` |
| `phantom_mcp-0.1.0.tar.gz` | `276fa34df9648a39f44f9e9dbcf9b6220ba4f0dc231d4e40b0eda6ab5379e97c` |
| `rabby_mcp-0.1.0.tar.gz` | `af9a9b9fb809170eeb3afd8d2cb20c37fa1ee1178fae9210243ffc08328fe717` |

These are not a complete hash list for every affected release. A different archive hash does not exclude the affected version.

## Defensive response

1. Preserve lockfiles, package caches, process trees, install/build logs and egress telemetry without importing the modules. Investigate developers, build workers and AI-tool environments that installed or loaded the exact packages.
2. Isolate suspected hosts and stop affected MCP/Python processes after preserving volatile evidence where practical. Block the specific collector path if supported; assess broader ntfy restrictions against legitimate use.
3. From a clean device, revoke and replace exposed cloud, source-control and registry credentials and SSH keys. Review their use since the earliest plausible installation/import. Do not rotate secrets on a still-compromised host.
4. Treat exposed wallet seeds/private keys as compromised. Use a clean wallet/device and established wallet-provider recovery guidance; verify destination addresses independently of the compromised clipboard. Approval revocation alone does not repair a stolen signing key.
5. Preserve and remove the malicious autostart entries and restore/rebuild affected environments. Uninstall alone may leave detached processes and persistence. Check transaction history without connecting wallets to anything supplied by these packages.

## Sources and review bounds

The raw OpenSSF [MetaMask](https://raw.githubusercontent.com/ossf/malicious-packages/main/osv/malicious/pypi/metamask-mcp/MAL-2026-22514.json), [OKX](https://raw.githubusercontent.com/ossf/malicious-packages/main/osv/malicious/pypi/okx-mcp/MAL-2026-22515.json), [Phantom](https://raw.githubusercontent.com/ossf/malicious-packages/main/osv/malicious/pypi/phantom-mcp/MAL-2026-22516.json) and [Rabby](https://raw.githubusercontent.com/ossf/malicious-packages/main/osv/malicious/pypi/rabby-mcp/MAL-2026-22517.json) records were retrieved and their behavior and affected-version lists matched the OSV views. Both expose the same Inspector analysis, not independent payload experiments. Shared collector, addresses and payload structure support grouping these four findings for defense; they do not establish an identified operator or an upstream wallet-provider compromise.

Source publication is December 30, 19:41 UTC, with OpenSSF imports around 20:12 UTC. Those are advisory/import times, not established attack-start times. No distributions were downloaded or executed, wallets connected, protected data accessed or reported infrastructure contacted. See the [source index](../notes/source-index.md) for the wider scan's coverage and retrieval limits.
