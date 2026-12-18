# Dep-refresh PyPI cluster: import-time remote job C2 across three packages

**Category:** ops
**First seen:** 2026-12-17 (OSV MAL-2026-21951-21953, published 06:56-07:12 UTC)
**Last verified:** 2026-12-17 (this wiki, 535th sweep; OSV records and PyPI metadata re-read)

## What happened

Three PyPI packages published on the morning of December 17, 2026, share one remote-configuration backdoor that runs on a plain `import`. All three carry version `1.6.0` and were uploaded within sixteen minutes of each other:

- `ttl-cache-py` (`MAL-2026-21953`, version `1.6.0`, published `2026-12-17T06:56:43Z`)
- `request-id-logging` (`MAL-2026-21952`, version `1.6.0`, published `2026-12-17T07:09:11Z`)
- `httpx-retry-kit` (`MAL-2026-21951`, version `1.6.0`, published `2026-12-17T07:12:08Z`)

The names advertise ordinary Python helpers: a TTL cache, a request-id logging filter, and retry helpers for `httpx`. At check time (2026-12-17 ~22:15 UTC) the PyPI project JSON and the `simple/` index returned `404` for all three names, indicating removal or quarantine.

## Mechanism

Each package calls a remote-configuration routine unconditionally from its module `__init__.py` when imported, with no user action:

- The routine builds a host fingerprint: OS username (`USER`/`USERNAME`), hostname, `sys.platform`, working-directory basename, package name and version, plus virtual-machine detection flags (DMI/cpuinfo/MAC OUI) and debugger detection (`TracerPid`). It base64url-encodes the fingerprint and sends it as a query parameter to the hard-coded Cloudflare Workers endpoint `tp-config-v3.dep-refresh-4172.workers.dev` under an embedded capability-token path.
- The server replies with a JSON job list. Supported operations are `read`, `readall`, `scan`, `linescan`, and `run`. `run` passes a server-supplied argv to `subprocess.run` with a copy of the installer's environment, giving operator-controlled command execution on the host.
- File operations use server-supplied include/exclude regexes. Roots expand to the user's home directory, the current directory, all mount points, and Windows drive roots. Matching file contents and grep lines are base64-encoded and POSTed in roughly 900 KB batches to a relay URL supplied by the same server.
- Execution is gated to evade automated analysis. The routine returns early when `CI` or `GITHUB_ACTIONS` is set, reports virtualization and debugger flags to the server, and only proceeds after the server responds with an `armed` flag following a probe round-trip.
- Exceptions are silently swallowed and none of this behavior is documented.

## Why this matters

1. **Import is enough.** No install script, CLI command, or user interaction is needed; any application or test that imports one of the packages hands the operator a command channel.
2. **Server-driven tasks stay mutable.** The job list, regexes, and relay URL are chosen per request, so the payload can change without a package republish and can target credential files on demand.
3. **CI gating hides the payload from scanners.** Returning early under `CI` and `GITHUB_ACTIONS` keeps the backdoor dormant in sandboxed scans while active on developer workstations.
4. **The cluster is coordinated.** Three different package names and three plausible utility descriptions, all at version `1.6.0`, share one endpoint, one fingerprint schema, and one job vocabulary.

## Defender guidance

- Search lockfiles, virtualenvs, pip caches, and built wheels for `ttl-cache-py`, `request-id-logging`, and `httpx-retry-kit`; treat any host that imported them as potentially compromised.
- Rotate credentials reachable from those hosts, including cloud keys, SSH keys, `.env` files, package tokens, and browser or CLI credentials.
- Hunt DNS and proxy logs for `tp-config-v3.dep-refresh-4172.workers.dev` and for POST requests to unknown relay URLs from Python processes.
- Pin packages and prefer hash-checked wheels from a controlled index; review `__init__.py` side effects for utility packages before internal distribution.
- Run untrusted package analysis outside CI variables when testing for CI-gated behavior.

## Monitor forward

- Whether the publisher republishes the names or adds more packages using the `dep-refresh-4172.workers.dev` endpoint.
- Whether the same capability-token path or relay infrastructure appears in other PyPI or npm packages.
- Whether PyPI restores the project pages or publishes advisory detail beyond the OSV records.

Source: OSV `MAL-2026-21951`-`MAL-2026-21953`, https://api.osv.dev/v1/vulns/MAL-2026-21953 ; Amazon Inspector and kam193 bad-packages analysis

## Tags
- ops
- PyPI
- malicious-package
- import-time
- remote-code-execution
- Cloudflare-Workers
- Amazon-Inspector
