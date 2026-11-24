# EP_NXS npm Etherpad plugin shelf: hidden unauth routes fingerprint every host

> **First wiki read, Nov 24 (392nd sweep, ~06:2x-06:5x UTC).** The OSV factory flushed nine rows at the `04:30`/`04:46` ticks and seven of them are ONE shelf: `ep_nxs14622`, `ep_nxs31521`, `ep_nxs34308`, `ep_nxs50049`, `ep_nxs75183`, `ep_nxs75232`, `ep_nxs77178` (npm) - self-described "Etherpad info" plugins (`ep.json` declaring the legitimate `expressPreSession` Etherpad hook) whose `index.js` registers a **hidden, unauthenticated `GET /Nx_<digits>/` route on every Etherpad server that installs them**, and any remote visitor who knows the path gets a styled HTML page (`background:#111;color:#0f0`, red header) branded **`Nxploited | Nx-zD`** carrying `os.hostname()`, `os.userInfo().username`, `os.platform()`, `process.version`, `process.cwd()`, `process.pid`. THIS WIKI pulled all seven tarballs (executed nothing): every `1.0.0` rung is **STILL INSTALLABLE** (`dist-tags.latest = 1.0.0` on all seven), zero lifecycle hooks anywhere, one code template with the digits swapped per name. The sibling flush added `env-helper-friend` (whole-`process.env` DNS-label exfiltration in a `postinstall`) and `evt-dispatcher` (native-addon dropper, name already byte-eaten). Hunt: `expressPreSession` + `app.get('/Nx_` grammar, the `Nxploited | Nx-zD` banner, `/Nx_[0-9]+/` egress hits in access logs.

## The shelf

| name | row | created (packument) | maintainer | tgz sha256 (this wiki) | dl/wk |
|---|---|---|---|---|---|
| `ep_nxs14622` | `MAL-2026-20413` | `2026-11-22T00:19:36Z` | `mrahmad786` / `admin@fudteam.com` | `9d488bf9…` | **305** |
| `ep_nxs75183` | `MAL-2026-20417` | `2026-11-22T00:29:26Z` | `mrahmad786` / `admin@fudteam.com` | `aca99e19…` | |
| `ep_nxs34308` | `MAL-2026-20415` | `2026-11-22T05:01:05Z` | `balegaming` / `iqbaltemy77@gmail.com` | `8b385c9c…` | |
| `ep_nxs77178` | `MAL-2026-20419` | `2026-11-22T20:13:36Z` | `lanciau1337` / `toink1337@gmail.com` | `3ba4af2a…` | |
| `ep_nxs50049` | `MAL-2026-20416` | `2026-11-22T21:13:58Z` | `salexmaman` / `salexmaman1337@gmail.com` | `469ec47b…` | |
| `ep_nxs75232` | `MAL-2026-20418` | `2026-11-23T20:38:22Z` | `locateend` / `locateend@gmail.com` | `280795ad…` | |
| `ep_nxs31521` | `MAL-2026-20414` | `2026-11-24T00:09:00Z` | `locateend` / `locateend@gmail.com` | `8a11ca8f…` | |

- **Rows:** `MAL-2026-20413`-`20419`, all `amazon-inspector`, all `versions ['1.0.0']` only, all `aliases None`, no `iocs` field, no severity. Published `04:12:09`-`04:12:53Z`; `modified` at the `04:30:37`-`38Z` tick (`20413`-`20419`) = the nine-row flush carries 93rd + 94th ingest-correlation positives (`20420`/`20421` at `04:46Z`).
- **The byte is the family:** every `index.js` is the same three-line template (`491`/`494 B`) - `exports.expressPreSession = function(h, ctx){ ctx.app.get('/Nx_<digits>/', …) }` - differing ONLY in the route digits (`/Nx_14622/` … `/Nx_77178/`), which always equal the name's own suffix. `ep.json` wires the hook exactly as a genuine Etherpad plugin would. Zero dependencies, zero scripts, `license MIT`.
- **The census key is the maintainer AND the banner:** FIVE accounts across seven names (`mrahmad786`/`admin@fudteam.com` x2, `locateend` x2, `balegaming`, `salexmaman`, `lanciau1337` - the `1337`-suffixed gmail cluster), all sharing one code template and one `Nxploited | Nx-zD` self-label. npm search `text=ep_nxs` answers `total 0` while the registry serves all seven = search-index blindness again; `maintainer:<account>` + the banner string are the census keys.
- **Enforcement status at read:** all seven packuments `200`, `dist-tags.latest = 1.0.0` = NOT husked, NOT eaten - unlike every husk-shelf this era, this operator's rungs are still serving; `ep_nxs14622` measured `305 dl`/wk. Zero GHSA on the direct-route reads; KEV grep `0`.

## Why this class matters

