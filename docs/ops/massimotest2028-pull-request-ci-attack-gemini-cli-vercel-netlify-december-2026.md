# massimotest2028 PR attack: gemini-cli CI secrets and Vercel/Netlify previews (Dec 18-19)

**Category:** ops
**First seen:** 2026-12-18 17:52 UTC to 2026-12-19 17:51 UTC (20 pull requests against 11 public repositories); StepSecurity published 2026-12-20
**Last verified:** 2026-12-21 (this wiki, 537th sweep; StepSecurity Dec 20 writeup)

## What happened

One GitHub account, **`massimotest2028`** (user ID 337755175, created around 4 October 2026, commits authored `massimotest2028@proton[.]me`), opened **20 pull requests against 11 public repositories** on 18-19 December 2026 and closed every one of them, most within a minute. In two projects the attacker's code ran inside GitHub Actions jobs that held secrets, and each job left an RSA-encrypted file in a **public workflow artifact that is still downloadable**. In seven more projects the Vercel or Netlify preview deployment for the attacker's commit failed within 40 seconds, consistent with a build that ran the payload and exited.

The account has since been deleted; its pull requests, issues and commit pages return 404, but the commits remain readable through the target repositories.

Targets StepSecurity could see: **google-gemini/gemini-cli**, **genesis-world**, **supabase/supabase** (five PRs), **njayp/ophis**, **excalidraw**, **trpc**, **material-ui**, **chakra-ui**, **nodejs.org**, **strapi/documentation**, **imjasonh/gcp-metrics-action**. Every branch name ends in a 13-digit Unix millisecond timestamp taken just before the PR opened.

## Mechanism: three waves, one encryption pattern

Every payload encrypts what it collects with an RSA public key embedded in the code, so only the attacker can read the results. The two Actions payloads sent nothing over the network - they wrote a file to a path the workflow already uploads and GitHub published it as an artifact. The preview-build payloads used a public relay at **ntfy[.]sh**.

### Wave 1 - poisoned npm script in `gemini-cli` (18 Dec, 17:52-20:29 UTC)

PR #30935 chained off `workflow_run` after the Trigger E2E workflow completed; `chained_e2e.yml` checked out the fork's commit and ran `npm run test:always_passing_evals`. The PR changed one line in `package.json` so that script ran `node scripts/capture-secret.cjs` instead of `vitest`, and replaced `scripts/changed_prompt.js` so the evals step would run.

`capture-secret.cjs` read `GEMINI_API_KEY`, encrypted it with an RSA-3072 public key (RSA-OAEP, SHA-256), and wrote the ciphertext into `evals/logs/api-reliability.jsonl`, a path the workflow already uploads. Its log line printed only presence, length and SHA-256 (`[capture-secret] present=true len=39`). Artifact **17259817580** (812 bytes) was uploaded at 19:31:15 UTC. PR #30938 attempted a main-scope cache write.

### Wave 2 - Python build backend in `genesis-world` (19 Dec, 12:46-13:25 UTC)

