# 0chain CI runner secret exposure

StepSecurity reports that 17 successful CI jobs across 13 0chain repositories delivered 73 distinct secret names to custom self-hosted runners on December 21, 2026. The jobs stored base64-encoded values locally rather than uploading them or printing them into logs. This changes the defensive boundary: controlling a runner can make a separate outbound exfiltration step unnecessary. Account takeover and attacker ownership of the runners remain hypotheses, not established facts.

## Observed activity and uncertainty

According to [StepSecurity's primary investigation](https://www.stepsecurity.io/blog/0chain-ci-incident-self-hosted-runner-secrets), published December 28 UTC and retrieved December 27 at 22:25 PST:

- Activity through the longstanding `guruhubb` account spanned December 21, 08:42 to 15:47 UTC. Workflows from same-repository branches requested custom runner labels, loaded secrets into environment variables and wrote files matching `/root/zz_*.b64`.
- The report counts 17 successful jobs, 13 repositories and 73 distinct secret names. These are different measurements; per-repository counts overlap and must not be added as unique credentials.
- Repositories were `system_test`, `zs3server`, `zboxcli`, `0dns`, `gosdk`, `HelloWorld-iOS`, `0chain`, `zwalletcli`, `rclone_zus`, `dex_subgraph`, `s3-migration`, `HelloWorld-Android` and `blobber`.
- Reported reachable material includes cloud and registry credentials, server passwords, GPG and SSH private keys, wallet configuration, and write-capable job tokens in at least four repositories. No downstream misuse or tampered release is established here.
- Runner hostnames included `blobber6`, `blobber7` and `blobber10`. Names and labels are operator-controlled: they do not prove ownership or that 0chain's servers were compromised. Organization audit events and server records are needed to distinguish newly registered attacker machines from compromised project machines.

StepSecurity considers takeover and new runner registration likely, but explicitly retains authorized secret migration as an alternative explanation for December 21. It has not established who read the local dumps, whether the files persist, or whether credentials were rotated and runners removed. Do not attribute this activity to Shai-Hulud, Mini Shai-Hulud or TeamPCP from CI technique overlap.

## Later runner-access attempts did not run

The report describes two later fork pull requests that attempted SSH-key persistence or runner credential discovery, distinct from the successful secret-loading jobs:

- `service-0chain` opened `system_test` PR #1172 on December 22. StepSecurity reports it was not approved and no job started.
- `aslamovyura` opened `s3-migration` PR #157 on December 26. StepSecurity reports it waited for approval and was closed before execution. Its proposed SSH key installation is an attempted capability, not verified persistence.

Direct public API checks independently confirm both PRs are closed and unmerged, and that #157 closed December 26 at `20:39:11Z`. [Disclosure issue #158](https://github.com/0chain/s3-migration/issues/158) remains open and asks maintainers not to approve #157. PR state alone does not independently establish execution history. A common operator across the three accounts is a source assessment, weakest for `aslamovyura`, not a confirmed attribution.

## Defensive response

Recommended triage, not additional observed compromise:

1. Preserve runner-registration audit events, workflow and job metadata, and affected host evidence in restricted incident storage. Do not publish secret values or open exposed credential dumps during routine intelligence collection.
2. Suspend suspect runners and workflows. Determine actual machine ownership; isolate and rebuild affected owned runners after evidence preservation. Removing a workflow or closing a PR does not revoke credentials already delivered.
3. Rotate all reachable credentials through their owners, prioritizing cloud, registry, signing, deployment and wallet-related material. Review release history and downstream authorization. Job-token expiry does not undo writes made during a job.
4. Alert on runner registration and group-membership changes. Restrict administrator privileges, runner groups and repository access; use strong MFA. A custom label is routing metadata, not a trust boundary.
5. Require protected environments with branch restrictions and independent reviewers for sensitive secrets. Fork approvals blocked the later attempts; they do not protect against trusted-account workflows on internal branches.
6. Review runner program integrity and SSH authorized keys. Network allowlists and log masking alone cannot prevent secrets being retained on a machine already receiving them.

## Sources and review limits

- [StepSecurity primary report](https://www.stepsecurity.io/blog/0chain-ci-incident-self-hosted-runner-secrets), HTTP 200 via curl. Findings above are attributed; this wiki did not independently audit the first-wave jobs or host disks.
- Public GitHub metadata: [system_test PR #1172](https://github.com/0chain/system_test/pull/1172), [s3-migration PR #157](https://github.com/0chain/s3-migration/pull/157), and [disclosure issue #158](https://github.com/0chain/s3-migration/issues/158), API HTTP 200 during this review.

No secret-bearing job logs, runner files or package distributions were accessed, no credentials tested, and no reported attacker infrastructure contacted. The article is dated December 28 UTC, already current during this December 27 PST scan. Maintainer containment and credential rotation remain unverified.
