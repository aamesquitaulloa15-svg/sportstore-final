import { useMemo, useState } from 'react'
import s from './HumanCheck.module.css'

const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

function createChallenge(type) {
  if (type === 'code') {
    const code = Array.from({ length: 6 }, () => alphabet[Math.floor(Math.random() * alphabet.length)]).join('')
    return { type, prompt: code, answer: code }
  }
  const a = Math.floor(Math.random() * 18) + 8
  const b = Math.floor(Math.random() * 8) + 2
  return { type: 'math', prompt: `${a} − ${b}`, answer: String(a - b) }
}

export default function HumanCheck({ verified, onVerify, error }) {
  const [type, setType] = useState('math')
  const [seed, setSeed] = useState(0)
  const challenge = useMemo(() => createChallenge(type), [type, seed])
  const [value, setValue] = useState('')
  const [localError, setLocalError] = useState('')

  const renew = (nextType = type) => {
    setType(nextType)
    setSeed(current => current + 1)
    setValue('')
    setLocalError('')
    onVerify(false)
  }

  const validate = () => {
    const normalized = value.trim().toUpperCase()
    if (normalized !== challenge.answer.toUpperCase()) {
      setLocalError('La respuesta no coincide. Genera un nuevo reto o inténtalo otra vez.')
      onVerify(false)
      return
    }
    setLocalError('')
    onVerify(true)
  }

  return (
    <section className={`${s.securityCard} ${(error || localError) ? s.hasError : ''} ${verified ? s.verified : ''}`} aria-label="Verificación de seguridad">
      <header className={s.header}>
        <div>
          <span className={s.eyebrow}>SPORTSTORE SECURITY</span>
          <strong>{verified ? 'Identidad verificada' : 'Confirma que eres una persona'}</strong>
        </div>
        <span className={s.shield} aria-hidden="true">{verified ? '✓' : '◆'}</span>
      </header>

      {!verified && (
        <>
          <div className={s.tabs} role="tablist" aria-label="Tipo de verificación">
            <button type="button" className={type === 'math' ? s.activeTab : ''} onClick={() => renew('math')}>Operación</button>
            <button type="button" className={type === 'code' ? s.activeTab : ''} onClick={() => renew('code')}>Código visual</button>
          </div>

          <div className={`${s.challenge} ${type === 'code' ? s.codeChallenge : ''}`}>
            <span className={s.challengeLabel}>{type === 'math' ? 'Resuelve la operación' : 'Escribe los caracteres'}</span>
            <div className={s.challengeValue} aria-label={type === 'math' ? challenge.prompt : 'Código visual de seguridad'}>
              {type === 'code'
                ? challenge.prompt.split('').map((character, index) => (
                    <i key={`${character}-${index}`} style={{ '--tilt': `${(index % 2 ? 1 : -1) * (4 + index)}deg`, '--shift': `${index % 3}px` }}>{character}</i>
                  ))
                : <b>{challenge.prompt} =</b>}
              <span className={s.noise} aria-hidden="true" />
            </div>
          </div>

          <div className={s.controls}>
            <input
              inputMode={type === 'math' ? 'numeric' : 'text'}
              value={value}
              onChange={event => setValue(type === 'math' ? event.target.value.replace(/\D/g, '') : event.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))}
              placeholder={type === 'math' ? 'Ingresa el resultado' : 'Ingresa el código'}
              aria-label="Respuesta de verificación humana"
              maxLength={type === 'math' ? 3 : 6}
              onKeyDown={event => { if (event.key === 'Enter') { event.preventDefault(); validate() } }}
            />
            <button type="button" className={s.refreshBtn} onClick={() => renew()} aria-label="Generar un nuevo reto" title="Generar un nuevo reto">↻</button>
            <button type="button" className={s.verifyBtn} onClick={validate}>Validar</button>
          </div>
        </>
      )}

      {verified && <p className={s.successCopy}>Verificación completada. Puedes continuar con el inicio de sesión.</p>}
      {localError && <small className={s.errorText}>{localError}</small>}
    </section>
  )
}
