#!/usr/bin/env python3
"""Extract, optimize, and generate static image assets from the single-file HTML."""

from __future__ import annotations

import argparse
import base64
import io
import re
from pathlib import Path
from typing import Iterable

from PIL import Image, ImageDraw, ImageFont

DEFAULT_SOURCE_HTML = Path(r"d:\download\个人网页 (1).html")
DEFAULT_ASSETS_DIR = Path(__file__).resolve().parent.parent / "assets"

AVATAR_RE = re.compile(
    r'<div\s+class="hero-id">\s*<img\s+src="data:image/(jpe?g|png|webp);base64,([A-Za-z0-9+/=]+)"',
    re.IGNORECASE,
)
GALLERY_BLOCK_RE = re.compile(r"var\s+GALLERY\s*=\s*\[(.*?)\];", re.DOTALL)
GALLERY_SRC_RE = re.compile(
    r'src\s*:\s*"data:image/(webp|png|jpe?g);base64,([A-Za-z0-9+/=]+)"',
    re.IGNORECASE,
)


def load_font(candidates: Iterable[str], size: int) -> ImageFont.ImageFont | ImageFont.FreeTypeFont:
    """Load the first available TrueType/OpenType font at the requested size."""
    for candidate in candidates:
        path = Path(candidate)
        if path.is_file():
            try:
                return ImageFont.truetype(str(path), size=size)
            except OSError:
                continue
    return ImageFont.load_default()


def extract_avatar(html_text: str, assets_dir: Path) -> dict:
    """Extract the avatar JPEG from hero-id / brand and save optimized avatar.jpg."""
    match = AVATAR_RE.search(html_text)
    if not match:
        raise RuntimeError("Could not locate avatar data URI in source HTML.")

    orig_bytes = base64.b64decode(match.group(2))
    with Image.open(io.BytesIO(orig_bytes)) as img:
        rgb = img.convert("RGB")
        buf = io.BytesIO()
        rgb.save(buf, format="JPEG", quality=92, optimize=True, progressive=True)
        opt_bytes = buf.getvalue()

    chosen_bytes = opt_bytes if len(opt_bytes) < len(orig_bytes) else orig_bytes
    note = "recompressed q=92 progressive" if len(opt_bytes) < len(orig_bytes) else "kept original JPEG"

    out_path = assets_dir / "avatar.jpg"
    out_path.write_bytes(chosen_bytes)

    with Image.open(out_path) as verified:
        size = verified.size
        mode = verified.mode

    return {
        "file": out_path.name,
        "src_fmt": match.group(1).lower(),
        "orig_bytes": len(orig_bytes),
        "b64_bytes": len(match.group(2)),
        "out_bytes": len(chosen_bytes),
        "size": size,
        "mode": mode,
        "note": note,
    }


def extract_gallery(html_text: str, assets_dir: Path) -> list[dict]:
    """Extract GALLERY[0..12] images and write optimized WebP assets."""
    block_match = GALLERY_BLOCK_RE.search(html_text)
    if not block_match:
        raise RuntimeError("Could not locate var GALLERY = [...] block in source HTML.")

    entries = GALLERY_SRC_RE.findall(block_match.group(1))
    if len(entries) != 13:
        raise RuntimeError(f"Expected 13 GALLERY entries, found {len(entries)}.")

    results: list[dict] = []
    for idx, (src_fmt_raw, b64_data) in enumerate(entries):
        src_fmt = src_fmt_raw.lower()
        orig_bytes = base64.b64decode(b64_data)
        out_path = assets_dir / f"gallery-{idx}.webp"

        with Image.open(io.BytesIO(orig_bytes)) as img:
            has_alpha = img.mode in ("RGBA", "LA") or (img.mode == "P" and "transparency" in img.info)
            target_mode = "RGBA" if has_alpha else "RGB"
            prepared = img.convert(target_mode)

            if src_fmt == "png":
                buf = io.BytesIO()
                prepared.save(buf, format="WEBP", quality=85, method=6)
                out_bytes = buf.getvalue()
                note = "PNG -> WebP (q=85, m=6)"
            elif src_fmt in ("jpeg", "jpg"):
                buf = io.BytesIO()
                prepared.save(buf, format="WEBP", quality=86, method=6)
                out_bytes = buf.getvalue()
                note = "JPEG -> WebP (q=86, m=6)"
            elif src_fmt == "webp":
                buf = io.BytesIO()
                prepared.save(buf, format="WEBP", quality=85, method=6)
                transcoded = buf.getvalue()
                if len(transcoded) < len(orig_bytes):
                    out_bytes = transcoded
                    note = "WebP re-encoded (q=85, m=6)"
                else:
                    out_bytes = orig_bytes
                    note = "WebP kept original bytes"
            else:
                raise RuntimeError(f"Unsupported gallery format at index {idx}: {src_fmt}")

        out_path.write_bytes(out_bytes)
        with Image.open(out_path) as verified:
            size = verified.size
            mode = verified.mode

        results.append(
            {
                "file": out_path.name,
                "src_fmt": src_fmt,
                "orig_bytes": len(orig_bytes),
                "b64_bytes": len(b64_data),
                "out_bytes": len(out_bytes),
                "size": size,
                "mode": mode,
                "note": note,
            }
        )
    return results


