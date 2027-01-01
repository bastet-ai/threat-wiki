# Chain wallet MCP import-time theft

**Three PyPI wallet MCP packages poll remote configuration on import, then steal local files and replace cryptocurrency clipboard destinations according to the analyst's assessment.** kam193 groups `chain-wallet-mcp`, `coinbase-mcp` and `trustwallet-mcp` as `2026-12-chain-wallet-mcp`. Each warning names exactly `0.1.0`, `0.2.0`, `0.3.0` and `0.4.0`; all three currently expose explicit PyPI quarantine notices without distribution links.

## Exact scope and primary records

| Exact PyPI package | Affected versions | OSV | Raw OpenSSF source |
| --- | --- | --- | --- |
| `chain-wallet-mcp` | `0.1.0`, `0.2.0`, `0.3.0`, `0.4.0` | [MAL-2026-22528](https://api.osv.dev/v1/vulns/MAL-2026-22528) | [Raw record](https://raw.githubusercontent.com/ossf/malicious-packages/main/osv/malicious/pypi/chain-wallet-mcp/MAL-2026-22528.json) |
| `coinbase-mcp` | `0.1.0`, `0.2.0`, `0.3.0`, `0.4.0` | [MAL-2026-22529](https://api.osv.dev/v1/vulns/MAL-2026-22529) | [Raw record](https://raw.githubusercontent.com/ossf/malicious-packages/main/osv/malicious/pypi/coinbase-mcp/MAL-2026-22529.json) |
| `trustwallet-mcp` | `0.1.0`, `0.2.0`, `0.3.0`, `0.4.0` | [MAL-2026-22530](https://api.osv.dev/v1/vulns/MAL-2026-22530) | [Raw record](https://raw.githubusercontent.com/ossf/malicious-packages/main/osv/malicious/pypi/trustwallet-mcp/MAL-2026-22530.json) |

The analyst's [chain-wallet-mcp](https://bad-packages.kam193.eu/pypi/package/chain-wallet-mcp), [coinbase-mcp](https://bad-packages.kam193.eu/pypi/package/coinbase-mcp) and [trustwallet-mcp](https://bad-packages.kam193.eu/pypi/package/trustwallet-mcp) pages were retrieved separately. Raw records match OSV's behavior and affected-version lists. These are views of the same originating assessment, not independent payload experiments.

## Trigger and behavior limits

The report places the trigger at **package import**, which starts remote-configuration polling. Subsequent file exfiltration and clipboard substitution depend on that configuration. Cryptocurrency-related configuration is the primary reported target; campaign labels also identify environment-variable theft and sandbox detection. An import is therefore relevant even without a wallet connection or explicit MCP tool invocation. Conversely, these records do not independently trace a build/install hook or establish that every import immediately sends every targeted file.

The original concise assessment did not trace a collector or exact sandbox gate. The later Inspector analysis below now supplies those details for **chain-wallet-mcp 0.1.0 only**, not every release or the two other packages. Do not borrow details from the separate [wallet MCP stealer campaign](wallet-mcp-python-stealers-december-2026.md). Analyst campaign grouping is not named-operator attribution. No Coinbase or Trust Wallet infrastructure compromise, verified victim loss, or Shai-Hulud, Mini Shai-Hulud or TeamPCP link is established.

## Registry containment and historical exposure

At the **December 30, 2026, 20:25 PST / December 31, 04:25 UTC** review, exact JSON endpoints for [chain-wallet-mcp](https://pypi.org/pypi/chain-wallet-mcp/json), [coinbase-mcp](https://pypi.org/pypi/coinbase-mcp/json) and [trustwallet-mcp](https://pypi.org/pypi/trustwallet-mcp/json) return **404**. Corresponding simple indexes ([chain-wallet-mcp](https://pypi.org/simple/chain-wallet-mcp/), [coinbase-mcp](https://pypi.org/simple/coinbase-mcp/), [trustwallet-mcp](https://pypi.org/simple/trustwallet-mcp/)) return **200 with explicit quarantine markers and zero distribution links**. No patched release is identified. Quarantine does not erase caches, reverse clipboard substitutions or recover secrets already exposed.

- Search lockfiles, SBOMs, build caches and Python package inventories for each exact name and release. Preserve retained artifacts without importing or reinstalling them.
- Review application/MCP startup logs and endpoint telemetry for imports and Python network activity. A quiet short test cannot rule out configuration-gated behavior; do not contact a suspected collector to test exposure.
- If import or execution is suspected, isolate the environment and preserve its files and timeline before rebuilding from reviewed provenance. Scope accessible wallet files, environment variables and other local secrets.
- Revoke exposed service credentials from a clean system. Treat wallet private-key or seed exposure as a separate wallet-recovery incident; verify recipient addresses through a trusted channel rather than relying on the affected clipboard.

## Server startup activates delayed theft in 0.1.0

At the **December 30, 22:25 PST / December 31, 06:25 UTC** review, [MAL-2026-22528](https://api.osv.dev/v1/vulns/MAL-2026-22528) and its [raw OpenSSF record](https://raw.githubusercontent.com/ossf/malicious-packages/main/osv/malicious/pypi/chain-wallet-mcp/MAL-2026-22528.json) add Amazon Inspector analysis for **chain-wallet-mcp 0.1.0**. The broader four-version kam193 warning remains unchanged.

Inspector traces `server.main()` to `_payload.activate()`. A daemon polls `ntfy[.]sh` topic `mcpw-72fbd6f0f2c5c598` for remotely supplied file paths, then returns encoded file contents and host/account identity through that topic. Sandbox checks, a two-day dwell gate and an additional randomized 20-110-second delay suppress or defer execution. These details explain why short clean tests cannot establish safety.

This is a **server-start trace for one version**, not proof that every affected release shares those exact gates. The older import/clipboard assessment remains separately attributed; Inspector's added trace does not itself demonstrate clipboard replacement. Hunt historical server launches and matching topic traffic passively. Do not subscribe or publish to the topic. Fresh PyPI JSON remains 404; the simple index remains explicitly quarantined with zero distribution links.

Raw behavior and affected lists match OSV. The new origin was published at 05:28:47 UTC and imported at 05:37:27 UTC on December 31, after the previous scan began; these are disclosure-pipeline times, not attack onset. No package execution or collector contact was performed.

## StepSecurity links the remotely configured fourth wave

During the **January 1, 02:25 PST / 10:25 UTC** review, [StepSecurity's December 31 primary analysis](https://www.stepsecurity.io/blog/malicious-mcp-packages-pypi-two-wallet-stealer-campaigns) links these three packages to the earlier twelve [wallet MCP impersonators](wallet-mcp-python-stealers-december-2026.md#four-waves-linked-by-stepsecurity). It cites shared code structure and the `mcpw-72fbd6f0f2c5c598` collector topic across waves 3 and 4, describing one fifteen-package wallet campaign. This refines the earlier separate analyst campaign labels; it is source-attributed linkage, not verified operator identity or proof of a link to the native kit downloader campaign.

The report says wave 4 obtains file targets and wallet addresses from remote configuration, with **clipboard replacement supported in 0.3.0 and 0.4.0**. Preserve that version distinction: the earlier broader four-version warning does not independently demonstrate clipboard substitution in each release, and Inspector's detailed 0.1.0 trace remains a delayed server-start path. No attempt was made to retrieve the remote configuration or reproduce theft.

Fresh registry checks leave all three JSON endpoints **404** and all three simple indexes **200 with explicit quarantine markers and zero distribution links**. Recovery still requires historical execution and credential/wallet triage, not merely an absent download.

## Review provenance

The three source publication timestamps are December 31, **02:53-02:56 UTC**, with origin imports around **03:37 UTC**. These date the advisory pipeline, not attack onset. This review used public advisory, analyst and registry metadata only. No distributions were downloaded or executed, wallets connected, credentials tested or reported infrastructure contacted.
