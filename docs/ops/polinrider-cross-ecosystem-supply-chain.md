# PolinRider cross-ecosystem supply-chain campaign

## Summary
Socket Threat Research reported on July 1, 2026 that **PolinRider**, a North Korea-linked developer-targeting supply-chain campaign associated with the broader Contagious Interview / Famous Chollima cluster, had expanded across npm, Packagist, Go modules, and a Chrome extension. Socket identified **162 malicious release artifacts across 108 packages and extensions**, including compromise traces in **80 Go modules**, **10 Packagist packages**, and **one Chrome extension**.

The durable defender lesson is that PolinRider is not only a package-name problem. The campaign repeatedly abuses legitimate GitHub repositories and maintainer identities, hides JavaScript loaders inside source trees, rewrites Git history to make malicious commits look older, and uses developer tooling such as VS Code folder-open tasks or executable build configuration as the trigger.

## Tags
- ops
- operations
- supply-chain
- GitHub
- npm
- Packagist
- Composer
- Go modules
- Chrome extension
- VS Code
- developer machines
- credential theft
- source-repository poisoning
- blockchain C2
- DPRK
- North Korea
- Contagious Interview
- Famous Chollima
- PolinRider

## Why this matters
- Socket describes PolinRider as active and likely to continue producing newly confirmed packages, versions, repositories, and extensions.
- GitHub repository landing pages and normal commit views can be misleading because the actor has used force-push / history-rewrite behavior and anti-dated commits.
- The loader is cross-ecosystem: the same operational model can reach developers through npm packages, Packagist/Composer packages, Go module source archives, browser extensions, and repository-local IDE tasks.
- The campaign targets developer environments where package-registry credentials, GitHub tokens, cloud keys, Kubernetes material, CI/CD secrets, SSH keys, browser data, and wallets may be reachable.

## Reported campaign shape
1. Threat actors compromise or obtain access to legitimate maintainer GitHub accounts or organizations.
2. Multiple repositories under the same account are modified in a narrow time window, indicating account-level compromise rather than ordinary per-project maintenance.
3. Malicious code is inserted as an obfuscated JavaScript loader, often hidden by long horizontal whitespace in config files or embedded in fake `.woff2` font files.
4. In newer variants, `.vscode/tasks.json` defines a folder-open task that executes the fake `.woff2` file with Node.js, converting an apparent static asset into an execution path.
5. Where the actor also has registry access, modified repositories can propagate into published package artifacts; Socket specifically flagged a malicious `Xpos587/git2md` Go module release.
6. Where registry access is absent or blocked, the repository can still remain a trap for developers, CI jobs, preview builders, or AI/IDE agents that open or build the source tree.

## July 2026 Socket expansion
Socket's July 1 report adds several operationally useful pivots:

- **Scale:** 162 malicious release artifacts across 108 unique packages/extensions.
- **Ecosystems:** npm, Packagist, Go modules, and Chrome extensions, with compromise traces in 80 Go modules and 10 Packagist packages.
- **GitHub account / repository pivots:** `Xpos587`, `Xpos587/git2md`, `Xpos587/markfetch`, and `Artiffusion-Inc/mirofish`.
- **Packagist / organization pivots:** `sevenspan`, `7span`, and `7span/react-list`.
- **Observed hiding methods:** long-line whitespace padding in executable configuration files such as `vite.config.js`, plus fake `.woff2` font files executed through `.vscode/tasks.json`.
- **History manipulation:** force pushes and anti-dated commits that can make malicious changes appear to be old routine maintenance.
- **Payload family:** obfuscated JavaScript loaders that can retrieve encrypted second stages from public blockchain/RPC infrastructure.
- **Reported follow-on payloads:** DEV#POPPER and OmniStealer.

## Payload behavior
After deobfuscation, Socket reported that PolinRider loaders reach out to public blockchain and RPC infrastructure, including **TRON**, **Aptos**, and **BNB Smart Chain** services. The loaders retrieve encrypted second-stage material, decrypt it with embedded XOR keys, and execute the resulting JavaScript with `eval()`.

Observed follow-on payload capabilities include command execution, `socket.io-client`-based C2 communication, credential theft, browser-data theft, and wallet exfiltration. Because the first stage is a loader, defenders should treat the campaign as capable of delivering additional malware even when a specific artifact has only been linked publicly to DEV#POPPER or OmniStealer.

## Defender heuristics

