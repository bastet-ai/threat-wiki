# Julia CI secrets compromise: reused sealing key exposed ecosystem credentials

**Category:** ops
**First seen:** 2026-12-16 (JuliaLang security advisory; turbopuffer notification)
**Last verified:** 2026-12-17 (this wiki; JuliaLang Discourse advisory and THN report re-read)

## What happened

The Julia programming language project disclosed a wide-scale compromise of CI secrets protected by its `cryptic` infrastructure on December 16, 2026. The disclosure followed a notification from turbopuffer, whose security team observed an IAM user from Julia's AWS account attempting to access their systems.

Julia's own investigation found that the repository contained an accidentally checked-in copy of its `cryptic` sealing key, and that the **Julia base CI sealing key compromised in May 2026 had been reused for `juliaecosystem` secrets** and leaked in the output of a SciML benchmarks repository. The team had believed the keys were separate. The project also said the activity appeared to come from an **AI-assisted malicious threat actor**.

## Stolen secrets

The advisory lists:

- **4 AWS IAM access keys**
- **2 PyPI publishing tokens** for the `enzyme-ad` and `enzyme-jax` accounts
- **1 SSH deploy key** for `SciMLBenchmarksOutput`
- **1 Cloudflare R2 access key**
- **Package server HLL hashing key**
- A Codecov upload token, plus previously revoked secrets rediscovered in scanning
- One GPG key and one Apple code signing certificate from Julia Base CI were also revoked as a precaution

The two PyPI tokens were live. Julia's logs show they were not used; the project revoked them and reported no suspicious PyPI activity. The Cloudflare R2 permissions were wider than needed and could have overwritten artifacts served by Julia package servers; Julia compared the R2 object store with the S3 upstream and found no difference, and Julia verifies downloaded artifacts by tree hash before extraction.

## Observed use

- CloudTrail shows **154-205 attempted API calls per AWS key**, mostly attempts to collect data or run inference on **AWS Bedrock**. Narrow IAM rules meant almost all calls failed outside the keys' own metadata and session tokens.
- Attackers used the `SciMLBenchmarksOutput` deploy key to create GitHub branches containing Actions scripts and attempted privilege escalation; the recorded success was exfiltration of the repository's Codecov upload token.
- One S3 key could reach raw package server storage; Julia has no evidence the logs were accessed but cannot rule it out because logging was insufficient. Those logs contain request IP addresses and 30-day statistical data.
- Another key gave access to `docs.sciml.ai`; no evidence of use, and the dev docs copy is replaced by CI.

In a December 17 clarification, Julia maintainers said the new base CI system worked as intended after the May compromise; the leak affected ecosystem package CI that had copied aspects of the old design, including long-lived secrets.

## Registry and release status

Julia found **no tampered artifacts and no malicious releases** of the Python packages the tokens could publish. The May 2026 incident halted all Julia CI services; this is the second CI secret compromise of 2026.

## Why this matters

1. **Key reuse defeats a sealed-secret design.** A sealing key reused across projects turns one old compromise into ecosystem-wide credential exposure.
2. **Long-lived publishing tokens persist after migrations.** PyPI tokens, R2 keys and deploy keys outlive CI redesigns, and scoped IAM policies limited damage but did not prevent reconnaissance and Bedrock use.
3. **AI-assisted attackers probe credentials opportunistically.** The Bedrock inference attempts and branch/Actions escalation show automated post-compromise use rather than targeted package poisoning.
4. **Logging gaps outlast revocation.** If package server logs were reachable and the project cannot prove they were not read, IP and usage metadata must be treated as potentially disclosed.

## Defender guidance

- Rotate CI secrets after any sealing-key leak, including keys not used in the current pipeline; audit for reused sealing keys across projects.
- Prefer short-lived, narrowly scoped credentials and OIDC publishing over long-lived PyPI, R2 and deploy keys.
- Review CloudTrail for Bedrock invocations and S3 reads from CI IAM users outside expected windows.
- Remove repository-embedded sealing keys from history; treat any checked-in key as compromised.
- Check package server and artifact storage audit logs where available, and verify artifact hashes before extraction.

## Monitor forward

- Whether package server logs were exfiltrated and whether any Julia ecosystem repositories or releases changed.
- Whether the attacker reuses the `enzyme-ad`/`enzyme-jax` PyPI names or other Julia-related accounts.
- Independent reporting on the identity of the AI-assisted actor.

Source: JuliaLang Discourse security advisory, https://discourse.julialang.org/t/security-advisory-no-user-action-required-wide-scale-compromise-of-ci-secrets/143871 ; The Hacker News, Dec 16, 2026, https://thehackernews.com/2026/12/hackers-breach-julia-programming.html

## Tags
- ops
- supply-chain
- CI-CD
- secrets-exfiltration
- Julia
- AWS
- PyPI
- key-reuse
