import React from 'react'
import { Link } from 'react-router-dom'
import s from './AppErrorBoundary.module.css'

export default class AppErrorBoundary extends React.Component {
  constructor(props){
    super(props)
    this.state={hasError:false}
  }
  static getDerivedStateFromError(){ return {hasError:true} }
  componentDidCatch(error,info){ console.error('SPORTSTORE render error',error,info) }
  render(){
    if(this.state.hasError){
      return <main className={s.wrap}>
        <section className={s.card}>
          <span>SPORTSTORE</span>
          <h1>Esta sección no pudo cargarse.</h1>
          <p>La aplicación evitó dejar una pantalla en negro. Vuelve al inicio y continúa navegando.</p>
          <div><Link to="/tienda">Volver a la tienda</Link><button type="button" onClick={()=>window.location.reload()}>Recargar</button></div>
        </section>
      </main>
    }
    return this.props.children
  }
}
