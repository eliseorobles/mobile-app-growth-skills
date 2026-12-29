export function decide(eligible: boolean, freshBreak: boolean, ready: boolean, actions: number, shown: number, reserved: boolean) {
  if (!eligible || !freshBreak || !ready || reserved) return 'skip'
  if (!Number.isSafeInteger(actions) || actions < 3 || shown !== 0) return 'skip'
  return 'reserve-slot'
}
