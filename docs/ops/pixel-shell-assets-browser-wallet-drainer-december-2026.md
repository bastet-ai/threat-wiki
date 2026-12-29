# pixel-shell-assets browser wallet drainer

Amazon Inspector flags `pixel-shell-assets-c5ee22@1.0.0` as a browser-delivered wallet-drainer payload, not an install-time host implant. At the December 28 evening review, npm metadata still advertises the exact advised release as `latest`. Loading the shipped JavaScript through a website or CDN is the relevant exposure path; package installation alone is not the execution trigger described by the source.

## Advisory and registry evidence

[MAL-2026-22430](https://api.osv.dev/v1/vulns/MAL-2026-22430), attributed to Amazon Inspector record `IN-MAL-2026-026289`, names npm version `1.0.0`. It was published December 29, 2026, at 03:33:26 UTC, or December 28 at 19:33:26 PST. The [OpenSSF source record](https://github.com/ossf/malicious-packages/blob/main/osv/malicious/npm/pixel-shell-assets-c5ee22/MAL-2026-22430.json) is linked from OSV.

The [live npm metadata](https://registry.npmjs.org/pixel-shell-assets-c5ee22) returned 200 and lists `0.0.0-stage` and `1.0.0`, with `latest` set to `1.0.0`. Its retained publication time for `1.0.0` is `2026-12-28T04:46:32.454Z`. This is a current version-map observation, not a tested distribution download. The stage version was not inspected and is not a verified safe alternative.

## Browser signing is the reported risk

Inspector describes obfuscated `app.js` and `whitelist-bootstrap.js`, a wallet-connect modal injected by `styles.js`, and wallet/session configuration in `data.js`. The payload implements multiple wallet adapters and signing entry points. According to the source, signing results are routed to an embedded control plane; it assesses this structure as a wallet drainer rather than a demonstration UI kit.

The source does not expose a cleartext control-plane hostname. This review did not decode the scripts, download distributions, connect a wallet, sign a message or transaction, or contact reported infrastructure. The advisory does not establish a measured victim count, verified asset loss, publisher-account takeover, or Shai-Hulud, Mini Shai-Hulud or TeamPCP attribution. It reports no library or install-time code; do not turn this finding into an unsupported credential-theft-on-install claim.

## Defensive response

- Search lockfiles, asset inventories, deployment manifests and CDN references for the exact package and version. Review deployed JavaScript too: browser exposure can occur without npm installation on the visitor's device.
- Preserve build provenance, cached asset hashes, serving URLs and deployment timestamps before removing affected assets from websites and CDN caches. Block new incorporation of the advised release.
- If visitors loaded the assets, preserve wallet prompts, transaction identifiers and approval history. Review and revoke suspicious approvals through independently verified wallet interfaces. Disconnecting a website alone does not revoke existing approvals.
- If unauthorized transactions or approvals are found, coordinate wallet-specific containment from a clean environment. Do not assume package removal reverses on-chain actions, and do not request seed phrases or private keys for triage.

## Source review

Reviewed December 28, 2026, starting 20:25 PST / December 29, 04:25 UTC. Public OSV and npm metadata only; no payload execution. Controls `22367` through `22429` were semantically unchanged excluding modified timestamps; `22431` through `22470` returned 404, resume `22431`. Feed and follow-up coverage limitations are recorded in the source index. This is one behavior-supported advisory, not evidence of a broader attributed campaign.
