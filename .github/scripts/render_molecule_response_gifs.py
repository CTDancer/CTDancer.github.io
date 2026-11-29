"""Generate deterministic parameter-sweep GIFs from the Part V SVG models.
Requires Node, pinned mathjax-full on NODE_PATH, Pillow and CairoSVG.
"""
import io,json,subprocess
from pathlib import Path
from PIL import Image
import cairosvg
root=Path(__file__).resolve().parents[2]
script=root/'assets/js/qm-molecule-response-visualizations.js'
folder=root/'images/notes/why-molecules-respond-differently'
# Compare static reference systems, not physical time. Endpoints are not duplicated.
for key, filename, low, high in [('coupling-response','coupling-response-sweep.gif',.1,1.5),('screening','screening-sweep.gif',-.8,4)]:
    values=[low+(high-low)*i/19 for i in range(20)]
    values+=values[-2:0:-1]
    values=[round(v,2) for v in values]
    js='const m=require(process.argv[1]);const s=m.specs[process.argv[2]];console.log(JSON.stringify(JSON.parse(process.argv[3]).map(v=>s.render(v))));'
    svgs=json.loads(subprocess.check_output(['node','-e',js,str(script),key,json.dumps(values)],cwd=root,text=True))
    frames=[]
    for svg in svgs:
        png=cairosvg.svg2png(bytestring=svg.encode(),output_width=950)
        image=Image.open(io.BytesIO(png)).convert('RGB')
        if not frames:
            palette=image.quantize(colors=128)
        frames.append(image.quantize(palette=palette,dither=Image.Dither.NONE))
    frames[0].save(folder/filename,save_all=True,append_images=frames[1:],duration=170,loop=0,optimize=True,disposal=1)
    with Image.open(folder/filename) as im: assert im.n_frames==len(values)
    print(filename,len(values),'frames')
