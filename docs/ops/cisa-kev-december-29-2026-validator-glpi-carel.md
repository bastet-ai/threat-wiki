# Exploited Nu.Validator, GLPI and CAREL flaws

CISA's December 29, 2026 catalog adds four exploited vulnerabilities affecting a public document-checking service, GLPI and its GenericObject plugin, and refrigeration/HVAC supervisors. Prioritize exposed instances and investigate earlier access, rather than treating a successful upgrade as evidence of recovery.

## Four additions, not four new disclosures

The [full CISA KEV feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json), fetched December 29 starting 10:25 PST / 18:25 UTC, advances to `2026.12.29` with 1874 entries. Comparison against the preceding complete capture finds exactly four additions and no changes to previously captured rows. All four additions carry **January 1, 2027** due dates, `forensicTriage: Yes` and ransomware-use status `Unknown`. These catalog dates do not establish when exploitation began or connect the products to one actor.

| CVE | Exposure and impact | Verified vendor remediation |
| --- | --- | --- |
| `CVE-2026-161211` | Nu.Validator web-service requests can supply schemas leading to server-user command execution or local-file reads. | Upgrade to `26.12.22`. |
| `CVE-2026-52728` | GenericObject object-type update permission enables code injection; CISA reports observed chaining with a separate authorization weakness. | GenericObject `2.14.15`; vendor advisory concerns GLPI 10-compatible versions and lists `2.14.14`. |
| `CVE-2020-15175` | GLPI's plugin-image endpoint can remove protection from its files directory, exposing sessions and logs. | Advisory's structured patched-version field names GLPI `9.5.2`; do not adopt this old release as a current deployment target. |
| `CVE-2026-149358` | CAREL boss-family management access with predictable privileged credentials can expose data and change supervision configuration. | Model-specific service pack and hotfix below. |

## Nu.Validator needs service-specific triage

The [maintainer advisory](https://github.com/validator/validator/security/advisories/GHSA-h42g-x9f9-rgvr) distinguishes web services from ordinary trusted-input CLI use. Bundled Saxon permits command execution through attacker-supplied schemas; Maven's declared Saxon-HE blocks those Java calls but still permits local-file reads. A wrapper passing untrusted schemas to the CLI remains exposed.

Version `26.12.22` limits the service to preloaded schemas and removes the problematic bundled components. Until upgraded, restrict untrusted access or enforce an exact allowed-preset policy on both query strings and POST fields. Preserve logs and investigate unexpected `schema`/`preset` values, while recognizing that ordinary access logs may omit request bodies. Review credentials readable by the service user and restrict its internal-network reachability. A missing suspicious URL in access logs is not an all-clear.

## GLPI scope and chain limits

The [GenericObject maintainer advisory](https://github.com/pluginsGLPI/genericobject/security/advisories/GHSA-6r3j-74pf-v7q5) requires authenticated object-type update permission for its standalone issue. Preserve that prerequisite: CISA's unauthenticated-chain observation does not make the plugin flaw independently unauthenticated, nor identify the other weakness as this page's older GLPI CVE.

The [2020 GLPI advisory](https://github.com/glpi-project/glpi/security/advisories/GHSA-rm52-jx9h-rwcp) describes exposure of administrator sessions after directory protection is removed. Its prose patch section remains `TODO`, while its structured field identifies `9.5.2`. Inventory core and plugin separately, move to supported vendor-fixed versions, and review directory protection, file-access logs, privileged sessions and object-type changes. Invalidate exposed sessions and investigate unexpected generated PHP files. Restoring access controls alone does not invalidate already stolen session material.

## CAREL remediation must match the model

[CAREL notice 26073](https://cmslr.carel.com/documents/d/global/202673_security_advisory), updated December 22, reports exploitation in November 2026. It identifies:

- **boss, boss one, boss micro:** versions before Service Pack `1.15.0` are affected.
- **boss mini:** versions before Service Pack `1.15.0 hotfix 20260501` are affected. Confirm the hotfix, not just the service-pack label.
- **boss software 2.x:** not affected by this issue.

The advisory directs log preservation and privileged-login review before and after upgrading; clean logs cannot exclude compromise. Remove direct internet exposure and restrict remote administration through a VPN with administrator-only access. Coordinate containment with plant operations. If compromise is suspected, preserve configuration, diagnostics and a full backup, then follow vendor-assisted recovery, including reset, user/password reconfiguration and the model-specific update. Do not reset a live plant supervisor without operational coordination.

## Review limits

All findings are public-source reports, not reproduction or victim telemetry. Three maintainer advisory APIs and the CAREL PDF returned 200; affected-version and remediation details were checked directly, including the PDF's model-specific hotfix. No exploit requests, credential tests, private logs or reported attacker infrastructure were accessed. The wider source review and package-advisory changes are recorded in the [source index](../notes/source-index.md) and [package follow-up](package-relays-beacons-channel-follows-december-28-2026.md#december-29-fork-warnings-and-registry-removals).
