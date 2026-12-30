# DataPath: Free Animated Data Analyst Course

**Live course:** https://abhinav-tarkar.github.io/datapath/

A free, self-paced course that takes complete beginners to job-ready data-analyst basics. Every topic has a **step-by-step narrated animation**, a short theory section and key points to remember. The course also includes **62 days of exercises** with hints and solutions, practice datasets, projects, quizzes, a list of **free outside certificates**, a glossary and a completion certificate.

It's a static website (HTML, CSS and plain JavaScript) with no build step, no server, no sign-up and no cost. It's built to be hosted on **GitHub Pages** for free.

## What's inside

| # | Module | Topics | Days of exercises |
|---|--------|--------|-------------------|
| 1 | Foundations of Data Analysis | 8 | 4 |
| 2 | Spreadsheets for Analysis | 11 | 8 |
| 3 | Statistics for Analysts | 10 | 7 |
| 4 | SQL for Data Analysis | 13 | 11 |
| 5 | Data Cleaning & Preparation | 8 | 5 |
| 6 | Python & pandas | 10 | 9 |
| 7 | Data Visualisation | 8 | 5 |
| 8 | BI Tools, Dashboards & Storytelling | 10 | 7 |
| 9 | Career, Portfolio & Capstone | 7 | 6 |

Each module contains:

- topics, each with a plain-English summary, an animation, theory and key points;
- an interactive lab;
- daily exercises;
- a portfolio project;
- free resources;
- a 5-question quiz.

Hands-on labs (run inside the browser, nothing to install):

- **SQL Lab**: a real SQLite database (sql.js) with 25 business challenges on *ShopSmart*, a realistic 5-table Indian electronics store (400 customers, 3,000 orders, 4,801 order lines, 6,000 web sessions with an A/B test). Answers are checked automatically.
- **Python Lab**: real Python + pandas (Pyodide) with 10 auto-checked challenges.
- **Interview trainer**: 39 questions (SQL, Excel, statistics, Power BI, Python, case, behavioural) with a timer, model answers and weak-spot tracking.
- **Job-readiness check**: a 19-point checklist, plus free communities for getting feedback.

Extra pages:

- **Start here**: a how-to guide and study plans.
- **Daily plan**: streak tracking.
- **Practice datasets**: one-click copy for Google Sheets, SQL and Python.
- **Projects**: 5 portfolio briefs, a README template and a scoring rubric.
- **Free certificates**: Kaggle Learn, freeCodeCamp, HackerRank, CS50, IBM and more.
- **Glossary**: 85 terms.
- **Certificate**.

Progress (topics, exercises, quizzes, streak) is saved in the learner's browser with localStorage.

## Files

```
index.html          page shell + all styles
js/core.js          helpers + the 9 interactive labs
js/engine.js        animation engine (grid, flow, chart, sort, cards scenes)
js/data.js          small practice datasets used in the modules
js/labs.js          SQL Lab, Python Lab, interview trainer, job-readiness page
vendor/             sql.js 1.10.3 (MIT): the in-browser SQL engine
js/m1.js … m9.js    module content (topics, animations, exercises, projects, quizzes)
js/extras.js        portfolio projects, free resources, glossary
js/app.js           navigation, progress, pages
tests/course.test.js checks of the course: lessons, quizzes, SQL solutions
data/*.csv          practice datasets as CSV
data/shop/*.csv     ShopSmart 5-table database; the labs load it only when opened
```

## Deploy to GitHub Pages (free, about 5 minutes)

### Option A: in the browser (works on a phone too)

1. Sign in at [github.com](https://github.com) and click **New repository**. Name it, for example `data-analyst-course`, and set it to **Public**.
2. Click **uploading an existing file** and drag in **everything**: `index.html`, `README.md`, `LICENSE` and the `js` and `data` folders. Keep the folder structure. Then commit.
   - On a phone, folders can't be dragged in. Instead, create each file with **Add file → Create new file**, typing `js/app.js` as the name (the slash creates the folder), or upload from a computer.
3. Go to **Settings → Pages**. Under *Build and deployment*, set the source to **Deploy from a branch**, choose `main` and `/ (root)`, then click **Save**.
4. After a minute or two your course is live at `https://YOUR-USERNAME.github.io/data-analyst-course/`.

### Option B: command line

```bash
git init
git add .
git commit -m "Launch DataPath course"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/data-analyst-course.git
git push -u origin main
```

Then turn on Pages as in step 3 above.

**Note:** open the site through GitHub Pages (or any local web server, e.g. `python -m http.server`). If you open `index.html` directly from your computer, the SQL Lab can't load its engine. The Python Lab downloads Python from the free jsDelivr CDN the first time it's used (about 20 MB).

Once the site is live, the **Copy Python** button on the Practice datasets page automatically points to your site's `data/` folder, so learners can load CSVs straight into Google Colab.

## Edit the course

- **Add or change a topic:** in `js/mN.js`, each topic is `{t, plain, anim, theory, remember}`. The `anim` field is a scene: `{type, …setup, steps:[{say:'narration', …changes}]}`.
  - Scene types are `grid` (tables + code), `flow` (diagrams), `chart` (bar/line/hist/scatter/dots/bell/pie), `sort` (drag-into-buckets) and `cards`.
  - The comments at the top of each engine section in `js/engine.js` list the available step keys.
- **Exercises:** `ex:[{t, time, tool, data, tasks:[], hint, sol}]`.
- **Quiz:** `quiz:[{q, o:[options], a:index_of_correct, why}]`.
- **Colours and branding:** edit the CSS variables in `:root` at the top of `index.html`.

## Free forever

Every tool and resource the course relies on is free:

- Google Sheets
- SQLite Online
- Google Colab
- Looker Studio
- Power BI Desktop
- Tableau Public
- GitHub

The free outside certificates were checked in December 2026. Providers can change their terms, so learners are told to confirm on each site before starting.

## License

MIT. Use, copy, modify, translate and share freely.
