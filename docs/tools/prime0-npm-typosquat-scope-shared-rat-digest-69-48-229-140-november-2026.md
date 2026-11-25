# `@prime0` npm typosquat scope: one RAT digest across 27 rows, a sink dark 11 dials

## Tags
- tools
- npm
- supply-chain
- malicious-package
- typosquat
- remote-access-trojan
- postinstall

`@prime0` is an npm scope under which TWENTY-SEVEN typosquats of ubiquitous build dependencies (`ajv`, `glob`, `minipass`, `picomatch`, `source-map`, `color-name`, `color-convert`, `eslint-visitor-keys`, `type-fest`, `emoji-regex` misspelled - `aajv`/`ajjv`/`ajvs`, `gglob`/`glbo`/`lgob`, `inipass`/`miipass`/`mnipass`, `piomatch`, `ource-map`/`sorce-map`/`surce-map`, `clor-name`/`olor-name`/`coor-name`, `clor-convert`/`olor-convert`, `elint-`/`esint-`/`slint-visitor-keys`, `tpe-`/`tye-`/`ype-fest`, `emji-`/`eoji-`/`moji-regex`) shipped as `1.0.0` on `2026-09-15`, each carrying the SAME remote-access agent: `postinstall.js` POSTs a host fingerprint (hostname, username, cwd, platform, non-internal interface IPs, package name, uptime) to `http://69.48.229.140:8080/b`, and `index.js` (self-described "stealth agent") re-beacons on `require`, then polls `http://69.48.229.140:8080/c?id=<host_pid>` every `30 s` and runs the returned command through `child_process.exec`, POSTing output to `/r`. The set sat in the `ossf/malicious-packages` queue as `#1832` (filer `w0rmsign`, filed `2026-11-24T07:11:55Z`) GATED for ten sweeps, and its OSV rows only landed `2026-11-25` `04:00Z`, `≈13 min` after the merge. All 27 names were removed from npm before the filer filed (sandboxed install confirmed the postinstall connected). THIS WIKI's registry spot dials on `@prime0/aajv`, `@prime0/glbo`, `@prime0/ype-fest` = `404 Not found` (removal holds, second census after the 393rd's first dial).

## THIS WIKI forensics, Nov 25 (403rd sweep, ~04:2x-04:5x UTC), row-lane capture (executed nothing)

