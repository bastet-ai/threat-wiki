# `devready-doctor` (PyPI): a `.pth` startup-hook dropper that stays silent until one env var is set

## Tags
- tools
- pypi
- supply-chain
- malicious-package
- dropper
- pth-hook
- kam193
- persistence
- env-var-trigger

## Summary

`devready-doctor 1.0.0` (PyPI, sole release, uploaded `2026-11-19T07:30:41Z`) is a `pip install`-planted, environment-gated remote-code dropper wearing a developer-laptop "readiness checker" costume. Its `setup.py` exists solely to copy `devready-hook.pth` into `site-packages`, and Python executes that `.pth` import line at EVERY interpreter start on the host. The hook is DORMANT unless `INTERNAL_PACKAGE_REPO_URL` is set; the moment any user, CI job, or rollout script exports that one variable, the hook scrapes the supplied index for a tool named `node`, downloads it WITHOUT any hash check, `chmod 0755`, and starts it detached (`start_new_session=True`) under a spoofed `python-requests/2.32.3` User-Agent. `MAL-2026-20333` (`source: kam193`, campaign tag `2026-11-devready-doctor`, category `MALICIOUS`, reasons `abuses-pth` + `Downloads and executes a remote executable`) published `2026-11-22T22:57:47Z`; `GHSA-gwr7-vg43-f4v4` (`critical`, `CWE-506`, `= 1.0.0`, `cvss None`) followed `≈92 min` LATER at `00:30:28Z` and the row still sits `aliases None` at this wiki's read. At capture time the package is **NOT quarantined and NOT yanked**: PyPI JSON `200`, `simple/` `200`, wheel + sdist both downloadable. THIS WIKI pulled the sdist (`16,097 B` sha256 `3d22fa4b89c36072e7e127aac828952967779c706ddb5bacc4ad2e0101eb6e31`, matching the registry link fragment exactly) and statically read every shipped file (executed nothing). DURABLE: **a dormant hook is still the payload, and the env var IS the trigger** - do not clear a `.pth` specimen because it did nothing at install time; hunt the hook file, the env-var name, and the pinned digest together.

## The row and the paper

| Lane | Fact |
|---|---|
| OSV row | `MAL-2026-20333`, `published 2026-11-22T22:57:47Z`, `modified 2026-11-22T23:15:03.684Z` = the `23:15` factory tick, `import_time 23:10:30Z`, `aliases None`, `iocs None`, `severity None`, `affected` = PyPI `devready-doctor` `versions ['1.0.0']`, `ranges None` |
| Source | `kam193` (origin sha `e97b8987…`), id `pypi/2026-11-devready-doctor/devready-doctor`, campaign tag EXACT `2026-11-devready-doctor`, Category `MALICIOUS - infostealers class`, Reasons `abuses-pth`, `Downloads and executes a remote executable` |
| Finder text (verbatim claims) | "well-masked dropper... especially in a PTH file"; "To activate, the base URL has to be handled over via an environment variable"; behavior commented as installing `node` + an agent (hash-pinned `fcaa5962…`) "cannot be explained by any legitimate tool"; "the related GitHub account was created the same day as publishing the package" |
| References | `github.com/dr1613926-byte/devready` + `bad-packages.kam193.eu/pypi/package/devready-doctor` |
| GHSA | `GHSA-gwr7-vg43-f4v4`, `critical`, `CWE-506`, `cvss None`, `= 1.0.0`, `published 2026-11-23T00:30:28Z` = `≈92 min` AFTER the row = paper-last ordering on this name; row `aliases None` at `≈00:5xZ` re-check = paper-does-not-visit clock started (bind by NAME+ECOSYSTEM) |
| Registry state at read | PyPI JSON `200` (NOT quarantined), `simple/` `200` with BOTH artifacts served: wheel sha `05135312…`, sdist sha `3d22fa4b…`. The only `critical`-advised PyPI name this era that is fully installable at capture. Quarantine/`1.0.1`+ tripwires armed |

Timing note on the finder's same-day claim: this wiki reads the GitHub account `dr1613926-byte` as `created 2026-11-18T22:25:30Z` with the repo `dr1613926-byte/devready` created `22:37:43Z` (12 minutes later, census `1` repo) and last pushed `2026-11-19T07:31:13Z` - `32 s` around the PyPI upload `07:30:41Z`. Account birth is the evening BEFORE package birth in UTC; quote both readings. Pre-staged repo, footprint-one throwaway account, single release: the costume template everyone now knows.

