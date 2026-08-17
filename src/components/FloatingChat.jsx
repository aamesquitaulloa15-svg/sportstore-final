import { useState, useRef, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import s from './FloatingChat.module.css'

const Icon = ({ name }) => {
  const paths = {
    box: <><path d="M21 8l-9-5-9 5 9 5 9-5Z"/><path d="M3 8v8l9 5 9-5V8M12 13v8"/></>,
    refresh: <><path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/></>,
    card: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h3"/></>,
    ruler: <><path d="M4 18 18 4l2 2L6 20H4v-2Z"/><path d="m14 8 2 2M11 11l2 2M8 14l2 2"/></>,
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></>,
    user: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
    send: <><path d="m22 2-7 20-4-9-9-4 20-7Z"/><path d="M22 2 11 13"/></>,
    chat: <><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v8Z"/><path d="M8 9h8M8 13h5"/></>,
    close: <><path d="m6 6 12 12M18 6 6 18"/></>,
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true">{paths[name]}</svg>
}


const RobotAvatar = ({ mini = false }) => (
  <span className={mini ? s.robotMini : s.robotAvatar} aria-hidden="true">
    <span className={s.robotAntenna}/><span className={s.robotFace}><i/><i/><b/></span>
  </span>
)

const FAQS = [
  { icon: 'box', title: 'Seguimiento de pedido', keywords: ['pedido','envio','envío','entrega','rastre','seguimiento','donde esta','dónde está','llega'], respuesta: 'Revisa el avance de tu compra desde “Mis pedidos”. Allí verás el estado, fecha, total y detalle de cada producto.' },
  { icon: 'refresh', title: 'Cambios y devoluciones', keywords: ['cambio','devolu','devolver','talla equivocada','reembolso','no me queda'], respuesta: 'Si necesitas un cambio o devolución, entra a Soporte y ten a la mano tu número de pedido para identificar la compra.' },
  { icon: 'card', title: 'Pagos con Yape o Plin', keywords: ['pago','boleta','comprobante','yape','plin','factura','cobro','operacion','operación'], respuesta: 'El prototipo permite pagar con Yape o Plin. Verifica el monto, registra el código de operación y nunca compartas claves ni códigos SMS.' },
  { icon: 'ruler', title: 'Guía de tallas', keywords: ['talla','tallaje','medida','numero','número','horma'], respuesta: 'Mide ambos pies y toma como referencia el más largo. Revisa las tallas disponibles de cada modelo porque la horma puede variar entre marcas.' },
  { icon: 'shield', title: 'Seguridad de compra', keywords: ['seguridad','seguro','proteccion','protección','datos','privacidad','cvv','clave','sms'], respuesta: 'SPORTSTORE no debe solicitar contraseñas, claves bancarias ni códigos SMS. Si algo te parece extraño, detén el proceso y usa Soporte.' },
  { icon: 'user', title: 'Hablar con soporte', keywords: ['contacto','telefono','teléfono','correo','whatsapp','asesor','humano','llamar','soporte'], respuesta: 'Puedes continuar desde la sección Soporte o escribir a soporte@sportstore.pe. Horario mostrado: lunes a sábado, de 9:00 a. m. a 8:00 p. m.' },
  { icon: 'refresh', title: 'Libro de Reclamaciones', keywords: ['reclamo','queja','reclamacion','reclamación','libro'], respuesta: 'Puedes registrar un reclamo o queja en el Libro de Reclamaciones digital y recibir un código para consultar el registro.' },
  { icon: 'card', title: 'Cupones y promociones', keywords: ['cupon','cupón','descuento','oferta','promocion','promoción'], respuesta: 'Revisa “Promociones” y “Cupones”. Si tienes un código válido, aplícalo antes de confirmar el pago y verifica el nuevo total.' },
  { icon: 'box', title: 'Stock y productos', keywords: ['stock','disponible','agotado','marca','nike','adidas','puma','asics','zapatilla'], respuesta: 'Para recomendaciones por marca, precio, uso o stock abre SportIA. Puede analizar el catálogo y mostrarte modelos disponibles.' },
]

const DEFAULT_REPLY = 'Puedo ayudarte con pedidos, pagos, tallas, stock, cupones, cambios, seguridad, soporte y reclamos. Para recomendaciones de zapatillas por uso o presupuesto, abre SportIA.'
const WELCOME = 'Hola, soy SportBot. Puedo ayudarte con pedidos, pagos, tallas, stock, cupones, cambios, seguridad, soporte y Libro de Reclamaciones.'

function buscarRespuesta(texto) {
  const t = texto.toLowerCase()
  const match = FAQS.find(f => f.keywords.some(k => t.includes(k)))
  return match ? match.respuesta : DEFAULT_REPLY
}

export default function FloatingChat() {
  const loc = useLocation()
  const nav = useNavigate()
  const [open, setOpen] = useState(false)
  const [msg, setMsg] = useState('')
  const [typing, setTyping] = useState(false)
  const [chat, setChat] = useState([{ from: 'bot', text: WELCOME }])
  const bodyRef = useRef(null)

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight
  }, [chat, open, typing])

  if (['/login', '/registro'].includes(loc.pathname)) return null

  const responder = (texto) => {
    if (!texto?.trim() || typing) return
    setChat(prev => [...prev, { from: 'user', text: texto }])
    setTyping(true)
    setTimeout(() => {
      setChat(prev => [...prev, { from: 'bot', text: buscarRespuesta(texto) }])
      setTyping(false)
    }, 520)
  }

  const send = (e) => {
    e.preventDefault()
    if (!msg.trim()) return
    responder(msg.trim())
    setMsg('')
  }

  return (
    <div className={s.wrap}>
      {open && (
        <section className={s.panel} aria-label="Asistente virtual SportBot">
          <header className={s.head}>
            <div className={s.identity}>
              <RobotAvatar />
              <span><b>SportBot</b><small><i /> Asistente disponible</small></span>
            </div>
            <button className={s.closeBtn} onClick={() => setOpen(false)} aria-label="Cerrar chat"><Icon name="close" /></button>
          </header>

          <div className={s.body} ref={bodyRef}>
            <div className={s.botVisual}>
              <img src="/assets/brand/sportbot-cover.jpg" alt="SportBot, asistente virtual de SportStore" />
              <span><b>Asistencia inteligente</b><small>Respuestas rápidas para comprar con confianza.</small></span>
            </div>
            <div className={s.dayLabel}>Asistencia SportStore</div>
            {chat.map((m, i) => (
              <div key={i} className={m.from === 'user' ? s.userRow : s.botRow}>
                {m.from === 'bot' && <RobotAvatar mini />}
                <p className={m.from === 'user' ? s.msgUser : s.msgBot}>{m.text}</p>
              </div>
            ))}
            {typing && <div className={s.botRow}><RobotAvatar mini /><div className={s.typing}><i/><i/><i/></div></div>}

            <div className={s.quickTitle}>Consultas rápidas</div>
            <div className={s.chips}>
              {FAQS.map(f => (
                <button key={f.title} type="button" className={s.chip} onClick={() => responder(f.title)} disabled={typing}>
                  <span><Icon name={f.icon} /></span>{f.title}
                </button>
              ))}
            </div>
          </div>

          <div className={s.chatLinks}>
            <button className={s.supportLink} onClick={() => { setOpen(false); nav('/asistencia-ia') }}>
              ¿Buscas una zapatilla? <strong>Abrir SportIA</strong>
            </button>
            <button className={s.supportLink} onClick={() => { setOpen(false); nav('/soporte') }}>
              ¿Necesitas atención personalizada? <strong>Ir a Soporte</strong>
            </button>
          </div>

          <form className={s.inputRow} onSubmit={send}>
            <input value={msg} onChange={e => setMsg(e.target.value)} placeholder="Escribe tu consulta..." aria-label="Mensaje para SportBot" />
            <button type="submit" aria-label="Enviar mensaje" disabled={!msg.trim() || typing}><Icon name="send" /></button>
          </form>
          <footer className={s.secureNote}><Icon name="shield" /> No compartas contraseñas, códigos SMS ni claves de Yape o Plin.</footer>
        </section>
      )}
      <button className={`${s.bubble} ${open ? s.bubbleOpen : ''}`} onClick={() => setOpen(v => !v)} aria-label={open ? 'Cerrar chat' : 'Abrir chat de ayuda'}>
        {open ? <Icon name="close" /> : <Icon name="chat" />}
        {!open && <span className={s.onlineDot} />}
      </button>
    </div>
  )
}
