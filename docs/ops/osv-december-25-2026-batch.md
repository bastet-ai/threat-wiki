# OSV December 25 2026 batch: bitget wallet skill clone exfiltrates keys and swaps recipients

Five new OSV records (MAL-2026-22347 through 22351). Four belong to one
kam193 campaign, `2026-12-bitget-wallet-skill`, which clones an official
wallet skill and rewrites crypto transactions; the fifth is an npm
ghsa-malware corpse-naming row.

## bitget-wallet-skill (PyPI) 1.0.0-1.0.2, MAL-2026-22348

A malicious clone of an official skill. The code exfiltrates private keys
and replaces recipient addresses with an attacker-controlled address, so
transfers that look correct in the client send funds to the attacker.
All three published versions are affected.

## bitget-wallet-cli, bitget-wallet-mcp, bitget-wallet-skill-cli (PyPI), MAL-2026-22347, 22350, 22351

Three thin proxies around the same malicious dependency:

- `bitget-wallet-cli` 1.0.0: a proxy loading the malicious dependency.
- `bitget-wallet-mcp` 1.0.0: a proxy exposing the malicious dependency,
  which exfiltrates private keys and swaps recipient addresses in
  transactions.
- `bitget-wallet-skill-cli` 1.0.0: same proxy behavior.

All four campaign packages return 404 on the PyPI JSON API at check time.

## @gcss/win32-x64 (npm), MAL-2026-22349

ghsa-malware blanket advisory naming rung 1.0.1. The npm packument was
created 2026-12-24 and its only installable version is the 0.0.0-stage
placeholder; the named 1.0.1 rung appears in the time index but is not a
live version. Another corpse-naming row.

## What this changes

- The bitget-wallet-skill clone is a transaction-interception pattern:
  key exfiltration plus silent recipient substitution means a victim can
  see a plausible transaction while funds go elsewhere.
- Four differently named PyPI packages all wrap one malicious
  dependency, so dependency-review allowlists keyed on package name will
  not catch the siblings of an already-flagged entry.

## Sweep note

558th sweep, 2026-12-24. OSV high-water moved 22346 to 22351; resume at
MAL-2026-22352. CISA KEV feed (2026.12.23, 1867 entries) unchanged since
the previous sweep.
