# Blockchain C2 hunting across four campaigns

Public blockchain gateways can carry malware configuration reads alongside legitimate Web3 traffic. Unit 42's December 31 report compares Aeternum, Smargaft, ClearFake and ErrTraffic, showing why a familiar RPC hostname is not enough to clear a host and why ledger history cannot enumerate infected readers.

## Four different uses of on-chain configuration

The [Unit 42 primary investigation](https://unit42.paloaltonetworks.com/etherhiding-blockchain-c2-threat-hunting/), by Sai Sathvik Ruppa and Chris Navarrete, was published December 31, 2026 and retrieved at the 08:25 PST / 16:25 UTC review. These are source-reported observations, not locally reproduced malware executions or four newly timed intrusions.

| Campaign | Reported blockchain behavior | Distinct exposure or execution context |
| --- | --- | --- |
| Aeternum | Polygon configuration reads; the report describes 22 contract addresses. | C++ botnet loader with a separate downloaded DLL and Telegram metadata theft. See the existing [Aeternum profile](../tools/aeternum.md). |
| Smargaft | BNB Smart Chain reads with rotation through 14 public RPC endpoints. | Worm-like propagation against router/DVR vulnerabilities, process-visibility interference and shell-script persistence. |
| ClearFake | BNB Smart Chain testnet configuration reads from compromised-site JavaScript. | Fake verification prompts induce user execution; the report names SectopRAT and ACRStealer payloads. A page visit and execution of a copied command are different exposure stages. |
| ErrTraffic V3 | Polygon-hosted configuration for a traffic-distribution framework. | WordPress must-use-plugin backdoors and multilingual ClickFix overlays, not evidence that every visitor executes a payload. |

Unit 42 attributes ErrTraffic and Aeternum to an operator it calls **LenAI**, citing shared contract bytecode and an operator-owned contract. Preserve that as the researchers' attribution, not independent identity verification. The name is not the similarly named generative-AI service. This comparison does not establish a connection to TeamPCP, Shai-Hulud or Mini Shai-Hulud.

## Separate endpoint reads from public write history

The report distinguishes read-only `eth_call` requests from state-changing transactions. Reads do not produce a mined transaction identifying each querying endpoint. Operator updates can leave public, timestamped records of configuration changes. Consequently:

- **A contract history is not a victim list.** Retain endpoint, proxy and DNS evidence to establish which local systems made requests and what happened afterward.
- **A gateway hostname is not an attacker identity.** Public RPC infrastructure serves legitimate applications; a gateway match alone is not grounds for calling every client compromised or blocking a provider globally.
- **An immutable deployment does not mean a fixed configuration.** Preserve observation times and the returned configuration captured in existing telemetry. A later value need not match what a host previously received.
- **The downstream stage still matters.** On-chain resolution does not make off-chain payload hosting, execution and outbound theft disappear. Correlate the full timeline rather than treating one domain block as recovery.

## Passive defensive review

These are defensive recommendations derived from the reported behavior, not additional tested detections:

1. Inventory systems expected to use Web3 RPC. Investigate unexpected scripting engines, browsers, utilities or edge devices using those gateways, correlated with downloads, unusual child processes and persistence changes.
2. Where already lawfully captured, preserve RPC method, destination contract, chain context, response and timestamp. TLS visibility and collection scope determine what is actually available. Do not assume DNS logs contain request bodies.
3. For suspected ClickFix exposure, distinguish a displayed lure, a copied command and actual execution. Preserve browser and endpoint timelines; investigate credentials and sessions according to observed execution and access.
4. For edge-device cases, retain configuration, firmware and network evidence before coordinated containment. A generic RPC connection is insufficient to identify Smargaft.
5. Compare source-published indicators against existing telemetry without contacting reported infrastructure. Validate matches with host behavior and treat shared services as context, not blanket malicious indicators.

## Review scope

The primary article and its feed publication were retrieved directly; the web retrieval backend could not open the article. No blockchain nodes, explorers, contracts, malware samples or reported payload hosts were contacted. This note covers campaign characteristics and defensive evidence boundaries only, not the article's payload-recovery walkthrough. No infection count, live configuration, independently verified operator identity or new priority-family incident is claimed. Broader scan coverage appears in the [source index](../notes/source-index.md).
