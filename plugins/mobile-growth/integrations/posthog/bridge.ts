// Dependency-free adapter. Supply the existing SDK, consent check and approved schema.
// Event names, skill and flag names come from trusted static configuration only.
type Props = Record<string, string>
type Capture = (event: string, properties: Props) => unknown
type FlagReader = (key: string) => unknown
type Client = { capture: Capture, getFeatureFlag?: FlagReader }
type Options = {
  client: Client
  consent: () => boolean
  skill: string
  // Allow only gaps in instrumentation. Never add a second sender for an existing event.
  newEvents: Readonly<Record<string, string>>
  // Optional multivariate experiment with explicitly enumerated string variants.
  flag?: { key: string, variants: readonly string[] }
}
const safeKey = /^[a-z0-9][a-z0-9_-]{0,79}$/
const safeEvent = /^[A-Za-z][A-Za-z0-9_. -]{0,99}$/
const serverEvents = new Set(['access_confirmed', 'purchase_verified', 'first_paid', 'trial_qualified',
  'invite_redeemed', 'trial_started', 'shared_action_done'])

export function createGrowth(options: Options, source: 'app' | 'server' = 'app') {
  const {client, consent, skill, flag} = options
  if (!safeKey.test(skill)) throw new Error('Use a static skill slug')
  if (flag && (!safeKey.test(flag.key) || !flag.variants.length ||
    flag.variants.some(v => !safeKey.test(v)))) throw new Error('Invalid flag configuration')
  const allowed = new Map(Object.entries(options.newEvents))
  for (const [key, name] of allowed) {
    if (!safeKey.test(key) || !safeEvent.test(name) || key === 'ledger_transition' ||
        (source !== 'server' && serverEvents.has(key))) {
      throw new Error('Review event ownership and names')
    }
  }
  let variant: string | undefined
  let generation = 0
  function reset() {
    variant = undefined
    generation++
  }
  function permitted() {
    try { if (consent() === true) return true } catch { /* opt out on missing state */ }
    reset()
    return false
  }
  let reading: Promise<string | undefined> | undefined
  // Only invoke after cohort eligibility and SDK readiness. Undefined means unassigned.
  async function assign() {
    if (!permitted() || !flag || !client.getFeatureFlag) return undefined
    if (variant !== undefined) return variant
    if (reading) return reading
    const token = generation
    const task = (async () => {
      try {
        const value = await client.getFeatureFlag!(flag.key)
        if (token !== generation || !permitted()) return undefined
        if (typeof value === 'string' && flag.variants.includes(value)) variant = value
        return variant
      } catch { return undefined }
    })()
    reading = task
    try { return await task } finally { if (reading === task) reading = undefined }
  }
  // For an existing event, merge these fields at its current call site after consent.
  // Undefined means do not enrich. The existing caller owns its own consent and delivery.
  function fields(): Props | undefined {
    if (!permitted()) return undefined
    const props: Props = { mg_skill: skill, mg_schema: '1' }
    if (flag && variant !== undefined) {
      props.mg_flag = flag.key
      props.mg_variant = variant
    }
    return props
  }
  async function track(key: string): Promise<'skipped' | 'submitted' | 'failed'> {
    const name = allowed.get(key)
    if (!name) return 'skipped'
    const props = fields()
    if (!props) return 'skipped'
    try {
      await client.capture(name, props)
      return 'submitted' // handed to the SDK, no claim about delivery
    } catch { return 'failed' }
  }
  return { assign, fields, track, reset: () => { reset(); reading = undefined } }
}

// Wrap a previously initialized posthog-node instance for one authorized account.
// Pass the same opaque distinctId already used by your app and trusted backend.
export function forServer(client: {
  capture: (input: { distinctId: string, event: string, properties: Props }) => unknown
}, distinctId: string): Client {
  if (!distinctId.trim()) throw new Error('Missing account key')
  return { capture: (event, properties) => client.capture({ distinctId, event, properties }) }
}
