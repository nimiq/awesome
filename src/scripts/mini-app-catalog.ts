import type { InferOutput } from 'valibot'
import { array, boolean, minLength, nullable, object, optional, parse, pipe, regex, safeParse, string } from 'valibot'
import { MiniAppCategorySchema } from './mini-app-categories.js'
import { MiniAppMediaSchema } from './mini-app-media.js'

const CuratedAppSchema = object({
  name: string(),
  slug: string(),
  category: MiniAppCategorySchema,
  url: string(),
  source: nullable(string()),
  developer: nullable(string()),
  description: string(),
  logo: string(),
  featured: boolean(),
  media: optional(MiniAppMediaSchema),
})

const CycleSchema = pipe(string(), regex(/^cycle[1-9]\d*$/))
const LoginSchema = pipe(string(), regex(/^[a-z0-9][a-z0-9-]*$/i))
const FeedSchema = object({
  commit: pipe(string(), regex(/^[a-f0-9]{40}$/)),
  apps: array(object({
    cycle: CycleSchema,
    github_login: LoginSchema,
    app_name: string(),
    url: string(),
    repo_url: string(),
    category: string(),
    description: string(),
    tagline: string(),
    icon: string(),
    thumbnail: string(),
    screenshots: array(string()),
    video_url: optional(string()),
    pricing: optional(string()),
    submitted_at: optional(string()),
    team_name: optional(nullable(string())),
    team_members: optional(nullable(array(string()))),
    x_account: optional(nullable(string())),
  })),
})

const AwardsSchema = array(object({
  cycle: CycleSchema,
  announcement: string(),
  winners: array(object({ login: LoginSchema, title: string() })),
}))

const CollectionsSchema = array(object({
  id: pipe(string(), regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)),
  title: string(),
  description: string(),
  apps: pipe(array(string()), minLength(2)),
}))

const TYPES = ['nimiq', 'evm'] as const
const MEDIA_ORIGIN = 'https://nimiq.github.io'
const MEDIA_PREFIX = '/miniappscompetition-submissions/'
const RAW_MEDIA_PREFIX = 'https://raw.githubusercontent.com/nimiq/miniappscompetition-submissions/'

export type LaunchStatus = 'reachable' | 'unavailable' | 'unconfirmed'
export interface LaunchCheck {
  status: LaunchStatus
  reason: string
  stale?: true
}

export interface CompetitionSubmission {
  id: string
  cycle: string
  login: string
  name: string
  url: string
  source: string | null
  category: string
  description: string
  tagline: string
  icon: string | null
  thumbnail: string | null
  screenshots: string[]
  video: string | null
  pricing?: string
  submittedAt?: string
  teamName?: string | null
  teamMembers: string[]
  xAccount: string | null
  award?: { title: string, announcement: string }
  launch: LaunchCheck
}

type CuratedApp = InferOutput<typeof CuratedAppSchema>
export interface CatalogApp extends Omit<CuratedApp, 'category'> {
  id: string
  type: typeof TYPES[number] | null
  category: CuratedApp['category'] | null
  availability: 'listed' | LaunchStatus
  submissions: CompetitionSubmission[]
}

export type MiniAppCollection = InferOutput<typeof CollectionsSchema>[number]

export interface MiniAppCatalog {
  version: 1
  competitionCommit: string
  apps: CatalogApp[]
  collections: MiniAppCollection[]
}

function webUrl(value: string | undefined) {
  if (!value)
    return null
  try {
    const url = new URL(value)
    return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password ? url : null
  }
  catch {
    return null
  }
}

function xHandle(value: string | null | undefined) {
  const text = value?.trim() ?? ''
  return text.match(/(?:(?:x|twitter)\.com\/|@)(\w{1,15})\b/i)?.[1] ?? (/^\w{1,15}$/.test(text) ? text : null)
}

function launchKey(value: string) {
  const url = webUrl(value)
  return url && `${url.protocol}//${url.host.replace(/^www\./, '')}${url.pathname.replace(/\/$/, '')}${url.search}${url.hash}`
}

function sourceKey(value: string | null) {
  const url = webUrl(value ?? undefined)
  if (!url)
    return null
  if (url.hostname !== 'github.com')
    return launchKey(value!)
  const [, owner, repo, ...path] = url.pathname.replace(/\/$/, '').split('/')
  return owner && repo ? `github.com/${owner.toLowerCase()}/${repo.toLowerCase().replace(/\.git$/, '')}/${path.join('/')}` : null
}

function nameKey(name: string) {
  return name.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '')
}

function sameLaunch(left: CompetitionSubmission, right: Pick<CuratedApp, 'url' | 'source'>) {
  const launch = launchKey(left.url)
  const source = sourceKey(left.source)
  return !!launch && !!source && launch === launchKey(right.url) && source === sourceKey(right.source)
}

function isReentry(left: CompetitionSubmission, right: CompetitionSubmission) {
  if (sameLaunch(left, right))
    return true
  const source = sourceKey(left.source)
  return !!source && source === sourceKey(right.source)
    && left.login.toLowerCase() === right.login.toLowerCase()
    && nameKey(left.name) === nameKey(right.name)
}

function submitId(cycle: string, login: string) {
  return `${cycle}/${login.toLowerCase()}`
}

