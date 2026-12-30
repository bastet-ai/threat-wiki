# userhunt and reelpull import-time wallet theft

**Python packages presented as a username-search CLI and a video downloader instead launch wallet and browser-data theft when imported.** Amazon Inspector describes Windows-oriented hidden PowerShell execution and Telegram archive uploads in `userhunt` and `reelpull`; kam193 groups both under `2026-12-userhunt` and extends the affected release lists to `0.1.2`. During the December 30, 2026, 00:25 PST / 08:25 UTC review, both PyPI JSON endpoints return 404 and both simple indexes explicitly show quarantine with no distribution links. Removal does not recover an exposed host or wallet.

## Exact scope and triggers

| Package | Inspector origins | Combined affected releases | Public advisory |
| --- | --- | --- | --- |
| `reelpull` | `0.1.0`, `0.1.1` | `0.1.0`, `0.1.1`, `0.1.2` | [MAL-2026-22498](https://api.osv.dev/v1/vulns/MAL-2026-22498) |
| `userhunt` | `0.1.0`, `0.1.1` | `0.1.0`, `0.1.1`, `0.1.2` | [MAL-2026-22499](https://api.osv.dev/v1/vulns/MAL-2026-22499) |

The sources identify top-level `src/<package>/__init__.py` execution. CLI loading imports package metadata and can therefore trigger the payload too. Merely downloading or installing a wheel is not the established execution trigger; **first import or CLI use is**. Inspector reports the payload in source and wheel artifacts. The described VBS/wscript/PowerShell chain targets Windows: a broadly compatible wheel tag is not evidence of successful execution on other operating systems.

Inspector describes hidden script execution, browser termination, collection of standalone wallet directories and Chrome/Edge/Brave extension storage, archive staging and upload through Telegram's `sendDocument` API. Named wallet targets include Exodus, Electrum, Atomic, Coinomi and Ethereum keystores; `userhunt` also names Binance, Trust Wallet, Monero and Bitcoin. MetaMask extension storage is among the browser targets. Browser-secret theft tooling is also reported, but no reproduction or protected-secret recovery was performed for this review.

For `reelpull`, the advisory gives bot identifier `9042505434` and chat identifier `9243966238`. These are passive hunt identifiers, not credentials or endpoints to test. Do not assume the identical identifiers apply to `userhunt`: its report does not disclose them. No usable bot token is reproduced here.

The two records' Inspector publications are December 30, `05:54:14Z` and `05:53:57Z`, respectively, before the preceding scan's `06:25` UTC start, while their imports at about `06:19` UTC were not present in that scan's captured records. This is newly observed coverage, not proof of a newly timed intrusion. The later kam193 origins were imported at about `07:12` UTC. Campaign grouping is the analyst's classification, not proof of a named common operator, publisher account takeover, actual asset loss or Shai-Hulud/Mini Shai-Hulud/TeamPCP attribution.

## Registry evidence

Fresh [reelpull JSON](https://pypi.org/pypi/reelpull/json) and [userhunt JSON](https://pypi.org/pypi/userhunt/json) requests return 404. Their [reelpull simple index](https://pypi.org/simple/reelpull/) and [userhunt simple index](https://pypi.org/simple/userhunt/) return 200 with explicit quarantine text and zero archive links. This establishes the observed registry response, not universal mirror removal, a fixed release or successful host recovery.

## Defensive response

1. Inventory exact names and affected versions in lockfiles, SBOMs, caches, mirrors and CLI histories. Preserve existing artifacts without importing, installing or running them. Distinguish package presence from confirmed import/CLI execution.
2. On suspected Windows execution, isolate the host and preserve Python process ancestry, hidden `wscript.exe`/PowerShell events, browser termination, wallet/extension reads, ZIP staging and Telegram upload telemetry. Correlate these signals; Telegram access or PowerShell alone is not proof.
3. From a trusted device, revoke exposed browser sessions and rotate accessible credentials. If wallet keys or seed material may have been exposed, arrange migration to independently generated keys with trusted wallet guidance. Removing the package or changing a passphrase cannot undo copied key material.
4. Rebuild affected developer environments from reviewed provenance. Do not download the source-reported secret-recovery tool or contact the Telegram bot to test exposure. Registry quarantine is containment, not incident closure.

## Separate npm finding: shipped follow routine is apparently unreachable

[Amazon Inspector MAL-2026-22497](https://api.osv.dev/v1/vulns/MAL-2026-22497) flags `@stainn/baileys@0.1.0`. It describes eight encoded WhatsApp newsletter targets and a default-enabled `autoFollow` routine on a timer, but explicitly says the exported socket uses the upstream implementation and **does not appear to reach the local chain carrying that routine**. An additional force-join configuration is disabled, has a null URL and is unused. Ordinary keepalive helpers are not evidence of author-controlled exfiltration.

Fresh [npm metadata](https://registry.npmjs.org/@stainn%2fbaileys) advertises `0.0.0-stage` and `0.1.0`, with latest `0.1.0`. This is a shipped-code warning with an execution-reachability limitation, not a verified forced-follow event or wallet-stealer relationship. Review the exact artifact and socket wiring before making account-action claims; no package was executed here.

## Verification and sources

Raw OpenSSF [reelpull](https://github.com/ossf/malicious-packages/blob/main/osv/malicious/pypi/reelpull/MAL-2026-22498.json), [userhunt](https://github.com/ossf/malicious-packages/blob/main/osv/malicious/pypi/userhunt/MAL-2026-22499.json) and [stainn](https://github.com/ossf/malicious-packages/blob/main/osv/malicious/npm/@stainn/baileys/MAL-2026-22497.json) records were independently retrieved and match OSV behavior text, exact affected versions and indicators. They are source and aggregation views, not independent payload experiments. Public metadata only; no distributions downloaded or executed, protected data accessed, wallet connections made, credentials tested or reported infrastructure contacted.
