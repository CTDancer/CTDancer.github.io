"""Validate Part III's Jekyll HTML, MathJax, and figure controls."""
import re
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path('_site')
html = (root / 'notes/physics/electron-density-and-dft/index.html').read_text()
assert '/assets/js/qm-dft-visualizations.js' in html
html = re.sub(r'<script\b[^>]*src=[^>]*>\s*</script>', '', html)
html = re.sub(r'<link\b[^>]*rel="stylesheet"[^>]*>', '', html)
html = html.replace('</head>', '<style>' + (root / 'assets/css/notes.css').read_text() + '</style></head>')
sources = [root/'assets/js/mathjax-config.js', Path('.github/figure-tools/node_modules/mathjax-full/es5/tex-svg-full.js'), root/'assets/js/scientific-figure.js', root/'assets/js/qm-dft-visualizations.js']
js = '\n'.join(p.read_text().replace('</script', '<\\/script') for p in sources)
html = html.replace('</body>', '<script>' + js + '</script></body>')
with sync_playwright() as p:
    browser = p.chromium.launch(args=['--no-sandbox'])
    page = browser.new_page(viewport={'width':1440, 'height':900})
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.set_content(html,wait_until='domcontentloaded')
    page.wait_for_function('document.querySelectorAll(".sf-controls:not([hidden])").length === 3',timeout=30000)
    assert page.locator('#note-content figure[data-sf-kind]').count()==7
    assert page.locator('#note-content .note-math-inline mjx-container').count()==156
    assert page.locator('#note-content .note-math-display mjx-container').count()==41
    assert page.locator('#note-content .note-math-emphasis mjx-container').count()==8
    assert page.locator('#note-content .note-math-emphasis [data-mml-node="menclose"]').count()==0
    for key,value,initial in [('inverse-mapping',3,-1.5),('constrained-search',-2,1.5),('hubbard-dimer',8,4)]:
        fig=page.locator(f'figure[data-sf-kind="{key}"]')
        slider=fig.locator('input[type=range]')
        before=fig.locator('.sf-graphic').inner_html()
        slider.evaluate('(e,v)=>{e.value=v;e.dispatchEvent(new Event("input",{bubbles:true}))}',str(value))
        assert float(slider.input_value())==value
        assert fig.locator('.sf-graphic').inner_html()!=before
        assert fig.locator('.sf-math').count()>1
        fig.locator('[data-sf-reset]').click()
        assert float(slider.input_value())==initial
    fig=page.locator('figure[data-sf-kind="hubbard-dimer"]')
    fig.locator('[data-sf-play]').click()
    page.wait_for_function('Number(document.querySelector("#sf-control-hubbard-dimer").value)>4')
    fig.locator('[data-sf-play]').click()
    value=fig.locator('input').input_value()
    page.wait_for_timeout(250)
    assert fig.locator('input').input_value()==value
    fig.locator('[data-sf-reset]').click()
    assert float(fig.locator('input').input_value())==4
    assert page.locator('#note-content details').count()==4
    assert page.locator('[data-mml-node="merror"]').count()==0
    assert not errors,errors
    page.set_viewport_size({'width':390,'height':844})
    assert fig.locator('.sf-graphic').evaluate('(e)=>e.clientWidth<e.scrollWidth')
    browser.close()
print('Part III: 197 formulas, eight color-emphasized equations, three sliders, play/pause/reset, four optional notes and mobile figure scrolling verified.')
