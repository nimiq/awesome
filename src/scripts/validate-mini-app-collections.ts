import { readFileSync } from 'node:fs'
import { parseMiniAppCollections } from './mini-app-catalog.js'

const collectionsUrl = new URL('../data/nimiq-mini-app-collections.json', import.meta.url)
const collections = parseMiniAppCollections(JSON.parse(readFileSync(collectionsUrl, 'utf8')))

console.log(`${collections.length} Mini App collections are valid.`)
