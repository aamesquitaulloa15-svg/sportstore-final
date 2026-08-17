import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import s from './ProductCard.module.css'

export default function ProductCard({ product }) {
  const { addItem } = useCart()
  const { user } = useAuth()
  const [talla, setTalla] = useState(null)
  const [added, setAdded] = useState(false)

  const agotado = product.stock === 0
  const descuento = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0
  const realImg = product.imageUrl || (typeof product.image === 'string' && (product.image.startsWith('http') || product.image.startsWith('data:') || product.image.startsWith('/')) ? product.image : null)
  const fallbackImg = '/assets/products/shoe-1.jpg'

  const handleAdd = () => {
    if (!user || agotado) return
    if (!talla) return alert('Selecciona una talla primero')
    addItem(product, talla)
    setAdded(true)
    setTimeout(() => setAdded(false), 1400)
  }

  return (
    <div className={`${s.card} ${agotado ? s.agotado : ''}`}>
      <div className={s.img}>
        {realImg
          ? <img src={realImg} alt={product.name} className={s.imgReal} loading="lazy" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = fallbackImg }} />
          : <span className={s.emoji}>{product.image}</span>
        }
        <div className={s.badges}>
          {descuento > 0 && !agotado && <span className={s.discBadge}>-{descuento}%</span>}
          {product.nuevo && !agotado && <span className={s.nuevo}>NEW</span>}
          {product.destacado && !agotado && <span className={s.star}>★ TOP</span>}
        </div>
        {agotado
          ? <div className={s.outBadge}>Agotado</div>
          : product.stock <= 5 && <span className={s.poco}>Últimas {product.stock}</span>
        }
      </div>

      <div className={s.body}>
        <div className={s.topRow}>
          <p className={s.brand}>{product.brand}</p>
          {product.rating && <span className={s.rating}><span className={s.ratingStar}>★</span> {product.rating}</span>}
        </div>
        <p className={s.name}>{product.name}</p>
        <p className={s.desc}>{product.descripcion}</p>

        <p className={s.tallaLabel}>Talla</p>
        <div className={s.tallas}>
          {product.tallas.map(t => (
            <button key={t} className={`${s.t} ${talla === t ? s.tActive : ''}`}
              onClick={() => setTalla(t)} disabled={agotado}>{t}</button>
          ))}
        </div>

        <div className={s.footer}>
          <div className={s.priceBox}>
            <span className={s.price}>S/ {product.price}</span>
            {product.oldPrice && <span className={s.oldPrice}>S/ {product.oldPrice}</span>}
          </div>
          {user
            ? <button className={`${s.add} ${added ? s.addDone : ''} ${agotado ? s.addDisabled : ''}`} onClick={handleAdd} disabled={agotado}>
                {agotado ? 'Agotado' : added ? '✓ Listo' : 'Agregar'}
              </button>
            : <Link to="/login" className={s.loginToAdd}>Inicia sesión</Link>
          }
        </div>
      </div>
    </div>
  )
}
