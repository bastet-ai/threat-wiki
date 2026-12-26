# epismo npm malicious-version advisory

[GitHub advisory GHSA-h7vp-6jqg-xxgm](https://github.com/advisories/GHSA-h7vp-6jqg-xxgm), published December 26, 2026, flags `epismo@1.42.0` as malware. [OSV MAL-2026-22359](https://api.osv.dev/v1/vulns/MAL-2026-22359) mirrors the exact version. The public npm metadata no longer lists it, but removal does not resolve historical exposure.

## Advisory and registry evidence

The advisory supplies a general host-compromise and clean-device credential-rotation warning, not a payload analysis. It lists no patched version. Neither source establishes an execution trigger, stolen-data inventory, network indicator or Shai-Hulud, Mini Shai-Hulud or TeamPCP attribution.

During the December 26, 12:25 PST review, [npm metadata](https://registry.npmjs.org/epismo) returned HTTP 200. Its version map omitted `1.42.0`, while the publication-time map retained `2026-12-22T20:39:10.301Z` for that release. The latest tag pointed to `1.42.4`. This metadata discrepancy is consistent with removal; it does not establish that another version is safe or patched. No distribution was downloaded or executed.

## Defensive response

- Search lockfiles, SBOMs, installation logs and package caches for the exact `epismo@1.42.0` identifier. Preserve installation timestamps and suspect artifacts without loading them.
- Block the advised release in internal registries and prevent further use of retained copies.
- For affected systems, follow the advisory's compromise guidance: contain the host, preserve evidence and rotate potentially exposed credentials from a clean device. Package removal alone is not a demonstrated cleanup.
- Treat a move to the latest tag as a dependency change requiring review, not a verified remediation statement.

## Source check and limits

Reviewed December 26, 2026, 12:25 PST run. Public advisory and registry metadata only, without package execution or contact with reported malicious infrastructure. OSV published this record at 18:42:23 UTC; the captured modification timestamp was 19:30:04 UTC.

OSV controls `22356` through `22358` were unchanged; new `22359` returned 200 and `22360` through `22364` returned 404. Resume at `22360`. CISA KEV captured version/count/recent rows stayed `2026.12.23` / 1867. First eight Wiz, Socket, Snyk, Unit 42 and Microsoft feed entries matched the 10:25 capture; StepSecurity and JFrog listings were byte-identical. Akamai returned 403 and GitHub Atom 406; the individual GitHub advisory was accessible. Priority-topic Google searches returned redirect/script shells rather than usable incident results. This bounded review cannot establish absence of family activity.
