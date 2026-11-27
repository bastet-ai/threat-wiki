# GitHub Actions deployment poisoning

## Summary
Deployment poisoning is a CI/CD abuse pattern in which an attacker uses fork pull-request workflows to create or influence GitHub deployment events, then triggers trusted `deployment_status` workflows that were written as if deployment metadata only came from trusted services.

Boost Security Labs published the technique in April 2026 after disclosure to affected vendors. The pattern matters because it crosses a familiar trust boundary: an untrusted pull request can shape deployment names or URLs, while downstream workflows may run on the default branch with repository secrets.

## Tags
- patterns
- supply-chain
- CI/CD
- GitHub Actions
- deployment_status
- pwn-request
- command-injection
- SSRF
- secrets

## Attack shape
- An attacker opens a pull request from a fork.
- A workflow on that pull request references a crafted environment name or environment URL.
- GitHub can create a new environment automatically when a workflow references one that does not already exist.
- A separate workflow listening on `deployment_status` runs in the base repository context and consumes fields such as `github.event.deployment_status.environment` or `environment_url`.
- If those values are interpolated directly into shell commands, the attacker gets command injection; if the URL is used by an end-to-end test tool with secrets, the attacker may receive tokens or API keys through SSRF-like behavior.

## Why this matters
- Deployment events are often mentally grouped with trusted third-party services such as Vercel, Railway, or other preview-deployment systems.
- The producer and consumer sides are different: one workflow or app may create the deployment, while another workflow consumes the status and runs tests with secrets.
- Fixing shell interpolation alone is not enough if attacker-controlled `environment_url` values are still passed into test clients that authenticate to the target.
- The same trust-assumption failure is adjacent to other CI/CD supply-chain patterns: pwn requests, artifact poisoning, cache poisoning, and trusted-publishing abuse.

## Cordyceps CI/CD composition flaws
Novee Security published a related CI/CD weakness class under the name `Cordyceps` in June 2026. The Hacker News summarized Novee's findings and reported that a scan of roughly 30,000 high-impact repositories found more than 300 fully exploitable cases where untrusted pull-request input could cross into privileged automation.

Reported examples included:

- A Microsoft Azure Sentinel pull-request comment path that Novee said could run attacker code in Microsoft's CI and expose a non-expiring GitHub App key.
- Google's `adk-samples` repository, where a pull request could reportedly execute attacker code in Google's CI and gain authority over a Google Cloud repository.
- Apache Doris, where Novee reported zero-click paths from comments or fork pull requests into attacker code execution and CI credential or write-token exfiltration.
- Cloudflare Workers SDK, where a crafted branch name could reportedly execute arbitrary commands on Cloudflare CI runners.
- Python Software Foundation's Black, where a pull request could reportedly execute attacker code on build systems and steal an automation token usable for pull-request approval.

The durable lesson is not that one GitHub Actions trigger is uniquely unsafe. The risk is composition: untrusted pull-request metadata, comments, branch names, artifacts, deployment fields, or generated workflow state are later consumed by higher-trust jobs with secrets, write tokens, approvals, or cloud credentials.

## GitHub hardening updates
- On 2026-06-18, GitHub published `actions/checkout` v7 with default refusal logic for common pwn-request patterns in `pull_request_target` workflows and in `workflow_run` workflows when the triggering workflow was a pull-request event.
- The protection blocks checkout patterns that resolve to fork pull-request code through a fork `repository`, `refs/pull/<number>/head`, `refs/pull/<number>/merge`, or a fork pull request head / merge commit SHA.
- GitHub says the enforcement will be backported on 2026-07-16 to supported major versions such as floating `actions/checkout@v4`; workflows pinned to a SHA, minor, or patch release need an explicit upgrade path.
- GitHub also introduced workflow execution protections in public preview for enterprises, organizations, and repositories. The control lets administrators define rulesets that allow-list who can trigger workflows and which events are allowed, so approval logic does not live only inside mutable workflow YAML.
- On 2026-07-28, GitHub added an automatic approval hold for certain workflow runs it identifies as potentially malicious in public repositories on GitHub.com. GitHub tied the control to recent supply-chain attacks in which compromised credentials were used to push malicious workflow files that stole CI/CD credentials and enabled follow-on attacks.
- A held workflow does not execute until a repository collaborator with write access reviews and approves it through an authenticated web session. Repository owners do not need to enable the control, but GitHub has not disclosed a complete public detection specification.
- The automatic hold does not currently cover private or internal repositories, and GitHub Enterprise Server does not receive it. It should be treated as an additional platform tripwire rather than a substitute for branch protection, workflow code ownership, token minimization, egress control, or audit review.
- These platform changes do not make deployment metadata safe by default: `deployment_status` consumers should still validate the producer, event type, environment name, and URL before any secret-bearing step.

