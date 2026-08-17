import * as dao from '../dao/inventoryDao.js'
export async function list(req,res){res.json({ok:true,movimientos:await dao.listMovements()})}
export async function create(req,res){res.status(201).json({ok:true,movimiento:await dao.createMovement(req.body)})}
export async function clear(req,res){await dao.clearMovements();res.json({ok:true})}
