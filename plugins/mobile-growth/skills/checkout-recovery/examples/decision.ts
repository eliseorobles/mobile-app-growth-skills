type State = 'verified' | 'pending' | 'unknown' | 'closed' | 'cancelled' | 'failed' | 'expired'
export function decide(state: State, continued: boolean) {
  if (state === 'verified') return continued ? 'done' : 'resume'
  if (state === 'pending' || state === 'unknown') return 'reconcile'
  if (state === 'failed') return 'offer-retry'
  if (state === 'expired') return 'show-plans-link'
  return 'return-to-task'
}
