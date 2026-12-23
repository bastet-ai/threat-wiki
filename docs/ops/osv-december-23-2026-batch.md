# OSV Dec 23 2026 batch: tg-sync-flash-90/91/93 Telegram infostealers

Three new OSV MAL rows landed on Dec 23, 2026 (`MAL-2026-22300`-`22302`), all from kam193's `2026-12-tg-hosting-utils` campaign, which the [Dec 22-23 batch](osv-december-22-23-2026-batch.md) already recorded at rows `22298`-`22299` (`tg-host-helper-99`, `tg-sync-flash-88`). The campaign keeps publishing sequentially numbered install-time infostealer PyPI packages that exfiltrate sensitive files and environment variables, overriding the install command in setup.py, with Telegram-bot delivery.

- **`tg-sync-flash-90` (`22300`, PyPI, kam193)**: rungs `0.1.0`/`0.1.1`, published `2026-12-23T07:45:18Z`. During installation, exfiltrates sensitive files and env variables via a Telegram bot (MALICIOUS campaign tag `2026-12-tg-hosting-utils`).
- **`tg-sync-flash-91` (`22301`, PyPI, kam193)**: rung `0.1.0`, published `2026-12-23T07:46:40Z`. Same install-time exfiltration profile as `tg-sync-flash-90`.
- **`tg-sync-flash-93` (`22302`, PyPI, kam193)**: rung `0.1.0`, published `2026-12-23T08:18:26Z`. Same install-time exfiltration profile; note the numbering skips `92` in this OSV window.

The `tg-sync-flash-*`/`tg-host-helper-*` sequence now spans at least `88`-`99` in the OSV window, consistent with a single operator minting numbered infostealer packages on a fixed cadence.

## Shelf status after this batch

- OSV high-water moves to `22302`; resume at `22303`. Rows `22303`-`22325` returned `404` (honest head).
- CISA KEV catalog unchanged: `2026.12.22`/`1,863` rows.
- No new Shai-Hulud, Mini Shai-Hulud, or TeamPCP activity.

*(540th sweep, Dec 23, 2026.)*
