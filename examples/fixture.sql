-- SQLite. All rows are synthetic. Times are UTC in one format and amounts are USD cents.
CREATE TABLE assignments (
    account TEXT PRIMARY KEY, arm TEXT NOT NULL, assigned TEXT NOT NULL
);
CREATE TABLE events (
    event_id TEXT NOT NULL, account TEXT NOT NULL, kind TEXT NOT NULL,
    at_utc TEXT NOT NULL, net_cents INTEGER NOT NULL
);
INSERT INTO assignments VALUES
 ('a','control','2026-11-01 00:00:00'), ('b','control','2026-11-01 00:00:00'),
 ('c','control','2026-11-01 00:00:00'), ('d','preview','2026-11-01 00:00:00'),
 ('e','preview','2026-11-01 00:00:00'), ('f','preview','2026-11-01 00:00:00'),
 ('g','preview','2026-11-25 00:00:00');
INSERT INTO events VALUES
 ('1','a','view','2026-11-01 09:00:00',0),
 ('2','a','trial','2026-11-01 09:01:00',0),
 ('3','a','first_paid','2026-11-08 09:01:00',900),
 ('3','a','first_paid','2026-11-08 09:01:00',900),
 ('4','b','view','2026-11-02 09:00:00',0),
 ('5','d','view','2026-11-01 08:00:00',0),
 ('6','d','trial','2026-11-01 08:01:00',0),
 ('7','d','first_paid','2026-11-08 08:01:00',1000),
 ('8','d','adjustment','2026-11-09 08:01:00',-400),
 ('9','e','view','2026-10-30 00:00:00',0),
 ('10','f','first_paid','2026-11-15 00:00:00',3400),
 ('11','g','first_paid','2026-11-26 00:00:00',5000);
