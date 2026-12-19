"""Activation Lab: generate a SYNTHETIC dataset of new credit cardholders.

Nothing here is real customer data, and it is not calibrated to any bank.
The numbers are made up with a fixed random seed so anyone can reproduce them.
The A/B test has a true effect of +4 points built in (NUDGE_LIFT), so the
analysis can be checked against a known answer.

Writes:
  cards.csv     one row per card issued Jan-Jun 2026
  activity.csv  one row per card per month since issue (month 1 = first 30 days)

Run: python generate.py   (Python 3, standard library only)
"""
import csv, math, pathlib, random

rng = random.Random(2026)
here = pathlib.Path(__file__).parent

COHORTS = ["2026-01", "2026-02", "2026-03", "2026-04", "2026-05", "2026-06"]
SIZES = [3100, 3250, 3400, 3350, 3300, 3500]
MONTHS_OBSERVED = {c: min(6, 10 - i) for i, c in enumerate(COHORTS)}  # data runs to end of Oct 2026
CHANNELS = [("App", 0.45, 0.56), ("Branch", 0.30, 0.50), ("Partner", 0.25, 0.39)]  # name, share, base 30-day activation
TEST_COHORTS = {"2026-04", "2026-05", "2026-06"}  # first-spend nudge A/B test ran on these
NUDGE_LIFT = 0.04          # true effect built into the data: +4 points on 30-day activation
LATE_BILL = {"control": 0.060, "nudge": 0.062, "none": 0.060}

def pick_channel():
    x, acc = rng.random(), 0.0
    for name, share, p in CHANNELS:
        acc += share
        if x < acc:
            return name, p
    return CHANNELS[-1][0], CHANNELS[-1][2]

def poisson(lam):
    l, k, p = math.exp(-lam), 0, 1.0
    while True:
        p *= rng.random()
        if p <= l:
            return k
        k += 1

cards, activity = [], []
cid = 100000
for cohort, n in zip(COHORTS, SIZES):
    for _ in range(n):
        cid += 1
        channel, p30 = pick_channel()
        arm = rng.choice(["control", "nudge"]) if cohort in TEST_COHORTS else "none"
        if arm == "nudge":
            p30 += NUDGE_LIFT
        first_day = None
        if rng.random() < p30:
            first_day = rng.randint(1, 30)
        elif rng.random() < 0.22:
            first_day = rng.randint(31, 90)
        late_first_bill = int(first_day is not None and rng.random() < LATE_BILL[arm])
        habit = rng.lognormvariate(math.log(1.0), 0.45)  # how much this person uses a card
        cards.append(dict(card_id=cid, cohort=cohort, channel=channel, arm=arm,
                          first_spend_day=first_day if first_day else "", late_first_bill=late_first_bill))
        active_prev = False
        for m in range(1, MONTHS_OBSERVED[cohort] + 1):
            start, end = (m - 1) * 30 + 1, m * 30
            if first_day is None or first_day > end:
                active = False
            elif start <= first_day <= end:
                active = True
            else:
                active = rng.random() < (0.83 if active_prev else 0.14)
            txns = max(1, poisson(4.2 * habit)) if active else 0
            spend = round(txns * rng.lognormvariate(math.log(4300), 0.6)) if active else 0
            activity.append(dict(card_id=cid, month_n=m, active=int(active), txns=txns, spend_inr=spend))
            active_prev = active

def write(name, rows):
    with open(here / name, "w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0]))
        w.writeheader(); w.writerows(rows)

write("cards.csv", cards)
write("activity.csv", activity)
print(f"cards.csv: {len(cards):,} rows   activity.csv: {len(activity):,} rows")
