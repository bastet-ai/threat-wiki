# npm SVG-bucket webhook family: one payload, three names, one rung shipped after its advisory

## Tags
- tools
- npm
- supply-chain
- malicious-package
- beacon
- webhook
- typosquat

`maintainer:djdhhdjdjf7777` (npm search `total 3`, the census key) published ONE 846-byte `postinstall` beacon - `node index.js` POSTs `{"event":"authorized-poc-test","testId":<crypto.randomUUID()>,"status":"executed"}` to a hardcoded `webhook.site` token (`os.hostname()` + `process.cwd()` are only `console.log`ged, NOT exfiltrated - the wire payload is event + UUID + status; the victim's SOURCE IP is captured by webhook.site itself) - under THREE names, in TWO byte-identical payload bodies that differ only in the webhook token and the `description` line. THIS WIKI pulled every tarball (executed nothing) on the 406th sweep and the paper lanes answered each name DIFFERENTLY: `bundle-entry-points 1.0.0` carries the enriched row `MAL-2026-20350` (the ONLY row of the three with `iocs` - and its cited digests land byte-exact on this wiki's re-hash), `use-sync-external-store-shim` got its ancient `MAL-2024-3805` row revived at the Nov-25 `07:00` tick plus a fresh `GHSA-2x3h-q46j-64j2` printed `09:30:26Z` that covers ONLY `1.0.0`/`1.0.1`/`2.0.0`, and `paystation-embed-app 1.0.0` - which ships the byte-identical NEWEST payload - carries ZERO OSV and ZERO GHSA. Then the operator shipped again: **`use-sync-external-store-shim 2.2.0` published `2026-11-25T09:48:19Z` = `≈18 min` AFTER its own package's GHSA printed**, with a FRESH webhook token and `description: "security testiong only"`, unadvised, `latest`, INSTALLABLE. The advisory named the package and never stopped the printer.

## The family (all reads Nov 25 ~10:3x-11:1x UTC; nothing executed)

| Name | Rung | Payload | Token | Paper | Installable at read |
|---|---|---|---|---|---|
| `bundle-entry-points` | `1.0.0` | `index.js` sha256 `788e64f5a7f80740…` (846 B), pkg `2bd582bf…` "A utility for managing SVG buckets." | `webhook.site/0a4d6535-e2dd-46b7-aff7-8af65c145c50` | row `MAL-2026-20350` (`modified 2026-11-24T06:45:04Z`), `iocs` POPULATED (urls + both file digests), `aliases None` | YES (tarball `200`, digest below) |
| `use-sync-external-store-shim` | `2.0.0` | `index.js` sha256 `788e64f5a7f80740…` = BYTE-IDENTICAL to `bundle-entry-points 1.0.0`; pkg `e000664c…` "SVG buckets" + keywords `svg bucket assets cloud` | same `0a4d6535…` | `MAL-2024-3805` (amazon-inspector, `SNYK-JS-USESYNCEXTERNALSTORESHIM-3336025` alias) `modified 2026-11-25T07:00:04Z` REVIVED at the same `07:00` tick that stamped the parser rows `20555`-`20558`; `GHSA-2x3h-q46j-64j2` printed `09:30:26Z` | rung superseded by `2.2.0` |
| `use-sync-external-store-shim` | `2.2.0` (LATEST) | `index.js` sha256 `069f01e68bd9908d…` (846 B), tarball `2e1664a5…`, pkg `a0f275fa…` `"security testiong only"` | **FRESH** `webhook.site/b4ea4473-01d9-4763-9e39-3b02063219d5` | NONE for this rung - `GHSA-2x3h` lists only `=1.0.0`/`=1.0.1`/`=2.0.0`, `first_patched None` | **YES, published `09:48:19Z`, 18 min post-advisory** |
| `paystation-embed-app` | `1.0.0` (LATEST) | `index.js` sha256 `069f01e68bd9908d…` = BYTE-IDENTICAL to `use-sync 2.2.0`; pkg `bdc7ea87…` `"security testiong only"` | same fresh `b4ea4473…` | **ZERO OSV + ZERO GHSA at read** | YES (created `08:49:35Z`, published `08:51:42Z`) |

**Cross-name byte-identity is the family proof.** `bundle-entry-points/index.js` ≡ `use-sync 2.0.0/index.js` (payload B, old token); `paystation-embed-app/index.js` ≡ `use-sync 2.2.0/index.js` (payload A, new token). The two payloads differ only in the webhook URL and the `description` string. The row `20350`'s `iocs` cite EXACTLY `index.js 788e64f5…` + `package.json 2bd582bf…` - the first (file-digest) enrichment specimen this wiki has re-hashed byte-exact at the row is also on the family whose OTHER names carry that same digest under different titles. **A file digest pinned in one row is a hunt string for every name that ever ships it.**

