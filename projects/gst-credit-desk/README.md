# GST credit desk

**Live tool:** https://abhinav-tarkar.github.io/projects/gst-credit-desk/

Compares a purchase register with GSTR-2B, shows how much input tax credit (ITC) to claim or hold, explains each mismatch, and tracks supplier follow-up.

## Run it
Open `index.html` in a browser. Nothing needs to be installed. To host it, copy the folder to any static host, such as GitHub Pages.

## Use it
1. Open **Files and export**.
2. Add a purchase register (CSV or .xlsx) and one or more GSTR-2B files (JSON or .xlsx from the GST portal).
3. Set the working date, then open **Overview**.
4. Confirm likely typing mistakes, work through **Suppliers**, and review **Checks**.
5. Export the Excel report.

Sample files are in `samples/`.

## How matching works
Money is held in whole paise. Each GSTR-2B row can be used once. The order is: exact match, wrong tax type, wrong branch, different amount, other GSTIN of the same PAN, then likely typing mistakes. A typing mistake is never claimed until a person confirms it.

| File | Purpose |
|---|---|
| `js/rules.js` | Published GST rules, each with its source |
| `js/engine.js` | Parsing, validation, matching and credit decisions. No screen or network code |
| `js/files.js` | CSV, Excel and JSON reading, exports, browser storage |
| `js/app.js` | Screens and guided demo |
| `js/about.js` | Public figures and use cases |

## Test it
`npm test` runs the engine tests. `npm run test:browser` runs the browser tests (needs `pip install playwright openpyxl`).

## Privacy and security
- Invoice files are read in the browser and never uploaded. Work is stored unencrypted in that browser's IndexedDB, so do not use a shared computer for real data.
- The page loads fonts from Google and, only for Excel files, ExcelJS 4.4.0 from jsDelivr with an integrity check.
- Text from files is escaped on screen, and CSV exports neutralise spreadsheet formulas.

## Known limits
- Tested with made-up files in the published format, not yet with a real company's GSTR-2B. JSON is the recommended format.
- No GST portal login, return filing, IMS action, user accounts or shared server.
- Imports, ISD and e-commerce sections are listed, not reconciled. Amended sheets in Excel files are skipped; amended invoices in JSON are handled.
- Due dates assume a monthly filer. Holidays, extensions and quarterly filing are not covered.
- Rules were checked on 23 December 2026. This is decision support, not tax advice.

Before a company relies on it: test with real files, add sign-in and access control, encrypt stored data, complete a security review, and have a GST professional approve the rules.

Independent project. Not affiliated with GSTN or Masters India. Built with AI assistance (Claude).
