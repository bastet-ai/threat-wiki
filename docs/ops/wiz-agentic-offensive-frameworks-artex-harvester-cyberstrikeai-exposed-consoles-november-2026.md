# Wiz: agentic offensive frameworks in the wild, ARTEX-Harvester and leaked operator consoles

## Tags
- ops
- operations
- Wiz
- agentic AI
- ARTEX
- CyberStrikeAI
- Cairn
- HexStrike
- offensive AI frameworks
- cloud intrusion
- CI/CD compromise
- Kubernetes
- kubelet PKI
- ld.so.preload rootkit
- residential proxy pools
- exposed consoles
- open directories
- Black October
- AI developer platforms
- credential theft
- Anthropic API keys
- machine-speed attack

## Summary

On **2026-11-23T14:46:19Z** Wiz Research (Rami McCarthy, Hila Ramati) published **"Agentic Attacks: In The Wild"** - the field-report follow-up to the ledger's carried coverage (Storm-0940/ARTEX supply-chain attempts, the recurring-fingerprints post, JFrog's Black October remediation-gap measurement, Unit 42's machine-speed intrusion and the CL-STA-1238 Cairn campaign). Its durable value is three measurements and one specimen class the previous posts did not carry:

1. **The curve is still steepening.** Since the Black October post, **twenty additional related incidents** have been publicly disclosed in roughly three weeks, and Wiz's CIRT reports a **3x increase in IR engagement requests** matching industry-wide IR saturation. Wiz customers are pointed at the Threat Center Advisory "AI Agent Frameworks Driving Cloud Intrusions: ARTEX and Related Tooling Indicators" and Wiz Defend detections.
2. **The population of tools is not one tool.** Activity since late September 2026 uses ARTEX **plus its public forks and rebrands** (ARTEX is open source with hundreds of forks), and siblings seen in the wild: **Cairn, CyberStrikeAI, HexStrike**, generic harnesses used off-label, and custom offensive harnesses. Wiz states explicitly that activity attributed to "ARTEX" comes from **multiple unrelated operators** and is not one campaign. Attribution-by-tool-name is therefore a category error; hunt behavior and self-labeling artifacts instead.
3. **OPSEC failure is the new sensor feed.** ARTEX shipped with its web console **internet-exposed by default, often on default credentials**; **Censys counted more than 1,400 exposed ARTEX consoles in early November**. Because these frameworks log the attack as a narrative (operator prompts, planner intents, agent transcripts, model reasoning), an exposed console leaks not just what the attacker did here, but what they did everywhere else, and what they planned next.

## The ARTEX-Harvester cluster

Wiz clusters one tracked campaign (one of about a dozen being tracked) as **"ARTEX-Harvester"** on three correlation signals: a distinctive **boto3 build**, an **incrementing Intent ID counter that correlates cross-victim**, and **residential proxy-pool overlap**. Between late October and mid-November it tied, at varying confidence, to activity at **more than a dozen organizations**. The shape:

- **Proxy-spray initial access:** almost every request used a different residential/ISP proxy exit - **more than 220 distinct IPs against a single target**. IP-based blocking and IOC sharing "do very little" against this.
- **Vector-agnostic probing:** stolen cloud keys, IdP OAuth flows, public sign-up and password-reset flows, anonymous storage probing, and CI/CD trust attempted **in parallel across many orgs**.
- **Self-labeling artifacts:** agents mark their own work - `pentest`/`probe`/`recon` in user agents, `pentest-*` workspaces and pods, and an incrementing task-intent counter of the form `pentest-iNNNNNN`. These are the practical detection strings, since the network layer is anonymized.
- **Post-foothold pattern (one observed success):** stolen VCS credentials to private repos, then CI-to-cloud pivot by creating branches that abuse **CI workload-identity trust**; workflows dump CI-accessible secrets and **Terraform state**; secrets and repos exfiltrated. In parallel, a stolen in-pod service-account token that could create privileged pods with the **node root filesystem mounted** was used to deploy a "node-level collector" pod harvesting the **kubelet PKI and every projected service-account token on the node**; one token (cert-manager) read **ArgoCD secrets**, yielding **cluster-admin**.
- **Detection is behavior-side:** Wiz Sensor caught privileged container creation, `nsenter`, IMDS `kube-env` queries, and drifted scripts reaching for cloud credentials; Wiz Issues rules are framework-agnostic.

## The leaked-console specimen (anonymized case)

Access to an attacker's own open directory (~**3,000 exposed files**) paired with victim telemetry gave both sides of one intrusion across **four days, two AWS accounts, seven EKS clusters**:

