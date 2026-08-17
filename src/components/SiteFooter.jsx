import { Link } from 'react-router-dom'
import BrandLogo from './BrandLogo'
import s from './SiteFooter.module.css'

const SocialIcon=({type})=>{
  const paths={
    facebook:<><path d="M14 8h3V4h-3c-3 0-5 2-5 5v3H6v4h3v6h4v-6h3l1-4h-4V9c0-.7.3-1 1-1Z"/></>,
    instagram:<><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></>,
    tiktok:<><path d="M14 4v10.3a4.3 4.3 0 1 1-3.3-4.2"/><path d="M14 4c.6 3 2.3 4.4 5 4.7"/></>,
    youtube:<><path d="M21 12s0-4-1-5-4-5-8-1-7 0-8 1-1 5-1 5 0 4 1 5 4 1 8 1 7 0 8-1 1-5 1-5Z"/><path d="m10 9 5 3-5 3Z"/></>
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[type]}</svg>
}

export default function SiteFooter(){
  const submit=(e)=>{e.preventDefault();const form=e.currentTarget;const input=form.elements.newsEmail;if(input?.value){input.value='';form.dataset.sent='true';setTimeout(()=>delete form.dataset.sent,2500)}}
  return <footer className={s.footer}>
    <div className={s.trustBar}>
      <div><b>✓ Compra más clara</b><span>Precios, tallas y stock visibles antes de confirmar.</span></div>
      <div><b>↩ Cambios y soporte</b><span>Canales de ayuda para pedidos, tallas y devoluciones.</span></div>
      <div><b>🔒 Pago protegido</b><span>El prototipo no solicita claves bancarias ni códigos privados.</span></div>
      <div><b>💬 SportIA 24/7</b><span>Orientación sobre modelos, presupuesto, talla y uso.</span></div>
    </div>

    <div className={s.top}>
      <section className={s.brand}>
        <BrandLogo/>
        <p>SPORTSTORE es una tienda digital de zapatillas enfocada en una experiencia de compra simple, segura y personalizada. Compara modelos, revisa tallas, guarda favoritos y recibe recomendaciones antes de decidir.</p>
        <p className={s.brandExtra}>Nuestro objetivo es ayudarte a encontrar una zapatilla que encaje con tu uso, presupuesto y estilo, con información clara durante todo el proceso de compra.</p>
        <div className={s.social} aria-label="Redes sociales">
          <a href="#facebook" aria-label="Facebook"><SocialIcon type="facebook"/></a><a href="#instagram" aria-label="Instagram"><SocialIcon type="instagram"/></a><a href="#tiktok" aria-label="TikTok"><SocialIcon type="tiktok"/></a><a href="#youtube" aria-label="YouTube"><SocialIcon type="youtube"/></a>
        </div>
      </section>
      <section><h3>Comprar</h3><Link to="/tienda">Catálogo</Link><Link to="/marcas">Marcas</Link><Link to="/promociones">Promociones</Link><Link to="/novedades">Novedades</Link><Link to="/eventos">Eventos</Link><Link to="/comparador">Comparador</Link><Link to="/cupones">Cupones</Link></section>
      <section><h3>Atención al cliente</h3><Link to="/soporte">Centro de ayuda</Link><Link to="/mis-pedidos">Seguimiento de pedidos</Link><Link to="/cambios-devoluciones">Cambios y devoluciones</Link><Link to="/garantia">Garantía de productos</Link><Link to="/faq">Preguntas frecuentes</Link><Link to="/contacto">Contáctanos</Link><Link className={s.claimLink} to="/libro-reclamaciones">Libro de Reclamaciones</Link></section>
      <section><h3>Legal</h3><Link to="/privacidad">Política de privacidad</Link><Link to="/terminos">Términos y condiciones</Link><Link to="/envios">Política de envíos</Link><Link to="/cookies">Política de cookies</Link><Link to="/seguridad-pagos">Seguridad de pagos</Link><Link to="/derechos-consumidor">Derechos del consumidor</Link></section>
      <section><h3>SPORTSTORE</h3><Link to="/nosotros">Quiénes somos</Link><Link to="/asistencia-ia">Guía de compra con IA</Link><Link to="/contacto">Contacto</Link><Link to="/perfil">Mi perfil</Link><Link to="/mis-pedidos">Mis pedidos</Link><Link to="/favoritos">Favoritos</Link></section>
    </div>

    <div className={s.services}>
      <article><span className={s.serviceIcon}>✦</span><div><b>Asistencia IA</b><p>Pregunta por running, gimnasio, uso diario, marcas, presupuesto, stock, tallas, pagos, cupones o pedidos.</p><Link to="/asistencia-ia">Hablar con SportIA →</Link></div></article>
      <article><span className={s.serviceIcon}>⌖</span><div><b>Contacto SPORTSTORE</b><p>Lima, Perú · soporte@sportstore.pe<br/>Atención digital: lunes a sábado, de 9:00 a. m. a 8:00 p. m.</p><Link to="/contacto">Ver canales de contacto →</Link></div></article>
      <article><span className={s.serviceIcon}>▣</span><div><b>Pago y seguridad</b><div className={s.payments}><span className={s.yape}>Yape</span><span className={s.plin}>Plin</span><span className={s.secureBadge}>✓ Compra segura</span></div><p>Verifica siempre el monto y el código de operación. Nunca compartas contraseñas, claves ni códigos SMS.</p></div></article>
      <article className={s.news}><div><b>Novedades SPORTSTORE</b><p>Recibe promociones, nuevos lanzamientos y avisos de campañas de la tienda.</p></div><form onSubmit={submit}><input name="newsEmail" type="email" required placeholder="Tu correo electrónico"/><button>Suscribirme</button><small className={s.sent}>✓ Suscripción registrada</small></form></article>
    </div>

    <div className={s.legalNote}>
      <div><strong>SPORTSTORE</strong><span>Proyecto de comercio electrónico orientado a la venta de calzado deportivo y casual.</span></div>
      <p>La disponibilidad, precios, promociones y tiempos de atención mostrados forman parte de la simulación del sistema. Para reclamos o quejas del prototipo puedes utilizar el Libro de Reclamaciones digital.</p>
      <Link to="/libro-reclamaciones">Registrar reclamo o queja →</Link>
    </div>

    <div className={s.bottom}><span>© 2026 SPORTSTORE. Todos los derechos reservados.</span><span>Tecnología, innovación y seguridad para una mejor experiencia de compra.</span></div>
  </footer>
}
