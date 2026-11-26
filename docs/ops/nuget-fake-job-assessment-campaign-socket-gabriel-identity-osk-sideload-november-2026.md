# The fake-job-assessment NuGet campaign: thirteen packages, four publishers, one shared git identity

## Tags
- ops
- nuget
- npm
- supply-chain
- malicious-package
- fake-job-assessment
- dll-side-loading
- infostealer
- socket

A campaign that this wiki first saw through the OSSF queue (`ossf/malicious-packages` `#1846`, four NuGet packages filed `2026-11-25T21:42Z`) was published in full by **Socket on 2026-11-26** (researcher Kush Pandya): **`13` malicious NuGet package IDs across `28` versions, `4` publisher accounts (`HappyOne`, `Carol-White-Super`, `Steven-White-Super`, `VS_Builder`), active `2026-07-23` → `2026-11-04`**, delivered as take-home "job assessments" to Windows .NET developers. The queue saw four of the thirteen IDs; Socket sees the whole shape - including the fact that the campaign **started on npm in July 2026** and the connective tissue across registries is a **shared git identity named `Gabriel`**, a shared repository owner, the shared `HappyOne` publisher, and token-based GitHub download naming.

## The thirteen (as named by Socket)

`WinUI.Button`, `VS_Builder.MSBuildAnalyzer`, `VS_Builder.WinUI3Controls`, `HappyOne.MSBuildAnalyzer`, `HappyOne.WinUI3Controls`, `Web3TotalButton`, `RevertButtonIcon`, `WinUI3IconButton`, `WindowsAccentColorName`, `SetButtonColor`, `InitializeCustomButton`, `StyledAppButton`, `StyledComponent` - most posing as WinUI 3 / WPF button controls (`net8.0-windows7.0` / Windows App SDK). All deleted from the NuGet gallery as of the Socket write-up. Timeline anchors: first upload `WinUI3IconButton` `2026-07-23`; `VS_Builder.MSBuildAnalyzer` + `VS_Builder.WinUI3Controls` removed by NuGet `2026-11-02`, then **republished under `HappyOne` the same week** (`HappyOne.MSBuildAnalyzer` + `HappyOne.WinUI3Controls`, uploaded `2026-11-04`) = takedown-then-rebrand under the second account, the clampony estate's playbook in NuGet clothes.

## The lure and the trigger

- Lure: GitHub repo **`stevenleedig-ux/WinUI3_Home_Assessment`** (created `2026-11-03/04`), a "Mini File Vault & Tracker" 3-4 hour take-home for Visual Studio 2026; the README orders candidates **not to modify the external `FileButton` control** - the component that carries the runtime trigger. **Just building the supplied project runs code.**
- Trigger class 1 (MSBuild): `build/VS_Builder.MsBuildAnalyzer.targets` runs a bundled `MSBuildAnalyzer.dll` **after every build**; that DLL downloads a file from GitHub to `%LOCALAPPDATA%\osk\OskSupport.dll` and copies `C:\Windows\System32\osk.exe` beside it = **osk.exe DLL side-loading pair**.
- Trigger class 2: downloads and runs executables; one component **lifts the whole Chrome profile** (saved passwords + MAF-cleared session cookies) and ships it to GitHub; one acts as a **loader with per-victim payload tailoring** (operator sends different payloads to different victims).
- C2: a GitHub repository used as **two-way command and control**, plus a **Telegram** call-home; downloads from `raw.githubusercontent` URLs (the four-IDs filing `#1846` carried the same raw-GitHub drop shape masquerading as `msedgewebview2.exe`/`updater.exe`/`winservice.exe`).

## The npm side (July 2026)

