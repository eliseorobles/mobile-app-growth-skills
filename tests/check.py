"""Run document and analytics regression checks without installing dependencies."""
from pathlib import Path
import json
import re
import sqlite3
import unittest

ROOT = Path(__file__).resolve().parents[1]
PLUGIN = ROOT / 'plugins/mobile-growth'

class PackageTests(unittest.TestCase):
    def test_marketplace(self):
        catalog = json.loads((ROOT / '.claude-plugin/marketplace.json').read_text())
        item, = catalog['plugins']
        self.assertEqual((ROOT / item['source']).resolve(), PLUGIN)
        spec = json.loads((PLUGIN / '.claude-plugin/plugin.json').read_text())
        self.assertEqual(item['name'], spec['name'])
        self.assertIn(spec['name'] + '@' + catalog['name'], (ROOT / 'README.md').read_text())

    def test_skills(self):
        slugs = set(json.loads((ROOT / 'tests/cases.json').read_text()))
        self.assertEqual(len(slugs), 15)
        index = (ROOT / 'README.md').read_text()
        for slug in slugs:
            folder = PLUGIN / 'skills' / slug
            main = (folder / 'SKILL.md').read_text()
            _, meta, body = main.split('---', 2)
            fields = dict(line.split(': ', 1) for line in meta.strip().splitlines())
            self.assertEqual(slug, fields['name'])
            self.assertRegex(slug, r'^[a-z0-9]+(-[a-z0-9]+)*$')
            self.assertTrue(40 < len(json.loads(fields['description'])) < 1024)
            self.assertIn('/mobile-growth:' + slug, index)
            for term in ['iOS', 'Android', '## Deliver', 'references/experiment.md', 'examples/decision.ts', '## Existing PostHog setup', '../../integrations/posthog/README.md']:
                self.assertIn(term, body)
            reference = (folder / 'references/experiment.md').read_text()
            for term in ['Primary measure', 'rollback', 'synthetic data', 'Regression']:
                self.assertIn(term, reference)

    def test_links(self):
        for page in ROOT.rglob('*.md'):
            for link in re.findall(r'\]\(([^)]+)\)', page.read_text()):
                if link.startswith(('https://', '#')):
                    continue
                target = (page.parent / link.split('#')[0]).resolve()
                self.assertTrue(target.is_relative_to(ROOT) and target.exists(), (page, link))

    def test_mature_assignments(self):
        db = sqlite3.connect(':memory:')
        db.executescript((ROOT / 'examples/fixture.sql').read_text())
        query = (ROOT / 'examples/cohorts.sql').read_text()
        self.assertEqual(db.execute(query).fetchall(), [
            ('control', 3, 2, 1, 1, 900, 300.0),
            ('preview', 3, 1, 1, 1, 600, 200.0)
        ])
        db.close()

if __name__ == '__main__':
    unittest.main(verbosity=2)
