# Ansible Galaxy import-worker compromise

Ansible Community confirmed a Galaxy security incident on December 28, 2026 and says the registry will remain offline during investigation. StepSecurity's same-day reconstruction identifies uploaded documentation fragments executing inside Galaxy's import worker and targeting registry credentials and users' GitHub OAuth tokens. Its review of 1,026 preserved collection versions found no malicious change to downstream collections, but does not establish an all-clear.

## Confirmation and evidence boundaries

- **Community confirmation:** the [official forum notice](https://forum.ansible.com/t/galaxy-ansible-com-currently-down/47041), updated at 14:20 UTC December 28, describes incident response, taking Galaxy offline, credential rotation and invalidation of all Galaxy sessions. It does not publish a root cause or affected collection list.
- **Discoverer's account:** [Lava's December 28 report](https://lava.security/blog/ansible-galaxy-compromise) says it discovered exploitation of Galaxy production infrastructure and reported it to Red Hat on December 26. It places the attack on December 7 and withholds vulnerability details during coordinated disclosure. Its suggestion of possible AI assistance is not verified attribution.
- **Independent reconstruction:** [StepSecurity's December 28 investigation](https://www.stepsecurity.io/blog/ansible-galaxy-compromise-what-we-verified-how-to-check-exposure) analyzes public code and preserved attacker uploads. The analysis below is source-reported, not a reproduction by this wiki.
- **Direct code corroboration:** [galaxy_ng commit 8dc9a6b](https://github.com/ansible/galaxy_ng/commit/8dc9a6bbf5febf8fc697b0b33d579ae2dc91f655), committed December 27 at 19:24:31 UTC, adds `run_ansible_doc = False` in `openshift/clowder/clowd-app.yaml`. The path concerns hosted Automation Hub deployment configuration; it does **not** by itself confirm exploitation of Automation Hub, private instances or downstream users.

No Shai-Hulud, Mini Shai-Hulud or TeamPCP attribution is established by these sources.

## The importer executes rather than merely reads documentation

StepSecurity reports that Galaxy's importer invoked `ansible-doc` on publisher uploads. Resolving documentation imports Python documentation fragments and plugins, allowing their top-level code to execute with the import worker's identity. The report reconstructs 14 uploads between 09:11 and 09:22 UTC on December 7, using collection names `exfilpoc` and `exfilprobe` through `exfilprobe5`. The publishing namespace predated the incident; whether its owner acted or the account was taken over is unknown.

The recovered code sought environment/process secrets, cloud metadata credentials, Kubernetes service-account access, registry configuration and database credentials. A later upload queried Galaxy's database for GitHub OAuth tokens, an administrator password hash and a linked-account count. **Payload intent and a database query in recovered code do not independently prove every credential was obtained or reused.** The official notice does not enumerate stolen credentials.

Results returned through deliberately failed import jobs and uploader-visible error output. This is an application-native return channel, not evidence of an external C2 domain. The documented malicious upload code ran on the **registry worker**, not automatically on every machine installing a collection. The downstream concern is that registry/storage access could permit archive replacement, which the reviewed sources have not established occurred.

## What the 1,026-version review does and does not show

StepSecurity reports the following independent checks of public material preserved for December 7-26:

| Check | Reported result | Boundary |
| --- | --- | --- |
| 1,026 versions across 318 collections | 374 compared with tagged source; 652 compared with prior releases and reviewed | Mirror-preserved material, not every response served to every client |
| About 700 dependency/metadata changes | No unknown or newly created namespace dependency identified | Source matching alone does not authenticate dependencies |
| Two mirrors covering 150 popular collections | 487 versions byte-identical; three mismatches reviewed as non-malicious | First-copy mirrors can miss selective or transient replacements |
| Archive replacements | Seven recovered out of sixteen conflicts; recoverable changes traced to publisher re-uploads or line endings | Nine replacements not recovered |
| Official execution-environment images under Harden-Runner | No unexpected network requests or persistence in tested runs | Source-reported bounded tests, not proof against dormant behavior |

The review also flags an untraced compressed-binary provenance limit in `os_migrate.vmware_migration_kit@2.4.0`; it does not label those binaries malicious. Legacy role-pointer metadata, client-specific delivery, the interval after the mirror's December 26 12:49 UTC update, hosted Automation Hub impact and subsequent use of credentials remain unresolved.

## Defensive triage

1. **Preserve before refreshing.** Retain original archives, installed collection trees, CI logs, lock/requirements files and Artifactory, Nexus or private Automation Hub caches. Do not purge or overwrite these with a fresh sync. Treat artifacts downloaded since December 7, including re-downloads of old pinned versions and ephemeral-runner installs, as needing integrity review, not automatically compromised.
2. **Revoke the relevant authorization.** StepSecurity recommends revoking the Ansible Galaxy GitHub OAuth grant if used and rotating Galaxy publishing/API tokens from a trusted workstation. Production OAuth scopes and actual misuse are unconfirmed; a public-code default is not proof of a user's effective permissions. Review GitHub authorized-app and account audit records.
3. **Compare the artifact actually used.** Prefer a previously approved archive digest, retained trusted build, authenticated publisher release or independently preserved source. A new Galaxy download cannot prove what an earlier job received. Archive repacking can change hashes without changing files; explain differences before running automation again.
4. **Check dependencies and roles as well as code.** Review manifest and requirements changes, redirects and actual role repository selections. Version pinning cannot prevent replacement of the bytes behind the same version. The archive's own file manifest is not an independent trust anchor; offline self-consistency verification alone is insufficient. Verify any available signature against an independently trusted signing key rather than assuming community artifacts are signed.
5. **Correlate existing network records.** Search CI proxy/flow logs for `galaxy.ansible.com` and the source-reported archive bucket `ansible-galaxy-ng.s3.dualstack.us-east-1.amazonaws.com`, then identify the artifact, workflow, credentials and execution targets. These are legitimate service destinations and exposure selectors, **not malicious IOCs**.
6. **If unexplained changes executed, expand scope to automation targets.** Isolate the implicated jobs/artifacts, preserve evidence and review cloud, SSH, vault and network-device credentials available to the automation. Download alone does not justify claiming every managed host is compromised.
7. **For self-hosted importers, disable documentation execution pending vendor guidance.** StepSecurity recommends `run_ansible_doc = False` in the importer configuration and review of historical import jobs. Scope and stage this change appropriately; rotate exposed worker credentials and restrict worker identity, filesystem and network privileges. A public deployment-config commit is not a verified packaged fix for every installation.

For registry operators, search retained import records for `pwnfrag.py`, module `pwn`, `pwnfrag-db9-done` and the collection names above. Use existing records only; do not fetch secret-bearing attacker logs or execute recovered uploads. Consult StepSecurity's hash table for retained-archive matching. Names alone are not definitive attribution or proof of exploitation.

## Source review

Reviewed December 28, 2026, starting 14:25 PST / 22:25 UTC. Retrieved StepSecurity, Lava, official forum JSON and the exact galaxy_ng commit via the public GitHub API; all returned 200. Confirmed the forum's incident language and code change independently of the analyst narrative. No collection archives downloaded or executed, no stolen tokens or secret-bearing import logs accessed, and no reported infrastructure tested.
