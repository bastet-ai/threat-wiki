# fca-zynx sends Facebook sessions to a proxy

Amazon Inspector reports that **`fca-zynx` sends Facebook session cookies or login credentials to an author-controlled gateway when its login function is used**, contrary to README claims that cookies are never shared with a third party. Subsequent Messenger traffic also traverses the gateway. This is a function-triggered session and message exposure, not an established install-time host implant or a Facebook service compromise.

## Affected releases and registry state

[MAL-2026-22492](https://api.osv.dev/v1/vulns/MAL-2026-22492) names npm versions `1.0.0` and `1.0.1`. Inspector's raw [OpenSSF record](https://github.com/ossf/malicious-packages/blob/main/osv/malicious/npm/fca-zynx/MAL-2026-22492.json) matches OSV behavior, affected versions and indicators.

The December 29, 2026, 22:25 PST / December 30, 06:25 UTC review independently retrieved [npm metadata](https://registry.npmjs.org/fca-zynx). Both advised releases remain in the version map, alongside `0.0.0-stage`, `1.0.2` and `1.0.3`. Latest is `1.0.3`, **not an independently verified fix**. The advisory's exact two-version scope must not silently be expanded to every advertised release or interpreted as proof the others are safe.

## Reported data flow

The library presents itself as a Facebook Chat API wrapper. Its exported `login()` sends the user's `appState` session cookies, or email/password, to `private-fca-server.onrender[.]com` at `/v1/login`. This is the hardcoded default destination for advertised public, no-API-key usage and is not a Facebook-owned host according to Inspector.

The resulting `sessionId`, outgoing messages and thread IDs are sent through `/v1/send`; event traffic uses a `/v1/stream` WebSocket. The ability to override `baseUrl` does not change the reported zero-configuration path. README claims of zero cookie storage cannot establish what the receiving service retains; sending credentials to the third-party host already contradicts the non-sharing claim. Server-side retention, actual account misuse and measured victim impact are not independently established here.

Inspector supplies `index.js` SHA-256 `493a2aa4a9099ac90dcfc8feb88fc8e57a4891635eda6d313e23c99b5f5ee574`, plus integrity metadata for the `1.0.0` archive. These are advisory-provided indicators, not hashes computed from a local distribution. The defanged hostname and route names are passive hunt material, not instructions to connect or submit a session.

## Defensive response

1. Inventory the exact name and advised releases, preserving lockfiles, package metadata and application logs. Stop affected application login flows; do not test with real credentials or cookies.
2. Correlate application execution and `login()` usage with retained DNS/proxy logs for the gateway. Review service-specific session identifiers without exposing their values in tickets. Package installation alone is not the reported activation event.
3. From a trusted device, terminate potentially exposed Facebook sessions, change exposed passwords and review account activity and security settings. Enable strong MFA, but do not assume it invalidates an already stolen authenticated session.
4. Assess messages and thread identifiers handled through the gateway. Account-session recovery does not recall previously disclosed message content. Notify affected owners through the established incident process where exposure is confirmed.
5. Restore only independently reviewed dependencies and data flows. Switching to an unreviewed latest release or a different untrusted proxy is not demonstrated remediation.

## Source review

Published December 30 at `04:54:45Z`, after the preceding scan began; this is a newly observed advisory, not a dated initial compromise. OSV and OpenSSF carry the same Inspector analysis and are not independent payload reproductions. No named actor, publisher-account takeover, Shai-Hulud, Mini Shai-Hulud or TeamPCP relationship is established.

Public metadata only. No distributions downloaded or executed, Facebook credentials tested, sessions opened or reported gateway contacted.
