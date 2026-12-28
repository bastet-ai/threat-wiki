# magpie-privacy-jp npm malicious-version advisory

[GitHub GHSA-gp39-w24w-j327](https://github.com/advisories/GHSA-gp39-w24w-j327) and [OSV MAL-2026-22381](https://api.osv.dev/v1/vulns/MAL-2026-22381) flag `magpie-privacy-jp@0.1.0` as malware. The advisory was published December 28, 2026 UTC, which is December 27 PST. It supplies generic host-compromise and clean-device credential-rotation guidance, not payload analysis or a verified patched version.

## Registry evidence

At the December 27, 18:25 PST scan, [public npm metadata](https://registry.npmjs.org/magpie-privacy-jp) omitted `0.1.0` from its version map but retained its publication timestamp, `2026-12-27T18:15:29.369Z`. Only `0.0.0-stage` remained, also tagged latest. This establishes a metadata discrepancy consistent with removal, not that the remaining release is safe. No package distribution was downloaded or executed.

## Defensive response and limits

- Search lockfiles, SBOMs, installation records and caches for the exact advised release. Block retained copies without loading them.
- If present, contain the host and preserve evidence; rotate potentially exposed credentials from a clean device under the advisory's guidance.
- Do not equate removal from the registry with remediation of a previously exposed host.

Neither advisory nor registry metadata establishes a payload, execution trigger, exfiltration endpoint or Shai-Hulud, Mini Shai-Hulud or TeamPCP attribution.
