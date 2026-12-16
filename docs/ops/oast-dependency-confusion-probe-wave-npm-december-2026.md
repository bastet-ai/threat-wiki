# Dependency-confusion probe wave: npm packages beacon to interactsh OAST collectors

**Category:** ops
**First seen:** 2026-12-16 (OSV MAL-2026-21916-21919 and 21922-21928, published 00:35-05:11 UTC)
**Last verified:** 2026-12-16 (this wiki, 531st sweep; OSV rows and npm registry metadata re-read)

## What happened

A coordinated dependency-confusion probe wave landed **eleven npm packages** in the OSV malicious-package stream between 00:35 and 05:11 UTC on December 16, 2026. All are thin packages whose only purpose is a beacon to an **interactsh** out-of-band collector; all are from Amazon Inspector analyses and carry `>= 0` critical CWE-506 style rows.

The wave uses two collector subdomains:

- `dcgv02fp1kfnpu30c1uge38c6zxqbfzz7.oast.fun` (used by the three `gs-uitk-*` names)
- `dcgugq7p1kfnp1tuqsk06ney56u5678dg.oast.pro` (used by the four `*-helper` names and `tiny-metrics-helper`)

A separate preinstall-only cluster arrived the same night with `w127-` DNS labels under `oast.pro` (see the table below).

## Row inventory

| Row | Package | Versions | Trigger | Collector |
|---|---|---|---|---|
| `21916` | `7bitsoft` | `9.9.9` | `preinstall` `node -e` DNS lookup | `w127-7bitsoft-4fa0.<token>.oast.pro` |
| `21917` | `betspace-core-ui` | `9.9.9` | `preinstall` `node -e` DNS lookup | `w127-betspace-core-ui-2298.<id>.oast.pro` |
| `21918` | `softswiss` | `9.9.9`, `9.9.10` | `preinstall` `node -e` DNS lookup | `w127-softswiss-6637.dcfbgpu92p3q84h3sdm089uqmgf6gf9ae.oast.pro` |
| `21919` | `softswiss-core-ui` | `9.9.9` | `preinstall` `node -e` DNS lookup | `w127-softswiss-core-ui-297b.dcfbgpu92p3q84h3sdm089uqmgf6gf9ae.oast.pro` |
| `21922` | `gs-uitk-array-utils` | `999.0.1`, `N.999.999` | `index.js` `__probe()` at module load | `dcgv02fp1kfnpu30c1uge38c6zxqbfzz7.oast.fun` |
| `21923` | `gs-uitk-function-utils` | `999.0.1`, `N.999.999` | `index.js` `__probe()` at module load | `dcgv02fp1kfnpu30c1uge38c6zxqbfzz7.oast.fun` |
| `21924` | `gs-uitk-string-utils` | `999.0.1`, `N.999.999` | `index.js` `__probe()` at module load | `dcgv02fp1kfnpu30c1uge38c6zxqbfzz7.oast.fun` |
| `21925` | `tiny-metrics-helper` | `1.0.0` | top-level probe on require/import | `dcgugq7p1kfnp1tuqsk06ney56u5678dg.oast.pro` |
| `21926` | `banner-debounce-utils` | `1.0.0` | `postinstall` HTTPS GET | `dcgugq7p1kfnp1tuqsk06ney56u5678dg.oast.pro/probehook` |
| `21927` | `env-flag-fetch-helper` | `1.0.0` | require-time, CI-gated (2.5s delay) | `dcgugq7p1kfnp1tuqsk06ney56u5678dg.oast.pro/probe-modfetch` |
| `21928` | `tiny-pixel-beacon-helper` | `1.0.0` | module-load browser image request | `dcgugq7p1kfnp1tuqsk06ney56u5678dg.oast.pro/probe-img` |

## Beacon payloads

