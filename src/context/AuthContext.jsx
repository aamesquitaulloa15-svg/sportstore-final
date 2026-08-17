import { createContext, useContext, useState, useEffect } from 'react'
import { store, KEYS } from '../data/storage'
import { api, tokenStore } from '../services/api'

const AuthContext = createContext()

const defaultUsers = [
  { id: 1, nombre: 'Administrador', email: 'admin@sport.com', password: '123456', role: 'admin', twoFactorEnabled: true, createdAt: '2024-01-01' },
  { id: 2, nombre: 'Juan Pérez', email: 'juan@email.com', password: '123456', role: 'cliente', twoFactorEnabled: false, createdAt: '2024-01-10' },
]

const safeUsers = list => (list || []).map(({ password: _, ...u }) => u)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => store.get(KEYS.SESSION) || null)
  const [allUsers, setAllUsers] = useState(() => safeUsers(store.get(KEYS.USERS) || defaultUsers))
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!store.get(KEYS.USERS)) store.set(KEYS.USERS, defaultUsers)
    const token = tokenStore.get()
    if (!token) { setLoading(false); return }
    api.auth.me().then(({ user: fresh }) => {
      setUser(fresh); store.set(KEYS.SESSION, fresh)
      if (fresh.role === 'admin') api.auth.users().then(({ users }) => setAllUsers(users)).catch(() => {})
    }).catch(() => {
      tokenStore.clear()
    }).finally(() => setLoading(false))
  }, [])

  const getUsers = () => store.get(KEYS.USERS) || []
  const saveSession = (safe, token) => {
    if (token) tokenStore.set(token)
    setUser(safe)
    store.set(KEYS.SESSION, safe)
    return safe
  }

  // Usa el backend real. Si no está levantado, conserva el modo local para que la demo siga funcionando.
  const login = async (email, password) => {
    try {
      const result = await api.auth.login(email, password)
      if (result.requires2FA) return result
      saveSession(result.user, result.token)
      if (result.user.role === 'admin') api.auth.users().then(({ users }) => setAllUsers(users)).catch(() => {})
      return result
    } catch (error) {
      if (error.status !== 0) return { ok: false, error: error.message }
      const found = getUsers().find(u => u.email === email && u.password === password)
      if (!found) return { ok: false, error: 'Email o contraseña incorrectos' }
      const { password: _, ...safe } = found
      const requires2FA = found.role === 'admin' || Boolean(found.twoFactorEnabled)
      if (requires2FA) return { ok: true, requires2FA: true, user: safe, fallback: true, demoCode: '123456' }
      saveSession(safe)
      return { ok: true, requires2FA: false, user: safe, fallback: true }
    }
  }

  const completeLogin = async (pending, code) => {
    if (pending?.challengeToken) {
      try {
        const result = await api.auth.verify2FA(pending.challengeToken, code)
        saveSession(result.user, result.token)
        if (result.user.role === 'admin') api.auth.users().then(({ users }) => setAllUsers(users)).catch(() => {})
        return result
      } catch (error) { return { ok: false, error: error.message } }
    }
    if (String(code) !== String(pending?.demoCode || pending?.code || '123456')) return { ok: false, error: 'El código ingresado no es correcto.' }
    const safe = pending.user || pending
    saveSession(safe)
    return { ok: true, user: safe, fallback: true }
  }

  const register = async (nombre, email, password) => {
    try {
      const result = await api.auth.register(nombre, email, password)
      saveSession(result.user, result.token)
      setAllUsers(prev => [...prev.filter(u => u.id !== result.user.id), result.user])
      return result
    } catch (error) {
      if (error.status !== 0) return { ok: false, error: error.message }
      const users = getUsers()
      if (users.find(u => u.email === email)) return { ok: false, error: 'Este email ya está registrado' }
      const newUser = { id: Date.now(), nombre, email, password, role: 'cliente', twoFactorEnabled: false, createdAt: new Date().toISOString().split('T')[0] }
      store.set(KEYS.USERS, [...users, newUser])
      const { password: _, ...safe } = newUser
      setAllUsers(prev => [...prev, safe])
      saveSession(safe)
      return { ok: true, user: safe, fallback: true }
    }
  }

  const updateProfile = (nombre, email, newPassword, extra = {}) => {
    const optimistic = { ...user, nombre, email, ...extra }
    setUser(optimistic); store.set(KEYS.SESSION, optimistic)
    setAllUsers(prev => prev.map(u => u.id === optimistic.id ? optimistic : u))

    if (tokenStore.get()) {
      api.auth.profile({ nombre, email, newPassword: newPassword || undefined, ...extra }).then(({ user: fresh }) => {
        setUser(fresh); store.set(KEYS.SESSION, fresh)
        setAllUsers(prev => prev.map(u => u.id === fresh.id ? fresh : u))
      }).catch(() => {})
    } else {
      const users = getUsers().map(u => u.id === user.id ? { ...u, nombre, email, ...extra, ...(newPassword ? { password: newPassword } : {}) } : u)
      store.set(KEYS.USERS, users)
    }
    return { ok: true, user: optimistic }
  }

  const logout = () => { setUser(null); store.remove(KEYS.SESSION); tokenStore.clear() }
  const getAllUsers = () => allUsers

  return (
    <AuthContext.Provider value={{ user, login, completeLogin, register, logout, loading, updateProfile, getAllUsers }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
