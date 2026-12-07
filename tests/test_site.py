"""Dependency-free structural and link checks for the static portfolio."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import unittest

ROOT = Path(__file__).resolve().parents[1]
ALIASES = {"projects.html": "work", "resume.html": "about", "blog.html": "lab", "contact.html": "contact"}


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.ids = []
        self.links = []
        self.refresh = []
        self.h1s = 0
        self.feed(path.read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if "id" in a:
            self.ids.append(a["id"])
        if tag in ("a", "link") and a.get("href"):
            self.links.append(a["href"])
        if tag == "meta" and a.get("http-equiv", "").lower() == "refresh":
            self.refresh.append(a["content"].split("url=", 1)[-1])
        if tag == "h1":
            self.h1s += 1


class PortfolioTests(unittest.TestCase):
    def test_internal_targets_and_unique_ids(self):
        for path in ROOT.glob("*.html"):
            with self.subTest(page=path.name):
                page = Page(path)
                self.assertEqual(len(page.ids), len(set(page.ids)))
                self.assertEqual(page.h1s, 1)
                for url in page.links + page.refresh:
                    parsed = urlsplit(url)
                    if parsed.scheme or parsed.netloc:
                        continue
                    target = path.parent / unquote(parsed.path) if parsed.path else path
                    self.assertTrue(target.is_file(), url)
                    if parsed.fragment:
                        self.assertIn(parsed.fragment, Page(target).ids, url)

    def test_legacy_routes_and_fallback_links(self):
        for filename, target in ALIASES.items():
            with self.subTest(page=filename):
                page = Page(ROOT / filename)
                url = f"./index.html#{target}"
                self.assertEqual(page.refresh, [url])
                self.assertIn(url, page.links)

    def test_recruiter_links(self):
        links = Page(ROOT / "index.html").links
        for repo in ("The-Interview-Agent", "Conflux", "Fake_News_Detection_Using_NLP"):
            self.assertIn(f"https://github.com/c-sidd/{repo}", links)
        self.assertIn("https://in.linkedin.com/in/chandrachud-siddharth", links)
        self.assertTrue(any(link.startswith("mailto:") for link in links))


if __name__ == "__main__":
    unittest.main()
