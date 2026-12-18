import type { MiniAppCatalog, MiniAppCollection } from './mini-app-catalog.js'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import process from 'node:process'
import { parseArgs } from 'node:util'
import { buildMiniAppCatalog, getCompetitionLaunchUrls } from './mini-app-catalog.js'
import { checkMiniAppLaunch, checkMiniAppLaunches } from './mini-app-launch.js'

const FEED_URL = 'https://nimiq.github.io/miniappscompetition-submissions/apps.json'
const AWARDS = new URL('../data/mini-app-competition-awards.json', import.meta.url)
const COLLECTIONS = new URL('../data/nimiq-mini-app-collections.json', import.meta.url)
const LOCAL_CATALOG = new URL('../data/dist/nimiq-mini-apps.json', import.meta.url)

function readJson(path: string | URL) {
  return readFile(path, 'utf8').then(text => JSON.parse(text) as unknown)
}

async function loadCompetitionFeed(path: string | undefined) {
  if (path)
    return readJson(path)
  const response = await fetch(FEED_URL, { signal: AbortSignal.timeout(15_000) })
  if (!response.ok)
    throw new Error(`Could not load the competition feed: HTTP ${response.status}`)
  return response.json() as Promise<unknown>
}

function markdown(value: string) {
  return value.replace(/[\r\n]+/g, ' ').replace(/[\\|`*_<[>\]]/g, '\\$&')
}

function report(catalog: MiniAppCatalog, requested: MiniAppCollection[]) {
  const { apps, competitionCommit } = catalog
  const submissions = apps.flatMap(app => app.submissions.map(entry => ({ entry, app })))
  const listed = apps.filter(app => app.availability === 'listed')
  const reachable = apps.filter(app => app.availability === 'reachable')
  const unavailable = apps.filter(app => app.availability === 'unavailable')
  const unconfirmed = apps.filter(app => app.availability === 'unconfirmed')
  const winners = submissions.filter(({ entry }) => entry.award)
  const cycles = [...new Set(submissions.map(({ entry }) => entry.cycle))].sort((a, b) => Number(a.slice(5)) - Number(b.slice(5)))
  const lines = [
    '# Mini App catalog import preview',
    '',
    `Competition snapshot: \`${competitionCommit}\``,
    '',
    `- ${listed.length} current listings, ${listed.filter(app => app.submissions.length).length} with competition media`,
    `- ${reachable.length} competition apps eligible for automatic listing`,
    `- ${unavailable.length} competition apps with unavailable or unsupported launch URLs`,
    `- ${unconfirmed.length} competition apps whose launch URLs could not be confirmed`,
    `- ${submissions.length} submissions, ${winners.length} awards, and ${submissions.reduce((sum, { entry }) => sum + entry.screenshots.length, 0).toLocaleString('en-US')} screenshots`,
    '',
    'Reachability uses the latest definitive HTTPS check. Wallet integration and in-app behavior require separate testing.',
    '',
  ]

  lines.push('## Collections', '')
  for (const { id, title, apps: ids } of requested) {
    const shown = catalog.collections.find(collection => collection.id === id)?.apps ?? []
    const hidden = ids.filter(app => !shown.includes(app))
    lines.push(`- ${markdown(title)}: ${shown.length} apps${shown.length ? '' : ' (hidden, needs 2 shown apps)'}${hidden.length ? `, not shown: ${hidden.map(markdown).join(', ')}` : ''}`)
  }
  lines.push('')

  for (const cycle of cycles) {
    const entries = submissions.filter(({ entry }) => entry.cycle === cycle)
    entries.sort((a, b) => Number(!!b.entry.award) - Number(!!a.entry.award) || a.entry.name.localeCompare(b.entry.name, 'en'))
    lines.push(
      `## Cycle ${Number(cycle.slice(5))}`,
      '',
      '| Submission | Award | Catalog entry | Launch check | Screenshots |',
      '| --- | --- | --- | --- | ---: |',
    )
    for (const { entry, app } of entries) {
      const placement = app.availability === 'listed' || app.availability === 'reachable' ? 'Main catalog' : 'Competition only'
      lines.push(`| ${markdown(entry.name)} (${markdown(entry.login)}) | ${markdown(entry.award?.title ?? '')} | ${markdown(app.name)} · ${placement} | ${markdown(entry.launch.reason)} | ${entry.screenshots.length} |`)
    }
    lines.push('')
  }
  return lines.join('\n')
}

const { values } = parseArgs({ options: {
  'output': { type: 'string' },
  'curated': { type: 'string' },
  'competition': { type: 'string' },
  'previous': { type: 'string' },
  'skip-launch-checks': { type: 'boolean' },
} })
if (!values.output)
  throw new Error('Provide --output <directory> for the catalog and review report')

const [curated, competition, awards, collections] = await Promise.all([
  readJson(values.curated ?? LOCAL_CATALOG),
  loadCompetitionFeed(values.competition),
  readJson(AWARDS),
  readJson(COLLECTIONS),
])
const urls = getCompetitionLaunchUrls(competition)
const previous = values.previous ? await readJson(values.previous) as MiniAppCatalog : undefined
if (previous && previous.version !== 1)
  throw new Error('Unsupported previous catalog version')
const previousChecks = Object.fromEntries(previous?.apps.flatMap(app => app.submissions.map(entry => [entry.url, entry.launch])) ?? [])
const checks = values['skip-launch-checks'] ? previousChecks : await checkMiniAppLaunches(urls, checkMiniAppLaunch, previousChecks)
const catalog = buildMiniAppCatalog(curated, competition, awards, checks, collections)
await mkdir(values.output, { recursive: true })
await Promise.all([
  writeFile(resolve(values.output, 'nimiq-mini-app-catalog.json'), `${JSON.stringify(catalog, null, 2)}\n`),
  writeFile(resolve(values.output, 'mini-app-catalog-review.md'), report(catalog, collections as MiniAppCollection[])),
])
process.stdout.write(`Wrote ${catalog.apps.length} distinct apps to ${values.output}\n`)
