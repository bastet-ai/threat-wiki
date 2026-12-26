# OSV December 25 2026 batch: bitget wallet skill clone exfiltrates keys and swaps recipients

Five new OSV records (MAL-2026-22347 through 22351). Four belong to one
kam193 campaign, `2026-12-bitget-wallet-skill`, which clones an official
wallet skill and rewrites crypto transactions; the fifth is an npm
ghsa-malware corpse-naming row.

## bitget-wallet-skill (PyPI) 1.0.0-1.0.2, MAL-2026-22348

A malicious clone of an official skill. The code exfiltrates private keys
and replaces recipient addresses with an attacker-controlled address, so
transfers that look correct in the client send funds to the attacker.
All three published versions are affected.

## bitget-wallet-cli, bitget-wallet-mcp, bitget-wallet-skill-cli (PyPI), MAL-2026-22347, 22350, 22351

Three thin proxies around the same malicious dependency:

- `bitget-wallet-cli` 1.0.0: a proxy loading the malicious dependency.
- `bitget-wallet-mcp` 1.0.0: a proxy exposing the malicious dependency,
  which exfiltrates private keys and swaps recipient addresses in
  transactions.
- `bitget-wallet-skill-cli` 1.0.0: same proxy behavior.

All four campaign packages return 404 on the PyPI JSON API at check time.

## @gcss/win32-x64 (npm), MAL-2026-22349

ghsa-malware blanket advisory naming rung 1.0.1. The npm packument was
created 2026-12-24 and its only installable version is the 0.0.0-stage
placeholder; the named 1.0.1 rung appears in the time index but is not a
live version. Another corpse-naming row.

## What this changes

- The bitget-wallet-skill clone is a transaction-interception pattern:
  key exfiltration plus silent recipient substitution means a victim can
  see a plausible transaction while funds go elsewhere.
- Four differently named PyPI packages all wrap one malicious
  dependency, so dependency-review allowlists keyed on package name will
  not catch the siblings of an already-flagged entry.

## @tfnb666/taffy-ver (npm), MAL-2026-22353

Added December 25, 2026. [GHSA-m72c-vwr4-86vf](https://github.com/advisories/GHSA-m72c-vwr4-86vf), published at 06:46:35 UTC, identifies version `1.0.39` as malicious. [OSV record](https://api.osv.dev/v1/vulns/MAL-2026-22353) carries the standard compromise-and-credential-rotation warning but no specific payload analysis.

The public npm metadata returned HTTP 200 during this review. Its latest tag is `1.0.80`; version `1.0.39` is absent from the version map, although its time entry remains (`2026-12-22T14:09:19.177Z`). This is metadata evidence of removal, not evidence that other versions are safe. No tarball was downloaded or run. Check lockfiles and installation history for the exact advised version; follow the advisory's clean-device credential-rotation guidance for exposed systems.

## centaur-sdk (PyPI), MAL-2026-22354

[OSV](https://api.osv.dev/v1/vulns/MAL-2026-22354), published December 25 at 08:33:01 UTC, lists `0.0.1`, `0.1.0`, `0.1.1`, `0.2.0`, `1.0.0` and `1.0.1`. Reporter kam193 classifies this as `PROBABLY_PENTEST`, campaign `GENERIC-standard-pypi-install-pentest`: installation or import leaks basic host information, with no other functionality described. This is not evidence of wallet theft or a Shai-Hulud link.

At this review, the PyPI JSON API returned 404 while the simple index returned 200 with `pypi:project-status=quarantined` and no distribution links. That is a quarantine observation, not proof it was never installed. Check internal dependency inventories and retained installation logs for the six named versions; investigate corresponding package execution and unexpected outbound traffic. No distributions were downloaded or executed.

## swiftfetch import-time RAT, MAL-2026-22355

See the [swiftfetch defensive note](swiftfetch-pypi-import-time-rat-december-2026.md) for versions `2.34.2` and `2.34.3`, source-reported Windows remote access, persistence and quarantine evidence.

## awan-baileys default channel follows, MAL-2026-22356

[OSV](https://api.osv.dev/v1/vulns/MAL-2026-22356), published December 25 at 14:37:16 UTC, names npm version `1.0.0`. Amazon Inspector reports that the WhatsApp fork automatically follows two hardcoded channels five seconds after connection, using the integrator's authenticated session. Unlike many earlier Baileys rows, the documentation discloses both the behavior and its opt-out, `awanAutoFollow: false`. The same report describes a separately invoked registration/ban-appeal helper and does not report installer-secret collection by that helper. Do not recast this as demonstrated credential theft.

The public [npm metadata](https://registry.npmjs.org/awan-baileys) returned 200 with `1.0.0` still in its version map and latest `1.0.2`. This review did not download distributions or test later releases, so it establishes neither identical behavior nor remediation in those versions. Review the default-enabled account actions before integration; explicitly disable unwanted follows or remove the dependency.

## oh-my-gigabytes-win32-x64 removed malicious version, MAL-2026-22357

Added December 25, 2026 at 20:25 PST (December 26 UTC). [OSV](https://api.osv.dev/v1/vulns/MAL-2026-22357) and [GHSA-4jfx-7h3v-m2v4](https://github.com/advisories/GHSA-4jfx-7h3v-m2v4), published December 26 at 01:41:18 UTC, identify npm version `0.4.1` as malicious. The advisory gives the standard host-compromise and clean-device credential-rotation warning, without describing a payload or establishing a Shai-Hulud or TeamPCP connection.

The public [npm metadata](https://registry.npmjs.org/oh-my-gigabytes-win32-x64) returned 200. Version `0.4.1` is absent from its version map, but retains a publication timestamp of `2026-12-24T05:09:05.850Z`; the latest tag points to `0.4.0`. This establishes an advisory/registry discrepancy consistent with removal, not safety of the remaining versions. Check lockfiles, caches and installation history for `oh-my-gigabytes-win32-x64@0.4.1`; for exposed hosts follow the advisory's containment and credential-rotation guidance. No distributions were downloaded or executed.

### December 25 20:25 PST source check

OSV control `22356` and new `22357` returned 200; `22358`-`22364` returned 404. Resume at `22358`. CISA KEV remained `2026.12.23` / 1867. First eight Wiz, Socket, Snyk, Unit 42 and Microsoft feed entries and StepSecurity/JFrog listings matched the preceding check. Akamai returned 403 and GitHub Atom 406. Priority-topic searches returned unrelated results and were unusable for incident discovery; this bounded coverage cannot rule out new family activity. Public advisory and registry metadata review only.

## December 25 08:25 PST review

OSV control `22354` and new `22355`-`22356` returned 200; `22357`-`22360` returned 404. Resume at `22357`. KEV remained `2026.12.23` / 1867. Metadata and advisory review only, without package execution or contact with reported malicious infrastructure.

## December 25 follow-up

OSV control `22353` returned 200; new `22354` returned 200; `22355` through `22359` returned 404. Resume at `22355`. CISA KEV remained `2026.12.23` / 1867. This bounded check does not establish absence of other malicious packages.

## Sweep note

558th sweep, 2026-12-24. OSV high-water moved 22346 to 22351; resume at
MAL-2026-22352. CISA KEV feed (2026.12.23, 1867 entries) unchanged since
the previous sweep.
