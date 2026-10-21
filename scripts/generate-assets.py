#!/usr/bin/env python3
import os
from PIL import Image, ImageDraw, ImageFont

# Colors
BG_TOP = (0x7A, 0x2E, 0x3A)      # #7A2E3A
BG_BOTTOM = (0x5C, 0x1E, 0x27)   # #5C1E27
GOLD = (0xED, 0xC9, 0x67)        # #EDC967
WHITE = (0xFB, 0xF6, 0xEC)       # Off-white

def draw_church_logo(draw, center_x, center_y, size, color=WHITE, accent=GOLD):
    """Draws the AIC Church building and cross icon centered at (center_x, center_y)."""
    s = size / 256.0  # scale factor
    cx, cy = center_x, center_y
    sw = max(2, int(6 * s))

    # Cross
    # Vertical line
    draw.line([cx, cy - 80 * s, cx, cy - 40 * s], fill=accent, width=max(2, int(7 * s)))
    # Horizontal line
    draw.line([cx - 16 * s, cy - 65 * s, cx + 16 * s, cy - 65 * s], fill=accent, width=max(2, int(7 * s)))

    # Roof
    draw.line([cx - 60 * s, cy - 10 * s, cx, cy - 40 * s], fill=color, width=sw)
    draw.line([cx, cy - 40 * s, cx + 60 * s, cy - 10 * s], fill=color, width=sw)

    # Outer Walls
    draw.line([cx - 60 * s, cy - 10 * s, cx - 60 * s, cy + 60 * s], fill=color, width=sw)
    draw.line([cx + 60 * s, cy - 10 * s, cx + 60 * s, cy + 60 * s], fill=color, width=sw)

    # Base Line
    draw.line([cx - 60 * s, cy + 60 * s, cx + 60 * s, cy + 60 * s], fill=color, width=sw)

    # Arched Door
    door_w = 18 * s
    door_h = 30 * s
    draw.line([cx - door_w, cy + 60 * s, cx - door_w, cy + 60 * s - door_h], fill=color, width=sw)
    draw.line([cx + door_w, cy + 60 * s, cx + door_w, cy + 60 * s - door_h], fill=color, width=sw)
    draw.arc([cx - door_w, cy + 60 * s - door_h - door_w, cx + door_w, cy + 60 * s - door_h + door_w], 180, 360, fill=color, width=sw)

    # Circular Window in Center
    r = 8 * s
    draw.ellipse([cx - r, cy - 10 * s - r, cx + r, cy - 10 * s + r], outline=accent, width=max(1, int(4 * s)))

def create_gradient(width, height):
    """Creates a vertical linear gradient image."""
    base = Image.new("RGB", (width, height))
    draw = ImageDraw.Draw(base)
    for y in range(height):
        r = int(BG_TOP[0] + (BG_BOTTOM[0] - BG_TOP[0]) * y / height)
        g = int(BG_TOP[1] + (BG_BOTTOM[1] - BG_TOP[1]) * y / height)
        b = int(BG_TOP[2] + (BG_BOTTOM[2] - BG_TOP[2]) * y / height)
        draw.line([(0, y), (width, y)], fill=(r, g, b))
    return base

def generate_splash(width, height, output_path):
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    img = create_gradient(width, height)
    draw = ImageDraw.Draw(img)

    min_dim = min(width, height)
    logo_size = min_dim * 0.45
    cx, cy = width / 2, height / 2

    draw_church_logo(draw, cx, cy - logo_size * 0.1, logo_size)
    img.save(output_path, "PNG")
    print(f"Generated splash: {output_path} ({width}x{height})")

def generate_icon(size, output_path):
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    img = create_gradient(size, size)
    draw = ImageDraw.Draw(img)
    draw_church_logo(draw, size / 2, size / 2, size * 0.7)
    img.save(output_path, "PNG")
    print(f"Generated icon: {output_path} ({size}x{size})")

def main():
    res_dir = "android/app/src/main/res"

    # Splash screens dimensions for Capacitor Android
    splash_targets = [
        ("drawable/splash.png", 512, 512),
        ("drawable-port-mdpi/splash.png", 320, 480),
        ("drawable-port-hdpi/splash.png", 480, 800),
        ("drawable-port-xhdpi/splash.png", 720, 1280),
        ("drawable-port-xxhdpi/splash.png", 960, 1600),
        ("drawable-port-xxxhdpi/splash.png", 1280, 1920),
        ("drawable-land-mdpi/splash.png", 480, 320),
        ("drawable-land-hdpi/splash.png", 800, 480),
        ("drawable-land-xhdpi/splash.png", 1280, 720),
        ("drawable-land-xxhdpi/splash.png", 1600, 960),
        ("drawable-land-xxxhdpi/splash.png", 1920, 1280),
    ]

    for rel_path, w, h in splash_targets:
        generate_splash(w, h, os.path.join(res_dir, rel_path))

    # App icons
    icon_targets = [
        ("mipmap-mdpi/ic_launcher.png", 48),
        ("mipmap-hdpi/ic_launcher.png", 72),
        ("mipmap-xhdpi/ic_launcher.png", 96),
        ("mipmap-xxhdpi/ic_launcher.png", 144),
        ("mipmap-xxxhdpi/ic_launcher.png", 192),
        ("mipmap-mdpi/ic_launcher_round.png", 48),
        ("mipmap-hdpi/ic_launcher_round.png", 72),
        ("mipmap-xhdpi/ic_launcher_round.png", 96),
        ("mipmap-xxhdpi/ic_launcher_round.png", 144),
        ("mipmap-xxxhdpi/ic_launcher_round.png", 192),
    ]

    for rel_path, size in icon_targets:
        generate_icon(size, os.path.join(res_dir, rel_path))

if __name__ == "__main__":
    main()
