"""Split index.html into one Raw HTML snippet per section for WordPress (Salient / WPBakery).

Run from the repo root:  python3 tools/build_wp_sections.py
Writes wordpress/sections/NN-name.html. Image paths are rewritten to the child
theme's folder so they work as-is once the child theme is installed; swap them
for Media Library URLs if you prefer.
"""
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "index.html"
OUT = ROOT / "wordpress" / "sections"
IMG_BASE = "/wp-content/themes/archway-salient-child/assets/images/"

html = SRC.read_text(encoding="utf-8")
blocks = re.findall(r"<!-- section:([a-z0-9-]+) -->\n(.*?)<!-- /section -->", html, re.S)

OUT.mkdir(parents=True, exist_ok=True)
for old in OUT.glob("*.html"):
    old.unlink()

for i, (name, body) in enumerate(blocks, 1):
    body = body.replace('src="assets/images/', f'src="{IMG_BASE}')
    header = (
        f"<!-- Archway Dental: {name} section.\n"
        f"     Paste into a Salient/WPBakery Raw HTML element inside a full-width row\n"
        f"     (row padding 0, 'Full Width Content'). Styles and JS load from the child theme. -->\n"
    )
    (OUT / f"{i:02d}-{name}.html").write_text(header + body.strip() + "\n", encoding="utf-8")
    print(f"{i:02d}-{name}.html")

# Keep the child theme's copy of the CSS/JS/images in sync with the static site
import shutil
THEME = ROOT / "wordpress" / "archway-salient-child" / "assets"
for sub in ("css", "js", "images"):
    src, dst = ROOT / "assets" / sub, THEME / sub
    if dst.exists():
        shutil.rmtree(dst)
    shutil.copytree(src, dst)
print("synced assets -> wordpress/archway-salient-child/assets")
