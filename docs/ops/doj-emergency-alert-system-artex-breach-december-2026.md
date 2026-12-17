# US Justice Department alert system breached with ARTEX AI attack tooling

**Category:** ops
**First seen:** 2026-12-16 (Forbes and Politico reports; Gambit Security findings)
**Last verified:** 2026-12-17 (this wiki; THN summary and linked reporting re-read)

## What happened

Attackers broke into a U.S. Justice Department system used to send emergency alerts to federal personnel, according to reporting by Forbes and Politico cited by The Hacker News. Files copied from the system's databases are believed to include employees' phone numbers and text communications.

Gambit Security research lead Eyal Sela discovered the intrusion after attackers left their own logs on a server running **ARTEX**, an offensive framework that uses multiple AI models to carry out cyberattacks. The firm declined to name the victim, but a source told Forbes the target was the department's alert system run by its Office of the Chief Information Officer, with logs indicating stolen data on federal law enforcement personnel.

Attackers copied files including from databases on **December 10, 2026**, and used AI to study the system's weaknesses and identify other possible targets, according to the report reviewed by Politico. The researchers said the data likely includes phone numbers and textual communication. The department said the incident affected a legacy system being decommissioned, took it offline, and said the matter is under investigation with no significant service disruptions.

## Why this matters

1. **ARTEX is now linked to a federal civilian intrusion.** The same agentic framework Microsoft and Unit 42 documented in IIS/ASP.NET and supply-chain attacks appears in an alleged government breach.
2. **Attacker logs are forensic gold.** Gambit found the intrusion through logs the attackers left on an ARTEX server, not through the victim's monitoring; routine logging and log review remain high-value.
3. **AI-assisted reconnaissance accelerates target discovery.** The report says attackers used AI to map weaknesses and identify follow-on targets, compressing the time from access to lateral exploration.
4. **Legacy systems being retired are still targets.** Decommissioning does not reduce exposure; the alert system held employee phone numbers and text communications.

## Defender guidance

- Inventory legacy alerting, notification and mass-messaging systems; confirm they are in scope for patching, logging and monitoring until actually retired.
- Centralize logs from internet-facing and legacy application servers; alert on unexpected access to database files and bulk file copies.
- Hunt for ARTEX and other agentic offensive framework indicators, including framework/intent markers written into commands and logs, and unusual automation patterns.
- Restrict database access and service-account privilege; segment alerting systems from general-purpose internal networks.
- Review supplier and contractor access to legacy systems; require decommission plans to include data minimization and access revocation.
- Monitor for use of leaked phone numbers and text communications in follow-on smishing or impersonation.

## Monitor forward

- Official DOJ or CISA statements confirming scope and affected data.
- Whether Gambit or other firms publish ARTEX indicators from this incident.
- Whether ARTEX is linked to other U.S. government or critical-infrastructure intrusions.

Source: The Hacker News, Dec 17, 2026, https://thehackernews.com/2026/12/hackers-breach-us-justice-department.html ; Forbes, https://www.forbes.com/sites/thomasbrewster/2026/12/16/justice-department-hit-in-massive-ai-powered-cyberattack-wave/ ; Politico, https://www.politico.com/news/2026/12/16/doj-cyberattack-legacy-system-ai-microsoft-01216051

## Tags
- ops
- ARTEX
- agentic-AI
- government
- intrusion
- AI-assisted-attacks
- legacy-systems
