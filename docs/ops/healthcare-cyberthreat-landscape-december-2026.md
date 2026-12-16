# Healthcare Cyberthreat Landscape

**First seen:** December 9, 2026 (Unit 42 publication)
**Type:** Analysis of agentic AI in healthcare cyberthreats
**Source:** [Unit 42, "How Agentic AI Is Changing the Healthcare Cyberthreat Landscape"](https://unit42.paloaltonetworks.com/agentic-ai-healthcare-landscape/) (Dec 9, 2026; Kathi Whitbey)

## Summary

Unit 42 tracks how adversaries are using AI agents against healthcare organizations at scale, and how the use of AI in clinical settings is becoming a target. Cyberattacks on healthcare are intensifying. According to Health-ISAC Health Sector Heartbeat - 2026 Q3, healthcare organizations accounted for almost 10% of security incidents across critical infrastructure sectors, compared to a historical average of 7.5%. Furthermore, healthcare service providers represent high-value targets for cyberattacks because their shared vendor relationships provide adversaries with multi-organization access.

## Adversary vectors

- **Automation:** AI agents can evaluate attack surfaces, pinpoint optimal initial-access vectors (including vulnerabilities in exposed infrastructure) and generate actionable exploitation paths. In healthcare, where legacy systems, connected medical devices (IoMT), electronic health record (EHR) platforms and third-party integrations create a complex attack surface, AI agents can rapidly identify weaknesses that might otherwise take human attackers days or weeks to uncover.
- **Social Engineering at Scale:** Healthcare environments encompass diverse specialized roles to ensure patient care, enabling adversaries to deploy AI agents that generate tailored lures for specific staff positions. Agents can also be used to follow-up on responses received from targeted individuals, making larger scale campaigns more effective for the attacker with less human work.
- **Identity:** AI agents can identify valuable accounts within a network, orchestrate impersonation attempts or analyze exposed credentials. Healthcare environments rely on shared vendor relationships and multi-organization access.

## Defender guidance

- Audit AI-driven workflows and assistants in healthcare environments.
- Monitor for AI-generated lures and follow-up campaigns.
- Treat shared vendor relationships as multi-organization attack surfaces.

## Tags
- ops
- healthcare
- agentic AI
- AI
- IoMT
- EHR
- Unit 42
