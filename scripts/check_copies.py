"""Three pages have their source in another repository. This checks that the copies here are identical, so nobody edits the wrong one.
Run: python scripts/check_copies.py            compare with the public repositories
     python scripts/check_copies.py --update   fetch them            (Python 3 standard library only)"""
import pathlib, sys, urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
RAW = "https://raw.githubusercontent.com/abhinav-tarkar/"
COPIES = {  # folder here: (repository, folder there, files)
    "projects/upi-credit": ("upi-credit", "", ["index.html"]),
    "sql": ("sql-workbench", "page/", ["index.html", "lab.json"]),
    "data": ("india-payments-data", "page/", ["index.html"]),
}
different = []
for folder, (repo, there, files) in COPIES.items():
    for name in files:
        with urllib.request.urlopen(f"{RAW}{repo}/main/{there}{name}", timeout=30) as r:
            source = r.read()
        copy = ROOT / folder / name
        if not copy.exists() or copy.read_bytes() != source:
            different.append(f"{folder}/{name} differs from {repo}/{there}{name}")
            if "--update" in sys.argv:
                copy.write_bytes(source)
print("\n".join(different) if different else "Every copy is identical to its source.")
if different and "--update" in sys.argv:
    print("Updated.")
elif different:
    sys.exit("Change the page in its own repository, then run: python scripts/check_copies.py --update")
