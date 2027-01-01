# ProjectDiscovery CI credential exposure

StepSecurity warns that `projectdiscovery/nuclei-action@v3` writes job-environment secrets into logs and that unexpected probe templates reached `nuclei-templates` main and release `v10.5.6`. Its developing January 1, 2027 report does not establish whether this is an outside attack or authorized testing. Treat the exposure as actionable without inventing an actor, confirmed credential misuse or a complete organization-wide impact assessment.

## Developing report and affected boundaries

[StepSecurity's primary investigation](https://www.stepsecurity.io/blog/projectdiscovery-ci-credential-exposure-ongoing), current as of **January 1, 06:12 UTC** and retrieved during the December 31, 22:25 PST scan, reports:

- A newly created account's pull request caused CI execution with a privileged token in `projectdiscovery/nuclei-templates`.
- Automation credentials, including template-signing material, appear exposed. This is an analyst assessment, not independently verified possession or misuse of signing keys.
- Unexpected probe templates reached main and `v10.5.6`, reportedly published January 1 at 04:44 UTC. The report says the release was withdrawn while its tag persisted.
- The action's `v3` branch prints job-environment secrets. StepSecurity advises treating secrets available to jobs that ran it **since January 1, 05:25 UTC** as exposed. This is the report's response window, not a verified beginning of all activity.
- Other ProjectDiscovery repositories may be affected. The full scope, what the templates collected, downstream execution and operator identity remain unresolved. StepSecurity had not received a maintainer response at its 06:12 UTC cutoff.

The exposure paths differ: using the GitHub Action can disclose CI job secrets through logs; running the unexpected templates with Nuclei's `-code` option can expose the scanner host. Downloading a template release alone is not established host execution. A signature is not sufficient assurance when signing material may be exposed.

## Independent public metadata checks

Read-only GitHub API requests during this review returned:

| Object | Observation | Limit |
| --- | --- | --- |
| `nuclei-action` branch `v3` | HTTP 200, head `e3bdab867cae5e81b7e878331f3e618045e4bee8` | Branch resolution, not independent behavior verification |
| Report's pre-incident action commit | HTTP 200 for `b5cad2ce0285c9d0c60402ee5972e40c08b3a47c` | Existence is not a clean-code audit |
| `nuclei-templates` release `v10.5.6` | HTTP 404 | Consistent with withdrawal; does not prove prior distribution or deletion timing |
| Exact Git tag ref `v10.5.6` | HTTP 404 | Differs from the report's tag-persistence observation; no claim that the tag remains available now |
| Earlier release `v10.5.5` | HTTP 200, published December 27, 2026 at `05:33:16Z` | Report says it lacks the identified probes; not a comprehensive safety guarantee |

No workflows, templates, release archives or job logs were executed or downloaded for inspection. In particular, this review did not retrieve exposed secrets or test credentials.

## Defensive response

Recommended response, not evidence of additional observed compromise:

1. **Stop the mutable action reference and suspect template updates.** Remove `projectdiscovery/nuclei-action@v3` pending maintainer guidance. If continued use is necessary, StepSecurity identifies `b5cad2ce0285c9d0c60402ee5972e40c08b3a47c` as its last pre-incident commit; validate it independently before use. A full commit pin prevents branch movement, not hidden existing flaws.
2. **Inventory historical CI execution.** Find jobs resolving that action since January 1, 05:25 UTC. Capture workflow revision, resolved action SHA, timestamps, runner identity and secret access scope without copying secret values into tickets or shared reports. Do not assume log masking neutralized the exposure.
3. **Revoke and rotate accessible credentials through their owners.** Prioritize cloud, repository, registry, deployment and signing authority. Audit dependent automation and changes made before short-lived tokens expired. Removing the action does not revoke previously exposed material.
4. **Restrict secret-bearing logs immediately.** StepSecurity recommends deleting affected run logs. Where authorized retention is necessary, preserve only a tightly access-controlled incident copy before owner-approved removal; do not circulate or publicly mirror them. Preserve non-secret metadata for the investigation.
5. **Separate scanner-host triage.** Stop `-code` execution from `v10.5.6` and unreviewed January 1 main. Check schedules, containers, template caches and auto-update jobs. StepSecurity recommends earlier `v10.5.5` with automatic update checks disabled, but this wiki did not audit that release. Investigate hosts that already executed suspect code templates and rotate credentials those hosts could reach.
6. **Re-establish trust independently.** Review template changes, signing-key status, releases and official ProjectDiscovery guidance before resuming updates. Use minimal CI permissions and isolated, disposable scanner environments with no unrelated credentials.

Do not attribute this incident to Shai-Hulud, Mini Shai-Hulud or TeamPCP from a shared CI supply-chain technique. Authorized testing would not make publicly exposed secrets safe.

## Sources and scan limits

- [StepSecurity developing primary report](https://www.stepsecurity.io/blog/projectdiscovery-ci-credential-exposure-ongoing), retrieved HTTP 200 directly; the web-extraction route failed. Findings remain source-attributed.
- Public GitHub API: [action branch](https://api.github.com/repos/projectdiscovery/nuclei-action/git/ref/heads/v3), [pre-incident commit](https://api.github.com/repos/projectdiscovery/nuclei-action/commits/b5cad2ce0285c9d0c60402ee5972e40c08b3a47c), [withdrawn release lookup](https://api.github.com/repos/projectdiscovery/nuclei-templates/releases/tags/v10.5.6), [exact tag lookup](https://api.github.com/repos/projectdiscovery/nuclei-templates/git/ref/tags/v10.5.6), and [earlier release](https://api.github.com/repos/projectdiscovery/nuclei-templates/releases/tags/v10.5.5).

This scan also verified 173 prior successful OSV controls unchanged excluding `modified`, 81 forward advisory lookups returning 404, and an unchanged full CISA KEV catalog. Wiz, Snyk, Unit 42 and Microsoft first-eight feed items were unchanged; Socket and Akamai remained inaccessible, and GitHub advisory Atom returned 406. StepSecurity's new listing and related-post cards led to this report; previous Open Mercato and 0chain body changes were related cards only. Independent priority-family web search was not refreshed in this run; direct primary-source checks did not establish a newly verified family incident. Bounded sources cannot establish absence of activity. No reported infrastructure, protected data or credential tests were accessed.
