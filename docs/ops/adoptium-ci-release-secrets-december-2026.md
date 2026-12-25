# Adoptium CI release-secret exposure

StepSecurity's December 24 investigation documents `eclipse-temurin-bot` and
`adoptium-bot` exposing CI secrets and obtaining Azure Contributor access.

## Evidence and limits

- 61 commits reached 11 repositories between 12:49 and 16:03 UTC.
- A Temurin 17.0.21.1+2 Linux x64 marketplace download URL was changed and
  validly re-signed, then reverted at 15:31 UTC. The marketplace key is
  separate from the release GPG key.
- Checked release assets were unchanged at the researchers' cutoff. Release-key
  compromise and authorized-pentest claims were not confirmed. These are
  findings at their December 24 evidence cutoff, not a current all-clear.

## Defensive response

Pause Adoptium apt installs pending publisher clearance; preserve downloaded
artifacts and verify signatures. Require `verify-signature: true` with
`actions/setup-java@v6`. Review bot write privileges and release environments.

## Source

[StepSecurity investigation](https://www.stepsecurity.io/blog/adoptium-ci-compromise-bot-accounts-release-secrets-azure-temurin).

## Review note

Added December 25 UTC (December 24 PST). No actor attribution established.
