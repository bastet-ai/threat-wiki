# fastfetch PyPI executable loader

**The PyPI package `fastfetch` has two releases flagged for silently launching malicious executables; its registry index now explicitly shows quarantine.** kam193's advisory names exactly `0.1.3` and `0.1.8`. This is an ecosystem-specific package warning, not evidence that an unrelated project with the same name was compromised.

## Scope and evidence limits

[kam193's package assessment](https://bad-packages.kam193.eu/pypi/package/fastfetch) and [MAL-2026-22500](https://api.osv.dev/v1/vulns/MAL-2026-22500) describe embedded executable delivery or a downloader executable, followed by obfuscated code. The analyst groups the package as `2026-12-fastfetch`. The concise report does not establish whether installation, import, CLI invocation or another function triggers execution, nor does it identify a final malware family or demonstrate credential theft.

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

## Defensive response

- Search Python lockfiles, SBOMs, package-manager logs and artifact caches for the exact package and two releases. Do not conflate a similarly named executable with confirmed installation of this PyPI project.
- Preserve existing artifacts without installing or importing them. Use process and network telemetry to determine whether Python or a descendant launched an unexpected executable or accessed the exact source-reported storage path. Treat domain-only matches as leads requiring correlation.
- If execution is suspected, isolate the environment and preserve its process timeline, downloaded files and relevant logs. Determine accessible secrets and downstream actions before closing the incident; quarantine alone is not sufficient evidence of recovery.
- Rebuild a confirmed affected environment from reviewed provenance and revoke credentials shown or reasonably suspected to have been exposed. Do not contact the hosted executable to test exposure.

## Review provenance

The advisory was published at `2026-12-30T07:19:52Z`, with its origin imported at `08:15:29Z`, before the preceding scan's `08:25` UTC start but absent from that scan's captured response. This is newly observed coverage, not a newly timed attack. The [raw OpenSSF record](https://github.com/ossf/malicious-packages/blob/main/osv/malicious/pypi/fastfetch/MAL-2026-22500.json) was retrieved separately and matches OSV's behavior text and exact affected versions. These are aggregation and source views of one analyst assessment, not independent payload experiments. Public metadata only; no distributions downloaded or executed, sandbox samples retrieved or reported infrastructure contacted.
