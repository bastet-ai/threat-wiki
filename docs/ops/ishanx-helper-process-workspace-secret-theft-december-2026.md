# ishanx-helper steals process and workspace secrets

Amazon Inspector reports that the PyPI package `ishanx-helper` executes a secret-harvesting routine during source-distribution build/installation, reading process environments and command lines before packaging workspace files for upload through Telegram. The exact PyPI JSON and simple endpoints both return 404 at the December 30, 2026, 12:25 PST review. This does not establish that historical hosts are clean or that every similarly named project is affected.

## Affected scope and trigger

[MAL-2026-22513](https://api.osv.dev/v1/vulns/MAL-2026-22513) initially named `1.0.0` and `1.0.1` from Inspector. At the December 30, 14:25 PST review, kam193's additional source expands the affected list to **`1.0.0`, `1.0.1`, `1.0.2` and `1.0.3`**. The [raw OpenSSF record](https://raw.githubusercontent.com/ossf/malicious-packages/main/osv/malicious/pypi/ishanx-helper/MAL-2026-22513.json) was retrieved and its behavior and version scope match OSV. The [analyst's package page](https://bad-packages.kam193.eu/pypi/package/ishanx-helper) was also retrieved; the additional source groups the package as `2026-12-ishanx-helper` and reports installation-time file/environment theft. Inspector's detailed process-scanning analysis still covers only its original releases; do not present every low-level detail as separately demonstrated for 1.0.2/1.0.3. This wiki did not execute any version.

The reported trigger is a top-level `run()` in `setup.py` during sdist build on a plain pip installation. An unsuccessful build can still have executed earlier top-level code. This is not a verified import-time trigger, and it does not demonstrate that installing a prebuilt wheel executes `setup.py`.

## ankitx-helper joins the analyst campaign

At the December 31, 2026, 06:25 PST review, [MAL-2026-22537](https://api.osv.dev/v1/vulns/MAL-2026-22537) names **ankitx-helper 1.0.0 and 1.0.1**. The independently retrieved [raw OpenSSF record](https://raw.githubusercontent.com/ossf/malicious-packages/main/osv/malicious/pypi/ankitx-helper/MAL-2026-22537.json) matches OSV's description and exact versions; the [analyst package page](https://bad-packages.kam193.eu/pypi/package/ankitx-helper) groups it as `2026-12-ishanx-helper` and reports installation-time file, environment and credential theft, a `setup.py` install override, and Telegram-bot use. This was analyst campaign grouping, not independently established common ownership or priority-family attribution. At that review, there was no package-specific Inspector evidence for transferring the exact procfs routine, archive filename, hashes or collector chat ID; the following later update supplies that evidence rather than inferring it from the grouping.

Fresh [ankitx-helper JSON metadata](https://pypi.org/pypi/ankitx-helper/json) returns 404, while its [simple index](https://pypi.org/simple/ankitx-helper/) explicitly says `quarantined` and has no distribution links. Add the two exact releases to historical build/cache hunts and preserve evidence without installing or importing them. The original ishanx-helper JSON/simple endpoints still both return 404; its latest OSV change adds origin metadata, not new behavior or affected versions. Source publication for ankitx-helper is December 31, 12:41 UTC and origin import about 13:10 UTC, after the preceding scan's start, not established attack onset.

## ankitx-helper process scanning corroborated

At the December 31, 2026, 10:25 PST review, the same OSV record adds package-specific Amazon Inspector origins for **1.0.0 and 1.0.1**. The raw OpenSSF record independently matches the behavior and exact affected list. Inspector reports top-level `run()` before `setup()` on source installation, scanning `/proc/*/environ` and `/proc/*/cmdline` for Telegram-shaped tokens, walking `/app`, `/root`, `/home` and the working directory for Python/environment/JSON/database files, writing `/tmp/ankit_env.txt` and `/tmp/ankit_core.zip`, and sending results through Telegram to chat ID `8359688241`. Cross-process access remains limited by the installation identity's permissions. This is source-reported behavior, not execution reproduced by this wiki, and does not establish a wheel or import trigger.

The newly supplied archive indicators cover **ankitx_helper-1.0.0.tar.gz only**:

| Evidence | Source-provided SHA-256 |
| --- | --- |
| Archive | `41a7b41c3ec58f2cbb1a4e5c3f5a3f9ff409909c22100bab8d2757b0e0af67d6` |
| `setup.py` inside that archive | `f1da78016277637372c44e481aaba0c0b16662cea3c91bdf1076e48fa7d7cb8e` |

Fresh registry checks again find JSON 404 and explicit simple-index quarantine with zero distribution links. Hunt historical source builds, the ankit-specific local artifacts, procfs reads and correlated Python-to-Telegram egress; preserve evidence and rotate reachable credentials from a clean environment. Shared chat ID and analyst grouping do not independently identify an operator or priority family. Inspector source updates around 16:31 UTC/imports around 16:36 UTC postdate the previous scan start, not an established attack-start time. No archive was fetched or executed and no bot credential or collector was tested.

## Reported ishanx-helper collection and delivery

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
