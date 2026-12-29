export function decide(explicitLink: boolean, usedEnough: boolean, quiet: boolean, coolingDown: boolean) {
  if (explicitLink) return 'store-link'
  return usedEnough && quiet && !coolingDown ? 'request-native' : 'skip'
}
