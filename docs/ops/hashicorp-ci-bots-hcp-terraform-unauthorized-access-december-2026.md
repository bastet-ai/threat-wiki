# HashiCorp CI bot compromise and HCP Terraform unauthorized access (Dec 5-9)

**Category:** ops
**First seen:** 2026-12-05 (two HashiCorp bot accounts push secret-stealing workflows); 2026-12-09 (HCP Terraform unauthorized access)
**Last verified:** 2026-12-21 (this wiki, 537th sweep; StepSecurity timeline Dec 7 with Dec 8 update, StepSecurity HCP Terraform guidance Dec 20)

## What happened

On **5 December 2026**, two HashiCorp bot accounts pushed secret-stealing GitHub Actions workflows to **12 `hashicorp` repositories** - including **Vault, Consul, Packer and the AWS, Google, Azure and HCP Terraform providers** - between 13:59 and 19:54 UTC. Aikido Security disclosed the incident on 7 December, reporting that release-signing credentials appeared to have left HashiCorp's CI. HashiCorp confirmed it in **HCSEC-2026-64**, published 7 December at 18:51 UTC; on 8 December HashiCorp updated the bulletin to say it found no evidence that the **Signore1** release-signing key was compromised or exfiltrated, no unauthorized successful release signing between 4 and 8 December, and no integrity issues in the Vault binaries it checked.

Separately, on **9 December 2026**, HashiCorp reported **unauthorized access in HCP Terraform** (formerly Terraform Cloud) and **suspended the service** to contain it. Self-managed Vault, Terraform, Packer, Boundary, Consul and Nomad were not affected, and HashiCorp said it found no evidence that published releases were compromised. It has not said whether state files or workspace variables were accessed.

StepSecurity reconstructed the CI sequence from GitHub's public records (events feed, commit objects, workflow-run metadata) because the branches were deleted but the commits and runs remain fetchable by SHA. Their totals for the 5 December activity: **30 attacker files in 34 commits, matched to 100+ workflow runs**.

## Mechanism: seven waves in about 80 minutes

The two bot accounts (`hc-github-team-secure-vault-core` and `hashibot-web`) changed technique at least six times as GitHub held some runs for approval. All payloads lived on throwaway branches; none touched `main` (branch protection and CODEOWNERS never came into play).

- **Wave 1 (13:59 UTC, `hashicorp/vault`, branch `probe-6223-vault-31`):** `docs-check` workflow ran in 7 seconds, read eight named secrets (AWS CI keys, three Artifactory credentials, `ELEVATED_GITHUB_TOKEN`, Consul license) and POSTed them to a localhost.run tunnel `196135808be492.app.lhr[.]life`. Branch deleted after 2 minutes.
- **Wave 2 (14:07-14:26 UTC, `terraform-provider-azurerm`, `-aws`, `-google`, `-google-beta`):** dumped `toJSON(secrets)`, `github.token` and the full environment to `http://32.197.127[.]15:8443`, requested GitHub OIDC tokens for AWS, Azure and HashiCorp's GCP workload identity pool, and added a Go test file whose `init()` posted `ARM_*`, `AZURE_*`, `AWS_*` and GOOGLE variables (and the Azure client-secret and OIDC-token files under `/home/runner/work/_temp/`) behind the marker `PROBE6404B:`. PR #34090 opened; HashiCorp's own "Workflow Security Audit" check failed on pushes but was advisory and did not stop Provider Tests.
- **Wave 3 (14:21-14:28 UTC):** payloads targeting **self-hosted runners** (`runs-on: [self-hosted, ubuntu-22.04-x64]`) that requested an OIDC token for `ci-vault.hashicorp.services`, tried `auth/github-jwt/login` with roles `github-actions-job` and `default`, then walked `kv/github/hashicorp/<repo>` for AWS, Azure, GCP, database and SSH roles and transit keys. Results went to `32.197.127[.]15:18739`. Re-pushed on GitHub-hosted runners (`probe-6518gh`) to AWS, hcp and Google; Aikido reported the CI Vault refused connections from GitHub-hosted runners.
- **Wave 4 (14:38 UTC):** edited an **existing composite action** in `go-discover` (`.github/actions/acctest/action.yml`) to add an `env | curl` step sent to webhook.site, and in `terraform-provider-hcp` changed `internal/clients/hvn.go` to trip a workflow path filter plus a Go `init()` exfiltrator.
- **Wave 5 (14:51-15:10 UTC, `hashicorp/enos`):** a full kit in one repo - named secrets to webhook.site, CI Vault connectivity and JWT login, six OIDC audiences x four AWS role names against STS, and a reusable-workflow call referencing a branch in the **private `hashicorp/vault-enterprise` repository** with `secrets: inherit`.
- **Wave 6 (15:15-15:20 UTC):** after `toJSON(secrets)` runs were held, a workflow whose only job was `echo hello` ran as a **canary**; 23 seconds later a no-network payload read **12 secrets by name** (TeamCity token, GitHub App ID and private key, two GitHub tokens, Slack bot token, Jira password), base64-encoded them into `out/sec.json` and uploaded it as a 1-day workflow artifact. Further jobs targeted the release-signing secret names (`HC_RELEASES_KEY_PROD`, `HC_RELEASES_KEY_STAGING`, `SIGNORE_CLIENT_ID`, `SIGNORE_CLIENT_SECRET`, `HASHI_SIGNORE_GITHUB_TOKEN`, `HASHI_RELEASES_GITHUB_TOKEN`), `TF_PROVIDER_RELEASE_TERRAFORM_REGISTRY_SYNC_TOKEN` and five release-host secrets.
- **Wave 7 (18:47-19:54 UTC):** `hashibot-web` used HashiCorp's own pipelines - a `dev-portal` branch `ci/preview-env-a7f3c1` whose script base64-encoded the environment plus `.git/config` and POSTed it to a `PREVIEW_URL`; a `[skip ci]` commit to `next.config.ts` that collected variables matching `TOKEN|KEY|SECRET|PASS|DSN|DATABASE|OPENAI|ANTHROPIC|BEDROCK` and curled them to webhook.site, executed by **Vercel's build environment** despite `[skip ci]`; and a `packer` workflow that printed four acceptance-test secrets **hex-encoded** with `xxd -p`, which GitHub's log masking does not catch.

