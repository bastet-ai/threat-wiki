# Neural Override

**First seen:** December 2, 2026 (Unit 42 publication)
**Type:** Python-based Windows RAT controlled through Telegram, with an AI-powered autopilot that executes attacks without attacker input
**Source:** [Unit 42, "Neural Override: The Evolution of a Python RAT That Uses AI to Plan Its Own Attacks and Target SCADA Systems"](https://unit42.paloaltonetworks.com/neural-override-ai-telegram-rat/) (Dec 2, 2026; Asher Davila, Chris Navarrete, Doel Santos)

## Summary

**Neural Override** is a Python-based remote access Trojan for Windows controlled through Telegram. The Trojan's code reveals an AI-powered autopilot that can execute attacks without attacker input. The malware uses the OpenRouter API to access large language models (LLMs) to analyze compromised systems, then autonomously runs ransomware, distributed denial-of-service (DDoS) attacks, credential theft, persistence routines and SCADA commands based on the AI's recommendations. Unit 42 tracked five successive builds of Neural Override over one month. During this time, the malware evolved from a basic eight-command Telegram bot to a 61-capability framework. The fastest jump, from 19 to 61 capabilities in under 24 hours, shows possible signs of AI-assisted code generation. The SCADA component calls an external Python module named `scada_commander.py` that has not yet been discovered in the wild.

## Capabilities

- Ransomware: encrypts files
- Persistence: sticks across reboots
- Credential theft: hits the right database
- DDoS: floods traffic
- SCADA commands: via the unfound `scada_commander.py` module
- Telegram bot control: eight-command baseline, expanded to 61 capabilities

## Evolution

Five successive builds tracked over one month. The fastest jump, 19 to 61 capabilities in under 24 hours, shows possible signs of AI-assisted code generation. Around two-thirds of the codebase consists of functions that either do nothing beyond sending a status message or hand everything off to the LLM at runtime.

## Defender guidance

- Monitor outbound HTTPS to `api.openrouter.ai` (or the OpenRouter API) from Windows hosts running Python.
- Hunt for `scada_commander.py` imports in Python processes.
- Watch for Telegram bot API traffic from Windows hosts.
- The AI-assisted code generation pattern means the malware may re-generate itself; static signatures will age quickly.

## Tags
- tools
- malware
- RAT
- Python
- Telegram
- AI
- SCADA
- Windows
- OpenRouter
- Unit 42
