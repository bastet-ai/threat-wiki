# CLAMPONY npm preinstall stealer loader: pastebin and calcal.ru staging, live PE at 195.123.6.29

> **First wiki read, Nov 24 (391st sweep, ~04:3x-05:0x UTC).** `clampony` (npm) copies the genuine `clamp` utility and adds `preinstall: node setup.js`. Seven rungs shipped in `≈20 minutes` by a fresh account, each rung adding one missing piece of a download-and-run pipe. At this wiki's read the OSV factory has NOTHING (`POST /v1/query {clampony, npm}` = `{}`), GHSA lane empty, KEV `0` — the only paper in the world is open queue filing `ossf/malicious-packages #1830` (InvisiRisk, filed `2026-11-24T03:15:40Z`). **THIS WIKI pulled every rung (executed nothing), matched the filer's digests byte-for-byte, and dialed the entire delivery chain: BOTH staged-JS fronts answered `200` with the SAME `49,280 B` obfuscated stealer (identical sha256), the PE host `195.123.6.29:443` is TCP CONNECTABLE, and `GET /enterotoxin.exe` serves `200`/`352,256 B` PE32+ = a fully live Windows-credential stealer chain, unpapered at hour one.** One twist the row's own wording half-hides: through `1.0.11` the `run()` function is STILL EMPTY and the download never touches disk — every install fires the GETs (a live victim census to the operator) while the exec trigger waits for the next rung.

## The row-less paper: queue filing #1830

- **Filing:** `ossf/malicious-packages #1830`, `Add malicious npm package clampony (Windows credential stealer loader)`, created `2026-11-24T03:15:40Z`, `open`/`merged None`/`closed_at None`. Adds `osv/malicious/npm/clampony/MAL-0000-invisirisk-clampony.json` — finder-credit draft (`InvisiRisk, Inc.`, FINDER), `published 2026-11-24T02:53:56Z`, `modified 03:11:52Z`, advises `1.0.9`/`1.0.10`/`1.0.11` only, CWE-506, `iocs` populated (the four URLs/IP + per-file digests).
- **Filer's account (quoted):** `clampony` copies npm `clamp` (index.js, test, README) and adds `preinstall: node setup.js`; in `1.0.9`-`1.0.11` `setup.js` downloads the next stage from `https://pastebin.com/raw/z6K1Rg8J` with `https://calcal.ru/p/t5edjvR/raw` as fallback; the write-to-disk-and-run step is still an empty function; both URLs serve the same obfuscated Windows stealer that copies Telegram Desktop session data, SSH keys, AWS/GCP/Azure/K8s/Docker/Terraform/npm/PyPI/Git/GitHub CLI credentials, FileZilla/WinSCP/MobaXterm sessions and histories, zips and uploads to a Telegram bot through a list of HTTP proxies, and downloads+runs `https://195.123.6.29:443/enterotoxin.exe`; account `tinafo6772` published seven versions within 20 minutes on 2026-11-24, adding the downloader step by step.
- **Wiki state at read:** OSV `POST /v1/query` = `{}` (ZERO rows); GitHub advisory search lane empty; KEV grep `0`. **The queue is the ONLY paper.** (Filer-credited draft rows do not hit `/v1/query` until merged — the fourth-lane law, re-attested live.)

## Registry state (THIS WIKI, packument + six tarballs pulled, executed nothing)

- **Packument:** `200`, `created 2026-11-24T02:34:39.891Z` (`0.0.0-stage` husk at the same second), roster `[0.0.0-stage, 1.0.1, 1.0.6, 1.0.7, 1.0.9, 1.0.10, 1.0.11]`, **`dist-tags.latest = 1.0.11` = installable**, `modified 02:54:27.894Z`, sole maintainer `tinafo6772`. The filer's "seven versions within 20 minutes" checks: `1.0.1` born `02:36:16Z` → `1.0.11` born `02:54:27.730Z` = `≈18 min 11 s` for the six working rungs.
- **The hook:** every non-husk rung carries `scripts: {test: "node test", preinstall: "node setup.js"}` = fires on `npm install clampony`, before any code you wrote runs. Zero dependencies (the genuine `clamp` needs none — the costume is perfect).

## The digest ladder is the commit history (per-rung `setup.js`, THIS WIKI re-hashed)

