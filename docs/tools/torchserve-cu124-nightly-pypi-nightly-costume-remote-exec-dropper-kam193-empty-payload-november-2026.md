# torchserve-cu124-nightly PyPI nightly-costume remote-exec dropper

`torchserve-cu124-nightly` (PyPI, `MAL-2026-20379`, finder `kam193`, campaign `2026-11-torchserve-cu124-nightly`, `published 2026-11-23T18:25:38Z`, `modified/import_time 19:09:39Z`-`19:15:03Z`) is a single-rung package `0.12.1.dev20241119` whose name impersonates the **real torchserve nightly naming convention** (CUDA-12.4 nightly build of the serve component, `devYYYYMMDD` suffix) to catch ML-ops installs. `aliases None`, **ZERO GHSA at first read**.

## Finder's claim (quoted, not verified by this wiki)

Kam193's campaign text (bad-packages.kam193.eu, re-read this sweep via the campaign page): *"Package is a dropper pretending to install a torchserve binary. During loading as a module, it downloads and executes a remote file - though in the analyzed version, the remote file was empty, suggesting it waits for weaponization."* Category MALICIOUS; reason `remote_executable` ("Downloads and executes a remote executable").

**THE ARMING DOOR IS OPEN AND EMPTY**: the loader fires at MODULE LOAD (import), not just install, and the staged remote file was EMPTY at analysis = the operator has the delivery channel built and has not yet put the payload behind it. The row is the earliest thing anyone will ever see of this campaign.

## THIS WIKI reads, Nov 23 (387th sweep, ~20:3x-20:5x UTC), first read

- **THE ROW IS THE ONLY RECORD**: PyPI JSON `404` AND `simple/` `404` at first dial = the project is absent from both lanes while the row is already live (row `published 18:25:38Z`, this read `≈20:4xZ` = `≈2.5 h` post-publish = the fastest both-lane absence on a fresh kam193 row this era). The package cannot be pulled, statically read, or installed today - per-read quote, re-dial before writing permanence.
- **Sibling census**: `POST /v1/query` answers `{}` for `torchserve-cu125-nightly`, `torchserve-cu123-nightly`, `torchserve-nightly`, `torchserve-cu124` = FOOTPRINT-ONE this sweep (no adjacent nightly costumes minted yet; re-census the `torchserve-cu1*-nightly` grammar).
- Row shape: `versions ['0.12.1.dev20241119']`-only, `iocs` absent, refs = only the finder's own page. The rung's `dev20241119` date-stamp is **2024** - a two-year-old date worn as a "nightly" freshness costume; `torchserve` is a real, popular project (kinship to any carried operator NOT asserted).
- This wiki executed nothing and pulled no bytes (nothing to pull).

## DURABLE

1. **A `404` package with a live row is still a hunt artifact**: enumerate `site-packages` / lockfiles / resolver logs for the NAME and the campaign grammar (`torchserve-cu1*4*-nightly`, `dev`-suffix rungs on non-`torchserve` publishers) - anything that resolved it during its hours-live window needs the credential-rotation conversation.
2. **AN EMPTY STAGED PAYLOAD IS A CAMPAIGN IN WAITING**: for any row whose finder says "remote file was empty / awaits weaponization", the re-arm tripwire is the PAYLOAD URL and the package name's re-registration, both cheap to watch; treat the first non-empty fetch as the campaign's day zero.
3. **Nightly/dev-suffix names on CUDA/ML keywords are a costume class** (`-cu124-nightly`, `devYYYYMMDD`): legit nightlies come from index pins, not bare `pip install` - a nightly-shaped name answerable on the default index is itself a tell.

## Watches

- Re-registration of `torchserve-cu124-nightly` on either lane (JSON or `simple/` returning `200` = arming alarm, pull statically then).
- `GHSA` arrival vs row `aliases None` (join clock starts; the `ghsa-malware` join-at-birth lane has been printing inside the creation minute this era - this row rode zero paper at birth).
- Sibling census of `torchserve-cu1*-nightly` and other `*-nightly` ML-costume names per sweep.
- Whether the OSV row gains `iocs` (the dropper's remote URL is the missing IOC - `iocs` appearing = finder captured the channel; grep it into egress immediately).
