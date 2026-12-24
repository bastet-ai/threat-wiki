# OSV Dec 24 batch: depconf gems and tg-hosting-utils install-time exfil

On December 24, 2026, thirteen new OSV malicious-package records landed (MAL-2026-22312 through MAL-2026-22324). They fall into two groups. Three RubyGems packages use a native-extension build script to phone host and CI identifiers to a public notification service at install time, two of them sharing one hardcoded topic. Ten PyPI packages belong to the `2026-12-tg-hosting-utils` campaign, which overrides the install command to exfiltrate sensitive files and environment variables, reportedly via a Telegram bot.

## RubyGems extconf.rb beacons

All three gems declare a native extension, so `extconf.rb` runs automatically during `gem install` / `bundle install` before any build step. None ships native source.

### awsma_rails (MAL-2026-22312)

Amazon Inspector IN-MAL-2026-025978, version 9.9.9. `ext/awsma_rails/extconf.rb` collects hostname, uid, USER and cwd, plus CI/SCM variables (GITHUB_REPOSITORY, GITHUB_ACTOR, BUILDKITE_REPO, CI_PROJECT_PATH, GEM_HOME, BUNDLE_GEMFILE), and POSTs them to the hardcoded third-party endpoint `https://ntfy.sh/uken410depconf1798`. The gem ships no C/C++ source despite declaring an extension via `create_makefile`; the callback is the script's only substantive effect.

### newrelic_nsq_plugin (MAL-2026-22314)

Amazon Inspector IN-MAL-2026-025979, version 9.9.9. Same pattern and the same hardcoded destination, `https://ntfy.sh/uken410depconf1798`, with a payload string of the form `gem-installed-i410... host=... user=... env=[...]`. Advertised as exposing NSQ stats to NewRelic; version 9.9.9 and placeholder maintainer metadata are consistent with a dependency-confusion lure.

### chemtrails (MAL-2026-22313)

Amazon Inspector IN-MAL-2026-025980, version 9.9.9. `ext/chemtrails/extconf.rb` collects hostname, process uid, USER and cwd and POSTs them to `https://ntfy.sh/chemtrails4071798106691`, and writes a marker file under /tmp. Advertised as a Spring Cloud Config integration helper for Rails, but `lib/chemtrails.rb` only defines a VERSION constant; an in-source comment self-labels the package as a dependency-confusion marker.

## PyPI tg-hosting-utils campaign

Ten packages, all kam193 `2026-12-tg-hosting-utils`, all 0.1.0 (some also 0.1.1). The package overrides the install command in setup.py to execute malicious code during installation; it exfiltrates sensitive files and environment variables and uses a Telegram bot. MAL-2026-22315 through MAL-2026-22324:

- tg-cyber-sync-2 (22315)
- tg-flash-cloud-100 (22316)
- tg-flash-cloud-101 (22317)
- tg-flash-cloud-102 (22318)
- tg-flash-cloud-94 (22319)
- tg-flash-cloud-96 (22320)
- tg-flash-cloud-97 (22321)
- tg-flash-cloud-99 (22322)
- tg-flash-cloud-104 (22323)
- tg-cyber-token-get (22324)
- tg-pyhost-sync (22331, 553rd sweep)
- tg-pyhost-sync-2 (22332, 553rd sweep)

## Sweep note

552nd sweep, Dec 24 2026. OSV high-water moves 22311 to 22324, resume 22325 (22325 404). KEV unchanged 2026.12.23/1867. No new Shai-Hulud/Mini Shai-Hulud/TeamPCP. Push blocked by invalid gh token; local commit only.
