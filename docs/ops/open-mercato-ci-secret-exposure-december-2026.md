# Open Mercato CI secret exposure

StepSecurity's December 28, 00:20 UTC update expands the incident to seven repositories: a GitHub App ran secret-printing workflows in a contributor's repository after the first day's maintainer-account attacks. The original 32 non-empty stored-secret entries are not a total for the expanded incident.

## GitHub App activity and publisher response

The `open-mercato-builder-stage` App requested 114 secret names, then eight overlapping names. Requested names are not confirmed credentials or an additive exposure count. Jobs entered unprotected `integration` and `production` environments. StepSecurity has not established that this is the release App whose key leaked on day one, or proved a shared actor.

Open Mercato merged trusted-publishing and environment-scoping workflow changes. Secret migration, old-copy deletion, npm setup and credential rotation remain unconfirmed. Suspend affected App installations pending revocation confirmation; a new key alone does not invalidate a stolen one. Review App-authorized workflows, not just maintainer sessions.

## Evidence and limits

- Changed workflows ran from same-repository branches before review, encoding secrets into job logs. Branch deletion did not remove logs.
- Seventeen AWS OIDC login attempts were denied; deployment-server SSH failed.
- Avoid pending review: `cezar-cli`, `cezar-run`, `@open-mercato/cezar` version `0.22.0-pr3162.8764`. Provenance is not review approval or proof of malicious contents.
- Initial compromise method, credential rotation and links to Adoptium remain unconfirmed. Do not attribute this incident to TeamPCP or Shai-Hulud from technique overlap alone.

## Defensive response

Recommended triage, not evidence of additional observed compromise:

1. Temporarily freeze automatic updates for affected publisher packages and desktop distribution channels; inventory exact versions and retain trusted previously reviewed pins.
2. Preserve audit events and relevant workflow metadata in restricted incident storage. Do not copy exposed values into tickets, this wiki or public scanners. Disable suspect workflows and restrict leaked logs after evidence preservation.
3. Rotate reachable registry, release-app, deployment and signing credentials through their owners. Check downstream authorization and release history, rather than treating removal of a branch as containment.
4. Require independent approval for changed workflows and restrict secret-bearing environments by branch and reviewer. Review direct pushes as well as pull requests; same-repository branches are not inherently trusted.
5. Limit job identity permissions and cloud trust conditions. An outbound network allowlist does not prevent secrets from being printed into the platform's own logs.

## Source and review

Primary report: [StepSecurity investigation](https://www.stepsecurity.io/blog/open-mercato-ci-incident-maintainer-account-ci-secrets-npm), published December 27 UTC. Retrieved December 26 PST; initial urllib request returned 403, then curl retrieved the full article with HTTP 200. Updated report retrieved again December 27, 2026, during the 18:25 PST scan using curl, HTTP 200. The report is source-attributed, not an independent audit of logs, App settings, remediation pull requests or packages. No secret-bearing logs accessed, package distributions downloaded, credentials tested or attacker infrastructure contacted.
