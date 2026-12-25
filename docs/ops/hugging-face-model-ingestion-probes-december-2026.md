# Hugging Face model-ingestion probes

JFrog's December 23 report links two accounts and more than 40 repositories published December 20, 2026. Artifacts test model ingestion using credential-collecting pickles, SSRF, malformed SafeTensors and file swaps. [Source](#source)

## Evidence limits

Repository history alternates tensor fixtures and pickle content under the same filenames. This supports replacement experiments, not a demonstrated validation-to-loading race. JFrog suspects fal.ai was targeted but confirms no compromise; account ownership and authorization remain unresolved. [Source](#source)

## Defensive leads

JFrog identifies accounts `reyaelora7976` and `introvoyz041`, marker `probe44896`, and shared collector UUID `1d80393e-dfc8-4e64-8d81-51b5a808cc32` on `webhook[.]site`. Treat these as investigation leads, not proof of execution. [Source](#source)

Recommended controls:

- Validate and load the same locally retained, digest-verified object. Pin immutable revisions; do not re-fetch mutable filenames after approval.
- Isolate ingestion workers from production secrets and internal services. Restrict outbound destinations and cloud metadata access.
- Reject executable serialization where unnecessary; do not trust a filename extension as format validation.
- Preserve revision, object digest, validation result, load event and egress telemetry. Correlate before declaring exposure or theft.

## Review record

Reviewed December 25, 2026 from public reporting. No model files downloaded or executed; no collector, probe Space or suspected target contacted. Distinct from the [November ARTEX model campaign](jfrog-artex-hugging-face-malware-model-campaign-self-looting-agent-november-2026.md); no shared-actor claim.

## Source

[Ofri Ouzan, JFrog Security Research, December 23, 2026: Hugging Face commit-history investigation](https://research.jfrog.com/post/hf-commit-history-exposed-an-attackers-ai-infrastructure-testing-lab/).
