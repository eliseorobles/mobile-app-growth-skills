type Offer = 'intro' | 'return' | 'standard'
export function decide(available: Offer[], eligible: Offer | 'unknown') {
  if (eligible !== 'unknown' && available.includes(eligible)) return eligible
  return available.includes('standard') ? 'standard' : 'refresh'
}
