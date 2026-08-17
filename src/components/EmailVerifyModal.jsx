import { useEffect, useRef, useState } from 'react'
import s from './EmailVerifyModal.module.css'

function makeCode() {
  return String(Math.floor(100000 + Math.random() * 900000))
}

export default function EmailVerifyModal({ open, email, onClose, onVerified }) {
  const [code, setCode] = useState('')
  const [input, setInput] = useState('')
  const [error, setError] = useState('')
  const [checking, setChecking] = useState(false)
  const [cooldown, setCooldown] = useState(30)
  const inputRef = useRef(null)

  useEffect(() => {
    if (!open) return
    setCode(makeCode())
    setInput('')
    setError('')
    setCooldown(30)
    setTimeout(() => inputRef.current?.focus(), 50)
  }, [open])

  useEffect(() => {
    if (!open || cooldown <= 0) return
    const t = setTimeout(() => setCooldown(c => c - 1), 1000)
    return () => clearTimeout(t)
  }, [open, cooldown])

  if (!open) return null

  const resend = () => {
    setCode(makeCode())
    setInput('')
    setError('')
    setCooldown(30)
  }

  const verify = (e) => {
    e.preventDefault()
    if (input.trim().length !== 6) return setError('Ingresa el código de 6 dígitos.')
    setChecking(true)
    setError('')
    setTimeout(() => {
      setChecking(false)
      if (input.trim() === code) onVerified()
      else setError('El código no es correcto. Inténtalo de nuevo.')
    }, 500)
  }

  return (
    <div className={s.backdrop} role="presentation" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <section className={s.modal} role="dialog" aria-modal="true" aria-labelledby="verify-title">
        <div className={s.accent} />
        <header className={s.header}>
          <div className={s.icon}>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" />
            </svg>
          </div>
          <div>
            <span className={s.eyebrow}>SPORTSTORE · VERIFICACIÓN DE CORREO</span>
            <h2 id="verify-title">Confirma tu correo</h2>
            <p>Enviamos un código de 6 dígitos a <strong>{email}</strong></p>
          </div>
          <button className={s.close} type="button" onClick={onClose} aria-label="Cerrar">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="m6 6 12 12" /><path d="m18 6-12 12" /></svg>
          </button>
        </header>

        <div className={s.body}>
          <div className={s.demoNote}>
            <strong>Modo demostración:</strong> no se envían correos reales. Tu código es
            <span className={s.demoCode}>{code}</span>
          </div>

          <form onSubmit={verify}>
            <label className={s.label} htmlFor="verify-code">CÓDIGO DE VERIFICACIÓN</label>
            <input
              id="verify-code"
              ref={inputRef}
              className={s.codeInput}
              value={input}
              onChange={(e) => setInput(e.target.value.replace(/\D/g, '').slice(0, 6))}
              placeholder="000000"
              inputMode="numeric"
              maxLength={6}
              autoComplete="one-time-code"
            />
            {error && <p className={s.error} role="alert">{error}</p>}

            <button className={s.verifyBtn} type="submit" disabled={checking}>
              {checking ? 'Verificando...' : 'Verificar código'}
            </button>
          </form>

          <button className={s.resendBtn} type="button" onClick={resend} disabled={cooldown > 0}>
            {cooldown > 0 ? `Reenviar código (${cooldown}s)` : 'Reenviar código'}
          </button>
        </div>
      </section>
    </div>
  )
}
