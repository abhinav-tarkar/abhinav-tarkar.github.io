# Abhinav Tarkar · Product portfolio

Portfolio for Associate Product Manager and Product Analyst roles in payments and cards. Noida / Delhi NCR, hybrid or remote.

**Live:** https://abhinav-tarkar.github.io/ · **Start here:** [Credit Line on UPI](https://abhinav-tarkar.github.io/case-studies/credit-line-upi.html#summary), then [Card Pulse](https://abhinav-tarkar.github.io/card-pulse/#summary) · **[CV](cv/Abhinav-Tarkar-CV.pdf)**

## What's here

```
index.html                  home page: HTML, CSS and vanilla JS in one file, no build step
assets/study.css, study.js     layout, section guide and printing for the three case studies
assets/charts.js            the small SVG charts in the case studies
assets/fonts/               fonts, served from here
assets/cards/               pictures on the project cards
case-studies/               Credit Line on UPI, CRED, Amex India
projects/activation-lab/    A/B test on synthetic data, with its scripts
projects/upi-credit/        UPI × Credit study (copy: its source is the upi-credit repo)
projects/gst-credit-desk/   GST input tax credit tool
projects/openflow/demo.html OpenFlow browser demo (older side build)
products/<name>/            one page per product. OpenPay, OpenFlow, OpenPage Studio and Buy Me a Tofu are no longer developed
datapath/                   DataPath, the data analyst course
sql/                        live SQL lab (copy: its source is the sql-workbench repo)
data/                       every number with its source (copy: india-payments-data repo)
play/                       UPI Rush
cv/                         CV and its LaTeX source (pdflatex cv.tex)
visits/                     visit counts and tagged links such as ?from=linkedin
scripts/check_site.py       link and file-size checks, also run in CI
```

Other folders in `projects/` are small redirects that keep old links working. Card Pulse, Complaint Radar and the software live in [their own repositories](https://github.com/abhinav-tarkar?tab=repositories).

## Data

Figures are public RBI and NPCI statistics as reported in the press; each dataset links its sources. Activation Lab is synthetic. Product ideas are personal and don't reflect any employer's plans. To check the originals: [RBI card statistics](https://rbi.org.in/Scripts/ATMView.aspx), [NPCI monthly metrics](https://www.npci.org.in/product/upi/product-statistics), [RBI Ombudsman report](https://rbi.org.in/Scripts/PublicationsView.aspx?id=23441).

## Run it

```bash
python -m http.server 8000
python scripts/check_site.py
```

Press `/` on the home page to find a project.

Hosted free on GitHub Pages. Visits are approximate: [Abacus](https://abacus.jasoncameron.dev) (free, no key) counts one per browser session, at most one every 30 minutes, without cookies or names.

Code is [MIT](LICENSE); bundled libraries are listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). The CV and personal details are not licensed for reuse.