## Cache poisoning gets a least-privilege control: `cache-mode` GA
On **September 10, 2026**, GitHub made **`cache-mode`** generally available on github.com for all plans (Socket covered it in a Sep 16 post). It applies least-privilege access to the Actions cache at the **workflow or job level**, aimed directly at the cache-poisoning technique that has repeatedly armed supply-chain attacks against npm/PyPI publishers:

- Modes: `read` (restore only), `write` (restore + save), `write-only` (save only), `none`.
- **New secure default by trigger trust:** low-trust events such as `pull_request_target` default to **read-only** cache access; trusted events such as `push` default to `write`.
- **Job-level settings override workflow-level**, and the mode is **enforced by the cache service and carries through reusable workflows**, a called workflow cannot receive more cache access than its caller granted.
- **Explicit declarations override the safe default:** declaring `write`/`write-only` on a low-trust event re-enables the poisoning risk, so Actions now emits a **warning annotation** when the declared mode grants write access. Workflows that never set `cache-mode` keep the existing defaults.

Defender actions:
- Audit workflows triggered by `pull_request_target`, `workflow_run`, or any fork-reachable event for explicit `cache-mode: write` / `write-only`, that declaration is the risky line, and the warning annotation should be treated as a finding, not noise.
- Grep for cache saves in untrusted-trigger jobs (`actions/cache@v*` `save-always`/post steps, tool caches that write on PR events); prefer removing the step over downgrading the mode.
- Treat a cache hit whose key was created by an untrusted run as attacker-controlled input to your build: build-tool caches (npm, pip, cargo, Maven) restore content that later executes at build or test time.
- Cache poisoning remains reachable outside the Actions cache service (artifact uploads, dependency proxy, self-hosted runner state); `cache-mode` closes one store, not the class.

## Defender heuristics
- Inventory workflows using `on: deployment_status`.
- Inventory workflows using `pull_request_target` or `workflow_run` and confirm they are not checking out unreviewed fork code with privileged tokens or secrets.
- Inventory all privileged workflows that react to pull-request comments, labels, branch names, artifacts, check results, deployment events, or generated files from lower-trust workflows.
- Treat PR comments, branch names, titles, labels, artifact contents, and deployment metadata as attacker-controlled even when a downstream workflow runs on the default branch.
- Prefer floating supported `actions/checkout` majors or planned upgrade automation where that is operationally acceptable; if you pin by SHA for supply-chain control, deliberately roll to a version that includes GitHub's June 2026 pwn-request refusal logic.
- For GitHub Enterprise / organization environments, evaluate workflow execution protections to restrict workflow runs by actor and event outside the workflow file itself.
- For public GitHub.com repositories, investigate every GitHub-generated suspicious-workflow approval hold before approving it. Validate the triggering actor, commit and diff, workflow provenance, requested permissions, external downloads, encoded commands, runner egress, and any direct-push or credential-compromise evidence.
- Do not normalize approval holds into a click-through step. Require an out-of-band check of the triggering account and preserve the workflow, commit, audit, and run metadata when repository compromise is plausible.
- Treat `github.event.deployment_status.*` fields as untrusted unless the workflow explicitly verifies the producer and expected environment.
- Do not let comments or labels directly approve, merge, release, or publish without binding the request to a trusted actor, immutable reviewed commit, and expected workflow producer.
- Avoid direct `${{ }}` interpolation inside `run:` blocks; pass values through environment variables and quote/use them carefully.
- Whitelist expected environment names before executing any secret-bearing step.
- Prefer `github.event.deployment_status.target_url` over `environment_url` where it fits the integration; Boost notes `environment_url` is attacker-controllable in this pattern.
- Set default `GITHUB_TOKEN` permissions to read-only or `permissions: {}` and grant narrower permissions per job.
- Require approval for fork pull-request workflows from all external contributors, not only first-time contributors.
- Add protection rules to secret-bearing environments and monitor for unexpected newly created environments.

