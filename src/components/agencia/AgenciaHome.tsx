import { Header } from './Header'
import { Footer } from './Footer'
import { Hero, Logos, Nivel, Servicios, Ventas } from './secciones-1'
import { Aportar, Nosotros, Pasos } from './secciones-2'
import { Portafolio, Testimonios } from './secciones-3'
import { Blog, CtaVentas, Herramientas, Precios } from './secciones-4'
import { CursorPersonalizado } from './tech'

/**
 * Home de Blis Agencia Creativa.
 *
 * Orden de secciones idéntico al del WordPress original:
 * hero · servicios · nivel · ventas · logos · aportar · nosotros · pasos ·
 * portafolio · testimonios · precios · CTA · herramientas · blog · pie.
 */
export function AgenciaHome() {
  return (
    <>
      <a href="#contenido" className="salto-contenido">
        Saltar al contenido
      </a>
      <CursorPersonalizado />
      <Header />
      <main id="contenido">
        <Hero />
        <Servicios />
        <Nivel />
        <Ventas />
        <Logos />
        <Aportar />
        <Nosotros />
        <Pasos />
        <Portafolio />
        <Testimonios />
        <Precios />
        <CtaVentas />
        <Herramientas />
        <Blog />
      </main>
      <Footer />
    </>
  )
}
