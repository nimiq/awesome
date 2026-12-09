/* eslint-disable test/no-import-node-test -- The repo runs tests with Node. */
import assert from 'node:assert/strict'
import { Buffer } from 'node:buffer'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { getMiniAppMediaErrors, publicMiniAppMedia } from './mini-app-media.js'

function pngHeader(width: number, height: number) {
  const bytes = Buffer.alloc(33)
  Buffer.from('89504e470d0a1a0a0000000d49484452', 'hex').copy(bytes)
  bytes.writeUInt32BE(width, 16)
  bytes.writeUInt32BE(height, 20)
  return bytes
}

const folder = './assets/mini-apps/nimiq-example'
const screenshot = `${folder}/screenshot-1.png`

test('validates owned media files and publishes absolute URLs', () => {
  const data = mkdtempSync(join(tmpdir(), 'mini-app-media-'))
  try {
    mkdirSync(join(data, folder), { recursive: true })
    writeFileSync(join(data, screenshot), pngHeader(1080, 2340))
    const media = { description: 'Long description', screenshots: [screenshot] }
    assert.deepEqual(getMiniAppMediaErrors(media, data, 'nimiq-example'), [])
    assert.deepEqual(JSON.parse(JSON.stringify(publicMiniAppMedia(media, 'https://assets.example/data'))), {
      description: 'Long description',
      screenshots: ['https://assets.example/data/assets/mini-apps/nimiq-example/screenshot-1.png'],
    })
    writeFileSync(join(data, screenshot), pngHeader(390, 844))
    assert.match(getMiniAppMediaErrors(media, data, 'nimiq-example')[0] ?? '', /1080.*2340/)
    assert.match(getMiniAppMediaErrors({ cover: '../cover.png' }, data, 'nimiq-example')[0] ?? '', /assets\/mini-apps\/nimiq-example\/cover/)
  }
  finally {
    rmSync(data, { force: true, recursive: true })
  }
})
