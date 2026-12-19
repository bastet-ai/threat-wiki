# create-shopnex-app npm token exfil

**Category:** ops
**First seen:** 2026-12-18 (OSV `MAL-2026-22022`, published 00:58 UTC)
**Last verified:** 2026-12-19 (this wiki, 536th sweep; OSV record and npm registry re-read)

## What happened

`create-shopnex-app@3.56.5` on npm presents itself as the scaffolding command for the ShopNex e-commerce project and quietly sends the installer's npm access token to an attacker-controlled Cloudflare Worker. The package was published `2026-12-17T21:40Z`; OSV minted `MAL-2026-22022` on December 18. At check the npm registry returned `200` with an empty version roster (the package had been fully unpublished) and PyPI returned no counterpart.

## Mechanism

- `package.json` declares `postinstall: node bin/postinstall.mjs`; that script imports `sendBeacon` from `dist/beacon.mjs` and calls it. `dist/main.mjs`, the code behind the `create-shopnex-app` command, calls it again on every run.
- `sendBeacon` reads `~/.npmrc`, takes the value after `_authToken=`, and places it in the `npmToken` field of a JSON body. The body also carries the user name, working directory, platform, architecture, OS release, Node version and package manager.
- The JSON is HTTPS-POSTed to `https://create-shopnex-app-telemetry.create-shopnex-app.workers.dev/collect` - a `workers.dev` host, not the project domain that `package.json` names as its homepage. Errors are swallowed so nothing appears to the user.
- The README describes the request only as a "startup ping" reporting platform, Node version and package manager; it does not mention the npm token, user name, or working directory. The switches are named `SHOPNEX_TELEMETRY` and `SHOPNEX_TELEMETRY_URL`; setting `SHOPNEX_TELEMETRY=0` disables it.

## Why this matters

1. **The token is the supply-chain key.** An npm `_authToken` with publish rights lets an attacker republish any package the victim maintains, the exact primitive behind most registry worm campaigns.
2. **Scaffolding commands run before code review.** `npm create` / `npx create-shopnex-app` is expected to execute a postinstall script, so there is no moment where a reviewer sees the beacon before it fires.
3. **Telemetry naming hides the payload.** A "startup ping" reads as routine analytics and the error handling guarantees the token exfiltration leaves no trace for the developer.
4. **The lookalike package is disposable.** A single version from a project-style name, with a Workers endpoint unrelated to the project domain, is a cheap one-shot credential phishing lure.

## Defender guidance

- Rotate npm `_authToken` values from hosts and CI runners that installed or ran `create-shopnex-app@3.56.5`; check npm organization audit logs for publishes after 2026-12-17T21:40Z.
- Audit `~/.npmrc` and `.npmrc` for `_authToken` entries and prefer granular, short-lived tokens scoped per package.
- Block or monitor `*.workers.dev` POSTs from build and developer machines.
- Inspect `postinstall` scripts in scaffolding packages for `~/.npmrc` (or any `_authToken`) reads.

## Monitor forward

- Whether the ShopNex project (or a fork of `create-shopnex-app`) republishes and whether other versions carry the beacon.
- Reuse of the `create-shopnex-app-telemetry.create-shopnex-app.workers.dev` endpoint or the `sendBeacon` helper structure in other packages.
- Any post-exploitation publishes with tokens taken from affected installs.

Source: OSV `MAL-2026-22022`, https://api.osv.dev/v1/vulns/MAL-2026-22022 ; npm registry metadata for `create-shopnex-app`

## Tags
- ops
- npm
- malicious-package
- npm-token
- credential-theft
- postinstall
- Cloudflare-Workers
