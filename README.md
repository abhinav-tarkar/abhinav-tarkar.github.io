# Abhinav Tarkar · Product Portfolio

Portfolio website of **Abhinav Kumar Tarkar**, aspiring Product Manager in payments and cards (Noida, India).
Banking operations at Axis Bank (credit-card Loan-on-Product processing) and customer experience at iEnergizer, turned into data-led product work.

**Live site:** https://abhinav-tarkar.github.io/

![Portfolio home page](docs/screenshot.png)

## Projects (public RBI / NPCI data)

| Project | Question | Data |
|---|---|---|
| [Card Pulse](projects/card-pulse/) | Are banks issuing credit cards faster than people use them? | RBI card statistics, Jan–Oct 2026 |
| [UPI × Credit](projects/upi-credit/) | How can a premium card issuer take part in small-ticket UPI spending? | NPCI UPI statistics, Jan–Nov 2026 |
| [Complaint Radar](projects/complaint-radar/) | Can better dispute visibility keep credit-card complaints away from the RBI Ombudsman? | RBI Ombudsman Annual Report 2024-25 |

Each project folder has a dashboard (`index.html`), the dataset (`data.csv`, every row with its source link) and a Python script (`analysis.py`, standard library only) that reproduces every number.

**Also included**
- [Dispute tracker prototype](projects/complaint-radar/prototype.html): clickable prototype for Complaint Radar, with a 5-task usability test plan.
- [Discovery plans](projects/card-pulse/index.html#discovery): hypotheses, how each will be tested and what would change my mind, plus an interview guide.
- [SQL workbench](sql/index.html): all datasets in SQLite with six queries (joins, CTEs, window functions). Run `python sql/run.py`.

## Products I've shipped

- [Expert Copilot](https://abhinav-tarkar.github.io/expert-copilot-app/): a guided compliance workspace that lets a non-specialist audit GST invoices, rental agreements and insurance claims like an expert. Every rule comes back PASS, WARNING or FAIL with the exact line it relies on; code checks GSTINs and tax types exactly, free AI tiers handle judgement calls with automatic fallback. Free to use; source private.
- [DataPath](datapath/): a free, animated data analyst course for complete beginners. Nine modules from spreadsheets and statistics to SQL, Python and dashboards, with narrated animations, 62 days of exercises, and SQL and Python labs that run in the browser. No sign-up. [Details](datapath/README.md).

### Open source

- [OpenFlow](projects/openflow/): free, open-source voice typing for any app. Hold a key, speak, and clean text appears at the cursor; select text to edit it by voice. Self-hosted open-source models (Whisper, Qwen2.5 on vLLM), no paid APIs, tested with 200 people speaking at once. [Interactive demo](projects/openflow/demo.html); code at [abhinav-tarkar/openflow](https://github.com/abhinav-tarkar/openflow).
- [OpenPage Studio](projects/openpage-studio/): a free, open-source website builder. Click-to-edit sections, one theme for the whole site, free AI writing help (Ollama, in-browser models, Gemini or OpenRouter free tiers) and a contrast and SEO check, then export clean HTML/CSS to host for free on GitHub Pages, Cloudflare or Netlify. No account, no paywall. [Open the builder](projects/openpage-studio/app/); code at [abhinav-tarkar/openpage-studio](https://github.com/abhinav-tarkar/openpage-studio).
- [Munshi CRM](projects/munshi-crm/): a free, open-source sales CRM I designed and built. It captures every website signup as a lead, follows up automatically and tracks deals to the end. Demo video on the page; code at [abhinav-tarkar/munshi-crm](https://github.com/abhinav-tarkar/munshi-crm).

### In development

Built and tested, not deployed yet:

- **OpenPay** (early stage): a free, open-source (MIT) payment gateway, in its initial build phase. Drop-in `checkout.js` for UPI, cards with 3-D Secure and NetBanking against a built-in bank simulator, a double-entry append-only ledger, idempotent APIs, signed webhooks with retries, T+1 settlements and a Next.js merchant dashboard; 16 end-to-end tests, no paid services. All payments are simulated; the project page explains where the RBI license line sits and the license-free orchestration path. [Project page](projects/openpay/); code at [abhinav-tarkar/openpay](https://github.com/abhinav-tarkar/openpay). Features, hardening and a public demo come next.
- **OpenInspect**: a free, open-source (MIT), self-hosted tool that analyzes websites, Android apps, source code and screenshots you're allowed to inspect, explains how they're built, and rebuilds the interface as original React, Next.js or HTML code. Local AI through Ollama, no paid APIs; 106 automated tests. Public hosting and code coming next.
- **Buy Me a Tofu**: a free, open-source (MIT), India-first way for creators to receive support by UPI, cards or netbanking with no platform fee; money goes straight to the creator's own Razorpay account or UPI ID. 18 languages. Code at [abhinav-tarkar/buy-me-a-tofu](https://github.com/abhinav-tarkar/buy-me-a-tofu); launch pending a production database and payment setup.

## Product sites

Each major product has its own full site under [`products/`](products/): every feature, screen, setup step, cost and limit written out. Static HTML sharing one stylesheet (`products/kit.css`) and script (`products/kit.js`), no build step, no trackers.

| Site | Live |
|---|---|
| Expert Copilot | https://abhinav-tarkar.github.io/products/expert-copilot/ |
| OpenPay | https://abhinav-tarkar.github.io/products/openpay/ |
| OpenFlow | https://abhinav-tarkar.github.io/products/openflow/ |
| OpenPage Studio | https://abhinav-tarkar.github.io/products/openpage-studio/ |
| Munshi CRM | https://abhinav-tarkar.github.io/products/munshi-crm/ |
| Buy Me a Tofu | https://abhinav-tarkar.github.io/products/buy-me-a-tofu/ |

## Case studies

- [Credit Line on UPI](case-studies/credit-line-upi.html): why it stalled, what a bank should build instead, and two PRDs (activation, EMI repayment).
- [CRED](case-studies/cred.html): can a rewards app for good borrowers become a profitable lender?
- [American Express in India](case-studies/amex-india.html): winning premium customers in a UPI-first market.

## Data provenance

Figures were compiled from press reports of official releases. To verify or refresh them, use the originals:
- RBI Bank-wise ATM/POS/Card Statistics: https://rbi.org.in/Scripts/ATMView.aspx
- NPCI monthly metrics: https://www.npci.org.in/statistics/monthly-metrics
- RBI Annual Report of the Ombudsman Scheme 2024-25: https://rbi.org.in/Scripts/PublicationsView.aspx?id=23441

## Standalone repositories

These projects also live in their own repositories: [openpay](https://github.com/abhinav-tarkar/openpay) · [card-pulse](https://github.com/abhinav-tarkar/card-pulse) · [upi-credit](https://github.com/abhinav-tarkar/upi-credit) · [complaint-radar](https://github.com/abhinav-tarkar/complaint-radar) · [sql-workbench](https://github.com/abhinav-tarkar/sql-workbench) · [india-payments-data](https://github.com/abhinav-tarkar/india-payments-data) · [munshi-crm](https://github.com/abhinav-tarkar/munshi-crm) · [openpage-studio](https://github.com/abhinav-tarkar/openpage-studio) · [openflow](https://github.com/abhinav-tarkar/openflow) · [buy-me-a-tofu](https://github.com/abhinav-tarkar/buy-me-a-tofu)

## Website features

The home page is one dependency-free HTML file: aurora background, a payment card that tilts with the cursor and flips from "back office" to "product", project cards with a cursor spotlight, scroll-reveal animations, count-up stats, a collapsible "More work" list, and a light/dark theme switch that remembers the choice (with a circular reveal in browsers that support View Transitions). The header tucks away while you read and returns when you scroll up, and a pill slides to the section you're in. All motion turns off for visitors who prefer reduced motion. Hosted free on GitHub Pages.

**Live visitor counter.** The pill in the header shows total visits and opens a dropdown with today's visits (IST) and your visit number. Counts come from [Abacus](https://abacus.jasoncameron.dev) (free, no sign-up, CORS) and update live over its event stream, with polling as a fallback. Each browser session counts once; nothing personal is stored. `BASE = 41` in `index.html` carries over the visits recorded by the earlier hidden counter before the switch on 8 Dec 2026. If the service is unreachable, the pill simply stays hidden.

**UPI Rush** ([play/](play/)): a 30-second canvas game. Catch successful UPI payments with your QR, dodge failed ones, grab cashback for extra time; five catches in a row raise the combo. Mouse, touch or arrow keys; soundbox-style chimes with a mute toggle; best score saved in the browser.

## CV

[Download the one-page CV (PDF)](cv/Abhinav-Tarkar-CV.pdf). Its source is `cv/cv.html`: edit it, open it in Chrome and use Print → Save as PDF (A4) to regenerate.

## Visitor analytics (free, optional)

The home page has a ready slot for [GoatCounter](https://www.goatcounter.com) (free, no card, privacy-friendly). Sign up, then set `GOATCOUNTER_CODE` near the end of `index.html` to your site code. CV downloads are counted as their own event.

## Run locally

```bash
python -m http.server 8000      # then open http://localhost:8000
python projects/card-pulse/analysis.py
python sql/run.py               # builds sql/portfolio.db and prints all query results
```

## Structure

```
index.html                     portfolio home page (single file, no build step)
projects/card-pulse/           dashboard + data + analysis
projects/upi-credit/
projects/complaint-radar/       (+ prototype.html)
sql/                           schema.sql, queries.sql, run.py, index.html
case-studies/                  credit-line-upi.html, cred.html, amex-india.html
products/                      one full site per major product
datapath/                      DataPath, the data analyst course
play/                          UPI Rush game
cv/                            CV (PDF) and its HTML source
```

Figures come from public RBI and NPCI releases as reported in the press and are used for portfolio analysis only. Product proposals are personal ideas and do not reflect any employer's plans.
