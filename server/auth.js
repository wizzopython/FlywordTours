import { createHash, createHmac, timingSafeEqual } from 'node:crypto'

const cookieName = 'flyworld_admin'
const sessionSeconds = 8 * 60 * 60
const attemptWindow = 15 * 60 * 1000
const maxAttempts = 8
const attempts = new Map()

const digest = (value) => createHash('sha256').update(value).digest()
const matches = (a, b) => timingSafeEqual(digest(a), digest(b))
const sign = (expires, password) => createHmac('sha256', digest(`flyworld-session:${password}`)).update(expires).digest('hex')

export function adminPassword() {
  const password = process.env.ADMIN_PASSWORD ?? ''
  return password.length >= 12 ? password : null
}

export function checkPassword(input, password) {
  return typeof input === 'string' && matches(input, password)
}

// Held in memory per server instance, so it slows guessing but does not replace a long password.
export function tooManyAttempts(request) {
  const key = String(request.headers['x-forwarded-for'] ?? 'local').split(',')[0].trim()
  const now = Date.now()
  for (const [address, entry] of attempts) if (entry.until < now) attempts.delete(address)
  const entry = attempts.get(key) ?? { count: 0, until: now + attemptWindow }
  entry.count += 1
  attempts.set(key, entry)
  return { blocked: entry.count > maxAttempts, clear: () => attempts.delete(key) }
}

function cookie(value, maxAge) {
  const secure = process.env.VERCEL ? '; Secure' : ''
  return `${cookieName}=${value}; Path=/api/admin; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${secure}`
}

export function sessionCookie(password) {
  const expires = String(Date.now() + sessionSeconds * 1000)
  return cookie(`${expires}.${sign(expires, password)}`, sessionSeconds)
}

export const clearedCookie = () => cookie('', 0)

export function isSignedIn(request) {
  const password = adminPassword()
  const value = String(request.headers.cookie ?? '').split(/;\s*/).find((part) => part.startsWith(`${cookieName}=`))?.slice(cookieName.length + 1)
  if (!password || !value) return false
  const [expires, signature = ''] = value.split('.')
  return /^\d{13}$/.test(expires) && Number(expires) > Date.now() && matches(signature, sign(expires, password))
}
