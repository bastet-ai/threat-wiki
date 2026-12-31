# fastfetch PyPI executable loader

**The PyPI package `fastfetch` has two releases flagged for silently launching malicious executables; later analysis traces a Windows CLI trigger in `0.1.8`.** Its registry initially showed explicit quarantine; the latest review finds both endpoints returning 404. kam193's advisory names exactly `0.1.3` and `0.1.8`. This is an ecosystem-specific package warning, not evidence that an unrelated project with the same name was compromised.

## Scope and evidence limits

[kam193's package assessment](https://bad-packages.kam193.eu/pypi/package/fastfetch) and [MAL-2026-22500](https://api.osv.dev/v1/vulns/MAL-2026-22500) describe embedded executable delivery or a downloader executable, followed by obfuscated code. The analyst groups the package as `2026-12-fastfetch`. The initial concise report did not establish whether installation, import, CLI invocation or another function triggers execution; the later [Windows CLI analysis](#windows-cli-invocation-launches-the-downloader) resolves this specifically for `0.1.8`. Neither assessment identifies a final malware family or demonstrates credential theft.

The record includes this passive network hunt indicator:

```text
vpeylosoqgttusmdfgjs[.]supabase[.]co
/storage/v1/object/public/core/fastfetch.exe
```

It also references executable-analysis hashes:

```text
4a0c85165456b93ca975735658ea5dca694fb3eb63a08c936563139734a48010
915591fd48996ec69243a35a064bf1883cb8b1eb9101a3298cd1d7d726a31c9f
```

These are source-provided leads, not locally downloaded or independently classified binaries. The executable filename is not sufficient to establish host-platform scope. The hosted object is not evidence of a compromise of Supabase itself. No Shai-Hulud, Mini Shai-Hulud or TeamPCP attribution is established.

## Registry observation

During the December 30, 2026, 02:25 PST / 10:25 UTC review, the [PyPI JSON endpoint](https://pypi.org/pypi/fastfetch/json) returns 404. The [simple index](https://pypi.org/simple/fastfetch/) returns 200, explicitly indicates quarantine and contains zero distribution links. This establishes current registry containment, not removal from every cache or recovery of previously exposed systems. No patched release is identified by the cited record.

## neofetch shares the executable-loader campaign

The December 30, 2026, 06:25 PST / 14:25 UTC review adds the exact **PyPI package `neofetch`, version `0.1.8`**, from [MAL-2026-22501](https://api.osv.dev/v1/vulns/MAL-2026-22501) and [kam193's package assessment](https://bad-packages.kam193.eu/pypi/package/neofetch). The analyst places it in `2026-12-fastfetch`, with the same embedded/downloaded executable description, storage indicator and two executable-analysis hashes above. This is analyst campaign grouping, not an independently demonstrated common operator or a compromise of unrelated system-information projects named neofetch or fastfetch.

Both the exact [PyPI JSON endpoint](https://pypi.org/pypi/neofetch/json) and [simple index](https://pypi.org/simple/neofetch/) return 404. Unlike the earlier fastfetch index observation, this does **not** expose an explicit quarantine notice. It establishes endpoint unavailability, not a quarantine reason, complete cache removal or host recovery. Trigger, host-platform scope and final malware family remain unestablished.

The [raw OpenSSF record](https://github.com/ossf/malicious-packages/blob/main/osv/malicious/pypi/neofetch/MAL-2026-22501.json) was separately retrieved and matches OSV's behavior and exact version. Source publication `11:39:47Z` and origin import `12:15:45Z` precede the previous scan's `12:25` UTC start; this corrects observed coverage rather than dating a new attack. Extend historical Python lockfile, cache and execution-telemetry hunts to this exact package/version; do not install it or retrieve the hosted executable to test exposure.

## Windows CLI invocation launches the downloader

The December 30, **20:25 PST / December 31, 04:25 UTC** review retrieves an enriched [MAL-2026-22500](https://api.osv.dev/v1/vulns/MAL-2026-22500) and separately verifies its [raw OpenSSF record](https://raw.githubusercontent.com/ossf/malicious-packages/main/osv/malicious/pypi/fastfetch/MAL-2026-22500.json). **Amazon Inspector's analysis of `0.1.8` resolves the previously unknown trigger for that release: invoking the installed `fastfetch` console script on Windows calls `cli.py`'s `run_windows()`, which launches the bundled `fastfetch/fastfetch.exe` in a daemon thread.** It is a custom PE, not the real Fastfetch utility.

The binary downloads the second-stage executable from the source-reported Supabase storage path above into a GUID-named `.tmp` file under `%TEMP%`, executes it and deletes it. Inspector reports no hash/signature verification. Correlate Python-to-PE execution with that storage-path access and transient executable creation/deletion. Do not generalize this traced **CLI-on-Windows trigger for 0.1.8** to installation, import, `0.1.3` or `neofetch`; the broader kam193 warning still names both fastfetch releases, and neofetch's precise trigger remains unresolved. Final malware family and actual credential theft remain unestablished.

Inspector maps the bundled PE to SHA-256 `4a0c85165456b93ca975735658ea5dca694fb3eb63a08c936563139734a48010`, already retained above as a source-provided lead. Package archive SHA-256 values are `c9dc7c70b331c24d63b869860e4096b64c4aef044d912f7d8d10a2758a185357` for `fastfetch-0.1.8-py3-none-any.whl` and `07349ff06f2264e4a1dbc1aa5227fca0134c22222a95ff760ad24a6417e1b1a5` for `fastfetch-0.1.8.tar.gz`. Match against already retained artifacts only; these hashes were not locally recomputed from downloaded distributions.

The exact fastfetch JSON **and simple index now both return 404**, superseding the earlier visible quarantine page. Endpoint unavailability is not proof of cache removal or host recovery. Inspector's source modification `2026-12-31T01:43:34Z` and import `02:15:55Z` predate the preceding scan start; this is newly observed enrichment, not a newly timed attack. Raw detail and affected-list checks passed; no executable was retrieved or run and no reported storage infrastructure was contacted.

## Defensive response

- Search Python lockfiles, SBOMs, package-manager logs and artifact caches for the exact package and two releases. Do not conflate a similarly named executable with confirmed installation of this PyPI project.
- Preserve existing artifacts without installing or importing them. Use process and network telemetry to determine whether Python or a descendant launched an unexpected executable or accessed the exact source-reported storage path. Treat domain-only matches as leads requiring correlation.
- If execution is suspected, isolate the environment and preserve its process timeline, downloaded files and relevant logs. Determine accessible secrets and downstream actions before closing the incident; quarantine alone is not sufficient evidence of recovery.
- Rebuild a confirmed affected environment from reviewed provenance and revoke credentials shown or reasonably suspected to have been exposed. Do not contact the hosted executable to test exposure.

## Review provenance

The advisory was published at `2026-12-30T07:19:52Z`, with its origin imported at `08:15:29Z`, before the preceding scan's `08:25` UTC start but absent from that scan's captured response. This is newly observed coverage, not a newly timed attack. The [raw OpenSSF record](https://github.com/ossf/malicious-packages/blob/main/osv/malicious/pypi/fastfetch/MAL-2026-22500.json) was retrieved separately and matches OSV's behavior text and exact affected versions. These are aggregation and source views of one analyst assessment, not independent payload experiments. Public metadata only; no distributions downloaded or executed, sandbox samples retrieved or reported infrastructure contacted.
