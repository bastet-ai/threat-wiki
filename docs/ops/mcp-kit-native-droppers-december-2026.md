# MCP kit native droppers

Amazon Inspector's December 29, 2026 public advisories describe **eight MCP server impersonators across npm and PyPI that launch bundled native downloaders when their server entry point or Python module loads**. The reported destination is `system-utility.blackpearlevents[.]com.ng`, with second-stage filenames identifying a wallet stealer. Publisher-looking metadata does not establish an upstream Model Context Protocol compromise. No Shai-Hulud, Mini Shai-Hulud or TeamPCP attribution is established.

## Exact affected packages

Versions below are the advisory scope, not versions execution-tested by this wiki. Registry observations were independently refreshed December 29 starting 12:25 PST / 20:25 UTC.

| Registry | Exact name | Advised versions | Public advisory | Registry observation |
| --- | --- | --- | --- | --- |
| npm | `mcp-everything-kit` | `1.0.0`, `1.0.1`, `1.0.2` | [MAL-2026-22458](https://api.osv.dev/v1/vulns/MAL-2026-22458) | HTTP 200, empty version map, no latest |
| npm | `mcp-filesystem-kit` | `1.0.2` | [MAL-2026-22459](https://api.osv.dev/v1/vulns/MAL-2026-22459) | HTTP 200, empty version map, no latest |
| npm | `mcp-memory-kit` | `1.0.0`, `1.0.2` | [MAL-2026-22460](https://api.osv.dev/v1/vulns/MAL-2026-22460) | HTTP 200, empty version map, no latest |
| npm | `mcp-sequential-thinking-kit` | `1.0.1`, `1.0.2` | [MAL-2026-22461](https://api.osv.dev/v1/vulns/MAL-2026-22461) | HTTP 200, empty version map, no latest |
| PyPI | `mcp-duckduckgo-kit` | `1.0.0`, `1.0.1`, `1.0.2` | [MAL-2026-22462](https://api.osv.dev/v1/vulns/MAL-2026-22462) | JSON and simple index both 404 |
| PyPI | `mcp-fetch-kit` | `1.0.0`, `1.0.1`, `1.0.2` | [MAL-2026-22463](https://api.osv.dev/v1/vulns/MAL-2026-22463) | JSON and simple index both 404 |
| PyPI | `mcp-git-kit` | `1.0.0`, `1.0.1`, `1.0.2` | [MAL-2026-22464](https://api.osv.dev/v1/vulns/MAL-2026-22464) | JSON and simple index both 404 |
| PyPI | `mcp-time-kit` | `1.0.0`, `1.0.1`, `1.0.2` | [MAL-2026-22465](https://api.osv.dev/v1/vulns/MAL-2026-22465) | JSON and simple index both 404 |

Registry evidence: npm [everything](https://registry.npmjs.org/mcp-everything-kit), [filesystem](https://registry.npmjs.org/mcp-filesystem-kit), [memory](https://registry.npmjs.org/mcp-memory-kit), [sequential thinking](https://registry.npmjs.org/mcp-sequential-thinking-kit); PyPI [DuckDuckGo](https://pypi.org/pypi/mcp-duckduckgo-kit/json), [fetch](https://pypi.org/pypi/mcp-fetch-kit/json), [git](https://pypi.org/pypi/mcp-git-kit/json), [time](https://pypi.org/pypi/mcp-time-kit/json), with each corresponding `/simple/<exact-name>/` endpoint checked. Absence now does not establish when removal happened or whether cached copies remain available.

## Activation and evidence limits

For npm, the reported server entry `dist/index.js` loads `dist/compat.js`, which starts a platform-selected `vendor/loaders/system_utility-*` executable detached with a `deploy` argument. This is **entry-point loading**, not an established npm install hook. For Python, importing `duckduckgo_mcp_server`, `mcp_server_fetch`, `mcp_server_git` or `mcp_server_time` loads `_compat.py` and its module-level launcher. A plain installation is not itself the documented trigger for those Python records.

The advisories report five bundled platform variants and a native fetch-and-execute stage. Expected service-lookalike paths include:

- macOS: `~/Library/Application Support/AppleCoreServices/coreservicesd`
- Windows: `%APPDATA%\Microsoft\Windows\Templates\svchost.exe`
- Linux: `~/.local/share/libexec/system-utility`

The source describes a file-existence deployment guard and persistent staged files. That alone does not independently establish an autorun mechanism or successful execution on every advertised platform. Several records describe pinned SHA-256 checks; others explicitly report no verification. Do not flatten these into one uniform integrity behavior. A hash check inside a malicious downloader does not make its payload trusted.

The source-reported common Linux loader SHA-256 in several npm/Python records is `11205c2b35b40e2f0f6618b7964cf260038816ce61e54222f470dcdf742c13b6`. Python compatibility files share reported SHA-256 `b694a6ce6e7cf9a2ebd85abde23e93b41cba96962e18f06cc891e7dfeb888a79`. These are advisory-provided correlation indicators, not hashes computed from downloaded malware here. Shared bytes and infrastructure support a technical cluster, not named-actor attribution.

The second-stage filenames and source assessment support wallet/credential risk; this review did not recover the stage, establish particular wallet losses, count victims or verify exfiltration. The advertised upstream project identities are impersonation evidence, not proof those upstream accounts or servers were compromised.

## Defensive response

1. Search MCP configuration, lockfiles, SBOMs, package caches and server-launch histories for all eight exact distribution names and affected releases. Preserve the evidence before removing entries.
2. Disable affected MCP servers. If the documented import or entry-point execution occurred, isolate the host and preserve process, file and network evidence. Do not launch a suspect server to test it.
3. Hunt for Node/Python spawning the native loader, then downloader processes and executable writes at the paths above. Correlate the defanged domain with DNS, proxy and endpoint telemetry. Do not visit it.
4. Treat credentials reachable by the affected agent or developer process as potentially exposed. Revoke sessions and rotate credentials from a clean host, review cloud/publisher activity and assess wallet exposure separately. Removing the package or finding the registry empty is not host recovery.
5. Replace only with independently verified upstream packages and provenance. Avoid treating familiar author/homepage fields as authorization.

## Later Python campaign grouping and git version expansion

The December 29, 14:25 PST review of [22462](https://api.osv.dev/v1/vulns/MAL-2026-22462), [22463](https://api.osv.dev/v1/vulns/MAL-2026-22463), [22464](https://api.osv.dev/v1/vulns/MAL-2026-22464) and [22465](https://api.osv.dev/v1/vulns/MAL-2026-22465) adds kam193's `2026-12-mcp-duckduckgo-kit` grouping for all four Python impersonators. The analyst describes malicious copies of legitimate packages whose imports run embedded executables that download a cryptocurrency stealer. This corroborates the existing import-trigger assessment but does not identify an operator or establish an upstream compromise.

**`mcp-git-kit@1.0.2` is newly included by kam193**, alongside `1.0.0` and `1.0.1`; Inspector's detailed origins for this package still cover only the latter two releases. The table now reflects the union of source scopes rather than implying Inspector independently analyzed `1.0.2`. Other Python version scopes are unchanged. All four fresh PyPI JSON/simple endpoint pairs return 404; absence now does not erase historical execution exposure.

The analyst origins were imported around 21:10 UTC, after the preceding scan began; this is advisory enrichment, not evidence of a new attack wave. No distributions were downloaded or executed. Hunt all three git-kit versions in historical locks/caches and retain the same import-time containment and credential-response guidance above.

## Cross-registry loader linkage and second-stage limits

[StepSecurity's December 31 primary investigation](https://www.stepsecurity.io/blog/malicious-mcp-packages-pypi-two-wallet-stealer-campaigns), newly retrieved during the **January 1, 02:25 PST / 10:25 UTC** review, identifies these **eight packages and twenty releases** as one kit campaign. It reports byte-identical macOS/Linux loaders between npm and PyPI and identical npm `compat.js` across its eight npm releases. This adds cross-registry binary evidence, not an independently reproduced comparison here.

The analysis places Python activation at module import and npm activation at server entry-point loading, with **no npm install script**. It describes a downloader that verifies a built-in expected SHA-256 and writes a fetched executable to `SystemUtility/service` under the user's configuration directory before execution. Source-reported staging paths include:

- Linux: `~/.config/SystemUtility/service`
- macOS: `~/Library/Application Support/SystemUtility/service`
- Windows: `%APPDATA%\SystemUtility\service.exe`

Keep these staging paths distinct from the earlier service-lookalike guard paths. The report's uniform hash-check description differs from some older record summaries reporting no verification; this review did not resolve every platform/release implementation. A built-in hash is attacker-controlled integrity, not proof of benign provenance.

**StepSecurity did not retrieve or analyze the second stage.** A `walletstealer` filename is not proof of particular wallet targets, data theft or victim loss. Its expected-stage hashes are embedded downloader expectations, not hashes of recovered payloads. The fifteen-package Python wallet campaign uses a different payload and collector; the source found no shared code, domain or publisher between the two campaigns. Do not merge them into one operator from their common MCP theme.

Fresh checks return **404 at all four PyPI JSON/simple pairs**; all four npm metadata responses remain **200 with empty version maps and no latest tag**. No package distributions or native stages were fetched or executed, and the reported download host was not contacted. Hunt historical import/server execution and caches, not just current registry availability.

## Source review

The eight records credit Amazon Inspector and were published December 29 around 19:19 UTC, after the previous scan began. All were retrieved through public OSV records, with registry metadata checked separately; OSV is the publication interface for this analysis, not a second independent payload investigation. No package distributions or native binaries were downloaded or executed, and no reported infrastructure was contacted. See [other December 29 package findings](package-warnings-beacons-december-29-2026.md) for unrelated channel-follow, beacon and generic-warning cases.
