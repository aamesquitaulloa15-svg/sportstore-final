import * as dao from '../dao/couponsDao.js'
import { badRequest, notFound } from '../utils/http.js'
export async function list(req,res){res.json({ok:true,cupones:await dao.listCoupons()})}
export async function create(req,res){res.status(201).json({ok:true,cupon:await dao.createCoupon(req.body)})}
export async function update(req,res){const c=await dao.updateCoupon(req.params.id,req.body);if(!c)throw notFound('Cupón no encontrado');res.json({ok:true,cupon:c})}
export async function remove(req,res){if(!(await dao.deleteCoupon(req.params.id)))throw notFound('Cupón no encontrado');res.json({ok:true})}
export async function validate(req,res){const c=await dao.getCouponByCode(String(req.body.codigo||''));if(!c)return res.status(404).json({ok:false,error:'Cupón no encontrado.'});const total=Number(req.body.total||0);if(!c.activo)return res.status(400).json({ok:false,error:'Este cupón está desactivado.'});if(c.maxUsos&&c.usos>=c.maxUsos)return res.status(400).json({ok:false,error:'Este cupón ha alcanzado el máximo de usos.'});if(total<c.minCompra)return res.status(400).json({ok:false,error:`Compra mínima de S/ ${c.minCompra} para usar este cupón.`});const descuento=c.tipo==='porcentaje'?total*c.valor/100:Math.min(c.valor,total);res.json({ok:true,cupon:c,descuento:Number(descuento.toFixed(2))})}
