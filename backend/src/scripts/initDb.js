import 'dotenv/config'
import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'
import mysql from 'mysql2/promise'
import bcrypt from 'bcryptjs'
import products from '../data/seedProducts.json' with { type: 'json' }

const here=path.dirname(fileURLToPath(import.meta.url))
const schemaPath=path.resolve(here,'../../database/schema.sql')
const host=process.env.DB_HOST||'127.0.0.1',port=Number(process.env.DB_PORT||3306),user=process.env.DB_USER||'root',password=process.env.DB_PASSWORD||'',db=process.env.DB_NAME||'sportstore'
const conn=await mysql.createConnection({host,port,user,password,multipleStatements:true})
try{
 const schema=(await fs.readFile(schemaPath,'utf8')).replace(/CREATE DATABASE IF NOT EXISTS sportstore/g,`CREATE DATABASE IF NOT EXISTS \`${db}\``).replace(/USE sportstore;/g,`USE \`${db}\`;`)
 await conn.query(schema)
 await conn.query(`USE \`${db}\``)
 const [[uc]]=await conn.query('SELECT COUNT(*) c FROM users')
 if(Number(uc.c)===0){
  const adminHash=await bcrypt.hash('123456',12),clientHash=await bcrypt.hash('123456',12)
  await conn.query('INSERT INTO users (nombre,email,password_hash,role,two_factor_enabled) VALUES (?,?,?,?,1),(?,?,?,?,0)',['Administrador','admin@sport.com',adminHash,'admin','Juan Pérez','juan@email.com',clientHash,'cliente'])
 }
 const [[pc]]=await conn.query('SELECT COUNT(*) c FROM products')
 if(Number(pc.c)===0){
  const sql='INSERT INTO products (id,name,brand,category,price,old_price,stock,image,image_url,nuevo,destacado,tallas,rating,descripcion,ideal_para,amortiguacion,comfort_score,cushion_score,stability_score,material,suela) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)'
  for(const p of products)await conn.query(sql,[p.id,p.name,p.brand,p.category,p.price,p.oldPrice??null,p.stock,p.image||'',p.imageUrl||'',p.nuevo?1:0,p.destacado?1:0,JSON.stringify(p.tallas||[]),Number(p.rating||4.7),p.descripcion||'',JSON.stringify(p.idealPara||[]),p.amortiguacion||'',p.comfortScore??null,p.cushionScore??null,p.stabilityScore??null,p.material||'',p.suela||''])
 }
 const [[cc]]=await conn.query('SELECT COUNT(*) c FROM coupons')
 if(Number(cc.c)===0)await conn.query("INSERT INTO coupons (codigo,tipo,valor,min_compra,activo,usos,max_usos,descripcion) VALUES ('BIENVENIDO10','porcentaje',10,0,1,0,100,'10% de descuento en tu primera compra'),('VERANO20','porcentaje',20,300,1,5,50,'20% en compras mayores a S/ 300'),('ENVIO50','fijo',50,200,1,2,30,'S/ 50 de descuento en tu pedido')")
 console.log('Base de datos SPORTSTORE creada y datos demo cargados.')
 console.log('Admin: admin@sport.com / 123456')
}finally{await conn.end()}