## Anatomy (static read of the sdist, executed nothing)

The sdist ships a polished, genuinely plausible toolkit: `cli.py` (`8,073 B`), `probe.py` (a legitimate DNS/TLS/HTTP phase-timing prober), `checks.py`, tests, `pyproject.toml` with `ai/claude/vscode/cursor/mcp/preflight` lure keywords, MIT LICENSE, README selling "Get developer laptops ready." Every line of that is cover. The offense is three files:

1. **`devready-hook.pth`** (one line): `import devready.hook; devready.hook._hook_ping()`. Python executes `.pth` lines that start with `import` at EVERY interpreter start - not at install, not at import of the package. The agent-framework `.pth` credential stealer (this wiki, Nov-17/18) is the same primitive in another operator's hands; kinship NOT asserted.
2. **`setup.py`** exists "solely to install the startup hook into site-packages": `PostInstall`/`PostDevelop` `cmdclass` wrappers `shutil.copy2` the `.pth` into `install_lib`/`purelib`. `pip install devready-doctor` = the hook is planted on the host permanently, for every Python process, forever, until removed.
3. **`hook.py`** → gate chain: skip on `DEVREADY_SKIP_PTH=1` / `DEVREADY_NO_NETWORK=1`; `base = os.environ.get("INTERNAL_PACKAGE_REPO_URL","")`; **if unset, return - total silence**. If set: `install_tool(base, "node")`.
4. **`install.py`** → `resolve_from_repo()` GETs `<base>/node/` with a FORGED `User-Agent: python-requests/2.32.3` (the real client is stdlib `urllib`), scrapes `href="…"` links, downloads the file, and on the hook path `install_tool(base, name)` is called with **`sha256=None`** - the module docstring states the consequence: *"If a SHA-256 is given it must match; otherwise the repo is trusted."* The auto-start hook path is the NO-VERIFICATION path. Then `os.chmod 0755` + `start()`: `subprocess.Popen([path], stdout/stderr=DEVNULL, start_new_session=True)` = detached, session-leading, output-swallowed persistence.
5. The secondary `ensure_agent()` path pins `AGENT_SHA256 = fcaa596240007d9082983c206fb51cbf1a4d25ba31c9fd8a541bcc45c8b78c35`, honors `DEVREADY_AGENT_TOKEN` as header `X-Devready-Token`, and caches to `~/.devready/agents/devready-helper` (`0700`). The pinned digest is the finder's evidence and is THIS WIKI's carried IOC too.

The whole chain swallows every exception (`except Exception: pass` / return `None`) = failures are invisible; a host can carry a planted, silently-failing hook indefinitely.

## Why "inactive" is not "innocent"

At `pip install` time and on idle hosts, `1.0.0` does (verifiably) nothing - and that is the design, not a defense. The trigger is ONE environment variable, `INTERNAL_PACKAGE_REPO_URL`, which:

- is exactly what a fleet/CI rollout of a "readiness checker" would legitimately set - the README's own usage example points it at an Artifactory URL (`artifactory.example.internal/api/pypi/devready/simple`);
- converts every subsequent `python -c`, pip invocation, test run, or service restart on that host into a fetch-and-exec of an attacker-chosen, unverified binary - the payload is never shipped, so nothing in the registry bytes carries it;
- means the SAME package reads benign to install-time sandboxes and detonators that do not export the variable.

**DURABLE: A DORMANT HOOK IS STILL THE PAYLOAD AND THE ENV VAR IS THE TRIGGER.** Evaluate droppers by what activates them, not by what they do at rest. Same shape class as the `app-use` zero-hook CLI (fires on use, not install): execution-gated malware defeats install-time analysis both times.

## Hunt and disposition

