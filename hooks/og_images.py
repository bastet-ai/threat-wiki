"""MkDocs hook: generate per-article OG preview images.

For each article page, extracts the first meaningful paragraph as a teaser
and generates a 1200x630 OG image with the article title and teaser.
Images are saved to docs/assets/og/<slug>.png and referenced via
page.meta.og_image in the template.
"""

import os
import re
import shutil
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

OG_DIR = "docs/assets/og"
OG_DEFAULT = "assets/og-default.png"


def _load_font(name, size):
    try:
        return ImageFont.truetype(
            f"/usr/share/fonts/truetype/dejavu/DejaVuSans-{name}.ttf", size
        )
    except Exception:
        return ImageFont.load_default()


def _wrap_text(text, font, max_width, draw):
    """Wrap text to fit within max_width pixels."""
    words = text.split()
    lines = []
    current = ""
    for word in words:
        test = f"{current} {word}".strip()
        bbox = draw.textbbox((0, 0), test, font=font)
        if bbox[2] - bbox[0] > max_width:
            if current:
                lines.append(current)
            current = word
        else:
            current = test
    if current:
        lines.append(current)
    return lines


def _generate_og_image(title, teaser, output_path):
    """Generate a 1200x630 OG image with title and teaser."""
    W, H = 1200, 630
    img = Image.new("RGB", (W, H), "#050402")
    draw = ImageDraw.Draw(img)

    font_site = _load_font("Bold", 28)
    font_title = _load_font("Bold", 52)
    font_teaser = _load_font("Regular", 30)

    # Accent bar at top
    draw.rectangle([0, 0, W, 6], fill="#1e3a8a")

    # Site name
    draw.text((60, 50), "threat.wiki", font=font_site, fill="#64748b")

    # Title (wrapped)
    title_lines = _wrap_text(title, font_title, W - 120, draw)
    y = 140
    for line in title_lines[:3]:  # max 3 lines
        draw.text((60, y), line, font=font_title, fill="#e0f2fe")
        y += 65

    # Teaser (wrapped)
    if teaser:
        teaser_lines = _wrap_text(teaser, font_teaser, W - 120, draw)
        y += 20
        for line in teaser_lines[:3]:  # max 3 lines
            draw.text((60, y), line, font=font_teaser, fill="#94a3b8")
            y += 42

    # Bottom accent
    draw.rectangle([60, H - 60, 200, H - 50], fill="#1e3a8a")

    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    img.save(output_path, "PNG")
    return output_path


def _extract_teaser(content):
    """Extract first meaningful paragraph from markdown content."""
    lines = content.split("\n")
    for line in lines:
        line = line.strip()
        # Skip headers, empty lines, front matter, horizontal rules
        if not line or line.startswith("#") or line.startswith("---"):
            continue
        if line.startswith("<!--"):
            continue
        # This is a candidate paragraph
        # Remove markdown formatting
        clean = re.sub(r"\*\*([^*]+)\*\*", r"\1", line)
        clean = re.sub(r"\*([^*]+)\*", r"\1", clean)
        clean = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", clean)
        clean = re.sub(r"`([^`]+)`", r"\1", clean)
        clean = clean.strip()
        if len(clean) > 40:  # skip very short lines
            return clean[:300]
    return ""


def _slug_from_path(path):
    """Generate a slug from the file path."""
    stem = Path(path).stem
    return re.sub(r"[^a-z0-9]+", "-", stem.lower()).strip("-")


def on_page_markdown(markdown, page, config, files):
    """Hook: generate per-article OG image and set page.meta.og_image."""
    if not page or page.is_homepage:
        return markdown

    # Read the source file to extract teaser
    try:
        src_file = page.file.abs_src_path
        content = Path(src_file).read_text(encoding="utf-8")
    except Exception:
        return markdown

    title = page.title or page.meta.get("title", "")
    teaser = _extract_teaser(content)

    if not title:
        return markdown

    slug = _slug_from_path(src_file)
    og_path = os.path.join(OG_DIR, f"{slug}.png")
    og_rel = f"assets/og/{slug}.png"

    # Cache: skip regeneration if source file hasn't changed since image was made
    try:
        if os.path.exists(og_path) and os.path.getmtime(og_path) >= os.path.getmtime(src_file):
            page.meta["og_image"] = og_rel
            return markdown
    except Exception:
        pass

    try:
        _generate_og_image(title, teaser, og_path)
        page.meta["og_image"] = og_rel
    except Exception:
        page.meta["og_image"] = OG_DEFAULT

    return markdown


def on_post_build(config):
    """Hook: copy generated OG images from docs/ to site/ output."""
    src_dir = Path(OG_DIR)
    if not src_dir.exists():
        return
    dest_dir = Path(config.site_dir) / "assets" / "og"
    dest_dir.mkdir(parents=True, exist_ok=True)
    count = 0
    for png in src_dir.glob("*.png"):
        shutil.copy2(png, dest_dir / png.name)
        count += 1
    print(f"OG images: copied {count} per-article images to site output")