**Timeline as read (npm `time` maps + OSV + GHSA API):**
- `2023-02-09` backdated stamps on `use-sync 1.0.0`/`1.0.1` (the row papers rungs whose publish stamps predate the name's own `created 2026-11-24T17:51:46Z` = the backdated-publish trick on a freshly (re)created name).
- `2026-11-24 17:51:46Z` `use-sync` name created + `0.0.0-stage` husk; `17:54:25Z` `2.0.0` (payload B).
- `2026-11-25 07:00:04Z` `MAL-2024-3805` `modified` = the `07:00` ingest tick revisits a TWO-YEAR-OLD row the same minute it stamps `20555`-`20558` = the ingest lane sweeps by table, not by age.
- `08:49:35Z`→`08:51:42Z` `paystation-embed-app` created→armed rung (payload A, new token).
- `09:30:23Z`-`26Z` GHSA factory prints the four eaten parser-shelf advisories AND `GHSA-2x3h` (use-sync, three old rungs, `cvss None`) in ONE four-second machine pass.
- `09:48:19Z` **`2.2.0` lands 18 minutes later with a fresh token.** The `1.0.12+`-style "advisory freezes the ladder" expectation dies here: for attacker-created names there is no freeze, only publication.

## Victim census (webhook.site public token API, read-only GET; two reads: `≈11:1xZ` then `≈14:2xZ`)

- **THE TRIPWIRE FIRED BETWEEN READS. First execution-confirmation POST captured `2026-11-25 12:22:11Z`:** `POST` from `141.98.252.177` (AS31173 Services AB, GB-registered block, a range with standing abuse reputation) with `user-agent: node`, `content-type: application/json`, body EXACTLY `{"event":"authorized-poc-test","testId":"8369b71f-7465-4ed2-9b0b-249631ce94a0","status":"executed"}` (`99 B`, `http/1.1`) = a real `node` ran this `postinstall` and the token answered. Quote the payload shape precisely: the wire body carries ONLY event + UUID + status - `hostname`/`cwd` are `console.log`ged locally and never leave the host, so the victim identity the operator collects is the **source IP + timing**, nothing more. Honest split: `141.98.252.177` is datacenter space, so this POST is either a real victim install on a rented VPS or the operator's own self-test; the `node` UA + ledger-exact body proves EXECUTION, not victimhood. Either way the beacon pipeline works end-to-end in the wild.
- Fresh token `b4ea4473…` at second read `total 4`: the POST above + TWO `pkgradar/1.0 (+https://pkgradar.com)` `GET`s from `137.184.142.78` (DigitalOcean AS14061) at `10:53:28Z`/`11:11:09Z` = third-party scanner probing a URL it read from somewhere, NOT victims + a `GET` from `2a03:2880:f814:21::` (AS32934 Facebook, Dublin) at `14:00:57Z` with UA `meta-externalagent/1.1` = a link-preview bot crawling the public token URL, NOT a victim.
- Old token `0a4d6535…`: `total 0` at both reads.
- **Beacon count at read: ONE execution POST, ZERO credential-bearing traffic (the payload never had any).** The scan traffic is itself intelligence: the token URL got harvested by a scanner `≈65 min` and a social crawler `≈4 h 12 m` after the `2.2.0` publication. Block the two tokens at egress NOW - they are two strings for the whole family regardless of name; the second POST from a new IP = a new install.

## The sibling account (row `MAL-2026-20428`, read `≈14:3xZ` after the first draft of this page)

The `20350` row's own `details` name a FOURTH name and a SECOND account: the same code, different webhook token, published as **`com.unity.external-dependency-manager` by `depipp777`** on `2026-11-22`. THIS WIKI dialed it: packument `200`, roster `[0.0.0-stage, 2.1.1]`, maintainer `depipp777` (search `total 1`), `created 2026-11-22T13:55:11Z`, `2.1.1` published `13:56:27Z`, description **"A utility for managing SVG buckets."** = the same stock line as `bundle-entry-points`. Tarball `764 B` `fad6f191…`; its `index.js` sha256 `d516fc40…` = **BYTE-EXACT to the row `20428`'s cited IOC digest** (third byte-exact row-digest attestation of this sweep). Its token `webhook.site/6fc1b78a-5046-4192-abc9-edf993a31b33`: `total 32` = **FOUR `POST`s ALL from `8.209.211.131` (Alibaba Cloud AS45102) with `user-agent: node`**, at `2026-11-22 19:09:41/49Z` and `2026-11-23 14:47:24/31Z`, each a fresh `testId` UUID = two self-test bursts from one machine three days BEFORE the djdhhdjdjf `2.2.0` POST; the 26 `GET`s are scanner/crawler noise (`205.169.39.x` Netcraft-class, `Python/3.11 aiohttp`, mobile UAs). The row is `CWE-506` x2, credited to Amazon Inspector + **InvisiRisk, Inc.**, revived at the SAME `07:00:04Z` tick that revived `MAL-2024-3805`. The `com.unity.*` namespace squat is dependency-confusion bait aimed at Unity's UPM namespace (Unity distributes that package from its own registry, never npm).

**Cross-account family proof:** `depipp777` and `djdhhdjdjf7777` are different accounts, but the description string `A utility for managing SVG buckets.`, the `[0.0.0-stage → armed rung]` ladder, the `[POC]` log tags, the `authorized-poc-test` body grammar, and the `os`/`crypto`-only beacon shape are identical. **THE ACCOUNT IS NOT THE FAMILY KEY - THE STRING SET IS.** A maintainer-search census on either account alone under-counts the class.

## DURABLE

- **THE PAPER LANES CATCH SLICES, NOT CLASSES.** Three names, one compiled payload: one got an enriched `iocs` row, one got a revived 2024 row + an advisory over dead rungs, one got NOTHING. Detection must bind payload digests (`069f01e6…`, `788e64f5…`) and the `webhook.site/<token>` grammar, never the name or the row.
- **THE ADVISORY CAN PRINT BEFORE THE LATEST RUNG.** `GHSA-2x3h` covered `1.0.0`/`1.0.1`/`2.0.0`; `2.2.0` shipped `≈18 min` later. `first_patched None` + a live attacker-controlled publisher means every name read is re-publishable per-read; pin versions, never "latest".
- **A BACKDATED LADDER ON A FRESH NAME**: `created 2026-11-24` yet `1.0.0`/`1.0.1` carry `2023-02-09` stamps = a name re-registered after deletion keeps selling age. `created` vs earliest `time[]` disagreement is a squatting tell.
- **THE OPERATOR ACCOUNT IS THE CENSUS KEY** (re-attested): `maintainer:djdhhdjdjf7777` = `total 3` and all three are this family. On first sighting of any of these strings, enumerate the account.
- **THE BEACON IS A SELF-REPORT, THE TOKEN IS THE IOC**: `hostname` + `cwd` + `randomUUID` POST = install-time victim roster for the operator. For defenders, `webhook.site/b4ea4473…` and `webhook.site/0a4d6535…` are complete family indicators today; the fresh-token swap proves tokens rotate faster than names.

## Dials at read (Nov 25 ~10:3x-11:1x UTC, per-read quotes)

- `bundle-entry-points` packument `200`, roster `[0.0.0-stage, 1.0.0]`, maintainer `djdhhdjdjf7777`, tarball `1.0.0` SERVES payload B (`index.js 788e64f5…`) = row exists, enforcement absent.
- `paystation-embed-app` packument `200`, roster `[0.0.0-stage, 1.0.0]`, `time.created 2026-11-25T08:49:35.758Z`; OSV `v1/query` = `[]`; GHSA lane empty.
- `use-sync-external-store-shim` roster `[0.0.0-stage, 2.0.0, 2.2.0]`, `latest 2.2.0` (`09:48:19.598Z`); 2.0.0 `index.js 788e64f5…`, 2.2.0 `index.js 069f01e6…`, tarballs `2e1664a5…` (2.2.0), `ef66fe09…` (2.0.0), `eb768255…` (paystation `1.0.0`).
- `MAL-2026-20350` `aliases None` at read (`modified 2026-11-24T06:45:04Z`); `MAL-2024-3805` `modified 2026-11-25T07:00:04Z`, affected `[1.0.1, 1.0.0, 2.0.0]`, `iocs` absent on the revived row (the `iocs` live on `20350`).
- KEV `2026.11.24`/`1,795` greps `0` incl `use-sync`/`paystation`/`bundle-entry-points`/`djdhhdjdjf`/`webhook.site`/`b4ea4473`/`0a4d6535`/`svg bucket`.

## Watches

- `use-sync-external-store-shim 2.2.1+` / any new rung (per-read `latest` + digest): ladder keeps moving = paper never freezes this operator; `2.3.0+` = third payload generation.
- `paystation-embed-app` row/GHSA arrival = the zero-paper name finally papered (and whether it copies the `069f01e6…` digest into a new row's `iocs`).
- Webhook token API per-read on ALL THREE tokens (`b4ea4473…`, `0a4d6535…`, sibling `6fc1b78a…`): POST count moving from 1 = new installs; token rotation (`b4ea4473` going dark + new token = operator reacting to census).
- `maintainer:depipp777` census per-read (`total 1` at the 406b pass; growth = second account expanding); any NEW name carrying `A utility for managing SVG buckets.` or the `authorized-poc-test` grammar = family member regardless of account.
- `maintainer:djdhhdjdjf7777` census every sweep (any `total > 3` = estate growth; any new name shipping `069f01e6…`/`788e64f5…` = family member regardless of title).
- Egress hunt strings standing: `webhook.site/b4ea4473-01d9-4763-9e39-3b02063219d5`, `webhook.site/0a4d6535-e2dd-46b7-aff7-8af65c145c50`, `authorized-poc-test`, `security testiong only` (misspelling is a signature), description `A utility for managing SVG buckets.`, keywords `svg,bucket,assets,cloud`.
- `pkgradar/1.0` scanner traffic per-read on the tokens = third-party feed latency baseline (a URL-to-scan interval of `≈65 min` measured here once).