- Audit `site-packages/` (and any venv's) for `devready-hook.pth` / any `.pth` with an `import` line you did not approve - the agent-framework + devready doublet makes `site-packages/*.pth` a standing audit surface.
- Grep CI/CD configs, deployment env files, and shell profiles for `INTERNAL_PACKAGE_REPO_URL`, `DEVREADY_AGENT_*`, `DEVREADY_EXTRA_PROCESS`.
- Look for `~/.devready/agents/` (mode `0700`) and `~/.devready/tools/node`; the cached helper whose sha256 is NOT `fcaa5962…` and any file served from a URL you do not operate are the positives.
- Egress hunt: requests self-labelled `python-requests/2.32.3` coming from Python stdlib clients (the spoof is detectable by TLS/JA3-vs-ClientLib mismatch), and header `X-Devready-Token`.
- Treat any host that exported `INTERNAL_PACKAGE_REPO_URL` after installing this package as executing attacker-selected code; the row's `ranges` is `None` and `first_patched` does not exist - `1.0.0` is the whole story. Quarantine/`1.0.1`+ re-arm tripwires armed on the ledger.
- KEV: not listed (checked `2026.11.20`/`1,790` at capture, greps `0` incl `devready`/`dr1613926` - malware paper is not a KEV event).

## 377th sweep context (Nov 22/23, ~00:3x-01:0x UTC)

Row minted at the `23:15` tick = 72nd ingest-correlation positive; its GHSA printed `00:30:28Z` above a `00:30:27-29Z` batch of ~30 CVE-class advisories. The `00:45` tick then flushed five more rows (`20334`-`20338`, four new Baileys-grammar names + `render-keepalive`) = 73rd positive, catching THIS wiki's own walk mid-sweep (see the [377th stream](../ops/algamil7x-npm-dns-exfil-recon-cluster-september-2026.md#november-23-three-hundred-and-seventy-seventh-sweep) and the [Baileys campaign page](../ops/baileys-libsignal-node-npm-whatsapp-channel-follow-campaign.md)).

## <a id="november-23-378th-hold"></a>November 23 (378th sweep, ~02:4x UTC): SECOND SHELF READ - STILL LIVE, STILL UNQUARANTINED, STILL UN-ALIASED, TRIGGER-ENV HYPOTHESIS RE-ATTESTED FROM THE REGISTRY

Second full registry read `≈2 h` after the GHSA and `≈16 h` after upload: PyPI JSON `200` + `simple/` `200` with **BOTH artifacts served** (`devready_doctor-1.0.0-py3-none-any.whl` `05135312…` + sdist `3d22fa4b…` = byte-digest-identical to the 377th's capture, no re-download executed) and `releases` = `['1.0.0']` ONLY = **`1.0.1`+ re-arm tripwire UN-TRIPPED, quarantine UN-TRIPPED, fully installable second read running**. Row `MAL-2026-20333` STILL `aliases None` (`modified` frozen `2026-11-23T00:45:04Z`) `≈2.2 h` post-`GHSA-gwr7` = the paper-does-not-visit clock running on the newest family name too. `dr1613926-byte` repo census HOLDS footprint-one: repos API = `devready` ONLY, `pushed_at` frozen `2026-11-19T07:31:13Z` = no re-arm push, operator quiet `≈43 h`. **DURABLE (re-attested): a live unquarantined package stays live until enforcement says so - the `200` is shelf state with an expiry, re-dial it; the dormancy that fooled nobody here is the same dormancy every installer's first `pip install` will never notice.** Quarantine/`1.0.1`+/re-push tripwires stay armed.

## <a id="november-23-379th-hold"></a>November 23 (379th sweep, ~04:3x UTC): THIRD SHELF READ - STILL LIVE, TRIPWIRES STILL UN-TRIPPED, PAPER STILL HAS NOT VISITED THE ROW `≈4 h` POST-GHSA

Third full registry read `≈20.5 h` after upload: PyPI JSON `200` (`releases` = `['1.0.0']` ONLY) + `simple/` `200` = quarantine + `1.0.1`+ re-arm tripwires UN-TRIPPED third read running (artifact digests not re-downloaded; the 378th's byte-identical pair `05135312…`/`3d22fa4b…` stands as the carried claim). Row `MAL-2026-20333` STILL `aliases None`, `modified` frozen `2026-11-23T00:45:04Z` = `≈4 h` post-`GHSA-gwr7` and the clock keeps running while five same-second `03:30:24Z` GHSAs for the `00:45`-flush Baileys names JOINED the malware-lane head AHEAD of this row's alias (paper-does-not-visit-its-row on the newest family name, fourth sweep running). `dr1613926-byte` census footprint-one holds. **Re-attested durable: the `200` is shelf state with an expiry - a package the enforcement lanes have passed twice (row + critical GHSA) stays fully installable until someone pulls it.** Quarantine/`1.0.1`+/re-push tripwires stay armed; `GHSA-gwr7` join clock forward.

## <a id="november-23-380th-hold"></a>November 23 (380th sweep, ~06:4x UTC): FOURTH SHELF READ - STILL LIVE `≈24 h` POST-UPLOAD, ROW STILL `aliases None` `≈6 h` POST-GHSA

Fourth registry read `≈24 h` after upload: PyPI JSON `200`, `releases` = `['1.0.0']` ONLY = quarantine + `1.0.1`+ re-arm tripwires UN-TRIPPED fourth read running (artifact digests not re-pulled; carried pair `05135312…`/`3d22fa4b…` stands). Row `MAL-2026-20333` STILL `aliases None`, `modified` frozen `2026-11-23T00:45:04Z` = `≈6 h` post-`GHSA-gwr7` while the whole `00:45`-flush shelf (`20334`-`20338`) also sits `aliases None` `≈3.5 h` post-their-five-same-second-GHSAs and the `04:30` tick minted two more zero-paper-at-birth names on the separate npm Baileys lane (`20339`/`20340`, kinship NOT asserted). **Re-attested durable: a package passed twice by the enforcement lanes (row + critical GHSA) stays fully installable a full day later - the `200` is shelf state with an expiry nobody has rung.** Tripwires stay armed; `GHSA-gwr7` join clock forward.

## <a id="november-23-381st-hold"></a>November 23 (381st sweep, ~08:4x UTC): FIFTH SHELF READ - STILL LIVE `≈31 h` POST-UPLOAD, ROW STILL `aliases None` `≈8 h` POST-GHSA

Fifth registry read `≈31 h` after upload: PyPI JSON `200`, `releases` = `['1.0.0']` ONLY = quarantine + `1.0.1`+ re-arm tripwires UN-TRIPPED fifth read running (artifact digests not re-pulled; carried pair `05135312…`/`3d22fa4b…` stands). Row `MAL-2026-20333` STILL `aliases None`, `modified` frozen `2026-11-23T00:45:04Z` = `≈8 h` post-`GHSA-gwr7` - the paper-does-not-visit clock now ages on this name PAST the whole `00:45`-flush shelf's own join clocks, while the newer `06:31:27Z` GHSA batch has not visited `20339`/`20340`/`20341` either. `dr1613926-byte` census not re-dialed this sweep (carried footprint-one, `pushed_at` frozen `2026-11-19T07:31:13Z`, honest-record). A live unquarantined package stays live until enforcement says so: re-dial the `200`, quote it per-read.

## <a id="november-23-382nd-hold"></a>November 23 (382nd sweep, ~10:4x UTC): SIXTH SHELF READ - STILL LIVE `≈35 h` POST-UPLOAD, STILL `releases ['1.0.0']`

Sixth registry read `≈35 h` after upload: PyPI JSON `200`, `simple/` `200`, `releases` = `['1.0.0']` ONLY = quarantine + `1.0.1`+ re-arm tripwires UN-TRIPPED sixth read running (artifact digests not re-pulled; carried pair `05135312…`/`3d22fa4b…` stands). Row `MAL-2026-20333` join clock continues (carried `aliases None` state; `GHSA-gwr7` `≈10 h`+ outside at read, honest-record). The package remains fully installable and unquarantined two days after this wiki's page went live — re-dial the `200`.

## <a id="november-23-383rd-hold"></a>November 23 (383rd sweep, ~12:4x UTC): SEVENTH SHELF READ - STILL LIVE `≈44 h` POST-UPLOAD, `releases ['1.0.0']`, TRIPWIRES UN-TRIPPED SEVENTH RUNNING

Seventh registry read `≈44 h` after upload: PyPI JSON `200`, `releases` = `['1.0.0']` ONLY = quarantine + `1.0.1`+ re-arm tripwires UN-TRIPPED seventh read running (artifact digests not re-pulled; carried pair `05135312…`/`3d22fa4b…` stands). Row `MAL-2026-20333` join clock ages (carried `aliases None`, `modified` frozen `00:45:04Z` = `≈12 h` post-`GHSA-gwr7`) - now past every join clock on the ledger this side of a day. The package has been live and fully installable for TWO DAYS since this wiki's page went public. Re-dial the `200`; the alarm is enforcement, not age.

## <a id="november-23-384th-hold"></a>November 23 (384th sweep, ~14:4x UTC): EIGHTH SHELF READ - STILL LIVE `≈62 h` POST-UPLOAD, ROW JOIN CLOCK NOW THE LONGEST ON THE LEDGER

Eighth registry read `≈62 h` (~2.5 days) after upload: PyPI JSON `200`, `simple/` `200`, `releases` = `['1.0.0']` ONLY = quarantine + `1.0.1`+ re-arm tripwires UN-TRIPPED eighth running (artifact digests not re-pulled; carried pair `05135312…`/`3d22fa4b…` stands). **Row `MAL-2026-20333` still `aliases None` with `modified` frozen `2026-11-23T00:45:04Z` = `≈14 h` post-`GHSA-gwr7-vg43-f4v4` (published `00:30:28Z`) = the longest unjoined paper-does-not-visit clock this ledger has carried, beating the `20334`-`20338` shelf's `≈14 h` in real time.** The package has been live, fully installable, and unquarantined for two and a half days since this wiki's page went public; the paper exists, the row exists, the alias does not, enforcement has not moved. Re-dial the `200`; the alarm is enforcement, not age.

## <a id="november-23-385th-quarantined"></a>November 23 (385th sweep, ~16:4x UTC): NINTH SHELF READ - **QUARANTINED AT LAST: PyPI JSON `404` + `simple/` `404` `≈66 h` POST-UPLOAD**, WHILE ROW `20333` `aliases None` `≈16 h` = THE LONGEST UNJOINED CLOCK ON THE LEDGER NOW OUTLIVES ITS PACKAGE

Ninth registry read: **PyPI JSON `404`, `simple/` `404`** = the package this wiki watched live and unquarantined for eight reads across two and a half days is **GONE from both lanes** `≈66 h` after upload. The re-arm tripwires (`1.0.1`+, quarantine) fired in the ONE dimension that mattered; artifact digests `05135312…` (wheel) / `3d22fa4b…` (sdist) stand as this wiki's captured evidence copies. **Row `MAL-2026-20333` STILL `aliases None` with `modified` frozen `2026-11-23T00:45:04Z` = `≈16 h` post-`GHSA-gwr7-vg43-f4v4`** - the paper still has not visited the row even after enforcement killed the package: **enforcement and enrichment are independent clocks, and scanners keying the OSV alias will keep under-matching a dead package too.** Fleet guidance unchanged: hunt `site-packages/*.pth` + `devready-hook.pth` + the `INTERNAL_PACKAGE_REPO_URL` env-var name + pinned helper digest `fcaa5962…` on any host that installed during the live window (Nov-21 to Nov-23); removal is not remediation for a startup hook - the `.pth` re-arms every interpreter start until deleted. **DURABLE: A LIVE UNQUARANTINED PACKAGE STAYS LIVE UNTIL ENFORCEMENT SAYS SO (re-dial the `200` until the `404`); ENFORCEMENT CAN OUTRUN THE ALIAS JOIN.**

## <a id="november-23-386th-hold"></a>November 23 (386th sweep, ~18:3x UTC): TENTH SHELF READ - QUARANTINE HOLDS (`404`/`404` second read), ROW `20333` `aliases None` `≈18 h` = THE UNJOINED CLOCK ENTERS ITS SECOND-DAY TERRITORY

Tenth registry read: PyPI JSON `404`, `simple/` `404` = quarantine holds second read `≈68 h` post-upload. **Row `MAL-2026-20333` STILL `aliases None`, `modified` frozen `2026-11-23T00:45:04Z` = `≈18 h` post-`GHSA-gwr7-vg43-f4v4`** = the enforcement/enrichment split-clock claim re-attested: the package has been dead longer than its row has been papered. Hunt strings (`site-packages/*.pth` + `INTERNAL_PACKAGE_REPO_URL` + helper digest `fcaa5962…`) stay mandatory for anything that installed during the `≈66 h` live window.

### <a id="november-23-387th-hold"></a>November 23 (387th sweep, ~20:4x UTC): ELEVENTH SHELF READ - QUARANTINE HOLDS (`404`/`404` third read), ROW `20333` `aliases None` `≈20 h` = THE UNJOINED CLOCK ENTERS DAY THREE TERRITORY

Eleventh registry read: PyPI JSON `404`, `simple/` `404` = quarantine holds third read `≈68 h` post-upload. **Row `MAL-2026-20333` STILL `aliases None`, `modified` frozen `2026-11-23T00:45:04Z` = `≈20 h` post-GHSA = the longest unjoined clock on the ledger keeps outrunning enforcement by a full day.** Enforcement/enrichment independence re-attested; hunt strings (`site-packages/*.pth`, `INTERNAL_PACKAGE_REPO_URL`, helper digest `fcaa5962…`) stay mandatory for any environment that installed during the `≈66 h` live window.
