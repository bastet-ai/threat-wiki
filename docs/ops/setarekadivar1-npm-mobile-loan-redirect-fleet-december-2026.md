# setarekadivar1 npm fleet: 36 packages redirect mobile visitors to loan pages

**Category:** ops
**First seen:** 2026-12-16 to 2026-12-17 (OSV MAL-2026-21960-21995; npm account active since 2026-11-18)
**Last verified:** 2026-12-17 (this wiki, 535th sweep; OSV records and npm registry metadata re-read)

## What happened

Thirty-six npm packages attributed by OSV to the npm account `setarekadivar1` are browser-side mobile traffic redirectors with no library functionality. The packages use random two-word or invented names and were published on December 16-17, 2026 (OSV lists the account as publishing since 2026-11-18). They carry no install scripts; the code runs when a web page loads the package from a public npm CDN.

OSV rows `MAL-2026-21960` through `MAL-2026-21995` cover the set. Some packages ship `index.js`, others `podia.js`. Most are version `1.0.0`; `alderfen-opal` has `1.0.0` and `1.0.1`. The `0.0.0-stage` entry is npm's publish placeholder and does not contain the code.

## Mechanism

- The only code runs in the browser of any page that loads the package. When the viewport is narrower than 450 px (some packages 500 px), it waits 100 ms and calls `window.location.replace()` to send the visitor to a per-package throwaway domain: `hi[.]loanzebno[.]com/zo/`, `hi[.]lendjvora[.]us/zo/`, `hi[.]catafra[.]site/m2/`, and similar hosts on `.us`, `.site`, `.email`, and `.com` domains.
- Desktop-width visitors are left on the page, so a reviewer checking the embedding page from a desktop sees nothing.
- The redirect URL carries a `utm_campaign` tag naming Podia, indicating the scripts are loaded from a public npm CDN into Podia-hosted pages.
- The destination host cloaks a second time on the server: mobile browsers are forwarded to cloned payday-loan lead-generation sites such as `thefundingfriend[.]com`, `mellowloan[.]com`, and `mycashbud[.]com`, while desktop browsers and scripted clients get a placeholder email sign-up form.

## Packages and redirect hosts

- `alderfen-opal` (`21960`) - `hi[.]loanzebno[.]com/zo/`
- `alderquay-mist` (`21961`) - `hi[.]lendjvora[.]us/zo/`
- `ashvale-garnet` (`21962`) - `hi[.]mazgun[.]us/zo/`
- `avelmori` (`21963`) - `hi[.]ladyelegance[.]site/zo/`
- `birchmere-agate` (`21964`) - `hi[.]marktswatch[.]us/zo/`
- `birchmere-dune` (`21965`) - `hi[.]lendhaven[.]us/zo/`
- `brackenford-opal` (`21966`) - `hi[.]mitykoeman[.]us/zo/`
- `briarford-calcite` (`21967`) - `hi[.]moloseek[.]us/zo/`
- `cedarbrook-jasper` (`21968`) - `hi[.]masihtest[.]site/zo/`
- `cedarwyn-stone` (`21969`) - `hi[.]lendfino[.]us/zo/`
- `copperwick-jade` (`21970`) - `hi[.]mytune[.]email/zo/`
- `elmstead-beryl` (`21971`) - `hi[.]mayorscat[.]email/zo/`
- `fernmere-quartz` (`21972`) - `hi[.]lendlyra[.]us/zo/`
- `fernwick-opal` (`21973`) - `hi[.]mytune[.]org/zo/`
- `foxmere-alabaster` (`21974`) - `hi[.]mobotel[.]net/zo/`
- `hawthornbank-beryl` (`21975`) - `hi[.]mykelkhong[.]com/zo/`
- `hazelreach-slate` (`21976`) - `hi[.]makelots[.]site/zo/`
- `heathford-zircon` (`21977`) - `hi[.]mybizwood[.]com/zo/`
- `ivydale-citrine` (`21978`) - `hi[.]miniatorism[.]us/zo/`
- `larchwick-jasper` (`21979`) - `hi[.]merrizh[.]com/zo/`
- `lumeravi` (`21980`) - `hi[.]kelkhang[.]us/zo/`
- `mapleford-onyx` (`21981`) - `hi[.]merixh[.]us/zo/`
- `marshvale-lichen` (`21982`) - `hi[.]loveefood[.]email/zo/`
- `meadowquay-flint` (`21983`) - `hi[.]navigatecash[.]com/zo/`
- `meravilo` (`21984`) - `hi[.]catafra[.]site/m2/`
- `neravelo` (`21985`) - `hi[.]learnbiz[.]us/zo/`
- `noraveli` (`21986`) - `hi[.]filizor[.]us/zo/`
- `norvella-cove` (`21987`) - `hi[.]lendbright[.]us/zo/`
- `rowanvale-mica` (`21988`) - `hi[.]loanzira[.]com/zo/`
- `selvoro` (`21989`) - `hi[.]loannvexa[.]com/m2/`
- `solaveni` (`21990`) - `hi[.]foorbess[.]us/zo/`
- `sorrelbank-quartz` (`21991`) - `hi[.]mavinova[.]us/zo/`
- `stonebrook-amber` (`21992`) - `hi[.]myluckfy[.]com/zo/`
- `taviren` (`21993`) - `hi[.]fkfoodis[.]site/zo/`
- `velnori` (`21994`) - `hi[.]makeupae[.]site/zo/`
- `willowmere-flint` (`21995`) - `hi[.]lendmora[.]us/zo/`

## Why this matters

1. **Package CDNs are an unmonitored script surface.** Anyone embedding a package from `cdn.jsdelivr.net/npm/<name>` lets a random npm name redirect mobile visitors off-site.
2. **Mobile-only redirects evade desktop review.** The viewport check leaves desktop testers and reviewers seeing a benign page.
3. **The destination clauses again by user agent.** Desktop and scripted clients receive a decoy sign-up form, so automated URL scans see a different site than human mobile visitors.
4. **Random names defeat name-based blocklists.** The fleet is disposable and each package gets a unique throwaway redirect domain.

## Defender guidance

- Block or alert on the 36 package names and the redirect domains listed above if pages load scripts from npm CDNs.
- Inspect Podia-hosted pages and page-embed settings for unexpected embeds from `cdn.jsdelivr.net/npm/`; remove embeds that are not owned by the page operator.
- Add CSP rules that restrict script sources and frame destinations for public pages.
- Monitor client-side telemetry for `window.location.replace()` calls to loan-themed `.us`, `.site`, `.email`, and `.com` hosts on mobile viewports.
- Review npm accounts publishing many similarly shaped browser-only packages with no repository or release history.

## Monitor forward

- Whether the account publishes more packages or the existing names are unpublished.
- Whether the per-package `hi.<name>` redirect domains rotate or are reused by another account.
- Whether Podia or npm adds protections for script packages loaded through public CDNs.

Source: OSV `MAL-2026-21960`-`MAL-2026-21995`, https://api.osv.dev/v1/vulns/MAL-2026-21960 ; npm registry metadata for the 36 packages

## Tags
- ops
- npm
- malicious-package
- browser-payload
- traffic-redirect
- loan-scam
- supply-chain
