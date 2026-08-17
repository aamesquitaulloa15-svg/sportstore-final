import * as dao from '../dao/claimsDao.js'
import crypto from 'crypto'
import { badRequest, notFound } from '../utils/http.js'
const code=()=>`SOL-${new Date().getFullYear()}-${String(new Date().getMonth()+1).padStart(2,'0')}${String(new Date().getDate()).padStart(2,'0')}-${crypto.randomInt(1000,10000)}`
export async function list(req,res){res.json({ok:true,claims:await dao.listClaims()})}
export async function create(req,res){if(!req.body.nombre||!req.body.email||!req.body.tipo)throw badRequest('Nombre, correo y tipo de solicitud son obligatorios.');res.status(201).json({ok:true,claim:await dao.createClaim({...req.body,codigo:req.body.codigo||code()})})}
export async function find(req,res){const c=await dao.findClaim(String(req.query.codigo||''),String(req.query.email||''));if(!c)throw notFound('No encontramos una solicitud con ese código y correo.');res.json({ok:true,claim:c})}
export async function update(req,res){const c=await dao.updateClaim(req.params.id,req.body);if(!c)throw notFound('Solicitud no encontrada');res.json({ok:true,claim:c})}
