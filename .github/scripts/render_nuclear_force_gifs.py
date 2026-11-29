"""Regenerate Part VI GIFs with the same models as the static and live SVGs.
Requires Node + pinned MathJax, CairoSVG, Pillow. No external data.
"""
import io, json, subprocess
from pathlib import Path
import cairosvg
from PIL import Image

root = Path(__file__).resolve().parents[2]
module = root / 'assets/js/qm-nuclear-force-visualizations.js'
folder = root / 'images/notes/electrons-and-nuclear-forces'
folder.mkdir(parents=True, exist_ok=True)

def frames(kind, values, name, duration, loop):
    code = 'const a=require(process.argv[1]);const s=a.specs[process.argv[2]];console.log(JSON.stringify(JSON.parse(process.argv[3]).map(v=>s.render(v))));'
    svg = json.loads(subprocess.check_output(['node','-e',code,str(module),kind,json.dumps(values)],text=True))
    rgb = [Image.open(io.BytesIO(cairosvg.svg2png(bytestring=v.encode(),output_width=760))).convert('RGB') for v in svg]
    palette = rgb[0].quantize(colors=96,method=Image.Quantize.MEDIANCUT)
    images = [im.quantize(palette=palette,dither=Image.Dither.NONE) for im in rgb]
    options = dict(save_all=True,append_images=images[1:],duration=duration,optimize=True,disposal=1)
    if loop is not None: options['loop']=loop
    images[0].save(folder/name, **options)
    im=Image.open(folder/name); assert im.n_frames==len(values),(name,im.n_frames,len(values))
    print(name,im.n_frames,(folder/name).stat().st_size)

# Reversible parameter sweep, not physical time.
values=[round(-1+2*i/20,5) for i in range(21)]
frames('coupled-model',values+values[-2:0:-1],'coupled-model-sweep.gif',135,0)
# Forward physical model time only. Finite playback; incommensurate periods.
frames('nuclear-motion',[round(3*i/47,5) for i in range(48)],'nuclear-motion.gif',120,None)
