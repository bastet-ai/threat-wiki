# CISA KEV November 23, 2026: MONAI Label file write and N-able MailAssure SSRF

CISA broke a fifty-two-reading KEV hold and stamped two additions dated 2026-11-23, both due 2026-11-26: **Project MONAI MONAI Label path traversal `CVE-2026-133968`** and **N-able MailAssure (SpamExperts) SSRF `CVE-2026-134624`**. This wiki re-pulled the catalog JSON directly: `catalogVersion 2026.11.23`, `count 1,792` (was `1,790` at the 386th sweep ~18:4x UTC), sorted-`cveID` newline-join hash **`0d293b4c`** (the carried `608cc33e` is dead). The 52nd-reading hold recorded the version bump to `2026.11.23` while the ID set still hashed `608cc33e`; the set moved inside the hour = **the version string and the set can disagree in BOTH directions - hash the set, never the version, every sweep** (the date-only-bump law re-attested in the opposite direction).

## CVE-2026-133968 - MONAI Label path traversal to arbitrary file write (due 11-26)

- Advisory `GHSA-qc22-rmgc-vg94` (Project-MONAI/MONAILabel, published Nov-18, originally reported by AWS VDP via `GHSA-cxx7-378q-5622` in the MONAI repo): the `PUT /datastore/image` endpoint takes a caller-controlled `image` query parameter used as the image ID **without validation**; `LocalDatastore.add_image()` joins it onto the datastore directory and writes the uploaded file with `shutil.copy()` - `../../../tmp/x` writes ANYWHERE the process can write. `PUT /datastore/label` builds its destination the same way (image ID + label tag).
- **Authentication is DISABLED by default** (`MONAI_LABEL_AUTH_ENABLE=False`): in the default configuration any network client that can reach the server exploits it unauthenticated; with auth on, the `ANNOTATOR` role suffices.
- Arbitrary file write is stated to reach RCE (overwrite application code, `~/.ssh/authorized_keys`, cron) or DoS (overwrite config).
- Affected `<= 0.8.5`; fixed `0.8.6` - release published `2026-11-22T01:29:24Z`, **KEV'd the next day**. The patch (`#1915`) resolves and rejects paths outside the datastore image/labels directories and basenames the image ID with `400` for empty/dot IDs.
- **The KEV stamp landed one day after the fix release**: patch-now is the whole story; if you ran default-config MONAI Label exposed, treat as compromised surface (hunt `authorized_keys`/cron/code writes under the service user's write scope), not just unpatched.

## CVE-2026-134624 - N-able MailAssure (SpamExperts) SSRF (due 11-26)

- Vendor advisory (N-able, `me.n-able.com/s/security-advisory/aArVy0000002mrlKAA`): the **LDAP synchronisation connection check performed when a relay is configured** did not restrict its destination; an authenticated API user can make the server connect to arbitrary internal hosts/ports, map which answer, and send crafted data to internal services. CWE-918, CVSS 4.0 `9.3` (`PR:H`, VC/VI + SC/SI all High = the sub-system impact is the headline - the hosted platform is the target).
- Affected `< 20261121.1943`, fixed in build `20261121.1943`.
- **THE FINDING IS THE PROVENANCE: N-able disclosed this flaw as discovered DURING ITS INVESTIGATION OF THE Mail Assure / SpamExperts Hosted Cloud breach** that took the dashboard/API offline the prior week (vendor statements: exploitation confined to a single hosted server, no further malicious activity since remediation; email delivery unaffected throughout). N-able has not stated the SSRF was the initial access vector.
- DURABLE: a KEV stamp on a bug found during a live breach investigation is CISA confirming the intruder's toolkit, not just a bug class - if you run SpamExperts **Local Cloud** on your own hardware, confirm build `20261121.1943` yourself (vendor incident statements cover Hosted Cloud only, Local Cloud updates weekly).

## Envelope (387th sweep, Nov 23 ~20:3x-20:5x UTC)

- KEV greps `0` for: `monai`, `mailassure`, `spamexperts` (the two additions ARE the catalog delta), plus the standing set incl `caspian`, `201.79.44.36`, `torchserve`, `oc-agent`/`oc-cip`/`oc-ecm`/`oc-pdc`/`oc-pico`, `structureit`, `qdore`, `dinocode`, `ugent`, `devready` - malware-lane names remain KEV-free.
- KEV dateAdded census at read: `2026-11-23` ×2 (this page), `2026-11-20` ×4 (the Armory-Castle vCenter batch), `2026-11-18` ×4 (LiteLLM/Axis/REDCap/Synology) - both carried pages still the freshest on-wiki KEV analyses before this one.

→ [387th sweep stream](../ops/algamil7x-npm-dns-exfil-recon-cluster-september-2026.md#november-23-three-hundred-and-eighty-seventh-sweep)
