import { createHmac } from 'crypto'

const TOKEN_TTL_MS = 72 * 60 * 60 * 1000 // 72 hours to complete application

function getSecret(): string {
  const s = process.env.CELP_TOKEN_SECRET
  if (!s) throw new Error('CELP_TOKEN_SECRET not set')
  return s
}

function hmac(payload: string): string {
  return createHmac('sha256', getSecret()).update(payload).digest('hex')
}

/** Returns a signed token encoding applicationId + expiry. */
export function signApplicationToken(applicationId: string): string {
  const expiry = Date.now() + TOKEN_TTL_MS
  const payload = `${applicationId}.${expiry}`
  const sig = hmac(payload)
  return Buffer.from(`${payload}.${sig}`).toString('base64url')
}

/** Returns { applicationId } if valid and not expired, or null. */
export function verifyApplicationToken(token: string): { applicationId: string } | null {
  try {
    const decoded = Buffer.from(token, 'base64url').toString('utf8')
    const lastDot = decoded.lastIndexOf('.')
    const secondLastDot = decoded.lastIndexOf('.', lastDot - 1)
    if (lastDot === -1 || secondLastDot === -1) return null
    const sig = decoded.slice(lastDot + 1)
    const payload = decoded.slice(0, lastDot)
    const expiryStr = decoded.slice(secondLastDot + 1, lastDot)
    const applicationId = decoded.slice(0, secondLastDot)
    if (hmac(payload) !== sig) return null
    if (Date.now() > Number(expiryStr)) return null
    return { applicationId }
  } catch {
    return null
  }
}
