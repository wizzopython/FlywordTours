import { isSignedIn } from '../../server/auth.js'
import { allowMethods, readJson } from '../../server/request.js'
import { getStore, isId, listEnquiries, statuses } from '../../server/store.js'

export default async function handler(request, response) {
  if (!allowMethods(request, response, ['GET', 'PATCH', 'DELETE'])) return
  if (!isSignedIn(request)) return response.status(401).json({ error: 'session' })
  const store = getStore()
  if (!store) return response.status(503).json({ error: 'storage' })
  try {
    if (request.method === 'GET') return response.status(200).json(await listEnquiries(store))

    const input = readJson(request, response)
    if (!input) return
    if (!isId(input.id)) return response.status(400).json({ error: 'invalid' })
    if (request.method === 'DELETE') {
      await store.remove(input.id)
      return response.status(200).json({ removed: true })
    }
    if (!statuses.includes(input.status)) return response.status(400).json({ error: 'invalid' })
    const record = await store.read(input.id)
    if (!record) return response.status(404).json({ error: 'missing' })
    const enquiry = { ...record, status: input.status, updatedAt: new Date().toISOString() }
    await store.write(enquiry)
    return response.status(200).json({ enquiry })
  } catch (error) {
    console.error('Enquiry storage failed:', error.name)
    return response.status(502).json({ error: 'storage' })
  }
}
