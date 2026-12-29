from concurrent.futures import ThreadPoolExecutor
from contextlib import closing
from pathlib import Path
from tempfile import TemporaryDirectory
import sqlite3
from threading import Barrier
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'examples'))
from credits import SCHEMA, transition

class WalletTest(unittest.TestCase):
    def setUp(self):
        temp = TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.path = str(Path(temp.name) / 'wallet.db')
        self.db = sqlite3.connect(self.path)
        self.addCleanup(self.db.close)
        self.db.executescript(SCHEMA + "INSERT INTO wallet VALUES ('a',8), ('b',2);")

    def balance(self):
        return self.db.execute("SELECT units FROM wallet WHERE account='a'").fetchone()[0]

    def test_two_devices_last_eight_units(self):
        barrier = Barrier(2)
        def attempt(job_id):
            with closing(sqlite3.connect(self.path, timeout=5)) as db:
                barrier.wait(timeout=5)
                return transition(db, 'a', job_id, 8, 'reserve')
        with ThreadPoolExecutor(max_workers=2) as pool:
            result = list(pool.map(attempt, ['first','second']))
        self.assertCountEqual(result, ['held','unavailable'])
        self.assertEqual(self.balance(), 0)

    def test_retries_and_late_success(self):
        for action in ['reserve','reserve','release','release','settle']:
            state = transition(self.db, 'a', 'job', 8, action)
        self.assertEqual(state, 'released')
        self.assertEqual(self.balance(), 8)

    def test_terminal_success(self):
        for action in ['reserve','settle','release']:
            state = transition(self.db, 'a', 'job', 3, action)
        self.assertEqual(state, 'settled')
        self.assertEqual(self.balance(), 5)

    def test_key_scope_and_cost(self):
        transition(self.db, 'a', 'job', 3, 'reserve')
        with self.assertRaises(ValueError):
            transition(self.db, 'a', 'job', 2, 'release')
        self.assertEqual(transition(self.db, 'b', 'job', 3, 'reserve'), 'unavailable')
        self.assertEqual(self.balance(), 5)

if __name__ == '__main__':
    unittest.main(verbosity=2)
