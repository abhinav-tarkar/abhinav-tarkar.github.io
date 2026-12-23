/* GST Credit Desk engine: parsing, validation, matching and credit decisions.
   No DOM, no network. Runs in the browser and in Node. Money is held in whole paise. */
(function (root, make) { if (typeof module === "object" && module.exports) module.exports = make(require("./rules.js")); else root.GSTEngine = make(root.GSTRules); })(typeof self !== "undefined" ? self : this, function (R) {
  "use strict";
  const A36 = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const clean = v => String(v ?? "").replace(/[\u200B\uFEFF]/g, "").replace(/\s+/g, " ").trim();
  const pad = n => String(n).padStart(2, "0");

  /* ---------- basics ---------- */
  function gstinCheckDigit(first14) {
    let sum = 0;
    for (let i = 0; i < 14; i++) { const p = A36.indexOf(first14[i]) * (i % 2 ? 2 : 1); sum += Math.floor(p / 36) + p % 36; }
    return A36[(36 - sum % 36) % 36];
  }
  function checkGstin(raw) {
    const g = clean(raw).toUpperCase();
    if (!g) return { ok: false, gstin: g, reason: "GSTIN is blank" };
    if (g.length !== 15) return { ok: false, gstin: g, reason: "GSTIN should have 15 characters" };
    if (!/^\d{2}[A-Z]{5}\d{4}[A-Z][0-9A-Z]{3}$/.test(g)) return { ok: false, gstin: g, reason: "GSTIN pattern is not valid" };
    if (!R.STATES[g.slice(0, 2)]) return { ok: false, gstin: g, reason: "State code " + g.slice(0, 2) + " is not valid" };
    if (gstinCheckDigit(g) !== g[14]) return { ok: false, gstin: g, reason: "Last character of the GSTIN does not match its check digit" };
    return { ok: true, gstin: g, reason: "" };
  }
  const MON = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };
  function isoDate(y, m, d) { y = +y; m = +m; d = +d; if (y < 100) y += 2000; const t = new Date(Date.UTC(y, m - 1, d)); return t.getUTCFullYear() === y && t.getUTCMonth() === m - 1 && t.getUTCDate() === d ? y + "-" + pad(m) + "-" + pad(d) : null; }
  function parseDate(v) {   // Indian order (day first) unless the year comes first
    if (v instanceof Date && !isNaN(v)) return isoDate(v.getUTCFullYear(), v.getUTCMonth() + 1, v.getUTCDate());
    const s = clean(v); let m;
    if ((m = s.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})(?:[T ].*)?$/))) return isoDate(m[1], m[2], m[3]);
    if ((m = s.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4}|\d{2})$/))) return isoDate(m[3], m[2], m[1]);
    if ((m = s.match(/^(\d{1,2})[-/ ]([A-Za-z]{3})[a-z]*[-/ ,]+(\d{4}|\d{2})$/)) && MON[m[2].toLowerCase()]) return isoDate(m[3], MON[m[2].toLowerCase()], m[1]);
    if (/^\d{5}(\.\d+)?$/.test(s) && +s > 36526 && +s < 73051) { const t = new Date(Date.UTC(1899, 11, 30) + Math.floor(+s) * 864e5); return isoDate(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate()); }
    return null;
  }
  function parseMoney(v) {  // returns paise, or null when it is not a number
    if (typeof v === "number") return isFinite(v) ? Math.round(v * 100) : null;
    let s = clean(v).replace(/[₹,\s]/g, "").replace(/^(rs\.?|inr)/i, ""); if (s === "" || s === "-") return 0;
    let sign = 1; if (/^\(.*\)$/.test(s)) { sign = -1; s = s.slice(1, -1); }
    return /^[-+]?(\d+\.?\d*|\.\d+)$/.test(s) ? Math.round(+s * 100) * sign : null;
  }
  const docKey = no => clean(no).toUpperCase().split(/[^A-Z0-9]+/).map(p => p.replace(/^0+(?=.)/, "")).filter(Boolean).join("/");
  const fyStart = iso => { const y = +iso.slice(0, 4); return +iso.slice(5, 7) >= 4 ? y : y - 1; };
  const claimBy = iso => (fyStart(iso) + 1) + "-" + pad(R.claimCutoff.month) + "-" + pad(R.claimCutoff.day);
  const addDays = (iso, n) => new Date(Date.parse(iso + "T00:00Z") + n * 864e5).toISOString().slice(0, 10);
  const daysBetween = (a, b) => Math.round((Date.parse(b + "T00:00Z") - Date.parse(a + "T00:00Z")) / 864e5);
  function dueDate(asOf) { let y = +asOf.slice(0, 4), m = +asOf.slice(5, 7); if (+asOf.slice(8) > R.returnDueDay) { m++; if (m > 12) { m = 1; y++; } } return y + "-" + pad(m) + "-" + pad(R.returnDueDay); }
  function distance(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    let p2 = null, p = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) { const n = [i]; for (let j = 1; j <= b.length; j++) { n[j] = Math.min(p[j] + 1, n[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (p2 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) n[j] = Math.min(n[j], p2[j - 2] + 1); } p2 = p; p = n; }
    return p[b.length];
  }

  /* ---------- reading tables ---------- */
  function parseCsv(text) {
    text = text.replace(/^\uFEFF/, ""); const first = text.slice(0, (text + "\n").indexOf("\n"));
    const count = c => first.split(c).length, d = [",", "\t", ";", "|"].sort((a, b) => count(b) - count(a))[0];
    const rows = []; let row = [], f = "", q = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (q) { if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
      else if (c === '"' && f === "") q = true;
      else if (c === d) { row.push(f); f = ""; }
      else if (c === "\n" || c === "\r") { if (c === "\r" && text[i + 1] === "\n") i++; row.push(f); f = ""; rows.push(row); row = []; }
      else f += c;
    }
    if (q) throw new Error("A quotation mark is opened but never closed in this file.");
    if (f !== "" || row.length) { row.push(f); rows.push(row); }
    return rows.filter(r => r.some(c => clean(c) !== ""));
  }
  const FIELDS = {
    gstin: { label: "Supplier GSTIN", need: true, names: ["supplier gstin", "gstin of supplier", "vendor gstin", "party gstin", "gstin uin of supplier", "supplier gstin uin", "ctin", "gstin uin", "gstin"] },
    name: { label: "Supplier name", names: ["supplier name", "trade legal name", "trade name", "vendor name", "party name", "supplier", "vendor", "particulars", "trdnm"] },
    no: { label: "Invoice number", need: true, names: ["supplier invoice number", "supplier invoice no", "invoice number", "invoice no", "document number", "document no", "bill number", "bill no", "note number", "invoice", "inum"] },
    date: { label: "Invoice date", need: true, names: ["supplier invoice date", "invoice date", "document date", "bill date", "note date", "date"] },
    txval: { label: "Taxable value", need: true, names: ["taxable value", "taxable amount", "assessable value", "txval"] },
    igst: { label: "IGST", names: ["igst", "integrated tax", "igst amount"] },
    cgst: { label: "CGST", names: ["cgst", "central tax", "cgst amount"] },
    sgst: { label: "SGST or UTGST", names: ["sgst", "state ut tax", "sgst utgst", "sgst amount", "state tax"] },
    cess: { label: "Cess", names: ["cess", "cess amount"] },
    type: { label: "Document type", names: ["document type", "doc type", "note type", "type"] },
    recip: { label: "Your GSTIN", names: ["recipient gstin", "our gstin", "your gstin", "company gstin", "buyer gstin", "my gstin"] },
    pos: { label: "Place of supply", names: ["place of supply", "pos"] },
    rev: { label: "Reverse charge", names: ["reverse charge", "supply attract reverse charge", "rcm"] },
    paid: { label: "Payment date", names: ["payment date", "paid on", "paid date"] },
    elig: { label: "Credit allowed (Y or N)", names: ["itc eligible", "eligible for itc", "credit allowed"] },
    itcavl: { label: "ITC availability", names: ["itc availability", "itc available"] }
  };
  const head = s => clean(s).toLowerCase().replace(/\([^)]*\)/g, " ").replace(/[^a-z0-9]+/g, " ").trim();
  function mapHeaders(headers) { const h = headers.map(head), map = {}, used = new Set(); for (const k in FIELDS) for (const n of FIELDS[k].names) { const i = h.findIndex((x, j) => x === n && !used.has(j)); if (i >= 0) { map[k] = i; used.add(i); break; } } return map; }
  const missingFields = map => { const m = Object.keys(FIELDS).filter(k => FIELDS[k].need && map[k] === undefined); if (map.igst === undefined && (map.cgst === undefined || map.sgst === undefined)) m.push("igst"); return m; };
  function findTable(grid) {    // the header may sit below title rows, or be split over two rows as in the portal's Excel file
    let best = null;
    for (let i = 0; i < Math.min(grid.length, 15); i++) for (const two of [false, true]) {
      if (two && !grid[i + 1]) continue;
      const w = Math.max(grid[i].length, two ? grid[i + 1].length : 0), hs = Array.from({ length: w }, (_, j) => two && clean(grid[i + 1][j]) ? clean(grid[i + 1][j]) : clean(grid[i][j])), map = mapHeaders(hs), n = Object.keys(map).length;
      if (!best || n > best.n) best = { n, headers: hs, map, rows: grid.slice(i + (two ? 2 : 1)), firstRow: i + (two ? 3 : 2) };
    }
    if (!best) throw new Error("This file is empty.");
    return { ...best, missing: missingFields(best.map) };
  }
  const yes = v => /^(y|yes|true|1)$/i.test(clean(v)), no_ = v => /^(n|no|false|0)$/i.test(clean(v));
  function readRows(table, src, opt = {}) {
    const good = [], bad = [];
    table.rows.forEach((r, i) => {
      if (!r.some(c => clean(c) !== "")) return;
      const get = k => table.map[k] === undefined ? "" : r[table.map[k]], line = table.firstRow + i;
      if (!clean(get("gstin")) && !clean(get("no"))) { if (/total/i.test(r.map(clean).join(" "))) return; }
      const why = [], g = checkGstin(get("gstin")), date = parseDate(get("date")), no = clean(get("no")), m = {};
      if (!g.gstin) why.push(g.reason);
      if (!no) why.push("Invoice number is blank");
      if (!date) why.push("Date \"" + clean(get("date")) + "\" is not valid. Use day first, such as 06/11/2026");
      for (const k of ["txval", "igst", "cgst", "sgst", "cess"]) { m[k] = parseMoney(get(k)); if (m[k] === null) why.push(FIELDS[k].label + " is not a number"); }
      if (why.length) { bad.push({ line, no, name: clean(get("name")), why: why.join(". ") }); return; }
      const t = clean(get("type")).toUpperCase(), sum = m.txval + m.igst + m.cgst + m.sgst + m.cess;
      let type = /^(C|CN|CDN|CREDIT.*)$/.test(t) || sum < 0 ? "CN" : /^(D|DN|DEBIT.*)$/.test(t) ? "DN" : "INV";
      for (const k in m) m[k] = Math.abs(m[k]);
      good.push(record({ src, line, file: opt.file || "", gstin: g.gstin, name: clean(get("name")), no, date, type, ...m, recip: clean(get("recip")).toUpperCase() || opt.recip || "", pos: clean(get("pos")).slice(0, 2), rev: yes(get("rev")), paid: parseDate(get("paid")), hasPaid: table.map.paid !== undefined, blocked: no_(get("elig")), avail: !no_(get("itcavl")), rsn: "" }));
    });
    return { good, bad };
  }
  function record(x) { x.key = docKey(x.no); x.tax = x.igst + x.cgst + x.sgst + x.cess; x.fy = fyStart(x.date); return x; }

  /* ---------- GSTR-2B JSON from the GST portal ---------- */
  function read2bJson(json, file = "") {
    let d = json; for (let i = 0; i < 4 && d && !d.docdata; i++) d = d.data;
    if (!d || !d.docdata) throw new Error("This JSON is not a GSTR-2B file. It has no \"docdata\" section.");
    const good = [], bad = [], D = d.docdata, recip = clean(d.gstin).toUpperCase(), gone = new Set();
    const take = (sup, x, cdn, amended) => {
      const items = Array.isArray(x.items) && x.items.length ? x.items : [x], m = {}, why = [];
      for (const k of ["txval", "igst", "cgst", "sgst", "cess"]) { m[k] = 0; for (const it of items) { const v = parseMoney(it[k] ?? 0); if (v === null) why.push(k + " is not a number"); else m[k] += Math.abs(v); } }
      const no = clean(cdn ? x.ntnum : x.inum), date = parseDate(x.dt), g = checkGstin(sup.ctin);
      if (!no) why.push("Document number is blank"); if (!date) why.push("Date is not valid"); if (!g.gstin) why.push(g.reason);
      if (why.length) { bad.push({ line: "", no, name: clean(sup.trdnm), why: why.join(". ") }); return; }
      const type = cdn ? (clean(x.typ).toUpperCase() === "D" ? "DN" : "CN") : "INV";
      if (amended) { const on = clean(cdn ? x.ontnum : x.oinum), od = parseDate(cdn ? x.ontdt : x.oidt); if (on && od) gone.add([g.gstin, type, docKey(on), fyStart(od)].join("|")); }
      good.push(record({ src: "2b", line: "", file, gstin: g.gstin, name: clean(sup.trdnm), no, date, type, ...m, recip, pos: clean(x.pos), rev: x.rev === "Y", avail: x.itcavl !== "N", rsn: clean(x.rsn), filed: parseDate(sup.supfildt), period: clean(sup.supprd), ims: clean(x.imsStatus), amended: !!amended }));
    };
    for (const [k, list, cdn, am] of [["b2b", "inv", 0, 0], ["b2ba", "inv", 0, 1], ["cdnr", "nt", 1, 0], ["cdnra", "nt", 1, 1]]) for (const s of D[k] || []) for (const x of s[list] || []) take(s, x, cdn, am);
    const keep = good.filter(r => r.amended || !gone.has([r.gstin, r.type, r.key, r.fy].join("|")));
    const skipped = ["isd", "isda", "impg", "impgsez", "ecom", "ecoma"].filter(k => (D[k] || []).length);
    return { good: keep, bad, gstin: recip, period: clean(d.rtnprd), generated: parseDate(d.gendt), skipped, gone: [...gone] };
  }
  function merge2b(files) {     // several months or registrations: drop repeats and originals that a later file amended
    const gone = new Set(files.flatMap(f => (f.gone || []).map(k => (f.gstin || "") + "|" + k))), seen = new Set(), out = []; let repeats = 0;
    for (const f of files) for (const r of f.good) {
      const id = [r.recip, r.gstin, r.type, r.key, r.fy].join("|"); if (!r.amended && gone.has(id)) continue;
      const same = id + "|" + r.tax + "|" + r.txval + "|" + r.period; if (seen.has(same)) { repeats++; continue; } seen.add(same); out.push(r);
    }
    return { rows: out, repeats };
  }

  /* ---------- checks on each register row ---------- */
  function issues(r, asOf) {
    const o = [], g = checkGstin(r.gstin), st = r.gstin.slice(0, 2);
    if (!g.ok) o.push(g.reason);
    if (r.recip && !checkGstin(r.recip).ok) o.push("Your own GSTIN on this row is not valid");
    if (r.recip && r.recip === r.gstin) o.push("Supplier GSTIN is the same as your own");
    if (r.igst && (r.cgst || r.sgst)) o.push("IGST is charged together with CGST or SGST");
    if (Math.abs(r.cgst - r.sgst) > 100) o.push("CGST and SGST are not equal");
    if (R.STATES[r.pos] && r.tax && !r.rev) { if (r.pos === st && r.igst && !r.cgst) o.push("Same-state supply should normally carry CGST and SGST"); if (r.pos !== st && r.cgst && !r.igst) o.push("Supply to another state should normally carry IGST"); }
    if (r.date > asOf) o.push("Invoice date is in the future");
    if (r.tax > r.txval && r.txval) o.push("Tax is more than the taxable value");
    return o;
  }

  /* ---------- matching ---------- */
  const near = (a, b, tol) => Math.abs(a - b) <= tol;
  const sameHeads = (a, b, t) => near(a.igst, b.igst, t) && near(a.cgst, b.cgst, t) && near(a.sgst, b.sgst, t) && near(a.cess, b.cess, t);
  const INFO = {
    matched: { label: "Matched", side: "none", ims: "Accept" },
    amount: { label: "Tax amount differs", side: "supplier", ims: "Check before accepting" },
    head: { label: "Wrong tax type (IGST or CGST/SGST)", side: "supplier", ims: "Check before accepting" },
    branch: { label: "Reported to another of your GSTINs", side: "supplier", ims: "Consider rejecting on the wrong GSTIN" },
    supgstin: { label: "Different GSTIN of the same supplier", side: "books", ims: "Check before accepting" },
    number: { label: "Invoice number looks mistyped", side: "books", ims: "Check before accepting" },
    omitted: { label: "Supplier reported other invoices, not this one", side: "supplier", ims: "" },
    notfiled: { label: "Nothing reported by this supplier", side: "supplier", ims: "" },
    duplicate: { label: "Entered twice in your books", side: "books", ims: "" },
    extra: { label: "In GSTR-2B but not in your books", side: "books", ims: "Keep pending or reject after checking" }
  };
  function reconcile(reg, twob, opt = {}) {
    const tol = opt.tol ?? 100, asOf = opt.asOf || new Date().toISOString().slice(0, 10), confirmed = opt.confirmed || {}, out = new Array(reg.length), used = new Set();
    const recips = new Set(twob.map(r => r.recip).filter(Boolean)), sameRecip = (a, b) => !a.recip || !b.recip || a.recip === b.recip;
    const idx = new Map, panIdx = new Map, bySup = new Map, put = (m, k, v) => { const a = m.get(k); if (a) a.push(v); else m.set(k, [v]); };
    for (const b of twob) { put(idx, b.gstin + "|" + b.type + "|" + b.key + "|" + b.fy, b); put(panIdx, b.gstin.slice(2, 12) + "|" + b.type + "|" + b.key + "|" + b.fy, b); put(bySup, b.gstin, b); }
    const set = (i, why, hit) => { if (hit) used.add(hit); out[i] = { why, hit: hit || null }; };
    const pass = (find, why) => reg.forEach((r, i) => { if (out[i]) return; const h = find(r); if (h) set(i, why, h); });
    const same = r => (idx.get(r.gstin + "|" + r.type + "|" + r.key + "|" + r.fy) || []).filter(b => !used.has(b));
    const seen = new Map; reg.forEach((r, i) => { const k = [r.recip, r.gstin, r.type, r.key, r.fy].join("|"), list = seen.get(k) || []; if (list.some(p => near(p.tax, r.tax, tol) && near(p.txval, r.txval, tol))) out[i] = { why: "duplicate", hit: null }; else list.push(r); seen.set(k, list); });
    pass(r => same(r).find(b => sameRecip(r, b) && near(r.txval, b.txval, tol) && sameHeads(r, b, tol)), "matched");
    pass(r => same(r).find(b => sameRecip(r, b) && near(r.tax, b.tax, tol) && !sameHeads(r, b, tol)), "head");
    pass(r => same(r).find(b => !sameRecip(r, b) && near(r.tax, b.tax, tol)), "branch");
    pass(r => same(r).find(b => sameRecip(r, b)), "amount");
    pass(r => (panIdx.get(r.gstin.slice(2, 12) + "|" + r.type + "|" + r.key + "|" + r.fy) || []).find(b => !used.has(b) && b.gstin !== r.gstin && sameRecip(r, b) && near(r.tax, b.tax, tol)), "supgstin");
    const cand = []; reg.forEach((r, i) => { if (out[i]) return; for (const b of bySup.get(r.gstin) || []) if (!used.has(b) && b.type === r.type && b.fy === r.fy && sameRecip(r, b) && near(r.tax, b.tax, tol) && near(r.txval, b.txval, tol) && Math.abs(daysBetween(r.date, b.date)) <= 5) { const d = distance(r.key, b.key, 2), part = r.key.length > 2 && b.key.length > 2 && (r.key.endsWith(b.key) || b.key.endsWith(r.key)); if (d <= 2 || part) cand.push([(part ? 1.5 : d) + (r.date === b.date ? 0 : 1), i, b]); } });
    for (const [, i, b] of cand.sort((a, b) => a[0] - b[0])) if (!out[i] && !used.has(b)) set(i, "number", b);
    reg.forEach((r, i) => { if (!out[i]) set(i, bySup.has(r.gstin) ? "omitted" : "notfiled"); });

    const items = reg.map((r, i) => {
      const { why, hit } = out[i], id = [r.recip, r.gstin, r.type, r.key, r.fy, r.line, r.file].join("|"), ok = confirmed[id] && (why === "number" || why === "supgstin"), status = ok ? "matched" : why, s = r.type === "CN" ? -1 : 1;
      const cut = claimBy(r.date), late = asOf > cut, notes = [];
      let claim = 0, risk = 0, no = 0, decision;
      if (r.rev || hit?.rev) { decision = "Reverse charge"; notes.push("Pay this tax yourself, then claim it separately"); no = r.tax; }
      else if (r.blocked) { decision = "Not allowed"; notes.push("Marked as not eligible in your register"); no = r.tax; }
      else if (status === "duplicate") { decision = "Fix books"; no = r.tax; }
      else if (hit && !hit.avail && ["matched", "amount"].includes(status)) { decision = "Not available"; notes.push(R.ITC_REASON[hit.rsn] || "GSTR-2B marks this credit as not available"); no = r.tax; }
      else if (late && r.type !== "CN") { decision = "Claim date passed"; notes.push("The last date was " + cut); no = r.tax; }
      else if (status === "matched") { decision = "Claim now"; claim = Math.min(r.tax, hit.tax); }
      else if (status === "amount") { claim = Math.min(r.tax, hit.tax); risk = Math.max(0, r.tax - hit.tax); decision = risk ? "Claim part" : "Claim now"; if (hit.tax > r.tax) notes.push("GSTR-2B shows more tax than your books"); }
      else { decision = "Hold"; risk = r.tax; }
      if (hit && hit.date !== r.date) notes.push("GSTR-2B has the date " + hit.date);
      if (r.hasPaid && r.type === "INV" && !r.rev) { const lim = addDays(r.date, R.paymentDays), left = daysBetween(asOf, lim); if (!r.paid && left < 0) notes.push("Unpaid for more than 180 days. Credit may need to be reversed"); else if (!r.paid && left <= 30) notes.push("Pay within " + left + " days to stay inside the 180-day rule"); else if (r.paid && r.paid > lim) notes.push("Paid after 180 days"); }
      return { id, r, hit, why, status, confirmed: !!ok, claim: claim * s, risk: risk * s, no: no * s, decision, claimBy: cut, notes, issues: issues(r, asOf), ims: status === "matched" && decision !== "Claim now" ? "Check before accepting" : INFO[status].ims };
    });
    const extras = twob.filter(b => !used.has(b)).map(b => ({ id: ["2b", b.recip, b.gstin, b.type, b.key, b.fy, b.period].join("|"), r: b, hit: b, why: "extra", status: "extra", claim: 0, risk: 0, no: 0, extra: b.tax * (b.type === "CN" ? -1 : 1), decision: "Check books", claimBy: claimBy(b.date), notes: [], issues: [], ims: INFO.extra.ims }));
    const total = k => items.reduce((a, x) => a + x[k], 0), causes = {};
    for (const x of items) { const c = causes[x.status] ??= { count: 0, tax: 0, risk: 0 }; c.count++; c.tax += x.r.tax; c.risk += x.risk; }
    if (extras.length) causes.extra = { count: extras.length, tax: extras.reduce((a, x) => a + x.r.tax, 0), risk: 0 };
    return { items, extras, causes, asOf, due: dueDate(asOf), recips: [...recips], totals: { books: items.reduce((a, x) => a + x.r.tax * (x.r.type === "CN" ? -1 : 1), 0), claim: total("claim"), risk: total("risk"), no: total("no"), extra: extras.reduce((a, x) => a + x.extra, 0) } };
  }
  function suppliers(res) {
    const m = new Map;
    for (const x of res.items) { if (INFO[x.status].side !== "supplier" || x.risk <= 0) continue; const s = m.get(x.r.gstin) || { gstin: x.r.gstin, name: x.r.name || x.hit?.name || x.r.gstin, items: [], risk: 0 }; s.items.push(x); s.risk += x.risk; m.set(x.r.gstin, s); }
    return [...m.values()].sort((a, b) => b.risk - a.risk);
  }
  const rupees = p => { const n = Math.abs(p) / 100; return (p < 0 ? "-" : "") + "₹" + n.toLocaleString("en-IN", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }); };
  const ASK = { omitted: "Please add the invoices marked \"not reported\" in GSTR-1A or your next GSTR-1.", notfiled: "We found nothing from you in our GSTR-2B. Please file GSTR-1, or tell us if you already have.", amount: "Please check the tax amount where we show a difference, and correct it if needed.", head: "Please check the tax type and place of supply where marked.", branch: "Please correct the recipient GSTIN where marked." };
  function reminder(s, level = 0, from = "Accounts payable") {
    const line = x => "- " + x.r.no + ", dated " + x.r.date.split("-").reverse().join("-") + ", GST " + rupees(x.r.tax) + ": " + ({ omitted: "not reported", notfiled: "not reported", amount: "GSTR-2B shows " + rupees(x.hit?.tax || 0), head: "tax type differs", branch: "reported to " + (x.hit?.recip || "another GSTIN") + ", should be " + x.r.recip })[x.status];
    return { subject: ["", "Second reminder: ", "Escalation: "][level] + s.items.length + " invoice" + (s.items.length > 1 ? "s" : "") + " to correct in GSTR-1", body: ["Hello " + s.name + " team,", ["Please help us resolve the following. Together they hold back " + rupees(s.risk) + " of our input tax credit.", "This is our second request. " + rupees(s.risk) + " of our input tax credit is still held back.", "This remains open after earlier requests. Please share it with your finance head. " + rupees(s.risk) + " of our input tax credit is held back."][level], s.items.map(line).join("\n"), [...new Set(s.items.map(x => ASK[x.status]))].join("\n"), "Please reply with the date you expect to do this.", "Thank you,\n" + from].join("\n\n") };
  }
  const safeCell = v => { const s = String(v ?? ""); return /^[=+\-@\t\r]/.test(s) && !/^-?\d+(\.\d+)?$/.test(s) ? "'" + s : s; };
  const toCsv = rows => "\uFEFF" + rows.map(r => r.map(c => { const s = safeCell(c); return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }).join(",")).join("\r\n");
  function exportSheets(res, log = []) {
    const n = p => p / 100, H = ["Your GSTIN", "Supplier GSTIN", "Supplier", "Document type", "Invoice number", "Invoice date", "Taxable value", "IGST", "CGST", "SGST", "Cess", "Result", "Decision", "Claim now", "Held back", "Claim by", "Suggested IMS action", "GSTR-2B number", "GSTR-2B tax", "Notes"];
    const row = x => [x.r.recip, x.r.gstin, x.r.name || x.hit?.name || "", x.r.type, x.r.no, x.r.date, n(x.r.txval), n(x.r.igst), n(x.r.cgst), n(x.r.sgst), n(x.r.cess), INFO[x.status].label, x.decision, n(x.claim), n(x.risk), x.claimBy, x.ims, x.hit?.no || "", x.hit ? n(x.hit.tax) : "", [...x.notes, ...x.issues].join("; ")];
    return [
      ["Summary", [["GST Credit Desk"], ["As of", res.asOf], ["GSTR-3B due", res.due], [], ["Measure", "Amount"], ["GST in books", n(res.totals.books)], ["Claim now", n(res.totals.claim)], ["Held back", n(res.totals.risk)], ["Not claimable or separate", n(res.totals.no)], ["In GSTR-2B, not in books", n(res.totals.extra)], [], ["Result", "Documents", "Tax"], ...Object.entries(res.causes).map(([k, c]) => [INFO[k].label, c.count, n(c.tax)])]],
      ["Claim now", [H, ...res.items.filter(x => x.claim).map(row)]], ["Held back", [H, ...res.items.filter(x => x.risk || x.status === "duplicate").map(row)]],
      ["Not in books", [H, ...res.extras.map(row)]], ["All documents", [H, ...res.items.map(row), ...res.extras.map(row)]],
      ["Activity log", [["Time", "Action"], ...log.map(l => [l.at, l.text])]]
    ];
  }
  return { R, INFO, FIELDS, checkGstin, gstinCheckDigit, parseDate, parseMoney, docKey, fyStart, claimBy, dueDate, daysBetween, distance, parseCsv, findTable, missingFields, readRows, read2bJson, merge2b, issues, reconcile, suppliers, reminder, rupees, toCsv, safeCell, exportSheets };
});
