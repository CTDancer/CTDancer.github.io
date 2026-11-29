"""Verify four note categories, responsive reading width and persistent navigation."""
import re
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path("_site")
article = "notes/physics/quantum-mechanics-of-molecules/index.html"
pages = [
    ("index.html", "Home", "page"),
    ("publications/index.html", "Publications", "page"),
    ("notes/index.html", "Notes", "page"),
    (article, "Notes", "location"),
    ("cv/index.html", "CV", "page"),
]
styles = (root / "assets/css/notes.css").read_text()
main_css = root / "assets/css/main.css"
if main_css.exists():
    styles = main_css.read_text() + "\n" + styles

def load(page, path):
    html = (root / path).read_text()
    # Inspect generated HTML and styles without external CDN or navigation scripts.
    html = re.sub(r"<script\b[^>]*>[\s\S]*?</script>", "", html, flags=re.I)
    html = re.sub(r"<link\b[^>]*rel=[\"']stylesheet[\"'][^>]*>", "", html, flags=re.I)
    html = html.replace("</head>", "<style>" + styles + "</style></head>")
    page.set_content(html, wait_until="domcontentloaded")

with sync_playwright() as p:
    browser = p.chromium.launch(args=["--no-sandbox"])
    page = browser.new_page(viewport={"width": 1600, "height": 950})
    page.route("**/*", lambda route: route.abort())
    for path, label, state in pages:
        load(page, path)
        active = page.locator("#site-nav a[aria-current]")
        assert active.count() == 1, (path, active.count())
        assert active.inner_text().strip() == label, path
        assert active.get_attribute("aria-current") == state, path
        assert active.evaluate("(e)=>getComputedStyle(e).color") == "rgb(48, 108, 83)", path
        active.evaluate("(e)=>e.style.setProperty('transition', 'none')")
        page.wait_for_function("getComputedStyle(document.querySelector('#site-nav a[aria-current]'), '::before').transform === 'matrix(1, 0, 0, 1, 0, 0)'")

    load(page, "notes/index.html")
    cards = page.locator(".notes-topics > .notes-topic")
    assert cards.all_inner_texts() == ["Mathematics", "Physics", "Biology & Chemistry", "Artificial Intelligence"]
    assert cards.locator("span,small").count() == 0
    assert page.locator(".notes-group").count() == 4
    assert page.locator(".notes-topics").evaluate("(e)=>getComputedStyle(e).gridTemplateColumns.split(' ').length") == 4
    assert cards.nth(0).bounding_box()["y"] == cards.nth(3).bounding_box()["y"]

    page.set_viewport_size({"width": 390, "height": 844})
    assert page.locator(".notes-topics").evaluate("(e)=>getComputedStyle(e).gridTemplateColumns.split(' ').length") == 2

    page.set_viewport_size({"width": 1600, "height": 950})
    load(page, article)
    page.locator(".note-toc").evaluate("(e)=>e.hidden=false")
    article_box = page.locator(".note-content").bounding_box()
    root_px = page.locator("html").evaluate("(e)=>parseFloat(getComputedStyle(e).fontSize)")
    assert article_box["width"] > 49 * root_px, article_box
    assert abs(page.locator(".note-content").evaluate("(e)=>parseFloat(getComputedStyle(e).fontSize)") - 1.12 * root_px) < .1
    assert abs(page.locator(".note-toc").evaluate("(e)=>parseFloat(getComputedStyle(e).fontSize)") - .90 * root_px) < .1
    assert page.locator(".note-content").evaluate("(e)=>getComputedStyle(e).maxWidth") == f"{68 * root_px:g}px"
    page.set_viewport_size({"width": 390, "height": 844})
    assert page.locator(".note-columns").evaluate("(e)=>getComputedStyle(e).gridTemplateColumns.split(' ').length") == 1
    assert page.locator(".note-content").bounding_box()["width"] <= 390
    # Check both adjacent links on a middle installment at desktop and mobile sizes.
    middle = "notes/physics/electron-density-and-dft/index.html"
    page.set_viewport_size({"width": 1600, "height": 950})
    load(page, middle)
    page.locator(".note-toc").evaluate("(e)=>e.hidden=false")
    assert page.locator(".note-pager").count() == 2
    top_pager = page.locator(".note-header .note-pager--top")
    pager = page.locator(".note-footer .note-pager--bottom")
    assert top_pager.count() == 1 and pager.count() == 1
    assert top_pager.locator("a[rel=prev]").get_attribute("href") == pager.locator("a[rel=prev]").get_attribute("href")
    assert top_pager.locator("a[rel=next]").get_attribute("href") == pager.locator("a[rel=next]").get_attribute("href")
    assert top_pager.bounding_box()["y"] < page.locator(".note-content").bounding_box()["y"]
    assert top_pager.bounding_box()["y"] + top_pager.bounding_box()["height"] < 950
    for nav in (top_pager, pager):
        assert abs(nav.locator(".note-pager__label").first.evaluate("(e)=>parseFloat(getComputedStyle(e).fontSize)") - 1.15 * root_px) < .1
        assert abs(nav.locator(".note-pager__title").first.evaluate("(e)=>parseFloat(getComputedStyle(e).fontSize)") - 1.00 * root_px) < .1
    previous = pager.locator("a[rel=prev]")
    following = pager.locator("a[rel=next]")
    assert previous.get_attribute("href") == "/notes/physics/quantum-mechanics-of-chemical-bonds/"
    assert following.get_attribute("href") == "/notes/physics/electric-fields-and-electronic-response/"
    assert previous.locator(".note-pager__title").inner_text() == "What Is a Chemical Bond, Really?"
    assert following.locator(".note-pager__title").inner_text() == "How Do Electric Fields Reshape Electronic Structure?"
    assert previous.locator(".note-pager__label").evaluate("(e)=>getComputedStyle(e).color") == "rgb(48, 108, 83)"
    assert previous.locator(".note-pager__title").evaluate("(e)=>getComputedStyle(e).color") == "rgb(101, 113, 123)"
    assert previous.locator(".note-pager__title").evaluate("(e)=>parseFloat(getComputedStyle(e).fontSize)") < previous.locator(".note-pager__label").evaluate("(e)=>parseFloat(getComputedStyle(e).fontSize)")
    assert previous.bounding_box()["y"] == following.bounding_box()["y"]
    assert previous.bounding_box()["x"] < following.bounding_box()["x"]
    assert abs(pager.bounding_box()["x"] - page.locator(".note-content").bounding_box()["x"]) < 1
    page.set_viewport_size({"width": 390, "height": 844})
    assert following.bounding_box()["y"] > previous.bounding_box()["y"]
    assert pager.bounding_box()["width"] <= 390
    assert top_pager.bounding_box()["width"] <= 390
    assert top_pager.locator("a[rel=next]").bounding_box()["y"] > top_pager.locator("a[rel=prev]").bounding_box()["y"]
    assert following.evaluate("(e)=>e.scrollWidth <= e.clientWidth + 1")
    page.emulate_media(media="print")
    assert page.locator(".note-footer").evaluate("(e)=>getComputedStyle(e).display") == "none"
    assert top_pager.evaluate("(e)=>getComputedStyle(e).display") == "none"
    page.emulate_media(media="screen")
    browser.close()
print("Four title-only categories, active navigation, wide reader and responsive layout verified.")
