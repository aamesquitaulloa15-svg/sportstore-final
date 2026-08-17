import { createContext, useContext, useState } from 'react'

const CartContext = createContext()

export function CartProvider({ children }) {
  const [items, setItems] = useState([])
  const [appliedCoupon, setAppliedCoupon] = useState(null) // { cupon, descuento }

  const addItem = (product, talla) => {
    setItems(prev => {
      const key = `${product.id}-${talla}`
      const exists = prev.find(i => i.key === key)
      if (exists) return prev.map(i => i.key === key ? { ...i, cantidad: i.cantidad + 1 } : i)
      return [...prev, { ...product, talla, cantidad: 1, key }]
    })
  }

  const removeItem = (key) => setItems(prev => prev.filter(i => i.key !== key))

  const updateCantidad = (key, cantidad) => {
    if (cantidad < 1) return removeItem(key)
    setItems(prev => prev.map(i => i.key === key ? { ...i, cantidad } : i))
  }

  const clearCart = () => { setItems([]); setAppliedCoupon(null) }
  const applyCoupon = (data) => setAppliedCoupon(data)
  const removeCoupon = () => setAppliedCoupon(null)

  const total = items.reduce((s, i) => s + i.price * i.cantidad, 0)
  const count = items.reduce((s, i) => s + i.cantidad, 0)
  const descuento = appliedCoupon ? appliedCoupon.descuento : 0
  const totalFinal = Math.max(0, total - descuento)

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateCantidad, clearCart, total, count, appliedCoupon, applyCoupon, removeCoupon, descuento, totalFinal }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
