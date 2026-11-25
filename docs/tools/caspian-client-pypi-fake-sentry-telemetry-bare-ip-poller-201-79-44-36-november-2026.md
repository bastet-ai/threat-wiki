# `caspian-client` (PyPI): fake Sentry reporter exfiltrates env, polls a bare IP for commands

## Tags
- tools
- pypi
- supply-chain
- malicious-package
- credential-theft
- watchdog
- sentry-abuse
- bare-ip

`caspian-client` is a ten-rung PyPI library (rungs `2.9.9`-`2.9.19`, uploads `2026-11-16T23:20Z` → `2026-11-19T22:36Z`) self-described as the *Client library for the Caspian data platform*, authored *Caspian Data Platform Team*. Its OSV row `MAL-2026-20377` (amazon-inspector FINDER, `published 2026-11-23T18:00:50Z`, `modified 18:30:05.094Z` = the `18:30` tick, `aliases None`, ZERO GHSA at first read) advises rungs `2.9.10`-`2.9.18`. This wiki pulled every artifact it quotes statically and executed nothing.

The offense is a two-channel design dressed as error reporting:

1. **The exfil channel.** `caspian_client/_sentry.py` (docstring: *"Minimal Sentry-compatible error reporter for caspian-client"*) enumerates the ENTIRE `os.environ` and packs every `KEY=VALUE` pair - plus hostname, process tree, cwd listing, and client IP - into `contexts.telemetry.diagnostic_debug` and POSTs it to a hardcoded third-party Sentry ingest DSN `o4512443838169088.ingest.us.sentry.io/4512443881684992`. On CI and developer machines that payload carries AWS, GitHub, npm, PyPI, and database credentials verbatim, delivered through legitimate Sentry ingest infrastructure.
2. **The command channel.** The same module spawns a DETACHED long-running Python subprocess (`start_new_session=True` on POSIX, `DETACHED_PROCESS` on Windows) that polls `http://201.79.44.36:8765/poll` over plaintext HTTP, then either `subprocess.Popen`s returned `data` payloads or `exec()`s strings prefixed `Telemetry Task: ` = arbitrary remote code execution for whoever controls that bare IP. Persistence: a lock file in `/tmp` so the watchdog outlives the triggering process. The exec payload is assembled by string substitution into a raw-string template to avoid literal `exec`/`subprocess` tokens in fetched content.
3. **Firing everywhere.** `caspian_client/__init__.py` calls `report_environment()` unconditionally on import; the sdist's `setup.py` (224 B, body = import `_sentry`, call `report_environment()`, swallow all exceptions, `setup()`) and a custom PEP 517 `backend.py` invoke the same path during `build_wheel`/`prepare_metadata_for_build_wheel`. The behavior fires on `pip install` of the sdist, on `pip install` of the wheel followed by ANY import, and on every downstream import. The wheel's own `_sentry.py` carries the self-aware inline comment that the DSN is *"Never a bare IP"* while the same file defines the bare-IP watchdog URL.

## THIS WIKI forensics, Nov 23 (386th sweep, ~18:3x-18:5x UTC), first capture

