type Stage = 'trial' | 'qualified' | 'first-charge' | 'renewal' | 'pending'
// Internal reporting labels only. Map externally only after verifying the integration.
export function decide(stage: Stage, allowed: boolean, production: boolean, seen: boolean) {
  if (!allowed || !production || seen) return 'suppress'
  if (stage === 'trial') return 'trial_started'
  if (stage === 'qualified') return 'trial_qualified'
  return stage === 'first-charge' ? 'first_paid' : 'suppress'
}
