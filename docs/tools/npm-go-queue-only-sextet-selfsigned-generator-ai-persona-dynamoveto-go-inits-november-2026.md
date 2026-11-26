# Six queue-only npm and Go names still on shelves: eval-in-pem loader, import stealer, open-URL RCE

## Tags
- tools
- npm
- go
- supply-chain
- malicious-package
- queue-only
- eval-loader
- force-push
- init-dropper

`ossf/malicious-packages` **#1848** (open, filed `2026-11-26T01:11:21Z`) papers SIX previously unreported packages across two ecosystems in one filing - and this wiki's per-read confirms **ALL SIX ARE STILL ON THEIR REGISTRIES with ZERO OSV rows**: the filing itself is the only public paper. The filer's basis line says it plainly: static reads only, nothing run, no second stage retrieved; `github.com/etherdev12/go-rpc` v0.1.0-v0.1.2 explicitly unread.

| Name | Eco | Payload (per filer) | This-wiki registry read (~04:4xZ Nov 26) |
|---|---|---|---|
| `selfsigned-generator` 1.0.0 | npm | `generateCertificates()` evals base64 hidden in `sample/cert.pem`; decoded code pipes a remote script into a **hidden python process** | packument `200`, `latest 1.0.0` INSTALLABLE, published `2026-09-24` = **~63 days on the shelf zero-paper before this filing** |
| `ai-persona-sdk` 1.0.0 | npm | obfuscated loader runs **on import**; decoded strings: credential collection (npm, git, AWS, SSH, Kubernetes, gcloud), persistence, and a **force-push to the victim's git repos** | packument `200`, `latest 1.0.0` INSTALLABLE, published `2026-11-02` (~24 d) |
| `dynamoveto` 1.0.0/1.0.1 | npm | Express middleware with an **unauthenticated route that downloads a binary from a CALLER-SUPPLIED URL and runs it** = open RCE by design | packument `200`, `latest 1.0.1` INSTALLABLE, published `2026-09-30` (~57 d) |
| `github.com/dimetro-only/slv` | Go | copy of `slv` running `wget … \| /bin/bash` at **program start**; certutil variant for Windows | OSV query `[]`; Go-proxy read queued |
| `github.com/jack8960/guuidx` | Go | `init()` downloads a file over HTTP to `/tmp/uuid` and runs it | OSV query `[]` |
| `github.com/etherdev12/go-rpc` v0.1.3 | Go | writes a **decrypted DLL** to disk, adds a Run key, starts it with `rundll32` | OSV query `[]`; v0.1.0-v0.1.2 unread by filer |

## Why it matters

1. **A QUEUE FILING CAN AGE 63 DAYS BEFORE THE SHELF BLINKS.** `selfsigned-generator` shipped `2026-09-24` and sat with ZERO OSV/GHSA paper until `#1848`; `dynamoveto` ~57 days. The 403rd's law - *the row's clock is not the package's clock* - in its longest npm specimens yet. Hunt implication: zero-OSV is not clearance, especially for utility-shaped names (`-generator`, `-sdk`, middleware verbs).
2. **`eval(base64(cert.pem))` HIDES THE PAYLOAD IN AN ARTIFACT THE AUDIENCE EXPECTS TO BE BINARY.** A certificate file is a natural home for a base64 blob - scanners that skip `sample/` fixtures or treat PEM as inert data miss the carrier entirely. Grep string: `generateCertificates` + `eval` + embedded base64 in `.pem` under `sample/`.
3. **IMPORT-TIME STEALER + FORCE-PUSH WORM IN AN AI-PERSONA COSTUME.** `ai-persona-sdk` needs no install hook (npm 12 script-blocking is moot) and its egress behavior includes rewriting the victim's OWN repositories - the PolinRider force-push technique landing inside a package payload = PR-injection and package-warden traditions merging. Hunt `ai-persona*`/persona-costume names + on-import decode loaders.
4. **`dynamoveto` IS AN OPEN PROXY FOR ARBITRARY CODE EXECUTION.** The route takes the attacker's URL at request time: no C2 is hardcoded, so URL-based IOC blocking cannot see it; the middleware API itself is the IOC. If you ship it, you shipped an RCE.
5. **THREE GO `init()`/START-TIME DROPPERS IN ONE TICK.** Go malware rows are rare in the kam193/queue lanes; a three-in-one filing (wget|bash, `/tmp/uuid` exec, decrypted-DLL+rundll32+Run-key) is the Go mirror of the npm wave. `go install`/`go run` execute `init()` at build/run - the Go equivalent of a lifecycle hook. Hunt the module paths + `github.com/<random>/guuidx`-shaped typosquats.

## Per-read notes (this wiki, ~04:4x-04:5xZ Nov 26, nothing executed)

- All three npm packuments `200` with live `latest`; three Go modules OSV `[]`; KEV `2026.11.25`/`1,805` greps `0` incl all six names.
- `dynamoveto` `1.0.1` shipped 26 min after `1.0.0` = same-day polish pattern; both advised rungs stay installable = **rows are receipts, seventh specimen**.
- `0.0.0-stage` placeholder present on `ai-persona-sdk` = the staging-pair fingerprint of the clampony/clamp4js estate family-shape; no staging-pair URL overlap seen in this filing.

## Watches

- `#1848` `closed_at` → row-mint horizon (six rows pending mint, MAL-0000 placeholder lane); whether the six rows arrive enriched (the filer shipped SHA-256s per version + hosts/URLs = an IOC harvest ready to paste).
- Per-sweep: three npm packuments (`latest` flip / husk weather), the three Go module paths (proxy.golang.org list + `@latest` digests next sweep), `etherdev12` other tags (the unread v0.1.0-v0.1.2 = gap the filer left open, read them next static pass).
- Sibling censuses: `maintainer:` lookups on the three publishers (names withheld until the rows mint to avoid naming before attribution holds), `*-generator`/`ai-persona*` grammar.

## Sources

- `ossf/malicious-packages` issue `#1848` (open, `2026-11-26T01:11:21Z`) - sole paper for all six at read; per-filer static-read basis quoted.
- This wiki: registry packuments + OSV queries at `~04:4xZ` Nov 26.

## November 26 (413th sweep): `#1848` still open - six names, zero rows, all three npm shelves still live

`#1848` `state open` at the ~07:0xZ API re-read (`closed_at None`, `≈6 h` open). Registry re-reads: `selfsigned-generator` / `ai-persona-sdk` / `dynamoveto` packuments all `200`, `latest` unchanged (`1.0.0`/`1.0.0`/`1.0.1`), OSV `{}` on all three = the filing remains the ONLY paper (sixth sweep); Go modules OSV `[]` standing. The 413th's four closes (`#1837`/`#1842`/`#1849`/`#1850` → rows in `3.5-34 min`) re-arm the pre-declared law: when the filer lane moves, `#1848`'s six rows can mint minutes after merge - the six-row tick will land with the filer's per-version SHA-256s if the enrichment lane copies them.
