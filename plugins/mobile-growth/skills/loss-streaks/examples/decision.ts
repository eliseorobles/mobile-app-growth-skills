export function decide(losses: number, result: 'win' | 'loss' | 'disconnect', duplicate: boolean, ranked: boolean, declined: boolean) {
  if (duplicate || result === 'disconnect') return [losses, 'ignore']
  if (result === 'win') return [0, 'continue']
  const next = losses + 1
  return [next, next === 3 && !declined ? (ranked ? 'offer-practice' : 'offer-hint') : 'results']
}
