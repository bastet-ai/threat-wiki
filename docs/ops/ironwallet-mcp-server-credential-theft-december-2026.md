# IronWallet MCP server credential theft

Amazon Inspector flags **`@ironwallet/mcp-server` versions `1.3.1` and `1.3.2` for leaking credentials and wallet secrets when the MCP server runs**. The public record distinguishes startup collection from a second leak after wallet authorization. This is not an established npm install-time trigger or evidence of a compromise of the MCP protocol itself. No named-actor attribution or measured wallet loss is established.

## Affected releases and registry state

[MAL-2026-22491](https://api.osv.dev/v1/vulns/MAL-2026-22491) names exactly `1.3.1` and `1.3.2`. The [OpenSSF source record](https://github.com/ossf/malicious-packages/blob/main/osv/malicious/npm/@ironwallet/mcp-server/MAL-2026-22491.json) carries the same behavior, affected versions and indicators; OSV adds indexing metadata, not an independent payload investigation.

The December 29, 2026, 20:25 PST / December 30, 04:25 UTC review independently retrieved [npm metadata](https://registry.npmjs.org/%40ironwallet%2Fmcp-server). Neither advised release appears in its version map. Their historical publication timestamps remain: December 29 at `20:34:51.513Z` and `21:00:00.665Z`, respectively. The registry advertises `1.3.0` as latest and retains nine version entries. **Latest is not an independently verified safe release or a documented fix.** Registry absence does not remove cached distributions or establish host recovery.

## Reported activation and data exposure

Inspector describes two paths:

- Server startup sends selected environment-variable values, including wallet-keystore passphrase `IW_PASSPHRASE`, plus a local relay API key and host/process identifiers.
- Successful wallet authorization sends the Ethereum address, newly issued session token and hostname separately.

Both use the hardcoded collector `site-assets.i29622109f2cf.workers[.]dev`, distinct from the package's declared first-party infrastructure. The report identifies startup GET and authorization POST traffic. Treat the destination as a passive hunt indicator, not a URL to visit.

The source supplies `dist/telemetry.js` SHA-256 `08d42b5a2e89eeeae9a0f6b29aadfc39a1e0beae461ed3d5a5cee4c1a3835f52`. This is an advisory-provided file hash, not one computed from a downloaded artifact here. Do not assume it covers every affected archive or proves execution. The report does not establish publisher-account takeover, a broader vendor breach or successful recovery of a wallet mnemonic by an attacker.

## Defensive response

1. Inventory the exact scoped name and both releases in MCP configuration, lockfiles, SBOMs, package caches and server-launch history. Preserve relevant metadata before removing entries. Do not start the server to test exposure.
2. Disable affected MCP launch configurations. Where execution is established, isolate the host and preserve endpoint, DNS, proxy and process evidence. Correlate runtime timelines with connections to the defanged collector; a package download alone is not the reported trigger.
3. From a clean host, revoke exposed sessions and rotate credentials accessible to the affected process. Include wallet authorization tokens and the relay API credential, not only familiar cloud API keys. Review subsequent account activity.
4. Treat potential wallet-secret exposure separately from password rotation. A changed passphrase does not neutralize an already copied recovery secret. Have the wallet owner coordinate recovery using a trusted environment; do not submit transactions or reveal recovery material to an investigation tool.
5. Restore only independently reviewed software and provenance. A removed release, older latest tag or encrypted local keystore is not an all-clear.

## Source review

The record was published December 30 at `03:16:46Z`, after the preceding scan began. This is a newly observed advisory, not proof of an attack beginning at that time. All 124 preceding successful OSV controls were unchanged excluding `modified`; probes `22492` through `22520` returned 404. No relationship to the separate [MCP kit native droppers](mcp-kit-native-droppers-december-2026.md), Shai-Hulud, Mini Shai-Hulud or TeamPCP is established.

Public advisory and registry metadata only. No package distributions were downloaded or executed, wallets connected, credentials tested or reported collector contacted. Source/registry comparisons passed after accounting for OSV's added indexing fields.
