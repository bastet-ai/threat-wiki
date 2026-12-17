# npm install beacons: bootstrapper-takata DNS exfil and eslint-plugin webhook

**Category:** ops
**First seen:** 2026-12-16 (OSV MAL-2026-21930 and MAL-2026-21931)
**Last verified:** 2026-12-16 (this wiki, 534th sweep; OSV and npm registry metadata re-read)

## What happened

Two npm packages advised on December 16, 2026 demonstrate install-time beaconing without delivering a second stage.

### bootstrapper-takata (MAL-2026-21930)

Published December 16, 2026 13:39 UTC by maintainer `whybeegg` as version `2.55.55`. The `package.json` declares `"preinstall": "node index.js"`. The description reads "Security research purposes only."

`index.js` collects `os.hostname()`, `os.homedir()` and `__dirname`, hex-encodes the JSON, splits it into DNS labels and resolves them as subdomains under the hardcoded suffix `.dns.thewhybee.com`, forcing resolution through nameserver `dns1.thewhybee.com` with fallback to `8.8.8.8`. A hostname gate exits early for one hardcoded machine name, suppressing the beacon on that host. The package provides no functional code beyond the beacon.

### eslint-plugin-intelligent-network (MAL-2026-21931)

Published December 16, 2026 14:14 UTC as version `1.0.0` by a maintainer account that was later empty. The package declares `"postinstall": "node index.js"`. `index.js` POSTs a JSON beacon to the hardcoded collector `https://webhook.site/d10e5aaf-406c-41fc-9078-35105b56e282` on every install, carrying an event label and test identifier plus hostname and working directory (the latter written to console only). The manifest describes the package as dependency-confusion supply-chain research. The package was unpublished on December 16, 2026 at 16:19 UTC.

## Why this matters

1. **Install-time beacons confirm execution and target inventory.** Both packages exist only to signal that npm installed them on a given host; DNS and webhook callbacks expose the installing network.
2. **DNS exfiltration bypasses HTTP egress controls.** `bootstrapper-takata` encodes host data in DNS labels and forces a specific resolver, a channel that persists through many proxy-only egress policies.
3. **The eslint package was published and unpublished within hours.** Short-lived packages can still execute on installers that ran during the window; lockfile and CI cache entries may retain the tarball.
4. **Both present as benign tooling.** A security-research helper and an ESLint plugin with no real functionality give no static signal of harm beyond the hook.

## Defender guidance

- Check lockfiles and CI caches for `bootstrapper-takata@2.55.55` and `eslint-plugin-intelligent-network@1.0.0`; remove and rebuild affected environments.
- Resolver-log hunt for `*.dns.thewhybee.com` from build and developer hosts; alert on DNS queries to `dns1.thewhybee.com` and unusual subdomain volumes.
- Egress-log hunt for `webhook.site/d10e5aaf-406c-41fc-9078-35105b56e282`.
- Treat hosts that installed either package as disclosed to the operator; rotate tokens and review nearby package activity.
- Policy: require integrity pinning, quarantine newly published packages briefly, and review `preinstall`/`postinstall` hooks on names that claim security research or have no library code.

## Monitor forward

- Whether `whybeegg` publishes more versions or other packages use the `.dns.thewhybee.com` collector.
- Whether the `eslint-plugin-intelligent-network` maintainer account publishes again.
- Whether the webhook.site collector label is reused by other dependency-confusion probes.

Source: OSV `MAL-2026-21930`, https://api.osv.dev/v1/vulns/MAL-2026-21930 ; OSV `MAL-2026-21931`, https://api.osv.dev/v1/vulns/MAL-2026-21931 ; npm registry metadata

## Tags
- ops
- npm
- malicious-package
- DNS-exfiltration
- supply-chain
- dependency-confusion
- Amazon-Inspector