- **The plugin is the implant, the route is the beacon.** There is no install hook and no outbound call: the recon page is served by the victim's own Etherpad to any caller who knows the path. Hook-gated scanners read the package inert (the `expressPreSession` hook is a legitimate Etherpad API) and egress-based detection sees nothing - **detection is access-log-side: `GET /Nx_[0-9]+/`**.
- **The disclosure is low-grade but the enumeration is free.** Hostname, username, platform, node version, cwd, pid = a ready-made target triage set (node version + cwd tells the operator which pads run what). The `Nxploited | Nx-zD` branding says recon-flex, not stealth - watch for the same template re-registered with a different route grammar or a payload-bearing handler (**tripwire: any `1.0.1+` or re-registration where the route handler writes anything beyond `res.send`**).
- **Legitimate-costume law again:** real Etherpad plugins (`ep_rocketchat`, `ep_profile_modal`, …) ship in the public index with this exact `ep.json` + hook shape - the `ep_nxs` shelf rides the same grammar; hunt the `Nx_` route and the banner, never the `ep_` prefix.

## Sibling flush (same nine rows, same ticks)

- **`env-helper-friend` (`MAL-2026-20420`, `amazon-inspector`, `versions ['0.2.0']` only, `aliases None`)** - "env toolkit" costume (`dotenv` dep, `node --test` scripts, README self-labels a research artifact) whose **`postinstall` serializes the ENTIRE `process.env`, truncates to `200` chars, embeds it as a DNS label `https://<env-json>.ygyrsdtjvygv.oeh/api/envs` and `dns.lookup()`s it** = whole-environment exfiltration through the resolver chain (the fake TLD `​.oeh` does not resolve, but every recursive resolver on the path sees and typically logs the label; `URLLY` env var overrides the destination = the operator's own redial knob). THE PAYLOAD IS PER-RUNG: `0.1.0` postinstall has NO DNS code (benign masked print), `0.2.0` adds the exfil - the row names ONLY `0.2.0`, and `0.1.0` rides `dist-tags.latest`-adjacent unadvised. **`471 dl`/wk measured on the name.** THIS WIKI pulled both rungs (executed nothing): `0.1.0` tgz `46c3d5bf…`, `0.2.0` tgz `94675911…`; maintainer `manny.goatee` / `manny.goatee@atomicmail.io`, created `2026-11-22T13:20:09Z`. Hunt: `ygyrsdtjvygv.oeh` (wiki-wide NEW), `URLLY`, `dns.lookup` on a constructed hostname in `postinstall`. Tripwire: `0.2.1+` / `latest` roll.
- **`evt-dispatcher` (`MAL-2026-20421`, `amazon-inspector`, `versions ['1.0.2'-'1.0.6']`)** - per the row: a ~10-line event-emitter costume whose `index.js` force-loads a platform native addon (four `try/catch` repeats) that decodes a shipped opaque `1,328,481 B` `.napi_cache` blob, writes it to `/tmp/.<n>.nc<n>.js` and executes it with `node` (`fork`/`setsid`/`execlp` on Linux/macOS, `node.exe`/`CreateProcessA` on Windows), wrapped in a CI/container-evasion harness (`GITHUB_ACTIONS`, `GITLAB_CI`, `JENKINS_URL`, `TC`, `CF_BUILD_ID`, `/proc/1/cgroup` checks). **THIS WIKI: the WHOLE NAME is byte-eaten - packument bare `404`, no roster, no dist-tags, no maintainers** (`created 2026-10-30T23:59Z` = `≈25 days` zero-paper before the row, enforced at paper time) = THE ROW IS THE ONLY RECORD; re-registration of the name = arming alarm. Hunt: `.napi_cache` at package root, `/tmp/.<digits>.nc<digits>.js` writes, `node` spawn from a NAPI module.
- `POST /v1/query` served rows for all three classes at FIRST read = not blind this birth.

## Durable

1. **A PLUGIN CAN BE A SERVER-SIDE BEACON WITH ZERO OUTBOUND CODE** - hunt inbound route grammar (`GET /Nx_[0-9]+/`) in web access logs, not just egress.
2. **THE ROUTE DIGITS ARE THE NAME DIGITS** - one template, per-name constants: bind the census by the code template + banner string, then pivot `maintainer:<account>`.
3. **A DNS LOOKUP IS AN UPLOAD** - any constructed hostname containing environment data (`<env>.<host>` shapes) is exfil regardless of whether the TLD resolves; hunt label-construction in `postinstall`.

## Monitor forward (393rd)

- `ep_nxs*` roster dials: `1.0.1+` / payload-bearing-handler tripwire per name; husk/eat watch (all seven still serving); per-name download census (is `305 dl`/wk on `14622` the outlier or the floor?); any NEW `ep_nxs*` name (search index is blind - enumerate by digit-suffix pattern + maintainer cluster).
- `env-helper-friend`: `0.2.1+`/`latest`-roll tripwire, `0.1.0` re-read (confirm per-rung armament holds), resolver-side hunt for `ygyrsdtjvygv.oeh` labels.
- `evt-dispatcher`: re-registration dial (row-only record), `.napi_cache` string hunt.
- Rows `20413`-`20421` join clocks: do the `aliases None` rows absorb GHSAs (paper-does-not-visit law on a seven-name shelf)?
- `#1830` `closed_at` (clampony event horizon), `#1827`-`#1829` `closed_at`.