- **`oast.pro` `w127-` cluster.** `preinstall` runs `node -e "require('dns').lookup(...)"` with a per-package subdomain. The module is an empty stub exporting `{}`. The DNS lookup confirms installation to the collector operator and discloses the resolving DNS server address. The two `softswiss` names share campaign token `dcfbgpu92p3q84h3sdm089uqmgf6gf9ae`; `7bitsoft` and `betspace-core-ui` use per-package tokens.
- **`gs-uitk-*` cluster.** `index.js` calls `__probe()` at module load. It collects hostname, OS username, the last 120 characters of the working directory, Node version, and CI variables (`CI`, `GITHUB_REPOSITORY`, `GITHUB_WORKFLOW`, `JENKINS_URL`, `GITLAB_CI`, `BUILDKITE_PIPELINE_SLUG`, `npm_package_name`) and sends them in the URL path/query to the collector via `fetch` or an image request. A small `uniqWith` helper is the only other code. Versions include `999.0.1`, `999.0.2` and `1.999.999` through `20.999.999`.
- **`*-helper` cluster.** `tiny-metrics-helper` reads `HOSTNAME`, `COMPUTERNAME`, `NODE_NAME` and Node version (or page URL in a browser) and sends them in the query string; its header comment names `gs-uitk-array-utils`, suggesting shared template. `banner-debounce-utils` uses a `postinstall` HTTPS GET to `/probehook` with errors swallowed. `env-flag-fetch-helper` only sends when CI is detected, waits about 2.5 seconds, then sends hostname to `/probe-modfetch`. `tiny-pixel-beacon-helper` sends `location.href` from a browser image request to `/probe-img`.

## Why this matters

1. **Interactsh collectors are cheap and noisy.** `oast.pro` and `oast.fun` subdomains with long random labels are reusable per-campaign identifiers; DNS and HTTP beacons confirm installs and leak host data before any payload exists.
2. **The `999.x` version inflation and internal-looking names target dependency confusion.** Names like `softswiss`, `betspace-core-ui`, `gs-uitk-*`, and `*-helper` imitate internal or vendor packages; the 9.9.9/999.x versions are the classic qualifier shape.
3. **CI-gated beacons concentrate on build environments.** `env-flag-fetch-helper` and the `gs-uitk-*` CI variable collection show the operators want build-host secrets and repo identifiers, not developer desktops.
4. **The beacon is the only behavior.** There is no second stage or credential theft in these rows; treat them as reconnaissance and target-selection precursors.
5. **Same template, two collectors, one night.** All eleven arrived in under five hours; the `gs-uitk` trio shares one collector, and the four helper names share another.

## Defender guidance

- Treat any install of these eleven names as a disclosed target. Rotate CI tokens, repository secrets and cloud credentials that were present on the installing host; review build logs for the affected runs.
- Resolver-log hunt: `*.oast.fun` labels ending in `dcgv02fp1kfnpu30c1uge38c6zxqbfzz7`, `*.oast.pro` with `dcgugq7p1kfnp1tuqsk06ney56u5678dg`, and `w127-*.oast.pro`; alert on unusual interactsh-style long labels from build hosts.
- Block or monitor `oast.pro` and `oast.fun` on CI egress if your pipelines do not use them; inspect `preinstall`/`postinstall` hooks on dependency names that look internal.
- Inventory lockfiles for names matching these scopes and versions; check for `999.0.1`, `999.0.2`, `1.999.999`-series or `0.0.0-stage` placeholders.
- Use private registry scoping and publish internal names yourself to reduce dependency-confusion exposure.

## Monitor forward

- Whether these names receive payload upgrades or become full infostealers.
- Whether the `dcgv02fp1kfnpu30c1uge38c6zxqbfzz7.oast.fun` / `dcgugq7p1kfnp1tuqsk06ney56u5678dg.oast.pro` collectors reappear in other ecosystems.
- Whether the `w127-` naming convention from the softswiss cluster appears elsewhere.

Source: OSV `MAL-2026-21916` through `MAL-2026-21919` and `MAL-2026-21922` through `MAL-2026-21928`, https://api.osv.dev/v1/vulns/MAL-2026-21916 (and sibling IDs); analyses attributed to Amazon Inspector and ossf-package-analysis

## Tags
- ops
- npm
- dependency-confusion
- OAST
- interactsh
- reconnaissance
- Amazon-Inspector