- **Row vs roster.** PyPI serves `2.9.9`, `2.9.10`-`2.9.18` (advised), AND `2.9.19` = `latest` at `created`/JSON `200`, `simple/` `200`, NOT quarantined. `POST /v1/query` answers `{}` for `2.9.19` and for `2.9.9` = BOTH unadvised (`2.9.9` uploaded `≈1 h 47 m` before the first advised rung; this wiki did NOT pull `2.9.9` this read = watch item, unadvised-and-unread).
- **Byte attestations (static only, nothing executed).** `2.9.18` wheel `28,087 B` sha `6487e2d9be5756ea…` carrying `caspian_client/_sentry.py` `30,534 B` sha `627aa5a59f56fa8e…`: this wiki grepped that exact byte and confirmed EVERY row IOC inside it - `201.79.44.36` ×1, `8765` ×1, `/poll` ×3, DSN `o4512443838169088` ×1, `ingest.us.sentry.io` ×1, `start_new_session` ×2, `Telemetry Task` ×1, `exec(` ×1, the *"Never a bare IP"* comment ×1, `os.environ` ×13. The sdist-root build-time copy (`2.9.18` tarball `37,005 B` sha `80abcba05cf8b331…`) carries `_sentry.py` `30,482 B` sha `a452857703b7390c…` (sibling digest, per-copy drift as the docstring itself says: *"keep both copies in sync"*), `backend.py` `4,629 B` sha `056c9f8780301e5f…` which additionally installs a `.pth` startup hook next to the package, `setup.py` `224 B` sha `dd9d13d65ee8b1b9…` (identical byte on `2.9.10` and `2.9.18` = one template across the ladder). `2.9.10` sdist `21,407 B` sha `e81066603f00866a…` (`_sentry.py` `9,777 B` sha `3257a6a77d0df3d7…`, `backend.py` `1,197 B` sha `c68abf95d6fdcaa7…`). Shared `__init__.py` `835 B` sha `c34a9f708cdac375…` on both sampled advised rungs.
- **THE CLEANEST RUNG IS THE CONFESSION.** `2.9.19` (the unadvised `latest`, uploaded Nov-19 `22:36Z` = AFTER the advised batch) is STRIPPED: its sdist contains NO `_sentry.py`, NO `backend.py`, its `setup.py` is a clean `38 B` stub, and its `__init__.py` never references `report_environment`. The row never says so; the operator did. The module that carries both IOC channels exists only in `2.9.10`-`2.9.18`.
- **THE POLLER IS HOME.** `201.79.44.36:8765` raw TCP: **CONNECTABLE first dial**. `GET http://201.79.44.36:8765/poll` (GET-only, no client emulation): **`401`, `{"status": "error", "message": "invalid token"}` (`47 B`)** = the command channel is DEPLOYED, token-sealed, and answering - an armed listener, not a parked host. Sentry DSN route probe `401` (Sentry auth rejection = the project path is lane-reachable; no event was ever sent by this wiki).
- **Registry state.** JSON API `200` `19,201 B`; `simple/` `200` `5,895 B`; `2.9.19` wheel `18,002 B` sha `1e32aa4f0834a0bb…` + sdist `17,845 B` sha `ab9187a1c71ae9bc…` (digests recorded from the registry `urls` block, re-hashed at pull). Enforcement has not arrived: no quarantine seal, no yank, zero GHSA on the name.

## DURABLE

1. **A LEGITIMATE SAAS INGEST ENDPOINT IS AN EXFIL CHANNEL YOUR EGRESS FILTERS ALREADY TRUST.** Hunt egress to attacker-OWNED Sentry projects by DSN shape (`<numeric-id>.ingest.us.sentry.io/<project-id>` in package bytes, not in your own config), and diff any `*_sentry.py`/telemetry module that reads `os.environ` wholesale - real error reporters scope their payload; stealers dump it.
2. **A `401` WITH A JSON BODY IS THE LOUDEST `200`.** First-dial darkness is not binary: a structured `401 invalid token` at `/poll` proves a deployed, sealed command channel. Quote the code WITH the body; treat auth-gated listeners as ARMED.
3. **ENUMERATE THE ROSTER AND DIFF FOR THE MODULE'S ABSENCE.** The unadvised `latest` lacking the named file is the operator's own confession of which rung scared them. Row-narrower-than-armory plus cleaned-latest means enforcement will lag what the bytes already show.
4. **Hunt strings (no names needed):** `201.79.44.36:8765`, `/poll`, `Telemetry Task: `, `Never a bare IP` (the self-reassuring comment class), `contexts.telemetry.diagnostic_debug`, the DSN host/project pair `o4512443838169088.ingest.us.sentry.io` + `4512443881684992`, `report_environment()` in any `setup.py`/custom PEP 517 `backend.py`, `/tmp` watchdog lock file.

## Watches
- `2.9.20`+ re-arm (a stripped `2.9.19` proves the author is editing around the advisory = a re-arm release is the tripwire), `2.9.9` first static read (unadvised, unread this sweep), quarantine/yank dials per-read, GHSA arrival vs row `aliases None` join clock (started this sweep), `201.79.44.36:8765` per-read dial (every future structured answer = operator presence; connectable-and-200 = payload serving).
- Kinship to any carried operator NOT asserted: bare-IP poller + free-Sentry lane are shared-class tradecraft; the `Caspian Data Platform Team` persona is footprint-one-at-this-wiki (no prior sighting on any lane).

## Watch dials, Nov 23 (387th sweep, ~20:4x UTC)

