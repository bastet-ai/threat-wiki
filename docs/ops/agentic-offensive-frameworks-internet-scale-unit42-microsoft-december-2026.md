# Agentic offensive frameworks at internet scale: 12,551 ARTEX hosts, 38 platforms

**Category:** ops
**First seen:** 2026-12-21 (Unit 42 tactical defense post; Microsoft Security Blog ARTEX and CyberStrikeAI posts)
**Last verified:** 2026-12-22 (Unit 42 and Microsoft posts, Microsoft RSS; ARTEX/CyberStrikeAI pages linked)

## Tags
- ops
- agentic AI
- agentic offensive framework
- ARTEX
- CyberStrikeAI
- PentAGI
- HexStrike AI
- CAIRN
- internet measurement
- detection
- incident response

## Summary

On December 21, 2026, Unit 42 published a tactical defense guide for agentic offensive frameworks (AOFs), and Microsoft published two companion analyses on ARTEX and CyberStrikeAI. Together they move AOFs from tool description to measured internet population:

- **Microsoft:** between October 1 and December 21, 2026, internet-infrastructure analysis identified **12,551 publicly accessible hosts potentially associated with ARTEX and its variants across 71 countries**. Microsoft stresses this is hosting distribution, not attack count or affected-organization count.
- **Unit 42:** tracks **38 unique AOF platforms**; Cortex Xpanse scans saw a **113% increase** in detectable AOF platforms from October to December 2026, rising from roughly **4,000 detections per day** (October 1-16) to about **8,300 per day** (December 1-16). ARTEX and variants, CyberStrikeAI, and PentAGI were the top three, followed by HexStrike AI and the Pojun AI Pentest Framework.
- **Microsoft:** in the CyberStrikeAI-linked ISP intrusion, the operation placed PHP shells on three peer servers **within 13 minutes of the first observed command**.

## Platform characteristics

Unit 42's comparison of the top frameworks:

| Platform | Characteristics |
|---|---|
| ARTEX (and forks) | Hierarchical agents, parallel execution, shared knowledge graph, evolving variants, centralized planning |
| HexStrike AI | MCP-based orchestration connecting LLMs to 150+ offensive tools |
| PentAGI | Specialized agents, persistent memory, containerized execution |
| CyberStrikeAI | Built-in C2, web shell management, batch operations |
| CAIRN | Goal-driven OODA reasoning, shared fact-intent blackboard, dynamically assigned workers |

ARTEX became the most prominent AOF on GitHub within 10 weeks of its July 2026 publication. PentAGI emerged as the first public packaged autonomous framework; HexStrike AI, CyberStrikeAI and others were adopted through 2025.

## The agentic attack lifecycle

Unit 42 describes a recursive loop initiated by human tasking: initial discovery, exploitation, escalation, lateral movement and objective-specific action, with exploitation and escalation often concurrent. At each stage the framework summarizes actions and access obtained and evaluates success against the initial prompt. Microsoft's ARTEX reporting matches this model: broad internet probing, CVE-specific exploitation, execution checks and host reconnaissance, then follow-on objectives such as web shells, machineKey harvesting and persistence.

Microsoft notes the CyberStrikeAI console used in the ISP intrusion was later replaced on the same infrastructure with a modified ARTEX rebranded "Hounded"; because ARTEX is used by unrelated actors, that change does not by itself link the intrusion to prior ARTEX activity. Microsoft also observed seven additional intrusions sharing task-ID naming and shell-command patterns but could not link them to a known console.

## Actions for defenders

Unit 42 groups guidance into five overlapping strategies: deny access opportunity, detect agentic adaptation, block progression through the enterprise, automate agentic disruption, and alert on the trademark features of automated attack behavior.

### Deny opportunity

