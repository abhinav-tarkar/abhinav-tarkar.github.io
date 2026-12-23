/* Browser file handling: reading CSV, Excel and JSON, saving files, and keeping work in IndexedDB. */
var GSTFiles = (function (E) {
  "use strict";
  const XL = "https://cdn.jsdelivr.net/npm/exceljs@4.4.0/dist/exceljs.min.js", SRI = "sha384-Pqp51FUN2/qzfxZxBCtF0stpc9ONI6MYZpVqmo8m20SoaQCzf+arZvACkLkirlPz", MAX = 50 * 1048576;
  let xl;
  const excel = () => xl ??= new Promise((ok, no) => { if (window.ExcelJS) return ok(window.ExcelJS); const s = document.createElement("script"); s.src = XL; s.integrity = SRI; s.crossOrigin = "anonymous"; s.onload = () => ok(window.ExcelJS); s.onerror = () => { xl = null; s.remove(); no(new Error("The Excel reader could not load. Check your connection, or save the file as CSV.")); }; document.head.append(s); });
  const cell = v => v == null ? "" : v instanceof Date ? v : typeof v !== "object" ? v : v.richText ? v.richText.map(t => t.text).join("") : v.result !== undefined ? cell(v.result) : v.text !== undefined ? cell(v.text) : "";
  async function grids(file) {
    if (file.size > MAX) throw new Error(file.name + " is larger than 50 MB. Split it by month and try again.");
    if (/\.xls$/i.test(file.name)) throw new Error("Old .xls files are not supported. Save " + file.name + " as .xlsx or .csv.");
    if (/\.xlsx$/i.test(file.name)) {
      const X = await excel(), wb = new X.Workbook(); try { await wb.xlsx.load(await file.arrayBuffer()); } catch { throw new Error(file.name + " could not be opened. It may be damaged or protected by a password."); }
      return wb.worksheets.map(ws => { const g = []; ws.eachRow({ includeEmpty: true }, r => { const a = []; for (let i = 1; i <= Math.min(ws.columnCount, 80); i++) a.push(cell(r.getCell(i).value)); g.push(a); }); return { name: ws.name, grid: g }; });
    }
    return [{ name: file.name, grid: E.parseCsv(await file.text()) }];
  }
  async function readRegister(file) { const all = (await grids(file)).filter(s => s.grid.length).map(s => E.findTable(s.grid)); if (!all.length) throw new Error(file.name + " is empty."); return all.sort((a, b) => a.missing.length - b.missing.length || b.rows.length - a.rows.length)[0]; }
  async function read2b(file) {
    if (/\.json$/i.test(file.name)) { let j; try { j = JSON.parse(await file.text()); } catch { throw new Error(file.name + " is not valid JSON. Download it again from the GST portal."); } return { name: file.name, ...E.read2bJson(j, file.name) }; }
    const out = { name: file.name, good: [], bad: [], gstin: "", period: "", skipped: [], gone: [] }; let found = false;
    const sheets = await grids(file);
    for (const s of sheets) if (/read ?me/i.test(s.name)) for (const r of s.grid) for (const c of r) if (!out.gstin && E.checkGstin(c).ok) out.gstin = E.checkGstin(c).gstin;
    for (const s of sheets) { if (!s.grid.length || /read ?me|summary|itc (available|not)/i.test(s.name)) continue; const t = E.findTable(s.grid); if (t.missing.length) continue; if (/b2ba|cdnra/i.test(s.name)) { if (t.rows.length) out.skipped.push(s.name); continue; } found = true; const r = E.readRows(t, "2b", { file: file.name, recip: out.gstin }); out.good.push(...r.good); out.bad.push(...r.bad); }
    if (!found) throw new Error(file.name + " has no B2B invoice table. Use the JSON or Excel file from the GSTR-2B page of the GST portal.");
    return out;
  }
  async function save(filename, data, type) {
    const blob = data instanceof Blob ? data : new Blob([data], { type });
    if (window.claude?.use) { const d = await window.claude.use("downloads"); if (d) return d.save({ filename, data: blob }); throw new Error("Downloads are not available in this view. Open the page on claude.ai, or run the tool from its source files."); }
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }
  async function workbook(sheets) {
    const X = await excel(), wb = new X.Workbook(); wb.creator = "GST credit desk";
    for (const [name, rows] of sheets) { const ws = wb.addWorksheet(name); ws.addRows(rows); ws.columns.forEach((c, i) => { c.width = Math.min(44, Math.max(12, ...rows.slice(0, 200).map(r => String(r[i] ?? "").length + 2))); }); const wide = rows[0]?.length > 3; ws.getRow(1).font = { bold: true }; if (wide) { ws.views = [{ state: "frozen", ySplit: 1 }]; ws.autoFilter = { from: { row: 1, column: 1 }, to: { row: 1, column: rows[0].length } }; } ws.eachRow(r => r.eachCell(c => { if (typeof c.value === "number" && !(name === "Summary" && c.col === 2 && r.getCell(3).value != null)) c.numFmt = "#,##0.00"; })); }
    return new Blob([await wb.xlsx.writeBuffer()], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
  }
  const db = () => new Promise((ok, no) => { const r = indexedDB.open("gst-credit-desk", 1); r.onupgradeneeded = () => r.result.createObjectStore("work"); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  const tx = async (mode, fn) => { const d = await db(); try { return await new Promise((ok, no) => { const t = d.transaction("work", mode), q = fn(t.objectStore("work")); t.oncomplete = () => ok(q?.result); t.onerror = t.onabort = () => no(t.error); }); } finally { d.close(); } };
  return { readRegister, read2b, save, workbook, load: () => tx("readonly", s => s.get("state")), store: v => tx("readwrite", s => s.put(v, "state")), clear: () => tx("readwrite", s => s.delete("state")) };
})(GSTEngine);
