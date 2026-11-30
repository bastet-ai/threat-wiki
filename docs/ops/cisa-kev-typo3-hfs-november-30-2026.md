# CISA KEV Nov 30: TYPO3 information disclosure and Rejetto HFS weak-PRNG session-cookie forgery

CISA added two entries dated 2026-11-30 (catalog `2026.11.30`, `1,810` entries, sorted-`cveID` newline-join sha256 head `8987476c`, was `a5579236` at `1,808` on the 440th sweep). Delta `+2`, zero removals. Both are `forensicTriage`-relevant, both due `2026-12-03`/`2026-12-14`.

## CVE-2026-125160 - TYPO3 CMS information disclosure (due 2026-12-14)

- Vendor advisory `typo3.com/security/advisory/typo3-core-sa-2026-029`; CWE-209.
- Unauthenticated remote attacker can disclose upload storage paths and determine the public URL of attacker-uploaded files via a generation-of-error-message-containing-sensitive-information flaw; potentially enabling cross-site scripting under affected configurations.
- `forensicTriage No`, `knownRansomwareCampaignUse Unknown`.

## CVE-2026-61500 - Rejetto HTTP File Server (HFS) weak PRNG (due 2026-12-03)

- CWE-338; `forensicTriage Yes`; `knownRansomwareCampaignUse Unknown`.
- Unauthenticated remote attacker recovers the session-cookie signing key from predictable values in login responses, forges an administrator session cookie, and executes arbitrary code via the `server_code` configuration feature.
- Vendor release `github.com/rejetto/hfs/releases/tag/v3.2.1`.

## Why it matters

1. **THE INSTALLER-EXPOSURE CLASS KEEPS GROWING.** The Nov 27 page carried Drupal `136716` (exposed installer, forensicTriage YES). The Nov 30 additions are a different primitive - a weak PRNG in a widely-deployed file server - but the same defensive shape: an unauthenticated, unpatched, internet-reachable component whose fix is a single release. HFS is a small, common, self-hosted file server; a forged admin cookie is a full-server takeover.
2. **THE KEV STREAK IS STILL MOVING.** `a5579236` (`1,808`) held for ~4 sweeps; the catalog moved `+2` on Nov 30. The per-sweep enumeration law holds: hash the set, never the version, every sweep.
3. **THE `11-30` WALL PASSED.** GeoServer `120705`/`129243` and Drupal `136716` were due `2026-11-30`. Both are now past due; BOD 26-04 commentary is the next read.

## KEV greps

`0` hits this sweep for the ledger's tracked names (Baileys roster, kam193 eight, `@ngp-ui`, `@kui-react/checkbox`, sub-minute sextet, `@rxap/ngx-bootstrap`, pdfjs fixture, `vk-mlp-agent`).

## IOCs / hunt strings

- TYPO3: error messages containing upload storage paths; public URL of attacker-uploaded files.
- Rejetto HFS: session-cookie signing key recoverable from login responses; `server_code` configuration feature.
- Vendor pages: `typo3.com/security/advisory/typo3-core-sa-2026-029`, `github.com/rejetto/hfs/releases/tag/v3.2.1`, `nvd.nist.gov/vuln/detail/CVE-2026-125160`, `nvd.nist.gov/vuln/detail/CVE-2026-61500`.

## Tags

`cisa-kev` `typo3` `rejetto-hfs` `weak-prng` `information-disclosure` `session-cookie` `unauthenticated-rce` `november-2026`

## Monitor

- Whether the remaining GeoServer chain links (`129242`/`129244`/`129245`) arrive on KEV.
- KEV next-move per-sweep enumeration (hash `8987476c` is the new hold baseline).
- `11-30` wall (GeoServer/Drupal) passed; `12-01` Puppet `115731`, `12-02` LiteLLM `40217`, `12-09` Danfoss `2025-41450` + MiCollab `133311`.
