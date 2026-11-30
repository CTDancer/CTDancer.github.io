"""Generate reproducible GIF sweeps from the same Scientific Figure models as the webpage."""
from pathlib import Path
import io, json, subprocess
import cairosvg
from PIL import Image

root=Path(__file__).resolve().parents[2]
assets=root/'images/notes/electric-fields-and-chemical-catalysis'
for kind,values in [('orientation',[i*10 for i in range(19)]+[i*10 for i in range(17,0,-1)]),('two-site-reaction',[round(-1.5+i*.15,2) for i in range(21)]+[round(-1.5+i*.15,2) for i in range(19,0,-1)])]:
    js="const s=require('./assets/js/qm-catalysis-visualizations.js').specs[process.argv[1]]; console.log(JSON.stringify(JSON.parse(process.argv[2]).map(v=>s.render(v))));"
    svgs=json.loads(subprocess.check_output(['node','-e',js,kind,json.dumps(values)],cwd=root))
    frames=[Image.open(io.BytesIO(cairosvg.svg2png(bytestring=s.encode(),output_width=760))).convert('RGB') for s in svgs]
    # Shared palette gives stable colors and enables delta-frame compression.
    sample=Image.new('RGB',(frames[0].width,frames[0].height*3))
    for j,i in enumerate([0,len(frames)//4,len(frames)//2]):sample.paste(frames[i],(0,j*frames[0].height))
    palette=sample.quantize(colors=128)
    frames=[im.quantize(palette=palette,dither=Image.Dither.NONE) for im in frames]
    frames[0].save(assets/(kind+'-sweep.gif'),save_all=True,append_images=frames[1:],duration=160,loop=0,optimize=True,disposal=1)
    print(kind,len(frames))
