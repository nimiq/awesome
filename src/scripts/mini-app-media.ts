import type { InferOutput } from 'valibot'
import { readFileSync, realpathSync, statSync } from 'node:fs'
import { resolve } from 'node:path'
import { imageMeta } from 'image-meta'
import { array, maxLength, minLength, object, optional, pipe, string } from 'valibot'

const MAX_IMAGE_BYTES = 1_000_000
const DIMENSIONS = {
  cover: [1200, 1800],
  wide: [1920, 1080],
  screenshot: [1080, 2340],
} as const

export const MiniAppMediaSchema = object({
  description: optional(pipe(string(), minLength(1), maxLength(2000))),
  cover: optional(string()),
  wide: optional(string()),
  screenshots: optional(pipe(array(string()), minLength(1), maxLength(5))),
})

export type MiniAppMedia = InferOutput<typeof MiniAppMediaSchema>

export function getMiniAppMediaErrors(media: MiniAppMedia, dataDir: string, appId: string): string[] {
  const files = [
    { path: media.cover, role: 'cover', name: 'cover' } as const,
    { path: media.wide, role: 'wide', name: 'wide' } as const,
    ...(media.screenshots ?? []).map((path, index) => ({ path, role: 'screenshot' as const, name: `screenshot-${index + 1}` })),
  ]
  const root = realpathSync(dataDir)
  const errors: string[] = []

  for (const { path, role, name } of files) {
    if (path === undefined)
      continue
    const stem = `./assets/mini-apps/${appId}/${name}`
    const extension = path.match(/\.(png|jpe?g|webp)$/)?.[1]
    if (!extension || path !== `${stem}.${extension}`) {
      errors.push(`Expected ${stem}.png, .jpg or .webp, got ${path}`)
      continue
    }
    const absolute = resolve(root, path)
    const [width, height] = DIMENSIONS[role]
    try {
      const actual = realpathSync(absolute)
      const info = statSync(absolute)
      if (actual !== absolute || !info.isFile()) {
        errors.push(`${path} must be a regular file in the app's asset folder`)
        continue
      }
      if (info.size > MAX_IMAGE_BYTES) {
        errors.push(`${path} must be at most 1 MB`)
        continue
      }
      const meta = imageMeta(readFileSync(absolute))
      if (meta.type !== (extension === 'jpeg' ? 'jpg' : extension))
        errors.push(`${path} does not match its file extension`)
      if (meta.width !== width || meta.height !== height)
        errors.push(`${path} must be ${width} × ${height} px`)
    }
    catch {
      errors.push(`Could not read ${path} as a PNG, JPEG or WebP image`)
    }
  }
  return errors
}

export function publicMiniAppMedia(media: MiniAppMedia, baseUrl: string): MiniAppMedia {
  const url = (path: string) => `${baseUrl}/${path.replace(/^\.\//, '')}`
  return {
    description: media.description,
    cover: media.cover && url(media.cover),
    wide: media.wide && url(media.wide),
    screenshots: media.screenshots?.map(url),
  }
}
