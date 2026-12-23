# OSV December 22-23 batch: okki scopes, wallet stealer and Telegram infostealers

**Category:** ops
**First seen:** 2026-12-22 to 2026-12-23 (OSV `MAL-2026-22269`-`22299`)
**Last verified:** 2026-12-23 (OSV API walk)

## Tags
- ops
- OSV
- npm
- PyPI
- supply-chain
- malicious-package
- husk
- Amazon-Inspector
- kam193
- ghsa-malware

## Summary

OSV published 31 contiguous `MAL-2026-22269`-`22299` records between December 22 and December 23. The batch is dominated by a 26-name npm husk burst across three scopes (`@okki-aireach`, `@okki-global`, `@okkishops`). The rest are a credential and wallet stealer (`wsebetvsex`), a Baileys fork (`@vinzzstarid/baileys`), two Telegram infostealers, and a single utility husk (`termtint`).

## @okki-* husk fleet (26 names, `22270`-`22295`)

All `ghsa-malware` records in the standard `0.0.0-stage`/`0.0.1-security` husk grammar (security holding package stub, no scripts):

- **`@okki-aireach/*` (11 names, `22270`-`22280`)**: `aireach-cli` plus platform rungs `darwin-arm64`, `darwin-x64`, `linux-arm64`, `linux-x64`, `mac-arm64`, `mac-x64`, `win32`, `win64`, `windows-ia32`, `windows-x64`.
- **`@okki-global/*` (3 names, `22281`-`22283`)**: `okki-claw`, `okki-go`, `okki-go-taroball`.
- **`@okkishops/*` (12 names, `22284`-`22295`)**: `aireach-cli` plus darwin/linux/windows rungs, and `social-cli` plus `darwin-arm64`, `darwin-x64`, `linux-x64`, `win32-x64`.

The platform-rung fan-out under a single brand scope is the tell: 26 advisory rows for what is one CLI tool.

## Payload rows

- **`wsebetvsex` (`22269`, PyPI, amazon-inspector)**: credential and wallet stealer.
- **`tg-host-helper-99` (`22298`, PyPI, kam193)**: during installation, exfiltrates sensitive files and environment variables; MALICIOUS campaign tag.
- **`tg-sync-flash-88` (`22299`, PyPI, kam193)**: same install-time exfiltration profile.
- **`@vinzzstarid/baileys` (`22297`, npm, amazon-inspector)**: Baileys fork registering a `connection.up` handler; joins the long-running trojanized-Baileys line.
- **`termtint` (`22296`, npm, ghsa-malware)**: single husk row.

## Shelf

- OSV high-water moves to `22299`; resume `22300`. `22300`-`22319` all `404` honest head at check.
- KEV `2026.12.22`/`1,863` (no move since the 538th sweep).
- NO NEW Shai-Hulud/Mini/TeamPCP.

## Sweep note

539th sweep, 2026-12-23. Walked `22207`-`22319`; `22207`-`22268` already captured in the December 21-22 batch page. This page captures the remaining `22269`-`22299`.
