"""Generate a parameter-sweep GIF from the same analytical SVG model as the webpage."""
from pathlib import Path
from io import BytesIO
import json
import subprocess
import cairosvg
from PIL import Image

root = Path(__file__).resolve().parents[2]
module = root / 'assets/js/qm-response-visualizations.js'
# Sweep both signs, return smoothly; each frame represents a distinct static state.
values = [round(-.8+.08*i, 2) for i in range(21)]
values += values[-2:0:-1]
js = 'const m=require(process.argv[1]);console.log(JSON.stringify(JSON.parse(process.argv[2]).map(v=>m.specs["oscillator-polarization"].render(v))))'
svgs = json.loads(subprocess.check_output(['node','-e',js,str(module),json.dumps(values)], text=True))
frames = [Image.open(BytesIO(cairosvg.svg2png(bytestring=s.encode(), output_width=660))).convert('RGB') for s in svgs]
output = root/'images/notes/electric-fields-and-electronic-response/oscillator-polarization-sweep.gif'
frames[0].save(output,save_all=True,append_images=frames[1:],duration=150,loop=0,optimize=True,disposal=2)
with Image.open(output) as im:
    assert im.n_frames == len(values)
    print(f'{im.n_frames} frames, {output.stat().st_size} bytes')
