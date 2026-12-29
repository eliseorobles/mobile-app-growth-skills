import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, writeFileSync, rmSync, symlinkSync, readdirSync, mkdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { detect, planFor, plans } from '../plugins/mobile-growth/integrations/posthog/inspect.mjs'
import { createGrowth, forServer } from '../plugins/mobile-growth/integrations/posthog/bridge.ts'

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(),'mg-test-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  return root
}

test('one query plan per installed skill, with no private ledger events', () => {
  assert.deepEqual(Object.keys(plans).sort(),
    readdirSync(new URL('../plugins/mobile-growth/skills/', import.meta.url)).sort())
  for (const key of Object.keys(plans)) {
    const { query } = planFor(key)
    assert.match(query, /^SELECT event, count/)
    assert.doesNotMatch(query, /ledger_transition|email|token|receipt|SELECT \*/)
  }
})

test('detector returns stack names only and ignores secrets, symlinks and vendor code', t => {
  const root = fixture(t)
  mkdirSync(join(root,'node_modules'))
  writeFileSync(join(root,'node_modules','package.json'), '{"posthog-js":"demo"}')
  writeFileSync(join(root,'.env'), 'posthog-node')
  symlinkSync(join(root,'node_modules'),join(root,'link'),'dir')
  assert.deepEqual(detect(root), { hints: [], partial:false })
  for (const [file, marker] of Object.entries({
    'package.json':'"posthog-react-native"', 'pubspec.yaml':'posthog_flutter: 1',
    'Podfile.lock':'PostHog (3.0)', 'build.gradle.kts':'com.posthog:posthog',
    '.mcp.json':'posthog confidential-string'
  })) writeFileSync(join(root,file), marker)
  assert.deepEqual(detect(root).hints, ['Android','Apple','Flutter','MCP configuration hint','React Native'])
})

test('existing names replace defaults and unsafe or ambiguous aliases are rejected', () => {
  const p = planFor('paywall-timing',{paywall_rendered:'Plan Viewed'})
  assert.match(p.query, /'Plan Viewed'/)
  assert.doesNotMatch(p.query,/paywall_rendered/)
  for (const aliases of [{fake:'x'},{paywall_rendered:"x' OR 1=1"},{paywall_rendered:'value_visible'}])
    assert.throws(() => planFor('paywall-timing',aliases))
  assert.throws(() => planFor('constructor'))
})

function setup(overrides = {}) {
  const captures = []
  let allowed = true, reads = 0
  const g = createGrowth({
    client: {
      capture: (...args) => captures.push(args),
      getFeatureFlag: () => { reads++; return 'test' }
    },
    skill: 'paywall-timing', flag: {key:'preview-test',variants:['control','test']},
    newEvents: {paywall_decided:'Offer Decision'}, consent: () => allowed, ...overrides
  })
  return {g, captures, reads:()=>reads, setConsent:x=>{allowed=x}}
}

test('no consent means no flag calls, no enrichment and no events', async () => {
  const {g, captures, reads, setConsent} = setup()
  setConsent(false)
  assert.equal(await g.assign(), undefined)
  assert.equal(g.fields(), undefined)
  assert.equal(await g.track('paywall_decided'), 'skipped')
  assert.equal(reads(), 0)
  assert.equal(captures.length, 0)
})

test('one read per assignment and no duplicate sender for existing events', async () => {
  const {g,captures,reads} = setup()
  assert.deepEqual(await Promise.all([g.assign(),g.assign()]), ['test','test'])
  assert.equal(await g.assign(),'test')
  assert.equal(reads(),1)
  assert.equal(await g.track('paywall_rendered'),'skipped')
  assert.equal(await g.track('paywall_decided'),'submitted')
  assert.deepEqual(captures,[['Offer Decision',{mg_skill:'paywall-timing',mg_schema:'1',mg_flag:'preview-test',mg_variant:'test'}]])
  g.reset()
  assert.equal(g.fields().mg_variant,undefined)
})

test('an in-flight result cannot cross an account switch', async () => {
  let release
  const result = new Promise(resolve=>{ release=resolve })
  const {g} = setup({client:{getFeatureFlag:()=>result, capture:()=>{}}})
  const pending = g.assign()
  g.reset()
  release('test')
  assert.equal(await pending, undefined)
  assert.equal(g.fields().mg_variant, undefined)
})

test('unrecognized variants and errors do not manufacture control exposure', async () => {
  const {g} = setup({client:{getFeatureFlag:()=>false,capture:()=>{throw new Error()}}})
  assert.equal(await g.assign(),undefined)
  assert.equal(g.fields().mg_variant,undefined)
  assert.equal(await g.track('paywall_decided'),'failed')
})

test('app cannot claim payment events, server wrapper uses current account', async () => {
  assert.throws(()=>setup({newEvents:{first_paid:'First Paid'}}))
  assert.throws(()=>setup({newEvents:{ledger_transition:'Ledger'}}))
  const seen = []
  const g = createGrowth({
    client:forServer({capture: event => seen.push(event)}, 'synthetic-account'),
    consent:()=>true, skill:'meta-trial-quality', newEvents:{first_paid:'First Paid'}
  }, 'server')
  await g.track('first_paid')
  assert.deepEqual(seen,[{distinctId:'synthetic-account',event:'First Paid',
    properties:{mg_skill:'meta-trial-quality',mg_schema:'1'}}])
})
