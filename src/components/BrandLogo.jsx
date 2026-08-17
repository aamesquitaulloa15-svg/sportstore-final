import s from './BrandLogo.module.css'

export default function BrandLogo({ compact = false, className = '', navbar = false, stacked = false }) {
  const mode = compact ? 'mark' : (stacked ? 'stacked' : navbar ? 'navbar' : 'full')
  return (
    <span className={`${s.logo} ${s[mode]} ${className}`} data-brand-logo={mode} aria-label="SportStore">
      <svg className={s.symbol} viewBox="0 0 116 72" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="sportOrange" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ff9a24"/>
            <stop offset=".52" stopColor="#ff6a00"/>
            <stop offset="1" stopColor="#ff3d00"/>
          </linearGradient>
          <linearGradient id="sportSilver" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffffff"/>
            <stop offset="1" stopColor="#aeb3ba"/>
          </linearGradient>
        </defs>
        <path d="M8 48 52 37l12-18c4-6 9-9 17-9h28L99 23H79c-4 0-7 2-9 5l-4 6h29l-10 13H57L45 64H18l13-17Z" fill="url(#sportOrange)"/>
        <path d="M48 49h37l-7 10c-3 4-7 6-13 6H34l9-13c1-2 3-3 5-3Z" fill="url(#sportSilver)"/>
        <path d="M4 54h32l-5 7H0l4-7Zm10-14h34l-5 7H9l5-7Z" fill="#ff6a00" opacity=".92"/>
      </svg>
      {!compact && (
        <span className={s.copy}>
          <span className={s.word}><b>SPORT</b><em>STORE</em></span>
          <small>SNEAKERS &amp; LIFESTYLE</small>
        </span>
      )}
    </span>
  )
}