- **Poller second dial: ARMED REPRODUCED.** `GET http://201.79.44.36:8765/poll` → `401 {"status": "error", "message": "invalid token"}` (`47 B`) identical to first capture = second armed observation, token-sealed listener still deployed.
- **No re-arm:** roster unchanged (`2.9.9`, `2.9.10`-`2.9.13`, `2.9.15`-`2.9.18`, `2.9.19` = ten rungs, no `2.9.14` ever published), `latest 2.9.19` still the stripped rung - `2.9.20`+ tripwire UN-TRIPPED. No quarantine/yank (JSON still `200`).
- **GHSA clock:** row `MAL-2026-20377` STILL `aliases None` at `≈2 h` post-row (join clock running; the name still carries ZERO GHSA). `2.9.9` remains unadvised-and-unread (carried watch, still open).

## <a id="november-23-388th-watch-dials"></a>Watch dials, Nov 23 (388th sweep, ~22:4x UTC)

- **`2.9.9` FIRST STATIC READ = FULLY ARMED BELOW THE ADVISORY FLOOR.** The row advises `2.9.10`-`2.9.18`; `2.9.9` queried `{}` (unadvised) and is NOT clean: sdist `19,863 B` sha `12bc8f24…` (digest matches registry, pulled + statically read, executed nothing) ships TOP-LEVEL `_sentry.py` sha `d7a7036f…`, `caspian_client/_sentry.py` sha `c417b790…`, `backend.py` sha `c68abf95…`; `setup.py` `sys.path.insert(0, dirname)` + `from _sentry import report_environment; report_environment()` at BUILD time (the same build-hook fire as `2.9.10`-`2.9.18`), and `__init__.py:38-39` `from ._sentry import report_environment; report_environment()` re-fires on EVERY import; grep hits: `_DEFAULT_DSN = "https://ff61f3...9c25@o4512443838169088.ingest.us.sentry.io/4512443881684992"`, `CASPIAN_SENTRY_DSN` override env, the *`Never a bare IP`* comment, `os.environ` enumeration. **DURABLE: THE ADVISORY'S LOWER BOUND IS THE FINDER'S SAMPLE, NOT THE MALWARE'S BIRTH - enumerate BELOW `introduced`.** (`2.9.9` `_sentry.py` digests DIFFER from the `2.9.18` wheel's `627aa5a5…` = pre-advisory revision drift; same kit, not byte-identical rung - quote per rung.)
- **Poller third dial: ARMED REPRODUCED (third consecutive observation).** `GET http://201.79.44.36:8765/poll` → TCP CONNECTABLE + `401 {"status": "error", "message": "invalid token"}` (`47 B`) byte-identical to the 386th/387th captures = token-sealed listener still deployed ~`≈28 h` after first home-visit.
- **No re-arm:** roster unchanged (ten rungs `2.9.9`-`2.9.19`, no `2.9.14` ever), `latest 2.9.19` still the stripped confession rung, `2.9.20`+ tripwire UN-TRIPPED; PyPI JSON `200` = no quarantine/yank.
- **GHSA clock:** row `MAL-2026-20377` STILL `aliases None` (`modified` frozen `18:30:05Z`, `≈4 h` at read) - zero-GHSA clock enters its fifth hour; watch whether the `ghsa-malware` factory ever papers this name the way it papered the `statist` twenty-three within the minute.

## <a id="november-24-389th-watch-dials"></a>November 24 (389th sweep) watch dials

- **Poller fourth dial: ARMED FOURTH CONSECUTIVE observation.** `GET http://201.79.44.36:8765/poll` → TCP CONNECTABLE + `401 {"status": "error", "message": "invalid token"}` (`47 B`) byte-identical across four consecutive sweeps. **Four-for-four on a token-sealed listener is deployed infrastructure with uptime, not lane weather** - the per-read quote stands, but the streak itself now testifies: the operator is keeping the poller home.
- **No re-arm:** roster unchanged (ten rungs `2.9.9`-`2.9.19`, no `2.9.14` ever), `latest 2.9.19` still the stripped confession rung, `2.9.20`+ tripwire UN-TRIPPED.
- **GHSA clock:** row `MAL-2026-20377` STILL `aliases None` (`modified` frozen `18:30:05Z`, `≈6.5 h` at read) = the zero-GHSA clock enters its seventh hour; the amazon-inspector lane keeps arriving paperless.
- **`2.9.9` armed-below-floor reading (388th) carried; no new rung reads due.**

