import type { ReactNode } from 'react'
import { Outlet, HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import stylesCss from '../styles.css?url'
import { imagenes, sitio } from '~/data/contenido'

const ogImagen = `${sitio.dominio}${imagenes.hero}`

/** Datos estructurados de la agencia. */
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: sitio.nombre,
  description: sitio.descripcion,
  url: sitio.dominio,
  image: [ogImagen],
  telephone: sitio.telefono,
  email: sitio.email,
  areaServed: [...sitio.paises],
  knowsAbout: [
    'Creación de logos',
    'Manual de marca',
    'Edición de video',
    'Generación de contenido',
    'Mini webs',
    'Páginas web',
  ],
  parentOrganization: { '@type': 'Organization', name: 'Blis Corp' },
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'theme-color', content: '#5956E9' },
      { title: sitio.titulo },
      { name: 'description', content: sitio.descripcion },
      { name: 'robots', content: 'index, follow' },
      { name: 'author', content: 'Blis Corp' },
      { property: 'og:type', content: 'website' },
      { property: 'og:locale', content: 'es_ES' },
      { property: 'og:site_name', content: sitio.nombre },
      { property: 'og:title', content: sitio.titulo },
      { property: 'og:description', content: sitio.descripcion },
      { property: 'og:url', content: `${sitio.dominio}/` },
      { property: 'og:image', content: ogImagen },
      { property: 'og:image:alt', content: 'Blis Agencia Creativa' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: sitio.titulo },
      { name: 'twitter:description', content: sitio.descripcion },
      { name: 'twitter:image', content: ogImagen },
      { name: 'apple-mobile-web-app-title', content: 'Blis Agencia' },
      { name: 'application-name', content: 'Blis Agencia Creativa' },
    ],
    links: [
      { rel: 'stylesheet', href: stylesCss },
      { rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/montserrat-latin.woff2', crossOrigin: 'anonymous' },
      { rel: 'preload', as: 'image', href: imagenes.hero, fetchPriority: 'high' },
    ],
    scripts: [{ type: 'application/ld+json', children: JSON.stringify(jsonLd) }],
  }),
  component: RootLayout,
  shellComponent: RootDocument,
})

function RootLayout() {
  return <Outlet />
}

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
