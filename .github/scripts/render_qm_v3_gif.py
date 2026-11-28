"""Regenerate the optional interferometer GIF from the exact analytical SVG renderer."""
from pathlib import Path
import subprocess
from tempfile import TemporaryDirectory
from io import BytesIO
import cairosvg
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "images/notes/quantum-mechanics-v3/interference-sweep.gif"
with TemporaryDirectory() as directory:
    node = """
const fs=require('node:fs'),path=require('node:path');
const spec=require('./assets/js/qm-v3-visualizations.js').specs['interference-v3'];
for(let d=0;d<360;d+=15)fs.writeFileSync(path.join(process.argv[1],String(d).padStart(3,'0')+'.svg'),spec.render(d));
"""
    subprocess.run(["node", "-e", node, directory], cwd=ROOT, check=True)
    frames, duration = [], []
    for p in sorted(Path(directory).glob("*.svg")):
        image = Image.open(BytesIO(cairosvg.svg2png(url=str(p), output_width=760))).convert("RGB")
        frames.append(image.quantize(colors=96, method=Image.Quantize.MEDIANCUT))
        duration.append(850 if p.stem in ("000", "180") else 150)
    frames[0].save(OUT, save_all=True, append_images=frames[1:], duration=duration, loop=0, optimize=True, disposal=1)
print("Regenerated", OUT)
