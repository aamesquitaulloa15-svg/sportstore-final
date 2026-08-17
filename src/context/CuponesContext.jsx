import { createContext, useContext, useEffect, useState } from 'react'
import { store } from '../data/storage'
import { api, tokenStore } from '../services/api'

const CUPONES_KEY = 'ss_cupones'
const CuponesContext = createContext()
const defaultCupones = [
  { id: 1, codigo: 'BIENVENIDO10', tipo: 'porcentaje', valor: 10, minCompra: 0, activo: true, usos: 0, maxUsos: 100, descripcion: '10% de descuento en tu primera compra' },
  { id: 2, codigo: 'VERANO20', tipo: 'porcentaje', valor: 20, minCompra: 300, activo: true, usos: 5, maxUsos: 50, descripcion: '20% en compras mayores a S/ 300' },
  { id: 3, codigo: 'ENVIO50', tipo: 'fijo', valor: 50, minCompra: 200, activo: true, usos: 2, maxUsos: 30, descripcion: 'S/ 50 de descuento en tu pedido' },
]

export function CuponesProvider({ children }) {
  const [cupones, setCupones] = useState(() => store.get(CUPONES_KEY) || defaultCupones)
  const persist = updater => setCupones(prev => { const list = typeof updater === 'function' ? updater(prev) : updater; store.set(CUPONES_KEY, list); return list })

  useEffect(() => { api.coupons.list().then(({ cupones }) => { if (Array.isArray(cupones) && cupones.length) persist(cupones) }).catch(() => {}) }, [])

  const addCupon = data => {
    const c = { ...data, id: Date.now(), usos: 0, codigo: data.codigo.toUpperCase().trim(), valor: parseFloat(data.valor), minCompra: parseFloat(data.minCompra) || 0, maxUsos: parseInt(data.maxUsos) || 999 }
    persist(prev => [...prev, c])
    if (tokenStore.get()) api.coupons.create(c).then(({ cupon }) => persist(prev => prev.map(x => x.id === c.id ? cupon : x))).catch(() => {})
    return c
  }
  const updateCupon = (id, data) => {
    persist(prev => prev.map(c => c.id === id ? { ...c, ...data, codigo: data.codigo?.toUpperCase().trim() || c.codigo, valor: parseFloat(data.valor), minCompra: parseFloat(data.minCompra) || 0, maxUsos: parseInt(data.maxUsos) } : c))
    if (tokenStore.get()) api.coupons.update(id, data).catch(() => {})
  }
  const toggleCupon = id => {
    const current = cupones.find(c => c.id === id)
    persist(prev => prev.map(c => c.id === id ? { ...c, activo: !c.activo } : c))
    if (tokenStore.get() && current) api.coupons.update(id, { ...current, activo: !current.activo }).catch(() => {})
  }
  const deleteCupon = id => { persist(prev => prev.filter(c => c.id !== id)); if (tokenStore.get()) api.coupons.remove(id).catch(() => {}) }

  const validarCupon = (codigo, total) => {
    const c = cupones.find(c => c.codigo === codigo.toUpperCase().trim())
    if (!c) return { ok: false, error: 'Cupón no encontrado.' }
    if (!c.activo) return { ok: false, error: 'Este cupón está desactivado.' }
    if (c.maxUsos && c.usos >= c.maxUsos) return { ok: false, error: 'Este cupón ha alcanzado el máximo de usos.' }
    if (total < c.minCompra) return { ok: false, error: `Compra mínima de S/ ${c.minCompra} para usar este cupón.` }
    const descuento = c.tipo === 'porcentaje' ? (total * c.valor / 100) : Math.min(c.valor, total)
    return { ok: true, cupon: c, descuento: parseFloat(descuento.toFixed(2)) }
  }
  // El backend aumenta usos al confirmar un pedido con cupón. Aquí solo se refleja en la UI.
  const usarCupon = id => persist(prev => prev.map(c => c.id === id ? { ...c, usos: c.usos + 1 } : c))

  return <CuponesContext.Provider value={{ cupones, addCupon, updateCupon, toggleCupon, deleteCupon, validarCupon, usarCupon }}>{children}</CuponesContext.Provider>
}
export const useCupones = () => useContext(CuponesContext)
