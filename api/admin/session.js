import { adminPassword, checkPassword, clearedCookie, sessionCookie, tooManyAttempts } from '../../server/auth.js'
import { allowMethods, readJson } from '../../server/request.js'

export default function handler(request, response) {
  if (!allowMethods(request, response, ['POST', 'DELETE'])) return
  if (request.method === 'DELETE') {
    response.setHeader('Set-Cookie', clearedCookie())
    return response.status(200).json({ signedIn: false })
  }
  const input = readJson(request, response)
  if (!input) return
  const password = adminPassword()
  if (!password) return response.status(503).json({ error: 'setup' })
  const attempt = tooManyAttempts(request)
  if (attempt.blocked) return response.status(429).json({ error: 'attempts' })
  if (!checkPassword(input.password, password)) return response.status(401).json({ error: 'password' })
  attempt.clear()
  response.setHeader('Set-Cookie', sessionCookie(password))
  return response.status(200).json({ signedIn: true })
}
