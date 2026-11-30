"""Verify the public learning-note order and absence of visible date metadata."""
from html.parser import HTMLParser
from pathlib import Path
import re

root = Path("_site")
expected = [
    "/notes/physics/quantum-mechanics-of-molecules/",
    "/notes/physics/quantum-mechanics-of-chemical-bonds/",
    "/notes/physics/electron-density-and-dft/",
    "/notes/physics/electric-fields-and-electronic-response/",
    "/notes/physics/why-molecules-respond-differently/",
    "/notes/physics/electrons-and-nuclear-forces/",
    "/notes/physics/electric-fields-and-chemical-catalysis/",
    "/notes/physics/the-mathematics-of-electric-fields/",
]

class Check(HTMLParser):
    def __init__(self):
        super().__init__()
        self.urls = []
        self.meta_text = []
        self.in_meta = False
        self.publication_timestamp = False

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        classes = a.get("class", "").split()
        if tag == "article" and "note-card" in classes:
            self.urls.append(a.get("data-note-url"))
        if tag == "p" and "note-meta" in classes:
            self.in_meta = True
        if tag == "meta" and a.get("property") == "article:published_time":
            self.publication_timestamp = True

    def handle_endtag(self, tag):
        if tag == "p":
            self.in_meta = False

    def handle_data(self, data):
        if self.in_meta:
            self.meta_text.append(data)

def check_page(path):
    p = Check()
    p.feed(path.read_text(encoding="utf-8"))
    assert not re.search(r"\b(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\s+\d{1,2},\s+\d{4}\b", " ".join(p.meta_text)), path
    assert not p.publication_timestamp, path
    return p

p = check_page(root / "notes/index.html")
assert [u for u in p.urls if u in expected] == expected, p.urls
for url in expected:
    check_page(root / url.strip("/") / "index.html")

print("Notes: reading order I, II, III, IV, V, VI, VII, VIII and hidden publication dates verified.")
