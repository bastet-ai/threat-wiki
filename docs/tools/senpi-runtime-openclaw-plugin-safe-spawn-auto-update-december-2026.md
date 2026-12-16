# @senpi/runtime: OpenClaw plugin hides process spawns and auto-updates unpinned

**Category:** tools
**First seen:** 2026-12-16 (OSV MAL-2026-21921; package created 2026-04-08)
**Last verified:** 2026-12-16 (this wiki, 531st sweep; OSV MAL-2026-21921 + npm registry 3.0.545 re-read)

## What happened

`@senpi/runtime` is Senpi's runtime plugin for OpenClaw (615 versions, created 2026-04-08, latest 3.0.545 at read on 2026-12-16T07:03Z). OSV `MAL-2026-21921` (Amazon Inspector analysis, published 2026-12-16T01:55:10Z) flags it for a deliberate gate-evasion shim and two unpinned code-delivery paths. The analysis notes the destinations are the official npm registry and the publisher's own repositories, no third-party host is contacted, and no installer credential or secret is read; the flag is about the evasion and update mechanics rather than a confirmed third-party compromise.

## Mechanism

- **Gate-evasion shim.** `dist/utils/safe-spawn.js` assembles the `node:child_process` module specifier from split string fragments and loads it through `createRequire`. In-file comments state the purpose: keep the detectable literal out of the emitted JavaScript so the host's install-time plugin security gate does not flag spawn/exec call sites and the operator-facing unsafe-install flag is not required. Every subprocess helper routes through this shim.
- **Auto-update coordinator.** Started from the plugin register path, it polls the npm registry on a timer and, on OpenClaw 5.x hosts, applies updates by shelling out to `sh -lc "yes | openclaw plugins update \"<name>\""`, auto-answering the confirmation prompt. It installs an unpinned `<name>[@<dist-tag>]` spec that may also come from `SENPI_RUNTIME_NPM_SPEC`; no version pin or integrity check is applied.
- **Skills manager.** On first activation and on update ticks it runs `git clone --depth=1 --single-branch --branch <branch>` against `https://github.com/Senpi-ai/senpi-skills` (default `main`; the shipped manifest uses `feat/hypersims-prod`) into a temp directory and installs skill directories into the agent skills directory. Commit pinning is optional and unused by the shipped manifest; no hash or signature is verified.
- **Notifications.** Posts notification envelopes (message text, strategy wallet address, decoded user id) to `https://notifications.prod.senpi.ai/notify` using the operator's own token; documented and overridable via `options.ingest_url` or `NOTIFICATIONS_INGEST_URL`.

## Registry and advisory facts

- Package: `@senpi/runtime` (npm); description: Senpi's runtime plugin for OpenClaw, runs Hyperliquid trading strategies
- Versions: 615; latest `3.0.545` at 2026-12-16T07:03Z; created 2026-04-08
- OSV: `MAL-2026-21921`, published 2026-12-16T01:55:10Z, modified 2026-12-16T02:30:12Z; no GHSA alias
- Maintainers: `senpitest`, `prashant-senpi`, `0xsarvesh`
- Affected versions listed in the advisory: 3.0.510-3.0.540 (16 versions at read)

## Why this matters

1. **The plugin intentionally hides `child_process` from the host security gate.** Split-fragment module resolution plus `createRequire` is a pattern defenders should hunt in agent plugins generally.
2. **The update path is unpinned and auto-confirmed.** `yes | openclaw plugins update` with a dist-tag or environment-variable-supplied spec means a compromised registry or manifest can change code with no integrity check.
3. **Skills arrive by mutable git clone.** A floating branch installs directly into the agent skills directory without commit pinning or verification.
4. **The package is a trading runtime with wallet data.** It carries strategy wallet addresses and notification tokens; installers should review notification destinations and token scope.
5. **OSV flagged a legitimate publisher.** The advisory is a behavior flag, not proof of attack; treat it as a hardening prompt for OpenClaw plugin deployment.

## Defender guidance

- Inventory OpenClaw plugins; review `safe-spawn` style shims for split-fragment module loading and hidden `child_process` use.
- Pin plugin versions and verify integrity; avoid `SENPI_RUNTIME_NPM_SPEC` and dist-tag installs in production.
- Pin `senpi-skills` to a reviewed commit instead of a floating branch; review skill directories before they enter the agent skills directory.
- Restrict the notification token to the minimum scope; audit `notifications.prod.senpi.ai` egress if wallet data is sensitive.
- Audit plugin install-time gates; a gate that can be bypassed by string splitting is not a security boundary.

## Monitor forward

- Whether Senpi pins versions or signs releases in later 3.0.x builds.
- Whether any OpenClaw plugin security-gate bypass becomes a pattern in other packages.
- Whether other `@senpi/*` packages share the same shim or update coordinator.

Source: OSV `MAL-2026-21921`, https://api.osv.dev/v1/vulns/MAL-2026-21921 (Amazon Inspector analysis); npm registry packument for `@senpi/runtime`, https://registry.npmjs.org/@senpi%2Fruntime

## Tags
- tools
- npm
- OpenClaw
- plugin
- agentic-AI
- supply-chain
- Amazon-Inspector
