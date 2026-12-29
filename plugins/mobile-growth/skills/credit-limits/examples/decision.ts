export function decide(available: number, cost: number, unsettled: boolean) {
  if (unsettled || !Number.isSafeInteger(available) || !Number.isSafeInteger(cost) ||
      available < 0 || cost < 0) return 'reconcile'
  return available >= cost ? 'attempt-reservation' : 'show-shortfall'
}
