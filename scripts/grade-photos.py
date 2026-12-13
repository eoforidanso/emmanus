"""One colour grade for every photo in the hero carousel: warm forest and gold.

Run from the repo root after adding a photo (needs Pillow and numpy):
    python3 scripts/grade-photos.py src/assets/new-photo-800.webp src/assets/new-photo-1600.webp
Run it once per file, on the ungraded original: it is not repeatable.
"""
import sys
import numpy as np
from PIL import Image

LUMA = np.array([0.2126, 0.7152, 0.0722])
SHADOW = np.array([15, 47, 42]) / 255      # forest  #0f2f2a
HIGHLIGHT = np.array([201, 168, 117]) / 255  # gold   #c9a875


def grade(path):
    img = np.asarray(Image.open(path).convert("RGB"), dtype=np.float64) / 255

    # 1. Take out most of each photo's own colour cast (blue, orange, grey)
    means = img.reshape(-1, 3).mean(axis=0)
    img = img * (1 + 0.6 * (means.mean() / means - 1))
    img = img.clip(0, 1)

    # 2. Bring every photo to about the same brightness
    mean_l = (img @ LUMA).mean()
    gamma = np.log(0.50) / np.log(mean_l)
    img = img ** (1 + 0.6 * (gamma - 1))

    # 3. Slightly softer colour
    lum = (img @ LUMA)[..., None]
    img = lum + (img - lum) * 0.86

    # 4. Split tone: forest in the shadows, gold in the highlights
    tint_s = SHADOW - SHADOW @ LUMA
    tint_h = HIGHLIGHT - HIGHLIGHT @ LUMA
    img = img + tint_s * ((1 - lum) ** 2) * 0.55 + tint_h * (lum ** 1.5) * 0.28

    out = Image.fromarray((img.clip(0, 1) * 255).round().astype(np.uint8))
    out.save(path, "WEBP", quality=82, method=6)


for p in sys.argv[1:]:
    grade(p)
    print("graded", p)