| Rung | `setup.js` | sha256 (first 16) | State |
|---|---|---|---|
| `1.0.1` | `0 B` | `e3b0c44298fc1c14` (empty-file sha) | hook present, file empty = skeleton rung |
| `1.0.7` | `1,171 B` | `53288d16d3e3cc03` | full `download()` with `Promise.any` race, **`urls = []`**, `run()` empty |
| `1.0.9` | `1,254 B` | **`16d5b66ba42dc7d2`** | = the filer's cited `1.0.9` digest, BYTE-IDENTICAL; `urls` populated in filing terms |
| `1.0.10` | `1,304 B` | `c778b7851d9d614a` | transitional |
| `1.0.11` | `1,356 B` | `10a47e65e492bda1` | `urls = ['https://pastebin.com/raw/z6K1Rg8J','https://calcal.ru/p/t5edjvR/raw']`, **`run()` STILL `{}` empty**, `download()` returns a tmp UUID path WITHOUT writing the fetched bytes |

- **Manifest digests MATCH THE FILING EXACTLY:** `1.0.9` `package.json` sha256 `0f8ef9292135fe7c5ba6760dce81aec783b0e893939781edd4dad311c8e54c07` (filer's `1.0.9` cite) and `1.0.10` `package.json` `b1e53a25dfe8d3bdc8de28a2653305a812084adfd180af3242732988cc8149af` (filer's second `package.json` cite) — filer verified by re-hash.
- **What actually fires on install TODAY (any rung `≥1.0.7`):** the two-front race GET against the attacker URLs (`Promise.any`, first `200` wins, losers aborted). The bytes are fetched into a Buffer, then **dropped** — `run()` is an empty function and no `writeFile` call lands the data. So: no disk write, no exec, BUT every install of `1.0.7+` is a LIVE OUTBOUND GET to `pastebin.com/raw/z6K1Rg8J` and `calcal.ru` = the operator sees each victim at the moment of install and the staged JS can change server-side at any time. **An armed downloader whose trigger is not yet installed is still a beacon — and the `time[]` ladder says the trigger rung is coming.**
- **Tell worth a grep:** the failure path throws ``Error #${response.status * 13579}`` — status codes hidden behind multiplication by `13,579`. One-of-a-kind string.
- **Operator cadence:** `0.0.0-stage` + `1.0.1` first (empty tool), then `1.0.6`/`1.0.7` (download skeleton), `1.0.9`-`1.0.11` (URLs wired) — the same "debugging theft in public" shape as this ledger's `app-use` thirteen-rungs-in-a-day law: **the digest ladder IS their commit history.**

## The delivery chain dialed LIVE (THIS WIKI, all first-read, nothing executed)

| Front | Read | Body |
|---|---|---|
| `https://pastebin.com/raw/z6K1Rg8J` | **`200`/`49,280 B`** | obfuscated JS (`_0x` array-encoded, string-decoder loop), sha256 `ca2b7eced5937817b2aca2d50542d2e171bc95593be72a94c158616ed17a5334` |
| `https://calcal.ru/p/t5edjvR/raw` | **`200`/`49,280 B`** | **BYTE-IDENTICAL to the pastebin copy (same sha256)** = one artifact, two fronts; the `.ru` mirror is the paste-takedown-resistant fallback |
| `195.123.6.29:443` | **TCP CONNECTABLE** | (second dial law: confirmed by GET below) |
| `GET https://195.123.6.29/enterotoxin.exe` | **`200`/`352,256 B`** | `PE32+ executable (GUI) x86-64, 7 sections`, sha256 `48cf14560a8c2c5eaa984078cb345a81bc6d49d6695a06851499a3a31260aa91` = the named Windows stealer LIVE on the wire at read |

**The whole chain — preinstall hook, both JS fronts, the PE host, the PE itself — answered at first read.** This is not a parked campaign: it is mid-build (the empty `run()`), which means the next rung (`1.0.12`?) is the arming tripwire. Do NOT execute anything from these URLs; the digests above are the hunt artifacts.

## Durable

- **THE QUEUE IS PAPER BEFORE THE FACTORY.** At `≈04:4xZ` the only record of a live, fully-served stealer chain is an open PR filed `≈85 min` earlier. `POST /v1/query` is blind to filer drafts. Watch `ossf/malicious-packages` open PRs on the `created` clock, not merged rows — and watch `closed_at`: rows follow closes in minutes (the event-horizon law).
- **BYTE-IDENTICAL DUAL-FRONT STAGING IS ONE ARTIFACT WITH TWO ADDRESSES.** Paste sites die; the sha256 (`ca2b7ece…`) is the durable IOC, both URLs are disposable. Grep proxy logs for either URI, block both, hunt the digest where you can parse bodies.
- **AN EMPTY `run()` IS STILL A BEACON.** The GETs fire on install today: each victim self-reports to the operator's fronts before the payload ever lands. Detection is egress-side (`/raw/z6K1Rg8J`, `calcal.ru/p/`, `Error #…13579` in build logs), not detonation-side.
- **A PERFECT COSTUME NEEDS NO DEPENDENCIES.** `clamp` is a two-line utility; a squats-with-identical-files clone with ZERO deps + a `preinstall` the upstream lacks is the whole tell. Diff advised clones against upstream: the HOOK is the delta.

