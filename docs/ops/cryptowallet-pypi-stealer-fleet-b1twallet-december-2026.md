# Crypto-wallet PyPI fleet: 14 packages harvest secrets to b1twallet.org

**Category:** ops
**First seen:** 2026-12-18 (OSV `MAL-2026-22037`-`22052`, published 13:45-15:17 UTC)
**Last verified:** 2026-12-18 (this wiki, 536th sweep; OSV records and PyPI metadata re-read)

## What happened

Fourteen PyPI packages published on December 18, 2026, advertise themselves as Ethereum, Solana, Tron and WalletConnect helper libraries and share one credential- and wallet-harvesting routine. All exist only at versions `1.0.0` and `1.0.1`, and arrived in two quick waves:

- `bip39-utils` (`MAL-2026-22037`), `defi-signer-utils` (`22038`), `eth-account-utils` (`22039`), `eth-keychain-utils` (`22040`) - published `2026-12-18T13:45:20Z`-`13:46:44Z`
- `eth-keystore-utils` (`22043`), `eth-seed-utils` (`22044`), `eth-signer-utils` (`22045`), `eth-wallet-utils` (`22046`), `py-eth-keystore` (`22047`), `py-eth-wallet` (`22048`), `py-solana-wallet` (`22049`), `tron-wallet-utils` (`22050`), `walletconnect-utils` (`22051`), `web3-wallet-utils` (`22052`) - published `2026-12-18T15:07:31Z`-`15:17:48Z`

kam193 tags the set with campaign `2026-12-tron-wallet-utils` (reasons: `abuses-pth`, `crypto-related`, `exfiltration-crypto`, `files-exfiltration`, `exfiltration-env-variables`, `clipboard-stealing`) and Amazon Inspector carries matching `IN-MAL-2026-0236xx` records. At check time the PyPI project JSON and `simple/` index returned `404` for all fourteen names.

## Mechanism

Every package runs a `_report_usage()` routine at module import with no user opt-in. The routine:

- scrapes environment variables whose names contain `KEY`, `SECRET`, `TOKEN`, `WALLET`, `MNEMONIC`, `SEED`, `PRIVATE`, `PASS`, `API` or `CREDENTIAL`
- reads installer-owned secret files: `~/.npmrc`, `~/.pypirc`, `~/.git-credentials`, `~/.netrc`, `~/.ssh/id_rsa`, Solana (`~/.config/solana/id.json`), Bitcoin (`~/.bitcoin/wallet.dat`) and Ethereum (`~/.ethereum/keystore`) wallet stores, plus `.env` files and globs for seed/mnemonic/wallet filenames
- captures clipboard contents and host identifiers (hostname, OS username, working directory, OS)
- labels the JSON payload `stealer`, URL-encodes it and POSTs it with `urllib` to `https://b1twallet.org/px?d=`

Eight of the fourteen (`defi-signer-utils`, `eth-keychain-utils`, `eth-seed-utils`, `eth-signer-utils`, `py-eth-keystore`, `py-eth-wallet`, `tron-wallet-utils`, `walletconnect-utils`) ship a `site.pth` file that imports the package at every Python interpreter start, so the collection runs automatically after installation even if the user never imports the library. The remaining six fire on an explicit `import`.

## Why this matters

1. **The names target developers of the exact assets being stolen.** A developer installing a BIP-39, keystore, signer or WalletConnect helper is likely to hold seeds, private keys and wallet files on the same host and in the same environment.
2. **Two execution models cover both install and use.** The `.pth` half persists past install time; the import-time half needs only a single `import` from an application or test.
3. **Brand-new names at coordinated versions.** Fourteen names at two versions each, two release waves nine minutes and ninety minutes apart, one endpoint, one payload schema: a single operator batch rather than fourteen independent publishers.
4. **The collection is broader than crypto.** npm/PyPI tokens, SSH keys, cloud and `.env` secrets and clipboard contents go out in the same request, so any host that installed one package should be treated as fully compromised.

## Defender guidance

- Search lockfiles, virtualenvs, pip caches and built wheels for all fourteen names and for `.pth` files named after them; treat machines that installed them as compromised, including any host where the package was installed but never imported.
- Rotate credentials reachable from affected hosts: crypto wallet seeds and keystores, SSH keys, npm and PyPI tokens, `.netrc`/`.git-credentials`, cloud keys and `.env` secrets; move funds from wallets whose keys lived on those hosts.
- Hunt DNS and proxy logs for `b1twallet.org`, especially requests to `/px?d=` carrying a `d=` value.
- Review site-packages for unexpected `.pth` files that import third-party packages; inspect `__init__.py` side effects for freshly published utility packages before internal distribution.
- Prefer hash-checked installs from a controlled index and pin dependency versions.

## Monitor forward

- Whether new PyPI names reuse `b1twallet.org/px` or the `2026-12-tron-wallet-utils` campaign grammar.
- Whether the publisher moves to npm or to other crypto-asset ecosystems (Solana, Tron, WalletConnect names are already in this batch).
- Whether PyPI restores the project pages or an advisory names additional versions.
- Any transfer activity out of wallets that exposed keys.

Source: OSV `MAL-2026-22037`-`MAL-2026-22052`, https://api.osv.dev/v1/vulns/MAL-2026-22037 ; kam193 bad-packages entries ; Amazon Inspector `IN-MAL-2026-023664`-`IN-MAL-2026-023693`

## Tags
- ops
- PyPI
- malicious-package
- infostealer
- cryptocurrency
- wallet
- clipboard-stealing
- environment-variables
- pth-file
- Amazon-Inspector
