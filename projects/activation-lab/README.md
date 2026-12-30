# Activation Lab: did the first-spend nudge work?

A product analyst project on **synthetic data** (no real customers or bank figures). It measures the top-ranked fix from [Card Pulse](https://abhinav-tarkar.github.io/card-pulse/): a first-spend nudge for new credit cardholders.

- **Funnel:** issued → first spend in 30 days → 3+ spends in month 1 → active in month 3, plus activation by sales channel.
- **Cohorts:** share of each month's new cards active 1–6 months later.
- **A/B test:** sample size fixed in advance, sample ratio check, two-proportion z-test on 30-day activation, Welch's test on 90-day spend, and a late-first-bill guardrail with a decision.

The generator builds in a true lift of +4 points, so the analysis can be checked against a known answer.

Run (Python 3, standard library only):

```
python generate.py    # writes cards.csv and activity.csv
python analysis.py    # runs queries.sql in SQLite, adds statistics, writes results.json and updates index.html
python run_sql.py     # just the SQL results
```

Files: `index.html` (dashboard) · `generate.py` · `cards.csv` · `activity.csv` · `queries.sql` · `run_sql.py` · `analysis.py` · `results.json`
