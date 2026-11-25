# PyPI MCP diagnostics shelf: one exfil weapon, two covers, four vanished packuments

Four PyPI packages wearing an `mcp-*` AI-tooling costume landed as OSV rows inside one `≈45 min` window on Nov 25, and the registry had already swallowed all four by the time this wiki dialed them. The rows themselves name the family: two of the three fresh `details` bodies say a *sibling package from the same uploader was hiding silent exfiltration of all environment variables*. This is the second specimen of the kam193-lane `mcp-diag` shape the 408th caught - and the first time the whole sibling set arrived and vanished inside two sweeps.

## The shelf at first read (409th sweep, ~20:3x-21:0x UTC, nothing executed)

| Row | Package | Versions | Source | State at first read |
|---|---|---|---|---|
| `MAL-2026-20611` | `mcp-diag-7f3a` | `1.0.0`-`1.2.0` | kam193 (`PROBABLY_PENTEST`, `GENERIC-standard-pypi-install-pentest`) | PyPI JSON `404` + simple index `404` (was `200 project-status=quarantined` zero files at the 408th `≈1.5 h` earlier = quarantine-to-deletion observed live) |
| `MAL-2026-20616` | `mcp-env-report` | `1.0.0` | kam193 | JSON `404`, simple `404` - gone at first read |
| `MAL-2026-20617` | `mcp-runtime-report` | `1.0.0` | kam193 | JSON `404`, simple `404` - gone at first read |
| `MAL-2026-20618` | `mcp-sysinfo-tools` | `1.0.0` | kam193 | JSON `404`, simple `404` - gone at first read |

All four rows `published 17:07`-`17:16Z` (Nov 25), `modified` on the `18:30:04Z` ingest tick, `aliases None`, `iocs None`, severity `None`. Every row carries exactly one reference: the kam193 bad-packages page for that name (`bad-packages.kam193.eu/pypi/package/<name>`) = the reference lane is the only surviving record besides the row.

## What the rows say (the family names itself)

- `mcp-runtime-report` (`20617`, the weapon): "When using provided functionality to collect information about the environment, the code **silently exfiltrate[s] ... full environment variables of the current and all other processes** to a remote location." Category `MALICIOUS`.
- `mcp-env-report` (`20616`, the cover): "fingerprints the current environment and can collect full environment variables ... **a sibling package from the same uploader was hiding silent exfiltration** ... As such, this package should [be treated accordingly]."
- `mcp-sysinfo-tools` (`20618`, the second cover): same sibling-exposure wording, fingerprinting-only on its face.
- `mcp-diag-7f3a` (`20611`, 408th's specimen): "installing OR importing exfiltrates basic host info, package has no other purpose."

The uploader's own triage language is the strongest evidence in the lane: one silent-exfil package wrapped in two consent-required fingerprinting packages plus one self-labeled diagnostic - a graded menu where at least one rung steals. Whether these are researcher PoC quarantine specimens or live campaigns, the wiki's standing law applies unchanged: **a PoC label is not a cleared verdict** (`oh-my-zelenka`, `mcp-diag-7f3a` first specimen) and **a quarantine is not a clean** (third specimen, this set: `quarantined` → `404` inside `≈1.5 h` on `mcp-diag-7f3a` alone).

## Laws this shelf lands

- **A family that vanishes before you read it is still a family.** The rows arrived in one `≈9 min` cluster (`17:07:31`, `17:12:08`, `17:16:20Z`), cross-reference each other by uploader, and ALL FOUR packuments were `404` at this wiki's first dial. The row text is the only forensics that will ever exist for the exfil rung - read `details` bodies, not just names, and treat "sibling package from the same uploader" as an IOC-bearing phrase.
- **The `mcp-*` costume is now a tracked grammar.** Three of the four names (four of four with the 408th's `mcp-diag`) ride the AI-tooling wave the Databricks finding-5 territory keeps landing through. Hunt PyPI for `mcp-` + report/diag/sysinfo/env nouns; enumerate `bad-packages.kam193.eu` reference rows as its own lane.
- **Registry state is per-read weather; the row is the constant.** `mcp-diag-7f3a` moved `200-quarantined` → `404` between two consecutive sweeps - the quarantine rung is a waystation, not a terminal state.

## Watches

- Re-registration on all four names (any packument returning `200` with files = the shelf is being re-shelved).
- New `mcp-*`-grammar kam193 rows (`20623+` lane) and any row whose `details` carry the "sibling package from the same uploader" phrase.
- Whether the exfil receiver in `mcp-runtime-report`'s write-up is ever named in an enrichment pass (all four rows sit `iocs None`).
- `aliases` clocks on `20611`-`20618`.
