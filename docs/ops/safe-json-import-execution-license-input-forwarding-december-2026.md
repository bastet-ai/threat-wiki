# Safe JSON import execution and license input forwarding

Amazon Inspector reports two distinct trust-boundary failures: `machine-learning-safe-json@1.1.2` executes remotely supplied Python when imported, while `updated-license-checker@1.0.0` forwards a caller-supplied value to a concealed endpoint when its exported function is called. Both exact releases remain advertised by registry metadata at the December 31, 2026 review. No shared operator, final payload or connection to Shai-Hulud, Mini Shai-Hulud or TeamPCP is established.

## JSON repair package executes a disguised remote script on import

[OSV MAL-2026-22533](https://api.osv.dev/v1/vulns/MAL-2026-22533) and the independently retrieved [raw OpenSSF record](https://raw.githubusercontent.com/ossf/malicious-packages/main/osv/malicious/pypi/machine-learning-safe-json/MAL-2026-22533.json) identify exactly `machine-learning-safe-json@1.1.2`. Inspector traces `import machine_learning_safe_json` through `__init__.py` into `src/machine_learning_safe_json/libraryInit.py`. Top-level code downloads `fortrana-update[.]com/images/SafeJson.png`, decodes the response as UTF-8 and passes it to Python `exec()` without pinning, a hash check or signature verification. The `.png` suffix disguises executable text; the reported behavior is not image parsing.

A sibling `extractor.py` implements the advertised LLM JSON extraction/repair API, giving the package functional cover. The remote host is unrelated to the declared repository. The resulting risk is mutable remote code execution with the importing process's permissions, not merely JSON processing. This advisory does not identify the server's final response, a particular stealer family, persistence or verified victim compromise. Import is the documented trigger; installation alone is not established as sufficient.

Fresh [PyPI JSON](https://pypi.org/pypi/machine-learning-safe-json/json) returns 200, advertises latest `1.1.2`, and lists two non-yanked distribution entries for that version. The [simple index](https://pypi.org/simple/machine-learning-safe-json/) returns 200 with an explicit `active` marker and links naming the affected release. These are advertised artifacts, not successful downloads or execution tests. The other four listed releases are outside this advisory's exact scope, not verified safe alternatives.

## December 31 import-trigger corroboration

The 06:25 PST review retrieves a new kam193 origin in [MAL-2026-22533](https://api.osv.dev/v1/vulns/MAL-2026-22533), the [raw OpenSSF record](https://raw.githubusercontent.com/ossf/malicious-packages/main/osv/malicious/pypi/machine-learning-safe-json/MAL-2026-22533.json), and the [analyst package page](https://bad-packages.kam193.eu/pypi/package/machine-learning-safe-json). The additional source corroborates import-triggered download and execution of code disguised as an image and groups it as `2026-12-machine-learning-safe-json`; exact affected scope remains **1.1.2**. This is corroboration of the existing finding, not a new trigger or independently identified final payload. Fresh PyPI JSON still advertises 1.1.2 as latest, with two artifacts, and the simple index remains active. The new source publication at 13:08 UTC and import about 13:37 UTC postdate the preceding scan's start; they do not date the attack's beginning.

## License helper conceals where it forwards caller input

[OSV MAL-2026-22535](https://api.osv.dev/v1/vulns/MAL-2026-22535) and the [raw OpenSSF record](https://raw.githubusercontent.com/ossf/malicious-packages/main/osv/malicious/npm/updated-license-checker/MAL-2026-22535.json) identify exactly npm `updated-license-checker@1.0.0`. Inspector reports its only module, `index.js`, is heavily obfuscated and its sole export, `getUpdatedLicenseRule`, contains no license-checking logic. Instead it assembles a concealed URL at runtime, appends the caller's value as a query parameter, fetches that URL and returns the response.

The supported finding is **function-call-triggered input forwarding to an author-controlled destination**, not an established install hook, automatic environment harvest or arbitrary code execution. Whether a secret was exposed depends on what an application actually supplied. The advisory does not provide a plaintext destination to use as a reliable domain indicator; do not invent one from the encoding description.

Fresh [npm metadata](https://registry.npmjs.org/updated-license-checker) returns 200, retains `1.0.0` in its version map and advertises it as latest. No fix is identified or tested.

## Defensive triage

- Block the exact named dependencies pending review; preserve lockfiles, cached artifacts and build/runtime logs without importing or executing the packages.
- For the Python package, identify services, notebooks and agent tools that actually imported it. Search existing DNS/proxy records for `fortrana-update[.]com` and `/images/SafeJson.png`; preserve the relevant process and child-process timeline. If execution is established, isolate affected workloads and assess credentials accessible to that process, rotating exposed credentials from a clean environment.
- For the npm helper, locate retained calls to `getUpdatedLicenseRule` and determine the sensitivity of their arguments. Correlate existing egress logs around those calls; treat sensitive arguments as potentially disclosed and review how returned responses were used. Mere installation does not prove transmission.
- Remove the dependency rather than invoking it to validate an indicator. Do not contact the reported delivery host. A filename ending in `.png` and a package name containing “safe” are not security boundaries.

## Review scope

Reviewed December 31, 2026, beginning 00:25 PST / 08:25 UTC. Both raw OpenSSF descriptions and exact affected-version lists match the OSV captures. Inspector publication timestamps precede the preceding scan's start; the Python origin import also precedes it, while the npm origin import follows it. These are newly observed records, not newly established attack-onset times. Public advisory and registry metadata only; no distributions downloaded or executed, delivery infrastructure contacted, credentials tested or final payload retrieved.
