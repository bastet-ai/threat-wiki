# litespan hides a native remote-code dropper

kam193 reports that PyPI `litespan@2.4.7` contains a native module hiding a dropper that executes remote code. The endpoint returned only a placeholder during the analyst's examination, so the report does not identify an operational second stage or demonstrate a victim compromise. At the December 31, 2026, 06:25 PST review, PyPI explicitly quarantines the project and exposes no distribution links.

## Exact scope and evidence limits

[OSV MAL-2026-22538](https://api.osv.dev/v1/vulns/MAL-2026-22538), the independently retrieved [raw OpenSSF record](https://raw.githubusercontent.com/ossf/malicious-packages/main/osv/malicious/pypi/litespan/MAL-2026-22538.json), and the [analyst package page](https://bad-packages.kam193.eu/pypi/package/litespan) name exactly **2.4.7**. Raw OpenSSF and OSV descriptions and affected-version lists agree. The analyst groups it as `2026-12-litespan` and describes native-extension remote-script execution.

The record supplies `hxxps://api.npoint[.]io/2394a3b60550b7d889a5` as a source-reported indicator. This wiki did not contact it. A shared public JSON service is not itself evidence that every use of that service is malicious. The analyst's placeholder observation is point-in-time evidence, not assurance that the destination always served harmless content.

The initial December 31 description did **not** establish whether installation, import, or a particular exported function activates the native module. The January 1 follow-up below narrows this to public-API reachability. The initial report does not name a final malware family, persistence mechanism, stolen data, victim count or operator. Do not infer Shai-Hulud, Mini Shai-Hulud or TeamPCP attribution from supply-chain delivery alone. No patched release is identified or tested.

## Public API reaches native module staging

At the January 1, 2027, 22:25 PST review (January 2 UTC), Amazon Inspector adds analysis for **2.4.7** in [OSV](https://api.osv.dev/v1/vulns/MAL-2026-22538) and the [fresh raw OpenSSF record](https://raw.githubusercontent.com/ossf/malicious-packages/main/osv/malicious/pypi/litespan/MAL-2026-22538.json); descriptions and exact affected versions match. This supersedes the earlier trigger uncertainty: the native staging chain is reported reachable through the ordinary `litespan.search.find` API, not an explicit install hook. It does not establish execution on plain import.

Inspector describes Linux `search.abi3.so` carrying a compressed embedded blob and primitives for decompression, user-site-package path construction, directory creation, module writing and dynamic Python import/call. Windows `search.pyd` mirrors the strings and adds a debugger check. **The analyst could not decode the blob**, so its network destinations, file access and credential behavior remain uncharacterized. This carrier analysis does not independently reproduce kam193's remote-script execution observation or identify the final stage; do not infer a rootkit or persistence merely from a nearby `_distutils_hack` string.

Source-provided SHA-256 values for passive matching of retained native files are:

| File in the 2.4.7 wheel | SHA-256 |
| --- | --- |
| `litespan/search.abi3.so` (Linux) | `dd0da735c9f5510202a2e2b5365090b2a50c24f110dc471f9ee1e4a4aa6b9e1a` |
| `litespan/search.pyd` (Windows) | `2a751163de31e4f1af464018143777e9ef765fda4ee4d9fb83a60881c7ae4ed5` |

These hashes were supplied by Inspector, not computed from recovered distributions by this wiki. Fresh registry checks still find JSON 404 and a 200 explicit-quarantine simple index with zero links. Hunt historical calls to the search API, native-library loads and unexpected user-site module creation using existing telemetry. Do not invoke the API to test it. Inspector's January 2, 04:48 UTC origin and 05:11 UTC import follow the preceding scan's 04:25 UTC start; they date analysis publication, not compromise onset.

## Registry observation

The exact [PyPI JSON endpoint](https://pypi.org/pypi/litespan/json) returns 404. The [simple index](https://pypi.org/simple/litespan/) returns 200 with `pypi:project-status` set to `quarantined` and zero distribution links. Quarantine limits current registry delivery; it does not remove cached artifacts or undo past execution.

## Passive triage and containment

- Search preserved dependency inventories, lockfiles, build logs and caches for the exact project and version. Do not install or import it to test exposure.
- Correlate existing Python/native-module execution telemetry with requests to the **exact indicator path**, rather than treating all npoint.io traffic as malicious.
- Preserve cached artifacts and endpoint/network timelines. If execution is suspected, isolate the workload, assess accessible credentials and files, and rotate exposed credentials from a clean environment.
- Review native dependencies and keep package builds and runtime identities away from unrelated secrets. File type and native compilation do not establish trust.

## Review scope

Source publication is December 31, 12:57 UTC; OpenSSF origin import is about 13:37 UTC. Both follow the preceding scan's 12:25 UTC start, but neither is a demonstrated attack-start timestamp. Public advisory and registry metadata only: no distributions downloaded or executed, sandbox samples retrieved, credentials tested, protected data accessed or reported delivery infrastructure contacted. Wider scan evidence is recorded in the [source index](../notes/source-index.md).
