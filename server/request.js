// Shared checks for every endpoint that accepts JSON. Returns null after sending an error.
export function readJson(request, response) {
  const fail = (status, error) => { response.status(status).json({ error }); return null }
  if (request.headers['sec-fetch-site'] === 'cross-site') return fail(403, 'origin')
  if (!/^application\/json(?:\s*;|$)/i.test(request.headers['content-type'] ?? '')) return fail(415, 'content-type')
  if (Number(request.headers['content-length']) > 12000) return fail(413, 'size')
  try {
    const input = typeof request.body === 'string' ? JSON.parse(request.body) : request.body
    if (input && typeof input === 'object' && !Array.isArray(input)) return input
  } catch { /* Vercel parses the body lazily and throws on invalid JSON. */ }
  return fail(400, 'invalid')
}

export function allowMethods(request, response, methods) {
  response.setHeader('Cache-Control', 'no-store')
  if (methods.includes(request.method)) return true
  response.setHeader('Allow', methods.join(', '))
  response.status(405).json({ error: 'method' })
  return false
}
