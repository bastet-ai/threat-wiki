# swiftfetch PyPI import-time RAT

OSV's December 25, 2026 advisory identifies `swiftfetch` versions `2.34.2` and `2.34.3` as malicious requests clones. The reported Windows import-time behavior launches a remote-access payload and establishes logon persistence. Reporter kam193 identifies the embedded payload as QuasarRAT; this wiki has not independently verified that family identification.

## Exposure and registry status

[MAL-2026-22355](https://api.osv.dev/v1/vulns/MAL-2026-22355), first published at 14:35:31 UTC and modified at 15:45:03 UTC, combines Amazon Inspector and kam193 reports. Both named versions are affected. On December 25 at approximately 16:28 UTC, the [PyPI JSON endpoint](https://pypi.org/pypi/swiftfetch/json) returned 404 while the [simple index](https://pypi.org/simple/swiftfetch/) returned 200 with a quarantined project-status marker and no distribution links. Quarantine is not evidence that the package was never installed.

## Defender observables

The advisory describes a background runtime started on import on Windows, an embedded native payload in `swiftfetch/_blob.py`, and injection into `explorer.exe` or `svchost.exe`. It reports a remote-control channel to `195.242.119[.]141` on TCP port `1337` and a per-user Windows Run value named `OneDriveSync` that relaunches Python at logon. These are source-reported behaviors, not execution observed by this wiki.

Useful evidence-file SHA-256 values published by Amazon Inspector for version `2.34.2`:

| File | SHA-256 |
| --- | --- |
| `swiftfetch/_runtime.py` | `ffde5f8d3e6597255df77a24446dcd73a7f20d85e1308597176ce6eaab6bb738` |
| `swiftfetch/_blob.py` | `e00907eb6acfc1f634387cb1e2cbaa2e8b20ee65fe935c85e3659f463d81172e` |

## Defensive response

- Search dependency inventories, lockfiles, retained wheels and installation logs for both exact versions. Block them in internal package proxies and quarantine cached copies without importing them.
- On Windows hosts where the package was imported, isolate affected systems and preserve EDR, process, network and registry evidence. Correlate Python activity with the reported destination, injection alerts and the `OneDriveSync` Run value. That value name alone is not conclusive.
- Remove the package and investigate persistence and injected processes; uninstalling a Python dependency alone is not a complete response. Rotate potentially exposed credentials from a clean device after containment.
- The reported execution path is Windows-specific. Do not generalize that into a safety verdict for other systems or unlisted versions.

## Evidence limits and review

Reviewed December 25, 2026, 08:25 PST run. Public advisory and registry metadata only; no distributions were downloaded, decoded, imported or executed, and no reported remote-control endpoint was contacted. No evidence here links this package to Shai-Hulud, Mini Shai-Hulud or TeamPCP.

OSV control `22354` and new records `22355`-`22356` returned 200; `22357`-`22360` returned 404. Resume at `22357`. CISA KEV remained `2026.12.23` / 1867. Priority feed heads were unchanged; priority-topic searches did not establish a new family incident within the retrieved sources, not proof of absence.
