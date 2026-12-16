# PPLhost

**First seen:** December 1, 2026 (Unit 42 publication)
**Type:** EDR tampering technique bypassing Protected Process Light (PPL)
**Source:** [Unit 42, "Pushing the Boundaries of PPL: EDR Tampering via PPLhost"](https://unit42.paloaltonetworks.com/bypassing-windows-ppl-pplhost/) (Dec 1, 2026; Eli Birkan)

## Summary

**PPLhost** is a fully functional proof of concept developed by Unit 42 that bypasses Protected Process Light (PPL) protections in the event of a compromised administrative account. PPL is designed to prevent unauthorized processes from altering or accessing the memory of critical system and security services, including LSASS and endpoint detection and response (EDR), even if an attacker compromises an administrative account. Unit 42 discovered techniques that can bypass these protections.

## Techniques

PPLhost implements two novel techniques:

1. **Bring Your Own Vulnerable Service DLL (BYOVSDLL)** - downgrading a service to a vulnerable version. This effectively provides the ability to tamper with EDR agents and execute code as PPL.
2. **Custom Service Routine** - utilizes a customized service entry point to enable LSASS memory dumping. This technique enables credential theft.

## Disclosure

Palo Alto Networks shared findings with Microsoft, who noted that because the techniques require admin rights, they do not cross a security servicing boundary.

## Defender guidance

- Threat hunters and detection engineers should identify subtle service tampering and strengthen endpoint telemetry against advanced post-exploitation techniques.
- Monitor service version downgrades and service entry-point changes.
- LSASS memory dumping is the credential-theft primitive; monitor for unexpected LSASS access.

## Tags
- tools
- EDR
- PPL
- LSASS
- Mimikatz
- Windows
- Unit 42
- post-exploitation
