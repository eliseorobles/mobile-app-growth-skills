# Replay a mobile subscription experiment

A paywall can double its viewer conversion rate and still earn less per assigned account. This example isolates one reason. The treatment changes **who reaches the paywall**. Counting only viewers changes the population after assignment.

All data is synthetic. Run from the repository root with Python 3.10 or later.

```bash
python3 - <<'PY'
from pathlib import Path
import sqlite3
db = sqlite3.connect(':memory:')
db.executescript(Path('examples/fixture.sql').read_text())
rows = db.execute(Path('examples/cohorts.sql').read_text())
print([field[0] for field in rows.description])
for row in rows:
    print(row)
PY
```

| Arm | Assigned | Viewers | Payers | Payers per viewer | Net per assigned account |
| --- | ---: | ---: | ---: | ---: | ---: |
| Control | 3 | 2 | 1 | 50% | $3.00 |
| Preview | 3 | 1 | 1 | 100% | $2.00 |

Both arms convert one third of assigned accounts. The preview arm also has a $4 adjustment on a $10 first charge. The control collects $9. Three people per arm illustrate the arithmetic. They cannot establish a winner.

## What the query protects

- [Assignments and events](fixture.sql) include non-viewers, a repeated delivery, a pre-assignment view, a boundary payment, a negative adjustment and an immature account.
- [The cohort query](cohorts.sql) keeps accounts with no events using a left join. The 14-day UTC window includes assignment and excludes the instant exactly 14 days later.
- Event IDs belong to one experiment and one ledger. The demo removes identical deliveries. In production quarantine conflicting rows with one ID, preserve refund adjustments as separate events, normalize currency and reconcile late settlements.
- Change the window when the free trial can extend beyond it. Keep acquisition cost, revenue, proceeds and profit distinct. Revenue per assigned account equals revenue per install only if every eligible install maps one-to-one to an assignment.

## Replay a two-device credit race

```bash
python3 tests/credits_test.py
```

[The reservation example](credits.py) serializes competing writes and scopes a job to its account. Two connections compete for the same eight units. Only one can reserve. Repeated failure notifications restore the balance once. Terminal jobs stay terminal and a retry with a different cost fails.

Use this as a server-side state transition example. It covers one non-expiring bucket only. Production systems also need verified grants and refunds, per-bucket allocations, abandoned-job reconciliation, authenticated authorization and a durable audit trail. Never delegate balance authority to the mobile client.

## Port a decision into an app

See the [SwiftUI, Kotlin, React Native and Flutter examples](platforms.md). Start with one presenter and one decision source, then add platform callbacks.
