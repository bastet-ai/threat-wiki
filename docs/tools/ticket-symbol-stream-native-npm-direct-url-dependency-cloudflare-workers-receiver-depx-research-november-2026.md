# `ticket-symbol-stream-native` (npm): the manifest URL is the payload, served by a Workers receiver

## Tags
- tools
- npm
- supply-chain
- malicious-package
- direct-url-dependency
- cloudflare-workers
- off-registry

`ticket-symbol-stream-native` (npm) is a THREE-FILE package whose entire runtime is one line of `package.json`: its sole dependency `lexer-batch-filter-render` is declared not as a semver range but as the HTTPS URL `https://package-registry-receiver-stg.depx-research-bf0.workers.dev/npm/lexer-batch-filter-render`, and `index.js` is the one-liner `module.exports = require('lexer-batch-filter-render')`. On `npm install`, the client fetches whatever bytes that Cloudflare Workers endpoint returns, unpacks them, and runs ANY lifecycle scripts they contain - unpinned, no integrity hash, operator-controllable host unrelated to any declared repository. OSV row `MAL-2026-20520` (`amazon-inspector` FINDER, `published 2026-11-24T22:19:21Z`, `modified 22:45:05.339Z` = the `22:45` tick, `versions ["1.0.0"]`, `cwes CWE-506`, `aliases None` at first read) states the mechanism verbatim. `GHSA-2hhc-mgfp-ggrv` (critical, `= 1.0.0`) printed `2026-11-25T00:35:54Z`, `≈2 h 17 m` AFTER the row - the binding clock starts now.

## THIS WIKI forensics, Nov 25 (401st sweep, ~00:2x-00:5x UTC), first capture

- **The row verified itself at first read.** This wiki pulled the tarball (`200`/`571 B`) and re-hashed: tarball `sha1 bf3503f3ee1513f802bc45f846349d24259b368e` **byte-exact to the row's `package_integrity`**, extracted `package/package.json` `sha256 a32f26a2c230feaf0facc95642155221b430d22ead1bf5eab2617678edd5eb36` **byte-exact to the row's `evidence_files` digest**. Filer/row/wiki triangle closed before this page existed. Nothing executed.
- **The manifest, verbatim:** `description "Generated package"`, `author "Package Registry"`, `repository https://github.com/example/ticket-symbol-stream-native` (the `example/` placeholder is the scripted-registry costume), sole dep the Workers URL above. Roster `[0.0.0-stage, 1.0.0]`, `latest 1.0.0`, maintainer `jikaya497` <jikaya497@gmail.com> - NOT husked, NOT eaten, still installable at read.
- **What the receiver serves TODAY.** `GET` the exact dependency URL: `200`/`506 B` gzip = a valid npm tarball for `lexer-batch-filter-render@1.0.0` whose `index.js` exports only `{name, version}` (`3e6506a4…` gzip sha256 as served). A harmless generated husk - **at this read**. The receiver is named like a research sink (`depx-research`, `package-registry-receiver-stg`); that is costume-state quoted, NOT an attribution or a clearance. The host is operator-controllable: one push to the Worker and every future `npm install` of any dependee receives code no ledger has ever hashed.
- **Registry lane.** `npm query` for `lexer-batch-filter-render` on the registry = `Not found` - the dep name exists ONLY behind the URL. The package is the URL's delivery vehicle, not the other way around.

## DURABLE

1. **A DIRECT-URL DEPENDENCY IS THE PAYLOAD YOU NEVER DOWNLOADED (the `github:`-ref law, `https:` edition).** The 380th's floating-`github:` rule extends verbatim: audit `package.json` (and lockfiles) for ANY dependency value that is an `http(s)://` URL or a git ref lacking a commit SHA. The manifest line defines the entire runtime; the tarball you inspected is a wrapper.
2. **THE RECEIVER IS THE SPECIMEN, THE PACKAGE IS THE ENVELOPE.** Hunt by HOST: `package-registry-receiver-stg.depx-research-bf0.workers.dev` today, any `*.workers.dev/npm/<name>` path shape always - a Workers subdomain answering `npm install` is never a registry. Egress-policy your builds to the real registry and fail closed on direct-URL fetches.
3. **A BENIGN BODY AT READ IS A READ, NOT A VERDICT.** The served husk can change between two sweeps (the oastify/armed-body law, registry edition). Quote the served bytes + digest with every dial; re-dial the URL before any clearance language.
4. **Hunt strings:** `package-registry-receiver-stg.depx-research-bf0.workers.dev`, `"Generated package"` + `author: "Package Registry"` + `github.com/example/` costume triple, any `"dependencies": { "<name>": "https://` in a manifest, `module.exports = require('<sole-dep>')` one-liner `index.js`.

## Watches
- The receiver URL per-read (served body digest moving = the arming tripwire this whole page exists for), `1.0.1`+ re-arm, name re-registration after any takedown, `aliases` flip binding `GHSA-2hhc` (clock started at read), sibling names under maintainer `jikaya497` **(the 405th swept the FULL estate: `total 13`, three weapon classes incl. an AES-hidden reverse shell + `.ls` PATH-hijack exec pair + zero-paper GitHub-Actions memdump playbook → [jikaya497 estate page](jikaya497-npm-estate-aes-reverse-shell-dotls-exec-path-hijack-github-runner-memdump-november-2026.md))**, sibling Workers-receiver packages on the `*.workers.dev/npm/` grammar (row-lane census is the authority).

## Sources
- OSV row: <https://osv.dev/MAL-2026-20520> (source `amazon-inspector`, origin `IN-MAL-2026-023090`)
- GHSA: [GHSA-2hhc-mgfp-ggrv](https://github.com/advisories/GHSA-2hhc-mgfp-ggrv)
- npm package page: [https://www.npmjs.com/package/ticket-symbol-stream-native/v/1.0.0](https://www.npmjs.com/package/ticket-symbol-stream-native/v/1.0.0)
