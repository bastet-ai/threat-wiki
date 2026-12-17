# Redis CI compromise: two engineer accounts pushed 27 secret-dumping workflows

**Category:** ops
**First seen:** 2026-12-14 18:45 UTC (attack); disclosed 2026-12-16 by Aikido; StepSecurity analysis 2026-12-16
**Last verified:** 2026-12-16 (this wiki, 533rd sweep; StepSecurity text re-read)

## What happened

On **December 14, 2026, between 18:45 and 19:00 UTC**, an attacker using two Redis engineers' GitHub accounts pushed **27 commits to nine Redis repositories in 15 minutes**: one probe and 26 secret-dumping workflows. Aikido disclosed the incident on December 16 and advised treating the secrets as exposed. As of 16 December 09:15 UTC, Redis had not published a statement.

Affected repositories: `RediSearch/RediSearch`, `RediSearch/ftsb`, `RedisJSON/RedisJSON`, `RedisJSON/jsonpath_rs`, `RedisTimeSeries/RedisTimeSeries`, `redis/docs`, `redis/memtier_benchmark`, `redis/redis-benchmarks-specification` and `redis/vector-db-benchmark`. The second account also created and deleted the same branch in `RedisLabs/terraform-provider-rediscloud` three times, and a tag push from it started the provider's v2.21.0 release at 18:48 UTC.

## Mechanism

- **Probe first.** The first commit added `.github/workflows/i27620-secret-audit.yml` running `echo hi` on a push to the throwaway branch `i27620-secret-audit-20261215`.
- **Hex dump to the public job log.** Nine payloads read `${{ toJSON(secrets) }}` and printed it as hex (`od -An -v -tx1`) between markers `I27620B_<job>` and `I27620E_<job>`. Hex encoding defeats GitHub's literal-match secret masking.
- **Write-back via the contents API.** Seventeen payloads base64-encoded the same JSON and committed it to a new file on the branch through GitHub's contents API with `permissions: contents: write`, using the job's own token, as `i27620-secret-dump-<run_id>-<job>.txt`. Two early attempts passed an unset `$BRANCH` variable and wrote nothing to a branch.
- **Short-lived branches.** The branch was deleted after each push, in the last three rounds 13 to 31 seconds later, so no dump commit survived on a branch. No payload contacted any host outside GitHub.

## Exposure and identities

- The payload job `repo` named no environment, so it could read repository and organization secrets. In `memtier_benchmark`, a second job named the **`Build`** environment, the repository's only environment, which had no branch rule and no reviewers. On 8 December a job in that environment imported the private key signing `packages.redis.io` APT indexes (`APT_SIGNING_KEY`, key `5F4349D6BF53AA0C`, fingerprint `5431 8FA4 052D 1E61 A6B6 F7BB 5F43 49D6 BF53 AA0C`, the key Redis's install docs tell users to trust).
- `vector-db-benchmark` payloads named its `build` (branch rule `master` and release tags, reviewer one of the compromised accounts, self-review allowed) and `staging` (no rules) environments.
- Public job logs show secrets set outside any environment: an AWS upload key in RediSearch (`ARTIFACT_UPLOAD_AWS_ACCESS_KEY_ID`), two GitHub App private keys (`GH_PR_APP_PRIVATE_KEY` in RediSearch, `DOCS_APP_PRIVATE_KEY` in redis/docs), a Redis Cloud API key (`RC_API_KEY`), a PyPI token, two Docker Hub credentials and a crates.io token whose owner also co-owns the `redis-module` crate.
- The second account pushed a tag that started `terraform-provider-rediscloud` v2.21.0 at 18:48:27 UTC, published at 18:56:07 UTC.
- Commit metadata used the engineers' work email and profile name and was unsigned, like their own recent commits; StepSecurity notes the records show which credential was used, not who was holding it.

## Forensic tells and indicators

- Branch: `i27620-secret-audit-20261215`; workflow file `.github/workflows/i27620-secret-audit.yml`; log markers `I27620B_` / `I27620E_`; files `i27620-secret-dump-*.txt`.
- The workflow is still registered in RediSearch (ID `454051836`) with one surviving run `#5` (`49366189302`, created 18:55:45 UTC, ended `action_required`). Runs `#1`-`#4` existed and were deleted. Run `#5` appears only under `/actions/workflows/{id}/runs`, not the repository-level run list.
- **Shared template with the bex-co attack.** The December 15 `bex-co/beancount-io` workflows (`ops/i164-bci-20261215`, `ops/i174-exfil-p1`, `ops/i180-env-e1`) use the same job and step names, an `i`-plus-number tag in branch names and markers, a no-environment `repo` job beside one job per environment, and a hex dump of `toJSON(secrets)`. StepSecurity describes a shared template, not proof of a shared operator.

## Why this matters

1. **A throwaway branch can read repository and organization secrets.** A workflow triggered by push to an attacker-named branch runs with the repository's secrets unless an environment restricts which branches may use it.
2. **Unprotected environments defeat the control's purpose.** An environment protects a secret only if it limits branches or requires a reviewer the attacker does not control; self-review allowed makes a reviewer rule moot.
3. **Hex in logs is still exfiltration.** If logs are public, hex output is readable until runs or logs are deleted or expire. The build log is the channel.
4. **A moved tag is a supply-chain time bomb.** Redis 8.2-8.8 official images clone module repositories by tag at build time, and those tags had no ruleset.

## Defender guidance

- Give every environment holding a publishing secret a branch or tag rule, and turn on **Prevent self-review** for reviewer rules.
- Protect matching tags with rulesets; pin Redis images by digest (`redis:8`/`latest` 8.12.2 and 8.10.5 use SHA-256-pinned tarballs; 8.2-8.8 build modules from tags).
- Move publishing credentials out of repository and organization secrets and use OIDC where supported.
- Rotate every secret those jobs could read: AWS keys, GitHub App private keys, Redis Cloud API key, PyPI and Docker Hub tokens, crates.io token, and the `packages.redis.io` signing key if Redis reports exposure. Watch for a signing-key change (fingerprint above).
- Until Redis confirms the signing key was not exposed, pin package versions **and** checksums in automated builds or install from your own mirror; a version pin alone does not help if an index is re-signed.
- List runs per workflow as well as per repository; flag registered workflows whose file is not on the default branch, and gaps in run numbers.
- Search logs, branch names and workflow files for `i27620`, `I27620B_`, `I27620E_`, `i27620-secret-dump-`.

## Monitor forward

- Redis statement and whether the `packages.redis.io` signing key is rotated.
- Any new APT/RPM index, Docker image, crate, PyPI release or module tag traced to the attack.
- Whether the shared `i`-number workflow template appears in further CI compromise disclosures.
- Whether Aikido or Redis confirm how the two engineer accounts were accessed.

Source: StepSecurity, "Redis CI Compromise: Secret-Dumping Workflows Pushed From Two Engineer Accounts", Dec 16, 2026, https://www.stepsecurity.io/blog/redis-ci-account-compromise-timeline (Aikido disclosure referenced at https://www.aikido.dev/blog/redis-ci-compromise)

## Tags
- ops
- CI/CD
- GitHub-Actions
- secrets-exfiltration
- StepSecurity
- Redis
- supply-chain
- signing-key