def make_gradient_background(width: int, height: int) -> Image.Image:
    """Create a smooth dark gradient background (#0a0a0c -> #141418)."""
    start_rgb = (10, 10, 12)   # #0a0a0c
    end_rgb = (20, 20, 24)     # #141418

    # Build a diagonal gradient via a tiny 2D bilinear ramp resized smoothly.
    ramp = Image.new("RGB", (width, height))
    pixels = ramp.load()
    denom = float((width - 1) + (height - 1))
    for y in range(height):
        for x in range(width):
            t = (x + y) / denom
            r = round(start_rgb[0] + (end_rgb[0] - start_rgb[0]) * t)
            g = round(start_rgb[1] + (end_rgb[1] - start_rgb[1]) * t)
            b = round(start_rgb[2] + (end_rgb[2] - start_rgb[2]) * t)
            pixels[x, y] = (r, g, b)
    return ramp


def generate_og_cover(avatar_path: Path, out_path: Path) -> dict:
    """Generate 1200x630 progressive JPEG social cover with circular avatar and typography."""
    width, height = 1200, 630
    canvas = make_gradient_background(width, height).convert("RGBA")

    # Subtle ambient frame border inside the cover
    overlay = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    odraw = ImageDraw.Draw(overlay)
    odraw.rounded_rectangle(
        [(28, 28), (width - 29, height - 29)],
        radius=24,
        outline=(255, 255, 255, 22),
        width=1,
    )
    canvas = Image.alpha_composite(canvas, overlay)

    # Circular avatar with 4x supersampled anti-aliasing + thin bright rim
    avatar_dia = 256
    avatar_x = 112
    avatar_y = (height - avatar_dia) // 2

    scale = 4
    ss_dia = avatar_dia * scale
    with Image.open(avatar_path) as av:
        av_resized = av.convert("RGBA").resize((ss_dia, ss_dia), Image.Resampling.LANCZOS)

    mask = Image.new("L", (ss_dia, ss_dia), 0)
    mdraw = ImageDraw.Draw(mask)
    mdraw.ellipse((0, 0, ss_dia - 1, ss_dia - 1), fill=255)
    av_resized.putalpha(mask)
    avatar_circle = av_resized.resize((avatar_dia, avatar_dia), Image.Resampling.LANCZOS)

    # Outer glow / bright rim ring
    ring_pad = 12
    ring_size = (avatar_dia + ring_pad * 2) * scale
    ring_layer = Image.new("RGBA", (ring_size, ring_size), (0, 0, 0, 0))
    rdraw = ImageDraw.Draw(ring_layer)
    pad_ss = ring_pad * scale
    rdraw.ellipse(
        (pad_ss - 10, pad_ss - 10, ring_size - pad_ss + 9, ring_size - pad_ss + 9),
        outline=(255, 255, 255, 40),
        width=6,
    )
    rdraw.ellipse(
        (pad_ss - 3, pad_ss - 3, ring_size - pad_ss + 2, ring_size - pad_ss + 2),
        outline=(236, 236, 242, 220),
        width=8,
    )
    ring_small = ring_layer.resize((avatar_dia + ring_pad * 2, avatar_dia + ring_pad * 2), Image.Resampling.LANCZOS)
    canvas.alpha_composite(ring_small, (avatar_x - ring_pad, avatar_y - ring_pad))
    canvas.alpha_composite(avatar_circle, (avatar_x, avatar_y))

    # Typography on the right
    bold_fonts = [
        r"C:\Windows\Fonts\segoeuib.ttf",
        r"C:\Windows\Fonts\msyhbd.ttc",
        r"C:\Windows\Fonts\arialbd.ttf",
    ]
    reg_fonts = [
        r"C:\Windows\Fonts\segoeui.ttf",
        r"C:\Windows\Fonts\msyh.ttc",
        r"C:\Windows\Fonts\arial.ttf",
    ]
    semi_fonts = [
        r"C:\Windows\Fonts\seguisb.ttf",
        r"C:\Windows\Fonts\segoeuib.ttf",
        r"C:\Windows\Fonts\msyh.ttc",
        r"C:\Windows\Fonts\arial.ttf",
    ]
    mono_fonts = [
        r"C:\Windows\Fonts\consola.ttf",
        r"C:\Windows\Fonts\segoeui.ttf",
        r"C:\Windows\Fonts\msyh.ttc",
    ]

    font_name = load_font(bold_fonts, 60)
    font_role = load_font(semi_fonts, 32)
    font_tags = load_font(reg_fonts, 23)
    font_meta = load_font(mono_fonts, 20)

    draw = ImageDraw.Draw(canvas)
    text_x = 432

    draw.text((text_x, 184), "Deng Kangpu", font=font_name, fill=(246, 246, 249, 255))
    draw.text((text_x, 266), "Systems Engineering", font=font_role, fill=(208, 210, 218, 255))
    draw.text(
        (text_x, 324),
        "AI Agents · Linux Desktop · Embedded & Embodied AI",
        font=font_tags,
        fill=(152, 156, 168, 255),
    )

    # Subtle separator rule (composited via overlay so alpha blends properly before RGB conversion)
    sep_overlay = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    sep_draw = ImageDraw.Draw(sep_overlay)
    sep_draw.line([(text_x, 384), (text_x + 640, 384)], fill=(255, 255, 255, 36), width=1)
    canvas = Image.alpha_composite(canvas, sep_overlay)
    draw = ImageDraw.Draw(canvas)
    draw.text(
        (text_x, 408),
        "SYSU Shenzhen · github.com/demgkp1",
        font=font_meta,
        fill=(132, 138, 152, 255),
    )

    final_rgb = canvas.convert("RGB")
    final_rgb.save(out_path, format="JPEG", quality=90, optimize=True, progressive=True)

    with Image.open(out_path) as verified:
        size = verified.size
        mode = verified.mode

    return {
        "file": out_path.name,
        "src_fmt": "generated",
        "orig_bytes": 0,
        "b64_bytes": 0,
        "out_bytes": out_path.stat().st_size,
        "size": size,
        "mode": mode,
        "note": "1200x630 progressive JPEG q=90",
    }


