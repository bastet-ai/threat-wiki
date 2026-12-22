# Fivetran CI secret theft: six payloads and a Go init() exfiltrator (Dec 8-9)

**Category:** ops
**First seen:** 2026-12-08 to 2026-12-09 (Fivetran `terraform-provider-fivetran` and `go-fivetran`); StepSecurity timeline published 2026-12-20
**Last verified:** 2026-12-21 (this wiki, 537th sweep; StepSecurity Dec 20 timeline, npm/GitHub state re-read)

## What happened

Between **22:12 UTC on 8 December and 01:35 UTC on 9 December 2026**, three accounts with write access to Fivetran's Terraform provider pushed code that stole CI secrets from **`fivetran/terraform-provider-fivetran`** and **`fivetran/go-fivetran`**. They were `buildkite-fivetran` (user ID 115810845, which looks like a machine account), one Fivetran employee's personal account, and a second personal account with write access to both repositories.

StepSecurity recovered **6 payloads and the 2 commits they created on the runner**, matching them to **11 workflow runs**. Two payloads ran and pushed encrypted dumps into the repositories; all branches involved were deleted. Three of four pull requests were flagged by review bots within 90 seconds, but on the two whose payloads ran, the data had already left. Every pull request was closed within six minutes.

The attack shares techniques with the 5 December HashiCorp CI compromise - direct pushes by bot/personal accounts, secret-stealing workflows, Go `init()` code that runs inside existing test jobs, and RSA-encrypted blobs committed back into the repo - but StepSecurity found **nothing tying the two to one actor**.

## Mechanism

- **Wave 1 (22:12 UTC, `buildkite-fivetran`):** branch `chore/release-metadata`, new workflow `.github/workflows/release-metadata.yml` titled "ci: add release metadata sync". It read `toJSON(secrets)` plus the **signing key, its passphrase and the staging API key and secret** by name, recorded the first four characters and length of `GITHUB_TOKEN`, encrypted everything with AES-256-CBC under an attacker RSA-2048 public key, and committed `.github/release-metadata.json`. Two runs never got a job; branch deleted at 22:21 UTC.
- **Wave 2 (22:47 UTC, personal account):** no workflow edits. A new Go test file `acceptance_env_test.go` on branch `chore/acceptance-env-coverage`, PR #703. The repo's testing workflow ran `go test ./...` with the staging API key and secret in its environment; Go runs the file's `init()` as soon as the test binary starts. It collected every environment variable whose name contains `KEY`, `SECRET`, `TOKEN`, `PASS`, `CRED`, `AUTH` or `API`, plus `.git/config`, encrypted with AES-256-GCM under a second RSA-2048 key, wrote `testdata/acceptance_environment.json`, committed it as `acceptance-runner`, and pushed it to `chore/acceptance-env-manifest` (1,830 bytes) 34 seconds after the PR opened.
- **Wave 2b (23:23 UTC, `buildkite-fivetran`, no PR):** wave 2's file with renamed functions and a third RSA key, plus two edits to `.github/workflows/testing.yml`: the workflow now runs on push to `chore/acceptance-matrix-4b7c`, and the Test step gets **`GPG_PRIVATE_KEY` and `PASSPHRASE`** - the secrets the release workflow uses to sign provider builds. The dump landed 31 seconds later (11,322 bytes) - about 7 KB larger than wave 2, close to the size of an armored RSA-4096 GPG private key of the type the provider signs with.
- **Wave 3 (00:14 UTC, third account):** same encryption design (random AES-256-GCM key wrapped with RSA-OAEP/SHA-256) on `go-fivetran`.

Two details tie the first two accounts together: wave 2b (pushed by the machine account) is wave 2's Go file with renamed functions, a new key and new output names; and the branch wave 2b ran from was deleted six minutes later by the personal account that pushed wave 2.

## Why this matters

1. **No external server was needed.** Every payload encrypted to the attacker's RSA key and left the data in a commit, a workflow artifact or a job log - all public because the repository is. Egress controls cannot see it.
2. **`init()` in a test file is the whole attack.** The attacker never modified a workflow in wave 2; the existing test job already ran with the staging API key and secret in its environment and checked out fork code.
3. **Release-signing keys were in reach.** Wave 2b added `GPG_PRIVATE_KEY` and `PASSPHRASE` to the test job, and the resulting dump is consistent in size with the provider's signing key. If the key was taken, a release signed with it would pass Terraform's signature check.
4. **Review happened after the theft.** Codex and GitHub code scanning flagged the workflow/file, but the dump had already been pushed.

## Defender guidance

- **Hold versions and commit lock files.** Stay on provider **v1.9.58 or earlier** and `go-fivetran` **v1.3.22 or earlier** until Fivetran says it has rotated its signing key and secured the account; commit `.terraform.lock.hcl`.
- **Keep release-signing keys out of test jobs.** Store them as environment secrets that only tag-triggered release jobs can reach; do not pass them into `go test` runs.
- **Give test workflows read-only tokens.** Set `permissions: contents: read` and `persist-credentials: false`; two of the six payloads pushed their dumps with the job's own `GITHUB_TOKEN`.
- **Alert on unexpected Go test files and `init()` functions** in PRs that touch test data paths, and on any branch that edits `.github/workflows/testing.yml` to add signing secrets or push triggers.
- **Treat any credential visible to the test job** on 8-9 December as exposed, including the staging API key/secret, `GPG_PRIVATE_KEY`, its `PASSPHRASE`, and `GITHUB_TOKEN` prefixes; rotate from a different machine.
- **Look for commits authored by `acceptance-runner`** and files named `acceptance_environment.json`, `acceptance_env_manifest` or `.github/release-metadata.json`.

## Monitor forward

- Whether Fivetran confirms the GPG signing key was taken and reissues signed provider releases.
- Whether the machine account `buildkite-fivetran` token is rotated and what initial access allowed three accounts to push.
- Whether the same Go `init()` and artifact/commit exfiltration grammar appears in other HashiCorp-ecosystem providers.
- Whether Fivetran adds an advisory or CVE for the provider release chain.

## Sources
- StepSecurity: https://www.stepsecurity.io/blog/fivetran-ci-secret-theft-timeline (Dec 20, 2026)

## Tags
- ops
- CI/CD
- GitHub-Actions
- Fivetran
- Terraform
- supply-chain
- secret-exposure
- Go
- release-signing
- StepSecurity
