type Permission = 'requestable' | 'blocked' | 'allowed' | 'limited'
export function decide(requested: boolean, enabled: boolean, os: Permission, channelOpen: boolean) {
  if (!requested || !enabled) return 'silent'
  if (os === 'blocked' || !channelOpen) return 'offer-settings'
  if (os === 'requestable') return 'native-request'
  return os === 'limited' ? 'quiet-delivery' : 'schedule'
}
