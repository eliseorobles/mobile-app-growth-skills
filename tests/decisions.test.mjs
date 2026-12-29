import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'

const root = new URL('../plugins/mobile-growth/skills/', import.meta.url)
const cases = JSON.parse(readFileSync(new URL('./cases.json', import.meta.url), 'utf8'))
const slugs = readdirSync(root).sort()
assert.equal(slugs.length, 15)
assert.deepEqual(Object.keys(cases).sort(), slugs)

for (const slug of slugs) {
  const { decide } = await import(new URL(slug + '/examples/decision.ts', root))
  assert.ok(cases[slug].length >= 4)
  for (const [scenario, args, outcome] of cases[slug]) {
    test(slug + ' / ' + scenario, () => {
      const before = structuredClone(args)
      assert.deepEqual(decide(...args), outcome)
      assert.deepEqual(decide(...args), outcome)
      assert.deepEqual(args, before)
    })
  }
}

test('feed never leaks hidden or seen keys across a page break', async () => {
  const { decide } = await import(new URL('feed-diversity/examples/decision.ts', root))
  const pool = Array.from({length: 120}, (_, i) => ({
    id: String(i % 80), creator: String(i % 6), allowed: i % 5 !== 0
  }))
  const first = decide(pool, [], 12)
  const second = decide(pool, first, 60)
  const both = [...first, ...second]
  assert.equal(new Set(both).size, both.length)
  assert.equal(both.length, 64)
  assert.ok(both.every(k => Number(k) % 5 !== 0))
})

test('paywall never intercepts a paid or unresolved account across 48 UI combinations', async () => {
  const { decide } = await import(new URL('paywall-timing/examples/decision.ts', root))
  for (const access of ['unknown','pending','paid']) {
    for (let bits = 0; bits < 16; bits++) {
      const flags = [1,2,4,8].map(mask => Boolean(bits & mask))
      assert.equal(decide(access, ...flags), 'skip')
    }
  }
})
