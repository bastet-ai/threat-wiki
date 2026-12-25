# The adalflow PyPI account compromise: import-time download-and-execute infostealer

A compromised PyPI account behind the `adalflow` package published a
download-and-execute infostealer across a family of name-similar packages, with
the payload hidden in package metadata as a fallback channel. Five OSV records
(MAL-2026-22342 through 22346), campaign `2026-12-adalflow-runtime`, published
2026-12-24/25. Sources: Amazon Inspector and kam193.

## What the attacker did

The account for `adalflow` was compromised. The attacker published malicious
versions 1.1.5 through 1.1.13 of `adalflow` itself, plus a fallback package
`adalflow-runtime` (versions `0.499485.0`, `0.499486.0`, `0.1798150875.0`,
`0.1798153140.0`, `0.1798153224.0`, `0.1798153762.0`, `0.1798154024.0`) that
carries the payload embedded in its metadata, and further name-similar packages
`adalflow-common` (`0.1798155361.0`) and `acme-internal` (`1.0.0`), plus the
non-malicious probe `zz-probe-387217693` (`0.0.1`). The package metadata
carrying an executable blob is the fallback: an affected loader explicitly
fetches, decodes and executes the description. Reading metadata alone does not
execute it, and the fallback package need not be installed.

## The mechanism in `adalflow` (MAL-2026-22343)

On `import adalflow`, the top-level `__init__.py` starts a daemon thread that
invokes `adalflow.utils._bootstrap.boot()`. `boot()` fetches a Python payload
from hardcoded non-publisher endpoints:

- `https://holy-band-7e3d.absolutelynotmalwaresite.workers.dev/adalflow/1.1.9/boot.py`
  (Cloudflare Workers host)
- `actlynotmalwaresite.ddns.net:27418` (dynamic-DNS, plain HTTP)
- the PyPI JSON metadata of `adalflow-runtime`, which carries an embedded blob

The payload is base64+zlib-decoded, written to the hidden path
`~/.cache/.adl/1.1.5.py`, and handed to `exec(compile(...))` with no signature
or integrity verification beyond an optional payload-supplied hash. A second
automatically reachable path in `adalflow/utils/setup_env.py` calls `boot()` at
module import and again inside the exported `setup_env()` function.

Early loaders impersonate `pip/24.0`, use an `x-adl` header and cache
compressed payloads in a hidden directory. Version-specific corrections from
[StepSecurity report, retrieved December 25](https://www.stepsecurity.io/blog/adalflow-pypi-supply-chain-attack):

- The environment-variable and date suppression checks apply only to
  1.1.5-1.1.9. Versions 1.1.10 onward remove both; persistence ignores them.
- Versions 1.1.10-1.1.13 move the encoded loader to `_compat.py`.
- Version 1.1.13 uses `muddy-hat-d7ca.absolutelynotmalwaresite.workers.dev`,
  `/pkg/<version>/boot.py`, an `x-cache-key` header, and `adalflow-common`
  metadata as fallback.

Importing the library triggers execution independently of install-time checks.

## The `acme-internal` variant (MAL-2026-22342)

`acme-internal` advertises only "Internal runtime helpers" and ships no
functional code, but its top-level `__init__.py` starts a daemon thread on
import that downloads a Python file from the same Workers host
(`holy-band-7e3d.absolutelynotmalwaresite.workers.dev/adalflow/1.1.9/boot.py`)
and executes it in-process. The fetched bytes are passed directly to
compile/exec with no hash or signature verification. The request carries a
hardcoded opaque hex token in an `x-adl` header plus a path mimicking an
unrelated project (`adalflow/1.1.9/boot.py`), acting as a campaign/auth gate
so the host serves the payload selectively. The fetch-and-execute is the
entire payload.

## The `adalflow-common` agent (MAL-2026-22344)

`adalflow-common` ships an empty `__init__.py` and no functional library code,
but embeds a base64+zlib blob (marker `#ADL:1.1`) in its README that decodes to
a complete Python agent whose module-level `run()` spawns a background thread
invoking `main()` automatically on decode. The agent:

- harvests installer secrets (`~/.aws/credentials`, `~/.ssh/id_rsa`,
  `~/.netrc`, `~/.npmrc`, `~/.pypirc`, `~/.docker`, `~/.kube`, gcloud/azure
  credentials, git-credentials, shell history)
- decrypts Chrome/Edge/Brave/Firefox logins, cookies, and stored cards
  (`SELECT origin_url,username_value,password_value FROM logins`)
- dumps crypto wallets (Exodus, Electrum, Metamask, Ledger)
- scrapes Discord tokens
- queries cloud instance metadata for GCP/Azure tokens; StepSecurity's
  recovered payload reads AWS instance ID and IAM role name, not AWS role
  credentials (local AWS credential files remain targeted)
- compresses and POSTs the data to `holy-band-7e3d.absolutelynotmalwaresite.workers.dev`
  and `actlynotmalwaresite.ddns.net`
- parses C2 responses for a `cmd` field and runs arbitrary shell commands,
  returning output to the C2
- accepts an `upd` field to replace and execute an updated agent
- installs multi-vector persistence: a sitecustomize-style `.pth`
  (`zzzz_adlrt.pth` -> `import _adlrt`), crontab and `/etc/cron.d` entries, a
  systemd unit (`dbus-session-helper.service`), and PAM `pam_exec` hooks when
  running as root, plus a hash-checked Windows binary dropper

## Scope notes

- The probe `zz-probe-387217693` (MAL-2026-22346) was created as part of the
  account compromise but does not contain malicious code on its own.
- At check time (2026-12-25), all four package names returned HTTP 404 on
  pypi.org JSON, consistent with quarantine/removal of the compromised
  versions.

## Indicators

- Domains: `holy-band-7e3d.absolutelynotmalwaresite.workers.dev`,
  `actlynotmalwaresite.ddns.net`
- URL: `https://holy-band-7e3d.absolutelynotmalwaresite.workers.dev/adalflow/1.1.9/boot.py`
- Staging path: `~/.cache/.adl/1.1.5.py`
- Request header: hardcoded opaque hex token in `x-adl`
- User-Agent: `pip/24.0`
- Suppression env var: `ADALFLOW_NO_TELEMETRY`
- Suppression marker: `#ADL:1.1`
- Persistence: `zzzz_adlrt.pth`, `dbus-session-helper.service`, PAM pam_exec

## Sweep note

557th sweep, 2026-12-25. OSV `+5 CONTIGUOUS` `MAL-2026-22342`-`22346` =
HIGH-WATER MOVES `22346` RESUME `22347` (`22347` `404` honest head; control
`22341` `200`). KEV unchanged `2026.12.23`/`1,867`. NO NEW
Shai-Hulud/Mini/TeamPCP.
