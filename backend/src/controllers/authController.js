import bcrypt from 'bcryptjs'
import { create2FAChallenge, signAccessToken, verify2FAChallenge } from '../utils/tokens.js'
import { createUser, findUserByEmail, findUserById, listUsers, mapSafeUser, updateUser } from '../dao/usersDao.js'
import { badRequest, notFound } from '../utils/http.js'
import { getFirebaseAuth } from '../config/firebase.js'

const emailOk = value => /^\S+@\S+\.\S+$/.test(String(value || ''))
const publicUser = row => mapSafeUser(row)

export async function register(req, res) {
  const nombre = String(req.body.nombre || '').trim()
  const email = String(req.body.email || '').trim().toLowerCase()
  const password = String(req.body.password || '')
  if (!nombre || !emailOk(email) || password.length < 6) throw badRequest('Nombre, correo válido y contraseña de mínimo 6 caracteres son obligatorios.')
  if (await findUserByEmail(email)) throw Object.assign(new Error('Este email ya está registrado.'), { status: 409 })
  const user = await createUser({ nombre, email, passwordHash: await bcrypt.hash(password, 12) })
  const token = signAccessToken(user)
  res.status(201).json({ ok: true, user, token })
}

export async function login(req, res) {
  const email = String(req.body.email || '').trim().toLowerCase()
  const password = String(req.body.password || '')
  const row = await findUserByEmail(email)
  if (!row || !(await bcrypt.compare(password, row.password_hash))) return res.status(401).json({ ok: false, error: 'Email o contraseña incorrectos' })
  const user = publicUser(row)
  const requireAdmin = String(process.env.REQUIRE_ADMIN_2FA || 'true').toLowerCase() === 'true'
  const requires2FA = (user.role === 'admin' && requireAdmin) || user.twoFactorEnabled
  if (requires2FA) {
    const { challengeToken, code } = create2FAChallenge(user)
    return res.json({ ok: true, requires2FA: true, user, challengeToken, ...(process.env.NODE_ENV !== 'production' ? { demoCode: code } : {}) })
  }
  res.json({ ok: true, requires2FA: false, user, token: signAccessToken(user) })
}

export async function verify2FA(req, res) {
  try {
    const payload = verify2FAChallenge(String(req.body.challengeToken || ''), String(req.body.code || ''))
    const row = await findUserById(payload.sub)
    if (!row) throw notFound('Usuario no encontrado')
    const user = publicUser(row)
    res.json({ ok: true, user, token: signAccessToken(user) })
  } catch {
    res.status(400).json({ ok: false, error: 'El código ingresado no es correcto o ya venció.' })
  }
}

export async function resend2FA(req, res) {
  try {
    const old = verify2FAChallenge(String(req.body.challengeToken || ''), String(req.body.previousCode || ''))
    const row = await findUserById(old.sub)
    if (!row) throw new Error()
    const { challengeToken, code } = create2FAChallenge(publicUser(row))
    res.json({ ok: true, challengeToken, ...(process.env.NODE_ENV !== 'production' ? { demoCode: code } : {}) })
  } catch {
    // Permite regenerar usando el challenge sin exigir conocer el código anterior.
    try {
      const jwt = await import('jsonwebtoken')
      const decoded = jwt.default.verify(String(req.body.challengeToken || ''), process.env.JWT_SECRET || 'sportstore-dev-secret-change-me')
      if (decoded.purpose !== '2fa') throw new Error()
      const row = await findUserById(decoded.sub)
      const { challengeToken, code } = create2FAChallenge(publicUser(row))
      res.json({ ok: true, challengeToken, ...(process.env.NODE_ENV !== 'production' ? { demoCode: code } : {}) })
    } catch { res.status(400).json({ ok: false, error: 'No se pudo regenerar el código.' }) }
  }
}


export async function firebaseLogin(req, res) {
  const firebase = getFirebaseAuth()
  if (!firebase) return res.status(503).json({ ok: false, error: 'Firebase Authentication todavía no está configurado en el servidor.' })
  const idToken = String(req.body.idToken || '')
  if (!idToken) throw badRequest('Falta el token de Firebase.')
  const decoded = await firebase.verifyIdToken(idToken)
  const email = String(decoded.email || '').trim().toLowerCase()
  if (!email) throw badRequest('La cuenta de Firebase no tiene correo disponible.')
  let row = await findUserByEmail(email)
  if (!row) {
    const randomPassword = await bcrypt.hash(`firebase-${decoded.uid}-${Date.now()}`, 12)
    await createUser({ nombre: decoded.name || email.split('@')[0], email, passwordHash: randomPassword, role: 'cliente' })
    row = await findUserByEmail(email)
  }
  const user = publicUser(row)
  res.json({ ok: true, requires2FA: false, user, token: signAccessToken(user), provider: 'firebase' })
}

export async function me(req, res) {
  const row = await findUserById(req.auth.sub)
  if (!row) throw notFound('Usuario no encontrado')
  res.json({ ok: true, user: publicUser(row) })
}

export async function profile(req, res) {
  const data = {}
  for (const key of ['nombre','email','dni','telefono','photo','twoFactorEnabled']) if (req.body[key] !== undefined) data[key] = req.body[key]
  if (req.body.newPassword) {
    if (String(req.body.newPassword).length < 6) throw badRequest('La nueva contraseña debe tener al menos 6 caracteres.')
    data.passwordHash = await bcrypt.hash(String(req.body.newPassword), 12)
  }
  if (req.auth.role === 'admin') data.twoFactorEnabled = true
  const user = await updateUser(req.auth.sub, data)
  res.json({ ok: true, user })
}

export async function users(req, res) { res.json({ ok: true, users: await listUsers() }) }
