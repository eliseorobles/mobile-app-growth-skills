// Optional integration test. Resolve posthog-node in a disposable directory.
// The SDK receives only synthetic data. A custom transport consumes the request in memory.
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import { gunzipSync } from 'node:zlib'
import { createGrowth, forServer } from '../plugins/mobile-growth/integrations/posthog/bridge.ts'
const requireSDK = createRequire(resolve(process.argv[2] ?? '.', 'package.json'))
const { PostHog } = requireSDK('posthog-node')
const events = []
const client = new PostHog('phc_offline_fixture', {
  host:'https://example.invalid',
  flushAt:10, flushInterval:0, fetchRetryCount:0, disableGeoip:true,
  fetch: async (_url, request) => {
    const bytes = Buffer.from(request.body)
    const json = JSON.parse((bytes[0] === 31 ? gunzipSync(bytes) : bytes).toString())
    events.push(...json.batch)
    return new Response('{"results":{}}',{status:200})
  }
})
try {
  let consent = false
  const g = createGrowth({
    client:forServer(client,'fixture-account'),
    consent:()=>consent, skill:'meta-trial-quality', newEvents:{first_paid:'subscription_started'}
  }, 'server')
  assert.equal(await g.track('first_paid'),'skipped')
  consent = true
  assert.equal(await g.track('first_paid'),'submitted')
  await client.flush()
  assert.equal(events.length,1)
  assert.equal(events[0].event,'subscription_started')
  assert.equal(events[0].distinct_id ?? events[0].properties.distinct_id,'fixture-account')
  assert.equal(events[0].properties.mg_skill,'meta-trial-quality')
  console.log('PASS · PostHog SDK serialized one approved event to the in-memory transport')
} finally { await client.shutdown() }
