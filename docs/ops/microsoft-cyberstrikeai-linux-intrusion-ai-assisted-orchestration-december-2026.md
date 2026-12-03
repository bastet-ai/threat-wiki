# Microsoft: CyberStrikeAI-linked Linux intrusion, AI-assisted orchestration

## Tags
- ops
- operations
- CyberStrikeAI
- AI-assisted orchestration
- Linux
- ISP intrusion
- lateral movement
- PHP shells
- relay
- Microsoft Security Research

## Summary

On **2026-12-01** Microsoft Security Research (Sumith Maniath, Jeremiah Jasmin) published **"Threat actors use AI-assisted framework to target Linux systems"** - an investigation of an intrusion at an internet service provider where rapid, adaptive activity across Linux systems was consistent with AI-assisted orchestration. Microsoft also linked infrastructure used in the operation to an instance of CyberStrikeAI. About seven minutes after the first recovered command, the operation queried subscriber records; within 13 minutes, it uploaded PHP shells to three peer servers, and it later configured an internal relay after direct outbound connections failed. Endpoint telemetry confirms commands, processes, file operations, database queries, and specific transport events, and while Microsoft assesses that AI capabilities assisted portions of the operation, the evidence does not establish complete autonomy or a continuous end-to-end command-and-control session.

Beyond the ISP intrusion, Microsoft has observed seven additional intrusions that share a common task-ID naming and shell command patterns along with high-tempo, iterative tradecraft. Microsoft assesses that these intrusions were driven by AI-enabled offensive tooling; however, Microsoft could not link them to a known AI console, and no shared infrastructure has been identified.

## The CyberStrikeAI-linked ISP intrusion

CyberStrikeAI is an AI-native platform built for authorized penetration testing. It can be self-hosted, and an operator interacts with it through a web console. Its public documentation describes agent planning and tool execution, multi-agent workflows, web-shell management, and command-and-control functions. Together, these capabilities can connect application access, command execution, and follow-on tasks in one workflow, rather than only generating scripts for a person to run.

In the ISP intrusion, compromised hosts communicated with `2[.]26[.]80[.]51`. When Microsoft analyzed the incident, the web interface at this address and its associated domain, `internet-money[.]xyz`, was a CyberStrikeAI console. This links the operation to a threat actor-controlled CyberStrikeAI instance, though it doesn't show how each action was performed or how work was divided between the operator and AI capabilities. Within the past month, the operator replaced the CyberStrikeAI console on the same infrastructure with a modified version of ARTEX, rebranded as "Hounded." Because ARTEX has been used by multiple unrelated actors, this change does not by itself link the operation to previously reported ARTEX activity.

## How the operation unfolded

Microsoft's analysis shows a repeated sequence in which the operation changed an account, service name, parser, packet setting, port, upload target, or route after receiving a result. Microsoft assesses that AI-assisted orchestration could have reduced the time required to perform this iteration.

### The agentic loop: persistent objectives, changing methods
The operation rarely treated a failed step as the end of a task. Table 1 organizes the evidence by objective rather than by server, preserving the behavioral pattern:

- **Database access**: repeated changes to accounts, service names, and routing configuration after failed logins, along with connection tracing and comparison of directory diagnostics.
- **Data collection**: progression from configuration and schema reads to record counts and samples, then joined subscriber details across service records and resolved address references into readable locations.
- **Internal discovery**: replaced a parser to handle case, spacing, and multiple addresses, probed the resulting host list, reused results from another foothold, and queried database roles, privileges, and runtime capabilities.
- **Tool development**: checked runtime restrictions and available libraries, revised a database probe's packet handling, timeout, and output limits, and tested a custom network-management client against a simulated local reply. Also created helpers to shorten diagnostics, format query results, and change remote-command request encoding.
- **Lateral expansion**: by reading the initial server's application configurations and sending test requests to connected web endpoints, an upload handler was identified and then used to upload PHP shells to peer systems. The operation reused this discovered path on multiple servers while data collection activity was ongoing.
- **Communications routing**: after direct connections failed, the operation identified a peer with different reachability, configured and tested relays, and pointed native payloads at local listeners that could carry traffic onward.

### Enterprise-data access within minutes
The first commands on the initial server established the host context, account, kernel, PHP restrictions, and relevant application files. The activity then focused on application components that handled database access rather than broad host discovery. The operation read security configuration, routines used to decode stored credentials, and database connection settings. Shortly afterward, it called the application's own database helper with recovered credentials and a service identifier and ran SQL. The credentials came from application configuration, and the application's own code path was used to reach a database on another host. Within minutes of the first recovered command, the operation queried subscriber records containing telephone numbers, account identifiers, names, addresses, connection locations, and network identifiers associated with subscriber equipment. It then checked populated fields and joined subscriber, service, and device records into compact output.

### Rapid collection, peer expansion, and adaptive communications
After gaining command execution through the custom PHP application, the operation rapidly shifted to application-focused discovery, recovered database access material, and queried subscriber records within about seven minutes of the first recovered command. In parallel, it inspected a peer application's upload handler and reused the discovered path to place PHP shells on three peer servers within 13 minutes. Activity across the initial and peer servers then covered database access, login testing, internal discovery, and tooling, showing that collection and lateral expansion overlapped rather than proceeding as separate stages. The operation also built and modified tooling around the environment.

## Seven additional intrusions

Microsoft has observed seven additional intrusions that share a common task-ID naming and shell command patterns along with high-tempo, iterative tradecraft. Microsoft assesses that these intrusions were driven by AI-enabled offensive tooling; however, Microsoft could not link them to a known AI console, and no shared infrastructure has been identified.

## Why it matters (durable reads)

- **AI-assisted orchestration is a behavior, not a tool.** The durable signal is the agentic loop: persistent objectives, changing methods, rapid iteration. Microsoft assesses AI assistance but does not claim the LLM made the decisions.
- **CyberStrikeAI is a named, self-hosted console.** The ISP intrusion's infrastructure (`2[.]26[.]80[.]51`, `internet-money[.]xyz`) was a CyberStrikeAI console, linking the operation to a threat actor-controlled instance. The operator later replaced it with a modified ARTEX rebranded as "Hounded" - a change that does not by itself link the operation to previously reported ARTEX activity.
- **The agentic loop is the hunt string.** Repeated changes to accounts, service names, parsers, packet settings, ports, upload targets, or routes after receiving a result - the same grammar as this wiki's other agentic-framework specimens.
- **Seven additional intrusions share the pattern.** Microsoft could not link them to a known AI console, and no shared infrastructure has been identified - the pattern is broader than one console.

## Hunt guidance

- Grep for task-ID naming and shell command patterns shared across the seven additional intrusions.
- Alert on rapid, iterative changes to accounts, service names, parsers, packet settings, ports, upload targets, or routes after receiving a result.
- Monitor for PHP shell uploads to peer servers and internal relay configuration after direct outbound connections fail.
- Include CyberStrikeAI console infrastructure (`2[.]26[.]80[.]51`, `internet-money[.]xyz`) in the hunt list.

## Sources

- Microsoft Security Blog, "Threat actors use AI-assisted framework to target Linux systems," 2026-12-01 - <https://www.microsoft.com/en-us/security/blog/2026/12/01/threat-actors-use-ai-assisted-framework-to-target-linux-systems-cyberstrike/> (full page fetched 200 by this wiki Dec 3; body quoted, IOCs not reproduced beyond naming)
