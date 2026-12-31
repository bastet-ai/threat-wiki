# npm exact-version malware warnings on December 30

GitHub flags `supermap-plugin` versions `1.1.4` and `1.1.5`, and `dsh-codex-style-computer-use` version `2.2.6`, as malware. At the December 30, 2026, 16:25 PST review, npm metadata omitted all three advised releases while retaining their publication timestamps. Other releases remain advertised; neither advisory identifies a patched version. These are exact-version warnings, not all-version findings or evidence that the remaining versions are safe.

## Advisory and registry evidence

| Package | GitHub advisory and OSV record | Exact affected versions | Registry observation |
| --- | --- | --- | --- |
| `supermap-plugin` | [GHSA-6x4v-445f-mwh8](https://github.com/advisories/GHSA-6x4v-445f-mwh8), [MAL-2026-22518](https://api.osv.dev/v1/vulns/MAL-2026-22518) | `1.1.4`, `1.1.5` | [npm metadata](https://registry.npmjs.org/supermap-plugin) omits both; latest is `1.1.6`, untested here. |
| `dsh-codex-style-computer-use` | [GHSA-97h3-pwwp-vjwc](https://github.com/advisories/GHSA-97h3-pwwp-vjwc), [MAL-2026-22519](https://api.osv.dev/v1/vulns/MAL-2026-22519) | `2.2.6` | [npm metadata](https://registry.npmjs.org/dsh-codex-style-computer-use) omits it; latest is `5.0.1`, next is `3.1.3`, neither tested here. |

The individual GitHub APIs, raw OpenSSF records and OSV records agree on the exact affected sets. GitHub's first-patched-version fields are null. Both advisories contain generic host-compromise and clean-device credential-rotation guidance, without payload analysis, execution triggers, indicators or publisher-response detail.

`supermap-plugin`'s advisory was published at `2026-12-30T22:13:08Z` and updated at `22:26:42Z`. OSV retains an earlier origin naming only `1.1.5` and a later origin adding `1.1.4`. Its publication and first import precede the preceding scan start, but that capture returned 404: this is newly observed coverage, not proof of a newly timed attack. The dsh advisory was published at `22:56:26Z`, after that scan started; its warned release is older still.

npm retains these historical release times even though the releases are absent from the version maps:

- `supermap-plugin@1.1.5`: `2026-12-30T10:07:51.827Z`.
- `supermap-plugin@1.1.4`: `2026-12-30T10:19:10.453Z`. Preserve this timestamp order rather than inferring publication order from version numbers.
- `dsh-codex-style-computer-use@2.2.6`: `2026-11-08T03:36:54.690Z`.

## Defensive response

- Search historical lockfiles, SBOMs, CI installation logs, artifact inventories and caches for the exact package/version pairs. Current registry absence does not establish that earlier installations were unaffected.
- Block the advised versions in dependency policy and quarantine retained copies without executing them. Review internal mirrors and already-built artifacts separately.
- For a host that installed or ran an advised release, apply the advisory's conservative compromise guidance: contain it, preserve evidence and rotate potentially exposed credentials from a known-clean device. Package removal alone does not establish recovery.
- Select replacement dependencies through a trusted provenance and review process. A higher version number or latest tag is not a verified remediation.

## Evidence limits and review coverage

No distribution was downloaded or executed. Neither the package names nor the generic advisories establish an OpenAI/Codex or other upstream vendor compromise, a common operator, a payload, an exfiltration endpoint, or Shai-Hulud, Mini Shai-Hulud or TeamPCP attribution.

The review found 151 unique previously successful OSV records unchanged apart from `modified`; the two records above were newly observed. IDs 22520 through 22590 returned 404. StepSecurity's listing was unchanged; Wiz, Snyk and Unit 42 first-eight feed entries were unchanged. Microsoft's default-user-agent retry recovered an initial 403; its first eight complete items matched the previous successful retry after excluding generated image/lightbox IDs and a typo-only correction from “potentials threats” to “potential threats” in the newest item. Full CISA KEV was byte-identical at catalog `2026.12.30`, count 1882. JFrog rotated an older November 1 Beta9 advisory card, not a new disclosure. Open Mercato and 0chain visible text was unchanged, and the pending OpenSSF PR head was unchanged; nested base-repository metadata changed. Socket and Akamai returned 403 and GitHub's advisory Atom returned 406. Independent family search was not refreshed: URL extraction failed because its backend is search-only and tool discovery returned no search capability. This bounded coverage does not establish absence of new priority-family activity.

Raw source records: [supermap-plugin](https://raw.githubusercontent.com/ossf/malicious-packages/main/osv/malicious/npm/supermap-plugin/MAL-2026-22518.json), [dsh-codex-style-computer-use](https://raw.githubusercontent.com/ossf/malicious-packages/main/osv/malicious/npm/dsh-codex-style-computer-use/MAL-2026-22519.json).
