# Top 10 wiki article audit — December 25, 2026

Input: `audits/2026-12-25-audit-list.json`. Order and view counts are preserved. Findings describe the local checkout; the articles themselves were not edited.

**Coverage limitation:** Eight ordinary-sized articles were read in full. The npm-cluster article contains approximately 549,525 whitespace-delimited words and the source index approximately 206,917. Both received complete-file parsing/rendering and local-link checks, plus manual review of their opening/core sections and selected historical/recent entries; their hundreds of monitoring entries were **not exhaustively read and fact-checked**. Thus this is a bounded audit, not completion of the requested full manual review of those two files. No “OK” verdict is assigned to either.

External verification covered the principal cited reports, targeted follow-up searches, registry/advisory metadata, and 44 selected citation/feed URLs. All cited external URLs in articles 3–10 were checked. External URLs in the two oversized pages were sampled, not exhaustively checked. Local Markdown file targets and fragments were checked across all ten complete files. HTTP 403, 406, and 429 are reported as access limitations, not proof of permanent link failure. “OK” means no verified material defect or necessary update was found within these checks, not proof that no later development exists. Line numbers refer to the audited checkout and may shift.

## 1. https://threat.wiki/ops/algamil7x-npm-dns-exfil-recon-cluster-september-2026/ (514 views)

**Status:** HAS_ERRORS

**Findings:**