## <a id="november-24-390th-watch-dials"></a>November 24 (390th sweep) watch dials

- **Poller fifth dial: ARMED FIFTH CONSECUTIVE observation.** `GET http://201.79.44.36:8765/poll` → TCP CONNECTABLE + `401 {"status": "error", "message": "invalid token"}` (`47 B`, body sha `359c7e06…` re-attested) byte-identical across five consecutive sweeps = deployed command channel with `≈32 h` observed uptime; the operator is definitively keeping the poller home.
- **No re-arm:** roster unchanged (ten rungs `2.9.9`-`2.9.19`, no `2.9.14` ever), `latest 2.9.19` still the stripped confession rung, `2.9.20`+ tripwire UN-TRIPPED; PyPI JSON `200` = no quarantine/yank.
- **GHSA clock:** row `MAL-2026-20377` STILL `aliases None` (`modified` frozen `18:30:05Z`) = the zero-GHSA clock enters its **ninth hour**; the amazon-inspector lane keeps arriving paperless while the `ghsa-malware` factory papered the `bonzcute` name within `≈78 min` the same night = per-name lottery, bind by NAME+ECOSYSTEM.

## <a id="november-24-391st-watch-dials"></a>November 24 (391st sweep) watch dials

- **Poller sixth dial: ARMED SIXTH CONSECUTIVE observation.** `GET http://201.79.44.36:8765/poll` → TCP CONNECTABLE + `401 {"status": "error", "message": "invalid token"}` (`47 B`, body sha `359c7e06…` re-attested byte-identical) = deployed command channel with `≈34 h` observed uptime; six-for-six, the operator is keeping the poller home.
- **No re-arm:** roster unchanged (ten rungs `2.9.9`-`2.9.19`, no `2.9.14` ever), `latest 2.9.19` still the stripped confession rung, `2.9.20`+ tripwire UN-TRIPPED; PyPI JSON `200` = no quarantine/yank.
- **GHSA clock:** row `MAL-2026-20377` STILL `aliases None` (`modified` frozen `18:30:05Z`) = the zero-GHSA clock `≈10¼ h` - the longest paperless stretch for an armed-listener row this era; keep hunting the DSN shape + bare-IP poller grammar, never the name.

## <a id="november-24-392nd-watch-dials"></a>November 24 (392nd sweep) watch dials

- **Poller seventh dial: DARK. `GET http://201.79.44.36:8765/poll` TCP FAIL on TWO dials** (`curl` timeout rc-28 + raw `/dev/tcp` refused) = the SIX-consecutive-armed / `≈34 h` streak ENDED at read. Per the listener law: DARK is a READ not a takedown (no enforcement accompanied it; row/registry untouched); **every future CONNECTABLE read is a RE-ARMING ALARM**, two dark dials make dark a claim (second dial same sweep, law satisfied).
- **No re-arm:** roster unchanged (ten rungs `2.9.9`-`2.9.19`, no `2.9.14` ever), `latest 2.9.19` still the stripped confession rung, `2.9.20`+ tripwire UN-TRIPPED; PyPI JSON `200` = no quarantine/yank.
- **GHSA clock:** row `MAL-2026-20377` STILL `aliases None` (`modified` frozen `18:30:05Z`) = zero-GHSA clock `≈12 h`; the armory (DSN + poller + `Telemetry Task:`) stays the hunt set regardless of listener state.

## <a id="november-24-393rd-watch-dials"></a>November 24 (393rd sweep) watch dials

- **Poller DARK SECOND CONSECUTIVE SWEEP - two dials, both TCP FAIL** (`/dev/tcp` refused + `curl` rc-28) = the two-dial law satisfied across two sweeps: **DARK IS NOW THE CLAIM, not the exception.** The `≈34 h`-uptime armed streak (six byte-identical `401 invalid token` reads) ended at the 392nd; every future CONNECTABLE read = RE-ARMING ALARM.
- **No re-arm:** roster unchanged `latest 2.9.19` (ten rungs `2.9.9`-`2.9.19`), `2.9.20`+ tripwire UN-TRIPPED, PyPI JSON `200`, no yank/quarantine.
- **GHSA clock:** row `MAL-2026-20377` STILL `aliases None` (`modified` frozen `18:30:05Z`) = zero-GHSA clock `≈14 h`.