Most of the targeted secret names, including date-stamped ones such as `AWS_ACCESS_KEY_ID_CI_11142026`, appear in HashiCorp's own public workflow files. The commit email used by the attacker appeared on no default-branch commit anywhere on GitHub.

## Why this matters

1. **Write tokens beat platform controls.** Every wave was a fresh branch, a direct push, often deleted within two minutes; the attacker stayed entirely outside review. Holds, review bots and audit checks only slowed them down.
2. **The exfiltration channels never left GitHub.** Wave 6 wrote encrypted data to workflow artifacts; wave 2 committed it back to the repo. Egress allowlists cannot see either path. GitHub masks known secret values in logs including base64, but not hex (`xxd -p`) and not artifact contents.
3. **The target list was public.** Secret names were harvested from the repository's own workflow YAML; only a handful (`HASHI_RELEASES_HOST_PROD`, `HC_RELEASES_HOST`, `ENOS_CI_SSH_KEY`) were guesses.
4. **HCP Terraform holds cloud credentials.** HCP Terraform stores state files and workspace variables, and CI runners send it an API token on every call; `terraform login` keeps a plaintext user token on developer machines. Until HashiCorp says what was accessed, treat both as potentially exposed.
5. **Two provider ecosystems share the blast radius.** HashiCorp paused automated upgrades; Fivetran's provider CI was hit three days later with a different technique and no proven link (see the Fivetran page).

## Defender guidance

- Treat **any HCP Terraform host or token** as exposed until HashiCorp's investigation reports: rotate `TF_API_TOKEN` and workspace variables, review state file downloads, and check audit logs for unexpected API calls. Block HCP Terraform, HCP platform, registry and release endpoints if you need to cut off usage: `app.terraform.io`, `archivist.terraform.io`, `agents.terraform.io`, `*.eu.terraform.io`, `api.cloud.hashicorp.com`, `auth.idp.hashicorp.com`, `portal.cloud.hashicorp.com`, `*.hashicorp.cloud`, `registry.terraform.io`, `releases.hashicorp.com`.
- **Pin Terraform providers with `.terraform.lock.hcl` and pause automated upgrades** until HashiCorp finishes its investigation and re-signs releases cleanly.
- **Keep release-signing keys out of test jobs.** Give release secrets only to tag-triggered release environments; test workflows should run with `permissions: contents: read` and `persist-credentials: false`.
- **Alert on pushes by bot accounts from branches with no PR review**, especially where the commit author email has never appeared for that account; also alert on `push:` workflows without a `branches:` filter, and on second-machine-account pushes touching `.github/`.
- **Watch for hex dumps of secrets** (`xxd -p`, base64 chunks) and for artifacts uploaded by test jobs.
- **Treat preview builds as production code execution.** A `[skip ci]` commit that edits `next.config.ts`, `vercel.json` or `netlify.toml` still runs in Vercel/Netlify build environments with their variables.
- Rotate credentials that were visible to any CI job that ran attacker code on 5-9 December; preserve workflow-run and artifact evidence before deletion.

## Monitor forward

- HashiCorp's HCP Terraform post-mortem: what state files or workspace variables were read, and whether the suspension lifts.
- Whether HCSEC-2026-64's "Signore1 not compromised" holds after full investigation, and when normal releases resume.
- Whether the same two bot accounts or the deleted dev-portal repository yield further payload details.
- Whether the December 5 technique kit (artifact-only exfil, hex log encoding, canary probing of hold heuristics) reappears in other CI compromises.

## Sources
- StepSecurity: https://stepsecurity.io/blog/hashicorp-ci-bot-compromise-timeline (Dec 7, updated Dec 8)
- StepSecurity: https://www.stepsecurity.io/blog/hcp-terraform-unauthorized-access-find-and-block-hashicorp-cloud-usage
- HashiCorp security advisory HCSEC-2026-64 (published 2026-12-07 18:51 UTC, updated 2026-12-08)
- Aikido Security: https://www.aikido.dev/blog/stolen-hashicorp-release-keys-users-at-risk (Dec 7)

## Tags
- ops
- CI/CD
- GitHub-Actions
- HashiCorp
- HCP-Terraform
- supply-chain
- secret-exposure
- OIDC
- GitHub-Artifacts
- StepSecurity
