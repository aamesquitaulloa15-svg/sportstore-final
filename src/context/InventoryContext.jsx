import { createContext, useContext, useEffect, useState } from 'react'
import { store, KEYS } from '../data/storage'
import { api, tokenStore } from '../services/api'
import { useAuth } from './AuthContext'

const InventoryContext = createContext()

export const MOV_TIPOS = { ENTRADA: 'Entrada', SALIDA: 'Salida' }
export const MOTIVOS_ENTRADA = ['Compra a proveedor', 'Devolución de cliente', 'Ajuste de inventario', 'Transferencia', 'Otro']
export const MOTIVOS_SALIDA = ['Venta', 'Merma / daño', 'Devolución a proveedor', 'Ajuste de inventario', 'Otro']

export function InventoryProvider({ children }) {
  const { user } = useAuth()
  const [movimientos, setMovimientos] = useState(() => store.get(KEYS.MOVIMIENTOS) || [])
  const save = list => { setMovimientos(list); store.set(KEYS.MOVIMIENTOS, list) }

  useEffect(() => {
    if (!user || !tokenStore.get() || !['admin','vendedor'].includes(user.role)) return
    api.inventory.list().then(({ movimientos }) => { if (Array.isArray(movimientos)) save(movimientos) }).catch(() => {})
  }, [user?.id, user?.role])

  const addMovimiento = ({ producto, cantidad, tipo, motivo, nota, usuario, stockAntes, stockDespues }) => {
    const mov = { id: Date.now(), productoId: producto.id, productoNombre: producto.name, productoBrand: producto.brand, imagen: producto.image, cantidad, tipo, motivo, nota: nota || '', usuario, stockAntes, stockDespues, fecha: new Date().toLocaleString('es-PE', { dateStyle: 'short', timeStyle: 'short' }), fechaTs: Date.now() }
    save([mov, ...movimientos])
    if (tokenStore.get()) api.inventory.create(mov).then(({ movimiento }) => save(prevListReplace(store.get(KEYS.MOVIMIENTOS) || [], mov.id, movimiento))).catch(() => {})
    return mov
  }

  const clearMovimientos = () => {
    save([])
    if (tokenStore.get()) api.inventory.clear().catch(() => {})
  }

  return <InventoryContext.Provider value={{ movimientos, addMovimiento, clearMovimientos }}>{children}</InventoryContext.Provider>
}

function prevListReplace(list, tempId, item) { return list.map(x => x.id === tempId ? item : x) }
export const useInventory = () => useContext(InventoryContext)
