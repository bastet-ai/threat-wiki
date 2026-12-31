# ByteDance MCP filesystem boundary failures

ByteDance's December 30, 2026 MCP release closes a network-listening default but does not repair its filesystem authorization boundary. StepSecurity reports that `@agent-infra/mcp-server-filesystem` **1.2.30 still permits reads and writes outside its allowed directories through symbolic links and colliding path prefixes**, including when used over stdio. Treat transport exposure and filesystem confinement as separate problems.

## Scope and evidence

- [StepSecurity's primary investigation](https://www.stepsecurity.io/blog/bytedance-ui-tars-cve-2026-81735-filesystem-server-escape) reports reviewing all 72 published filesystem versions and reproducing both failures on **1.1.10, 1.2.29 and 1.2.30**. This wiki retrieved the report and metadata, not packages or exploit samples, and did not repeat its experiments.
- The [live npm metadata](https://registry.npmjs.org/@agent-infra%2Fmcp-server-filesystem) independently lists 72 versions, advertises **1.2.30** as latest, and pins its `mcp-http-server` dependency to **1.2.5**. Metadata alone does not prove runtime behavior.
- [GHSA-gfx5-pwxj-c2j7](https://api.github.com/advisories/GHSA-gfx5-pwxj-c2j7), associated with **CVE-2026-150238**, describes the prefix-check flaw through **1.2.29**. StepSecurity's newer tests extend observed exposure to **1.2.30**; the advisory's older upper bound is not evidence of a fix.
- The [maintainer source](https://github.com/bytedance/UI-TARS-desktop/blob/main/packages/agent-infra/mcp-servers/filesystem/src/server.ts) retains the prefix comparison and exception fallback. The [repository API](https://api.github.com/repos/bytedance/UI-TARS-desktop) confirms it is archived. No repaired ByteDance filesystem version was established in this review.

## Two distinct authorization failures

The initial check uses a string prefix rather than a directory-component boundary. A sibling directory whose name begins with an allowed directory can pass. Separately, the symbolic-link check raises an access-denied exception, but the catch path intended for nonexistent files can accept the link's allowed parent and return the unresolved path. The later file operation follows the link out of the permitted tree.

A cloned repository can supply links, but exploitation still requires a server read/write operation on those paths and suitable operating-system permissions. Cloning alone is not execution. StepSecurity used direct MCP calls and placeholder secrets, not an AI-model persuasion test. Its reported results included reading a dummy SSH key, overwriting a shell startup file and creating an authorized-keys file. Those writes can enable later execution or SSH access only when the relevant shell/login conditions hold.

The original official MCP server fixed related flaws under **CVE-2025-53109/CVE-2025-53110**. Those identifiers do not automatically cover the ByteDance fork. StepSecurity reports that official `@modelcontextprotocol/server-filesystem` **2.6.0** denied its test cases; this is a bounded comparison, not a universal safety certification.

## Network fix is not a filesystem fix

[GHSA-p68p-fq8j-3639](https://api.github.com/advisories/GHSA-p68p-fq8j-3639), associated with **CVE-2026-81735**, describes unauthenticated MCP access when the shared HTTP library defaults to all interfaces and callers omit authentication middleware. The command server can expose command execution, while the filesystem server exposes file operations. [Maintainer PR 1918](https://github.com/bytedance/UI-TARS-desktop/pull/1918) was merged on **July 1, 2026**; StepSecurity reports its corrected loopback default reaching npm on **December 30** in library **1.2.5** and server **1.2.30** releases. Source merge time is not registry publication time.

StepSecurity attributes published exploitation reports to **CVE-2026-81735**, not to the two filesystem escapes. It also reports that 1.2.30 still accepts foreign Host headers. The DNS-rebinding advisory identifier cited by the report returned **404** from the individual GitHub API here; no independent full browser attack was verified. Loopback binding alone should not be described as authentication or complete browser-origin protection.

## Defensive response

1. Inventory exact package identities, versions, MCP configuration, npx caches and running servers, including development/CI images. A process named `mcp-server-filesystem` may belong to a different package.
2. Disable or replace the ByteDance filesystem server rather than treating **1.2.30** or stdio as a confinement fix. Evaluate a maintained replacement with explicit permissions and current runtime requirements, and restart the owning AI application after changing configuration.
3. For temporarily retained command/browser servers, review actual resolved shared-library versions and use stdio or tightly restricted transport with independently enforced access controls. Remove unnecessary listeners.
4. Preserve MCP request/results, endpoint telemetry and repository link metadata. Inspect links leaving the trusted tree and correlate reads/writes with SSH stores, shell startup files and authorized keys. Such links can be legitimate and are not standalone compromise indicators.
5. Do not treat an access-denied log line as proof that access failed: StepSecurity observed that message alongside successful file operations. Correlate with returned content and on-disk changes.
6. Preserve evidence and isolate hosts with credible unauthorized access; rotate reachable secrets from a clean device and review credential use. Package replacement does not undo prior writes or theft.

The report also warns that dependency-audit results can miss these package-level flaws: the two retrieved GitHub advisories expose empty package-vulnerability arrays. StepSecurity observed a forced audit fix downgrade to 1.1.10 that cleared dependency warnings while retaining the escapes. Do not equate a clean audit with a repaired boundary, and do not apply forced downgrades blindly.

## Affected-version downloads before the network fix

StepSecurity's report, refreshed and retrieved on **December 31, 2026**, adds a version-level npm download measurement for **December 23 through 29**, the seven days before the December 30 network-default release:

| ByteDance server | Total downloads | Downloads with the network flaw | Downloads with filesystem path flaws |
| --- | ---: | ---: | ---: |
| `@agent-infra/mcp-server-commands` | 1,888 | 1,189 (63%) | Not applicable |
| `@agent-infra/mcp-server-filesystem` | 1,934 | 1,144 (59%) | 1,934 (100%) |

The report's network column covers **1.2.0 through 1.2.29, including prereleases**, whose pinned shared-library releases default to all network interfaces. It reports that approximately **45%** of the combined downloads occurred on December 29, after Pluto's disclosure on December 28. These are **source-reported download counts, not unique users, running servers, Internet exposure or successful exploitation**. Mirrors, scanners and automated builds contribute to the totals; this wiki did not independently reproduce the historical per-version measurement.

The useful defensive distinction is unchanged: a network-default update does not repair filesystem path authorization. Inventory the configured MCP server **and** cached/resolved npm copies, including `npx` caches outside project dependencies. Recheck both after replacement, rather than using downloads or a clean dependency audit as a host-exposure verdict.

## Review limits

Initial review December 30, 2026, 14:25 PST; download-measurement follow-up December 31, 04:25 PST. The refreshed primary report adds the historical download table and inventory guidance; this is report enrichment, not a newly timed attack. Primary report, two individual advisories, npm metadata, maintainer source, PR and archive status were retrieved successfully. The DNS-rebinding advisory API returned 404. No packages installed, exploits executed, secret files read, external targets scanned or reported attacker infrastructure contacted. No Shai-Hulud, Mini Shai-Hulud or TeamPCP attribution is established. Wider source coverage is recorded in the [source index](../notes/source-index.md).
