"""Generate the original, illustrative starter teaser (requires Pillow and ffmpeg)."""

import math
import subprocess
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


WIDTH, HEIGHT, FPS, SECONDS = 1120, 560, 24, 8
OUT = Path(__file__).resolve().parents[1] / "src/assets/media"
OUT.mkdir(parents=True, exist_ok=True)

paper = "#efeee8"
ink = "#25332d"
muted = "#52625a"
field = "#d7dcd1"
accents = ["#537761", "#76907d", "#a48c63", "#a4aa91", "#73867e"]
sans = ImageFont.truetype("DejaVuSans.ttf", 52)
mono = ImageFont.truetype("DejaVuSansMono.ttf", 12)

plate = Image.new("RGB", (WIDTH, HEIGHT), paper)
base = ImageDraw.Draw(plate)
base.line((46, 72, 1074, 72), fill=field)
base.line((46, 488, 1074, 488), fill=field)
base.text((46, 48), "RESEARCH NOTEBOOK", fill=muted, font=mono)
base.text((1074, 48), "FIG. 01  /  ILLUSTRATIVE PREVIEW", fill=muted, font=mono, anchor="ra")
base.text((46, 225), "Research in\nprogress", fill=ink, font=sans, spacing=4)
base.text((46, 375), "QUESTION  /  METHOD  /  EVIDENCE", fill=muted, font=mono)
base.text((46, 512), "WORKING DRAFT", fill=muted, font=mono)
base.text((1074, 512), "NO EXPERIMENTAL DATA", fill=muted, font=mono, anchor="ra")

for x in range(520, 1061, 24):
    for y in range(112, 465, 24):
        base.point((x, y), fill="#a2ada1")
base.line((508, 280, 1060, 280), fill=field)
base.line((778, 105, 778, 455), fill=field)


def frame(index):
    canvas = plate.copy()
    draw = ImageDraw.Draw(canvas)
    phase = index / (FPS * SECONDS) * math.tau
    for orbit, color in enumerate(accents):
        tilt = (orbit - 2) * math.pi / 10 + math.sin(phase + orbit * 0.6) * 0.12
        radius = 145 + orbit * 24
        depth = 60 + orbit * 12

        def point(angle):
            x = radius * math.cos(angle)
            y = depth * math.sin(angle)
            return (778 + x * math.cos(tilt) - y * math.sin(tilt),
                    280 + x * math.sin(tilt) + y * math.cos(tilt))

        draw.line([point(i * math.tau / 240) for i in range(241)], fill=color, width=2)
        x, y = point(phase + orbit * 1.15)
        draw.ellipse((x - 5, y - 5, x + 5, y + 5), fill=color, outline=paper, width=1)
    draw.ellipse((774, 276, 782, 284), fill=ink)
    return canvas


if __name__ == "__main__":
    frame(0).save(OUT / "teaser.webp", quality=89)
    args = [
        "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
        "-f", "rawvideo", "-pixel_format", "rgb24", "-video_size", f"{WIDTH}x{HEIGHT}",
        "-framerate", str(FPS), "-i", "-", "-an", "-c:v", "libx264",
        "-crf", "23", "-pix_fmt", "yuv420p", "-movflags", "+faststart", str(OUT / "teaser.mp4"),
    ]
    with subprocess.Popen(args, stdin=subprocess.PIPE) as encoder:
        for index in range(FPS * SECONDS):
            encoder.stdin.write(frame(index).tobytes())
    if encoder.returncode:
        raise SystemExit(encoder.returncode)
