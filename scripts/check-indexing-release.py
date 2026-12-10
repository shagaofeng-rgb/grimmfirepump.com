"""Read-only regression check against a local build or the public GRIMM site."""

import argparse
import re
import subprocess
from html.parser import HTMLParser

ORIGIN = "https://www.grimmfirepump.com"
DESKTOP = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36"
MOBILE = "Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 Chrome/131.0.0.0 Mobile Safari/537.36"
CRAWLER = MOBILE + " (compatible; Googlebot/2.1; +http://www.google.com/bot.html)"
MODELS = {
    "industrial-plant-fire-protection": ["cq-stainless-steel-magnetic-drive-pump", "cqf-plastic-magnetic-drive-pump",
                                        "mp-magnetic-drive-centrifugal-pump", "zcq-self-priming-stainless-steel-magnetic-drive-pump",
                                        "g-series-single-screw-pump"],
    "oil-gas-fire-pump-package": ["cyz-a-self-priming-centrifugal-pump", "diesel-engine-long-shaft-fire-pump"],
    "power-plant-fire-pump-system": ["double-suction-split-case-pump"],
    "warehouse-fire-protection": ["skid-mounted-diesel-engine-fire-pump-set"],
}


def check(ok, message):
    if not ok:
        raise ValueError(message)


class Document(HTMLParser):
    def __init__(self):
        super().__init__()
        self.head = False
        self.canonical, self.alternates, self.robots = [], {}, []
        self.sections, self.links, self.article, self.cards = [], [], False, set()
        self.current, self.lang, self.direction = [], "", ""

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "head":
            self.head = True
        elif tag == "html":
            self.lang, self.direction = a.get("lang"), a.get("dir")
        elif tag == "link" and a.get("rel") == "canonical":
            self.canonical.append((self.head, a.get("href")))
        elif tag == "link" and self.head and a.get("rel") == "alternate" and "hreflang" in a:
            self.alternates.setdefault(a["hreflang"], []).append(a.get("href"))
        elif tag == "meta" and a.get("name") in ("robots", "googlebot"):
            self.robots.extend((a.get("content") or "").lower().replace(" ", "").split(","))
        elif tag == "section":
            self.sections.append(a.get("aria-label", ""))
        elif tag == "article":
            self.article = "interior-product-card" in a.get("class", "").split()
        elif tag == "a" and a.get("href"):
            href = a["href"]
            self.links.append((tuple(self.sections), href))
            if self.article:
                self.cards.add(href)
            if a.get("aria-current") == "page":
                self.current.append(href)

    def handle_endtag(self, tag):
        if tag == "head":
            self.head = False
        elif tag == "article":
            self.article = False
        elif tag == "section" and self.sections:
            self.sections.pop()


def main(base):
    count = 0

    def fetch(path, expected, agent=DESKTOP, index=True):
        nonlocal count
        raw = subprocess.check_output(["curl", "--silent", "--show-error", "--compressed", "--max-time", "30",
                                       "--user-agent", agent, "--write-out", "\n%{http_code}", base + path])
        html, status = raw.rsplit(b"\n", 1)
        check(status == b"200", f"{path}: HTTP {status!r}, expected direct 200")
        doc = Document()
        doc.feed(html.decode())
        check(doc.canonical == [(True, ORIGIN + expected)], f"{path}: canonicals (in head, URL) = {doc.canonical}")
        check(("noindex" in doc.robots or "none" in doc.robots) != index, f"{path}: robots {doc.robots}")
        count += 1
        return doc

    first = fetch("/products", "/products")
    last = max([1] + [int(match[1]) for _, href in first.links if (match := re.fullmatch(r"/products\?page=(\d+)", href))])
    seen = set()
    for page in range(1, last + 1):
        path = "/products" if page == 1 else f"/products?page={page}"
        doc = first if page == 1 else fetch(path, path)
        check(path in doc.current and 0 < len(doc.cards) <= 6, f"{path}: incorrect cards or pagination")
        check(not (seen & doc.cards), f"{path}: products repeated across pages")
        seen.update(doc.cards)
    for path, expected, index in [("?page=1", "/products", True), ("?page=bogus", "/products", True),
                                  ("?page=99999", f"/products?page={last}", True),
                                  ("?page=02&utm_source=qa", "/products?page=2", True),
                                  ("?group=pumps&page=2", "/products", True),
                                  ("?sort=name&page=2", "/products", False), ("?q=EDJ", "/products", False)]:
        fetch("/products" + path, expected, index=index)
    print(f"Catalog: {last} distinct canonical pages; {len(seen)} distinct product links; 7 URL variants passed.", flush=True)

    for app, models in MODELS.items():
        source = "/applications/" + app
        doc = fetch(source, source)
        linked = {href for sections, href in doc.links if "Pump models by duty" in sections}
        for slug in models:
            path = "/products/" + slug
            check(path in linked and path in seen, f"{source}: missing contextual or catalog link to {path}")
            product = fetch(path, path)
            check(any("Overview" in sections and href == source for sections, href in product.links),
                  f"{path}: missing overview backlink to {source}")
        print(f"{source}: {len(models)} model links, details, and backlinks passed.", flush=True)

    alternates = {code: [ORIGIN + ("" if code in ("en", "x-default") else "/" + code) + "/factory"]
                  for code in ("en", "es", "ru", "ar", "fr", "pt", "x-default")}
    for code in ("pt", "ar", "en", "es", "ru", "fr"):
        path = ("" if code == "en" else "/" + code) + "/factory"
        for agent in ((DESKTOP, MOBILE, CRAWLER) if code in ("pt", "ar") else (DESKTOP,)):
            doc = fetch(path, path, agent)
            check(doc.alternates == alternates, f"{path}: incorrect language links in head: {doc.alternates}")
            check(doc.lang == ("pt-BR" if code == "pt" else code) and doc.direction == ("rtl" if code == "ar" else "ltr"),
                  f"{path}: incorrect lang/dir: {doc.lang}/{doc.direction}")
    print("Factory: all six reciprocal language versions; Portuguese and Arabic passed for desktop, mobile and crawler HTML.", flush=True)
    blog = fetch("/blog", "/blog", CRAWLER)
    check("index" in blog.robots and any(href.startswith("/blog/") for _, href in blog.links), "/blog: index or article links missing")
    print(f"Blog: HTTP 200, index allowed, self-canonical, article links present. {count} GET checks passed.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("base", help="Build URL without a trailing slash")
    main(parser.parse_args().base.rstrip("/"))