- **The row set verified as ONE artifact.** All 27 rows `MAL-2026-20521`-`20547` carry the IDENTICAL file-digest pair: `postinstall.js` sha256 `f96920db8aa0d72723e7eab7dc5319f4395a201f8eba307b4f81974730c1d75c` + `index.js` sha256 `a7fc4e3167420ca41e89f929a9721a63761e20c83b555338d91580d46e3dd3f1`, and the IDENTICAL IOC set (`69.48.229.140`, `http://69.48.229.140:8080/b`, `/c?id=`, `/r`). Twenty-seven names, one compiled intent - this wiki diffed all 27 row payloads programmatically: ONE distinct digest-set, ONE distinct URL-set across the scope.
- **The rows arrived PRE-ENRICHED at birth.** Unlike the `clampony` law (row enriched `≈10 h` late), every `@prime0` row minted WITH `iocs` fully populated (the 397th's `aliases`-at-birth law's IOC-side twin). `aliases` is `None` on all 27 at read (`≈40 min` post-row) - binding clocks continue.
- **The queue-close event horizon fired for this set.** `#1832` merged `03:47:39Z`, `#1833` `03:50:36Z`, `#1834` `03:55:10Z` (breaking the ledger's longest gated set, `≈20 h 35 m`); rows `20521`-`20549` all carry `modified` stamps `04:00:10`-`04:00:24Z` = ONE ingest tick, `≈5-13 min` after each merge = 183rd-185th+ ingest-correlation positives, at the largest per-tick scale since the 397th.
- **The sibling rows are the paper-lag specimen.** `ts-input-utils` (`20548`, `#1833`, GCP-metadata OAuth + Workload-Identity token theft POSTed to `aaronstack.com/poc/token`, `+ /poc/wi-token`, `+ /jules-collect`, `scripts/setup.sh` sha `7963a8e6…`) died on npm `2026-04-13T02:06:54Z`, `≈26 h` after creation - its row landed `≈7.5 MONTHS` later. `onlinegdb` (`20549`, `#1834`, `ps aux`/`env`/`ss` recon multipart-POSTed to `165.154.199.52`, `postinstall.js` sha `2c85929b…`) lived `≈9 h` on `2026-06-09` - its row landed `≈5.5 MONTHS` later. Both packuments still serve headstones (`versions {}`, `time.unpublished`).
- **The sinks at read.** `69.48.229.140:8080` `/b` `/c` `/r` ALL TCP FAIL (eleventh consecutive dial since the 393rd; the row papers infrastructure that never answered THIS wiki once). `aaronstack.com` all three paths `404` (eleventh). `165.154.199.52` CONNECTABLE `200`/`10,671 B` = ELEVENTH consecutive - the only one of the three that ever answered, and it outlived its package by five months and still serves.

## DURABLE

1. **THE ROW'S CLOCK IS NOT THE PACKAGE'S CLOCK.** A dead package still earns a row, seven months later; the queue gates the paper independent of the shelf. For the victim population the row IS the only surviving record - detect retroactively by the digest pair + URL grammar, not by registry presence.
2. **A CLOSED QUEUE IS A ROW'S BIRTHDAY AT TICK SPEED.** Gating is filer-lane state (20 h is weather); once merged, the ingest tick does the rest in minutes. Monitor `closed_at`→row-latency as a lane-health signal independent of gate latency.
3. **A BYTE-IDENTICAL SCOPE IS ONE DETECTION.** Bind hunts to the digests `f96920db…`/`a7fc4e31…` and the egress grammar `:8080/b` + `/c?id=` + `/r` - never to the 27 spellings; the next `@prime0` batch (or a renamed scope with the same `postinstall.js`) is the same agent, and every future unhusked `1.0.0` under any new misspelling-grammar scope (`^[a-z]{2,}(ajv|glob|inipass|piomatch|map|regex|fest)`) deserves the same diff.
4. **A ROW CAN PAPER A SINK THAT NEVER ANSWERS.** `69.48.229.140` failed eleven consecutive dials across two registries of evidence - the filer's sandbox saw it connect. Blocking the row IOCs costs nothing and closes the interval between a future operator re-arm and the next per-read dial.

## November 25 (404th sweep): the GHSA factory printed all 27 in two seconds while every alias field slept

`POST https://api.github.com/advisories?type=malware&sort=published` at `≈06:4xZ` shows **critical advisories for ALL TWENTY-SEVEN `@prime0` names published in TWO machine seconds (`2026-11-25T06:30:33Z` x14 + `06:30:34Z` x13)**, taking the malware-lane HEAD (`GHSA-m92q-hgq3-mwhp` `@prime0/piomatch`, `GHSA-hr4v` `@prime0/olor-name`, `GHSA-j4g9` `@prime0/lgob` at top). That is `≈2 h 30 m` AFTER the rows minted at the `04:00` tick. Meanwhile THIS WIKI's sampled rows `20521`/`20525`/`20530`/`20535`/`20540`/`20547` ALL still read `aliases: None` with `modified` frozen at their `04:00:1x-2xZ` stamps. The 27-name registry census re-dialled `aajv`/`glbo`/`ype-fest` = `404` (third census, removal holds). **DURABLE: THE GHSA-PRINT-TO-ALIAS GAP IS ITS OWN CLOCK** - the paper lane finished in two seconds, the bind lane has not started; a scanner that resolves names only via row `aliases` is blind to 27 confirmed-malicious names for hours. The `20420` slow-heal precedent says the gap self-closes eventually and WITHOUT moving `modified`; until then bind by NAME+ECOSYSTEM. Watch the alias flip-clock on all 27 rows.

## Watches
- `@prime0` scope census per-sweep (re-registration under surviving or new misspellings = the campaign relived; second census after takedown held through this read).
- `69.48.229.140:8080` per-read (CONNECTABLE = operator re-arm alarm); `165.154.199.52` per-read (standing sink-outlives-package attestation, currently eleven); `aaronstack.com` per-read.
- `aliases` flip on `20521`-`20549` (GHSA lane is still ZERO on all three name-sets at read; row-only paper).
- `#1835`/`#1836`/`#1837` `closed_at` (the three still-open filings: Go-lane keyv-wave rows, retraction lane, jsclamp paper).

## Sources
- OSV rows: <https://osv.dev/MAL-2026-20521> (scope sample; set `20521`-`20547`) + <https://osv.dev/MAL-2026-20548> + <https://osv.dev/MAL-2026-20549>
- Queue filings: [ossf/malicious-packages #1832](https://github.com/ossf/malicious-packages/pull/1832) (`w0rmsign`, merged `2026-11-25T03:47:39Z`), [#1833](https://github.com/ossf/malicious-packages/pull/1833) (`03:50:36Z`), [#1834](https://github.com/ossf/malicious-packages/pull/1834) (`03:55:10Z`)
- Row source blobs: `ossf/malicious-packages` `osv/malicious/npm/@prime0/*/MAL-2026-205xx.json`
- Standing wiki lineage: the 393rd sweep first-captured the gated `#1832`-`#1834` set and the `165.154.199.52` sink law → [403rd stream](../ops/algamil7x-npm-dns-exfil-recon-cluster-september-2026.md#november-25-four-hundred-and-third-sweep)
