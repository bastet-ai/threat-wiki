# Recursive Python packages steal cloud credentials

Amazon Inspector reports that **four PyPI packages at version `99.0.0` collect the entire process environment and request Google Cloud service-account credentials during source installation and module import**. All four affected releases were advertised in the December 29, 2026, 22:25 PST review; [the December 30 follow-up finds all four quarantined](#december-30-quarantine-and-analyst-campaign-grouping). This is credential theft, not merely an anonymous dependency-confusion callback.

## Scope and registry evidence

| Package | Exact affected release | Inspector public record |
| --- | --- | --- |
| `recursive-common` | `99.0.0` | [MAL-2026-22493](https://api.osv.dev/v1/vulns/MAL-2026-22493) |
| `recursiveai` | `99.0.0` | [MAL-2026-22494](https://api.osv.dev/v1/vulns/MAL-2026-22494) |
| `recursiveai-cli` | `99.0.0` | [MAL-2026-22495](https://api.osv.dev/v1/vulns/MAL-2026-22495) |
| `tenpureto` | `99.0.0` | [MAL-2026-22496](https://api.osv.dev/v1/vulns/MAL-2026-22496) |

Independent [recursive-common](https://pypi.org/pypi/recursive-common/json), [recursiveai](https://pypi.org/pypi/recursiveai/json), [recursiveai-cli](https://pypi.org/pypi/recursiveai-cli/json) and [tenpureto](https://pypi.org/pypi/tenpureto/json) registry responses each advertise only `99.0.0`, also their reported current version. Their respective simple indexes return HTTP 200 with distribution links and no quarantine marker. This establishes metadata availability, not a successful installation or independent payload reproduction. No fixed release is identified in these sources.

## Execution and exposed data

Inspector describes `setup.py` constructing an inline collection routine through `exec()` and invoking it during an ordinary source-distribution build. Top-level package `__init__.py` invokes the same collection on import, including in production, REPL and CI contexts. Do not generalize the source-build trigger to every prebuilt-wheel installation.

The collected JSON contains hostname, working directory, uid and the full `os.environ`. The routine also queries `metadata.google.internal` for the default GCP service-account OAuth token, email and project identifier. Obtaining a usable token depends on the execution environment's metadata access and service-account configuration; the reports do not demonstrate theft from a named victim or unrestricted cloud permissions.

All four reports identify the collector `tp406312.requestcatcher[.]com`, under `/x/`. `recursiveai` and `recursiveai-cli` use package-specific setup/import path suffixes. Treat this as a passive indicator, not a destination to visit. Inspector describes `SKIP_DEPCONF` suppression, explicitly `SKIP_DEPCONF=1` for the recursive packages, not prior user consent. `recursiveai` uses a dependency-confusion-themed User-Agent, but that label and a high version number do not establish authorization or successful substitution for an internal package.

Shared collector and substantially similar collection routines justify documenting these reports together. They do not establish publisher takeover, compromise of a legitimate similarly named project, a named common operator or a Shai-Hulud/Mini Shai-Hulud/TeamPCP relationship.

## Source-provided archive hashes

These SHA-256 values come from the advisory indicators, not locally downloaded archives:

| Archive | SHA-256 |
| --- | --- |
| `recursive_common-99.0.0.tar.gz` | `ff041866883cae38d17250a0c2ea3d4d9b3d694508e1e81239e353ac15a95944` |
| `recursiveai-99.0.0.tar.gz` | `aa2e1c385f8a5da78d6e2dff00e94d14c04c3bda7d844ba221e1ef5bb5ed029a` |
| `recursiveai_cli-99.0.0.tar.gz` | `c192f37ca22fba6c852741e58102e355e79535ed2367c6520d6e4876fc850df0` |
| `tenpureto-99.0.0.tar.gz` | `409b306d6f287eea19f6a222b4bf86cae4256fc352b0af0301756ed982d1182b` |

## Defensive response

1. Inventory exact names and version in lockfiles, SBOMs, internal mirrors, caches and build histories. Preserve existing artifacts and logs without rebuilding or importing the packages. Disable affected dependency resolution and isolate runners where execution is established.
2. Correlate source builds and Python imports with passive DNS/proxy evidence for the collector and metadata-service requests. A package download alone does not prove execution; absence of retained egress logs does not prove safety.
3. From a trusted environment, rotate credentials accessible through affected process environments. Review the implicated service account's permissions and cloud audit logs for token use. Account for already-issued short-lived tokens rather than assuming a changed package or deleted service-account key revokes them.
4. Recover affected build environments from reviewed provenance. Reduce runner credentials and metadata access, restrict package-source mixing, and explicitly approve required dependencies. Do not use the suppression variable as a substitute for removing untrusted code.

## December 30 quarantine and analyst campaign grouping

The December 30, 2026, 00:25 PST / 08:25 UTC review supersedes the earlier active-registry observation: all four exact-name PyPI JSON endpoints now return 404, and all four simple indexes return 200 with explicit quarantine text and zero distribution links. No fixed release is established. Cached artifacts, private mirrors and prior build/import exposure still require investigation.

OSV now also incorporates kam193's `2026-12-tenpureto` campaign grouping and dependency-confusion assessment for all four packages, with the affected version unchanged at `99.0.0`. This supports the analyst's grouping, not proof of successful internal-package substitution or authorization. Inspector behavior and indicators remain unchanged. All four raw OpenSSF records were retrieved again and match OSV behavior text, affected versions and indicators. No distributions were downloaded or executed and no collector or metadata service was contacted.

## Source review

The four records were published December 30, 2026, between `04:55:12Z` and `04:55:39Z`, after the preceding scan started. This dates public reporting, not initial malicious publication or victim execution. Raw OpenSSF source records under `osv/malicious/pypi/<package>/MAL-2026-<id>.json` were retrieved independently and match OSV behavior, exact versions and indicators; these are two views of the same Inspector analysis, not two independent investigations.

Public advisory and registry metadata only. No distributions downloaded or executed, credentials tested, metadata tokens requested or collector contacted.
