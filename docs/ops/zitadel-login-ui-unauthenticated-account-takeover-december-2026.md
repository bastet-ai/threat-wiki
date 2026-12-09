# ZITADEL Login V1/V2 unauthenticated account takeover (December 2026)

ZITADEL published three advisories on December 9, 2026 (all `2026-12-09T19:50-19:51Z`), covering its hosted Login V1 and Login V2 UI flows. Two are critical and both are unauthenticated account-takeover classes; the third is a low-severity SSRF in organization-domain verification.

## GHSA-45f2-5q3r-xgg6 (critical, CVE-2026-110796): passkey enrollment on Login V1 and Login V2

ZITADEL's hosted login UIs allowed an unauthenticated attacker who knows only a victim's login name to register an attacker-controlled passkey (or other authenticator) on the victim's account, then complete login as that user. Enrollment was accepted on an identify-only login session/request, after the username was submitted but before any password or other primary factor was verified. An attacker who knows a valid login name can take over the corresponding account without knowing the password, using an existing passkey, completing MFA, or interacting with the victim. Affects Login V2 and legacy Login V1 (OIDC/SAML); existing passwords or second factors on the account do not prevent enrollment of the additional attacker-controlled authenticator. Legitimate passkey registration via emailed init/registration codes is unaffected in intent. Affected: 4.x `4.0.0` through `4.16.1` (and the corresponding v2.20.0 range `>= 1.80.0-v2.20.0.20250304110930-0c87a96e2c35, < 1.80.0-v2.20.0.20260729034556-6fa5c0e66275`).

## GHSA-738m-7888-jfv8 (critical, CVE-2026-110801): forged external IdP callback in Login V1

ZITADEL's hosted Login V1 UI allowed an unauthenticated attacker to create a user account bound to an arbitrary external identity provider (IdP) identity without completing authentication at that IdP. By submitting forged identity fields to the "external account not found" registration endpoint, an attacker could pre-create an account for a victim's public external user ID (e.g. a GitHub numeric user id). The victim's later genuine "Sign in with ..." then logged into that pre-created account. Affects Login V1 only (OIDC/SAML) with at least one external IdP that allows manual account creation. Login V2 uses a cryptographically bound IdP intent and is not affected by this one. Affected: same v2.20.0 range `>= 1.80.0-v2.20.0.20250304110930-0c87a96e2c35, < 1.80.0-v2.20.0.20260729035040-a17af0fe934f`.

## GHSA-93hm-8q29-c8cr (low, CVE-2026-110800): SSRF in Organization Domain HTTP Verification

Organization domain HTTP verification was not routed through the protected HTTP client introduced in GHSA-29jh-8cfq-rr8x. The challenge fetch used Go's default `http.Get`, bypassing the internal denylist and related hardening (DNS rebinding protection before dial, redirect denylist checks, HTTPS-to-HTTP downgrade prevention, redirect limits, timeout, and max response body size). An attacker can supply an organization-controlled domain, including one that redirects to loopback addresses, internal IPs, or cloud link-local addresses, and can gather internal network architecture details, scan internal ports, or interact with unauthorized internal services and infrastructure. Affected: `< 1.80.0-v2.20.0.20260729034627-fe935d91b87d`.

## Defensive posture

- Rotate/re-enroll passkeys for accounts in the affected range; treat any passkey enrolled via Login V1/V2 identify-only flows as untrusted until re-verified.
- For Login V1 deployments with external IdPs allowing manual account creation, audit external-account registrations for pre-hijacking (attacker-created accounts bound to known public external user IDs).
- Update ZITADEL to the fixed v2.20.0 build (`>= 1.80.0-v2.20.0.20260729034556-6fa5c0e66275` for the passkey issue, `>= 1.80.0-v2.20.0.20260729035040-a17af0fe934f` for the IdP callback, `>= 1.80.0-v2.20.0.20260729034627-fe935d91b87d` for the SSRF).
- The SSRF is low severity but the same class as the 2026-07 GHSA-29jh-8cfq-rr8x hardening; verify the protected HTTP client is in use for all organization-domain challenge fetches.

## Sources
- GitHub Security Advisory GHSA-45f2-5q3r-xgg6 (CVE-2026-110796)
- GitHub Security Advisory GHSA-738m-7888-jfv8 (CVE-2026-110801)
- GitHub Security Advisory GHSA-93hm-8q29-c8cr (CVE-2026-110800)
