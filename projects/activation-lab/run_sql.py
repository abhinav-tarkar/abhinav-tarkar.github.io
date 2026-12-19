"""Load the synthetic CSVs into an in-memory SQLite database and run every query in queries.sql.
Run: python run_sql.py   (Python 3, standard library only)"""
import csv, pathlib, re, sqlite3

here = pathlib.Path(__file__).parent

def load(db):
    db.execute("CREATE TABLE cards(card_id INTEGER PRIMARY KEY, cohort TEXT, channel TEXT, arm TEXT, first_spend_day TEXT, late_first_bill INTEGER)")
    db.execute("CREATE TABLE activity(card_id INTEGER, month_n INTEGER, active INTEGER, txns INTEGER, spend_inr INTEGER, PRIMARY KEY(card_id, month_n))")
    for table in ("cards", "activity"):
        rows = list(csv.reader(open(here / f"{table}.csv")))
        db.executemany(f"INSERT INTO {table} VALUES ({','.join('?' * len(rows[0]))})", rows[1:])

def queries():
    text = (here / "queries.sql").read_text()
    for block in re.split(r"^-- name: ", text, flags=re.M)[1:]:
        name, body = block.split("\n", 1)
        yield name.strip(), body.strip()

def run():
    db = sqlite3.connect(":memory:")
    load(db)
    out = {}
    for name, sql in queries():
        cur = db.execute(sql)
        cols = [d[0] for d in cur.description]
        out[name] = [dict(zip(cols, r)) for r in cur.fetchall()]
    return out

if __name__ == "__main__":
    for name, rows in run().items():
        print(f"\n== {name}")
        if rows:
            cols = list(rows[0])
            print("  ".join(f"{c:>14}" for c in cols))
            for r in rows:
                print("  ".join(f"{str(r[c]):>14}" for c in cols))