### Repository and code review
- Review GitHub **Activity** and audit logs, not only the repository landing page or latest visible commit metadata.
- Treat recent force pushes that rewrite older commits as high-risk, especially when followed by package releases.
- Search source trees for long-line whitespace padding in executable files and configuration files, including `config.js`, `vite.config.js`, `eslint.config.js`, `astro.config.mjs`, package-manager scripts, CI YAML, and IDE task files.
- Hunt for fake static assets executed by Node.js, especially `.woff2` files referenced from `.vscode/tasks.json` with `"runOn": "folderOpen"`.
- Review repositories under a shared maintainer account for synchronized modification timestamps; bulk edits across unrelated projects can indicate account-level compromise.

### Endpoint and CI triage
- Treat any developer machine or CI runner that installed affected artifacts or opened/build trusted source trees as potentially compromised.
- Preserve evidence before cleanup where possible, then rebuild from known-good lockfiles and known-clean repository history.
- Rotate reachable GitHub, npm, PyPI, RubyGems, Packagist/Composer, Go proxy, cloud, Vault, Kubernetes, Docker, SSH, Slack, Twilio, and CI/CD credentials from a clean machine.
- Inventory VS Code workspace tasks and other IDE/agent auto-execution surfaces, not just dependency manifests.
- Correlate package install timestamps with browser-data theft, wallet access, source-code cloning, unexpected package publishes, GitHub workflow changes, and cloud control-plane activity.

### Package and registry controls
- Diff new package releases against prior clean versions before adoption, especially after maintainer account recovery events or unusual Git history changes.
- Flag packages that unexpectedly add `composer-plugin` behavior, lifecycle hooks, folder-open tasks, fake assets, or large obfuscated JavaScript.
- Prefer release cooldowns, maintainer MFA/passkey enforcement, registry token scoping, and protected publishing workflows for high-blast-radius packages.
- Do not assume that absence of a malicious release in one registry means the repository is clean; Socket reported cases where repository compromise did not produce corresponding npm or PyPI publishes.

## September 17, 2026 Socket follow-up: compromised GitHub account, 700k-download Packagist package, new PHP execution technique

Socket (Karlo Zanki, **Sep 17, 2026**) reported PolinRider reaching **`visanduma/nova-two-factor`**, a Packagist package with **700,000+ cumulative downloads**, malicious code present in the unstable `dev-main` version only (**no stable malicious release identified**), limiting exposure to consumers of development branches. Key new detail:

