# CryRaster npm cluster: SVG logo hides 64 MB installer and CryBound RAT

**Category:** ops
**First seen:** 2026-12-18 (OSV `MAL-2026-22071`-`22073`; SafeDep blog Dec 18)
**Last verified:** 2026-12-18 (this wiki, 536th sweep; OSV records and SafeDep report re-read)

## What happened

On December 18, 2026, a new npm account (`lofy0001`, email `zenite.bondes_4q@icloud.com`) published a Windows malware kit split across three packages in a five-minute window:

- `raster-svg@1.0.0` (`MAL-2026-22073`, published `03:57Z`, 86 MB) - carrier: `assets/brand.svg`, a 256x256 logo of 734 bytes with an 86 MB base64 block in `<metadata id="raster-payload" data-cipher="aes-256-gcm" data-codec="brotli">`
- `raster-decode@1.0.0` (`MAL-2026-22071`, published `03:56Z`, 7.6 KB) - decoder with the hard-coded AES-256-GCM key `35a7f15a14d9b3898a24ae8662f648050e60ed14abf9d8e5eb07b4e6c1e677a5`; writes the decrypted, Brotli-compressed 64,269,496-byte PE installer and triggers it
- `raster-run@0.0.0-stage` (`MAL-2026-22072`, published `03:54Z`, 332 B) - launcher still held in npm staged publishing, private until the publisher approves it

All three started as `0.0.0-stage` placeholders. The publisher approved `raster-decode` and `raster-svg` about four minutes later; `raster-run` remains a public stub (`stub: true`) whose contents the publisher can release at any time. The two public packages run nothing on their own: `raster-svg` ships a file and `raster-decode` decrypts a buffer; neither has install scripts, network calls or process launches. SafeDep tracked the campaign as **CryRaster** and identified the payload as a build of **CryBound**, a remote access trojan sold as a service.

## Mechanism

1. **The installer.** The decrypted PE is a Nullsoft (NSIS) 3.04 electron-builder installer: company `Secure Systems`, product `System Update Utility`, version `1.4.2`, files built `02:23:28Z` on December 18 - about 90 minutes before the first npm upload. Its Authenticode chain claims `CN=Microsoft Corporation` issued by `CN=DigiCert Assured ID CA-1`, both certificates created December 7, 2026.
2. **Stage 1 - Electron loader.** `$PLUGINSDIR/app-64.7z` contains an Electron app whose `app.asar` holds `lib/app.js` (obfuscated loader) and `lib/cry.bin` (encrypted second stage). The loader checks for sandbox signs, then asks `breakingxz[.]lat/xd` (header `x-action: challenge`) for the key to `cry.bin`; server replies are signed with an Ed25519 key embedded in the loader.
3. **Stage 2 - injector.** `cry.bin` (container magic `CBE2`, key `kFlb9mJsZ3b+764xuMS9EVYMwOVamEjXdu8r/a1uajw=`) decrypts to Brotli-compressed V8 bytecode that checks in at `breakingxz[.]lat/in/checkin` and `/in/blob` and downloads the RAT.
4. **Stage 3 - `cry_advanced.dll`.** Dropped as a fake `advapi32.dll` side-load at `%LOCALAPPDATA%\Microsoft\Windows\Caches\advapi32.dll`. It carries 38 remote commands, steals from 11 browsers, Discord and 8 cryptocurrency wallets, captures Discord two-factor secrets and backup codes, streams screen, webcam and microphone, and runs PowerShell commands. Its command server `artxz[.]lat` is also the CryBound sales site; sales contact is Telegram `t.me/assygn`.

Persistence is `HKCU\Software\Microsoft\Windows\CurrentVersion\Run` value `SecurityHealthSystray` and `HKCU\Environment\UserInitMprLogonScript`. Named pipes `\\.\pipe\cry_inject_` and `\\.\pipe\cvh_`, mutex `Global\RuntimeHostWorker_Mutex`, user-agent `CryTunnel/1.0`. The staging placeholder means the launcher is already uploaded and can go live with one publisher approval; scanning the two public packages shows only inert code.

## Why this matters

1. **The payload is an image file.** A real 734-byte logo plus an 86 MB `<metadata>` block passes tools that treat SVG as an image or look only for script tags.
2. **Staged publishing hides the weapon.** `raster-run` is not publicly readable until the attacker approves it, so analysts and scanners see only packages that do nothing alone.
3. **MaaS distribution.** CryBound's Advanced build gives a low-skilled operator full credential, wallet, Discord and surveillance capability with server-driven per-host stage release.
4. **Supply chain in one account, three packages.** The README of `raster-decode` explicitly assigns each package its role, and the error strings are in Portuguese; this is a kit, not a typo-squat.

## Defender guidance

- Block the three package names and the `lofy0001` account; inspect npm lockfiles and caches for any of them. Exposure so far appears small (no download data reported, no dependents found), but staged `raster-run` can still be approved.
- Hunt for the dropped `%LOCALAPPDATA%\Microsoft\Windows\Caches\advapi32.dll` (SHA-256 `2d0f3b843af70d8a8e9a52bd6fbc98c25d7a4130702d04974ea85fc501c98dcb`), the Run value `SecurityHealthSystray`, `UserInitMprLogonScript`, and the identity file `%APPDATA%\Microsoft\Crypto\Keys\xd.txt`.
- Block and alert on `breakingxz[.]lat` and `artxz[.]lat`, including WebSocket paths `/screenviewer/ws` and `/proxy/ws`.
- Verify Authenticode chains rather than trusting the subject name: flag installers signed by `CN=Microsoft Corporation`/`CN=DigiCert Assured ID CA-1` whose certificates were issued days before the file.
- Review npm `staged publishing` launches: a `0.0.0-stage` placeholder from a fresh account can carry a private payload the maintainer can approve later.

## Monitor forward

- Whether `raster-run`, registry restores or a `1.0.1` release appear.
- Reuse of `breakingxz[.]lat`/`artxz[.]lat` or the RSVG container/key in other packages.
- Whether CryBound MaaS updates relay new versions or command sets.
- Any downloads of the npm packages or victims reporting `cry_advanced.dll` side-load.

Source: SafeDep, "CryRaster: A Four-Stage npm Attack That Drops a Windows RAT" (Dec 18, 2026), https://safedep.io/blog/raster-svg-npm-svg-dropper ; OSV `MAL-2026-22071`-`MAL-2026-22073`, https://api.osv.dev/v1/vulns/MAL-2026-22073

## Tags
- ops
- npm
- malicious-package
- SVG
- steganography
- RAT
- CryBound
- CryRaster
- Windows
- supply-chain