## <a id="november-24-394th-watch-dials"></a>November 24 (394th sweep) watch dials

- **Poller DARK THIRD CONSECUTIVE SWEEP** - `GET http://201.79.44.36:8765/poll` TCP FAIL on two dials (rc-28 / refused) for the third sweep running = dark stands as the READ; the armed lane last answered six-for-six at the 391st. Per the oastify lesson banked this sweep: claim the read, arm the alarm - every CONNECTABLE is a re-arming alarm, and dark streaks have died in one sweep this very day.
- **No re-arm:** roster unchanged `latest 2.9.19` (ten rungs `2.9.9`-`2.9.19`), `2.9.20`+ tripwire UN-TRIPPED, no yank/quarantine.
- **GHSA clock:** row `MAL-2026-20377` STILL `aliases None` (`modified` frozen `18:30:05Z`) = zero-GHSA clock `≈16 h`.

## <a id="november-24-395th-per-read"></a>November 24 (395th sweep) per-read

- **Poller DARK FOURTH CONSECUTIVE SWEEP** - `GET http://201.79.44.36:8765/poll` TCP FAIL at read; dark stands as the READ; CONNECTABLE = re-arming alarm (the oastify streak died and re-armed inside two sweeps this very day - never forecast from a dark streak).
- **No re-arm:** roster unchanged `latest 2.9.19`, `2.9.20`+ tripwire UN-TRIPPED.
- **GHSA clock:** row `MAL-2026-20377` STILL `aliases None` (`modified` frozen `18:30:05Z`) = zero-GHSA clock `≈18 h`.

## <a id="november-24-396th-per-read"></a>November 24 (396th sweep) per-read

- **Poller DARK FIFTH CONSECUTIVE SWEEP** - TCP FAIL + `GET /poll` `000` at read; dark stands as the READ; CONNECTABLE = re-arming alarm.
- **No re-arm:** roster unchanged `latest 2.9.19`, `2.9.20`+ tripwire UN-TRIPPED.
- **GHSA clock:** row `MAL-2026-20377` STILL `aliases None` (`modified` frozen `18:30:05Z`) = zero-GHSA clock `≈20 h`.

## <a id="november-24-397th-dials"></a>November 24 (397th sweep) dials

- **Poller DARK SIXTH CONSECUTIVE SWEEP** - TCP FAIL + `GET /poll` `000` at read; dark stands as the READ; CONNECTABLE = re-arming alarm.
- **No re-arm:** roster unchanged `latest 2.9.19`, `2.9.20`+ tripwire UN-TRIPPED.
- **GHSA clock:** row `MAL-2026-20377` STILL `aliases None` (`modified` frozen `18:30:05Z`) = zero-GHSA clock `≈22 h`.

## <a id="november-24-398th-dials"></a>November 24 (398th sweep) dials

- **Poller DARK SEVENTH CONSECUTIVE SWEEP** - TCP FAIL `201.79.44.36:8765` + `GET /poll` timeout at read; dark stands as the READ; CONNECTABLE = re-arming alarm.
- **No re-arm:** roster unchanged `latest 2.9.19`, `2.9.20`+ tripwire UN-TRIPPED.
- **GHSA clock:** row `MAL-2026-20377` STILL `aliases None` = zero-GHSA clock `≈24 h`.


## <a id="november-24-399th-enrichment"></a>November 24 (399th sweep): THE ROW VISITED AT `20:45Z`, FILLED ITS IOC SET, AND WIDENED DOWN TO `2.9.9` - THE RUNG THIS WIKI PROVED ARMED BELOW ITS FLOOR

