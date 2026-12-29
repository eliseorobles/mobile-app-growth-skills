export function decide(identityReady: boolean, ownedAndReadable: boolean, canEdit: boolean, dormant: boolean) {
  if (!identityReady) return 'neutral'
  if (!dormant || !ownedAndReadable) return 'home'
  return canEdit ? 'resume' : 'read-only'
}
