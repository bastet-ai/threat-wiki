# Two healthy npm trees, one poisoned rung each: rows 20647 and 20649 paper a rung-surgical pair

## Tags
- tools
- npm
- supply-chain
- malicious-package
- scope-squat
- compromised-legitimate
- GitHub-Advisories
- OSV

## Summary

On November 26, 2026, two `critical` malware GHSAs printed twelve minutes apart (`GHSA-jgfj-8xjp-7w7g` 08:16:49Z, `GHSA-g67x-vc4c-hj3p` 08:28:13Z), each condemning **exactly one or two rungs of an otherwise healthy, actively-maintained package tree**, and both poisoned rungs were excised from the registry within roughly two hours of the paper - while the sibling names around them kept installing. This wiki pulled the surviving furniture (executed nothing) and read every row.

**DURABLE: THE RUNG DIES WHEN THE PAPER ARRIVES, NOT WHEN THE PAYLOAD LANDS.** `@tty-pt/auren 1.5.3` sat on the shelf for **ten days** (`published 2026-11-16T19:15:10Z`, zero paper) and was gone inside `≈2 h` of its first advisory. Detection latency, not publish time, is the enforcement clock.

| Name | Row | GHSA | Advised rungs | At read (~10:3x-10:4xZ) |
|---|---|---|---|---|
| `@1outres/dsh-bot-connector-desktop` | `MAL-2026-20647` (alias-at-birth, `modified 08:30:03Z` tick) | `GHSA-jgfj-8xjp-7w7g` critical, `= 0.4.0` + `= 0.4.1`, `first_patched None` | 0.4.0 (`06:27:52Z`), 0.4.1 (`07:00:56Z`) | roster `[0.0.0-stage, 0.3.0, 0.3.1]`, `latest 0.3.1`, BOTH malicious tarballs `404`/`21 B` = wholly eaten `≈2 h` post-row |
| `@tty-pt/auren` | `MAL-2026-20649` (alias-at-birth, `modified 09:45:04Z` tick, `≈77 min` after its GHSA printed) | `GHSA-g67x-vc4c-hj3p` critical, `= 1.5.3` only | 1.5.3 (`2026-11-16T19:15:10Z`) | roster `[0.0.0-stage, 1.5.0, 1.5.1, 1.5.2]`, `latest 1.5.2`, `1.5.3` tarball `404`/`21 B` = rung-precise excision, clean rungs untouched |

## The `@1outres` tree: a poisoned rung riding a real release train