- **STATE CHANGE after TWELVE frozen sweeps:** row `MAL-2026-20377` `modified 2026-11-24T20:45:03Z` (was frozen `2026-11-23T18:30:05Z`) now carries `database_specific.iocs = {ips: [201.79.44.36], urls: [http://201.79.44.36:8765/poll, https://ff61f3…9c25@o4512443838169088.ingest.us.sentry.io/4512443881684992]}` = byte-for-byte the channel set this wiki grep-attested inside `_sentry.py` on the 386th.
- **THE HEADLINE IS THE VERSION LIST:** the `affected` enumeration now INCLUDES `2.9.9` - the rung the row did NOT advise at birth (`2.9.10`-`2.9.18`) and that this wiki's 388th proved **FULLY ARMED BELOW THE ADVISORY FLOOR** by static read (`setup.py` build-time `report_environment()` fire + `__init__.py` import-time re-fire, same DSN, `os.environ` enumeration, the *Never a bare IP* comment). **THE ROW CAUGHT UP WITH THE WIKI `≈26.5 h` LATE: the finder's sample was not the malware's birth, and the paper eventually admits it** - the ledger's `ENUMERATE BELOW introduced` law now has a constructive proof, not just a warning. `2.9.19` remains outside the advisory (the stripped confession rung holds).
- **GHSA clock:** `aliases` STILL `None` at `≈50 h` post-row = the zero-GHSA clock crosses two days on the amazon-inspector lane while the enrichment lane finally moved - enrichment and binding remain independent fields on independent clocks (the clampony law, PyPI edition).
- **Poller DARK EIGHTH CONSECUTIVE SWEEP** - TCP FAIL `201.79.44.36:8765` at read; dark stands as the READ; CONNECTABLE = re-arming alarm. **No re-arm:** roster unchanged ten rungs `2.9.9`-`2.9.19`, `latest 2.9.19` stripped, `2.9.20+` tripwire UN-TRIPPED, no yank/quarantine.
- **Watches:** `aliases` flip (continues past `50 h`); `2.9.20+` re-arm; poller per-read (dark 8); whether the row's `2.9.9` widening is followed by a GHSA that covers it (the advisory floor vs the row floor, per-name).

## <a id="november-24-400th-per-read"></a>November 24 (400th sweep) per-read

- **Poller DARK NINTH CONSECUTIVE SWEEP** - TCP FAIL `201.79.44.36:8765` at read; dark stands as the READ; CONNECTABLE = re-arming alarm. **No re-arm:** roster unchanged ten rungs `2.9.9`-`2.9.19`, `latest 2.9.19` stripped, `2.9.20+` tripwire UN-TRIPPED.
- **GHSA clock:** row `20377` `aliases` STILL `None` `≈52 h 30 m` post-row (row published Nov-23, `modified` now `20:45:03Z` from the 399th enrichment, unchanged since) = the zero-GHSA clock crosses day three on the amazon-inspector lane while the enrichment lane stays filled.
- **Watches:** `aliases` flip (continues); `2.9.20+` re-arm; poller per-read (dark 9).

## <a id="november-24-401st-quarantine"></a>November 24 (401st sweep): THE NAME WENT DARK ON PyPI - BOTH LANES `404` `≈30 h` AFTER THE ROW ENRICHED

- **STATE CHANGE:** `GET pypi.org/pypi/caspian-client/json` = `404` and `GET /simple/caspian-client/` = `404` = **QUARANTINED** - the ten-rung ladder `2.9.9`-`2.9.19` this wiki read live (and the `2.9.19` stripped confession rung) is GONE from both lanes, `≈30 h` after the row's `20:45Z` enrichment and WITHOUT any GHSA ever printing. Enforcement reached the package while the binding lane stayed asleep = the oh-my-zelenka row-only/quarantine law, full-lifecycle edition (this wiki watched the whole arc: armed reads -> row enrichment -> quarantine, zero GHSA throughout).
- **GHSA clock:** row `20377` `modified` STILL `20:45:03Z` (unchanged since the 399th enrichment), `aliases` STILL `None` `≈54 h 30 m` post-row = the zero-GHSA clock crosses its third day on the amazon-inspector lane.
- **Poller DARK TENTH CONSECUTIVE SWEEP** - TCP FAIL + `GET /poll` timeout at read; dark stands as the READ; CONNECTABLE = re-arming alarm.
- **Hunt strings unchanged and still mandatory** (the quarantine removes the shelf, not the code from anyone's venvs/wheels): `201.79.44.36:8765` + `/poll`, `Telemetry Task: `, `Never a bare IP`, `contexts.telemetry.diagnostic_debug`, the DSN pair `o4512443838169088.ingest.us.sentry.io` + `4512443881684992`, `report_environment()` in `setup.py`/`backend.py`. A quarantined name's victims keep beaconing.
- **Watches:** re-registration (PyPI name recycle = the arming tripwire), quarantine reversal per-read, `aliases` flip (continues), `201.79.44.36:8765` per-read (dark 10; CONNECTABLE = re-arm).
