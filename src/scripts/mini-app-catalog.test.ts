/* eslint-disable test/no-import-node-test -- The repo runs tests with Node. */
import assert from 'node:assert/strict'
import { test } from 'node:test'

const { buildMiniAppCatalog } = await import('./mini-app-catalog.js')

const commit = 'a'.repeat(40)
const curatedApp = {
  name: 'PACT',
  slug: 'pact',
  category: 'Productivity',
  url: 'https://pact.example/',
  source: 'https://github.com/Builder/pact',
  developer: '@Builder',
  description: 'Curated summary',
  logo: 'https://assets.example/pact.svg',
  featured: false,
}
const curated = { nimiq: [curatedApp], evm: [] }

function submission(cycle: string, login: string, overrides = {}) {
  const media = `https://nimiq.github.io/miniappscompetition-submissions/${cycle}/${login}`
  return {
    cycle,
    github_login: login,
    app_name: 'Pact',
    url: 'https://pact.example',
    repo_url: 'https://github.com/builder/pact.git',
    category: 'Pay',
    description: 'Full competition description',
    tagline: 'A competition tagline',
    icon: `${media}/icon.png`,
    thumbnail: `${media}/thumbnail.gif`,
    screenshots: [`${media}/screenshot-1.webp`, 'https://assets.example/foreign.png'],
    ...overrides,
  }
}

const awards = [{
  cycle: 'cycle3',
  announcement: 'https://www.nimiq.com/blog/cycle-3/',
  winners: [{ login: 'bUiLdEr', title: 'Pay winner' }],
}]

test('enriches the curated app, keeps its route, and preserves each cycle and award', () => {
  const later = submission('cycle3', 'Builder', { app_name: 'Pact.v2', team_members: null })
  const catalog = buildMiniAppCatalog(curated, { commit, apps: [later, submission('cycle2', 'Builder')] }, awards)

  assert.equal(catalog.apps.length, 1)
  const app = catalog.apps[0]!
  assert.deepEqual({ ...app, submissions: undefined }, {
    ...curatedApp,
    id: 'nimiq/pact',
    type: 'nimiq',
    availability: 'listed',
    submissions: undefined,
  })
  assert.deepEqual(app.submissions.map(entry => entry.id), ['cycle3/builder', 'cycle2/builder'])
  assert.equal(app.submissions[0]?.description, 'Full competition description')
  assert.equal(app.submissions[0]?.thumbnail, `https://raw.githubusercontent.com/nimiq/miniappscompetition-submissions/${commit}/cycle3/Builder/thumbnail.gif`)
  assert.deepEqual(app.submissions[0]?.screenshots, [`https://raw.githubusercontent.com/nimiq/miniappscompetition-submissions/${commit}/cycle3/Builder/screenshot-1.webp`])
  assert.deepEqual(app.submissions[0]?.award, { title: 'Pay winner', announcement: awards[0]?.announcement })
})

test('keeps different apps with the same name and admits reachable entries automatically', () => {
  const firstUrl = 'https://working.example/launch?example=1'
  const secondUrl = 'https://working.example/other'
  const feed = { commit, apps: [
    submission('cycle1', 'Alice', { url: firstUrl, repo_url: 'https://github.com/alice/pact' }),
    submission('cycle1', 'Bob', { url: secondUrl, repo_url: 'https://github.com/bob/pact' }),
  ] }
  const catalog = buildMiniAppCatalog(curated, feed, [], {
    [firstUrl]: { status: 'reachable', reason: 'HTTP 200' },
    [secondUrl]: { status: 'unavailable', reason: 'HTTP 404' },
  })

  assert.deepEqual(catalog.apps.map(app => [app.id, app.availability, app.url]), [
    ['nimiq/pact', 'listed', curatedApp.url],
    ['competition/cycle1/alice', 'reachable', firstUrl],
    ['competition/cycle1/bob', 'unavailable', secondUrl],
  ])
})

