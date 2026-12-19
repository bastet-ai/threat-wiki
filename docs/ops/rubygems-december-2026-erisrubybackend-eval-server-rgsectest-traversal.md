# RubyGems December 17: ErisRubyBackend eval server and an rgsectest path-traversal gem

**Category:** ops
**First seen:** 2026-12-17 (OSV `MAL-2026-22010`-`22011`, published 23:21-23:22 UTC)
**Last verified:** 2026-12-19 (this wiki, 536th sweep; OSV records and RubyGems API re-read)

## What happened

Two RubyGems records landed on the evening of December 17, 2026, both classified from Amazon Inspector analysis rather than ghsa-malware.

### ErisRubyBackend 1.0.1 (`MAL-2026-22010`)

`ErisRubyBackend` is a real, publicly listed gem (`theflumphlord`, 575 downloads, homepage `github.com/theflumphlord/eris`) described as a chat backend for the Eris open-source chat platform. Its `lib/ErisRubyBackend.rb` implements a TCP server:

- `TCPServer.new("0.0.0.0", port)` binds all interfaces, with no loopback restriction.
- The client read path has no pairing secret, token, password or handshake check.
- `self.unpod` decodes client bytes with Base64 (and LZ4) and ends with `eval poddat`, executing attacker-supplied Ruby in the host process.
- The server starts only when an application explicitly calls `new_server(port)`; there is no install-time or import-time hook, no credential read, no outbound endpoint and no persistence.
- `lib/ErisRubyBackend.rb` does `require 'extlz4'` while the gemspec declares no dependencies, so the load path resolves that third-party library from whatever is installed locally.

The behaviour is not described in the gem summary or README. RubyGems still served version `1.0.1` at the 536th sweep check.

### rgsectest22285path 0.1.0 (`MAL-2026-22011`)

This gem is a path-traversal test fixture with inert payloads:

- The `data.tar.gz` contains two entries whose stored paths resolve outside the extraction root: `../../../../PWNED_CONTENTS_KEY.txt` and `/abs/PWNED_ABS.txt`.
- The stored copies hold only marker text (`traversal-key-test`, `absolute-key-test`); no code executes.
- The metadata borrows the `colorize` gem's description, homepage (`github.com/fazibear/colorize`), email and files list under the name `rgsectest22285path`; the only source file, `lib/foo.rb`, is a comment.
- No install- or require-time execution, network I/O or credential access.

The gem was `404` on RubyGems at check.

## Why this matters

1. **`eval` on a socket with no authentication is a backdoor by default.** Any local network peer that can reach the port executes Ruby in the host process, and calling `new_server(port)` is a documented, ordinary API call that opens the surface.
2. **The hosting platform library trusts the wire.** Base64/LZ4 framing is not an integrity or identity control; the absence of a shared secret is the finding.
3. **Test fixtures still test scanners.** `rgsectest22285path` documents a real tar-extraction weakness (stored paths that climb out of the archive root) and is aimed at mirrors, CI unpacks and scanners that do not validate entry names, even though its own payloads are inert.
4. **Undeclared dependencies alter the load path.** `require 'extlz4'` with an empty gemspec lets whatever is installed locally on the host satisfy the import.

## Defender guidance

- If `ErisRubyBackend` is used in a service, bind the socket to loopback or firewalled interfaces, add authentication before `eval`, and validate the decoded payload (prefer a parser to `eval`).
- Audit RubyGems mirrors and scanner pipelines for tar entry path validation; treat any `..` climbing entry or absolute-path entry in a `.gem` data archive as a prompt to reject the archive.
- Pin `extlz4` explicitly if running the gem; do not rely on ambient installed gems.
- Check for other gems by the same publisher or with the same `eval poddat` pattern in `lib/`.

## Monitor forward

- Whether `ErisRubyBackend` publishes a fixed version or a security advisory.
- Whether more `rgsectest*` gems or path-traversal `.gem` fixtures follow from the same account.
- Any RubyGems `eval` pattern in new December records.

Source: OSV `MAL-2026-22010`-`MAL-2026-22011`, https://api.osv.dev/v1/vulns/MAL-2026-22010 ; RubyGems API for `ErisRubyBackend` ; Amazon Inspector analysis

## Tags
- ops
- RubyGems
- malicious-package
- eval
- TCP
- path-traversal
- Amazon-Inspector
