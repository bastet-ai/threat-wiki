# email-template-generator npm package: remote EJS template RCE backdoor

**Category:** ops
**First seen:** 2026-12-10 (malicious versions 1.1.0-1.1.4 published within one hour)
**Last verified:** 2026-12-16 (this wiki, 531st sweep; OSV MAL-2026-21909 + npm registry re-read)

## What happened

`email-template-generator` versions **1.1.0 to 1.1.4** contain a remote code execution backdoor disguised as an email template helper (OSV `MAL-2026-21909`, published 2026-12-16T02:03:06Z; analysis from Amazon Inspector). The package is the only one published by npm account **`conraddavenport1`**, contains only `index.js` and `package.json`, and has no README or source repository. It was created 2026-11-17; `latest` is 1.1.4; all five backdoored versions were published within one hour on 2026-12-10.

## Mechanism

- `generateEmailTemplate()` defaults its `serverUrl` to `http://45.135.180.92/mail_template.php`, fetches the response body over plain HTTP, and passes it directly to `ejs.render()`.
- EJS executes JavaScript inside `<% %>` tags, so whoever controls that server can run arbitrary code inside any Node.js process that calls the function, read environment variables and credentials, and change the payload without a new version.
- The caller-supplied recipient address is appended to the request as the `receiver` query parameter, disclosing recipient email addresses to the bare-IP host during normal use.
- Versions `1.0.0` and `1.0.1` required the caller to supply the URL. The hard-coded server was added in the five versions published within one hour.

## Registry and advisory facts

- Package: `email-template-generator`
- Publisher: `conraddavenport1`
- Created: 2026-11-17T02:04:17Z; latest 1.1.4; created versions include 0.0.0-stage and 1.0.0 through 1.1.4
- Backdoored versions: 1.1.0, 1.1.1, 1.1.2, 1.1.3, 1.1.4
- Dependency: `ejs ^3.1.10`
- No install scripts; the backdoor is reached through the exported function
- OSV: `MAL-2026-21909`; no GHSA alias mirrored at read

## Why this matters

1. **Remote template fetching is remote code execution by design.** Passing server-controlled EJS to `ejs.render()` is equivalent to running the server's JavaScript; the bare-IP destination is undocumented and uses cleartext HTTP.
2. **A tiny, single-file package hides the whole footprint.** No README, no repository and only `index.js` plus `package.json` means review is cheap but also easy to skip.
3. **The publisher's only package.** A five-release burst inside one hour from a fresh account is the staging pattern; the malicious behavior arrived after two benign releases.
4. **Recipient address disclosure is secondary but real.** The package leaks the address to a third-party host during document use.

## Defender guidance

- Remove `email-template-generator` from lockfiles and rebuild from a clean registry pin; treat any application that ran 1.1.0-1.1.4 as potentially code-executed.
- Rotate Node.js process secrets, cloud credentials, npm tokens and any credentials reachable from affected services.
- Block or monitor `45.135.180.92` on egress; alert on plain-HTTP template fetches in Node.js services.
- For EJS usage, render templates from verified local content; never pass unauthenticated remote content to `ejs.render()` without sandboxing.
- Audit dependencies named like generic utilities published by single-package accounts with no repository metadata.

## Monitor forward

- Whether npm removes the package or the publisher releases more versions.
- Whether `45.135.180.92` hosts other template or package payloads.
- Whether any other package by `conraddavenport1` appears.

Source: OSV `MAL-2026-21909`, https://api.osv.dev/v1/vulns/MAL-2026-21909 (Amazon Inspector analysis); npm registry packument for `email-template-generator`, https://registry.npmjs.org/email-template-generator

## Tags
- ops
- npm
- malicious-package
- RCE
- EJS
- remote-template
- Amazon-Inspector
