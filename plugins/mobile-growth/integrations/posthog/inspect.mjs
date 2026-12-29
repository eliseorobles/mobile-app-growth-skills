// Run with Node 24. No dependencies, subprocesses, network calls or file writes.
import { readFileSync, readdirSync, lstatSync } from 'node:fs'
import { basename, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

export const plans = JSON.parse(readFileSync(new URL('plans.json', import.meta.url), 'utf8'))
const manifests = /^(package\.json|Package\.swift|Package\.resolved|Podfile(\.lock)?|project\.pbxproj|build\.gradle(\.kts)?|libs\.versions\.toml|pubspec\.yaml|requirements\.txt|pyproject\.toml|\.mcp\.json)$/
const skip = new Set(['node_modules','Pods','DerivedData','build','dist','vendor','coverage','target','out'])
const markers = [
  ['React Native', /posthog-react-native/i], ['Flutter', /posthog_flutter/i],
  ['Apple', /posthog-ios|posthog\/posthog-ios|\bPostHog\s*\(/i],
  ['Android', /com\.posthog[.:]|posthog-android/i],
  ['JavaScript', /["']posthog-js["']/i], ['Node', /posthog-node/i],
  ['Python', /\bposthog\b/i]
]

export function detect(root) {
  const found = new Set()
  let visited = 0, partial = false
  function walk(dir, depth) {
    if (depth > 10 || visited >= 12000) { partial = true; return }
    let entries
    try { entries = readdirSync(dir, { withFileTypes: true }) }
    catch { partial = true; return }
    for (const item of entries) {
      if (++visited > 12000) { partial = true; return }
      if (item.isSymbolicLink() || skip.has(item.name)) continue
      const path = join(dir,item.name)
      if (item.isDirectory()) {
        if (!item.name.startsWith('.') || item.name === '.swiftpm') walk(path, depth+1)
        continue
      }
      if (!item.isFile() || !manifests.test(item.name)) continue
      try {
        if (lstatSync(path).size > 1024 * 1024) { partial = true; continue }
        const src = readFileSync(path,'utf8')
        if (item.name === '.mcp.json') {
          if (/posthog/i.test(src)) found.add('MCP configuration hint')
          continue
        }
        for (const [stack, pattern] of markers) {
          if (stack === 'Python' && !/^(requirements\.txt|pyproject\.toml)$/.test(basename(path))) continue
          if (pattern.test(src)) found.add(stack)
        }
        if (/^(Podfile|project\.pbxproj)/.test(item.name) && /\bPostHog\b/i.test(src)) found.add('Apple')
      } catch { partial = true }
    }
  }
  const start = lstatSync(root)
  if (!start.isDirectory() || start.isSymbolicLink()) throw new Error('Choose a project directory')
  walk(root,0)
  return { hints: [...found].sort(), partial }
}

// Keep SQL identifiers fixed. Only allow a conservative subset of event-name characters.
export function planFor(slug, aliases = {}) {
  if (!Object.hasOwn(plans,slug)) throw new Error('Unknown skill')
  const plan = plans[slug]
  const keys = plan.events
  if (!aliases || Array.isArray(aliases) || typeof aliases !== 'object' ||
      Object.keys(aliases).some(k => !keys.includes(k))) throw new Error('Unknown event mapping')
  const mapped = keys.map(k => Object.hasOwn(aliases,k) ? aliases[k] : k)
  if (mapped.some(n => typeof n !== 'string' || !/^[A-Za-z][A-Za-z0-9_. -]{0,99}$/.test(n)) ||
      new Set(mapped).size !== keys.length) throw new Error('Invalid or ambiguous mapping')
  const names = mapped.map(n => "'" + n + "'").join(', ')
  const query = [
    'SELECT event, count() AS occurrences, uniq(person_id) AS people',
    'FROM events',
    'WHERE timestamp >= now() - INTERVAL 28 DAY AND timestamp < now()',
    '  AND event IN (' + names + ')',
    'GROUP BY event ORDER BY occurrences DESC LIMIT 50'
  ].join('\n')
  return { ...plan, mapping: Object.fromEntries(keys.map((k,i) => [k,mapped[i]])), query }
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const [root, slug, aliasFile] = process.argv.slice(2)
  try {
    if (!root || !slug) throw new Error()
    const aliases = aliasFile ? JSON.parse(readFileSync(aliasFile,'utf8')) : {}
    console.log(JSON.stringify({ ...detect(root), ...planFor(slug, aliases) }, null, 2))
  } catch {
    console.error('Check the app folder, skill slug and optional event map. No query was run.')
    process.exitCode = 1
  }
}
