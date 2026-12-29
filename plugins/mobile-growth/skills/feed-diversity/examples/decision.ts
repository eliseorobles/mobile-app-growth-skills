type Item = { id: string, creator: string, allowed: boolean }
// id is the canonical content key. Eligibility is computed before ranking.
export function decide(pool: Item[], seen: string[], limit: number) {
  if (!Number.isSafeInteger(limit) || limit < 1) return []
  const used = new Set(seen), creators = new Set<string>()
  const first: string[] = [], extra: string[] = []
  for (const x of pool) {
    if (!x.allowed || used.has(x.id)) continue
    used.add(x.id)
    if (creators.has(x.creator)) extra.push(x.id)
    else first.push(x.id)
    creators.add(x.creator)
  }
  return first.concat(extra).slice(0, limit)
}
