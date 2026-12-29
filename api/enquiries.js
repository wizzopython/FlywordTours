import { allowMethods, readJson } from '../server/request.js'
import { createId, getStore } from '../server/store.js'
import { validateEnquiry } from '../src/lib/enquiry.js'

export default async function handler(request, response) {
  if (!allowMethods(request, response, ['POST'])) return
  const input = readJson(request, response)
  if (!input) return
  const { values, errors } = validateEnquiry(input)
  if (input.website || Object.keys(errors).length) return response.status(400).json({ error: 'invalid' })

  const store = getStore()
  if (!store) return response.status(503).json({ error: 'unavailable' })
  try {
    await store.write({ id: createId(), submittedAt: new Date().toISOString(), status: 'new', ...values })
    return response.status(201).json({ saved: true })
  } catch (error) {
    console.error('Enquiry was not saved:', error.name)
    return response.status(502).json({ error: 'save' })
  }
}