## Watches (next sweeps)

- **`1.0.12+` / any rung where `run()` is no longer empty = ARMING TRIPWIRE** — re-pull on any roster growth; the first `writeFile`/`spawn` line is the kill switch flipping on.
- `dist-tags.latest` rollback to a husk = takedown clock starts; re-quote roster + per-rung tarball state.
- OSV row mint: watch `POST /v1/query {clampony, npm}` + `closed_at` on `#1830` (event-horizon: row within minutes of merge) + whether the row lands with the filer's `iocs` or strips them.
- GHSA mirror join clock (the `ghsa-malware` factory historically skips amazon-inspector/filer lanes — `aliases None` watch).
- Both JS fronts + `195.123.6.29:443` per-read dials (quote code/length/digest each read; fronts go dark per-read on this lane).
- `tinafo6772` maintainer census (any sibling names) + any re-registration under a new account with the `13579` tell.
- KEV grep stays `0` (stealer lane rarely KEV'd; quote anyway).

## <a id="november-24-393rd-row-minted"></a>November 24 (393rd sweep): the row MINTED `≈5 min` after `#1830` closed - event horizon resolved, chain still live

- **Event horizon hit on schedule:** `#1830` `closed_at`/`merged_at` `2026-11-24T07:10:23Z` → `MAL-2026-20433` at the `07:15:08Z` tick = `≈5 min`, the fastest close→row chain on the ledger and the fourth 4-for-4 attestation of the row-mint event-horizon law this morning (with `#1827`→`20429` `≈11 min`, `#1828`→`20430` `≈8 min`, `#1829`→`20431`/`20432` `≈9 min`).
- **The row inherited the intelligence, triangle closed:** `20433` `database_specific.iocs` = `ips [195.123.6.29]`, `urls [pastebin.com/raw/z6K1Rg8J, calcal.ru/p/t5edjvR/raw, https://195.123.6.29:443/enterotoxin.exe]`, per-rung `package.json`/`setup.js` digests (`0f8ef929…`, `16d5b66b…`, `b1e53a25…`, `c778b785…`, `831ad680…`, `10a47e65…`) - the `0f8ef929…`/`16d5b66b…`/`b1e53a25…` are BYTE-EXACT to what THIS WIKI independently re-hashed on the 391st = filer/row/wiki agreement on the specimen. Advises `1.0.9`-`1.0.11`, `severity None`, `aliases None` (GHSA lane empty at row birth = paper-does-not-visit clock armed).
- **Second dial, whole chain STILL LIVE `≈5.5 h` after the row:** both JS fronts `200`/`49,280 B` sha `ca2b7ece…` (byte-identical second consecutive read), `GET /enterotoxin.exe` `200`/`352,256 B` sha `48cf1456…` = the PE is being served to anyone `≈6 h` after OSV papered it. **A row is paper, not enforcement - the takedown clock is its own lane (Databricks median `7 d`).**
- **Roster unchanged** `[0.0.0-stage,1.0.1,1.0.6,1.0.7,1.0.9,1.0.10,1.0.11]`, `latest 1.0.11` installable = `1.0.12+`/non-empty-`run()` arming tripwire UN-TRIPPED; `run()` still empty through `1.0.11` = installs today still fire only the two census GETs.
- **Watches re-armed:** `1.0.12+` arming tripwire (ledger top priority), `20433` GHSA-join clock, per-read front/PE dials (quote code/length/digest), `tinafo6772` census, latest-rollback = takedown clock.

## <a id="november-24-394th-third-dial"></a>November 24 (394th sweep): THIRD DIAL, EVERY COMPONENT STILL LIVE `≈8 h` AFTER THE ROW - AND THE CALCAL FRONT GREW A TLS HOP

- **Whole chain armed at the third dial:** `pastebin.com/raw/z6K1Rg8J` `200`/`49,280 B` sha `ca2b7ece…` = THIRD consecutive byte-identical read; `calcal.ru/p/t5edjvR/raw` `200`/`49,280 B` sha `ca2b7ece…` = THIRD byte-identical; `GET https://195.123.6.29/enterotoxin.exe` `200`/`352,256 B` sha `48cf1456…` = PE32+ still served to anyone (THIS WIKI pulled, did not execute).
- **NEW READ at the third dial:** plain-HTTP `http://calcal.ru/p/t5edjvR/raw` now answers `301` → `https://calcal.ru/p/t5edjvR/raw` = the operator added a TLS redirect hop between reads while the bytes stayed constant. The digest is the durable IOC; the transport shape is lane state (the 391st's dual-front law holds: one artifact, two addresses - now two addresses and two transports).
- **Roster unchanged** `[0.0.0-stage,1.0.1,1.0.6,1.0.7,1.0.9,1.0.10,1.0.11]`, `latest 1.0.11` installable, `run()` still empty = `1.0.12+`/non-empty-`run()` arming tripwire UN-TRIPPED (ledger top priority).
- **Paper clocks:** row `20433` `aliases None`, `modified` frozen `07:15:08Z` = `≈3 h` post-row; GitHub advisory search filtered on `package=clampony` = ZERO advisories = **A LIVE CHAIN NEEDS NO GHSA** - the row exists, the advisories do not, the chain does not care. Databricks cohort takedown median `7 d` stands as the only baseline for when the bytes stop answering.

## <a id="november-24-395th-fourth-dial"></a>November 24 (395th sweep): FOURTH DIAL, THE FRONTS HOLD, THE PE HOST WENT DARK

- **Both JS fronts answer a FOURTH consecutive byte-identical read:** `pastebin.com/raw/z6K1Rg8J` `200`/`49,280 B` and `calcal.ru/p/t5edjvR/raw` `200`/`49,280 B`, both sha `ca2b7eced5937817b2aca2d50542d2e171bc95593be72a94c158616ed17a5334`; plain-HTTP `http://calcal.ru/p/t5edjvR/raw` still `301 → https` (the 394th's TLS hop held).
- **STATE CHANGE at the fourth dial:** `195.123.6.29` TCP TIMEOUT on BOTH `443` and `80` (`enterotoxin.exe` un-dialable at read, after three live `200`/`352,256 B` `48cf1456…` reads). Per the per-read law the ledger wrote for dark listeners: **dark is a read, not a takedown; every future CONNECTABLE is a re-arm alarm** - and per this sweep's own Go-lane lesson, heat can also return. Quote the dial with every claim.
- **Roster unchanged** `[0.0.0-stage,1.0.1,1.0.6,1.0.7,1.0.9,1.0.10,1.0.11]`, `latest 1.0.11` installable; `index.js` re-pulled and re-hashed `f65ee158…` = verbatim `clamp` clone, `run()`-stage state unchanged = `1.0.12+`/non-empty-`run()` arming tripwire UN-TRIPPED (ledger top priority).
- **Paper clocks:** row `20433` `aliases None`, `modified` frozen `07:15:08Z` = GHSA-join clock `≈5 h 15 m`; GitHub advisory lane still zero on the name. `A LIVE CHAIN NEEDS NO GHSA` fourth reading - and at the fourth dial the chain is HALF dark: two fronts live, one host failed. Both facts are per-read.

## <a id="november-24-396th-relaunch"></a>November 24 (396th sweep): THE OPERATOR RELAUNCHES UNDER A NEW SCOPE 75 MIN AFTER THE ROW - AND npm SEIZES THE CLONE IN ~80 MIN WHILE THE TWIN STAYS INSTALLABLE

- **`@xokodon430/jsclamp` = the clampony loader reborn.** `#1837` (rbnfrhnr / Robin Frehner, Protet - the same filer behind `clampony` `#1830`) filed `12:57:40Z`: `clamp`-clone costume + `preinstall: node setup.js`, `setup.js` BYTE-IDENTICAL to `clampony 1.0.9` (ledger-carried `16d5b66b…`), same second-stage pair `pastebin.com/raw/z6K1Rg8J` + `calcal.ru/p/t5edjvR/raw`, row-reference to `MAL-2026-20433` in `references`. Per the filing: `1.0.2` = wired URLs with the write-and-run function still empty; `1.0.3` = `urls = []` = the operator self-neutered the newest rung mid-ladder.
- **THIS WIKI's lane read:** packument `200`; ladder `0.0.0-stage 12:21:45Z → 1.0.2 12:38:15Z → 1.0.3 12:52:14Z` = three rungs in `31 min`; `1.0.2`/`1.0.3` both carry `preinstall: node setup.js` + zero deps (matches filing). **EVERY tarball including `0.0.0-stage` answers `404`/`21 B`; `maintainers` = `npm-support` = SEIZED** (`modified 13:42:47Z` = seizure stamp `≈50 min` post-filing, `≈80 min` after first birth). `POST /v1/query {@xokodon430/jsclamp, npm}` = `{}` = queue-only paper while enforcement already ran.
- **THE CONTRAST IS THE INTELLIGENCE:** the twin `clampony` is `latest 1.0.11` INSTALLABLE `≈11.5 h` post-row while the clone was wholly eaten inside `~80 min` of birth. **ENFORCEMENT IS PER-NAME WEATHER, NOT A LANE POLICY.** Defender remedy therefore cannot be name-keyed: block the staging pair (`pastebin.com/raw/z6K1Rg8J`, `calcal.ru/p/t5edjvR/raw`) at egress, grep for the `16d5b66b…` `setup.js` digest + `preinstall: node setup.js` on any `clamp`-shaped zero-dep clone, watch for the next scope.
- **FIFTH DIAL on the original:** both JS fronts `200`/`49,280 B` sha `ca2b7ece…` FIFTH consecutive byte-identical (plain-HTTP calcal still `301 → https`); `195.123.6.29` DARK SECOND consecutive read (`443`/`80` fail + TCP fail) - the re-arm alarm has not rung at the second dark read; roster unchanged `[0.0.0-stage,1.0.1,1.0.6,1.0.7,1.0.9,1.0.10,1.0.11]`, `latest 1.0.11` installable, `1.0.12+`/non-empty-`run()` tripwire UN-TRIPPED.
- **PAPER CLOCKS MOVED AND STUCK:** `GHSA-6cfx-w669-6hhh` (critical, CWE-506, `= 1.0.9`/`1.0.10`/`1.0.11`, `first_patched None`) published `2026-11-24T09:31:47Z` = `≈2 h 16 m` AFTER row birth - and `≈5 h 15 m` post-GHSA the row is STILL `aliases None`, `modified` frozen `07:15:08Z`. The 394th's `A LIVE CHAIN NEEDS NO GHSA` is superseded by its mirror law: **THE GHSA PRINTED AND THE ROW STILL DID NOT VISIT - bind by NAME+ECOSYSTEM.**
- **Watches:** `#1837` `closed_at` = jsclamp row-mint horizon (top priority); any FURTHER relaunch scope (the staging URLs are the tripwire, not the name); jsclamp `1.0.4+` re-registration if unseized names resurface; PE host per-read; fronts per-read.

## <a id="november-24-397th-sixth-dial"></a>November 24 (397th sweep): SIXTH DIAL - FRONT STILL ANSWERS, PE HOST DARK THIRD, CLONE SEIZURE HOLDS, THE ROW STILL REFUSES ITS GHSA AT SEVEN HOURS

- **SIXTH DIAL on the original:** both JS fronts `200`/`49,280 B` sha `ca2b7ece…` SIXTH consecutive byte-identical read (plain-HTTP calcal still `301 → https`); `195.123.6.29` DARK THIRD consecutive read (`443` fail + TCP fail) - the re-arm alarm has not rung across three dark reads, quote per-read; roster unchanged `latest 1.0.11` installable; `1.0.12+`/non-empty-`run()` arming tripwire UN-TRIPPED.
- **`@xokodon430/jsclamp` SEIZURE HOLDS at the second read:** packument `200`, roster frozen `[0.0.0-stage, 1.0.2, 1.0.3]`, `modified 13:42:47Z` unchanged, `maintainers = npm-support`, `POST /v1/query` STILL `{}` = queue-only paper `≈9 h` after enforcement ran. No `1.0.4+` re-registration.
- **GHSA clock at `≈7 h`:** row `20433` STILL `aliases None`, `modified` frozen `07:15:08Z`, `≈7 h` after `GHSA-6cfx` printed `09:31:47Z` = THE GHSA CAN PRINT AND THE ROW STILL STAYS BLIND, second reading on the ledger's hottest name.
- **Queue:** `#1837` STILL `open`/`closed_at None` `≈3 h 40 m` = the jsclamp row-mint horizon has NOT fired; the seized clone's only world record remains the filing.
- **Watches:** `#1837` `closed_at`; PE host per-read (dark 3); fronts per-read; `1.0.12+`/non-empty `run()`; `20433` `aliases` flip; further relaunch scopes (staging URLs = the tripwire).
