"""Checks the site before it is published: no file over 5 MB, every local link, image and script exists,
and every public page has its search and share details, alt text and no third-party fonts.
Run: python scripts/check_site.py   (Python 3 standard library only; exits 1 on any problem)"""
import json, pathlib, re, subprocess, sys
from html.parser import HTMLParser
from urllib.parse import unquote, urlsplit

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = "abhinav-tarkar.github.io"
# These paths on the same domain are published by their own repositories.
OTHER_REPOS = {"pocket-bench", "card-pulse", "complaint-radar", "expert-copilot-app", "openpage-studio"}
MAX_BYTES = 5 * 1024 * 1024
SKIP_SCHEMES = {"http", "https", "mailto", "tel", "data", "javascript", "blob"}


class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.found = []
        self.base = False

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "base" and a.get("href"):
            self.base = True
        for name in ("href", "src", "poster"):
            if a.get(name):
                self.found.append((self.getpos()[0], a[name]))
        for part in (a.get("srcset") or "").split(","):
            if part.strip():
                self.found.append((self.getpos()[0], part.split()[0]))
        if tag == "meta" and (a.get("property") or a.get("name") or "") in ("og:image", "twitter:image", "og:url"):
            self.found.append((self.getpos()[0], a.get("content") or ""))


def problem_with(page, link):
    """Returns why a link is broken, or None."""
    parts = urlsplit(link.strip())
    if parts.hostname == SITE:
        path = unquote(parts.path).lstrip("/")
        if path.split("/")[0] in OTHER_REPOS:
            return None
        target = ROOT / path
    elif parts.scheme in SKIP_SCHEMES or parts.netloc or not parts.path:
        return None
    elif parts.scheme:
        return f"unknown link type '{parts.scheme}:'"
    elif parts.path.startswith("/"):
        target = ROOT / unquote(parts.path).lstrip("/")
    else:
        target = page.parent / unquote(parts.path)
    target = target.resolve()
    if target != ROOT and ROOT not in target.parents:
        return "points outside the site"
    if target.is_dir():
        target = target / "index.html"
    return None if target.is_file() else "file not found"


NEEDED = {"title": r"<title>[^<]+</title>", "description": r'name="description" content="[^"]+"', "canonical link": r'rel="canonical" href="https://',
          "share title": r'property="og:title"', "share image": r'property="og:image"', "share image alt": r'property="og:image:alt" content="[^"]+"', "language": r"<html[^>]*\blang="}


def page_problems(page, html):
    """Search and share details, for pages people can land on (not redirects, not noindex pages)."""
    found = []
    if "fonts.googleapis.com" in html:
        found.append("loads Google Fonts; keep the font file here instead")
    if re.search(r'name="viewport"[^>]*(maximum-scale|user-scalable)', html):
        found.append("stops people zooming in")
    found += [f"image without alt text: {tag[:80]}" for tag in re.findall(r"<img\b[^>]*>", html) if "alt=" not in tag]
    for block in re.findall(r'<script type="application/ld\+json">(.*?)</script>', html, re.S):
        try:
            json.loads(block)
        except ValueError as e:
            found.append(f"structured data is not valid JSON ({e})")
    if 'http-equiv="refresh"' in html or 'content="noindex' in html:
        return found
    found += [f"no {name}" for name, pattern in NEEDED.items() if not re.search(pattern, html)]
    canonical = re.search(r'rel="canonical" href="([^"]+)"', html)
    if canonical and f"<loc>{canonical[1]}</loc>" not in (ROOT / "sitemap.xml").read_text(encoding="utf-8"):
        found.append("not in sitemap.xml")
    return found


def main():
    listed = subprocess.run(["git", "ls-files", "-z", "--cached", "--others", "--exclude-standard"], cwd=ROOT, check=True, capture_output=True).stdout
    files = [ROOT / f for f in listed.decode().split("\0") if f and (ROOT / f).is_file()]
    problems = [f"{f.relative_to(ROOT)}: {f.stat().st_size / 1048576:.1f} MB is over the 5 MB limit" for f in files if f.stat().st_size > MAX_BYTES]
    pages = [f for f in files if f.suffix == ".html"]
    checked = 0
    for page in pages:
        html = page.read_text(encoding="utf-8")
        problems += [f"{page.relative_to(ROOT)}: {p}" for p in page_problems(page, html)]
        parser = Links()
        parser.feed(html)
        if parser.base:
            problems.append(f"{page.relative_to(ROOT)}: uses <base>, which this check does not support")
            continue
        for line, link in parser.found:
            checked += 1
            error = problem_with(page, link)
            if error:
                problems.append(f"{page.relative_to(ROOT)}:{line}: {link[:120]} ({error})")
    for p in problems:
        print("FAIL ", p)
    print(f"Checked {len(files)} files and {checked} links on {len(pages)} pages: {len(problems)} problem(s).")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
