"""Browser test. Needs: pip install playwright openpyxl. Set EXCELJS to a local copy of exceljs.min.js to run offline."""
import json, os, sys, time, threading, functools, http.server, tempfile, pathlib
import openpyxl
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).parent.parent; TMP = pathlib.Path(tempfile.mkdtemp()); XL = os.environ.get("EXCELJS"); SHOT = os.environ.get("SHOTS")
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Q, directory=str(ROOT))); threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = f"http://127.0.0.1:{srv.server_port}/index.html"; res = []
def ck(n, ok, info=""): res.append(bool(ok)); print("PASS" if ok else "FAIL", n, "" if ok else "-> " + str(info)[:300])
def w(n, t): p = TMP / n; p.write_text(t, encoding="utf-8"); return str(p)
with sync_playwright() as p:
    b = p.chromium.launch(); c = b.new_context(viewport={"width": 1280, "height": 900}, accept_downloads=True); g = c.new_page(); g.set_default_timeout(8000); errs = []
    g.on("pageerror", lambda e: errs.append(str(e))); g.on("console", lambda m: errs.append(m.text) if m.type == "error" and "ERR_FAILED" not in m.text else None)
    c.route("**/fonts.googleapis.com/**", lambda r: r.abort())
    if XL: c.route("**/exceljs.min.js", lambda r: r.fulfill(path=XL, content_type="application/javascript", headers={"access-control-allow-origin": "*"}))
    T = g.inner_text; go = lambda v: (g.click(f"nav [data-go={v}]"), g.wait_for_selector(f"nav [data-go={v}][aria-current=page]"))
    g.goto(URL); g.wait_for_selector("#figs"); lead = T("#figs"); print(lead.replace("\n", " ")); ck("sample opens", "5 days" in lead)
    if SHOT: g.screenshot(path=SHOT + "/1.png", full_page=True)
    g.click("#play")
    for i in range(8):
        g.wait_for_timeout(150); ck(f"demo step {i+1}", f"Step {i+1} of 8" in T("#tour") and g.locator(".lit").count() == 1, T("#tour"))
        if SHOT and i in (2, 4): g.screenshot(path=f"{SHOT}/d{i+1}.png")
        g.click("#tour .main")
    ck("demo closes", not g.is_visible("#tour")); go("overview"); before = T("#figs .lead")
    g.click("[data-why=number]"); g.click("#docs .link"); g.click("[data-ok]"); ck("confirming moves credit", T("#figs .lead") != before, T("#figs .lead"))
    go("suppliers"); g.fill("#owner", "Priya"); g.press("#owner", "Tab"); g.fill("#promise", "2026-12-10"); g.press("#promise", "Tab"); g.click("[data-act=sent]"); ck("overdue promise shown", "Promise overdue" in T("#cases"), T("#cases")); ck("next tone", g.input_value("#level") == "1")
    g.wait_for_timeout(500); g.reload(); g.wait_for_selector("#owner"); ck("work kept after reload", g.input_value("#owner") == "Priya")
    go("checks"); ck("180-day warning", "Pay within 6 days" in T("#view"))
    go("files"); got = []
    for i in range(3):
        with g.expect_download() as d: g.click(f"[data-smp='{i}']")
        f = TMP / d.value.suggested_filename; d.value.save_as(f); got.append(str(f))
    with g.expect_download() as d: g.click("[data-act=proj]")
    proj = TMP / "proj.json"; d.value.save_as(proj)
    if XL:
        with g.expect_download() as d: g.click("[data-act=xlsx]")
        x = TMP / "r.xlsx"; d.value.save_as(x); wb = openpyxl.load_workbook(x); ck("Excel report opens", wb.sheetnames[0] == "Summary" and len(wb.sheetnames) == 7, wb.sheetnames)
        claim = wb["Summary"]["B7"].value; tot = sum(r[13] for r in wb["All documents"].iter_rows(min_row=2, values_only=True)); ck("report adds up", abs(claim - tot) < .01, (claim, tot))
    with g.expect_download() as d: g.click("[data-act=csv]")
    ck("CSV export", (d.value.path()).stat().st_size > 2000)
    g.click("[data-act=wipe]"); g.click("[data-act=wipe]"); go("overview"); ck("empty state", "Add two files" in T("#view"))
    go("files"); g.set_input_files("#freg", got[0]); g.wait_for_selector("text=documents read"); g.set_input_files("#f2b", got[1:]); g.wait_for_selector("text=GSTR2B-Karnataka"); g.fill("#asof", "2026-12-15"); g.press("#asof", "Tab"); go("overview"); ck("real import equals the sample", T("#figs") == lead, T("#figs")); ck("no sample banner", not g.is_visible("#banner"))
    go("files"); g.set_input_files("#fproj", str(proj)); g.wait_for_timeout(300); go("suppliers"); ck("project reopens", g.input_value("#owner") == "Priya")
    go("files")
    for n, f, want in [("bad JSON", w("a.json", "{x"), "not valid JSON"), ("other JSON", w("b.json", '{"b2b":[]}'), "not a GSTR-2B"), ("no table", w("c.csv", "a,b\n1,2"), "no B2B invoice table")]:
        g.set_input_files("#f2b", f); g.wait_for_selector("[role=alert]"); g.wait_for_timeout(150); ck(n + " explained", want in T("[role=alert]"), T("[role=alert]"))
    g.set_input_files("#freg", w("old.xls", "x")); g.wait_for_timeout(200); ck("old .xls explained", ".xlsx or .csv" in T("[role=alert]"), T("[role=alert]"))
    rows = open(got[0], encoding="utf-8-sig").read().splitlines()
    g.set_input_files("#freg", w("odd.csv", "\n".join([rows[0].replace("Supplier GSTIN", "Tax ID").replace("Invoice No", "Ref")] + rows[1:]))); g.wait_for_selector("[data-map]"); g.select_option("#m-gstin", "0"); g.select_option("#m-no", "2"); g.click("[data-act=map]"); g.wait_for_timeout(200); ck("columns can be chosen by hand", "odd.csv" in T("[data-drop=reg]"), T("#view")[:300])
    if XL:
        import csv as C
        wb = openpyxl.Workbook(); ws = wb.active; ws.append(["Purchase register"]); [ws.append(r) for r in C.reader(rows)]; wb.save(TMP / "reg.xlsx")
        inv = [(s, x) for f in got[1:] for s in json.load(open(f))["data"]["docdata"]["b2b"] for x in s["inv"]]
        wb = openpyxl.Workbook(); wb.active.title = "Read me"; wb.active.append(["GSTIN", json.load(open(got[1]))["data"]["gstin"]]); ws = wb.create_sheet("B2B"); ws.append(["Goods and Services Tax  - GSTR-2B"]); ws.append(["GSTIN of supplier", "Trade/Legal name", "Invoice Details", None, None, None, "Place of supply", "Supply Attract Reverse Charge", "Taxable Value (₹)", "Tax Amount"]); ws.append([None, None, "Invoice number", "Invoice type", "Invoice Date", "Invoice Value(₹)", None, None, None, "Integrated Tax(₹)", "Central Tax(₹)", "State/UT Tax(₹)", "Cess(₹)"]); [ws.append([s["ctin"], s["trdnm"], x["inum"], "Regular", x["dt"].replace("-", "/"), x["val"], "Maharashtra", "No", x["txval"], x["igst"], x["cgst"], x["sgst"], 0]) for s, x in inv]; wb.save(TMP / "2b.xlsx")
        g.set_input_files("#freg", str(TMP / "reg.xlsx")); g.wait_for_selector("text=reg.xlsx", timeout=20000)
        while g.locator("[data-rm]").count(): g.click("[data-rm='0']")
        g.set_input_files("#f2b", str(TMP / "2b.xlsx")); g.wait_for_selector("[data-rm]", timeout=20000); ck("GSTIN read from Excel", "GSTIN not stated" not in T("[data-drop='2b']")); go("overview"); ck("Excel files reconcile", "Matched" in T("#why") and "₹" in T("#figs .lead") and T("#figs .lead") != "₹0", T("#figs")); print("  excel:", T("#causes").replace("\n", " "))
    H = "Supplier GSTIN,Supplier Name,Invoice No,Invoice Date,Taxable Value,IGST,CGST,SGST\n"; s = rows[1].split(",")[0]
    go("files"); g.set_input_files("#freg", w("x.csv", H + f'{s},<img src=x onerror=window.bad=1>,"<b>1</b>",01/11/2026,100,0,9,9')); g.wait_for_timeout(300); go("overview"); g.click("#docs .link"); ck("text from files is never run as code", not g.evaluate("window.bad") and g.locator("main img, dialog img, #docs b").count() == 0); g.click("[data-act=close]")
    go("files"); g.set_input_files("#freg", w("big.csv", H + "\n".join(f"{s},Big,INV-{i},01/11/2026,{1000+i},0,90,90" for i in range(20000)))); t = time.time(); g.wait_for_selector("text=20,000 documents read", timeout=60000); go("overview"); g.wait_for_selector("#docs tr.pick"); d = time.time() - t; print("  20,000 rows:", round(d, 1), "s"); ck("large file stays usable", d < 10, d)
    go("files"); g.click("[data-act=sample]"); g.click("[data-act=sample]")
    for th in ("light", "dark"):
        for wd in (360, 720, 1280):
            g.set_viewport_size({"width": wd, "height": 800}); g.evaluate(f"document.documentElement.dataset.theme='{th}'"); bad = []
            for v in ("overview", "suppliers", "checks", "files", "about"): g.evaluate(f"location.hash='{v}'"); g.wait_for_timeout(80); n = g.evaluate("document.documentElement.scrollWidth"); bad += [(v, n)] if n > wd else []
            ck(f"fits {wd}px {th}", not bad, bad)
    if SHOT:
        for wd, th, v in ((360, "light", "overview"), (1280, "dark", "suppliers"), (1280, "light", "about"), (1280, "light", "files")): g.set_viewport_size({"width": wd, "height": 800}); g.evaluate(f"document.documentElement.dataset.theme='{th}';location.hash='{v}'"); g.wait_for_timeout(150); g.screenshot(path=f"{SHOT}/{v}-{wd}.png", full_page=True)
    ck("no script errors", not errs, errs); print(sum(res), "of", len(res)); b.close()
sys.exit(0 if all(res) else 1)
