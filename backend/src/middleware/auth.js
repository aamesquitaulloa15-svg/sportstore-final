import { verifyAccessToken } from '../utils/tokens.js'

export function requireAuth(req, res, next) {
  try {
    const header = req.headers.authorization || ''
    const token = header.startsWith('Bearer ') ? header.slice(7) : null
    if (!token) return res.status(401).json({ ok: false, error: 'Debes iniciar sesión.' })
    req.auth = verifyAccessToken(token)
    next()
  } catch {
    return res.status(401).json({ ok: false, error: 'Sesión inválida o vencida.' })
  }
}

export function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.auth || !roles.includes(req.auth.role)) return res.status(403).json({ ok: false, error: 'No tienes permisos para realizar esta acción.' })
    next()
  }
}