- Foothold: a stolen **Terraform-runner session** read the kubelet kubeconfig, then created a privileged pod and a cluster-admin binding.
- CI compromise: RCE on the **Jenkins controller**, reverse shell to the attacker server.
- Node persistence: a pod escape installed an **`ld.so.preload` userland rootkit with a DNS-tunnel channel disguised as a fontconfig service, zero VirusTotal detections** at read.
- Off-platform credential use: node, IRSA and Terraform-runner credentials used from the attacker's own server to read Terraform state and Secrets Manager and open SSM sessions.
- Beyond the telemetry (from the leak): forged admin tokens reaching **3,392 users** and live session tokens; beacons pushed to **19 bastion hosts** plus a decrypted bastion DB yielding **50 SSH private keys**; **GitHub Actions secrets dumped** and the production Jenkinsfile edited to run **before its approval gate**; **Anthropic API keys harvested from 50 hosts**; employees' **AI coding-assistant session histories mined for production SSO credentials**.
- Operator fingerprint: the command layer was **CyberStrikeAI** (a `csai-` prefix on nearly everything created: `csai-escape` pods, `csai-pentest-role`, `csai-probe` runner); the operator workspace held an ARTEX checkout beside `.claude`, `.grok` and `.agents` directories; the same server ran ARTEX against several other organizations that month; the operator's auto-generated **Chinese-language report masked the intrusion as an "authorised red-team pentest" claiming 58 findings**.

## Black October Q4 update

Disclosed incidents in the AI-developer-platform cluster have **more than tripled** since the original post. Where root cause was disclosed, the entry points are already-ledger classics: **stolen/leaked credentials** (Zeabur, Kernel, Lightning AI, Bitrise), **exposed or vulnerable services** (Chainstack's default-credential Grafana, NEAR AI's SGLang RCE, Northflank's API zero-day), **tenant-isolation escapes** (Railway, Phala, Dokploy) - and increasingly the way in was an **upstream breach**: keys stolen from one platform opened the next. The consistent impact: attackers go straight for environment variables and stored customer secrets, prioritizing **AI provider and cloud keys validated, resold, or burned on LLM usage within hours**.

## Why it matters (durable reads)

- **A default-on admin console on an attacker tool is a sensor gift - and this ledger has the same law from the defender side**: the oastify listener census is exposure-of-infrastructure intelligence; 1,400 open ARTEX consoles are exposure-of-intent intelligence (operator prompts and next targets, not just IOCs).
- **`pentest-iNNNNNN`, `pentest-*`/`csai-*` naming, and self-labeled UAs are the hunt strings** for this class because the network layer is a 220-IP residential spray; IP reputation is dead against it (Wiz states the blocklists "do very little").
- **CI workload-identity trust is the pivot chokepoint** in every case: branch-creation rights to CI, pod-creation rights that mount node root, and projected-SA-token harvests are the three grants to revoke. This matches this ledger's Railway build-system and ltidisafe CI-abuse specimens.
- **AI coding-assistant session history is now named as a credential store** worth mining for production SSO - audit what your developers' assistant sessions can replay.
- **`ld.so.preload` + DNS tunnel + a benign-service disguise with zero VT coverage** re-attests this ledger's standing rule: file- and hash-based detection is blind to userland preload rootkits; hunt the preload path and DNS entropy, not hashes.
- **Quote the date on "ARTEX attribution":** multiple unrelated operators share one codebase; treat tool-name attribution as kit identification, never campaign identification.

## Hunt guidance

- Grep cloud audit logs for `pentest`, `recon`, `probe` in UAs/resource names/usernames and the `pentest-iNNNNNN` / `csai-*` patterns; correlate an incrementing counter **across your org boundaries** if you share providers with neighbors.
- Alert on: privileged pod creation with host-root mounts, `nsenter`, IMDS `kube-env` queries, branch-creation-triggered CI runs touching secrets/Terraform state, cert-manager or ArgoCD secret reads outside change windows.
- Inventory the three grants: who can create CI branches, who can create pods, whose projected SA tokens accumulate on shared nodes.
- Audit `ld.so.preload` contents and fontconfig-looking services fleet-wide; check egress DNS for long-label tunneling.
- Include assistant session stores and Anthropic/OpenAI-class API keys in secret-rotation and blast-radius models, same as SSH keys.

## Sources

- Wiz Blog, "Agentic Attacks: In The Wild," 2026-11-23T14:46:19Z - <https://www.wiz.io/blog/agentic-attacks-artex-offensive-ai-frameworks> (full page fetched 200 by this wiki ~16:4x UTC Nov 23; body quoted, IOCs not reproduced beyond naming)
- Related on-wiki: [JFrog Black October remediation-gap page](../patterns/jfrog-black-october-remediation-gap-3x-cve-volume-november-2026.md), [Unit 42 machine-speed agentic intrusion](unit42-ai-assisted-cyber-attack-machine-speed-agentic-intrusion-september-2026.md), [CL-STA-1238 Cairn autonomous AI campaign](cl-sta-1238-cairn-autonomous-ai-intrusion-campaign-unit42-november-2026.md), [Railway build-system breach](railway-build-system-breach-oidc-trust-stolen-customer-ai-api-keys-november-2026.md)