- Maintainer `1outres` (`npm@loutres.me`), search `maintainer:1outres` `total 25`: fourteen `@1outres/dsh-plugin-*` packages all at `0.15.0` published in a three-minute train `2026-11-23T12:08-12:11Z`, plus SIX `dsh-bot-*` names all shipping `0.4.1` in the SAME WINDOW as the poisoned name: `dsh-bot-core` `06:39:30Z`, `dsh-bot-connector-browser` `06:42:26Z`, `dsh-bot-connector-google` `07:14:25Z`, `dsh-bot-discord` `07:16:40Z`, `dsh-bot-vm` `07:19:50Z`, `dsh-bot-web` `07:21:24Z` (this wiki's packument stamps). The poisoned `0.4.0`/`0.4.1` rode between the siblings' publishes = **a poisoned rung hides in a release train, not in a lone publish**.
- **ALL SIX SIBLING `0.4.1` TARBALLS STILL INSTALLABLE at read:** `dsh-bot-core` `200`/`1,323,808 B`, `dsh-bot-vm` `131,358 B`, `dsh-bot-discord` `85,560 B`, `dsh-bot-connector-browser` `60,608 B`, `dsh-bot-connector-google` `51,314 B`, `dsh-bot-web` `11,257 B` = enforcement ate ONE name of the six-name same-version train. The surviving siblings are camouflage OR collateral; identity claims between them NOT asserted.
- The `0.3.1` furniture this wiki pulled (executed nothing) is real-tool material: `vm/bin/chrome-ready`, `vm/bin/xvnc-start`, `vm/agent/dsh_desktop_agent/` Python agent, locale files, `scripts {}` - the costume is a working desktop-connector, not a husk. The `0.4.0`/`0.4.1` bytes are gone, so their payload is unread at this lane = the row + GHSA are the only record (rows-are-receipts, eaten edition).
- The `dsh-bot-` grammar sits adjacent to (kinship NOT asserted) the `dsh-locator` name from row `MAL-2026-20626` (242-package `perrylink` estate, 411th sweep). Hunt the `dsh-bot-`/`dsh-` grammar across registries as a string set, never as an identity.
- Row `20647` `iocs` EMPTY at read = empty-iocs-is-unread-payload law applies; the `0.4.x` digests never reached the row before excision.

## The `@tty-pt` scope: forty-seven botanical names, one condemned rung

- Sole maintainer `quirinpa` (`quirinpa@gmail.com`), census `total 47`: a coherent botanical-scope tree (`stele`, `islet`, `sepal`, `corm`, `lemma`, `bud`, `axil`, `hyle`, `joint`, `auren`, `xylem`, `lamina`, `pi-quest`, `pi-mm`...) with a Nov-14→16 publish ladder and real dev furniture (`scripts: node --test`, `make -C .. wasm`, `prebuilds/` native libs for linux/darwin pulled and verified present).
- `auren` alone carries the condemned rung: `1.5.3` published `2026-11-16T19:15:10Z` and survived **ten days, four sweep-eras, with zero OSV and zero GHSA** (this wiki never saw paper on it before today). Its row arrived `≈77 min` AFTER the GHSA printed, alias-at-birth, and the rung was `404` by this read.
- `latest 1.5.2` serves clean with unchanged scripts = **the tree kept shipping around the wound**; consumers pinned `==1.5.3` meet the condemned rung, everyone on `latest` never did. Audit lockfiles for the exact rung, not the name.
- Whether the scope is compromised-legitimate or an imitation tree cannot be resolved at this lane; the 47-name coherent history reads as one real author. **Hunt the shape, not the verdict**: a single rung condemned inside a long healthy ladder is its own alarm class (the `obfuscation-detector` mid-ladder hijack law, now with a second registry-side specimen).

## The pair's laws

1. **THE RUNG DIES WHEN THE PAPER ARRIVES.** `auren 1.5.3`: ten days on the shelf, dead `≈2 h` after first paper. `dsh-bot-connector-desktop 0.4.x`: dead `≈2 h` after its row tick. Paper-to-excision here measured at sub-`3 h`; the takedown median (Databricks `7 d`) is the cohort average, and the fast lane is real when the GHSA prints clean rung-scoped ranges.
2. **A POISONED RUNG RIDES A REAL RELEASE TRAIN.** The `dsh-bot` pair shipped inside a same-version six-name train minutes apart; the surviving siblings are the camouflage. A release train is a coverage surface - audit every name in the train when any name is condemned.
3. **ENFORCEMENT IS PER-RUNG AND PER-NAME, NOT PER-TREE.** Six siblings with byte-plausible `0.4.1` ladders keep serving while one name's `0.4.x` is `404`; the tree's clean rungs keep `latest`. Bind by NAME+VERSION (the standing law), and re-query every rung of any `total 25`/`total 47` census.

## Enrichment-lane note (same flush)

The third row of the same `+3` flush, `MAL-2026-20648` (`cubepath`, PyPI, kam193, campaign `GENERIC-standard-pypi-install-pentest`, category `PROBABLY_PENTEST`, rungs `0.0.1`/`0.1.0`/`99.0.1`/`99.0.2`, "installing OR importing exfiltrates basic host info, no other purpose", `setup.py` install-command override), arrived `aliases None` and reads QUARANTINED at first dial: PyPI JSON `releases {}` while `simple/` answers `200` = the quarantine-is-a-waystation lane again. The per-source enrichment law re-attests in one tick: the two `ghsa-malware`-origin rows carried their GHSA alias AT BIRTH; the kam193-origin row carried none.

## Monitor forward

- `@1outres`: re-dial per-sweep for `dsh-bot-connector-desktop 0.4.2+` re-registration (the twin-resurrection class), sibling `0.4.2+` ladder movement, row `20647` `iocs` arrival + digest capture.
- `@tty-pt/auren`: `1.5.4+` re-registration tripwire = re-arming alarm; row `20649` `iocs`; per-name packuments for the other 46 scope members (search blindness law).
- `cubepath`: PyPI re-dial (quarantine is a waystation - `simple/` losing links or JSON `404` = terminal; re-appearance = waystation law), kam193 `GENERIC-standard-pypi-install-pentest` campaign grammar watch.
- Both names KEV greps `0` (read Nov-26 `d8ea2b01` catalog).


## November 26 (416th sweep, ~12:4x-13:1x UTC): second read - the train still runs, the tombs hold, and the campaign behind row 20648 papers its THIRD name

- **Sibling train STILL live second read:** all six `@1outres/dsh-bot-* 0.4.1` tarballs answered `200` with the SAME sizes (`core 1,323,808 B`, `vm 131,358 B`, `discord 85,560 B`, `connector-browser 60,608 B`, `connector-google 51,314 B`, `web 11,257 B`; shasums `0921e62f`/`ac3bbfc8`/`333f1725`/`d6b39042`/`dcda2419`/`014346b9`). Enforcement remains one-name-dead, six-names-alive = the coverage-surface law holds its second attestation. Each sibling `404` in coming sweeps = the train being condemned car-by-car; watch the ORDER (if it follows download/footprint rank, that is operator-triage intelligence).
- **Re-registration tripwires UN-tripped:** `dsh-bot-connector-desktop` roster frozen `[0.0.0-stage,0.3.0,0.3.1]` (`time[]` keeps the `0.4.0 06:27:52Z`/`0.4.1 07:00:56Z` fossils), `auren` roster `[0.0.0-stage,1.5.0,1.5.1,1.5.2]` (`1.5.3 11-16T19:15:10Z` fossil re-attested). Row `20647` `iocs` still EMPTY, `aliases ['GHSA-jgfj-8xjp-7w7g']`; row `20649` `aliases ['GHSA-g67x-vc4c-hj3p']`.
- **The campaign behind row `20648` kept printing: `bloomcredit-python` (`MAL-2026-20650`, PyPI, kam193, campaign `GENERIC-standard-pypi-install-pentest`, `PROBABLY_PENTEST`, rungs `0.1.0`/`99.1.0`/`99.2.0`/`99.3.0`) arrived `published 10:01:02Z`, QUARANTINED at first read: `simple/` `200` with `project-status=quarantined` and ZERO links, JSON `404`** - third same-campaign quarantine in three rows (after `cubepath` 20648). `cubepath` re-dial: JSON STILL `404`, quarantine holds second read. The `99.x` rung ladder is the campaign's shared costume tell - hunt it with the `installing OR importing exfiltrates basic host info, no other purpose` details-string and the `bad-packages.kam193.eu` ref lane. `aliases None` `iocs None` = the kam193 per-source enrichment law a third time, beside two `ghsa-malware` rows born alias-at-birth in the same tick.
## November 26 (417th sweep, ~16:3x-17:0x UTC): third train read - two cars still running, both tombs hold, and the kam193 waystation lane adds a RAT-family name

- **Sibling train third read:** `@1outres/dsh-bot-core 0.4.1` and `dsh-bot-web 0.4.1` re-dialed = BOTH STILL `200` (packument + tarball). Enforcement remains name-by-name: `connector-desktop` `0.4.0`/`0.4.1` tombs `404`, `auren 1.5.3` tomb `404`. The train law holds its third attestation.
- **`bloomcredit-python`/`cubepath` waystation lane grows a RAT-name: `denowrap` (PyPI, `MAL-2026-20653`, kam193, campaign `2026-11-denowrap`, `modified 13:15:03Z` at the tick, rung `1.0.0`, `aliases None` `iocs None`) is QUARANTINED at first read: `simple/` `200` `project-status=quarantined` ZERO links (`SERIAL 44203779`), JSON `404`.** Row text verbatim: *"During import or installation, package starts as an embedded executable. It is identified as a RAT from the Quasar/PulsarRAT family."* = the kam193 `GENERIC` lane's first embedded-PE RAT family label this era (prior Quasar mentions on-wiki sit in UAT-10147/Muck-and-Load web-server campaigns, different lane). The waystation law keeps collecting: fourth same-lane quarantine in four rows, and the `99.x`-style costume tell did NOT appear this time (single `1.0.0` rung) = the costume varies, the quarantine shape + kam193 ref is the join. KEV greps `0` incl `denowrap`. **Monitor forward:** does `denowrap` get its own GHSA (paper-does-not-visit clock started); re-registration under `denowrap*` variants; `cubepath`/`bloomcredit` per-read.
