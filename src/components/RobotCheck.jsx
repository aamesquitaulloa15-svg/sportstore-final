import { useState } from 'react'
import s from './RobotCheck.module.css'

export default function RobotCheck({ checked, onChange, error }) {
  const [verifying, setVerifying] = useState(false)

  const toggle = () => {
    if (checked || verifying) return
    setVerifying(true)
    window.setTimeout(() => {
      setVerifying(false)
      onChange(true)
    }, 900)
  }

  return (
    <div className={`${s.box} ${error ? s.boxError : ''}`}>
      <button
        type="button"
        className={s.checkArea}
        onClick={toggle}
        aria-pressed={checked}
        aria-label="No soy un robot"
      >
        <span className={`${s.checkbox} ${checked ? s.checkboxOn : ''}`}>
          {verifying && <span className={s.spinner} />}
          {checked && !verifying && (
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#0d1319" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="m4 12 6 6L20 6" />
            </svg>
          )}
        </span>
        <span className={s.label}>{verifying ? 'Verificando...' : 'No soy un robot'}</span>
      </button>
      <div className={s.badge}>
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M12 22s8-3.8 8-10V5l-8-3-8 3v7c0 6.2 8 10 8 10Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
        <span>SportStore<br />Verificación</span>
      </div>
    </div>
  )
}
