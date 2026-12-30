"""Checks the site before it is published: no file over 5 MB, and every local link, image and script exists.
Run: python scripts/check_site.py   (Python 3 standard library only; exits 1 on any problem)"""
import pathlib, subprocess, sys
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


def main():
    listed = subprocess.run(["git", "ls-files", "-z", "--cached", "--others", "--exclude-standard"], cwd=ROOT, check=True, capture_output=True).stdout
    files = [ROOT / f for f in listed.decode().split("\0") if f and (ROOT / f).is_file()]
    problems = [f"{f.relative_to(ROOT)}: {f.stat().st_size / 1048576:.1f} MB is over the 5 MB limit" for f in files if f.stat().st_size > MAX_BYTES]
    pages = [f for f in files if f.suffix == ".html"]
    checked = 0
    for page in pages:
        parser = Links()
        parser.feed(page.read_text(encoding="utf-8"))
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