function pinnedMedia(value: string, commit: string, cycle: string, login: string) {
  const url = webUrl(value)
  const folder = `${MEDIA_PREFIX}${cycle}/${login}/`
  if (url?.origin !== MEDIA_ORIGIN || !url.pathname.startsWith(folder))
    return null
  const filename = url.pathname.slice(folder.length)
  if (!/^(?:icon|thumbnail|screenshot-\d+)\.(?:png|jpe?g|webp|gif)$/i.test(filename))
    return null
  return `${RAW_MEDIA_PREFIX}${commit}/${cycle}/${login}/${filename}`
}

function cycleNumber(cycle: string) {
  return Number(cycle.slice('cycle'.length))
}

export function getCompetitionLaunchUrls(feed: unknown) {
  return [...new Set(parse(FeedSchema, feed).apps.map(app => app.url.trim()))]
}

export function buildMiniAppCatalog(
  curatedInput: unknown,
  competitionInput: unknown,
  awardsInput: unknown,
  checks: Readonly<Record<string, LaunchCheck>> = {},
  collectionsInput: unknown = [],
): MiniAppCatalog {
  const curated = parse(object({ nimiq: array(CuratedAppSchema), evm: array(CuratedAppSchema) }), curatedInput)
  const feed = parse(FeedSchema, competitionInput)
  const awards = new Map<string, CompetitionSubmission['award']>()
  for (const { cycle, announcement, winners } of parse(AwardsSchema, awardsInput)) {
    for (const { login, title } of winners) {
      const id = submitId(cycle, login)
      if (awards.has(id))
        throw new Error(`Duplicate award: ${id}`)
      awards.set(id, { title, announcement })
    }
  }

  const curatedApps: CatalogApp[] = TYPES.flatMap(type => curated[type].map(app => ({
    ...app,
    id: `${type}/${app.slug}`,
    type,
    availability: 'listed',
    submissions: [],
  })))
  const groups: CompetitionSubmission[][] = []
  const seen = new Set<string>()
  const orderedFeed = [...feed.apps].sort((a, b) => cycleNumber(a.cycle) - cycleNumber(b.cycle)
    || a.github_login.localeCompare(b.github_login))

  for (const entry of orderedFeed) {
    const id = submitId(entry.cycle, entry.github_login)
    if (seen.has(id))
      throw new Error(`Duplicate submission ${id}`)
    seen.add(id)
    const pin = (value: string) => pinnedMedia(value, feed.commit, entry.cycle, entry.github_login)
    const url = entry.url.trim()
    const submission: CompetitionSubmission = {
      id,
      cycle: entry.cycle,
      login: entry.github_login,
      name: entry.app_name,
      url,
      source: webUrl(entry.repo_url)?.href ?? null,
      category: entry.category,
      description: entry.description,
      tagline: entry.tagline,
      icon: pin(entry.icon),
      thumbnail: pin(entry.thumbnail),
      screenshots: entry.screenshots.map(pin).filter(asset => asset !== null),
      video: webUrl(entry.video_url)?.href ?? null,
      pricing: entry.pricing,
      submittedAt: entry.submitted_at,
      teamName: entry.team_name,
      teamMembers: entry.team_members ?? [],
      xAccount: xHandle(entry.x_account),
      award: awards.get(id),
      launch: Object.hasOwn(checks, url) ? checks[url]! : { status: 'unconfirmed', reason: 'Unchecked' },
    }
    const matches = groups.filter(group => group.some(previous => isReentry(submission, previous)))
    if (matches.length === 1)
      matches[0]!.push(submission)
    else
      groups.push([submission])
  }

  for (const id of awards.keys()) {
    if (!seen.has(id))
      throw new Error(`Award has no submission: ${id}`)
  }

  const competitionApps: CatalogApp[] = []
  for (const group of groups) {
    const first = group[0]!
    const submissions = [...group].reverse()
    const matches = curatedApps.filter(app => submissions.some(entry => sameLaunch(entry, app)))
    if (matches.length === 1) {
      matches[0]!.submissions.push(...submissions)
      continue
    }
    const latest = submissions[0]!
    const reachable = submissions.find(entry => entry.launch.status === 'reachable')
    const category = safeParse(MiniAppCategorySchema, latest.category)
    competitionApps.push({
      id: `competition/${first.id}`,
      slug: first.login.toLowerCase(),
      type: null,
      category: category.success ? category.output : null,
      name: latest.name,
      url: (reachable ?? latest).url,
      description: latest.tagline,
      logo: latest.icon ?? '',
      source: latest.source,
      developer: `@${latest.login}`,
      featured: false,
      availability: reachable ? 'reachable' : latest.launch.status,
      submissions,
    })
  }

  const apps = [...curatedApps, ...competitionApps]
  return { version: 1, competitionCommit: feed.commit, apps, collections: buildCollections(collectionsInput, apps) }
}

export function parseMiniAppCollections(input: unknown): MiniAppCollection[] {
  const collections = parse(CollectionsSchema, input)
  const ids = new Set<string>()
  for (const collection of collections) {
    if (ids.has(collection.id))
      throw new Error(`Duplicate collection: ${collection.id}`)
    ids.add(collection.id)
    if (new Set(collection.apps).size !== collection.apps.length)
      throw new Error(`Collection ${collection.id} lists an app twice`)
  }
  return collections
}

function buildCollections(input: unknown, apps: CatalogApp[]) {
  const collections = parseMiniAppCollections(input)
  const shown = new Set(apps.filter(app => app.availability === 'listed' || app.availability === 'reachable').map(app => app.id))
  return collections
    .map(collection => ({ ...collection, apps: collection.apps.filter(id => shown.has(id)) }))
    .filter(collection => collection.apps.length >= 2)
}
