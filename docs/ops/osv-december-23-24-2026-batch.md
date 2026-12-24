# OSV Dec 23-24 batch: claudeeyes import-time RAT, plus six npm husks

**First seen:** 2026-12-23 (OSV `MAL-2026-22303` through `MAL-2026-22309`).

**Severity note:** all rows below are OSV malicious-package records. Where the source advisory is the standard `ghsa-malware` blanket text with no mechanism detail, that limitation is stated rather than filled in.

## claudeeyes (PyPI): import-time credential exfiltration, persistence, and command polling

`claudeeyes` (OSV `MAL-2026-22305`, kam193, campaign `2026-12-claudeeyes`) ships rungs `1.0.4`, `1.0.5`, `1.1.0`, and `1.2.0`. Importing the package exfiltrates credentials, sensitive files, and SSH keys, establishes persistence, and polls for commands to execute. The package uses obfuscation, sandbox detection, and a `.pth` file (`abuses-pth`). PyPI JSON for the project returns `404` and the simple index returns `200`, consistent with a quarantined listing at the time of the 545th sweep (2026-12-23).

## npm rows (ghsa-malware)

The remaining six rows are npm `ghsa-malware` records. No mechanism beyond the blanket advisory was available for them in the OSV record, so the notes below stick to what the registry packument shows.

| OSV | Package | GHSA | Registry check |
| --- | --- | --- | --- |
| `MAL-2026-22303` | `replit-agent` | `GHSA-4g63-ffv8-j9xh` | Packument created `2026-12-23T16:51:45Z`; only installable rungs `0.0.0-stage` and `0.0.1-security`; `0.0.1-security` is a `security holding package` stub with no dependencies and no scripts. Husk shape. |
| `MAL-2026-22304` | `@dcdavidev/thehouse-win32-x64` | `GHSA-rf2j-px52-5wjx` | Advisory names rung `2.9.1`; packument (created `2026-11-30`) lists only `0.0.0-stage` and `2.9.0` (`latest`). Corpse-naming shape. |
| `MAL-2026-22306` | `lane-m-ws-be8706` | `GHSA-5hcg-vc96-fxcf` | Packument created `2026-12-23T21:59:15Z`; only `0.0.0-stage` and `0.0.1-security`. Husk shape. |
| `MAL-2026-22307` | `quiet-lantern-a88c` | `GHSA-92v7-9cq7-pjcw` | Packument created `2026-12-23T21:51:06Z`; only `0.0.0-stage` and `0.0.1-security`. Husk shape. |
| `MAL-2026-22308` | `quiet-lantern-ae19c5` | `GHSA-49x2-mxjf-856f` | Packument created `2026-12-23T21:59:19Z`; only `0.0.0-stage` and `0.0.1-security`. Husk shape. |
| `MAL-2026-22309` | `tiny-redwood-ae19c5` | `GHSA-rf83-2f8x-62v5` | Packument created `2026-12-23T21:59:24Z`; only `0.0.0-stage` and `0.0.1-security`. Husk shape. |

The `quiet-lantern-a88c` / `quiet-lantern-ae19c5` / `tiny-redwood-ae19c5` trio was published within eight minutes of each other (21:51-22:07 UTC) and shares the same suffix grammar (`-ae19c5`); `lane-m-ws-be8706` arrived in the same window.

## Sweep note (545th, 2026-12-23)

OSV walk `22303`-`22309` all `200`, contiguous; `22310`-`22335` all `404` honest head. High-water moves `22302` -> `22309`; resume `22310`. KEV unchanged at `2026.12.23` / 1,867. No new Shai-Hulud / Mini Shai-Hulud / TeamPCP this sweep.
