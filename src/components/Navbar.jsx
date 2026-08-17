import { NavLink, Link, useNavigate, useLocation } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { useFavorites } from '../context/FavoritesContext'
import s from './Navbar.module.css'
import BrandLogo from './BrandLogo'

function Icon({ name }) {
  const icons = {
    user: <><path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="7" r="4"/></>,
    settings: <><path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.12 2.12-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.03 1.55V20.3h-3v-.09a1.7 1.7 0 0 0-1.03-1.55 1.7 1.7 0 0 0-1.88.34l-.06.06-2.12-2.12.06-.06A1.7 1.7 0 0 0 7.02 15a1.7 1.7 0 0 0-1.55-1.03H5.4v-3h.07A1.7 1.7 0 0 0 7.02 9a1.7 1.7 0 0 0-.34-1.88l-.06-.06L8.74 4.94l.06.06a1.7 1.7 0 0 0 1.88.34A1.7 1.7 0 0 0 11.71 3.8V3.7h3v.1a1.7 1.7 0 0 0 1.03 1.54 1.7 1.7 0 0 0 1.88-.34l.06-.06 2.12 2.12-.06.06A1.7 1.7 0 0 0 19.4 9a1.7 1.7 0 0 0 1.55 1.03h.07v3h-.07A1.7 1.7 0 0 0 19.4 15Z"/></>,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42"/></>,
    moon: <path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z"/>,
    logout: <><path d="M10 17l5-5-5-5M15 12H3"/><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/></>,
    chevron: <path d="m9 18 6-6-6-6"/>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    close: <><path d="M6 6l12 12M18 6 6 18"/></>,
    ai: <><path d="M12 3c.7 4.2 3.6 7 7.5 7.5C15.6 11 12.7 13.8 12 18c-.7-4.2-3.6-7-7.5-7.5C8.4 10 11.3 7.2 12 3Z"/><path d="M19 3c.2 1.5 1.1 2.4 2.5 2.7-1.4.2-2.3 1.2-2.5 2.6-.2-1.4-1.1-2.4-2.5-2.6C17.9 5.4 18.8 4.5 19 3Z"/></>
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{icons[name]}</svg>
}

export default function Navbar() {
  const { user, logout } = useAuth()
  const { count } = useCart()
  const { favs } = useFavorites()
  const nav = useNavigate()
  const loc = useLocation()
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const profileRef = useRef(null)

  useEffect(() => {
    document.documentElement.dataset.theme = 'dark'
    localStorage.setItem('theme', 'dark')
  }, [])

  useEffect(() => {
    const closeMenu = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) setProfileOpen(false)
    }
    const closeWithEscape = (event) => {
      if (event.key === 'Escape') setProfileOpen(false)
    }
    document.addEventListener('mousedown', closeMenu)
    document.addEventListener('keydown', closeWithEscape)
    return () => {
      document.removeEventListener('mousedown', closeMenu)
      document.removeEventListener('keydown', closeWithEscape)
    }
  }, [])

  useEffect(() => { setProfileOpen(false); setMobileOpen(false) }, [loc.pathname])

  if (['/login', '/registro'].includes(loc.pathname)) return null

  const admin = user?.role === 'admin'
  const cls = ({ isActive }) => `${s.navLink} ${isActive ? s.active : ''}`
  const initial = user?.nombre?.trim()?.charAt(0)?.toUpperCase() || 'U'

  const confirmLogout = () => { logout(); setConfirmOpen(false); setProfileOpen(false); nav('/login') }
  const openLogout = () => { setProfileOpen(false); setConfirmOpen(true) }

  return (
    <>
      <nav className={s.nav}>
        <Link to={admin ? '/admin' : '/tienda'} className={s.brand}>
          <BrandLogo navbar className={s.noInvert} />
        </Link>

        <button type="button" className={s.mobileMenuBtn} onClick={() => setMobileOpen(v => !v)} aria-label="Abrir navegación" aria-expanded={mobileOpen}><Icon name={mobileOpen ? 'close' : 'menu'} /></button>

        <div className={`${s.links} ${mobileOpen ? s.linksOpen : ''}`}>
          {admin ? (
            <>
              <NavLink className={cls} to="/admin">Panel</NavLink>
              <NavLink className={cls} to="/admin/productos">Productos</NavLink>
              <NavLink className={cls} to="/admin/pedidos">Pedidos</NavLink>
              <NavLink className={cls} to="/admin/cupones">Cupones</NavLink>
              <NavLink className={cls} to="/admin/reclamos">Reclamos</NavLink>
              <NavLink className={cls} to="/inventario">Inventario</NavLink>
              <NavLink className={({isActive}) => `${s.navLink} ${s.aiNav} ${isActive ? s.active : ''}`} to="/asistencia-ia"><Icon name="ai" />Asistencia IA</NavLink>
            </>
          ) : (
            <>
              <NavLink className={cls} to="/tienda">Inicio</NavLink>
              <NavLink className={cls} to="/marcas">Marcas</NavLink>
              <NavLink className={cls} to="/promociones">Promociones</NavLink>
              <NavLink className={cls} to="/cupones">Cupones</NavLink>
              <NavLink className={cls} to="/eventos">Eventos</NavLink>
              <NavLink className={({isActive}) => `${s.navLink} ${s.aiNav} ${isActive ? s.active : ''}`} to="/asistencia-ia"><Icon name="ai" />Asistencia IA</NavLink>
              <NavLink className={cls} to="/soporte">Soporte</NavLink>
            </>
          )}
        </div>

        {mobileOpen && <button className={s.mobileBackdrop} aria-label="Cerrar navegación" onClick={() => setMobileOpen(false)} />}

        <div className={s.actions}>
          {user ? (
            <>
              {!admin && <NavLink to="/favoritos" className={s.iconBtn}>Favoritos {favs.length > 0 && <b>{favs.length}</b>}</NavLink>}
              {!admin && <NavLink to="/carrito" className={s.iconBtn}>Carrito {count > 0 && <b>{count}</b>}</NavLink>}

              <div className={s.profileArea} ref={profileRef}>
                <button
                  type="button"
                  className={`${s.profileBtn} ${profileOpen ? s.profileBtnOpen : ''}`}
                  onClick={() => setProfileOpen(open => !open)}
                  aria-haspopup="menu"
                  aria-expanded={profileOpen}
                  aria-label="Abrir menú de perfil"
                >
                  {initial}
                  <span className={s.statusDot} />
                </button>

                {profileOpen && (
                  <div className={s.profileMenu} role="menu">
                    <div className={s.menuHeader}>
                      <div className={s.menuAvatar}>{initial}</div>
                      <div>
                        <strong>{user.nombre || 'Usuario SportStore'}</strong>
                        <span>{user.email || (admin ? 'Administrador' : 'Cliente')}</span>
                      </div>
                    </div>

                    <div className={s.menuDivider} />

                    <button className={s.menuItem} onClick={() => nav('/perfil')} role="menuitem">
                      <span className={s.menuIcon}><Icon name="user" /></span>
                      <span><strong>Mi perfil</strong><small>Datos personales y cuenta</small></span>
                      <span className={s.chevron}><Icon name="chevron" /></span>
                    </button>

                    <button className={s.menuItem} onClick={() => nav('/perfil')} role="menuitem">
                      <span className={s.menuIcon}><Icon name="settings" /></span>
                      <span><strong>Ajustes</strong><small>Preferencias de la aplicación</small></span>
                      <span className={s.chevron}><Icon name="chevron" /></span>
                    </button>

                    <div className={s.menuDivider} />

                    <button className={`${s.menuItem} ${s.logoutItem}`} onClick={openLogout} role="menuitem">
                      <span className={s.menuIcon}><Icon name="logout" /></span>
                      <span><strong>Cerrar sesión</strong><small>Salir de SportStore</small></span>
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <Link className={s.register} to="/login">Ingresar</Link>
          )}
        </div>
      </nav>

      {confirmOpen && (
        <div className={s.modalOverlay} onClick={() => setConfirmOpen(false)}>
          <div className={s.modalBox} onClick={e => e.stopPropagation()}>
            <h3>¿Cerrar sesión?</h3>
            <p>Vas a salir de tu cuenta {user?.nombre ? `, ${user.nombre}` : ''}. Puedes volver a iniciar sesión cuando quieras.</p>
            <div className={s.modalActions}>
              <button className={s.modalCancel} onClick={() => setConfirmOpen(false)}>Cancelar</button>
              <button className={s.modalConfirm} onClick={confirmLogout}>Sí, cerrar sesión</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
