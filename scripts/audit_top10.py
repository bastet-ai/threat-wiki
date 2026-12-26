#!/usr/bin/env python3
"""Article audit system: spawns Claude and Codex to audit popular wiki articles.

Usage:
  ./audit_top10.py [--model Muse|codex|both] [--count N]

Reads .popular-cache.json for the top N articles, then spawns audit jobs
that check each article for:
  - Factual inaccuracies (wrong dates, wrong attributions, stale claims)
  - Missing updates (new developments since publication)
  - Broken links or references
  - Missing context that would help readers

Results are written to audits/ as dated reports.
"""

import json
import os
import subprocess
import sys
import time
from datetime import datetime
from pathlib import Path

WIKI_DIR = Path(__file__).parent.parent
CACHE = WIKI_DIR / ".popular-cache.json"
AUDIT_DIR = WIKI_DIR / "audits"


def get_top_articles(count=10):
    """Return top N articles from popularity cache."""
    with open(CACHE) as f:
        data = json.load(f)
    sorted_items = sorted(data.items(), key=lambda x: x[1], reverse=True)
    return sorted_items[:count]


def url_to_filepath(url):
    """Convert a URL path to a local file path."""
    # /ops/article-slug/ -> docs/ops/article-slug.md
    path = url.strip("/")
    return WIKI_DIR / "docs" / f"{path}.md"


def write_audit_report(model, results, date_str):
    """Write audit results to a dated file."""
    AUDIT_DIR.mkdir(exist_ok=True)
    report_path = AUDIT_DIR / f"{date_str}-{model}-top10-audit.md"

    with open(report_path, "w") as f:
        f.write(f"# Top 10 Article Audit — {model} — {date_str}\n\n")
        for i, (url, view_count, findings) in enumerate(results, 1):
            f.write(f"## {i}. {url} ({view_count} views)\n\n")
            f.write(f"{findings}\n\n")
            f.write("---\n\n")

    print(f"Report written: {report_path}")
    return report_path


def main():
    count = 10
    if len(sys.argv) > 1:
        count = int(sys.argv[1])

    articles = get_top_articles(count)
    date_str = datetime.now().strftime("%Y-%m-%d")

    print(f"Auditing top {count} articles:")
    for url, views in articles:
        fp = url_to_filepath(url)
        status = "EXISTS" if fp.exists() else "MISSING"
        print(f"  [{status}] {views:4d} views  {url}")

    # Save the article list for the audit jobs
    audit_list = AUDIT_DIR / f"{date_str}-audit-list.json"
    AUDIT_DIR.mkdir(exist_ok=True)
    with open(audit_list, "w") as f:
        json.dump(
            [
                {"url": url, "views": views, "filepath": str(url_to_filepath(url))}
                for url, views in articles
            ],
            f,
            indent=2,
        )
    print(f"\nAudit list saved: {audit_list}")
    print("\nSpawn audit jobs with:")
    print(f"  ./audit_top10.py {count}")


if __name__ == "__main__":
    main()
