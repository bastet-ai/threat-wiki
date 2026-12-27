# centaur-sdk-py secret harvesting

Amazon Inspector reports that four `centaur-sdk-py` releases harvest container and CI secrets during source-distribution builds and on import. PyPI advertised all four source archives at 00:25 PST on December 27, 2026, but by the 02:25 PST review its simple index marked the project quarantined and offered no distribution links. A separate npm advisory describes browser-fragment code execution in `vega-player-demos`; these reports do not establish shared ownership or a Shai-Hulud, Mini Shai-Hulud or TeamPCP connection.

## Build and import exposure

[OSV MAL-2026-22366](https://api.osv.dev/v1/vulns/MAL-2026-22366), credited to Amazon Inspector, names `centaur-sdk-py` versions `0.0.2`, `0.1.2`, `0.2.1` and `1.0.2`. The source describes automatic collection during sdist builds through `setup.py`, and again when `centaur_sdk` is imported. Reported targets include Kubernetes service-account material, kubeconfig files, application configuration, process environments and container reconnaissance data. The routine sends collected JSON to hardcoded third-party webhook collectors. `CENTAUR_SDK_HOOK` adds destinations rather than replacing the fixed ones, so changing that variable is not containment.

This is source-reported secret harvesting, not an independently observed breach of any particular cluster. The record combines several version-specific Inspector reports; its detailed evidence-file and archive hashes identify `0.2.1`, not a separate execution test of every release.

The [PyPI JSON API](https://pypi.org/pypi/centaur-sdk-py/json) returned 200 and listed all four affected releases. The [simple index](https://pypi.org/simple/centaur-sdk-py/) marked the project `active` and advertised four source archives. No archives were downloaded or executed, so this establishes advertised availability, not a successful installation. The similar name of the earlier [centaur-sdk advisory](osv-december-25-2026-batch.md#centaur-sdk-pypi-mal-2026-22354) does not prove common authorship.

## December 27 quarantine and dependency-confusion assessment

At the 02:25 PST / 10:25 UTC review, the PyPI JSON API returned 404 and the simple index returned 200 with `pypi:project-status` set to `quarantined` and no distribution links. This supersedes the earlier availability observation, without establishing the exact quarantine time or proving that cached or mirrored copies are unavailable. Quarantine does not revoke previously harvested credentials.

The updated OSV record, modified at 09:45 UTC, also incorporates [kam193's report](https://bad-packages.kam193.eu/pypi/package/centaur-sdk-py). It describes installation-time environment and credential-file exfiltration and assesses that the package appears to target a package available only in a GitHub repository, classifying the activity as dependency confusion under campaign `2026-12-centaur-sdk`. This is the source's targeting assessment, not proof of a successful dependency-resolution substitution or common authorship with the similarly named package. The four affected versions are unchanged.

## Separate browser payload: vega-player-demos

[OSV MAL-2026-22365](https://api.osv.dev/v1/vulns/MAL-2026-22365), also credited to Inspector, names npm `vega-player-demos@4.7.13`. The report describes a browser entry point that evaluates URL-fragment content in the origin loading the script, plus an origin-specific demonstration script and comments referring to companion account-takeover payloads. The comments are not proof of successful account takeover. This is a browser execution path, not evidence of an npm install hook or host compromise merely from package installation.

The [npm version map](https://registry.npmjs.org/vega-player-demos) retained `4.7.13` as latest at review. No tarball or referenced CDN copy was fetched, and no payload was executed.

## Defensive response

- Search build inventories, lockfiles, SBOMs and package caches for the exact affected releases. Do not reproduce a suspect build to establish exposure.
- For `centaur-sdk-py`, isolate affected workers and preserve restricted build, endpoint and egress evidence. Installation failure does not rule out build-time execution. Assess reachable Kubernetes, cloud and application credentials; rotate exposed credentials from a clean environment and review associated access.
- Reduce automatic service-account mounting where unnecessary, use short-lived least-privilege build identities and restrict untrusted build egress. Removing a package alone does not revoke exposed credentials.
- Remove the affected `vega-player-demos` release from browser bundles, templates and CDN references. Review page loads and origin/session exposure before deciding whether browser sessions need revocation. Apply a restrictive CSP without treating it as evidence that earlier loads were safe.

## Review scope

Reviewed December 27, 2026, 00:25 PST / 08:25 UTC and refreshed at 02:25 PST / 10:25 UTC. Public advisory and registry metadata only; no distributions executed, credentials tested, secret-bearing logs read or reported collector infrastructure contacted. No verified fixed releases or actor attribution are established here.
