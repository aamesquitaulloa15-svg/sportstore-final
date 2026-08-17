import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import { ProductsProvider } from './context/ProductsContext'
import { OrdersProvider } from './context/OrdersContext'
import { InventoryProvider } from './context/InventoryContext'
import { CuponesProvider } from './context/CuponesContext'
import { FavoritesProvider } from './context/FavoritesContext'
import ProtectedRoute from './components/ProtectedRoute'
import Navbar from './components/Navbar'
import SiteFooter from './components/SiteFooter'
import FloatingChat from './components/FloatingChat'
import CookieBanner from './components/CookieBanner'
import Home from './pages/Home'
import Login from './pages/Login'
import Registro from './pages/Registro'
import Carrito from './pages/Carrito'
import MisPedidos from './pages/MisPedidos'
import Perfil from './pages/Perfil'
import Soporte from './pages/Soporte'
import Admin from './pages/Admin'
import AdminPedidos from './pages/admin/AdminPedidos'
import AdminProductos from './pages/admin/AdminProductos'
import AdminCupones from './pages/admin/AdminCupones'
import AdminReclamos from './pages/admin/AdminReclamos'
import Inventario from './pages/Inventario'
import Marcas from './pages/Marcas'
import Promociones from './pages/Promociones'
import CuponesCliente from './pages/CuponesCliente'
import Eventos from './pages/Eventos'
import ProductoDetalle from './pages/ProductoDetalle'
import Favoritos from './pages/Favoritos'
import Checkout from './pages/Checkout'
import PagoExitoso from './pages/PagoExitoso'
import Boleta from './pages/Boleta'
import NotFound from './pages/NotFound'
import AsistenciaIA from './pages/AsistenciaIA'
import Novedades from './pages/Novedades'
import Comparador from './pages/Comparador'
import LibroReclamaciones from './pages/LibroReclamaciones'
import InfoPage from './pages/InfoPage'
import FAQ from './pages/FAQ'
import Cookies from './pages/Cookies'
import Contacto from './pages/Contacto'
import AppErrorBoundary from './components/AppErrorBoundary'

function AppShell() {
  const location = useLocation()
  const adminArea = location.pathname.startsWith('/admin') || location.pathname === '/inventario'
  const distractionFree = ['/login', '/registro', '/checkout'].includes(location.pathname)

  return <>
    <Navbar />
    <Routes>
      <Route path="/" element={<Navigate to="/tienda" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/registro" element={<Registro />} />
      <Route path="/tienda" element={<Home />} />
      <Route path="/marcas" element={<Marcas />} />
      <Route path="/promociones" element={<Promociones />} />
      <Route path="/cupones" element={<CuponesCliente />} />
      <Route path="/eventos" element={<Eventos />} />
      <Route path="/producto/:id" element={<ProductoDetalle />} />
      <Route path="/soporte" element={<Soporte />} />
      <Route path="/asistencia-ia" element={<AppErrorBoundary><AsistenciaIA /></AppErrorBoundary>} />
      <Route path="/novedades" element={<Novedades />} />
      <Route path="/comparador" element={<Comparador />} />
      <Route path="/libro-reclamaciones" element={<LibroReclamaciones />} />
      <Route path="/privacidad" element={<InfoPage type="privacidad" />} />
      <Route path="/terminos" element={<InfoPage type="terminos" />} />
      <Route path="/cambios-devoluciones" element={<InfoPage type="cambios" />} />
      <Route path="/envios" element={<InfoPage type="envios" />} />
      <Route path="/garantia" element={<InfoPage type="garantia" />} />
      <Route path="/nosotros" element={<InfoPage type="nosotros" />} />
      <Route path="/seguridad-pagos" element={<InfoPage type="pagos" />} />
      <Route path="/derechos-consumidor" element={<InfoPage type="derechos" />} />
      <Route path="/faq" element={<FAQ />} />
      <Route path="/cookies" element={<Cookies />} />
      <Route path="/contacto" element={<Contacto />} />
      <Route path="/favoritos" element={<ProtectedRoute><Favoritos /></ProtectedRoute>} />
      <Route path="/carrito" element={<ProtectedRoute><Carrito /></ProtectedRoute>} />
      <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
      <Route path="/pago-exitoso" element={<ProtectedRoute><PagoExitoso /></ProtectedRoute>} />
      <Route path="/boleta" element={<ProtectedRoute><Boleta /></ProtectedRoute>} />
      <Route path="/mis-pedidos" element={<ProtectedRoute><MisPedidos /></ProtectedRoute>} />
      <Route path="/perfil" element={<ProtectedRoute><Perfil /></ProtectedRoute>} />
      <Route path="/admin" element={<ProtectedRoute adminOnly><Admin /></ProtectedRoute>} />
      <Route path="/admin/pedidos" element={<ProtectedRoute adminOnly><AdminPedidos /></ProtectedRoute>} />
      <Route path="/admin/productos" element={<ProtectedRoute adminOnly><AdminProductos /></ProtectedRoute>} />
      <Route path="/admin/cupones" element={<ProtectedRoute adminOnly><AdminCupones /></ProtectedRoute>} />
      <Route path="/admin/reclamos" element={<ProtectedRoute adminOnly><AdminReclamos /></ProtectedRoute>} />
      <Route path="/inventario" element={<ProtectedRoute adminOnly><Inventario /></ProtectedRoute>} />
      <Route path="*" element={<NotFound />} />
    </Routes>
    {!adminArea && <FloatingChat />}
    {!adminArea && <SiteFooter />}
    {!adminArea && !distractionFree && <CookieBanner />}
  </>
}

export default function App() {
  return <BrowserRouter>
    <AuthProvider>
      <ProductsProvider>
        <OrdersProvider>
          <InventoryProvider>
            <CuponesProvider>
              <FavoritesProvider>
                <CartProvider>
                  <AppShell />
                </CartProvider>
              </FavoritesProvider>
            </CuponesProvider>
          </InventoryProvider>
        </OrdersProvider>
      </ProductsProvider>
    </AuthProvider>
  </BrowserRouter>
}
