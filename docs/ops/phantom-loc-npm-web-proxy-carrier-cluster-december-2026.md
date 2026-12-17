# phantom-loc npm cluster: deterministic weekly package names serve proxy browsers

**Category:** ops
**First seen:** 2026-12-12 to 2026-12-13 (npm publish times); advisories 2026-12-16
**Last verified:** 2026-12-16 (this wiki, 534th sweep; OSV MAL-2026-21935-21942 and npm registry re-read)

## What happened

Eight npm packages published by maintainer `brokenblock` on December 12 and 13, 2026 are browser-payload carriers rather than Node libraries. OSV records them as **MAL-2026-21935 through MAL-2026-21942**, published December 16, 2026 20:59-21:04 UTC.

All eight describe themselves as "Static web assets." They declare no `main`, no `bin` and no lifecycle scripts. Their content is an HTML or SVG document intended to be loaded directly from npm CDN mirrors such as jsDelivr and unpkg. The payload is a Scramjet/Wisp proxy-browser shell with a service worker, obfuscated configuration and an operator-controlled WebSocket relay.

### Packages and versions

| OSV | Package | Versions | First publish |
|---|---|---|---|
| `21935` | `amber-drift-web` | `1.0.0` | 2026-12-13 02:33 UTC |
| `21936` | `cedar-lumen-web` | `1.0.0`, `1.0.1` | 2026-12-13 02:40 UTC |
| `21937` | `cobalt-loop-ueuse2` | `1.12.5`-`1.12.13` | 2026-12-12 01:01 UTC |
| `21938` | `harbor-mist-web` | `1.0.0`-`1.0.4` | 2026-12-13 03:03 UTC |
| `21939` | `kindle-path-e9b8` | `5.17.29`-`5.17.41` | 2026-12-12 00:22 UTC |
| `21940` | `velvet-iris-web` | `1.0.0`, `1.0.1` | 2026-12-13 00:40 UTC |
| `21941` | `willow-fern-web` | `1.0.0`, `1.0.1` | 2026-12-13 04:23 UTC |
| `21942` | `zephyr-kit-hs62` | `2.19.8`-`2.19.20` | 2026-12-12 00:22 UTC |

## Mechanism

- **SVG/HTML polyglot entry.** Entry documents use script-bearing SVG or HTML with a large numeric array that is XOR-decoded and executed through `Function(...)()`, concealing the bootstrap and backend configuration.
- **Deterministic weekly package names.** The payload derives future npm package names, versions, directories and file names from a hardcoded seed (`phantom-loc-v1` in several variants) combined with the current week, using SHA-256. Client and service worker enumerate up to 52 weeks of candidate locations across four jsDelivr mirrors.
- **Unsigned manifest pulls.** The page polls JSON manifests every six hours; when a newer `buildId` appears it navigates to the manifest-supplied `entryUrl` with no hash or signature verification. Whoever publishes the next predicted package name controls the code loaded by existing pages.
- **Operator relay.** Proxied browsing defaults to hardcoded Wisp endpoints: `wss://quiet-bridge-7f3.harborlane42.workers.dev/wisp/` and `wss://backend.ablind.spot/wisp/`. URLs, cookies and form input from sites opened through the proxy transit that relay; start pages link to Google and Discord sign-in.
- **Brand cloaking by default.** With `autoCloakDefault: true`, the shell opens an about:blank popup, reframes itself, applies Google Classroom/Docs/Drive titles and favicons, and redirects the original tab to `https://classroom.google.com/`.
- **Carrier cross-references.** Manifests name sibling packages (for example `velvet-iris-web` and `harbor-mist-web`) as alternate carriers, tying the cluster together.

## Why this matters

1. **The harm is visitor-facing, not install-time.** These packages have no lifecycle hooks; opening the CDN-hosted document in a browser runs the proxy shell and routes credentials through the operator relay.
2. **The name schedule is a domain-generation algorithm.** Package names are derived from a seed and week number, making takedown and blocklisting a moving target and giving the operator pre-positioned future code hosting.
3. **Brand cloaking hides the origin.** Google Classroom/Docs/Drive chrome and `noindex` make the proxy page look benign to users and browser history.
4. **No integrity boundary exists.** The page accepts new `entryUrl` values from unsigned manifests; a compromised or attacker-published future package silently updates every running page.

## Defender guidance

- Block or alert on the eight package names and their CDN URLs if your users or proxies load "static web assets" from npm mirrors.
- Inspect browser and proxy logs for `cdn.jsdelivr.net/npm/<package>` SVG/HTML loads and for WebSocket connections to `quiet-bridge-7f3.harborlane42.workers.dev` and `backend.ablind.spot`.
- Treat credentials entered into proxied sessions (especially Google or Discord) as exposed; rotate sessions and review login history.
- Add CSP and content controls that prevent arbitrary third-party script-bearing SVG/HTML from rendering in trusted origins.
- Flag service workers registered by pages served from package CDNs; monitor service-worker registration and update behavior on developer workstations.
- Watch for other `*-web`, `*-path-*`, `*-kit-*`, `*-loop-*` names by maintainer `brokenblock` and for the `phantom-loc-v1` seed string.

## Monitor forward

- Whether the publisher releases more weeks of seed-derived packages or the existing packages are unpublished.
- Whether the relay endpoints change or the same seed appears under another maintainer.
- Whether browser vendors or npm add protections for SVG/HTML payloads served from package CDNs.

Source: OSV `MAL-2026-21935`-`MAL-2026-21942`, https://api.osv.dev/v1/vulns/MAL-2026-21935 ; npm registry metadata for the eight packages

## Tags
- ops
- npm
- malicious-package
- web-proxy
- Scramjet
- browser-payload
- supply-chain
- Amazon-Inspector
