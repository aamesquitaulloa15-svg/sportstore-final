import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import s from './PromoCarousel.module.css'

export default function PromoCarousel({ slides, interval = 5000 }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    if (paused) return
    timerRef.current = setInterval(() => {
      setIndex(i => (i + 1) % slides.length)
    }, interval)
    return () => clearInterval(timerRef.current)
  }, [paused, slides.length, interval])

  const go = (i) => setIndex((i + slides.length) % slides.length)

  return (
    <div
      className={s.carousel}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      role="region"
      aria-label="Carrusel de promociones"
    >
      <div className={s.track} style={{ transform: `translateX(-${index * 100}%)` }}>
        {slides.map((sl, i) => (
          <Link
            to={sl.to}
            key={sl.title}
            className={s.slide}
            style={{ backgroundImage: `linear-gradient(90deg, rgba(4,6,9,.92) 0%, rgba(4,6,9,.55) 45%, rgba(4,6,9,.15) 100%), url(${sl.image})` }}
            aria-hidden={i !== index}
            tabIndex={i === index ? 0 : -1}
          >
            <span className={s.tag}>{sl.tag}</span>
            <h3>{sl.title}</h3>
            <p>{sl.subtitle}</p>
            <span className={s.cta}>{sl.cta} →</span>
          </Link>
        ))}
      </div>

      <button type="button" className={`${s.arrow} ${s.arrowLeft}`} onClick={() => go(index - 1)} aria-label="Anterior">‹</button>
      <button type="button" className={`${s.arrow} ${s.arrowRight}`} onClick={() => go(index + 1)} aria-label="Siguiente">›</button>

      <div className={s.dots}>
        {slides.map((sl, i) => (
          <button
            type="button"
            key={sl.title}
            className={`${s.dot} ${i === index ? s.dotActive : ''}`}
            onClick={() => go(i)}
            aria-label={`Ir a la promoción ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
