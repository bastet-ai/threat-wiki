# HaloPSA authentication bypass and Halo2Shell exploitation

CISA lists `CVE-2026-160777` as exploited: an unauthenticated HaloPSA ticket-import path can perform SQL operations using the application's database identity. Halo independently reports exploitation of unpatched self-hosted instances. Patching prevents new exploitation but does not remove an administrator API application, changed password or host persistence left by an earlier intrusion.

## Catalog scope and deadline

The [complete CISA KEV catalog](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json), retrieved December 31, 2026 at the 10:25 PST review, contains **1883 entries**, version `2026.12.31`. A full CVE-keyed comparison with the previous capture finds exactly this one addition, no removals and no changes to the other 1882 records. The new catalog release timestamp is `2026-12-31T16:00:17.7836Z`; discovery in this review does not establish attack onset.

CISA describes authentication bypass in `/api/Tickets`, enabling administrator API-application creation, administrator password resets and ticket deletion. It assigns **January 3, 2027** as the remediation deadline, sets forensic triage to `Yes`, and lists ransomware use as `Unknown`. Apply the vendor's mitigations and the applicable CISA directive; the deadline is not a reason to leave an exposed instance online. The single CVE entry is not proof that every step of the broader Halo2Shell chain belongs to that vulnerability alone.

## Vendor-confirmed response

The [Halo incident timeline](https://status.haloservicesolutions.com/pages/incident/63ef45da7ee94905308a1a4a/6b318584f2a4d403d2308306) reports exploitation on some unpatched self-hosted systems on December 28. Halo says hosted instances were patched and had no evidence of compromise; that is a dated vendor assessment, not an independently verified all-clear. Its December 31 update distinguishes earlier anonymous-ticket probing from exploitation of this flaw and reports continued automated scanning. Scanning alone does not establish a successful breach or actor attribution.

Halo's [self-hosted investigation guide](https://www.usehalo.com/checking-for-a-halo2shell-exploit), dated December 28, identifies **stable `2.250.115` and beta `2.264.9`** as fixed, with earlier stable/beta releases affected. Preserve IIS logs, attachment evidence and a database backup before upgrading. Follow current vendor release instructions rather than assuming those historical minimum versions are the latest releases.

The incident notice advises taking unpatched self-hosted systems offline, maintaining disabled anonymous/unauthenticated functionality during hardening, and checking even already-patched installations for prior compromise. Remove the Halo SQL account's `sysadmin` role and disable `xp_cmdshell` as directed, with service-impact planning. Review API applications and permissions; enforce agent SSO or MFA.

## Passive investigation and containment

Use preserved telemetry rather than running the public exploit:

- Correlate suspicious ticket/API activity with unexpected administrator API applications and password changes. Individual API requests also occur in legitimate workflows.
- Hunt for unusual `/Attachments/SentItems/` web requests, executable or configuration files in attachment directories, and `Halo2Shell` user-agent strings. Tool strings and filenames can change; absence does not clear a server.
- Review IIS worker process ancestry for unexpected shells, scripts or programs, especially execution from attachment directories. Correlate host events with new outbound connections, accounts, services and scheduled tasks.
- Retain reverse-proxy source-address evidence, historical databases and older backups. Cleanup can remove application records and files while leaving request logs.

On suspected compromise, isolate the host from both internal networks and the internet, preserve evidence and contact Halo support before deleting artifacts or rebuilding. Investigate API keys, account changes and downstream access separately from applying the patch. Do not publish sensitive database rows or credentials in incident reports.

Public vendor/catalog evidence only. No exploit, distribution or payload was downloaded or executed, no customer system was probed, and no reported attacker infrastructure was contacted. Wider source coverage is recorded in the [source index](../notes/source-index.md).
