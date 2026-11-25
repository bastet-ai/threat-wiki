# npm 55.33.111 shelf: forty ReversingLabs rows, fake SDK names, one inflated version fingerprint

## Tags
- tools
- npm
- supply-chain
- malicious-package
- typosquat
- osv

Forty OSV rows `MAL-2026-20559`-`20598` arrived in one ingest pass on November 25 (`import_time 10:12:39`-`10:12:43Z`, all `modified` stamped `10:30`-`10:32Z`) - every one sourced to `reversing-labs` (`RLMA-2026-*` origins), every one `aliases None` and `iocs` EMPTY. THIS WIKI pulled all forty rows and dialed all forty packuments (executed nothing) and the shelf collapses to a grammar, not forty findings: **TWENTY-FOUR names advertise the SAME absurd version `55.33.111`** - `dns-example`, `example-basic-tracer-node`, `example-fastify`, `grpc-js-example`, `hapi-example`, `host-metrics-example`, `http-example`, `https-example`, `ioredis-example`, `memcached-example`, `mysql-example`, `opentelemetry-plugin-graphql-example`, `opentracing-shim`, `propagation-validation-server`, `react-load-example`, `react-load-preact-example`, `redis-example`, `restify-example`, `router-example`, `tls-example`, `web-examples`, `web-tracer-example`, `withnotification`, `frontend-minicom-public` - a block of names lifted from the OpenTelemetry-JS/Node example-and-plugin namespace where nobody types `npm i dns-example` unless they are following a tutorial. The inflated-version siblings repeat the trick at other altitudes: `eslint-plugin-bug-overrides 1000.0.20`, `grafeno-products`/`grafeno-products-wrapper 999.0.x`, `mw-filesystem-events-nodream_compat 99.99.99` = **semver-outbid squatting: publish a number so high it wins any `latest` resolution against the real package or its absence**.

## The shelf as read (Nov 25 ~10:3x-10:4x UTC)

**Row-lane shape (all forty):** npm ecosystem; single-name rows; origin `source: "reversing-labs"` with per-row `sha256` of the reported file; `summary` = `Malicious code in <name> (npm)`; NO `severity`, NO references, `iocs` EMPTY on all forty - the rows paper names + versions + a digest nobody outside ReversingLabs can see. All `published 2026-11-24 11:35`-`12:21Z` (the finder's clock), imported and stamped a full day later at `10:12`/`10:30-32Z` (OSV's batch clock) = **THE ROW'S CLOCK IS NOT THE PACKAGE'S CLOCK, same-day edition: finder-seen yesterday, registry-husked before the row even printed.**

