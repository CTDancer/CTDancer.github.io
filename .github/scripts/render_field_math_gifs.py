"""Render deterministic parameter sweeps using the same ScientificFigure models.
Requires Node, mathjax-full 3.2.1, cairosvg and Pillow. No auto-playing page embeds.
"""
from pathlib import Path
import io, os, subprocess, tempfile
import cairosvg
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
MODULE = ROOT / 'assets/js/qm-field-math-visualizations.js'
OUT = ROOT / 'images/notes/the-mathematics-of-electric-fields'
OUT.mkdir(parents=True, exist_ok=True)

def frames(key, values, name, duration=120):
    with tempfile.TemporaryDirectory() as tmp:
        script = "const fs=require('fs'), f=require(process.argv[1]).specs[process.argv[2]], v=JSON.parse(process.argv[3]);v.forEach((x,i)=>fs.writeFileSync(process.argv[4]+'/'+i+'.svg',f.render(x)));"
        import json
        subprocess.run(['node','-e',script,str(MODULE),key,json.dumps(values),tmp],check=True,cwd=ROOT)
        imgs=[]
        for i in range(len(values)):
            png=cairosvg.svg2png(url=str(Path(tmp)/f'{i}.svg'),output_width=760)
            imgs.append(Image.open(io.BytesIO(png)).convert('RGB'))
        # Shared palette avoids frame-to-frame colour jitter.
        sheet=Image.new('RGB',(imgs[0].width,imgs[0].height*len(imgs)))
        for i,im in enumerate(imgs): sheet.paste(im,(0,i*im.height))
        palette=sheet.quantize(colors=128,method=Image.Quantize.FASTOCTREE)
        pal=[im.quantize(palette=palette,dither=Image.Dither.NONE) for im in imgs]
        pal[0].save(OUT/name,save_all=True,append_images=pal[1:],duration=duration,loop=0,optimize=True,disposal=1)
        with Image.open(OUT/name) as im:
            assert im.n_frames==len(values), (name, im.n_frames,len(values))
        print(f'{name}: {len(values)} frames')

# Sample [0,360) once for a seamless geometric rotation. Other sweeps return to the start.
frames('rotation',[i*10 for i in range(36)],'rotation-sweep.gif',120)
frames('complex-analysis',[i*.3/20 for i in range(21)]+[i*.3/20 for i in range(19,0,-1)],'conformal-sweep.gif',120)
frames('poisson-kernel',[i*.9/18 for i in range(19)]+[i*.9/18 for i in range(17,0,-1)],'poisson-kernel-sweep.gif',140)
