import { pool } from '../config/db.js'

const safe = row => row && ({
  id: Number(row.id), nombre: row.nombre, email: row.email, role: row.role,
  dni: row.dni || '', telefono: row.telefono || '', photo: row.photo || '',
  twoFactorEnabled: Boolean(row.two_factor_enabled),
  createdAt: row.created_at,
})

export async function findUserByEmail(email) {
  const [rows] = await pool.query('SELECT * FROM users WHERE email = ? LIMIT 1', [email])
  return rows[0] || null
}

export async function findUserById(id) {
  const [rows] = await pool.query('SELECT * FROM users WHERE id = ? LIMIT 1', [id])
  return rows[0] || null
}

export async function createUser({ nombre, email, passwordHash, role = 'cliente', twoFactorEnabled = false }) {
  const [result] = await pool.query('INSERT INTO users (nombre,email,password_hash,role,two_factor_enabled) VALUES (?,?,?,?,?)', [nombre, email, passwordHash, role, twoFactorEnabled ? 1 : 0])
  return safe(await findUserById(result.insertId))
}

export async function updateUser(id, data) {
  const fields = []
  const values = []
  const map = { nombre: 'nombre', email: 'email', passwordHash: 'password_hash', dni: 'dni', telefono: 'telefono', photo: 'photo', twoFactorEnabled: 'two_factor_enabled' }
  for (const [key, column] of Object.entries(map)) {
    if (data[key] !== undefined) {
      fields.push(`${column} = ?`)
      values.push(key === 'twoFactorEnabled' ? (data[key] ? 1 : 0) : data[key])
    }
  }
  if (!fields.length) return safe(await findUserById(id))
  values.push(id)
  await pool.query(`UPDATE users SET ${fields.join(', ')} WHERE id = ?`, values)
  return safe(await findUserById(id))
}

export async function listUsers() {
  const [rows] = await pool.query('SELECT * FROM users ORDER BY created_at DESC')
  return rows.map(safe)
}

export { safe as mapSafeUser }
