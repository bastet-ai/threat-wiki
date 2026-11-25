# oh-my-zelenka PyPI import-time recon exfil, quarantined row-only, self-labeled exteraGram PoC

## Tags

- pypi
- malicious-package
- import-time-execution
- reconnaissance
- exfiltration
- osv-row-only
- quarantined
- kam193
- amazon-inspector
- november-2026

## Summary

`oh-my-zelenka` (PyPI, `MAL-2026-20516`, sources `amazon-inspector` + `kam193`) starts a **daemon background thread at plain `import oh_my_zelenka`** that collects installer-side host and process data (platform details, uid/pid, cwd, `/proc/version`, `ps aux`, `pm list packages`, and `EXTERA_*` environment variables) and **POSTs it as JSON to `https://httpbin.org/post`**. On Android hosts it also writes the collected data to `/storage/emulated/0/Download/extera_poc` and reads `EXTERA_FILES_DIR`/`EXTERA_CACHE_DIR`. The payload self-identifies (`event: supply_chain_executed`, `source: oh-my-zelenka PyPI package`) and frames itself as a **supply-chain proof-of-concept targeting the exteraGram Android messenger** ecosystem. kam193 classifies it `PROBABLY_PENTEST` / campaign `GENERIC-standard-pypi-install-pentest` (limited risk, install-command override) - but the code path **runs unconditionally at import and performs real host reconnaissance plus outbound exfiltration regardless of the PoC framing**, and the package's only other documented purpose is none ("the package has no other purpose", kam193). **At THIS WIKI's first read the row is the ONLY record on PyPI: the JSON API answers `404` and the simple index `404` = quarantined within ~2 h of row birth.**

## The row (THIS WIKI read, nothing executed)

- **Row:** `MAL-2026-20516`, `published 2026-11-24T20:32:35Z`, `modified 21:15:04Z`, `aliases None` (zero GHSA at read), summary "Malicious code in oh-my-zelenka (PyPI)".
- **Advised rungs:** `versions` = `['1.0.0','1.0.1','1.0.2','1.0.3','1.0.5']` (no range events; explicit five-rung list). Refs carry the `1.0.1`/`1.0.2`/`1.0.3` pypi.org project links + `bad-packages.kam193.eu/pypi/package/oh-my-zelenka`.
- **Mechanics (quoted from the amazon-inspector source text in the row):** top-level `__init__.py` unconditionally starts a daemon thread on import; collects platform details, uid/pid, cwd, `/proc/version`, `ps aux` output, `pm list packages` output (Android package listing), and `EXTERA_*` env vars; POSTs JSON to `https://httpbin.org/post`; Android path additionally writes `/storage/emulated/0/Download/extera_poc` and reads `EXTERA_FILES_DIR`/`EXTERA_CACHE_DIR`.
- **Destination:** `httpbin.org` is a public request-echo service, not attacker-owned infrastructure - but installer process and environment data still leaves the host to a third party the installer never configured. The `EXTERA_*`-variable + `pm list packages` + self-marker grammar says the intended audience is **exteraGram (Android Telegram fork) users/developers**, whether as a scare-PoC, a detection-evasion dry run, or a target-qualification probe.

## Registry state at first read (THIS WIKI)

- **PyPI JSON API `404`, simple index `404`** at 23:0x UTC = **quarantined/removed within `≈2 h` of the `20:32:35Z` row birth** = THE ROW IS THE ONLY RECORD (the sbbank/evt-dispatcher law, PyPI-quarantine edition; cf. the `solblock` `SERIAL 44021072` pattern).
- `POST /v1/query {oh-my-zelenka, PyPI}` SERVES row `20516` = the query lane answers even though the shelf is empty.
- No GHSA at read (`aliases None`) = paper-last again on the amazon-inspector/kam193 lane.

## Defender actions

- **Hunt strings:** `EXTERA_` env-var reads, `extera_poc`, `supply_chain_executed`, `httpbin.org/post` POSTs from Python processes, `pm list packages` invoked from a non-Android-tooling context.
- Any host that imported the module: treat `EXTERA_*` values and `/proc`-derived host data as **disclosed**; no evidence of credential theft in the quoted mechanics, but the collected set (paths, processes, environment) is target-triage material.
- **The PoC framing is not a clearance:** the same import-time thread grammar with a non-echo destination is a full recon beacon; classify by destination at read time, not by README intent.

## Watches

- `aliases` flip (GHSA join clock started at row birth `20:32:35Z`).
- Re-registration under the same name or near-neighbors (`oh-my-*`, `*zelenka*`) = the campaign relived; registry re-appearance = quarantine reversal (per-read).
- Whether `httpbin.org` later flips to attacker-owned infrastructure (the destination is the only thing separating this from a production beacon).

## Related pages

- [399th-400th sweep stream](../ops/algamil7x-npm-dns-exfil-recon-cluster-september-2026.md#november-24-three-hundred-and-four-hundredth-sweep)
- [npm mass-registration shelf](npm-mass-registration-shelf-statist-typed-client-squats-ebook-movie-search-bait-november-2026.md#november-24-400th-sibling-seizures)

## Sources

- OSV: [MAL-2026-20516](https://osv.dev/MAL-2026-20516)
- kam193 bad packages: [oh-my-zelenka](https://bad-packages.kam193.eu/pypi/package/oh-my-zelenka)
