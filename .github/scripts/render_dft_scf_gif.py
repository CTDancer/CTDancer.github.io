"""Render the nonlooping SCF iteration animation from the shared DFT SVG model.

Dependencies: node, pinned mathjax-full from .github/figure-tools, cairosvg, Pillow.
Run at repository root with NODE_PATH pointing to the pinned node_modules.
"""
import io
import json
import subprocess
from pathlib import Path
import cairosvg
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
command = """const m=require('./assets/js/qm-dft-visualizations.js');
console.log(JSON.stringify(Array.from({length:15},(_,k)=>m.specs['scf-loop'].render(k))));"""
svg_frames = json.loads(subprocess.check_output(['node','-e',command],cwd=ROOT,text=True))
frames = [Image.open(io.BytesIO(cairosvg.svg2png(bytestring=s.encode(),output_width=760))).convert('RGB').quantize(colors=128) for s in svg_frames]
output = ROOT / 'images/notes/electron-density-and-dft/scf-iterations.gif'
frames[0].save(output,save_all=True,append_images=frames[1:],duration=[700]*14+[2000],disposal=2,optimize=True)
print(output)
