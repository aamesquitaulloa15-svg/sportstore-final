import { pool } from '../config/db.js'

const parseJson = (value, fallback) => {
  if (value == null) return fallback
  if (Array.isArray(value)) return value
  try { return JSON.parse(value) } catch { return fallback }
}

export const mapProduct = row => ({
  id: Number(row.id), name: row.name, brand: row.brand, category: row.category,
  price: Number(row.price), oldPrice: row.old_price == null ? null : Number(row.old_price),
  stock: Number(row.stock), image: row.image || '', imageUrl: row.image_url || '',
  nuevo: Boolean(row.nuevo), destacado: Boolean(row.destacado), tallas: parseJson(row.tallas, []),
  rating: row.rating == null ? 4.7 : Number(row.rating), descripcion: row.descripcion || '',
  idealPara: parseJson(row.ideal_para, []), amortiguacion: row.amortiguacion || '',
  comfortScore: row.comfort_score == null ? null : Number(row.comfort_score),
  cushionScore: row.cushion_score == null ? null : Number(row.cushion_score),
  stabilityScore: row.stability_score == null ? null : Number(row.stability_score),
  material: row.material || '', suela: row.suela || ''
})

const cols = ['name','brand','category','price','old_price','stock','image','image_url','nuevo','destacado','tallas','rating','descripcion','ideal_para','amortiguacion','comfort_score','cushion_score','stability_score','material','suela']
const valuesFrom = p => [p.name,p.brand,p.category,Number(p.price),p.oldPrice ?? null,Number(p.stock||0),p.image||'',p.imageUrl||'',p.nuevo?1:0,p.destacado?1:0,JSON.stringify(p.tallas||[]),p.rating ?? 4.7,p.descripcion||'',JSON.stringify(p.idealPara||[]),p.amortiguacion||'',p.comfortScore ?? null,p.cushionScore ?? null,p.stabilityScore ?? null,p.material||'',p.suela||'']

export async function listProducts() {
  const [rows] = await pool.query('SELECT * FROM products ORDER BY id')
  return rows.map(mapProduct)
}

export async function getProduct(id, conn = pool) {
  const [rows] = await conn.query('SELECT * FROM products WHERE id = ? LIMIT 1', [id])
  return rows[0] ? mapProduct(rows[0]) : null
}

export async function createProduct(data) {
  const placeholders = cols.map(()=>'?').join(',')
  const [result] = await pool.query(`INSERT INTO products (${cols.join(',')}) VALUES (${placeholders})`, valuesFrom(data))
  return getProduct(result.insertId)
}

export async function updateProduct(id, data) {
  const current = await getProduct(id)
  if (!current) return null
  const merged = { ...current, ...data }
  await pool.query(`UPDATE products SET ${cols.map(c=>`${c}=?`).join(',')} WHERE id=?`, [...valuesFrom(merged), id])
  return getProduct(id)
}

export async function deleteProduct(id) {
  const [result] = await pool.query('DELETE FROM products WHERE id = ?', [id])
  return result.affectedRows > 0
}