def verify_all(assets_dir: Path) -> list[str]:
    """Verify all 15 expected assets exist and open cleanly in Pillow."""
    expected = ["avatar.jpg", "og-cover.jpg"] + [f"gallery-{i}.webp" for i in range(13)]
    errors: list[str] = []
    for name in expected:
        p = assets_dir / name
        if not p.is_file():
            errors.append(f"Missing file: {p}")
            continue
        try:
            with Image.open(p) as im:
                im.verify()
        except Exception as exc:  # noqa: BLE001
            errors.append(f"Corrupt image {p}: {exc}")
    return errors


def main() -> int:
    parser = argparse.ArgumentParser(description="Extract and optimize portfolio image assets.")
    parser.add_argument("--source", type=Path, default=DEFAULT_SOURCE_HTML, help="Source HTML path")
    parser.add_argument("--out", type=Path, default=DEFAULT_ASSETS_DIR, help="Output assets directory")
    args = parser.parse_args()

    html_text = args.source.read_text(encoding="utf-8")
    args.out.mkdir(parents=True, exist_ok=True)

    records: list[dict] = []
    records.append(extract_avatar(html_text, args.out))
    records.extend(extract_gallery(html_text, args.out))
    records.append(generate_og_cover(args.out / "avatar.jpg", args.out / "og-cover.jpg"))

    errors = verify_all(args.out)

    print(f"{'File':<16} {'Src':<9} {'Orig(B)':>10} {'B64(B)':>10} {'Out(B)':>10} {'Delta':>8} {'Size':>12} {'Note'}")
    print("-" * 102)
    for r in records:
        orig = r["orig_bytes"]
        out = r["out_bytes"]
        delta = f"{((out - orig) / orig * 100):+.1f}%" if orig > 0 else "n/a"
        sz = f"{r['size'][0]}x{r['size'][1]}"
        print(f"{r['file']:<16} {r['src_fmt']:<9} {orig:>10} {r['b64_bytes']:>10} {out:>10} {delta:>8} {sz:>12} {r['note']}")

    g789_orig = sum(r["orig_bytes"] for r in records if r["file"] in {"gallery-7.webp", "gallery-8.webp", "gallery-9.webp"})
    g789_b64 = sum(r["b64_bytes"] for r in records if r["file"] in {"gallery-7.webp", "gallery-8.webp", "gallery-9.webp"})
    g789_out = sum(r["out_bytes"] for r in records if r["file"] in {"gallery-7.webp", "gallery-8.webp", "gallery-9.webp"})
    print("-" * 102)
    print(f"gallery-7/8/9 PNG raw={g789_orig} B, base64={g789_b64} B -> WebP={g789_out} B")

    if errors:
        for err in errors:
            print("ERROR:", err)
        return 1
    print(f"Verified all {len(records)} assets successfully in {args.out}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
