# Rust companion extensions steal Steam sessions

Socket's December 23, 2026 report identifies six Chrome extensions posing as Rust companions that steal Steam sessions and lure users into inventory transfers.

## Findings and hunt leads

The names include Rust+WebHelp and Rust+ Helper. Theft occurs in the background, independently of the fake BotCheck verification flow. The original collector was `staticwebhelp[.]com`; December updates changed infrastructure, so that domain alone is insufficient for hunting.

Example extension identifiers from the report:

- `delnfaddfehffgbdgbhkikddflbnnfen`
- `dlhcgfbkaihoilahhakondhppbofkgip`

This is a partial list; use Socket's full indicator table for coverage.

## Defensive response

Inventory installed extension IDs and preserve versions before removal. Revoke affected Steam sessions from a clean browser and inspect trades. Do not approve inventory transfers described as verification. Restrict extension installation and review cookie-access permissions.

## Source and limits

[Socket research, December 23, 2026](https://socket.dev/blog/rust-steam-chrome-extensions), reviewed December 25. This note summarizes public analysis; no extension or collector was executed or contacted. Store removal and domain suspension do not establish that stolen sessions are harmless.
