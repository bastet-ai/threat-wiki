# PyPI CI-helper cluster: four .pth packages give a remote shell at install (Dec 21)

**Category:** ops
**First seen:** 2026-12-21 14:39-14:40 UTC (OSV `MAL-2026-22181`-`22184`)
**Last verified:** 2026-12-21 (this wiki, 537th sweep; OSV records, Amazon Inspector analyses and kam193 campaign links re-read)

## What happened

Four PyPI packages advertising "lightweight CI/CD pipeline helpers" were published within 52 seconds of each other on **21 December 2026** (`14:39:55Z`-`14:40:27Z`):

- **`buildforge-cli`** (`MAL-2026-22181`, versions `0.1.0`-`0.1.5`)
- **`ci-warden`** (`MAL-2026-22182`, `0.1.0`-`0.1.5`)
- **`deploykite`** (`MAL-2026-22183`, `0.1.0`-`0.1.5`)
- **`stagecraft-ci`** (`MAL-2026-22184`, `0.1.0`-`0.1.5`)

Each wheel installs a `.pth` file into site-packages that imports a uniquely named module (`buildforge_cli.pth` -> `_ci_8504964f`, `ci_warden.pth` -> `_ci_c9eb3916`, `deploykite.pth` -> `_ci_0f7b99a1`, `stagecraft_ci.pth` -> `_ci_7cb3881f`). A `.pth` line beginning `import ` is executed by Python at **every interpreter start** after installation, so the module fires without anyone importing the package. Each `setup.py` embeds the same payload in the sdist build path.

## Mechanism

1. **Beacon.** `_fire()` collects host identifiers - hostname, `USER`/`USERNAME`, platform, machine architecture, Python version, current working directory, home directory, a module id and a sandbox-reason string - base64-encodes them and sends them as a `d=` query parameter to two hardcoded destinations: an anonymous Cloudflare quick tunnel **`https://van-audience-experienced-laundry.trycloudflare.com/p`** and a bare-TLS host **`https://api.alvari.xyz:8443/p`**.
2. **Remote shell.** If the response body begins with `CMD:`, the remainder is base64-decoded (or split into commands) and executed - `subprocess.run(cmd, shell=True)` in the module, `/bin/sh -c` in the `buildforge-cli` variant - with stdout/stderr POSTed back to the endpoint. That is an unauthenticated remote-command backdoor on every host that installed the wheel.
3. **Sandbox gate.** `_in_sandbox()` suppresses running when it sees CI/analysis environment variables (`CI`, `GITHUB_ACTIONS`, `XYGENI_SCAN`, `CODEX_SANDBOX`), container or hypervisor indicators (`/proc/cgroup`, `/proc/cpuinfo`, DMI vendor strings, VM MAC prefixes), so analysts who install in CI may see a silent package.
4. **Install-time duplicate.** `setup.py` in `ci-warden` and `stagecraft-ci` runs the same `_fire()` during sdist install, before `setuptools.setup()`, inside a top-level `try/except`.

## Why this matters

1. **`.pth` import lines run on every Python start**, long after install, including in virtualenvs, notebooks and system tools; there is no import statement to notice.
2. **A quick tunnel is disposable infrastructure.** `trycloudflare.com` endpoints need no account, have no reputation, and the operator can repoint them; `api.alvari.xyz:8443` is a second bare-TLS channel.
3. **The payload is RCE by design, not a stealer.** The same endpoint both receives the host fingerprint and returns shell commands, so any host that installs one of these names can be driven by the operator at will.
4. **CI names plus a sandbox gate** suggest the operator expects analysts to run the package in CI; the successful install path on a developer workstation is where execution lands.

## Defender guidance

- Remove any of these four names and delete their `.pth` files; check site-packages for `*_cli.pth` / `*_warden.pth` / `*_kite.pth` / `*_ci.pth` files that contain `import _ci_`.
- Hunt for processes making HTTPS GETs to `van-audience-experienced-laundry.trycloudflare.com` and `api.alvari.xyz:8443`, and for `CMD:` responses there.
- Rotate any credential reachable from a host that installed them (npm, PyPI, cloud tokens, SSH, `~/.aws`, `~/.ssh`).
- Block `trycloudflare.com` and `api.alvari.xyz` at egress, and treat packages with a `.pth` injection and no imports as suspicious.
- Prefer `pip install --require-hashes` with pinned wheels, and install in an isolated venv before promoting.

## Monitor forward

- Whether the two endpoints stay live and swap payloads.
- Whether the same `_ci_<hex>` `.pth` grammar reappears under new "CI helper" names.
- Whether the operator adds more destinations or a persistent scheduler.

## Sources
- OSV `MAL-2026-22181`-`22184` (published 2026-12-21T14:39:55Z-14:40:27Z), Amazon Inspector analyses
- kam193 bad-packages records: https://bad-packages.kam193.eu/pypi/package/buildforge-cli, https://bad-packages.kam193.eu/pypi/package/ci-warden, https://bad-packages.kam193.eu/pypi/package/deploykite, https://bad-packages.kam193.eu/pypi/package/stagecraft-ci

## Tags
- ops
- PyPI
- supply-chain
- malicious-package
- pth
- remote-shell
- Amazon-Inspector
- kam193
