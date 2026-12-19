-- Activation Lab: SQL behind the dashboard (SQLite).
-- Tables: cards(card_id, cohort, channel, arm, first_spend_day, late_first_bill)
--         activity(card_id, month_n, active, txns, spend_inr)
-- All data is synthetic. Run: python run_sql.py

-- name: funnel
-- From issued card to habit. Each step is a subset of the one before it.
WITH base AS (
  SELECT c.card_id,
         (c.first_spend_day <> '' AND CAST(c.first_spend_day AS INT) <= 30) AS used_30d,
         m1.txns AS m1_txns,
         m3.active AS m3_active
  FROM cards c
  JOIN activity m1 ON m1.card_id = c.card_id AND m1.month_n = 1
  JOIN activity m3 ON m3.card_id = c.card_id AND m3.month_n = 3
)
SELECT COUNT(*)                                          AS issued,
       SUM(used_30d)                                     AS first_spend_30d,
       SUM(used_30d AND m1_txns >= 3)                    AS three_plus_spends_m1,
       SUM(used_30d AND m1_txns >= 3 AND m3_active = 1)  AS active_m3,
       SUM(used_30d AND m3_active = 1)                   AS used_30d_and_active_m3
FROM base;

-- name: activation_by_channel
SELECT channel,
       COUNT(*) AS issued,
       ROUND(100.0 * SUM(first_spend_day <> '' AND CAST(first_spend_day AS INT) <= 30) / COUNT(*), 1) AS activation_30d_pct
FROM cards
GROUP BY channel
ORDER BY activation_30d_pct DESC;

-- name: cohort_retention
-- Share of cards issued in each month that were active n months later.
SELECT c.cohort,
       COUNT(DISTINCT c.card_id) AS issued,
       ROUND(100.0 * SUM(CASE WHEN a.month_n = 1 THEN a.active END) / COUNT(DISTINCT c.card_id), 1) AS m1,
       ROUND(100.0 * SUM(CASE WHEN a.month_n = 2 THEN a.active END) / COUNT(DISTINCT c.card_id), 1) AS m2,
       ROUND(100.0 * SUM(CASE WHEN a.month_n = 3 THEN a.active END) / COUNT(DISTINCT c.card_id), 1) AS m3,
       ROUND(100.0 * SUM(CASE WHEN a.month_n = 4 THEN a.active END) / COUNT(DISTINCT c.card_id), 1) AS m4,
       ROUND(100.0 * SUM(CASE WHEN a.month_n = 5 THEN a.active END) / COUNT(DISTINCT c.card_id), 1) AS m5,
       ROUND(100.0 * SUM(CASE WHEN a.month_n = 6 THEN a.active END) / COUNT(DISTINCT c.card_id), 1) AS m6
FROM cards c
JOIN activity a USING (card_id)
GROUP BY c.cohort
ORDER BY c.cohort;

-- name: spend_per_active_card
-- Average monthly spend of cards that were active that month, by months since issue.
SELECT month_n,
       COUNT(*)                     AS active_cards,
       ROUND(AVG(spend_inr))        AS avg_spend_inr,
       ROUND(AVG(txns), 1)          AS avg_txns
FROM activity
WHERE active = 1
GROUP BY month_n
ORDER BY month_n;

-- name: ab_test
-- First-spend nudge test (Apr-Jun 2026 cohorts). Primary metric: first spend within 30 days.
-- Secondary: spend per issued card in the first 90 days. Guardrail: late payment on the first bill.
WITH spend90 AS (
  SELECT card_id, SUM(spend_inr) AS spend_90d
  FROM activity WHERE month_n <= 3 GROUP BY card_id
)
SELECT c.arm,
       COUNT(*)                                                                   AS cards,
       SUM(c.first_spend_day <> '' AND CAST(c.first_spend_day AS INT) <= 30)      AS activated_30d,
       ROUND(100.0 * AVG(c.first_spend_day <> '' AND CAST(c.first_spend_day AS INT) <= 30), 2) AS activation_30d_pct,
       ROUND(AVG(s.spend_90d))                                                    AS spend_90d_per_card,
       SUM(c.late_first_bill)                                                     AS late_first_bills,
       SUM(c.first_spend_day <> '')                                               AS cards_billed,
       ROUND(100.0 * SUM(c.late_first_bill) / SUM(c.first_spend_day <> ''), 2)    AS late_first_bill_pct
FROM cards c
JOIN spend90 s USING (card_id)
WHERE c.arm IN ('control', 'nudge')
GROUP BY c.arm
ORDER BY c.arm;

-- name: ab_test_by_channel
-- Did the nudge work everywhere, or only in some channels?
SELECT channel,
       ROUND(100.0 * AVG(CASE WHEN arm = 'control' THEN first_spend_day <> '' AND CAST(first_spend_day AS INT) <= 30 END), 1) AS control_pct,
       ROUND(100.0 * AVG(CASE WHEN arm = 'nudge'   THEN first_spend_day <> '' AND CAST(first_spend_day AS INT) <= 30 END), 1) AS nudge_pct
FROM cards
WHERE arm IN ('control', 'nudge')
GROUP BY channel
ORDER BY channel;
