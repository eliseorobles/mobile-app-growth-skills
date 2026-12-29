export function decide(safeSnapshot: boolean, supported: boolean, present: boolean, daysUsed: number, dismissed: boolean) {
  if (!safeSnapshot) return 'placeholder'
  if (!supported || present || dismissed) return 'skip'
  return daysUsed >= 2 ? 'preview' : 'skip'
}
