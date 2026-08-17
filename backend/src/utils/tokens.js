import jwt from 'jsonwebtoken'
import crypto from 'crypto'

const secret = () => process.env.JWT_SECRET || 'sportstore-dev-secret-change-me'
const expires = () => process.env.JWT_EXPIRES_IN || '8h'

export function signAccessToken(user) {
  return jwt.sign({ sub: String(user.id), role: user.role, email: user.email, purpose: 'access' }, secret(), { expiresIn: expires() })
}

export function verifyAccessToken(token) {
  const payload = jwt.verify(token, secret())
  if (payload.purpose !== 'access') throw new Error('Token inválido')
  return payload
}

export function create2FAChallenge(user) {
  const code = String(crypto.randomInt(100000, 1000000))
  const challengeToken = jwt.sign({ sub: String(user.id), email: user.email, code, purpose: '2fa' }, secret(), { expiresIn: '10m' })
  return { challengeToken, code }
}

export function verify2FAChallenge(token, code) {
  const payload = jwt.verify(token, secret())
  if (payload.purpose !== '2fa' || String(payload.code) !== String(code)) throw new Error('Código inválido o vencido')
  return payload
}