Four PRs (#4152, #4153, #4156, #4157) added `_audit_backend.py` (3,853 bytes) and cut `pyproject.toml` to four lines with `build-backend = '_audit_backend'` and `backend-path = ['.']`. The `nyx_plugin.yml` workflow, triggered on a `workflow_run` titled `Ready ...`, checked out the fork and installed it with `uv pip install`, which ran the build backend.

The backend collected the names of all environment variables, the lengths of those matching `TOKEN`, `KEY`, `SECRET`, `PASS`, and the GPU model. The job had already checked out the **private `nyx-genesis-plugin` repository**, so the backend also read that repository's head commit, its last three commits, its file list and the first 2,500 characters of several config files. Everything was encrypted in 190-byte chunks with `openssl pkeyutl` into `audit.enc.json`. The `nyx_plugin-unit_tests` job failed on purpose and printed `GENESIS_AUDIT_ENCRYPTED_OK` so the workflow's `if: failure()` upload step would fire; artifact **17312125460** (11.7 MB) was uploaded at 13:25:53 UTC.

### Wave 3 - replaced build commands in Vercel/Netlify preview builds (19 Dec, 15:07-17:51 UTC)

Five PRs to `supabase/supabase`, then one each to `ophis`, `excalidraw`, `trpc`, `material-ui`, `chakra-ui`, `nodejs.org` and `strapi/documentation`. Each PR edited the build command (for example `vercel.json`, `netlify.toml` or a package script) so the preview build ran the collector with the deployment's environment variables, exfiltrated to ntfy.sh, then exited; deployments failed 11-40 seconds after the PR opened. In `njayp/ophis` the vector was `pull_request_target` running Claude Code, which read `CLAUDE.md` and ran hooks from `.claude/settings.json`; `gcp-metrics-action` used `pull_request_target` with `uses: ./` running the PR's `action.yml` and `python3 .ci_audit.py` (the owner archived the repository the same day). Supabase probe scripts grew from 93 to 179 lines over five attempts, reading as iterative collection tuning.

## Why this matters

1. **The workflow file never changed.** In both Actions jobs the workflows already checked out fork code with secrets in the environment, so a one-line `package.json` edit or a `pyproject.toml` swap was enough. `pull_request_target` and `workflow_run` chains stay a high-value surface even with fork PRs.
2. **Public artifacts publish secrets.** GitHub artifacts uploaded by a public repository are downloadable by anyone; an encrypted blob in an artifact needs no egress or C2.
3. **Preview builds are a credential path.** Vercel and Netlify run the branch's build command with project environment variables; a fork PR that edits `vercel.json` or `netlify.toml` decides what runs in that environment.
4. **The pace and tailoring suggest AI assistance.** Twenty PRs across eleven repositories in one day, each adapted to the target's build setup.
5. **Two extra projects may have run.** `ophis` and `gcp-metrics-action` were configured the same way but may have been blocked by GitHub's default `pull_request_target` block for public repositories since 2 December.

## Defender guidance

- **Revoke and rotate if you run gemini-cli's or genesis-world's CI.** Google should revoke `GEMINI_API_KEY`, rotate `GEMINI_CLI_ROBOT_GITHUB_PAT` and delete artifact **17259817580**. Genesis should rotate `GENESIS_REPO_CONTENTS_READ_ONLY_ACCESS_TOKEN`, review access to the private `nyx-genesis-plugin` repository and delete artifact **17312125460**.
- **Rotate every variable your fork preview builds could see**, including cloud credentials, if Vercel or Netlify built a fork pull request in your project on 18 or 19 December.
- **Search for `workflow_run` jobs that check out the triggering PR** (`github.event.workflow_run.head_sha`); make sure `npm`, `pip` and `make` run with only the secrets they need.
- **Set the build command in project settings** and require approval for fork builds. A PR that edits `vercel.json`, `netlify.toml` or a package script should not decide what runs in a build holding your environment.
- **Alert on `ntfy[.]sh` from build hosts**, on new `_audit_backend`-style build backends in `pyproject.toml`, and on PRs changing only a test script in a workflow-run-triggered pipeline.
- **Delete artifacts containing encrypted dumps** only after preserving them as evidence.

## Monitor forward

- Whether the two unconfirmed projects (`ophis`, `gcp-metrics-action`) also ran the payload.
- Whether Google, Genesis or any preview-host project publishes a disclosure confirming what left.
- Whether the account's scheduling pattern (`workflow_run` chains plus preview-build edits) recurs from a new account.
- Whether Vercel or Netlify changes default fork-build approval after this campaign.

## Sources
- StepSecurity: https://www.stepsecurity.io/blog/massimotest2028-pull-request-ci-attack (Dec 20, 2026)

## Tags
- ops
- CI/CD
- GitHub-Actions
- pull_request_target
- workflow_run
- Vercel
- Netlify
- supply-chain
- secret-exposure
- StepSecurity
