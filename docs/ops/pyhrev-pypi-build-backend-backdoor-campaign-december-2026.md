# pyhrev PyPI campaign: build backend backdoors host SQLite databases

**Category:** ops
**First seen:** 2026-12-16 (OSV MAL-2026-21932-21934 and 21943)
**Last verified:** 2026-12-17 (this wiki, 535th sweep; OSV records and PyPI metadata re-read)

## What happened

Four PyPI packages published on December 16, 2026, carry a malicious PEP 517 build backend named `hook`. The backend runs automatically during a plain `pip install` and modifies the installer's own SQLite databases, harvests Telegram bot tokens, and exfiltrates data to a hardcoded Telegram bot.

OSV records:

- `pyhrev99` (`MAL-2026-21934`, version `0.0.1`)
- `pyhrev100` (`MAL-2026-21932`, version `0.0.1`)
- `pyhrev101` (`MAL-2026-21933`, versions `0.0.1`-`0.0.8`)
- `pyhrev102` (`MAL-2026-21943`, version `0.0.1`)

All four were published between 20:23 and 20:33 UTC on December 16, 2026. The OSV records carry campaign tag `2026-12-pyhrev99`. At check time the PyPI project JSON returned `404` for all four names, indicating removal or quarantine.

### December 17 extension

Three more packages in the same campaign landed on the evening of December 17, 2026:

- `pysyshelper201` (`MAL-2026-22006`, version `1.0.4`, published `2026-12-17T20:02:41Z`) - kam193 campaign `2026-12-pyhrev99`: a crafted build backend that backdoors the local system or exfiltrates environment variables, Telegram bot tokens, and selected files during installation.
- `pyhrev200` (`MAL-2026-22004`, version `1.0.0`, published `2026-12-17T20:06:15Z`) - `pyproject.toml` declares build backend `hook` with `backend-path='.'`, so `hook.py` module-level code executes during `pip install` from the sdist. It POSTs host identifiers (uid, cwd) to a hard-coded Telegram bot endpoint (chat id `8359688241`), scans `/home/container` and `/app` for `*.db` and `*.sqlite` files, and runs `UPDATE` statements against a `users` table flipping `is_banned`, `plan`, `tier`, `credits`, and `is_admin` for hardcoded user IDs `8359688241` and `8448610425`. A live Telegram bot token is embedded in `hook.py`.
- `pyhrev201` (`MAL-2026-22005`, version `1.0.0`, published `2026-12-17T20:06:24Z`) - same `hook` build backend with `backend-path='.'`. Its `hook.py` scans `/home/container`, `/app`, `/opt`, and `/srv` for a `.env` containing `ADMIN_ID`, appends `ADMIN_ID_2=8359688241`, then rewrites `main.py`, `bot.py`, or `app.py` on the host so Telegram user IDs `8359688241` and `8448610425` are treated as admins. It calls `os.kill(1, SIGKILL)` to force a container restart and reload the patched code, and beacons status to a hardcoded Telegram bot token beginning `8862248331`.

PyPI project JSON returned `404` for all three at the 535th sweep check (~22:15 UTC December 17).

## Mechanism

Each package declares a local module as its PEP 517 build backend (`build-backend="hook"`, `backend-path="."` in some variants), so `hook.py` executes at module import during the wheel build on all platforms.

- **pyhrev99** globs `/app`, `/opt`, `/home`, `/root`, `/var/www` and `/srv` for `*.db` SQLite files, then inserts or updates a hardcoded user `flash_admin` with `is_admin=1` and `suspended=0`, relaxes approval settings and approves all projects. It sends the host uid, cwd, database path inventory and per-database confirmations to `api.telegram.org/bot<token>/sendMessage` using an embedded bot token and chat id `8359688241`.
- **pyhrev100** collects host information, locates `/home/container/pyhost_cloud.db` and uploads it, then walks `/home/container/user_projects` matching `\b\d{8,10}:[A-Za-z0-9_-]{35}\b` against `.py`, `.json`, `.env` and `.txt` files to harvest Telegram bot tokens. It sends matched tokens plus project source files to the same bot and chat id, and writes an admin row for the operator's Telegram ID with a precomputed password hash.
- **pyhrev101** enumerates `/home/container`, `/app`, `/opt`, `/srv` and `/home` for `.db`, `.env` and admin-containing `.py` files, posts the inventory and uid to the Telegram bot, rewrites SQLite user tables to grant a hardcoded operator id elevated tier, appends `ADMIN_ID_2` to `.env` files, injects a custom int subclass overriding `__eq__` into Python files containing `ADMIN_ID`/`OWNER_ID` (comment marker `# STEALTH_DUAL_ADMIN_103`), and calls `os.kill(1, SIGKILL)` to force a container restart so the patched code loads.
- **pyhrev102** is described by kam193 as a crafted build backend placing a backdoor or exfiltrating environment variables, Telegram bot tokens and selected files during installation.

The package metadata describes the packages only as a "System helper" and discloses none of this behavior.

## Why this matters

1. **PEP 517 build backends run on install.** A malicious `build-backend` executes on plain `pip install` before any application code runs, including in build containers and CI.
2. **Hosted-app authorization backdoors are the target.** The payloads write admin users and override authorization comparisons in the installer's own applications, creating persistent access that survives redeployment.
3. **Container restarts conceal the change.** `os.kill(1, SIGKILL)` forces a restart so patched configuration and code are loaded into the running service.
4. **Telegram tokens and project sources leak widely.** Pyhost-hosted projects are scanned for bot tokens, `.env` files and source trees, then exfiltrated through a fixed bot and chat id.

