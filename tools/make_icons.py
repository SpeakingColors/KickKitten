#!/usr/bin/env python3
"""make_icons.py SVG: writes the 256 and 512 px pictures, the Windows .ico and the macOS .icns next to it (needs rsvg-convert, Pillow)."""
import io, subprocess, sys
from pathlib import Path
from PIL import Image
s = Path(sys.argv[1]); im = Image.open(io.BytesIO(subprocess.run(["rsvg-convert", "-w", "1024", "-h", "1024", "--keep-aspect-ratio", str(s)], check=True, capture_output=True).stdout)).convert("RGBA")
sq = Image.new("RGBA", (1024, 1024)); sq.paste(im, ((1024 - im.width) // 2, (1024 - im.height) // 2))
for n in (256, 512): sq.resize((n, n), Image.LANCZOS).save(s.with_name(f"{s.stem}-{n}.png"))
sq.save(s.with_suffix(".ico"), sizes=[(n, n) for n in (16, 24, 32, 48, 64, 128, 256)]); sq.save(s.with_suffix(".icns"))
