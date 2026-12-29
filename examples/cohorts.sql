-- One experiment, a first-time free cohort, one currency, exact redeliveries.
-- Replace the fixed data cutoff only when the ledger has caught up.
WITH mature AS (
  SELECT * FROM assignments
  WHERE datetime(assigned, '+14 days') <= '2026-12-01 00:00:00'
), dedup AS (
  SELECT DISTINCT event_id, account, kind, at_utc, net_cents FROM events
), per_account AS (
  SELECT a.arm, a.account,
         MAX(CASE WHEN e.kind = 'view' THEN 1 ELSE 0 END) AS viewed,
         MAX(CASE WHEN e.kind = 'trial' THEN 1 ELSE 0 END) AS trial,
         MAX(CASE WHEN e.kind = 'first_paid' THEN 1 ELSE 0 END) AS paid,
         SUM(CASE WHEN e.kind IN ('first_paid','renewal','adjustment')
                  THEN e.net_cents ELSE 0 END) AS proceeds
  FROM mature AS a
  LEFT JOIN dedup AS e ON e.account = a.account
        AND e.at_utc >= a.assigned AND e.at_utc < datetime(a.assigned, '+14 days')
  GROUP BY a.arm, a.account
)
SELECT arm, COUNT(*) AS assigned, SUM(viewed) AS viewers, SUM(trial) AS trials,
       SUM(paid) AS payers, SUM(proceeds) AS cents, AVG(proceeds) AS cents_per_assignment
FROM per_account GROUP BY arm ORDER BY arm;
