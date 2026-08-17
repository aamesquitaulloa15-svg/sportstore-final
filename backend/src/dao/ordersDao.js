import { pool } from '../config/db.js'
import { mapProduct } from './productsDao.js'

const formatDate = value => new Intl.DateTimeFormat('es-PE', { dateStyle: 'short', timeStyle: 'short', timeZone: 'America/Lima' }).format(new Date(value))

const mapOrderRow = row => ({
  id: row.id, userId: Number(row.user_id), userName: row.user_name, userEmail: row.user_email,
  total: Number(row.total), estado: row.estado,
  method: row.payment_method || '', address: row.address || '', reference: row.reference_text || '',
  phone: row.phone || '', transaction: row.transaction_code || '', simulationCode: row.simulation_code || '',
  deliveryZone: row.delivery_zone || '', couponCode: row.coupon_code || '',
  fecha: formatDate(row.created_at), fechaTs: new Date(row.created_at).getTime(), items: []
})

async function attachItems(rows, conn = pool) {
  if (!rows.length) return []
  const ids = rows.map(r=>r.id)
  const [items] = await conn.query(`SELECT * FROM order_items WHERE order_id IN (${ids.map(()=>'?').join(',')}) ORDER BY id`, ids)
  const by = new Map()
  for (const i of items) {
    const item = { id: Number(i.product_id), name: i.product_name, brand: i.brand || '', image: i.image || '', talla: i.talla || '', cantidad: Number(i.cantidad), price: Number(i.price) }
    if (!by.has(i.order_id)) by.set(i.order_id, [])
    by.get(i.order_id).push(item)
  }
  return rows.map(r => ({ ...mapOrderRow(r), items: by.get(r.id) || [] }))
}

export async function listOrders({ userId, role }) {
  const [rows] = role === 'admin' || role === 'vendedor'
    ? await pool.query('SELECT * FROM orders ORDER BY created_at DESC')
    : await pool.query('SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC', [userId])
  return attachItems(rows)
}

export async function createOrder({ user, items, total, payment = {}, couponCode = '' }) {
  const conn = await pool.getConnection()
  try {
    await conn.beginTransaction()
    const id = `PED-${Date.now()}-${Math.floor(Math.random()*900+100)}`
    let calculated = 0
    const normalizedItems = []
    for (const item of items) {
      const [rows] = await conn.query('SELECT * FROM products WHERE id = ? FOR UPDATE', [item.id])
      const raw = rows[0]
      if (!raw) throw Object.assign(new Error(`Producto no encontrado: ${item.name || item.id}`), { status: 404 })
      const product = mapProduct(raw)
      const qty = Math.max(1, Number(item.cantidad || 1))
      if (product.stock < qty) throw Object.assign(new Error(`Stock insuficiente para ${product.name}. Disponible: ${product.stock}`), { status: 409 })
      calculated += product.price * qty
      normalizedItems.push({ ...item, id: product.id, name: product.name, brand: product.brand, image: product.image, cantidad: qty, price: product.price })
      await conn.query('UPDATE products SET stock = stock - ? WHERE id = ?', [qty, product.id])
      await conn.query('INSERT INTO inventory_movements (product_id,product_name,product_brand,image,cantidad,tipo,motivo,nota,usuario,stock_antes,stock_despues) VALUES (?,?,?,?,?,?,?,?,?,?,?)', [product.id,product.name,product.brand,product.image,qty,'Salida','Venta',`Pedido ${id}`,user.nombre,product.stock,product.stock-qty])
    }

    let finalTotal = Number(total || calculated)
    if (!Number.isFinite(finalTotal) || finalTotal < 0) finalTotal = calculated
    if (couponCode) {
      const [cRows] = await conn.query('SELECT * FROM coupons WHERE codigo = ? FOR UPDATE', [couponCode.toUpperCase()])
      const c = cRows[0]
      if (c && c.activo && c.usos < c.max_usos && finalTotal >= Number(c.min_compra)) {
        await conn.query('UPDATE coupons SET usos = usos + 1 WHERE id = ?', [c.id])
      }
    }

    await conn.query('INSERT INTO orders (id,user_id,user_name,user_email,total,estado,payment_method,address,reference_text,phone,transaction_code,simulation_code,delivery_zone,coupon_code) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)', [id,user.id,user.nombre,user.email,finalTotal,'Pendiente',payment.method||'',payment.address||'',payment.reference||'',payment.phone||'',payment.transaction||'',payment.simulationCode||'',payment.deliveryZone||'',couponCode||''])
    for (const item of normalizedItems) {
      await conn.query('INSERT INTO order_items (order_id,product_id,product_name,brand,image,talla,cantidad,price) VALUES (?,?,?,?,?,?,?,?)', [id,item.id,item.name,item.brand||'',item.image||'',item.talla||'',item.cantidad,item.price])
    }
    await conn.commit()
    const [rows] = await pool.query('SELECT * FROM orders WHERE id = ?', [id])
    return (await attachItems(rows))[0]
  } catch (e) {
    await conn.rollback()
    throw e
  } finally {
    conn.release()
  }
}

export async function updateOrderStatus(id, estado) {
  const allowed = ['Pendiente','Enviado','Entregado','Cancelado']
  if (!allowed.includes(estado)) throw Object.assign(new Error('Estado de pedido inválido.'), { status: 400 })
  const [result] = await pool.query('UPDATE orders SET estado = ? WHERE id = ?', [estado, id])
  return result.affectedRows > 0
}
