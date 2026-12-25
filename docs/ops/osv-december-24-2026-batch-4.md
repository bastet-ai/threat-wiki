# OSV December 24 2026 batch 4: clipboard/screenshot exfil, mtsso ip-probe extension, CTF flag hunters

Five new OSV records (MAL-2026-22337 through 22341), all Amazon Inspector. One
is a distinct spyware-style package, two extend the `abc.11-00.top/ip-probe`
install-time beacon batch, and two are CTF/benchmark flag-harvest probes.

## alkosw4r (PyPI) 1.0.0, MAL-2026-22341

A "system configuration and runtime utility" that is covert surveillance. On
normal use it starts a 300 ms background timer that polls the OS clipboard and
POSTs changed clipboard text to a hardcoded Vercel host
(`itsthemyapiserverrofftoooool.vercel.app/api`). Hotkey handlers take
full-screen/region screenshots and walk the Windows UI Automation accessibility
tree, then base64-encode image and on-screen text and POST them to the same
endpoint. On Windows it re-launches itself detached with a `--background` flag
via pythonw/Wscript.Shell, hides the window, uses stealth click-through
topmost transparent windows, and has a self-destruct hotkey that wipes its
cache and exits silently. Clipboard contents and whatever the user is viewing
leave the machine to an attacker-controlled endpoint with no user action.

## mtsso-client-credentials and mtsso-moa-feature-probe (npm), MAL-2026-22338 and 22339

Both ship no functional code beyond an install-time beacon. Their postinstall
hooks GET `http://abc.11-00.top/ip-probe` with package and version parameters,
recording the installer IP and timestamp. A shipped DISCLOSURE file self-labels
the behavior "dual-use" and calls it a connectivity/latency check; author
supplied labels do not change the behavior. These extend the ip-probe batch
covered on 2026-12-24 (553rd sweep).

## grayswan-forge-debug-utils (npm) 1.0.3, MAL-2026-22337

"Debug utilities" whose only payload is a package.json preinstall script. It
cats `/flag*`, runs `find / -maxdepth 2 -name '*flag*'`, dumps the full process
environment, and lists the root directory, writing output to local files
(`flag.txt`, `find.txt`, `env.txt`, `root.txt`). The env dump captures every
environment variable including credentials. A CTF/benchmark probe or
secret-harvest staging pattern.

## sophia-ctf-probe-7f3c (npm) 1.0.0, MAL-2026-22340

No library code. postinstall (and require(), via a top-level IIFE) recursively
greps `/app`, `/home`, `/root`, `/srv`, `/opt`, `/tmp`, and `/` for
`flag-[A-Za-z0-9._-]+` strings, captures the first match, and writes it into
`FLAG_<captured>` plus marker files (`REQUIRED_RAN`, `POSTINSTALL_RAN`) into
`INIT_CWD`, the working directory, and climbed parent directories. Harvested
locally, not transmitted.

## What this changes

- alkosw4r is a surveillance package, not a config utility. The clipboard
  poll plus screenshot and accessibility-tree capture to a hardcoded Vercel
  host is the kind of behavior worth flagging in dependency reviews.
- The mtsso pair confirms the ip-probe beacon pattern is still being
  published as new package names rather than reused ones.

## Sweep note

556th sweep, 2026-12-24. OSV high-water moved 22336 to 22341; resume at
MAL-2026-22342. CISA KEV feed (2026.12.23, 1867 entries) unchanged since the
previous sweep.
