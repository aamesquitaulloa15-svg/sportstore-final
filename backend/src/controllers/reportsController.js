import { pool } from '../config/db.js'
export async function dashboard(req,res){
  const [[products]] = await pool.query('SELECT COUNT(*) total, SUM(stock) stock, SUM(stock<=5) lowStock FROM products')
  const [[orders]] = await pool.query("SELECT COUNT(*) total, SUM(estado='Pendiente') pendientes, COALESCE(SUM(CASE WHEN estado<>'Cancelado' THEN total ELSE 0 END),0) revenue FROM orders")
  const [[users]] = await pool.query("SELECT COUNT(*) total, SUM(role='cliente') clientes FROM users")
  res.json({ok:true,report:{products:{total:Number(products.total),stock:Number(products.stock||0),lowStock:Number(products.lowStock||0)},orders:{total:Number(orders.total),pendientes:Number(orders.pendientes||0),revenue:Number(orders.revenue||0)},users:{total:Number(users.total),clientes:Number(users.clientes||0)}}})
}
