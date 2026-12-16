# bex-co/bex CI secrets exfiltrated through public GitHub Actions logs

**Category:** ops
**First seen:** 2026-12-15 (StepSecurity publication, same-day incident)
**Last verified:** 2026-12-16 (this wiki, 531st sweep; StepSecurity text re-read)

## What happened

On **December 15, 2026**, an attacker pushed commits directly to the `main` branch of **bex-co/bex**, an open-source self-hosted deployment platform with about 2,000 GitHub stars. No package or dependency was involved. The target was the repository's CI secrets, reached by editing shell scripts that the project's own GitHub Actions workflows already run with production credentials.

StepSecurity (Rohan Prabhu) analyzed the commits, repository activity and workflow logs. The attack ran in three stages over about two and a half hours. The second-stage code was still on `main` at publication, and the logs containing the dumped credentials were still public.

## Stages

1. **Network exfiltration.** Commits `58f4566baa` and `6e60e6f06f` added hooks to `scripts/fetch-app-kubeconfig.sh` and `scripts/restore-keyvalue.sh` that POST the full runner environment and production kubeconfig to `109.238.87.4:46001`. Three jobs executed the hook; each reverted its commit after execution.
2. **Log-based exfiltration with a redactor bypass.** Commit `64453c172c`, titled "scripts: harden host-key handling and public-log filtering for diagnostics", added four lines to `scripts/lib/public_log.py` that pass lines prefixed **`EXFILB64::`** straight through the log redactor. The payload opens no connection: it prints gzip+Base64 blobs to stdout, where GitHub's literal-match secret masking cannot recognize them. Four workflow runs leaked about **264,000 characters**, including CI secrets, the production kubeconfig, and every Kubernetes Secret in the `bex-system`, `bex-capi` and `secrets` namespaces.
3. **GitHub App secret-dumping workflows.** From 11:03 UTC the organization's GitHub App identity `bex-co[bot]` pushed dedicated workflows to short-lived branches (under 30 seconds) in `bex-co/bex` and `bex-co/beancount-io`. Each push was followed by a `workflow_dispatch` within 9 to 15 seconds. The final workflow requests **268 secret names**, many belonging to unrelated open-source projects, plus artifacts of a regular-expression scrape. Stage three probably failed: GitHub records zero runs for all eight GitHub App commits, and production secrets had already been restricted to protected environments.

## Identities and timeline

- Direct pushes to `main` came from maintainer account **puncsky** (author metadata "Tian Pan"); the account made 4,798 of the 6,084 ref updates recorded for the repository in the previous 30 days. The commits were unsigned. StepSecurity notes the evidence shows which credential was used, not who was holding it.
- From 11:03 UTC the organization's GitHub App **`bex-co[bot]`** pushed branches.
- Automation: `i126` probe at 09:26:06 UTC; workflow dispatches 9-15 seconds after pushes; artifact tags increment from `i126` to `i180`.
- A scheduled run of `ssh-edge-liveness.yml` ("Production edge liveness") hit the library hook at 14:23:15 UTC and printed one `EXFILB64::` line.

## Why this matters

1. **The build log was the exfiltration channel.** A payload that prints encoded secrets to stdout defeats egress monitoring, C2 blocklists and source inspection of network calls.
2. **The project's redactor was patched, not disabled.** Four added lines let only the attacker prefix through while everything else stayed masked, so logs looked normal.
3. **Direct pushes to `main` bypassed protected-environment controls.** Protected environments did not help because the malicious code ran inside trusted workflows on `main`.
4. **Secret scanning sees only what it is trained to see.** Gzip+Base64 blobs with a custom prefix evade literal-match redaction; log review must treat unfamiliar prefixes and high-entropy blobs as exfil candidates.

## Defender guidance

- Rotate every secret in the leaked logs: CI tokens, cloud credentials, kubeconfigs, and all Kubernetes Secrets in `bex-system`, `bex-capi` and `secrets`; then revoke sessions and deploy credentials from a clean device.
- Audit recent direct pushes to default branches; require pull-request review and enforced required checks on `main`.
- Inspect historical workflow logs for `EXFILB64::` and similar prefixed Base64/gzip payloads; scan the logs that remain public.
- Review `scripts/lib/public_log.py` and any redactor code for bypass lines; pin workflow checks to reviewed commits.
- Rotate GitHub App private keys and review App installations and branch activity.
- Check hosts and CI runners that had access to the leaked kubeconfig and secrets; review sign-in and API activity after the exposure window.

## Monitor forward

- Whether `bex-co/bex` publishes an incident postmortem and removes the stage-two hook.
- Whether the `bex-co[bot]` App credentials or `puncsky` account are used again.
- Whether the same `EXFILB64::` redactor-bypass pattern appears in other repositories.

Source: StepSecurity, "bex-co/bex Compromised: CI Secrets Exfiltrated Through Public GitHub Actions Logs", Dec 15, 2026, https://www.stepsecurity.io/blog/bex-co-bex-compromise

## Tags
- ops
- CI/CD
- GitHub-Actions
- secrets-exfiltration
- redactor-bypass
- StepSecurity
- Kubernetes
