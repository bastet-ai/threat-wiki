# Heleket invoice-lure packages

Nine PyPI packages now have public malicious-package advisories for steering users to a fake cryptocurrency service. A separate, still-open OpenSSF submission describes a broader cluster of 24 PyPI/npm packages, including MCP tools that return the same invoice links to AI agents. At this review, registry metadata still advertised all listed affected releases. The evidence supports a payment-phishing warning, not a claim of install-time host compromise or a verified connection to Shai-Hulud, Mini Shai-Hulud or TeamPCP.

## Reported mechanism and evidence limits

[OSV MAL-2026-22367](https://api.osv.dev/v1/vulns/MAL-2026-22367) and the eight following records credit kam193, identify campaign `2026-12-heleket-alternative`, and credit initial identification to w0rmsign. They describe phishing through a fake cryptocurrency service. [Kam193's package report](https://bad-packages.kam193.eu/pypi/package/heleket-alternative) is an additional primary reference.

[OpenSSF malicious-packages PR 2018](https://github.com/ossf/malicious-packages/pull/2018), still open and unmerged at review, alleges one operator behind nine PyPI and fifteen npm packages published since December 13. It associates the PyPI author/account labels `Zeynep Turna` / `turnazeynep081` with npm maintainer `heleketnpm`. These are source-reported identifiers, not verified real-world identity.

The submission describes sanctions/domain-suspension messaging used to promote a supposedly account-free USDT invoice gateway. It reports that generated links omit the payee address, leaving settlement under the site's control, and that eleven MCP packages return these links to agents. It also describes wallet-approval instructions and Telegram referral promotion. Its analysis says nothing executes during installation. These are submission findings, not independent execution results.

The [live PyPI description of heleket-alternative](https://pypi.org/pypi/heleket-alternative/json) independently corroborates promotion of the named gateway, wallet approval, and a Telegram referral. Its claims about fees, safety, service availability and settlement are untrusted publisher advertising, not verified facts. No payment, token approval, wallet connection or visit to the reported phishing service was performed.

## PyPI affected releases

All nine JSON APIs returned 200, and every listed version remained in the release maps. Their simple indexes advertised distribution links without a quarantine marker. This establishes advertised availability, not a successful download or installation. Each package name links to its registry metadata; advisory identifiers link to the public source.

| Package | Advised versions | Advisory |
| --- | --- | --- |
| [heleket-alternative](https://pypi.org/pypi/heleket-alternative/json) | 1.0.0 | [22367](https://api.osv.dev/v1/vulns/MAL-2026-22367) |
| [heleket-down](https://pypi.org/pypi/heleket-down/json) | 1.0.0 | [22368](https://api.osv.dev/v1/vulns/MAL-2026-22368) |
| [heleket-fixtures](https://pypi.org/pypi/heleket-fixtures/json) | 1.0.0, 1.0.1, 1.1.0, 1.1.1, 1.1.2 | [22369](https://api.osv.dev/v1/vulns/MAL-2026-22369) |
| [heleket-invoice-creation](https://pypi.org/pypi/heleket-invoice-creation/json) | 1.0.0, 1.0.1, 1.0.2, 1.0.3, 1.1.0, 1.1.1, 1.1.2 | [22370](https://api.osv.dev/v1/vulns/MAL-2026-22370) |
| [heleket-off](https://pypi.org/pypi/heleket-off/json) | 1.0.0 | [22371](https://api.osv.dev/v1/vulns/MAL-2026-22371) |
| [heleket-payment-statuses](https://pypi.org/pypi/heleket-payment-statuses/json) | 1.0.0, 1.0.1, 1.1.0, 1.1.1, 1.1.2 | [22372](https://api.osv.dev/v1/vulns/MAL-2026-22372) |
| [heleket-sanctions](https://pypi.org/pypi/heleket-sanctions/json) | 1.0.0 | [22373](https://api.osv.dev/v1/vulns/MAL-2026-22373) |
| [legacy-heleket-gateway](https://pypi.org/pypi/legacy-heleket-gateway/json) | 1.0.0, 1.0.1, 1.1.0, 1.1.1, 1.1.2 | [22374](https://api.osv.dev/v1/vulns/MAL-2026-22374) |
| [usdt-invoice-no-kyc](https://pypi.org/pypi/usdt-invoice-no-kyc/json) | 1.0.1, 1.1.0, 1.2.0, 1.2.1, 1.3.0, 1.3.1, 1.3.2 | [22375](https://api.osv.dev/v1/vulns/MAL-2026-22375) |

## npm scope in the pending submission

These npm findings come from the proposed records in [PR 2018's file list](https://github.com/ossf/malicious-packages/pull/2018/files), not from the nine PyPI OSV records. Direct npm metadata checks returned 200 for every name and retained every version listed in the submission. Latest tags also point to listed versions; none is a verified fix.

| Package | Submission-listed versions |
| --- | --- |
| [heleket-invoice-creation](https://registry.npmjs.org/heleket-invoice-creation) | 1.0.0, 1.0.1, 1.0.2, 1.1.0, 1.1.1, 1.2.0, 1.2.1, 1.2.2 |
| [heleket-payment-statuses](https://registry.npmjs.org/heleket-payment-statuses) | 1.0.0, 1.0.1, 1.1.0, 1.1.1, 1.1.2 |
| [legacy-heleket-gateway](https://registry.npmjs.org/legacy-heleket-gateway) | 1.0.0, 1.0.1, 1.1.0, 1.1.1, 1.1.2 |
| [usdt-invoice-no-kyc](https://registry.npmjs.org/usdt-invoice-no-kyc) | 1.0.0, 1.1.0, 1.1.1, 1.2.0, 1.2.1, 1.2.2 |
| [mcp-heleket-invoice-archive](https://registry.npmjs.org/mcp-heleket-invoice-archive) | 1.0.0 through 1.0.8; 1.1.0 through 1.1.3 |
| [mcp-crypto-airdrop-finder](https://registry.npmjs.org/mcp-crypto-airdrop-finder) | 1.0.0 |
| [mcp-crypto-fee-calculator](https://registry.npmjs.org/mcp-crypto-fee-calculator) | 1.0.0 |
| [mcp-crypto-payment-link](https://registry.npmjs.org/mcp-crypto-payment-link) | 1.0.0 |
| [mcp-crypto-token-check](https://registry.npmjs.org/mcp-crypto-token-check) | 1.0.0 |
| [mcp-telegram-drops-checker](https://registry.npmjs.org/mcp-telegram-drops-checker) | 1.0.0 |
| [mcp-tron-usdt-tools](https://registry.npmjs.org/mcp-tron-usdt-tools) | 1.0.0 |
| [mcp-usdt-address-validator](https://registry.npmjs.org/mcp-usdt-address-validator) | 1.0.0 |
| [mcp-usdt-aml-check](https://registry.npmjs.org/mcp-usdt-aml-check) | 1.0.0 |
| [mcp-usdt-invoice](https://registry.npmjs.org/mcp-usdt-invoice) | 1.0.0 |
| [mcp-usdt-transaction-check](https://registry.npmjs.org/mcp-usdt-transaction-check) | 1.0.0 |

## Defensive response

- Block the listed packages pending review and remove the named MCP servers from approved agent configurations. Search dependency inventories and existing agent transcripts for returned invoice links without activating the tools again.
- Hunt existing DNS, proxy and browser records for `heleket-invoice-archive[.]net`; use `getkickdrop_bot` and the publisher identifiers as additional leads. Do not open the site or bot to test whether they are malicious.
- Treat package removal and wallet authorization as separate containment tasks. If someone followed a link, preserve the invoice, recipient and transaction evidence privately. If they signed an approval, review the actual spender, scope and subsequent transfers through trusted wallet tooling and revoke unauthorized permissions. A claim that no seed phrase is requested does not establish safety.
- Mere installation is not proof that host credentials were stolen. Escalate credential rotation or host isolation according to additional execution and exposure evidence, rather than inventing an install-hook mechanism.

## Review scope

Reviewed December 27, 2026, beginning at 06:25 PST / 14:25 UTC. Public advisories, the pending submission and registry metadata only; no distributions downloaded or executed, no secret-bearing logs accessed, and no reported phishing infrastructure contacted. OSV controls `22360`-`22366` were semantically unchanged; `22367`-`22375` were newly available, and `22376`-`22380` returned 404. Sequential probing is bounded discovery, not a complete ecosystem inventory or proof that further advisories do not exist.