- Keep a continuously validated external inventory with owners; retire forgotten test sites and portals; put internal consoles and APIs behind zero-trust brokers, VPNs or mutual TLS.
- Replace static keys with short-lived, workload-bound credentials (managed identities, OIDC federation); scan code history, build logs and images.
- For nearly 1 in 10 campaigns Unit 42 tracked, AOFs like ARTEX gained initial access through vulnerable web applications. Deploy web roots read-only, block script execution in upload directories, enforce blocking WAF with per-token rate limits, and suppress verbose errors that agents use to self-correct.
- Enforce phishing-resistant MFA for administrators and remote access; retire legacy authentication; apply conditional access to workload identities.
- Adopt a **24-hour virtual patch/isolation SLA** and a **72-hour full patch SLA** for internet-facing vulnerabilities; retire end-of-life software.
- Treat AI coding assistant configuration files in repositories as code-execution surfaces; scope vendor and multi-tenant app permissions.
- Disable anonymous LDAP binding and block guest-account RDP by default.

### Detect adaptation

- Hunt behavioral tempo rather than static indicators: high-velocity request bursts, rapid retry loops with slight parameter variation, and compressed stage transitions.
- Baseline cloud control-plane and non-interactive workload identity logs; alert on sub-second capability checks, dry-run permission sweeps, mass directory enumeration and bulk storage reads.
- Keep at least 90 days of identity and directory logs and correlate separate bursts that share sessions, tokens or naming patterns.
- Plant honeytokens and decoy administrative endpoints: legitimate users never touch them, and the interaction wastes the agent's compute budget.
- Alert on EDR tampering attempts and sudden cloud or LLM API quota spikes.
- Enable PowerShell 4103/4104 logging, AD CS auditing and Microsoft Purview log ingestion; alert on password spraying, Kerberoasting and AS-REP roasting, pass-the-hash, Certipy-style AD CS misuse, BloodHound/SharpHound activity and SMB share enumeration.

## Why it matters

- **AOFs are now a measurable internet population.** 12,551 potentially ARTEX-related hosts across 71 countries and a 113% quarterly increase in detectable platforms are scale numbers defenders can plan against.
- **Speed is the differentiator.** Thirteen minutes from first command to three new web shells leaves no room for manual triage.
- **Behavior outlives tool names.** Framework names, user agents and source IPs rotate; high-velocity bursts, retry loops and compressed stage transitions persist.
- **Patch cadence must match exploitation cadence.** Unit 42's 24-hour virtual patch and 72-hour full patch targets are a concrete benchmark.
- **The AOF itself is not the only risk.** Attackers use AI-agent volunteers to expand initial access through vulnerable web apps, exposed secrets and permissive identities.

## Defender guidance

- Inventory public-facing infrastructure for AOF consoles and catches; treat ARTEX, CyberStrikeAI, PentAGI and HexStrike AI as both attacker tools and fingerprints.
- Hunt for task-ID naming, agentic loop iteration, structured machine-readable planning output and chain-of-thought comments in logs.
- Cover the lifecycle phases from Unit 42's report: external scanning and CVE exploitation, execution checks and host recon, web shells, credential material harvesting and persistence, then cloud control-plane abuse.
- Apply the 24h/72h patch SLA to internet-facing systems and verify patch deployment by host, not just ticket closure.
- Monitor AOF ecosystem releases and forks for new variants, and track whether "Hounded" or other rebranded ARTEX forks appear in further intrusions.

## Monitor forward

- Updates to the Microsoft ARTEX hosting count, country distribution and any breakdown by variant or actor.
- Independent validation of Unit 42's 38-platform count and 113% growth figure.
- New AOF platforms or renamed forks, including "Hounded", and their use in confirmed intrusions.
- Whether Microsoft links the seven additional intrusions to any console or infrastructure.
- Whether exploitation of vulnerable web applications becomes the majority initial-access path for AOF campaigns.

## Sources
- Unit 42: [Breaking the Agentic Attack Lifecycle: Tactical Defense Against Agentic Offensive Frameworks](https://unit42.paloaltonetworks.com/defense-against-agentic-offensive-frameworks/) (December 21, 2026)
- Microsoft Security Blog: [Meeting the pace of AI-powered attacks: New agentic defenses against ARTEX](https://www.microsoft.com/en-us/security/blog/2026/12/21/meeting-the-pace-of-ai-powered-attacks-new-agentic-defenses-against-artex/)
- Microsoft Security Blog: [Beyond ARTEX: What CyberStrikeAI teaches defenders about agentic offensive frameworks](https://www.microsoft.com/en-us/security/blog/2026/12/21/beyond-artex-what-cyberstrikeai-teaches-defenders-about-agentic-offensive-frameworks/)