test('keeps the first stable identity when the same builder moves a re-entry to another URL', () => {
  const oldUrl = 'https://pact.example/v1'
  const newUrl = 'https://pact.example/v2'
  const catalog = buildMiniAppCatalog({ nimiq: [], evm: [] }, { commit, apps: [
    submission('cycle2', 'Builder', { url: newUrl }),
    submission('cycle1', 'Builder', { url: oldUrl }),
  ] }, [], { [oldUrl]: { status: 'reachable', reason: 'HTTP 200' } })

  assert.deepEqual(catalog.apps.map(app => [app.id, app.url, app.availability]), [
    ['competition/cycle1/builder', oldUrl, 'reachable'],
  ])
})

test('fails visibly for duplicate submission IDs or awards whose source entry is missing', () => {
  const duplicate = submission('cycle3', 'Builder')
  assert.throws(() => buildMiniAppCatalog(curated, { commit, apps: [duplicate, duplicate] }, []), /Duplicate submission cycle3\/builder/)
  assert.throws(() => buildMiniAppCatalog(curated, { commit, apps: [] }, awards), /Award has no submission: cycle3\/builder/)
})

test('carries media submitted with a curated listing into the combined catalog', () => {
  const media = { description: 'An optional full description', screenshots: ['https://assets.example/screenshot-1.png'] }
  const catalog = buildMiniAppCatalog({ nimiq: [{ ...curatedApp, media }], evm: [] }, { commit, apps: [] }, [])
  assert.deepEqual(catalog.apps[0]?.media, media)
  assert.deepEqual(catalog.apps[0]?.submissions, [])
})

test('normalizes the submitted X account to a bare handle', () => {
  const values = ['@builder', 'https://x.com/builder', 'twitter.com/builder', 'Team | @builder, @other', 'builder', 'not a handle', '', null, undefined]
  const catalog = buildMiniAppCatalog({ nimiq: [], evm: [] }, { commit, apps: values.map((x_account, index) =>
    submission('cycle1', `builder${index}`, { x_account, url: `https://pact.example/${index}`, app_name: `Pact ${index}` })) }, [])

  assert.deepEqual(catalog.apps.flatMap(app => app.submissions.map(entry => entry.xAccount)), ['builder', 'builder', 'builder', 'builder', 'builder', null, null, null, null])
})

test('publishes collections with only the apps the catalog shows', () => {
  const feed = { commit, apps: [
    submission('cycle1', 'reachable', { url: 'https://reachable.example/', app_name: 'Reachable' }),
    submission('cycle1', 'offline', { url: 'https://offline.example/', app_name: 'Offline' }),
  ] }
  const checks = {
    'https://reachable.example/': { status: 'reachable' as const, reason: 'OK' },
    'https://offline.example/': { status: 'unavailable' as const, reason: 'HTTP 404' },
  }
  const collections = [
    { id: 'starter', title: 'Starter', description: 'First apps', apps: ['nimiq/pact', 'competition/cycle1/reachable', 'competition/cycle1/offline', 'evm/missing'] },
    { id: 'tiny', title: 'Tiny', description: 'Too few left', apps: ['nimiq/pact', 'competition/cycle1/offline'] },
  ]
  const catalog = buildMiniAppCatalog(curated, feed, [], checks, collections)

  assert.deepEqual(catalog.collections, [{ ...collections[0], apps: ['nimiq/pact', 'competition/cycle1/reachable'] }])
})

test('rejects malformed or duplicate collections', () => {
  const collection = { id: 'starter', title: 'Starter', description: 'First apps', apps: ['nimiq/pact', 'evm/other'] }
  assert.throws(() => buildMiniAppCatalog(curated, { commit, apps: [] }, [], {}, [collection, collection]), /Duplicate collection: starter/)
  assert.throws(() => buildMiniAppCatalog(curated, { commit, apps: [] }, [], {}, [{ ...collection, apps: ['nimiq/pact', 'nimiq/pact'] }]), /lists an app twice/)
  assert.throws(() => buildMiniAppCatalog(curated, { commit, apps: [] }, [], {}, [{ ...collection, id: 'Not a slug' }]))
  assert.throws(() => buildMiniAppCatalog(curated, { commit, apps: [] }, [], {}, [{ ...collection, apps: ['nimiq/pact'] }]))
})