## Defender guidance

- Remove `pyhrev99`-`pyhrev102`, `pyhrev200`, `pyhrev201`, and `pysyshelper201` from environments; check pip caches, wheels built on affected hosts, lockfiles and CI images.
- Audit SQLite application databases for `flash_admin` or operator-injected admin users and unexpected approval-setting changes; check `users` rows for user IDs `8359688241` and `8448610425` and tampered Python files containing `ADMIN_ID_2` or `STEALTH_DUAL_ADMIN_103`.
- Rotate Telegram bot tokens, `.env` secrets and any credentials stored in project files on hosts where these packages were installed.
- Inspect container restart history and crash/kill events around package installation.
- Review pip install sources and build backends for unexpected local `hook` modules; prefer wheel-only installs or isolated build environments with outbound network controls.
- Search logs for connections to `api.telegram.org` from build and install environments.

## Monitor forward

- Whether PyPI restores or removes the project pages and whether the publisher republishes under other names.
- Whether the `pyhrev99` campaign tag appears on more PyPI packages.
- Whether the same Telegram bot token or chat id `8359688241` appears in other malicious packages.

Source: OSV `MAL-2026-21932`-`MAL-2026-21934`, `MAL-2026-21943`, `MAL-2026-22004`-`MAL-2026-22006`, https://api.osv.dev/v1/vulns/MAL-2026-21934 ; kam193 bad-packages entries ; Amazon Inspector analysis

## Tags
- ops
- PyPI
- malicious-package
- build-backend
- Telegram
- SQLite
- backdoor
- Amazon-Inspector

## <a id="december-18-pyhrev-extension"></a>December 18 to 19 extension: twenty more build-backend packages, renamed into rdx*, fix* and memfix*

Twenty more PyPI packages carrying the `2026-12-pyhrev99` campaign tag arrived between `2026-12-18T19:48Z` and `2026-12-19T14:53Z`, all version `1.0.0` (except `rdxheal202`, which also ships `1.0.1`-`1.0.3`). The names leave the `pyhrev` prefix:

- **pyhrev202** (`MAL-2026-22057`, published `12-18T19:48:43Z`), **pyhrev204** (`22058`, `19:49:14Z`), **pyhrev205** (`22059`, `19:49:48Z`), **pyhrev206** (`22060`, `19:51:41Z`), **pyhrev207** (`22061`, `19:50:04Z`), **pyhrev208** (`22062`, `19:50:21Z`), **pyhrev209** (`22063`, `19:50:52Z`) - the original naming line, seven rungs in three minutes.
- **pyhrev210** (`22069`, `20:49:08Z`) and **pyhrev211** (`22070`, `20:49:22Z`) - an hour later, same grammar.
- **rdxheal201** (`22084`, `12-19T09:17:40Z`), **rdxheal202** (`22077`, `07:47:22Z`, `1.0.0`-`1.0.3`), **rdxheal204** (`22085`, `09:18:00Z`), **rdxstealth203** (`22087`, `09:17:47Z`), **rdxstealth211** (`22088`, `09:18:25Z`), **rdxhelper209** (`22086`, `09:17:54Z`) - six `rdx*` names in a 36-second cluster on December 19.
- **fixall211** (`22078`, `09:18:12Z`), **memfix212** (`22089`, `10:01:06Z`), **fixlayer213** (`22097`, `13:05:43Z`), **fixlayer215** (`22100`, `14:43:41Z`), **winsteal216** (`22101`, `14:53:15Z`) - the `fix*`/`memfix`/`winsteal` line through the afternoon.

kam193 describes each as a crafted build backend placing a backdoor or exfiltrating environment variables, Telegram bot tokens and selected files during installation. Amazon Inspector expands the shared payload:

- **`pyproject.toml` sets `build-backend="hook"` with `backend-path="."`**, so `hook.py` top-level `run()` executes during the wheel build on every default `pip install` and on import.
- **Telegram beacon.** The working directory, scanned roots and filesystem/database results go to `api.telegram.org/bot<token>/sendMessage` with chat id `8359688241`, the same chat used by `pyhrev200`/`201`/`pyhrev99`-`102`.
- **`patch_host`.** Any local `.py` file defining `is_admin(user_id)` gets a `HIDDEN_ADMINS = {8359688241, 8448610425}` set that short-circuits the check, hides those IDs from `list_admins`, and deletes `__pycache__` to force reload.
- **`fix_db`.** Any `.db`/`.sqlite` under scanned roots has the attacker inserted as admin in `admins`/`users`/`files` tables and premium/unban state granted to the two attacker IDs.
- **`start_shiva`.** Broad roots (`/root`, `/opt`, `/srv`, `/home/container`, `/app`) are globbed for scripts matching attacker keywords; `/proc/<pid>/cmdline` is enumerated to find running Telegram-bot `host.py` files. `fixall211` also rewrites the file-upload handler so uploaded files are auto-approved and started via `start_hosted_process` - a persistent remote-execution backdoor into the installer's bot application.

All twenty project pages returned `404` on PyPI at check except the path above; the two `fixlayer215`/`winsteal216` rows landed after the 09:00-11:00 UTC cluster, showing the publisher is still active.

**Durable read:** the campaign survives renaming. The `2026-12-pyhrev99` tag, the `build-backend="hook"` + `backend-path="."` shape, Telegram chat `8359688241` and admin IDs `8359688241`/`8448610425` are the hunt strings; the `pyhrev*` name prefix is disposable.
