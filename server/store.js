import { randomBytes } from 'node:crypto'
import { mkdir, readdir, readFile, rename, unlink, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { del, get, list, put } from '@vercel/blob'

// Each enquiry is one JSON file, so two people submitting at once cannot overwrite each other.
export const statuses = ['new', 'contacted', 'closed']
const idPattern = /^\d{13}-[a-f0-9]{12}$/
const listLimit = 500

export const createId = () => `${Date.now()}-${randomBytes(6).toString('hex')}`
export const isId = (id) => typeof id === 'string' && idPattern.test(id)

// Private Vercel Blob store in production, data/enquiries/ on a local machine.
export function getStore(env = process.env) {
  if (env.BLOB_READ_WRITE_TOKEN || env.BLOB_STORE_ID) return blobStore
  if (!env.VERCEL) return fileStore(path.resolve(env.ENQUIRIES_DIR || 'data/enquiries'))
  return null
}

const blobPath = (id) => `enquiries/${id}.json`
const blobStore = {
  async ids() {
    const ids = []
    let cursor
    do {
      const page = await list({ prefix: 'enquiries/', cursor, limit: 1000 })
      ids.push(...page.blobs.map(({ pathname }) => path.posix.basename(pathname, '.json')))
      cursor = page.hasMore ? page.cursor : undefined
    } while (cursor)
    return ids
  },
  async read(id) {
    const result = await get(blobPath(id), { access: 'private', useCache: false })
    return result?.statusCode === 200 ? new Response(result.stream).json() : null
  },
  async write(record) {
    await put(blobPath(record.id), JSON.stringify(record, null, 2), {
      access: 'private', contentType: 'application/json', addRandomSuffix: false, allowOverwrite: true,
    })
  },
  async remove(id) { await del(blobPath(id)) },
}

function fileStore(folder) {
  const file = (id) => path.join(folder, `${id}.json`)
  const orNull = (error) => { if (error.code === 'ENOENT') return null; throw error }
  return {
    async ids() {
      const names = await readdir(folder).catch(orNull) ?? []
      return names.filter((name) => name.endsWith('.json')).map((name) => name.slice(0, -5))
    },
    async read(id) {
      const text = await readFile(file(id), 'utf8').catch(orNull)
      return text && JSON.parse(text)
    },
    async write(record) {
      await mkdir(folder, { recursive: true })
      const temporary = `${file(record.id)}.tmp`
      await writeFile(temporary, JSON.stringify(record, null, 2))
      await rename(temporary, file(record.id))
    },
    async remove(id) { await unlink(file(id)).catch(orNull) },
  }
}

export async function listEnquiries(store) {
  const ids = (await store.ids()).filter(isId).sort().reverse()
  const wanted = ids.slice(0, listLimit)
  const enquiries = []
  for (let start = 0; start < wanted.length; start += 20) {
    enquiries.push(...await Promise.all(wanted.slice(start, start + 20).map((id) => store.read(id))))
  }
  return { enquiries: enquiries.filter(Boolean), total: ids.length }
}
