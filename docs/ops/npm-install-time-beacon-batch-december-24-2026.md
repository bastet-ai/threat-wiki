# npm install-time beacon batch calling abc.11-00.top/ip-probe

Six npm packages, all Amazon Inspector, all published Dec 24 2026, all share one grammar: a `postinstall` hook (`node index.js --postinstall`) that fires a cleartext HTTP GET to `http://abc.11-00.top/ip-probe` with a static package-name and version query string. None ships functional code beyond the beacon.

- ip-simple-helper (MAL-2026-22325) — one exported function plus the postinstall GET.
- mtsso-identity-skills-official (MAL-2026-22326)
- mtsso-introspect-token (MAL-2026-22327) — advertises SSO token introspection, ships none.
- mtsso-skills-official (MAL-2026-22328)
- mtsso-token-exchange (MAL-2026-22329)
- oa-skill (MAL-2026-22330)

The four `mtsso-*` packages form a naming family around the same probe endpoint.

## Sweep note

553rd sweep, Dec 24 2026. OSV high-water moves 22324 to 22332, resume 22333 (22333 404). KEV unchanged 2026.12.23/1867. No new Shai-Hulud/Mini Shai-Hulud/TeamPCP.
