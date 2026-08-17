import * as dao from '../dao/productsDao.js'
import { badRequest, notFound } from '../utils/http.js'
export async function list(req,res){res.json({ok:true,products:await dao.listProducts()})}
export async function get(req,res){const p=await dao.getProduct(req.params.id);if(!p)throw notFound('Producto no encontrado');res.json({ok:true,product:p})}
export async function create(req,res){if(!req.body.name||!req.body.brand||!req.body.category)throw badRequest('Nombre, marca y categoría son obligatorios.');res.status(201).json({ok:true,product:await dao.createProduct(req.body)})}
export async function update(req,res){const p=await dao.updateProduct(req.params.id,req.body);if(!p)throw notFound('Producto no encontrado');res.json({ok:true,product:p})}
export async function remove(req,res){if(!(await dao.deleteProduct(req.params.id)))throw notFound('Producto no encontrado');res.json({ok:true})}