**Registry-lane shape (this wiki's dials):**
- THIRTY names serve EXACTLY `[0.0.0-stage, 0.0.1-security]` under maintainer `npm` with `description: "security holding package"` - the standard npm security-holder husk. `latest` time stamps show the husk landed `2026-11-06` (4 names: `eslint-plugin-bug-overrides`, `heloo122`, `heloo131313`, `mw-filesystem-events-nodream_compat`) or `2026-11-11 03:08`-`03:13Z` (TWENTY-SEVEN in a `≈5 MINUTE` window = ONE scripted husk batch, THIRTEEN days BEFORE these rows printed) - **enforcement already ate the shelf before the paper arrived; the rows are receipts, not warnings**.
- EIGHT names are wholly absent from the registry at read (`fs-pwn-meeb322k`, `grafeno-products`, `grafeno-products-wrapper`, `hardhat-chainkit`, `mcp-consultasdeveiculos`, `sgtest-dep-pkg`, `strapi-plugin-running-services-meeb322k`, `yangmingdhl2026` + `yoshino_s_test_evil` serves husk pair, created `2026-11-23`) = **row-is-the-only-record** for a fifth of the shelf.
- The `55.33.111` block never shows that version in any roster (husks only) = the row is the sole surviving artifact of `55.33.111`.
- Two oddities: `mx-global-store`/`mx-www-protobuf` serve ONLY `[0.0.1-security]` (no `0.0.0-stage`, husk created `2026-09-28` = earliest husk in the shelf) while their rows cite `1.0.0`.
- `yoshino_s_test_evil` (`1.0.0`, husk `2026-11-23`) and `heloo122`/`heloo131313` (`0.0.32`) read as test-account litter inside a tutorial-name shelf = the RL feed blends throwaway PoC names with the campaign block; the `55.33.111` grammar is what separates intent from noise.

## What the rows do NOT say (this wiki's read, stated as such)

The rows carry NO endpoints, NO payload descriptions, NO digests visible outside the origin blob - `iocs` EMPTY on all forty, same disease the 405th diagnosed on the `jikaya497` parser shelf (A ROW WITH EMPTY IOCS IS AN UNREAD PAYLOAD NOT AN ABSENT ONE). What the NAME SET says: `dns-`/`http-`/`https-`/`tls-`/`tracer-`/`opentracing-`/`propagation-`/`memcached`/`redis`/`ioredis`/`mysql`/`grpc-js`/`hapi`/`restify`/`router`/`web-examples` = the exact example/SDK surface a generated dependency-resolution fuzzer or a tutorial-seeker hits; `55.33.111` is not a semver anyone bumps to naturally (a keyboard-altitude marker: `55`, `33`, `111`). **Read: names designed to be INSTALLED BY CONFUSION during dependency work, papered only after npm husked them on Nov 11.**

## DURABLE

- **THE HUSK PREDATES THE ROW BY THIRTEEN DAYS.** Registry `time[]` proves the whole `example-*` block was security-holder-husked `2026-11-11 03:0x-03:1xZ`; rows printed Nov 24-25. Consumers relying on advisories got the warning `≈2 weeks` after enforcement - fine - but the REVERSE case (rows late vs install window) remains the danger; the husk timestamps here let you bound the exposure window per name from the packument alone.
- **A REPEATED IMPLAUSIBLE VERSION IS A FAMILY KEY.** `55.33.111` across 24 rows = one operator's placeholder version. Hunt OSV by version string, hunt lockfiles for `version: "55.33.111"` / `npm i <name>@55.33.111` traces; `999.0.x`, `99.99.99`, `1000.0.20` extend the inflated-version grammar.
- **THE FEED LANE (ReversingLabs) PRINTS NAMES, THE HUSK LANE (npm) PRINTS VERDICTS, NEITHER PRINTS PAYLOAD.** Full-spectrum detection needs registry `time[]` + row + payload digests together; this wiki is the only lane that read all three at once for this shelf.
- **`RLMA-*` origin + `aliases None` + `iocs None` is the machine-lane birth shape** (contrast: amazon-inspector rows arrived PRE-ENRICHED with `iocs` for `@prime0`, and ghsa-malware rows arrive aliased-at-birth). Per-source enrichment policy is observable from the outside - query the lane you trust by digest, not by finder reputation.

## Dials at read (Nov 25 ~10:3x UTC)

- OSV `+40 CONTIGUOUS` `MAL-2026-20559`-`20598` = high-water MOVES `20598` RESUME `20599` (walk forty-deep `200` + `20599` `404` honest head; controls `20552`-`20558` SEVEN ALL `200`).
- All forty rows `aliases None`, `iocs None`, origin `reversing-labs` (spot-verified row JSON on `20559`/`20565`/`20567`/`20598`).
- Version-group census (this wiki, computed from row JSON): `55.33.111` x24; `fs-browser-client` `[55.33.11, 55.33.111]`; `1.0.0` x5 (`fs-pwn-meeb322k`, `mx-global-store`, `mx-www-protobuf`, `yangmingdhl2026`, `yoshino_s_test_evil`); `0.0.32` x2 (`heloo122`, `heloo131313`); `grafeno-products` `999.0.0`-`999.0.4` x5; `eslint-plugin-bug-overrides 1000.0.20`; `hardhat-chainkit 2.3.0`; `mcp-consultasdeveiculos 0.0.1`; `mw-filesystem-events-nodream_compat 99.99.99`; `sgtest-dep-pkg [1.0.0, 1.0.1]`; `strapi-plugin-running-services-meeb322k 3.6.8`.
- KEV `2026.11.24`/`1,795` greps `0` incl `dns-example`/`55.33.111`/`grafeno`/`heloo`/`yoshino`/`yangmingdhl`/`meeb322k`/`minicom`.

## Watches

- Re-registration on any of the forty (any roster growing beyond the husk pair = the shelf re-arming; the Nov-11 husk proves npm watches this grammar - a respawn is deliberate).
- `20599` oracle + re-walk (next RL batch? the feed lane prints in `≈2 h` waves: `11:35`-`12:21Z` yesterday = watch the same window).
- New rows citing version `55.33.111` (the family key) via OSV queries on any future sweep; lockfile hunts for the same.
- `jikaya497`-style husk-README digests on this shelf (`e9a4a2e1…` did NOT match the husks here - these serve the stock `security holding package` description, a DIFFERENT template generator from the estate's).
- Whether the RL rows ever earn `aliases`/`iocs` enrichment (the 399th's caspian catch-up law: rows can enrich months late; the `iocs`-empty forty are unread payloads not absent ones).
