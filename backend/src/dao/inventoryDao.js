import { pool } from '../config/db.js'

const formatDate = value => new Intl.DateTimeFormat('es-PE', { dateStyle: 'short', timeStyle: 'short', timeZone: 'America/Lima' }).format(new Date(value))
const map = r => ({ id:Number(r.id), productoId:Number(r.product_id), productoNombre:r.product_name, productoBrand:r.product_brand||'', imagen:r.image||'', cantidad:Number(r.cantidad), tipo:r.tipo, motivo:r.motivo, nota:r.nota||'', usuario:r.usuario, stockAntes:Number(r.stock_antes), stockDespues:Number(r.stock_despues), fecha:formatDate(r.created_at), fechaTs:new Date(r.created_at).getTime() })

export async function listMovements() {
  const [rows] = await pool.query('SELECT * FROM inventory_movements ORDER BY created_at DESC LIMIT 500')
  return rows.map(map)
}

export async function createMovement(data) {
  const [result] = await pool.query('INSERT INTO inventory_movements (product_id,product_name,product_brand,image,cantidad,tipo,motivo,nota,usuario,stock_antes,stock_despues) VALUES (?,?,?,?,?,?,?,?,?,?,?)', [data.productoId,data.productoNombre,data.productoBrand||'',data.imagen||'',data.cantidad,data.tipo,data.motivo,data.nota||'',data.usuario,data.stockAntes,data.stockDespues])
  const [rows] = await pool.query('SELECT * FROM inventory_movements WHERE id = ?', [result.insertId])
  return map(rows[0])
}

export async function clearMovements() {
  await pool.query('DELETE FROM inventory_movements')
}
