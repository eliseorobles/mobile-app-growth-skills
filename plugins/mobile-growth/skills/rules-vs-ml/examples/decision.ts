export function decide(allowed: string[], candidate: string | null, modelHealthy: boolean, permitted: boolean) {
  if (!allowed.length || !permitted) return null
  if (!modelHealthy || candidate === null || !allowed.includes(candidate)) return allowed[0]
  return candidate
}
