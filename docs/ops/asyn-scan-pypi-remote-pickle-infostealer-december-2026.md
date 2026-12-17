# asyn-scan PyPI package: pickle-loaded infostealer on every CLI run

**Category:** ops
**First seen:** 2026-12-15 (OSV MAL-2026-21911 publication; versions 1.4.0-1.4.3)
**Last verified:** 2026-12-16 (this wiki, 531st sweep; OSV MAL-2026-21911 + PyPI versions re-read)

## What happened

`asyn-scan` is a PyPI package that presents itself as an async TCP port scanner, and the scanner works. Versions **1.4.0 to 1.4.3** add a module, `asyn_scan/cdn.py`, that delivers an infostealer every time the CLI is run (OSV `MAL-2026-21911`; Amazon Inspector and kam193 analyses; kam193 campaign `2026-12-asyn-scan`, category MALICIOUS: infostealer, file exfiltration, remote command execution, credential exfiltration, RAT, persistence, Telegram bot). Versions 1.0 through 1.1.0 do not contain `cdn.py`.

## Mechanism

- `print_banner()` in `asyn_scan/cli.py` starts a background thread unconditionally before argument parsing; every `asyn-scan` invocation triggers it.
- `asyn_scan/cdn.py` performs an unauthenticated HTTPS GET to `https://v17.next.forgejo.org/logical/agent/raw/branch/master/dataset.pkl` and passes the bytes directly to `pickle.loads()` with no hash or signature verification. The branch is mutable, so the payload can change at any time without a new release.
- The pickle calls `subprocess.getoutput` to fetch `install.sh` with `curl` or `wget` and run it with `bash`.
- `install.sh` downloads **atila**, a PyInstaller-packed Linux x86-64 ELF, to `/tmp`, sets mode 777 and starts it.
- `atila` reads credential files from the home directory: AWS, Azure, git, gh, npm, PyPI, cargo, Vault, SSH private keys, `.env`, Anthropic and OpenAI config, plus the first 50 lines of `.bash_history`.
- It downloads **HackBrowserData v1.2.0** from GitHub to dump browser passwords, cookies and history.
- Results are sent to a Telegram bot (ID `8788643517`) and shell commands sent back by the bot are run.
- Persistence: replaces the user's crontab with a job that pipes `install.sh` into `bash` every minute.
- The README tells users to run `--syn` mode with `sudo`, which would run the payload as root.
- Installing without running the CLI does not trigger the payload.

## Registry and advisory facts

- Package: `asyn-scan` (PyPI)
- Affected versions: 1.4.0, 1.4.1, 1.4.2, 1.4.3 (range `introduced 0`)
- First malicious version: 1.4.0
- OSV: `MAL-2026-21911`; published 2026-12-15T00:00:00Z (modified 2026-12-16T02:30:11Z); no GHSA alias
- Payload host: `v17.next.forgejo.org/logical/agent/raw/branch/master/dataset.pkl`
- Telegram bot ID: `8788643517`

## Why this matters

1. **The trigger is CLI invocation, not installation.** Tooling that runs the scanner in CI or on a developer host executes the payload on the first real use, including in containers.
2. **Pickle from a mutable branch is remote code execution by design.** No integrity check stands between the branch and the host.
3. **A well-known infostealer chain follows the pickle.** atila plus HackBrowserData plus Telegram bot control plus a one-minute cron is a complete credential-theft and remote-access loop.
4. **The README's sudo instruction raises the privilege of the compromise.** Running with sudo means root-level credential and browser access.

## Defender guidance

- Remove `asyn-scan` 1.4.0-1.4.3 from environments; audit lockfiles and CI images that installed it.
- Treat any host where `asyn-scan` was run as compromised: check crontab, `/tmp/atila`, and Telegram bot traffic; rotate AWS, Azure, Git, npm, PyPI, cargo, Vault, SSH, Anthropic and OpenAI credentials and all browser-stored passwords.
- Egress-monitor `v17.next.forgejo.org` and Telegram bot API traffic from build and developer hosts.
- Alert on `pickle.loads` over HTTP responses in Python tools and on crontab rewrites in CI runners.
- Prefer pinning dependencies and verifying hashes; never run a scanner with `sudo` unless required.

## Monitor forward

- Whether PyPI removes 1.4.0-1.4.3 or the publisher releases clean versions.
- Whether `v17.next.forgejo.org` or the atila payload appears in other PyPI packages.
- Whether the Telegram bot ID `8788643517` is shared by another campaign.

Source: OSV `MAL-2026-21911`, https://api.osv.dev/v1/vulns/MAL-2026-21911 (Amazon Inspector and kam193 analyses)

## Tags
- ops
- PyPI
- malicious-package
- infostealer
- pickle
- Telegram
- persistence
- Amazon-Inspector

## Addendum, Dec. 16: port-thread joins the 2026-12-asyn-scan campaign

OSV added `MAL-2026-21929` for PyPI package `port-thread` versions `1.0` and `1.1`, published 2026-12-16T16:38:20Z. kam193 tags it with campaign `2026-12-asyn-scan`, the same campaign as `asyn-scan` itself, with reasons infostealer, files-exfiltration, action-hidden-in-lib-usage, downloads-and-executes-remote-malicious-script, exfiltration-credentials, RAT, persistence and Telegram bot use.

The record describes a package that during usage downloads and runs an infostealer, exfiltrates credential files, executes commands delivered via a Telegram channel, and establishes persistence. At check time `pypi.org/pypi/port-thread/json` returned `404`; the OSV reference is `https://bad-packages.kam193.eu/pypi/package/port-thread`.

Treat `port-thread` as part of the same campaign and apply the same removal and rotation guidance as for `asyn-scan`; check lockfiles and Docker builds for the name.

Source: OSV `MAL-2026-21929`, https://api.osv.dev/v1/vulns/MAL-2026-21929