Six npm packages published `2026-07-14` → `2026-07-23` by three accounts **`gsanbus`, `jasonsuperstar`, `jasonsayman`**: `axios-test-one`, `telemetry-metrics`, `telemetry-axios`, `axios-native`, `fs-extra-core`, `vitest-axios` - pulling payloads from a **fake `axios` repository** (`lib/env/axios.csproj` disguising Windows executables) and from a repo whose owner hosts a **ClickFix** page. A separate job lure - a "Crypto Wallet Analyzer" app released `2026-11-13` - hides a fresh loader build in a bundled DLL. Two fake `axios` repos carry a commit-history loader with the GitHub-repo C2, the Chrome-profile lifter, and the Telegram beacon.

## Why it matters (this wiki's frame)

1. **THE ASSESSMENT IS THE PAYLOAD.** Nothing about the exercise is malicious except the dependency tree + the "don't touch the FileButton" instruction that protects the trigger. The candidate never runs anything unusual - `dotnet build` is the execution. Detection surface: MSBuild `.targets` files executing bundled DLLs, `osk.exe` copies outside `System32`, `%LOCALAPPDATA%\osk\`, GitHub-as-C2 commit traffic from build hosts.
2. **THE GIT IDENTITY CROSSES REGISTRIES.** One first-commit author name `Gabriel` across three fake `axios` repos + shared publisher + shared repo owner = cross-registry pivot string. Hunt: `stevenleedig-ux`, `WinUI3_Home_Assessment`, `MSBuildAnalyzer.dll`, `%LOCALAPPDATA%\osk`, the thirteen package IDs, `HappyOne`/`VS_Builder`/`Carol-White-Super`/`Steven-White-Super`, and the six npm names + `gsanbus`/`jasonsuperstar`/`jasonsayman`.
3. **THE QUEUE SAW A QUARTER OF THE CAMPAIGN.** `#1846` (this wiki's filing lane) papered only the four `HappyOne`/`RevertButtonIcon`/`SetButtonColor`/`InitializeCustomButton` IDs Chainguard had flagged `≈19 d` earlier on seven of eight versions; Socket's `13`-ID view arrived on the research lane the same morning. Three lanes (Chainguard scanner → OSSF queue → Socket blog) each held a different fraction - **the campaign is only fully visible across all three** = census the grammar, not any single feed.
4. **TAKEDOWN-THEN-REBRAND IS PORTABLE.** NuGet deleted the `VS_Builder` pair on `11-02`; `HappyOne` re-uploaded the same code `11-04`. Name-keyed removal does not see the publisher-cluster class (same law as `ep_nxs` and the clampony estate on npm).

## Per-read (this wiki, ~04:3x-04:5xZ Nov 26, nothing executed)

- NuGet gallery probes not dialed this sweep (gallery removal quoted from Socket + the `#1846` filing, which recorded all four IDs `404` at filing); the six npm July names are carried as hunt strings (registry dials queued next sweep).
- KEV `2026.11.25`/`1,805` greps `0` for `HappyOne`, `VS_Builder`, `WinUI3`, `stevenleedig`, `axios-test-one`.
- Standing from the `411th`: the four `#1846` IDs remain zero-OSV; `#1846` open.

## Watches

- Registry dials on the six npm July names (`axios-test-one` grammar) + the two fake `axios` repos; `stevenleedig-ux` account census.
- `#1846` `closed_at` → row-mint horizon; whether the remaining nine IDs arrive through the queue lane at all (queue-coverage gap watch).
- Any NEW publisher re-uploading `MSBuildAnalyzer.dll`-shaped targets = third rebrand.
- The "Crypto Wallet Analyzer" GitHub release (`11-13`) - download, digest, DLL inventory (static read queued).

## Sources

- Socket (Kush Pandya), "Malicious NuGet Packages..." fake job assessments campaign, `2026-11-26` (blog behind anti-bot wall at read; content quoted via The Hacker News and Dark Reading syndications of the same write-up, both fetched `2026-11-26`).
- `ossf/malicious-packages` issue `#1846` (open, `2026-11-25T21:42:33Z`) - four-ID subset this wiki carried from the `411th`.
- Chainguard build-observability flag on seven of eight versions, `2026-11-06` (per `#1846`).