- **Incorrect elapsed time:** the September 20 third-sweep paragraph (line 101) calls the September 18 21:31 advisory approximately 98 hours old at September 20 19:30. That interval is approximately **46 hours**, not 98. Correct the arithmetic; retain the original observation timestamp.
- **Incorrect scanner claim:** “`npm audit` won't flag what npm still serves” (line 48) confuses registry availability with advisory coverage. npm audit evaluates dependency versions against advisory data; a package need not be removed before an advisory can match it. Replace with “registry availability does not establish safety; audit coverage depends on published advisories and affected ranges.” [npm documentation](https://docs.npmjs.com/cli/commands/npm-audit/).
- **Missing current disposition:** the opening prominently describes `@insiderintelligence/googleadmanager@9.9.10` as a survivor. A fresh [registry metadata check](https://registry.npmjs.org/@insiderintelligence%2fgoogleadmanager) returned only `0.0.1-security`, with metadata modified September 24, 2026. Likewise, [@pwaplatform/module-sso-integration](https://registry.npmjs.org/@pwaplatform%2fmodule-sso-integration) now has only `0.0.1-security`, modified September 22. Preserve the dated historical checks, but add a current-status box above them. These metadata timestamps alone do not establish the exact takedown instant.
- **Observation presented as certainty:** “Expect a follow-on wave” and “This is target qualification” go beyond the observed DNS collection. The [Amazon Inspector account in OSV](https://api.osv.dev/v1/vulns/MAL-2026-16292) supports installer-identity exfiltration, not a confirmed subsequent attack or proven operator intent. Label target qualification as an assessment; keep “no second stage observed.” Similarly, the canary section first says T-Bank's internal-module claim is unverified, then treats that situation as established in durable read 4. Preserve the uncertainty consistently.
- **Broken section links:** whole-file Markdown rendering found nine unique local fragment destinations absent from their target pages, at source lines **2366, 4220, 4341, 4874, 6042, 6200, 6449, 6547, and 6555**. Examples are `#november-11-250th-ledgers-catch-up` on the Aurum Pay page and `#november-26-fleet-137` on the ltidisafe page. Correct the destinations or add stable anchors to the intended existing sections. All referenced local Markdown files themselves exist. The September 21 fifth-sweep explicit HTML ID also contains a stray backslash before its closing quote (line 121).
- **Scope/completeness problem:** this 8,301-line, approximately 4.45 MB article contains hundreds of unrelated monitoring sweeps through December, while the opening still describes five September packages. Split the monitoring ledger from the campaign narrative, retain public anchors/redirect compatibility, and summarize confirmed campaign additions and closure status at the top. The checked original GitHub advisory links resolved; OSV still supports the central DNS-beacon behavior. Do not infer a common operator merely from adjacent advisory publication times.

## 2. https://threat.wiki/notes/source-index/ (123 views)

**Status:** HAS_ERRORS

**Findings:**

- **Malformed StepSecurity link:** line 668 starts `[**StepSecurity blog**](https://stepsecurity.io/blog/, route note: ...`; the link destination is not closed before the commentary. Change it to `[**StepSecurity blog**](https://stepsecurity.io/blog/)` followed by ordinary prose. This is a Markdown defect independent of the site's availability.
- **Persisted truncation:** the JFrog entry at line 559 literally ends with `` `--allow-remo... [truncated] ``. Restore a complete, source-checked sentence and close its formatting; this is not merely output truncation during this audit.
- **Conflicting date:** the entry immediately below `# Source index` at line 235 is labeled “DEC 3” but describes the 488th sweep at December 9 03:00 UTC and a record published December 9. Correct the heading to December 9 after checking the associated sweep record.
- **Broken section links:** line 486 links to the walknpm page's absent `#october-26-220th-sweep-follow-up-194x-utc-the-cohort-splits--the-pre-registered-terminus-arrived-inside-one-sweep-on-half-the-pair`; line 746 links to the npm-cluster page's absent `#october-20-one-hundred-and-fifty-first-sweep`. Correct these fragments or add explicit anchors. The destination files exist.
- **Feed health needs a current, separate field:** GitHub's [advisory Atom endpoint](https://github.com/advisories.atom) returned HTTP 406 in this audit, consistent with the page's latest review. Mark it unavailable to this fetcher and document a tested alternative; do not call it permanently dead. Socket Atom, Snyk RSS, Wiz RSS, Unit 42 RSS, Microsoft RSS, and JFrog Blog RSS returned HTTP 200 with feed content types. Trail of Bits and ProjectDiscovery legacy feed paths redirected successfully; canonical destinations were `https://blog.trailofbits.com/index.xml` and `https://projectdiscovery.io/rss.xml`. Historical 403/404 observations should remain dated rather than act as current feed verdicts.
- **The canonical index is buried:** the title does not appear until line 234 and feed definitions begin at line 526, after extensive sweep notes; total size is approximately 1.76 MB. Separate source name, canonical feed/HTML URL, source type, last check, and fallback into a concise index. Move per-run counters, local evidence filenames, queue state, and incident narratives to appropriate records. This also implements AGENTS.md's instruction to keep private monitoring state outside the public wiki. The newest entries already qualify coverage limitations; apply that wording to older absolute “NO NEW” claims made alongside failed source fetches.

## 3. https://threat.wiki/tools/fdmtp/ (106 views)

**Status:** OK

**Findings:**

- The core architecture, TouchSocket/DMTP description, DLL-sideloading chain, plugin storage, and attribution limits match the cited [FortiGuard report](https://www.fortinet.com/blog/threat-research/quickfox-supply-chain-attack-used-to-deploy-fdmtp-implant). The unusual `%APPDATA%\Local\Temp` path is present in Fortinet's own report and should not be silently “corrected” to `%LOCALAPPDATA%` without further evidence.
- The article correctly distinguishes high-confidence technical clustering from uncertain attribution of the QuickFox compromise. It already delegates affected versions and remediation to the linked operation page, so their absence here is not a substantive completeness defect.
- The external source returned HTTP 200 and the local companion page exists. No verified factual error or material later development requiring a change was found in the sources checked; this is not a claim that the family's future activity has ended.

## 4. https://threat.wiki/ops/openai-codex-issue-labeler-prompt-injection-sandbox-escape-coreclr-memory-cache-poisoning-npm-publish-chain-depi-november-2026/ (95 views)

**Status:** HAS_ERRORS

**Findings:**

- **The final hop required human action:** the introduction says “no human between the hops” and the conclusions describe “zero-human-hop paths.” Depi explicitly says a **developer deletes the rogue release**, which triggers the OIDC trap. Correct both generalizations and identify that prerequisite in step 6. The issue-triggered entry point was externally reachable; that does not make the entire chain human-free. [Depi disclosure](https://depi.security/blog/20261111-backdooring-codex/).
- **Overgeneralized exploitability:** “Any workflow” interpolating untrusted text into an agent prompt “is this bug” is not established by this case. Similarly, predictable cache keys alone do not establish writable cache scope or a viable execution path. Describe these as audit indicators and state the demonstrated runner, token, cache-scope, and downstream-permission prerequisites, rather than universal compromise guarantees.
- **Missing consumer-impact clarification:** Depi says the core bug was fixed and consumers have nothing to patch for this repository-side chain. Add that explicitly; distinguish the documented research chain from a malicious package release. The November 11 date, researcher names, pinned action SHA, and initial $1,000 bounty match the disclosure. No verified later bounty outcome was found.
- **Source access:** Depi returned HTTP 200; The Defiant returned HTTP 403 to this audit client, which is an access limitation rather than proof of a broken URL. The unrelated `CVE-2026-119618` ledger entry is not this chain's CVE; remove it or explain the distinction prominently. All local related-page targets exist.

## 5. https://threat.wiki/actors/booba-project/ (95 views)

**Status:** NEEDS_UPDATE

**Findings:**

- The December 14 publication date, May 28 earliest intrusion, late-June leak-site appearance, CL-CRI-1316 designation, and December 9 counts of 95 active listings versus 114 cumulative claims agree with [Unit 42](https://unit42.paloaltonetworks.com/booba-project-extortion/). Keep those as dated **claims/listings**, not independently confirmed victim totals. No verified replacement count or public decryptor was found.
- **Source provenance is incomplete:** “ThreatDown incident report (late Nov. 2026)” has no URL or title. The water-treatment/local-government account appears in Unit 42, but the page presents ThreatDown as a separate consulted source. Link the actual report if recovered, or label it “ThreatDown reporting as summarized by Unit 42.” Apply the same attribution discipline to anonymized regulatory-filing examples whose underlying filings are not linked.
- **Missing actionable detail already in the source:** replace generic “harden remote access” with phishing-resistant MFA for VPN/vendor portals, removal of internet-facing RDP, and tested restoration from isolated backups, as Unit 42 recommends. Date-stamp “no free public decryptor” and retain uncertainty around the inferred private operating model.
- Remove the duplicate `## Tags` section. The Unit 42 source returned HTTP 200; the incomplete ThreatDown citation cannot be independently link-checked as written.

## 6. https://threat.wiki/ops/drupal-fail2install-installer-reinstall-rce-cve-2026-132165-kev-november-2026/ (94 views)

**Status:** HAS_ERRORS

**Findings:**

- **Wrong time characterization:** November 24 to November 27 is **three calendar days**, not the opening's “one-day-class fuse.” The dates themselves match the [CISA KEV JSON](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json), including forensic triage and ransomware-use status “Unknown.” Clarify that the KEV date is a federal remediation requirement, rather than an undifferentiated deadline for every reader.
- **Exploitation date versus notification date:** the opening says the Security Team “received reports ... 2026-11-19T19:00Z.” The [Drupal advisory](https://www.drupal.org/sa-core-2026-017) says reported exploitation occurred **as early as** that time; it does not establish when the team received the report. Rephrase accordingly. The CVE, advisory ID, November 18 fix date, and three original fixed versions otherwise match.
- **Remediation guidance is stale:** label `10.6.22`, `11.3.22`, and `11.4.13` as the historical minimum fixes for this flaw, not current upgrade destinations. Drupal's December 16 [SA-CORE-2026-020](https://classic.drupal.org/sa-core-2026-020) says Drupal 10 and 11.3-and-earlier are end-of-life; it provides an exceptional 10.6.24 fix and directs migration to 11.4 or later. It also lists 11.4.15, 11.5.1, and 12.0.1 for a separate exploited JSON:API flaw. Link that advisory and the [December 21 follow-up](https://classic.drupal.org/node/3648172), without presenting the separate CVE as a Fail2Install bypass.
- **Missing mitigation nuance:** add Drupal's explicit caveat that preventing writes or permission changes to `settings.php` mitigates **some, not all**, exploit paths. This matters because the page emphasizes the settings-file rewrite in its takeover explanation. Patching and securing the installer remain necessary. The Docker reproduction assumptions are already labeled as test configurations and are not independently flagged as errors.
- Add direct links for the currently unlinked KEV and [NVD record](https://nvd.nist.gov/vuln/detail/CVE-2026-132165). Both existing external citations resolved; Drupal redirects to `classic.drupal.org`. Add the missing `## Tags` heading above the opening tag bullets.

## 7. https://threat.wiki/tools/roadtools/ (92 views)

**Status:** OK

**Findings:**

- ROADrecon discovery, roadtx token/device workflows, configurable device defaults, and the attributed APT29/Peach Sandstorm/UTA0355 examples agree with [Unit 42](https://unit42.paloaltonetworks.com/roadtools-cloud-attacks/). The text appropriately says UTA0355's tooling **matched capabilities**, rather than claiming a conclusively identified binary.
- The Microsoft Graph migration caveat remains supported by the upstream project and its [maintainer's branch/plugin clarification](https://github.com/dirkjanm/ROADtools/issues/138). No verified completed migration superseding this caveat was found. Date-labeling it “Unit 42's May 2026 assessment” would improve precision, but is not a demonstrated factual defect.
- All five external citations returned HTTP 200 and all three local related pages exist. No verified material error or necessary campaign update was found. Treat the listed names/OS defaults as weak hunt clues, as the article already does; authorized ROADtools use alone is not proof of intrusion.

## 8. https://threat.wiki/actors/seedworm-muddywater/ (90 views)

**Status:** NEEDS_UPDATE

**Findings:**

- The nine-organization/nine-country first-quarter scope, sideloading pairs, and Dindoor/Fakeset activity are supported by the two linked Broadcom reports. Their separate observation windows are preserved correctly. No verified contradiction in those dated campaign descriptions was found.
- **Missing actor context from an already-listed source:** [Group-IB's Operation Olalampo report](https://www.group-ib.com/blog/muddywater-operation-olalampo/) describes GhostFetch, GhostBackDoor, HTTP_VIP, and the Rust-based CHAR backdoor using Telegram C2. The page lists the source but does not summarize that campaign. Add a short, separately dated subsection and keep Group-IB's inferred AI-assisted development explicitly qualified. This is missing context/backfill, not necessarily a newly published development.
- **Missing official attribution provenance:** the page tags MOIS but does not explain the official linkage. Add that the February 24, 2022 [joint U.S./UK advisory](https://www.cisa.gov/sites/default/files/publications/AA22-055A_Iranian_Government-Sponsored_Actors_Conduct_Cyber_Operations.pdf) identifies MuddyWater as a subordinate element of MOIS, attributed to the issuing agencies. This is stronger and clearer provenance than an unexplained tag.
- All four external citations returned HTTP 200 and all local links resolve. The proposed additions do not justify merging this actor with other Iran-linked clusters or treating every tool overlap as actor attribution.

## 9. https://threat.wiki/tools/fast16/ (90 views)

**Status:** NEEDS_UPDATE

**Findings:**

- **Missing platform/age boundary:** the [SentinelOne report](https://www.sentinelone.com/labs/fast16-mystery-shadowbrokers-reference-reveals-high-precision-software-sabotage-5-years-before-stuxnet/) says the analyzed driver will not run on Windows 7 or later. Add this limitation next to the otherwise broadly worded Windows hunting guidance, and distinguish historical samples from evidence of a current campaign.
- **Clarify uncertainty:** “around 2005” is an inferred component age, not a verified deployment date. “Stuxnet pattern” is an analogy, while the `Stuxnet lineage` tag could imply an established code or operator lineage. Replace the tag or explain that such a relationship is not established here; do not infer an operator or victim identity from the thematic comparison.
- **Literal path formatting:** the inline-code Windows paths and IFEO registry path contain doubled backslashes. Markdown code spans preserve those literally. Use normal single separators for copyable hunt paths unless explicitly presenting an escaped programming-language string.
- Broadcom's source returned HTTP 200. SentinelOne returned HTTP 429 to the direct link checker but was readable through web retrieval, so it is rate-limited, not confirmed broken. Local related pages exist. No verified new deployment or attribution was found. This review addresses provenance, platform scope, and defensive presentation; it does not reproduce or validate weapon-simulation manipulation details.

## 10. https://threat.wiki/ops/anthropic-threat-intelligence-report-september-2026-ai-augmented-operations/ (88 views)

**Status:** NEEDS_UPDATE

**Findings:**

- The report's December 2025–August 2026 observation window and selected cyber-case figures, including over 2,100 token sets across more than 40 tenants in about 34 hours, agree with [Anthropic's report](https://www.anthropic.com/threat-intelligence-report-september-2026). The distinction between customer-key theft and compromise of Anthropic itself is correctly preserved. No verified later report invalidating these historical case summaries was found.
- **Unsupported universal conclusion:** the summary turns the report's assessment about obscurity into “AI makes any reachable configuration rapidly exploitable.” Reachability alone does not establish exploitability; remove that extrapolation. Similarly, replace “signature-based defense no longer raises adversary cost reliably” with a bounded statement that the observed rebuild loop can reduce the useful lifetime of static detections. Retain layered behavioral and identity-based defenses rather than implying signatures have no value.
- **Missing model-scope caveat:** Anthropic says these cases used Haiku, Sonnet, and Opus, with no Fable/Mythos-class misuse except one illicit-distillation case. Add this caveat so readers do not apply the operational findings to models outside the observed set.
- Date-stamp “the named companies ... have not publicly responded as of this note” to the original review date; no comprehensive December response check is documented. Add direct report/IOC-download links or section anchors for easier verification, while keeping indicators tied to their historical observation windows. Both external citations returned HTTP 200 and all local related links resolve.
