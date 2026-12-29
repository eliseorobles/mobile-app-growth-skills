type Access = 'unknown' | 'pending' | 'paid' | 'free'
export function decide(access: Access, busy: boolean, lockedTap: boolean, valueVisible: boolean, suppressed: boolean) {
  if (access !== 'free' || busy) return 'skip'
  if (lockedTap) return 'requested'
  return valueVisible && !suppressed ? 'after-value' : 'skip'
}
