/* eslint-disable test/no-import-node-test -- The repo runs tests with Node. */
import assert from 'node:assert/strict'
import { test } from 'node:test'

const { checkMiniAppLaunch, checkMiniAppLaunches, isPublicLaunchAddress } = await import('./mini-app-launch.js')

test('follows HTTPS redirects to HTML app pages', async () => {
  const result = await checkMiniAppLaunch('https://app.example', async (url: URL) => url.pathname === '/'
    ? { status: 302, location: '/launch' }
    : { status: 200, contentType: 'text/html; charset=utf-8', sample: '<title>App</title>' })
  assert.equal(result.status, 'reachable')
})

test('rejects source repositories and non-HTTPS destinations before requesting them', async () => {
  const redirect = await checkMiniAppLaunch('https://app.example', async (url: URL) => {
    assert.equal(url.hostname, 'app.example')
    return { status: 302, location: 'https://github.com/builder/source' }
  })
  assert.equal(redirect.status, 'unavailable')
  assert.equal((await checkMiniAppLaunch('http://app.example')).status, 'unavailable')
})

test('distinguishes dead links and landing placeholders from temporary failures', async () => {
  assert.equal((await checkMiniAppLaunch('https://app.example', async () => ({ status: 404 }))).status, 'unavailable')
  assert.equal((await checkMiniAppLaunch('https://app.example', async () => ({ status: 429 }))).status, 'unconfirmed')
  assert.equal((await checkMiniAppLaunch('https://app.example', async () => ({ status: 200, contentType: 'text/html', sample: '<title>Domain for sale</title>' }))).status, 'unavailable')
})

test('allows public addresses and rejects private and special-use addresses', () => {
  for (const address of ['93.184.216.34', '2606:4700::1111'])
    assert.equal(isPublicLaunchAddress(address), true, address)
  for (const address of ['0.0.0.0', '10.0.0.1', '100.100.100.200', '127.0.0.1', '169.254.169.254', '172.20.0.1', '192.168.0.1', '::1', 'fc00::1', '::ffff:127.0.0.1', '2001:db8::1'])
    assert.equal(isPublicLaunchAddress(address), false, address)
})

test('retries an inconclusive launch check once', async () => {
  let attempts = 0
  const checks = await checkMiniAppLaunches(['https://app.example'], async () => ++attempts === 1
    ? { status: 'unconfirmed', reason: 'HTTP 503' }
    : { status: 'reachable', reason: 'HTTP 200' })
  assert.equal(checks['https://app.example']?.status, 'reachable')
})

test('preserves previously reachable apps through a temporary check failure', async () => {
  const url = 'https://app.example'
  const previous = { [url]: { status: 'reachable' as const, reason: 'HTTP 200' } }
  const inconclusive = await checkMiniAppLaunches([url], async () => ({ status: 'unconfirmed', reason: 'HTTP 503' }), previous)
  assert.equal(inconclusive[url]?.status, 'reachable')
  const stillInconclusive = await checkMiniAppLaunches([url], async () => ({ status: 'unconfirmed', reason: 'HTTP 503' }), inconclusive)
  assert.equal(stillInconclusive[url]?.status, 'unconfirmed')

  const unavailable = await checkMiniAppLaunches([url], async () => ({ status: 'unavailable', reason: 'HTTP 404' }), previous)
  assert.equal(unavailable[url]?.status, 'unavailable')
})