## The GitHub App as commit vector: two victim postmortems, one pattern (Nov 26-27, 2026)
Two independent victim records published in the same week put the compromised **GitHub App** - not a PAT, not a runner - in the middle of CI compromise:
- **Deepgram** (`status.deepgram.com` incident record, first-person Shai-Hulud 2.0 postmortem; timeline prints bare `Nov 26` dates with 2025-era strings, so quote-the-date carried): after the initial webhook-alert containment, **additional commits via a COMPROMISED GITHUB APP published internal materials**; response was app/account removal + org-wide Actions disable. The app path - org-install, commits on its own credential, invisible to PAT inventory - was what the victim saw *after* the workflow lane was already closed.
- **Defang** (`defang.io/blog/post/security-incident-november-2026/`, published Nov 24): a **dev/test GitHub App with more permissions than it needed** (including change-deployment-environments) had its key stolen via the build system on Nov 12; acting as the app, the attacker pushed a commit and **tagged it as a release**, and production CI **trusted release tags**, so attacker code ran in prod CI, copying production credentials and the main database. Confirmation came only Nov 23 (routine scan); the credentials stayed valid those 11 days. Customers who had installed the Defang GitHub App inherited the blast radius (app key + stolen encryption key for the held sign-in token = push, edit workflows, overwrite secrets, change deployment-environment rules in their repos).
**Durable reading: the GitHub App estate is a THIRD credential estate** (alongside user tokens and runner registration). An app commits authenticate as the app; PAT inventories never show it; and any deployment gate that trusts app-pushed tags/releases converts one over-permissioned dev app into a production breach.
**Defender heuristics:** inventory GitHub App installations AND per-app permission sets (not just tokens/runners); deny-by-default which identities may create releases/tags that production gates trust; treat a dev/test app's permission set as prod-reachable if any CI gate consumes its pushes; revoking user tokens does not evict an app - revoke/suspend the installation itself.

## Related pages
- [Supply-chain group profile](supply-chain-actor-profile.md)
- [actions-cool GitHub Actions tag compromise](../ops/actions-cool-github-actions-tag-compromise.md)
- [Mini Shai-Hulud npm/PyPI worm campaign](../ops/mini-shai-hulud-npm-pypi-worm-campaign.md)

## Sources
- Boost Security Labs: [https://labs.boostsecurity.io/articles/deployment_poisoning/](https://labs.boostsecurity.io/articles/deployment_poisoning/)
- GitHub Changelog, safer `pull_request_target` defaults for `actions/checkout`: [https://github.blog/changelog/2026-06-18-safer-pull_request_target-defaults-for-github-actions-checkout](https://github.blog/changelog/2026-06-18-safer-pull_request_target-defaults-for-github-actions-checkout)
- GitHub Changelog, workflow execution protections: [https://github.blog/changelog/2026-06-18-control-who-and-what-triggers-github-actions-workflows](https://github.blog/changelog/2026-06-18-control-who-and-what-triggers-github-actions-workflows)
- GitHub Changelog, automatic approval holds for potentially malicious workflows: [https://github.blog/changelog/2026-07-28-github-actions-holds-unproven-workflows-for-approval](https://github.blog/changelog/2026-07-28-github-actions-holds-unproven-workflows-for-approval)
- Novee Security, Cordyceps: [https://novee.security/blog/cordyceps/](https://novee.security/blog/cordyceps/)
- GitHub Changelog, `cache-mode` GA: [https://github.blog/changelog/2026-09-10-control-github-actions-cache-access-with-cache-mode](https://github.blog/changelog/2026-09-10-control-github-actions-cache-access-with-cache-mode)
- Socket, "GitHub Actions Adds cache-mode to Limit Cache Poisoning Risk" (Sep 16, 2026): [https://socket.dev/blog/github-actions-adds-cache-mode-to-limit-cache-poisoning-risk](https://socket.dev/blog/github-actions-adds-cache-mode-to-limit-cache-poisoning-risk)
- The Hacker News, Cordyceps CI/CD flaws: [https://thehackernews.com/2026/06/cordyceps-cicd-flaws-expose-300-github.html](https://thehackernews.com/2026/06/cordyceps-cicd-flaws-expose-300-github.html)
- Defang, "Security incident: November 2026" (Nov 24, 2026; dev GitHub App key theft → release-tag trust → prod credential + database copy): [https://defang.io/blog/post/security-incident-november-2026/](https://defang.io/blog/post/security-incident-november-2026/)
- Deepgram status page, "Shai-Hulud 2.0 Supply Chain Incident - No Customer Impact" (incident `8xny9m4v24sr`; compromised GitHub App as the second-wave commit vector; timeline dates quote-the-date carried): [https://status.deepgram.com/incidents/8xny9m4v24sr](https://status.deepgram.com/incidents/8xny9m4v24sr)
