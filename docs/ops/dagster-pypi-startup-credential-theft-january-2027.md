# Dagster PyPI startup credential theft

Sixteen Dagster package releases carry an interpreter-startup credential stealer, according to StepSecurity and Amazon Inspector advisories. The exposure does not require importing Dagster: an installed `.pth` file activates the helper when Python processes the environment's site-packages. Fresh registry checks find no links to the affected distributions, but removal does not recover credentials from earlier execution.

## Scope and trigger

[StepSecurity's January 2 investigation](https://www.stepsecurity.io/blog/dagster-supply-chain-attack) reports wheel uploads between 14:11:18 and 14:12:48 UTC. Its static comparison found an added `_dagster_runtime.pth` and `_dagster_runtime.py`, with ordinary package code otherwise largely unchanged. This wiki did not download or execute the wheels.

The sixteen independently retrieved [OpenSSF advisories](https://github.com/ossf/malicious-packages/tree/main/osv/malicious/pypi), mirrored by OSV, identify these exact releases:

| Package | Warned version | OSV advisory |
| --- | --- | --- |
| dagster | 1.13.36 | [MAL-2027-19](https://osv.dev/vulnerability/MAL-2027-19) |
| dagster-airlift | 0.29.36 | [MAL-2027-20](https://osv.dev/vulnerability/MAL-2027-20) |
| dagster-aws | 0.29.36 | [MAL-2027-21](https://osv.dev/vulnerability/MAL-2027-21) |
| dagster-cloud | 1.13.36 | [MAL-2027-22](https://osv.dev/vulnerability/MAL-2027-22) |
| dagster-cloud-cli | 1.13.36 | [MAL-2027-23](https://osv.dev/vulnerability/MAL-2027-23) |
| dagster-databricks | 0.29.36 | [MAL-2027-24](https://osv.dev/vulnerability/MAL-2027-24) |
| dagster-dbt | 0.29.36 | [MAL-2027-25](https://osv.dev/vulnerability/MAL-2027-25) |
| dagster-dg-cli | 1.13.36 | [MAL-2027-26](https://osv.dev/vulnerability/MAL-2027-26) |
| dagster-dlt | 0.29.36 | [MAL-2027-27](https://osv.dev/vulnerability/MAL-2027-27) |
| dagster-duckdb | 0.29.36 | [MAL-2027-28](https://osv.dev/vulnerability/MAL-2027-28) |
| dagster-graphql | 1.13.36 | [MAL-2027-29](https://osv.dev/vulnerability/MAL-2027-29) |
| dagster-k8s | 0.29.36 | [MAL-2027-30](https://osv.dev/vulnerability/MAL-2027-30) |
| dagster-pipes | 1.13.36 | [MAL-2027-31](https://osv.dev/vulnerability/MAL-2027-31) |
| dagster-shared | 1.13.36 | [MAL-2027-32](https://osv.dev/vulnerability/MAL-2027-32) |
| dagster-snowflake | 0.29.36 | [MAL-2027-33](https://osv.dev/vulnerability/MAL-2027-33) |
| dagster-webserver | 1.13.36 | [MAL-2027-34](https://osv.dev/vulnerability/MAL-2027-34) |

All sixteen raw OpenSSF descriptions and version lists match their OSV counterparts. The advisories describe detached background collection of environment variables and credential files, cloud metadata credentials and GitHub Actions OIDC tokens, followed by upload to a public notification topic. Actual access depends on process permissions, available metadata services and job permissions; an OIDC token is useful only where audience and trust conditions accept it. Do not infer successful cloud access from capability alone.

## Passive detection and response

Recommended defensive actions, not additional observed victims:

1. Preserve lockfiles, image manifests, package-cache metadata and network evidence. Inspect affected disks or image layers offline. Do not launch Python or pip inside a suspect environment merely to inventory packages: startup itself is the reported trigger.
2. Search site-packages for `_dagster_runtime.pth` and `_dagster_runtime.py`; correlate with exact versions and file hashes. An absent marker is not an all-clear.
3. Isolate affected workloads and suspend secret-bearing CI jobs. Rotate reachable cloud, registry, SSH, Kubernetes, GitHub and Dagster credentials from clean systems; review sessions, issued tokens and cloud audit history.
4. Rebuild environments and images from trusted inputs after preservation. StepSecurity recommends core 1.13.35 and integration 0.29.35 as prior clean releases; that assessment was not independently audited here. Remove affected cache entries only after preserving required evidence.
5. Hunt for Python-originated metadata requests followed by unexpected ntfy traffic. The shared service is not itself proof of compromise; correlate the exact topic, host and timeline. Do not retrieve its contents, which may expose stolen data.

Source-reported passive indicators, corroborated where present in OpenSSF:

- Destination, defanged: `ntfy[.]sh/i709977-dg-rt-7f3a2c9e`.
- `_dagster_runtime.py` SHA-256: `8ba07a1bfe12c9e47cba6381a6379e8d000cd688ac2c6fb23b0ce6b5831ab9a5`.
- `_dagster_runtime.pth` SHA-256: `4968c488df59a7bf443eea88b76201d7a28a5209b7db439643ea914aac6ac1f1`.

## Registry observation and review limits

January 2, 08:25 PST run: all sixteen PyPI simple indexes return HTTP 200 without quarantine notices and without affected-version distribution links. Exact release JSON returns 200 with `yanked: true` and an empty `urls` array for dagster, dagster-shared, dagster-pipes, dagster-cloud and dagster-cloud-cli; the other eleven exact releases return 404. These are release-level observations, not whole-project quarantine. Exact upstream tag and release APIs for 1.13.36 both return 404.

No maintainer root-cause statement, credential-rotation completion, victim count or Shai-Hulud/Mini Shai-Hulud/TeamPCP attribution was independently established. Registry withdrawal and a missing Git tag do not prove how publishing access was obtained. This review accessed public metadata and analyst reports only, not packages, secret-bearing logs or the reported collector. Evidence: `threat_jan02_0825_metadata.json`, `threat_jan02_0825_extra.json`, `threat_jan02_0825_scope_verified.json` in local scratch storage.
