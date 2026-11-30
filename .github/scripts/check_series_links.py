"""Verify cross-links between published installments of the quantum mechanics series."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlparse
import re

ROOT = Path("_site")
SLUGS = [
    "quantum-mechanics-of-molecules",
    "quantum-mechanics-of-chemical-bonds",
    "electron-density-and-dft",
    "electric-fields-and-electronic-response",
    "why-molecules-respond-differently",
    "electrons-and-nuclear-forces",
    "electric-fields-and-chemical-catalysis",
    "the-mathematics-of-electric-fields",
]
ROMANS = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"]
URLS = [f"/notes/physics/{slug}/" for slug in SLUGS]
TARGET = dict(zip(ROMANS, URLS))
# Minimum numbers ensure the existing cross-references are not lost; future links
# to new installments can be added without needing to reduce any checks.
MINIMUM = [2, 10, 7, 9, 13, 19, 21, 3]


class Check(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.active = False
        self.depth = 0
        self.link = None
        self.links = []
        self.plain = []
        self.heading = None
        self.references = False

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "article":
            if not self.active and "note-content" in a.get("class", "").split():
                self.active = True
                self.depth = 1
            elif self.active:
                self.depth += 1
        if not self.active:
            return
        if tag == "h2":
            self.heading = []
        if tag == "a":
            self.link = [a.get("href", ""), []]

    def handle_data(self, data):
        if not self.active:
            return
        if self.heading is not None:
            self.heading.append(data)
        if self.link is not None:
            self.link[1].append(data)
        elif not self.references:
            self.plain.append(data)

    def handle_endtag(self, tag):
        if not self.active:
            return
        if tag == "h2" and self.heading is not None:
            if "".join(self.heading).strip().lower() in {
                "further reading", "references", "references and further reading"
            }:
                self.references = True
            self.heading = None
        if tag == "a" and self.link is not None:
            href, label = self.link
            self.links.append((href, "".join(label).strip(), self.references))
            self.link = None
            if not self.references:
                self.plain.append(" [linked] ")
        if tag == "article":
            self.depth -= 1
            if self.depth == 0:
                self.active = False


for i, source in enumerate(URLS):
    page = ROOT / source.strip("/") / "index.html"
    check = Check()
    check.feed(page.read_text(encoding="utf-8"))
    # External scholarly titles are not cross-references to this series.
    missing = re.findall(r"\bParts?\s+(?:VIII|VII|VI|IV|III|II|V|I)\b", " ".join(check.plain))
    assert not missing, (source, missing)
    count = 0
    for href, label, is_reference in check.links:
        parsed = urlparse(href)
        if parsed.netloc not in ("", "ctdancer.github.io"):
            continue
        if parsed.path in URLS:
            assert (ROOT / parsed.path.strip("/") / "index.html").is_file(), (source, href)
            if not is_reference:
                count += 1
                numeral = re.fullmatch(r"(?:Part )?(VIII|VII|VI|IV|III|II|V|I)", label)
                if numeral:
                    assert parsed.path == TARGET[numeral.group(1)], (source, label, href)
    assert count >= MINIMUM[i], (source, count, MINIMUM[i])
    print(f"Part {ROMANS[i]}: {count} valid series links, no unlinked published Part references")
