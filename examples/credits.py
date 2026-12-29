"""SQLite example of idempotent reservations for one non-expiring credit bucket.

Assumes an authenticated account, a server-quoted cost and a single SQLite database.
The caller must use a dedicated connection outside any enclosing transaction.
"""
import sqlite3

SCHEMA = """
CREATE TABLE wallet(
    account TEXT PRIMARY KEY, units INTEGER NOT NULL CHECK(units >= 0)
);
CREATE TABLE job(
    account TEXT NOT NULL REFERENCES wallet(account), job_id TEXT NOT NULL,
    cost INTEGER NOT NULL CHECK(cost > 0),
    state TEXT NOT NULL CHECK(state IN ('held','settled','released')),
    PRIMARY KEY(account,job_id)
);
"""

def transition(db: sqlite3.Connection, account: str, job_id: str, cost: int, action: str) -> str:
    if not account or not job_id or type(cost) is not int or cost <= 0:
        raise ValueError('invalid reservation')
    if action not in {'reserve','release','settle'}:
        raise ValueError('unknown action')
    with db:
        db.execute('BEGIN IMMEDIATE')
        current = db.execute('SELECT cost,state FROM job WHERE account=? AND job_id=?',
                             (account,job_id)).fetchone()
        if current is None:
            if action != 'reserve':
                raise ValueError('unknown job')
            updated = db.execute('UPDATE wallet SET units=units-? WHERE account=? AND units>=?',
                                 (cost,account,cost))
            if updated.rowcount != 1:
                return 'unavailable'
            db.execute('INSERT INTO job VALUES (?,?,?,?)',(account,job_id,cost,'held'))
            return 'held'
        old_cost, state = current
        if old_cost != cost:
            raise ValueError('cost mismatch')
        if action == 'reserve' or state != 'held':
            return state
        if action == 'release':
            db.execute('UPDATE wallet SET units=units+? WHERE account=?',(cost,account))
        new_state = 'settled' if action == 'settle' else 'released'
        db.execute('UPDATE job SET state=? WHERE account=? AND job_id=?',(new_state,account,job_id))
        return new_state
