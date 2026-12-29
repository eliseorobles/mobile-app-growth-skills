type Peer = { id: string, visible: boolean, blocked: boolean, pending: boolean, sharedAt: number }
export function decide(peers: Peer[], self: string) {
  // Caller supplies one current, authoritative row per existing collaborator.
  return peers.filter(p => p.id !== self && p.visible && !p.blocked && !p.pending && p.sharedAt > 0)
    .sort((a,b) => b.sharedAt - a.sharedAt || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0))
    .slice(0,3).map(p => p.id)
}
