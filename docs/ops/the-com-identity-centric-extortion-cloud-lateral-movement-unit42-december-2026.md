# The Com identity-centric extortion: cloud lateral movement from stolen sessions (Unit 42)

**Category:** ops
**First seen:** 2026-12-18 (Unit 42, published 15:00 UTC)
**Last verified:** 2026-12-18 (this wiki, 536th sweep)

## What happened

Unit 42 published a December 18, 2026 report on identity-centric extortion operations across six criminal activity clusters affiliated with the online criminal ecosystem known as **The Com**:

- CL-CRI-1116 (BlackFile/Redact)
- CL-CRI-1147 (Pink)
- CL-CRI-1192 (Helix)
- CL-CRI-1182 (Falcon)
- CL-CRI-1264 (Vortex)
- CL-CRI-1274 (Cinder)

Google Threat Intelligence Group tracks some of this activity as UNC6671. The clusters target financial services, healthcare, high technology, manufacturing, and professional and legal services. Unit 42 says identity weaknesses played a role in 89% of its 2025 incident-response cases, with 65% involving identity-based initial access; 2026 data shows the trend continuing. Extortion demands have routinely reached millions, and several clusters skip ransomware entirely to avoid the detection risk of encryption.

## Case 1: Administrative roles abused for cloud-native lateral movement

Early 2026, a multinational infrastructure services organization; attributed with moderate confidence to **CL-CRI-1116 (BlackFile)**.

- **Initial access:** passkey-themed phishing and adversary-in-the-middle proxies captured OAuth tokens and hijacked sessions, letting the attackers impersonate employees without MFA prompts.
- **On-premises path:** about three weeks later they forged a Kerberos Silver Ticket using a contractor workstation's computer account key and added administrative SIDs to the PAC, impersonating an external contractor account and unlocking targeted Active Directory accounts. A week later they ran Overpass-the-Hash against a primary domain controller; two weeks after that they spearphished internally from the compromised executive's mailbox.
- **Cloud path:** from remote infrastructure (`179.43.185[.]226`, `72.128.36[.]36`) they used the contractor account's valid cloud credentials against Microsoft 365 administrative APIs through `python-requests/2.28.1`, proxying through `213.210.58[.]97` to register attacker-controlled Microsoft Authenticator devices. With administrative access they assigned Site Collection Administrator over the executive's OneDrive and SharePoint content to the contractor's synchronized identity, bypassing the executive's endpoint entirely. Unit 42 notes this did not exploit a Microsoft flaw; it was misuse of native administrative features with valid credentials.

## Case 2: Browser extension enables endpoint-to-cloud lateral movement

Mid-2026, a North American healthcare organization; attributed with high confidence to **CL-CRI-1192 (Helix)**.

- A maliciously configured RMM tool on Endpoint A staged access and sideloaded a Chromium extension that harvested enterprise credentials, browser cookies and session tokens.
- Days later, using the stolen credentials, the attackers authenticated via Kerberos to Endpoint B and established an interactive RDP session. About 11 minutes after that authentication, Edge wrote a ZIP archive containing the extension to the user's `Downloads` directory; telemetry showed Windows Explorer opening the archive and Edge loaded the extension. Edge then opened an outbound HTTPS connection to `itkeyhelp[.]com`.
- Later the same day, cloud session tokens hijacked via the extension were used to authenticate to the Microsoft 365 tenant from commercial VPN IPs in the U.S. and Canada, likely to blend with normal geography and avoid impossible-travel alerts.

## Detection: context makes the identity activity stand out

Unit 42's detection guidance compares each identity's behavior with its own history and with the rest of the tenant:

- **Anonymizer sign-ins:** enrich sign-in IPs with proxy/VPN intelligence; flag successful SSO sign-ins from anonymizing services the organization does not normally use, new countries/ASNs for a user, or automated HTTP clients where the user normally uses a browser.
- **MFA persistence:** flag new Microsoft Authenticator registrations from new countries, ASNs or user agents, any method few or no other accounts use, and accounts adding an MFA method within 30 days of an existing one. One IP registering MFA for two unrelated employees is a strong operator signal.
- **Bulk collection:** flag unusual spikes in SharePoint/OneDrive `FileAccessed` events where an account opens many files it has never touched via a scripting client.

## Why this matters

1. **One compromised identity is enough to cross into cloud.** Both intrusions used valid accounts and cloud permissions, not exploits; endpoint, M365 and SaaS telemetry must be correlated to see the movement.
2. **Extortion without ransomware avoids the noisy step.** Identity-only extortion keeps data-theft or pricing leverage while skipping deployment of encryption, so DLP and egress-level monitoring carry the load.
3. **Six tracked clusters share a playbook.** Help-desk vishing and IT impersonation, AiTM phishing and SSO/session theft, MFA tampering, cloud and SaaS discovery, cross-application access, bulk collection and extortion recur across the Com ecosystem even as infrastructure and branding change.
4. **The cloud attack is structural and repeatable.** Granting Site Collection Administrator to a synced second identity is invisible from the victim's endpoint and looks like normal admin activity unless compared to baseline and tenant-wide context.

## Defender guidance

- Treat stolen OAuth/session tokens as credential compromise: revoke sessions and refresh tokens, review OAuth grants and unexpected application registrations, and require phishing-resistant MFA.
- Restrict and monitor privileged role changes in M365 (SharePoint/OneDrive Site Collection Administrator, application impersonation) and alert on cross-user storage grants.
- Enforce browser extension allowlists, block sideloaded extensions, and detect extension installation plus new outbound connections from `msedge.exe`.
- Baseline each user and tenant: countries, ASNs, user agents, MFA methods, file-access volume. Alert on anonymizer traffic, new-country sign-ins and first-seen ASNs.
- Hunt for the case-study IPs and domain: `179.43.185[.]226`, `72.128.36[.]36`, `213.210.58[.]97`, `itkeyhelp[.]com`, and user-agent `python-requests/2.28.1` against M365 APIs.
- Run identity, cloud audit and SaaS activity together so a valid account behaving out of character is visible before bulk theft.

## Monitor forward

- Further Unit 42 reporting on the six Com clusters and any new activity clusters.
- Principal attribution overlap with GTIG's UNC6671 and the "Dialing for Data: Inside the Com's High-Profile Heists" report.
- Whether Com clusters add ransomware or new MFA-bypass techniques.
- Whether the case-study IPs or extension infrastructure recur in other incidents.

Source: Unit 42, "The Com's Identity-Centric Extortion Operations Are Using Cloud-Enabled Lateral Movement" (Dec 18, 2026), https://unit42.paloaltonetworks.com/identity-extortion-cloud-lateral-movement/

## Tags
- ops
- cybercrime
- The Com
- identity
- cloud
- Microsoft 365
- extortion
- OAuth
- browser-extension
- lateral-movement
- Unit 42
