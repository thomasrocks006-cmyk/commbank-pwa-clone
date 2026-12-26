#!/usr/bin/env python3
"""Generate the CommBank home-screen icon set from the official logo SVG (white tile + diamond)."""
import pathlib, subprocess
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
svg = (ROOT / 'research' / 'commBank-logo.svg').read_text()
OUT = ROOT / 'pwa' / 'icons'

def page_html(frac):
    size = int(1024 * frac)
    return f"""<!doctype html><html><body style="margin:0;background:#fff">
<div id="t" style="width:1024px;height:1024px;display:grid;place-items:center;background:#fff">
<div style="width:{size}px;height:{size}px">{svg.replace('<svg ', '<svg width="100%" height="100%" ')}</div>
</div></body></html>"""

with sync_playwright() as pw:
    b = pw.chromium.launch()
    pg = b.new_page(viewport={'width': 1024, 'height': 1024}, device_scale_factor=1)
    for name, frac in [('icon-1024.png', 0.62), ('icon-maskable-1024.png', 0.50)]:
        pg.set_content(page_html(frac)); pg.wait_for_timeout(200)
        pg.screenshot(path=str(OUT / name), clip={'x': 0, 'y': 0, 'width': 1024, 'height': 1024})
    b.close()

def resize(src, dst, size):
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(OUT / src), '-vf', f'scale={size}:{size}:flags=lanczos', str(OUT / dst)], check=True)

for size in (512, 192, 180, 167, 152, 120):
    resize('icon-1024.png', f'icon-{size}.png' if size in (512, 192) else f'icon-{size}.png', size)
resize('icon-1024.png', 'apple-touch-icon.png', 180)
resize('icon-maskable-1024.png', 'icon-maskable-512.png', 512)
(OUT / 'icon-1024.png').unlink(); (OUT / 'icon-maskable-1024.png').unlink()
print('icons written:', sorted(p.name for p in OUT.iterdir()))