- **Compromise vector**: the Visanduma GitHub organization has been compromised **since mid-June 2026**; malicious changes were introduced through the **`LaHiRu` developer account**. That account shows **hundreds of contributions to private repositories** after compromise, public data gives only a partial view of the intrusion's true repository reach.
- **Durable pattern confirmation**: package-registry compromise is a *consequence* of the broader Git-based intrusion, not the objective. Go modules and Packagist resolve code directly from Git repositories, so planted source code spreads into another ecosystem **without stealing any registry publishing credentials**. Operators maintain access and wait for routine release activity to carry the payload forward.
- **New PHP execution technique**: earlier infections planted JavaScript in config files (ecosystem-boundary crossing); a new variant inserts heavily obfuscated JavaScript **directly into `index.php`, executed via PHP's `shell_exec`**, a PHP entry point launching the JavaScript infection chain. The operators adapt execution methods per project rather than following one fixed path.
- **Dead-drop staging**: initial code resolves C2 via **EtherHiding and, more recently, NullReceiver** dead-drops before downloading later-stage infostealers (consistent with the Sonatype NullReceiver reporting on this page's sibling campaigns).
- **Impact caveat Socket states**: GitHub code search misses private repos touched by compromised accounts, infected-then-cleaned repos, and developer systems where payloads already executed, cleaning a repository does not clean workstations or CI. Public reports from affected developers describe difficulty removing later-stage components. Apparent primary objective remains **cryptocurrency theft**.
- IOCs: `visanduma/nova-two-factor` (`dev-main`), `LaHiRu` account, Visanduma org. Live tracker: `https://socket.dev/supply-chain-attacks/polinrider`.

## November 4, 2026 OX Security: PolinRider RETURNS, Ethereum-RPC dead-drop C2, in-memory execution, and a package set that matches the OSV mirror's own Nov-2/4 cohort

OX Security (**Nov 4, 2026**) reported **malicious releases of legitimate npm packages linked to the PolinRider family**, the campaign's first confirmed return since the September `visanduma` follow-up. Mechanics:

- **Ethereum blockchain as C2 dead-drop**: the injected loader (hidden behind `eval(atob(…))` in `index.js`) queries **public Ethereum RPC endpoints** to retrieve a **C2 IP address encoded in a blockchain transaction**, then downloads an **XOR-obfuscated JavaScript payload over plain HTTP** and executes it. Attackers can retarget the whole fleet **without touching the published packages**, updating the blockchain reference redirects every infected install.
- **Fileless execution**: payload runs through `node -i` (interactive Node, in-memory), complicating memory-less detection.
- **Crypto-stealer objective**: attacker ETH address `0x1eef0849eda15d87f64e51c73c8442cf3c8bcef3` embedded; OX recommends treating wallets reachable from any affected environment as compromised.
- **Package set (≈1,400 downloads/week aggregate; all listed versions since taken down)**: `@adminide-stack/client-redux`, `@adminide-stack/health-api-server`, `@adminide-stack/user-activity-browser`, `@adminide-stack/utils`, `@adminide-stack/forms-core`, `@adminide-stack/yantra-help-browser`, `@cdmbase/wiki-browser`, `@pubngo-stack/help-browser`, `server-hemera-mongo`, `cdeops`, `react-contact-forms`, and a tailwind-family cluster (`tailwind-contact-forms`, `tailwindcss-form-utils`, `tailwind-form-core`, `tailwind-input-kit`, `tailwind-forms-kit`, `tailwindcss-contact-form`).
- **Mirror convergence (this wiki, 237th sweep)**: the OSV lane minted **the same fleet independently**, `MAL-2026-18639`-`18647` (`@adminide-stack/*`, `@cdmbase`, `@pubngo`, `cdeops`, all alias-at-birth with GHSAs, published Nov 4 19:4xZ) and `18593`-`18595` (`react-contact-forms`, `tailwind-form-core`, `tailwind-input-kit`, alias-at-birth Nov 4), vendor reporting and the malware mirror landed on the same packages within hours. OX's ledger lists every version taken down; the OSV rows carry the advisory aliases = the full-ledger reconciliation, name-keyed, held this time.

Durable: PolinRider now joins the blockchain-C2 campaign set (Joyfill, Astro config injection, NullReceiver) with the **Ethereum-RPC variant specifically**, the C2 rotation cost is one transaction, so **package-side IOCs are structurally stale**; hunt the RPC query shape and the `node -i` process signature, not the embedded address.

## <a id="november-11-246th-sonatype-differential"></a>November 11, 2026 (246th sweep) Sonatype official post lands, and this wiki's four-lane read says their "taken down" means RUNGS, not NAMES

Sonatype Research Labs' official post (published Nov 4, syndicated through Nov 9) adds to the OX picture: tracked as **`sonatype-2026-010515`** (rated 8.7 high), all 12 releases share the hard-coded Ethereum **sender wallet `0x1eef0849eda15d87f64e51c73c8442cf3c8bcef3`** — the exact wallet GitGuardian named in its **Oct 27 "GhostAction Crosses Paths With PolinRider"** report on compromised GitHub repos, with matching retrieval paths **`/0x/cls`** and **`/0x/ls` on port 443**. Payload requests carry a `Sec-V` header: **`A10-npm_inject`** (the six Base64 releases), **`A10-II`** (`@adminide-stack/utils 0.0.16-130`), **`A10-E`** (`cdeops 13.5.31`). No consumer install/postinstall hook is needed — the loader runs on module load, or on bundled-app startup for `server-hemera-mongo`. Sonatype's Nov-9 follow-up (via Greenflagged): later stages install a **Node RAT persisting through npm's `lib/cli.js` and desktop startup files targeting VS Code, Cursor, Discord, GitHub Desktop** = removing the dependency alone is insufficient after execution. Sonatype attributes the family to North Korea's Lazarus campaign set (family-level attribution, per Sonatype; operator identity NOT independently verified by this wiki).

**The takedown differential (this wiki, registry reads ~14:3x UTC Nov 11).** Sonatype states all affected releases were taken down. Four-lane check of what that means on npm:

| Lane | Read |
|---|---|
| Packument | ALL ten names `200`, name-level install still works |
| `versions[]` vs `time[]` | Advised rungs EXCISED from `versions[]` but ALIVE in `time[]` (`client-redux 0.0.16-18` time-stamped `2026-11-03T22:05:45.849Z`; `cdeops 13.5.31` present in `time[]`, `latest` rolled back to `13.5.30-alpha.66`) = the removal-roster law at fleet scale |
| Tarballs | advised rungs `404` (`0.0.16-18`, `13.5.31`), clean rungs `200` (`0.0.16-17`) |
| Downloads | the NAMES accrue: `client-redux 942`, `cdeops 3,088`, `@cdmbase/wiki-browser 1,004`, `server-hemera-mongo 273` dl/wk (Nov-4→10 window) |

**Ledger gap found:** OSV carries the Nov cohort for NINE of the ten names (`MAL-2026-18639`-`18647`, alias-at-birth), but **`server-hemera-mongo` has NO November row** — only the pre-existing `MAL-2026-11986`. A Sonatype-named loader release with no November mirror record = the name-liveness law re-lands on the LEDGER lane itself: an absence in the mirror is not an absence in the registry. Resume oracle re-read confirms `18639`-`18647` rows serve; `server-hemera-mongo` both-grammar query returns only `11986`.

Durable: **"taken down" is a rung claim, verify it as four separate claims** (packument, `versions[]` vs `time[]`, tarball, downloads), and the `Sec-V: A10-*` header grammar + `/0x/cls|ls` paths + the wallet `0x1eef…cef3` are now the campaign's cheapest network hunt shapes — they survive every package takedown by design.

## Related pages
- [Joyfill npm blockchain-RAT compromise](joyfill-npm-blockchain-rat-compromise.md)
- [Astro config blockchain C2 PR injection](astro-config-blockchain-c2-pr-injection.md)
- [Developer-tool config auto-execution](../patterns/developer-tool-config-auto-execution.md)
- [UNK_DeadDrop developer repository phishing](unk-deaddrop-developer-repository-phishing.md)
- [Mini Shai-Hulud npm/PyPI worm campaign](mini-shai-hulud-npm-pypi-worm-campaign.md)
- [Famous Chollima Packagist dev-branch loader](famous-chollima-packagist-dev-branch-loader.md)

## Sources
- Socket: [https://socket.dev/blog/polinrider-north-korea-linked-supply-chain-campaign-expands](https://socket.dev/blog/polinrider-north-korea-linked-supply-chain-campaign-expands)
- Socket live campaign tracker: [https://socket.dev/supply-chain-attacks/polinrider](https://socket.dev/supply-chain-attacks/polinrider)
- OX Security, "PolinRider Returns: Hijacked npm Packages Use Ethereum Blockchain to Conceal Malware Infrastructure" (Nov 4, 2026): <https://ox.security/blog/polinrider-returns-hijacked-npm-packages-use-ethereum-blockchain-to-conceal-malware-infrastructure>
- Sonatype Research Labs, "PolinRider Loader Reappears in Hijacked npm Packages" (Nov 4, 2026, `sonatype-2026-010515`): <https://www.sonatype.com/blog/polinrider-loader-reappears-in-hijacked-npm-packages>
- Sonatype Guide security event + research entry: <https://guide.sonatype.com/vulnerability/sonatype-2026-010515/sonatype-research>
- GitGuardian, "GhostAction Crosses Paths With PolinRider" (Oct 27, 2026, wallet cross-link, per Sonatype's citation)
- This wiki registry differential, Nov 11 2026 (~14:3x UTC): packuments, `time[]` blocks, tarball probes, `api.npmjs.org` downloads for `@adminide-stack/*`, `cdeops`, `server-hemera-mongo`, `@cdmbase/wiki-browser`, `@pubngo-stack/help-browser`

## <a id="november-26-410th-pr-injection"></a>November 26, 2026 (410th sweep): the pull-request injection chapter - force-pushed loaders at AsyncAPI, CircuitVerse, Open Food Facts, and the wallet ledger as C2 registry

StepSecurity (Owais Shaikh, published Nov-26, data as of Nov-25 20:22Z) documents the chapter this wiki had ZERO mentions of before this read: GitHub account **`Eternity0207`** opened `217` pull requests across open-source projects, `145` merged; on **Oct 19** it force-pushed rewritten commits carrying a hidden PolinRider loader into still-OPEN pull requests at AsyncAPI Generator, CircuitVerse (`cv-frontend-vue`) and Open Food Facts (`openfoodfacts-explorer`). Every malicious commit reused the message+date of a clean signed commit, was itself unsigned with a different committer name, and stayed on the branch only `30-40 min` before a clean force-push replaced it - **NONE of the `145` merged PRs carried the loader** (AsyncAPI maintainer scanned all 145; Jitsi Meet + Floresta confirmed). GitHub suspended the account Nov-25 and removed all its PRs without telling the projects why; the heads-up issues came from the maintainer, not the platform.

**The execution fact:** CircuitVerse's `pull_request` workflows from forks - including the desktop release workflow - ran with NO approval gate: the loader executed on the four runners that compiled the Windows/Linux/macOS installers and `40` infected installers stayed downloadable from the workflow artifact pages **more than a month** until maintainers deleted them Nov-25. Open Food Facts CI ran on every poisoned commit (all four runs failed; one secret rotated). AsyncAPI CI did not run (fork PRs need maintainer approval). Fork-PR workflow limits (no secrets, read-only `GITHUB_TOKEN`) stopped neither execution nor egress.

**Payload (static, per StepSecurity + AsyncAPI maintainer decoders):** one `16,674 B` script, identical across two `api.js` variants, `postcss.config.js` and the fake font `public/fonts/fa-solid.lkf`; delivery via `315` tabs then payload in `api.js` (reads EMPTY in GitHub's diff view), same-line append after `};` + `~300` tabs in jest/postcss configs, `package.json` scripts prefixed `node api.js && <real build>`, hidden VS Code folderOpen task labelled `eslint-check` with auto-tasks on and terminal hidden, decoy fonts README, `.gitignore` lines hiding `temp_auto_exec`/`temp_auto_push.bat` + `branch_structure.json` (the force-push tool's own branch list, committed by mistake). **No npm lifecycle hook is used - blocking preinstall/postinstall does not stop any of the three trigger paths** (build/dev script, config load by tests, folder open in VS Code). C2: newest tx from wallet `0x1eef…cef3`, first `8` bytes = two IPv4s + marker **`helloipbot!!`**, stages fetched `http://<ip>:443/0x/cls` then `/0x/ls` (plain HTTP on `443`, fixed XOR key, in-process + background `node`), later stages read browser passwords/macOS keychain, persist by modifying editor app bundles, and force-push the loader into more repos with a stolen VS Code GitHub token.

**THE WALLET LEDGER IS THE C2 REGISTRY (this sweep's durable prize).** Full posting history decoded from the public chain: `166.88.134.75` (Sep 4 05:18 - Sep 12 11:21, `61` tx) → `103.179.143.219` (Oct 14, `28` tx) + `23.27.13.72` (Oct 14, `1` tx) → `95.135.181.151` (Oct 16 05:00 - Nov 12 22:57, `194` tx) → **`95.135.181.84`** (Nov 12 23:44 →, `93` tx, re-posted `18:30Z` Nov-25 = active TODAY). `344` of `377` tx sit within one block of a multiple of `1,000` (median gap `200 min`, all fees `0.026 ETH` total) = the loader scans `6` blocks around the current `×1,000` boundary, so **the operator posts on a `≈3 h 20 m` block-cadence clock**. On-chain reads therefore predict C2 rotation within one block and make single-IP blocking structurally futile; hunt the RPC query shape, the `helloipbot!!` marker, and the `/0x/cls|ls` retrieval grammar (the same paths Sonatype named Nov-4 now confirmed as the live family standard).

**Scale:** GitHub code search returns `2,776` `package.json` files with `node api.js &&`; of `622` repos checked Nov-25, `576` carry the loader across `311` accounts (`30` orgs); decoded `402`: `390` read `0x1eef…cef3`, `12` read the AccuraSoftHire wallet `0xa322e5f3…ef1a`. All `576` last-pushed Oct/Nov 2026, mostly personal projects - whose owners' future PRs can carry rewritten commits exactly as `Eternity0207`'s did. **This is the 408th's `A FAKE-RECRUITER BRAND IS ADS; THE WALLET IS THE IDENTITY` law extended: the wallet is not only the identity, it is the CONFIGURATION CHANNEL** - one wallet, two fake-employer brands, and a repository-injection fleet all reading server addresses from the same chain.

**Dial state at read (this wiki, ~22:5xZ):** `95.135.181.84:443` FAIL, `95.135.181.151:443` FAIL (first dials, pre-declared re-arm alarms unrung - CONNECTABLE = live stage server, escalate).

**Defensive distillation:** (1) treat OPEN-PR branch churn as an execution surface: require approval for fork-PR workflows on any repo whose PR workflows build publishable artifacts; (2) scan manifests for the `node api.js &&` prefix and configs for same-line post-`};` payloads, not just hooks; (3) add the wallet tx read to the per-sweep routine - it is the earliest C2-rotation sensor available; (4) audit artifact pages of workflows that ever ran on unapproved fork commits - deletions can lag execution by `>1 MONTH`.

## <a id="november-26-413th-stage-live"></a>November 26 (413th sweep, ~07:0xZ): the re-arm alarm RANG - `95.135.181.84` answered on the THIRD read and served the `/0x/cls` + `/0x/ls` stages verbatim

Per-read (this wiki, nothing executed): the 410th and 412th both dialed `95.135.181.84:443` FAIL (pre-declared re-arm alarms) — this sweep the TCP connect SUCCEEDED and the retrieval grammar the wallet ledger names answered live: `GET http://95.135.181.84:443/0x/cls` → `200`/`4,746 B` sha256 `d2699a2b…`; `GET http://95.135.181.84:443/0x/ls` → `200`/`1,845 B` sha256 `cfc4c9a9…`. Plain-HTTP-on-port-443, matching the StepSecurity-documented stage fetch shape; both bodies are high-entropy blobs (not decoded, not executed — decoding queued). `95.135.181.151` (the previous server) not re-dialed this sweep. **DURABLE: (1) A FAIL IS A READ, NOT A FORECAST — the same IP failed twice and served stages on the third dial; sink watches need ≥3 spaced reads before any "dark" claim hardens. (2) BLOCK THE PATHS NOT JUST THE IP — the wallet rotates the server (five IPs since Sep 4) while `/0x/cls|ls` + the `helloipbot!!` marker persist; the grammar is the durable IOC, the IP is weather.** The two stage digests are new blockable IOCs. Wallet clock re-confirmed at read: newest tx still `26497000` `04:32:23Z` (seven consecutive `×1,000`-boundary posts); next predicted `26498000` `~07:5xZ Nov 26`, missed boundary = operator moved off the scheduler = free rotation alarm.

## <a id="november-27-423rd-jaeger"></a>November 27 (423rd sweep, ~12:3x UTC): StepSecurity re-stamps the PR-injection post - JAEGER joins the victim census with a THREE-MONTH armed branch (Jul 12 → Oct 10), and CircuitVerse merges its workflow fix

Feed head MOVED (`2026-11-27T12:18:58Z`, same URL): StepSecurity updated the PolinRider PR-injection chapter. **Jaeger's maintainers found the loader on the branches of THREE Jaeger pull requests from the same suspended `Eternity0207` account: two received it on October 19 - the SAME HOURS as the AsyncAPI wave - and the THIRD carried it from JULY 12 to October 10**, `≈3 MONTHS` on a branch the platform later scrubbed without explanation. **Jaeger's CI did not run the loader** (no infection declared); **CircuitVerse merged its fork-PR release-workflow fix `2026-11-26`** = the execution vector that made CircuitVerse the one confirmed victim is patched at that org. The timeline, project table, and indicators in the post now include these findings. **THE DURABLE LAWS: (1) THE VICTIM CENSUS GROWS PER-AUDIT, NOT PER-DELETION - GitHub deleted every `Eternity0207` PR (merged included) without telling projects why, so an org only learns it HELD the payload if it audits its own branch/audit-log history; every org that has not audited is a `Jaeger-to-be` - prompt the audit in any project that ever took a PR from this account's era; (2) A DELETED BRANCH IS NOT AN EXPOSURE RECORD - the Jul-12 window is a retroactive artifact-integrity question for every Jaeger-derived build published from that repo between Jul 12 and Oct 10; (3) the branch-history/audit-log read is the ONLY lane that survives platform-side PR scrubbing - export branch history on suspicious accounts before deletion completes.** Per-read carried: wallet clock SIXTEEN consecutive boundary posts (`26506000` `10:39:47Z`, eighth prediction eighth hit) → [ledger clock 16](accurasofthire-fake-recruitment-careers-site-camera-driver-npm-loader-fleet-jfrog-november-2026.md#november-27-423rd-ledger-clock-16); stage `95.135.181.84` `/0x/cls` `d2699a2b…` + `/0x/ls` `cfc4c9a9…` TENTH byte-identical hold (block the PATHS, the IP is weather).
