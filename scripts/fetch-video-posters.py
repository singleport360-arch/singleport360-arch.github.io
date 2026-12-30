"""Download the author's public video posters and create lightweight local WebP assets."""
from io import BytesIO
from pathlib import Path
from urllib.request import Request, urlopen
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "public" / "video-posters"
POSTERS = {
    "adhesiolysis-bilibili": "https://i2.hdslb.com/bfs/archive/0f7cefd38075e0774d24ddeaf73f6b8af744684b.jpg",
}

OUTPUT.mkdir(parents=True, exist_ok=True)
for name, url in POSTERS.items():
    request = Request(url, headers={"User-Agent": "Mozilla/5.0", "Referer": "https://www.bilibili.com/"})
    with urlopen(request, timeout=30) as response:
        image = Image.open(BytesIO(response.read())).convert("RGB")
    if image.width > 1280:
        image.thumbnail((1280, 1280), Image.Resampling.LANCZOS)
    target = OUTPUT / f"{name}.webp"
    image.save(target, "WEBP", quality=84, method=6)
    print(f"{target.name}: {image.width}x{image.height}, {target.stat().st_size:,} bytes")
