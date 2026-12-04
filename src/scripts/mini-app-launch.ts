import type { LaunchCheck } from './mini-app-catalog.js'
import { Buffer } from 'node:buffer'
import { lookup } from 'node:dns/promises'
import { get } from 'node:https'
import { BlockList, isIP } from 'node:net'

const NON_PUBLIC = new BlockList()
for (const [network, bits] of [
  ['0.0.0.0', 8],
  ['10.0.0.0', 8],
  ['100.64.0.0', 10],
  ['127.0.0.0', 8],
  ['169.254.0.0', 16],
  ['172.16.0.0', 12],
  ['192.0.0.0', 24],
  ['192.0.2.0', 24],
  ['192.88.99.0', 24],
  ['192.168.0.0', 16],
  ['198.18.0.0', 15],
  ['198.51.100.0', 24],
  ['203.0.113.0', 24],
  ['224.0.0.0', 3],
] as const)
  NON_PUBLIC.addSubnet(network, bits, 'ipv4')

for (const [network, bits] of [
  ['2001::', 23],
  ['2001:db8::', 32],
  ['2002::', 16],
  ['3fff::', 20],
] as const)
  NON_PUBLIC.addSubnet(network, bits, 'ipv6')

const GLOBAL_IPV6 = new BlockList()
GLOBAL_IPV6.addSubnet('2000::', 3, 'ipv6')

const NON_APP_DOMAINS = ['github.com', 'gitlab.com', 'youtube.com', 'youtu.be', 'loom.com', 'x.com', 'twitter.com', 'skool.com']
const HTTP_REDIRECTS = new Set([301, 302, 303, 307, 308])
const SAMPLE_BYTES = 16_384
const CONCURRENCY = 12

interface LandingResponse {
  status: number
  location?: string
  contentType?: string
  sample?: string
}

export function isPublicLaunchAddress(address: string) {
  const family = isIP(address)
  if (family === 4)
    return !NON_PUBLIC.check(address, 'ipv4')
  return family === 6 && GLOBAL_IPV6.check(address, 'ipv6') && !NON_PUBLIC.check(address, 'ipv6')
}

function htmlResponse(contentType: string | undefined) {
  return /^(?:text\/html|application\/xhtml\+xml)\b/i.test(contentType ?? '')
}

async function readLanding(url: URL): Promise<LandingResponse> {
  const addresses = await lookup(url.hostname, { all: true })
  const address = addresses.find(item => isPublicLaunchAddress(item.address))
  if (!address)
    return { status: 0 }

  return new Promise((resolve, reject) => {
    const request = get(url, {
      agent: false,
      signal: AbortSignal.timeout(6000),
      headers: { 'Accept': 'text/html, application/xhtml+xml', 'User-Agent': 'Nimiq-Pay-Catalog/1.0' },
      // Pin the public address we checked, while retaining the original TLS hostname.
      lookup(_hostname, options, callback) {
        if (options.all)
          callback(null, [address])
        else
          callback(null, address.address, address.family)
      },
    }, (response) => {
      const { location, 'content-type': contentType } = response.headers
      const status = response.statusCode ?? 0
      if (status < 200 || status >= 300 || !htmlResponse(contentType)) {
        resolve({ status, location, contentType })
        response.destroy()
        return
      }

      const chunks: Buffer[] = []
      let size = 0
      response.on('data', (chunk: Buffer) => {
        chunks.push(chunk.subarray(0, SAMPLE_BYTES - size))
        size += chunk.length
        if (size >= SAMPLE_BYTES) {
          resolve({ status, contentType, sample: Buffer.concat(chunks).toString('utf8') })
          response.destroy()
        }
      })
      response.on('end', () => resolve({ status, contentType, sample: Buffer.concat(chunks).toString('utf8') }))
      response.on('error', reject)
    })
    request.on('error', reject)
  })
}

export async function checkMiniAppLaunch(
  address: string,
  request: (url: URL) => Promise<LandingResponse> = readLanding,
): Promise<LaunchCheck> {
  let url: URL
  try {
    url = new URL(address)
  }
  catch {
    return { status: 'unavailable', reason: 'Invalid launch URL' }
  }

  for (let hop = 0; hop <= 4; hop++) {
    if (url.protocol !== 'https:' || url.username || url.password || url.port || !url.hostname.includes('.') || isIP(url.hostname))
      return { status: 'unavailable', reason: 'Expected a public HTTPS app URL' }
    const hostname = url.hostname.replace(/\.$/, '')
    if (NON_APP_DOMAINS.some(domain => hostname === domain || hostname.endsWith(`.${domain}`)))
      return { status: 'unavailable', reason: `Launch URL points to ${hostname}` }

    let response: LandingResponse
    try {
      response = await request(url)
    }
    catch (error) {
      const code = error instanceof Error && 'code' in error ? String(error.code) : 'Network error'
      return { status: 'unconfirmed', reason: code }
    }
    if (HTTP_REDIRECTS.has(response.status) && response.location) {
      try {
        url = new URL(response.location, url)
      }
      catch {
        return { status: 'unavailable', reason: 'Invalid redirect URL' }
      }
      continue
    }
    if (response.status === 0)
      return { status: 'unavailable', reason: 'No public address' }
    if (response.status >= 200 && response.status < 300 && htmlResponse(response.contentType)) {
      const title = response.sample?.match(/<title[^>]*>([^<]*)<\/title>/i)?.[1] ?? ''
      if (/\b(?:domain for sale|site not found|project not found|deployment not found)\b/i.test(title))
        return { status: 'unavailable', reason: `Landing page: ${title.trim()}` }
      if (/\b(?:authentication required|just a moment)\b/i.test(title))
        return { status: 'unconfirmed', reason: `Landing page: ${title.trim()}` }
      if (response.sample?.trim())
        return { status: 'reachable', reason: `HTTP ${response.status}` }
      return { status: 'unavailable', reason: 'Empty landing page' }
    }
    if ([401, 403, 408, 429].includes(response.status) || response.status >= 500)
      return { status: 'unconfirmed', reason: `HTTP ${response.status}` }
    const reason = response.status >= 200 && response.status < 300 ? 'Expected an HTML page' : `HTTP ${response.status}`
    return { status: 'unavailable', reason }
  }
  return { status: 'unconfirmed', reason: 'Too many redirects' }
}

export async function checkMiniAppLaunches(
  urls: string[],
  check = checkMiniAppLaunch,
  previous: Readonly<Record<string, LaunchCheck>> = {},
) {
  const checks: Record<string, LaunchCheck> = Object.create(null)

  async function checkAll(pending: string[]) {
    let next = 0
    await Promise.all(Array.from({ length: Math.min(CONCURRENCY, pending.length) }, async () => {
      while (next < pending.length) {
        const url = pending[next++]!
        checks[url] = await check(url)
      }
    }))
  }

  await checkAll(urls)
  const retry = urls.filter(url => checks[url]?.status === 'unconfirmed')
  await checkAll(retry)
  for (const url of retry) {
    const lastCheck = previous[url]
    if (checks[url]?.status === 'unconfirmed' && lastCheck?.status === 'reachable' && !lastCheck.stale)
      checks[url] = { status: 'reachable', reason: 'Previously reachable; latest check inconclusive', stale: true }
  }
  return checks
}
