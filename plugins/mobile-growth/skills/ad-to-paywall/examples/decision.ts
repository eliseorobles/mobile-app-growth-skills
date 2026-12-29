const routes = new Map([['captions','caption-demo'],['cleanup','audio-demo']])
export function decide(key: string, validCampaign: boolean, inProgress: boolean) {
  if (inProgress) return 'keep-screen'
  return validCampaign ? routes.get(key) ?? 'home' : 'home'
}
