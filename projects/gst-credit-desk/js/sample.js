/* Builds sample files in the real formats. Every PAN uses serial 0000, which is never issued, so no GSTIN here belongs to a real business. */
(function (root, make) { if (typeof module === "object" && module.exports) module.exports = make(require("./engine.js")); else root.GSTSample = make(root.GSTEngine); })(typeof self !== "undefined" ? self : this, function (E) {
  "use strict";
  const G = (st, five, n = "1") => { const b = st + five + "0000" + "A" + n + "Z"; return b + E.gstinCheckDigit(b); };
  const MH = G("27", "KVRCA"), KA = G("29", "KVRCA");
  const S = { steel: [G("27", "NNDCS"), "Nandivar Steel Works"], pack: [G("29", "RBTCX"), "Orbitex Packaging"], log: [G("06", "KLVCR"), "Kelvara Logistics"], comp: [G("27", "PNGCT"), "Pinegate Components"], print: [G("29", "SRLCP"), "Sorrel Print House"], elec: [G("24", "TMSCA"), "Tamsa Electricals"], chem: [G("24", "VRDCH"), "Virdhan Chemicals"], tools: [G("33", "MRKCT"), "Marakel Tools"], office: [G("27", "LMRCS"), "Lumora Supplies"], tech: [G("29", "ZPHCT"), "Zephra Tech Services"] };
  const rows = [], b2 = [];
  function add(k, no, day, base, rate, to, o = {}) {
    const [g, n] = S[k], st = to.slice(0, 2), intra = g.slice(0, 2) === st, tax = Math.round(base * rate) / 100, h = Math.round(tax * 50) / 100;
    const x = { g, n, no, d: o.date || "2026-11-" + String(day).padStart(2, "0"), base, igst: intra ? 0 : tax, cgst: intra ? h : 0, sgst: intra ? h : 0, to, pos: st, type: o.type || "INV", paid: o.paid || "", rev: o.rev || "N", elig: o.elig || "Y" };
    if (!o.only2b) rows.push(x); if (o.twice) rows.push({ ...x });
    if (o.miss) return; b2.push({ ...x, ...(o.b || {}) });
  }
  add("steel", "NSW/26-27/0398", 2, 1225000, 18, MH); add("steel", "NSW/26-27/0412", 6, 2700000, 18, MH, { miss: 1 }); add("steel", "NSW/26-27/0437", 19, 1950000, 18, MH, { miss: 1 });
  add("pack", "OP-1182", 8, 1100000, 18, KA, { miss: 1 }); add("pack", "OP-1190", 14, 800000, 18, KA, { miss: 1 }); add("pack", "OP-1207", 25, 500000, 18, KA, { miss: 1 });
  add("log", "KL/NOV/88", 11, 1450000, 18, MH, { b: { to: KA } }); add("log", "KL/NOV/91", 21, 420000, 18, MH);
  add("comp", "PC-7741", 17, 960000, 18, MH, { b: { no: "PC-7714" } }); add("comp", "PC-7690", 4, 310000, 18, MH); add("comp", "PC-7702", 9, 275000, 18, MH, { twice: 1 });
  add("print", "SPH-306", 9, 180000, 18, KA, { miss: 1 }); add("print", "SPH-311", 27, 120000, 18, KA, { miss: 1 });
  add("elec", "TE/2026/510", 4, 660000, 18, MH); add("elec", "TE/2026/533", 18, 540000, 18, MH, { b: { igst: 87200 } });
  add("chem", "VC2611-07", 7, 890000, 18, MH); add("chem", "VC2611-19", 20, 610000, 18, KA); add("chem", "CN-0044", 24, 75000, 18, MH, { type: "CN" });
  add("tools", "MT/5521", 12, 230000, 18, KA); add("tools", "MT/5540", 22, 310000, 18, KA, { b: { igst: 0, cgst: 27900, sgst: 27900 } });
  add("office", "LS-0091", 5, 64000, 5, MH); add("office", "LS-0102", 16, 82000, 18, MH); add("office", "LS-0117", 28, 47000, 18, MH, { elig: "N" });
  add("tech", "ZTS/24", 3, 450000, 18, KA); add("tech", "ZTS/31", 26, 450000, 18, KA, { only2b: 1 });
  add("log", "KL/JUN/14", 0, 260000, 18, MH, { date: "2026-06-24" }); 
  const paid = { "KL/JUN/14": "", "NSW/26-27/0398": "2026-12-01", "PC-7690": "2026-12-05" };
  const dmy = (d, s) => d.split("-").reverse().join(s);
  const csv = () => E.toCsv([["Supplier GSTIN", "Supplier Name", "Invoice No", "Invoice Date", "Document Type", "Taxable Value", "IGST", "CGST", "SGST", "Our GSTIN", "Place of Supply", "Reverse Charge", "ITC Eligible", "Payment Date"], ...rows.map(x => [x.g, x.n, x.no, dmy(x.d, "/"), x.type, x.base, x.igst, x.cgst, x.sgst, x.to, x.pos, x.rev, x.elig, paid[x.no] ? dmy(paid[x.no], "/") : ""])]);
  function json(to) {
    const mk = cdn => { const m = new Map; for (const x of b2.filter(x => x.to === to && (x.type !== "INV") === cdn)) { if (!m.has(x.g)) m.set(x.g, { ctin: x.g, trdnm: x.n.toUpperCase(), supfildt: "11-12-2026", supprd: "112026", [cdn ? "nt" : "inv"]: [] }); m.get(x.g)[cdn ? "nt" : "inv"].push({ ...(cdn ? { ntnum: x.no, typ: "C", suptyp: "R" } : { inum: x.no, typ: "R" }), dt: dmy(x.d, "-"), val: x.base + x.igst + x.cgst + x.sgst, txval: x.base, igst: x.igst, cgst: x.cgst, sgst: x.sgst, cess: 0, pos: x.pos, rev: x.rev, itcavl: "Y", rsn: "" }); } return [...m.values()]; };
    return { chksum: "sample", data: { gstin: to, rtnprd: "112026", version: "1.0", gendt: "14-12-2026", docdata: { b2b: mk(false), cdnr: mk(true) } } };
  }
  return { MH, KA, S, asOf: "2026-12-15", files: () => [{ name: "purchase-register-sample.csv", text: csv() }, { name: "GSTR2B-Maharashtra-sample.json", text: JSON.stringify(json(MH), null, 1) }, { name: "GSTR2B-Karnataka-sample.json", text: JSON.stringify(json(KA), null, 1) }] };
});
