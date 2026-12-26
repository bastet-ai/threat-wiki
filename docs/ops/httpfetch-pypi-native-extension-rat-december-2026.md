# httpfetch PyPI native-extension RAT

The December 26, 2026 [OSV advisory MAL-2026-22358](https://api.osv.dev/v1/vulns/MAL-2026-22358) identifies four malicious `httpfetch` releases: `1.0.0`, `1.1.0`, `2.0.0` and `2.1.0`. Reporter [Kamil Mańkowski (kam193)](https://bad-packages.kam193.eu/pypi/package/httpfetch) describes a legitimate-library clone whose malicious native extension activates when a special function is called. Do not conflate this trigger with automatic execution on import.

## Reported behavior and observables

The source describes encrypted payload chunks, a native-extension loader and Donut-mediated loading of QuasarRAT into another process. It reports persistence and browser-data theft, with tentative cryptocurrency-address sweeping. The advisory does not name the activating function, persistence mechanism or injected process. This wiki has not independently verified the payload family or execution path.

Source-reported network indicators, defanged for handling:

| Type | Indicator |
| --- | --- |
| Domain | `micwinsrvres[.]duckdns[.]org` |
| IPv4 | `195.242.119[.]141` |

The IP also appears in the [swiftfetch advisory](swiftfetch-pypi-import-time-rat-december-2026.md). Shared infrastructure is a correlation lead, not proof of common authorship or a Shai-Hulud, Mini Shai-Hulud or TeamPCP link. Do not transfer swiftfetch's port, Run value or import-time trigger to httpfetch without additional evidence.

## Registry status

During the December 26, 08:25 PST review, [PyPI project JSON](https://pypi.org/pypi/httpfetch/json) returned 404. The [simple index](https://pypi.org/simple/httpfetch/) returned 200 with `pypi:project-status` set to `quarantined` and no distribution links. This is a registry observation, not evidence that historical installs were harmless or that cached artifacts are gone.

## Defensive response

- Search inventories, lockfiles, package caches and install logs for the exact name and affected versions. Block these releases in internal registries; preserve suspect artifacts without importing or calling them.
- For installations with possible execution, isolate affected hosts and retain EDR, DNS, network, browser-access and persistence evidence. Correlate Python/native-module activity with the reported indicators rather than treating an IP match alone as attribution.
- Investigate browser session theft and revoke exposed sessions as appropriate. Rotate potentially exposed credentials from a clean system after containment. Removing the package alone does not remediate reported persistence.
- An unknown function trigger is an evidence gap, not a safe-use recipe. Neither installation alone nor an import-only test establishes that the reported malicious path ran or cannot run.

## Evidence limits and review

Reviewed December 26, 2026, 08:25 PST run. Public advisory, reporter page and registry metadata only; no distributions downloaded, decoded, imported or executed, and no reported malicious endpoint contacted. OSV published the record at 14:32:42 UTC and modified it at 15:15:03 UTC that day.

OSV controls `22356` and `22357` were unchanged; new `22358` returned 200 and `22359` through `22364` returned 404. Resume at `22359`. KEV captured version/count/recent rows remained `2026.12.23` / 1867. First eight Wiz, Socket, Snyk, Unit 42 and Microsoft feed entries were unchanged; StepSecurity and JFrog listings were byte-identical to the prior capture. Akamai returned 403 and GitHub Atom 406. Priority-topic Bing RSS searches returned unrelated results and were unusable for incident discovery; this review cannot establish absence of family activity.
