import enquiries from '../api/enquiries.js'
import adminEnquiries from '../api/admin/enquiries.js'
import adminSession from '../api/admin/session.js'

const routes = {
  '/api/enquiries': enquiries,
  '/api/admin/enquiries': adminEnquiries,
  '/api/admin/session': adminSession,
}

// Runs the Vercel functions inside `npm run dev` and `npm run preview`.
export async function localApi(request, response, next) {
  const { pathname } = new URL(request.url, 'http://localhost')
  if (pathname === '/admin') request.url = '/admin.html'
  const handler = routes[pathname]
  if (!handler) return next()
  try {
    let body = ''
    for await (const chunk of request) {
      body += chunk
      if (body.length > 20000) break
    }
    request.body = body
    response.status = (code) => { response.statusCode = code; return response }
    response.json = (data) => {
      response.setHeader('Content-Type', 'application/json')
      response.end(JSON.stringify(data))
    }
    await handler(request, response)
  } catch (error) { next(error) }
}
