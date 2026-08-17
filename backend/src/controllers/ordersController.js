import * as dao from '../dao/ordersDao.js'
import { findUserById, mapSafeUser } from '../dao/usersDao.js'
import { badRequest, notFound } from '../utils/http.js'
export async function list(req,res){res.json({ok:true,orders:await dao.listOrders({userId:Number(req.auth.sub),role:req.auth.role})})}
export async function create(req,res){if(!Array.isArray(req.body.items)||!req.body.items.length)throw badRequest('El pedido debe contener productos.');const row=await findUserById(req.auth.sub);if(!row)throw notFound('Usuario no encontrado');const order=await dao.createOrder({user:mapSafeUser(row),items:req.body.items,total:req.body.total,payment:req.body.payment||{},couponCode:req.body.couponCode||''});res.status(201).json({ok:true,order})}
export async function status(req,res){if(!(await dao.updateOrderStatus(req.params.id,req.body.estado)))throw notFound('Pedido no encontrado');res.json({ok:true})}
