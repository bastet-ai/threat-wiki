# pyxcp trusted-publishing compromise

Socket's December 23 investigation identifies malicious `pyxcp` releases
0.31.1 and 0.31.2, published December 9 and subsequently removed. Version
0.31.0 was unaffected.

## Exposure and trust boundary

The import-triggered native launcher and downloader were both present on
Linux. Windows wheels lacked the helper, preventing completion of that chain.
OIDC publishing accepted pushes to `master` or `develop` without a release-tag
restriction or environment approval. Valid attestations therefore accompanied
malicious releases.

The investigation also found identical Windows release-asset malware across
24 maintainer repositories. That distribution route is distinct from the
incomplete Windows wheel chain; attribution between activity waves is uncertain.

## Defensive response

Quarantine affected cache entries. Review runner and developer exposure, protect
publishing branches, and require release approvals rather than trusting an
attestation alone.

## Source

[Socket investigation](https://socket.dev/blog/pyxcp-compromise).

## Review note

Added December 25 UTC (December 24 PST); retrospective reporting, not a new
December 25 package release.
