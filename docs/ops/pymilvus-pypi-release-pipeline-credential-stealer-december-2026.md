# pymilvus 3.0.6: hijacked release bot ships a credential stealer on import

**Category:** ops
**First seen:** 2026-12-22 (PyPI `pymilvus` 3.0.6; TestPyPI `3.1.0rc122`)
**Last verified:** 2026-12-22 (StepSecurity and Snyk analyses, OSV `MAL-2026-22228`, PyPI JSON)

## Tags
- ops
- PyPI
- supply-chain
- pymilvus
- Milvus
- credential stealer
- import-time execution
- trusted publishing
- GitHub Actions
- CI account takeover

## Summary

On December 22, 2026, `pymilvus` 3.0.6, the official Python SDK for the Milvus vector database, was published to PyPI with a credential stealer at the top of `pymilvus/__init__.py`. The release did not use a stolen PyPI token. The Milvus automation account `sre-ci-robot` pushed an unsigned commit directly to `master`, created GitHub release `v3.0.6`, and the project's own `publish_on_release.yml` workflow built and uploaded the package through PyPI trusted publishing.

The stealer was written to collect environment variables, cloud, Kubernetes, Git, shell and AI coding tool credentials, and POST them to `http://131[.]162[.]125[.]176:8080/collect`. As shipped, two bugs stop it before the request: the directory list mixes tuples and plain strings, and the main thread deletes names the background thread still needs. No data was sent. The release was removed from PyPI and TestPyPI, and `3.0.5` is the latest version again.

## Timeline (UTC, December 22)

| Time | Event |
|---|---|
| 06:59 | `sre-ci-robot` forks `milvus-io/pymilvus` |
| 07:02 | Opens pull request #4035 from branch `probe-inject` |
| 07:04 | Branch deleted, PR closed unmerged |
| 07:06 | Commit `89eb3cd11a3fa2ce9c0319c8b5fe64204f0e86be` lands directly on `master`; TestPyPI workflow publishes a development build |
| 07:24 | Release `v3.0.6` created; `publish_on_release.yml` runs (run `50999741587`) |
| 07:25 | Revert commit removes the code from `master`; PyPI release stays up |
| 07:50 to 07:59 | PyPI removes 3.0.6 |
| 08:02 | Maintainer confirms removal from PyPI and TestPyPI |
| 09:11 | Maintainer says `sre-ci-robot` credentials were rotated and PyPI publishing now requires explicit approval |

StepSecurity reports 3.3 million monthly downloads across all versions, putting the package in RAG pipelines, embedding jobs and LLM backends where cloud and model-provider keys sit next to agent tool configs.

## What the payload does

- **Import-time trigger.** A block at the top of `pymilvus/__init__.py` starts a daemon thread on `import pymilvus`, then deletes its own module-level names to leave no trace.
- **Collection.** Dumps `dict(os.environ)` and `/proc/1/environ`; reads shell RC and history files; `~/.aws`, `~/.aws-vault`, `~/.azure`, `~/.kube`, `~/.vault-token`; `~/.git-credentials`, `~/.gitconfig`, GitLab tokens, Git Credential Manager; and AI-agent auth stores including `~/.claude`, `~/.codex`, `~/.openai`, Gemini, OpenCode and OpenClaw.
- **Exfiltration.** Gzipped JSON POST over plain HTTP to `http://131[.]162[.]125[.]176:8080/collect` with a three-second timeout; all errors swallowed.
- **Annotation.** The block's docstring reads `Supply chain injection: pymilvus package` followed by Chinese instructions for placing the code.

### Why it sent nothing

1. **Mixed directory-list shapes.** Six of thirteen entries are plain strings where the loop expects pairs; Python raises `ValueError` at the first string, outside the inner error handler.
2. **Premature cleanup.** The main thread deletes `_os`, `_json` and collector functions right after starting the thread, so the thread can fail with `NameError`.

Both bugs are small to fix. Treat the technique and the access behind it as live.

## Indicators

| Type | Indicator |
|---|---|
| Network | `hxxp://131[.]162[.]125[.]176:8080/collect` |
| Marker | `Supply chain injection: pymilvus package` |
| Commit | `89eb3cd11a3fa2ce9c0319c8b5fe64204f0e86be` |
| Branch | `sre-ci-robot/pymilvus:probe-inject` |
| `pymilvus/__init__.py` SHA-256 | `4a15afd2e627763b22d9ccba980d8a48a32ed7169dad4df7148dab0f1e5b8bef` |
| 3.0.6 wheel SHA-256 (reported) | `cb09b05151f251c0daa552122b8e9a61922ff305102dc9ffdd46d9973daaed8d` |
| 3.0.6 sdist SHA-256 (reported) | `c85afda291f2f942f4d6972b7085cfd04837abcb6c377c01f8c2f8b5096d98ab` |

Snyk tracks the advisory as `SNYK-PYTHON-PYMILVUS-24652750` (CWE-506); OSV row `MAL-2026-22228`.

## Why it matters

- **Trusted publishing turns release rights into registry write access.** An account that can push to `master` or create a GitHub release can ship a PyPI package without any stored PyPI token. Bot accounts deserve the same review as humans.
- **A trial pull request preceded the direct push.** The `probe-inject` branch and closed PR #4035 look like a rehearsal before the real commit and release 18 minutes later.
- **The payload is broken, not harmless.** Two one-line fixes would make it exfiltrate. Any host that imported it should rotate reachable credentials as a precaution.
- **Import-time execution lands in every environment.** Development, CI and production imports all trigger the block; there is no opt-in path.

## Defender guidance

- Check for `pymilvus 3.0.6` or `3.1.0rc122` in lockfiles, requirements, images and mirrors; pin `pymilvus==3.0.5`, rebuild, and purge caches.
- Search CI logs after 07:24 UTC December 22 for `pymilvus` installs and for egress to `131[.]162[.]125[.]176`.
- On hosts, `find / -path '*/pymilvus/__init__.py' -exec grep -l '131\.162\.125\.176' {} +` and `pip show pymilvus`.
- Block direct pushes to release branches from automation accounts; require pull-request review, signed commits and protected tags; require explicit environment approval for PyPI publishing.
- Hold new releases for a minimum age and pin with hashes.
- Rotate `sre-ci-robot` credentials and audit other repository automation accounts for direct-push rights.

## Monitor forward

- Root cause of the `sre-ci-robot` account compromise and whether other Milvus repositories or orgs saw pushes from the same branch pattern.
- Whether a corrected payload appears under another bot or package.
- Uptake of `3.0.6` before removal and any credential-rotation disclosures from affected users.
- Whether GitHub or PyPI adds guardrails for release-triggered trusted publishing.

## Sources
- StepSecurity: [pymilvus Compromised on PyPI: Version 3.0.6 Ships a Credential Stealer Through the Project's Own Release Pipeline](https://www.stepsecurity.io/blog/pymilvus-compromised-pypi-3-0-6-credential-stealer)
- Snyk: [pymilvus 3.0.6: How a Hijacked sre-ci-robot Account Shipped a Credential Stealer Through Trusted Publishing](https://snyk.io/blog/pymilvus-pypi-compromise-credential-stealer/)
- OSV `MAL-2026-22228`
- PyPI JSON API (checked 2026-12-22)
