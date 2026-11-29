"""Verify adjacent-note links and titles against the generated Notes index."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlparse

ROOT = Path("_site")

class Index(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.groups = []
        self.group = None
        self.card = None
        self.in_title = False

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        classes = a.get("class", "").split()
        if tag == "section" and "notes-group" in classes:
            self.group = []
            self.groups.append(self.group)
        elif tag == "article" and "note-card" in classes and self.group is not None:
            self.card = [a["data-note-url"], []]
        elif tag == "h3" and self.card is not None:
            self.in_title = True

    def handle_data(self, data):
        if self.in_title:
            self.card[1].append(data)

    def handle_endtag(self, tag):
        if tag == "h3":
            self.in_title = False
        elif tag == "article" and self.card is not None:
            self.group.append((self.card[0], "".join(self.card[1]).strip()))
            self.card = None
        elif tag == "section":
            self.group = None

class Pager(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.inside = False
        self.current = None
        self.label = None
        self.links = []
        self.nav_count = 0
        self.positions = []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        classes = a.get("class", "").split()
        if tag == "nav" and "note-pager" in classes:
            self.inside = True
            self.nav_count += 1
            position = "top" if "note-pager--top" in classes else "bottom"
            self.positions.append(position)
            assert a.get("aria-label") == ("Blog navigation at start" if position == "top" else "Blog navigation at end")
        if self.inside and tag == "a":
            self.current = [a.get("rel"), a.get("href"), []]
        if self.current is not None and tag == "span" and "note-pager__title" in classes:
            self.label = self.current[2]

    def handle_data(self, data):
        if self.label is not None:
            self.label.append(data)

    def handle_endtag(self, tag):
        if tag == "span" and self.label is not None:
            self.label = None
        if tag == "a" and self.current is not None:
            self.links.append((self.current[0], self.current[1], "".join(self.current[2]).strip()))
            self.current = None
        if tag == "nav" and self.inside:
            self.inside = False

index = Index()
index.feed((ROOT / "notes/index.html").read_text(encoding="utf-8"))
assert sum(len(group) for group in index.groups) >= 6
seen = set()
for group in index.groups:
    for i, (url, title) in enumerate(group):
        assert url not in seen, url
        seen.add(url)
        path = ROOT / urlparse(url).path.strip("/") / "index.html"
        parser = Pager()
        parser.feed(path.read_text(encoding="utf-8"))
        expected = []
        if i > 0:
            expected.append(("prev", *group[i-1]))
        if i+1 < len(group):
            expected.append(("next", *group[i+1]))
        assert parser.links == expected * 2, (url, parser.links, expected * 2)
        assert parser.nav_count == (2 if expected else 0), url
        assert parser.positions == (["top", "bottom"] if expected else []), url
print(f"Previous/next Blog navigation verified on all {len(seen)} published notes.")
