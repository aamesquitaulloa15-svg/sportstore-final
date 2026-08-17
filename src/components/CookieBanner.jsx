import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import s from './CookieBanner.module.css'
const KEY='sportstore_cookie_prefs'
export default function CookieBanner(){
 const [show,setShow]=useState(false)
 useEffect(()=>{setShow(!localStorage.getItem(KEY))},[])
 const save=(analytics=false)=>{localStorage.setItem(KEY,JSON.stringify({necessary:true,preferences:analytics,analytics}));setShow(false)}
 if(!show)return null
 return <div className={s.wrap} role="dialog" aria-label="Preferencias de cookies"><div><b>Tu privacidad en SPORTSTORE</b><p>Usamos almacenamiento necesario para que el prototipo recuerde sesión y preferencias. Las opciones adicionales son voluntarias.</p><Link to="/cookies">Ver política de cookies</Link></div><div className={s.actions}><button onClick={()=>save(false)}>Solo necesarias</button><button onClick={()=>save(true)}>Aceptar todas</button></div></div>
}
