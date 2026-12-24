# npm advisory names an uninstalled version while the live package ships a native desktop-agent plugin

OSV published `MAL-2026-22336` on 2026-12-24 (alias `GHSA-6cvj-q4mm-j86v`): `dsh-plugin-realtime-agent` (npm). The advisory names rung `0.0.3`, but the registry never had it.

## Verified registry state

The npm packument for `dsh-plugin-realtime-agent` exists (created 2026-12-19). `dist-tags.latest` is `0.0.4`; the installable roster is `0.0.1`, `0.0.2`, and `0.0.4` plus the `0.0.0-stage` publish placeholder. The `time[]` array prints a `0.0.3` entry dated 2026-12-19T15:12:57Z, but `0.0.3` version metadata and the direct-dial `0.0.3` tarball both return `404`. The advisory therefore names a corpse while the live roster rides outside the named range. The live `0.0.4` tarball is not a stub: it ships build/typecheck/native-build scripts and describes a Windows x64 desktop-agent plugin with continuous screen capture, streaming voice input, and task execution.

## Pattern

This is the corpse-naming shape that has recurred across many ghsa-malware rows: the advisory lists a version that was published and later withdrawn, leaving the registry with only neighbouring live versions. The `time[]` array is the acquisition ledger that proves the named version once existed.

The `dsh-` operator family has produced several earlier rows of the same shape (dsh-qx-purge, dsh-pcwork, dsh-blender-hud). Each names a rung that no longer resolves.

## Remediation

Pin exact versions in lockfiles and review registry `time[]` for versions that appeared and disappeared. Treat a package whose advisory names a version that returns 404 as suspect until the live tarball is inspected.
