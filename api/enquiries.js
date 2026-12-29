import { JWT } from 'google-auth-library'
import { validateEnquiry } from '../src/lib/enquiry.js'

const sheetsScope = 'https://www.googleapis.com/auth/spreadsheets'
let client

export default async function handler(request, response) {
  response.setHeader('Cache-Control', 'no-store')
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST')
    return response.status(405).json({ error: 'method' })
  }
  if (request.headers['sec-fetch-site'] === 'cross-site') return response.status(403).json({ error: 'origin' })
  if (!/^application\/json(?:\s*;|$)/i.test(request.headers['content-type'] ?? '')) {
    return response.status(415).json({ error: 'content-type' })
  }
  if (Number(request.headers['content-length']) > 12000) return response.status(413).json({ error: 'size' })

  let input
  try {
    input = typeof request.body === 'string' ? JSON.parse(request.body) : request.body
  } catch {
    return response.status(400).json({ error: 'invalid' })
  }
  if (!input || typeof input !== 'object' || Array.isArray(input) || input.website) {
    return response.status(400).json({ error: 'invalid' })
  }
  const { values, errors } = validateEnquiry(input)
  if (Object.keys(errors).length) return response.status(400).json({ error: 'invalid' })

  const { GOOGLE_SHEETS_SPREADSHEET_ID: id, GOOGLE_SHEETS_CLIENT_EMAIL: email, GOOGLE_SHEETS_PRIVATE_KEY: key } = process.env
  const tab = process.env.GOOGLE_SHEETS_TAB || 'Enquiries'
  if (!id || !email || !key) return response.status(503).json({ error: 'unavailable' })

  try {
    client ??= new JWT({ email, key: key.replaceAll('\\n', '\n'), scopes: [sheetsScope] })
    const range = encodeURIComponent(`'${tab.replaceAll("'", "''")}'!A:F`)
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(id)}/values/${range}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`
    const result = await client.request({
      method: 'POST',
      url,
      retry: false,
      timeout: 8000,
      data: { values: [[new Date().toISOString(), values.name, values.phone, values.service, values.travelDate, values.message]] },
    })
    if (result.data?.updates?.updatedRows !== 1) return response.status(502).json({ error: 'save' })
    return response.status(201).json({ saved: true })
  } catch {
    return response.status(502).json({ error: 'save' })
  }
}
