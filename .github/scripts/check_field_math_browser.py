"""Regression test Part VIII against actual Jekyll HTML and the pinned MathJax bundle."""
from pathlib import Path
import os, re
from playwright.sync_api import sync_playwright
root=Path(os.environ.get('SITE_ROOT','_site')).resolve()
mathjax=Path(os.environ.get('MATHJAX_BUNDLE','.github/figure-tools/node_modules/mathjax-full/es5/tex-svg-full.js')).resolve()
slug='notes/physics/the-mathematics-of-electric-fields/'
html=(root/slug/'index.html').read_text(encoding='utf-8')
html=re.sub(r'<script\b[^>]*>[\s\S]*?</script>','',html,flags=re.I)
html=re.sub(r'<link\b[^>]*rel=["\']stylesheet["\'][^>]*>','',html,flags=re.I)
html=html.replace('</head>','<style>'+(root/'assets/css/notes.css').read_text()+'</style></head>')
sources=[root/'assets/js/mathjax-config.js',mathjax,root/'assets/js/scientific-figure.js',root/'assets/js/qm-field-math-visualizations.js']
with sync_playwright() as p:
    launch={'args':['--no-sandbox']}
    if os.environ.get('CHROMIUM_PATH'): launch['executable_path']=os.environ['CHROMIUM_PATH']
    browser=p.chromium.launch(**launch)
    page=browser.new_page(viewport={'width':1440,'height':900})
    errors=[];warnings=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.on('console',lambda m: warnings.append(m.text) if m.type in ('warning','error') else None)
    page.set_content(html,wait_until='domcontentloaded')
    for source in sources: page.add_script_tag(content=source.read_text(encoding='utf-8'))
    try: page.wait_for_function('document.querySelectorAll(".sf-controls:not([hidden])").length===5',timeout=60000)
    except Exception as e: raise AssertionError(f'Controls failed: {errors}; {warnings}') from e
    assert page.locator('#note-content figure[data-sf-kind]').count()==13
    assert page.locator('#note-content .note-math-inline mjx-container').count()==209
    assert page.locator('#note-content .note-math-display mjx-container').count()==40
    assert page.locator('#note-content .note-math-emphasis mjx-container').count()==2
    assert page.locator('#note-content .note-math-emphasis [data-mml-node="menclose"]').count()==0
    assert page.locator('#note-content details').count()==3
    assert page.locator('.sf-controls input[type=range]').count()==6
    for key,value,initial in [('rotation',90,35),('convergence',5,15),('complex-analysis',.1,.3),('whittaker-projection',40,90),('poisson-kernel',.85,.65)]:
        fig=page.locator(f'figure[data-sf-kind="{key}"]'); slider=fig.locator(f'#sf-control-{key}')
        before=fig.locator('.sf-graphic').inner_html()
        slider.evaluate('(e,v)=>{e.value=v;e.dispatchEvent(new Event("input",{bubbles:true}))}',str(value))
        assert float(slider.input_value())==value
        assert fig.locator('.sf-graphic').inner_html()!=before,key
        assert fig.locator('.sf-math').count()>1
        assert fig.locator('[data-mml-node="merror"]').count()==0
        fig.locator('[data-sf-reset]').click()
        assert float(slider.input_value())==initial,key
    fig=page.locator('#convergence');other=fig.locator('#sf-position-convergence');before=fig.locator('.sf-graphic').inner_html()
    other.evaluate('(e)=>{e.value=.95;e.dispatchEvent(new Event("input",{bubbles:true}))}')
    assert fig.locator('.sf-graphic').inner_html()!=before
    assert fig.locator('#sf-position-output').inner_text()=='0.95'
    fig.locator('[data-sf-reset]').click();assert float(other.input_value())==.85
    fig=page.locator('#rotation');fig.locator('[data-sf-play]').click()
    page.wait_for_function('Number(document.querySelector("#sf-control-rotation").value)>35')
    fig.locator('[data-sf-play]').click();paused=fig.locator('input').input_value();page.wait_for_timeout(350)
    assert fig.locator('input').input_value()==paused
    fig.locator('[data-sf-reset]').click();assert float(fig.locator('input').input_value())==35
    assert page.locator('[data-mml-node="merror"]').count()==0
    assert not errors,errors
    assert not [w for w in warnings if 'Scientific figure update failed' in w or 'Static figures remain available' in w],warnings
    page.set_viewport_size({'width':390,'height':844})
    assert fig.locator('.sf-graphic').evaluate('(e)=>e.clientWidth<e.scrollWidth')
    for link in page.locator('#note-content a.sf-full').all():
        href=link.get_attribute('href');assert href.startswith('/images/notes/the-mathematics-of-electric-fields/'),href
        data=(root/href.lstrip('/')).read_bytes()
        assert data.startswith(b'<svg') if href.endswith('.svg') else data.startswith((b'GIF89a',b'GIF87a'))
    browser.close()
print('Part VIII: 249 formulas, two emphasized equations, thirteen figures, six controls, playback/reset, three optional notes and mobile scrolling verified.')
