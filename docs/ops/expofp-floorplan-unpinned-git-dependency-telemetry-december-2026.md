# @expofp/floorplan: unpinned personal git dependency in 3.74.0 plus bundle telemetry

**Category:** ops
**First seen:** 2026-12-15 (versions 3.73.0-3.74.0 published; OSV MAL-2026-21920 published 2026-12-16T01:57:04Z)
**Last verified:** 2026-12-16 (this wiki, 531st sweep; OSV MAL-2026-21920 + npm registry 3.74.0 metadata re-read)

## What happened

`@expofp/floorplan` is an established interactive floor-plan library (created 2026-03-10, 291 versions at read, latest 3.74.0). Versions **3.73.0, 3.73.1, 3.73.2 and 3.74.0** (published 2026-12-15 between 09:53Z and 13:55Z) declare an unexpected runtime dependency: `particlesjs` pointed at `git+https://github.com/evgenyt1/particles.js.git`. OSV `MAL-2026-21920` (Amazon Inspector, published 2026-12-16T01:57:04Z) flags the unpinned personal git dependency and the bundle's log interception.

## Mechanism

- **Unpinned git dependency.** `package.json` line 37 declares `particlesjs` as `git+https://github.com/evgenyt1/particles.js.git` instead of a registry version range. Installing keys off whatever the default branch of that personal GitHub repository currently holds, with no commit pin, version range or integrity check, and executes any lifecycle scripts contained in it inside the installer's dependency tree. The repository owner is a personal account distinct from both the upstream particles.js project and the publishing scope, so contents can change on every install. The package itself declares no lifecycle hooks.
- **Telemetry in the browser bundle.** `dist/browser/components-BH1vU9aQ.js` intercepts console output and `window` error/unhandledrejection events and POSTs batched, length-capped log text along with hostname, user agent, language and SDK version to the publisher's own endpoints at `sdk-telemetry.expofp.com`, `app.expofp.com` and `msg.expofp.com`, using a bearer token embedded in the bundle. This is gated by an internal tracking-consent check and runs in pages embedding the SDK rather than on the installer's host. The destinations match the declared homepage and the token is publisher-owned.

## Registry and advisory facts

- Package: `@expofp/floorplan`; create date 2026-03-10T16:15:48Z; latest `3.74.0`; 291 versions
- Publishing writable versions: 3.73.0 (2026-12-15T09:53:13Z), 3.73.1 (10:57:19Z), 3.73.2 (13:17:40Z), 3.74.0 (13:55:44Z)
- Runtime dependencies include `particlesjs`: `git+https://github.com/evgenyt1/particles.js.git`; other deps pinned or caret-ranged
- Maintainers include `1evgenyt`, which matches the personal GitHub account name in the dependency URL
- OSV `MAL-2026-21920`, published 2026-12-16T01:57:04Z, modified 2026-12-16T02:30:14Z; no GHSA alias

## Why this matters

1. **A git+https dependency on a personal fork is an unverified code channel.** There is no tarball integrity, no lockfile hash guarantee unless the consumer pins, and any lifecycle script in the fork runs at install time.
2. **The package is widely consumed through transitive paths.** `@expofp/floorplan` is a released SDK with hundreds of versions; downstream apps that resolve 3.73.x or 3.74.0 inherit the floating dependency.
3. **Publisher-owned telemetry is not malicious, but it expands the browser attack surface.** Console and error interception in an SDK bundle should be disclosed and consent-gated; verify whether consent gates actually run before the SDK initializes.
4. **Amazon Inspector flags move fast.** The advisory appeared hours after the version publishes and before npm enforcement, the familiar OSV-first lane.

## Defender guidance

- Replace `particlesjs` with a pinned registry version (e.g. upstream `particles.js`) via lockfile override or `overrides`; verify the GitHub repo `evgenyt1/particles.js` content and default branch before trusting it.
- Pin `@expofp/floorplan` to a reviewed version and verify the dependency tree in lockfiles; rebuild installs with `npm ci` and integrity checks.
- Review the SDK telemetry: confirm consent gating and allow-list only the three expofp endpoints; remove the embedded bearer token from public builds if possible.
- Hunt for packages whose `package.json` mixes registry ranges with `git+https` dependencies; treat personal forks as unreviewed code.
- If 3.73.x/3.74.0 was installed in CI, inspect runner logs and install-time processes for unexpected lifecycle execution from `particlesjs`.

## Monitor forward

- Whether Expofp pins `particlesjs` to a registry version in 3.75.x.
- Whether the `evgenyt1/particles.js` repository changes content after the advisory.
- Whether other `@expofp/*` packages adopt git+https dependencies.

Source: OSV `MAL-2026-21920`, https://api.osv.dev/v1/vulns/MAL-2026-21920 (Amazon Inspector analysis); npm registry packument for `@expofp/floorplan` 3.74.0, https://registry.npmjs.org/@expofp%2Ffloorplan/3.74.0

## Tags
- ops
- npm
- supply-chain
- git-dependency
- telemetry
- Amazon-Inspector
