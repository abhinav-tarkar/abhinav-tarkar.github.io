# Abhinav Tarkar · Product Portfolio

Portfolio website of **Abhinav Kumar Tarkar**: Associate Product Manager and Product Analyst roles in payments and cards. Noida / Delhi NCR, open to hybrid, remote or relocating.
Banking operations at Axis Bank (credit-card Loan-on-Product processing) and customer experience at iEnergizer, turned into data-led product work.

**Live site:** https://abhinav-tarkar.github.io/ · **2-minute tour:** [Credit Line on UPI](https://abhinav-tarkar.github.io/case-studies/credit-line-upi.html#summary), then [Card Pulse](https://abhinav-tarkar.github.io/card-pulse/#summary)

![Portfolio home page](docs/screenshot.webp)

## Projects (public RBI / NPCI data)

| Project | Question | Data |
|---|---|---|
| [Card Pulse](https://abhinav-tarkar.github.io/card-pulse/) | Are banks issuing credit cards faster than people use them? | RBI card statistics, Jan–Oct 2026 |
| [UPI × Credit](projects/upi-credit/) | How can a premium card issuer take part in small-ticket UPI spending? | NPCI UPI statistics, Jan–Nov 2026 |
| [Complaint Radar](https://abhinav-tarkar.github.io/complaint-radar/) | Can better dispute visibility keep credit-card complaints away from the RBI Ombudsman? | RBI Ombudsman Annual Report 2024-25 |
| [Activation Lab](projects/activation-lab/) | Did Card Pulse's first-spend nudge work? Funnel, cohorts and an A/B test with a guardrail | Synthetic data (`generate.py`, fixed seed) |

Card Pulse and Complaint Radar live in their own repositories, with redirects from their old addresses here. Each project has a dashboard (`index.html`), the dataset (`data.csv`, every row with its source link) and a Python script (`analysis.py`, standard library only) that reproduces every number.

**Also included**
- [Dispute tracker prototype](https://abhinav-tarkar.github.io/complaint-radar/prototype.html): clickable prototype for Complaint Radar, with a 5-task usability test plan.
- [Dispute operations queue](https://abhinav-tarkar.github.io/complaint-radar/ops.html): the disputes team's side of the tracker, every open dispute ranked by time left before its SLA breaches.
- [Pilot P&L for Credit Line on UPI](case-studies/credit-line-upi.html#pilot-economics): an editable unit-economics model, plus wireframes for the activation flow.
- [Discovery plans](https://abhinav-tarkar.github.io/card-pulse/#discovery): hypotheses, how each will be tested and what would change my mind, plus an interview guide.
- [SQL workbench](sql/index.html): results of six queries (joins, CTEs, window functions) over all datasets. The database, queries and exercises are in [sql-workbench](https://github.com/abhinav-tarkar/sql-workbench).

## Products I've shipped

- [Expert Copilot](https://abhinav-tarkar.github.io/expert-copilot-app/): a guided compliance workspace that lets a non-specialist audit GST invoices, rental agreements and insurance claims like an expert. Every rule comes back PASS, WARNING or FAIL with the exact line it relies on; code checks GSTINs and tax types exactly, free AI tiers handle judgement calls with automatic fallback. Free and open source; code at [abhinav-tarkar/expert-copilot-app](https://github.com/abhinav-tarkar/expert-copilot-app).
- [DataPath](datapath/): a free, animated data analyst course for complete beginners. Nine modules from spreadsheets and statistics to SQL, Python and dashboards, with narrated animations, 62 days of exercises, and SQL and Python labs that run in the browser. No sign-up. [Details](datapath/README.md).

### Open source

- [OpenFlow](projects/openflow/): free, open-source voice typing for any app. Hold a key, speak, and clean text appears at the cursor; select text to edit it by voice. Self-hosted open-source models (Whisper, Qwen2.5 on vLLM), no paid APIs, designed for 200 people dictating at once, with a load-test script to measure it on your own hardware. [Interactive demo](projects/openflow/demo.html); code at [abhinav-tarkar/openflow](https://github.com/abhinav-tarkar/openflow).
- [OpenPage Studio](projects/openpage-studio/): a free, open-source website builder. Click-to-edit sections, one theme for the whole site, free AI writing help (Ollama, in-browser models, Gemini or OpenRouter free tiers) and a contrast and SEO check, then export clean HTML/CSS to host for free on GitHub Pages, Cloudflare or Netlify. No account, no paywall. [Open the builder](https://abhinav-tarkar.github.io/openpage-studio/); code at [abhinav-tarkar/openpage-studio](https://github.com/abhinav-tarkar/openpage-studio).
- [Munshi CRM](products/munshi-crm/): a free, open-source sales CRM I designed and built. It captures every website signup as a lead, follows up automatically and tracks deals to the end. Demo video on the page; code at [abhinav-tarkar/munshi-crm](https://github.com/abhinav-tarkar/munshi-crm).

### Prototype and side builds

Built and tested, not deployed. OpenPay is a prototype on simulated banks; Buy Me a Tofu is a side build. OpenFlow, listed above, is an experiment.

- **OpenPay** (prototype, in development): a free, open-source (MIT) payment gateway, in its initial build phase. Drop-in `checkout.js` for UPI, cards with 3-D Secure and NetBanking against a built-in bank simulator, a double-entry append-only ledger, idempotent APIs, signed webhooks with retries, T+1 settlements and a Next.js merchant dashboard; 16 end-to-end tests, no paid services. All payments are simulated; the project page explains where the RBI license line sits and the license-free orchestration path. [Project page](projects/openpay/); code at [abhinav-tarkar/openpay](https://github.com/abhinav-tarkar/openpay). Features, hardening and a public demo come next.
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

The home page is one HTML file with no framework and no build step. It has three parts, so a recruiter can scan it quickly:

1. **Who and what:** target roles, location, availability, CV, contact and a 2-minute tour.
2. **Featured payments work:** three case studies with problem, insight and decision, then a note on which data is public, synthetic, simulated or assumed.
3. **Everything else:** products, prototypes and side builds, each with its status.

The card machine prints a receipt about me, one card in the Card Pulse chart is about ₹1,000 of monthly spend, and the QR code really opens the case study. The snakes and ladders game about disputes is at [play/disputes/](play/disputes/).

Animations play once as each section scrolls into view, and switch off for visitors who prefer reduced motion. The page still reads in full without JavaScript. Fonts: Archivo and Homemade Apple, from Google Fonts. Hosted free on GitHub Pages.

**UPI Rush** ([play/](play/)): a 30-second canvas game. Catch successful UPI payments with your QR, dodge failed ones, grab cashback for extra time; five catches in a row raise the combo. Mouse, touch or arrow keys; soundbox-style chimes with a mute toggle; best score saved in the browser.

## CV

[Download the one-page CV (PDF)](cv/Abhinav-Tarkar-CV.pdf). Its source is `cv/cv.tex`: edit it and run `pdflatex cv.tex` (or paste it into Overleaf) to regenerate.

## Visits and sources

- **Visits:** the home page counts each visit once per browser session, using [Abacus](https://abacus.jasoncameron.dev) (free, no sign-up). It counts the total, the day (India time) and the source. Test copies, automated browsers and browsers marked as mine are left out.
- **Sources:** a tagged link such as `https://abhinav-tarkar.github.io/?from=linkedin` is the most reliable, because many apps hide where a click came from. Tags: `linkedin`, `cv`, `whatsapp`, `email`, `github`, `naukri`, `x`. Without a tag, the page uses the site that linked to it.
- **Records:** [visits/](visits/) shows the counts and has the tagged links to copy. It isn't linked from the site, but it is public, and it holds only counts.

## Visitor analytics (free, optional)

The home page has a ready slot for [GoatCounter](https://www.goatcounter.com) (free, no card, privacy-friendly). Sign up, then set `GOATCOUNTER_CODE` near the end of `index.html` to your site code. CV downloads are counted as their own event.

## Run locally

```bash
python -m http.server 8000      # then open http://localhost:8000
python scripts/check_site.py    # broken links and files over 5 MB, as in CI
```

## Structure

```
index.html                     portfolio home page (single file, no build step)
projects/activation-lab/       dashboard, synthetic data and analysis
projects/gst-credit-desk/      GST input tax credit tool
projects/upi-credit/           dashboard, data and analysis
projects/<moved project>/      small redirect pages that keep old links working
sql/                           query results (code is in the sql-workbench repository)
case-studies/                  credit-line-upi.html, cred.html, amex-india.html
products/                      one full site per major product, with its status
datapath/                      DataPath, the data analyst course
play/                          UPI Rush game
cv/                            CV (PDF) and its LaTeX source
scripts/check_site.py          link and file-size checks
```

Figures come from public RBI and NPCI releases as reported in the press and are used for portfolio analysis only. Product proposals are personal ideas and do not reflect any employer's plans.

## Licence

Code is [MIT](LICENSE). Bundled libraries keep their own licences, listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). The CV and personal details are not licensed for reuse.

Everything here is free to use, with no paywall. To support the work, star a repository, report a problem or share a project.
