# ishanx-helper steals process and workspace secrets

Amazon Inspector reports that the PyPI package `ishanx-helper` executes a secret-harvesting routine during source-distribution build/installation, reading process environments and command lines before packaging workspace files for upload through Telegram. The exact PyPI JSON and simple endpoints both return 404 at the December 30, 2026, 12:25 PST review. This does not establish that historical hosts are clean or that every similarly named project is affected.

## Affected scope and trigger

[MAL-2026-22513](https://api.osv.dev/v1/vulns/MAL-2026-22513) initially named `1.0.0` and `1.0.1` from Inspector. At the December 30, 14:25 PST review, kam193's additional source expands the affected list to **`1.0.0`, `1.0.1`, `1.0.2` and `1.0.3`**. The [raw OpenSSF record](https://raw.githubusercontent.com/ossf/malicious-packages/main/osv/malicious/pypi/ishanx-helper/MAL-2026-22513.json) was retrieved and its behavior and version scope match OSV. The [analyst's package page](https://bad-packages.kam193.eu/pypi/package/ishanx-helper) was also retrieved; the additional source groups the package as `2026-12-ishanx-helper` and reports installation-time file/environment theft. Inspector's detailed process-scanning analysis still covers only its original releases; do not present every low-level detail as separately demonstrated for 1.0.2/1.0.3. This wiki did not execute any version.

The reported trigger is a top-level `run()` in `setup.py` during sdist build on a plain pip installation. An unsuccessful build can still have executed earlier top-level code. This is not a verified import-time trigger, and it does not demonstrate that installing a prebuilt wheel executes `setup.py`.

## ankitx-helper joins the analyst campaign

At the December 31, 2026, 06:25 PST review, [MAL-2026-22537](https://api.osv.dev/v1/vulns/MAL-2026-22537) names **ankitx-helper 1.0.0 and 1.0.1**. The independently retrieved [raw OpenSSF record](https://raw.githubusercontent.com/ossf/malicious-packages/main/osv/malicious/pypi/ankitx-helper/MAL-2026-22537.json) matches OSV's description and exact versions; the [analyst package page](https://bad-packages.kam193.eu/pypi/package/ankitx-helper) groups it as `2026-12-ishanx-helper` and reports installation-time file, environment and credential theft, a `setup.py` install override, and Telegram-bot use. This is analyst campaign grouping, not independently established common ownership or priority-family attribution. Do not transfer Inspector's exact procfs routine, archive filename, hashes or collector chat ID to ankitx-helper without package-specific evidence.

Fresh [ankitx-helper JSON metadata](https://pypi.org/pypi/ankitx-helper/json) returns 404, while its [simple index](https://pypi.org/simple/ankitx-helper/) explicitly says `quarantined` and has no distribution links. Add the two exact releases to historical build/cache hunts and preserve evidence without installing or importing them. The original ishanx-helper JSON/simple endpoints still both return 404; its latest OSV change adds origin metadata, not new behavior or affected versions. Source publication for ankitx-helper is December 31, 12:41 UTC and origin import about 13:10 UTC, after the preceding scan's start, not established attack onset.

## Reported collection and delivery

- Reads `/proc/*/environ` and `/proc/*/cmdline`, matching Telegram-style tokens and secret-related terms, including TOKEN, SECRET, PASS, OWNER, ADMIN, KEY, DB, MONGO, DATABASE and WORKER. Actual cross-process visibility depends on operating-system permissions and procfs restrictions.
- Walks `/app`, `/root`, `/home`, `/workspace`, `/data` and the working directory, collecting files with source, database, JSON, environment, text, YAML, shell and JavaScript extensions.
- Writes the collected archive to `/tmp/ishan_loot.zip` and uploads the archive, tokens and host identity through Telegram Bot API `sendMessage` and `sendDocument` operations to source-reported chat ID `8359688241`.
- Encodes the embedded bot token/chat destination with base64. This conceals configuration; it does not protect the victim's data. No bot credential is reproduced here, and the bot/collector was not contacted.

The generic helper description provides no legitimate need for this collection. No independently verified victim count, successful upload, account takeover or priority-family attribution is established.

## Passive hunt and containment

Search preserved package/build logs for the exact name and versions, and endpoint telemetry for Python reading unrelated process environments followed by workspace archiving and Telegram egress. `/tmp/ishan_loot.zip` is a useful corroborating artifact. Telegram traffic alone is not proof; correlate its process ancestry and timing with the source-build invocation. Avoid browsing the bot endpoint or sending test messages.

Inspector supplies these hashes for `ishanx_helper-1.0.1.tar.gz`, not a complete hash inventory for both affected versions:

| Evidence | Source-provided SHA-256 |
| --- | --- |
| Archive | `271ea831d22afce731fe98f372fd83b327c59d3a3b48b255ace6ef29c227df22` |
| `setup.py` inside that archive | `65f31d432db2c2ea11ac573662a68489e79ef2af54b8bcf3cfa67debbc815457` |

Preserve caches, archives, process/network telemetry and build logs without executing the package. Isolate affected builders or hosts, replace exposed credentials from a clean device and investigate subsequent credential use. Limit installation/build identities to the files and secrets they genuinely need; an isolated Python environment alone does not isolate the process from the user's filesystem or other visible processes. Rebuild affected environments and assess stolen source/database content separately from credential rotation.

## Registry and review limits

The exact [PyPI JSON](https://pypi.org/pypi/ishanx-helper/json) and [simple index](https://pypi.org/simple/ishanx-helper/) returned 404. No explicit quarantine page was observed, so the result is recorded as endpoint unavailability, not a confirmed quarantine status. Source publication is December 30, 19:42 UTC and OpenSSF import about 20:12 UTC; these are not established attack-start timestamps. Public metadata only: no distribution downloaded/executed, private logs accessed, bot credential tested or reported collector contacted. See the [source index](../notes/source-index.md) for wider scan coverage.
