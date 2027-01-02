# Canonical Juju CI credential exposure

StepSecurity reports secret collection through upstream branches in three Canonical Juju repositories on January 2, 2027. Unmerged pull requests still produced credential-bearing artifacts, and modified release build inputs intercepted registry logins. Closing a pull request or deleting its branch does not revoke credentials or remove already generated output. This is a CI exposure report, not evidence that installed Juju software or published charm images were backdoored.

## What the investigation reports

[StepSecurity's primary investigation](https://www.stepsecurity.io/blog/canonical-juju-supply-chain-attack) reviewed activity in `juju/juju`, `juju/terraform-provider-juju` and `juju/charm-base-images`. Its public-record review covers 10:30-14:50 UTC, with an artifact recheck around 14:53 UTC:

- Six successful secret-collection jobs uploaded artifacts named `dump`. The source says these remained listed and unexpired after branch deletion and PR closure. This wiki did not access their contents.
- Two modified Sphinx workflow dispatches executed with secrets in scope; the source did not verify additional artifact output or unmasked disclosure from those jobs.
- Later whole-secrets-context attempts produced zero-job runs. One captured run explicitly required approval after a potentially malicious workflow warning; do not assign the other stopped runs to that control without evidence.
- Two modified image-release dispatches reached Docker Hub login, then failed ECR Public login in six image jobs. Encoded fields in those failure logs were consistent with intercepted credentials, but token validity, off-GitHub receipt and reuse were not established. GHCR login and official image push were skipped. No compromised downstream digest was established.

The triggering identity was `jujubot`, also present in ordinary workflows. Account name alone is not a malicious indicator or proof of account takeover. Authorized testing versus outside misuse, initial access and publisher remediation remain unverified here; no family attribution follows from CI technique overlap.

## Independent metadata checks

All six public pull-request APIs returned 200, `state: closed` and `merged: false` during this run:

| Repository | Initial collection PR | Later context-dump attempt |
| --- | --- | --- |
| juju/juju | [#24193](https://github.com/juju/juju/pull/24193) | [#24195](https://github.com/juju/juju/pull/24195) |
| juju/terraform-provider-juju | [#1441](https://github.com/juju/terraform-provider-juju/pull/1441) | [#1442](https://github.com/juju/terraform-provider-juju/pull/1442) |
| juju/charm-base-images | [#22](https://github.com/juju/charm-base-images/pull/22) | [#23](https://github.com/juju/charm-base-images/pull/23) |

Initial PRs closed around 12:15 UTC; later PRs around 13:42 UTC. API state independently verifies closure without merge, not whether jobs executed or secrets were read. Source-reported run counts, artifact survival and registry-login behavior were not reproduced by retrieving logs or artifacts.

## Trust boundary and defensive response

The reported branches lived inside upstream repositories rather than forks. Workflow access to secrets depends on events, explicit references, permissions and environment protections: fork approval controls must not be assumed to constrain an internal branch with trusted automation access. The release path also demonstrates why reviewing only workflow YAML is insufficient when checked-out Makefiles or scripts execute before sensitive login steps.

Recommended owner-led actions:

1. Preserve workflow revisions, run/artifact metadata, audit events and provider-side records in restricted incident storage. Do not redistribute public credential dumps or decode suspect log fields during routine intelligence collection.
2. Suspend suspect bot sessions, tokens and workflows while determining authorization and account control. Review GitHub App credentials and repository/organization activity; do not disable unrelated accounts based only on name matches.
3. Rotate all credentials reachable by affected jobs and investigate cloud/registry use. Do not equate branch deletion, run failure or job-token expiry with recovery.
4. Restrict artifact and log access through repository-owner controls after evidence preservation. Verify actual removal separately from branch/PR cleanup.
5. Protect deployment secrets with independent environment approvals and branch restrictions. Use least-privilege short-lived identities, review upstream branch creation, and audit build scripts before credentials enter a job.
6. Validate registry tag/digest and release history independently before asserting a downstream image impact or all-clear.

## Review provenance

January 2, 08:25 PST run retrieved the primary report and six PR metadata endpoints. No job logs, artifacts, intercepted credentials, image archives or protected data were accessed, and no credentials were tested. Evidence: `threat_jan02_0825_canonical-juju.html` and `threat_jan02_0825_metadata.json` in local scratch storage. This page's findings remain bounded by the source's cutoff and do not verify subsequent publisher containment.
