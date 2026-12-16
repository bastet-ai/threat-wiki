# Agentic AI Attacks: Trends and Tactics

**First seen:** November 24, 2026 (Unit 42 publication)
**Type:** Analysis of agentic AI attacks in the wild
**Source:** [Unit 42, "Recent Trends and Tactics of Agentic AI Attacks"](https://unit42.paloaltonetworks.com/autonomous-ai-agent-threat-campaigns/) (Nov 24, 2026; Noa Dekel, Tom Fakterman)

## Summary

Attackers are weaponizing autonomous AI agents in real-world campaigns, creating a risk that until recently has only been theoretical. Between July and September 2026, Unit 42 identified and tracked more than 10 global campaigns in which different attackers deployed autonomous AI agents to enhance their attacks. These agentic AI attackers operated at machine speed, compressing the attack lifecycle from weeks or days into mere hours. These campaigns targeted diverse sectors, including government, logistics, hospitality, manufacturing, agriculture and education. In every observed campaign the attackers gained their initial foothold through web shells that were deployed via vulnerable web applications.

## Behavioral fingerprints

The novelty of the observed agentic campaigns was not in their techniques, but in their speed and efficiency. Following the path of least resistance with familiar open-source tools and lightweight custom scripts, the AI-driven operators matched the tradecraft of proficient human attackers while operating at machine scale, at times executing hundreds of unique commands in just minutes. However, using AI agents came at the expense of operational stealth. The agents left unmistakable behavioral fingerprints that revealed the involvement of non-human operators, including:

- Structured machine-readable output formats
- Adaptive exploit selection
- Iterative refinement
- Chain-of-thought reasoning comments that appeared in shell commands

## Defender guidance

- Hunt for structured machine-readable output formats in shell commands.
- Monitor for chain-of-thought reasoning comments in shell commands.
- Treat web shells deployed via vulnerable web applications as the initial foothold.
- Expect machine-speed execution; MTTR must improve considerably.

## Tags
- ops
- agentic AI
- AI
- web shells
- Unit 42
